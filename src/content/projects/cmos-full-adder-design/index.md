---
title: Transistor-Level Full-Adder Comparison and an 8-bit Four-Operand Adder
shortTitle: Full-adder comparison (Virtuoso)
summary: Five full-adder topologies drawn and simulated at transistor level in Cadence Virtuoso (180 nm). I measured each one's delay and power, then built an 8-bit, four-operand carry-save adder from the fastest cell.
categories: [vlsi, digital]
featured: true
featuredOrder: 1
period: Oct 2026
date: 2026-10
context: VLSI System Design hackathon, internal evaluation, VIT Chennai
team: Individual
contribution: Individual project. The five circuit topologies were set by the hackathon organisers. I drew every schematic, ran the simulations, measured delay and power, compared the results and designed the 8-bit adder.
technologies: [Cadence Virtuoso, Spectre, ViVA calculator, 180 nm CMOS]
repo: https://github.com/prishajude/cmos-full-adder-design-virtuoso
thumbnail: ./fa4_transient.png
thumbnailAlt: Cadence transient simulation of the hybrid full adder FA4 showing inputs, Sum and Carry waveforms
thumbnailCaption: "Transient simulation of FA4, the hybrid CMOS/transmission-gate cell that turned out fastest."
keyResults:
  - { value: '74.14 ps', label: 'Worst-case carry delay, hybrid CMOS/TG cell (fastest)', evidence: report }
  - { value: '1.785 µW', label: 'Average power, transmission-gate cell (lowest)', evidence: report }
  - { value: '4.5×', label: 'Spread in worst-case carry delay across the five topologies', evidence: report }
  - { value: '619', label: '170 + 204 + 112 + 133 from the 8-bit adder in simulation', evidence: report }
---

## The problem

A full adder is the bit cell inside nearly every adder and multiplier. How you build it out of transistors (static CMOS, transmission gates, pass transistors or a mix) changes how many transistors sit in series, how strongly each stage drives its output and how much capacitance switches. Those in turn set delay and power. I wanted measured numbers for these trade-offs rather than textbook rules of thumb, and then to use them to choose a cell for a wider adder.

## What I built

| Cell | Style | How it works |
|---|---|---|
| FA1 | Static CMOS mirror adder | Complementary pull-up and pull-down networks; Cout is formed first and reused by the Sum stage |
| FA2 | Transmission gate | A⊕B and A⊙B first; transmission gates then select Sum and Cout |
| FA3 | XOR/XNOR + pass transistors | Cross-coupled XOR/XNOR stage driving pass-transistor Sum logic |
| FA4 | Hybrid CMOS + TG | CMOS gates for XOR–XNOR, transmission gates for Sum and Cout |
| FA5 | Compact hybrid | Single-inverter XNOR front end with transmission gates and pass transistors |

![Cadence Virtuoso schematic of the static CMOS mirror full adder (FA1)](./fa1_virtuoso_schematic.png)
<p class="cap"><span class="fig">Fig. 1</span>FA1, the static CMOS mirror adder, in the Virtuoso schematic editor. PMOS devices are drawn at W = 2 µm, L = 180 nm.</p>

## How I measured

For each cell I ran a Spectre transient simulation through all eight input combinations and checked Sum and Cout against the full-adder truth table. Delays were taken with the ViVA calculator's `delay()` function at the 0.9 V crossing, which is 50 % of the 1.8 V supply. I recorded five Sum transitions and three Carry transitions per cell. Average power came from the same calculator.

![Transient simulation of FA1 showing inputs a, b, cin and outputs sum and carry](./fa1_transient.png)
<p class="cap"><span class="fig">Fig. 2</span>FA1 transient response: inputs a, b, cin; outputs sum and carry; supply current trace.</p>

![ViVA calculator delay expression and result for the Cin to Cout path](./fa1_delay_calculator.png)
<p class="cap"><span class="fig">Fig. 3</span>A Cin → Cout delay measurement using the ViVA `delay()` expression.</p>

## Results

| Cell | Worst Sum delay | Worst Carry delay | Average power |
|---|---:|---:|---:|
| FA1 static CMOS | 327.6 ps | 227.7 ps | 3.604 µW |
| FA2 transmission gate | 234.2 ps | 130.4 ps | **1.785 µW** |
| FA3 XOR/XNOR + pass | 291.2 ps | 334.0 ps | 4.702 µW |
| FA4 hybrid CMOS + TG | **183.1 ps** | **74.14 ps** | 3.581 µW |
| FA5 compact hybrid | 270.4 ps | 103.1 ps | 2.074 µW |

![Bar chart of worst-case Sum and Carry delay for the five full adders](./delay_comparison.svg)
<p class="cap"><span class="fig">Fig. 4</span>Worst-case measured delays. Values are from my Virtuoso measurements.</p>

![Bar chart of average power for the five full adders](./power_comparison.svg)
<p class="cap"><span class="fig">Fig. 5</span>Average power per cell.</p>

**The decision.** FA4 had the lowest worst-case Sum and Carry delays, so I used it for the multi-bit adder. In a multi-operand adder, the carry path is what limits speed. FA2 drew about half the power of the static mirror adder, but its worst Sum delay was about 28 % slower than FA4's.

![Virtuoso schematic of the hybrid CMOS/transmission-gate full adder FA4](./fa4_virtuoso_schematic.png)
<p class="cap"><span class="fig">Fig. 6</span>FA4, the hybrid CMOS/transmission-gate cell chosen for the 8-bit design.</p>

## 8-bit, four-operand carry-save adder

Three rows of full and half adders reduce four 8-bit operands to a 10-bit result. Carry-save addition defers carry propagation to the final row, so it avoids chaining three ripple adders.

![Virtuoso schematic of the 8-bit four-operand carry-save adder](./adder8b_4op_csa_virtuoso_schematic.png)
<p class="cap"><span class="fig">Fig. 7</span>The 8-bit, four-operand adder: three rows of FA/HA cells.</p>

![Transient output of the 8-bit adder showing result bits r0 to r9](./adder8b_4op_csa_transient.png)
<p class="cap"><span class="fig">Fig. 8</span>Test vector A = 170, B = 204, C = 112, D = 133. The output R[9:0] = 1001101011₂ = 619 is correct.</p>

## What I took away

- **Delay depends on the input transition.** FA2's Sum delay ranges from 13.0 ps to 234.2 ps depending on which input changes, so a single delay number would mislead. I report the worst case.
- **The lowest-power cell and the fastest cell were different cells.** The right choice depends on which path matters in the larger circuit.

## Limitations

- **Schematic level only.** No layout, no parasitic extraction and no post-layout simulation.
- **One condition.** One process corner, temperature and supply. Load capacitance and input slew were not recorded.
- **Power is an average.** It is not split into dynamic and leakage, and there is no power-delay product.
- **One transcription discrepancy.** FA1's power reads 3.615 µW on the calculator page but 3.604 µW in my summary table. I use the table value.
- **The 8-bit adder was checked with one test vector**, and its delay was not measured.

## Next steps

Post-layout simulation with extracted parasitics, corner and temperature sweeps, a fixed fan-out-of-4 load, power-delay product, and the 8-bit adder's worst-case delay compared against a ripple-carry design.
