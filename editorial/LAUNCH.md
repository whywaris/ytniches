# Search launch checklist

The canonical origin is https://ytniches.com. Confirm it before launch. All pages share the YTNiches illustration for social cards. Add real bylines and dates when available.

1. In the existing Vercel project, use editorial as the Astro root with npm run build and dist output. Keep preview deployments private. The preview sitemap is for inspection only.
2. Verify the domain in Google Search Console through DNS or supply the HTML verification token for the URL-prefix property via PUBLIC_GOOGLE_SITE_VERIFICATION before building.
3. Complete editorial review and mark approved files draft: false. Only after launch authorization set YTNICHES_PUBLISH=approved in the production environment. The build checks VERCEL_ENV=production and every guide before enabling indexing.
4. Check live robots.txt, canonical redirects, rendered metadata and structured data in Rich Results Test. Submit https://ytniches.com/sitemap-index.xml only after public launch. Inspect the homepage and priority guides in Search Console.
5. Review indexing, search queries and field Core Web Vitals once traffic provides enough data.

## Publication and advertising review

- Confirm support@ytniches.com receives mail. It comes from the prior site’s public contact references. Confirm the operator name, jurisdiction, retention settings and terms of reuse before publishing policies.
- Review AI-assisted drafts and verify sources, account-specific instructions, pricing and earnings examples. The YTNiches byline represents the publication. No individual biographies were supplied.
- Confirm any commercial relationship with linked sites. Disclose compensation and mark paid links sponsored if applicable.
- Before enabling ads, update privacy disclosures for Google and other vendors, including data use, cookies and user choices. Configure consent for applicable regions, including a Google-certified CMP where required. Check the live site for actual ad and cookie behavior.
