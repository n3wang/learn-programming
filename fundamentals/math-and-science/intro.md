---
sidebar_position: 1
title: Math and Science
---

# Math and Science

The quantitative bedrock underneath everything else in this library — the math and physics that algorithms, graphics, physics engines, and electronics all quietly assume you already have. This section builds that foundation up from first principles, with interactive visualizers wherever intuition is easier to build by manipulating something than by reading about it.

## Calculus

Single-variable tools that show up everywhere: extrema, Rolle, the Mean Value Theorem (Law of the Mean), and reading increasing/decreasing behavior from $f'$.

- [13. Law of the Mean · Increasing and Decreasing](/fundamentals/math-and-science/calculus/law-of-the-mean) — relative extrema, Rolle, MVT geometry, monotone from $f'$, with explorers and drills.
- [13b. Law of the Mean — Practice](/fundamentals/math-and-science/calculus/13b-law-of-the-mean-practice) — EquationWorksheet drills + guided proofs (Rolle, MVT, monotone, extended mean).
- [14. Maximum and Minimum Values](/fundamentals/math-and-science/calculus/maximum-minimum-values) — critical numbers, first/second derivative tests, absolute extrema on $[a,b]$.
- [14b. Max/Min — Practice](/fundamentals/math-and-science/calculus/14b-maximum-minimum-practice) — EquationWorksheet drills + guided proofs (domain extrema, tests, applied optimization).
- [15. Curve Sketching · Concavity · Symmetry](/fundamentals/math-and-science/calculus/curve-sketching) — $f''$ cup/cap, inflection, asymptotes, even/odd, sketching checklist.
- [15b. Curve Sketching — Practice](/fundamentals/math-and-science/calculus/15b-curve-sketching-practice) — concavity/inflection drills, tangents, cubic & rational sketches.
- [16. Review of Trigonometry](/fundamentals/math-and-science/calculus/review-of-trigonometry) — radians, unit-circle sine/cosine, addition formulas, double/half-angle, triangle laws.
- [16b. Trig Review — Practice](/fundamentals/math-and-science/calculus/16b-trigonometry-practice) — convert, arc length, evaluate, polar, proofs of addition / triangle laws.
- [17. Differentiation of Trig Functions](/fundamentals/math-and-science/calculus/diff-trig-functions) — $(\sin x)'=\cos x$, chain rule, amplitude/period, related-rate angles.
- [17b. Trig Derivatives — Practice](/fundamentals/math-and-science/calculus/17b-trig-diff-practice) — differentiate, evaluate, applications.
- [18. Inverse Trig Functions](/fundamentals/math-and-science/calculus/inverse-trig-functions) — ranges, derivatives, algebraic identities.
- [18b. Inverse Trig — Practice](/fundamentals/math-and-science/calculus/18b-inverse-trig-practice) — evaluate and differentiate arcsin/arccos/arctan.
- [19. Rectilinear & Circular Motion](/fundamentals/math-and-science/calculus/rectilinear-circular-motion) — $v=ds/dt$, $a=dv/dt$, free fall, circular $\omega$.
- [19b. Motion — Practice](/fundamentals/math-and-science/calculus/19b-motion-practice) — path analysis, total distance, free-fall drills.
- [20. Related Rates](/fundamentals/math-and-science/calculus/related-rates) — link rates via geometry; sliding ladder.
- [20b. Related Rates — Practice](/fundamentals/math-and-science/calculus/20b-related-rates-practice) — balloons, funnels, ships, shadows, troughs.
- [21. Differentials · Newton's Method](/fundamentals/math-and-science/calculus/differentials-newtons-method) — linear approx, $df$, Newton root finding.
- [21b. Differentials · Newton — Practice](/fundamentals/math-and-science/calculus/21b-differentials-newtons-practice) — cube roots, $dy$, implicit $dy/dx$, Newton.

## Computational Physics

Numerical experiments: what a computer can actually compute, and how truncation, round-off, and uncontrolled events pollute the printout.

- [3.1 Errors](/fundamentals/math-and-science/computational-physics/03-01-errors) — random, approximation, and round-off error; how floats store a mantissa and an exponent.
- [3.2 Experimental error investigation](/fundamentals/math-and-science/computational-physics/03-02-experimental-error) — approximation vs round-off vs $N$, the best step count, and the $A(N)$ vs $A(2N)$ diagnostic.
- [3.3 Errors with power series](/fundamentals/math-and-science/computational-physics/03-03-power-series) — sine by recurrence; stop when $|t_n/S_n|$ is small.
- [3.3b Series labs](/fundamentals/math-and-science/computational-physics/03-03b-series-labs) — implement, assess, reduce mod $2\pi$, and compare a bad factorial version.
- [3.4 Specular reflection and Bessel theory](/fundamentals/math-and-science/computational-physics/03-04-specular-bessel-theory) — correlated $e^{-x}$ error, closed specular orbits, Miller downward $j_\ell$.
- [3.4b Specular and Bessel labs](/fundamentals/math-and-science/computational-physics/03-04b-specular-bessel-labs) — ray paths with four-digit rounding; up vs down Bessel recursion.
- [4.1 Monte Carlo — random numbers](/fundamentals/math-and-science/computational-physics/04-01-monte-carlo-random) — LCG, random walks, brain obstacles, HP folding.
- [4.1b Monte Carlo labs](/fundamentals/math-and-science/computational-physics/04-01b-monte-carlo-labs) — period, $\langle R^{2}\\rangle$, cross terms, obstructed $R_{\mathrm{rms}}$, HP energy.
- [4.2 Spontaneous decay](/fundamentals/math-and-science/computational-physics/04-02-spontaneous-decay) — stochastic vs exponential $N(t)$; Geiger-like finite-$N$ bumps.
- [4.2b Decay labs](/fundamentals/math-and-science/computational-physics/04-02b-decay-labs) — trajectory, $\ln N$ slope vs $\lambda$, exponential vs power law.
- [4.3 Testing random distributions](/fundamentals/math-and-science/computational-physics/04-03-random-tests) — look / scatter / moments / $C(k)$ checks for a uniform RNG.
- [4.3b RNG test labs](/fundamentals/math-and-science/computational-physics/04-03b-random-test-labs) — $\sqrt{N}$ moment errors and lag-product $C(k)$.
- [5.1 Differentiation algorithms](/fundamentals/math-and-science/computational-physics/05-01-differentiation) — forward vs central differences; $O(h)$ vs $O(h^{2})$.
- [5.1b Differentiation labs](/fundamentals/math-and-science/computational-physics/05-01b-differentiation-labs) — implement both stencils; error on $\sin t$.
- [5.2 Extrapolated difference](/fundamentals/math-and-science/computational-physics/05-02-extrapolated-diff) — Richardson $D_{\mathrm{ed}}$, second derivatives, truncation vs round-off.
- [5.2b Extrapolated-difference labs](/fundamentals/math-and-science/computational-physics/05-02b-extrapolated-diff-labs) — FD/CD/ED errors; $y''$ stencils; $\log|\mathcal{E}|$ vs $\log h$.
- [5.3 Integration algorithms](/fundamentals/math-and-science/computational-physics/05-03-integration) — spectrum $N(1)$; Riemann / trap / Simpson; Romberg; $\sum w_i=b-a$.
- [5.3b Integration labs](/fundamentals/math-and-science/computational-physics/05-03b-integration-labs) — left/midpoint, trap/Simpson, Romberg, weight audit.
- [5.4 Gaussian quadrature](/fundamentals/math-and-science/computational-physics/05-04-gaussian-quadrature) — $W(x)g(x)$; Legendre nodes; mappings; degree $2N-1$ exactness.
- [5.4b Gaussian quadrature labs](/fundamentals/math-and-science/computational-physics/05-04b-gaussian-quadrature-labs) — four-point table, affine map, $\int e^{-x}$, half-line map.
- [5.5 Monte Carlo integration](/fundamentals/math-and-science/computational-physics/05-05-monte-carlo-integration) — stone throwing, $\pi$, log–log error vs trap/Simpson/Gauss.
- [5.5b Monte Carlo integration labs](/fundamentals/math-and-science/computational-physics/05-05b-monte-carlo-integration-labs) — LCG $\pi$ estimates; mean-value $\int e^{-x}$.
- [5.6 Mean-value theorem and high-D Monte Carlo](/fundamentals/math-and-science/computational-physics/05-06-mean-value-nd) — $I=(b-a)\langle f\rangle$; $\sigma_I\sim\sigma_f/\sqrt{N}$; 10D check.
- [5.6b Mean-value and high-D labs](/fundamentals/math-and-science/computational-physics/05-06b-mean-value-nd-labs) — 1D mean value; 10D single trial and 16-seed average.
- [5.7 Monte Carlo variance reduction](/fundamentals/math-and-science/computational-physics/05-07-mc-variance-reduction) — peaked $f$; control variates $\int(f-g)+J$.
- [5.7b Variance-reduction labs](/fundamentals/math-and-science/computational-physics/05-07b-mc-variance-reduction-labs) — plain vs CV for $e^{-x}$ with $g=1-x$.
- [5.8 Importance sampling](/fundamentals/math-and-science/computational-physics/05-08-importance-sampling) — $\langle f/w\rangle$; von Neumann rejection; Fig. 5.7.
- [5.8b Importance-sampling labs](/fundamentals/math-and-science/computational-physics/05-08b-importance-sampling-labs) — rejection counts; inverse-CDF importance.
- [5.9 Integration reference sketches](/fundamentals/math-and-science/computational-physics/05-09-integration-reference-sketches) — original trap / Gauss-map / rejection stubs.
- [6.1 Quantum bound states](/fundamentals/math-and-science/computational-physics/06-01-quantum-bound-states) — square-well matching; $g(E)=0$; trial-and-error search preview.
- [6.2 Bisection search](/fundamentals/math-and-science/computational-physics/06-02-bisection-search) — interval halving; linear convergence; Fig. 6.1.
- [6.2b Bisection labs](/fundamentals/math-and-science/computational-physics/06-02b-bisection-labs) — cubic root; $g(8),g(8.8)$; $E_B$; $V_0=20$.
- [6.3 Newton–Raphson search](/fundamentals/math-and-science/computational-physics/06-03-newton-raphson) — tangent update; forward-difference $f'$; backtracking; Figs. 6.2–6.3.
- [6.3b Newton–Raphson labs](/fundamentals/math-and-science/computational-physics/06-03b-newton-raphson-labs) — cubic / well roots; vs bisection iters; $V_0=20$; backtrack.
- [6.4 Magnetization search](/fundamentals/math-and-science/computational-physics/06-04-magnetization-search) — mean-field $m=\tanh(m/t)$; search $f(m,t)=0$; Fig. 6.4.
- [6.4b Magnetization labs](/fundamentals/math-and-science/computational-physics/06-04b-magnetization-labs) — bisect/Newton at $t=0.5$; $m(t)$ grid through $T_c$.
- [6.5 Lagrange interpolation](/fundamentals/math-and-science/computational-physics/06-01-lagrange-interpolation) — local polynomials through tabulated points (book §6.5).
- [7.3 Matrices in Python](/fundamentals/math-and-science/computational-physics/07-01-matrices-in-python) — lists vs NumPy; `*` vs `dot`; `linalg.solve` / `eig`.
- [7.3b Matrices in Python labs](/fundamentals/math-and-science/computational-physics/07-01b-matrices-in-python-labs) — elementwise add; matmul; elementwise `*`; Gaussian solve.
- [7.4 Tests before use](/fundamentals/math-and-science/computational-physics/07-02-tests-before-use) — $AA^{-1}\!\approx\!I$; solve checks; eigen residuals; Hilbert caution.
- [7.4b Tests-before-use labs](/fundamentals/math-and-science/computational-physics/07-02b-tests-before-use-labs) — Gauss–Jordan inverse; residuals; two rhs; eigenpair; Hilbert $N=5$.
- [7.5 Two masses on a string](/fundamentals/math-and-science/computational-physics/07-03-string-problem) — nonlinear statics; $\cos=\pm\sqrt{1-\sin^{2}}$; 2D Newton toy.
- [7.5b String-problem labs](/fundamentals/math-and-science/computational-physics/07-03b-string-problem-labs) — $\pm\sqrt{1-s^{2}}$; Newton on circle $\cap$ line.
- [7.6 Spin states and hyperfine](/fundamentals/math-and-science/computational-physics/07-04-hyperfine) — Pauli product $V$; triplet $+W$, singlet $-3W$; $\Delta E=4W$.
- [7.6b Hyperfine labs](/fundamentals/math-and-science/computational-physics/07-04b-hyperfine-labs) — build $V$; middle eigs; full spectrum; splitting factor.
- [7.7 Speeding up matrix computing](/fundamentals/math-and-science/computational-physics/07-05-matrix-speed) — timing; stride; matmul nestings; FD/CD on arrays.
- [7.7b Matrix-speed labs](/fundamentals/math-and-science/computational-physics/07-05b-matrix-speed-labs) — map / SAXPY; row vs col; SOS nestings; both matmuls; FD/CD.
- [7.8 Code-listing sketches](/fundamentals/math-and-science/computational-physics/07-06-code-listing-sketches) — original Newton-ND / hyperfine sketches (no textbook dumps).
- [8.1 Nonlinear oscillators](/fundamentals/math-and-science/computational-physics/08-01-nonlinear-oscillators) — soft α and $|x|^p$ forces; bound vs unbound.
- [8.2–8.3 ODE review and dynamic form](/fundamentals/math-and-science/computational-physics/08-02-ode-form-and-review) — order, linear vs nonlinear, $y=(x,v)$.
- [8.4 ODE algorithms](/fundamentals/math-and-science/computational-physics/08-03-ode-algorithms) — Euler, RK2 midpoint, RK4 structure; fixed $h$.
- [8.4b ODE algorithm labs](/fundamentals/math-and-science/computational-physics/08-03b-ode-algorithms-labs) — locked Euler/RK2/RK4 steps; energy digits.
- [8.5 Nonlinear oscillation solutions](/fundamentals/math-and-science/computational-physics/08-04-nonlinear-oscillation-solutions) — same steppers, new $F(x)$; period vs amplitude.
- [8.5b Nonlinear oscillation labs](/fundamentals/math-and-science/computational-physics/08-04b-nonlinear-oscillation-labs) — RK2 on $F=-x^{3}$; energy place-markers.
- [8.6 Friction, resonances, and beats](/fundamentals/math-and-science/computational-physics/08-05-friction-resonance) — $b$ vs $2m\omega_0$; beat frequency.
- [8.6b Friction and resonance labs](/fundamentals/math-and-science/computational-physics/08-05b-friction-resonance-labs) — critical $b$; $|\omega-\omega_0|/(2\pi)$.
- [8.7 ODE solver sketches](/fundamentals/math-and-science/computational-physics/08-06-ode-sketches) — original RK2/RK4/RK45/ABM structure (no VPython dumps).
- [9.1 Fourier series](/fundamentals/math-and-science/computational-physics/09-01-fourier-series) — period $T$, $(a_n,b_n)$, sawtooth / half-wave; Gibbs.
- [9.1b Fourier series labs](/fundamentals/math-and-science/computational-physics/09-01b-fourier-series-labs) — locked $b_n$, partial sums, half-wave $a_2$, power.
- [9.2 Fourier transforms](/fundamentals/math-and-science/computational-physics/09-02-fourier-transforms) — continuous FT pair; power $|Y|^2$; δ consistency.
- [9.2b Fourier transform labs](/fundamentals/math-and-science/computational-physics/09-02b-fourier-transforms-labs) — $1/\sqrt{2\pi}$; $|Y|^2$; $2\pi$ prefactor.
- [9.3 Discrete Fourier transforms](/fundamentals/math-and-science/computational-physics/09-03-discrete-fourier-transforms) — DFT sum; Nyquist; aliasing; assessment menu.
- [9.3b DFT labs](/fundamentals/math-and-science/computational-physics/09-03b-dft-labs) — $\omega_1$, $s$, coarse samples, alias match, power ratios, one DFT bin.
- [9.4 Noise filtering](/fundamentals/math-and-science/computational-physics/09-04-noise-filtering) — correlation / autocorrelation → $|S|^2$.
- [9.4b Noise filtering labs](/fundamentals/math-and-science/computational-physics/09-04b-noise-filtering-labs) — $A(0)$; $\sqrt{2\pi}$; noisy sample; $|S|^2$ from $A$.
- [9.4.3–9.4.4 Filters and sinc](/fundamentals/math-and-science/computational-physics/09-05-filters-and-sinc) — convolution theorem; RC $H(\omega)$; windowed sinc + Hamming.
- [9.4c Filter & sinc labs](/fundamentals/math-and-science/computational-physics/09-05b-filters-sinc-labs) — $|H|$; taps; Hamming; sinc center.
- [9.5 Fast Fourier transform](/fundamentals/math-and-science/computational-physics/09-06-fft) — butterflies; bit reversal; $N\log N$.
- [9.5b FFT labs](/fundamentals/math-and-science/computational-physics/09-06b-fft-labs) — cost ratio; $Z$; butterfly; bit-rev order.
- [9.6 FFT implementation](/fundamentals/math-and-science/computational-physics/09-07-fft-implementation) — $N=2^n$; $y_m=m+mi$; bitrev + stages; assessment.
- [9.6b FFT implementation labs](/fundamentals/math-and-science/computational-physics/09-07b-fft-implementation-labs) — pad length; DC; physics $Y_0$; round-trip.
- [9.8 Fourier code sketches](/fundamentals/math-and-science/computational-physics/09-08-fourier-code-sketches) — original complex DFT / real Im / FFT± sketches (no VPython dumps).
- [10.1 Wavelet analysis](/fundamentals/math-and-science/computational-physics/10-01-wavelet-analysis) — nonstationary spectra; mother/daughter wavelets.
- [10.1b Wavelet intro labs](/fundamentals/math-and-science/computational-physics/10-01b-wavelet-intro-labs) — piecewise $y(t)$; Mexican hat at 0.
- [10.2 Wave packets and uncertainty](/fundamentals/math-and-science/computational-physics/10-02-wave-packets-uncertainty) — $\Delta t\Delta\omega\gtrsim 2\pi$.
- [10.2b Wave-packet labs](/fundamentals/math-and-science/computational-physics/10-02b-wave-packets-labs) — widths; FWHM; $C$.
- [10.3 Short-time Fourier](/fundamentals/math-and-science/computational-physics/10-03-short-time-fourier) — sliding window $Y(\omega,\tau)$.
- [10.3b STFT labs](/fundamentals/math-and-science/computational-physics/10-03b-stft-labs) — box window; gated samples.
- [10.4 Wavelet transforms](/fundamentals/math-and-science/computational-physics/10-04-wavelet-transforms) — $Y(s,\tau)$; $\omega=2\pi/s$; CWT scan / scalogram.
- [10.4b Wavelet transform labs](/fundamentals/math-and-science/computational-physics/10-04b-wavelet-transforms-labs) — scale map; mother/daughter; Haar.
- [10.5 Discrete wavelet transforms](/fundamentals/math-and-science/computational-physics/10-05-discrete-wavelet-transforms) — dyadic DWT; pyramid L/H; Daub4.
- [10.5b DWT labs](/fundamentals/math-and-science/computational-physics/10-05b-dwt-labs) — taps; $\sum c_i^2$; $H$ on ramp; stages.
- [10.6 Principal components analysis](/fundamentals/math-and-science/computational-physics/10-06-principal-components) — covariance matrix $C=XX^{T}/(N-1)$; eigen PCs; Smith demo.
- [10.6b PCA labs](/fundamentals/math-and-science/computational-physics/10-06b-pca-labs) — iris warmup; Smith 2D: $C$, $\lambda_1$, PC₁, project.
- [10.7 Wavelet code sketches](/fundamentals/math-and-science/computational-physics/10-07-wavelet-code-sketches) — original Morlet CWT / Daub4 pyramid sketches (no VPython dumps).
- [10.7b Wavelet code labs](/fundamentals/math-and-science/computational-physics/10-07b-wavelet-code-labs) — Morlet; geometric $s$; CWT point; chirp; Daub4 $L$; pyramid stages.
- [11.1 Neural networks intro](/fundamentals/math-and-science/computational-physics/11-01-neural-networks-intro) — bio neurons; Perceptron; AI/ML/deep learning.
- [11.1b NN intro labs](/fundamentals/math-and-science/computational-physics/11-01b-neural-networks-intro-labs) — $10^{11}$; threshold fire.
- [11.2 Simple neural network](/fundamentals/math-and-science/computational-physics/11-02-simple-neural-network) — weighted sum; sigmoid/tanh/ReLU; 2–2–1 forward.
- [11.2b Simple NN labs](/fundamentals/math-and-science/computational-physics/11-02b-simple-nn-labs) — $\Sigma=-4$; $y\approx 0.7216$.
- [11.3 Training and backpropagation](/fundamentals/math-and-science/computational-physics/11-03-training-backprop) — MSE Loss; chain rule; SGD; meson-track toy.
- [11.3b Training labs](/fundamentals/math-and-science/computational-physics/11-03b-training-labs) — MSE; forward; $f'$; $\partial\mathcal{L}/\partial w_1$; SGD step.
- [11.4 Graphical deep net](/fundamentals/math-and-science/computational-physics/11-04-graphical-deep-net) — hierarchical pixels→pairs→lines; ReLU.
- [11.4b Deep-net labs](/fundamentals/math-and-science/computational-physics/11-04b-graphical-deep-net-labs) — vertical probe; ReLU; two-bit scores.
- [11.5 ML software (Part II)](/fundamentals/math-and-science/computational-physics/11-05-ml-software-part2) — TensorFlow tensors; sklearn columns; install sketch.
- [11.5b ML software labs](/fundamentals/math-and-science/computational-physics/11-05b-ml-software-labs) — $A=Z+N$; rank/shape; column layout.
- [11.6 TF / sklearn examples](/fundamentals/math-and-science/computational-physics/11-06-tensorflow-sklearn-examples) — mass excess; GradientTape; Hubble MSE; poly features.
- [11.6b TF / sklearn labs](/fundamentals/math-and-science/computational-physics/11-06b-tf-sklearn-labs) — excess; $\partial\mathcal{L}/\partial x$; poly $A^{2}$; mean $B/A$.
- [11.7 ML clustering](/fundamentals/math-and-science/computational-physics/11-07-ml-clustering) — $k$-means; supervised perceptron/SGD; particle masses.
- [11.7b Clustering labs](/fundamentals/math-and-science/computational-physics/11-07b-ml-clustering-labs) — assign; update centroids; $z$-score; $\eta(t)$.
- [11.8 Keras](/fundamentals/math-and-science/computational-physics/11-08-keras-deep-learning) — Dense layers; Hubble `units=1` fit.
- [11.8b Keras labs](/fundamentals/math-and-science/computational-physics/11-08b-keras-labs) — $y=wx+b$; ReLU; param count.
- [11.9 OpenCV](/fundamentals/math-and-science/computational-physics/11-09-opencv-image-processing) — RGB histograms; background subtraction.
- [11.9b OpenCV labs](/fundamentals/math-and-science/computational-physics/11-09b-opencv-labs) — $256^3$; hist count; frame MAD / mask.
- [11.10 Explore ML data](/fundamentals/math-and-science/computational-physics/11-10-explore-ml-repositories) — public physics / Kaggle / CERN sets.
- [11.11 NN code sketches](/fundamentals/math-and-science/computational-physics/11-11-nn-code-sketches) — original neuron / net / k-means / Keras sketches.
- [11.11b Sketch labs](/fundamentals/math-and-science/computational-physics/11-11b-nn-code-labs) — sigmoid neuron; 2–2–1; feature row.
- [12.1 Dirac notation](/fundamentals/math-and-science/computational-physics/12-01-dirac-notation) — kets, bras, $|0\rangle/|1\rangle$.
- [12.1b Dirac labs](/fundamentals/math-and-science/computational-physics/12-01b-dirac-notation-labs) — $2^n$; projector; conjugate bracket.
- [12.2 Qubits](/fundamentals/math-and-science/computational-physics/12-02-qubits) — Bloch sphere; tensor products.
- [12.2b Qubit labs](/fundamentals/math-and-science/computational-physics/12-02b-qubits-labs) — norm; Bloch amps; Kronecker.
- [12.3 Entanglement](/fundamentals/math-and-science/computational-physics/12-03-entanglement) — Bell; $wz=xy$; Pauli; dipole $H$.
- [12.3b Entanglement labs](/fundamentals/math-and-science/computational-physics/12-03b-entanglement-labs) — separability measure; $H_{ij}$; $X|0\rangle$.
- [12.4 Logic gates](/fundamentals/math-and-science/computational-physics/12-04-logic-gates) — classical NodeLab; X/Y/Z/H; CNOT; Bell wire.
- [12.4b Gate labs](/fundamentals/math-and-science/computational-physics/12-04b-logic-gates-labs) — XOR/NOR; $H_{00}$; phase; CNOT/CZ/Toffoli indices.
- [12.5 Cirq circuits](/fundamentals/math-and-science/computational-physics/12-05-qc-programming) — H, measure, SWAP, CNOT, Toffoli; half/full adder.
- [12.5b Cirq labs](/fundamentals/math-and-science/computational-physics/12-05b-qc-programming-labs) — $H|0\rangle$; $H^2$; half-adder $1+1$.
- [12.6 IBM Quantum](/fundamentals/math-and-science/computational-physics/12-06-ibm-quantum) — account, Composer, endianness.
- [12.7 Qiskit](/fundamentals/math-and-science/computational-physics/12-07-qiskit) — Bell circuit; Aer vs hardware; token hygiene.
- [12.7b Qiskit labs](/fundamentals/math-and-science/computational-physics/12-07b-qiskit-labs) — Bell amp; IBM `01` → $q_0$; wire H→CX.
- [12.8 QFT](/fundamentals/math-and-science/computational-physics/12-08-qft) — $\mathrm{QFT}_4$; $Z_4=-i$; H / $P$ / SWAP.
- [12.8b QFT labs](/fundamentals/math-and-science/computational-physics/12-08b-qft-labs) — $Z_4$; matrix entry; $|2\rangle=|10\rangle$.
- [12.9 Grover](/fundamentals/math-and-science/computational-physics/12-09-grover) — oracle; diffuser; $\pi\sqrt N/4$.
- [12.9b Grover labs](/fundamentals/math-and-science/computational-physics/12-09b-grover-labs) — $n=4$; $|9\rangle$; $V_8=90$.
- [12.10 Shor](/fundamentals/math-and-science/computational-physics/12-10-shor) — period finding; QPE; factor $15$.
- [12.10b Shor labs](/fundamentals/math-and-science/computational-physics/12-10b-shor-labs) — $\gcd$; $T=4$; factors $3,5$.
- [12.11 QC sketches](/fundamentals/math-and-science/computational-physics/12-11-qc-code-sketches) — dipole $H$; QFTₙ; Grover; Shor (structure only).
- [12.11b Sketch labs](/fundamentals/math-and-science/computational-physics/12-11b-qc-code-labs) — $H_{00}$; Grover $R$ with $\sqrt{16}$; `04b`.

## Visual Complex Analysis

Complex numbers as movements of the plane. A study companion to all twelve chapters of Tristan Needham's *Visual Complex Analysis*, with every figure redrawn as a slider-driven animation.

- [Overview](/fundamentals/math-and-science/visual-complex-analysis/intro) — how the interactive figures work, with a map from sections to book figures.
- [1.1 Introduction: the complex plane](/fundamentals/math-and-science/visual-complex-analysis/01-01-complex-plane) — addition and multiplication as geometry; Bombelli’s cubic.
- [1.2 Euler's formula](/fundamentals/math-and-science/visual-complex-analysis/01-02-eulers-formula) — an orbit with velocity $iZ$, and the power series as hinged rods.
- [1.3 Some applications](/fundamentals/math-and-science/visual-complex-analysis/01-03-applications) — trig identities, squares on a quadrilateral, spirals, Cotes, $\bar a b$.
- [1.4 Transformations and Euclidean geometry](/fundamentals/math-and-science/visual-complex-analysis/01-04-euclidean-geometry) — Klein, motions, reflections, similarities $z\mapsto az+b$.
- [2.1 Complex functions as transformations](/fundamentals/math-and-science/visual-complex-analysis/02-01-functions-as-mappings) — mappings and modular surfaces.
- [2.2 Polynomials](/fundamentals/math-and-science/visual-complex-analysis/02-02-polynomials) — $z^n$, nth roots, cubics, Cassinian curves.
- [2.3 Power series](/fundamentals/math-and-science/visual-complex-analysis/02-03-power-series) — the disc of convergence and the singularities at $\pm i$.
- [2.4 The exponential function](/fundamentals/math-and-science/visual-complex-analysis/02-04-exponential) — $e^{x+iy}=e^x\angle y$; grids to circles and rays.
- [2.5 Cosine and sine](/fundamentals/math-and-science/visual-complex-analysis/02-05-cosine-sine) — $\cos(iy)=\cosh y$; confocal ellipses and hyperbolas.
- [2.6 Multifunctions](/fundamentals/math-and-science/visual-complex-analysis/02-06-multifunctions) — branch points, cuts, single-valued branches.
- [2.7 The logarithm function](/fundamentals/math-and-science/visual-complex-analysis/02-07-logarithm) — $\log z=\ln|z|+i\arg z$; general powers; $i^i$.
- [2.8 Averaging over circles](/fundamentals/math-and-science/visual-complex-analysis/02-08-averaging) — centroids, polygons, Gauss’s Mean Value Theorem.
- [3.2 Inversion](/fundamentals/math-and-science/visual-complex-analysis/03-02-inversion) — circles to circles, angles reversed, spheres to spheres.
- [3.3 Applications of Inversion](/fundamentals/math-and-science/visual-complex-analysis/03-03-inversion-applications) — touching circles, a quadrilateral with orthogonal diagonals, Ptolemy.
- [3.4 The Riemann Sphere](/fundamentals/math-and-science/visual-complex-analysis/03-04-riemann-sphere) — the plane wrapped on a ball, and $\infty$ as an ordinary point.
- [3.5 Möbius: Basic Results](/fundamentals/math-and-science/visual-complex-analysis/03-05-mobius-basics) — four simple steps, circles, symmetry, the cross-ratio.
- [3.6 Möbius as Matrices](/fundamentals/math-and-science/visual-complex-analysis/03-06-mobius-matrices) — composition as matrix multiplication, and eigenvectors.
- [3.7 – 3.8 Classification](/fundamentals/math-and-science/visual-complex-analysis/03-07-mobius-classification) — elliptic, hyperbolic, loxodromic and parabolic motions.
- [3.9 Automorphisms of the Disc](/fundamentals/math-and-science/visual-complex-analysis/03-09-disc-automorphisms) — the motions of the disc, and Riemann’s mapping theorem.
- [4.1 – 4.3 The Amplitwist](/fundamentals/math-and-science/visual-complex-analysis/04-01-amplitwist-concept) — why a derivative is a small expansion with a rotation.
- [4.4 – 4.5 Complex Derivative](/fundamentals/math-and-science/visual-complex-analysis/04-04-complex-derivative) — amplitwists of $z^2$, $\bar z$ and others.
- [4.6 – 4.7 Conformal = Analytic](/fundamentals/math-and-science/visual-complex-analysis/04-06-conformal-analytic) — angles kept, sheets torn, critical points.
- [4.8 Cauchy–Riemann](/fundamentals/math-and-science/visual-complex-analysis/04-08-cauchy-riemann) — the two equations from one tiny square.
- [5.1 – 5.2 Cauchy–Riemann Revealed](/fundamentals/math-and-science/visual-complex-analysis/05-01-cauchy-riemann-revealed) — the polar form, and how rigid analytic maps are.
- [5.3 – 5.5 Rules](/fundamentals/math-and-science/visual-complex-analysis/05-03-rules-of-differentiation) — $\log z$, the chain rule, products and inverses as pictures.
- [5.6 – 5.8 Powers and eᶻ](/fundamentals/math-and-science/visual-complex-analysis/05-06-power-and-exponential) — $z^n$ and $e^z$ without a limit in sight.
- [5.9 Curvature](/fundamentals/math-and-science/visual-complex-analysis/05-09-curvature) — how a map bends lines: one number for all directions.
- [5.10 Celestial Mechanics](/fundamentals/math-and-science/visual-complex-analysis/05-10-celestial-mechanics) — elliptical orbits, and from Hooke’s law to Newton’s.
- [5.11 Analytic Continuation](/fundamentals/math-and-science/visual-complex-analysis/05-11-analytic-continuation) — one function from a scrap of information, and reflection.
- [6.1 Parallels and Curvature](/fundamentals/math-and-science/visual-complex-analysis/06-01-curved-surfaces) — parallels, bending a sheet, Gauss’s curvature.
- [6.2 Spherical Geometry](/fundamentals/math-and-science/visual-complex-analysis/06-02-spherical-geometry) — rotations as reflections, as Möbius maps, as quaternions.
- [6.3 The Hyperbolic Plane](/fundamentals/math-and-science/visual-complex-analysis/06-03-hyperbolic-plane) — the tractrix, its surface, and a map of it on the half-plane.
- [6.3 Hyperbolic Motions](/fundamentals/math-and-science/visual-complex-analysis/06-04-hyperbolic-motions) — h-rotations, limit rotations, h-translations, triangles.
- [6.3 Disc, Hemisphere, Space](/fundamentals/math-and-science/visual-complex-analysis/06-05-disc-and-space-models) — Poincaré’s disc, Klein’s disc, hyperbolic space.
- [7.1 Winding Numbers](/fundamentals/math-and-science/visual-complex-analysis/07-01-winding-number) — counting turns, the crossing rule, Hopf’s theorem.
- [7.4 The Argument Principle](/fundamentals/math-and-science/visual-complex-analysis/07-04-argument-principle) — counting roots by looking at a loop.
- [7.6 Rouché and Maxima](/fundamentals/math-and-science/visual-complex-analysis/07-06-rouche-and-maxima) — a dog on a lead, and why maxima sit on the edge.
- [7.8 Schwarz–Pick Lemma](/fundamentals/math-and-science/visual-complex-analysis/07-08-schwarz-pick) — analytic maps of the disc never increase h-distance.
- [7.9 Generalized Argument Principle](/fundamentals/math-and-science/visual-complex-analysis/07-09-generalized-argument-principle) — poles count negatively; essential singularities.
- [8.3 The Complex Integral](/fundamentals/math-and-science/visual-complex-analysis/08-02-complex-integral) — a sum of little turned arrows.
- [8.4 Inversion and Powers](/fundamentals/math-and-science/visual-complex-analysis/08-04-inversion-conjugation-powers) — why $2\pi i$, area from $\bar z$, and powers.
- [8.8 The Fundamental Theorem](/fundamentals/math-and-science/visual-complex-analysis/08-08-fundamental-theorem) — antiderivatives, $\log$ as an integral, parts.
- [8.10 Cauchy's Theorem](/fundamentals/math-and-science/visual-complex-analysis/08-10-cauchy-theorem) — a net of small squares that all cancel.
- [9.1 Cauchy's Formula](/fundamentals/math-and-science/visual-complex-analysis/09-01-cauchy-formula) — the rim decides everything inside.
- [9.2 Taylor Series](/fundamentals/math-and-science/visual-complex-analysis/09-02-taylor-series) — all derivatives at once, and power series.
- [9.3 Calculus of Residues](/fundamentals/math-and-science/visual-complex-analysis/09-03-calculus-of-residues) — real integrals and $\sum1/n^2$ from poles.
- [9.4 Laurent Series](/fundamentals/math-and-science/visual-complex-analysis/09-04-laurent-series) — series in a ring.
- [10.1 Vector Fields](/fundamentals/math-and-science/visual-complex-analysis/10-01-vector-fields) — a function as arrows, and as a flow.
- [10.2 The Index](/fundamentals/math-and-science/visual-complex-analysis/10-02-index) — a whole number for each singular point.
- [10.3 Poincaré–Hopf](/fundamentals/math-and-science/visual-complex-analysis/10-03-poincare-hopf) — hairy balls, doughnuts, and $V-E+F$.
- [11.1 Flux and Work](/fundamentals/math-and-science/visual-complex-analysis/11-01-flux-and-work) — divergence, curl, Gauss and Stokes.
- [11.2 Pólya's Field](/fundamentals/math-and-science/visual-complex-analysis/11-02-polya-vector-field) — $\int H\,dz$ = work + $i$ flux.
- [11.2 Multipoles](/fundamentals/math-and-science/visual-complex-analysis/11-02b-multipoles) — poles as sources, vortices, dipoles and quadrupoles.
- [11.3 The Complex Potential](/fundamentals/math-and-science/visual-complex-analysis/11-03-complex-potential) — one analytic function for a whole flow.
- [12.1–12.2 Harmonic Duals](/fundamentals/math-and-science/visual-complex-analysis/12-01-harmonic-duals) — helicoid to catenoid, and a test with squares.
- [12.3–12.4 Complex Gradient](/fundamentals/math-and-science/visual-complex-analysis/12-03-complex-gradient) — $\nabla$ as a complex number, curvature as a flow.
- [12.5 Flow Around an Obstacle](/fundamentals/math-and-science/visual-complex-analysis/12-05-flow-around-obstacles) — spinning cylinders, image sources, ellipses.
- [12.6 Riemann's Mapping Theorem](/fundamentals/math-and-science/visual-complex-analysis/12-06-riemann-mapping) — a fluid finds the conformal map.
- [12.7 Dirichlet's Problem](/fundamentals/math-and-science/visual-complex-analysis/12-07-dirichlet-problem) — temperature as what a hyperbolic observer sees.

## Group Theory

Symmetry as something you can calculate with. A study companion to Stephan Rosebrock's *Visual Group Theory*, with every idea redrawn as a slider-driven figure.

- [Overview](/fundamentals/math-and-science/group-theory/intro) — how the figures work, with a map from sections to book figures.
- [1.1 Isometries](/fundamentals/math-and-science/group-theory/01-01-isometries) — turns, flips, shifts and glides.
- [1.2 Figures & Permutations](/fundamentals/math-and-science/group-theory/01-02-figures-and-permutations) — corners that change places, and one move after another.
- [1.3 Structure of Isometries](/fundamentals/math-and-science/group-theory/01-03-structure-of-isometries) — every movement made from at most three mirrors.
- [1.4 Higher Dimensions](/fundamentals/math-and-science/group-theory/01-04-higher-dimensions) — the 24 turns and the mirrors of a cube.
- [2.1 Definition of a Group](/fundamentals/math-and-science/group-theory/02-01-groups) — three rules, dihedral groups, a room of mirrors.
- [2.2 Order & Abelian Groups](/fundamentals/math-and-science/group-theory/02-02-order-and-abelian) — when the order of two moves matters.
- [2.3 Cyclic Groups](/fundamentals/math-and-science/group-theory/02-03-cyclic-groups) — clocks, and friezes that never end.
- [2.4 Properties of Groups](/fundamentals/math-and-science/group-theory/02-04-properties-of-groups) — group tables as sudokus, socks and shoes.
- [2.5 Order of an Element](/fundamentals/math-and-science/group-theory/02-05-order-of-elements) — cycles as wheels that turn together.
- [3.1 Subgroups](/fundamentals/math-and-science/group-theory/03-01-subgroups) — figures inside figures, and a map of all subgroups.
- [3.2 Cosets](/fundamentals/math-and-science/group-theory/03-02-cosets) — a polygon cut into equal parts, and Lagrange’s theorem.
- [3.3 Homomorphisms](/fundamentals/math-and-science/group-theory/03-03-homomorphisms) — a number line wrapped around a clock.
- [3.4 Normal Subgroups](/fundamentals/math-and-science/group-theory/03-04-normal-subgroups) — left against right, and tables made of blocks.
- [3.5 Translations](/fundamentals/math-and-science/group-theory/03-05-translations) — each movement as a turn and a shift.
- [4.1 Symmetric Group](/fundamentals/math-and-science/group-theory/04-01-symmetric-group) — strings and rings: even and odd permutations.
- [4.2 Operations on Sets](/fundamentals/math-and-science/group-theory/04-02-group-actions) — where a point can go.
- [4.3 Conjugation](/fundamentals/math-and-science/group-theory/04-03-conjugation) — the same movement, seen from elsewhere.
- [4.4 Orbit and Stabilizer](/fundamentals/math-and-science/group-theory/04-04-orbit-stabilizer) — counting the symmetries of solids, and the class equation.
- [4.5 Cayley Graphs](/fundamentals/math-and-science/group-theory/04-05-cayley-graphs) — maps of groups, also drawn on solids.
- [4.6 Decomposition of the Plane](/fundamentals/math-and-science/group-theory/04-06-plane-decompositions) — tilings with one triangle for each element, and wallpapers.
- [5.1 Presentations](/fundamentals/math-and-science/group-theory/05-01-presentations) — words as walks, relations as round trips.
- [5.2 Free Groups](/fundamentals/math-and-science/group-theory/05-02-free-groups) — endless trees and a game of ping-pong.
- [5.3 Tietze & Decidability](/fundamentals/math-and-science/group-theory/05-03-tietze-and-decidability) — one group with many faces, and questions no computer can answer.
- [6.1 Direct Product](/fundamentals/math-and-science/group-theory/06-01-direct-product) — two clocks at once, and the turns of a box.
- [6.2 Free Product](/fundamentals/math-and-science/group-theory/06-02-free-product) — two kinds of mirrors, and triangles joined like a tree.
- [6.3 Semidirect Product](/fundamentals/math-and-science/group-theory/06-03-semidirect-product) — rings that run backwards or with longer steps.
- [6.4 Discontinuous Groups](/fundamentals/math-and-science/group-theory/06-04-discontinuous-groups) — lattices, and shifts that crowd together.
- [7.1 A Family of Examples](/fundamentals/math-and-science/group-theory/07-01-an-example) — a family of groups that can collapse.
- [7.2 Sylow Theorems](/fundamentals/math-and-science/group-theory/07-02-sylow-theorems) — which subgroups a finite group must have.
- [7.3 Groups of Small Order](/fundamentals/math-and-science/group-theory/07-03-small-groups) — all groups with up to 15 elements.
- [7.4 The Orthogonal Group](/fundamentals/math-and-science/group-theory/07-04-orthogonal-group) — rosettes, and why crystals have no fivefold turns.
- [7.5 Decompositions of the Sphere](/fundamentals/math-and-science/group-theory/07-05-regular-spheres) — the Platonic solids as maps on a ball.
- [7.6 Counting Orbits](/fundamentals/math-and-science/group-theory/07-06-counting-orbits) — necklaces and painted cubes.
- [8.1 Commutators](/fundamentals/math-and-science/group-theory/08-01-commutators) — walks that close only if the order does not matter.
- [8.2 Abelian Groups](/fundamentals/math-and-science/group-theory/08-02-finite-abelian-groups) — sorting prime powers into one normal form.
- [8.3 Solvable Groups](/fundamentals/math-and-science/group-theory/08-03-solvable-groups) — peeling groups like onions, and a walk that climbs.
- [9.1 Axiomatic Geometry](/fundamentals/math-and-science/group-theory/09-01-axiomatic-geometry) — many parallels, and a ruler that shrinks.
- [9.2 Isometries of the Hyperbolic Plane](/fundamentals/math-and-science/group-theory/09-02-hyperbolic-isometries) — a new kind of rotation, and triangles that are always thin.
- [9.3 Hyperbolic Decompositions](/fundamentals/math-and-science/group-theory/09-03-hyperbolic-tilings) — infinitely many tilings, and groups of three mirrors.
- [10.1 Van Kampen Diagrams](/fundamentals/math-and-science/group-theory/10-01-van-kampen-diagrams) — proofs made of tiles.
- [10.2 Quasi-Isometries](/fundamentals/math-and-science/group-theory/10-02-quasi-isometries) — groups seen from far away.
- [10.3 Isoperimetric Inequalities](/fundamentals/math-and-science/group-theory/10-03-isoperimetric-inequalities) — how much a fence can enclose.
- [10.4 Hyperbolic Groups](/fundamentals/math-and-science/group-theory/10-04-hyperbolic-groups) — thin triangles, and a greedy method for words.
- [10.5 Combings](/fundamentals/math-and-science/group-theory/10-05-combings) — two walkers who stay close together.

## Linear Algebra

Vectors, maps and the directions they keep. A study companion to Sheldon Axler's *Linear Algebra Done Right*, with every idea drawn as a slider-driven figure.

- [Overview](/fundamentals/math-and-science/linear-algebra/intro) — how the figures work, with a map from sections to the book.
- [1.1 Lists of Numbers](/fundamentals/math-and-science/linear-algebra/01-01-lists-of-numbers) — arrows that add, and lists too long to draw.
- [1.2 Vector Spaces](/fundamentals/math-and-science/linear-algebra/01-02-vector-spaces) — functions as vectors, and a space where 1 is the zero vector.
- [1.3 Subspaces](/fundamentals/math-and-science/linear-algebra/01-03-subspaces) — six sets put to the test.
- [1.4 Sums and Direct Sums](/fundamentals/math-and-science/linear-algebra/01-04-sums-of-subspaces) — two lines that fill a plane, and the one way to split a vector.
- [2.1 Span and Independence](/fundamentals/math-and-science/linear-algebra/02-01-span-and-independence) — what a list can reach, and when a vector is too many.
- [2.2 Bases](/fundamentals/math-and-science/linear-algebra/02-02-bases) — one arrow with two addresses, and three bases for one curve.
- [2.3 Dimension](/fundamentals/math-and-science/linear-algebra/02-03-dimension) — counting the directions of planes that meet.
- [3.1 Linear Maps](/fundamentals/math-and-science/linear-algebra/03-01-linear-maps) — a grid that follows two arrows, and maps that are not linear.
- [3.2 Null Space and Range](/fundamentals/math-and-science/linear-algebra/03-02-null-space-and-range) — lines that shrink to points.
- [3.3 Matrices](/fundamentals/math-and-science/linear-algebra/03-03-matrices) — row times column, and why the order matters.
- [3.4 Invertible Maps](/fundamentals/math-and-science/linear-algebra/03-04-invertibility-and-change-of-basis) — doing and undoing, and one map with two matrices.
- [3.5 Products and Quotients](/fundamentals/math-and-science/linear-algebra/03-05-products-and-quotients) — parallel lines that are added like numbers.
- [3.6 Duality](/fundamentals/math-and-science/linear-algebra/03-06-duality) — rulers for vectors, and the transpose working backwards.
- [4.1 Polynomials](/fundamentals/math-and-science/linear-algebra/04-01-polynomials) — roots that meet and leave the real line.
- [5.1 Eigenvalues](/fundamentals/math-and-science/linear-algebra/05-01-eigenvalues) — a hunt for directions that do not turn.
- [5.2 The Minimal Polynomial](/fundamentals/math-and-science/linear-algebra/05-02-minimal-polynomial) — the list v, Tv, T²v and the polynomial behind it.
- [5.3 Upper-Triangular Matrices](/fundamentals/math-and-science/linear-algebra/05-03-triangular-matrices) — eigenvalues on the diagonal.
- [5.4 Diagonalizable Operators](/fundamentals/math-and-science/linear-algebra/05-04-diagonalizable-operators) — three easy steps, Fibonacci numbers and discs for eigenvalues.
- [5.5 Commuting Operators](/fundamentals/math-and-science/linear-algebra/05-05-commuting-operators) — two operators that share their directions.
- [6.1 Inner Products](/fundamentals/math-and-science/linear-algebra/06-01-inner-products) — shadows, and circles that look like ellipses.
- [6.2 Orthonormal Bases](/fundamentals/math-and-science/linear-algebra/06-02-orthonormal-bases) — a crooked basis that is straightened step by step.
- [6.3 Projections](/fundamentals/math-and-science/linear-algebra/06-03-projections-and-best-approximation) — the closest point, the best polynomial and the best line.
- [7.1 Adjoints](/fundamentals/math-and-science/linear-algebra/07-01-adjoints-and-normal-operators) — an operator that changes sides.
- [7.2 The Spectral Theorem](/fundamentals/math-and-science/linear-algebra/07-02-spectral-theorem) — symmetric matrices and perpendicular axes.
- [7.3 Positive Operators](/fundamentals/math-and-science/linear-algebra/07-03-positive-operators) — bowls, valleys and saddles.
- [7.4 Isometries and QR](/fundamentals/math-and-science/linear-algebra/07-04-isometries-and-qr) — a shear followed by a turn.
- [7.5 Singular Values](/fundamentals/math-and-science/linear-algebra/07-05-singular-value-decomposition) — turn, stretch, turn: what every matrix does.
- [7.6 Using Singular Values](/fundamentals/math-and-science/linear-algebra/07-06-using-singular-values) — a picture from a few pieces, and a ball that becomes an ellipsoid.
- [8.1 Generalized Eigenvectors](/fundamentals/math-and-science/linear-algebra/08-01-generalized-eigenvectors) — vectors that die step by step.
- [8.2 Generalized Eigenspaces](/fundamentals/math-and-science/linear-algebra/08-02-generalized-eigenspaces) — a space that splits into a plane and a line.
- [8.3 Jordan Form](/fundamentals/math-and-science/linear-algebra/08-03-jordan-form) — five operators told apart by chains of dots.
- [8.4 The Trace](/fundamentals/math-and-science/linear-algebra/08-04-trace) — a flow that makes areas grow.
- [9.1 Bilinear Forms](/fundamentals/math-and-science/linear-algebra/09-01-bilinear-and-quadratic-forms) — a form split into two halves.
- [9.2 Alternating Forms](/fundamentals/math-and-science/linear-algebra/09-02-alternating-forms) — area with a sign, and six ways to place three rooks.
- [9.3 Determinants](/fundamentals/math-and-science/linear-algebra/09-03-determinants) — the volume of a slanted box.
- [9.4 Tensor Products](/fundamentals/math-and-science/linear-algebra/09-04-tensor-products) — a table of products.

## Abstract Algebra

Groups, rings, modules, fields and representations. A study companion to Dummit and Foote's *Abstract Algebra*, with tables, lattices and number grids that you can change with sliders.

- [Overview](/fundamentals/math-and-science/abstract-algebra/intro) — how the figures work, with a map from sections to the book.
- [0.1 The Integers](/fundamentals/math-and-science/abstract-algebra/00-01-integers) — a rectangle cut into squares.
- [0.2 Clock Arithmetic](/fundamentals/math-and-science/abstract-algebra/00-02-clock-arithmetic) — which steps on a clock can be undone.
- [1.1 A Tour of Groups](/fundamentals/math-and-science/abstract-algebra/01-01-tour-of-groups) — six small groups and their coloured tables.
- [2.1 Centralizers](/fundamentals/math-and-science/abstract-algebra/02-01-centralizers) — who commutes with whom.
- [2.2 Subgroup Lattices](/fundamentals/math-and-science/abstract-algebra/02-02-subgroup-lattices) — all subgroups in one picture.
- [3.1 Quotient Groups](/fundamentals/math-and-science/abstract-algebra/03-01-quotient-groups) — a table that falls into blocks.
- [3.2 Composition Series](/fundamentals/math-and-science/abstract-algebra/03-02-composition-series) — a group taken apart, in any order.
- [4.1 The Class Equation](/fundamentals/math-and-science/abstract-algebra/04-01-class-equation) — a group sorted by conjugacy classes.
- [4.2 Sylow's Theorems](/fundamentals/math-and-science/abstract-algebra/04-02-sylow) — subgroups of prime power order, and how many there are.
- [5.1 Abelian Groups](/fundamentals/math-and-science/abstract-algebra/05-01-abelian-groups) — every abelian group of a given order.
- [5.2 Semidirect Products](/fundamentals/math-and-science/abstract-algebra/05-02-semidirect-products) — one group that moves another.
- [6.1 Nilpotent and Solvable Groups](/fundamentals/math-and-science/abstract-algebra/06-01-nilpotent-and-solvable) — commutators of commutators.
- [7.1 Rings](/fundamentals/math-and-science/abstract-algebra/07-01-rings) — units in green and zero divisors in orange.
- [7.2 Polynomial and Matrix Rings](/fundamentals/math-and-science/abstract-algebra/07-02-polynomial-and-matrix-rings) — polynomials multiplied along diagonals.
- [7.3 Quotient Rings](/fundamentals/math-and-science/abstract-algebra/07-03-quotient-rings) — Gaussian integers coloured by a tilted grid.
- [7.4 Prime and Maximal Ideals](/fundamentals/math-and-science/abstract-algebra/07-04-ideals) — ideals of the integers, where larger means divisor.
- [7.5 Fractions](/fundamentals/math-and-science/abstract-algebra/07-05-fractions) — a fraction as a ray through many pairs.
- [7.6 The Chinese Remainder Theorem](/fundamentals/math-and-science/abstract-algebra/07-06-chinese-remainder) — a walk that visits every cell of a table.
- [8.1 Euclidean Domains](/fundamentals/math-and-science/abstract-algebra/08-01-euclidean-domains) — division with remainder in the complex plane.
- [8.2 Principal Ideal Domains](/fundamentals/math-and-science/abstract-algebra/08-02-principal-ideal-domains) — an ideal with the wrong shape.
- [8.3 Unique Factorization](/fundamentals/math-and-science/abstract-algebra/08-03-unique-factorization) — the pattern of the Gaussian primes.
- [9.1 Polynomials over a Field](/fundamentals/math-and-science/abstract-algebra/09-01-polynomials-over-fields) — long division modulo a prime.
- [9.2 Irreducible Polynomials](/fundamentals/math-and-science/abstract-algebra/09-02-irreducibility) — two tests for polynomials that cannot be factored.
- [9.3 Gröbner Bases](/fundamentals/math-and-science/abstract-algebra/09-03-groebner-bases) — two curves and a staircase of monomials.
- [10.1 Modules](/fundamentals/math-and-science/abstract-algebra/10-01-modules) — polynomials that act on arrows.
- [10.2 Free Modules](/fundamentals/math-and-science/abstract-algebra/10-02-free-modules) — a coloured lattice and the kernel inside it.
- [10.3 Tensor Products](/fundamentals/math-and-science/abstract-algebra/10-03-tensor-products) — why a product of two modules can vanish.
- [10.4 Exact Sequences](/fundamentals/math-and-science/abstract-algebra/10-04-exact-sequences) — the same two ends with different middles.
- [11.1 Spaces over Any Field](/fundamentals/math-and-science/abstract-algebra/11-01-spaces-over-any-field) — a plane with 25 points and 6 lines.
- [11.2 Exterior Algebra](/fundamentals/math-and-science/abstract-algebra/11-02-exterior-algebra) — a parallelogram and its three shadows.
- [12.1 Modules over PIDs](/fundamentals/math-and-science/abstract-algebra/12-01-modules-over-pids) — a lattice of relations and the group that is left.
- [12.2 Canonical Forms](/fundamentals/math-and-science/abstract-algebra/12-02-canonical-forms) — blocks that need no eigenvalues.
- [13.1 Field Extensions](/fundamentals/math-and-science/abstract-algebra/13-01-field-extensions) — tables of fields with 4, 8 and 9 elements.
- [13.2 Degrees](/fundamentals/math-and-science/abstract-algebra/13-02-algebraic-extensions) — a basis made from two bases.
- [13.3 Compass and Straightedge](/fundamentals/math-and-science/abstract-algebra/13-03-compass-and-straightedge) — a square root drawn with a half circle.
- [13.4 Splitting Fields](/fundamentals/math-and-science/abstract-algebra/13-04-splitting-fields) — all zeros of xⁿ − a on a circle.
- [13.5 Separable Polynomials](/fundamentals/math-and-science/abstract-algebra/13-05-separable-extensions) — the triangle of Pascal modulo a prime.
- [13.6 Cyclotomic Polynomials](/fundamentals/math-and-science/abstract-algebra/13-06-cyclotomic-extensions) — roots of 1, sorted by order.
- [14.1 Automorphisms](/fundamentals/math-and-science/abstract-algebra/14-01-automorphisms) — four numbers that cannot be told apart.
- [14.2 The Fundamental Theorem](/fundamentals/math-and-science/abstract-algebra/14-02-fundamental-theorem) — fields and groups in two matching lattices.
- [14.3 Finite Fields](/fundamentals/math-and-science/abstract-algebra/14-03-finite-fields) — orbits of x ↦ xᵖ on a circle.
- [14.4 The Primitive Element](/fundamentals/math-and-science/abstract-algebra/14-04-primitive-element) — one generator instead of two.
- [14.5 The 17-gon](/fundamentals/math-and-science/abstract-algebra/14-05-regular-polygons) — sixteen roots, halved four times.
- [14.6 Discriminants and Cubics](/fundamentals/math-and-science/abstract-algebra/14-06-galois-groups-of-polynomials) — the discriminant of a cubic and its zeros.
- [14.7 The Quintic](/fundamentals/math-and-science/abstract-algebra/14-07-insolvability-of-the-quintic) — five zeros, a swap and a 5-cycle.
- [14.8 Computing Galois Groups](/fundamentals/math-and-science/abstract-algebra/14-08-computing-galois-groups) — a group guessed from the first primes.
- [14.9 Transcendental Extensions](/fundamentals/math-and-science/abstract-algebra/14-09-transcendental-extensions) — rational points on a circle.
- [15.1 Affine Varieties](/fundamentals/math-and-science/abstract-algebra/15-01-affine-varieties) — six curves and their pieces.
- [15.2 Radicals](/fundamentals/math-and-science/abstract-algebra/15-02-radicals) — two points that melt into one.
- [15.3 The Nullstellensatz](/fundamentals/math-and-science/abstract-algebra/15-03-integral-extensions) — a curve that is smoothed, and a good projection.
- [15.4 Localization](/fundamentals/math-and-science/abstract-algebra/15-04-localization) — which denominators are allowed.
- [15.5 The Prime Spectrum](/fundamentals/math-and-science/abstract-algebra/15-05-prime-spectrum) — a number as a function on the primes.
- [16.1 Discrete Valuations](/fundamentals/math-and-science/abstract-algebra/16-01-valuation-rings) — circles inside circles: distances for p = 2 and 3.
- [16.2 Dedekind Domains](/fundamentals/math-and-science/abstract-algebra/16-02-dedekind-domains) — the number 6 and its four prime ideals.
- [17.1 Homology](/fundamentals/math-and-science/abstract-algebra/17-01-homology) — holes counted with matrices.
- [17.2 Ext and Tor](/fundamentals/math-and-science/abstract-algebra/17-02-ext-and-tor) — what multiplication by n loses.
- [17.3 Group Cohomology](/fundamentals/math-and-science/abstract-algebra/17-03-group-cohomology) — the carry from school as a cocycle.
- [18.1 Representations](/fundamentals/math-and-science/abstract-algebra/18-01-representations) — six arrows, a fixed line and a fixed plane.
- [18.2 The Group Ring](/fundamentals/math-and-science/abstract-algebra/18-02-group-ring) — coloured blocks whose areas add up to the order.
- [18.3 Characters](/fundamentals/math-and-science/abstract-algebra/18-03-characters) — two perpendicular rows of numbers.
- [19.1 Character Tables](/fundamentals/math-and-science/abstract-algebra/19-01-character-tables) — tables of seven groups, and products of characters.
- [19.2 Burnside's Theorem](/fundamentals/math-and-science/abstract-algebra/19-02-burnside-theorem) — the orders from 1 to 180.
- [19.3 Induced Characters](/fundamentals/math-and-science/abstract-algebra/19-03-induced-characters) — from a cyclic subgroup to the whole group.

## Planned Topics

### Calculus
- Derivatives as rates of change, integrals as accumulation
- Limits and continuity
- Multivariable calculus: gradients, partial derivatives, and optimization

### Probability and Statistics
- Random variables, distributions, and expectation
- Bayes' theorem — interactive demo
- Hypothesis testing and confidence intervals

### Physics Fundamentals
- Kinematics and Newtonian mechanics
- Energy, momentum, and conservation laws
- Waves, oscillations, and basic electromagnetism
