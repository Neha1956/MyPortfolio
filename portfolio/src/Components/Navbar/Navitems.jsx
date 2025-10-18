import { Link } from "react-scroll";

function Navitems() {
  return (
    <div>
      <ul className="md:flex flex-rows gap-6 text-white cursor-pointer ">
  <li>
    <Link
      to="home"
      duration={500}
       
      smooth={true}
     spy={true}
     
      activeClass="text-cyan-200 border-b"
      className="hover:text-cyan-300 hover:border-b hover:border-cyan-300 transition duration-300"
        
    >
      Home
    </Link>
  </li>

  <li>
    <Link
      to="about"
      duration={500}
      
      smooth={true}
      spy={true}
      activeClass="text-cyan-200 border-b"
      className="hover:text-cyan-300 hover:border-b hover:border-cyan-300 transition duration-300"
    >
      About
    </Link>
  </li>

  <li>
    <Link
      to="project"
      duration={500}
       
      smooth={true}
      spy={true}
      activeClass="text-cyan-200 border-b"
      className="hover:text-cyan-300 hover:border-b hover:border-cyan-300 transition duration-300"
    >
      Projects
    </Link>
  </li>

  <li>
    <Link
      to="contact"
      duration={500}
      
      smooth={true}
      spy={true}
      activeClass="text-cyan-200 border-b"
      className="hover:text-cyan-300 hover:border-b hover:border-cyan-300 transition duration-300"
    >
      Contact
    </Link>
  </li>
</ul>
    </div>
  )
}

export default Navitems
