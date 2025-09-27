# 🚀 GitHub Pages Deployment Guide

This guide will help you deploy your Gaming Calendar Upload app to GitHub Pages.

## Prerequisites

- GitHub account
- Git installed on your local machine
- Your Supabase project configured

## Method 1: Automatic Deployment (Recommended)

### Step 1: Create GitHub Repository

1. Go to [GitHub](https://github.com) and create a new repository
2. Name it `calendar-upload` (or any name you prefer)
3. Make it **public** (required for free GitHub Pages)
4. Don't initialize with README (we already have files)

### Step 2: Push Your Code

```bash
# Initialize git (if not already done)
git init

# Add all files
git add .

# Commit files
git commit -m "Initial commit: Gaming Calendar Upload app"

# Add your GitHub repository as origin
git remote add origin https://github.com/YOUR_USERNAME/calendar-upload.git

# Push to main branch
git push -u origin main
```

### Step 3: Enable GitHub Pages

1. Go to your repository on GitHub
2. Click **Settings** tab
3. Scroll down to **Pages** section
4. Under **Source**, select **GitHub Actions**
5. The deployment will start automatically!

### Step 4: Configure Environment Variables

Since GitHub Pages is static, you need to set environment variables differently:

1. Go to your repository **Settings**
2. Click **Secrets and variables** → **Actions**
3. Add these repository secrets:
   - `VITE_SUPABASE_URL`: Your Supabase project URL
   - `VITE_SUPABASE_SERVICE_KEY`: Your Supabase service key

### Step 5: Update GitHub Actions Workflow

The workflow will automatically use your secrets. Your app will be available at:
`https://YOUR_USERNAME.github.io/calendar-upload/`

## Method 2: Manual Deployment

### Step 1: Install Dependencies

```bash
npm install
```

### Step 2: Build the Project

```bash
npm run build
```

### Step 3: Deploy to GitHub Pages

```bash
npm run deploy
```

This will:
- Build your project
- Deploy the `dist` folder to the `gh-pages` branch
- Make your site available on GitHub Pages

## Method 3: Using GitHub CLI

```bash
# Install GitHub CLI (if not installed)
# https://cli.github.com/

# Login to GitHub
gh auth login

# Create repository and push
gh repo create calendar-upload --public --source=. --remote=origin --push

# Enable GitHub Pages
gh api repos/YOUR_USERNAME/calendar-upload/pages -X POST -f source[branch]=gh-pages -f source[path]=/
```

## Environment Variables Setup

### For Local Development:
Create `.env` file:
```
VITE_SUPABASE_URL=your_supabase_url_here
VITE_SUPABASE_SERVICE_KEY=your_supabase_service_key_here
```

### For GitHub Pages:
Add as repository secrets in GitHub Settings → Secrets and variables → Actions

## Troubleshooting

### Common Issues:

1. **"Page not found" error**
   - Check that your repository is public
   - Verify the base path in `vite.config.js` matches your repository name
   - Wait a few minutes for GitHub Pages to update

2. **"Environment variables not working"**
   - Make sure you've added them as repository secrets
   - Check that the secret names match exactly (VITE_SUPABASE_URL, etc.)

3. **"Build failed" error**
   - Check the Actions tab in your repository for error details
   - Ensure all dependencies are in package.json
   - Verify your code has no syntax errors

4. **"Supabase connection failed"**
   - Verify your Supabase URL and service key are correct
   - Check that your Supabase project is active
   - Ensure the `event-images` bucket exists

### Checking Deployment Status:

1. Go to your repository on GitHub
2. Click **Actions** tab
3. Look for the "Deploy to GitHub Pages" workflow
4. Check if it completed successfully

## Custom Domain (Optional)

If you want to use a custom domain:

1. Add a `CNAME` file to your repository root:
   ```
   yourdomain.com
   ```

2. Configure DNS settings with your domain provider:
   - Add a CNAME record pointing to `YOUR_USERNAME.github.io`

3. Enable custom domain in GitHub Pages settings

## Updating Your App

To update your deployed app:

1. Make your changes locally
2. Commit and push to main branch:
   ```bash
   git add .
   git commit -m "Update: your changes"
   git push origin main
   ```
3. GitHub Actions will automatically rebuild and deploy

## Security Notes

- Your service key will be visible in the built JavaScript
- For production, consider using Row Level Security with anon key
- Never commit your `.env` file to the repository

## Support

If you encounter issues:
1. Check the GitHub Actions logs
2. Verify your Supabase configuration
3. Test locally with `npm run build && npm run preview`
