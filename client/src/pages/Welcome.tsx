import React from 'react';
import { Link } from 'wouter';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Heart } from 'lucide-react';

const Welcome = () => {
  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: 0.3,
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: 'spring',
        stiffness: 300,
        damping: 24
      }
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-[#FAFAFA] px-4 py-16">
      <motion.div
        className="w-full max-w-3xl mx-auto text-center"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.div
          variants={itemVariants}
          className="flex justify-center items-center mb-6"
        >
          <Heart className="text-[#00796B] h-16 w-16" />
        </motion.div>

        <motion.h1
          variants={itemVariants}
          className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 text-gray-800 font-montserrat"
        >
          Welcome to
          <span className="text-[#00796B] block mt-2">WithLove</span>
        </motion.h1>

        <motion.p
          variants={itemVariants}
          className="text-xl md:text-2xl text-gray-600 mb-10 font-opensans font-light"
        >
          Caregiving made simpler, together.
        </motion.p>

        <motion.div 
          variants={itemVariants}
          className="w-full md:w-3/4 mx-auto mb-12"
        >
          <div className="bg-white rounded-xl shadow-lg p-4 md:p-6 overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1576765608866-5b51f7802d27?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80"
              alt="Diverse caregivers helping each other"
              className="w-full h-64 md:h-80 object-cover rounded-lg"
            />
          </div>
        </motion.div>

        <motion.div
          variants={itemVariants}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <Link href="/signup">
            <Button
              size="lg"
              className="bg-[#00796B] hover:bg-[#00695C] text-white px-8 py-6 text-lg font-medium rounded-lg"
            >
              Create an Account
            </Button>
          </Link>
          <Link href="/login">
            <Button
              size="lg"
              variant="outline"
              className="border-[#00796B] text-[#00796B] hover:bg-[#E0F2F1] px-8 py-6 text-lg font-medium rounded-lg"
            >
              Log In
            </Button>
          </Link>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default Welcome;