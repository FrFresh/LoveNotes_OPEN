import React, { useState } from 'react';
import { useLocation } from 'wouter';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Check, CalendarDays, Users, Bell, ArrowLeft, ArrowRight } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import MotionWrapper, { MotionItem } from '@/components/ui/motion-wrapper';

const Onboarding = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [, navigate] = useLocation();
  const { currentUser } = useAuth();
  
  // Onboarding steps content
  const steps = [
    {
      title: "Coordinate care in one place",
      description: "Track appointments, medications, and tasks all in your personalized dashboard. Stay organized and reduce your stress.",
      icon: <CalendarDays className="h-16 w-16 text-[#00796B]" />,
      bgColor: "bg-[#E0F2F1]"
    },
    {
      title: "Invite family to stay connected",
      description: "Share updates and coordinate with family members. Everyone stays in the loop with real-time notes and updates.",
      icon: <Users className="h-16 w-16 text-[#00796B]" />,
      bgColor: "bg-[#E8F5E9]"
    },
    {
      title: "Get reminders and gentle nudges",
      description: "Never miss important appointments or tasks with timely notifications and reminders designed to support your care routine.",
      icon: <Bell className="h-16 w-16 text-[#00796B]" />,
      bgColor: "bg-[#E1F5FE]"
    }
  ];

  // Handle navigation between steps
  const [direction, setDirection] = useState(0);
  
  const nextStep = () => {
    if (currentStep < steps.length - 1) {
      setDirection(1);
      setCurrentStep(prev => prev + 1);
    } else {
      // Navigate to dashboard after completing onboarding
      navigate('/dashboard');
    }
  };

  const prevStep = () => {
    if (currentStep > 0) {
      setDirection(-1);
      setCurrentStep(prev => prev - 1);
    }
  };

  // Determine if this is the last step
  const isLastStep = currentStep === steps.length - 1;

  // Get first name from user's display name
  const firstName = currentUser?.displayName?.split(' ')[0] || 'there';

  // Animation variants for slide transitions
  const slideVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 500 : -500,
      opacity: 0
    }),
    center: {
      x: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 300,
        damping: 30,
        duration: 0.4
      }
    },
    exit: (direction: number) => ({
      x: direction < 0 ? 500 : -500,
      opacity: 0,
      transition: {
        type: "spring",
        stiffness: 300,
        damping: 30,
        duration: 0.3
      }
    })
  };

  // Animation for the icon of each step
  const iconAnimation = {
    initial: { scale: 0, rotate: -180 },
    animate: { 
      scale: 1, 
      rotate: 0,
      transition: { 
        type: "spring", 
        stiffness: 260, 
        damping: 20,
        duration: 0.5
      }
    }
  };

  return (
    <div className={`min-h-screen flex items-center justify-center ${steps[currentStep].bgColor} transition-colors duration-500`}>
      <MotionWrapper
        variant="scale"
        className="w-full max-w-4xl p-6 md:p-10 mx-auto bg-white rounded-2xl shadow-xl"
      >
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800 font-montserrat">
            Hi {firstName}, let's get you started
          </h1>
          <p className="text-gray-600 mt-2 font-opensans">
            A few quick tips to help you make the most of WithLove
          </p>
        </div>

        <div className="relative h-[400px] overflow-hidden rounded-xl mb-6">
          <AnimatePresence custom={direction} mode="popLayout" initial={false}>
            <motion.div
              key={currentStep}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              className="absolute top-0 left-0 w-full h-full p-8 flex flex-col items-center justify-center"
            >
              <motion.div 
                className="mb-8 p-4 rounded-full bg-[#00796B]/10"
                initial={iconAnimation.initial}
                animate={iconAnimation.animate}
              >
                {steps[currentStep].icon}
              </motion.div>
              
              <motion.h2 
                className="text-2xl md:text-3xl font-semibold text-gray-800 mb-4 text-center font-montserrat"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                {steps[currentStep].title}
              </motion.h2>
              
              <motion.p 
                className="text-gray-600 text-center max-w-lg font-opensans"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
              >
                {steps[currentStep].description}
              </motion.p>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Progress indicator */}
        <div className="flex justify-center items-center space-x-3 my-6">
          {steps.map((_, index) => (
            <motion.button
              key={index}
              onClick={() => {
                setDirection(index > currentStep ? 1 : -1);
                setCurrentStep(index);
              }}
              initial={{ scale: 0.8 }}
              animate={{ 
                scale: 1,
                backgroundColor: currentStep === index ? '#00796B' : '#E0E0E0'
              }}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              className={`h-3 ${currentStep === index ? 'w-10' : 'w-3'} rounded-full transition-all duration-300`}
              transition={{ delay: index * 0.1 }}
            />
          ))}
        </div>

        {/* Navigation buttons */}
        <div className="flex justify-between mt-8">
          <Button
            variant="outline"
            onClick={prevStep}
            disabled={currentStep === 0}
            className={`${currentStep === 0 ? 'invisible' : 'visible'} border-[#00796B] text-[#00796B]`}
          >
            <ArrowLeft className="mr-2 h-4 w-4" /> Back
          </Button>

          <Button
            onClick={nextStep}
            className="bg-[#00796B] hover:bg-[#00695C] px-6 shadow-md hover:shadow-lg transition-all duration-300"
          >
            {isLastStep ? (
              <span className="flex items-center">
                Get Started <Check className="ml-2 h-4 w-4" />
              </span>
            ) : (
              <span className="flex items-center">
                Next <ArrowRight className="ml-2 h-4 w-4" />
              </span>
            )}
          </Button>
        </div>
      </MotionWrapper>
    </div>
  );
};

export default Onboarding;