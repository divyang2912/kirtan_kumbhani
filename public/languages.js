// Multi-language support for Kirtan Kumbhani Portfolio
const translations = {
    en: {
        // Navigation
        nav: {
            home: "Home",
            about: "About Me",
            experience: "Experience",
            education: "Education",
            skills: "Skills",
            certificates: "Certificates",
            contact: "Contact"
        },
        // Hero Section
        hero: {
            greeting: "Hello, I'm Kirtan Kumbhani",
            subtitle: "Full Stack Developer & Software Engineer",
            description: "Passionate software developer with expertise in modern web technologies and full-stack development. Specialized in creating innovative solutions and building scalable applications.",
            experienceBtn: "Experience",
            contactBtn: "Get in Touch"
        },
        // About Section
        about: {
            title: "About Me",
            subtitle: "Learn more about my professional background and expertise",
            personal: {
                title: "Personal Information",
                name: "Name:",
                dob: "Date of Birth:",
                location: "Location:",
                nationality: "Nationality:"
            },
            development: {
                title: "Software Development",
                description: "Passionate about creating innovative web applications and software solutions. Experienced in full-stack development with modern frameworks and technologies."
            },
            technology: {
                title: "Technology Stack",
                description: "Proficient in various programming languages and frameworks including JavaScript, React, Node.js, Python, and modern web development tools."
            },
            innovation: {
                title: "Innovation & Problem Solving",
                description: "Dedicated to solving complex problems through creative coding solutions and staying updated with the latest technology trends and best practices."
            }
        },
        // Experience Section
        experience: {
            title: "Professional Experience",
            subtitle: "My professional journey and practical experiences",
            jobs: {
                developer: {
                    period: "2023 - Present",
                    title: "Full Stack Developer - Tech Solutions",
                    tasks: [
                        "• Developed responsive web applications using React and Node.js",
                        "• Implemented RESTful APIs and database integration",
                        "• Collaborated with cross-functional teams on agile projects",
                        "• Optimized application performance and user experience"
                    ]
                },
                intern: {
                    period: "2022 - 2023",
                    title: "Software Development Intern",
                    tasks: [
                        "• Built interactive user interfaces with modern JavaScript frameworks",
                        "• Participated in code reviews and testing processes",
                        "• Learned industry best practices and development methodologies"
                    ]
                },
                freelance: {
                    period: "2021 - 2022",
                    title: "Freelance Web Developer",
                    tasks: [
                        "• Created custom websites for small businesses",
                        "• Implemented responsive design and mobile optimization",
                        "• Provided technical support and maintenance",
                        "• Managed client relationships and project timelines"
                    ]
                }
            }
        },
        // Education Section
        education: {
            title: "Education",
            subtitle: "My academic background and qualifications",
            degrees: {
                bachelor: {
                    title: "Bachelor of Technology",
                    period: "2020 - 2024",
                    institution: "Gujarat Technological University",
                    field: "Computer Science and Engineering",
                    location: "Gujarat, India"
                },
                diploma: {
                    title: "Diploma in Computer Engineering",
                    period: "2017 - 2020",
                    institution: "Gujarat State Board of Technical Education",
                    field: "Computer Engineering",
                    location: "Gujarat, India"
                },
                projects: {
                    title: "Academic Projects",
                    capstone: "Final Year Project: Full Stack Web Application Development",
                    internship: "Industry Internship: Software Development and Testing"
                }
            }
        },
        // Skills Section
        skills: {
            title: "Skills & Expertise",
            subtitle: "My professional and personal competencies",
            categories: {
                technical: {
                    title: "Technical Skills",
                    skills: {
                        javascript: "JavaScript (ES6+)",
                        react: "React.js",
                        nodejs: "Node.js",
                        python: "Python",
                        html: "HTML5 & CSS3",
                        mongodb: "MongoDB",
                        git: "Git & GitHub"
                    }
                },
                frameworks: {
                    title: "Frameworks & Tools",
                    skills: {
                        express: "Express.js",
                        bootstrap: "Bootstrap",
                        tailwind: "Tailwind CSS",
                        vscode: "VS Code",
                        postman: "Postman",
                        figma: "Figma"
                    }
                },
                language: {
                    title: "Language Skills",
                    skills: {
                        english: "English (Fluent)",
                        gujarati: "Gujarati (Native)",
                        hindi: "Hindi (Native)"
                    }
                },
                soft: {
                    title: "Soft Skills",
                    skills: {
                        problemSolving: "Problem Solving",
                        teamwork: "Teamwork",
                        communication: "Communication",
                        adaptability: "Adaptability",
                        timeManagement: "Time Management",
                        creativity: "Creativity"
                    }
                }
            }
        },
        // Certificates Section
        certificates: {
            title: "Certificates",
            subtitle: "Professional certifications and achievements",
            items: {
                javascript: {
                    title: "JavaScript Fundamentals",
                    issuer: "FreeCodeCamp",
                    year: "2023"
                },
                react: {
                    title: "React Development",
                    issuer: "Meta (Facebook)",
                    year: "2023"
                },
                fullstack: {
                    title: "Full Stack Web Development",
                    issuer: "The Odin Project",
                    year: "2024"
                },
                mongodb: {
                    title: "MongoDB Developer",
                    issuer: "MongoDB University",
                    year: "2024"
                }
            }
        },
        // Contact Section
        contact: {
            title: "Get in Touch",
            subtitle: "Let's connect and discuss opportunities",
            email: "Email",
            phone: "Phone",
            location: "Location",
            form: {
                name: "Name",
                email: "Email",
                subject: "Subject",
                message: "Message",
                send: "Send Message"
            }
        },
        // Common
        common: {
            downloadCV: "Download CV",
            viewMore: "View More",
            close: "Close"
        }
    },
    de: {
        // Navigation
        nav: {
            home: "Startseite",
            about: "Über mich",
            experience: "Erfahrung",
            education: "Bildung",
            skills: "Fähigkeiten",
            certificates: "Zertifikate",
            contact: "Kontakt"
        },
        // Hero Section
        hero: {
            greeting: "Hallo, ich bin Kirtan Kumbhani",
            subtitle: "Full Stack Developer & Software Engineer",
            description: "Leidenschaftlicher Softwareentwickler mit Expertise in modernen Webtechnologien und Full-Stack-Entwicklung. Spezialisiert auf die Erstellung innovativer Lösungen und den Aufbau skalierbarer Anwendungen.",
            experienceBtn: "Erfahrung",
            contactBtn: "Kontakt aufnehmen"
        },
        // About Section
        about: {
            title: "Über mich",
            subtitle: "Erfahren Sie mehr über meinen beruflichen Hintergrund und meine Expertise",
            personal: {
                title: "Persönliche Informationen",
                name: "Name:",
                dob: "Geburtsdatum:",
                location: "Standort:",
                nationality: "Nationalität:"
            },
            development: {
                title: "Softwareentwicklung",
                description: "Leidenschaftlich bei der Erstellung innovativer Webanwendungen und Softwarelösungen. Erfahren in Full-Stack-Entwicklung mit modernen Frameworks und Technologien."
            },
            technology: {
                title: "Technologie-Stack",
                description: "Versiert in verschiedenen Programmiersprachen und Frameworks einschließlich JavaScript, React, Node.js, Python und modernen Webentwicklungstools."
            },
            innovation: {
                title: "Innovation & Problemlösung",
                description: "Engagiert bei der Lösung komplexer Probleme durch kreative Coding-Lösungen und dem Auf-dem-Laufenden-Bleiben mit den neuesten Technologie-Trends und Best Practices."
            }
        },
        // Experience Section
        experience: {
            title: "Berufserfahrung",
            subtitle: "Mein beruflicher Werdegang und praktische Erfahrungen",
            jobs: {
                developer: {
                    period: "2023 - Heute",
                    title: "Full Stack Developer - Tech Solutions",
                    tasks: [
                        "• Entwicklung responsiver Webanwendungen mit React und Node.js",
                        "• Implementierung von RESTful APIs und Datenbankintegration",
                        "• Zusammenarbeit mit funktionsübergreifenden Teams in agilen Projekten",
                        "• Optimierung der Anwendungsleistung und Benutzererfahrung"
                    ]
                },
                intern: {
                    period: "2022 - 2023",
                    title: "Softwareentwicklungs-Praktikant",
                    tasks: [
                        "• Erstellung interaktiver Benutzeroberflächen mit modernen JavaScript-Frameworks",
                        "• Teilnahme an Code-Reviews und Testprozessen",
                        "• Erlernung von Industriestandards und Entwicklungsmethoden"
                    ]
                },
                freelance: {
                    period: "2021 - 2022",
                    title: "Freiberuflicher Webentwickler",
                    tasks: [
                        "• Erstellung maßgeschneiderter Websites für kleine Unternehmen",
                        "• Implementierung von responsivem Design und mobiler Optimierung",
                        "• Bereitstellung technischer Unterstützung und Wartung",
                        "• Verwaltung von Kundenbeziehungen und Projektzeitplänen"
                    ]
                }
            }
        },
        // Education Section
        education: {
            title: "Bildung",
            subtitle: "Mein akademischer Hintergrund und Qualifikationen",
            degrees: {
                bachelor: {
                    title: "Bachelor of Technology",
                    period: "2020 - 2024",
                    institution: "Gujarat Technological University",
                    field: "Informatik und Ingenieurwesen",
                    location: "Gujarat, Indien"
                },
                diploma: {
                    title: "Diplom in Computer Engineering",
                    period: "2017 - 2020",
                    institution: "Gujarat State Board of Technical Education",
                    field: "Computer Engineering",
                    location: "Gujarat, Indien"
                },
                projects: {
                    title: "Akademische Projekte",
                    capstone: "Abschlussprojekt: Full Stack Webanwendungsentwicklung",
                    internship: "Industriepraktikum: Softwareentwicklung und Testing"
                }
            }
        },
        // Skills Section
        skills: {
            title: "Fähigkeiten & Expertise",
            subtitle: "Meine beruflichen und persönlichen Kompetenzen",
            categories: {
                technical: {
                    title: "Technische Fähigkeiten",
                    skills: {
                        javascript: "JavaScript (ES6+)",
                        react: "React.js",
                        nodejs: "Node.js",
                        python: "Python",
                        html: "HTML5 & CSS3",
                        mongodb: "MongoDB",
                        git: "Git & GitHub"
                    }
                },
                frameworks: {
                    title: "Frameworks & Tools",
                    skills: {
                        express: "Express.js",
                        bootstrap: "Bootstrap",
                        tailwind: "Tailwind CSS",
                        vscode: "VS Code",
                        postman: "Postman",
                        figma: "Figma"
                    }
                },
                language: {
                    title: "Sprachkenntnisse",
                    skills: {
                        english: "Englisch (Fließend)",
                        gujarati: "Gujarati (Muttersprache)",
                        hindi: "Hindi (Muttersprache)"
                    }
                },
                soft: {
                    title: "Soft Skills",
                    skills: {
                        problemSolving: "Problemlösung",
                        teamwork: "Teamarbeit",
                        communication: "Kommunikation",
                        adaptability: "Anpassungsfähigkeit",
                        timeManagement: "Zeitmanagement",
                        creativity: "Kreativität"
                    }
                }
            }
        },
        // Certificates Section
        certificates: {
            title: "Zertifikate",
            subtitle: "Berufliche Zertifizierungen und Erfolge",
            items: {
                javascript: {
                    title: "JavaScript Grundlagen",
                    issuer: "FreeCodeCamp",
                    year: "2023"
                },
                react: {
                    title: "React Entwicklung",
                    issuer: "Meta (Facebook)",
                    year: "2023"
                },
                fullstack: {
                    title: "Full Stack Webentwicklung",
                    issuer: "The Odin Project",
                    year: "2024"
                },
                mongodb: {
                    title: "MongoDB Entwickler",
                    issuer: "MongoDB University",
                    year: "2024"
                }
            }
        },
        // Contact Section
        contact: {
            title: "Kontakt aufnehmen",
            subtitle: "Lassen Sie uns vernetzen und Möglichkeiten besprechen",
            email: "E-Mail",
            phone: "Telefon",
            location: "Standort",
            form: {
                name: "Name",
                email: "E-Mail",
                subject: "Betreff",
                message: "Nachricht",
                send: "Nachricht senden"
            }
        },
        // Common
        common: {
            downloadCV: "Lebenslauf herunterladen",
            viewMore: "Mehr anzeigen",
            close: "Schließen"
        }
    },
};

// Language management functions
class LanguageManager {
    constructor() {
        this.currentLanguage = this.detectLanguage();
        this.init();
    }

    detectLanguage() {
        // Check localStorage first
        const savedLang = localStorage.getItem('preferredLanguage');
        if (savedLang && translations[savedLang]) {
            return savedLang;
        }

        // Check browser language
        const browserLang = navigator.language.split('-')[0];
        if (translations[browserLang]) {
            return browserLang;
        }

        // Default to English
        return 'en';
    }

    init() {
        this.createLanguageSelector();
        this.translatePage();
    }

     createLanguageSelector() {
        const navbar = document.querySelector('.nav-container');
        if (!navbar) return;

        // Check if language selector already exists
        const existingSelector = navbar.querySelector('.language-selector');
        if (existingSelector) {
            existingSelector.remove();
        }

        const langSelector = document.createElement('div');
        langSelector.className = 'language-selector';
        langSelector.innerHTML = `
            <div class="language-dropdown">
                <button class="language-btn" id="languageBtn">
                    <i class="fas fa-globe"></i>
                    <span>${this.currentLanguage.toUpperCase()}</span>
                    <i class="fas fa-chevron-down"></i>
                </button>
                <div class="language-options" id="languageOptions">
                    <div class="language-option" data-lang="en">
                        <span class="flag">🇺🇸</span>
                        <span>English</span>
                    </div>
                    <div class="language-option" data-lang="de">
                        <span class="flag">🇩🇪</span>
                        <span>Deutsch</span>
                    </div>
                </div>
            </div>
        `;

        navbar.appendChild(langSelector);
        this.attachLanguageEvents();
    }

    attachLanguageEvents() {
        const langBtn = document.getElementById('languageBtn');
        const langOptions = document.getElementById('languageOptions');
        const langOptionItems = document.querySelectorAll('.language-option');

        if (langBtn && langOptions) {
            langBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                langOptions.classList.toggle('show');
            });

            // Close dropdown when clicking outside
            document.addEventListener('click', () => {
                langOptions.classList.remove('show');
            });

            langOptionItems.forEach(option => {
                option.addEventListener('click', (e) => {
                    e.stopPropagation();
                    const selectedLang = option.dataset.lang;
                    this.changeLanguage(selectedLang);
                    langOptions.classList.remove('show');
                });
            });
        }
    }

    changeLanguage(lang) {
        if (!translations[lang]) return;
        
        this.currentLanguage = lang;
        localStorage.setItem('preferredLanguage', lang);
        
        // Update button text
        const langBtn = document.querySelector('#languageBtn span');
        if (langBtn) {
            langBtn.textContent = lang.toUpperCase();
        }
        
        // Update HTML lang attribute
        document.documentElement.lang = lang;
        
        this.translatePage();
    }

    translatePage() {
        const t = translations[this.currentLanguage];
        
        // Update navigation
        this.updateNavigation(t.nav);
        
        // Update hero section
        this.updateHeroSection(t.hero);
        
        // Update about section
        this.updateAboutSection(t.about);
        
        // Update experience section
        this.updateExperienceSection(t.experience);
        
        // Update education section
        this.updateEducationSection(t.education);
        
        // Update skills section
        this.updateSkillsSection(t.skills);
        
        // Update certificates section
        this.updateCertificatesSection(t.certificates);
        
        // Update contact section
        this.updateContactSection(t.contact);
        
        // Update section titles
        this.updateSectionTitles(t);
    }

    updateNavigation(navTranslations) {
        const navLinks = {
            '#home': navTranslations.home,
            '#about': navTranslations.about,
            '#experience': navTranslations.experience,
            '#education': navTranslations.education,
            '#skills': navTranslations.skills,
            '#certificates': navTranslations.certificates,
            '#contact': navTranslations.contact
        };

        Object.entries(navLinks).forEach(([href, text]) => {
            const link = document.querySelector(`a[href="${href}"]`);
            if (link) {
                link.textContent = text;
            }
        });
    }

    updateHeroSection(heroTranslations) {
        const elements = {
            '.hero-title': heroTranslations.greeting,
            '.hero-subtitle': heroTranslations.subtitle,
            '.hero-description': heroTranslations.description
        };

        Object.entries(elements).forEach(([selector, text]) => {
            const element = document.querySelector(selector);
            if (element) {
                element.textContent = text;
            }
        });

        // Update hero buttons
        const experienceBtn = document.querySelector('.hero-buttons .btn-primary');
        const contactBtn = document.querySelector('.hero-buttons .btn-secondary');
        
        if (experienceBtn) experienceBtn.textContent = heroTranslations.experienceBtn;
        if (contactBtn) contactBtn.textContent = heroTranslations.contactBtn;
    }

    updateAboutSection(aboutTranslations) {
        // Update about section title and subtitle
        const aboutTitle = document.querySelector('#about .section-title h2');
        const aboutSubtitle = document.querySelector('#about .section-title p');
        
        if (aboutTitle) aboutTitle.textContent = aboutTranslations.title;
        if (aboutSubtitle) aboutSubtitle.textContent = aboutTranslations.subtitle;

        // Update about cards
        const aboutCards = document.querySelectorAll('#about .about-card');
        const cardTranslations = [
            aboutTranslations.personal,
            aboutTranslations.sustainability,
            aboutTranslations.international,
            aboutTranslations.sports
        ];

        aboutCards.forEach((card, index) => {
            if (cardTranslations[index]) {
                const title = card.querySelector('h3');
                const description = card.querySelector('p');
                
                if (title) title.textContent = cardTranslations[index].title;
                if (description && cardTranslations[index].description) {
                    description.innerHTML = cardTranslations[index].description;
                }
            }
        });
    }

    updateExperienceSection(experienceTranslations) {
        if (!experienceTranslations.jobs) return;
        
        const experienceCards = document.querySelectorAll('#experience .skill-category');
        const jobs = [experienceTranslations.jobs.thesis, experienceTranslations.jobs.assistant, experienceTranslations.jobs.administrator];
        
        experienceCards.forEach((card, index) => {
            if (jobs[index]) {
                const periodElement = card.querySelector('h3');
                const titleElement = card.querySelector('h4');
                const taskElements = card.querySelectorAll('.skill-item span');
                
                if (periodElement) periodElement.textContent = jobs[index].period;
                if (titleElement) titleElement.textContent = jobs[index].title;
                
                taskElements.forEach((taskElement, taskIndex) => {
                    if (jobs[index].tasks[taskIndex]) {
                        taskElement.textContent = jobs[index].tasks[taskIndex];
                    }
                });
            }
        });
    }
    
    updateEducationSection(educationTranslations) {
        if (!educationTranslations.degrees) return;
        
        const educationCards = document.querySelectorAll('#education .about-card');
        const degrees = [educationTranslations.degrees.master, educationTranslations.degrees.bachelor, educationTranslations.degrees.projects];
        
        educationCards.forEach((card, index) => {
            if (degrees[index]) {
                const titleElement = card.querySelector('h3');
                const contentElement = card.querySelector('p');
                
                if (titleElement) titleElement.textContent = degrees[index].title;
                
                if (contentElement && index < 2) {
                    // For master and bachelor degrees
                    const content = `<strong>${degrees[index].period}</strong><br>
                    <strong>${degrees[index].institution}</strong><br>
                    ${degrees[index].field}<br>
                    <em>${degrees[index].location}</em>`;
                    contentElement.innerHTML = content;
                } else if (contentElement && index === 2) {
                    // For international projects
                    const content = `<strong>${degrees[index].summer2023}</strong><br>
                    <strong>${degrees[index].summer2021}</strong>`;
                    contentElement.innerHTML = content;
                }
            }
        });
    }
    
    updateSkillsSection(skillsTranslations) {
        if (!skillsTranslations.categories) return;
        
        const skillCategories = document.querySelectorAll('#skills .skill-category');
        const categories = [skillsTranslations.categories.digital, skillsTranslations.categories.language, skillsTranslations.categories.soft];
        
        skillCategories.forEach((category, index) => {
            if (categories[index]) {
                const titleElement = category.querySelector('h3');
                if (titleElement) titleElement.textContent = categories[index].title;
                
                const skillItems = category.querySelectorAll('.skill-item span');
                const skillKeys = Object.keys(categories[index].skills);
                
                skillItems.forEach((skillItem, skillIndex) => {
                    if (skillKeys[skillIndex] && categories[index].skills[skillKeys[skillIndex]]) {
                        skillItem.textContent = categories[index].skills[skillKeys[skillIndex]];
                    }
                });
            }
        });
    }
    
    updateCertificatesSection(certificatesTranslations) {
        // This section would be implemented when certificates content is added to HTML
        // For now, just update the section title and subtitle which is handled by updateSectionTitles
    }
    
    updateContactSection(contactTranslations) {
        // Update contact form labels if they exist
        const contactLabels = {
            'input[name="name"]': contactTranslations.form?.name,
            'input[name="email"]': contactTranslations.form?.email,
            'input[name="subject"]': contactTranslations.form?.subject,
            'textarea[name="message"]': contactTranslations.form?.message,
            'button[type="submit"]': contactTranslations.form?.send
        };
        
        Object.entries(contactLabels).forEach(([selector, text]) => {
            const element = document.querySelector(selector);
            if (element && text) {
                if (element.tagName === 'INPUT' || element.tagName === 'TEXTAREA') {
                    element.placeholder = text;
                } else {
                    element.textContent = text;
                }
            }
        });
    }

    updateSectionTitles(translations) {
        const sections = {
            '#experience': translations.experience,
            '#education': translations.education,
            '#skills': translations.skills,
            '#certificates': translations.certificates,
            '#contact': translations.contact
        };

        Object.entries(sections).forEach(([sectionId, sectionTranslations]) => {
            const section = document.querySelector(sectionId);
            if (section && sectionTranslations) {
                const title = section.querySelector('.section-title h2');
                const subtitle = section.querySelector('.section-title p');
                
                if (title && sectionTranslations.title) {
                    title.textContent = sectionTranslations.title;
                }
                if (subtitle && sectionTranslations.subtitle) {
                    subtitle.textContent = sectionTranslations.subtitle;
                }
            }
        });
    }
}

// Initialize language manager when DOM is loaded
if (typeof window !== 'undefined') {
    document.addEventListener('DOMContentLoaded', () => {
        window.languageManager = new LanguageManager();
    });
}