/* ============================================
   PORTFOLIO WEBSITE - JAVASCRIPT
   ============================================ */

// ============================================
// HAMBURGER MENU TOGGLE
// ============================================

const hamburgerBtn = document.getElementById('hamburgerBtn');
const navMenu = document.getElementById('navMenu');
const navLinks = document.querySelectorAll('.nav-link');

hamburgerBtn.addEventListener('click', () => {
    hamburgerBtn.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close menu when nav link is clicked
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        hamburgerBtn.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Close menu when clicking outside
document.addEventListener('click', (e) => {
    if (!e.target.closest('.navbar-container')) {
        hamburgerBtn.classList.remove('active');
        navMenu.classList.remove('active');
    }
});

// ============================================
// SMOOTH SCROLL FOR ANCHOR LINKS
// ============================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// ============================================
// CERTIFICATE MODAL
// ============================================

const certModal = document.getElementById('certModal');
const certModalBody = document.getElementById('certModalBody');
const certButtons = document.querySelectorAll('.cert-button');
const modalCloseButtons = document.querySelectorAll('.modal-close');

// Certificate data - customize with your actual data
const certificateData = {
    cert1: {
        name: 'Ethical Hacking Fundamentals',
        issuer: 'State University',
        date: 'Completed: March 2023',
        description: 'Comprehensive certification covering ethical hacking principles, penetration testing methodologies, and cybersecurity best practices.',
        skills: ['Penetration Testing', 'Vulnerability Assessment', 'Network Security', 'Ethical Hacking'],
        link: 'assets/certificates/ethical-hacking-cert.pdf'
    },
    cert2: {
        name: 'SAP HANA Database Administration',
        issuer: 'SAP Learning Hub',
        date: 'Completed: September 2023',
        description: 'Advanced certification in SAP HANA database management, including performance tuning, data modeling, and system administration.',
        skills: ['Database Administration', 'Performance Tuning', 'SQL', 'System Architecture'],
        link: 'assets/certificates/sap-hana-cert.pdf'
    },
    cert3: {
        name: 'Huawei Networking Fundamentals',
        issuer: 'Huawei Academy',
        date: 'Completed: July 2023',
        description: 'Professional certification covering Huawei networking equipment, configuration, and troubleshooting of enterprise networks.',
        skills: ['Network Configuration', 'Routing', 'Switching', 'Network Troubleshooting'],
        link: 'assets/certificates/huawei-cert.pdf'
    }
};

// Open certificate modal
certButtons.forEach(button => {
    button.addEventListener('click', () => {
        const certId = button.getAttribute('data-cert');
        const cert = certificateData[certId];
        
        if (cert) {
            certModalBody.innerHTML = `
                <h2 id="certModalTitle" style="font-size: 1.5rem; margin-bottom: 1rem; color: #1F2937;">
                    ${cert.name}
                </h2>
                <p style="color: #FF7A9A; font-weight: 600; margin-bottom: 0.5rem;">
                    ${cert.issuer}
                </p>
                <p style="color: #6B7280; font-size: 0.875rem; margin-bottom: 1rem;">
                    ${cert.date}
                </p>
                <p style="color: #6B7280; line-height: 1.6; margin-bottom: 1rem;">
                    ${cert.description}
                </p>
                <div style="margin-bottom: 1.5rem;">
                    <h3 style="font-weight: 700; margin-bottom: 0.5rem;">Key Skills:</h3>
                    <div style="display: flex; flex-wrap: wrap; gap: 0.5rem;">
                        ${cert.skills.map(skill => `
                            <span style="background-color: rgba(255, 182, 193, 0.2); 
                                         color: #FF7A9A; 
                                         padding: 4px 12px; 
                                         border-radius: 6px; 
                                         font-size: 0.875rem; 
                                         font-weight: 500;">
                                ${skill}
                            </span>
                        `).join('')}
                    </div>
                </div>
                <div>
                    <a href="${cert.link}" download style="display: inline-block; 
                                                          background-color: #FF9BB4; 
                                                          color: white; 
                                                          padding: 0.75rem 1.5rem; 
                                                          border-radius: 8px; 
                                                          text-decoration: none; 
                                                          font-weight: 600;
                                                          transition: background-color 300ms;">
                        📥 Download Certificate
                    </a>
                </div>
            `;
            certModal.classList.add('active');
        }
    });
});

// Close modal functions
function closeModal(modal) {
    modal.classList.remove('active');
}

modalCloseButtons.forEach(button => {
    button.addEventListener('click', (e) => {
        const modal = e.target.closest('.modal');
        closeModal(modal);
    });
});

// Close modal when clicking outside content
document.querySelectorAll('.modal').forEach(modal => {
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal(modal);
        }
    });
});

// Close modal with Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        document.querySelectorAll('.modal.active').forEach(modal => {
            closeModal(modal);
        });
    }
});

// ============================================
// PROJECT DETAILS MODAL
// ============================================

const projectModal = document.getElementById('projectModal');
const projectDetailBtns = document.querySelectorAll('.project-details-btn');

const projectsData = [
    {
        title: 'Enterprise Network Infrastructure Design',
        summary: 'Comprehensive multi-site network topology implementation',
        problem: 'Designed a secure network infrastructure for an enterprise with multiple office locations requiring redundancy and scalability.',
        role: 'Lead Network Designer & Implementation',
        solution: 'Created a multi-site topology with VLAN segmentation, redundant links, and advanced routing protocols (OSPF/BGP) for high availability.',
        technologies: ['Cisco IOS', 'Huawei eNSP', 'OSPF', 'BGP', 'Network Security'],
        outcome: 'Successfully deployed network supporting 500+ users across 5 locations with 99.9% uptime.'
    },
    {
        title: 'Network Automation & Monitoring Tool',
        summary: 'Python-based network device automation and health monitoring system',
        problem: 'Manual network monitoring and configuration was time-consuming and error-prone, affecting operational efficiency.',
        role: 'Software Developer & DevOps Engineer',
        solution: 'Developed an automated tool using Python that configures devices, monitors health, and generates real-time reports via SNMP and REST APIs.',
        technologies: ['Python', 'SNMP', 'REST APIs', 'Data Analysis', 'Automation'],
        outcome: 'Reduced manual configuration time by 70%, improved monitoring accuracy to 99.5%.'
    },
    {
        title: 'Responsive Web Dashboard',
        summary: 'Full-stack IT asset management and tracking web application',
        problem: 'Lack of centralized visibility into IT assets and infrastructure across distributed systems.',
        role: 'Full Stack Developer',
        solution: 'Built a React-based dashboard with real-time data visualization, user authentication, and comprehensive asset tracking capabilities.',
        technologies: ['JavaScript', 'React', 'Node.js', 'SQL', 'Responsive Design'],
        outcome: 'Provided complete visibility of 1000+ IT assets, reduced asset discovery time from 2 weeks to 1 day.'
    },
    {
        title: 'SAP HANA Database Optimization',
        summary: 'Capstone project: Enterprise database performance optimization',
        problem: 'SAP HANA database queries were executing slowly, impacting business analytics and reporting.',
        role: 'Database Administrator & Systems Analyst',
        solution: 'Analyzed query execution plans, optimized indexes, and refined data models. Implemented parallel processing and column store optimization.',
        technologies: ['SAP HANA', 'SQL', 'Database Design', 'Performance Tuning', 'Analytics'],
        outcome: 'Achieved 40% improvement in query execution time, improved data load time by 35%.'
    }
];

// Open project modal
projectDetailBtns.forEach((btn, index) => {
    btn.addEventListener('click', () => {
        const project = projectsData[index];
        
        if (project) {
            projectModalBody.innerHTML = `
                <h2 id="projectModalTitle" style="font-size: 1.5rem; margin-bottom: 0.5rem; color: #1F2937;">
                    ${project.title}
                </h2>
                <p style="color: #6B7280; margin-bottom: 1.5rem;">
                    ${project.summary}
                </p>
                
                <div style="margin-bottom: 1.5rem;">
                    <h3 style="font-weight: 700; margin-bottom: 0.5rem;">Problem Statement</h3>
                    <p style="color: #6B7280; line-height: 1.6;">
                        ${project.problem}
                    </p>
                </div>
                
                <div style="margin-bottom: 1.5rem;">
                    <h3 style="font-weight: 700; margin-bottom: 0.5rem;">My Role</h3>
                    <p style="color: #6B7280; line-height: 1.6;">
                        ${project.role}
                    </p>
                </div>
                
                <div style="margin-bottom: 1.5rem;">
                    <h3 style="font-weight: 700; margin-bottom: 0.5rem;">Solution</h3>
                    <p style="color: #6B7280; line-height: 1.6;">
                        ${project.solution}
                    </p>
                </div>
                
                <div style="margin-bottom: 1.5rem;">
                    <h3 style="font-weight: 700; margin-bottom: 0.5rem;">Technologies Used</h3>
                    <div style="display: flex; flex-wrap: wrap; gap: 0.5rem;">
                        ${project.technologies.map(tech => `
                            <span style="background-color: rgba(255, 182, 193, 0.2); 
                                         color: #FF7A9A; 
                                         padding: 4px 12px; 
                                         border-radius: 6px; 
                                         font-size: 0.875rem; 
                                         font-weight: 500;">
                                ${tech}
                            </span>
                        `).join('')}
                    </div>
                </div>
                
                <div>
                    <h3 style="font-weight: 700; margin-bottom: 0.5rem;">Results & Impact</h3>
                    <p style="color: #6B7280; line-height: 1.6;">
                        ${project.outcome}
                    </p>
                </div>
            `;
            projectModal.classList.add('active');
        }
    });
});

// ============================================
// CONTACT FORM VALIDATION
// ============================================

const contactForm = document.getElementById('contactForm');

if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Clear previous errors
        document.querySelectorAll('.form-group').forEach(group => {
            group.classList.remove('error');
        });
        
        // Validate form
        let isValid = true;
        const fields = {
            name: document.getElementById('name'),
            email: document.getElementById('email'),
            subject: document.getElementById('subject'),
            message: document.getElementById('message')
        };
        
        // Validate name
        if (fields.name.value.trim().length < 2) {
            showFieldError(fields.name, 'Name must be at least 2 characters');
            isValid = false;
        }
        
        // Validate email
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(fields.email.value)) {
            showFieldError(fields.email, 'Please enter a valid email address');
            isValid = false;
        }
        
        // Validate subject
        if (fields.subject.value.trim().length < 3) {
            showFieldError(fields.subject, 'Subject must be at least 3 characters');
            isValid = false;
        }
        
        // Validate message
        if (fields.message.value.trim().length < 10) {
            showFieldError(fields.message, 'Message must be at least 10 characters');
            isValid = false;
        }
        
        if (isValid) {
            // Show success message
            alert('Thank you! Your message has been sent. I will get back to you soon!');
            contactForm.reset();
            // Optionally submit to Formspree - uncomment when configured
            // contactForm.submit();
        }
    });
}

function showFieldError(field, errorMessage) {
    const formGroup = field.closest('.form-group');
    formGroup.classList.add('error');
    formGroup.querySelector('.form-error').textContent = errorMessage;
}

// ============================================
// LAZY LOAD IMAGES
// ============================================

if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.getAttribute('data-src') || img.src;
                img.classList.add('loaded');
                imageObserver.unobserve(img);
            }
        });
    });
    
    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

// ============================================
// SCROLL ANIMATIONS
// ============================================

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe elements for scroll animation
document.querySelectorAll('.card, .skill-category, .project-card, .timeline-item').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
    observer.observe(el);
});

// ============================================
// SMOOTH SCROLL PROGRESS INDICATOR
// ============================================

window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrollPercent = scrollTop / docHeight;
    
    // Add scroll indicator if needed (can be styled with CSS)
    // Example: Update progress bar width
    // const progressBar = document.querySelector('.progress-indicator');
    // if (progressBar) {
    //     progressBar.style.width = scrollPercent * 100 + '%';
    // }
});

// ============================================
// COPY TO CLIPBOARD UTILITY
// ============================================

function copyToClipboard(text) {
    if (navigator.clipboard) {
        navigator.clipboard.writeText(text).then(() => {
            alert('Copied to clipboard!');
        });
    } else {
        // Fallback for older browsers
        const textarea = document.createElement('textarea');
        textarea.value = text;
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
        alert('Copied to clipboard!');
    }
}

// ============================================
// ANALYTICS TRACKING (OPTIONAL)
// ============================================

// Track page views and interactions
// Uncomment and configure with your analytics service

/*
function trackEvent(category, action, label) {
    if (window.gtag) {
        gtag('event', action, {
            'event_category': category,
            'event_label': label
        });
    }
}

// Track button clicks
document.querySelectorAll('.btn').forEach(btn => {
    btn.addEventListener('click', () => {
        trackEvent('button', 'click', btn.textContent.trim());
    });
});

// Track form submissions
document.addEventListener('submit', (e) => {
    trackEvent('form', 'submit', e.target.id);
});
*/

// ============================================
// INITIALIZATION
// ============================================

console.log('Portfolio website loaded successfully!');
