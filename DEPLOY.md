# Quick Deployment Guide

## Option 1: Vercel (Recommended - 2 minutes)

1. **Install Vercel CLI:**
   ```bash
   npm install -g vercel
   ```

2. **Login to Vercel:**
   ```bash
   vercel login
   ```
   Follow the prompts to authenticate.

3. **Deploy:**
   ```bash
   # run from the repository root (vercel.json configures the build)
   vercel --prod
   ```

4. **Your app will be live!** Copy the URL and add it to README.md

## Option 2: Netlify (Alternative - 2 minutes)

1. **Install Netlify CLI:**
   ```bash
   npm install -g netlify-cli
   ```

2. **Login to Netlify:**
   ```bash
   netlify login
   ```

3. **Deploy:**
   ```bash
   cd kiroweenscare-app
   npm run build
   netlify deploy --prod --dir=dist
   ```

## Option 3: GitHub Pages

The repository includes `.github/workflows/deploy.yml`, which builds `kiroweenscare-app` and publishes it on every push to `main`.

1. In the repository, go to **Settings > Pages** and set **Source** to **GitHub Actions**.
2. Push to `main` (or run the workflow from the **Actions** tab).
3. The site is served at `https://<owner>.github.io/<repository>/`. The workflow sets `VITE_BASE` so asset paths work under that sub-path.

## Option 4: Manual Upload (No CLI needed)

### Vercel (via Web):
1. Go to https://vercel.com
2. Click "Add New Project"
3. Import your GitHub repository
4. Set build command: `cd kiroweenscare-app && npm install && npm run build`
5. Set output directory: `kiroweenscare-app/dist`
6. Click "Deploy"

### Netlify (via Web):
1. Go to https://netlify.com
2. Drag and drop the `kiroweenscare-app/dist` folder
3. Done!

## After Deployment

1. Copy your deployment URL
2. Update the **Demo** section of README.md with the new URL.

3. Test the live app
4. Commit and push changes

## Troubleshooting

**Build fails?**
- Make sure you're in the right directory
- Run `npm install` first
- Check that `npm run build` works locally

**404 errors?**
- Verify the output directory is set to `kiroweenscare-app/dist`
- Check that index.html exists in dist folder

**Styling broken?**
- Ensure Tailwind CSS is properly configured
- Check that all CSS files are imported
