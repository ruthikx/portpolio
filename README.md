# Ruthik M U · Portfolio

My [personal site](https://ruthikx.netlify.app) covers my full stack work in Bengaluru, selected projects, skills, and education. Built with React and Vite, with locally bundled fonts and an original retro-computer illustration.

## Development

Use Node.js 22.12+ and npm.

```sh
npm ci
npm run dev
```

Run `npm run lint` and `npm run build` before publishing. Use `npm run preview` to inspect the production build. The publish directory is `dist`.

## Updating content

- Edit featured projects and the archive in `src/projects.js`. The decorative UI sketches in `src/components/Preview.jsx` use illustrative data and are keyed by repository name.
- Update the introduction, experience, and social links in `src/components/Hero.jsx`, `Background.jsx`, and `Socials.jsx`.
- Keep the public email in `src/profile.js` and the downloadable résumé in `public/resume.pdf`.

## Contact

The email link and copy button work without a service. To enable the contact form, set the following public EmailJS values in a local `.env.local` file or in the hosting provider's build environment and rebuild.

```dotenv
VITE_APP_EMAILJS_SERVICE_ID=
VITE_APP_EMAILJS_TEMPLATE_ID=
VITE_APP_EMAILJS_PUBLIC_KEY=
```

The template receives `from_name`, `from_email`, `to_name`, `to_email`, and `message`. Only use public client values with Vite.
