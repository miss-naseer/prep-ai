import React, { useState } from 'react';
import { motion } from 'framer-motion';
import waitlistBackground from '../assets/prepai.svg'; 


const Waitlist = () => {
  const [email, setEmail] = useState('');

  
  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Thank you for joining the waitlist, ${email}!`);
    setEmail('');
  };

  return (

    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-2">
      
      {/* LEFT SIDE Form Container  */}
      <div className="flex items-center justify-center p-8 md:p-12 bg-gray-50 order-2 lg:order-1">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="w-full max-w-md"
        >
          
          {/* Logo and Brand Name */}
          <div className="">
            {/* <h2 className='top-0 left-0 font-xl'> RentHouse</h2> */}
             {/* <img src={logoImage} alt="GlobalChain Logo" className="w-50 h-50 top-0 left-0  mx-2 absolute mt-[-42px] " />  */}
            <div className="flex  mb-26 top-0 left-0 ">
          <span className="text-[#222222] text-3xl font-extrabold tracking-tighter">
            RentHouse
          </span>
        </div>
          </div>

          <div className="bg-white rounded-xl shadow-2xl border-t-4 border-orange-600 p-8">
            <h2 className={`text-3xl font-bold text-center text-[#222222] mb-6`}>
              Join Our Waitlist
            </h2>
            
            <p className="text-center text-gray-600 mb-6">
              Be the first to know: Join our waitlist today for exclusive access to verified homes and our 24/7 care network.
            </p>
            <form onSubmit={handleSubmit} className="space-y-4">

            <div className="grid md:grid-cols-2 gap-4">
              <div>

                <input
                  type="text"
                  placeholder="First name"
                  className={`w-full p-3 border border-gray-300 rounded-lg focus:ring-1 focus:ring-orange-200 outline-none focus:border-transparent transition`}
                  required
                />
              </div>

              <div>

                <input
                  type="text"
                  placeholder="Last name"
                  className={`w-full p-3 border border-gray-300 rounded-lg focus:ring-1 focus:ring-orange-200 outline-none focus:border-transparent transition`}
                  required
                />
              </div>
            </div>

              <input
                type="email"
                placeholder="Email Address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-1 focus:ring-orange-200 outline-none focus:border-transparent transition"
              />
              <button
                type="submit"
                className={`w-full bg-orange-600 shadow-[#FF4500]/60 text-white font-bold py-3 rounded-lg shadow-md transition duration-300 hover:scale-103 hover:bg-opacity-90`}
              >
                Join Waitlist
              </button>
            </form>
          </div>
          
        </motion.div>
      </div>

      {/* RIGHT SIDE:Image Background */}
      <motion.div
        initial={{ opacity: 0, x: 50 }} 
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
        className="hidden lg:block relative order-1 lg:order-2"
      >
        <img 
          src={waitlistBackground} 
          alt="Waitlist background" 
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className={`absolute inset-0  flex items-center justify-center`}>
        </div>
      </motion.div>
    </div>
  );
};

export default Waitlist;