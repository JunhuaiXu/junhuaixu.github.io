---
layout: profile
title: "Sitemap"
permalink: /sitemap/
---

<div class="research-detail">
  <section class="detail-hero">
    <h1>Site index</h1>
  </section>
  <ul class="clean-list">
    {% assign pages = site.pages | sort: "title" %}
    {% for item in pages %}
      {% if item.layout == 'profile' and item.title and item.url != page.url and item.sitemap != false %}
        <li><a href="{{ item.url }}">{{ item.title | escape }}</a></li>
      {% endif %}
    {% endfor %}
  </ul>
  <a class="arrow-link external" href="/sitemap.xml">XML sitemap</a>
</div>
