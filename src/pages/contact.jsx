import React, { useState } from "react";

import {
  FiMail,
  FiArrowUpRight,
  FiDownload,
  FiGithub,
  FiLinkedin,
  FiMapPin,
  FiSend,
  FiUser,
  FiMessageSquare,
} from "react-icons/fi";

import emailjs from "@emailjs/browser";
import { toast } from "react-toastify";

import { PROFILE } from "../portfolioData";
import Earth from "../componets/Earth";

import "./contact.css";

export default function Contact() {
  const [sending, setSending] = useState(false);

  const sendEmail = async (event) => {
  event.preventDefault();

  if (sending) return;

  const form = event.currentTarget;

  const serviceId = process.env.REACT_APP_EMAILJS_SERVICE_ID;
  const templateId = process.env.REACT_APP_EMAILJS_TEMPLATE_ID;
  const publicKey = process.env.REACT_APP_EMAILJS_PUBLIC_KEY;

  if (!serviceId || !templateId || !publicKey) {
    toast.error("Email service is not configured.");
    return;
  }

  setSending(true);

  try {
    await emailjs.sendForm(
      serviceId,
      templateId,
      form,
      {
        publicKey: publicKey,
      }
    );

    toast.success("Message sent successfully!");
    form.reset();

  } catch (error) {
    console.error("EmailJS error:", error);

    toast.error(
      error?.text ||
      "Unable to send message. Please try again."
    );

  } finally {
    setSending(false);
  }
};

  return (
    <section
      className="section-wrap section-block contact-section"
      id="contact"
    >
      {/* CONTACT BANNER */}

      <div className="contact-banner reveal">
        <div className="banner-glow" aria-hidden="true"></div>

        <span className="eyebrow">GET IN TOUCH</span>

        <h2>
          Looking for a developer who can <span>build it and deploy it?</span>
        </h2>

        <p>
          I'm open to Full Stack, Cloud Engineering and DevOps opportunities.
          Let's connect and build something meaningful.
        </p>

        <div className="banner-actions">
          <a
            className="button button-primary"
            href={`mailto:${PROFILE.email}?subject=Opportunity for Pranay`}
          >
            <FiMail />
            Email me
            <FiArrowUpRight />
          </a>

          <a
            className="button button-secondary"
            href={PROFILE.resume}
            target="_blank"
            rel="noopener noreferrer"
          >
            View resume
            <FiDownload />
          </a>
        </div>
      </div>

      {/* MAIN CONTACT GRID */}

      <div className="contact-grid">
        {/* LEFT SIDE */}

        <div className="contact-copy reveal">
          <span className="contact-mini-label">{"// LET'S CONNECT"}</span>

          <h3>
            Let's build
            <br />
            <span>something meaningful.</span>
          </h3>

          <p>
            Whether it's a career opportunity, project collaboration, or simply
            a conversation about technology, feel free to reach out.
          </p>

          {/* EMAIL */}

          <a
            className="contact-info-card"
            href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(PROFILE.email)}&su=${encodeURIComponent("Contact - Pranay Thombre")}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            <div className="contact-info-icon">
              <FiMail />
            </div>

            <div className="contact-info-content">
              <span>Email address</span>
              <strong>{PROFILE.email}</strong>
            </div>

            <FiArrowUpRight className="contact-info-arrow" />
          </a>

          {/* LOCATION */}

          <div className="contact-info-card">
            <div className="contact-info-icon">
              <FiMapPin />
            </div>

            <div className="contact-info-content">
              <span>Based in</span>
              <strong>Pune, Maharashtra, India</strong>
            </div>
          </div>

          {/* SOCIAL LINKS */}

          <div className="contact-socials">
            <a href={PROFILE.github} target="_blank" rel="noopener noreferrer">
              <FiGithub />
              GitHub
              <FiArrowUpRight />
            </a>

            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
            >
              <FiLinkedin />
              LinkedIn
              <FiArrowUpRight />
            </a>
          </div>

          {/* RESPONSIVE EARTH */}

          <div className="earth-container">
            <div className="earth-glow" aria-hidden="true"></div>

            <div className="earth-scene">
              <Earth />
            </div>

            <div className="earth-caption">
              <i></i>
              AVAILABLE FOR OPPORTUNITIES
            </div>
          </div>
        </div>

        {/* RIGHT SIDE - CONTACT FORM */}

        <form
          className="contact-form glass-card reveal"
          onSubmit={sendEmail}
          aria-busy={sending}
        >
          <div className="contact-form-heading">
            <div className="contact-form-icon">
              <FiSend />
            </div>

            <span className="contact-mini-label">START A CONVERSATION</span>

            <h3>Send me a message.</h3>

            <p>Have something in mind? I'd love to hear from you.</p>
          </div>

          {/* NAME */}

          <label htmlFor="contact-name">Your name</label>

          <div className="contact-input-wrapper">
            <FiUser aria-hidden="true" />

            <input
              id="contact-name"
              name="name"
              type="text"
              placeholder="Enter your name"
              autoComplete="name"
              required
            />
          </div>

          {/* EMAIL */}

          <label htmlFor="contact-email">Email address</label>

          <div className="contact-input-wrapper">
            <FiMail aria-hidden="true" />

            <input
              id="contact-email"
              name="email"
              type="email"
              placeholder="you@example.com"
              autoComplete="email"
              required
            />
          </div>

          {/* MESSAGE */}

          <label htmlFor="contact-message">Your message</label>

          <div className="contact-input-wrapper textarea-wrapper">
            <FiMessageSquare aria-hidden="true" />

            <textarea
              id="contact-message"
              name="message"
              rows={6}
              placeholder="Tell me a little about what you have in mind..."
              required
            />
          </div>

          {/* SUBMIT BUTTON */}

          <button
            className="button button-primary contact-submit"
            type="submit"
            disabled={sending}
          >
            {sending ? (
              <>
                <span className="contact-spinner"></span>
                Sending message...
              </>
            ) : (
              <>
                <FiSend />
                Send message
                <FiArrowUpRight />
              </>
            )}
          </button>

          <small>You can also reach me directly via email or LinkedIn.</small>
        </form>
      </div>
    </section>
  );
}
