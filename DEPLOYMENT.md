# Production deployment

Published November 7, 2026 at https://www.mandhconstructionbcs.com/ using the connected Hostinger account. The owner explicitly approved publication and the domain handover after being informed of possible permanent loss of Builder backups and subdomains.

## Hosting

- Active Business plan: `hostinger_business_v3`, order `1008624215`.
- Static Astro output from the current local source, including uncommitted launch changes.
- Account: `u700836416`; document root: `/home/u700836416/domains/mandhconstructionbcs.com/public_html`.
- Deployment target is saved in `.hostinger/site.json`.
- Built output was uploaded as an archive with TUS and extracted using Hostinger's static archive deployment operation.
- New website was verified on `yellowgreen-manatee-565096.hostingersite.com` before the production domain was attached through hPanel.
- Former Builder site remains in the account at `m-h-construction-builder-sqhtzsm5nmsizw0h.hostingersite.com`. Historical backups were not verified after handover.

## Verification

Astro check completed with zero errors or warnings; production build succeeded. All 14 HTML pages, sitemap.xml and robots.txt returned HTTP 200 over production HTTPS. The production homepage was verified in the browser with the new content. Local links and assets had no missing paths. HTTP redirects to HTTPS; both www and the root domain serve the website. Hostinger CDN may briefly show a browser-check page to new visitors.

## Email DNS

Microsoft 365 MX was preserved. Hostinger removed the SPF TXT record during domain reassignment; the exact original record was restored and read back successfully:

- MX `@`: `0 mandhconstructionbcs-com.mail.protection.outlook.com.` (TTL 14400).
- TXT `@`: `v=spf1 include:spf.protection.outlook.com -all` (TTL 14400).
- No DKIM, DMARC or verification records were present in the pre-switch zone.
- Pre-switch DNS snapshot: `141326514` (2026-04-23).
- No configured Hostinger mailboxes were shown in hPanel before reassignment.

## Follow-up and redeployment

The form remains configured with the existing Formspree endpoint. End-to-end submission and inbox delivery were not tested during this deployment. Team portrait photography remains a visible placeholder.

For updates, run `Start-Preview.ps1 -Mode check` and `Start-Preview.ps1 -Mode build`, then deploy the contents of dist to the saved target. Git pushes do not automatically publish this archive-deployed site. Retain a copy of the last known working dist archive before replacing the production files.

### December 29, 2026 changes: not yet deployed

The simplified 7-page site is built and verified locally only. When deploying:

1. Check public_html for an existing `.htaccess` first. If there is one, merge its rules with `dist/.htaccess` instead of overwriting it.
2. Remove the old `our-process`, `service-areas`, and `resources` folders from public_html.
3. Confirm the bare domain and each old URL return a 301 to the right page.
4. Submit the sitemap in Google Search Console and send a test inquiry through the form.

## Recovery

The old Builder website is retained at the temporary address above. Reassigning the production domain back to it requires a deliberate domain handover in hPanel. Preserve the Microsoft 365 MX and SPF records when making any future domain changes. The local deployment archive and verification screenshot are in the ignored qa/deployment directory.
