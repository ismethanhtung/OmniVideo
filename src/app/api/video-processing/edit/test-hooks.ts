export type VideoDimensions = {
    width: number;
    height: number;
};

let probeVideoDimensionsFromPathForTest:
    | ((inputPath: string) => Promise<VideoDimensions | null>)
    | null = null;

export function getProbeVideoDimensionsFromPathForTest() {
    return probeVideoDimensionsFromPathForTest;
}

export function setProbeVideoDimensionsFromPathForTest(
    probeFn: ((inputPath: string) => Promise<VideoDimensions | null>) | null,
) {
    probeVideoDimensionsFromPathForTest = probeFn;
}
