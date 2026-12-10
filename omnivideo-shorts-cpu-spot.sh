#!/usr/bin/env bash
set -euo pipefail

# =========================================================
# OmniVideo Animated Shorts ARM64 CPU Spot Worker on AWS EC2.
# Uses standard AWS Spot quota (NO GPU quota approval wait!).
# Default: c8g.2xlarge (Graviton4 ARM64 · 8 vCPU · 16 GiB RAM) in ap-east-1 (Hong Kong).
# Runs BOTH ZeroTTS Voice (multi-core CPU) AND Remotion 3D MP4/Stills (--gl=swangle --concurrency=4).
# No Worker Token required (port 22 & 8787 restricted to your current IP/32).
# Run from the OmniVideo repo root with AWS CLI configured:
#   bash omnivideo-shorts-cpu-spot.sh
# =========================================================

# ====== CONFIG ======
REGION="${REGION:-ap-east-1}" # Asia Pacific (Hong Kong)
AZ="${AZ:-ap-east-1a}"
INSTANCE_TYPE="${INSTANCE_TYPE:-c8g.2xlarge}" # Graviton4 ARM64: 8 vCPU / 16 GiB RAM
KEY_NAME="${KEY_NAME:-omnivideo-vip-key}"
SG_NAME="${SG_NAME:-omnivideo-shorts-cpu-sg}"
INSTANCE_NAME="${INSTANCE_NAME:-omnivideo-shorts-cpu-spot}"
WORKER_PORT="${WORKER_PORT:-8787}"
ROOT_VOLUME_SIZE_GB="${ROOT_VOLUME_SIZE_GB:-100}"
WORKER_TOKEN="${WORKER_TOKEN:-}" # Empty by default — no Worker token needed!
REMOTION_CONCURRENCY="${REMOTION_CONCURRENCY:-4}"
SHORT_RENDER_CRF="${SHORT_RENDER_CRF:-21}"
SHORT_RENDER_PRESET="${SHORT_RENDER_PRESET:-veryfast}"

REMOTE_APP_DIR="/opt/omnivideo/app"
REMOTE_ARCHIVE="/tmp/omnivideo-shorts-cpu.tar.gz"
INSTANCE_ID=""
SETUP_COMPLETED=0
# ====================

log() {
  echo "[$(date '+%Y-%m-%d %H:%M:%S')] $*"
}

cleanup_on_failure() {
  local exit_code=$?
  if [[ "$exit_code" -ne 0 && "$SETUP_COMPLETED" -eq 0 && -n "$INSTANCE_ID" && "${KEEP_ON_FAILURE:-0}" != "1" ]]; then
    log "Setup failed (exit $exit_code) — auto-terminating orphan EC2 instance $INSTANCE_ID to prevent billing..."
    aws ec2 terminate-instances --region "$REGION" --instance-ids "$INSTANCE_ID" >/dev/null 2>&1 || true
  fi
}
trap cleanup_on_failure EXIT

require_cmd() {
  if ! command -v "$1" >/dev/null 2>&1; then
    echo "Missing command: $1"
    exit 1
  fi
}

require_cmd aws
require_cmd curl
require_cmd tar
require_cmd ssh
require_cmd scp

if [[ ! -f package.json || ! -d src || ! -d animated-shorts ]]; then
  echo "Run this script from the OmniVideo repository root."
  exit 1
fi

aws configure set region "$REGION"
MY_IP="$(curl -fsS https://checkip.amazonaws.com | tr -d '\n')/32"

log "Using region: $REGION (AZ: $AZ)"
log "Using ARM64 CPU instance type: $INSTANCE_TYPE (Graviton4 · 8 vCPU / 16 GiB RAM)"
log "Worker token: ${WORKER_TOKEN:+enabled}${WORKER_TOKEN:-disabled (IP-locked to $MY_IP)}"

log "Checking AWS identity..."
aws sts get-caller-identity >/dev/null

log "Finding default VPC..."
VPC_ID="$(aws ec2 describe-vpcs \
  --region "$REGION" \
  --filters Name=is-default,Values=true \
  --query 'Vpcs[0].VpcId' \
  --output text)"

if [[ "$VPC_ID" == "None" || -z "$VPC_ID" ]]; then
  echo "No default VPC found in $REGION."
  exit 1
fi

log "Finding subnet in $AZ..."
SUBNET_ID="$(aws ec2 describe-subnets \
  --region "$REGION" \
  --filters "Name=vpc-id,Values=$VPC_ID" "Name=availability-zone,Values=$AZ" \
  --query 'Subnets[0].SubnetId' \
  --output text)"

if [[ "$SUBNET_ID" == "None" || -z "$SUBNET_ID" ]]; then
  echo "No subnet found in $AZ. Try AZ=ap-east-1b or AZ=ap-east-1c."
  exit 1
fi

log "Creating/reusing key pair: $KEY_NAME..."
if ! aws ec2 describe-key-pairs --region "$REGION" --key-names "$KEY_NAME" >/dev/null 2>&1; then
  aws ec2 create-key-pair \
    --region "$REGION" \
    --key-name "$KEY_NAME" \
    --query 'KeyMaterial' \
    --output text > "${KEY_NAME}.pem"
  chmod 400 "${KEY_NAME}.pem"
  log "Created local key file: ${KEY_NAME}.pem"
elif [[ ! -f "${KEY_NAME}.pem" ]]; then
  echo "AWS key pair $KEY_NAME exists, but ${KEY_NAME}.pem is not in this folder."
  exit 1
fi

log "Creating/reusing security group: $SG_NAME..."
SG_ID="$(aws ec2 describe-security-groups \
  --region "$REGION" \
  --filters "Name=group-name,Values=$SG_NAME" "Name=vpc-id,Values=$VPC_ID" \
  --query 'SecurityGroups[0].GroupId' \
  --output text 2>/dev/null || true)"

if [[ "$SG_ID" == "None" || -z "$SG_ID" ]]; then
  SG_ID="$(aws ec2 create-security-group \
    --region "$REGION" \
    --group-name "$SG_NAME" \
    --description "OmniVideo Animated Shorts ARM64 CPU Spot worker security group" \
    --vpc-id "$VPC_ID" \
    --query 'GroupId' \
    --output text)"
fi

log "Allowing SSH (22) and worker port ($WORKER_PORT) only from current IP ($MY_IP)..."
aws ec2 authorize-security-group-ingress \
  --region "$REGION" \
  --group-id "$SG_ID" \
  --ip-permissions "IpProtocol=tcp,FromPort=22,ToPort=22,IpRanges=[{CidrIp=$MY_IP,Description=SSH from current IP}]" \
  >/dev/null 2>&1 || true
aws ec2 authorize-security-group-ingress \
  --region "$REGION" \
  --group-id "$SG_ID" \
  --ip-permissions "IpProtocol=tcp,FromPort=$WORKER_PORT,ToPort=$WORKER_PORT,IpRanges=[{CidrIp=$MY_IP,Description=OmniVideo CPU worker from current IP}]" \
  >/dev/null 2>&1 || true

log "Detecting architecture for $INSTANCE_TYPE..."
ARCH="$(aws ec2 describe-instance-types \
  --region "$REGION" \
  --instance-types "$INSTANCE_TYPE" \
  --query 'InstanceTypes[0].ProcessorInfo.SupportedArchitectures[0]' \
  --output text 2>/dev/null || echo "arm64")"
if [[ "$ARCH" == "x86_64" ]]; then
  AMI_ARCH="x86_64"
  AMI_NAME_ARCH="amd64"
else
  AMI_ARCH="arm64"
  AMI_NAME_ARCH="arm64"
fi
log "Finding latest Ubuntu 24.04 ($AMI_ARCH) AMI..."
AMI_ID="$(aws ec2 describe-images \
  --region "$REGION" \
  --owners 099720109477 \
  --filters \
    "Name=name,Values=ubuntu/images/hvm-ssd-gp3/ubuntu-noble-24.04-${AMI_NAME_ARCH}-server-*" \
    "Name=architecture,Values=${AMI_ARCH}" \
    "Name=virtualization-type,Values=hvm" \
  --query 'sort_by(Images, &CreationDate)[-1].ImageId' \
  --output text)"

if [[ "$AMI_ID" == "None" || -z "$AMI_ID" ]]; then
  echo "Could not find Ubuntu 24.04 $AMI_ARCH AMI in $REGION."
  exit 1
fi
log "Selected $AMI_ARCH AMI: $AMI_ID"

USER_DATA_FILE="$(mktemp)"
cat > "$USER_DATA_FILE" <<'EOF_USERDATA'
#!/bin/bash
set -euxo pipefail
exec > >(tee -a /var/log/omnivideo-cpu-user-data.log) 2>&1

while fuser /var/lib/dpkg/lock-frontend >/dev/null 2>&1; do sleep 3; done

export DEBIAN_FRONTEND=noninteractive
apt-get update -y
apt-get install -y \
  ca-certificates curl gnupg git rsync tar unzip \
  python3 python3-venv python3-pip ffmpeg \
  fontconfig fonts-dejavu-core fonts-noto-core \
  libnss3 libatk1.0-0 libatk-bridge2.0-0 libcups2 libdrm2 \
  libxkbcommon0 libxcomposite1 libxdamage1 libxfixes3 libxrandr2 \
  libgbm1 libegl1 libgl1 libpango-1.0-0 libcairo2 libasound2t64

if ! command -v node >/dev/null 2>&1 || [[ "$(node -v | sed 's/v//' | cut -d. -f1)" -lt 20 ]]; then
  curl -fsSL https://deb.nodesource.com/setup_22.x | bash -
  apt-get install -y nodejs
fi

mkdir -p /opt/omnivideo/app /opt/omnivideo/runtime
chown -R ubuntu:ubuntu /opt/omnivideo
EOF_USERDATA

log "Launching EC2 ARM64 Spot instance ($INSTANCE_TYPE in $AZ)..."
INSTANCE_ID="$(aws ec2 run-instances \
  --region "$REGION" \
  --image-id "$AMI_ID" \
  --instance-type "$INSTANCE_TYPE" \
  --key-name "$KEY_NAME" \
  --security-group-ids "$SG_ID" \
  --subnet-id "$SUBNET_ID" \
  --associate-public-ip-address \
  --instance-market-options 'MarketType=spot,SpotOptions={SpotInstanceType=one-time,InstanceInterruptionBehavior=terminate}' \
  --block-device-mappings "[{\"DeviceName\":\"/dev/sda1\",\"Ebs\":{\"VolumeSize\":$ROOT_VOLUME_SIZE_GB,\"VolumeType\":\"gp3\",\"DeleteOnTermination\":true}}]" \
  --user-data "file://$USER_DATA_FILE" \
  --tag-specifications "ResourceType=instance,Tags=[{Key=Name,Value=$INSTANCE_NAME},{Key=Project,Value=omnivideo},{Key=Role,Value=shorts-cpu-voice-render-worker}]" \
  --query 'Instances[0].InstanceId' \
  --output text)"
rm -f "$USER_DATA_FILE"

log "Instance launched: $INSTANCE_ID"
aws ec2 wait instance-running --region "$REGION" --instance-ids "$INSTANCE_ID"
sleep 10
PUBLIC_IP="$(aws ec2 describe-instances \
  --region "$REGION" \
  --instance-ids "$INSTANCE_ID" \
  --query 'Reservations[0].Instances[0].PublicIpAddress' \
  --output text)"
log "Public IP: $PUBLIC_IP"

SSH_OPTS=(-o StrictHostKeyChecking=accept-new -o ServerAliveInterval=20 -i "${KEY_NAME}.pem")
log "Waiting for SSH..."
for _ in {1..60}; do
  if ssh "${SSH_OPTS[@]}" "ubuntu@$PUBLIC_IP" "true" >/dev/null 2>&1; then
    break
  fi
  sleep 5
done

log "Waiting for cloud-init package install..."
ssh "${SSH_OPTS[@]}" "ubuntu@$PUBLIC_IP" "sudo cloud-init status --wait"

TMP_ARCHIVE="$(mktemp -t omnivideo-shorts-cpu.XXXXXX.tar.gz)"
log "Packing OmniVideo repo (code + animated-shorts + ZeroTTS voice packs, excluding heavy videos/node_modules)..."
COPYFILE_DISABLE=1 tar \
  --exclude='.git' \
  --exclude='.next' \
  --exclude='.venv' \
  --exclude='node_modules' \
  --exclude='animated-shorts/node_modules' \
  --exclude='animated-shorts/out' \
  --exclude='animated-shorts/episodes/*/out/*.mp4' \
  --exclude='animated-shorts/episodes/*/*.mp4' \
  --exclude='animated-shorts/episodes/*/stills/*.png' \
  --exclude='animated-shorts/public/*/voice.wav' \
  --exclude='public/video' \
  --exclude='public/musics' \
  --exclude='.vendor' \
  --exclude='piper' \
  --exclude='*.pem' \
  --exclude="$TMP_ARCHIVE" \
  -czf "$TMP_ARCHIVE" .

log "Uploading repo archive to EC2..."
scp "${SSH_OPTS[@]}" "$TMP_ARCHIVE" "ubuntu@$PUBLIC_IP:$REMOTE_ARCHIVE"
rm -f "$TMP_ARCHIVE"

log "Installing ZeroTTS Python venv, Remotion Chromium (swangle), and OmniVideo worker service on EC2..."
ssh "${SSH_OPTS[@]}" "ubuntu@$PUBLIC_IP" \
  "WORKER_PORT='$WORKER_PORT' WORKER_TOKEN='$WORKER_TOKEN' REMOTION_CONCURRENCY='$REMOTION_CONCURRENCY' SHORT_RENDER_CRF='$SHORT_RENDER_CRF' SHORT_RENDER_PRESET='$SHORT_RENDER_PRESET' REMOTE_APP_DIR='$REMOTE_APP_DIR' REMOTE_ARCHIVE='$REMOTE_ARCHIVE' bash -s" <<'EOF_REMOTE'
set -euxo pipefail

sudo rm -rf "$REMOTE_APP_DIR"
sudo mkdir -p "$REMOTE_APP_DIR"
sudo tar -xzf "$REMOTE_ARCHIVE" -C "$REMOTE_APP_DIR"
rm -f "$REMOTE_ARCHIVE"
sudo chown -R ubuntu:ubuntu /opt/omnivideo
cd "$REMOTE_APP_DIR"

# 1. Python venv for ZeroTTS on ARM64 multi-core CPU
python3 -m venv .venv
./.venv/bin/pip install --upgrade pip
./.venv/bin/pip install numpy soundfile huggingface_hub onnxruntime zerotts

# 2. Node dependencies (Next.js app + Remotion animated-shorts)
npm install
(cd animated-shorts && npm install && npx remotion browser ensure)

# 3. Runtime environment (NO token required when WORKER_TOKEN is empty!)
cat > .env.production.local <<ENV
OMNIVIDEO_REMOTE_VIP_TOKEN=$WORKER_TOKEN
OMNIVIDEO_FFMPEG_PATH=/usr/bin/ffmpeg
OMNIVIDEO_REMOTION_GL=swangle
OMNIVIDEO_REMOTION_CONCURRENCY=$REMOTION_CONCURRENCY
OMNIVIDEO_SHORT_RENDER_CRF=$SHORT_RENDER_CRF
OMNIVIDEO_SHORT_RENDER_PRESET=$SHORT_RENDER_PRESET
PATH=$REMOTE_APP_DIR/.venv/bin:/usr/local/sbin:/usr/local/bin:/usr/sbin:/usr/bin:/sbin:/bin
ENV

# Use standard webpack production build (--no-lint) with retry: avoids Next.js 15
# Turbopack next/font/google module-not-found bug & transient Google Fonts hiccups.
BUILD_OK=0
for attempt in 1 2 3; do
  rm -rf .next
  if npx next build --no-lint; then
    BUILD_OK=1
    break
  fi
  echo "[warn] next build attempt $attempt failed; retrying in 5s..."
  sleep 5
done
if [[ "$BUILD_OK" -ne 1 ]]; then
  echo "next build failed after 3 attempts."
  exit 1
fi

sudo tee /etc/systemd/system/omnivideo-vip-worker.service >/dev/null <<SERVICE
[Unit]
Description=OmniVideo Animated Shorts ARM64 CPU Voice & Render Worker
After=network-online.target
Wants=network-online.target

[Service]
Type=simple
User=ubuntu
WorkingDirectory=$REMOTE_APP_DIR
Environment=NODE_ENV=production
Environment=PORT=$WORKER_PORT
Environment=OMNIVIDEO_REMOTE_VIP_TOKEN=$WORKER_TOKEN
Environment=OMNIVIDEO_FFMPEG_PATH=/usr/bin/ffmpeg
Environment=OMNIVIDEO_REMOTION_GL=swangle
Environment=OMNIVIDEO_REMOTION_CONCURRENCY=$REMOTION_CONCURRENCY
Environment=OMNIVIDEO_SHORT_RENDER_CRF=$SHORT_RENDER_CRF
Environment=OMNIVIDEO_SHORT_RENDER_PRESET=$SHORT_RENDER_PRESET
Environment=PATH=$REMOTE_APP_DIR/.venv/bin:/usr/local/sbin:/usr/local/bin:/usr/sbin:/usr/bin:/sbin:/bin
ExecStart=/usr/bin/npm run start
Restart=always
RestartSec=5

[Install]
WantedBy=multi-user.target
SERVICE

sudo systemctl daemon-reload
sudo systemctl enable omnivideo-vip-worker
sudo systemctl restart omnivideo-vip-worker
EOF_REMOTE

log "Waiting for CPU worker HTTP health on http://$PUBLIC_IP:$WORKER_PORT ..."
HEALTH_OK=0
for _ in {1..60}; do
  if curl -fsS "http://$PUBLIC_IP:$WORKER_PORT/api/audio/video-vip-voice-render" >/dev/null 2>&1; then
    HEALTH_OK=1
    break
  fi
  sleep 5
done
if [[ "$HEALTH_OK" -ne 1 ]]; then
  echo "Worker HTTP health check timed out on http://$PUBLIC_IP:$WORKER_PORT"
  exit 1
fi
SETUP_COMPLETED=1

cat <<EOF_DONE

=========================================================
DONE — OMNI-VIDEO ARM64 CPU SPOT WORKER IS READY!
=========================================================
Instance ID : $INSTANCE_ID
Instance    : $INSTANCE_TYPE (Graviton4 ARM64 · $REGION / $AZ)
Public IP   : $PUBLIC_IP
Worker URL  : http://$PUBLIC_IP:$WORKER_PORT
Worker Token: ${WORKER_TOKEN:-"(NOT REQUIRED — leave Worker token blank!)"}

Next step:
1. Open OmniVideo -> click "Server" on the topbar.
2. Paste into "Remote worker URL":
   http://$PUBLIC_IP:$WORKER_PORT
3. Leave "Worker token" EMPTY and click "Refresh".
4. Open "Animated Shorts Studio" -> chọn 5 tập vào Hàng đợi Render (Queue) rồi bấm Chạy Queue!

When finished rendering, terminate EC2 immediately to stop billing:
aws ec2 terminate-instances --region $REGION --instance-ids $INSTANCE_ID

Live logs:
ssh -i ${KEY_NAME}.pem ubuntu@$PUBLIC_IP 'sudo journalctl -u omnivideo-vip-worker -f'
EOF_DONE
