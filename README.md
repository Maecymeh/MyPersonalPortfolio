# Professional IT Portfolio Website

A clean, modern, and professional portfolio website built with vanilla HTML, CSS, and JavaScript. Designed with a soft sky pink theme and optimized for GitHub Pages deployment.

## Features

✨ **Professional Design**
- Clean, organized layout with sky pink (#FFB6C1) primary theme
- Responsive mobile-first design (mobile, tablet, desktop)
- Smooth animations and transitions with reduced motion support
- Soft shadows and rounded corners for modern aesthetic

📋 **Complete Sections**
- **Hero**: Name, title, summary, tech badges, CTAs, social links
- **About**: Professional summary and career goals
- **Skills**: Categorized skills with progress bars (Networking, Programming, Tools, Soft Skills)
- **Projects**: Featured work cards with descriptions, tech stacks, and links
- **Experience & Education**: Timeline-based entries with bullet points
- **Certifications**: Certificate cards with modal details and download functionality
- **Achievements**: Awards and recognition showcase
- **Contact**: Email, social links, and contact form (Formspree-ready)

♿ **Accessibility**
- WCAG 2.1 AA compliant
- Semantic HTML structure
- Keyboard navigation support
- Color contrast optimized
- Alt text for all images
- Skip to main content link
- Focus indicators for keyboard users
- Reduced motion media query support

⚡ **Performance**
- No heavy frameworks (vanilla JavaScript)
- Lazy loading support for images
- Minified assets ready
- Fast page load times
- SEO optimized with meta tags
- Schema.org markup for Person and Projects

📱 **Responsive**
- Mobile-first approach
- Hamburger menu for mobile navigation
- Flexible grid layouts
- Touch-friendly buttons
- Optimized images

## File Structure

```
Portfolio-Website/
├── index.html                 # Main HTML file
├── styles.css                 # All CSS styling
├── script.js                  # Interactive features
├── README.md                  # This file
└── assets/
    ├── images/                # Project placeholder images
    │   ├── project-1-placeholder.png
    │   ├── project-2-placeholder.png
    │   ├── project-3-placeholder.png
    │   └── project-4-placeholder.png
    ├── certificates/          # Certificate PDFs
    │   ├── ethical-hacking-cert.pdf
    │   ├── sap-hana-cert.pdf
    │   └── huawei-cert.pdf
    └── resume.pdf             # CV/Resume file
```

## Customization Guide

### 1. Update Personal Information

Edit `index.html` and replace all placeholder text:

**Header/Logo**
```html
<span class="logo-text">YN</span>  <!-- Replace with your initials -->
```

**Hero Section**
```html
<h1 class="hero-title">Your Full Name</h1>
<p class="hero-subtitle">IT Student & Junior Network Engineer</p>
<p class="hero-description">Your professional summary...</p>
```

**Social Links**
```html
<a href="https://linkedin.com/in/yourprofile" ...>LinkedIn</a>
<a href="https://github.com/yourprofile" ...>GitHub</a>
<a href="mailto:your.email@example.com">Email</a>
```

### 2. Update Skills

Modify the Skills section in `index.html`. Adjust progress bar widths:

```html
<li>
    <span class="skill-name">Your Skill</span>
    <div class="progress-bar">
        <div class="progress-fill" style="width: 85%"></div>
    </div>
</li>
```

### 3. Update Projects

Edit the Projects section and update the `projectsData` array in `script.js`:

```javascript
const projectsData = [
    {
        title: 'Your Project Title',
        summary: 'Brief summary',
        problem: 'Problem statement',
        role: 'Your role',
        solution: 'Solution description',
        technologies: ['Tech1', 'Tech2'],
        outcome: 'Results achieved'
    }
];
```

Also update project cards in HTML with GitHub links:

```html
<a href="https://github.com/yourprofile/your-repo" ...>GitHub Repo</a>
```

### 4. Update Certifications

Edit the `certificateData` object in `script.js`:

```javascript
const certificateData = {
    cert1: {
        name: 'Your Certification Name',
        issuer: 'Issuer Name',
        date: 'Completed: Month Year',
        description: 'Certification description...',
        skills: ['Skill1', 'Skill2'],
        link: 'assets/certificates/your-cert.pdf'
    }
};
```

### 5. Update Experience & Education

Edit the timeline entries in the HTML:

```html
<h4 class="timeline-title">Your Job Title</h4>
<p class="timeline-company">Company Name <span class="timeline-date">Jan 2024 – Present</span></p>
<ul class="timeline-bullets">
    <li>Your achievement or responsibility</li>
</ul>
```

### 6. Replace Asset Files

**Project Images**: Replace placeholder SVGs in `assets/images/` with actual screenshots

**Certificate PDFs**: Replace placeholder PDFs in `assets/certificates/` with real certificates

**Resume**: Replace `assets/resume.pdf` with your actual resume

### 7. Enable Contact Form

1. Go to [Formspree.io](https://formspree.io)
2. Create a free account and new form
3. Copy your form ID
4. Update the form action in `index.html`:

```html
<form action="https://formspree.io/f/YOUR_FORM_ID" method="POST">
```

### 8. Update Meta Tags

Edit SEO information in `<head>`:

```html
<meta name="description" content="Your professional summary">
<meta property="og:title" content="Your Name | IT Portfolio">
<meta property="og:image" content="https://yoursite.com/path/to/image.png">
<meta property="og:url" content="https://yoursite.com">

<script type="application/ld+json">
{
  "@type": "Person",
  "name": "Your Full Name",
  "jobTitle": "Your Job Title"
}
</script>
```

## Deployment to GitHub Pages

### Option 1: Using GitHub Pages with `username.github.io` Repository

1. **Create GitHub repository**
   - Go to github.com and create a new repository
   - Name it: `yourusername.github.io` (replace with your GitHub username)
   - Make it public
   - Do NOT initialize with README

2. **Clone the repository locally**
   ```bash
   git clone https://github.com/yourusername/yourusername.github.io.git
   cd yourusername.github.io
   ```

3. **Copy portfolio files**
   - Copy all files from this Portfolio-Website directory
   - Paste into your cloned repository folder

4. **Push to GitHub**
   ```bash
   git add .
   git commit -m "Initial portfolio website"
   git push -u origin main
   ```

5. **Enable GitHub Pages**
   - Go to repository Settings → Pages
   - Source: Select "Deploy from a branch"
   - Branch: main, folder: / (root)
   - Click Save
   - Wait 1-2 minutes for deployment

6. **Access your site**
   - Your portfolio is now live at: `https://yourusername.github.io`

### Option 2: Using GitHub Pages with `gh-pages` Branch (Project Site)

1. **Create any GitHub repository**
   - Name: `portfolio` or `my-portfolio`
   - Make it public

2. **Clone locally**
   ```bash
   git clone https://github.com/yourusername/portfolio.git
   cd portfolio
   ```

3. **Copy portfolio files**
   - Copy all files from Portfolio-Website directory

4. **Create gh-pages branch**
   ```bash
   git add .
   git commit -m "Initial portfolio"
   git push -u origin main
   git checkout --orphan gh-pages
   git reset --hard
   # Copy files again
   git add .
   git commit -m "Portfolio website"
   git push -u origin gh-pages
   ```

5. **Enable GitHub Pages**
   - Repository Settings → Pages
   - Source: Deploy from a branch
   - Branch: gh-pages, folder: /
   - Click Save

6. **Access your site**
   - Your portfolio is at: `https://yourusername.github.io/portfolio`

### Option 3: Deploy with Custom Domain

1. **Set up GitHub Pages** (using Option 1 or 2)

2. **Update DNS settings** with your domain provider:
   - Add CNAME record: `yourusername.github.io`
   - Or use A records (see GitHub docs for IP addresses)

3. **Create CNAME file** in repository root:
   ```
   yourdomain.com
   ```

4. **Push changes**
   ```bash
   git add CNAME
   git commit -m "Add custom domain"
   git push
   ```

5. **Enable HTTPS** in repository Settings → Pages

## Updating Your Portfolio

To make changes after deployment:

1. **Edit files locally**
   ```bash
   # Make changes to index.html, styles.css, script.js, etc.
   ```

2. **Commit and push**
   ```bash
   git add .
   git commit -m "Update portfolio content"
   git push
   ```

3. **Wait for deployment** (usually 1-2 minutes)
   - Check repository Settings → Pages to see deployment status

## Customization Tips

### Color Scheme

The site uses CSS variables for easy customization. Edit `:root` in `styles.css`:

```css
:root {
    --primary-light: #FFB6C1;    /* Main sky pink */
    --primary-main: #FF9BB4;     /* Darker pink */
    --primary-dark: #FF7A9A;     /* Deep pink */
    --text-primary: #1F2937;     /* Dark text */
    --text-secondary: #6B7280;   /* Gray text */
}
```

### Typography

Change font family in `styles.css`:

```css
--font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
```

Other Google Fonts options:
- Poppins
- Roboto
- Open Sans

Update the `<link>` in `index.html`:
```html
<link href="https://fonts.googleapis.com/css2?family=YourFont:wght@400;500;600;700&display=swap" rel="stylesheet">
```

### Dark Mode

Add this to `styles.css` for dark mode support:

```css
@media (prefers-color-scheme: dark) {
    :root {
        --secondary: #1f2937;
        --text-primary: #f3f4f6;
        --text-secondary: #d1d5db;
    }
}
```

## Browser Compatibility

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Performance Optimization

The site is already optimized, but you can further improve with:

1. **Image Optimization**
   - Use modern formats (WebP, AVIF)
   - Compress before uploading
   - Use appropriate dimensions

2. **Content Delivery**
   - Enable Cloudflare CDN (free tier)
   - Set cache headers

3. **Monitoring**
   - Use PageSpeed Insights: https://pagespeed.web.dev
   - Monitor with Lighthouse in DevTools

## Accessibility Testing

Test your site for accessibility:

1. **Keyboard Navigation**
   - Tab through all interactive elements
   - All buttons/links should be reachable

2. **Color Contrast**
   - Use WebAIM Contrast Checker
   - Aim for AA or AAA rating

3. **Screen Reader**
   - Test with NVDA (Windows) or VoiceOver (Mac)

4. **Automated Testing**
   - Run Axe DevTools Chrome extension
   - Check WAVE accessibility tool

## SEO Optimization

- Meta descriptions are set
- Open Graph tags for social sharing
- Schema.org markup included
- Semantic HTML structure
- Mobile-friendly design
- Fast load times

## Troubleshooting

### Site not appearing after push

- Wait 5 minutes for GitHub to deploy
- Hard refresh browser (Ctrl+Shift+R)
- Check repository Settings → Pages for errors

### Styles not loading

- Clear browser cache
- Check file paths are correct
- Verify files are in root directory for username.github.io

### Images not showing

- Ensure image files are in `assets/images/`
- Check image file paths in HTML
- Verify file extensions (.png, .svg, etc.)

### Contact form not working

- Verify Formspree form ID is correct
- Check email is valid in form
- Test in a different browser

### Mobile menu not working

- Ensure `script.js` is loaded
- Check browser console for JavaScript errors
- Clear cache and reload

## Dependencies

This site has **zero external dependencies**:
- No frameworks (React, Vue, Angular)
- No jQuery
- No CSS preprocessors needed
- Pure HTML, CSS, JavaScript

The only external resources are:
- Google Fonts (optional, can be replaced)
- Formspree (optional, for contact form)

## License

This portfolio template is free to use and modify for personal use.

## Support & Updates

For issues or questions:
1. Check this README
2. Review code comments in HTML, CSS, and JS files
3. Test in different browsers
4. Check GitHub Pages documentation

## Next Steps

1. ✅ Customize all content sections
2. ✅ Replace placeholder images with your project screenshots
3. ✅ Add real certificate PDFs
4. ✅ Upload your resume
5. ✅ Set up contact form with Formspree
6. ✅ Deploy to GitHub Pages
7. ✅ Share your portfolio link!

---

**Built with care for your success! Good luck with your IT career! 🚀**

Last updated: February 2024
