import About from "./Components/About/About";
import Contact from "./Components/Contact/Contact";
import Home from "./Components/Home/Home";
import Navbar from "./Components/Navbar/Navbar";
import Project from "./Components/Project/Project";

function App() {
  return (
    <>
      <div className="min-h-screen pt-25">
        <Navbar />

        <Home />

        <div id="about" className="min-h-screen pt-20">
          <About />
        </div>
        <div id="project" className="min-h-screen pt-5">
          <Project />
        </div>

        <div id="contact" className="min-h-screen pt-5">
          <Contact />
        </div>

      </div>
    </>
  );
}
export default App;
