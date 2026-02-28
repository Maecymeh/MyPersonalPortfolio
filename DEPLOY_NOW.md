# Deploy to GitHub Pages in 5 Minutes

## The Absolute Fastest Way to Get Your Portfolio Live

### Prerequisites (1 minute)
- GitHub account (free at github.com)
- Git installed on your computer
- This Portfolio-Website folder

### Step-by-Step (4 minutes)

#### 1. Create a GitHub Repository (1 minute)

**Option A: User Site (Recommended)**
1. Go to github.com and sign in
2. Click "+" icon → "New repository"
3. Name it: `yourusername.github.io` (replace with YOUR username)
4. Click "Create repository"
5. Copy the repository URL

**Option B: Project Site**
1. Go to github.com and sign in
2. Click "+" icon → "New repository"
3. Name it: `portfolio` or any name
4. Click "Create repository"
5. Copy the repository URL

#### 2. Deploy Your Files (3 minutes)

**On Windows/Mac/Linux:**

```bash
# Navigate to your Portfolio-Website folder
cd /path/to/Portfolio-Website

# Initialize git
git init

# Add all files
git add .

# Create first commit
git commit -m "Add my professional portfolio website"

# Add remote (paste the URL from Step 1)
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git

# Push to GitHub
git push -u origin main
```

If you get an error about "main" branch:
```bash
git push -u origin master
```

#### 3. Enable GitHub Pages (1 minute)

1. Go to your GitHub repository page
2. Click "Settings" (top right)
3. Click "Pages" in the left menu
4. Under "Build and deployment":
   - Source: "Deploy from a branch"
   - Branch: "main" (or "master")
   - Folder: "/" (root)
5. Click "Save"

**Wait 1-2 minutes for deployment**

#### 4. Your Site is Live! 🎉

**For user site (yourusername.github.io):**
```
https://yourusername.github.io
```

**For project site (yourusername/portfolio):**
```
https://yourusername.github.io/portfolio
```

---

## Customization Checklist (Before Deploying)

Do this BEFORE pushing to GitHub for best results:

- [ ] Update "Your Full Name" in index.html
- [ ] Update email address (3 places: hero, contact, social)
- [ ] Update LinkedIn and GitHub URLs
- [ ] Update hero subtitle (your job title)
- [ ] Customize skills section
- [ ] Update 4 projects (in HTML and script.js)
- [ ] Update experience/education
- [ ] Update certifications
- [ ] Replace 4 project images (in assets/images/)
- [ ] Replace 3 certificate PDFs (in assets/certificates/)
- [ ] Replace resume.pdf
- [ ] Set up contact form (Formspree.io)

See CUSTOMIZATION_GUIDE.md for detailed instructions.

---

## After Deployment

### Update Your Site Later

Make changes locally, then:

```bash
cd /path/to/Portfolio-Website
git add .
git commit -m "Update portfolio content"
git push
```

Wait 1-2 minutes for GitHub to rebuild your site.

### Monitor Deployment

1. Go to your GitHub repository
2. Click "Actions" tab
3. See deployment status and history

### Check Your Site

- Visit your URL in a web browser
- Hard refresh (Ctrl+Shift+R on Windows, Cmd+Shift+R on Mac)
- Test on mobile device
- Test navigation and links

---

## Troubleshooting

### Site Not Appearing

- **Check**: Is deployment finished? Go to Settings → Pages
- **Wait**: Sometimes takes 2-5 minutes first time
- **Clear**: Hard refresh browser (Ctrl+Shift+R)
- **Verify**: Check Actions tab for build errors

### Wrong Branch Deployed

In GitHub repository Settings → Pages:
- Check "Source" is set to correct branch (main or master)
- Check folder is "/" (root)

### 404 Error / Site Not Found

- Verify repository name is exactly right
- For user site: `username.github.io` (case sensitive)
- For project site: Check URL path includes project name

### Images or CSS Not Loading

- Clear browser cache
- Check file paths in HTML are correct
- Verify images are in `assets/images/` folder
- Check styles.css is in root directory

---

## GitHub Pages Limits (Free Tier)

- **Storage**: 1 GB per site
- **Bandwidth**: Unlimited
- **Builds**: 10 per hour
- **Build time**: 10 minutes max
- **HTTPS**: Free and automatic

All features you need are within free limits!

---

## Custom Domain (Optional)

Want `yourportfolio.com` instead of `yourusername.github.io`?

1. **Buy domain** (Namecheap, GoDaddy, etc.)

2. **Update DNS** with your provider:
   ```
   A Records:
   185.199.108.153
   185.199.109.153
   185.199.110.153
   185.199.111.153
   ```

3. **Add CNAME file** to repository root:
   ```
   yourportfolio.com
   ```

4. **GitHub Settings → Pages**:
   - Enter custom domain
   - Check "Enforce HTTPS"

5. **Wait 24 hours** for DNS to propagate

See README.md for detailed custom domain setup.

---

## What You Have

- ✅ Production-ready website
- ✅ Mobile responsive
- ✅ Fast loading
- ✅ Zero dependencies
- ✅ Professional design
- ✅ Fully customizable
- ✅ Free hosting forever
- ✅ Version control with Git

---

## Command Reference

```bash
# First time setup
git init
git add .
git commit -m "Initial commit"
git remote add origin <your-repo-url>
git push -u origin main

# Future updates
git add .
git commit -m "Update description"
git push

# Check status
git status
git log

# View changes
git diff
```

---

## Success Indicators

✅ Repository appears on GitHub
✅ Settings → Pages shows successful deployment
✅ URL returns your portfolio
✅ Styles load correctly
✅ Images display
✅ Navigation works
✅ Responsive on mobile
✅ All links functional

---

## You're Done! 🚀

Your professional portfolio is now live and accessible 24/7.

Next steps:
1. Share your portfolio URL with recruiters
2. Update content as you grow
3. Keep committing improvements to GitHub
4. Build your professional presence

Good luck with your IT career! 💼

---

**Time to deploy**: ~5 minutes
**Time to customize**: ~30 minutes
**Time to impress recruiters**: Priceless!

For complete customization guide, see: `CUSTOMIZATION_GUIDE.md`
For full deployment details, see: `README.md`
