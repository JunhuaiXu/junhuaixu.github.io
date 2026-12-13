---
layout: profile
title: "Publications"
permalink: /publications/
excerpt: "Selected first-author publications by Junhuai Xu."
---

<div class="research-detail research-story">
  <section class="detail-hero">
    <p class="section-kicker">Research Record</p>
    <h1>Selected Publications</h1>
    <p class="detail-subtitle">{{ site.data.selected_papers | size }} peer-reviewed articles as first author in experimental nuclear physics</p>
  </section>

  <section class="detail-section">
    <p>
      My first-author work connects nuclear-physics questions with detector calibration, response modeling,
      inverse reconstruction, and statistically controlled inference. The list below highlights the publications
      most closely aligned with this research program.
    </p>

    <ol class="publication-list">
      {% for paper in site.data.selected_papers %}
      <li>
        <strong>J. Xu et al.</strong>, “{{ paper.title | escape }},”
        <a href="https://doi.org/{{ paper.doi }}" target="_blank" rel="noopener">
          <em>{{ paper.journal | escape }}</em> <strong>{{ paper.volume }}</strong>, {{ paper.article }} ({{ paper.year }}).
        </a>
      </li>
      {% endfor %}
    </ol>
  </section>

  <div class="detail-actions">
    <a class="home-button home-button--primary" href="/assets/files/Junhuai_Xu_Publication_List.pdf" target="_blank" rel="noopener">Complete Publication List</a>
    <a class="home-button" href="https://scholar.google.com/citations?user=XK-LVeIAAAAJ&hl=en" target="_blank" rel="noopener">Google Scholar</a>
    <a class="home-button" href="https://inspirehep.net/authors/1866896" target="_blank" rel="noopener">INSPIRE-HEP</a>
  </div>
</div>
