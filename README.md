# Bright Business Agency

A responsive agency website built with React, Vite and Bootstrap 5. Ready to deploy on Netlify.

## 1. Run locally

Requirements: Node.js 18+ (Node 20 LTS recommended).

```bash
npm install
npm run dev
```

Open the local URL printed by Vite.

## 2. Update business details before publishing

Edit `src/config.js`:

- `email`: replace with your real business email.
- `phoneDisplay`: replace with your business phone number.
- `whatsappNumber`: replace with country code + phone number, digits only. Example format: `919876543210`.
- `location`: edit your service areas if needed.

Also check the page title and description in `index.html`.

## 3. Build and test

```bash
npm run build
npm run preview
```

Vite creates the production site in `dist/`.

## 4. Deploy with GitHub + Netlify

1. Create a GitHub repository, for example `bright-business-agency`.
2. Upload/push this project to the repository (do not upload `node_modules`).
3. Sign in to Netlify and choose **Add new site → Import an existing project**.
4. Connect GitHub and select the repository.
5. Set build command to `npm run build`.
6. Set publish directory to `dist`.
7. Deploy. Netlify will provide a free `*.netlify.app` address.

No custom domain is required to launch.

## 5. Contact form (Netlify Forms)

The enquiry form is configured with `data-netlify="true"` and a success page.

After the first successful deployment:
1. Open your Netlify site dashboard.
2. Go to **Forms** and confirm form detection is enabled / the `project-enquiry` form appears.
3. Submit a test enquiry from the live site.
4. Configure form email notifications in Netlify if desired.

The form will not process submissions when you only run the site locally. Test it on the deployed Netlify URL.

## 6. Before going live checklist

- [ ] Replace email and WhatsApp placeholders in `src/config.js`.
- [ ] Verify phone, service area and business details.
- [ ] Add your real logo if you have one (the current logo is a CSS/icon wordmark).
- [ ] Check all demo projects are clearly labelled as concepts.
- [ ] Test navigation on mobile and desktop.
- [ ] Submit a test enquiry on the deployed site.
- [ ] Add your privacy policy and terms if you collect customer information.
- [ ] Add your actual social profile links if you want them displayed.

## Notes

- The portfolio entries are fictional demo concepts, not real client work.
- The website does not claim client counts, awards, reviews or guaranteed results.
- Google Fonts and Bootstrap Icons are loaded from CDNs; those visual assets need internet access.
- Netlify's free plan has usage limits and plan terms can change. Check the current Netlify pricing page.
