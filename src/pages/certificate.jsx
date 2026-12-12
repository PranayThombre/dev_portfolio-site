import React from "react";
import { FiAward } from "react-icons/fi";
import { SectionHeading, spotlight } from "../shared";
import "./certificate.css";

// ==========================================
// CERTIFICATES
// ==========================================

export default function Certificates() {
  return (
    <section className="section-wrap section-block" id="certificates">
      <SectionHeading
        eyebrow="LEARNING & CREDENTIALS"
        title="Certificates and continuous learning."
        text="A space for verified certifications and course credentials as I continue developing my skills."
      />

      <div className="certificate-empty glass-card spot reveal" onMouseMove={spotlight}>
        <div className="certificate-symbol">
          <FiAward />
        </div>

        <div>
          <span className="card-index">CREDENTIALS</span>

          <h3>New milestones will appear here.</h3>

          <p>
            I'm currently building my knowledge through hands-on projects and
            structured learning. Verified certificates will be added here as I
            earn them.
          </p>
        </div>
      </div>
    </section>
  );
}

