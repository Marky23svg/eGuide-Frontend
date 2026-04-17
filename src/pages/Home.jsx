import React from "react";
import Navbar from "../components/Navbar";  

function Home() {
  return (
    <div className="bg-white">
      
      {/* Grid pattern only on first viewport height */}
      <div className="relative min-h-screen">
        {/* Grid background */}
        <div 
          className="absolute inset-0"
          style={{
            backgroundImage: `
              linear-gradient(to right, rgba(0,0,0,0.08) 0.8px, transparent 0.8px),
              linear-gradient(to bottom, rgba(0,0,0,0.08) 0.8px, transparent 0.8px)
            `,
            backgroundSize: '40px 40px'
          }}
        />
        
        <Navbar/>

        {/* Main content */}
        <main className="relative z-10 max-w-4xl mx-auto px-6 min-h-screen flex flex-col justify-center items-center text-center">
          
          {/* Badge */}
          <div className="px-4 py-2 rounded-full bg-gray-100 text-xs tracking-wider text-gray-600 mb-8">
            PROTOTYPE FOR NOW
          </div>
          
          {/* Heading */}
          <h1 className="text-3xl md:text-4xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
             Elevating the Experience in <br/>ICCT with Convenience
          </h1>
          
          {/* Description */}
          <p className="text-base md:text-lg text-gray-600 leading-relaxed mb-10 max-w-2xl">
            A bridge between students and the institution towards
efficient and guided academic processes in one platform.

          </p>
          
          {/* Buttons */}
          <div className="flex gap-4 flex-wrap justify-center mb-12">
            <button className="px-6 md:px-8 py-3 bg-gray-900 text-white font-semibold rounded-full hover:bg-gray-800 transition-all hover:scale-105 active:scale-95 shadow-md cursor-pointer">
              SEE REQUIREMENTS
            </button>
            {/*<button className="px-6 md:px-8 py-3 bg-gray-100 text-gray-900 font-semibold rounded-full border border-gray-200 hover:bg-gray-200 transition-all hover:scale-105 active:scale-95">
              SEE FEATURES
            </button>*/}
          </div>
          
          
        </main>
      </div>

      {/* Additional content below - different background */}
      <div className="bg-white py-20">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">More Content</h2>
          <p className="text-gray-600">
            This section has a different background color (no grid).
          </p>
        </div>
      </div>

      {/* More sections as needed */}
      <div className="bg-gray-100 py-20">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Another Section</h2>
          <p className="text-gray-600">
            You can keep adding sections with different backgrounds.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Home;