const express = require('express');
const { engine } = require('express-handlebars');
const path = require('path');

const app = express();
const PORT = 3000;

// HANDLEBARS CONFIGURATION
app.engine('handlebars', engine({
    defaultLayout: 'main',
    extname: '.handlebars',
    partialsDir: ['views/partials/'],
    helpers: {
        section: function (name, options) {
            if (!this._sections) this._sections = {};
            this._sections[name] = options.fn(this);
            return null;
        }
    }
}));

app.set('view engine', 'handlebars');
app.set('views', path.join(__dirname, 'views'));
app.use(express.static(path.join(__dirname, 'public')));

app.get('/', (req, res) => {
    try {
        const context = {
            pageTitle: 'CHOI HeeJae - Minimal Resume',
            isHomePage: true,

            majorLine: 'Information Technology Management',
            title: 'Undergraduate Student',
            name: 'CHOI HeeJae',

            summary: 'I am a junior Information Technology Management (ITM) student with a strong interest in technology and problem-solving. Through coursework and projects, I have learned programming fundamentals and gained experience working with different tools and systems. I am eager to apply what I have learned in a real-world environment and continue improving through hands-on experience.',

            contact: {
                location: 'Phnom Penh, Cambodia',
                email: '2023150choi@aupp.edu.kh',
                phone: '+855 17 38 1102',
                website: ''
            },

            tools: 'Microsoft Office (Word, Excel), Google Workspace, Adobe Photoshop',
            programmingLanguages: 'Python, Java, C++',
            softSkills: ['Problem-Solving', 'Teamwork & Collaboration'],
            languages: ['Korean - Native', 'English - Fluent', 'Khmer - Beginner'],

            education: [
                {
                    school: 'American University of Phnom Penh',
                    degree: 'Bachelor of Science in Information Technology Management',
                    year: '2023 - 2027'
                },
                {
                    school: 'Fort Hays State University',
                    degree: 'Bachelor of Science in Computer Science (Dual Degree Program)',
                    year: '2023 - 2027'
                }
            ],

            experience: [
                {
                    title: 'AEGIS Internship Program',
                    place: 'Grove Industries (Technology Arm of Jirafe Pte Ltd)',
                    year: '2025',
                    bullets: [
                        'Solopreneurship process training (Problem validation, Product design, Business model.',
                        'Learning coding with AI and utilizing Agentic AI.'
                    ]
                },

                {
                    title: 'Final Year Project – UpTrade (On-campus Secondhand Trading Platform)',
                    place: 'AUPP',
                    year: '2025',
                    bullets: [
                        'Built a web platform for students to buy and sell secondhand items.',
                        'Implemented backend features using Java (JSP, Servlets, JDBC).',
                        'Designed and connected the MySQL database; tested functions and fixed issues.'
                    ]
                }
            ],

            openToWork: false
        };

        res.render('home', context);
    } catch (error) {
        console.error('Error rendering resume page:', error);
        res.status(500).send('Error rendering page');
    }
});

// ERROR HANDLING: 404 NOT FOUND
app.use((req, res) => {
    res.status(404).render('home', {
        pageTitle: '404 - Page Not Found',
        isHomePage: true,
        error404: true
    });
});

// START SERVER
app.listen(PORT, () => {
    console.log(`Server running: http://localhost:${PORT}`);
});