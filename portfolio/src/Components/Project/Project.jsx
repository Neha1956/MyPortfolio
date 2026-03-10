import Cards from "./Cards"
import icon from "../../assets/react.svg"
function Project() {
  return (
    <>
      <div className="p-6 mt-25">
        <h1 className="text-2xl font-bold text-center mb-6 bg-gradient-to-r from-red-400 to-white bg-clip-text text-transparent text-3xl">
           React.js & MERN Stack Projects
        </h1>

        {/* Horizontal scrollable row */}
        <div className="flex overflow-x-auto scroll-smooth gap-6 pb-4 whitespace-nowrap mt-10">
          <Cards title="MERN Blog App" demoLink="https://mern-blog-frontend-one-zeta.vercel.app/" codeLink="https://github.com/Neha1956/MERN_BLOG_frontend.git"/>
           <Cards title="MERN Task Manager App" demoLink="https://task-manager-ebon-psi.vercel.app/"  codeLink="https://github.com/Neha1956/Task_Manager.git" />
             <Cards title="Movie Explorer" demoLink="https://film-vault-ashy.vercel.app/" codeLink="https://github.com/Neha1956/FilmVault.git" />
         
          <Cards title="Weather App"  demoLink="https://weather-app-using-react-opal.vercel.app/"
            codeLink="https://github.com/Neha1956/weather_App-using-React.git" imgSrc={icon}/>
        
          <Cards title="Login_SignUp Page" demoLink="https://login-sign-up-project-neon.vercel.app/"  codeLink="https://github.com/Neha1956/loginSignUp_project.git" />
         
         
          
        </div>
      </div>
    </>
  )
}

export default Project
