import React, { useEffect, useRef, useState } from "react";

import {
    FiPlay,
    FiSquare,
    FiRotateCcw,
    FiGithub,
    FiCode,
    FiShield,
    FiPackage,
    FiCloud,
    FiActivity,
    FiCheckCircle,
    FiXCircle,
    FiClock,
    FiTerminal,
    FiGitBranch,
    FiLayers,
    FiArrowUpRight,
    FiAlertTriangle,
    FiLoader,
    FiServer
} from "react-icons/fi";

import {
    FaDocker,
    FaJenkins,
    FaAws
} from "react-icons/fa";

import {
    SiKubernetes,
} from "react-icons/si";

import { SectionHeading, spotlight } from "../shared";

import "./playground.css";


// ==========================================
// PIPELINE CONFIGURATION
// ==========================================

const pipelineStages = [

    {
        id: "checkout",
        title: "Source Checkout",
        tool: "GitHub",
        icon: FiGithub,
        color: "#a78bfa",
        duration: 1200,
        description: "Retrieve application source code.",
        command: "git checkout main",
        logs: [
            "Connecting to GitHub repository...",
            "Checking out main branch...",
            "Source code retrieved successfully."
        ]
    },

    {
        id: "quality",
        title: "Code Quality",
        tool: "SonarQube",
        icon: FiCode,
        color: "#60a5fa",
        duration: 1800,
        description: "Analyze source code and quality gates.",
        command: "sonar-scanner",
        logs: [
            "Starting static code analysis...",
            "Analyzing source files and code quality...",
            "SonarQube quality gate passed."
        ]
    },

    {
        id: "dependency",
        title: "Dependency Scan",
        tool: "OWASP Dependency-Check",
        icon: FiShield,
        color: "#4ade80",
        duration: 1500,
        description: "Identify vulnerable dependencies.",
        command: "dependency-check --scan .",
        logs: [
            "Scanning application dependencies...",
            "Checking known vulnerability databases...",
            "Dependency security gate passed."
        ]
    },

    {
        id: "build",
        title: "Container Build",
        tool: "Docker",
        icon: FaDocker,
        color: "#38bdf8",
        duration: 2000,
        description: "Package the application into a container.",
        command: "docker build -t demo-app:latest .",
        logs: [
            "Reading Dockerfile configuration...",
            "Installing application dependencies...",
            "Application container image built successfully."
        ]
    },

    {
        id: "image-scan",
        title: "Image Security Scan",
        tool: "Trivy",
        icon: FiShield,
        color: "#f472b6",
        duration: 1800,
        description: "Scan container images for vulnerabilities.",
        command: "trivy image demo-app:latest",
        logs: [
            "Initializing container security scanner...",
            "Checking operating system and application packages...",
            "Container image security gate passed."
        ]
    },

    {
        id: "registry",
        title: "Push to Registry",
        tool: "Amazon ECR",
        icon: FaAws,
        color: "#f59e0b",
        duration: 1500,
        description: "Publish the verified container image.",
        command: "docker push <ecr-registry>/demo-app:latest",
        logs: [
            "Authenticating with Amazon ECR...",
            "Uploading container image layers...",
            "Container image published to registry."
        ]
    },

    {
        id: "deployment",
        title: "Deploy Application",
        tool: "AWS EKS & Helm",
        icon: SiKubernetes,
        color: "#818cf8",
        duration: 2200,
        description: "Deploy the application to Kubernetes.",
        command: "helm upgrade --install demo-app ./helm",
        logs: [
            "Connecting to existing EKS cluster...",
            "Applying Kubernetes deployment configuration...",
            "Application rollout completed successfully."
        ]
    },

    {
        id: "verification",
        title: "Health Verification",
        tool: "Kubernetes",
        icon: FiActivity,
        color: "#67e8f9",
        duration: 1500,
        description: "Verify application readiness and health.",
        command: "kubectl rollout status deployment/demo-app",
        logs: [
            "Checking Kubernetes deployment status...",
            "Verifying application readiness...",
            "Application is running and healthy."
        ]
    }
];


const INITIAL_RUN = {
    status: "idle",
    current: -1,
    startedAt: null,
    elapsed: 0,
    finishedAt: null
};


// ==========================================
// HELPERS
// ==========================================

function formatTime(seconds) {

    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;

    return (
        String(minutes).padStart(2, "0") +
        ":" +
        String(remainingSeconds).padStart(2, "0")
    );
}


function getStageStatus(index, run) {

    if (run.status === "idle") {
        return "pending";
    }

    if (run.status === "success") {
        return "success";
    }

    if (index < run.current) {
        return "success";
    }

    if (index === run.current) {

        if (run.status === "failed") {
            return "failed";
        }

        if (run.status === "stopped") {
            return "stopped";
        }

        return "running";
    }

    if (
        run.status === "failed" ||
        run.status === "stopped"
    ) {
        return "skipped";
    }

    return "pending";
}


function getCompletedCount(run) {

    if (run.status === "success") {
        return pipelineStages.length;
    }

    return Math.max(0, run.current);
}


// ==========================================
// PIPELINE STAGE CARD
// ==========================================

function PipelineStage({ stage, index, status }) {

    const Icon = stage.icon;

    const statusLabels = {
        pending: "Pending",
        running: "Running",
        success: "Passed",
        failed: "Failed",
        stopped: "Stopped",
        skipped: "Skipped"
    };

    return (

        <article
            className={`pipeline-stage stage-${status}`}
            style={{ "--stage-color": stage.color }}
        >

            <div className="pipeline-stage-top">

                <div className="pipeline-stage-icon">
                    <Icon />
                </div>

                <span className="pipeline-stage-number">
                    {String(index + 1).padStart(2, "0")}
                </span>

            </div>


            <div className="pipeline-stage-content">

                <h4>{stage.title}</h4>

                <span className="pipeline-stage-tool">
                    {stage.tool}
                </span>

                <p>{stage.description}</p>

            </div>


            <div className="pipeline-stage-footer">

                <span className="pipeline-stage-status">

                    {status === "success" && <FiCheckCircle />}

                    {status === "failed" && <FiXCircle />}

                    {status === "running" && (
                        <FiLoader className="pipeline-spinner" />
                    )}

                    {status === "pending" && <FiClock />}

                    {status === "stopped" && <FiSquare />}

                    {status === "skipped" && <FiArrowUpRight />}

                    {statusLabels[status]}

                </span>

                <span className="pipeline-stage-duration">

                    {status === "success" || status === "failed"
                        ? `${(stage.duration / 1000).toFixed(1)}s`
                        : "--"}

                </span>

            </div>

        </article>

    );
}


// ==========================================
// TERMINAL LOGS
// ==========================================

function PipelineTerminal({ run }) {

    const consoleRef = useRef(null);

    const entries = [];

    entries.push({
        type: "command",
        text: "$ initialize devops-pipeline"
    });

    if (run.status === "idle") {

        entries.push({
            type: "muted",
            text: "Pipeline initialized. Waiting for execution..."
        });

        entries.push({
            type: "muted",
            text: "Select a scenario and click Run Pipeline."
        });

    } else {

        entries.push({
            type: "info",
            text: "[INFO] Jenkins pipeline triggered."
        });

        entries.push({
            type: "info",
            text: "[INFO] Loading pipeline configuration..."
        });


        pipelineStages.forEach((stage, index) => {

            const stageStatus = getStageStatus(index, run);

            if (
                stageStatus === "pending" ||
                stageStatus === "skipped"
            ) {
                return;
            }

            entries.push({
                type: "stage",
                text: `\n[STAGE ${index + 1}] ${stage.title}`
            });

            entries.push({
                type: "command",
                text: `$ ${stage.command}`
            });


            if (stageStatus === "running") {

                entries.push({
                    type: "info",
                    text: stage.logs[0]
                });

                entries.push({
                    type: "muted",
                    text: "Processing..."
                });

            } else if (stageStatus === "success") {

                stage.logs.forEach((log, logIndex) => {

                    entries.push({
                        type:
                            logIndex === stage.logs.length - 1
                                ? "success"
                                : "info",
                        text: log
                    });

                });

                entries.push({
                    type: "success",
                    text: `[PASS] ${stage.title} completed.`
                });

            } else if (stageStatus === "failed") {

                entries.push({
                    type: "info",
                    text: "Scanning container image..."
                });

                entries.push({
                    type: "error",
                    text: "[CRITICAL] Vulnerable package detected."
                });

                entries.push({
                    type: "error",
                    text: "[ERROR] Image security policy violated."
                });

                entries.push({
                    type: "error",
                    text: "[FAILED] Pipeline terminated by security gate."
                });

            } else if (stageStatus === "stopped") {

                entries.push({
                    type: "warning",
                    text: "[STOPPED] Execution cancelled by user."
                });

            }

        });


        if (run.status === "success") {

            entries.push({
                type: "success",
                text: "\n=================================="
            });

            entries.push({
                type: "success",
                text: "[SUCCESS] All pipeline stages passed."
            });

            entries.push({
                type: "success",
                text: "[SUCCESS] Application deployed successfully."
            });

            entries.push({
                type: "success",
                text: "[SUCCESS] Application health verified."
            });

        }


        if (run.status === "failed") {

            entries.push({
                type: "warning",
                text: "[SKIPPED] Remaining deployment stages blocked."
            });

            entries.push({
                type: "warning",
                text: "[ACTION] Remediate vulnerabilities and rerun."
            });

        }

    }


    useEffect(() => {

        if (consoleRef.current) {

            consoleRef.current.scrollTop =
                consoleRef.current.scrollHeight;

        }

    }, [run.current, run.status]);


    return (

        <div className="playground-terminal">

            <div className="playground-terminal-header">

                <div className="playground-terminal-dots">
                    <i></i>
                    <i></i>
                    <i></i>
                </div>

                <span>
                    <FiTerminal />
                    jenkins-pipeline-console
                </span>

                <span className="terminal-live-label">
                    SIMULATION
                </span>

            </div>


            <div
                className="playground-terminal-body"
                ref={consoleRef}
                tabIndex={0}
                aria-label="Simulated pipeline execution logs"
            >

                {entries.map((entry, index) => (

                    <div
                        className={`pipeline-log log-${entry.type}`}
                        key={index}
                    >
                        {entry.text}
                    </div>

                ))}

                <div className="pipeline-terminal-cursor">
                    $
                    <span></span>
                </div>

            </div>

        </div>

    );
}


// ==========================================
// ENGINEERING PRINCIPLES
// ==========================================

const principles = [
    {
        title: "Automation First",
        description:
            "Repeatable workflows that reduce manual effort and deployment errors.",
        icon: FiGitBranch,
        color: "#a78bfa"
    },
    {
        title: "Security First",
        description:
            "Security and quality checks integrated throughout the delivery lifecycle.",
        icon: FiShield,
        color: "#4ade80"
    },
    {
        title: "Infrastructure as Code",
        description:
            "Consistent cloud infrastructure provisioned through Terraform and Ansible.",
        icon: FiLayers,
        color: "#38bdf8"
    },
    {
        title: "Continuous Reliability",
        description:
            "Health verification, monitoring and continuous improvement.",
        icon: FiActivity,
        color: "#fb923c"
    }
];


// ==========================================
// MAIN DEVOPS PLAYGROUND COMPONENT
// ==========================================

export default function Playground() {

    const [scenario, setScenario] = useState("success");

    const [run, setRun] = useState(INITIAL_RUN);


    const isRunning = run.status === "running";

    const completedStages = getCompletedCount(run);

    const progress = Math.round(
        (completedStages / pipelineStages.length) * 100
    );


    // ======================================
    // AUTOMATIC PIPELINE EXECUTION
    // ======================================

    useEffect(() => {

        if (!isRunning) return undefined;

        const currentStage = pipelineStages[run.current];

        if (!currentStage) return undefined;


        const timer = setTimeout(() => {

            setRun((previous) => {

                if (
                    previous.status !== "running" ||
                    previous.current !== run.current
                ) {
                    return previous;
                }


                // Simulate security gate failure.

                if (
                    scenario === "failure" &&
                    currentStage.id === "image-scan"
                ) {

                    const finishedAt = Date.now();

                    return {
                        ...previous,
                        status: "failed",
                        finishedAt,
                        elapsed: Math.floor(
                            (finishedAt - previous.startedAt) / 1000
                        )
                    };
                }


                // Complete the pipeline.

                if (
                    previous.current === pipelineStages.length - 1
                ) {

                    const finishedAt = Date.now();

                    return {
                        ...previous,
                        status: "success",
                        finishedAt,
                        elapsed: Math.floor(
                            (finishedAt - previous.startedAt) / 1000
                        )
                    };
                }


                // Move to the next stage.

                return {
                    ...previous,
                    current: previous.current + 1
                };

            });

        }, currentStage.duration);


        return () => clearTimeout(timer);

    }, [isRunning, run.current, scenario]);


    // ======================================
    // EXECUTION TIMER
    // ======================================

    useEffect(() => {

        if (!isRunning) return undefined;

        const interval = setInterval(() => {

            setRun((previous) => {

                if (previous.status !== "running") {
                    return previous;
                }

                return {
                    ...previous,
                    elapsed: Math.floor(
                        (Date.now() - previous.startedAt) / 1000
                    )
                };

            });

        }, 250);


        return () => clearInterval(interval);

    }, [isRunning]);


    // ======================================
    // PIPELINE CONTROLS
    // ======================================

    function runPipeline() {

        if (isRunning) return;

        setRun({
            status: "running",
            current: 0,
            startedAt: Date.now(),
            elapsed: 0,
            finishedAt: null
        });

    }


    function stopPipeline() {

        setRun((previous) => {

            if (previous.status !== "running") {
                return previous;
            }

            const finishedAt = Date.now();

            return {
                ...previous,
                status: "stopped",
                finishedAt,
                elapsed: Math.floor(
                    (finishedAt - previous.startedAt) / 1000
                )
            };

        });

    }


    function resetPipeline() {

        setRun(INITIAL_RUN);

    }


    function changeScenario(value) {

        if (isRunning) return;

        setScenario(value);
        resetPipeline();

    }


    const statusLabels = {
        idle: "Ready",
        running: "Running",
        success: "Successful",
        failed: "Failed",
        stopped: "Stopped"
    };


    return (

        <section
            className="section-wrap section-block playground-section"
            id="playground"
        >

            <SectionHeading
                eyebrow="INTERACTIVE ENGINEERING LAB"
                title="Experience DevOps in action."
                text="Explore how source code moves through an automated CI/CD pipeline, from code quality and security scanning to containerization, cloud deployment and application health verification."
            />


            {/* ======================================
                PLAYGROUND INTRODUCTION
            ====================================== */}

            <div
                className="playground-intro glass-card spot reveal"
                onMouseMove={spotlight}
            >

                <div className="playground-intro-content">

                    <div className="playground-intro-icon">
                        <FaJenkins />
                    </div>

                    <div>

                        <span className="playground-label">
                            BUILD · SECURE · DEPLOY · VERIFY
                        </span>

                        <h3>End-to-end CI/CD simulation</h3>

                        <p>
                            An interactive demonstration of modern
                            DevSecOps and cloud application delivery.
                        </p>

                    </div>

                </div>

                <span className="playground-simulation-badge">
                    <i></i>
                    INTERACTIVE SIMULATION
                </span>

            </div>


            {/* ======================================
                MAIN PLAYGROUND DASHBOARD
            ====================================== */}

            <div className="playground-dashboard glass-card">


                {/* DASHBOARD HEADER */}

                <div className="playground-dashboard-header">

                    <div className="playground-dashboard-title">

                        <div className="playground-dashboard-icon">
                            <FiGitBranch />
                        </div>

                        <div>

                            <h3>Deployment pipeline</h3>

                            <span>
                                main / demo-application
                            </span>

                        </div>

                    </div>


                    <div
                        className={`pipeline-status-badge status-${run.status}`}
                        role="status"
                    >
                        <i></i>
                        {statusLabels[run.status]}
                    </div>

                </div>


                {/* SCENARIO SELECTION */}

                <div className="playground-scenario-section">

                    <div className="playground-scenario-heading">

                        <span className="playground-label">
                            EXECUTION SCENARIO
                        </span>

                        <p>
                            Choose how the pipeline should behave.
                        </p>

                    </div>

                    <div
                        className="playground-scenarios"
                        role="group"
                        aria-label="Choose pipeline scenario"
                    >

                        <button
                            type="button"
                            disabled={isRunning}
                            aria-pressed={scenario === "success"}
                            className={`scenario-button ${
                                scenario === "success"
                                    ? "scenario-active"
                                    : ""
                            }`}
                            onClick={() => changeScenario("success")}
                        >

                            <FiCheckCircle />

                            <div>
                                <strong>Successful deployment</strong>
                                <span>All security checks pass</span>
                            </div>

                        </button>


                        <button
                            type="button"
                            disabled={isRunning}
                            aria-pressed={scenario === "failure"}
                            className={`scenario-button scenario-failure ${
                                scenario === "failure"
                                    ? "scenario-active"
                                    : ""
                            }`}
                            onClick={() => changeScenario("failure")}
                        >

                            <FiAlertTriangle />

                            <div>
                                <strong>Security failure</strong>
                                <span>Trivy blocks deployment</span>
                            </div>

                        </button>

                    </div>

                </div>


                {/* PIPELINE STATISTICS */}

                <div className="playground-metrics">

                    <div className="pipeline-metric">

                        <FiLayers />

                        <div>
                            <span>Total stages</span>
                            <strong>
                                {String(pipelineStages.length).padStart(2, "0")}
                            </strong>
                        </div>

                    </div>


                    <div className="pipeline-metric">

                        <FiCheckCircle />

                        <div>
                            <span>Completed</span>
                            <strong>
                                {completedStages}/{pipelineStages.length}
                            </strong>
                        </div>

                    </div>


                    <div className="pipeline-metric">

                        <FiClock />

                        <div>
                            <span>Execution time</span>
                            <strong>{formatTime(run.elapsed)}</strong>
                        </div>

                    </div>


                    <div className="pipeline-metric">

                        <FiActivity />

                        <div>
                            <span>Progress</span>
                            <strong>{progress}%</strong>
                        </div>

                    </div>

                </div>


                {/* PIPELINE PROGRESS */}

                <div className="pipeline-progress-section">

                    <div className="pipeline-progress-heading">

                        <span>Pipeline execution</span>

                        <strong>{progress}%</strong>

                    </div>

                    <div
                        className="pipeline-progress-track"
                        role="progressbar"
                        aria-label="Pipeline progress"
                        aria-valuemin={0}
                        aria-valuemax={100}
                        aria-valuenow={progress}
                    >

                        <div
                            className={`pipeline-progress-fill progress-${run.status}`}
                            style={{ width: `${progress}%` }}
                        />

                    </div>

                </div>


                {/* PIPELINE STAGES */}

                <div className="playground-pipeline-heading">

                    <span className="playground-label">
                        PIPELINE STAGES
                    </span>

                    <span>8 STAGE WORKFLOW</span>

                </div>

                <div className="playground-pipeline-grid">

                    {pipelineStages.map((stage, index) => (

                        <PipelineStage
                            key={stage.id}
                            stage={stage}
                            index={index}
                            status={getStageStatus(index, run)}
                        />

                    ))}

                </div>


                {/* TERMINAL */}

                <PipelineTerminal run={run} />


                {/* SUCCESS RESULT */}

                {run.status === "success" && (

                    <div
                        className="pipeline-result result-success"
                        role="status"
                    >

                        <div className="pipeline-result-icon">
                            <FiCheckCircle />
                        </div>

                        <div>

                            <h4>Deployment successful!</h4>

                            <p>
                                All eight simulated pipeline stages
                                passed. The application is deployed
                                and its health has been verified.
                            </p>

                        </div>

                    </div>

                )}


                {/* SECURITY FAILURE RESULT */}

                {run.status === "failed" && (

                    <div
                        className="pipeline-result result-failed"
                        role="alert"
                    >

                        <div className="pipeline-result-icon">
                            <FiShield />
                        </div>

                        <div>

                            <h4>Deployment blocked by security gate.</h4>

                            <p>
                                Trivy detected a simulated critical
                                vulnerability in the container image.
                                The remaining stages were skipped to
                                prevent an insecure deployment.
                            </p>

                        </div>

                    </div>

                )}


                {/* STOPPED RESULT */}

                {run.status === "stopped" && (

                    <div className="pipeline-result result-stopped">

                        <div className="pipeline-result-icon">
                            <FiSquare />
                        </div>

                        <div>

                            <h4>Pipeline execution stopped.</h4>

                            <p>
                                Run the pipeline again to start a
                                fresh simulation.
                            </p>

                        </div>

                    </div>

                )}


                {/* CONTROL BUTTONS */}

                <div className="playground-controls">

                    <button
                        type="button"
                        className="button button-primary playground-run-button"
                        onClick={runPipeline}
                        disabled={isRunning}
                    >

                        {isRunning ? (

                            <>
                                <FiLoader className="pipeline-spinner" />
                                Pipeline running...
                            </>

                        ) : (

                            <>
                                <FiPlay />

                                {run.status === "idle"
                                    ? "Run Pipeline"
                                    : "Run Again"}
                            </>

                        )}

                    </button>


                    <button
                        type="button"
                        className="button button-secondary"
                        disabled={!isRunning}
                        onClick={stopPipeline}
                    >

                        <FiSquare />
                        Stop

                    </button>


                    <button
                        type="button"
                        className="button button-secondary"
                        onClick={resetPipeline}
                    >

                        <FiRotateCcw />
                        Reset

                    </button>

                </div>


                {/* SIMULATION DISCLAIMER */}

                <div className="playground-disclaimer">

                    <FiShield />

                    <p>
                        This is an educational frontend simulation.
                        No real Jenkins jobs, security scans, AWS resources
                        or Kubernetes deployments are executed.
                    </p>

                </div>

            </div>


            {/* ======================================
                CLOUD INFRASTRUCTURE CONTEXT
            ====================================== */}

            <div className="playground-infrastructure glass-card reveal">

                <div className="playground-infrastructure-icon">
                    <FiServer />
                </div>

                <div>

                    <span className="playground-label">
                        INFRASTRUCTURE FOUNDATION
                    </span>

                    <h3>Built on automated infrastructure.</h3>

                    <p>
                        In a real environment, AWS networking, IAM,
                        container registries and Kubernetes clusters
                        can be provisioned using Terraform, with Ansible
                        handling server configuration where required.
                        Monitoring tools provide visibility after deployment.
                    </p>

                    <div className="playground-infra-tags">

                        {[
                            "Terraform",
                            "Ansible",
                            "AWS",
                            "Prometheus",
                            "Grafana",
                            "CloudWatch"
                        ].map((tool) => (
                            <span key={tool}>{tool}</span>
                        ))}

                    </div>

                </div>

            </div>


            {/* ======================================
                ENGINEERING PRINCIPLES
            ====================================== */}

            <div className="playground-principles-heading reveal">

                <span className="playground-label">
                    MY ENGINEERING APPROACH
                </span>

                <h3>Principles behind the pipeline.</h3>

                <p>
                    The practices I aim to follow when building
                    and delivering applications.
                </p>

            </div>


            <div className="playground-principles-grid">

                {principles.map((principle) => {

                    const Icon = principle.icon;

                    return (

                        <article
                            key={principle.title}
                            className="playground-principle-card glass-card spot reveal"
                            onMouseMove={spotlight}
                            style={{
                                "--principle-color": principle.color
                            }}
                        >

                            <div className="playground-principle-icon">
                                <Icon />
                            </div>

                            <h4>{principle.title}</h4>

                            <p>{principle.description}</p>

                        </article>

                    );

                })}

            </div>


            {/* ======================================
                GITHUB PROJECT CTA
            ====================================== */}

            <div className="playground-github-banner glass-card reveal">

                <div className="playground-github-content">

                    <div className="playground-github-icon">
                        <FiGithub />
                    </div>

                    <div>

                        <h3>Explore my actual implementation.</h3>

                        <p>
                            View my hands-on DevSecOps project,
                            Jenkins pipeline configuration and
                            security tool integration on GitHub.
                        </p>

                    </div>

                </div>


                <a
                    className="button button-primary"
                    href="https://github.com/PranayThombre/devsecops_using_jenkins"
                    target="_blank"
                    rel="noopener noreferrer"
                >

                    <FiGithub />
                    View DevSecOps Project
                    <FiArrowUpRight />

                </a>

            </div>

        </section>

    );
}