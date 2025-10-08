// import About from './About';
// import './App.css';
// import Footer from './Footer';
// import Header from './Header';
// import Main from './Main';
// import Moreabout from './Moreabout';  // ✅ Already imported
// import Project from './Project';
// import ScrollToTop from './ScrollToTop';
// import Skills from './Skills';
// import Timeline from './Timeline';

// function App() {
//   return (
//     <div className="App">
//       <Header />
//       <div className="section-spacing">
//         <Main />
//       </div>
//       <div className="section-spacing">
//         <About />
//       </div>
//       <div className="section-spacing">
//         <Moreabout />   {/* ✅ Added new page here */}
//       </div>
//       <div className="section-spacing">
//         <Timeline />
//       </div>
//       <div className="section-spacing">
//         <Skills />
//       </div>
//       <div className="section-spacing">
//         <Project />
//       </div>
//       <div className="section-spacing">
//         <Footer />
//       </div>
//       <ScrollToTop />
//     </div>
//   );
// }

// export default App;




import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import About from './About';
import './App.css';
import Footer from './Footer';
import Header from './Header';
import Main from './Main';
import Moreabout from './Moreabout';  // ✅ external page
import Project from './Project';
import ScrollToTop from './ScrollToTop';
import Skills from './Skills';
import Timeline from './Timeline';

function App() {
  return (
    <Router>
      <div className="App">
        <Header />
        <Routes>
          {/* Home Page */}
          <Route path="/" element={
            <>
              <div className="section-spacing">
                <Main />
              </div>
              <div className="section-spacing">
                <About />
              </div>
              <div className="section-spacing">
                <Timeline />
              </div>
              <div className="section-spacing">
                <Skills />
              </div>
              <div className="section-spacing">
                <Project />
              </div>
              <div className="section-spacing">
                <Footer />
              </div>
            </>
          } />

          {/* New AboutMore Page */}
          <Route path="/aboutmore" element={<Moreabout />} />
        </Routes>
        <ScrollToTop />
      </div>
    </Router>
  );
}

export default App;

