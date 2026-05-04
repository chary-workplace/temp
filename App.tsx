import React from 'react';
import Navbar from './components/Navbar';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#F8F9FA] relative overflow-x-hidden font-sans">
      {/* Background decoration with brand colors */}
      <div className="absolute top-0 left-0 w-full h-[600px] bg-gradient-to-br from-blue-50 via-white to-transparent -z-10" />
      <div className="absolute top-20 right-20 w-80 h-80 bg-[#EA4335]/5 rounded-full blur-3xl -z-10" />
      <div className="absolute top-40 left-10 w-96 h-96 bg-[#4285F4]/5 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-20 right-10 w-72 h-72 bg-[#FBBC04]/5 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-40 left-20 w-64 h-64 bg-[#34A853]/5 rounded-full blur-3xl -z-10" />

      {/* Navigation Bar - Fixed position to overlay content without shifting layout */}
      <div className="fixed top-6 left-0 right-0 z-50 flex justify-center px-4 pointer-events-none">
        <Navbar />
      </div>

      {/* Main Content Sections */}
      <main className="max-w-4xl mx-auto px-6 pt-32 pb-24 space-y-32">
        <section id="top" className="min-h-[60vh] flex flex-col justify-center items-center text-center">
          <h1 className="text-5xl md:text-7xl font-bold text-[#202124] mb-6 tracking-tight">
            Design that <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#EA4335] via-[#FBBC04] to-[#4285F4]">connects.</span>
          </h1>
          <p className="text-xl text-[#5f6368] max-w-2xl leading-relaxed">
            Experience a navigation system crafted with precision, blending aesthetics and functionality seamlessly for the modern web.
          </p>
        </section>

        <section id="features" className="py-12">
          <h2 className="text-3xl font-bold text-[#202124] mb-8">Features</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                <div className="w-12 h-12 bg-blue-50 rounded-lg mb-4 flex items-center justify-center text-[#4285F4] font-bold">
                  0{i}
                </div>
                <h3 className="text-xl font-semibold mb-2 text-[#202124]">Advanced Capability</h3>
                <p className="text-[#5f6368]">
                  Seamlessly integrated workflow tools that enhance productivity and streamline your day-to-day operations.
                </p>
              </div>
            ))}
          </div>
        </section>

        <section id="how-it-works" className="py-12">
          <h2 className="text-3xl font-bold text-[#202124] mb-8">How it works</h2>
          <div className="bg-[#202124] text-white p-12 rounded-3xl relative overflow-hidden">
             {/* Decorative abstract shapes */}
             <div className="absolute top-0 right-0 w-64 h-64 bg-[#FBBC04] opacity-10 rounded-full blur-3xl transform translate-x-1/2 -translate-y-1/2"></div>
             <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#34A853] opacity-10 rounded-full blur-3xl transform -translate-x-1/2 translate-y-1/2"></div>
             
            <div className="max-w-xl relative z-10">
              <h3 className="text-2xl font-semibold mb-4">Simple Integration</h3>
              <p className="text-gray-400 mb-8">
                Connect your existing tools with just a few clicks. Our platform handles the heavy lifting so you can focus on what matters most.
              </p>
              <button className="px-6 py-3 bg-[#4285F4] hover:bg-[#3367d6] rounded-xl transition-colors font-medium text-white shadow-lg shadow-blue-500/20">
                Get Started
              </button>
            </div>
          </div>
        </section>

        <section id="pricing" className="py-12">
           <h2 className="text-3xl font-bold text-[#202124] mb-8">Pricing</h2>
           <div className="p-8 bg-white rounded-3xl shadow-lg border border-gray-100 text-center relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#EA4335] via-[#FBBC04] to-[#34A853]"></div>
              <span className="text-sm font-bold tracking-wider text-[#4285F4] uppercase">Pro Plan</span>
              <div className="text-5xl font-bold text-[#202124] mt-4 mb-2">$49</div>
              <p className="text-[#5f6368] mb-8">per month, billed annually</p>
              <ul className="space-y-4 mb-8 text-[#3c4043]">
                <li>Unlimited Projects</li>
                <li>Priority Support</li>
                <li>Advanced Analytics</li>
              </ul>
              <button className="w-full py-3 bg-[#202124] text-white rounded-xl font-medium hover:bg-black transition-colors">
                Choose Plan
              </button>
           </div>
        </section>

        <section id="contact" className="py-12 mb-20">
          <h2 className="text-3xl font-bold text-[#202124] mb-8">Get in touch</h2>
          <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
             <p className="text-xl text-[#5f6368] mb-6">
               Have questions? We'd love to hear from you. Send us a message and we'll respond as soon as possible.
             </p>
             <a href="mailto:hello@example.com" className="text-[#EA4335] font-semibold text-lg hover:underline">
               hello@example.com
             </a>
          </div>
        </section>
      </main>
    </div>
  );
};

export default App;