# Resume

## Prisha Jude

**VLSI Design | RTL Design & Verification | DFT & EDA R&D**

I'm a B.Tech student in VLSI Design and Technology at Vellore Institute of Technology, Chennai (2024 – 2028, CGPA 8.66/10). I design and verify digital hardware. My work ranges from transistor-level circuits in Cadence Virtuoso to SystemVerilog RTL taken through synthesis and place-and-route. I'm working toward Design for Testability (DFT), EDA and semiconductor R&D.

**Website:** [prishajude.github.io/resume](https://prishajude.github.io/resume/) · **Resume:** [PDF](https://prishajude.github.io/resume/resumes/Prisha-Jude-Resume.pdf)

## What I've worked on

| Project | What I did | Tools |
|---|---|---|
| [ASSCE: Adaptive Sparse Sensor Compute Engine](https://github.com/prishajude/assce-sparse-sensor-compute-engine) | Built an event-driven RTL pipeline (FIFO, adaptive event scoring, sparse encoding, scheduling, four-lane signed MAC) and took it from RTL to GDSII. It closed with +15.12 ns setup slack at a 20 ns clock and zero setup, hold, DRC and antenna violations. | SystemVerilog, Icarus Verilog, Yosys, OpenROAD, Nangate45 |
| [SRAM bank mapping for a systolic array](https://github.com/prishajude/systolic-gemm-sram-bank-mapping) | Compared four bank-mapping policies for an 8-bank, 64 KiB SRAM feeding a systolic GEMM array. Verified all 64 outputs of the 8×8 array with self-checking testbenches. Built a Python tile selector that cut modelled operand traffic by 34–88 %. | SystemVerilog, Icarus Verilog, Python |
| [Transistor-level full-adder comparison](https://github.com/prishajude/cmos-full-adder-design-virtuoso) | Designed and simulated five full-adder topologies at 180 nm. The fastest, a hybrid CMOS/transmission-gate cell (183.1 ps Sum, 74.14 ps Carry), became the basis of an 8-bit carry-save adder. | Cadence Virtuoso, Spectre, ViVA |
| [WaferIQ: semiconductor lot-yield analysis](https://github.com/prishajude/waferiq-semiconductor-yield-analytics) | Python yield-analysis engine that flags lots below a historical median baseline, covered by 23 unit tests and deployed on AWS serverless. | Python, AWS Lambda, DynamoDB, API Gateway, React |
| [Op-amp automatic gain control study](https://github.com/prishajude/opamp-agc-circuit-study) | Compared JFET, MOSFET and diode AGC loops in LTspice, and built an audio amplifier on a breadboard. | LTspice |

Full case studies, with schematics, waveforms and results, are on the [website](https://prishajude.github.io/resume/projects/).

## Skills

- **HDL and programming:** Verilog, SystemVerilog, Python
- **Design and verification:** RTL design, functional simulation, self-checking testbenches, waveform debugging, CMOS circuit design
- **ASIC flow:** logic synthesis, place and route, static timing analysis, logic equivalence checking, DRC, PPA analysis
- **EDA tools:** Cadence Virtuoso, Spectre, ViVA, Yosys, OpenROAD, Icarus Verilog, LTspice
- **Currently learning:** scan insertion, stuck-at fault simulation, ATPG

## Contact

[prisha.jude@gmail.com](mailto:prisha.jude@gmail.com) · +91 8110834367 · [LinkedIn](https://www.linkedin.com/in/prisha-jude-9a6788337/) · [GitHub](https://github.com/prishajude)
