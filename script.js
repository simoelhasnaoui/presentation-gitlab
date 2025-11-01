// Enhanced JavaScript for GitLab Guide Website

document.addEventListener('DOMContentLoaded', function() {

    // Initialize AOS (Animate On Scroll)
    if (typeof AOS !== 'undefined') {
        AOS.init({
            duration: 800,
            easing: 'ease-in-out',
            once: true,
            offset: 100
        });
    }

    // Mobile menu toggle
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const navMenu = document.querySelector('.nav-menu');
    
    if (mobileMenuToggle && navMenu) {
        mobileMenuToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            mobileMenuToggle.classList.toggle('active');
        });
    }

    // Smooth scrolling for navigation links
    const navLinks = document.querySelectorAll('.nav-link[href^="#"]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const offsetTop = targetSection.offsetTop - 80;
                
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Active navigation highlighting
    const sections = document.querySelectorAll('section[id]');
    const navItems = document.querySelectorAll('.nav-link');
    
    function highlightNavigation() {
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 100;
            const sectionHeight = section.offsetHeight;
            
            if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });
        
        navItems.forEach(item => {
            item.classList.remove('active');
            if (item.getAttribute('href') === '#' + current) {
                item.classList.add('active');
            }
        });
    }

    // Throttled scroll event
    let ticking = false;
    function updateNavigation() {
        if (!ticking) {
            requestAnimationFrame(() => {
                highlightNavigation();
                ticking = false;
            });
            ticking = true;
        }
    }

    window.addEventListener('scroll', updateNavigation);

    // Tutorial progress tracking
    const progressSteps = document.querySelectorAll('.progress-step');
    const progressFill = document.querySelector('.progress-fill');
    const tutorialSteps = document.querySelectorAll('.tutorial-step');
    
    if (progressSteps.length > 0) {
        progressSteps.forEach((step, index) => {
            step.addEventListener('click', function() {
                // Remove active class from all steps
                progressSteps.forEach(s => s.classList.remove('active'));
                tutorialSteps.forEach(s => s.classList.remove('active'));
                
                // Add active class to clicked step
                this.classList.add('active');
                
                // Show corresponding tutorial step
                const stepNumber = this.dataset.step;
                const targetStep = document.getElementById(`step-${stepNumber}`);
                if (targetStep) {
                    targetStep.classList.add('active');
                }
                
                // Update progress bar
                const progress = (index + 1) / progressSteps.length * 100;
                if (progressFill) {
                    progressFill.style.width = progress + '%';
                }
            });
        });
    }

    // Exercise checklist functionality
    const exerciseCheckboxes = document.querySelectorAll('.exercise-checkbox');
    
    exerciseCheckboxes.forEach(checkbox => {
        checkbox.addEventListener('change', function() {
            const checklistItem = this.closest('.checklist-item');
            if (this.checked) {
                checklistItem.style.background = 'rgba(72, 187, 120, 0.1)';
                checklistItem.style.borderLeft = '4px solid #48bb78';
            } else {
                checklistItem.style.background = '';
                checklistItem.style.borderLeft = '';
            }
        });
    });

    // Copy to clipboard functionality
    window.copyToClipboard = function(button) {
        const codeElement = button.parentElement;
        const code = codeElement.textContent;
        
        navigator.clipboard.writeText(code).then(() => {
            const originalText = button.textContent;
            button.textContent = 'Copié!';
            button.style.background = '#48bb78';
            
            setTimeout(() => {
                button.textContent = originalText;
                button.style.background = '';
            }, 2000);
        }).catch(err => {
            console.error('Erreur lors de la copie:', err);
            button.textContent = 'Erreur';
            button.style.background = '#f56565';
        });
    };

    // Quiz functionality
    window.checkQuiz = function() {
        const answers = {
            'q1': 'b', // git clone
            'q2': 'b', // .gitlab-ci.yml
            'q3': 'a'  // GitLab a CI/CD intégré
        };
        
        let score = 0;
        let totalQuestions = Object.keys(answers).length;
        
        Object.keys(answers).forEach(questionId => {
            const selectedAnswer = document.querySelector(`input[name="${questionId}"]:checked`);
            if (selectedAnswer && selectedAnswer.value === answers[questionId]) {
                score++;
            }
        });
        
        const resultsDiv = document.getElementById('quiz-results');
        if (resultsDiv) {
            const percentage = Math.round((score / totalQuestions) * 100);
            let message = '';
            let color = '';
            
            if (percentage >= 80) {
                message = `Excellent ! Vous avez obtenu ${score}/${totalQuestions} bonnes réponses (${percentage}%). Vous maîtrisez bien GitLab !`;
                color = '#48bb78';
            } else if (percentage >= 60) {
                message = `Bien ! Vous avez obtenu ${score}/${totalQuestions} bonnes réponses (${percentage}%). Continuez à apprendre !`;
                color = '#ed8936';
            } else {
                message = `Vous avez obtenu ${score}/${totalQuestions} bonnes réponses (${percentage}%). Relisez le tutoriel pour améliorer vos connaissances !`;
                color = '#f56565';
            }
            
            resultsDiv.innerHTML = `
                <div style="padding: 1rem; border-radius: 8px; background: ${color}20; border-left: 4px solid ${color};">
                    <h4 style="color: ${color}; margin-bottom: 0.5rem;">Résultats du Quiz</h4>
                    <p style="color: #2d3748; margin: 0;">${message}</p>
                </div>
            `;
            resultsDiv.style.display = 'block';
        }
    };

    // Certificate download functionality
    window.downloadCertificate = function() {
        // Create a simple certificate
        const certificateData = {
            title: "Certificat de Completion GitLab",
            name: "Étudiant GitLab",
            date: new Date().toLocaleDateString('fr-FR'),
            skills: [
                "Création et gestion de compte GitLab",
                "Création et configuration de projets",
                "Commandes Git essentielles",
                "Configuration de pipelines CI/CD",
                "Collaboration et gestion d'équipe"
            ]
        };
        
        // Create a simple text certificate
        const certificateText = `
CERTIFICAT DE COMPLETION GITLAB
================================

Ce certificat atteste que ${certificateData.name} a suivi avec succès
le tutoriel GitLab et maîtrise les concepts de base.

Date: ${certificateData.date}

Compétences acquises:
${certificateData.skills.map(skill => `- ${skill}`).join('\n')}

Félicitations pour votre apprentissage !

---
GitLab Guide - Guide complet en français
        `;
        
        // Create and download file
        const blob = new Blob([certificateText], { type: 'text/plain' });
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'certificat-gitlab.txt';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        window.URL.revokeObjectURL(url);
    };

    // Certificate share functionality
    window.shareCertificate = function() {
        if (navigator.share) {
            navigator.share({
                title: 'Certificat GitLab',
                text: 'J\'ai terminé le tutoriel GitLab ! Découvrez ce guide complet en français.',
                url: window.location.href
            });
        } else {
            // Fallback: copy to clipboard
            navigator.clipboard.writeText(window.location.href).then(() => {
                alert('Lien copié dans le presse-papiers !');
            });
        }
    };

    // Enhanced hover effects for interactive elements
    const interactiveElements = document.querySelectorAll('.btn, .step, .project-step, .feature-card, .testimonial-card');
    
    interactiveElements.forEach(el => {
        el.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-2px)';
        });
        
        el.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });

    // Ripple effect for buttons
    const buttons = document.querySelectorAll('.btn');
    
    buttons.forEach(btn => {
        btn.addEventListener('click', function(e) {
            // Create ripple effect
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.cssText = `
                position: absolute;
                width: ${size}px;
                height: ${size}px;
                left: ${x}px;
                top: ${y}px;
                background: rgba(255, 255, 255, 0.3);
                border-radius: 50%;
                transform: scale(0);
                animation: ripple 0.6s linear;
                pointer-events: none;
            `;
            
            this.style.position = 'relative';
            this.style.overflow = 'hidden';
            this.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });

    // Add ripple animation CSS
    const rippleStyle = document.createElement('style');
    rippleStyle.textContent = `
        @keyframes ripple {
            to {
                transform: scale(4);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(rippleStyle);

    // Parallax effect for hero section
    const hero = document.querySelector('.hero');
    if (hero) {
        window.addEventListener('scroll', function() {
            const scrolled = window.pageYOffset;
            const rate = scrolled * -0.5;
            hero.style.transform = `translateY(${rate}px)`;
        });
    }

    // Typing effect for hero title
    const heroTitle = document.querySelector('.hero h1');
    if (heroTitle) {
        const text = heroTitle.textContent;
        heroTitle.textContent = '';
        
        let i = 0;
        const typeWriter = () => {
            if (i < text.length) {
                heroTitle.textContent += text.charAt(i);
                i++;
                setTimeout(typeWriter, 100);
            }
        };
        
        setTimeout(typeWriter, 1000);
    }

    // Progress bar animation
    const progressBars = document.querySelectorAll('.progress-fill');
    const observerOptions = {
        threshold: 0.5,
        rootMargin: '0px 0px -50px 0px'
    };

    const progressObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const progressBar = entry.target;
                const targetWidth = progressBar.dataset.width || '100%';
                progressBar.style.width = targetWidth;
            }
        });
    }, observerOptions);

    progressBars.forEach(bar => {
        progressObserver.observe(bar);
    });

    // Counter animation for stats
    const statNumbers = document.querySelectorAll('.stat-number');
    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counter = entry.target;
                const target = parseInt(counter.textContent);
                let current = 0;
                const increment = target / 50;
                
                const updateCounter = () => {
                    if (current < target) {
                        current += increment;
                        counter.textContent = Math.ceil(current);
                        requestAnimationFrame(updateCounter);
                    } else {
                        counter.textContent = target;
                    }
                };
                
                updateCounter();
            }
        });
    }, observerOptions);

    statNumbers.forEach(stat => {
        counterObserver.observe(stat);
    });

    // Smooth reveal animation for elements
    const revealElements = document.querySelectorAll('.feature-card, .testimonial-card, .command-card');
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    revealElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        revealObserver.observe(el);
    });

    // Keyboard navigation for tutorial steps
    document.addEventListener('keydown', function(e) {
        if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
            const activeStep = document.querySelector('.progress-step.active');
            if (activeStep) {
                const currentIndex = Array.from(progressSteps).indexOf(activeStep);
                let newIndex;
                
                if (e.key === 'ArrowLeft' && currentIndex > 0) {
                    newIndex = currentIndex - 1;
                } else if (e.key === 'ArrowRight' && currentIndex < progressSteps.length - 1) {
                    newIndex = currentIndex + 1;
                }
                
                if (newIndex !== undefined) {
                    progressSteps[newIndex].click();
                }
            }
        }
    });

    // Auto-save tutorial progress
    const saveProgress = () => {
        const activeStep = document.querySelector('.progress-step.active');
        if (activeStep) {
            localStorage.setItem('gitlab-tutorial-progress', activeStep.dataset.step);
        }
    };

    // Load saved progress
    const savedProgress = localStorage.getItem('gitlab-tutorial-progress');
    if (savedProgress && progressSteps.length > 0) {
        const savedStep = document.querySelector(`[data-step="${savedProgress}"]`);
        if (savedStep) {
            savedStep.click();
        }
    }

    // Save progress on step change
    progressSteps.forEach(step => {
        step.addEventListener('click', saveProgress);
    });

    // Form validation for interactive elements
    const forms = document.querySelectorAll('form');
    forms.forEach(form => {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            // Add form validation logic here
        });
    });

    // Tooltip functionality
    const tooltipElements = document.querySelectorAll('[data-tooltip]');
    tooltipElements.forEach(element => {
        element.addEventListener('mouseenter', function() {
            const tooltip = document.createElement('div');
            tooltip.className = 'tooltip';
            tooltip.textContent = this.dataset.tooltip;
            tooltip.style.cssText = `
                position: absolute;
                background: #2d3748;
                color: white;
                padding: 0.5rem 1rem;
                border-radius: 4px;
                font-size: 0.9rem;
                z-index: 1000;
                pointer-events: none;
            `;
            document.body.appendChild(tooltip);
            
            const rect = this.getBoundingClientRect();
            tooltip.style.left = rect.left + 'px';
            tooltip.style.top = (rect.top - tooltip.offsetHeight - 10) + 'px';
        });
        
        element.addEventListener('mouseleave', function() {
            const tooltip = document.querySelector('.tooltip');
            if (tooltip) {
                tooltip.remove();
            }
        });
    });

    // FAQ functionality
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        
        question.addEventListener('click', function() {
            // Close all other FAQ items
            faqItems.forEach(otherItem => {
                if (otherItem !== item) {
                    otherItem.classList.remove('active');
                }
            });
            
            // Toggle current item
            item.classList.toggle('active');
        });
    });

    // Statistics counter animation
    const statNumbers = document.querySelectorAll('.stat-number');
    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counter = entry.target;
                const text = counter.textContent;
                const number = parseInt(text.replace(/[^\d]/g, ''));
                const suffix = text.replace(/[\d]/g, '');
                
                let current = 0;
                const increment = number / 50;
                
                const updateCounter = () => {
                    if (current < number) {
                        current += increment;
                        counter.textContent = Math.ceil(current) + suffix;
                        requestAnimationFrame(updateCounter);
                    } else {
                        counter.textContent = text;
                    }
                };
                
                updateCounter();
                statsObserver.unobserve(counter);
            }
        });
    }, { threshold: 0.5 });

    statNumbers.forEach(stat => {
        statsObserver.observe(stat);
    });

    // Enhanced mobile menu functionality
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const navMenu = document.querySelector('.nav-menu');
    
    if (mobileMenuToggle && navMenu) {
        mobileMenuToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            mobileMenuToggle.classList.toggle('active');
            
            // Close menu when clicking on a link
            const navLinks = navMenu.querySelectorAll('.nav-link');
            navLinks.forEach(link => {
                link.addEventListener('click', () => {
                    navMenu.classList.remove('active');
                    mobileMenuToggle.classList.remove('active');
                });
            });
        });
        
        // Close menu when clicking outside
        document.addEventListener('click', function(e) {
            if (!navMenu.contains(e.target) && !mobileMenuToggle.contains(e.target)) {
                navMenu.classList.remove('active');
                mobileMenuToggle.classList.remove('active');
            }
        });
    }

    // Smooth scroll for anchor links
    const anchorLinks = document.querySelectorAll('a[href^="#"]');
    anchorLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                const offsetTop = targetElement.offsetTop - 80;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Add loading states for external links
    const externalLinks = document.querySelectorAll('a[target="_blank"]');
    externalLinks.forEach(link => {
        link.addEventListener('click', function() {
            // Add loading indicator
            const originalText = this.innerHTML;
            this.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Chargement...';
            
            // Reset after a delay (in case the page doesn't load)
            setTimeout(() => {
                this.innerHTML = originalText;
            }, 3000);
        });
    });

    // Add keyboard navigation for FAQ
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            // Close mobile menu
            if (navMenu && navMenu.classList.contains('active')) {
                navMenu.classList.remove('active');
                mobileMenuToggle.classList.remove('active');
            }
            
            // Close FAQ items
            faqItems.forEach(item => {
                item.classList.remove('active');
            });
        }
    });

    // Add scroll-to-top functionality
    const scrollToTopBtn = document.createElement('button');
    scrollToTopBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
    scrollToTopBtn.className = 'scroll-to-top';
    scrollToTopBtn.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        width: 50px;
        height: 50px;
        border-radius: 50%;
        background: linear-gradient(135deg, #667eea, #764ba2);
        color: white;
        border: none;
        cursor: pointer;
        font-size: 1.2rem;
        box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
        opacity: 0;
        visibility: hidden;
        transition: all 0.3s ease;
        z-index: 1000;
    `;
    
    document.body.appendChild(scrollToTopBtn);
    
    // Show/hide scroll to top button
    window.addEventListener('scroll', function() {
        if (window.scrollY > 300) {
            scrollToTopBtn.style.opacity = '1';
            scrollToTopBtn.style.visibility = 'visible';
        } else {
            scrollToTopBtn.style.opacity = '0';
            scrollToTopBtn.style.visibility = 'hidden';
        }
    });
    
    // Scroll to top functionality
    scrollToTopBtn.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    console.log('GitLab Guide website initialized successfully!');
});