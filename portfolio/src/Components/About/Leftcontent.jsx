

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
                <ul className="text-white pt-2 text-xl">
                 <li> <span  className="text-blue-300">NAME:</span> NEHA KUMARI</li>
                 <li> <span  className="text-blue-300">EMAIL:</span> nehagarhwa5@gmail.com</li>
                  <li> <span  className="text-blue-300"> LinkedIn:</span> <a href="https://www.linkedin.com/in/neha-kumari-cse?lipi=urn%3Ali%3Apage%3Ad_flagship3_profile_view_base_contact_details%3B2MPNyQbJQXO4ureEZMnEhQ%3D%3D">linkedin.com/in/neha-kumari-cse</a></li>
                 <li> <span  className="text-blue-300">LANGUAGE:</span> HINDI,ENGLISH</li>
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
                <p>MERN STACK </p>
                <p>DSA</p>
              </div>
            </div>
          </div>
        </div>
    </>
  )
}

export default Leftcontent
