const navLinks = [
  {
    name: "Work",
    link: "#work",
  },
  {
    name: "Experience",
    link: "#experience",
  },
  {
    name: "Skills",
    link: "#skills",
  },
  
];

const words = [
  { text: "Ideas", imgPath: "/images/ideas.svg" },
  { text: "Concepts", imgPath: "/images/concepts.svg" },
  { text: "Designs", imgPath: "/images/designs.svg" },
  { text: "Code", imgPath: "/images/code.svg" },
  { text: "Ideas", imgPath: "/images/ideas.svg" },
  { text: "Concepts", imgPath: "/images/concepts.svg" },
  { text: "Designs", imgPath: "/images/designs.svg" },
  { text: "Code", imgPath: "/images/code.svg" },
];

const counterItems = [
  { value: 3, suffix: "+", label: "Months of Internship Experience" },
  { value: 3, suffix: "+", label: "Full-Stack Projects Completed" },
  { value: 10, suffix: "+", label: "Frontend Interfaces Developed" },
  { value: 100, suffix: "%", label: "Passion for Clean UI & Code" },
];




const abilities = [
  {
    imgPath: "/images/seo.png",
    title: "Quality Focus",
    desc: "Delivering high-quality results while maintaining attention to every detail.",
  },
  {
    imgPath: "/images/chat.png",
    title: "Reliable Communication",
    desc: "Keeping you updated at every step to ensure transparency and clarity.",
  },
  {
    imgPath: "/images/time.png",
    title: "On-Time Delivery",
    desc: "Making sure projects are completed on schedule, with quality & attention to detail.",
  },
];

const techStackImgs = [
  {
    name: "HTML",
    imgPath: "/images/logos/html5.png",
  },
  {
    name: "CSS",
    imgPath: "/images/logos/css3.png",
  },
  {
    name: "Tailwind CSS",
    imgPath: "/images/logos/tailwind.png",
  },
  {
    name: "JavaScript",
    imgPath: "/images/logos/js5.png",
  },
  {
    name: "ReactJs",
    imgPath: "/images/logos/react.png",
  },
  {
    name: "NodeJs",
    imgPath: "/images/logos/node.png",
  },
  {
    name: "ExpressJs",
    imgPath: "/images/logos/expressjs.png",
  },
  {
    name: "MongoDb",
    imgPath: "/images/logos/database-storage.png",
  },
  {
    name: "SQL",
    imgPath: "/images/logos/database.png",
  },
  {
    name: "Git & Github",
    imgPath: "/images/logos/git.svg",
  },
];

const techStackIcons = [
  {
    name: "React Developer",
    modelPath: "/models/react_logo-transformed.glb",
    scale: 1,
    rotation: [0, 0, 0],
  },
  {
    name: "Python Developer",
    modelPath: "/models/python-transformed.glb",
    scale: 0.8,
    rotation: [0, 0, 0],
  },
  {
    name: "Backend Developer",
    modelPath: "/models/node-transformed.glb",
    scale: 5,
    rotation: [0, -Math.PI / 2, 0],
  },
  {
    name: "Interactive Developer",
    modelPath: "/models/three.js-transformed.glb",
    scale: 0.05,
    rotation: [0, 0, 0],
  },
  {
    name: "Project Manager",
    modelPath: "/models/git-svg-transformed.glb",
    scale: 0.05,
    rotation: [0, -Math.PI / 4, 0],
  },
];

const expCards = [
  {
    review:
      "Learned how to build responsive, user-friendly interfaces, work with RESTful APIs, and follow best practices in modern frontend development using HTML, CSS, and JavaScript.",
    imgPath: "/images/exp1.png",
    logoPath: "/images/one.png",
    title: "Frontend Intern – Softvyom Consulting Services Pvt. Ltd.",
    date: "January 2025 – April 2025",
    responsibilities: [
      "Developed and maintained responsive front-end interfaces for a JSP-based web application.",
      "Collaborated with backend developers to integrate RESTful APIs and enhance user experience.",
      "Implemented reusable UI components using HTML, CSS, and JavaScript following best practices.",
    ],
  },
  {
    review:
      "Gained practical experience in full-stack development with the MERN stack and learned how to integrate AI using OpenAI API for intelligent content generation.",
    imgPath: "/images/exp2.png",
    logoPath: "/images/two.png",
    title: "AI Resume Builder – Personal Project",
    date: "October 2 – October 26, 2025",
    responsibilities: [
      "Developed a MERN-based web app allowing users to create, edit, and download resumes.",
      "Integrated OpenAI API for AI-powered resume content generation and enhancement.",
      "Used Redux for state management and TailwindCSS for responsive UI design.",
    ],
  },
  {
    review:
      "Learned how to implement real-time collaboration using Socket.io and PeerJS, manage live data synchronization, and build scalable full-stack web applications.",
    imgPath: "/images/exp3.png",
    logoPath: "/images/three.png",
    title: "Real-Time Code Editor – Personal Project",
    date: "August 2025",
    responsibilities: [
      "Built a collaborative real-time code editor using React, Express, and Socket.io.",
      "Integrated PeerJS for live video calling and JDoodle API for code execution in multiple languages.",
      "Implemented live chat, room creation, and peer-to-peer connectivity features.",
    ],
  },
];



const expLogos = [
  {
    name: "logo1",
    imgPath: "/images/one.png",
  },
  {
    name: "logo2",
    imgPath: "/images/two.png",
  },
  {
    name: "logo3",
    imgPath: "/images/three.png",
  },
];



const socialImgs = [
  {
    name: "github",
    url: "https://github.com/Tusshar172004",
    imgPath: "/images/git4.png",
  },
  {
    name: "instagram",
    url: "https://www.instagram.com/tusshar__patil_/",
    imgPath: "/images/insta.png",
  },
  {
    name: "linkedin",
    url: "https://www.linkedin.com/in/tushar-patil-a51448227/",
    imgPath: "/images/linkedin.png",
  },
];

export {
  words,
  abilities,
  counterItems,
  expCards,
  expLogos,
  socialImgs,
  techStackIcons,
  techStackImgs,
  navLinks,
};
