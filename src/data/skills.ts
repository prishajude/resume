// Only skills evidenced by a published project. `evidence` holds project slugs.
export const skillGroups = [
  { group: 'Hardware description languages', items: ['Verilog', 'SystemVerilog'], evidence: ['systolic-sram-bank-mapping', 'assce-rtl-to-gds'] },
  { group: 'Digital design', items: ['RTL design', 'FIFOs and request queues', 'Banked SRAM and address mapping', 'Systolic arrays', 'Signed MAC datapaths', 'Adder architectures (carry-save)'], evidence: ['systolic-sram-bank-mapping', 'assce-rtl-to-gds', 'cmos-full-adder-design'] },
  { group: 'Verification and testing', items: ['Self-checking testbenches', 'Directed tests', 'VCD waveform debugging', 'Python unittest'], evidence: ['systolic-sram-bank-mapping', 'assce-rtl-to-gds', 'waferiq'] },
  { group: 'Circuit design and simulation', items: ['Transistor-level CMOS design', 'Transient analysis', 'Delay and power measurement', 'Op-amp circuits'], evidence: ['cmos-full-adder-design', 'opamp-agc-study'] },
  { group: 'EDA tools', items: ['Cadence Virtuoso (schematic, Spectre, ViVA)', 'Icarus Verilog', 'Yosys', 'OpenROAD-flow-scripts (Nangate45)', 'LTspice'], evidence: ['cmos-full-adder-design', 'systolic-sram-bank-mapping', 'assce-rtl-to-gds', 'opamp-agc-study'] },
  { group: 'Programming languages', items: ['Python'], evidence: ['systolic-sram-bank-mapping', 'waferiq'] },
  { group: 'Cloud and web', items: ['AWS Lambda, API Gateway, DynamoDB, S3, Cognito', 'React (team front end)'], evidence: ['waferiq'] },
];

/** Shown separately and labelled as in progress. Move an item up once a project demonstrates it. */
export const learning = ['Scan insertion and scan chains', 'Stuck-at fault simulation', 'ATPG', 'Tcl scripting'];
