---
layout: profile
permalink: /terms/
title: "Privacy"
analytics: false
---

<div class="research-detail" markdown="1">

# Privacy

This site is hosted on GitHub Pages. GitHub processes requests, including IP addresses, for hosting and security. See [GitHub Pages documentation](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages).

{% if site.analytics.endpoint != empty and site.analytics.endpoint and jekyll.environment == "production" %}
## Site statistics

I use Cloudflare Workers and D1 to understand which research pages and resources are useful.
The site sends a page identifier and event type when you view a page or click a link to a publication, academic document, Google Scholar or email. It does not send URL parameters, form contents or the referring page.

The service uses the IP address and browser information to generate daily pseudonymous identifiers. It stores these identifiers, time to the minute, approximate country and city, network operator and number, page and event for up to 30 calendar days, with daily cleanup. The analytics database does not store raw IP addresses or browser strings. This information is private, and does not establish a visitor’s identity or affiliation. Cloudflare processes requests under its [privacy policy](https://www.cloudflare.com/privacypolicy/).

No analytics cookies are used. The tracker skips visits when browsers signal Global Privacy Control or Do Not Track. This page is excluded from tracking.
{% endif %}

Contact: [{{ site.author.email }}](mailto:{{ site.author.email }}).

</div>
