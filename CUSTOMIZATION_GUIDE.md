# Quick Customization Checklist

Use this checklist to quickly customize your portfolio website. Complete all items before deploying.

## 1. Personal Information

- [ ] Update `<title>` in `index.html`
- [ ] Replace "Your Full Name" throughout HTML
- [ ] Update hero section subtitle (current job/title)
- [ ] Update hero description (2-3 sentences about yourself)
- [ ] Change logo initials from "YN" to your initials

## 2. Contact Information

- [ ] Update email address (appears in hero, contact section, footer)
- [ ] Update LinkedIn profile URL
- [ ] Update GitHub profile URL
- [ ] Update your location (City, State)
- [ ] Update phone number (if including)
- [ ] Set up Formspree form ID for contact form

## 3. Skills

- [ ] Review and customize skill categories (Networking, Programming, Tools, Soft Skills)
- [ ] Adjust progress bar percentages (0-100%)
- [ ] Add/remove skills as needed
- [ ] Update tech badges in hero section

## 4. Projects

In `script.js`, update `projectsData`:
- [ ] Project 1: Update title, problem, solution, technologies, outcome
- [ ] Project 2: Update all fields
- [ ] Project 3: Update all fields
- [ ] Project 4: Update all fields
- [ ] Add/remove projects as needed (update HTML cards too)

In `index.html`, update project cards:
- [ ] GitHub repository links
- [ ] Project descriptions (short versions)
- [ ] Technology tags

## 5. Experience

In `index.html`, update timeline entries:
- [ ] Job Title #1
- [ ] Company Name #1
- [ ] Employment dates
- [ ] 2-4 bullet points per position
- [ ] Repeat for all positions (add/remove as needed)

## 6. Education

In `index.html`, update timeline entries:
- [ ] Degree name and institution
- [ ] Start/end dates (or "Present")
- [ ] GPA (if 3.5+)
- [ ] Relevant courses
- [ ] Achievements (Dean's List, scholarships, etc.)

## 7. Certifications

In `script.js`, update `certificateData`:
- [ ] Certificate 1: name, issuer, date, description, skills
- [ ] Certificate 2: all fields
- [ ] Certificate 3: all fields
- [ ] Add/remove certificates as needed

In `index.html`:
- [ ] Update certification card names
- [ ] Update issuer names
- [ ] Update completion dates

## 8. Achievements

In `index.html`, review/update achievements:
- [ ] Update achievement titles
- [ ] Update achievement descriptions
- [ ] Change emoji icons if desired
- [ ] Add/remove achievements as needed

## 9. Asset Files

- [ ] Replace `assets/images/project-1-placeholder.png` with actual screenshot
- [ ] Replace `assets/images/project-2-placeholder.png`
- [ ] Replace `assets/images/project-3-placeholder.png`
- [ ] Replace `assets/images/project-4-placeholder.png`
- [ ] Replace `assets/certificates/ethical-hacking-cert.pdf`
- [ ] Replace `assets/certificates/sap-hana-cert.pdf`
- [ ] Replace `assets/certificates/huawei-cert.pdf`
- [ ] Replace `assets/resume.pdf` with actual resume

## 10. SEO & Meta Tags

In `index.html` `<head>`:
- [ ] Update meta description
- [ ] Update Open Graph title
- [ ] Update Open Graph description
- [ ] Update Open Graph image URL
- [ ] Update schema.org Person data (name, jobTitle, sameAs URLs)

## 11. Design Customization (Optional)

In `styles.css`:
- [ ] Change primary color if desired (search for #FFB6C1)
- [ ] Change font family if desired
- [ ] Adjust spacing/padding if desired
- [ ] Customize border radius if desired

## 12. Form Setup

- [ ] Go to https://formspree.io
- [ ] Create free account
- [ ] Create new form
- [ ] Copy form ID
- [ ] Update form action in `index.html`: `action="https://formspree.io/f/YOUR_FORM_ID"`

## 13. GitHub & Deployment

- [ ] Create GitHub account (if needed)
- [ ] Decide on repo name (yourusername.github.io or project-name)
- [ ] Read README.md deployment section
- [ ] Follow deployment instructions
- [ ] Verify site appears at your URL

## 14. Final Testing

- [ ] Test on desktop (Chrome, Firefox, Safari)
- [ ] Test on mobile (responsive design)
- [ ] Test navigation (hamburger menu works)
- [ ] Test all links (internal anchors, external, email)
- [ ] Test buttons (CTAs, contact form, modal buttons)
- [ ] Test keyboard navigation (Tab key)
- [ ] Test contact form submission
- [ ] Verify images load correctly
- [ ] Check loading speed (PageSpeed Insights)
- [ ] Check accessibility (Axe DevTools)

## 15. Before Going Live

- [ ] All personal information is correct
- [ ] All projects are accurately described
- [ ] Resume is current and professional
- [ ] Certificates are real and uploaded
- [ ] No placeholder text remains
- [ ] Links to GitHub/LinkedIn are correct
- [ ] Email link works
- [ ] Site is mobile-responsive
- [ ] No console errors (check DevTools)
- [ ] HTTPS is enabled (GitHub Pages auto-enables)

## Quick Find & Replace

Use your text editor's Find & Replace feature to speed up customization:

1. **"Your Full Name"** → Your actual name
2. **"your.email@example.com"** → Your email
3. **"yourprofile"** → Your GitHub username
4. **"City, State"** → Your location
5. **"yoursite.com"** → Your domain (if using custom domain)

## File Structure for Reference

```
Portfolio-Website/
├── index.html                 ← Main file (update content here)
├── styles.css                 ← Design (update colors/fonts here)
├── script.js                  ← Interactivity (update projects/certs here)
├── README.md                  ← Deployment guide
├── .gitignore                 ← Git settings
└── assets/
    ├── images/                ← Project screenshots
    ├── certificates/          ← Certificate PDFs
    └── resume.pdf             ← Your resume
```

## Common Mistakes to Avoid

❌ Using placeholder text in final version
❌ Broken links to GitHub or LinkedIn
❌ Missing or outdated resume
❌ Images that don't load
❌ Form not configured with Formspree
❌ Wrong email address listed
❌ Projects described incorrectly
❌ Not testing on mobile devices
❌ Forgetting HTTPS for custom domains

## Support Resources

- **Customization Help**: See README.md "Customization Guide" section
- **Deployment Help**: See README.md "Deployment to GitHub Pages" section
- **Code Issues**: Check HTML/CSS/JS file comments
- **GitHub Help**: https://docs.github.com/en/pages
- **Formspree Help**: https://formspree.io/help
- **Accessibility**: https://www.wcag.org/

## Ready to Deploy?

When you've completed this checklist:
1. ✅ Follow GitHub Pages deployment steps in README.md
2. ✅ Share your portfolio with recruiters
3. ✅ Update content regularly as you grow
4. ✅ Celebrate your awesome portfolio! 🎉

---

**Last Updated**: February 2024
