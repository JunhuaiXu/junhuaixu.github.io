---
permalink: /
title: "Experimental Nuclear Physicist"
excerpt: "Junhuai Xu develops detector reconstruction, inverse methods, and physics-informed machine learning for nuclear and neutrino experiments."
layout: profile
redirect_from:
  - /about/
  - /about.html
---

<div class="home-page">
  <section class="hero" aria-label="About me" id="about">
    <div class="intro">
      <h1>Junhuai Xu</h1>
      <p class="meta">
        <span>Ph.D. Candidate in Physics</span>
        <span>Tsinghua University</span>
      </p>
    </div>
    <div class="bio">
      <p>
        My doctoral research at Tsinghua University, under the supervision of
        Prof. <a href="https://inspirehep.net/authors/1062622" target="_blank" rel="noopener">Zhigang Xiao</a>,
        used hard gamma-ray spectra from heavy-ion collisions to constrain short-range correlations in nuclei.
        I also developed a femtoscopic imaging method to reconstruct the distribution of particle-pair emission
        separations from two-particle correlation functions.
      </p>
      <p>
        For atmospheric neutrinos, I use graph neural networks
        to reconstruct events in sparse underwater detectors, and I assess how reconstruction performance affects
        sensitivity to neutrino oscillation parameters.
      </p>
    </div>
    <div class="actions">
      <a class="btn arrow-link external" href="{{ site.author.cv }}">CV</a>
      <a class="arrow-link down" href="#papers">Publications</a>
      <a class="arrow-link external" href="{{ site.author.googlescholar | escape }}">Google Scholar</a>
    </div>
    <aside class="portrait">
      <img
        src="/assets/images/home/junhuai-xu.webp"
        alt="Junhuai Xu"
        width="760"
        height="760"
        fetchpriority="high"
      />
      <div class="social">{% include profile-links.html %}</div>
    </aside>
  </section>

  <section id="physics-research">
    <div class="row">
      <h2>Physics Research</h2>
      <a class="arrow-link external" href="/assets/files/Junhuai_Xu_Research_Statement.pdf">Research statement</a>
    </div>
    <div class="grid">
      <a class="work" href="/research/short-range-correlations/">
        {% include src-pair-illustration.html %}
        <h3>Short-Range Correlations</h3>
        <p>
          I use hard γ-ray spectra from heavy-ion collisions to constrain the fraction of high-momentum
          nucleons in nuclei.
        </p>
      </a>
      <a class="work" href="/research/atmospheric-neutrino-simulation/">
        <figure class="research-card__visual neutrino-animation" data-neutrino-animation>
          <div class="neutrino-animation__frame">
            {% capture background %}{% include neutrino-card-background.base64 %}{% endcapture %}
            <img src="data:image/webp;base64,{{ background | strip_newlines | strip }}"
                 alt="Underwater optical modules" width="900" height="726">
            <canvas width="900" height="726" aria-hidden="true" hidden></canvas>
          </div>
        </figure>
        <h3>Atmospheric Neutrinos</h3>
        <p>
          I compare deep-sea detector layouts to study how they affect sensitivity to atmospheric neutrino
          oscillations at GeV energies.
        </p>
      </a>
      <a class="work" href="/research/correlation-function-imaging/">
        {% include femtoscopy-illustration.html %}
        <h3>Femtoscopic Imaging</h3>
        <p>
          I reconstruct particle-pair emission separations from two-particle correlations without assuming a
          Gaussian source.
        </p>
      </a>
    </div>
    <div class="vision">
      <h3>Research Vision</h3>
      <p>
        I want to develop reconstruction and inference methods that show which features are supported by indirect
        measurements and how strongly they depend on models of the instrument response. My goal is to carry those
        uncertainties through to the final physical quantities we infer.
      </p>
    </div>
  </section>

  <section id="papers">
    <div class="row">
      <h2>Selected Publications</h2>
      <a class="arrow-link external" href="{{ site.author.publication_list }}">Full publication list</a>
    </div>
    <div class="papers">
      <a href="https://doi.org/10.1103/dhz2-nl56">
        <small>
          <span>Physical Review C</span>
          2026
        </small>
        <div>
          <strong>
            Experimental study of bremsstrahlung γ-ray emission and short-range correlations in ¹²⁴Sn + ¹²⁴Sn
            collisions at 25 MeV/nucleon
          </strong>
          <em>J. Xu et al. · 113, 044613</em>
        </div>
      </a>
      <a href="https://doi.org/10.1103/jw1p-36pb">
        <small>
          <span>Physical Review Research</span>
          2025
        </small>
        <div>
          <strong>
            Precise measurement of short-range correlations in nuclei from bremsstrahlung γ-ray emission in
            low-energy heavy-ion collisions
          </strong>
          <em>J. Xu et al. · 7, 043174</em>
        </div>
      </a>
      <a href="https://doi.org/10.1088/0256-307X/42/3/031401">
        <small>
          <span>Chinese Physics Letters</span>
          2025
        </small>
        <div>
          <strong>
            Imaging Freeze-Out Sources and Extracting Strong Interaction Parameters in Relativistic Heavy-Ion
            Collisions
          </strong>
          <em>J. Xu et al. · 42, 031401</em>
        </div>
      </a>
    </div>
  </section>

  <section class="split" id="ai-methods">
    <h2>AI &amp; Computational Methods</h2>
    <div class="methods">
      <a class="jump" href="/ai/richardson-lucy-nuclear-physics/">
        <h3>Richardson–Lucy reconstruction</h3>
        <p>Unfolding γ-ray spectra and imaging particle emission sources.</p>
      </a>
      <a class="jump" href="/ai/gnn-neutrino-reconstruction/">
        <h3>Graph neural networks</h3>
        <p>
          Classifying neutrino events and estimating their energy and direction from sparse detector hits.
        </p>
      </a>
      <article>
        <h3>Bayesian filtering</h3>
        <p>
          Estimating trajectories with unscented Kalman filters and inferring hidden states with particle
          filters.
        </p>
      </article>
    </div>
  </section>

  <section id="experiments">
    <div class="row"><h2>Experiments &amp; Collaborations</h2></div>
    <div class="experiments">
      <a class="exp" href="/experiments/sprit-riken-samurai/">
        <img
          src="/assets/images/home/sprit-riken.webp"
          width="1190" height="893"
          loading="lazy"
          alt="The SπRIT Collaboration at RIKEN’s SAMURAI terminal"
        />
        <h3>SπRIT at RIKEN</h3>
        <small>Japan · May–June and November 2024</small>
        <p>
          I helped prepare the experiment and operated detectors and electronics during the November beam
          campaign at SAMURAI.
        </p>
      </a>
      <a class="exp" href="/experiments/slegs-beam-test-ssrf/">
        <img
          src="/assets/images/home/slegs-ssrf.webp"
          width="1300" height="599"
          loading="lazy"
          alt="The SLEGS beam test team at SSRF"
        />
        <h3>SLEGS Beam Test at SSRF</h3>
        <small>Shanghai, China · January 2025</small>
        <p>
          I used photon beams and Geant4 simulations to calibrate the response of CSHINE-Gamma CsI(Tl)
          detectors.
        </p>
      </a>
    </div>
    <div class="experiments misc">
      <div>
        <h3>CSHINE</h3>
        <p>
          Measuring hard γ rays from heavy-ion collisions in Lanzhou to study short-range correlations in
          nuclei.
        </p>
      </div>
      <div>
        <h3>Hai-Ling / TRIDENT</h3>
        <p>
          Simulating deep-sea Cherenkov arrays for measurements of atmospheric neutrino oscillation
          parameters.
        </p>
      </div>
    </div>
  </section>

  <section class="split news" id="news">
    <h2>Recent Highlights</h2>
    <ul>
      {% for item in site.data.news limit:4 %}
        <li>
          <time>{{ item.date }}</time>
          <span>{{ item.text | escape }}</span>
        </li>
      {% endfor %}
    </ul>
  </section>
  <div class="pair cv">
    <section id="education">
      <h2>Education</h2>
      <ul>
        <li>
          <div>
            <h3>Tsinghua University</h3>
            <p>Ph.D. Candidate in Physics</p>
            <small>
              Experimental nuclear physics · Advisor: Prof.
              <a href="https://inspirehep.net/authors/1062622">Zhigang Xiao</a>
            </small>
          </div>
          <time>2022–Present</time>
        </li>
        <li>
          <div>
            <h3>South China Normal University</h3>
            <p>B.S. in Optoelectronic Information Science and Engineering</p>
          </div>
          <time>2018–2022</time>
        </li>
      </ul>
    </section>
    <section id="awards">
      <h2>Selected Awards</h2>
      <ul>
        <li>
          National Scholarship for Doctoral Students
          <time>2026</time>
        </li>
        <li>
          First-class Comprehensive Scholarship, Tsinghua University
          <time>2025</time>
        </li>
        <li>
          Outstanding Teaching Assistant, Tsinghua University
          <time>2024</time>
        </li>
        <li>
          First Prize, China Undergraduate Mathematical Contest in Modeling
          <time>2020</time>
        </li>
      </ul>
    </section>
  </div>

  <script>
    {% include neutrino-animation.js %}
  </script>
</div>
