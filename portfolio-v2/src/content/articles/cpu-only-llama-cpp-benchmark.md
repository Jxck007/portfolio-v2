---
title: "Measuring local LLM inference on an 8 GB CPU laptop"
slug: "cpu-only-llama-cpp-benchmark"
description: "Measured llama.cpp throughput and peak process memory for three small quantized models, plus the limitations of prompt and tool latency."
theme: "LOCAL SYSTEMS"
tags: ["llama.cpp","cpu","gguf","benchmarking","linux"]
diagram: [["Quantized GGUF","CPU inference","Generation rate","Peak RSS"],["Prompt processing","Tool calls","Task latency","Separate evaluation"]]
laneLabels: ["Model benchmark","Agent workflow"]
caption: "Generation throughput is one measurement, not the time or accuracy of an entire agent task."
relatedCase: "cpu-inference-lab"
publishedOn: "2026-12-24"
updatedOn: "2026-12-27"
---

A small local model can produce tokens quickly enough to be useful without a discrete GPU. That does not mean the whole assistant feels fast. In this lab I wanted to separate the cost of running a model from the cost of giving it a large prompt and asking it to use tools.

The test machine was an AMD Ryzen 3 7320U laptop with 8 GB nominal memory (about 7.1 GiB usable), running Linux. The models were downloaded as quantized GGUF files and run through a CPU build of [llama.cpp](https://github.com/ggml-org/llama.cpp). Quantization reduces model storage and memory requirements; it is not fine-tuning.

## Recorded measurements

| Model | Approximate quantized size | Generation (tokens/s) |
| --- | ---: | ---: |
| Qwen Coder 1.5B, Q4 | 1.12 GB | 18.14 |
| LFM3 1.7B, Q4_K_M | 1.10 GB | 12.92 |
| GUI-Owl 2B, Q4_K_M | 1.11 GB | 16.74 |

These were actual local generation measurements, not vendor figures. Peak process resident memory during these runs was about 1.66–1.78 GiB. Prompt-processing rates were about 39–43 tokens/s. Actual results varied with context, background load and the way a request was structured. The GUI-Owl measurement used text; it does not test image input, coordinate selection or desktop control.

A separate tool-bearing request exposed a different problem: repeated prompt processing and a tool-discovery loop made the whole request much slower than the raw token rate suggested. A short model request completed, but reliable tool execution remained unfinished. Keeping model benchmarks and whole-task measurements separate made that limitation clearer.

## Reproducing a CPU-only measurement

The commands below are a suggested fresh Linux test using the [official CPU build instructions](https://github.com/ggml-org/llama.cpp/blob/master/docs/build.md#cpu-build) and [llama-bench reference](https://github.com/ggml-org/llama.cpp/blob/master/tools/llama-bench/README.md). They use a GGUF model file you already have permission to use. Start in a clean llama.cpp source checkout, with CMake and a C++ compiler available.

```bash
git rev-parse HEAD
cmake -B build-cpu -DCMAKE_BUILD_TYPE=Release
cmake --build build-cpu --parallel 2 --target llama-bench
sha256sum model.gguf
/usr/bin/time -v ./build-cpu/bin/llama-bench \
  -m model.gguf -ngl 0 -t 4 -p 512 -n 128 -r 3 -o json \
  > benchmark.json
```

The model filename is a placeholder. Set GPU layers to zero for CPU execution; the example uses four threads, 512 prompt tokens, 128 generated tokens and three repetitions. Save the build revision, model digest, JSON output and the maximum resident set size reported by GNU time. Confirm that the backend in the result is CPU, and compare prompt-processing and generation rows separately.

These suggested command flags are not a reconstruction of the original run. The exact source revision, thread count, context settings and full original command line were not preserved in the public record, so the recorded rates above are measured evidence, not an independently reproduced fixed-configuration baseline. A fresh run can differ; preserve the raw results for comparison instead of adjusting them to match the table. The [CPU Inference Lab case study](/work/cpu-inference-lab/) summarizes the hardware, models and verified limits.

## A practical measurement checklist

1. Record CPU, usable RAM, runtime and exact model/quantization.
2. Measure prompt processing and token generation separately. A repeatable benchmark should declare context, input length, output length and concurrency.
3. Record process peak RSS, not just GGUF file size. Context and runtime buffers also consume memory.
4. Measure complete task latency and output accuracy when tools or vision are part of the task. Do not report a text-only test as a desktop-control benchmark.
5. Set memory guards based on the machine's available capacity and repeat tests under realistic conditions.

## Comparing candidate checkpoints without overstating progress

The later experiment separates original and candidate models, CPU and Vulkan backends, context retrieval, peak memory and functional accuracy. A working comparison report indicated that a coding candidate improved one strict task result while the GUI candidate did not improve aggregate accuracy and used more memory. The decision was to retain the originals rather than chase a throughput number. The raw benchmark logs and exact model hashes have not been independently reviewed for publication, so these comparisons are not presented as reproduced metrics. They are also not the measurement configuration in the baseline table above.

A promotion gate should require repeatable task correctness, memory headroom for the rest of the desktop, and verified interactions such as clicking, typing and scrolling. One model can win a token-generation comparison and still lose a functional task. I am keeping the baseline table intact while context-length and orchestrated tool reliability are evaluated separately.

The immediate goal is usable inference and measurable reliability on modest hardware. The dated baseline uses pre-trained quantized models; it is not a fine-tuning result. No new model deployment or verified end-to-end desktop-control accuracy is claimed.

This experiment runs on the laptop. The [IGRIS Cinema phone lab](/work/igris-cinema/) is a separate infrastructure project for running media services, not a local AI runtime.
