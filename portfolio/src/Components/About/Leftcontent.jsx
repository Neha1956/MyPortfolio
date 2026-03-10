

import { FaUser, FaEnvelope, FaPhone, FaLinkedin,FaGithub } from 'react-icons/fa';

function Leftcontent() {
  return (
    <>
      
        <div>
          <div className="flex ">
            <div className="flex flex-col items-center">
              <div className="bg-cyan-400 w-[8vh] h-[8vh] rounded-full drop-shadow-[0_4px_6px_rgba(0,255,255,0.5)]"></div>
              {/*  ye line ab circle ke bilkul niche hoga */}
              <div className="bg-white h-[25vh] w-[2px]"></div>
            </div>
            <div className="pl-6 ">
              <h1 className=" bg-gradient-to-r from-red-500 to-pink-200 bg-clip-text text-transparent text-3xl font-bold">
                Peronal info
              </h1>

              <div className="">
                <ul className="text-white pt-2 text-xl ">
                 <li className="flex items-center gap-2"> <FaUser className="text-blue-300" /> NEHA KUMARI</li>
                 <li className="flex items-center gap-2"> <FaEnvelope className="text-blue-300" /> nehagarhwa5@gmail.com</li>
                 <li className="flex items-center gap-2"> <FaPhone className="text-blue-300" /> +91 8252059036</li>
             <li className="flex items-center gap-2 hover:cursor-pointer"> <FaLinkedin className="text-blue-300" /> <a href='https://www.linkedin.com/in/neha-kumari-cse/' target="_blank" rel="noopener noreferrer">linkedin</a></li>
             <li className="flex items-center gap-2 hover:cursor-pointer"> <FaGithub className="text-blue-300" /> <a href='https://github.com/Neha1956' target="_blank" rel="noopener noreferrer">github</a></li>
                </ul>
              
              </div>
            </div>
          </div>

          <div className="flex">
            <div className="flex flex-col items-center">
              <div className="bg-cyan-400 w-[8vh] h-[8vh] rounded-full drop-shadow-[0_4px_6px_rgba(0,255,255,0.5)]"></div>
              {/*  ye line ab circle ke bilkul niche hoga */}
              <div className="bg-white h-[25vh] w-[2px]"></div>
            </div>
            <div className="pl-6">
              <h1 className="text-3xl bg-gradient-to-r from-red-500 to-pink-200 bg-clip-text text-transparent font-bold">
                Education
              </h1>
              <div className="">
                <ul className="text-white pt-2 text-xl">
                 <li> <span className="text-blue-300">DEGREE:</span> B.TECH (pursing)</li>
                 <li> <span className="text-blue-300">BRANCH:</span> COMPUTER SCIENCE & ENGINEERING</li>
                
                 <li> <span className="text-blue-300"> SESSION:</span> 2024 - 2028 </li>
                </ul>
               

               
              </div>
            </div>
          </div>

          <div className="flex">
            <div className="flex flex-col items-center">
              <div className="bg-cyan-400 w-[8vh] h-[8vh] rounded-full drop-shadow-[0_4px_6px_rgba(0,255,255,0.5)]"></div>
              {/*  ye line ab circle ke bilkul niche hoga
      <div className="bg-white h-[25vh] w-[2px]"></div> */}
            </div>
            <div className="pl-6">
              <h1 className="text-3xl bg-gradient-to-r from-red-500 to-pink-200 bg-clip-text text-transparent font-bold">
                Skills
              </h1>
              <div className="text-xl text-white">
                <p>HTML</p>
               
                <p>CSS</p>
                 <p>Tailwind CSS</p>
                 <p>JavaScript</p>
                <p>React</p>
                <p>Redux toolkit</p>
                <p>MERN Stack </p>
                <p> Core Java</p>
                <p>Git/Github</p>
               
                <p>DSA</p>
                
              </div>
              
              
            </div>
            
          </div>
        </div>
    </>
  )
}

export default Leftcontent
