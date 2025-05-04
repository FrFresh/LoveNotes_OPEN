import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle, Calendar, FileText, UserPlus, RefreshCw, Lightbulb } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'wouter';
import MotionWrapper from '@/components/ui/motion-wrapper';

const Features: React.FC = () => {
  return (
    <div className="min-h-screen pt-24 bg-[#FAFAFA]">
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <MotionWrapper variant="fade" className="mb-16 text-center">
            <h1 className="text-3xl md:text-5xl font-bold text-gray-800 font-montserrat mb-6">
              Features that make caregiving easier
            </h1>
            <p className="text-gray-600 font-opensans max-w-2xl mx-auto text-lg">
              Tools designed specifically for caregivers and their families to simplify your care journey.
            </p>
          </MotionWrapper>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {/* Feature 1 */}
            <MotionWrapper 
              variant="slide" 
              direction="up" 
              delay={0.1} 
              className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-all duration-300"
            >
              <div className="p-4 bg-[#E0F2F1] rounded-full inline-block mb-4">
                <Calendar className="h-8 w-8 text-[#00796B]" />
              </div>
              <h3 className="text-xl font-bold font-montserrat text-gray-800 mb-3">
                Manage appointments
              </h3>
              <p className="text-gray-600 font-opensans">
                Track medical visits, therapies, and important dates in one intuitive calendar that syncs with your healthcare providers.
              </p>
            </MotionWrapper>

            {/* Feature 2 */}
            <MotionWrapper 
              variant="slide" 
              direction="up" 
              delay={0.2} 
              className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-all duration-300"
            >
              <div className="p-4 bg-[#E0F2F1] rounded-full inline-block mb-4">
                <CheckCircle className="h-8 w-8 text-[#00796B]" />
              </div>
              <h3 className="text-xl font-bold font-montserrat text-gray-800 mb-3">
                Track daily care tasks
              </h3>
              <p className="text-gray-600 font-opensans">
                Create and complete medication schedules, exercises, and daily care routines with simple checklists and timely reminders.
              </p>
            </MotionWrapper>

            {/* Feature 3 */}
            <MotionWrapper 
              variant="slide" 
              direction="up" 
              delay={0.3} 
              className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-all duration-300"
            >
              <div className="p-4 bg-[#E0F2F1] rounded-full inline-block mb-4">
                <FileText className="h-8 w-8 text-[#00796B]" />
              </div>
              <h3 className="text-xl font-bold font-montserrat text-gray-800 mb-3">
                Share family notes
              </h3>
              <p className="text-gray-600 font-opensans">
                Keep everyone informed with shared notes, updates on care progress, and important information visible to all family members.
              </p>
            </MotionWrapper>

            {/* Feature 4 */}
            <MotionWrapper 
              variant="slide" 
              direction="up" 
              delay={0.4} 
              className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-all duration-300"
            >
              <div className="p-4 bg-[#E0F2F1] rounded-full inline-block mb-4">
                <UserPlus className="h-8 w-8 text-[#00796B]" />
              </div>
              <h3 className="text-xl font-bold font-montserrat text-gray-800 mb-3">
                Invite loved ones to collaborate
              </h3>
              <p className="text-gray-600 font-opensans">
                Add family members to your care team so everyone stays in the loop, can contribute, and help manage responsibilities.
              </p>
            </MotionWrapper>

            {/* Feature 5 */}
            <MotionWrapper 
              variant="slide" 
              direction="up" 
              delay={0.5} 
              className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-all duration-300"
            >
              <div className="p-4 bg-[#E0F2F1] rounded-full inline-block mb-4">
                <RefreshCw className="h-8 w-8 text-[#00796B]" />
              </div>
              <h3 className="text-xl font-bold font-montserrat text-gray-800 mb-3">
                Sync with healthcare systems
              </h3>
              <p className="text-gray-600 font-opensans">
                Connect with your healthcare provider's system to automatically import appointments and keep your calendar up to date.
              </p>
            </MotionWrapper>

            {/* Feature 6 */}
            <MotionWrapper 
              variant="slide" 
              direction="up" 
              delay={0.6} 
              className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-all duration-300"
            >
              <div className="p-4 bg-[#E0F2F1] rounded-full inline-block mb-4">
                <Lightbulb className="h-8 w-8 text-[#00796B]" />
              </div>
              <h3 className="text-xl font-bold font-montserrat text-gray-800 mb-3">
                Resource library
              </h3>
              <p className="text-gray-600 font-opensans">
                Access condition-specific information, caregiver tips, and support resources tailored to your unique caregiving situation.
              </p>
            </MotionWrapper>
          </div>

          <div className="mt-16 text-center">
            <Link href="/signup">
              <Button className="bg-[#00796B] hover:bg-[#00695C] text-white text-lg py-6 px-8 rounded-md shadow-md hover:shadow-lg transition-all duration-300 group">
                Get Started Free
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Features;