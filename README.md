# Shakoor Hussain — Portfolio

Apple-like smooth portfolio built with Vite + React + Framer Motion.

## 🚀 Local Development

```bash
# 1. Install dependencies
npm install

# 2. Start dev server
npm run dev
# → Opens at http://localhost:5173
```

## 📦 Build for Production

```bash
npm run build
# Output in /dist folder
```

## ☁️ Deploy to Vercel (Recommended)

### Option A — Vercel CLI (Fastest)
```bash
# Install Vercel CLI globally
npm install -g vercel

# Login to Vercel
vercel login

# Deploy from project root
vercel

# Follow prompts:
# → Set up and deploy: Yes
# → Which scope: (your account)
# → Link to existing project: No
# → Project name: shakoor-portfolio
# → In which directory is your code: ./  (press Enter)
# → Want to override settings: No

# Production deploy
vercel --prod
```

### Option B — GitHub + Vercel Dashboard
1. Push this folder to a GitHub repo
2. Go to https://vercel.com → New Project
3. Import your GitHub repo
4. Framework Preset: **Vite**
5. Click **Deploy** — done!

---

## 🔧 Customizations Needed

### 1. Update GitHub & LinkedIn URLs
In `src/components/Hero.jsx` and `src/components/Contact.jsx`:
```js
href: 'https://github.com/YOUR_USERNAME'
href: 'https://linkedin.com/in/YOUR_PROFILE'
```

### 2. Connect Contact Form (Pick One)

**EmailJS (Free, no backend needed):**
```bash
npm install @emailjs/browser
```
Replace the `handleSubmit` in `Contact.jsx`:
```js
import emailjs from '@emailjs/browser'

const handleSubmit = (e) => {
  e.preventDefault()
  emailjs.send('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', form, 'YOUR_PUBLIC_KEY')
    .then(() => setSent(true))
}
```
Get keys at: https://www.emailjs.com

**OR Formspree (Even simpler):**
```html
<form action="https://formspree.io/f/YOUR_FORM_ID" method="POST">
```
Get form ID at: https://formspree.io

### 3. Add Your Real Photo (Optional)
Replace the "S" avatar in `Hero.jsx` with:
```jsx
<img src="/your-photo.jpg" alt="Shakoor" style={{ width: 100, height: 100, borderRadius: '50%', objectFit: 'cover' }} />
```
Put photo in `/public/` folder.

### 4. Add vercel.json (For React Router, if needed later)
```json
{
  "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }]
}
```

---

## 📁 Project Structure

```
src/
├── components/
│   ├── Navbar.jsx       # Sticky glass navbar
│   ├── Hero.jsx         # Landing with stats
│   ├── Skills.jsx       # Skill cards
│   ├── Experience.jsx   # Work experience timeline
│   ├── Projects.jsx     # Project showcase
│   ├── Education.jsx    # Education + certs
│   ├── Contact.jsx      # Contact form
│   └── Footer.jsx
├── icons.jsx            # Custom SVG icons
├── App.jsx
└── index.css
```

## ✨ Tech Stack
- **Vite** — Build tool
- **React** — UI framework
- **Framer Motion** — Animations
- **Lucide React** — Icons
- **Google Fonts** — Sora + DM Sans
