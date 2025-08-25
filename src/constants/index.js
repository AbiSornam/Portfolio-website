import { meta, shopify, starbucks, tesla } from "../assets/images";
import {
    car,
    contact,
    css,
    estate,
    express,
    git,
    github,
    html,
    javascript,
    linkedin,
    mongodb,
    motion,
    mui,
    nextjs,
    nodejs,
    pricewise,
    react,
    redux,
    sass,
    snapgram,
    summiz,
    tailwindcss,
    threads,
    typescript
} from "../assets/icons";

export const skills = [
    {
        imageUrl: css,
        name: "CSS",
        type: "Frontend",
    },
    {
        imageUrl: express,
        name: "Express",
        type: "Backend",
    },
    {
        imageUrl: git,
        name: "Git",
        type: "Version Control",
    },
    {
        imageUrl: github,
        name: "GitHub",
        type: "Version Control",
    },
    {
        imageUrl: html,
        name: "HTML",
        type: "Frontend",
    },
    {
        imageUrl: javascript,
        name: "JavaScript",
        type: "Frontend",
    },
    {
        imageUrl: mongodb,
        name: "MongoDB",
        type: "Database",
    },
    
    {
        imageUrl: nextjs,
        name: "Next.js",
        type: "Frontend",
    },
    {
        imageUrl: nodejs,
        name: "Node.js",
        type: "Backend",
    },
    {
        imageUrl: react,
        name: "React",
        type: "Frontend",
    },
    
    {
        imageUrl: tailwindcss,
        name: "Tailwind CSS",
        type: "Frontend",
    },
    
];

export const experiences = [
    {
        title: "Reducing Student Dropout Rates",
        company_name: "Full Stack Project",
        icon: starbucks,
        iconBg: "#accbe1",
        date: "March 2024 - September 2024",
        points: [
    "Designed and developed a digital education platform with virtual classrooms, smart logins, and personalized learning journeys for at-risk students.",
    "Built financial aid tracking dashboards and dropout analytics systems to enable early intervention and data-driven decision-making.",
    "Collaborated with teachers, parents, and NGOs to implement family engagement tools and streamline communication for student support.",
    "Utilized HTML, CSS, PHP, and MySQL to deliver a scalable, accessible platform aimed at reducing dropout rates and promoting educational equity.",
],

    },
    {
        title: "Mern Stack Chat App",
        company_name: "Mern-Stack Project",
        icon: tesla,
        iconBg: "#fbc3bc",
        date: "March 2025 - June 2025",
        points: [
    "Developed a real-time chat application backend using Node.js, Express.js, and MongoDB with JWT-based authentication.",
    "Implemented contact management, channel-based messaging, and REST API architecture powered by Stream Chat API.",
    "Integrated MongoDB with Mongoose for efficient data handling and environment-based configuration for secure deployment.",
    "Planned frontend with React and Tailwind CSS to deliver seamless user experience and scalable real-time communication.",
],

    },
    {
        title: "Digital Document Locker",
        company_name: "Mern Stack Project",
        icon: shopify,
        iconBg: "#b7e4c7",
        date: "Jan 2025 - March 2025",
        points: [
    "Developed a secure digital locker system using the MERN stack for storing and managing user documents online.",
    "Implemented authentication and authorization with JWT to ensure safe and role-based document access.",
    "Integrated MongoDB for structured storage of user metadata and document management with scalable architecture.",
    "Built responsive UI with React.js and Tailwind CSS, ensuring seamless cross-device accessibility and user experience.",
],
    },
    {
        title: "Portfolio Website",
        company_name: "React Js,Three Js,Tailwind Css",
        icon: meta,
        iconBg: "#a2d2ff",
        date: "Jan 2023 - Present",
        points: [
    "Developed and deployed a personal portfolio website using React.js, Three.js, and Tailwind CSS to showcase projects and skills.",
    "Implemented 3D interactive models and animations with Three.js to create an engaging user experience.",
    "Built a responsive, mobile-friendly design ensuring cross-browser compatibility and smooth navigation.",
    "Continuously optimized performance and updated content to maintain a professional and modern online presence.",
],
    },
];

export const socialLinks = [
    {
        name: 'Contact',
        iconUrl: contact,
        link: '/contact',
    },
    {
        name: 'GitHub',
        iconUrl: github,
        link: 'https://github.com/AbiSornam',
    },
    {
        name: 'LinkedIn',
        iconUrl: linkedin,
        link:'www.linkedin.com/in/abi-sornam-25b13b293',
    }
];

export const projects = [
    {
        iconUrl: pricewise,
        theme: 'btn-back-red',
        name: 'Reducing Student Dropout rates',
        description: 'Developed a web application that tracks and notifies users of price changes for products on Amazon, helping users find the best deals.',
        link: 'https://github.com/AbiSornam',
    },
    {
        iconUrl: threads,
        theme: 'btn-back-green',
        name: 'Mern Stack Chat App',
        description: 'Created a full-stack replica of the popular discussion platform "Threads," enabling users to post and engage in threaded conversations.',
        link: 'https://github.com/AbiSornam',
    },
    {
        iconUrl: car,
        theme: 'btn-back-blue',
        name: 'Digital document Locker',
        description: 'Designed and built a mobile app for finding and comparing cars on the market, streamlining the car-buying process.',
        link: 'https://github.com/AbiSornam',
    },
    {
        iconUrl: snapgram,
        theme: 'btn-back-pink',
        name: 'Full Stack Instagram Clone',
        description: 'Built a complete clone of Instagram, allowing users to share photos and connect with friends in a familiar social media environment.',
        link: 'https://github.com/AbiSornam',
    },
    {
        iconUrl: estate,
        theme: 'btn-back-black',
        name: 'Post Analyzer for content creators',
        description: 'Developed a web application for real estate listings, facilitating property searches and connecting buyers with sellers.',
        link: 'https://github.com/AbiSornam',
    },
    {
        iconUrl: summiz,
        theme: 'btn-back-yellow',
        name: 'Tracking websites response time',
        description: 'App that leverages AI to automatically generate concise & informative summaries from lengthy text content, or blogs.',
        link: 'https://github.com/AbiSornam',
    }
];