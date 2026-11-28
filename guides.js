/* Study guides (own notes, no course files): shown in the "Midterm guide" tab, printable as PDF. */
(function (G) {
'use strict';
const chem1 = String.raw`
<h2>Chemistry — Midterm 1 study guide</h2>
<p class="small muted">Covers exactly the topics announced by Prof. Kriegel for the first midterm: the atom, the chemical bond, inorganic nomenclature, stoichiometry and gases. Own summary for revision: check details against the lecture slides. Practice with <b>Computer test → Midterm 1</b> and the <b>Practice</b> tab.</p>
<div class="row noprint" style="gap:6px;flex-wrap:wrap;margin:8px 0">
  <button class="btn" data-jump="g-atom">1 Atom</button><button class="btn" data-jump="g-config">2 Configurations</button><button class="btn" data-jump="g-periodic">3 Periodic table</button>
  <button class="btn" data-jump="g-bond">4 Bonds</button><button class="btn" data-jump="g-geom">5 Geometry</button><button class="btn" data-jump="g-nom">6 Nomenclature</button>
  <button class="btn" data-jump="g-stoich">7 Stoichiometry</button><button class="btn" data-jump="g-gas">8 Gases</button><button class="btn" data-jump="g-traps">Traps</button></div>

<h3 id="g-atom">1. The atom — atomic theory and mass problems</h3>
<ul>
<li><b>Models:</b> Dalton (indivisible atoms, fixed mass ratios) → Thomson (electrons, "plum pudding") → Rutherford (gold foil: small, dense, positive nucleus) → Bohr (quantized orbits, \(E_n=-2.18\times10^{-18}\,\text{J}/n^2\) for H) → quantum-mechanical model (orbitals = probability regions, Schrödinger, Heisenberg).</li>
<li><b>Particles:</b> proton \(+1\), 1.0073 u; neutron 0, 1.0087 u; electron \(-1\), \(5.49\times10^{-4}\) u. \(1\,\text{u}=1.6605\times10^{-24}\,\text{g}\).</li>
<li>\(Z\) = atomic number = protons; \(A\) = mass number = protons + neutrons; neutrons \(=A-Z\); ion: electrons \(=Z-\text{charge}\). Notation \(\ce{^{A}_{Z}X^{q}}\).</li>
<li><b>Isotopes</b> = same \(Z\), different \(A\). Average atomic mass \(\bar M=\sum_i x_i M_i\) (\(x_i\) = abundance as a fraction).
  <br><i>Example:</i> Cl = 75.78 % \(^{35}\)Cl (34.969 u) + 24.22 % \(^{37}\)Cl (36.966 u) → \(0.7578\cdot34.969+0.2422\cdot36.966=35.45\) u. With two isotopes and one unknown abundance: \(x\,M_1+(1-x)M_2=\bar M\).</li>
<li>Mass of one atom \(=M/N_A\) (g); number of atoms in \(m\) grams \(=\dfrac{m}{M}N_A\), \(N_A=6.022\times10^{23}\,\text{mol}^{-1}\).</li>
<li><b>Light:</b> \(c=\lambda\nu\), \(E=h\nu=hc/\lambda\), \(h=6.626\times10^{-34}\) J·s. Energy per mole of photons \(=N_A h\nu\).</li>
</ul>

<h3 id="g-config">2. Quantum numbers and electron configuration</h3>
<table><tr><th>Number</th><th>Values</th><th>Meaning</th></tr>
<tr><td>\(n\)</td><td>1, 2, 3, …</td><td>shell, size and energy</td></tr>
<tr><td>\(l\)</td><td>0 … \(n-1\) (s, p, d, f)</td><td>subshell, orbital shape</td></tr>
<tr><td>\(m_l\)</td><td>\(-l\) … \(+l\)</td><td>orientation; \(2l+1\) orbitals per subshell</td></tr>
<tr><td>\(m_s\)</td><td>\(+\tfrac12,-\tfrac12\)</td><td>spin</td></tr></table>
<ul>
<li>Shell \(n\): \(n^2\) orbitals, \(2n^2\) electrons. Subshell capacity: s 2, p 6, d 10, f 14. Nodes: total \(n-1\), angular \(l\), radial \(n-l-1\).</li>
<li><b>Pauli:</b> no two electrons with the same 4 quantum numbers (max 2 per orbital, opposite spins). <b>Hund:</b> fill degenerate orbitals singly first, parallel spins. <b>Aufbau</b> (Madelung \(n+l\) rule): 1s 2s 2p 3s 3p 4s 3d 4p 5s 4d 5p 6s 4f 5d 6p 7s 5f 6d 7p.</li>
<li><b>Exceptions:</b> Cr [Ar] 3d<sup>5</sup>4s<sup>1</sup>, Cu [Ar] 3d<sup>10</sup>4s<sup>1</sup> (also Mo, Ag, Au): half-filled/filled d is more stable.</li>
<li><b>Ions:</b> cations lose electrons from the highest \(n\) first: Fe [Ar]3d<sup>6</sup>4s<sup>2</sup> → Fe<sup>2+</sup> [Ar]3d<sup>6</sup>, Fe<sup>3+</sup> [Ar]3d<sup>5</sup>. Isoelectronic species: same electron count (e.g. O<sup>2−</sup>, F<sup>−</sup>, Ne, Na<sup>+</sup>, Mg<sup>2+</sup>; radius decreases as \(Z\) grows).</li>
<li>Unpaired electrons → paramagnetic; all paired → diamagnetic. Valence electrons of main-group elements = group number (last digit).</li>
</ul>

<h3 id="g-periodic">3. Periodic table, families and periodic properties</h3>
<ul>
<li>Blocks: s (groups 1–2), p (13–18), d (3–12, transition metals), f (lanthanides/actinides). Period = highest \(n\).</li>
<li>Families: 1 alkali metals (ns<sup>1</sup>, +1), 2 alkaline-earth (ns<sup>2</sup>, +2), 15 pnictogens, 16 chalcogens, 17 halogens (ns<sup>2</sup>np<sup>5</sup>, −1), 18 noble gases (full shell). Metals left, non-metals right (upper), metalloids on the staircase (B, Si, Ge, As, Sb, Te).</li>
<li><b>Effective nuclear charge</b> \(Z_\text{eff}=Z-S\) grows along a period → explains the trends.</li>
</ul>
<table><tr><th>Property</th><th>Along a period →</th><th>Down a group ↓</th><th>Highest</th></tr>
<tr><td>Atomic radius</td><td>decreases</td><td>increases</td><td><b>Cs</b> (bottom left; Fr is radioactive)</td></tr>
<tr><td>Ionization energy</td><td>increases (dips: B &lt; Be, O &lt; N)</td><td>decreases</td><td><b>He</b> (top right)</td></tr>
<tr><td>Electron affinity (energy released)</td><td>generally more negative</td><td>generally less negative</td><td><b>Cl</b> (−349 kJ/mol; exception: not F)</td></tr>
<tr><td>Electronegativity (Pauling)</td><td>increases</td><td>decreases</td><td><b>F</b> (4.0, top right)</td></tr>
<tr><td>Metallic character</td><td>decreases</td><td>increases</td><td><b>Cs</b> (bottom left)</td></tr></table>
<p class="small"><b>Trick:</b> each property grows toward the corner where its highest element sits: radius and metallic character toward the bottom left (Cs), the others toward the top right (He, F).</p>
<p class="small">Cation smaller than its atom, anion larger. Successive ionization energies jump when a noble-gas core is broken (Mg: IE<sub>3</sub> ≫ IE<sub>2</sub>).</p>

<h3 id="g-bond">4. The chemical bond</h3>
<ul>
<li><b>Type from electronegativity difference</b> \(\Delta\chi\) (typical thresholds): &lt; 0.4 non-polar covalent; 0.4 – 1.7/1.9 polar covalent; larger → ionic. Ionic: metal + non-metal, electron transfer, lattice, high melting point, conducts when molten/dissolved. Covalent: shared pairs between non-metals.</li>
<li><b>Lewis structures:</b> count valence electrons (add for anions, subtract for cations) → skeleton (least electronegative atom in the centre, H never central) → complete octets → use multiple bonds if needed. Formal charge \(=V-N_\text{nonbonding}-\tfrac12 N_\text{bonding}\); best structure has formal charges closest to 0. Resonance (O<sub>3</sub>, NO<sub>3</sub><sup>−</sup>, CO<sub>3</sub><sup>2−</sup>). Exceptions: incomplete octet (B, Be), expanded octet (period ≥ 3: PCl<sub>5</sub>, SF<sub>6</sub>), odd electrons (NO).</li>
<li><b>Number of bonds / bond order:</b> single (1 σ), double (1 σ + 1 π), triple (1 σ + 2 π). Higher order → shorter and stronger bond (C–C 348, C=C 614, C≡C 839 kJ/mol). In MO terms, bond order \(=(\text{bonding}-\text{antibonding})/2\).</li>
<li><b>Bond energies:</b> \(\Delta H_r\approx\sum BE(\text{bonds broken})-\sum BE(\text{bonds formed})\). Breaking costs energy (+), forming releases it (−).</li>
<li><b>Polarization (Fajans):</b> an ionic bond gets covalent character when the cation is small and highly charged and the anion is large (e.g. AlCl<sub>3</sub> more covalent than NaCl; LiI more covalent than LiF).</li>
<li><b>Polar molecule</b> = polar bonds AND a geometry where the dipoles do not cancel (H<sub>2</sub>O, NH<sub>3</sub> polar; CO<sub>2</sub>, BF<sub>3</sub>, CH<sub>4</sub> non-polar).</li>
</ul>

<h3 id="g-geom">5. VSEPR geometry and hybridization</h3>
<p class="small">Steric number = atoms bonded to the central atom + lone pairs (a double/triple bond counts once).</p>
<table><tr><th>Steric no.</th><th>Hybrid.</th><th>Electron geometry</th><th>Molecular shape (lone pairs)</th><th>Examples</th></tr>
<tr><td>2</td><td>sp</td><td>linear 180°</td><td>linear (0)</td><td>CO<sub>2</sub>, BeCl<sub>2</sub>, HCN</td></tr>
<tr><td>3</td><td>sp<sup>2</sup></td><td>trigonal planar 120°</td><td>trigonal planar (0), bent (1)</td><td>BF<sub>3</sub>, SO<sub>2</sub>, NO<sub>3</sub><sup>−</sup></td></tr>
<tr><td>4</td><td>sp<sup>3</sup></td><td>tetrahedral 109.5°</td><td>tetrahedral (0), trigonal pyramidal (1, ~107°), bent (2, ~104.5°)</td><td>CH<sub>4</sub>, NH<sub>3</sub>, H<sub>2</sub>O</td></tr>
<tr><td>5</td><td>sp<sup>3</sup>d</td><td>trigonal bipyramidal</td><td>seesaw (1), T-shaped (2), linear (3)</td><td>PCl<sub>5</sub>, SF<sub>4</sub>, ClF<sub>3</sub>, I<sub>3</sub><sup>−</sup></td></tr>
<tr><td>6</td><td>sp<sup>3</sup>d<sup>2</sup></td><td>octahedral 90°</td><td>square pyramidal (1), square planar (2)</td><td>SF<sub>6</sub>, BrF<sub>5</sub>, XeF<sub>4</sub></td></tr></table>
<p class="small">Lone pairs repel more than bonding pairs → angles shrink. In C<sub>2</sub>H<sub>4</sub> each C is sp<sup>2</sup> (1 π bond); in C<sub>2</sub>H<sub>2</sub> each C is sp (2 π bonds).</p>

<h3 id="g-nom">6. Inorganic nomenclature</h3>
<p><b>Oxidation numbers:</b> element 0; monatomic ion = its charge; F −1; O −2 (peroxides −1, OF<sub>2</sub> +2); H +1 (metal hydrides −1); alkali +1, alkaline-earth +2, Al +3; sum = 0 (neutral) or the ion charge. <i>Example:</i> S in H<sub>2</sub>SO<sub>4</sub>: \(2(+1)+x+4(-2)=0\Rightarrow x=+6\).</p>
<table><tr><th>Class</th><th>Formed by</th><th>Examples (traditional / IUPAC)</th></tr>
<tr><td>Basic oxide</td><td>metal + O<sub>2</sub></td><td>Na<sub>2</sub>O sodium oxide; FeO iron(II) oxide / ferrous oxide; Fe<sub>2</sub>O<sub>3</sub> iron(III) oxide / ferric oxide</td></tr>
<tr><td>Acidic oxide (anhydride)</td><td>non-metal + O<sub>2</sub></td><td>CO<sub>2</sub> carbon dioxide; SO<sub>3</sub> sulfur trioxide; N<sub>2</sub>O<sub>5</sub> dinitrogen pentoxide</td></tr>
<tr><td>Hydroxide</td><td>basic oxide + H<sub>2</sub>O</td><td>NaOH sodium hydroxide; Ca(OH)<sub>2</sub>; Fe(OH)<sub>3</sub> iron(III) hydroxide</td></tr>
<tr><td>Oxoacid</td><td>acidic oxide + H<sub>2</sub>O</td><td>H<sub>2</sub>SO<sub>4</sub> sulfuric, H<sub>2</sub>SO<sub>3</sub> sulfurous, HNO<sub>3</sub> nitric, HNO<sub>2</sub> nitrous, H<sub>3</sub>PO<sub>4</sub> phosphoric, H<sub>2</sub>CO<sub>3</sub> carbonic</td></tr>
<tr><td>Hydracid / hydride</td><td>H + non-metal (group 16–17) / H + metal</td><td>HCl hydrochloric acid, H<sub>2</sub>S hydrosulfuric acid; NaH sodium hydride</td></tr>
<tr><td>Salt</td><td>acid + base → salt + water</td><td>NaCl sodium chloride; Na<sub>2</sub>SO<sub>4</sub> sulfate; KNO<sub>2</sub> nitrite; NaHCO<sub>3</sub> hydrogen carbonate</td></tr></table>
<ul>
<li>Two oxidation states: lower <b>-ous</b>, higher <b>-ic</b>. Halogen oxoacids: HClO hypo<b>chlor</b>ous (+1), HClO<sub>2</sub> chlorous (+3), HClO<sub>3</sub> chloric (+5), HClO<sub>4</sub> perchloric (+7).</li>
<li>Acid → anion: <b>-ic → -ate</b>, <b>-ous → -ite</b>, <b>hydro-…-ic → -ide</b> (HClO<sub>4</sub> → perchlorate, HNO<sub>2</sub> → nitrite, HCl → chloride). Each acidic H removed lowers the charge by 1: H<sub>2</sub>PO<sub>4</sub><sup>−</sup> dihydrogen phosphate, HPO<sub>4</sub><sup>2−</sup> hydrogen phosphate, PO<sub>4</sub><sup>3−</sup> phosphate.</li>
<li>Common ions: NH<sub>4</sub><sup>+</sup>, OH<sup>−</sup>, CN<sup>−</sup>, MnO<sub>4</sub><sup>−</sup> permanganate, Cr<sub>2</sub>O<sub>7</sub><sup>2−</sup> dichromate, CrO<sub>4</sub><sup>2−</sup> chromate, CH<sub>3</sub>COO<sup>−</sup> acetate.</li>
<li><b>Reaction products:</b> basic oxide + water → hydroxide; acidic oxide + water → oxoacid; basic oxide + acidic oxide → salt; acid + hydroxide → salt + H<sub>2</sub>O; active metal + acid → salt + H<sub>2</sub>; carbonate + acid → salt + H<sub>2</sub>O + CO<sub>2</sub>.</li>
</ul>

<h3 id="g-stoich">7. Stoichiometry</h3>
<ul>
<li>\(n=\dfrac{m}{M}\); particles \(=nN_A\); atoms of an element in 1 mol of compound = its subscript × \(N_A\) (1 mol H<sub>2</sub>SO<sub>4</sub> contains 2 mol H, 1 mol S, 4 mol O).</li>
<li>Mass percent of X \(=\dfrac{(\text{atoms of X})\cdot M_X}{M_\text{compound}}\cdot100\). <b>Empirical formula:</b> % → grams (take 100 g) → moles → divide by the smallest → whole numbers. Molecular formula = empirical × \(M/M_\text{emp}\).</li>
<li><b>Balancing (no redox):</b> atoms that appear once first, then O and H; check the charge.</li>
<li><b>Redox (oxidation-number method):</b> find the atoms that change oxidation number; electrons lost = electrons gained (cross-multiply); then balance the rest. <b>Half-reactions in acid:</b> balance atoms ≠ O,H → O with H<sub>2</sub>O → H with H<sup>+</sup> → charge with e<sup>−</sup> → multiply and add. In base: add OH<sup>−</sup> to both sides to cancel H<sup>+</sup>. Oxidation = loss of e<sup>−</sup> (ox. no. increases), reducing agent is oxidized.
  <br><i>Example:</i> \(\ce{MnO4^- + 5Fe^2+ + 8H+ -> Mn^2+ + 5Fe^3+ + 4H2O}\).</li>
<li><b>Quantity needed to obtain something:</b> grams → moles → ratio of coefficients → moles → grams. <b>Limiting reagent:</b> compare \(n_i/\nu_i\); the smallest runs out. Yield \(=\dfrac{\text{actual}}{\text{theoretical}}\cdot100\).
  <br><i>Example:</i> mass of H<sub>2</sub>O from 4.0 g H<sub>2</sub> and 16 g O<sub>2</sub> in \(\ce{2H2 + O2 -> 2H2O}\): \(n_{H_2}=1.98\), \(n_{O_2}=0.500\); \(1.98/2=0.99 \gt 0.500/1\) → O<sub>2</sub> limiting → 1.00 mol H<sub>2</sub>O = 18.0 g.</li>
</ul>

<h3 id="g-gas">8. Gases</h3>
<ul>
<li><b>Ideal gas:</b> point particles, no interactions, elastic collisions. \(PV=nRT\), \(R=0.08206\) L·atm/(mol·K) \(=8.314\) J/(mol·K). Always \(T\) in kelvin (\(T=t+273.15\)); 1 atm = 101 325 Pa = 760 mmHg = 1.01325 bar.</li>
<li>Boyle (isothermal, \(n,T\) const): \(P_1V_1=P_2V_2\). Charles (constant \(P\)): \(V_1/T_1=V_2/T_2\). Gay-Lussac (constant \(V\)): \(P_1/T_1=P_2/T_2\). Combined: \(\dfrac{P_1V_1}{T_1}=\dfrac{P_2V_2}{T_2}\).</li>
<li><b>Avogadro:</b> equal volumes of gases at the same \(T,P\) contain the same number of moles: \(V\propto n\). Molar volume at STP (0 °C, 1 atm) = 22.414 L/mol; at 25 °C, 1 atm = 24.47 L/mol. Gas volumes react in the ratio of the coefficients.</li>
<li><b>Density:</b> \(d=\dfrac{PM}{RT}\) → \(M=\dfrac{dRT}{P}\).</li>
<li><b>Dalton (partial pressures):</b> \(P_\text{tot}=\sum P_i\), \(P_i=x_iP_\text{tot}\), \(x_i=n_i/n_\text{tot}\).</li>
<li><b>Air:</b> about 78 % N<sub>2</sub>, 21 % O<sub>2</sub>, 1 % Ar (by moles/volume). Average molar mass \(\bar M=\sum x_iM_i\approx0.78\cdot28.0+0.21\cdot32.0+0.01\cdot39.9\approx28.96\) g/mol (≈ 29). A gas is lighter than air if \(M \lt 29\).
  <br><i>Example:</i> 2.00 g of a gas fill 1.00 L at 27 °C and 1.00 atm: \(n=\dfrac{PV}{RT}=0.0406\) mol → \(M=49.3\) g/mol.</li>
</ul>

<h3 id="g-traps">Common traps</h3>
<ul>
<li>Temperature in °C instead of K in gas laws; mixing L with m³ (1 m³ = 1000 L) when using \(R=8.314\).</li>
<li>Steric number counts lone pairs; the <i>shape</i> name ignores them (NH<sub>3</sub> is tetrahedral electron geometry but trigonal pyramidal).</li>
<li>4s fills before 3d but is emptied first in transition-metal cations.</li>
<li>-ite/-ate belong to oxoanions (with O); -ide to simple anions (Cl<sup>−</sup>, S<sup>2−</sup>, O<sup>2−</sup>) and to OH<sup>−</sup>, CN<sup>−</sup>.</li>
<li>Percent abundances must be used as fractions; the mass of an isotope is not exactly \(A\).</li>
<li>In limiting-reagent problems divide moles by the coefficients before comparing.</li>
</ul>
`;
/* ---- Solved problems for Midterm 1 (numbers checked in Python) ---- */
let PN = 0;
const P = (title, q, steps, ans) => { PN++; return `<div class="prob"><div class="prob-h"><b>Problem ${PN} · ${title}</b></div><div class="prob-q">${q}</div>
  <details><summary>Show the solution</summary><ol>${steps.map(s => `<li>${s}</li>`).join('')}</ol><div class="prob-a"><b>Answer:</b> ${ans}</div></details></div>`; };
const S = (id, title, method) => `<h3 id="${id}">${title}</h3><p class="small muted"><i>Method:</i> ${method}</p>`;
const chemProblems = `
<h2>Chemistry — Midterm 1 solved problems</h2>
<p class="small muted">The announced Midterm 1 topics: the atom, the chemical bond, inorganic nomenclature, stoichiometry and gases. Try each problem first, then open the solution. The solutions are open in the printed / PDF version. Atomic masses from the periodic table; \\(N_A=6.022\\times10^{23}\\), \\(R=0.08206\\) L·atm/(mol·K), \\(h=6.626\\times10^{-34}\\) J·s, \\(c=2.998\\times10^{8}\\) m/s, STP = 0 °C, 1 atm (22.414 L/mol). At the exam use the values you are given.</p>
<div class="row noprint" style="gap:6px;flex-wrap:wrap;margin:8px 0"><button class="btn" data-jump="p-atom">1 Atom</button><button class="btn" data-jump="p-qn">2 Configurations</button><button class="btn" data-jump="p-per">3 Periodic table</button><button class="btn" data-jump="p-bond">4 Bonds and geometry</button><button class="btn" data-jump="p-nom">5 Nomenclature</button><button class="btn" data-jump="p-sto">6 Stoichiometry</button><button class="btn" data-jump="p-gas">7 Gases</button></div>
${S('p-atom', '1. The atom and mass problems', 'protons = Z, neutrons = A − Z, electrons = Z − charge. Average mass = Σ (fraction × isotope mass). Atoms = (m / M)·N<sub>A</sub>. Light: E = hν = hc/λ.')}
${P('Particles in an ion', 'How many protons, neutrons and electrons are in \\(\\ce{^{56}Fe^{3+}}\\)?', ['Fe has Z = 26 → 26 protons.', 'Neutrons = A − Z = 56 − 26 = 30.', 'Charge +3 means 3 electrons lost: 26 − 3 = 23 electrons.'], '26 p, 30 n, 23 e⁻')}
${P('Average atomic mass', 'Magnesium is 78.99 % <sup>24</sup>Mg (23.985 u), 10.00 % <sup>25</sup>Mg (24.986 u) and 11.01 % <sup>26</sup>Mg (25.983 u). Find its average atomic mass.', ['Turn the percentages into fractions: 0.7899, 0.1000, 0.1101.', 'M = 0.7899·23.985 + 0.1000·24.986 + 0.1101·25.983 = 18.946 + 2.499 + 2.861.', 'M = 24.31 u (the value in the periodic table).'], '≈ 24.31 u')}
${P('Unknown isotope abundance', 'Copper (M = 63.546 u) is a mix of <sup>63</sup>Cu (62.930 u) and <sup>65</sup>Cu (64.928 u). Find the abundance of each.', ['Call x the fraction of <sup>63</sup>Cu; then <sup>65</sup>Cu is 1 − x.', '62.930x + 64.928(1 − x) = 63.546 → x = (64.928 − 63.546)/(64.928 − 62.930) = 1.382/1.998.', 'x = 0.6917.'], '69.17 % <sup>63</sup>Cu, 30.83 % <sup>65</sup>Cu')}
${P('Atoms in a sample', 'How many atoms are in 1.00 g of gold (196.97 g/mol)? What is the mass of one gold atom?', ['n = 1.00/196.97 = 5.077·10<sup>−3</sup> mol.', 'Atoms = n·N<sub>A</sub> = 5.077·10<sup>−3</sup> × 6.022·10<sup>23</sup> = 3.06·10<sup>21</sup>.', 'One atom: M/N<sub>A</sub> = 196.97/6.022·10<sup>23</sup> = 3.27·10<sup>−22</sup> g.'], '3.06·10<sup>21</sup> atoms; 3.27·10<sup>−22</sup> g per atom')}
${P('Energy of a photon', 'Hydrogen emits blue light at λ = 486 nm. Find the frequency, the energy of one photon and the energy of one mole of photons.', ['ν = c/λ = 2.998·10<sup>8</sup> / 486·10<sup>−9</sup> = 6.17·10<sup>14</sup> Hz.', 'E = hν = 6.626·10<sup>−34</sup> × 6.17·10<sup>14</sup> = 4.09·10<sup>−19</sup> J.', 'Per mole: 4.09·10<sup>−19</sup> × 6.022·10<sup>23</sup> = 2.46·10<sup>5</sup> J = 246 kJ/mol.'], 'ν ≈ 6.17·10<sup>14</sup> Hz, E ≈ 4.09·10<sup>−19</sup> J, 246 kJ/mol')}
${P('Bohr model transition', 'In the Bohr model, \\(E_n=-2.18\\times10^{-18}\\,\\text{J}/n^2\\). Which wavelength is emitted when the electron of H falls from n = 3 to n = 2?', ['ΔE = 2.18·10<sup>−18</sup>(1/2² − 1/3²) = 2.18·10<sup>−18</sup> × 0.1389 = 3.03·10<sup>−19</sup> J.', 'λ = hc/ΔE = (6.626·10<sup>−34</sup> × 2.998·10<sup>8</sup>)/3.03·10<sup>−19</sup> = 6.56·10<sup>−7</sup> m.'], 'λ ≈ 656 nm (red line of hydrogen)')}
${S('p-qn', '2. Quantum numbers and electron configurations', 'check n ≥ 1, 0 ≤ ℓ ≤ n − 1, −ℓ ≤ m<sub>ℓ</sub> ≤ +ℓ, m<sub>s</sub> = ±½. Fill 1s 2s 2p 3s 3p 4s 3d 4p …; cations lose the highest-n electrons first.')}
${P('Allowed sets', 'Which sets (n, ℓ, m<sub>ℓ</sub>, m<sub>s</sub>) are allowed? (a) (3, 2, −2, +½) (b) (2, 2, 0, −½) (c) (4, 1, 2, +½) (d) (1, 0, 0, +1)', ['(a) ℓ = 2 ≤ n − 1 = 2, m<sub>ℓ</sub> = −2 is between −2 and +2, m<sub>s</sub> = +½ → allowed (a 3d electron).', '(b) ℓ = 2 but n = 2 allows ℓ only up to 1 → not allowed.', '(c) ℓ = 1 allows m<sub>ℓ</sub> = −1, 0, +1 only → not allowed.', '(d) m<sub>s</sub> can only be ±½ → not allowed.'], 'only (a)')}
${P('Counting electrons', 'How many electrons in an atom can have (a) n = 3; (b) n = 3, ℓ = 2; (c) n = 4, ℓ = 1, m<sub>ℓ</sub> = 0?', ['(a) A shell holds 2n² = 18 electrons.', '(b) ℓ = 2 is a d subshell: 5 orbitals × 2 = 10.', '(c) One orbital (4p with m<sub>ℓ</sub> = 0): 2 electrons.'], '18, 10, 2')}
${P('Configuration and unpaired electrons', 'Write the configurations of Fe, Fe<sup>2+</sup> and Fe<sup>3+</sup> and count the unpaired electrons.', ['Fe (Z = 26): [Ar] 3d<sup>6</sup> 4s<sup>2</sup>. Hund: the 6 d electrons are ↑↓ ↑ ↑ ↑ ↑ → 4 unpaired.', 'Fe<sup>2+</sup>: remove the 4s electrons first → [Ar] 3d<sup>6</sup>, 4 unpaired.', 'Fe<sup>3+</sup>: [Ar] 3d<sup>5</sup>, each d orbital has one electron → 5 unpaired (all three are paramagnetic).'], 'Fe 4, Fe<sup>2+</sup> 4, Fe<sup>3+</sup> 5 unpaired')}
${P('Exceptions', 'Write the configurations of Cr (Z = 24) and Cu (Z = 29) and explain.', ['Expected Cr [Ar] 3d<sup>4</sup> 4s<sup>2</sup>, real <b>[Ar] 3d<sup>5</sup> 4s<sup>1</sup></b>: a half-filled d subshell is extra stable.', 'Expected Cu [Ar] 3d<sup>9</sup> 4s<sup>2</sup>, real <b>[Ar] 3d<sup>10</sup> 4s<sup>1</sup></b>: a full d subshell is extra stable.'], 'Cr [Ar]3d<sup>5</sup>4s<sup>1</sup>, Cu [Ar]3d<sup>10</sup>4s<sup>1</sup>')}
${P('Last electron', 'Write the configuration of Se (Z = 34) and the quantum numbers of its last electron.', ['Se: 1s<sup>2</sup> 2s<sup>2</sup> 2p<sup>6</sup> 3s<sup>2</sup> 3p<sup>6</sup> 4s<sup>2</sup> 3d<sup>10</sup> 4p<sup>4</sup> = [Ar] 3d<sup>10</sup> 4s<sup>2</sup> 4p<sup>4</sup>.', 'The last electron is the 4th in 4p: n = 4, ℓ = 1. Three p orbitals take one electron each (↑ ↑ ↑), the 4th pairs up in the first one.', 'Filling m<sub>ℓ</sub> = +1, 0, −1 with the first electrons ↑: the 4th has m<sub>ℓ</sub> = +1, m<sub>s</sub> = −½ (with the other common convention, starting from −1: m<sub>ℓ</sub> = −1).'], '(4, 1, +1, −½), following your course\'s convention for m<sub>ℓ</sub>')}
${S('p-per', '3. Periodic table and periodic properties', 'locate the element (period = n, group from the valence electrons), then use the trends: radius grows down and to the left, ionization energy and electronegativity grow up and to the right.')}
${P('Isoelectronic radii', 'Order S<sup>2−</sup>, Cl<sup>−</sup>, K<sup>+</sup>, Ca<sup>2+</sup> by radius.', ['All have 18 electrons (isoelectronic with Ar).', 'More protons pull the same electrons closer: Z = 16, 17, 19, 20.'], 'Ca<sup>2+</sup> &lt; K<sup>+</sup> &lt; Cl<sup>−</sup> &lt; S<sup>2−</sup>')}
${P('First ionization energies', 'Order Na, Mg, Al, Si by first ionization energy.', ['The trend says it rises along period 3: Na &lt; Mg &lt; Al &lt; Si.', 'Exception: Al removes a 3p electron, which is higher in energy and shielded by 3s<sup>2</sup>, so IE(Al) &lt; IE(Mg).', 'Real values (kJ/mol): Na 496, Al 578, Mg 738, Si 787.'], 'Na &lt; Al &lt; Mg &lt; Si')}
${P('Successive ionization energies', 'An element of period 3 has IE<sub>1</sub>–IE<sub>4</sub> = 738, 1451, 7733, 10 540 kJ/mol. Which is it?', ['The big jump is between IE<sub>2</sub> and IE<sub>3</sub> (×5): the 3rd electron comes from the noble-gas core.', 'So the atom has 2 valence electrons → group 2, period 3.'], 'Mg')}
${P('Ranking several properties', 'For K, S, O, F: order by atomic radius and by electronegativity.', ['K is far down-left (period 4, group 1), F is top-right.', 'Radius: F &lt; O &lt; S &lt; K (O and F in period 2, S in period 3).', 'Electronegativity is the opposite: K (0.82) &lt; S (2.58) &lt; O (3.44) &lt; F (3.98).'], 'radius F &lt; O &lt; S &lt; K; electronegativity K &lt; S &lt; O &lt; F')}
${S('p-bond', '4. Chemical bond, Lewis structures and geometry', 'Δχ gives the bond type; count valence electrons for Lewis structures; steric number = bonded atoms + lone pairs gives geometry and hybridization; ΔH ≈ Σ BE(broken) − Σ BE(formed).')}
${P('Bond type from electronegativity', 'Classify the bonds in NaCl, HCl, Cl<sub>2</sub> and CO<sub>2</sub> (χ: Na 0.93, H 2.20, C 2.55, Cl 3.16, O 3.44).', ['NaCl: Δχ = 2.23 → ionic.', 'HCl: Δχ = 0.96 → polar covalent.', 'Cl<sub>2</sub>: Δχ = 0 → non-polar covalent.', 'CO<sub>2</sub>: Δχ = 0.89 → polar C=O bonds, but the linear molecule is non-polar (the dipoles cancel).'], 'ionic, polar covalent, non-polar covalent, polar bonds in a non-polar molecule')}
${P('Lewis structure and formal charge', 'Draw the Lewis structure of the nitrate ion NO<sub>3</sub><sup>−</sup>. Give formal charges and the N–O bond order.', ['Valence electrons: 5 + 3·6 + 1 = 24.', 'N in the centre with one N=O and two N–O; complete the octets (2 lone pairs on the =O, 3 on each –O).', 'Formal charges: N = 5 − 0 − 4 = +1; =O: 6 − 4 − 2 = 0; each –O: 6 − 6 − 1 = −1. Sum = −1 ✓.', 'Three equivalent resonance structures → each bond is 4/3 (between single and double); geometry trigonal planar, N sp<sup>2</sup>.'], '3 resonance structures, bond order 4/3, FC(N) = +1')}
${P('ΔH from bond energies', 'Estimate ΔH for H<sub>2</sub> + Cl<sub>2</sub> → 2HCl (BE in kJ/mol: H–H 436, Cl–Cl 243, H–Cl 432).', ['Broken: 1 H–H + 1 Cl–Cl = 436 + 243 = 679 kJ.', 'Formed: 2 H–Cl = 864 kJ.', 'ΔH ≈ 679 − 864 = −185 kJ (exothermic: the new bonds are stronger).'], 'ΔH ≈ −185 kJ')}
${P('ΔH from bond energies (triple bond)', 'Estimate ΔH for N<sub>2</sub> + 3H<sub>2</sub> → 2NH<sub>3</sub> (N≡N 945, H–H 436, N–H 391 kJ/mol).', ['Broken: 945 + 3·436 = 2253 kJ.', 'Formed: 2 NH<sub>3</sub> contain 6 N–H = 2346 kJ.', 'ΔH ≈ 2253 − 2346 = −93 kJ.'], 'ΔH ≈ −93 kJ (tabulated −92 kJ)')}
${P('Polarization (covalent character)', 'Order NaCl, MgCl<sub>2</sub>, AlCl<sub>3</sub> by covalent character.', ['Same anion; the cations Na<sup>+</sup>, Mg<sup>2+</sup>, Al<sup>3+</sup> get smaller and more charged.', 'A small, highly charged cation polarizes the electron cloud of Cl<sup>−</sup> more (Fajans) → more covalent.'], 'NaCl &lt; MgCl<sub>2</sub> &lt; AlCl<sub>3</sub> (AlCl<sub>3</sub> is largely covalent)')}
${P('σ and π bonds', 'Count σ and π bonds in HCN, C<sub>2</sub>H<sub>4</sub> and CO<sub>2</sub>.', ['HCN: H–C single (1σ) + C≡N triple (1σ + 2π) → 2σ, 2π.', 'C<sub>2</sub>H<sub>4</sub>: 4 C–H (4σ) + C=C (1σ + 1π) → 5σ, 1π.', 'CO<sub>2</sub>: two C=O → 2σ, 2π.'], 'HCN 2σ 2π; C<sub>2</sub>H<sub>4</sub> 5σ 1π; CO<sub>2</sub> 2σ 2π')}
${P('VSEPR and hybridization', 'Give shape and hybridization of the central atom in NH<sub>3</sub>, BF<sub>3</sub>, SF<sub>4</sub> and XeF<sub>4</sub>.', ['NH<sub>3</sub>: 3 bonds + 1 lone pair = 4 → sp<sup>3</sup>, trigonal pyramidal (~107°).', 'BF<sub>3</sub>: 3 bonds + 0 = 3 → sp<sup>2</sup>, trigonal planar (120°).', 'SF<sub>4</sub>: S has 6 valence e⁻, 4 used in bonds → 1 lone pair; 5 → sp<sup>3</sup>d, seesaw.', 'XeF<sub>4</sub>: Xe has 8, 4 used → 2 lone pairs; 6 → sp<sup>3</sup>d<sup>2</sup>, square planar.'], 'pyramidal sp<sup>3</sup>; trigonal planar sp<sup>2</sup>; seesaw sp<sup>3</sup>d; square planar sp<sup>3</sup>d<sup>2</sup>')}
${P('Polar or non-polar', 'Which molecules are polar: CO<sub>2</sub>, SO<sub>2</sub>, CCl<sub>4</sub>, CHCl<sub>3</sub>?', ['CO<sub>2</sub>: linear, the two dipoles cancel → non-polar.', 'SO<sub>2</sub>: S has a lone pair → bent, dipoles do not cancel → polar.', 'CCl<sub>4</sub>: tetrahedral with 4 equal bonds → non-polar.', 'CHCl<sub>3</sub>: tetrahedral but one bond is different (C–H) → polar.'], 'SO<sub>2</sub> and CHCl<sub>3</sub>')}
${S('p-nom', '5. Inorganic nomenclature', 'oxidation numbers first (O −2, H +1, sum = charge); then the class (oxide, hydroxide, acid, salt) and the endings (-ous/-ic, -ite/-ate, -ide).')}
${P('Oxidation numbers', 'Find the oxidation number of the underlined atom: K<sub>2</sub><u>Cr</u><sub>2</sub>O<sub>7</sub>, K<u>Mn</u>O<sub>4</sub>, Na<sub>2</sub><u>S</u><sub>2</sub>O<sub>3</sub>, <u>N</u>H<sub>4</sub><sup>+</sup>, H<sub>2</sub><u>O</u><sub>2</sub>.', ['K<sub>2</sub>Cr<sub>2</sub>O<sub>7</sub>: 2(+1) + 2x + 7(−2) = 0 → x = +6.', 'KMnO<sub>4</sub>: +1 + x − 8 = 0 → x = +7.', 'Na<sub>2</sub>S<sub>2</sub>O<sub>3</sub>: +2 + 2x − 6 = 0 → x = +2.', 'NH<sub>4</sub><sup>+</sup>: x + 4 = +1 → x = −3.', 'H<sub>2</sub>O<sub>2</sub> is a peroxide: O = −1.'], '+6, +7, +2, −3, −1')}
${P('Names from formulas', 'Name: Fe<sub>2</sub>O<sub>3</sub>, CuSO<sub>4</sub>, NaClO, HNO<sub>2</sub>, Ca(HCO<sub>3</sub>)<sub>2</sub>, NH<sub>4</sub>Cl, Al(OH)<sub>3</sub>.', ['Fe<sub>2</sub>O<sub>3</sub>: Fe is +3 → iron(III) oxide (ferric oxide).', 'CuSO<sub>4</sub>: Cu +2 → copper(II) sulfate (cupric sulfate).', 'NaClO: Cl +1 → sodium hypochlorite.', 'HNO<sub>2</sub>: N +3, the lower of +3/+5 → nitrous acid.', 'Ca(HCO<sub>3</sub>)<sub>2</sub>: calcium hydrogen carbonate (bicarbonate).', 'NH<sub>4</sub>Cl: ammonium chloride; Al(OH)<sub>3</sub>: aluminium hydroxide.'], 'see the steps')}
${P('Formulas from names', 'Write: sodium phosphate, magnesium nitrate, iron(II) sulfate, potassium perchlorate, calcium hydrogen phosphate.', ['Balance the charges of cation and anion.', 'Na<sup>+</sup> + PO<sub>4</sub><sup>3−</sup> → Na<sub>3</sub>PO<sub>4</sub>; Mg<sup>2+</sup> + NO<sub>3</sub><sup>−</sup> → Mg(NO<sub>3</sub>)<sub>2</sub>.', 'Fe<sup>2+</sup> + SO<sub>4</sub><sup>2−</sup> → FeSO<sub>4</sub>; K<sup>+</sup> + ClO<sub>4</sub><sup>−</sup> → KClO<sub>4</sub>.', 'Ca<sup>2+</sup> + HPO<sub>4</sub><sup>2−</sup> → CaHPO<sub>4</sub>.'], 'Na<sub>3</sub>PO<sub>4</sub>, Mg(NO<sub>3</sub>)<sub>2</sub>, FeSO<sub>4</sub>, KClO<sub>4</sub>, CaHPO<sub>4</sub>')}
${P('Classification and reaction products', 'Complete and classify: (a) SO<sub>3</sub> + H<sub>2</sub>O → ? (b) CaO + H<sub>2</sub>O → ? (c) H<sub>3</sub>PO<sub>4</sub> + NaOH → ? (d) Zn + HCl → ?', ['(a) acidic oxide + water → oxoacid: SO<sub>3</sub> + H<sub>2</sub>O → H<sub>2</sub>SO<sub>4</sub>.', '(b) basic oxide + water → hydroxide: CaO + H<sub>2</sub>O → Ca(OH)<sub>2</sub>.', '(c) acid + base → salt + water: H<sub>3</sub>PO<sub>4</sub> + 3NaOH → Na<sub>3</sub>PO<sub>4</sub> + 3H<sub>2</sub>O.', '(d) active metal + acid → salt + H<sub>2</sub>: Zn + 2HCl → ZnCl<sub>2</sub> + H<sub>2</sub> (a redox reaction).'], 'see the steps')}
${S('p-sto', '6. Stoichiometry', 'grams → moles (÷ M) → mole ratio from the balanced equation → moles → grams (× M). For the limiting reagent compare n/coefficient.')}
${P('What is inside 1 mole', '49.0 g of H<sub>2</sub>SO<sub>4</sub> (98.08 g/mol): how many moles, how many O atoms, how many grams of O?', ['n = 49.0/98.08 = 0.500 mol.', 'Each molecule has 4 O: n(O) = 2.00 mol → 2.00 × 6.022·10<sup>23</sup> = 1.20·10<sup>24</sup> atoms.', 'm(O) = 2.00 × 16.00 = 32.0 g.'], '0.500 mol; 1.20·10<sup>24</sup> O atoms; 32.0 g O')}
${P('Mass percent', 'Find the mass percent of N in NH<sub>4</sub>NO<sub>3</sub> (80.04 g/mol).', ['There are 2 N per formula: 2 × 14.01 = 28.02 g.', '% N = 28.02/80.04 × 100.'], '35.0 % N')}
${P('Empirical and molecular formula', 'A compound is 40.0 % C, 6.71 % H, 53.3 % O, and M = 180 g/mol. Find its formulas.', ['Take 100 g: C 40.0/12.01 = 3.33 mol; H 6.71/1.008 = 6.66 mol; O 53.3/16.00 = 3.33 mol.', 'Divide by the smallest (3.33): C 1, H 2, O 1 → empirical CH<sub>2</sub>O (30.03 g/mol).', '180/30.03 = 6 → multiply by 6.'], 'CH<sub>2</sub>O; molecular C<sub>6</sub>H<sub>12</sub>O<sub>6</sub>')}
${P('Balancing (no redox)', 'Balance Ca<sub>3</sub>(PO<sub>4</sub>)<sub>2</sub> + H<sub>2</sub>SO<sub>4</sub> → CaSO<sub>4</sub> + H<sub>3</sub>PO<sub>4</sub>.', ['Ca: 3 on the left → 3 CaSO<sub>4</sub>.', 'PO<sub>4</sub>: 2 → 2 H<sub>3</sub>PO<sub>4</sub>.', 'SO<sub>4</sub>: 3 → 3 H<sub>2</sub>SO<sub>4</sub>; check H: 6 = 6 ✓.'], 'Ca<sub>3</sub>(PO<sub>4</sub>)<sub>2</sub> + 3H<sub>2</sub>SO<sub>4</sub> → 3CaSO<sub>4</sub> + 2H<sub>3</sub>PO<sub>4</sub>')}
${P('Redox: oxidation-number method', 'Balance Cu + HNO<sub>3</sub> → Cu(NO<sub>3</sub>)<sub>2</sub> + NO + H<sub>2</sub>O.', ['Cu: 0 → +2 (loses 2 e⁻). N: +5 → +2 in NO (gains 3 e⁻).', 'Electrons equal: 3 Cu (6 e⁻) and 2 NO (6 e⁻).', '3 Cu(NO<sub>3</sub>)<sub>2</sub> need 6 more NO<sub>3</sub><sup>−</sup> → 2 + 6 = 8 HNO<sub>3</sub>; 8 H → 4 H<sub>2</sub>O. Check O: 24 = 18 + 2 + 4 ✓.'], '3Cu + 8HNO<sub>3</sub> → 3Cu(NO<sub>3</sub>)<sub>2</sub> + 2NO + 4H<sub>2</sub>O')}
${P('Redox in acid (half-reactions)', 'Balance in acidic solution: Cr<sub>2</sub>O<sub>7</sub><sup>2−</sup> + Fe<sup>2+</sup> → Cr<sup>3+</sup> + Fe<sup>3+</sup>.', ['Reduction: Cr<sub>2</sub>O<sub>7</sub><sup>2−</sup> → 2Cr<sup>3+</sup>; add 7H<sub>2</sub>O on the right, 14H<sup>+</sup> on the left, 6e⁻ on the left.', 'Oxidation: Fe<sup>2+</sup> → Fe<sup>3+</sup> + e⁻, times 6.', 'Add them; the 6 e⁻ cancel. Check charge: −2 + 12 + 14 = 24 = 6 + 18 ✓.'], 'Cr<sub>2</sub>O<sub>7</sub><sup>2−</sup> + 6Fe<sup>2+</sup> + 14H<sup>+</sup> → 2Cr<sup>3+</sup> + 6Fe<sup>3+</sup> + 7H<sub>2</sub>O')}
${P('Redox in base', 'Balance in basic solution: MnO<sub>4</sub><sup>−</sup> + I<sup>−</sup> → MnO<sub>2</sub> + I<sub>2</sub>.', ['Reduction (as in acid): MnO<sub>4</sub><sup>−</sup> + 4H<sup>+</sup> + 3e⁻ → MnO<sub>2</sub> + 2H<sub>2</sub>O, ×2.', 'Oxidation: 2I<sup>−</sup> → I<sub>2</sub> + 2e⁻, ×3.', 'Sum: 2MnO<sub>4</sub><sup>−</sup> + 6I<sup>−</sup> + 8H<sup>+</sup> → 2MnO<sub>2</sub> + 3I<sub>2</sub> + 4H<sub>2</sub>O.', 'Base: add 8OH<sup>−</sup> to both sides (8H<sup>+</sup> + 8OH<sup>−</sup> = 8H<sub>2</sub>O) and cancel 4H<sub>2</sub>O.'], '2MnO<sub>4</sub><sup>−</sup> + 6I<sup>−</sup> + 4H<sub>2</sub>O → 2MnO<sub>2</sub> + 3I<sub>2</sub> + 8OH<sup>−</sup>')}
${P('Limiting reagent and yield', '10.0 g of Al react with 30.0 g of Cl<sub>2</sub>: 2Al + 3Cl<sub>2</sub> → 2AlCl<sub>3</sub>. Find the limiting reagent, the mass of AlCl<sub>3</sub> (133.33 g/mol), the excess left, and the yield if 30.0 g are obtained.', ['n(Al) = 10.0/26.98 = 0.371 mol; n(Cl<sub>2</sub>) = 30.0/70.90 = 0.423 mol.', 'Divide by the coefficients: Al 0.371/2 = 0.185; Cl<sub>2</sub> 0.423/3 = 0.141 → Cl<sub>2</sub> is limiting.', 'n(AlCl<sub>3</sub>) = 0.423 × 2/3 = 0.282 mol → 0.282 × 133.33 = 37.6 g.', 'Al used = 0.282 mol; left 0.371 − 0.282 = 0.089 mol = 2.39 g.', 'Yield = 30.0/37.6 × 100 = 79.8 %.'], 'Cl<sub>2</sub> limiting; 37.6 g AlCl<sub>3</sub>; 2.39 g Al left; 79.8 %')}
${P('Quantity needed', 'How many grams of CaCO<sub>3</sub> (100.09 g/mol) are needed to make 5.00 L of CO<sub>2</sub> at STP? CaCO<sub>3</sub> + 2HCl → CaCl<sub>2</sub> + H<sub>2</sub>O + CO<sub>2</sub>', ['n(CO<sub>2</sub>) = 5.00/22.414 = 0.223 mol.', '1 mol CaCO<sub>3</sub> gives 1 mol CO<sub>2</sub> → 0.223 mol CaCO<sub>3</sub>.', 'm = 0.223 × 100.09 = 22.3 g.'], '22.3 g CaCO<sub>3</sub>')}
${P('Purity of a sample', 'A 2.00 g sample of impure zinc reacts with excess HCl and gives 0.0500 g of H<sub>2</sub>. What percent of the sample is Zn?', ['Zn + 2HCl → ZnCl<sub>2</sub> + H<sub>2</sub>: 1 mol Zn per mol H<sub>2</sub>.', 'n(H<sub>2</sub>) = 0.0500/2.016 = 0.0248 mol = n(Zn).', 'm(Zn) = 0.0248 × 65.38 = 1.62 g → 1.62/2.00 × 100.'], '81.1 % Zn')}
${S('p-gas', '7. Gases', 'T in kelvin; PV = nRT with R = 0.08206 L·atm/(mol·K); in before/after problems cancel what is constant; mixtures: P<sub>i</sub> = x<sub>i</sub>P<sub>tot</sub>; density d = PM/RT.')}
${P('Ideal gas law', 'What mass of O<sub>2</sub> is in a 5.00 L cylinder at 25 °C and 2.00 atm?', ['T = 298.15 K.', 'n = PV/RT = 2.00 × 5.00 / (0.08206 × 298.15) = 0.409 mol.', 'm = 0.409 × 32.00 = 13.1 g.'], '13.1 g O<sub>2</sub>')}
${P('Isothermal compression (Boyle)', '3.00 L of gas at 1.00 atm are compressed to 1.20 L at constant temperature. New pressure?', ['n and T constant: P<sub>1</sub>V<sub>1</sub> = P<sub>2</sub>V<sub>2</sub>.', 'P<sub>2</sub> = 1.00 × 3.00 / 1.20.'], '2.50 atm')}
${P('Constant pressure (Charles)', 'A balloon holds 2.00 L at 20 °C. What is its volume at 80 °C (same pressure)?', ['V/T constant, in kelvin: 293.15 K → 353.15 K.', 'V<sub>2</sub> = 2.00 × 353.15/293.15.'], '2.41 L (not 8 L: always use kelvin!)')}
${P('Constant volume (Gay-Lussac)', 'A tyre is at 2.20 atm at 15 °C. What is the pressure at 45 °C (rigid tyre)?', ['P/T constant: 288.15 K → 318.15 K.', 'P<sub>2</sub> = 2.20 × 318.15/288.15.'], '2.43 atm')}
${P("Avogadro's law: volumes in reactions", '2H<sub>2</sub>(g) + O<sub>2</sub>(g) → 2H<sub>2</sub>O(g). What volume of O<sub>2</sub> reacts with 6.0 L of H<sub>2</sub>, and what volume of steam forms (same T and P)?', ['Same T and P: volumes are proportional to moles, so they follow the coefficients.', 'O<sub>2</sub> = 6.0/2 = 3.0 L; H<sub>2</sub>O = 6.0 L.'], '3.0 L O<sub>2</sub>, 6.0 L of steam')}
${P('Density and molar mass', 'A gas has a density of 2.86 g/L at STP. Find M and identify it among SO<sub>2</sub>, CO<sub>2</sub>, Cl<sub>2</sub>. Then find the density of CO<sub>2</sub> at 25 °C and 1 atm.', ['At STP 1 mol occupies 22.414 L: M = 2.86 × 22.414 = 64.1 g/mol → SO<sub>2</sub> (64.07).', 'd(CO<sub>2</sub>) = PM/RT = 1.00 × 44.01 / (0.08206 × 298.15) = 1.80 g/L.'], 'SO<sub>2</sub>; 1.80 g/L')}
${P('Partial pressures (Dalton)', '2.00 g H<sub>2</sub>, 8.00 g O<sub>2</sub> and 14.0 g N<sub>2</sub> are in a 10.0 L flask at 27 °C. Find the total and partial pressures.', ['n: H<sub>2</sub> 0.992, O<sub>2</sub> 0.250, N<sub>2</sub> 0.500; total 1.742 mol.', 'P<sub>tot</sub> = 1.742 × 0.08206 × 300.15/10.0 = 4.29 atm.', 'P<sub>i</sub> = x<sub>i</sub>P<sub>tot</sub>: H<sub>2</sub> 0.569 × 4.29 = 2.44; O<sub>2</sub> 0.144 × 4.29 = 0.62; N<sub>2</sub> 0.287 × 4.29 = 1.23 atm.'], 'P<sub>tot</sub> 4.29 atm; 2.44 / 0.62 / 1.23 atm')}
${P('Air and its average molar mass', 'Dry air is 78.08 % N<sub>2</sub>, 20.95 % O<sub>2</sub>, 0.93 % Ar, 0.04 % CO<sub>2</sub> (by moles). Find its average molar mass, its density at STP, and the mass of air in a 4 m × 5 m × 3 m room at 20 °C and 1 atm.', ['M = 0.7808·28.01 + 0.2095·32.00 + 0.0093·39.95 + 0.0004·44.01 = 28.97 g/mol.', 'd(STP) = 28.97/22.414 = 1.29 g/L.', 'V = 60 m³ = 6.00·10<sup>4</sup> L; n = PV/RT = 6.00·10<sup>4</sup>/(0.08206 × 293.15) = 2494 mol.', 'm = 2494 × 28.97 = 7.22·10<sup>4</sup> g.'], 'M ≈ 28.97 g/mol, 1.29 g/L, ≈ 72 kg of air')}
${P('Gas stoichiometry', 'What volume of H<sub>2</sub> at 25 °C and 1.00 atm is produced by 5.00 g of Zn with excess HCl?', ['n(Zn) = 5.00/65.38 = 0.0765 mol = n(H<sub>2</sub>).', 'V = nRT/P = 0.0765 × 0.08206 × 298.15 / 1.00.'], '1.87 L H<sub>2</sub>')}
`;
/* ---- Computer Sciences midterm guide (format of the official mock midterm) ---- */
const b4 = Array.from({ length: 16 }, (_, i) => i.toString(2).padStart(4, '0'));
const sm4 = p => (p[0] === '1' ? -1 : 1) * parseInt(p.slice(1), 2), c24 = p => (p[0] === '1' ? parseInt(p, 2) - 16 : parseInt(p, 2));
const sgn = v => (Object.is(v, -0) ? '−0' : String(v).replace('-', '−'));
const table4 = `<table><tr><th>bits</th><th>unsigned</th><th>sign and magnitude</th><th>two's complement</th></tr>${b4.map(p => `<tr><td><code>${p}</code></td><td>${parseInt(p, 2)}</td><td>${sgn(sm4(p))}</td><td>${sgn(c24(p))}</td></tr>`).join('')}</table>`;
const csGuide = String.raw`
<h2>Computer Sciences — Midterm guide</h2>
<p class="small muted">Built on the official mock midterm (Moodle) and the announcement. Own summary for revision: check details against the lecture slides. Practice with <b>Exam → Midterm</b>.</p>
<h3>0. The format</h3>
<ul>
<li>30 minutes on the lab computer, Moodle quiz, 4 questions.</li>
<li><b>Q1–Q3, 2 points each (closed questions):</b> Q1 data representation (e.g. drag the numbers into order, in two's complement); Q2 computer architecture (multiple choice: which statement is <b>false</b>); Q3 Python concepts (drop-down blanks, each blank is part of the points).</li>
<li>With <b>at least 3/6</b> on Q1–Q3 you can skip the theory part of every exam of 2026/27 and keep these points.</li>
<li><b>Q4, bonus +3 on the final score (open answer):</b> a short snippet with two errors — say what it should do, what the errors are, how to fix them.</li>
<li>Read the word <b>false</b> / <b>true</b> in Q2 twice. In Q3 check <i>every</i> drop-down: one wrong blank costs points.</li>
</ul>
<h3>1. Data representation</h3>
<ul>
<li><b>Unsigned</b>, n bits: range 0 … 2<sup>n</sup>−1 (4 bits: 0…15, 8 bits: 0…255).</li>
<li><b>Sign and magnitude</b>: first bit = sign (1 = negative), the rest = absolute value. Range −(2<sup>n−1</sup>−1) … 2<sup>n−1</sup>−1, <b>two zeros</b> (0000 and 1000).</li>
<li><b>Two's complement</b>: the first bit weighs −2<sup>n−1</sup>, the others are normal powers of 2. Range −2<sup>n−1</sup> … 2<sup>n−1</sup>−1 (4 bits: −8…7, 8 bits: −128…127), one zero. A number starting with 1 is negative.</li>
<li><b>One's complement</b> of A on N bits: (2<sup>N</sup> − 1) − A, i.e. invert every bit (1011 → 0100). <b>Two's complement</b> of A: 2<sup>N</sup> − A = one's complement + 1 (1011 → 0100 + 1 = 0101).</li>
<li><b>Decimal → two's complement</b>: positive → plain binary, but leave room for at least one leading 0 (+15 on 5 bits = 01111). Negative → write |x| in binary, invert the bits, add 1 (−12 on 5 bits: 01100 → 10011 → <b>10100</b>).</li>
<li><b>Negate</b> in two's complement: invert all bits and add 1 (or: keep bits up to the first 1 from the right, invert the others). 0101 = 5 → 1010 + 1 = 1011 = −5.</li>
<li><b>Read</b> a negative one: 1101 = −8 + 4 + 1 = −3. Quick check: 1111 is always −1, 100…0 is the most negative.</li>
<li><b>Order</b> in two's complement: all numbers starting with 1 (negatives) come first; among them the plain bits grow with the value (1000 &lt; 1001 &lt; … &lt; 1111). Then the positives 0000 &lt; … &lt; 0111.</li>
<li><b>Order</b> in sign and magnitude: negatives with a <i>larger</i> magnitude are smaller (1111 = −7 &lt; 1001 = −1).</li>
<li><b>Plain binary sum / subtraction</b>: bit by bit with carry (1 + 1 = 0 carry 1) or borrow (0 − 1 = 1 borrow 1). Overflow = carry out of the MSB (0101 + 1110 → 10011 does not fit in 4 bits). Overflow exists only as the result of an operation.</li>
<li><b>Subtraction in two's complement</b>: A − B = A + (two's complement of B), with no special cases for the signs: 38 − 53 → 00100110 + 11001011 = 11110001 = −15.</li>
<li><b>Python ints never overflow</b> (arbitrary precision: Python uses more words when needed). In C an int has 32 bits: 2<sup>31</sup> − 1 = 2147483647 + 1 overflows.</li>
<li><b>Sums</b> in two's complement: add in binary and drop the carry out of the last bit. Overflow in two's complement only when both operands have the same sign and the result has the other sign (e.g. 0111 + 0001 = 1000: 7 + 1 gives −8 → overflow).</li>
<li><b>Hex / octal</b>: group the bits by 4 (hex) or by 3 (octal) from the right. 1011 0110 = B6<sub>16</sub>; 10 110 110 = 266<sub>8</sub>.</li>
<li><b>Fixed point</b>: a fixed number of bits for the integer and for the fractional part (fixed precision); the fractional bits weigh 2<sup>−1</sup>, 2<sup>−2</sup>…: 11.011<sub>2</sub> = 2 + 1 + 0.25 + 0.125 = 3.375. <b>Floating point</b>: X = ± M × 2<sup>E</sup> (sign, exponent, mantissa): variable precision, very large and very small numbers in the same format.</li>
<li><b>Floating point (IEEE 754)</b>: mantissa in the form 1.xxxx (implicit leading 1), base 2: (−1)<sup>s</sup> · 1.mantissa · 2<sup>exponent − bias</sup> (normalised numbers). <b>Single</b>: 1 + 8 + 23 bits (bias 127). <b>Double</b>: 1 + 11 + 52 bits (bias 1023). Half (used in some exercises): 1 + 5 + 10 bits, bias 15.</li>
<li><b>Python <code>float</code> = IEEE 754 double</b>: largest ≈ 1.8 × 10<sup>308</sup> (beyond → <code>inf</code>), smallest ≈ 2.2 × 10<sup>−308</sup> (below → 0). Floating-point sums are <b>not associative</b>: with x = −1.5·10<sup>38</sup>, y = 1.5·10<sup>38</sup>, z = 1: x + (y + z) = 0 but (x + y) + z = 1.</li>
<li><b>About IEEE 754</b>: Exponent all 0s → zero and very small numbers; all 1s → ±∞ and NaN. Most decimals are only approximated (0.1 has no exact binary form).</li>
<li><b>Decimal → binary</b>: divide by 2 again and again and read the remainders from the last to the first (13 → 1101). Fractions: multiply by 2 and take the integer parts (0.625 → 0.101).</li>
<li><b>How many bits</b>: n bits give 2<sup>n</sup> different values; to code N values you need ⌈log<sub>2</sub> N⌉ bits (26 letters → 5 bits).</li>
<li><b>Units</b>: 1 byte = 8 bits. kB = 1000 bytes, MB = 10<sup>6</sup> (decimal, SI); KiB = 1024 bytes, MiB = 2<sup>20</sup> (binary).</li>
<li><b>Non-numerical data</b>: a computer handles only numbers, so every object gets a unique binary <b>code</b>. N bits → 2<sup>N</sup> codes; M objects need N = ⌈log<sub>2</sub> M⌉ bits (the first power of 2 that reaches M).</li>
<li><b>ASCII</b>: 8 bits (originally 7 bits, US-ASCII): 52 letters a–z A–Z, 10 digits, punctuation and <b>control characters</b> (LF/new line 10, CR 13, TAB 9, NUL 0).</li>
<li><b>Unicode</b>: about 21 bits per character, all the characters of all languages (over a million) plus emojis; it is what Python uses for strings. <b>UTF-8</b>, the most used Unicode encoding: 1 byte for US-ASCII (MSB = 0), 2 bytes for accented Latin letters, Greek, Cyrillic, Arabic, Hebrew…, 3 bytes for other common languages, 4 bytes for very rare characters.</li>
<li>A Word file is <b>formatted</b> text (extra bytes for font, spacing…), not plain ASCII. Images: often 8 bits per RGB channel → 2<sup>24</sup> = 16 777 216 colours.</li>
</ul>
<p class="small"><b>Minimum requirements for the exam (slides of unit T1):</b> convert decimal ↔ any base (especially 2); base 2 ↔ 8 / 16; decimal ↔ sign and magnitude; decimal ↔ two's complement; ranges of plain binary / S&amp;M / two's complement on N bits; add and subtract plain binary and two's complement numbers and say if there is overflow; how floating point is structured.</p>
<p class="small"><b>All 4-bit patterns:</b></p>
${table4}
<h3>2. Computer architecture</h3>
<ul>
<li><b>Building blocks</b>: input unit, output unit, processing unit (CPU) and memory (the classic von Neumann scheme: program and data in the same memory). I/O devices change physical domain: humans are analog, asynchronous, non-electric; the computer is digital, synchronous, electric.</li>
<li><b>Microprocessor</b> = CPU + some local memory (cache) + interfaces to memory and I/O. It executes ALL the instructions.</li>
<li><b>CPU = operational unit ("datapath") + Control Unit.</b> Operational unit: <b>ALU</b>, <b>FPU</b>, data and instruction <b>registers</b>, <b>flag register</b>. The ALU is not inside the Control Unit.</li>
<li><b>ALU</b>: arithmetic, logical operations and comparisons on <b>integers</b>. <b>FPU</b>: operations on real (floating-point) numbers, typically <b>5–50 times slower</b> than an ALU operation.</li>
<li><b>Registers</b>: the fastest memory, inside the processor, few of them (8…128); every transfer between processor and memory goes through a register; they are managed by the compiler.</li>
<li><b>Flag register</b>: its bits describe the result of the last operation (<b>Zero</b>, <b>Sign</b>, <b>Overflow</b>…); used to implement conditional instructions.</li>
<li><b>Control Unit</b> = <b>PC</b> (Program Counter: address of the <b>next</b> instruction) + <b>IR</b> (Instruction Register: the <b>current</b> instruction) + <b>control logic</b> (interprets the machine code in IR and sends commands to ALU, FPU…).</li>
<li><b>Executing an instruction</b>: FETCH IR ← M[PC], PC ← PC + 1 · DECODE commands ← decoder(IR) · EXECUTE activate the blocks needed.</li>
<li><b>Elementary operations</b> (allowed in a flowchart block): + − * / remainder on integers (ALU) or reals (FPU), logic operations and comparisons (ALU), transfers CPU ↔ memory, read/write on I/O devices.</li>
<li><b>Clock</b>: common time reference. Period T in s, frequency f = 1/T in Hz (cycles/s): 2 GHz → 0.5 ns. A machine cycle is an integer multiple of T; each instruction takes an integer number of cycles depending on its type, so speed depends on the mix of instructions. <b>Running time = number of instructions × cycles per instruction × T</b>: 10<sup>6</sup> instructions × 3 cycles × 1 ns = 3 ms.</li>
<li><b>Efficient programs matter</b>: sorting 10<sup>6</sup> values with an n<sup>2</sup> algorithm = 10<sup>12</sup> operations × 2 ns = 2000 s (about 35 min). A computer 1000× faster handles in the same time 1000× more data if the cost is n, only 31.6× more if n<sup>2</sup>, 3.98× if n<sup>5</sup>, and only +10 values if 2<sup>n</sup>.</li>
<li><b>Memory</b>: made of <b>cells</b>, each with a numeric <b>address</b>; each cell holds a fixed number of bits (a <b>word</b>, a multiple of the byte) read with one instruction. Access can be random or sequential.</li>
<li><b>Hierarchy</b>: the ideal memory (huge, cheap, fast, non-volatile) does not exist. Near the CPU: fast, expensive, volatile; far away: slow, cheap, non-volatile. Registers → cache → RAM → secondary memory.</li>
<li><b>Cache</b>: small fast memory between CPU and RAM, keeps the data and instructions expected to be used soon. Made of <b>SRAM</b> (static: no refresh, faster and more expensive).</li>
<li><b>RAM</b> (main memory): random access (same time for every address), read and write, <b>volatile</b>. Made of <b>DRAM</b> (dynamic: capacitors, needs periodic refresh). Programs are <b>loaded</b> into RAM from secondary memory before running.</li>
<li><b>Secondary (mass) memory</b>: slower, cheaper, much bigger, non-volatile; the CPU cannot use it directly, and data is read in <b>blocks</b> (not random access). <b>Flash</b> (USB keys, SD, SSD): electronic, non-volatile. <b>Hard disk</b>: magnetic rotating disks, mechanical, slow (~10 ms).</li>
<li>Order of magnitude: SRAM 1–5 ns, MB · DRAM 50–150 ns, GB · flash GB–hundreds of GB · hard disk ~10 ms, TB. Faster ↔ more expensive; bigger ↔ slower.</li>
<li><b>Why a bus</b>: point-to-point links grow with the square of the number of units. One shared bus: cheap, extensible, standard; but slow (only two devices talk at a time) and it loads the CPU (the CPU is the bus master).</li>
<li><b>Bus</b>: carries one datum at a time; <b>frequency</b> = data per second, <b>width</b> = bits per datum. Three sub-buses: <b>data</b> bus (the data), <b>address</b> bus (the address to read/write), <b>control</b> bus (signals such as read or write).</li>
<li><b>Maximum internal memory = 2<sup>|ABus|</sup> × |DBus| bits</b>: ABus width → number of cells, DBus width → size of a cell. 20-bit ABus and 16-bit DBus: 2<sup>20</sup> cells × 2 bytes = 2 MB. External memory (disks) does not depend on the ABus, it depends on the I/O bus.</li>
<li><b>Operating system</b>: manages hardware and software resources and gives basic services to applications (run programs, make the system easy to use, use the hardware efficiently). Modules: process management (a <b>process</b> is a program in execution; the OS creates, suspends, deletes processes), main memory, secondary memory, I/O devices (through drivers), files and file systems, protection, network.</li>
<li>Not in the slides but often asked: clock frequencies stopped growing around 2005 (power and heat), so CPUs got more <b>cores</b>; a <b>64-bit</b> CPU works on 64-bit words and addresses.</li>
</ul>
<h3>3. Python concepts</h3>
<table><tr><th>type</th><th>mutable?</th><th>notes</th></tr>
<tr><td>list <code>[1, 'a', 2.5]</code></td><td>yes</td><td>elements of any type, also mixed; <code>L[0] = x</code> works</td></tr>
<tr><td>str <code>'cat'</code></td><td>no</td><td><code>s[0] = 'b'</code> → TypeError; methods return a <b>new</b> string</td></tr>
<tr><td>tuple <code>(1, 2)</code></td><td>no</td><td>can be a dictionary key (if it contains only immutable values)</td></tr>
<tr><td>set <code>{1, 2}</code></td><td>yes</td><td>no order, no duplicates, only immutable elements; <code>{}</code> is an empty <b>dict</b>, the empty set is <code>set()</code></td></tr>
<tr><td>dict <code>{'a': 1}</code></td><td>yes</td><td>keys must be immutable; <code>d['x']</code> missing → KeyError, <code>d.get('x')</code> → None</td></tr>
<tr><td>int, float, bool</td><td>no</td><td></td></tr></table>
<ul>
<li><code>s = 'python'</code>: <code>len(s)</code> = 6, indexes 0…5, <code>s[-1]</code> = 'n', <code>s[1:3]</code> = 'yt' (end excluded), <code>s[6]</code> → IndexError, <code>s[::-1]</code> reversed.</li>
<li><code>range(5)</code> = 0, 1, 2, 3, 4. <code>for x in L</code> gives the <b>elements</b>; <code>for i in range(len(L))</code> gives the <b>indexes</b>. <code>range(s)</code> with a string → TypeError.</li>
<li><code>input()</code> always returns a <b>string</b>: use <code>int(...)</code> / <code>float(...)</code>. <code>'3' + 4</code> → TypeError; <code>'3' + '4'</code> = '34'.</li>
<li><code>L.sort()</code> / <code>L.append(x)</code> change L and return None; <code>sorted(L)</code> returns a new list. <code>M = L</code> does not copy: both names are the same list.</li>
<li><code>'a,b'.split(',')</code> = ['a', 'b']; <code>'-'.join(['a', 'b'])</code> = 'a-b'; <code>for k in d</code> gives the keys, <code>d.items()</code> the pairs.</li>
<li><b>Copies</b>: <code>M = L[:]</code>, <code>list(L)</code> or <code>L.copy()</code> make a new list; <code>d.copy()</code> or <code>dict(d)</code> a new dictionary. A list passed to a function is the <b>same</b> list: <code>append</code> inside the function changes it for the caller too.</li>
<li><b>Errors (as in unit P1)</b>: <b>compile-time / syntax errors</b> are found by the compiler before running (<code>Print(...)</code>, a missing quote or parenthesis, wrong indentation): fix the first one listed, then run again. <b>Run-time / logic errors</b>: the program runs but gives unintended results or crashes (<code>1/0</code>, misspelled output); they are the hardest to find. <code>try</code> / <code>except</code> handles run-time exceptions.</li>
<li><b>Floats</b>: <code>0.1 + 0.2 == 0.3</code> is False; compare with a small EPSILON: <code>abs(x - y) &lt; EPSILON</code> (the slides use 1E-14), or <code>math.isclose(x, y)</code>.</li>
<li><b>Strings are compared in lexicographic (dictionary) order</b>: <code>'apple' &lt; 'banana'</code> is True; upper case comes before lower case (<code>'Z' &lt; 'a'</code> is True).</li>
<li><b>Operators</b>: <code>7 // 2</code> = 3, <code>-7 // 2</code> = −4 (rounds down), <code>-7 % 2</code> = 1, <code>2 ** 3 ** 2</code> = 512 (right to left). <code>and</code> / <code>or</code> stop early (short-circuit): <code>x != 0 and 10 / x &gt; 1</code> never divides by zero.</li>
<li><b>Scope</b>: the part of the program where a variable is visible. Local variables of one function are not visible in other functions, so different functions can use the same names; to change a global variable you need <code>global</code>.</li>
<li><b>Arguments</b>: immutable values (int, float, str, tuple) changed inside a function have no effect outside; a list changed with <code>append</code>, <code>L[i] = …</code> is changed for the caller too.</li>
<li><b>List operations (unit P6)</b>: <code>L.insert(i, x)</code> at any position, <code>L.pop(i)</code> removes by position, <code>L.remove(x)</code> removes by value, <code>x in L</code> tests membership, <code>L1 + L2</code> concatenates, <code>list(L)</code> copies, <code>L[a:b]</code> slices. Tables: <code>table[i][j]</code>. <code>enumerate(L)</code> gives (index, element) pairs.</li>
<li><b>Algorithm</b>: a step-by-step formal description of how to solve a problem, which is <b>unambiguous</b> (no assumptions or common sense), <b>simple</b> (each step can be carried out) and <b>terminating</b>. A program implements an algorithm; pseudocode and flowcharts describe it.</li>
<li><b>How Python runs</b>: the compiler turns the program into <b>byte code</b> for the Python Virtual Machine (a program similar to a CPU), which executes it; the interpreter can also run one instruction at a time (interactive mode). Comments start with <code>#</code>.</li>
</ul>
<h3>4. Question 4 — how to answer</h3>
<ol>
<li><b>Goal</b> in one sentence ("it reads a string and replaces every vowel with _").</li>
<li><b>Each error</b>: which line, what is wrong, which error Python gives (TypeError, IndexError, KeyError, NameError, SyntaxError, IndentationError, AttributeError, or a logic error with a wrong result).</li>
<li><b>Fix</b>: write the corrected code, complete and indented.</li>
</ol>
<p class="small"><b>Classic errors to look for:</b> <code>range(s)</code> instead of <code>range(len(s))</code>; assigning into a string; <code>input</code> not converted to int; <code>=</code> instead of <code>==</code>; missing <code>:</code> or parenthesis; wrong indentation; <code>count(c)</code> instead of <code>count[c]</code>; a key used before it exists; <code>.split</code> without <code>()</code>; <code>str + int</code>; a <code>while</code> loop whose variable never changes; an index off by one.</p>
`;
let CN = 0;
const Q = (title, q, steps, ans) => { CN++; return `<div class="prob"><div class="prob-h"><b>Problem ${CN} · ${title}</b></div><div class="prob-q">${q}</div>
  <details><summary>Show the solution</summary><ol>${steps.map(s => `<li>${s}</li>`).join('')}</ol><div class="prob-a"><b>Answer:</b> ${ans}</div></details></div>`; };
const csMock = `
<h2>Computer Sciences — Mock midterm, solved</h2>
<p class="small muted">The 4 questions of the official mock midterm, then more of the same kind. Try first, then open the solution.</p>
${Q('Mock Q1 — order in two\'s complement', 'Put in order from smallest to largest, assuming they are in two\'s complement: <code>1000</code>, <code>1111</code>, <code>0010</code>, <code>0101</code>.', ['1000 = −8 (the first bit weighs −8).', '1111 = −8 + 4 + 2 + 1 = −1.', '0010 = 2, 0101 = 5.'], '<code>1000 &lt; 1111 &lt; 0010 &lt; 0101</code> (−8 &lt; −1 &lt; 2 &lt; 5)')}
${Q('Mock Q2 — ALU, which is false', 'Which statement is false about the Arithmetic and Logic Unit (ALU)? (a) It is usually faster than the FPU. (b) It is part of the Control Unit of a CPU. (c) It performs logical operations (AND, OR, etc.) and comparisons. (d) It performs mathematical operations between integer numbers.', ['(a) true: integer operations are simpler than floating-point ones.', '(c) and (d) true: that is what the ALU does.', '(b) false: ALU and Control Unit are two separate parts of the CPU.'], '<b>b</b>')}
${Q('Mock Q3 — lists and strings', 'A list is [mutable / immutable], a string is [mutable / immutable]. A list can contain [ … ]. With <code>L = [\'c\', \'a\', \'t\']</code> and <code>s = \'cat\'</code>, <code>L[0] = \'b\'</code> [ … ], whereas <code>s[0] = \'b\'</code> [ … ].', ['Lists can be changed in place, strings cannot.', 'A list can hold elements of any type, also mixed: <code>[1, \'a\', 2.5, [3]]</code>.', '<code>L[0] = \'b\'</code> changes the list to [\'b\', \'a\', \'t\'].', '<code>s[0] = \'b\'</code> → TypeError: \'str\' object does not support item assignment.'], 'mutable · immutable · elements of any type · modifies the list · gives an error (the string is not modified)')}
${Q('Mock Q4 — the two errors (bonus)', '<pre class="code">s = input("Give me a string:")\nfor i in range(s):\n  if s[i] in "aeiou":\n     s[i] = "_"\nprint("The modified string is", s)</pre>', ['<b>Goal:</b> read a string and print it with every (lower-case) vowel replaced by an underscore, e.g. "computer" → "c_mp_t_r".', '<b>Error 1:</b> <code>range(s)</code> — <code>range</code> needs an integer, s is a string → TypeError. Fix: <code>range(len(s))</code>.', '<b>Error 2:</b> <code>s[i] = "_"</code> — strings are immutable → TypeError. Fix: build a new string (or use a list and <code>"".join</code>).', '<b>Corrected:</b><pre class="code">s = input("Give me a string:")\nresult = ""\nfor i in range(len(s)):\n    if s[i] in "aeiou":\n        result = result + "_"\n    else:\n        result = result + s[i]\nprint("The modified string is", result)</pre>Shorter: <code>for c in s:</code> then <code>result += "_" if c in "aeiou" else c</code>.'], 'goal + the 2 errors + the corrected code (1 point each)')}
${Q('Order in sign and magnitude', 'Order from smallest to largest, in sign and magnitude: <code>1011</code>, <code>0011</code>, <code>1110</code>, <code>0000</code>.', ['1011 = −3, 1110 = −6, 0011 = 3, 0000 = 0.'], '<code>1110 &lt; 1011 &lt; 0000 &lt; 0011</code>')}
${Q('Order in two\'s complement (8 bits)', 'Order: <code>10000001</code>, <code>01111111</code>, <code>11111110</code>, <code>00000001</code>.', ['10000001 = −128 + 1 = −127.', '11111110 = −2.', '01111111 = 127, 00000001 = 1.'], '<code>10000001 &lt; 11111110 &lt; 00000001 &lt; 01111111</code>')}
${Q('Sum and overflow', 'In 4-bit two\'s complement compute 0110 + 0011. Is there overflow?', ['0110 + 0011 = 1001.', 'Two positives (6 and 3) gave a number starting with 1 (−7): overflow. The real sum 9 is outside −8…7.'], '1001, <b>overflow</b>')}
${Q('Which is false — memory', 'Which is false? (a) The cache is faster than the RAM. (b) The RAM is volatile. (c) The registers are slower than the RAM. (d) The hard disk keeps data when the power is off.', ['Registers are the fastest memory of all.'], '<b>c</b>')}
${Q('Clock', 'A CPU works at 2.5 GHz. What is its clock period?', ['T = 1/f = 1/(2.5·10<sup>9</sup> Hz) = 0.4·10<sup>−9</sup> s.'], '0.4 ns')}
${Q('Address bus', 'How many memory cells can a 16-bit address bus address?', ['2<sup>16</sup> = 65 536.'], '65 536 (64 Ki)')}
${Q('Dictionaries', 'With <code>d = {"a": 1}</code>, what do <code>d["b"]</code>, <code>d.get("b")</code> and <code>"a" in d</code> give?', ['A missing key with [] raises an error.', 'get returns None for a missing key.', '<code>in</code> checks the keys.'], 'KeyError · None · True')}
${Q('Find the two errors', '<pre class="code">n = input("How many numbers? ")\ntotal = 0\nfor i in range(n):\n    x = float(input("Number: "))\n    total = x\nprint("Sum:", total)</pre>', ['Goal: read n numbers and print their sum.', 'Error 1: <code>n</code> is a string → <code>range(n)</code> TypeError. Fix: <code>n = int(input(...))</code>.', 'Error 2 (logic): <code>total = x</code> keeps only the last number. Fix: <code>total = total + x</code>.'], 'int(input(...)) and total = total + x')}
`;
/* ---- Chemistry: full-exam guides (computer test + written test), from lectures 1-20, the practice lessons and the Exam guide ---- */
let XN = 0;
const X = (title, q, steps, ans) => { XN++; return `<div class="prob"><div class="prob-h"><b>Example ${XN} · ${title}</b></div><div class="prob-q">${q}</div>
  <details><summary>Show the solution</summary><ol>${steps.map(s => `<li>${s}</li>`).join('')}</ol><div class="prob-a"><b>Answer:</b> ${ans}</div></details></div>`; };
const LATER = '<p class="small muted"><i>Not yet in your slides (lectures stop at 20, chemical equilibrium). The course program lists it, so it will be in the full exam: standard content, check it against the lectures when they come.</i></p>';

const chemTest = `
<h2>Chemistry — Computer test guide</h2>
<p class="small muted">From the official Exam guide 2026/27, lectures 1–20 and the quizzes in the slides. Own summary: check details against the slides. Practice with <b>Computer test → Full exam test</b>.</p>
<h3>1. Format and scoring</h3>
<ul>
<li>15 questions, 25 minutes, 5 options, only one correct. Correct <b>+0.6</b>, wrong <b>−0.12</b>, blank <b>0</b>. Maximum 9; you need <b>at least 6</b> to be admitted to the written test.</li>
<li>6 points = <b>10 correct answers with no wrong ones</b>. Each wrong answer costs 1/5 of a right one: 10 right + 1 wrong = 5.88 → <b>failed</b>; 11 right + 4 wrong = 6.12 → passed.</li>
<li><b>When to guess:</b> a pure guess (1 in 5) is worth +0.024 on average, almost nothing. If you can eliminate 2 options, a guess is worth +0.12. If you are sure of only 10, <b>leave the doubtful ones blank</b>: guessing all 5 remaining at random fails the test about 1 time in 3.</li>
<li>You can move between questions; double click on an answer to remove it. ~1.5 minutes per question: do the theory questions first, the calculations after.</li>
<li>A calculator works on the PC test as in the written test; the questions mix theory facts and short calculations (moles, gas laws, concentrations, ΔH, K).</li>
</ul>
<h3>2. The atom (lectures 1, 4)</h3>
<ul>
<li>Dalton: atoms indivisible, compounds in fixed ratios. Thomson: electron (cathode rays, e/m), "plum pudding". Millikan: charge of the electron. Rutherford (gold foil): small, dense, positive nucleus; the atom is mostly empty. Chadwick: neutron.</li>
<li>Z = protons (identifies the element), A = protons + neutrons. Isotopes: same Z, different A. Average atomic mass = Σ(abundance × isotope mass). 1 amu = 1/12 of the mass of <sup>12</sup>C.</li>
<li>Light: c = λν, E = hν = hc/λ (h = 6.626·10<sup>−34</sup> J·s). Photoelectric effect: electrons leave only if hν ≥ work function; more intensity = more electrons, not faster ones.</li>
<li>Bohr (H atom): E<sub>n</sub> = −2.18·10<sup>−18</sup> J / n<sup>2</sup>; a photon is emitted when n falls. De Broglie: λ = h/(mv). Heisenberg: position and momentum cannot both be known exactly. Schrödinger: ψ<sup>2</sup> = probability density.</li>
</ul>
<h3>3. Quantum numbers and electron configuration (lectures 5–7)</h3>
<ul>
<li>n = 1, 2, 3…; ℓ = 0…n−1 (s, p, d, f); m<sub>ℓ</sub> = −ℓ…+ℓ; m<sub>s</sub> = ±½. Orbitals in a shell: n<sup>2</sup>; electrons: 2n<sup>2</sup>. A subshell has 2ℓ+1 orbitals.</li>
<li>Aufbau (n + ℓ rule: 1s 2s 2p 3s 3p 4s 3d 4p 5s 4d…), Pauli (max 2 electrons per orbital, opposite spins), Hund (fill degenerate orbitals singly first).</li>
<li>Exceptions: Cr [Ar]3d<sup>5</sup>4s<sup>1</sup>, Cu [Ar]3d<sup>10</sup>4s<sup>1</sup>. Transition-metal ions lose the <b>4s</b> electrons first (Fe<sup>2+</sup> = [Ar]3d<sup>6</sup>).</li>
<li>Unpaired electrons → paramagnetic; all paired → diamagnetic.</li>
</ul>
<h3>4. Periodic table (lecture 8)</h3>
<ul>
<li>Groups 1 alkali metals, 2 alkaline-earth metals, 3–12 transition metals, 15 pnictogens, 16 chalcogens, 17 halogens, 18 noble gases. Lanthanides and actinides: f block.</li>
<li>Atomic radius: grows down a group, shrinks left → right. Ionization energy and electronegativity: the opposite (F most electronegative, 4.0). Electron affinity: most negative for halogens.</li>
<li>IE exceptions: Be &gt; B and N &gt; O (period 2), Mg &gt; Al and P &gt; S. Cations are smaller than their atoms, anions larger; isoelectronic ions: more protons → smaller.</li>
<li>Metallic character grows down and to the left. Metal oxides are basic, non-metal oxides acidic.</li>
</ul>
<h3>5. Chemical bond, Lewis, VSEPR, MO (lectures 9–11)</h3>
<ul>
<li>ΔEN scale of the course (lecture 12): 0 pure covalent, 0.1–0.4 non-polar covalent, 0.5–1.9 polar covalent, ≥ 2.0 ionic. Metal + non-metal → ionic, two non-metals → covalent, two metals → metallic.</li>
<li>Bond order ↑ → bond length ↓ and bond energy ↑ (C–C &lt; C=C &lt; C≡C in energy). A double bond is not twice a single bond: σ + π, the π overlap is weaker.</li>
<li>Formal charge = valence e⁻ − non-bonding e⁻ − ½ bonding e⁻; the best structure has the smallest formal charges, negative ones on the most electronegative atom. Octet exceptions: BF<sub>3</sub> (6 e⁻ on B), odd molecules (NO), expanded octets (PCl<sub>5</sub>, SF<sub>6</sub>, from period 3). Resonance: O<sub>3</sub>, NO<sub>3</sub><sup>−</sup>, CO<sub>3</sub><sup>2−</sup>, benzene.</li>
<li>VSEPR (electron domains → shape): 2 linear 180°; 3 trigonal planar 120° (1 lone pair: bent); 4 tetrahedral 109.5° (NH<sub>3</sub> trigonal pyramidal ~107°, H<sub>2</sub>O bent ~104.5°); 5 trigonal bipyramidal (SF<sub>4</sub> seesaw, ClF<sub>3</sub> T-shaped, XeF<sub>2</sub> linear); 6 octahedral (BrF<sub>5</sub> square pyramidal, XeF<sub>4</sub> square planar). Lone pairs repel more → smaller angles.</li>
<li>Hybridization from the domains: 2 sp, 3 sp<sup>2</sup>, 4 sp<sup>3</sup>, 5 sp<sup>3</sup>d, 6 sp<sup>3</sup>d<sup>2</sup>. Single bond = 1 σ; double = 1 σ + 1 π; triple = 1 σ + 2 π.</li>
<li>Polar molecule = polar bonds that do not cancel: CO<sub>2</sub>, BF<sub>3</sub>, CH<sub>4</sub>, CCl<sub>4</sub> non-polar; H<sub>2</sub>O, NH<sub>3</sub>, SO<sub>2</sub>, CHCl<sub>3</sub> polar.</li>
<li>MO theory (LCAO): bonding and antibonding orbitals, electrons delocalised over the whole molecule. Bond order = (bonding − antibonding)/2; 0 → the molecule does not exist (He<sub>2</sub>, Ne<sub>2</sub>). O<sub>2</sub> is <b>paramagnetic</b> (2 unpaired π* electrons), which Lewis theory cannot explain. Order of bond orders: O<sub>2</sub><sup>+</sup> 2.5 &gt; O<sub>2</sub> 2 &gt; O<sub>2</sub><sup>−</sup> 1.5 &gt; O<sub>2</sub><sup>2−</sup> 1; N<sub>2</sub> = 3.</li>
</ul>
<h3>6. Bonds and materials, organic chemistry (lecture 12)</h3>
<ul>
<li><b>Ionic solids</b>: hard, brittle, high melting points; they do not conduct as solids but conduct when molten or dissolved (mobile ions). Lattice energy grows with the charges and falls with the ion size (MgO ≫ NaCl).</li>
<li><b>Metals</b>: cations in a "sea" of delocalised electrons → conductors, malleable and ductile, lustrous. Bond strength grows with the shared electrons (Na &lt; Mg &lt; Al).</li>
<li><b>Band theory</b>: metal = no gap (bands overlap); semiconductor = small gap; insulator = large gap. Conductivity of semiconductors grows with T. n-type: Si doped with P (extra electron); p-type: Si doped with Ga or B (hole).</li>
<li><b>Hydrocarbons</b>: alkanes C<sub>n</sub>H<sub>2n+2</sub> (sp<sup>3</sup>, saturated, unreactive "paraffins"); cycloalkanes C<sub>n</sub>H<sub>2n</sub>; alkenes C<sub>n</sub>H<sub>2n</sub> (sp<sup>2</sup>, planar, "olefins"); alkynes C<sub>n</sub>H<sub>2n−2</sub> (sp, linear); aromatics with the benzene ring (delocalised π). Insoluble in water; boiling point rises with chain length; branched isomers boil lower (isobutane −12 °C &lt; butane 0 °C).</li>
<li><b>Isomers</b>: same molecular formula; structural (different connections) or stereoisomers (same connections, different arrangement in space). Skeletal formulas: every corner or line end is a C, H on C omitted.</li>
<li><b>Functional groups</b>: alcohol –OH, aldehyde –CHO, ketone C=O inside the chain, carboxylic acid –COOH, ester –COO–, ether –O–, amine –NH<sub>2</sub>, alkyl halide –X. CO, CO<sub>2</sub>, carbonates are inorganic.</li>
</ul>
<h3>7. Nomenclature, mole, balancing (lectures 2–3, practice 1–5)</h3>
<ul>
<li>Oxidation numbers: elements 0; O −2 (peroxides −1); H +1 (metal hydrides −1); the sum = charge of the species.</li>
<li>Basic oxide + water → hydroxide; acidic oxide (anhydride) + water → oxoacid; acid + base → salt + water; -ic acid → -ate salt, -ous acid → -ite salt, hydro-…-ic acid → -ide salt.</li>
<li>n = m/M; N = n·N<sub>A</sub> (6.022·10<sup>23</sup>); 1 mol of gas at STP (0 °C, 1 atm) = 22.414 L. Limiting reagent: the smallest n/coefficient. Yield = actual/theoretical × 100.</li>
<li>Redox: the oxidant is reduced (gains electrons, its oxidation number falls); the reductant is oxidised. Balance the electrons first.</li>
</ul>
<h3>8. Gases (lecture 13)</h3>
<ul>
<li>PV = nRT (R = 0.08206 L·atm/(mol·K) = 8.314 J/(mol·K)); T always in kelvin. Boyle PV = const (T), Charles V/T = const (P), Gay-Lussac P/T = const (V), Avogadro V/n = const.</li>
<li>d = PM/(RT); Dalton P<sub>i</sub> = x<sub>i</sub>P<sub>tot</sub>; air average M ≈ 29 g/mol (78 % N<sub>2</sub>, 21 % O<sub>2</sub>, 1 % Ar).</li>
<li>Kinetic theory: the average kinetic energy depends only on T; u<sub>rms</sub> = √(3RT/M) (M in kg/mol). Graham: rate ∝ 1/√M. Real gases deviate at high P and low T (van der Waals: a = attractions, b = molecular volume).</li>
<li>The energy of an ideal gas depends only on <b>temperature</b> (quiz of lecture 18).</li>
</ul>
<h3>9. Liquids and phase diagrams (lecture 14)</h3>
<ul>
<li>Intermolecular forces: ion-dipole (salt in water, hydration) &gt; hydrogen bond (H bonded to N, O, F; about 10 % of a covalent bond) &gt; dipole-dipole &gt; London dispersion (all molecules; grows with the number of electrons, polarizability, chain length). Van der Waals forces ∝ 1/r<sup>6</sup>. Intermolecular ≪ intramolecular.</li>
<li>Boiling points: H<sub>2</sub>O &gt; HF &gt; NH<sub>3</sub> (hydrogen bonds); F<sub>2</sub>, Cl<sub>2</sub> gases, Br<sub>2</sub> liquid, I<sub>2</sub> solid (London); CH<sub>4</sub> −161 °C vs CCl<sub>4</sub> 77 °C; ethanol is a liquid but dimethyl ether a gas.</li>
<li>Viscosity and surface tension: higher with stronger forces, <b>both decrease when T rises</b>. Water: adhesion &gt; cohesion → concave meniscus, rises in a capillary; mercury: cohesion &gt; adhesion → convex meniscus, capillary repulsion.</li>
<li>Vapour pressure: independent of the amount of liquid; high = weak forces = volatile; grows with T (Clausius-Clapeyron: ln(P<sub>2</sub>/P<sub>1</sub>) = −ΔH<sub>vap</sub>/R·(1/T<sub>2</sub> − 1/T<sub>1</sub>)). Boiling: vapour pressure = external pressure; normal boiling point at 760 mmHg; boiling is endothermic.</li>
<li>Water anomalies: ice is less dense than liquid water (+9 % volume on freezing), maximum density at 4 °C.</li>
<li>Phase diagram: triple point = three phases in equilibrium; above the critical temperature no liquid at any pressure. Water: solid-liquid line leans <b>left</b> (pressure lowers the melting point, ice skating). CO<sub>2</sub>: line leans right, solid sublimes at 1 atm.</li>
</ul>
<h3>10. Solutions (lecture 15)</h3>
<ul>
<li>Solvent = major component, solute = minor. Dissolving: break solute–solute (+), break solvent–solvent (+), form solute–solvent (−); ΔH<sub>sol</sub> can be negative (MgSO<sub>4</sub>, −91.2 kJ/mol) or positive (NH<sub>4</sub>NO<sub>3</sub>, +26.4 kJ/mol).</li>
<li>Saturated (undissolved solid in dynamic equilibrium), unsaturated, supersaturated (unstable, a seed crystal makes it crystallise). Molar solubility s = molarity of the saturated solution.</li>
<li>Solids: solubility usually grows with T (exceptions Li<sub>2</sub>CO<sub>3</sub>, Na<sub>2</sub>SO<sub>4</sub>·10H<sub>2</sub>O above 32 °C). <b>Gases: solubility falls when T rises</b> and grows with pressure (Henry: S<sub>g</sub> = k·P<sub>g</sub>). Pressure barely affects solids and liquids.</li>
<li>"Like dissolves like": glucose and vitamin C in water, cyclohexane and vitamin A in fats. Soaps: hydrophilic head, hydrophobic tail.</li>
<li>Dissolving is physical (evaporate → the solute comes back); Ni + HCl is a reaction, not a dissolution.</li>
<li>Electrolytes: strong (complete dissociation, e.g. NaCl, HCl, KOH), weak (partial, degree α = N<sub>diss</sub>/N), non-electrolytes (glucose). Particles = N[1 + α(z − 1)], z = ions per formula.</li>
<li>Colligative properties depend only on the <b>number</b> of solute particles: vapour-pressure lowering (Raoult), boiling-point elevation, freezing-point depression, osmotic pressure. Ideal behaviour below about 0.1 M (non-electrolytes) or 0.01 M (electrolytes).</li>
<li>Osmosis: solvent moves from the dilute to the concentrated solution through a semipermeable membrane; π = MRT (×i for electrolytes). Hypertonic = more concentrated, isotonic = equal, hypotonic = less.</li>
</ul>
<h3>11. Thermodynamics (lectures 16–18)</h3>
<ul>
<li>Open system: exchanges mass and energy; closed: energy only; isolated: nothing. ΔU = q + w; q &gt; 0 and w &gt; 0 when energy <b>enters</b> the system; w = −P<sub>ext</sub>ΔV. Expansion against P<sub>ext</sub> &lt; P<sub>int</sub>: the gas does work.</li>
<li><b>State functions</b>: U, H, S, G, P, V, T (they depend only on the state). Work and heat are <b>not</b> state functions.</li>
<li>First law: the internal energy of an isolated system is constant. Second law: heat never flows by itself from a cold to a hot body; the entropy of the universe grows in every spontaneous process. Third law: S → 0 for a perfect crystal at 0 K. S = k ln W (Boltzmann).</li>
<li>Exothermic: releases heat, ΔH &lt; 0 (combustion, freezing, condensation). Endothermic: absorbs heat, ΔH &gt; 0 (vaporization, melting, NH<sub>4</sub>NO<sub>3</sub> dissolving). 1 cal = 4.184 J.</li>
<li>q = m·c<sub>s</sub>·ΔT; water has a high specific heat (4.184 J/(g·°C)). Coffee-cup calorimeter: constant P → q = ΔH. Bomb calorimeter: constant V → q = ΔU. Adiabatic walls block heat, diathermic walls let it through.</li>
<li>H = U + PV; ΔH = ΔU + Δn<sub>gas</sub>RT. Sublimation enthalpy = fusion + vaporization. During a phase change T stays constant.</li>
<li>Standard state: pure substance at 1 bar, 25 °C (298.15 K), solutions 1 mol/L. The slides' quiz answer is "25 °C; 1 atm". ΔH°<sub>f</sub> of an element in its stable form = 0 (O<sub>2</sub>(g), C(graphite), Fe(s)).</li>
<li>Reversing a reaction changes the sign of ΔH; multiplying the coefficients multiplies ΔH. <b>Extensive</b>: mass, U, H, S, G. <b>Intensive</b>: T, P, density, viscosity, melting point.</li>
<li>Entropy grows: solid → liquid → gas; more moles of gas; dissolving a solid; higher T or V. Trouton's rule: ΔS<sub>vap</sub> ≈ 85 J/(K·mol) (higher for H-bonded liquids like water).</li>
<li>ΔG = ΔH − TΔS; spontaneous at constant T and P when ΔG &lt; 0. ΔH &lt; 0, ΔS &gt; 0: always spontaneous. ΔH &gt; 0, ΔS &lt; 0: never. ΔH &lt; 0, ΔS &lt; 0: only at low T. ΔH &gt; 0, ΔS &gt; 0: only at high T. Spontaneous does not mean fast (benzene: unstable but inert).</li>
</ul>
<h3>12. Chemical equilibrium (lectures 19–20)</h3>
<ul>
<li>Dynamic equilibrium: forward and reverse rates are equal, concentrations stay constant; it is reached from any starting composition.</li>
<li>K = products / reactants, each raised to its coefficient; K depends only on T. Pure solids and liquids are left out (activity 1); K has no units.</li>
<li>K ≫ 1: products favoured; K ≪ 1: reactants favoured. Reverse reaction → 1/K; coefficients × n → K<sup>n</sup>; reactions added → K's multiplied. K<sub>p</sub> = K<sub>c</sub>(RT)<sup>Δn</sup> (Δn = moles of gaseous products − reactants).</li>
<li>Q &lt; K → goes forward; Q = K → at equilibrium (ΔG = 0); Q &gt; K → goes back. ΔG = ΔG° + RT ln Q; ΔG° = −RT ln K.</li>
<li>Le Chatelier: adding a reactant or removing a product → forward. Compressing (lower V, higher P) → towards <b>fewer gas moles</b>. Inert gas at constant volume → no change. Heating → in the endothermic direction: K <b>decreases</b> with T for exothermic reactions and increases for endothermic ones. A <b>catalyst does not change K</b> or the position, it only makes equilibrium arrive faster.</li>
</ul>
<h3>13. Acids and bases, electrochemistry, kinetics</h3>
${LATER}
<ul>
<li>Brønsted: acid = H<sup>+</sup> donor, base = H<sup>+</sup> acceptor; conjugate pairs. pH = −log[H<sup>+</sup>], pH + pOH = 14 at 25 °C (K<sub>w</sub> = 10<sup>−14</sup>). Strong acids: HCl, HBr, HI, HNO<sub>3</sub>, H<sub>2</sub>SO<sub>4</sub>, HClO<sub>4</sub>; weak: CH<sub>3</sub>COOH, HF, H<sub>2</sub>CO<sub>3</sub>, NH<sub>4</sub><sup>+</sup>. Buffer = weak acid + its conjugate base.</li>
<li>Galvanic cell: oxidation at the <b>anode</b> (−), reduction at the <b>cathode</b> (+), salt bridge closes the circuit. E°<sub>cell</sub> = E°<sub>cathode</sub> − E°<sub>anode</sub> &gt; 0 for a spontaneous cell; ΔG° = −nFE° (F = 96485 C/mol). The higher E°, the stronger the oxidant.</li>
<li>Rate grows with concentration, temperature, surface area and a catalyst (lower activation energy E<sub>a</sub>). First order: t<sub>½</sub> = 0.693/k. Arrhenius: k = A·e<sup>−Ea/RT</sup>.</li>
</ul>
`;

const chemWritten = `
<h2>Chemistry — Written exam guide</h2>
<p class="small muted">From the official Exam guide 2026/27, lectures 1–20 and the practice lessons. Every number below was checked with Python. Practice with <b>Written test</b> in the app.</p>
<h3>1. Format</h3>
<ul>
<li>Only after passing the computer test. <b>70 minutes</b>, exercises <b>and</b> theory questions, maximum <b>22 points</b>, pass with <b>12</b> (older slides say 18: the Exam guide 2026/27 says 12/22).</li>
<li>Allowed: a <b>permanent pen</b> (no pencil) and a calculator. Given: the printed periodic table with <b>standard electrode potentials</b> and <b>standard enthalpies of formation</b>, plus scratch paper. Nothing else.</li>
<li>Write every step with units: formula → numbers → result with the right number of significant figures. A correct method with an arithmetic slip still earns most of the points.</li>
<li>After the written test there is an optional oral, only if you passed.</li>
</ul>
<h3>2. Method for every exercise</h3>
<ol>
<li>Write and <b>balance</b> the equation first (redox: electrons first).</li>
<li>Convert everything to <b>moles</b> (n = m/M, n = cV, n = PV/RT).</li>
<li>Use the coefficients (mole ratios), find the <b>limiting reagent</b>.</li>
<li>Convert back to what is asked (g, L, M, kJ, pH…) and check the sign and the order of magnitude.</li>
</ol>
<h3>3. Exercise types with worked examples</h3>
<p><b>A · Stoichiometry, limiting reagent and gases</b></p>
${X('Limiting reagent and gas volume', '10.0 g of Al react with 30.0 g of HCl: 2Al + 6HCl → 2AlCl<sub>3</sub> + 3H<sub>2</sub>. Find the limiting reagent, the mass of AlCl<sub>3</sub>, the volume of H<sub>2</sub> at 25 °C and 1.00 atm, and the mass of the reagent left over.', ['n(Al) = 10.0/26.98 = 0.371 mol; n(HCl) = 30.0/36.46 = 0.823 mol.', '0.371 mol Al would need 3 × 0.371 = 1.11 mol HCl, but there are only 0.823 → <b>HCl is limiting</b>.', 'n(AlCl<sub>3</sub>) = 0.823/3 = 0.274 mol → × 133.33 g/mol = 36.6 g.', 'n(H<sub>2</sub>) = 0.823/2 = 0.411 mol → V = nRT/P = 0.411 × 0.08206 × 298.15 / 1.00 = 10.1 L.', 'Al used = 0.274 mol; left 0.371 − 0.274 = 0.097 mol = 2.60 g.'], 'HCl limiting · 36.6 g AlCl<sub>3</sub> · 10.1 L H<sub>2</sub> · 2.60 g Al left')}
<p><b>B · Redox balancing (ion-electron method)</b></p>
${X('Permanganate in acid', 'Balance KMnO<sub>4</sub> + HCl → KCl + MnCl<sub>2</sub> + Cl<sub>2</sub> + H<sub>2</sub>O.', ['Oxidation numbers: Mn +7 → +2 (reduced, gains 5 e⁻); Cl −1 → 0 (oxidised, loses 1 e⁻ per Cl, 2 per Cl<sub>2</sub>).', 'Reduction: MnO<sub>4</sub><sup>−</sup> + 8H<sup>+</sup> + 5e⁻ → Mn<sup>2+</sup> + 4H<sub>2</sub>O. Oxidation: 2Cl<sup>−</sup> → Cl<sub>2</sub> + 2e⁻.', 'Equal electrons: ×2 and ×5 → 2MnO<sub>4</sub><sup>−</sup> + 16H<sup>+</sup> + 10Cl<sup>−</sup> → 2Mn<sup>2+</sup> + 5Cl<sub>2</sub> + 8H<sub>2</sub>O.', 'Back to the molecules: 16 HCl give the 16 H<sup>+</sup>; 2 K<sup>+</sup> and 4 more Cl<sup>−</sup> end up in 2 KCl and 2 MnCl<sub>2</sub>.', 'Check: K 2 = 2, Mn 2 = 2, Cl 16 = 2 + 4 + 10, H 16 = 16, O 8 = 8.'], '2KMnO<sub>4</sub> + 16HCl → 2KCl + 2MnCl<sub>2</sub> + 5Cl<sub>2</sub> + 8H<sub>2</sub>O')}
<p class="small">In basic solution: balance as in acid, then add as many OH⁻ as H⁺ to both sides (H⁺ + OH⁻ → H<sub>2</sub>O) and simplify.</p>
<p><b>C · Solutions and colligative properties</b></p>
${X('Molality, freezing and boiling point', '15.0 g of glucose (C<sub>6</sub>H<sub>12</sub>O<sub>6</sub>, 180.16 g/mol) in 250 g of water. K<sub>f</sub> = 1.86, K<sub>b</sub> = 0.512 °C·kg/mol. Find the freezing and boiling points.', ['m = (15.0/180.16) mol / 0.250 kg = 0.333 mol/kg (glucose does not dissociate, i = 1).', 'ΔT<sub>f</sub> = K<sub>f</sub>·m = 1.86 × 0.333 = 0.619 °C → freezes at −0.62 °C.', 'ΔT<sub>b</sub> = K<sub>b</sub>·m = 0.512 × 0.333 = 0.171 °C → boils at 100.17 °C.', 'For NaCl the same molality would give twice the effect (i = 2).'], 'T<sub>f</sub> = −0.62 °C · T<sub>b</sub> = 100.17 °C')}
${X('Osmotic pressure and Raoult', '(a) Osmotic pressure of 0.10 M NaCl at 25 °C. (b) Vapour pressure of a solution of 1.00 mol of sucrose in 9.00 mol of water at 25 °C (P°<sub>water</sub> = 23.8 mmHg).', ['(a) NaCl → Na⁺ + Cl⁻, i = 2: π = iMRT = 2 × 0.10 × 0.08206 × 298.15 = 4.89 atm.', '(b) x<sub>water</sub> = 9.00/10.00 = 0.900; P = x·P° = 0.900 × 23.8 = 21.4 mmHg (lowering 2.4 mmHg).', 'Weak electrolyte with degree α: i = 1 + α(z − 1); e.g. α = 0.30, z = 2 → i = 1.30.'], '4.89 atm · 21.4 mmHg')}
<p class="small">Concentrations: % m/m = g solute per 100 g solution; M = mol/L of solution; m = mol/kg of <b>solvent</b>; x = n<sub>i</sub>/n<sub>tot</sub>. Dilution: c<sub>1</sub>V<sub>1</sub> = c<sub>2</sub>V<sub>2</sub>. From % and density to M: take 1 L of solution.</p>
<p><b>D · Thermochemistry</b></p>
${X('ΔH from enthalpies of formation', 'ΔH°<sub>f</sub> (kJ/mol): CH<sub>4</sub>(g) −74.8, CO<sub>2</sub>(g) −393.5, H<sub>2</sub>O(l) −285.8. Find ΔH° of CH<sub>4</sub> + 2O<sub>2</sub> → CO<sub>2</sub> + 2H<sub>2</sub>O(l) and the heat released by 100 g of CH<sub>4</sub>.', ['ΔH° = Σ n ΔH°<sub>f</sub>(products) − Σ n ΔH°<sub>f</sub>(reactants); O<sub>2</sub> is an element: 0.', '= [−393.5 + 2(−285.8)] − [−74.8 + 0] = −890.3 kJ (per mole of CH<sub>4</sub>).', '100 g / 16.04 g/mol = 6.23 mol → 6.23 × (−890.3) = −5.55·10<sup>3</sup> kJ.'], 'ΔH° = −890.3 kJ/mol · 5.55·10<sup>3</sup> kJ released')}
${X('Hess, ΔU and calorimetry', '(a) From C + ½O<sub>2</sub> → CO (−110 kJ) and CO + ½O<sub>2</sub> → CO<sub>2</sub> (−283 kJ), find ΔH of C + O<sub>2</sub> → CO<sub>2</sub>. (b) 2CO + O<sub>2</sub> → 2CO<sub>2</sub> has ΔH = −566.0 kJ: find ΔU at 25 °C. (c) A reaction warms 250 g of water from 22.0 to 31.5 °C: heat released?', ['(a) Add the two steps: ΔH = −110 + (−283) = −393 kJ.', '(b) Δn<sub>gas</sub> = 2 − 3 = −1; ΔU = ΔH − Δn·RT = −566.0 − (−1)(8.314 × 298.15)/1000 = −563.5 kJ.', '(c) q = m·c·ΔT = 250 × 4.184 × 9.5 = 9.94·10<sup>3</sup> J absorbed by the water → the reaction released 9.94 kJ (q<sub>reaction</sub> = −9.94 kJ).'], '−393 kJ · −563.5 kJ · 9.94 kJ released')}
${X('Spontaneity and ΔG', 'CaCO<sub>3</sub>(s) → CaO(s) + CO<sub>2</sub>(g): ΔH° = +178.3 kJ, ΔS° = +160.6 J/K. Is it spontaneous at 25 °C? Above which temperature does it become spontaneous?', ['ΔG° = ΔH° − TΔS° = 178.3 − 298.15 × 0.1606 = +130.4 kJ &gt; 0 → not spontaneous at 25 °C.', 'ΔH &gt; 0 and ΔS &gt; 0 → spontaneous only at high T: ΔG = 0 at T = ΔH/ΔS = 178300/160.6 = 1110 K (≈ 837 °C).', 'Watch the units: ΔS in J/K, ΔH in kJ → convert one of them.'], 'not spontaneous at 25 °C; spontaneous above ≈ 1110 K')}
<p class="small">Also asked: ΔS of a phase change = ΔH/T (water: 40.7 kJ/mol / 373.15 K = 109 J/(K·mol)); ΔS° = Σ S°(products) − Σ S°(reactants); ΔH from bond energies = Σ broken − Σ formed.</p>
<p><b>E · Chemical equilibrium</b></p>
${X('ICE table', 'H<sub>2</sub> + I<sub>2</sub> ⇌ 2HI, K = 51 at 448 °C. Start with 1.00 mol H<sub>2</sub> and 1.00 mol I<sub>2</sub> in 1.00 L. Equilibrium concentrations?', ['I: 1.00, 1.00, 0 · C: −x, −x, +2x · E: 1.00 − x, 1.00 − x, 2x.', 'K = (2x)<sup>2</sup>/(1.00 − x)<sup>2</sup> = 51 → square root: 2x/(1.00 − x) = 7.14.', 'x = 7.14/(2 + 7.14) = 0.781.', '[H<sub>2</sub>] = [I<sub>2</sub>] = 0.219 M, [HI] = 1.56 M. Check: 1.56<sup>2</sup>/0.219<sup>2</sup> ≈ 51.'], '[H<sub>2</sub>] = [I<sub>2</sub>] = 0.219 M · [HI] = 1.56 M')}
${X('Q, ΔG° and K<sub>p</sub>', '(a) Same reaction at 448 °C with P(HI) = 1.3, P(H<sub>2</sub>) = 2.1, P(I<sub>2</sub>) = 1.7 atm: which way does it go? (b) ΔG° at 448 °C. (c) N<sub>2</sub> + 3H<sub>2</sub> ⇌ 2NH<sub>3</sub> has K<sub>c</sub> = 0.50 at 400 °C: K<sub>p</sub>?', ['(a) Q = 1.3<sup>2</sup>/(2.1 × 1.7) = 0.47 &lt; K = 51 → forward, more HI.', '(b) ΔG° = −RT ln K = −8.314 × 721.15 × ln 51 = −23.6 kJ.', '(c) Δn = 2 − 4 = −2; K<sub>p</sub> = K<sub>c</sub>(RT)<sup>Δn</sup> = 0.50 × (0.08206 × 673.15)<sup>−2</sup> = 1.6·10<sup>−4</sup>.'], 'forward · −23.6 kJ · 1.6·10<sup>−4</sup>')}
<p class="small">Le Chatelier questions: say the direction <b>and</b> why (Q vs K, number of gas moles, sign of ΔH). Only temperature changes K.</p>
<p><b>F · Acids and bases, electrochemistry (later lectures)</b></p>
${LATER}
${X('pH', '(a) pH of 0.10 M CH<sub>3</sub>COOH (K<sub>a</sub> = 1.8·10<sup>−5</sup>). (b) pH of 0.0050 M NaOH.', ['(a) Weak acid: [H<sup>+</sup>] ≈ √(K<sub>a</sub>·c) = √(1.8·10<sup>−6</sup>) = 1.34·10<sup>−3</sup> M → pH = 2.87 (valid because x ≪ c).', '(b) Strong base: [OH<sup>−</sup>] = 0.0050 → pOH = 2.30 → pH = 11.70.'], 'pH 2.87 · pH 11.70')}
${X('Galvanic cell', 'Zn | Zn<sup>2+</sup> || Cu<sup>2+</sup> | Cu with E°(Zn<sup>2+</sup>/Zn) = −0.763 V, E°(Cu<sup>2+</sup>/Cu) = +0.337 V. Find E°, ΔG° and E with [Zn<sup>2+</sup>] = 0.010 M, [Cu<sup>2+</sup>] = 1.0 M.', ['Cathode (reduction) = higher E°: Cu. Anode: Zn. E° = 0.337 − (−0.763) = 1.100 V.', 'ΔG° = −nFE° = −2 × 96485 × 1.100 = −212 kJ (spontaneous).', 'Nernst: E = E° − (0.0592/n) log Q, Q = [Zn<sup>2+</sup>]/[Cu<sup>2+</sup>] = 0.010 → E = 1.100 + 0.0592 = 1.159 V.'], '1.100 V · −212 kJ · 1.159 V')}
<h3>4. Theory questions: what a full answer contains</h3>
<ul>
<li><b>Quantum numbers</b>: name, allowed values and meaning of n, ℓ, m<sub>ℓ</sub>, m<sub>s</sub>; orbitals n<sup>2</sup>, electrons 2n<sup>2</sup>; one example (3d: n = 3, ℓ = 2, 5 orbitals, 10 e⁻).</li>
<li><b>Electron configuration rules</b>: Aufbau with the order of filling, Pauli, Hund; exceptions Cr and Cu (half-filled / filled d is more stable); ions of transition metals lose 4s first.</li>
<li><b>Periodic trends</b>: radius, ionization energy, electronegativity, electron affinity, with the reason (effective nuclear charge vs shells) and the IE exceptions.</li>
<li><b>VSEPR and hybridization</b>: count the electron domains, name geometry and shape, angles, lone pairs compress angles; link to sp/sp<sup>2</sup>/sp<sup>3</sup>/sp<sup>3</sup>d/sp<sup>3</sup>d<sup>2</sup>; σ and π bonds. Worked case: SF<sub>4</sub> (5 domains, 1 lone pair, seesaw), XeF<sub>4</sub> (6 domains, 2 lone pairs, square planar).</li>
<li><b>MO theory</b>: LCAO, bonding/antibonding, bond order formula, why He<sub>2</sub> does not exist, why O<sub>2</sub> is paramagnetic.</li>
<li><b>Types of bonds and materials</b>: ionic, covalent (polar/non-polar with the ΔEN scale), metallic; the properties they give (conductivity, brittleness, malleability); semiconductors and doping.</li>
<li><b>Intermolecular forces</b>: the four kinds with an example each, the order of strength, effect on boiling point, vapour pressure, viscosity, surface tension.</li>
<li><b>Phase diagram</b>: axes, the three lines, triple and critical points; water vs CO<sub>2</sub> (slope of the solid-liquid line and why).</li>
<li><b>Ideal and real gases</b>: assumptions of the ideal gas, kinetic theory, when and why real gases deviate (van der Waals a and b).</li>
<li><b>Colligative properties</b>: definition (only the number of particles counts), the four properties with formulas, the van 't Hoff factor, one application (salt on roads, antifreeze, osmosis in cells).</li>
<li><b>First law and state functions</b>: ΔU = q + w with the sign convention, U and H as state functions, q and w not; ΔH = q<sub>p</sub>, ΔU = q<sub>V</sub>.</li>
<li><b>Entropy and the second law</b>: entropy as dispersal/disorder, ΔS<sub>univ</sub> &gt; 0 for spontaneous processes, examples of entropy increase, third law.</li>
<li><b>ΔG and spontaneity</b>: ΔG = ΔH − TΔS, the four sign cases, a numerical example, ΔG = 0 at equilibrium.</li>
<li><b>Chemical equilibrium</b>: dynamic nature, law of mass action, meaning of the size of K, Q vs K, ΔG° = −RT ln K, Le Chatelier with the four factors (concentration, pressure/volume, temperature, catalyst).</li>
<li><b>Galvanic cell</b> (later): anode, cathode, salt bridge, E° from the table, ΔG° = −nFE°.</li>
</ul>
<h3>5. Last checks</h3>
<ul>
<li>T in kelvin in every gas, ΔG and K formula. R = 0.08206 with atm and L; R = 8.314 with J (ΔG, ΔU, RT ln K).</li>
<li>kJ vs J in ΔG = ΔH − TΔS. Molality uses kg of <b>solvent</b>. i for electrolytes in colligative properties.</li>
<li>K: products over reactants, no solids or pure liquids, coefficients as exponents.</li>
<li>Signs: exothermic ΔH &lt; 0; heat released by the reaction = heat absorbed by the water, with opposite sign.</li>
</ul>
`;
// Course study guide: the whole course for the final exam. Sections 1-5 and 9-11 reuse the checked text of chem1
// (renumbered); the others are written here. The "Most asked" line is counted live from chempast.js
// (Desktop copy only; the website has an empty bank, so the line disappears there).
const PASTQ = G.CHEM_PAST || [], PASTC = {};
PASTQ.forEach(x => { PASTC[x.t] = (PASTC[x.t] || 0) + 1; });
const TAGN = { atom: 'Atom', mole: 'Stoichiometry', balancing: 'Stoichiometry', nomenclature: 'Nomenclature', config: 'Configuration', periodic: 'Periodic table',
  bonding: 'Bond and geometry', vsepr: 'Bond and geometry', organic: 'Organic', gases: 'Gases', liquids: 'Liquids', solutions: 'Solutions', thermo: 'Thermodynamics',
  equilibrium: 'Equilibrium', acidbase: 'Acids and bases', electrochem: 'Electrochemistry', kinetics: 'Kinetics' };
const TOPN = {};
Object.entries(PASTC).forEach(([t, k]) => { const nm = TAGN[t] || t; TOPN[nm] = (TOPN[nm] || 0) + k; });
const topAsked = Object.entries(TOPN).sort((a, b) => b[1] - a[1]).map(([nm, k]) => `${nm} ${k}`).join(' · ');
const sec = (id, num) => { const a = chem1.indexOf('<h3 id="' + id + '">'), b = chem1.indexOf('<h3', a + 4);
  return chem1.slice(a, b).replace(/^(<h3 id="[^"]+">)\d+\./, '$1' + num + '.'); };
const t0 = chem1.indexOf('<h3 id="g-traps">'), traps1 = chem1.slice(chem1.indexOf('<ul>', t0) + 4, chem1.indexOf('</ul>', t0));
const NOTYET2 = '<p class="small muted"><i>Not yet in your slides (lectures stop at 20): standard content from the course program. Check it against the lectures when they come.</i></p>';
const jumps = [['g-atom', '1 Atom'], ['g-config', '2 Configuration'], ['g-periodic', '3 Periodic table'], ['g-bond', '4 Bond'], ['g-geom', '5 Geometry'],
  ['c-mo', '6 MO'], ['c-mat', '7 Materials'], ['c-org', '8 Organic'], ['g-nom', '9 Nomenclature'], ['g-stoich', '10 Stoichiometry'], ['g-gas', '11 Gases'],
  ['c-liq', '12 Liquids'], ['c-sol', '13 Solutions'], ['c-thermo', '14 Thermodynamics'], ['c-eq', '15 Equilibrium'], ['c-ab', '16 Acids/bases'],
  ['c-el', '17 Electrochemistry'], ['c-kin', '18 Kinetics'], ['c-traps', 'Traps']].map(([id, t]) => `<button class="btn" data-jump="${id}">${t}</button>`).join('');
const chemCourse = String.raw`
<h2>Chemistry — Course study guide</h2>
<p class="small muted">The whole course for the final exam (computer test, then written test): lectures 1–20 plus the program topics not lectured yet (sections 16–18). Own summary for revision: check details against the slides. Practise with <b>Computer test → Full exam test</b> and <b>Real past questions</b>; worked written exercises are in the <b>Written exam guide</b>.</p>
${PASTQ.length ? `<p class="small"><b>Most asked in the real past bank</b> (${PASTQ.length} questions answered so far): ${topAsked}.</p>` : ''}
<div class="row noprint" style="gap:6px;flex-wrap:wrap;margin:8px 0">${jumps}</div>

${sec('g-atom', 1)}${sec('g-config', 2)}${sec('g-periodic', 3)}${sec('g-bond', 4)}${sec('g-geom', 5)}
<h3 id="c-mo">6. Molecular orbitals (lecture 10)</h3>
<ul>
<li><b>LCAO:</b> atomic orbitals combine into the same number of molecular orbitals spread over the whole molecule: <b>bonding</b> (lower energy, electron density between the nuclei) and <b>antibonding</b> (*, higher energy, a node between the nuclei).</li>
<li>Fill them like atomic orbitals: lowest energy first, Pauli, Hund. Order for O<sub>2</sub> and F<sub>2</sub>: σ2s, σ*2s, σ2p, π2p, π*2p, σ*2p; for B<sub>2</sub>, C<sub>2</sub>, N<sub>2</sub> the π2p lie below σ2p.</li>
<li>\(\text{bond order}=\dfrac{\text{bonding e}^- - \text{antibonding e}^-}{2}\). Higher order → shorter and stronger bond; order 0 → the molecule does not exist (He<sub>2</sub>, Ne<sub>2</sub>).</li>
<li>Unpaired electrons → paramagnetic. <b>O<sub>2</sub> is paramagnetic</b> (2 unpaired π* electrons), which its Lewis structure cannot explain; N<sub>2</sub> (order 3) is diamagnetic.
  <br><i>Example:</i> O<sub>2</sub> has 12 valence electrons, 8 bonding and 4 antibonding → order 2. O<sub>2</sub><sup>−</sup> adds one π* electron → (8 − 5)/2 = 1.5. Series: O<sub>2</sub><sup>+</sup> 2.5 &gt; O<sub>2</sub> 2 &gt; O<sub>2</sub><sup>−</sup> 1.5 &gt; O<sub>2</sub><sup>2−</sup> 1.</li>
</ul>

<h3 id="c-mat">7. Bonds and material properties (lecture 12)</h3>
<ul>
<li><b>Ionic solids</b> (NaCl, MgO): a lattice of ions; hard, brittle, high melting points; they conduct only <b>molten or dissolved</b> (mobile ions). Lattice energy grows with the ion charges and falls with the ion size: MgO (2+, 2−) ≫ NaCl.</li>
<li><b>Metals:</b> cations in a sea of delocalised electrons → good conductors of heat and electricity, malleable, ductile, lustrous. More valence electrons → stronger metallic bond (Na &lt; Mg &lt; Al).</li>
<li><b>Covalent network solids:</b> diamond (sp<sup>3</sup>, very hard, insulator), graphite (sp<sup>2</sup> layers, conducts along the layers, soft), quartz SiO<sub>2</sub>. <b>Molecular solids</b> (ice, I<sub>2</sub>, dry ice) are held by weak intermolecular forces: soft, low melting points.</li>
<li><b>Band theory:</b> metal = bands overlap (no gap); semiconductor = small gap (Si, Ge), its conductivity <b>grows</b> with T; insulator = large gap. Doping: Si + P (group 15, extra electron) = n-type; Si + B or Ga (group 13, a hole) = p-type.</li>
</ul>

<h3 id="c-org">8. Organic chemistry (lecture 12)</h3>
<ul>
<li>Carbon forms 4 bonds. <b>Alkanes</b> C<sub>n</sub>H<sub>2n+2</sub>: only single bonds, sp<sup>3</sup>, saturated, unreactive. <b>Cycloalkanes</b> C<sub>n</sub>H<sub>2n</sub>. <b>Alkenes</b> C<sub>n</sub>H<sub>2n</sub>: one C=C, sp<sup>2</sup>, planar. <b>Alkynes</b> C<sub>n</sub>H<sub>2n−2</sub>: one C≡C, sp, linear. <b>Aromatics</b> contain the benzene ring.</li>
<li><b>Names:</b> meth- 1 C, eth- 2, prop- 3, but- 4, pent- 5, hex- 6, + ending -ane, -ene, -yne; the number gives the position of the multiple bond or of the substituent (2-hexene, 2-methylpropane). Common names: ethylene = ethene CH<sub>2</sub>=CH<sub>2</sub>, acetylene = ethyne HC≡CH, toluene = methylbenzene. Alkyl group = alkane minus one H (methyl –CH<sub>3</sub>, ethyl –C<sub>2</sub>H<sub>5</sub>).</li>
<li><b>Benzene</b> C<sub>6</sub>H<sub>6</sub>: planar hexagon of six sp<sup>2</sup> carbons, delocalised π electrons (resonance), all C–C bonds equal; unsaturated but unusually <b>stable</b> (it gives substitution, not addition).</li>
<li><b>Isomers</b> = same molecular formula. Structural isomers have different connections: C<sub>4</sub>H<sub>10</sub> has 2 (butane, 2-methylpropane), C<sub>5</sub>H<sub>12</sub> has 3, a disubstituted benzene has 3 (ortho 1,2; meta 1,3; para 1,4). <b>Cis/trans</b> isomers need a C=C (or a ring) with two <b>different</b> groups on each carbon: 2-butene and 2-hexene yes; 1-alkenes and 2-methyl-2-butene no.</li>
<li><b>Functional groups:</b> alcohol R–OH (ethanol; 2-propanol C<sub>3</sub>H<sub>8</sub>O; glycerol C<sub>3</sub>H<sub>8</sub>O<sub>3</sub>), ether R–O–R′, aldehyde R–CHO, ketone R–CO–R′ (acetone), carboxylic acid R–COOH (acetic acid), ester R–COO–R′ (acid + alcohol), amine R–NH<sub>2</sub>, alkyl halide R–X. Oxidation of a primary alcohol: alcohol → aldehyde → acid (ethanol → acetaldehyde → acetic acid).</li>
<li><b>Properties:</b> hydrocarbons are non-polar and insoluble in water; the boiling point grows with the chain length and branched isomers boil lower. Small alcohols and acids mix with water (–OH hydrogen bonds); solubility falls as the chain grows.</li>
</ul>
${sec('g-nom', 9)}${sec('g-stoich', 10)}${sec('g-gas', 11).replace(/\s*$/, '')}
<p><b>Kinetic theory and real gases</b></p>
<ul>
<li>The average kinetic energy of the molecules depends only on T (\(\tfrac32RT\) per mole), so the energy of an ideal gas depends only on T. \(u_\text{rms}=\sqrt{3RT/M}\) with M in kg/mol: lighter molecules move faster.</li>
<li><b>Graham:</b> effusion rate \(\propto 1/\sqrt{M}\), \(\dfrac{r_1}{r_2}=\sqrt{\dfrac{M_2}{M_1}}\) (H<sub>2</sub> effuses √(32/2) = 4 times faster than O<sub>2</sub>).</li>
<li><b>Real gases</b> deviate at high P and low T (the molecules have a volume and attract each other). Van der Waals: \(\left(P+\dfrac{an^2}{V^2}\right)(V-nb)=nRT\); a = attractions, b = volume of the molecules.</li>
</ul>

<h3 id="c-liq">12. Liquids and phase diagrams (lecture 14)</h3>
<ul>
<li><b>Intermolecular forces</b> (much weaker than bonds): ion–dipole (salt in water) &gt; hydrogen bond (H on N, O or F, attracted by a lone pair on N, O or F) &gt; dipole–dipole (polar molecules) &gt; London dispersion (all molecules; grows with the number of electrons and the chain length).</li>
<li>Stronger forces → higher boiling point, viscosity and surface tension, lower vapour pressure. HF (20 °C) boils far above HCl (−85 °C) &lt; HBr (−67 °C) &lt; HI (−35 °C); H<sub>2</sub>O &gt; H<sub>2</sub>S; F<sub>2</sub>, Cl<sub>2</sub> are gases, Br<sub>2</sub> a liquid, I<sub>2</sub> a solid. Viscosity and surface tension fall when T rises.</li>
<li><b>Phase changes:</b> melting, vaporization (evaporation at the surface, boiling throughout the liquid), sublimation (solid → gas), and the reverse: freezing, condensation, deposition. Melting, vaporization and sublimation are endothermic with ΔS &gt; 0; T stays constant during the change.</li>
<li><b>Vapour pressure</b> depends only on the liquid and on T, not on the amount. A liquid boils when its vapour pressure equals the external pressure (normal boiling point: at 1 atm). Clausius–Clapeyron: \(\ln\dfrac{P_2}{P_1}=-\dfrac{\Delta H_\text{vap}}{R}\left(\dfrac1{T_2}-\dfrac1{T_1}\right)\).
  <br><i>Example:</i> water, ΔH<sub>vap</sub> = 40.7 kJ/mol, boils at 100 °C under 1 atm. At 90 °C: \(\ln P_2=-\dfrac{40700}{8.314}\left(\dfrac1{363.15}-\dfrac1{373.15}\right)\) → P<sub>2</sub> = 0.697 atm (530 mmHg).</li>
<li><b>Phase diagram:</b> each line = two phases in equilibrium; the <b>triple point</b> = three phases (water: 0.01 °C, 611 Pa); above the <b>critical point</b> no liquid forms at any pressure. Water's solid–liquid line leans left (ice is less dense, pressure melts it); CO<sub>2</sub>'s leans right and dry ice sublimes at 1 atm. Water is densest at 4 °C.</li>
</ul>

<h3 id="c-sol">13. Solutions (lecture 15)</h3>
<ul>
<li>A solution is a homogeneous mixture (one phase: salt water, air, bronze); fog, smoke, foam, emulsions and suspensions are heterogeneous. Solvent = the major component.</li>
<li><b>Concentration:</b> molarity \(M=\dfrac{n_\text{solute}}{V_\text{solution}\,(\text{L})}\); molality \(m=\dfrac{n_\text{solute}}{\text{kg of solvent}}\) (independent of T); mole fraction \(x_i=n_i/n_\text{tot}\); mass percent; dilution \(M_1V_1=M_2V_2\).</li>
<li><b>Solubility:</b> like dissolves like (polar in polar, non-polar in non-polar). Solids usually dissolve more when T rises; <b>gases dissolve less when T rises</b> and more at higher pressure (Henry: \(S=k_HP\)). Saturated, unsaturated and supersaturated solutions.</li>
<li><b>Electrolytes:</b> strong (dissociate completely: NaCl, HCl, NaOH), weak (partially, degree α), non-electrolytes (glucose, ethanol). Van 't Hoff factor \(i=1+\alpha(\nu-1)\), with ν = ions per formula unit (NaCl 2, CaCl<sub>2</sub> 3).</li>
<li><b>Colligative properties</b> depend only on the number of solute particles: vapour-pressure lowering \(\Delta P=x_\text{solute}P^\circ\) (Raoult: \(P=x_\text{solvent}P^\circ\)); boiling-point elevation \(\Delta T_b=iK_bm\); freezing-point depression \(\Delta T_f=iK_fm\) (water: \(K_b=0.512\), \(K_f=1.86\) K·kg/mol); osmotic pressure \(\pi=iMRT\).
  <br><i>Example:</i> 10.0 g of glucose (180.16 g/mol) in 250 g of water: m = 0.0555 mol / 0.250 kg = 0.222 mol/kg → ΔT<sub>f</sub> = 1.86 × 0.222 = 0.413 °C, so it freezes at −0.41 °C and boils at 100.11 °C. 0.10 M NaCl at 25 °C: π = 2 × 0.10 × 0.08206 × 298.15 = 4.89 atm.</li>
<li><b>Osmosis:</b> the solvent crosses a semipermeable membrane from the dilute to the concentrated side. Isotonic = same π, hypertonic = higher, hypotonic = lower.</li>
</ul>

<h3 id="c-thermo">14. Thermodynamics (lectures 16–18)</h3>
<ul>
<li><b>Systems:</b> open (exchanges mass and energy), closed (energy only), isolated (nothing). <b>State functions</b> (U, H, S, G, P, V, T) depend only on the state; heat q and work w do not.</li>
<li><b>First law:</b> \(\Delta U=q+w\), with q and w positive when energy enters the system; expansion work \(w=-P_\text{ext}\Delta V\). At constant V, ΔU = q<sub>V</sub> (bomb calorimeter); at constant P, ΔH = q<sub>P</sub> (coffee-cup calorimeter); \(\Delta H=\Delta U+\Delta n_\text{gas}RT\).</li>
<li>Exothermic: ΔH &lt; 0 (combustion, freezing, condensation). Endothermic: ΔH &gt; 0 (melting, vaporization). Calorimetry: \(q=mc\Delta T\), water c = 4.184 J/(g·°C).
  <br><i>Example:</i> a reaction warms 250 g of water from 25.0 to 31.2 °C: q = 250 × 4.184 × 6.2 = 6.49 kJ absorbed by the water, so the reaction released 6.49 kJ.</li>
<li><b>Hess's law:</b> the ΔH of a reaction is the sum of the ΔH of any steps that add up to it (reversed step → opposite sign; step × k → kΔH). From formation enthalpies: \(\Delta H^\circ_r=\sum\nu\,\Delta H^\circ_f(\text{products})-\sum\nu\,\Delta H^\circ_f(\text{reactants})\); ΔH°<sub>f</sub> of an element in its standard form = 0. Standard state: 1 bar, usually 25 °C.
  <br><i>Example:</i> \(\ce{CH4 + 2O2 -> CO2 + 2H2O(l)}\): ΔH° = −393.5 + 2(−285.8) − (−74.8) = −890.3 kJ.</li>
<li><b>Entropy</b> (disorder, S = k ln W) grows from solid to liquid to gas, with more moles of gas, on dissolving and with T. Second law: in a spontaneous process the entropy of the universe increases. Third law: S = 0 for a perfect crystal at 0 K.</li>
<li><b>Gibbs energy:</b> \(\Delta G=\Delta H-T\Delta S\); spontaneous at constant T and P when ΔG &lt; 0. ΔH &lt; 0, ΔS &gt; 0: always; ΔH &gt; 0, ΔS &lt; 0: never; ΔH &lt; 0, ΔS &lt; 0: at low T; ΔH &gt; 0, ΔS &gt; 0: at high T; the switch is at T = ΔH/ΔS.
  <br><i>Example:</i> \(\ce{CaCO3 -> CaO + CO2}\), ΔH° = +178.3 kJ, ΔS° = +160.6 J/K → spontaneous above 178 300 / 160.6 = 1110 K (837 °C). Spontaneous does not mean fast.</li>
</ul>

<h3 id="c-eq">15. Chemical equilibrium (lectures 19–20)</h3>
<ul>
<li><b>Dynamic equilibrium:</b> forward and reverse rates are equal and the concentrations stay constant; it can be reached from either side.</li>
<li><b>K:</b> for \(a\,\ce{A} + b\,\ce{B} \rightleftharpoons c\,\ce{C} + d\,\ce{D}\), \(K_c=\dfrac{[\ce{C}]^c[\ce{D}]^d}{[\ce{A}]^a[\ce{B}]^b}\); pure solids and liquids are left out. K depends only on T. K ≫ 1: products favoured; K ≪ 1: reactants. Reversed reaction → 1/K; coefficients × n → K<sup>n</sup>; reactions added → K's multiplied. \(K_p=K_c(RT)^{\Delta n}\), Δn = moles of gaseous products − gaseous reactants.</li>
<li><b>Q vs K:</b> Q &lt; K → it goes forward; Q = K → at equilibrium; Q &gt; K → it goes back. \(\Delta G=\Delta G^\circ+RT\ln Q\) and \(\Delta G^\circ=-RT\ln K\).</li>
<li><b>ICE table:</b> Initial, Change (x times the coefficients), Equilibrium; put the equilibrium row into K and solve for x.
  <br><i>Example:</i> \(\ce{H2 + I2 <=> 2HI}\), K<sub>c</sub> = 50.5; start with 1.00 M H<sub>2</sub> and 1.00 M I<sub>2</sub>: \(\dfrac{(2x)^2}{(1-x)^2}=50.5\) → \(\dfrac{2x}{1-x}=7.11\) → x = 0.780, so [HI] = 1.56 M and [H<sub>2</sub>] = [I<sub>2</sub>] = 0.22 M.</li>
<li><b>Le Chatelier:</b> adding a reactant (or removing a product) → shifts right; higher pressure (smaller V) → towards fewer moles of gas; inert gas at constant V → no change; heating → shifts in the endothermic direction (K falls for an exothermic reaction). A catalyst changes neither K nor the position, only how fast equilibrium is reached.</li>
</ul>

<h3 id="c-ab">16. Acids and bases</h3>
${NOTYET2}
<ul>
<li><b>Definitions:</b> Arrhenius: acids release H<sup>+</sup> in water, bases release OH<sup>−</sup>. Brønsted–Lowry: acid = proton donor, base = proton acceptor, with conjugate pairs (HA / A<sup>−</sup>, NH<sub>4</sub><sup>+</sup> / NH<sub>3</sub>). Lewis: acid = electron-pair acceptor (BF<sub>3</sub>), base = electron-pair donor (NH<sub>3</sub>).</li>
<li><b>Water:</b> \(K_w=[\ce{H3O+}][\ce{OH-}]=1.0\times10^{-14}\) at 25 °C; \(\text{pH}=-\log[\ce{H3O+}]\), pH + pOH = 14. Acidic: [H<sub>3</sub>O<sup>+</sup>] &gt; 10<sup>−7</sup> M, pH &lt; 7.</li>
<li><b>Strong</b> acids (dissociate completely): HCl, HBr, HI, HNO<sub>3</sub>, H<sub>2</sub>SO<sub>4</sub>, HClO<sub>4</sub>; strong bases: NaOH, KOH, Ca(OH)<sub>2</sub>. 0.010 M HCl has pH 2.00; 0.010 M NaOH has pH 12.00.</li>
<li><b>Weak</b> acids: \(K_a=\dfrac{[\ce{H3O+}][\ce{A-}]}{[\ce{HA}]}\); when little dissociates, \([\ce{H3O+}]\approx\sqrt{K_aC}\). For a conjugate pair \(K_aK_b=K_w\): the stronger the acid, the weaker its conjugate base.
  <br><i>Example:</i> 0.10 M acetic acid, K<sub>a</sub> = 1.8·10<sup>−5</sup>: [H<sub>3</sub>O<sup>+</sup>] = √(1.8·10<sup>−6</sup>) = 1.34·10<sup>−3</sup> M → pH = 2.87 (only 1.3 % dissociated).</li>
<li><b>Salts:</b> strong acid + strong base → neutral (NaCl); weak acid + strong base → basic (CH<sub>3</sub>COONa); strong acid + weak base → acidic (NH<sub>4</sub>Cl). <b>Neutralisation:</b> compare the <b>moles</b> of H<sup>+</sup> and OH<sup>−</sup>; the excess decides the pH.</li>
<li><b>Buffer</b> = weak acid + its conjugate base (or weak base + its conjugate acid); it resists pH changes. \(\text{pH}=\text{p}K_a+\log\dfrac{[\ce{A-}]}{[\ce{HA}]}\): equal amounts give pH = pK<sub>a</sub> (acetate buffer: 4.74).</li>
</ul>

<h3 id="c-el">17. Electrochemistry</h3>
${NOTYET2}
<ul>
<li><b>Redox:</b> oxidation = loss of electrons, at the <b>anode</b>; reduction = gain of electrons, at the <b>cathode</b>. The oxidant is reduced, the reductant is oxidised.</li>
<li><b>Galvanic cell</b> (a spontaneous reaction gives electric work): anode (−) | solution || solution | cathode (+); electrons flow through the wire from anode to cathode, and the salt bridge closes the circuit and keeps the solutions neutral. Daniell cell: Zn | Zn<sup>2+</sup> || Cu<sup>2+</sup> | Cu.</li>
<li><b>Standard potentials</b> (reductions, against the hydrogen electrode at 0 V): the higher E°, the stronger the oxidant; the lower E°, the stronger the reductant. A metal reduces the ions of any metal with a higher E° (Zn in Cu<sup>2+</sup> → copper deposits; Cu in Zn<sup>2+</sup> → nothing). E° does not change when a half-reaction is multiplied.</li>
<li>\(E^\circ_\text{cell}=E^\circ_\text{cathode}-E^\circ_\text{anode}\), positive for a spontaneous cell; \(\Delta G^\circ=-nFE^\circ\), F = 96485 C/mol. Nernst at 25 °C: \(E=E^\circ-\dfrac{0.0592}{n}\log Q\).
  <br><i>Example:</i> Daniell cell, E° = 0.34 − (−0.76) = 1.10 V and ΔG° = −2 × 96485 × 1.10 = −212 kJ. With [Zn<sup>2+</sup>] = 1.0 M and [Cu<sup>2+</sup>] = 0.010 M: Q = 100, E = 1.10 − 0.0296 × 2 = 1.04 V.</li>
<li><b>Electrolysis</b> (electric energy drives a non-spontaneous reaction): reduction is still at the cathode, which is now the negative pole. Faraday: mol of e<sup>−</sup> = I·t/F.
  <br><i>Example:</i> 2.00 A for 30.0 min through a Cu<sup>2+</sup> solution: 3600 C / 96485 = 0.0373 mol e<sup>−</sup> → 0.0187 mol Cu = 1.19 g.</li>
</ul>

<h3 id="c-kin">18. Kinetics</h3>
${NOTYET2}
<ul>
<li><b>Rate</b> = change of concentration per unit time: \(v=-\dfrac1a\dfrac{\Delta[\ce{A}]}{\Delta t}\) for a reactant with coefficient a.</li>
<li><b>Rate law</b> \(v=k[\ce{A}]^m[\ce{B}]^n\): the orders m and n come from experiments, not from the coefficients; overall order = m + n. Doubling [A] doubles v at first order and multiplies it by 4 at second order.</li>
<li><b>First order:</b> \(\ln[\ce{A}]=\ln[\ce{A}]_0-kt\) and \(t_{1/2}=\dfrac{\ln2}{k}=\dfrac{0.693}{k}\), independent of the concentration.
  <br><i>Example:</i> k = 0.0231 min<sup>−1</sup> → t<sub>½</sub> = 30 min; after 90 min (3 half-lives) 12.5 % is left.</li>
<li><b>Collision theory:</b> molecules must collide with enough energy (at least E<sub>a</sub>) and the right orientation. The rate grows with concentration, temperature, surface area and a catalyst. Arrhenius: \(k=Ae^{-E_a/RT}\), \(\ln\dfrac{k_2}{k_1}=-\dfrac{E_a}{R}\left(\dfrac1{T_2}-\dfrac1{T_1}\right)\).
  <br><i>Example:</i> E<sub>a</sub> = 50 kJ/mol: from 25 to 35 °C, k grows by a factor of 1.92 (about double).</li>
<li><b>Catalyst:</b> opens a path with a lower E<sub>a</sub>, is not consumed and speeds both directions equally; it changes neither ΔH, ΔG nor K.</li>
</ul>

<h3 id="c-traps">Common traps</h3>
<ul>${traps1}
<li>Molality uses kg of <b>solvent</b>, molarity litres of <b>solution</b>; do not forget the factor i for electrolytes.</li>
<li>ΔS is in J/K and ΔH in kJ: convert before ΔG = ΔH − TΔS. Multiply each ΔH°<sub>f</sub> by its coefficient.</li>
<li>In K<sub>p</sub> = K<sub>c</sub>(RT)<sup>Δn</sup>, Δn counts only gases; only temperature changes K.</li>
<li>Neutralisations and limiting reagents: compare moles, never grams.</li>
<li>Never multiply E° by the coefficients; the half-reaction with the higher E° is the cathode.</li>
<li>Reaction orders are not the stoichiometric coefficients.</li>
<li>Ionic compounds such as NaCl have formula units, not molecules; benzene is unsaturated but not reactive.</li>
</ul>
`;
G.GUIDES = { chem: { tab: 'Study guides', parts: [
  { id: 'course', name: 'Course study guide (all topics)', html: chemCourse, pdf: 'Chemistry - Course study guide.pdf' },
  { id: 'test', name: 'Computer test guide', html: chemTest, pdf: 'Chemistry - Computer test guide.pdf' },
  { id: 'written', name: 'Written exam guide (' + XN + ' examples)', html: chemWritten, pdf: 'Chemistry - Written exam guide.pdf' },
  { id: 'guide', name: 'Midterm 1 study guide', html: chem1, pdf: 'Chemistry - Midterm 1 study guide.pdf' },
  { id: 'problems', name: 'Midterm 1 problems (' + PN + ')', html: chemProblems, pdf: 'Chemistry - Midterm 1 solved problems.pdf' }] },
  cs: { tab: 'Midterm guide', parts: [
  { id: 'guide', name: 'Study guide', html: csGuide, pdf: 'Computer Sciences - Midterm guide.pdf' },
  { id: 'problems', name: 'Mock solved + problems (' + CN + ')', html: csMock, pdf: 'Computer Sciences - Mock midterm solved.pdf' }] } };
})(window);
