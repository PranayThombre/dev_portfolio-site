import React from "react";
import {
    FiMapPin,
    FiCalendar,
    FiBookOpen,
    FiBriefcase,
    FiCheckCircle
} from "react-icons/fi";

import "./about.css";

const education = [
    {
        institute: "Ajeenkya D Y Patil School of Engineering",
        degree: "Bachelor of Engineering - Computer Engineering",
        duration: "Sep 2023 – June 2026",
        location: "Pune, India",
        score: "9.00 CGPA"
    },
    {
        institute: "Government Polytechnic College",
        degree: "Diploma in Computer Engineering",
        duration: "Dec 2020 – June 2023",
        location: "Ambad, India",
        score: "85.54%"
    }
];

const experience = [
    {
        role: "Cloud DevOps Intern",
        company: "Hisan Labs Private Limited",
        duration: "Aug 2026 – Present",
        location: "Pune, India",
        current: true,

        responsibilities: [
                "Gained hands-on experience in AWS cloud infrastructure, networking, IAM, and Infrastructure as Code using Terraform.",

    "Developed practical knowledge of end-to-end CI/CD pipelines, containerization, and application deployment using Jenkins, Docker, Kubernetes, and Helm.",

    "Learned industry-standard DevSecOps practices, including security scanning, infrastructure monitoring, troubleshooting, and automated software delivery."
        ],

        technologies: [
            "AWS",
            "Docker",
            "Kubernetes",
            "Terraform",
            "Jenkins",
            "Helm",
            "SonarQube",
            "Trivy",
            "GitHub",
            "Datadog"
        ]
    },

    {
        role: "Web Development Intern",
        company: "E-katta Innovators LLP",
        duration: "Jun 2022 – Aug 2022",
        location: "Chh. Sambhajinagar, India",
        current: false,

        responsibilities: [
            "Gained hands-on experience in frontend web development using HTML5, CSS3, Bootstrap 5, and JavaScript.",

    "Learned to transform Figma designs into responsive, user-friendly, and cross-device compatible web interfaces.",

    "Developed practical knowledge of frontend development best practices, UI implementation, and delivering development tasks within deadlines."
        ],

        technologies: [
            "HTML5",
            "CSS3",
            "JavaScript",
            "Bootstrap",
            "Figma"
        ]
    }
];

const About = () => {

    return (
        <section
            className="section-wrap section-block about-section"
            id="about"
        >

            {/* Section Heading */}

            <div className="section-heading reveal">
                <span className="eyebrow">
                     {"// ABOUT ME"}
                </span>

                <h2>
                    My journey so far<span className="about-dot">.</span>
                </h2>

                <p>
                    Computer Engineering graduate with knowledge of MERN Stack,
                    Cloud Computing and DevOps. Passionate about building
                    scalable applications, automating infrastructure and
                    implementing secure CI/CD pipelines.
                </p>
            </div>


            <div className="about-journey-grid">

                {/* EDUCATION SECTION */}

                <div className="about-column">

                    <div className="about-column-heading reveal">
                        <div className="about-heading-icon">
                            <FiBookOpen />
                        </div>

                        <div>
                            <span className="about-subtitle">
                                ACADEMIC BACKGROUND
                            </span>

                            <h3>Education</h3>
                        </div>
                    </div>

                    <div className="about-timeline">

                        {education.map((edu) => (

                            <article
                                className="glass-card about-card reveal"
                                key={edu.institute}
                            >

                                <div className="about-card-header">
                                    <span className="about-score">
                                        {edu.score}
                                    </span>
                                </div>

                                <h3>{edu.degree}</h3>

                                <p className="about-organization">
                                    {edu.institute}
                                </p>

                                <div className="about-meta">
                                    <span>
                                        <FiCalendar />
                                        {edu.duration}
                                    </span>

                                    <span>
                                        <FiMapPin />
                                        {edu.location}
                                    </span>
                                </div>

                            </article>

                        ))}

                    </div>

                </div>


                {/* EXPERIENCE SECTION */}

                <div className="about-column">

                    <div className="about-column-heading reveal">
                        <div className="about-heading-icon">
                            <FiBriefcase />
                        </div>

                        <div>
                            <span className="about-subtitle">
                                PROFESSIONAL JOURNEY
                            </span>

                            <h3>Work Experience</h3>
                        </div>
                    </div>

                    <div className="about-timeline">

                        {experience.map((exp) => (

                            <article
                                className="glass-card about-card experience-card reveal"
                                key={exp.company}
                            >

                                <div className="about-card-header">

                                    <span className="about-role-label">
                                        INTERNSHIP
                                    </span>

                                    {exp.current && (
                                        <span className="about-current">
                                            <i></i>
                                            Currently Working
                                        </span>
                                    )}

                                </div>

                                <h3>{exp.role}</h3>

                                <p className="about-organization">
                                    {exp.company}
                                </p>

                                <div className="about-meta">

                                    <span>
                                        <FiCalendar />
                                        {exp.duration}
                                    </span>

                                    <span>
                                        <FiMapPin />
                                        {exp.location}
                                    </span>

                                </div>


                                {/* Responsibilities */}

                                <ul className="about-responsibilities">

                                    {exp.responsibilities.map((item, index) => (

                                        <li key={index}>
                                            <FiCheckCircle />
                                            <span>{item}</span>
                                        </li>

                                    ))}

                                </ul>


                                {/* Technology Tags */}

                                <div className="about-technologies">

                                    {exp.technologies.map((tech) => (

                                        <span key={tech}>
                                            {tech}
                                        </span>

                                    ))}

                                </div>

                            </article>

                        ))}

                    </div>

                </div>

            </div>

        </section>
    );
};

export default About;