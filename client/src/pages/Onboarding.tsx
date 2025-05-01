import React, { useState } from 'react';
import { useLocation } from 'wouter';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Check, CalendarDays, Users, Bell } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';

const Onboarding = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [, navigate] = useLocation();
  const { currentUser } = useAuth();
  
  // Onboarding steps content
  const steps = [
    {
      title: "Coordinate care in one place",
      description: "Track appointments, medications, and tasks all in your personalized dashboard. Stay organized and reduce your stress.",
      icon: <CalendarDays className="h-16 w-16 text-[#00796B]" />
    },
    {
      title: "Invite family to stay connected",
      description: "Share updates and coordinate with family members. Everyone stays in the loop with real-time notes and updates.",
      icon: <Users className="h-16 w-16 text-[#00796B]" />
    },
    {
      title: "Get reminders and gentle nudges",
      description: "Never miss important appointments or tasks with timely notifications and reminders designed to support your care routine.",
      icon: <Bell className="h-16 w-16 text-[#00796B]" />
    }
  ];

  // Animation variants
  const slideVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 1000 : -1000,
      opacity: 0
    }),
    center: {
      x: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 300,
        damping: 30
      }
    },
    exit: (direction: number) => ({
      x: direction < 0 ? 1000 : -1000,
      opacity: 0,
      transition: {
        type: "spring",
        stiffness: 300,
        damping: 30
      }
    })
  };

  const backgroundVariants = {
    initial: { opacity: 0 },
    animate: { opacity: 1 },
    exit: { opacity: 0 }
  };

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

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#E0F2F1]">
      <motion.div
        className="w-full max-w-4xl p-6 md:p-10 mx-auto bg-white rounded-2xl shadow-xl"
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <div className="text-center mb-8">
          <motion.h1 
            className="text-3xl font-bold text-gray-800"
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            Hi {firstName}, let's get you started
          </motion.h1>
          <motion.p
            className="text-gray-600 mt-2"
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            A few quick tips to help you make the most of WithLove
          </motion.p>
        </div>

        <div className="relative h-[400px] overflow-hidden">
          <AnimatePresence custom={direction} mode="popLayout" initial={false}>
            <motion.div
              key={currentStep}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              className="absolute top-0 left-0 w-full h-full"
            >
              <div className="flex flex-col items-center justify-center h-full px-4 py-8">
                <motion.div 
                  className="mb-6"
                  initial={{ scale: 0, rotate: -180 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ type: "spring", stiffness: 260, damping: 20 }}
                >
                  {steps[currentStep].icon}
                </motion.div>
                <motion.h2 
                  className="text-2xl font-semibold text-gray-800 mb-4 text-center"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                >
                  {steps[currentStep].title}
                </motion.h2>
                <motion.p 
                  className="text-gray-600 text-center max-w-lg"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.3 }}
                >
                  {steps[currentStep].description}
                </motion.p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Progress indicator */}
        <div className="flex justify-center items-center space-x-2 my-6">
          {steps.map((_, index) => (
            <motion.div
              key={index}
              initial={{ scale: 0 }}
              animate={{ 
                scale: 1,
                backgroundColor: currentStep === index ? '#00796B' : '#E0E0E0'
              }}
              className={`h-2.5 w-2.5 rounded-full`}
              transition={{ delay: index * 0.1 }}
            />
          ))}
        </div>

        {/* Navigation buttons */}
        <div className="flex justify-between mt-8">
          <Button
            variant="ghost"
            onClick={prevStep}
            disabled={currentStep === 0}
            className={`${currentStep === 0 ? 'invisible' : 'visible'}`}
          >
            Back
          </Button>

          <Button
            onClick={nextStep}
            className="bg-[#00796B] hover:bg-[#00695C] px-6"
          >
            {isLastStep ? (
              <span className="flex items-center">
                Get Started <Check className="ml-2 h-4 w-4" />
              </span>
            ) : (
              "Next"
            )}
          </Button>
        </div>
      </motion.div>
    </div>
  );
};

export default Onboarding;