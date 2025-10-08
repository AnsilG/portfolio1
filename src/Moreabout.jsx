import React from 'react'
import { Container, Button } from "react-bootstrap";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { ReactTyped } from "react-typed";

function Moreabout() {
  return (
    <div>
      <section className="text-center py-5">
      <Container>
        <h1 className="fw-bold">
          
          Best Freelance <span className="text-danger">Digital Marketer</span>  in Chelakkara, Thrissur
        </h1>

        {/* Typing Animation */}
        <h4 className="mt-3 fw-bold">
          <ReactTyped
            strings={["MERN Stack Developer", "SEO Specialist", "Digital Marketer"]}
            typeSpeed={50}
            backSpeed={30}
            loop
          />

        </h4>

        <p className="mt-3 text-muted mx-auto" style={{ maxWidth: "700px" }}>
          I’m a passionate Web Developer and Digital Marketer dedicated to building modern, user-friendly websites and driving impactful online growth. With skills in clean coding, SEO, and social media marketing, I help brands turn ideas into powerful digital experiences
        </p>

        {/* Social Icons */}
        <div className="mt-4">
          <a
            href="https://github.com/"
            target="_blank"
            rel="noreferrer"
            className="mx-2 text-dark fs-4"
          >
            <FaGithub />
          </a>
          <a
            href="https://linkedin.com/"
            target="_blank"
            rel="noreferrer"
            className="mx-2 text-dark fs-4"
          >
            <FaLinkedin />
          </a>
        </div>

        {/* Resume Button */}
        <div className="mt-4">
          <Button
            variant="outline-danger"
            size="lg"
            href="/resume.pdf"
            target="_blank"
          >
            Resume
          </Button>
        </div>
      </Container>
    </section>
    </div>
  )
}

export default Moreabout