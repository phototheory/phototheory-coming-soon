# PHOTOTHEORY website updates

## New pages
- `about.html`
- `careers.html`
- `support.html`

## Worldwide language selector

The website requests the current language catalogue from Google Cloud Translation API (Basic v2). It displays the languages returned by Google's API rather than a hand-maintained list. Visitors' language preference is stored in browser local storage. Page text and common accessible text attributes are translated when a visitor selects a language. English remains the source version.

### Required Vercel configuration

1. Create or select a Google Cloud project.
2. Enable **Cloud Translation API** and enable billing for that project.
3. Create an API key and restrict it to the Cloud Translation API only. Do not put this key in HTML or browser JavaScript.
4. In Vercel, open the `phototheory-coming-soon` project, then **Settings → Environment Variables**.
5. Add `GOOGLE_TRANSLATE_API_KEY` with the API key as its value. Apply it to Production, Preview and Development as needed.
6. Redeploy the site after saving the variable.

The key is read only by serverless endpoints in `/api`. The endpoints validate request size and never return the key to the browser. Set suitable Google Cloud quotas and billing alerts to control translation costs.

### Important
- Translation requests are billed by Google Cloud according to its current pricing and usage.
- Machine translation may be inaccurate. The English version is the reference copy.
- The API catalogue determines which languages are offered at runtime.
- The site remains viewable in English if the API key is not configured, but language switching will be unavailable.
- Review the privacy notice: page text is sent to Google Cloud Translation when a visitor requests a translation.
