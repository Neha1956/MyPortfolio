import Leftcontent from "./Leftcontent";
import Rightcontent from "./Rightcontent";
import react from "../../assets/react.svg"
import mern from "../../assets/mern.png"
import java from "../../assets/java.png"
function About() {
  return (
    <>
      <div className="flex flex-col  sm:flex-row md:justify-between p-2 lg:pl-40 lg:pr-40">
        {/*left*/}
        <div>
          <Leftcontent />
        </div>
        {/*right*/}
        <div className=" flex flex-col justify-center items-center  ">
         <div className="hover:drop-shadow-[0_4px_6px_rgba(0,255,255,0.5)]">
           <Rightcontent title="Frontend web development" imgSrc={react}/>
         </div>
           <div  className="">
             <Rightcontent title="DSA" imgSrc={java}/>
           </div>

              <div  className="hover:drop-shadow-[0_4px_6px_rgba(0,255,255,0.5)]">
                <Rightcontent title="Backend"imgSrc={mern}/>
              </div>
        </div>
      </div>
    </>
  );
}

export default About;
