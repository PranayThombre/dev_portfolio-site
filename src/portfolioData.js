import React from "react";
import { FiCode, FiBriefcase, FiCloud, FiLayers, FiServer, FiGitBranch, FiActivity, FiTerminal, FiZap, FiBookOpen } from "react-icons/fi";

// ==========================================
// PROFILE DATA
// ==========================================

export const PROFILE = {
    name: "Pranay Thombre",
    email: "pranaythombre.dev@gmail.com",
    github: "https://github.com/PranayThombre",
    linkedin: "https://www.linkedin.com/in/pranay-thombre-4a2595243/",
    resume: "/Pranay_Thombre_dev_resume.pdf",
};

export const TYPED_ROLES = [
    "Full Stack Developer",
    "Cloud & DevOps Engineer",
    "AWS + Kubernetes Builder",
    "Automation Enthusiast",
];

/// ==========================================
// PROJECT DATA
// ==========================================

export const projects = [

    // ==========================================
    // CLOUD & DEVOPS PROJECTS
    // ==========================================

    {
        title: "End-to-End Three-Tier Application on AWS EKS",
        category: "Cloud & DevOps",
        subtitle: "Cloud-Native Application Deployment",
        featured: true,
        accent: "#a78bfa",

        description: "An end-to-end cloud-native deployment project that automates infrastructure provisioning, containerization and application delivery on AWS EKS using Terraform and Jenkins CI/CD pipelines.",

        stack: [
            "AWS EKS",
            "Terraform",
            "Jenkins",
            "Docker",
            "Kubernetes",
            "Amazon ECR",
            "Helm",
            "MongoDB"
        ],

        workflow: [
            "GitHub",
            "Jenkins",
            "Docker & ECR",
            "AWS EKS"
        ],

        github: "https://github.com/PranayThombre/three_tier_application",

        icon: < FiCloud / > ,

        highlights: [
            "Provisioned AWS infrastructure and Jenkins server using Terraform.",

            "Implemented a three-tier architecture with React, Node.js and MongoDB.",

            "Automated application builds and Docker image creation using Jenkins pipelines.",

            "Stored container images in Amazon ECR and deployed applications on Amazon EKS.",

            "Configured Kubernetes Deployments, Services and AWS Load Balancer Controller.",

            "Explored Helm, Argo CD, Prometheus and Grafana for deployment management and observability."
        ]
    },

    {
        title: "AWS Serverless Student Management System",
        category: "Cloud & DevOps",
        subtitle: "Event-Driven Serverless Architecture",
        featured: true,
        accent: "#f59e0b",

        description: "A serverless web application for managing student records using AWS managed services. The application integrates S3 static website hosting, API Gateway, Lambda and DynamoDB without maintaining traditional application servers.",

        stack: [
            "AWS Lambda",
            "API Gateway",
            "DynamoDB",
            "Amazon S3",
            "IAM",
            "JavaScript"
        ],

        workflow: [
            "Amazon S3",
            "API Gateway",
            "Lambda",
            "DynamoDB"
        ],

        github: "https://github.com/PranayThombre/aws-serverless-student-management-system",

        icon: < FiServer / > ,

        highlights: [
            "Hosted the frontend using Amazon S3 static website hosting.",

            "Created REST API endpoints using Amazon API Gateway.",

            "Implemented GET and POST operations through AWS Lambda functions.",

            "Stored and retrieved student records using Amazon DynamoDB.",

            "Configured IAM permissions and CORS for service integration.",

            "Implemented serverless application architecture without provisioning EC2 instances."
        ]
    },

    {
        title: "Multi-Environment Infrastructure Automation",
        category: "Cloud & DevOps",
        subtitle: "Infrastructure as Code",
        featured: true,
        accent: "#c084fc",

        description: "An automated infrastructure provisioning and configuration management solution for development, staging and production environments using Terraform, Ansible and AWS EC2.",

        stack: [
            "Terraform",
            "Ansible",
            "AWS EC2",
            "Python",
            "Bash",
            "NGINX",
            "Linux"
        ],

        workflow: [
            "Terraform",
            "AWS EC2",
            "Ansible",
            "NGINX"
        ],

        github: "https://github.com/PranayThombre/multistage_terra_ansible",

        icon: < FiGitBranch / > ,

        highlights: [
            "Automated AWS EC2 infrastructure provisioning using Terraform.",

            "Created separate development, staging and production environments.",

            "Generated dynamic Ansible inventory using Python and Terraform outputs.",

            "Automated server configuration and NGINX installation using Ansible playbooks.",

            "Deployed environment-specific web applications through a Bash automation script.",

            "Integrated infrastructure provisioning and configuration management into a repeatable workflow."
        ]
    },

    {
        title: "DevSecOps CI/CD Pipeline Using Jenkins",
        category: "Cloud & DevOps",
        subtitle: "Secure Software Delivery",
        featured: true,
        accent: "#f472b6",

        description: "A security-focused CI/CD pipeline that integrates automated code quality analysis, dependency scanning, application testing, Docker image vulnerability scanning and deployment into a single Jenkins workflow.",

        stack: [
            "Jenkins",
            "SonarQube",
            "OWASP Dependency-Check",
            "Trivy",
            "Docker",
            "Docker Compose",
            "GitHub",
            "Node.js"
        ],

        workflow: [
            "GitHub",
            "Jenkins",
            "Security Scan",
            "Deploy"
        ],

        github: "https://github.com/PranayThombre/devsecops_using_jenkins",

        icon: < FiZap / > ,

        highlights: [
            "Implemented declarative Jenkins pipelines for automated software delivery.",

            "Integrated SonarQube static code analysis and quality gates.",

            "Performed dependency vulnerability scanning using OWASP Dependency-Check.",

            "Automated application testing using Mocha during Docker image builds.",

            "Integrated Trivy for container image vulnerability scanning.",

            "Automated application deployment using Docker Compose.",

            "Applied shift-left security practices by integrating security checks throughout CI/CD."
        ]
    },

    {
        title: "Kubernetes Monitoring & Observability",
        category: "Cloud & DevOps",
        subtitle: "Microservices & Infrastructure Monitoring",
        featured: false,
        accent: "#fb923c",

        description: "A microservices-based voting application deployed on a Kind Kubernetes cluster hosted on AWS EC2, with Prometheus for metrics collection and Grafana dashboards for monitoring and visualization.",

        stack: [
            "Kubernetes",
            "Kind",
            "AWS EC2",
            "Docker",
            "Prometheus",
            "Grafana",
            "Redis",
            "PostgreSQL"
        ],

        workflow: [
            "AWS EC2",
            "Kubernetes",
            "Prometheus",
            "Grafana"
        ],

        github: "https://github.com/PranayThombre/kubernet_prometheus_grafana",

        icon: < FiActivity / > ,

        highlights: [
            "Created a Kind Kubernetes cluster on an AWS EC2 Ubuntu instance.",

            "Deployed a microservices-based voting application using Kubernetes manifests.",

            "Managed communication between application services and databases.",

            "Configured Prometheus for metrics collection.",

            "Integrated Grafana dashboards to visualize collected metrics.",

            "Practiced Kubernetes administration and application troubleshooting."
        ]
    },

    {
        title: "Automated Linux System Monitoring",
        category: "Cloud & DevOps",
        subtitle: "Linux Administration & Automation",
        featured: false,
        accent: "#4ade80",

        description: "An automated Linux server monitoring solution that tracks CPU, memory, disk usage, uptime and running processes, generates threshold-based alerts and manages system logs using Bash, Cron and Logrotate.",

        stack: [
            "Linux",
            "Bash",
            "Cron",
            "Logrotate",
            "AWS EC2",
            "Ubuntu"
        ],

        workflow: [
            "Linux Server",
            "Bash Script",
            "Cron",
            "Logs & Alerts"
        ],

        github: "https://github.com/PranayThombre/automated-linux-system-monitoring",

        icon: < FiTerminal / > ,

        highlights: [
            "Automated CPU, memory, disk and system uptime monitoring.",

            "Implemented threshold-based resource utilization alerts.",

            "Identified resource-intensive processes and collected system errors.",

            "Scheduled automated monitoring every five minutes using Cron.",

            "Configured Logrotate to manage monitoring log files.",

            "Implemented and tested monitoring scripts in an AWS EC2 Linux environment."
        ]
    },


    // ==========================================
    // FULL STACK & WEB DEVELOPMENT PROJECTS
    // ==========================================

    {
        title: "SkillYatra – EdTech Platform",
        category: "Full Stack",
        subtitle: "Online Learning & Course Management",
        featured: true,
        accent: "#22d3ee",

        description: "A complete MERN-stack educational platform connecting students and instructors through online courses, secure authentication, integrated payments, course progress tracking and dedicated user dashboards.",

        stack: [
            "React",
            "Node.js",
            "Express.js",
            "MongoDB",
            "Redux Toolkit",
            "Razorpay",
            "Cloudinary",
            "JWT",
            "Tailwind CSS"
        ],

        workflow: [
            "React",
            "Express API",
            "MongoDB"
        ],

        github: "https://github.com/PranayThombre/Skillyatra-an-edtech-website",

        live: "https://skillyatra-an-edtech-website.vercel.app/",

        icon: < FiBookOpen / > ,

        highlights: [
            "Developed separate student and instructor dashboards.",

            "Implemented JWT authentication and OTP-based email verification.",

            "Integrated Razorpay for course purchases and payment processing.",

            "Managed course videos and media using Cloudinary.",

            "Implemented course creation, enrollment, progress tracking, ratings and reviews.",

            "Used Redux Toolkit for centralized application state management.",

            "Built REST APIs using Node.js, Express.js and MongoDB."
        ]
    },

    {
        title: "JobMitra – Recruitment Platform",
        category: "Full Stack",
        subtitle: "Job Search & Recruitment Management",
        featured: true,
        accent: "#818cf8",

        description: "A full-stack recruitment platform connecting job seekers and recruiters, featuring company registration, job publishing, resume uploads, job applications and application status management through role-based workflows.",

        stack: [
            "React",
            "Node.js",
            "Express.js",
            "MongoDB",
            "JWT",
            "Cloudinary",
            "bcrypt",
            "Tailwind CSS"
        ],

        workflow: [
            "React",
            "REST API",
            "MongoDB"
        ],

        github: "https://github.com/PranayThombre/Job-Portel",

        live: "https://job-portel-one.vercel.app/",

        icon: < FiBriefcase / > ,

        highlights: [
            "Implemented separate workflows for job seekers and recruiters.",

            "Developed company registration and job publishing functionality.",

            "Implemented job application and application status management.",

            "Integrated resume and profile file uploads using Cloudinary.",

            "Implemented JWT authentication and bcrypt password hashing.",

            "Created protected REST API endpoints and database relationships."
        ]
    },

    {
        title: "React Shopping Cart",
        category: "Full Stack",
        subtitle: "Frontend & State Management",
        featured: false,
        accent: "#4ade80",

        description: "An interactive React shopping application that retrieves products through a REST API and implements centralized shopping cart management using Redux Toolkit and reusable React components.",

        stack: [
            "React",
            "Redux Toolkit",
            "React Router",
            "JavaScript",
            "REST API",
            "CSS3"
        ],

        workflow: [
            "Product API",
            "React",
            "Redux Store"
        ],

        github: "https://github.com/PranayThombre/reactShopingApp",

        icon: < FiLayers / > ,

        highlights: [
            "Integrated Fake Store API to retrieve and display products.",

            "Implemented add-to-cart and remove-from-cart functionality.",

            "Managed shopping cart state using Redux Toolkit.",

            "Created reusable components and separate shopping and cart pages.",

            "Implemented loading indicators and empty-state handling."
        ]
    },

    {
        title: "Random GIF Generator",
        category: "Full Stack",
        subtitle: "API Integration & Custom React Hooks",
        featured: false,
        accent: "#f472b6",

        description: "An interactive React application that generates random and keyword-based GIFs using the GIPHY API, with reusable custom hooks for data fetching and application state management.",

        stack: [
            "React",
            "JavaScript",
            "Axios",
            "GIPHY API",
            "Custom Hooks"
        ],

        workflow: [
            "React UI",
            "Axios",
            "GIPHY API"
        ],

        github: "https://github.com/PranayThombre/Random-gifs-generator",

        icon: < FiZap / > ,

        highlights: [
            "Integrated the GIPHY API for random GIF generation.",

            "Implemented keyword-based GIF discovery.",

            "Created a reusable useGif custom React hook.",

            "Managed asynchronous API requests using Axios.",

            "Implemented loading indicators during GIF retrieval."
        ]
    },

    {
        title: "Dynamic Blog Website",
        category: "Full Stack",
        subtitle: "API-Driven React Application",
        featured: false,
        accent: "#a78bfa",

        description: "A dynamic React blog application that retrieves articles from a remote API, displays structured blog content and implements pagination and centralized state management using the React Context API.",

        stack: [
            "React",
            "Context API",
            "JavaScript",
            "REST API",
            "CSS3"
        ],

        workflow: [
            "Blog API",
            "Context API",
            "React UI"
        ],

        github: "https://github.com/PranayThombre/simpleBlogSite",

        icon: < FiCode / > ,

        highlights: [
            "Retrieved blog posts dynamically using REST API requests.",

            "Implemented pagination for browsing multiple pages of articles.",

            "Managed global application state using React Context API.",

            "Created reusable blog cards displaying authors, dates and categories.",

            "Handled loading states and unsuccessful API requests."
        ]
    }
];

// ==========================================
// SKILLS DATA
// ==========================================

// ==========================================
// SKILLS DATA
// ==========================================

export const skillGroups = [{
        title: "Cloud Computing & AWS",
        category: "Cloud",
        icon: < FiCloud / > ,
        description: "Cloud infrastructure, networking and scalable application deployment.",
        accent: "#f59e0b",
        skills: [
            "AWS",
            "EC2",
            "S3",
            "VPC",
            "IAM",
            "EKS",
            "ECR",
            "RDS",
            "Lambda",
            "API Gateway",
            "DynamoDB",
            "Route 53",
            "CloudFront",
            "Load Balancer",
            "EBS",
            "EFS",
            "SNS"
        ]
    },
    {
        title: "Containers & Orchestration",
        category: "DevOps",
        icon: < FiLayers / > ,
        description: "Containerizing applications and managing cloud-native workloads.",
        accent: "#38bdf8",
        skills: [
            "Docker",
            "Docker Compose",
            "Kubernetes",
            "Helm",
            "NGINX",
            "NGINX Ingress",
            "ConfigMaps",
            "Secrets"
        ]
    },
    {
        title: "Infrastructure as Code",
        category: "DevOps",
        icon: < FiTerminal / > ,
        description: "Automating infrastructure provisioning and configuration management.",
        accent: "#a78bfa",
        skills: [
            "Terraform",
            "Ansible",
            "Terraform Modules",
            "Terraform Workspaces",
            "Remote State",
            "Bash",
            "Python"
        ]
    },
    {
        title: "CI/CD & Version Control",
        category: "DevOps",
        icon: < FiGitBranch / > ,
        description: "Automating application builds, testing and deployment workflows.",
        accent: "#f472b6",
        skills: [
            "Jenkins",
            "Git",
            "GitHub",
            "GitHub Webhooks",
            "Jenkins Shared Libraries",
            "CI/CD Pipelines"
        ]
    },
    {
        title: "DevSecOps & Security",
        category: "DevOps",
        icon: < FiZap / > ,
        description: "Integrating security and code quality into software delivery pipelines.",
        accent: "#fb7185",
        skills: [
            "SonarQube",
            "Trivy",
            "OWASP Dependency-Check",
            "Secrets Management",
            "Least Privilege IAM",
            "Container Security"
        ]
    },
    {
        title: "Monitoring & Observability",
        category: "DevOps",
        icon: < FiActivity / > ,
        description: "Monitoring application performance, infrastructure and system health.",
        accent: "#fb923c",
        skills: [
            "Prometheus",
            "Grafana",
            "CloudWatch",
            "Datadog"
        ]
    },
    {
        title: "Frontend Development",
        category: "Development",
        icon: < FiCode / > ,
        description: "Building responsive, interactive and modern web interfaces.",
        accent: "#22d3ee",
        skills: [
            "HTML5",
            "CSS3",
            "JavaScript",
            "React",
            "Redux",
            "Next.js",
            "Tailwind CSS",
            "Bootstrap"
        ]
    },
    {
        title: "Backend & Databases",
        category: "Development",
        icon: < FiServer / > ,
        description: "Developing backend APIs, authentication and database integrations.",
        accent: "#4ade80",
        skills: [
            "Node.js",
            "Express.js",
            "MongoDB",
            "MySQL",
            "SQL",
            "Firebase",
            "REST APIs",
            "JWT"
        ]
    },
    {
        title: "Operating Systems & Tools",
        category: "Tools",
        icon: < FiTerminal / > ,
        description: "Development environments, deployment platforms and system utilities.",
        accent: "#818cf8",
        skills: [
            "Linux",
            "Ubuntu",
            "SSH",
            "VS Code",
            "Postman",
            "Jira",
            "Figma",
            "Vercel",
            "Netlify"
        ]
    },
    {
        title: "Additional Knowledge",
        category: "Foundations",
        icon: < FiBookOpen / > ,
        description: "Additional technologies explored through learning and practical exercises.",
        accent: "#a78bfa",
        skills: [
            "Microsoft Azure",
            "Azure Blob Storage",
            "Microsoft Entra ID",
            "GitHub Actions",
            "Argo CD",
            "PostgreSQL",
            "Flask"
        ]
    }
];

export const marqueeItems = [
    "AWS",
    "Docker",
    "Kubernetes",
    "Terraform",
    "Ansible",
    "Jenkins",
    "Helm",
    "Amazon EKS",
    "Amazon ECR",
    "NGINX",
    "SonarQube",
    "Trivy",
    "DevSecOps",
    "CI/CD",
    "Prometheus",
    "Grafana",
    "Datadog",
    "CloudWatch",
    "Linux",
    "GitHub Actions",
    "Python",
    "Bash",
    "React",
    "Node.js",
    "MongoDB",
    "MySQL",
];
export const strengths = [{
        icon: < FiCode / > ,
        title: "Ship full-stack products",
        text: "React front ends, Node/Express APIs, MongoDB and JWT auth — with live deployments on Vercel you can click through today.",
    },
    {
        icon: < FiCloud / > ,
        title: "Deploy on AWS & Kubernetes",
        text: "Containerised apps on Amazon EKS, serverless back ends with Lambda + DynamoDB, and IAM-aware cloud setups.",
    },
    {
        icon: < FiGitBranch / > ,
        title: "Automate the boring parts",
        text: "Terraform and Ansible for provisioning, shell scripts for Linux monitoring, Prometheus + Grafana for visibility.",
    },
];

export const navItems = [{
        label: "Home",
        id: "home"
    },
    {
        label: "About",
        id: "about"
    },
    {
        label: "Skills",
        id: "skills"
    },
    {
        label: "Projects",
        id: "projects"
    },
    {
        label: "Playground",
        id: "playground"
    },
    {
        label: "Contact",
        id: "contact"
    }
];