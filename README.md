# Pawperty.care website

A plain HTML/CSS site with no build step. Upload these files as they are.

| File | Page |
|---|---|
| index.html | Home |
| pet-sitting.html | Pet sitting stays |
| home-care.html | Home care: cleaning, organizing, yard, maintenance, contractors, design |
| about.html | About |
| contact.html | Quote request form + FAQ |
| styles.css, main.js, favicon.svg | Shared design, menu and form code, tab icon |

## Before you launch: fill these in

1. **Phone number.** `(555) 555-0123` is a placeholder. Find and replace it in all five pages, and replace `+15555550123` too.
2. **Email.** The site uses `hello@pawperty.care`. Set up that mailbox in GoDaddy (Email & Office), or change the address to the one you use.
3. **Contact form.** Static sites can't send email by themselves. Create a free form at https://formspree.io, copy your form ID, and in `contact.html` replace `YOUR_FORM_ID`. Until you do, the form asks visitors to email you.
4. **About page.** Replace the "Meet the owner" box with your name, photo and story.
5. **Optional extras:** your service area (towns or ZIP codes), your prices, and whether you are insured or bonded. Add only what is true.

## Putting it live on pawperty.care

### Option A: GoDaddy Web Hosting (if you bought a hosting plan)
1. GoDaddy > My Products > Web Hosting > Manage > cPanel Admin > **File Manager**.
2. Open `public_html`, delete any placeholder `index.html` there, and upload all the site files.
3. Visit https://pawperty.care. Turn on the free SSL certificate in the hosting dashboard if it isn't on.

### Option B: Free hosting on Netlify, with your GoDaddy domain
1. Go to https://app.netlify.com/drop and drag the `pawperty-site` folder onto the page.
2. In Netlify: Domain management > Add a domain > `pawperty.care`.
3. In GoDaddy: My Products > Domain > **DNS**. Edit records:
   - `A` record, name `@`, value `75.2.60.5` (delete any other `@` A records, including GoDaddy "Parked" ones)
   - `CNAME` record, name `www`, value `your-site-name.netlify.app`
4. DNS changes take from a few minutes up to 48 hours. Netlify adds HTTPS automatically.

### Option C: GitHub Pages (free)
Push the files to a GitHub repo, enable Pages, set the custom domain to `pawperty.care`, then in GoDaddy DNS add four `A` records for `@`: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`, plus a `CNAME` for `www` pointing to `yourusername.github.io`.
