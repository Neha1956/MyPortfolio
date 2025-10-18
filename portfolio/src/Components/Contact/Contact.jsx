
import contact from "../../assets/contact.png"
function Contact() {
  return (
    <>
    <div className=" mb-20 ">
      <div className="flex flex flex-col justify-center items-center  
  sm:flex-row md:justify-around  ">
        <div className="">
<img src={contact} alt="contact us" className=" sm:w-[60vh] sm:h-[60vh] drop-shadow-[0_4px_6px_rgba(0,255,255,0.5)] "/>
        </div>

        <div className="text-white shadow-lg p-10  border border-gray-900/40   w-[50vh] h-[45vh] sm:w-[70vh] sm:h-[50vh]">
          {/*  Formspree form (email pe data send karega) */}
            {/* Formspree link (tumhara unique endpoint) */}
<form action="https://formspree.io/f/myzdlpel" method="POST">
<input name="username" type="text"placeholder="Name" required={true}  className="bg-white text-black placeholder-gray-700 border rounded p-2 m-2 w-full "/>
<input name="email" type="email"placeholder="Email" required={true}  className="bg-white text-black placeholder-gray-700 border rounded p-2 m-2 w-full"/>
<textarea name="message" placeholder="Message Me"  className="bg-white text-black placeholder-gray-700 border rounded p-2 m-2 w-full"/>
<div className="flex justify-center">
  <input type="submit" value="Submit" className="bg-blue-500 text-white font-semibold py-2 px-4 rounded hover:bg-blue-600 cursor-pointer w-[50%]"/>
</div>
</form>
        </div>
      </div>
    </div>
    </>
  )
}

export default Contact
