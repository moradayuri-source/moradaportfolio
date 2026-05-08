// Project data
const projectData = [
    {
        image: 'assets/images/EcoSmartGrow.png',
        tags: ['IOT', 'HYDROPONICS', 'AUTOMATION'],
        title: 'EcoSmartGrow',
        description: 'An automated hydroponics system featuring automatic nutrient distribution for efficient and sustainable plant cultivation.',
        liveLink: '#',
        codeLink: '#'
    },
    {
        image: 'assets/images/schedIt.jpg',
        tags: ['WEB', 'RESERVATION', 'SCHEDULING'],
        title: 'SchedIt',
        description: 'A website for reserving dates for events in Marsu Gymnasium, designed to avoid conflicts in reservations.',
        liveLink: '#',
        codeLink: '#'
    },
    {
        image: 'assets/images/Bang-gerahan.png',
        tags: ['IOT', 'HARDWARE', 'HYGIENE'],
        title: 'Bang-gerahan',
        description: 'An automatic hand washer that can dispense soap and water with an integrated hand dryer for improved hygiene.',
        liveLink: '#',
        codeLink: '#'
    }
    // Add more projects here
];

// Certificate data
const certificateData = [
    {
        image: 'assets/images/Certificate.jpg',
        issuer: 'MLBB',
        title: 'MLBB placer',
        verifyLink: '#'
    }
    // Add more certificates here
];

// DOM elements
const projectsGrid = document.getElementById('projects-grid');
const certificatesGrid = document.getElementById('certificates-grid');
const modal = document.getElementById('certificate-modal');
const modalImage = document.getElementById('modal-image');
const modalLink = document.getElementById('modal-link');
const modalClose = document.querySelector('.modal__close');

// Generate projects
function generateProjects() {
    projectData.forEach(project => {
        const projectCard = document.createElement('div');
        projectCard.className = 'project-card';

        projectCard.innerHTML = `
            <div class="project-card__image">
                <img src="${project.image}" alt="${project.title}" style="width: 100%; height: 100%; object-fit: cover;">
            </div>
            <div class="project-card__content">
                <div class="project-card__tags">
                    ${project.tags.map(tag => `<span class="project-card__tag">${tag}</span>`).join('')}
                </div>
                <h3 class="project-card__title">${project.title}</h3>
                <p class="project-card__description">${project.description}</p>
            </div>
            <div class="project-card__overlay">
                <a href="${project.liveLink}" class="project-card__button">View Live</a>
                <a href="${project.codeLink}" class="project-card__button">View Code</a>
            </div>
        `;

        projectsGrid.appendChild(projectCard);
    });
}

// Generate certificates
function generateCertificates() {
    certificateData.forEach(cert => {
        const certCard = document.createElement('div');
        certCard.className = 'certificate-card';

        certCard.innerHTML = `
            <div class="certificate-card__image">
                <img src="${cert.image}" alt="${cert.title}" style="width: 100%; height: 100%; object-fit: cover;">
            </div>
            <div class="certificate-card__content">
                <p class="certificate-card__issuer">${cert.issuer}</p>
                <h3 class="certificate-card__title">${cert.title}</h3>
            </div>
        `;

        certCard.addEventListener('click', () => {
            modalImage.src = cert.image;
            modalLink.href = cert.verifyLink;
            modal.style.display = 'block';
        });

        certificatesGrid.appendChild(certCard);
    });
}

// Modal functionality
modalClose.addEventListener('click', () => {
    modal.style.display = 'none';
});

window.addEventListener('click', (event) => {
    if (event.target === modal) {
        modal.style.display = 'none';
    }
});

// Intersection Observer for animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate');
        }
    });
}, observerOptions);

// Observe elements
document.addEventListener('DOMContentLoaded', () => {
    // Generate dynamic content
    generateProjects();
    generateCertificates();

    // Observe about section
    const aboutText = document.querySelector('.about__text');
    const aboutImage = document.querySelector('.about__image');
    observer.observe(aboutText);
    observer.observe(aboutImage);

    // Animate skill bars
    const skillBars = document.querySelectorAll('.skill-bar__fill');
    const skillsSection = document.querySelector('.skills');

    const skillsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                skillBars.forEach(bar => {
                    const percentage = bar.dataset.percentage;
                    bar.style.width = `${percentage}%`;
                });
            }
        });
    }, observerOptions);

    skillsObserver.observe(skillsSection);

    // Lottie animation
    const animationData = {
        "v": "5.7.1",
        "meta": {
            "g": "LottieFiles AE 0.1.20"
        },
        "fr": 30,
        "ip": 0,
        "op": 90,
        "w": 100,
        "h": 100,
        "nm": "Circuit Animation",
        "ddd": 0,
        "assets": [],
        "layers": [
            {
                "ddd": 0,
                "ind": 1,
                "ty": 4,
                "nm": "Circuit Outlines",
                "sr": 1,
                "ks": {
                    "o": {
                        "a": 0,
                        "k": 100,
                        "ix": 11
                    },
                    "r": {
                        "a": 1,
                        "k": [
                            {
                                "i": {
                                    "x": [
                                        0.833
                                    ],
                                    "y": [
                                        0.833
                                    ]
                                },
                                "o": {
                                    "x": [
                                        0.167
                                    ],
                                    "y": [
                                        0.167
                                    ]
                                },
                                "t": 0,
                                "s": [
                                    0
                                ]
                            },
                            {
                                "t": 90,
                                "s": [
                                    360
                                ]
                            }
                        ],
                        "ix": 10
                    },
                    "p": {
                        "a": 0,
                        "k": [
                            50,
                            50,
                            0
                        ],
                        "ix": 2
                    },
                    "a": {
                        "a": 0,
                        "k": [
                            50,
                            50,
                            0
                        ],
                        "ix": 1
                    },
                    "s": {
                        "a": 0,
                        "k": [
                            100,
                            100,
                            100
                        ],
                        "ix": 6
                    }
                },
                "ao": 0,
                "shapes": [
                    {
                        "ty": "gr",
                        "it": [
                            {
                                "ind": 0,
                                "ty": "sh",
                                "ix": 1,
                                "ks": {
                                    "a": 0,
                                    "k": {
                                        "i": [
                                            [
                                                0,
                                                0
                                            ],
                                            [
                                                0,
                                                0
                                            ],
                                            [
                                                0,
                                                0
                                            ],
                                            [
                                                0,
                                                0
                                            ]
                                        ],
                                        "o": [
                                            [
                                                0,
                                                0
                                            ],
                                            [
                                                0,
                                                0
                                            ],
                                            [
                                                0,
                                                0
                                            ],
                                            [
                                                0,
                                                0
                                            ]
                                        ],
                                        "v": [
                                            [
                                                20,
                                                20
                                            ],
                                            [
                                                80,
                                                20
                                            ],
                                            [
                                                80,
                                                80
                                            ],
                                            [
                                                20,
                                                80
                                            ]
                                        ],
                                        "c": true
                                    },
                                    "ix": 2
                                },
                                "nm": "Path 1",
                                "mn": "ADBE Vector Shape - Group",
                                "hd": false
                            },
                            {
                                "ty": "st",
                                "c": {
                                    "a": 0,
                                    "k": [
                                        0,
                                        1,
                                        1,
                                        1
                                    ],
                                    "ix": 3
                                },
                                "o": {
                                    "a": 0,
                                    "k": 100,
                                    "ix": 4
                                },
                                "w": {
                                    "a": 0,
                                    "k": 2,
                                    "ix": 5
                                },
                                "lc": 1,
                                "lj": 1,
                                "ml": 4,
                                "bm": 0,
                                "nm": "Stroke 1",
                                "mn": "ADBE Vector Graphic - Stroke",
                                "hd": false
                            },
                            {
                                "ty": "tr",
                                "p": {
                                    "a": 0,
                                    "k": [
                                        50,
                                        50
                                    ],
                                    "ix": 2
                                },
                                "a": {
                                    "a": 0,
                                    "k": [
                                        0,
                                        0
                                    ],
                                    "ix": 1
                                },
                                "s": {
                                    "a": 0,
                                    "k": [
                                        100,
                                        100
                                    ],
                                    "ix": 3
                                },
                                "r": {
                                    "a": 0,
                                    "k": 0,
                                    "ix": 6
                                },
                                "o": {
                                    "a": 0,
                                    "k": 100,
                                    "ix": 7
                                },
                                "sk": {
                                    "a": 0,
                                    "k": 0,
                                    "ix": 4
                                },
                                "sa": {
                                    "a": 0,
                                    "k": 0,
                                    "ix": 5
                                },
                                "nm": "Transform"
                            }
                        ],
                        "nm": "Circuit Square",
                        "np": 2,
                        "cix": 2,
                        "bm": 0,
                        "ix": 1,
                        "mn": "ADBE Vector Group",
                        "hd": false
                    }
                ],
                "ip": 0,
                "op": 900,
                "st": 0,
                "bm": 0
            }
        ]
    };

    lottie.loadAnimation({
        container: document.getElementById('lottie-animation'),
        renderer: 'svg',
        loop: true,
        autoplay: true,
        animationData: animationData
    });

    // Parallax effect
    let parallaxElements = document.querySelectorAll('.parallax');

    window.addEventListener('scroll', () => {
        let scrollTop = window.pageYOffset;

        parallaxElements.forEach(element => {
            let speed = element.dataset.speed || 0.5;
            element.style.transform = `translateY(${scrollTop * speed}px)`;
        });
    });

    // Certificates trigger
    const certificatesTrigger = document.querySelector('.certificates-trigger');
    certificatesTrigger.addEventListener('click', () => {
        document.querySelector('#certificates').scrollIntoView({ behavior: 'smooth' });
    });
});