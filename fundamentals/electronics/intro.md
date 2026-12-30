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
