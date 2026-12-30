/**
 * Circuits for <CircuitSim>, in CircuitJS1 text format.
 *
 * Line types: `$` settings, `r` resistor, `c` capacitor, `l` inductor,
 * `v` / `R` sources, `x` label, `38` slider, `o` oscilloscope trace.
 * `38` and `o` lines refer to elements by their position in the list (from 0).
 * String.raw keeps the format's own `\s` (space) escapes intact.
 */

/** A driver, 10 cm of PCB trace (100 nH) and a 10 pF receiver: it rings. */
export const traceRinging = String.raw`
$ 1 5e-11 6 50 5 50 5e-11
v 96 320 96 128 0 2 10000000 1.65 1.65 0 0.5
r 96 128 240 128 0 25
l 240 128 384 128 0 1e-7 0
c 384 128 384 320 0 1e-11 0
w 96 320 384 320 0
g 96 320 96 352 0
O 384 128 464 128 1
x 128 96 131 99 4 14 driver\soutput
x 280 96 283 99 4 14 trace
x 440 232 443 235 4 14 receiver
38 1 0 10 200 Driver\sresistance
38 2 0 1e-9 3e-7 Trace\sinductance
38 3 0 1e-12 5e-11 Load\scapacitance
o 3 8 0 4098 5 0.05 0 2 0 0 receiver\sand\sdriver
`;

/** A 50 ohm line with 0.7 ns delay, driven at 50 MHz. */
export const transmissionLine = String.raw`
$ 1 2e-11 3 50 5 50 2e-11
v 64 320 64 240 0 2 50000000 1.65 1.65 0 0.5
r 64 240 176 240 0 20
171 176 240 496 240 0 7e-10 50 80 0
r 496 240 496 320 0 1000
w 64 320 176 320 0
g 64 320 64 352 0
p 176 240 176 320 1 0 0
x 88 208 91 211 4 14 source\sresistance
x 280 208 283 211 4 14 50\sΩ\sline,\s0.7\sns
x 512 208 515 211 4 14 termination
38 1 0 5 150 Source\sresistance
38 3 F2 0 10 1000 Load\stermination
o 3 2 0 4098 5 0.05 0 1 at\sthe\sload
o 6 2 0 4098 5 0.05 1 1 at\sthe\ssource\send
`;

/** A switched load fed through 10 nH of power path and 10 nH of ground path. */
export const groundBounce = String.raw`
$ 1 5e-11 6 50 5 50 5e-11
v 64 320 64 96 0 0 40 5 0 0 0.5
l 64 96 224 96 0 1e-8 0
l 64 320 224 320 0 1e-8 0
c 224 96 224 208 0 1e-10 5
r 224 208 224 320 0 1
w 224 96 336 96 0
w 224 320 336 320 0
159 336 96 336 224 0 1 100000000 2.5
r 336 224 336 320 0 50
g 64 320 64 352 0
R 320 160 272 160 0 2 10000000 2.5 2.5 0 0.5
p 432 96 432 320 1 0 0
w 336 96 432 96 0
w 336 320 432 320 0
x 96 64 99 67 4 14 power\spath
x 96 368 99 371 4 14 ground\spath
x 152 208 155 211 4 14 bypass
x 376 272 379 275 4 14 load
38 3 F2 0 1e-12 5e-9 Bypass\scapacitance
38 2 0 1e-9 3e-8 Ground\spath\sinductance
o 11 8 0 4098 5 0.05 0 1 local\ssupply
o 2 8 0 4098 1 0.05 1 1 ground\sbounce
`;

/** A capacitor charged through a switch, discharging through its own leakage. */
export const leakyCapacitor = String.raw`
$ 1 0.0001 62 50 5 50 0.0001
v 64 320 64 96 0 0 40 5 0 0 0.5
s 64 96 192 96 0 0 false
r 192 96 304 96 0 100
c 304 96 304 320 0 0.0001 0 0
r 432 96 432 320 0 10000
w 304 96 432 96 0
w 64 320 304 320 0
w 304 320 432 320 0
g 64 320 64 352 0
x 96 64 99 67 4 14 click\sto\sopen
x 488 200 491 203 4 14 leakage
38 4 F2 0 1000 100000 Leakage\sresistance
o 3 64 0 4098 5 0.05 0 1 capacitor\svoltage
`;

/** A 3.7 V cell with 0.5 ohm inside, and a load on a switch. */
export const batterySag = String.raw`
$ 1 5e-6 10 50 5 50 5e-11
v 64 320 64 192 0 0 40 3.7 0 0 0.5
r 64 192 64 96 0 0.5
w 64 96 160 96 0
s 160 96 288 96 0 1 false
r 288 96 288 320 0 4
p 160 96 160 320 1 0 0
w 64 320 160 320 0
w 160 320 288 320 0
g 64 320 64 352 0
x -8 144 -5 147 4 14 internal
x 192 64 195 67 4 14 click\sto\sconnect
x 328 208 331 211 4 14 load
38 4 F2 0 1 100 Load\sresistance
38 1 0 0.05 2 Internal\sresistance
o 5 64 0 4098 5 0.05 0 1 terminal\svoltage
`;

/** A slow noisy ramp into a comparator; feedback adds hysteresis. */
export const noisyComparator = String.raw`
$ 1 0.0001 8 50 5 50 0.0001
v 80 384 80 288 0 3 2 2.5 2.5 0 0.5
v 80 288 80 192 0 6 40 0.15 0 0 0.5
w 80 192 144 192 0
w 144 192 144 256 0
r 144 256 256 256 0 10000
a 256 240 384 240 0 5 0 1000000 0 0 100000
R 256 224 256 160 0 0 40 2.5 0 0 0.5
w 256 256 256 320 0
r 256 320 384 320 0 10000000
w 384 240 384 320 0
O 384 240 464 240 1
g 80 384 80 416 0
O 144 192 144 128 1
x 96 344 99 347 4 14 slow\sramp
x 96 240 99 243 4 14 noise
x 272 152 275 155 4 14 2.5\sV\sreference
x 280 352 283 355 4 14 feedback
38 8 F2 0 20000 10000000 Feedback\sresistance
38 1 0 0 0.5 Noise\samplitude
o 12 8 0 4098 5 0.05 0 1 input
o 10 8 0 4098 5 0.05 1 1 comparator\soutput
`;

/** A non-inverting amplifier on a ±5 V supply, with an input offset source. */
export const opAmpLimits = String.raw`
$ 1 5e-5 1.25 50 5 50 5e-5
v 64 352 64 272 0 1 100 0.2 0 0 0.5
v 64 272 64 192 0 0 40 0 0 0 0.5
w 64 192 240 192 0
a 240 176 368 176 0 5 -5 1000000 0 0 100000
w 240 160 240 96 0
r 240 96 128 96 0 1000
g 128 96 128 128 0
r 240 96 368 96 0 10000
w 368 96 368 176 0
O 368 176 448 176 1
g 64 352 64 384 0
x 80 312 83 315 4 14 signal
x 80 232 83 235 4 14 offset
x 264 232 267 235 4 14 ±5\sV\ssupply
38 7 F2 0 1000 1000000 Feedback\sresistance
38 1 0 -0.02 0.02 Input\soffset\svoltage
38 0 0 0 1 Input\ssignal\samplitude
o 9 1 0 4098 5 0.05 0 2 0 0 output\sand\sinput
`;

/** A AND (NOT A): never true on paper, briefly true in copper. */
export const inverterGlitch = String.raw`
$ 1 1e-10 2 50 5 50 1e-10
R 144 192 80 192 0 2 10000000 2.5 2.5 0 0.5
w 144 192 144 160 0
I 144 160 272 160 0 0.5 5
w 144 192 144 224 0
w 144 224 272 224 0
150 272 192 384 192 0 2 0 5
w 272 160 272 176 0
w 272 224 272 208 0
O 384 192 464 192 1
O 272 160 336 112 1
O 144 160 112 112 1
x 88 104 91 107 4 14 A
x 344 104 347 107 4 14 NOT\sA
x 400 224 403 227 4 14 A\sAND\sNOT\sA
38 2 0 0.2 5 Inverter\sslew\srate\s(V/ns)
o 10 8 0 4098 5 0.05 0 1 A
o 9 8 0 4098 5 0.05 1 1 NOT\sA
o 8 8 0 4098 5 0.05 2 1 output
`;

/** Every digital connection: an output resistance charging an input capacitance. */
export const rcLoading = String.raw`
$ 1 2e-11 3 50 5 50 2e-11
v 96 320 96 128 0 2 100000000 1.65 1.65 0 0.5
r 96 128 256 128 0 50
c 256 128 256 320 0 2e-11 0
w 96 320 256 320 0
g 96 320 96 352 0
O 256 128 352 128 1
x 104 96 107 99 4 14 driver\sand\strace
x 320 232 323 235 4 14 input\scapacitance
38 0 F2 5 10000000 500000000 Clock\sfrequency
38 2 0 2e-12 1e-10 Load\scapacitance
38 1 0 10 200 Resistance
o 2 4 0 4098 5 0.05 0 2 0 0 receiver\sand\sdriver
`;

/** Two traces with 2 pF between them: the quiet one picks up every edge. */
export const crosstalk = String.raw`
$ 1 1e-10 2 50 5 50 1e-10
v 80 320 80 128 0 2 10000000 1.65 1.65 0 0.5
r 80 128 224 128 0 25
r 224 128 224 320 0 1000
c 224 128 384 128 0 2e-12 0
r 384 128 384 320 0 1000
w 80 320 224 320 0
w 224 320 384 320 0
g 80 320 80 352 0
O 384 128 464 128 1
x 104 96 107 99 4 14 aggressor
x 360 96 363 99 4 14 victim
x 264 168 267 171 4 14 coupling
38 4 F2 0 50 10000 Victim\simpedance
38 3 0 5e-13 1e-11 Coupling\scapacitance
o 2 8 0 4098 5 0.05 0 1 aggressor
o 8 8 0 4098 2.5 0.05 1 1 victim
`;

/**
 * The same sensor, gain and cable noise twice. Top: noise joins before the
 * ×100 amplifier (amplifier at the far end). Bottom: after it (amplifier at
 * the sensor).
 */
export const noiseBeforeOrAfter = String.raw`
$ 1 5e-6 10 50 5 50 5e-6
v 96 176 96 112 0 1 1000 0.01 0 0 0.5
g 96 176 96 192 0 0
v 96 112 256 112 0 2 20000 0.01 0 0 0.5
a 256 96 368 96 8 15 -15 1000000 0 0 100000
r 368 32 256 32 0 99000
w 368 96 368 32 0
w 256 32 256 80 0
r 256 32 160 32 0 1000
g 160 32 160 48 0 0
O 368 96 480 96 1
v 96 416 96 352 0 1 1000 0.01 0 0 0.5
g 96 416 96 432 0 0
w 96 352 256 352 0
a 256 336 368 336 8 15 -15 1000000 0 0 100000
r 368 272 256 272 0 99000
w 368 336 368 272 0
w 256 272 256 320 0
r 256 272 160 272 0 1000
g 160 272 160 288 0 0
v 368 336 496 336 0 2 20000 0.01 0 0 0.5
O 496 336 576 336 1
x 64 80 67 83 4 14 noise\sbefore\sthe\samplifier
x 368 368 371 371 4 14 noise\safter\sit
38 2 0 0.001 0.05 Noise,\stop
38 19 0 0.001 0.05 Noise,\sbottom
o 9 1 0 4098 2.5 0.1 0 1 noise\sbefore\sthe\samplifier
o 20 1 0 4098 2.5 0.1 0 1 noise\safter\sthe\samplifier
`;

// Ground-referenced against differential reception, with the same ground noise on both.
export const noisyLink = String.raw`
$ 1 5e-6 10 50 5 50 5e-6
g 64 224 64 240 0 0
v 64 224 64 176 0 1 230 2 0 0 0.5
v 64 176 64 112 0 2 1000 1.65 1.65 0 0.5
w 64 112 256 112 0
R 256 80 176 80 0 0 40 1.65 0 0 0.5
a 256 96 368 96 8 3.3 0 1000000 0 0 100000
O 368 96 480 96 1
g 64 512 64 528 0 0
v 64 512 64 464 0 1 230 2 0 0 0.5
w 64 464 144 464 0
v 64 464 64 400 0 2 1000 0.15 1.2 0 0.5
v 144 464 144 400 0 2 1000 0.15 1.2 3.141592653589793 0.5
w 64 400 64 368 0
w 64 368 256 368 0
w 144 400 144 336 0
w 144 336 256 336 0
a 256 352 368 352 8 3.3 0 1000000 0 0 100000
O 368 352 480 352 1
x 176 144 179 147 4 14 one\swire\sagainst\s1.65\sV
x 176 416 179 419 4 14 a\spair,\sone\sagainst\sthe\sother
38 1 0 0 4 Noise,\sone\swire
38 8 0 0 4 Noise,\spair
o 6 16 0 4098 5 0.1 0 1 one\swire:\sreceived
o 17 16 0 4098 5 0.1 0 1 pair:\sreceived
`;

// Two identical transmission lines: terminated on top, nearly open below.
export const lineEnds = String.raw`
$ 1 5e-11 10 50 5 50 5e-11
v 96 96 96 32 0 2 20000000 1.65 1.65 0 0.5
r 96 32 176 32 0 10
171 176 32 432 32 0 3e-9 50 64 0.0
w 96 96 176 96 0
w 432 32 496 32 0
w 432 96 496 96 0
r 496 32 496 96 0 50
g 496 96 496 112 0
O 496 32 592 32 1
v 96 256 96 192 0 2 20000000 1.65 1.65 0 0.5
r 96 192 176 192 0 10
171 176 192 432 192 0 3e-9 50 64 0.0
w 96 256 176 256 0
w 432 192 496 192 0
w 432 256 496 256 0
r 496 192 496 256 0 10000
g 496 256 496 272 0
O 496 192 592 192 1
x 208 16 211 19 4 14 50\sohm\sline,\s50\sohm\sload
x 208 176 211 179 4 14 same\sline,\salmost\sopen
38 15 0 10 1000 Load\sresistor,\sbottom
38 10 0 1 100 Driver\sresistor,\sbottom
o 6 16 0 4098 5 0.1 0 1 terminated:\sfar\send
o 15 16 0 4098 5 0.1 0 1 open:\sfar\send
`;

// Open-drain bus wire: a transistor pulls low, a resistor charges the bus capacitance.
export const openDrain = String.raw`
$ 1 2e-8 10 50 5 50 2e-8
R 256 64 256 32 0 0 40 3.3 0 0 0.5
r 256 64 256 144 0 2200
w 256 144 256 176 0
f 192 192 256 192 32 1.5 0.02
g 256 208 256 224 0
v 192 256 192 192 0 2 100000 1.65 1.65 0 0.5
g 192 256 192 272 0
w 256 144 336 144 0
c 336 144 336 224 0 2e-10 0
g 336 224 336 240 0
O 336 144 400 144 1
R 512 64 512 32 0 0 40 3.3 0 0 0.5
r 512 64 512 144 0 10000
w 512 144 512 176 0
f 448 192 512 192 32 1.5 0.02
g 512 208 512 224 0
v 448 256 448 192 0 2 100000 1.65 1.65 0 0.5
g 448 256 448 272 0
w 512 144 592 144 0
c 592 144 592 224 0 2e-10 0
g 592 224 592 240 0
O 592 144 656 144 1
x 200 304 203 307 4 14 2.2\sk\spull-up
x 456 304 459 307 4 14 pull-up\son\sa\sslider
38 1 0 500 50000 Pull-up,\sleft
38 12 0 500 50000 Pull-up,\sright
o 10 8 0 4098 5 0.1 0 1 left\swire
o 21 8 0 4098 5 0.1 0 1 right\swire
`;
