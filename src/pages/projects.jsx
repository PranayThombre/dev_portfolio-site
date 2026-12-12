import React, { useEffect, useRef, useState } from "react";

import {
    FiArrowUpRight,
    FiArrowRight,
    FiGithub,
    FiExternalLink,
    FiX,
    FiCloud,
    FiCode,
    FiGrid,
    FiLayers,
    FiActivity,
    FiTerminal,
    FiCheckCircle,
    FiGitBranch,
    FiCpu,
    FiStar
} from "react-icons/fi";

import { PROFILE, projects } from "../portfolioData";
import { SectionHeading, spotlight } from "../shared";

import "./projects.css";


// ==========================================
// PROJECT FILTERS
// ==========================================

const filters = [
    {
        label: "All Projects",
        value: "All",
        icon: FiGrid
    },
    {
        label: "Cloud & DevOps",
        value: "Cloud & DevOps",
        icon: FiCloud
    },
    {
        label: "Full Stack",
        value: "Full Stack",
        icon: FiCode
    }
];


// ==========================================
// PROJECT CATEGORIES
// ==========================================

const categories = [
    {
        id: "Cloud & DevOps",
        title: "Cloud & DevOps",
        label: "INFRASTRUCTURE & AUTOMATION",
        description:
            "Cloud architecture, infrastructure automation, container orchestration, secure CI/CD and observability.",
        icon: FiCloud
    },
    {
        id: "Full Stack",
        title: "Full Stack & Web Development",
        label: "APPLICATION DEVELOPMENT",
        description:
            "Full-stack platforms, responsive web applications, REST APIs and modern frontend development.",
        icon: FiCode
    }
];


// ==========================================
// PROJECT ARCHITECTURE PREVIEW
// ==========================================

function ProjectArchitecture({ project }) {

    return (
        <div className="project-architecture">

            <div className="project-architecture-header">

                <span>
                    <FiGitBranch />
                    PROJECT WORKFLOW
                </span>

                <div className="architecture-dots">
                    <i></i>
                    <i></i>
                    <i></i>
                </div>

            </div>

            <div className="project-workflow">

                {project.workflow.map((step, index) => (

                    <React.Fragment key={step}>

                        {index !== 0 && (
                            <FiArrowRight
                                className="workflow-arrow"
                                aria-hidden="true"
                            />
                        )}

                        <span className="workflow-node">
                            {step}
                        </span>

                    </React.Fragment>

                ))}

            </div>

            <div className="architecture-footer">

                <span>
                    <FiCpu />
                    {project.category === "Cloud & DevOps"
                        ? "INFRASTRUCTURE"
                        : "APPLICATION"}
                </span>

                <span>
                    <FiLayers />
                    {project.workflow.length} STAGES
                </span>

            </div>

        </div>
    );
}


// ==========================================
// PROJECT CARD
// ==========================================

function ProjectCard({ project, index, onSelect }) {

    const visibleStack = project.stack.slice(0, 5);

    const remainingStack =
        project.stack.length - visibleStack.length;

    return (

        <article
            className={`project-card spot premium-project-card ${
                project.featured ? "is-featured" : ""
            }`}
            style={{
                "--project-accent": project.accent,
                "--project-delay": `${Math.min(index, 6) * 75}ms`
            }}
            onMouseMove={spotlight}
        >

            {/* Project Header */}

            <div className="project-card-top">

                <div className="project-icon">
                    {project.icon}
                </div>

                <div className="project-badges">

                    {project.featured && (
                        <span className="project-featured-badge">
                            <FiStar />
                            Featured
                        </span>
                    )}

                    {project.live && (
                        <span className="live-badge">
                            <i></i>
                            LIVE DEMO
                        </span>
                    )}

                    <span className="project-number">
                        {String(index + 1).padStart(2, "0")}
                    </span>

                </div>

            </div>


            {/* Architecture Preview */}

            <ProjectArchitecture project={project} />


            {/* Project Information */}

            <div className="project-card-content">

                <span className="project-category">
                    {project.subtitle}
                </span>

                <h3>{project.title}</h3>

                <p>{project.description}</p>

            </div>


            {/* Key Project Features */}

            <div className="project-card-highlights">

                {project.highlights.slice(0, 2).map((item) => (

                    <div key={item}>

                        <FiCheckCircle aria-hidden="true" />

                        <span>{item}</span>

                    </div>

                ))}

            </div>


            {/* Technologies */}

            <div className="project-technology-section">

                <span className="project-small-label">
                    TECH STACK
                </span>

                <div className="project-stack">

                    {visibleStack.map((technology) => (

                        <span key={technology}>
                            {technology}
                        </span>

                    ))}

                    {remainingStack > 0 && (
                        <span className="project-more-stack">
                            +{remainingStack} more
                        </span>
                    )}

                </div>

            </div>


            {/* Project Actions */}

            <div className="project-links">

                <button
                    type="button"
                    className="project-details-button"
                    onClick={() => onSelect(project)}
                >
                    View project
                    <FiArrowUpRight />
                </button>

                <div className="project-external-links">

                    <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`View ${project.title} source code`}
                        title="Source code"
                    >
                        <FiGithub />
                        <span>Code</span>
                    </a>

                    {project.live && (

                        <a
                            className="project-live-link"
                            href={project.live}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`Open ${project.title} live demo`}
                        >
                            <FiExternalLink />
                            <span>Demo</span>
                        </a>

                    )}

                </div>

            </div>

        </article>

    );
}


// ==========================================
// PROJECT DETAILS MODAL
// ==========================================

function ProjectModal({ project, onClose }) {

    const dialogRef = useRef(null);

    useEffect(() => {

        const dialog = dialogRef.current;

        if (!dialog) return undefined;

        const previousOverflow =
            document.body.style.overflow;

        if (!dialog.open) {
            dialog.showModal();
        }

        document.body.style.overflow = "hidden";

        return () => {
            document.body.style.overflow =
                previousOverflow;
        };

    }, []);


    function closeModal() {

        if (dialogRef.current?.open) {
            dialogRef.current.close();
        }

        onClose();
    }


    return (

        <dialog
            ref={dialogRef}
            className="project-modal"
            aria-labelledby="project-modal-title"
            style={{
                "--project-accent": project.accent
            }}
            onCancel={(event) => {
                event.preventDefault();
                closeModal();
            }}
            onClick={(event) => {

                if (event.target === event.currentTarget) {

                    const rect =
                        event.currentTarget.getBoundingClientRect();

                    const outside =
                        event.clientX < rect.left ||
                        event.clientX > rect.right ||
                        event.clientY < rect.top ||
                        event.clientY > rect.bottom;

                    if (outside) {
                        closeModal();
                    }
                }
            }}
        >

            <div className="project-modal-inner">

                <button
                    type="button"
                    className="project-modal-close"
                    aria-label="Close project details"
                    onClick={closeModal}
                    autoFocus
                >
                    <FiX />
                </button>


                {/* Modal Heading */}

                <div className="project-modal-heading">

                    <div className="project-modal-icon">
                        {project.icon}
                    </div>

                    <span className="project-category">
                        {project.category}
                    </span>

                    <h3 id="project-modal-title">
                        {project.title}
                    </h3>

                    <span className="project-modal-subtitle">
                        {project.subtitle}
                    </span>

                </div>


                {/* Overview */}

                <div className="project-modal-section">

                    <h4>01 / Project Overview</h4>

                    <p className="project-modal-description">
                        {project.description}
                    </p>

                </div>


                {/* Project Architecture */}

                <div className="project-modal-section">

                    <h4>02 / Project Architecture</h4>

                    <ProjectArchitecture project={project} />

                </div>


                {/* Key Implementations */}

                <div className="project-modal-section">

                    <h4>03 / Key Implementations</h4>

                    <ul className="project-highlight-list">

                        {project.highlights.map((highlight) => (

                            <li key={highlight}>

                                <FiCheckCircle
                                    aria-hidden="true"
                                />

                                <span>{highlight}</span>

                            </li>

                        ))}

                    </ul>

                </div>


                {/* Complete Technology Stack */}

                <div className="project-modal-section">

                    <h4>04 / Technologies Used</h4>

                    <div className="project-stack project-modal-stack">

                        {project.stack.map((technology) => (

                            <span key={technology}>
                                {technology}
                            </span>

                        ))}

                    </div>

                </div>


                {/* Modal Actions */}

                <div className="project-modal-actions">

                    <a
                        className="button button-primary"
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        <FiGithub />
                        Explore repository
                        <FiArrowUpRight />
                    </a>

                    {project.live && (

                        <a
                            className="button button-secondary"
                            href={project.live}
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            View live demo
                            <FiExternalLink />
                        </a>

                    )}

                </div>

                <p className="project-modal-note">
                    Explore the GitHub repository for source code,
                    architecture diagrams, implementation details
                    and setup instructions where available.
                </p>

            </div>

        </dialog>
    );
}


// ==========================================
// MAIN PROJECTS COMPONENT
// ==========================================

export default function Projects() {

    const [filter, setFilter] = useState("All");

    const [selected, setSelected] = useState(null);


    // Automatically calculate project statistics.

    const cloudProjects = projects.filter(
        (project) =>
            project.category === "Cloud & DevOps"
    );

    const fullStackProjects = projects.filter(
        (project) =>
            project.category === "Full Stack"
    );

    const liveProjects = projects.filter(
        (project) => project.live
    );


    const visibleCategories = categories.filter(
        (category) =>
            filter === "All" || category.id === filter
    );


    function getFilterCount(value) {

        if (value === "All") {
            return projects.length;
        }

        return projects.filter(
            (project) => project.category === value
        ).length;
    }


    return (

        <section
            className="section-wrap section-block projects-section"
            id="projects"
        >

            <SectionHeading
                eyebrow="SELECTED WORK"
                title="From code to cloud."
                text="Building modern applications, automating cloud infrastructure and engineering secure deployment pipelines through hands-on projects."
            />


            {/* Project Overview Banner */}

            <div className="projects-overview glass-card reveal">

                <div className="projects-overview-content">

                    <div className="projects-overview-icon">
                        <FiTerminal />
                    </div>

                    <div>

                        <span className="projects-overview-label">
                            ENGINEERED THROUGH PRACTICE
                        </span>

                        <h3>
                            Build. Automate. Deploy. Monitor.
                        </h3>

                        <p>
                            Full Stack Development · Cloud Engineering
                            · DevOps
                        </p>

                    </div>

                </div>

                <div className="projects-overview-stats">

                    <div>

                        <strong>
                            {String(projects.length).padStart(2, "0")}
                        </strong>

                        <span>Total Projects</span>

                    </div>

                    <div>

                        <strong>
                            {String(cloudProjects.length).padStart(2, "0")}
                        </strong>

                        <span>Cloud & DevOps</span>

                    </div>

                    <div>

                        <strong>
                            {String(liveProjects.length).padStart(2, "0")}
                        </strong>

                        <span>Live Apps</span>

                    </div>

                </div>

            </div>


            {/* Project Filters */}

            <div className="project-toolbar">

                <div
                    className="filter-list"
                    role="group"
                    aria-label="Filter projects"
                >

                    {filters.map((item) => {

                        const Icon = item.icon;

                        return (

                            <button
                                key={item.value}
                                type="button"
                                className={
                                    filter === item.value
                                        ? "filter-active"
                                        : ""
                                }
                                onClick={() =>
                                    setFilter(item.value)
                                }
                                aria-pressed={
                                    filter === item.value
                                }
                            >

                                <Icon />

                                {item.label}

                                <span className="filter-count">
                                    {getFilterCount(item.value)}
                                </span>

                            </button>

                        );

                    })}

                </div>

                <span
                    className="project-result-count"
                    aria-live="polite"
                >
                    SHOWING {getFilterCount(filter)} PROJECTS
                </span>

            </div>


            {/* Category Sections */}

            <div
                className="project-category-sections"
                key={filter}
            >

                {visibleCategories.map((category) => {

                    const Icon = category.icon;

                    const categoryProjects =
                        category.id === "Cloud & DevOps"
                            ? cloudProjects
                            : fullStackProjects;

                    return (

                        <div
                            className="project-category-section"
                            key={category.id}
                        >

                            <div className="project-group-heading">

                                <div className="project-group-title">

                                    <div className="project-group-icon">
                                        <Icon />
                                    </div>

                                    <div>

                                        <span>
                                            {category.label}
                                        </span>

                                        <h3>
                                            {category.title}
                                        </h3>

                                    </div>

                                </div>

                                <span className="project-group-count">

                                    {String(
                                        categoryProjects.length
                                    ).padStart(2, "0")}

                                    {" "}PROJECTS

                                </span>

                            </div>

                            <p className="project-group-description">
                                {category.description}
                            </p>

                            <div className="project-grid">

                                {categoryProjects.map(
                                    (project, index) => (

                                        <ProjectCard
                                            key={project.title}
                                            project={project}
                                            index={index}
                                            onSelect={setSelected}
                                        />

                                    )
                                )}

                            </div>

                        </div>

                    );

                })}

            </div>


            {/* GitHub Banner */}

            <div className="projects-github-banner glass-card reveal">

                <div className="projects-github-content">

                    <div className="projects-github-icon">
                        <FiGithub />
                    </div>

                    <div>

                        <span className="projects-overview-label">
                            ALWAYS BUILDING SOMETHING
                        </span>

                        <h3>There's more on GitHub.</h3>

                        <p>
                            Explore my repositories, automation scripts,
                            infrastructure configurations and ongoing
                            technical experiments.
                        </p>

                    </div>

                </div>

                <a
                    href={PROFILE.github}
                    className="button button-primary"
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    <FiGithub />
                    View GitHub profile
                    <FiArrowUpRight />
                </a>

            </div>


            {/* Project Details Dialog */}

            {selected && (

                <ProjectModal
                    key={selected.title}
                    project={selected}
                    onClose={() => setSelected(null)}
                />

            )}

        </section>
    );
}