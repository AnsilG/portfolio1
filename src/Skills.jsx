// Skills.jsx
import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import {
  SiJavascript,
  SiHtml5,
  SiCss3,
  SiReact,
  SiNodedotjs,
  SiMongodb,
  SiExpress,
  SiNetlify,
  SiBootstrap,
  SiMaterialdesign,
  SiRedux,
  SiGithub,
} from "react-icons/si";

import "./Skills.css";

const skillsData = [
  { icon: <SiJavascript color="#f7df1e" size={40} />, name: "JavaScript" },
  { icon: <SiHtml5 color="#e34f26" size={40} />, name: "HTML" },
  { icon: <SiCss3 color="#1572b6" size={40} />, name: "CSS" },
  { icon: <SiReact color="#61dafb" size={40} />, name: "React" },
  { icon: <SiNodedotjs color="#68a063" size={40} />, name: "Node.js" },
  { icon: <SiMongodb color="#47a248" size={40} />, name: "MongoDB" },
  { icon: <SiExpress color="#000000" size={40} />, name: "Express" },
  { icon: <SiNetlify color="#00c7b7" size={40} />, name: "Netlify" },
  { icon: <SiBootstrap color="#7952b3" size={40} />, name: "Bootstrap" },
  { icon: <SiMaterialdesign color="#e91e63" size={40} />, name: "Material UI" },
  { icon: <SiRedux color="#764abc" size={40} />, name: "Redux" },
  { icon: <SiGithub color="#333" size={40} />, name: "GitHub" },
];

const Skills = () => {
  return (
    <section className="skills-section py-5">
      <Container>
        <h2 className="text-center fw-bold text-danger mb-4">SKILLS</h2>
        <Row className="g-4 justify-content-center">
          {skillsData.map((skill, index) => (
            <Col xs={6} sm={4} md={3} lg={2} key={index}>
              <div className="skill-card text-center p-3 shadow-sm">
                <div className="skill-icon mb-2">{skill.icon}</div>
                <p className="mt-1 fw-medium">{skill.name}</p>
              </div>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
};

export default Skills;
