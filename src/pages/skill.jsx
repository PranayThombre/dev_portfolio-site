import React, { useState } from "react";

import {
    FiGrid,
    FiCloud,
    FiLayers,
    FiCode,
    FiTool,
    FiBookOpen,
    FiArrowUpRight,
    FiGithub,
    FiShield,
    FiServer,
    FiDatabase,
    FiTerminal,
    FiGitBranch,
    FiActivity,
    FiLock,
    FiGlobe
} from "react-icons/fi";

import {
    FaAws,
    FaDocker,
    FaJenkins,
    FaGitAlt,
    FaGithub,
    FaLinux,
    FaUbuntu,
    FaPython,
    FaReact,
    FaNodeJs,
    FaHtml5,
    FaCss3Alt,
    FaJs,
    FaBootstrap
} from "react-icons/fa";

import {
    SiKubernetes,
    SiTerraform,
    SiAnsible,
    SiHelm,
    SiNginx,
    SiPrometheus,
    SiGrafana,
    SiSonar,
    SiMongodb,
    SiMysql,
    SiPostgresql,
    SiExpress,
    SiFirebase,
    SiRedux,
    SiNextdotjs,
    SiTailwindcss,
    SiPostman,
    SiJira,
    SiFigma,
    SiVercel,
    SiNetlify,
    SiGithubactions,
    SiFlask
} from "react-icons/si";

import { VscVscode } from "react-icons/vsc";

import { PROFILE, skillGroups } from "../portfolioData";
import { SectionHeading, spotlight } from "../shared";

import "./skill.css";


// ==========================================
// TECHNOLOGY LOGOS AND COLORS
// ==========================================

const technologyIcons = {
    "AWS": [FaAws, "#ff9900"],
    "EC2": [FiServer, "#ff9900"],
    "S3": [FiDatabase, "#65a30d"],
    "VPC": [FiCloud, "#a78bfa"],
    "IAM": [FiShield, "#f87171"],
    "EKS": [SiKubernetes, "#ff9900"],
    "ECR": [FaDocker, "#ff9900"],
    "RDS": [FiDatabase, "#60a5fa"],
    "Lambda": [FaAws, "#ff9900"],
    "API Gateway": [FiServer, "#f472b6"],
    "DynamoDB": [FiDatabase, "#60a5fa"],
    "Route 53": [FiGlobe, "#a78bfa"],
    "CloudFront": [FiGlobe, "#a78bfa"],
    "Load Balancer": [FiGitBranch, "#a78bfa"],
    "EBS": [FiDatabase, "#84cc16"],
    "EFS": [FiDatabase, "#84cc16"],
    "SNS": [FiActivity, "#f472b6"],

    // Containers

    "Docker": [FaDocker, "#2496ed"],
    "Docker Compose": [FaDocker, "#2496ed"],
    "Kubernetes": [SiKubernetes, "#326ce5"],
    "Helm": [SiHelm, "#818cf8"],
    "NGINX": [SiNginx, "#009639"],
    "NGINX Ingress": [SiNginx, "#009639"],
    "ConfigMaps": [SiKubernetes, "#60a5fa"],
    "Secrets": [FiLock, "#a78bfa"],

    // Infrastructure Automation

    "Terraform": [SiTerraform, "#a78bfa"],
    "Terraform Modules": [SiTerraform, "#a78bfa"],
    "Terraform Workspaces": [SiTerraform, "#a78bfa"],
    "Remote State": [SiTerraform, "#a78bfa"],
    "Ansible": [SiAnsible, "var(--text)"],
    "Bash": [FiTerminal, "#4ade80"],
    "Python": [FaPython, "#eab308"],

    // CI/CD

    "Jenkins": [FaJenkins, "#f87171"],
    "Git": [FaGitAlt, "#f05032"],
    "GitHub": [FaGithub, "var(--text)"],
    "GitHub Actions": [SiGithubactions, "#2088ff"],
    "GitHub Webhooks": [FaGithub, "var(--text)"],
    "Jenkins Shared Libraries": [FaJenkins, "#f87171"],
    "CI/CD Pipelines": [FiGitBranch, "#a78bfa"],
    "Argo CD": [FiGitBranch, "#fb923c"],

    // Security

   
    "Trivy": [FiShield, "#38bdf8"],
    "OWASP Dependency-Check": [FiShield, "#a78bfa"],
    "Secrets Management": [FiLock, "#f472b6"],
    "Least Privilege IAM": [FiShield, "#f87171"],
    "Container Security": [FiShield, "#60a5fa"],

    // Monitoring

    "Prometheus": [SiPrometheus, "#e6522c"],
    "Grafana": [SiGrafana, "#f46800"],
    "CloudWatch": [FiActivity, "#f472b6"],
    "Datadog": [FiActivity, "#a78bfa"],

    // Frontend

    "HTML5": [FaHtml5, "#e34f26"],
    "CSS3": [FaCss3Alt, "#1572b6"],
    "JavaScript": [FaJs, "#eab308"],
    "React": [FaReact, "#22d3ee"],
    "Redux": [SiRedux, "#a78bfa"],
    "Next.js": [SiNextdotjs, "var(--text)"],
    "Tailwind CSS": [SiTailwindcss, "#06b6d4"],
    "Bootstrap": [FaBootstrap, "#a78bfa"],

    // Backend and Databases

    "Node.js": [FaNodeJs, "#65a30d"],
    "Express.js": [SiExpress, "var(--text)"],
    "MongoDB": [SiMongodb, "#47a248"],
    "MySQL": [SiMysql, "#4479a1"],
    "PostgreSQL": [SiPostgresql, "#60a5fa"],
    "SQL": [FiDatabase, "#38bdf8"],
    "Firebase": [SiFirebase, "#f59e0b"],
    "REST APIs": [FiServer, "#67e8f9"],
    "JWT": [FiLock, "#f472b6"],
    "Flask": [SiFlask, "var(--text)"],

    // Operating Systems and Tools

    "Linux": [FaLinux, "var(--text)"],
    "Ubuntu": [FaUbuntu, "#e95420"],
    "SSH": [FiTerminal, "#4ade80"],
    "VS Code": [VscVscode, "#007acc"],
    "Postman": [SiPostman, "#ff6c37"],
    "Jira": [SiJira, "#2684ff"],
    "Figma": [SiFigma, "#f24e1e"],
    "Vercel": [SiVercel, "var(--text)"],
    "Netlify": [SiNetlify, "#00c7b7"],

    // Azure

    "Microsoft Azure": [FiCloud, "#0078d4"],
    "Azure Blob Storage": [FiDatabase, "#0078d4"],
    "Microsoft Entra ID": [FiShield, "#38bdf8"]
};


// ==========================================
// SKILL CATEGORY FILTERS
// ==========================================

const filters = [
    { label: "All Skills", value: "All", icon: FiGrid },
    { label: "Cloud", value: "Cloud", icon: FiCloud },
    { label: "DevOps", value: "DevOps", icon: FiLayers },
    { label: "Development", value: "Development", icon: FiCode },
    { label: "Tools", value: "Tools", icon: FiTool },
    { label: "Foundations", value: "Foundations", icon: FiBookOpen }
];


// ==========================================
// INDIVIDUAL TECHNOLOGY CARD
// ==========================================

function SkillItem({ name, index }) {

    const [Icon, color] = technologyIcons[name] || [
        FiCode,
        "var(--purple)"
    ];

    return (
        <div
            className="technology-item"
            style={{
                "--tech-color": color,
                "--item-delay": `${Math.min(index, 10) * 25}ms`
            }}
        >
            <div className="technology-icon" aria-hidden="true">
                <Icon />
            </div>

            <span className="technology-name">
                {name}
            </span>
        </div>
    );
}


// ==========================================
// SKILL CATEGORY CARD
// ==========================================

function SkillCard({ group, index }) {

    return (
        <article
            className="skill-card spot premium-skill-card"
            style={{
                "--accent": group.accent,
                "--card-delay": `${Math.min(index, 6) * 70}ms`
            }}
            onMouseMove={spotlight}
        >

            {/* Card Header */}

            <div className="skill-card-header">

                <div className="skill-category-icon" aria-hidden="true">
                    {group.icon}
                </div>

                <div className="skill-card-info">

                    <span className="skill-category-label">
                        {group.category}
                    </span>

                    <h3>{group.title}</h3>

                </div>

                <span className="skill-card-count">
                    {String(group.skills.length).padStart(2, "0")}
                </span>

            </div>


            {/* Category Description */}

            <p className="skill-card-description">
                {group.description}
            </p>


            <div className="skill-card-divider"></div>


            {/* Technology Cards */}

            <div className="technology-grid">

                {group.skills.map((skill, i) => (
                    <SkillItem
                        key={skill}
                        name={skill}
                        index={i}
                    />
                ))}

            </div>


            {/* Card Footer */}

            <div className="skill-card-footer">

                <span>
                    <i></i>
                    {group.category === "Foundations"
                        ? "Foundational knowledge"
                        : "Technical toolkit"
                    }
                </span>

                <span>
                    {group.skills.length} technologies
                </span>

            </div>

        </article>
    );
}


// ==========================================
// MAIN SKILLS COMPONENT
// ==========================================

export default function Skills() {

    const [activeFilter, setActiveFilter] = useState("All");

    const totalSkills = new Set(
        skillGroups.flatMap((group) => group.skills)
    ).size;

    const filteredGroups =
        activeFilter === "All"
            ? skillGroups
            : skillGroups.filter(
                (group) => group.category === activeFilter
            );

    const filteredSkillCount = new Set(
        filteredGroups.flatMap((group) => group.skills)
    ).size;


    return (
        <section
            className="section-wrap section-block skills-section"
            id="skills"
        >

            <SectionHeading
                eyebrow="TECHNICAL TOOLKIT"
                title="My technical arsenal."
                text="From writing application code to automating cloud infrastructure, these are the technologies behind my projects, professional experience and continuous learning."
            />


            {/* Skills Overview */}

            <div className="skills-overview glass-card reveal">

                <div className="skills-overview-content">

                    <div className="skills-overview-icon">
                        <FiTerminal />
                    </div>

                    <div>
                        <span className="skills-overview-label">
                            BUILT TO DEVELOP. AUTOMATE. DEPLOY.
                        </span>

                        <h3>My technology stack</h3>

                        <p>
                            Cloud Engineering · DevOps · Full Stack
                        </p>
                    </div>

                </div>


                <div className="skills-overview-stats">

                    <div className="skills-overview-stat">
                        <strong>{totalSkills}</strong>
                        <span>Technical Skills</span>
                    </div>

                    <div className="skills-overview-stat">
                        <strong>
                            {String(skillGroups.length).padStart(2, "0")}
                        </strong>
                        <span>Skill Groups</span>
                    </div>

                </div>

            </div>


            {/* Interactive Filters */}

            <div className="skills-toolbar">

                <div
                    className="skill-filters"
                    role="group"
                    aria-label="Filter technical skills"
                >

                    {filters.map((filter) => {

                        const Icon = filter.icon;

                        return (
                            <button
                                type="button"
                                key={filter.value}
                                className={`skill-filter-button ${
                                    activeFilter === filter.value
                                        ? "filter-active"
                                        : ""
                                }`}
                                onClick={() =>
                                    setActiveFilter(filter.value)
                                }
                                aria-pressed={
                                    activeFilter === filter.value
                                }
                            >
                                <Icon />
                                {filter.label}
                            </button>
                        );
                    })}

                </div>

                <span
                    className="skills-result-count"
                    aria-live="polite"
                >
                    {filteredSkillCount} technologies
                </span>

            </div>


            {/* Skill Cards */}

            <div
                className="skill-groups premium-skill-groups"
                key={activeFilter}
            >

                {filteredGroups.map((group, i) => (
                    <SkillCard
                        key={group.title}
                        group={group}
                        index={i}
                    />
                ))}

            </div>


            {/* GitHub CTA */}

            <div className="skills-bottom-banner glass-card reveal">

                <div className="skills-banner-left">

                    <div className="skills-github-icon">
                        <FiGithub />
                    </div>

                    <div>

                        <h3>Beyond the technology stack.</h3>

                        <p>
                            Explore how I apply these technologies
                            in hands-on projects and automated
                            deployment workflows.
                        </p>

                    </div>

                </div>

                <a
                    className="button button-secondary"
                    href={PROFILE.github}
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    Explore GitHub <FiArrowUpRight />
                </a>

            </div>

        </section>
    );
}