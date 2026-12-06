# Cloudflare protection for SH2Os

## Important: current hosting limitation

The production site currently uses the shared GitHub Pages address:

https://suyziss.github.io/SH2Os/

A shared `github.io` hostname cannot be placed behind your own Cloudflare zone. To use Cloudflare's proxy, WAF, rate limiting, and response-header rules, first connect a domain or subdomain that you own to GitHub Pages, then add that domain to Cloudflare and proxy its DNS record (orange cloud).

Do not change nameservers or DNS records until you own the domain and have confirmed the GitHub Pages custom-domain setup. Keep the GitHub Pages URL available as a fallback during migration.

## 1. Connect a custom domain

1. Add the domain to your Cloudflare account.
2. In GitHub, open **Settings → Pages → Custom domain** and enter the chosen hostname.
3. Follow GitHub's DNS instructions for that exact hostname.
4. Wait for DNS verification and HTTPS provisioning in GitHub Pages.
5. In Cloudflare DNS, enable the proxy for the custom-domain record only after the GitHub Pages domain is verified.
6. Test both the custom domain and the existing GitHub Pages URL.

Official guides:
- https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site
- https://developers.cloudflare.com/dns/

## 2. Enable WAF protections

In Cloudflare, open the zone's **Security → Settings / Security rules** area:

- Keep the Cloudflare Free Managed Ruleset enabled.
- Review Security Events after activation.
- Start with managed challenge for suspicious traffic rather than broad country or IP blocks.
- Do not create broad rules that challenge every request; test the site and normal visitors after each change.

Cloudflare plan availability varies. The Free plan includes the Free Managed Ruleset and custom rules, but only one rate-limiting rule with limited matching fields. Check the current plan table before relying on a specific rule option:
https://developers.cloudflare.com/waf/

## 3. Suggested rate limit

For a mostly static portfolio, rate limiting is mainly useful to reduce abusive repeated requests. It does not replace DDoS protection and should not be treated as a precise global request counter.

Suggested conservative starting point, if supported by the plan and dashboard:

- Match the homepage path only (do not apply the rule to every asset).
- Count by source IP.
- Start around 60 requests per 10 seconds.
- Use **Managed Challenge** rather than an unconditional block.
- Use the shortest mitigation period available and watch Security Events for false positives.

The exact fields, periods, and actions depend on the Cloudflare plan. On Free, rate-limit expressions have restricted fields and the available counting period is limited. If the dashboard does not offer the suggested values, use the nearest supported conservative setting instead of forcing an API configuration.

Official docs:
https://developers.cloudflare.com/waf/rate-limiting-rules/

## 4. Add response security headers

Create a **Response Header Transform Rule** for the custom hostname. Set these response headers:

| Header | Value |
| --- | --- |
| X-Content-Type-Options | nosniff |
| Referrer-Policy | strict-origin-when-cross-origin |
| X-Frame-Options | DENY |
| Permissions-Policy | camera=(), microphone=(), geolocation=(), payment=() |
| Strict-Transport-Security | max-age=31536000 |

Only add HSTS after HTTPS is working reliably on the custom hostname. Do not add `includeSubDomains` or `preload` unless every affected subdomain is HTTPS-ready and you understand the long-lived effect.

The site already has a meta Content Security Policy in `index.html`. A response-header CSP is stronger and should be tested carefully before replacing or extending it. Do not set two conflicting CSP policies.

GitHub Pages does not provide arbitrary custom HTTP response headers from repository files. A `_headers` file is not applied by GitHub Pages; the Cloudflare rule must be configured at the edge.

## 5. Verify

After enabling the rules, inspect response headers for the custom hostname using browser developer tools or:

```bash
curl -sSI https://YOUR_CUSTOM_HOSTNAME/
```

Check that:
- HTTPS is valid.
- The expected security headers appear once.
- The homepage and `app.js` load.
- Search, theme switching, and navigation still work.
- Cloudflare Security Events do not show legitimate visitors being challenged.

## What is not automated by this repository

Cloudflare DNS, WAF, rate-limit rules, and Transform Rules are account-level settings. They cannot be activated by committing files to GitHub. Do not put Cloudflare API tokens or other secrets in this repository.
