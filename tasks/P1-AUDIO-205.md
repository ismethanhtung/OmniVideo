# P1-AUDIO-205 · Direct Turbo experiment
- [x] Ready, scope and plan
- [x] Execution, tests, docs, changelog, review and done

Phase / Target Phase P1 · Audio · Experiment · Owner Codex · Priority High · Done

Context / scope · Compare public/voice/1.mp3 directly through SDK with [lab](../docs/vieneu-lab.md). Local outputs only.
Acceptance / plan · Inspect file, synthesize from MP3 and compare controlled clips. Test plan · WAV format, levels, matching samples and CPU safeguards.
Observability / risks · RSS, heat, subjective likeness. Rollback by discarding private experiment outputs.

Evidence · .vendor/turbo-1/direct.py via watch.py, SDK Turbo FP32 2 threads seed 42. Direct MP3 first 8 s with and without denoise yielded 5.84 s each. Same first 7 s mono input with denoise off produced identical SDK and lab 48 kHz WAV, SHA256 7e47e6eaf2b7ff6565451fe5ad27d3931b6bf6d8643a3d53cf79edaa2b9d7de5. Peak 1704 MiB. Listening comparison left to owner. See changelog P1-AUDIO-205.
