---
title: Op-Amp Automatic Gain Control, JFET vs MOSFET vs Diode
shortTitle: Op-amp AGC study
summary: Three op-amp AGC loops simulated in LTspice under stepped input amplitudes and compared, followed by a breadboard audio-amplifier build using the parts the lab had.
categories: [hardware]
featured: false
period: Apr 2026
date: 2026-04
context: BEVD204L Electronic Circuits, Winter Semester 2025–26, VIT Chennai
team: Team project, 2 students
contribution: Joint team effort across simulation, analysis and the hardware build.
technologies: [LTspice, OP07, TL072, LT1498, LM386, 2N7000, JFET]
repo: https://github.com/prishajude/opamp-agc-circuit-study
thumbnail: ./bench_setup.jpg
thumbnailAlt: Breadboard audio amplifier on the lab bench with a regulated DC supply, phone audio source and speaker
thumbnailCaption: "The breadboard amplifier on the bench: 9 V regulated supply, phone audio source, 8 Ω speaker."
pipeline:
  - { label: 'Input signal' }
  - { label: 'Variable-gain stage', detail: 'JFET / MOSFET / diode' }
  - { label: 'Output' }
  - { label: 'Envelope detector', detail: 'diode + RC' }
  - { label: 'Control voltage', detail: 'back to gain stage' }
pipelineCaption: Generic AGC loop. A larger output raises the control voltage, which lowers the gain.
---

## What we compared

| Topology | Gain element | Key values |
|---|---|---|
| MOSFET AGC | 2N7000 shunt element in OP07 feedback | 1N4148 detector, 470 kΩ, 1 µF; ±9 V |
| Diode AGC | 1N5819 Schottky full-wave detector | 100 nF, Rf = 100 kΩ; ±9 V |
| JFET AGC | JFET as a voltage-controlled resistor in LT1498 feedback | BC557B control buffer, 10 µF filters; ±5 V |

![LTspice schematic of the MOSFET-based AGC circuit](./mosfet_agc_ltspice.png)
<p class="cap"><span class="fig">Fig. 1</span>MOSFET-based AGC in LTspice, with input stepped from 0.05 to 0.3 V.</p>

![LTspice transient output of the MOSFET AGC for stepped input amplitudes, with the control voltage below](./mosfet_agc_transient.png)
<p class="cap"><span class="fig">Fig. 2</span>MOSFET AGC: output for each input level (top) and the AGC control voltage (bottom).</p>

![LTspice schematic of the full hardware-oriented chain with preamp, AGC stage and LM386](./hw_oriented_mosfet_agc_full_chain.png)
<p class="cap"><span class="fig">Fig. 3</span>Full single-supply chain: TL072 preamp, MOSFET AGC stage, LM386 power amplifier.</p>

![Steady-state simulation showing output compressed to about plus or minus 3 V across input levels](./hw_oriented_agc_steady_state.png)
<p class="cap"><span class="fig">Fig. 4</span>At steady state the output is compressed to about ±3 V across all input levels.</p>

## Observations from simulation

- **MOSFET:** the most stable output amplitude across the tested input range.
- **JFET:** the most linear, because the JFET operates in its ohmic region.
- **Diode:** the weakest regulation. The diode threshold creates a dead-band at small signals.

These comparisons are qualitative, read from the waveforms.

## Hardware: what we actually built

The 2N7000 wasn't available in the lab, so **the AGC loop was not built in hardware.** Instead we built a fixed-gain audio chain on a 9 V supply with a 4.5 V virtual ground:
- **Preamp:** TL072 at ×10.
- **Middle stage:** OP07 as a pass-through.
- **Limiter:** back-to-back 1N4148 diodes.
- **Power stage:** LM386 at ×200, driving an 8 Ω speaker.

Tones at 500 Hz, 1 kHz, 2 kHz and 3 kHz from a phone came through the speaker clearly; we checked them by ear.

## Limitations and next steps

- No tabulated compression ratio, attack/release time or THD.
- No oscilloscope measurements of the hardware.
- Next steps: build the closed-loop 2N7000 AGC and measure output amplitude against input level.
