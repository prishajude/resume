---
title: Memory-Aware Systolic Array, SRAM Bank Mapping and Capacity-Aware Tiling
shortTitle: Systolic SRAM bank mapping
summary: A SystemVerilog 8-bank, 64 KiB SRAM with four address-to-bank mapping policies, feeding a stall-aware systolic GEMM array, plus a Python model that picks tile sizes to fit the 64 KiB budget. The RTL benchmark results were later reproduced exactly from the public source.
categories: [digital, vlsi]
featured: true
featuredOrder: 2
period: Oct – Nov 2026
date: 2026-11
context: B.Tech project, Electronics Engineering (VLSI Design & Technology), VIT Chennai
team: Team project, 3 students
contribution: Joint team effort. All three of us worked together across the design, verification and analysis.
technologies: [SystemVerilog, Icarus Verilog, VCD / GTKWave, Python]
repo: https://github.com/prishajude/systolic-gemm-sram-bank-mapping
sourceRepo: https://github.com/sanINFj/systolic-memory-research
thumbnail: ./rtl_service_cycles.svg
thumbnailAlt: Bar chart of RTL memory-service cycles for four bank-mapping policies across three request shapes
thumbnailCaption: "RTL memory-service cycles (request issue + response drain) per mapping policy. Re-run with Icarus Verilog 13.0 in December 2026; matches the original report."
keyResults:
  - { value: '12 / 12', label: 'Policy × shape benchmark runs reproduced exactly on re-run (Dec 2026)', evidence: reproduced }
  - { value: '17–23', label: 'Cycles for 128–168 concurrent reads, modulo and XOR mapping', evidence: reproduced }
  - { value: '64 / 64', label: 'Outputs correct, end-to-end 8×8 GEMM from banked SRAM', evidence: reproduced }
  - { value: '34–88 %', label: 'Modelled operand-traffic reduction vs fixed 8×8×8 tiling', evidence: model }
pipeline:
  - { label: 'Operand requests', detail: 'A and B reads' }
  - { label: 'bank_mapper', detail: '4 policies' }
  - { label: '8 × request FIFO', detail: 'depth 32, tagged' }
  - { label: '8 × 8 KiB SRAM', detail: '64 KiB total' }
  - { label: 'Response gating', detail: 'by tag' }
  - { label: 'Systolic array', detail: 'stall-aware PEs' }
pipelineCaption: Memory-service path from operand request to systolic compute, as implemented in RTL.
---

## The problem

A systolic array only reaches its peak throughput if the memory can deliver operands every cycle. Splitting SRAM into banks multiplies the available bandwidth, but when several requests land on the same bank they queue. A mapping that suits one access pattern can collide on another. On top of that, a finite scratchpad limits how large the matrix tiles can be. We studied both effects, and kept **measured RTL cycles** and **analytical model estimates** apart throughout.

## Parameters and mapping policies

| Parameter (from RTL) | Value |
|---|---|
| Banks × bank size | 8 × 8,192 B = 64 KiB |
| Per-bank request FIFO depth | 32 |
| Requests enqueued per cycle | up to 16 |
| Address / tag width | 13 bits / 8 bits |
| Data types | INT8 operands, INT32 accumulators |

| Policy | Rule in `bank_mapper.sv` |
|---|---|
| P0 Modulo | Contiguous global byte layout; `bank = addr[2:0]` |
| P1 Split A/B | A: `bank = row mod 4` (banks 0–3); B: `bank = 4 + (col mod 4)` |
| P2 Operand-aware | A banked by row (`row mod 8`); B by column (`(col + 4) mod 8`) |
| P3 XOR | `bank = row[2:0] XOR index[2:0]` |

## Verification

- **Stall-aware 2×2 GEMM:** A = [[1,2],[3,4]], B = [[5,6],[7,8]] gives C = [[19,22],[43,50]]. All four outputs match.
- **Response-gated streaming 2×2 from banked SRAM:** 8/8 responses, correct outputs. It took 23 cycles, 16 of them spent waiting for operands.
- **End-to-end 8×8 GEMM from banked SRAM:** 128 reads; 64/64 outputs match the reference.
- **Concurrent benchmark:** 4 policies × 3 request shapes. Every response and tag is checked, and no FIFO overflowed.

**Re-run in December 2026.**
- With Icarus Verilog 13.0, 11 of the 14 testbenches pass.
- The other three are a missing output directory, a debug variant, and one stale testbench whose port names no longer match the module.
- All 12 benchmark runs and the Python tile selector reproduced the original numbers exactly.

## Results

| Shape (reads) | P0 modulo | P1 split A/B | P2 operand-aware | P3 XOR |
|---|---:|---:|---:|---:|
| 8×8×8 (128) | 17 | 21 | 20 | 17 |
| 10×8×10 (160) | 21 | 30 | 27 | 21 |
| 13×7×11 (168) | 23 | 29 | 30 | 23 |

On these request sequences, modulo and XOR tie for the fewest cycles. Split A/B confines each operand to half the banks, so its queues grow deeper: maximum FIFO occupancy reaches 23 versus 12. This ranking holds only for these traces.

![Bar chart of modelled traffic reduction for eleven GEMM workloads](./tile_traffic_reduction.svg)
<p class="cap"><span class="fig">Fig. 1</span>Capacity-aware tile selection, an analytical model and not a hardware measurement. Footprint = BM·BK + BK·BN + 4·BM·BN bytes, kept within 64 KiB.</p>

The tile selector found a tile that fits for all 11 workloads. Modelled operand traffic fell by 34.22 % (edge_13x29x17) to 87.88 % (rectangular_1). For square_256 it chose 64×128×128, which uses 87.5 % of capacity and cuts modelled traffic by 85.29 %.

## What I took away

- **Different models, different rankings.** In the analytical full-GEMM model, split and operand-aware mapping came out best. In the RTL benchmark, modulo and XOR won. The two use different request schedules, so we report them as separate evidence rather than one combined ranking.
- **Keep measurement and estimate apart.** A cycle count from simulation and a traffic estimate from a model answer different questions.

## Limitations

- The RTL cycle count covers memory service only, not total GEMM runtime.
- Memory access and compute are not overlapped in the GEMM tests.
- Only three short request traces were benchmarked.
- No synthesis, timing, area or power results yet.

## Next steps

A fully overlapped memory-and-compute pipeline with end-to-end cycles for all four policies; randomised request orders with latency distributions; checking the analytical model against RTL traces; and standard-cell synthesis of the mapping logic and FIFOs.
