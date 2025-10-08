import React from "react";
import { Container, Row, Col, Card } from "react-bootstrap";
import "./Project.css";
import image1 from './assets/Calculator.png';
import image2 from './assets/Furniture.png';
import image3 from './assets/luminarsite.png';
import image4 from './assets/Travel.png';

const projects = [
    { title: "Luminar Site Clone", image: image3, live: "#", repo: "#" },
    { title: "Travel site", image: image4, live: "#", repo: "#" },
    { title: "Furniture Site", image: image2, live: "#", repo: "#" },
    { title: "Calculator", image: image1, live: "#", repo: "#" },
];

const Project = () => {
    return (
        <section className="projects-section py-5">
            <Container>
                <h2 className="text-center fw-bold mb-5 text-danger">PROJECTS</h2>
                <Row className="g-4 justify-content-center">
                    {projects.map((project, index) => (
                        <Col
                            key={index}
                            xs={12}
                            sm={6}  // ✅ 2 cards per row on desktop
                            className="d-flex justify-content-center"
                        >
                            <Card className="project-card shadow-sm text-center">
                                <div className="project-image-wrapper">
                                    <img
                                        src={project.image}
                                        alt={project.title}
                                        className="project-image"
                                    />
                                </div>
                                <Card.Body>
                                    <Card.Title className="fw-bold project-title">
                                        {project.title}
                                    </Card.Title>
                                    <div className="project-links mt-2">
                                        <a
                                            href={project.live}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="project-link"
                                        >
                                            Live link
                                        </a>
                                        <span className="mx-2 text-danger fw-bold">|</span>
                                        <a
                                            href={project.repo}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="project-link"
                                        >
                                            Git-repo
                                        </a>
                                    </div>
                                </Card.Body>
                            </Card>
                        </Col>
                    ))}
                </Row>
            </Container>
        </section>
    );
};

export default Project;
