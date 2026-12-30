---
sidebar_position: 1
title: Electronics
---

# Electronics

From a single resistor to a working microcontroller, this section builds up the electronics knowledge that sits underneath robotics, embedded systems, and computer hardware — the physical circuits that everything in [CS Fundamentals](/fundamentals/computer-engineering/virtualization/cpu-pipeline) ultimately runs on top of.

## Topics

### Digital Logic
- [Digital Logic](./lesson-1-digital-logic) — gates, truth tables, and a drag-from-a-deck circuit-building lab
- Building an adder from logic gates (planned)
- Flip-flops, latches, and simple sequential circuits (planned)

### Applied Electronics
Real parts and real boards, with a circuit simulator on the page.

**Chapter 1: Essential Concepts**

- [Interconnections](./applied-electronics/01-essential-concepts/01-interconnections.mdx) — trace ringing, transmission lines, ground bounce
- [Passive components](./applied-electronics/01-essential-concepts/02-passive-components.mdx) — what capacitors, resistors and inductors really do
- [Sources, switches and amplifiers](./applied-electronics/01-essential-concepts/03-sources-switches-amplifiers.mdx) — sag, bounce, offset, hysteresis
- [Digital signals and signal integrity](./applied-electronics/01-essential-concepts/04-digital-and-signal-integrity.mdx) — glitches, RC loading, crosstalk

**Chapter 2: Architecting the System**

- [A mostly digital design](./applied-electronics/02-architecting-the-system/01-mostly-digital-design.mdx) — early conversion, ADC limits, software radio
- [Controllers](./applied-electronics/02-architecting-the-system/02-controllers.mdx) — MCU, MPU, FPGA, ASIC, chip sets
- [Architectures and peripherals](./applied-electronics/02-architecting-the-system/03-architectures-and-peripherals.mdx) — one or many controllers, what hangs off them
- [Data streams and DSP](./applied-electronics/02-architecting-the-system/04-data-streams-and-dsp.mdx) — bus load, DMA, filters, latency
- [Picking a controller](./applied-electronics/02-architecting-the-system/05-picking-a-controller.mdx) — internal features, packages, vendor support

**Chapter 3: Robust Digital Communication**

- [Differential signals](./applied-electronics/03-robust-digital-communication/01-differential-signals.mdx) — noise, LVDS, point to point
- [Lumped or distributed](./applied-electronics/03-robust-digital-communication/02-lumped-or-distributed.mdx) — rise time, trace length, termination
- [Clock distribution](./applied-electronics/03-robust-digital-communication/03-clock-distribution.mdx) — skew, buffers, serpentines
- [Serial data](./applied-electronics/03-robust-digital-communication/04-serial-data.mdx) — clocking methods, packets, duplex
- [Buses on the board](./applied-electronics/03-robust-digital-communication/05-buses-on-the-board.mdx) — UART, I²C, SPI, SerDes
- [Cabled links](./applied-electronics/03-robust-digital-communication/06-cables-between-boards.mdx) — RS-232, RS-485, CAN, USB, SATA, PCIe, Ethernet
- [Wireless, fibre and JTAG](./applied-electronics/03-robust-digital-communication/07-wireless-fibre-jtag.mdx) — WiFi, Bluetooth, ZigBee, fibre, test port

### Statics
- [Force-System Resultants and Equilibrium](./statics/force-system-resultants-and-equilibrium) — moments, couples, free-body diagrams, supports, friction
- [Centroids and Distributed Forces](./statics/02-centroids-and-distributed-forces.mdx) — load resultants, composite shapes, Pappus–Guldin
- [Moments of Inertia](./statics/03-moments-of-inertia.mdx) — parallel-axis theorem, principal axes, mass moments

### Mechanics of Materials
- [Reactions](./mechanics-of-materials/01-reactions.mdx) — supports, determinacy, solving frames
- [Bending Stresses in Beams](./mechanics-of-materials/02-bending-stresses-in-beams.mdx) — neutral axis, flexure formula, section modulus
- [Shear Stresses in Beams](./mechanics-of-materials/03-shear-stresses-in-beams.mdx) — VQ/Ib, webs and flanges
- [Shear and Moment Diagrams](./mechanics-of-materials/04-shear-and-moment-diagrams.mdx) — drawing rules and piecewise equations
- [Columns](./mechanics-of-materials/05-columns.mdx) — Euler buckling, effective length, slenderness
- [Pressure Vessels](./mechanics-of-materials/06-pressure-vessels.mdx) — ASME thickness formulas, reinforcing openings
- [Axial Loads and Torsion](./mechanics-of-materials/07-axial-loads-and-torsion.mdx) — PL/AE, indeterminate bars, circular shafts
- [Fracture Mechanics](./mechanics-of-materials/08-fracture-mechanics.mdx) — toughness, stress intensity, fatigue crack growth

The sections from Statics onwards are study notes on *The Engineering Handbook* (second edition), in book order.

### Dynamics and Vibrations

- [Dynamics of Particles](./dynamics-and-vibrations/01-dynamics-of-particles.mdx)
- [Dynamics of Rigid Bodies](./dynamics-and-vibrations/02-dynamics-of-rigid-bodies.mdx)
- [Free Vibration, Natural Frequencies and Mode Shapes](./dynamics-and-vibrations/03-free-vibration.mdx)
- [Forced Vibrations](./dynamics-and-vibrations/04-forced-vibrations.mdx)
- [Lumped versus Distributed Parameter Systems](./dynamics-and-vibrations/05-lumped-and-distributed-systems.mdx)
- [Shock and Vibration Isolation](./dynamics-and-vibrations/06-shock-and-vibration-isolation.mdx)
- [Vibration Computations and Nomographs](./dynamics-and-vibrations/07-vibration-computations.mdx)
- [Test Equipment and Measuring Instruments](./dynamics-and-vibrations/08-test-equipment.mdx)

### Kinematics and Mechanisms

- [Linkages and Cams](./kinematics-and-mechanisms/01-linkages-and-cams.mdx)
- [Tribology: Friction, Wear and Lubrication](./kinematics-and-mechanisms/02-tribology.mdx)
- [Machine Elements: Fasteners, Clutches and Brakes](./kinematics-and-mechanisms/03-machine-elements.mdx)
- [Crankshaft Journal Bearings](./kinematics-and-mechanisms/04-journal-bearings.mdx)
- [Fluid Sealing](./kinematics-and-mechanisms/05-fluid-sealing.mdx)

### Structures

- [Loads](./structures/01-loads.mdx)
- [Wind Effects](./structures/02-wind-effects.mdx)
- [Earthquakes and Their Effects](./structures/03-earthquakes.mdx)
- [Structural Analysis](./structures/04-structural-analysis.mdx)
- [Structural Steel](./structures/05-structural-steel.mdx)
- [Concrete](./structures/06-concrete.mdx)
- [Timber](./structures/07-timber.mdx)
- [Masonry Design](./structures/08-masonry.mdx)
- [Nonlinear Dynamics of Structures](./structures/09-nonlinear-dynamics.mdx)
- [Scour of Bridge Foundations](./structures/10-bridge-scour.mdx)

### Fluid Mechanics

- [Incompressible Fluids](./fluid-mechanics/01-incompressible-fluids.mdx)
- [Compressible Flow](./fluid-mechanics/02-compressible-flow.mdx)
- [The Rheology of Non-Newtonian Fluids](./fluid-mechanics/03-non-newtonian-fluids.mdx)
- [Airfoils and Wings](./fluid-mechanics/04-airfoils-and-wings.mdx)
- [Boundary Layers](./fluid-mechanics/05-boundary-layers.mdx)
- [Valves](./fluid-mechanics/06-valves.mdx)
- [Pumps and Fans](./fluid-mechanics/07-pumps-and-fans.mdx)
- [Two-Phase Flow](./fluid-mechanics/08-two-phase-flow.mdx)
- [Fluid Mixing](./fluid-mechanics/09-mixing.mdx)
- [Fluid Measurement Techniques](./fluid-mechanics/10-fluid-measurement.mdx)

### Thermodynamics and Heat Transfer

- [The First Law of Thermodynamics](./thermodynamics-and-heat-transfer/01-first-law.mdx)
- [Second Law of Thermodynamics and Entropy](./thermodynamics-and-heat-transfer/02-second-law.mdx)
- [The Thermodynamics of Solutions](./thermodynamics-and-heat-transfer/03-solutions.mdx)
- [Thermodynamics of Surfaces](./thermodynamics-and-heat-transfer/04-surfaces.mdx)
- [Phase Equilibrium](./thermodynamics-and-heat-transfer/05-phase-equilibrium.mdx)
- [Thermodynamic Cycles](./thermodynamics-and-heat-transfer/06-cycles.mdx)
- [Heat Transfer](./thermodynamics-and-heat-transfer/07-heat-transfer.mdx)
- [Heat Exchangers](./thermodynamics-and-heat-transfer/08-heat-exchangers.mdx)
- [Industrial Combustion](./thermodynamics-and-heat-transfer/09-combustion.mdx)
- [Air Conditioning](./thermodynamics-and-heat-transfer/10-air-conditioning.mdx)
- [Refrigeration and Cryogenics](./thermodynamics-and-heat-transfer/11-refrigeration-and-cryogenics.mdx)
- [Heat Transfer to Non-Newtonian Fluids](./thermodynamics-and-heat-transfer/12-non-newtonian-heat-transfer.mdx)
- [Heat Pipes](./thermodynamics-and-heat-transfer/13-heat-pipes.mdx)

### Separation Processes

- [Distillation](./separation-processes/01-distillation.mdx)
- [Absorption and Stripping](./separation-processes/02-absorption-and-stripping.mdx)
- [Extraction](./separation-processes/03-extraction.mdx)
- [Adsorption](./separation-processes/04-adsorption.mdx)
- [Crystallization and Evaporation](./separation-processes/05-crystallization-and-evaporation.mdx)
- [Membrane Separation](./separation-processes/06-membrane-separation.mdx)
- [Solid–Liquid Separation](./separation-processes/07-solid-liquid-separation.mdx)
- [Other Separation Processes](./separation-processes/08-other-separation-processes.mdx)

### Fuels and Energy Conversion

- [Fuels](./fuels-and-energy-conversion/01-fuels.mdx)
- [Solar Electric Systems](./fuels-and-energy-conversion/02-solar-electric-systems.mdx)
- [Internal Combustion Engines](./fuels-and-energy-conversion/03-internal-combustion-engines.mdx)
- [Gas Turbines](./fuels-and-energy-conversion/04-gas-turbines.mdx)
- [Nuclear Power Systems](./fuels-and-energy-conversion/05-nuclear-power-systems.mdx)
- [Power Plants](./fuels-and-energy-conversion/06-power-plants.mdx)
- [Wind Energy](./fuels-and-energy-conversion/07-wind-energy.mdx)
- [Hydraulic Turbines](./fuels-and-energy-conversion/08-hydraulic-turbines.mdx)
- [Steam Turbines and Generators](./fuels-and-energy-conversion/09-steam-turbines.mdx)
- [Cogeneration](./fuels-and-energy-conversion/10-cogeneration.mdx)
- [Electric Machines](./fuels-and-energy-conversion/11-electric-machines.mdx)
- [Fuel Cells](./fuels-and-energy-conversion/12-fuel-cells.mdx)

### Kinetics and Reaction Engineering

- [Reaction Kinetics](./kinetics-and-reaction-engineering/01-reaction-kinetics.mdx)
- [Chemical Reaction Engineering](./kinetics-and-reaction-engineering/02-chemical-reaction-engineering.mdx)
- [Scaleup of Chemical Reaction Systems](./kinetics-and-reaction-engineering/03-scaleup-of-reaction-systems.mdx)

### Geotechnical

- [Soil Mechanics](./geotechnical/01-soil-mechanics.mdx)

### Transportation

- [Transportation Planning](./transportation/01-transportation-planning.mdx)
- [Design of Transportation Facilities](./transportation/02-design-of-transportation-facilities.mdx)
- [Operations and Environmental Impacts](./transportation/03-operations-and-environmental-impacts.mdx)
- [Transportation Systems](./transportation/04-transportation-systems.mdx)
- [Intelligent Transportation Systems](./transportation/05-intelligent-transportation-systems.mdx)

### Coastal and Ocean Engineering

- [Shallow Water and Deep Water Engineering](./coastal-and-ocean-engineering/01-shallow-and-deep-water-engineering.mdx)

### Environmental Systems and Management

- [Drinking Water Treatment](./environmental-systems/01-drinking-water-treatment.mdx)
- [Air Pollution](./environmental-systems/02-air-pollution.mdx)
- [Wastewater Treatment](./environmental-systems/03-wastewater-treatment.mdx)
- [Solid Wastes](./environmental-systems/04-solid-wastes.mdx)
- [Hazardous Waste Management](./environmental-systems/05-hazardous-waste-management.mdx)
- [Soil Remediation](./environmental-systems/06-soil-remediation.mdx)
- [Urban Storm Water Design and Management](./environmental-systems/07-urban-storm-water.mdx)

### Water Resources Engineering

- [Hydraulics](./water-resources/01-hydraulics.mdx)
- [Hydrology](./water-resources/02-hydrology.mdx)
- [Sedimentation](./water-resources/03-sedimentation.mdx)

### Linear Systems and Models

- [Transfer Functions and Laplace Transforms](./linear-systems/01-transfer-functions-and-laplace.mdx)
- [Block Diagrams](./linear-systems/02-block-diagrams.mdx)
- [Signal Flow Analysis](./linear-systems/03-signal-flow-graphs.mdx)
- [Linear State-Space Models](./linear-systems/04-state-space-models.mdx)
- [Frequency Response](./linear-systems/05-frequency-response.mdx)
- [The Convolution Integral](./linear-systems/06-convolution.mdx)
- [Stability Analysis](./linear-systems/07-stability.mdx)
- [z Transform and Digital Systems](./linear-systems/08-z-transform.mdx)

### Circuits

- [Passive Components](./circuits/01-passive-components.mdx)
- [RL, RC and RLC Circuits](./circuits/02-rl-rc-rlc.mdx)
- [Node and Mesh Equations](./circuits/03-node-mesh-equations.mdx)
- [Sinusoidal Excitation and Phasors](./circuits/04-phasors.mdx)
- [Three-Phase Circuits](./circuits/05-three-phase.mdx)
- [Passive Filters](./circuits/06-passive-filters.mdx)
- [Power Distribution](./circuits/07-power-distribution.mdx)
- [Grounding, Shielding and Filtering](./circuits/08-grounding-shielding.mdx)
- [Electromagnetics](./circuits/09-electromagnetics.mdx)

### Electronic Devices

- [Operational Amplifiers](./electronic-devices/01-operational-amplifiers.mdx)

## Planned Topics

### Circuit Theory Basics
- Voltage, current, and resistance — Ohm's Law
- Series and parallel circuits
- Capacitors, inductors, and RC/RL time constants

### Embedded Systems and Microcontrollers
- Reading a datasheet, GPIO basics
- Arduino/microcontroller programming fundamentals
- Sensors, actuators, and PWM

### Signal Processing
- Analog vs. digital signals
- Sampling, quantization, and the Nyquist rate
- A gentle introduction to filters

---

*Pages coming soon — check back or contribute a page using the template.*
