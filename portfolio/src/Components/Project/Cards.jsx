function Cards({ title, demoLink, codeLink, imgSrc }) {
  return (
    <div className="group w-[40vh] h-[25vh] rounded shadow-lg border border-gray-900/70 text-center items-center pt-6 text-white mt-4 relative hover:drop-shadow-[0_4px_6px_rgba(0,255,255,0.5)] shrink-0 overflow-hidden">
      {/* Title */}
      <h1 className="bg-gradient-to-r from-cyan-400 to-white bg-clip-text text-transparent text-xl font-bold mb-4 relative z-10">
        {title}
      </h1>

      {/* Image on hover */}
          {/*
      <img
        src={imgSrc}
        alt={title}
        className="absolute top-0 left-0 w-full h-full object-cover opacity-0 group-hover:opacity-100 transition-opacity duration-300"
      />
      */}

      {/* Buttons */}
      <div className="flex justify-center gap-4 mt-4 relative z-10">
        {/* View Demo */}
        <a 
          href={demoLink} 
          target="_blank" 
          rel="noopener noreferrer"
          className="bg-cyan-400 text-black px-3 py-1 rounded-lg font-semibold hover:bg-transparent hover:border hover:border-cyan-300 hover:text-cyan-300 transition duration-300"
        >
          View Demo
        </a>

        {/* View Code */}
        <a 
          href={codeLink} 
          target="_blank" 
          rel="noopener noreferrer"
          className="bg-cyan-400 text-black px-3 py-1 rounded-lg font-semibold hover:bg-transparent hover:border hover:border-cyan-300 hover:text-cyan-300 transition duration-300"
        >
          View Code
        </a>
      </div>
    </div>
  );
}

export default Cards;
