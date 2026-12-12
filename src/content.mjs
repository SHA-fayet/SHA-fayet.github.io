// All site copy lives here. Edit this file, then run: node src/build.mjs
// Rule for this file: only add claims you can back with a link, a repo or a document.

export const profile = {
  name: 'Mohammed Shafayet Muhtasim Chowdhury',
  short: 'Shafayet Chowdhury',
  role: 'Software engineer and AI researcher',
  location: 'Dhaka, Bangladesh',
  email: 'shafayet.shadab@gmail.com',
  url: 'https://sha-fayet.github.io/',
  github: 'https://github.com/SHA-fayet',
  linkedin: 'https://www.linkedin.com/in/shafayet-muhtasim-36574b301',
  scholar: '', // paste your Google Scholar profile URL and the link appears
  zenodo: 'https://zenodo.org/records/20390925',
  // Optional but recommended: a free key from web3forms.com (enter your email there, the key arrives by email).
  // With a key the contact form sends straight to your inbox with no activation step.
  web3formsKey: '',
  doi: '10.5281/zenodo.20390925',
  resume: 'assets/Shafayet-Chowdhury-Resume.pdf',
  // Static hosting has no server, so the form posts to FormSubmit (formsubmit.co).
  formEndpoint: 'https://formsubmit.co/ajax/shafayet.shadab@gmail.com',
};

export const hero = {
  role: 'Software engineer and AI researcher',
  lead: 'I research how machines see, and build the software that puts it to use.',
  intro: 'I graduated with Distinction from BRAC University with a BSc in Computer Science and Engineering, and I am seeking a PhD position in computer vision and deep learning. My thesis predicts mango variety and flavour from a leaf, long before there is fruit to taste.',
  facts: [
    ['BRAC University', 'BSc in Computer Science and Engineering, graduated with Distinction'],
    ['Under review', 'Two manuscripts at Q1 journals, first author on one'],
    ['Open data', 'Mango leaf image dataset on Zenodo, CC BY 4.0'],
  ],
};

export const about = {
  lead: 'I work on both sides of a model: the research that makes it accurate, and the web application that lets someone actually use it.',
  body: 'My background runs from 8086 assembly and OpenGL to Flask, React and PyTorch. That range is useful. When a system misbehaves, I can follow the problem from the interface down to the data, and the data down to how it was collected.',
  points: [
    ['Engineering philosophy', 'A model is only useful once a person can reach it. I treat the schema, the API and the interface as part of the result.'],
    ['Research interests', 'Computer vision, image processing, agricultural AI and biomedical image analysis.'],
    ['Approach to problems', 'Start with the data. Establish what each single model can do before combining them, and report which claims were measured.'],
    ['Where I am headed', 'A PhD in computer vision and deep learning, where I can pair rigorous experiments with systems that people can use. I am also open to software engineering and AI/ML research roles.'],
  ],
};

// [category, tools, evidence]. Evidence is a list of [label, anchor].
export const skills = [
  ['Programming languages', 'Python, JavaScript, C++, PHP, SQL, Assembly (8086)', [['TravelEase', 'travelease'], ['Virtual ATM', 'more']]],
  ['Frontend', 'React, Redux, Vite, Tailwind CSS, Bootstrap, HTML5, CSS3', [['TravelEase', 'travelease'], ['Jail Management', 'jms']]],
  ['Backend', 'Flask, Node.js, Express.js, Django, Laravel', [['Jail Management', 'jms'], ['FinTrack', 'fintrack']]],
  ['Databases', 'MySQL, MongoDB, Firebase', [['Jail Management', 'jms'], ['FinTrack', 'fintrack']]],
  ['AI and machine learning', 'PyTorch, TensorFlow, Keras, clustering, variational autoencoders', [['Music clustering', 'music'], ['Thesis', 'thesis']]],
  ['Deep learning and vision', 'CNNs, Vision Transformer, DenseNet, ensembles, OpenCV', [['MangoVision', 'mangovision'], ['TravelEase', 'travelease']]],
  ['Research and data', 'Field data collection, image preprocessing, model comparison, open dataset release', [['Dataset', 'dataset'], ['Thesis', 'thesis']]],
  ['Tools and platforms', 'Git, GitHub, Docker, Vercel, Render, PythonAnywhere, Microsoft Office', [['TravelEase', 'travelease'], ['FinTrack', 'fintrack']]],
];

export const projects = [
  {
    id: 'mangovision', title: 'MangoVision', year: '2026', kind: 'Applied AI web platform',
    problem: 'Telling mango varieties and flavour apart before harvest otherwise depends on expert eyes or laboratory analysis.',
    solution: 'A web application that serves my thesis model, so a leaf image returns a variety and a sweet or sour prediction.',
    role: 'Developed and deployed the full-stack application and its model inference API.',
    challenge: 'Carrying a three-backbone research ensemble out of experiments and into a service that answers in real time.',
    result: 'Live on Vercel. The underlying model reached 97.57% multiclass and 99.00% binary accuracy in thesis experiments.',
    stack: ['PyTorch', 'OpenCV', 'React', 'Node.js'],
    flow: ['Leaf photo', 'Inference API', 'Triensemble model', 'Variety and flavour'],
    links: [['Live demo', 'https://mango-research.vercel.app/'], ['Read the research', '#thesis'], ['Dataset on Zenodo', 'https://zenodo.org/records/20390925']],
  },
  {
    id: 'travelease', title: 'TravelEase', year: '2026', kind: 'Tourism platform with image search',
    problem: 'A traveller may have a photo of a place in Bangladesh and no idea what it is called.',
    solution: 'Upload the photo: a vision model names the destination and the app shows matching tour packages.',
    role: 'Trained the 52-class recognition model and connected its inference endpoints to the React frontend.',
    challenge: 'Distinguishing 52 destinations from casual user photos, then turning a label into something bookable.',
    result: '52 destination classes. Live on Vercel, with its backend hosted on Render.',
    stack: ['PyTorch', 'React', 'Redux', 'Leaflet', 'Node.js', 'Express.js'],
    flow: ['User photo', 'Express API', '52-class model', 'Tour packages'],
    links: [['Live demo', 'https://travelease-frontend-puce.vercel.app/'], ['Frontend code', 'https://github.com/SHA-fayet/travelease_frontend']],
  },
  {
    id: 'jms', title: 'JMS-Karagar', year: '2025', kind: 'Jail management system',
    problem: 'Inmate records, cells, transfers and visits are connected, and errors between them matter.',
    solution: 'A Flask and MySQL application covering inmates, cells, transfer history, visit requests, punishments, work assignments and alerts.',
    role: 'Built the application: route modules, relational schema, templates and session-based access.',
    challenge: 'Separating what admins, jailers and the public can do, including a public visit-request form that feeds a staff approval queue.',
    result: '13-table MySQL schema, admin and jailer roles, and hashed password checks.',
    stack: ['Flask', 'MySQL', 'Bootstrap', 'Chart.js'],
    flow: ['Visit request', 'Staff approval', 'Visitor log', 'Inmate record'],
    links: [['View code', 'https://github.com/SHA-fayet/Jail_Management_System']],
  },
  {
    id: 'fintrack', title: 'FinTrack', year: '2023', kind: 'Personal finance platform',
    problem: 'Tracking spending by hand makes it hard to see where a monthly budget goes.',
    solution: 'A multi-user web app with expense tracking, budget categories, chart dashboards and monthly summaries.',
    role: 'Built and deployed the full stack, including the database design and authentication.',
    challenge: 'Keeping each user’s financial data separate, with bcrypt-hashed sign-in and role-based access.',
    result: 'Delivered in a 4-week cycle and hosted on PythonAnywhere, with a normalised schema of 6+ tables.',
    stack: ['Flask', 'MySQL', 'JavaScript', 'Bootstrap'],
    flow: ['Expense entry', 'Flask app', 'MySQL', 'Monthly summary'],
    links: [],
  },
];

export const moreProjects = [
  ['Ronokhetro', 'A 3D tank arena with enemy waves, boss fights and upgrades. Team project.', 'Python, PyOpenGL', 'https://github.com/SHA-fayet/Ronokhetro-Battle-Ground', 'ronokhetro'],
  ['Music genre clustering', 'Hybrid Beta-VAE over audio spectrograms and lyric embeddings. Neural networks coursework.', 'Python, PyTorch', 'https://github.com/SHA-fayet/Music-Genre-Clustering-VAE', 'music'],
  ['OpenGL games', 'A collection of 2D and 3D games, including a maze explorer and cricket.', 'Python, PyOpenGL', 'https://github.com/SHA-fayet/OpenGL-Games', 'games'],
  ['Virtual ATM', 'PIN check with three-attempt lockout, withdrawal, deposit and balance.', '8086 Assembly', '', 'atm'],
  ['Blood donation system', 'Donor tracking and data management with role-based access.', 'Laravel, MySQL', '', 'blood'],
  ['Hardware builds', 'Water level indicator, micro climate predictor and a line-following, obstacle-avoiding robot.', 'Sensors, Arduino', '', 'hardware'],
];

export const varieties = ['Aamrupali','Asshina','BananaMango','Barifor','BaroMashi','BlackStone','Dudhkumor','Fazli','Guti','Haribhanga','Himsagar','Jalibandha','Kachamitha','Kathimon','Khirshapat','Lokna','Misridomdom','Nagra','Patra','Shendri','Shurjodim','Surmafajli','Totapuri'];

export const timeline = [
  ['May 2026', 'Open dataset published', 'Zenodo', 'Co-author and data collector of a dual-labelled mango leaf image dataset.'],
  ['2025 – 2026', 'Undergraduate thesis research', 'BRAC University', 'Computer Vision Framework for Early-Stage Mango Quality Prediction and Classification. Supervised by Dr. Chowdhury Mofizur Rahman.'],
  ['2022 – 2026', 'BSc in Computer Science and Engineering', 'BRAC University, Dhaka', 'Graduated with Distinction.'],
  ['2020', 'Higher Secondary Certificate', 'Notre Dame College, Dhaka', 'GPA 5.00 out of 5.00 (Golden A+). National Government Scholarship.'],
  ['2018', 'Secondary School Certificate', 'Chattogram Collegiate School', 'GPA 5.00 out of 5.00 (Golden A+). National Government Scholarship.'],
];

export const achievements = [
  ['Graduated with Distinction', 'BSc in CSE, BRAC University, 2026'],
  ['National Government Scholarship, twice', 'Ministry of Education, Bangladesh, for SSC and HSC results'],
  ['Golden A+ in SSC and HSC', 'GPA 5.00 out of 5.00 in both'],
  ['Public research dataset', 'Released on Zenodo under CC BY 4.0'],
];
