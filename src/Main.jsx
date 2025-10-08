import React from "react";
import { Container, Button } from "react-bootstrap";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { ReactTyped } from "react-typed";


const Main = () => {
  return (
    <section className="text-center py-5">
      <Container>
        <h1 className="fw-bold">
          Hello, I am <span className="text-danger">Ansil G</span>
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
          Full Stack Developer proficient in both front-end and back-end
          technologies. Skilled in developing scalable web applications with
          expertise in languages such as HTML, CSS, Bootstrap, JavaScript and
          frameworks like React, Node.js, and MongoDB.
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
  );
};

export default Main;