/* Change this file to get your personal Portfolio */

// To change portfolio colors globally go to the  _globalColor.scss file

import emoji from "react-easy-emoji";
import splashAnimation from "./assets/lottie/splashAnimation"; // Rename to your file name for custom animation

// Splash Screen

const splashScreen = {
  enabled: true, // set false to disable splash screen
  animation: splashAnimation,
  duration: 2000 // Set animation duration as per your animation
};

// Summary And Greeting Section

const illustration = {
  animated: true // Set to false to use static SVG
};

const greeting = {
  username: "Manish Kumar",
  title: "Hi all, I'm Manish",
  subTitle: emoji(
    "A passionate Full Stack Developer 🚀 skilled in building scalable web and mobile applications using React.js, React Native, Node.js, MongoDB, and Java."
  ),
  resumeLink: "true", // Set to empty to hide the button
  displayGreeting: true // Set false to hide this section, defaults to true
};

// Social Media Links

const socialMediaLinks = {
  github: "https://github.com/manish6248",
  linkedin: "https://www.linkedin.com/in/manish-kumar-407882246/",
  gmail: "manish.kr6248@gmail.com",
  // Instagram, Twitter and Kaggle are also supported in the links!
  // To customize icons and social links, tweak src/components/SocialMedia
  display: true // Set true to display this section, defaults to false
};

// Skills Section

const skillsSection = {
  title: "What I do",
  subTitle: "CRAZY FULL STACK DEVELOPER WHO WANTS TO EXPLORE EVERY TECH STACK",
  skills: [
    emoji(
      "⚡ Develop highly interactive Front end / User Interfaces for your web and mobile applications"
    ),
    emoji("⚡ Progressive Web Applications ( PWA ) in normal and SPA Stacks"),
    emoji(
      "⚡ Integration of third party services such as Cloudinary / AWS / MongoDB"
    )
  ],

  /* Make Sure to include correct Font Awesome Classname to view your icon
https://fontawesome.com/icons?d=gallery */

  softwareSkills: [
    {
      skillName: "html-5",
      fontAwesomeClassname: "fab fa-html5"
    },
    {
      skillName: "css3",
      fontAwesomeClassname: "fab fa-css3-alt"
    },
    {
      skillName: "JavaScript",
      fontAwesomeClassname: "fab fa-js"
    },
    {
      skillName: "TypeScript",
      fontAwesomeClassname: "fab fa-js"
    },
    {
      skillName: "reactjs",
      fontAwesomeClassname: "fab fa-react"
    },
    {
      skillName: "nodejs",
      fontAwesomeClassname: "fab fa-node"
    },
    {
      skillName: "npm",
      fontAwesomeClassname: "fab fa-npm"
    },
    {
      skillName: "sql-database",
      fontAwesomeClassname: "fas fa-database"
    },
    {
      skillName: "aws",
      fontAwesomeClassname: "fab fa-aws"
    },
    {
      skillName: "java",
      fontAwesomeClassname: "fab fa-java"
    },
    {
      skillName: "git",
      fontAwesomeClassname: "fab fa-git"
    }
  ],
  display: true // Set false to hide this section, defaults to true
};

// Education Section

const educationInfo = {
  display: true, // Set false to hide this section, defaults to true
  schools: [
    {
      schoolName: "IILM University",
      logo: "/IILMunivertisyt.png",
      subHeader: "Bachelor of Technology in Computer Science",
      duration: "Expected June 2026",
      desc: "Currently pursuing B.Tech in CSE, focusing on software development and emerging technologies.",
      descBullets: [
        "Specializing in Full Stack Development",
        "Exploring Blockchain and Web3 technologies"
      ]
    }
  ]
};

// Your top 3 proficient stacks/tech experience

const techStack = {
  viewSkillBars: true, //Set it to true to show Proficiency Section
  experience: [
    {
      Stack: "Frontend/Design", //Insert stack or technology you have experience in
      progressPercentage: "90%" //Insert relative proficiency in percentage
    },
    {
      Stack: "Backend",
      progressPercentage: "85%"
    },
    {
      Stack: "Mobile Development",
      progressPercentage: "80%"
    }
  ],
  displayCodersrank: false // Set true to display codersrank badges section need to changes your username in src/containers/skillProgress/skillProgress.js:17:62, defaults to false
};

// Work experience section

const workExperiences = {
  display: true, //Set it to true to show workExperiences Section
  experience: [
    {
      role: "Frontend Developer",
      company: "NAMIFYX",
      companylogo: "/namifyxlogo.png",
      date: "June 2025 – Present",
      desc: "Designed and developed a multilingual website (6+ languages) with 40+ pages, incorporating 3D elements to enhance UI/UX.",
      descBullets: [
        "Resulted in a 15% increase in user interaction",
        "Built and integrated RESTful APIs for Nibance Coin website",
        "Collaborated with cross-functional teams using Agile methodologies"
      ],
      letterLink: "" // Add link to your offer or experience letter here
    },
    {
      role: "Full Stack Developer Intern",
      company: "REZEN",
      companylogo: "/rezenlog.png",
      date: "April 2025 – May 2025",
      desc: "Developed a responsive mental wellness platform using React.js and Tailwind CSS.",
      descBullets: [
        "Reduced page load times by 25%",
        "Enhanced user-facing features, improving engagement metrics by 18%"
      ],
      letterLink: "" // Add link to your offer or experience letter here
    },
    {
      role: "Full Stack Developer Intern",
      company: "SNJL",
      companylogo: "/snjl.png",
      date: "January 2025 – March 2025",
      desc: "Developed a Freelancers App using React Native, Node.js, MongoDB, and Cloudinary.",
      descBullets: [
        "Supporting 100+ freelancers in project management",
        "Contributed to Agile sprints, achieving 95% sprint goal completion"
      ],
      letterLink: "" // Add link to your offer or experience letter here
    },
    {
      role: "MERN Stack Developer Intern",
      company: "Treleva Technologies",
      companylogo: "/trelevalog.png",
      date: "April 2024 – November 2024",
      desc: "Built responsive web interfaces with React.js, Tailwind CSS, and Material UI.",
      descBullets: [
        "Increasing user retention by 15% for a SaaS platform",
        "Optimized frontend components for better performance"
      ],
      letterLink: "" // Add link to your offer or experience letter here
    }
  ]
};

/* Your Open Source Section to View Your Github Pinned Projects
To know how to get github key look at readme.md */

const openSource = {
  showGithubProfile: "false", // Set true or false to show Contact profile using Github, defaults to true
  display: false // Set false to hide this section, defaults to true
};

// Some big projects you have worked on

const bigProjects = {
  title: "Projects",
  subtitle: "SOME OF THE PROJECTS I HAVE WORKED ON",
  projects: [
    {
      image: "/nibacnefze.png",
      projectName: "Nibance IT Services & Solutions",
      projectDesc: "A leading IT solutions company in the UAE, delivering secure, scalable, and business-driven technology services for startups, SMEs, and enterprises.",
      footerLink: [
        {
          name: "Visit Website",
          url: "https://www.nibancefze.com/"
        }
      ]
    },
    {
      image: "/namifyx.png",
      projectName: "Namifyx",
      projectDesc: "Global IT services company delivering software development, blockchain, cloud, cybersecurity, and digital solutions for startups and enterprises worldwide.",
      footerLink: [
        {
          name: "Visit Website",
          url: "https://www.namifyx.com/"
        }
      ]
    },
    {
      image: "/rezen.png",
      projectName: "ReZen",
      projectDesc: "Mental Wellness Built Daily. Keep Your Mind and Soul Healthy. Your journey to mental Clarity - where you finally feel understood & in control.",
      footerLink: [
        {
          name: "Visit Website",
          url: "https://www.rezen.in/"
        }
      ]
    },
    {
      image: "/hashtroglobal.png",
      projectName: "Hashtro Global",
      projectDesc: "We offer tailored import/export services, logistics, and global business consulting, enabling businesses to expand across borders with ease and compliance.",
      footerLink: [
        {
          name: "Visit Website",
          url: "https://hashtroglobal.com/"
        }
      ]
    },
    {
      image: "/mzphamred.png",
      projectName: "MZ Pharmed",
      projectDesc: "A visionary healthcare company market leader for Consumables, Pharmaceuticals and Over-the-counter medicine (OTC) brands.",
      footerLink: [
        {
          name: "Visit Website",
          url: "https://mzpharmed.com/"
        }
      ]
    },
    {
      image: "/freshfoundation.png",
      projectName: "Fresh Foundation India",
      projectDesc: "Non-profit organization committed to uplifting marginalized and underserved communities across Bihar. Initiatives focus on healthcare, skill development, mental health rehabilitation, and de-addiction awareness.",
      footerLink: [
        {
          name: "Visit Website",
          url: "https://freshfoundationindia.com/"
        }
      ]
    },
    {
      image: "/pastesh.png",
      projectName: "Paste.sh",
      projectDesc: "Secure, ephemeral text sharing for developers. Zero logs, total control.",
      footerLink: [
        {
          name: "Visit Website",
          url: "https://pastebin-production-5f49.up.railway.app/"
        }
      ]
    }
  ],
  display: true // Set false to hide this section, defaults to true
};

// Achievement Section
// Include certificates, talks etc

const achievementSection = {
  title: emoji("Achievements And Certifications 🏆 "),
  subtitle:
    "Achievements, Certifications, Award Letters and Some Cool Stuff that I have done !",

  achievementsCards: [
    {
      title: "2nd Place in Code for Good Hackathon",
      subtitle:
        "Secured 2nd place in Code for Good Hackathon (February 2025) for developing a blockchain-based web application.",
      image: require("./assets/images/codeInLogo.webp"),
      imageAlt: "Hackathon Award",
      footerLink: [
        {
          name: "View Achievement",
          url: ""
        }
      ]
    },
    {
      title: "Java Programming Fundamentals",
      subtitle: "Certified in Java Programming Fundamentals by Springboard (November 2023).",
      image: "/java.png",
      imageAlt: "Java Certification",
      footerLink: [
        {
          name: "Certification",
          url: ""
        }
      ]
    },
    {
      title: "C Programming Basics",
      subtitle: "Certified in C Programming Basics (February 2023).",
      image: "/cprograming.png",
      imageAlt: "C Certification",
      footerLink: [
        {
          name: "Certification",
          url: ""
        }
      ]
    }
  ],
  display: true // Set false to hide this section, defaults to true
};

// Blogs Section

const blogSection = {
  title: "Blogs",
  subtitle:
    "With Love for Developing cool stuff, I love to write and teach others what I have learnt.",
  displayMediumBlogs: "false", // Set true to display fetched medium blogs instead of hardcoded ones
  blogs: [],
  display: false // Set false to hide this section, defaults to true
};

// Talks Sections

const talkSection = {
  title: "TALKS",
  subtitle: emoji(
    "I LOVE TO SHARE MY LIMITED KNOWLEDGE AND GET A SPEAKER BADGE 😅"
  ),

  talks: [],
  display: false // Set false to hide this section, defaults to true
};

// Podcast Section

const podcastSection = {
  title: emoji("Podcast 🎙️"),
  subtitle: "I LOVE TO TALK ABOUT MYSELF AND TECHNOLOGY",

  // Please Provide with Your Podcast embeded Link
  podcast: [],
  display: false // Set false to hide this section, defaults to true
};

// Resume Section
const resumeSection = {
  title: "Resume",
  subtitle: "Feel free to download my resume",

  // Please Provide with Your Podcast embeded Link
  display: true // Set false to hide this section, defaults to true
};

const contactInfo = {
  title: emoji("Contact Me ☎️"),
  subtitle:
    "Discuss a project or just want to say hi? My Inbox is open for all.",
  number: "+91-7739006104",
  email_address: "manish.kr6248@gmail.com"
};

// Twitter Section

const twitterDetails = {
  userName: "manishkumar", //Replace "twitter" with your twitter username without @
  display: false // Set true to display this section, defaults to false
};

const isHireable = true; // Set false if you are not looking for a job. Also isHireable will be display as Open for opportunities: Yes/No in the GitHub footer

export {
  illustration,
  greeting,
  socialMediaLinks,
  splashScreen,
  skillsSection,
  educationInfo,
  techStack,
  workExperiences,
  openSource,
  bigProjects,
  achievementSection,
  blogSection,
  talkSection,
  podcastSection,
  contactInfo,
  twitterDetails,
  isHireable,
  resumeSection
};
