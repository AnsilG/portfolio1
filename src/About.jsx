import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import "./About.css"; // <-- Linking CSS file here

const About = () => {
  return (
    <section id="about" className="py-5">
      <Container>
        <Row className="justify-content-center">
          <Col md={12} className="text-center mb-4">
            <h2 className="fw-bold">
              ABOUT <span className="text-danger">ME</span>
            </h2>
          </Col>
        </Row>

        <Row className="align-items-center">
          {/* Left side */}
          <Col md={6}>
            <h3 className="fw-bold">
              My name is <span className="text-danger">Ansil G</span> I am a
              <br />
              MERN Stack Developer
            </h3>
          </Col>

          {/* Right side */}
          <Col md={6}>
            <p>
              I have completed my graduation in Bsc cs from{" "}
              <span className="text-danger">Kerala University</span>.
              <br />
              Then I joined full stack development course in{" "}
              <span className="text-danger">Luminar Techno Lab</span>.
              <br />
              I&apos;ve always been passionate about programming and technology.
            </p>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default About;
