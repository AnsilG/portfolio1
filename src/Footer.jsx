import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import { FaLinkedinIn, FaGithub, FaEnvelope, FaPhoneAlt } from "react-icons/fa";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer-section py-5 bg-light">
      <Container>
        <Row className="justify-content-center text-center">
          <Col xs={12}>
            <h4 className="footer-title">
              GET IN <span className="text-danger">TOUCH</span>
            </h4>
          </Col>
        </Row>

        {/* Row of icons with gap */}
        <div className="footer-icons-row mt-4">
          <a
            href="https://www.linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            className="footer-icon"
          >
            <FaLinkedinIn />
          </a>

          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="footer-icon"
          >
            <FaGithub />
          </a>

          <a href="mailto:someone@example.com" className="footer-icon">
            <FaEnvelope />
          </a>

          <a href="tel:+1234567890" className="footer-icon">
            <FaPhoneAlt />
          </a>
        </div>
      </Container>
    </footer>
  );
};

export default Footer;
