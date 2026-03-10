
import women from '../../assets/women.png'
import resume from "../../assets/ResumeNeha.pdf"
import { Typewriter } from "react-simple-typewriter";
function Home() {
  return (
   <>
   <div id="home"  className='flex flex-col-reverse  sm:flex-row md:justify-around '>





<div className=' mt-5 mb-10 text-2xl pl-12  sm:mt-25'> 

<div className='text-white font-bold'>
  <div className='text-3xl'>Hii, I'M</div>

<div className='bg-gradient-to-r from-cyan-400 to-white bg-clip-text text-transparent text-5xl pt-2'>NEHA KUMARI</div>
<div className='text-3xl pt-4'><Typewriter
words={["MERN STACK DEVELOPER ", "FRONTEND WEB DEVELOPER", "BACKEND DEVELOPER"]}
  loop={true}          // infinite loop
        cursor
        cursorStyle="|"      // cursor style
        typeSpeed={100}      // typing speed (ms per character)
        deleteSpeed={80}     // erasing speed (ms per character)
        delaySpeed={1500}    // delay before erasing (ms)
/></div>
</div>
<div className='justify-center text-center mt-4 p-2  '> 

 <a href={resume} download>
                 <button className="bg-cyan-400 rounded-xl text-black p-2 text-base font-bold border border-white drop-shadow-[0_4px_6px_rgba(0,255,255,0.5)] cursor-pointer hover:border-cyan-300 hover:bg-transparent hover:text-cyan-300 transition duration-300">
                   Download Resume
                 </button>
               </a>
 </div>

</div>





    <div className="pl-6">
      <img src={women} alt="title-image" className='w-[70vh] h-[70vh] drop-shadow-[0_4px_6px_rgba(0,255,255,0.5)] ' />

    </div>
   </div>
   
   </>
  )
}

export default Home
