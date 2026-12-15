# Shakoor Hussain, AI Engineer

Personal portfolio. Built with Vite, React and plain CSS.

```bash
npm install
npm run dev      # local site
npm run lint
npm run build    # output in dist/
```

- All text and facts: `src/profiles.js`, one profile per resume. Keep titles and dates the same as the resumes.
- Opening the site asks who the visitor is looking for. To skip the question, link straight to a view:
  - `/?view=ai` for the AI Engineer resume
  - `/?view=soc` for the SOC Analyst resume
- Colours, type, spacing and motion: the tokens at the top of `src/index.css`.

## Contact form

Without setup, the form opens the visitor's own email app with the message filled in.
To send straight from the page with [EmailJS](https://www.emailjs.com/), set these in Vercel and redeploy:

- `VITE_EMAILJS_SERVICE_ID`
- `VITE_EMAILJS_TEMPLATE_ID`
- `VITE_EMAILJS_PUBLIC_KEY` (the public key, never the private one)

The template receives `name`, `email` and `message`.
