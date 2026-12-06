# Suyziss — Developer Landing

Personal portfolio website for [@suyziss](https://github.com/suyziss).

🌐 **Live site:** https://suyziss.github.io/SH2Os/

## Features
- Responsive portfolio with automatic, light and dark theme modes
- Russian / English language switch
- Search across featured projects
- Live GitHub profile and repository statistics
- Back-to-top control and reduced-motion support
- GitHub API request timeout and safe text rendering
- Content Security Policy, Referrer Policy and restrictive Permissions Policy
- `security.txt`, sitemap, robots.txt and custom 404 page
- No framework, build step, or third-party JavaScript dependencies

## Security model and limitations
This is a static GitHub Pages site. It does not accept user accounts, passwords, uploads, payments, or arbitrary user input on a server. The frontend uses a restrictive Content Security Policy and escapes GitHub API values before inserting them into the page.

GitHub Pages does not let this repository configure arbitrary HTTP response headers. The CSP is therefore delivered as a meta policy; directives that browsers only accept as HTTP headers (for example, `frame-ancestors`, HSTS, and some cross-origin isolation headers) cannot be enforced here. GitHub's platform-level edge protection is outside this repository's control. A static page cannot independently stop volumetric DDoS attacks. For stronger edge protection and configurable response headers, place a supported CDN/WAF in front of the domain or host the site on infrastructure that permits header configuration.

The site makes read-only requests to the public GitHub API. Unauthenticated API rate limits still apply.

## Deploy with GitHub Pages
1. Open **Settings → Pages** in this repository.
2. Under **Build and deployment**, choose **Deploy from a branch**.
3. Select branch **main** and folder **/(root)**.
4. Save and wait for GitHub Pages to publish the site.

## Run locally
Open `index.html` in a browser, or run:
```bash
python -m http.server 8000
```
Then open http://localhost:8000.

Made with HTML, CSS and JavaScript.


## Security and reliability

- **CodeQL:** JavaScript/TypeScript security analysis on pushes, pull requests, and a weekly schedule.
- **Dependabot:** weekly updates for GitHub Actions dependencies.
- **Uptime check:** scheduled check every 15 minutes for the GitHub Pages homepage and `app.js`. Failed checks appear in the repository's Actions runs; configure GitHub notification preferences to receive alerts.
- **Browser protections:** Content Security Policy, Referrer Policy, and Permissions Policy are configured in the page markup.

### Cloudflare

The current production address is the shared `suyziss.github.io` hostname. Cloudflare WAF, proxy-based DDoS filtering, edge rate limiting, and response-header Transform Rules require a custom domain routed through Cloudflare. Repository files cannot enable those account-level features.

See [cloudflare/SETUP.md](cloudflare/SETUP.md) for the setup sequence and conservative starting rules. Do not add Cloudflare API tokens to this repository.

### Scope

The uptime workflow is a basic availability check, not an external SLA monitor. GitHub Pages does not let this repository set arbitrary HTTP response headers. The Cloudflare instructions are a manual deployment guide; WAF and edge rules are not active until configured in the Cloudflare dashboard.
