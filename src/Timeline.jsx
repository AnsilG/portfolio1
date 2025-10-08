// Timeline.jsx
import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "./Timeline.css";
import { FaBriefcase, FaGraduationCap } from "react-icons/fa";

const Timeline = () => {
  return (
    <section className="timeline-section py-5">
      <div className="container">
        <h2 className="text-center mb-5">
          MY <span className="text-danger fw-bold">TIMELINE</span>
        </h2>

        <div className="timeline">
          {/* Item 1 */}
          <div className="timeline-item left">
            <div className="timeline-icon">
              <FaBriefcase />
            </div>
            <div className="timeline-content text-center">
              <h6 className="text-muted text-start">2023–2024</h6>
              <h5 className="fw-bold text-danger">
                Full Stack Developer, Intern (Online)
              </h5>
              <h6>Luminar Techno Lab, Kochi</h6>
              <p>
                Started in Dec 2023 and worked on 10+ projects using React,
                Node.js, and MongoDB till Aug 2024.
              </p>
            </div>
          </div>

          {/* Item 2 */}
          <div className="timeline-item right">
            <div className="timeline-icon">
              <FaGraduationCap />
            </div>
            <div className="timeline-content text-center">
              <h6 className="text-muted text-start">2020–2023</h6>
              <h5 className="fw-bold text-danger">
                B.Sc. (Computer Science)
              </h5>
              <h6>CMC, Kerala University, Thrissur</h6>
              <p>
                Studied Bachelor of Computer Science covering all programming
                streams and subjects.
              </p>
            </div>
          </div>

          {/* Item 3 */}
          <div className="timeline-item left">
            <div className="timeline-icon">
              <FaGraduationCap />
            </div>
            <div className="timeline-content text-center">
              <h6 className="text-muted text-start">2018–2020</h6>
              <h5 className="fw-bold text-danger">
                HSC Computer Science
              </h5>
              <h6>St. Thomas School, Mayannur, Thrissur</h6>
              <p>
                Studied 12th Science and Passed
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Timeline;
