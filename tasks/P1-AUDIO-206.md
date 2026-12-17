# P1-AUDIO-206 · VieNeu Turbo sweep
- [x] Ready, scope, plan
- [x] Execution, tests, documentation, changelog and review

Phase / Target Phase P1 · Audio · Experiment · Owner Codex · Priority High · Done

Context & scope · [Turbo lab](../docs/vieneu-lab.md), local 1.mp3 only. Acceptance · 16 sequential WAVs, voice similarity and listening files. Technical plan · Slice references, synthesize 4 settings, score held-out audio. Test plan · Verify WAVs, score bounds, archive and links. Observability · RSS and thermal guard. Risks · Similarity is a proxy. Rollback · discard private outputs.

Evidence · .vendor/turbo-16/watch.py ran direct.py serially with 3 s gaps, peak 1621 MiB. report.py verified 16 WAV files at 48 kHz, score bounds and 22 ZIP members. D1 ranked first by held-out (0.8382) and common (0.8474) cosine using Turbo speaker encoder. No perceptual assessment. See changelog P1-AUDIO-206.
