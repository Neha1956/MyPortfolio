

function Rightcontent({ title,imgSrc }) {
  return (
    <>
      <div className="relative group w-[40vh] h-[20vh] rounded shadow-lg border border-gray-900/60 text-center pt-10 text-white mt-4 overflow-hidden cursor-pointer shrink-0 hover:drop-shadow-[0_4px_6px_rgba(0,255,255,0.5)]">
        
        <h1 className="bg-gradient-to-r from-cyan-300 to-white bg-clip-text text-transparent text-3xl z-10 relative">
          {title}
        </h1>

        {/* Image on hover */}
        <img
          src={imgSrc}
          alt={title}
          className="absolute top-0 left-0 w-full h-full object-cover opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        />
      </div>
    </>
  );
}

export default Rightcontent;
