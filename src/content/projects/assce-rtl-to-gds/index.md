---
title: ASSCE, an Event-Driven Sensor Compute Engine, RTL to GDSII
shortTitle: ASSCE RTL-to-GDSII
summary: A SystemVerilog pipeline that scores each sensor sample against an adaptive baseline and only spends multiply-accumulate work on real events. It was verified block by block and taken through Yosys and OpenROAD to a routed layout on Nangate45 with zero DRC violations.
categories: [digital, vlsi]
featured: true
featuredOrder: 3
period: Oct – Nov 2026
date: 2026-11
context: B.Tech project, Electronics Engineering (VLSI Design & Technology), VIT Chennai
team: Team project, 3 students
contribution: Joint team effort. All three of us worked together across the design, verification and analysis.
technologies: [SystemVerilog, Icarus Verilog, Yosys, OpenROAD-flow-scripts, OpenSTA, Nangate45]
repo: https://github.com/prishajude/assce-sparse-sensor-compute-engine
sourceRepo: https://github.com/sanINFj/asic_project
thumbnail: ./system_level_waveform.png
thumbnailAlt: System-level simulation waveform of the ASSCE pipeline from sensor sample to accumulated result
thumbnailCaption: "End-to-end simulation, from sensor sample to accumulated result (team project demo)."
keyResults:
  - { value: '+15.12 ns', label: 'Worst setup slack at a 20 ns (50 MHz) clock', evidence: tool }
  - { value: '0 / 0', label: 'DRC/antenna violations, setup/hold violations', evidence: tool }
  - { value: '9,007 µm²', label: 'Standard-cell area, 5,141 cells, Nangate45', evidence: tool }
  - { value: '2.19 mV', label: 'Worst-case IR drop at 1.1 V', evidence: tool }
pipeline:
  - { label: 'Sensor model', detail: 'Q8.8 samples' }
  - { label: 'FIFO', detail: '16 × 16-bit' }
  - { label: 'Feature extractor', detail: 'Δ, |Δ|, acceleration' }
  - { label: 'RAESE scorer', detail: 'adaptive baseline' }
  - { label: 'Sparse encoder', detail: 'events only' }
  - { label: 'Scheduler', detail: 'holds pending' }
  - { label: '4-lane MAC', detail: 'signed int8' }
  - { label: 'Accumulator', detail: 'clear / enable' }
pipelineCaption: The ASSCE datapath. Downstream compute runs only when the event scorer and sparse encoder decide a sample matters.
---

## The problem

Sensor samples arrive continuously, but most of them say nothing new. A conventional datapath computes features and multiply-accumulates on every sample anyway. ASSCE extracts compact features, scores each sample's deviation from an adaptive baseline, classifies the event, and triggers downstream computation only when the event warrants it.

**Event scoring (RAESE).**
- The baseline B(t) tracks the deviation D(t) with an update weight of 1/8.
- Event magnitude: E(t) = |D(t) − B(t−1)|.
- Score: S(t) = E(t) + 2·A(t), where A is an acceleration feature.
- Events are classified as normal, gradual, sudden or reserved. Features pass to the MAC only for gradual and sudden events.

## Verification

Directed, self-checking testbenches covered the FIFO, feature extractor, RAESE, MAC array, accumulator, sparse encoder, scheduler and the integrated compute chain. All recorded tests passed, including 3/3 integrated-chain tests.

Verification caught three real bugs, all fixed:
- The MAC outputs were undefined (X) before the first valid input.
- The scheduler **dropped** a second event that arrived while the MAC was busy. It now holds that event as pending.
- The baseline and event-type update logic needed refining.

![FIFO simulation waveform showing writes, reads, occupancy and full/empty flags](./fifo_waveform.png)
<p class="cap"><span class="fig">Fig. 1</span>FIFO: write/read handshakes, occupancy count and full/empty flags.</p>

![Terminal log of MAC array self-checking tests showing expected and actual values](./mac_array_test_log.png)
<p class="cap"><span class="fig">Fig. 2</span>MAC array self-checking tests: positive, signed, zero and enable-disabled cases.</p>

![Terminal log of sparse encoder tests showing features forwarded only for gradual and sudden events](./sparse_encoder_test_log.png)
<p class="cap"><span class="fig">Fig. 3</span>Sparse encoder: features are forwarded only for GRADUAL and SUDDEN events.</p>

## Physical design

The flow ran on OpenROAD-flow-scripts with the Nangate45 library:
- **Synthesis:** Yosys.
- **Floorplan:** 50 % core utilisation.
- **Then:** placement, clock-tree synthesis and routing.
- **Extraction:** OpenRCX, producing SPEF.
- **Sign-off checks:** OpenSTA timing and power, IR-drop analysis, and logic-equivalence checks after CTS and at the end.

| Metric | Tool-reported result |
|---|---|
| Platform / supply / clock | Nangate45, 1.10 V, 20 ns |
| Standard-cell area / cells | 9,007 µm² / 5,141 |
| Core utilisation | 51.9 % |
| Worst setup slack / hold slack | +15.12 ns / +0.07 ns |
| Clock skew | ~10 ps |
| DRC / antenna violations | 0 / 0 |
| Worst-case IR drop | 2.19 mV |
| Logic equivalence | Identical after CTS and final |
| Total power (estimate) | 1.80 mW |

## What I took away

**We did not claim a power saving.** A standalone baseline MAC went through the same flow and reported 4.70 mW with VCD activity. The ASSCE scenarios reported 2.63–2.76 mW. On paper that looks like roughly 42 % lower power, but the two designs differ in boundary, activity annotation and reported fields, so the comparison isn't fair. A real claim needs matched workloads and power settings.

## Limitations

- All power, area and timing figures are open-source tool estimates on Nangate45, not silicon measurements.
- The hold margin is thin (+0.07 ns), and only one corner was analysed.
- The stimulus and activity windows for the four power scenarios are not fully documented.
- The full RTL is not yet in the public team repository, so the flow can't be rerun from public sources.

## Next steps

A controlled comparison of ASSCE against a dense baseline with identical workloads and activity, SystemVerilog assertions and constrained-random tests, and multi-corner timing analysis.
