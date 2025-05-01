import React from 'react';
import { Link } from 'wouter';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Heart, Calendar, ClipboardList, Users, ArrowRight } from 'lucide-react';
import MotionWrapper, { MotionItem } from '@/components/ui/motion-wrapper';

const Welcome = () => {
  // Animation variants for staggered container elements
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2
      }
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAFAFA]">
      {/* Sticky Header */}
      <header className="sticky top-0 bg-white/95 backdrop-blur-sm shadow-sm z-50 px-4 py-4">
        <div className="container mx-auto flex justify-between items-center">
          <Link href="/">
            <div className="flex items-center cursor-pointer">
              <Heart className="text-[#00796B] h-6 w-6 mr-2" />
              <span className="text-xl font-montserrat font-bold text-gray-800">WithLove</span>
            </div>
          </Link>
          <div className="flex items-center space-x-4">
            <Link href="/login">
              <span className="text-[#00796B] hover:text-[#00695C] font-medium cursor-pointer">
                Log In
              </span>
            </Link>
            <Link href="/signup">
              <Button size="sm" className="bg-[#00796B] hover:bg-[#00695C] text-white">
                Create Account
              </Button>
            </Link>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="py-16 md:py-24 bg-[#E0F2F1]">
          <div className="container mx-auto px-4">
            <MotionWrapper variant="stagger" className="max-w-4xl mx-auto text-center">
              <MotionItem>
                <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-800 font-montserrat leading-tight mb-6">
                  Caregiving can be chaotic. <span className="text-[#00796B]">WithLove</span> helps you bring it all together.
                </h1>
              </MotionItem>
              <MotionItem>
                <p className="text-lg md:text-xl text-gray-600 font-opensans mb-10 max-w-3xl mx-auto">
                  Coordinate appointments, daily tasks, and family updates — all in one place, with care.
                </p>
              </MotionItem>
              <MotionItem>
                <div className="flex flex-col sm:flex-row justify-center gap-4 mt-8">
                  <Link href="/signup">
                    <Button 
                      size="lg" 
                      className="bg-[#00796B] hover:bg-[#00695C] text-white px-8 py-6 text-lg font-medium rounded-lg shadow-md hover:shadow-lg transition-all duration-300"
                    >
                      Get Started
                    </Button>
                  </Link>
                  <Button
                    size="lg"
                    variant="outline"
                    className="border-[#00796B] text-[#00796B] hover:bg-[#E0F2F1] px-8 py-6 text-lg font-medium rounded-lg"
                    onClick={() => {
                      const howItWorksSection = document.getElementById('how-it-works');
                      howItWorksSection?.scrollIntoView({ behavior: 'smooth' });
                    }}
                  >
                    See How It Works
                  </Button>
                </div>
              </MotionItem>
            </MotionWrapper>
          </div>
        </section>

        {/* How It Works Section */}
        <section id="how-it-works" className="py-16 md:py-24 bg-white">
          <div className="container mx-auto px-4">
            <MotionWrapper variant="fade" className="mb-16 text-center">
              <h2 className="text-2xl md:text-3xl font-bold text-gray-800 font-montserrat mb-4">
                How WithLove Works
              </h2>
              <p className="text-gray-600 font-opensans max-w-2xl mx-auto">
                A simple, intuitive platform designed specifically for caregivers and their families.
              </p>
            </MotionWrapper>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
              {/* Column 1 */}
              <MotionWrapper 
                variant="slide" 
                direction="up" 
                delay={0.1} 
                className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-all duration-300 border-t-4 border-[#00796B]"
              >
                <div className="p-4 bg-[#E0F2F1] rounded-full inline-block mb-4">
                  <Calendar className="h-8 w-8 text-[#00796B]" />
                </div>
                <h3 className="text-xl font-bold font-montserrat text-gray-800 mb-3">
                  Organize Appointments
                </h3>
                <p className="text-gray-600 font-opensans">
                  Sync and manage upcoming medical visits, therapies, and important dates in one intuitive calendar.
                </p>
              </MotionWrapper>

              {/* Column 2 */}
              <MotionWrapper 
                variant="slide" 
                direction="up" 
                delay={0.2} 
                className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-all duration-300 border-t-4 border-[#FF6F61]"
              >
                <div className="p-4 bg-[#FFEBE9] rounded-full inline-block mb-4">
                  <ClipboardList className="h-8 w-8 text-[#FF6F61]" />
                </div>
                <h3 className="text-xl font-bold font-montserrat text-gray-800 mb-3">
                  Track Daily Tasks
                </h3>
                <p className="text-gray-600 font-opensans">
                  Manage medications, exercises, and daily care routines with simple checklists and timely reminders.
                </p>
              </MotionWrapper>

              {/* Column 3 */}
              <MotionWrapper 
                variant="slide" 
                direction="up" 
                delay={0.3} 
                className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-all duration-300 border-t-4 border-[#00796B]"
              >
                <div className="p-4 bg-[#E0F2F1] rounded-full inline-block mb-4">
                  <Users className="h-8 w-8 text-[#00796B]" />
                </div>
                <h3 className="text-xl font-bold font-montserrat text-gray-800 mb-3">
                  Share Family Updates
                </h3>
                <p className="text-gray-600 font-opensans">
                  Keep everyone in the loop with shared notes, progress updates, and important care information.
                </p>
              </MotionWrapper>
            </div>
          </div>
        </section>

        {/* Emotional CTA Block */}
        <section className="py-16 md:py-20 bg-[#E0F2F1]">
          <div className="container mx-auto px-4">
            <MotionWrapper variant="fade" className="max-w-3xl mx-auto text-center">
              <blockquote className="text-xl md:text-2xl text-gray-700 font-montserrat italic mb-8">
                "Built by a caregiver who wanted more peace of mind for his family."
              </blockquote>
              <p className="text-gray-600 font-opensans mb-10 max-w-2xl mx-auto">
                WithLove was created from firsthand experience with the challenges of coordinating care. 
                Our mission is to reduce stress and bring clarity to the caregiving journey.
              </p>
              <Link href="/signup">
                <Button className="bg-[#00796B] hover:bg-[#00695C] text-white group">
                  See A Demo
                  <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
            </MotionWrapper>
          </div>
        </section>
      </main>

      {/* Call-to-Action Footer */}
      <section className="py-12 md:py-16 bg-[#FAFAFA] border-t border-gray-100">
        <div className="container mx-auto px-4">
          <MotionWrapper variant="fade" className="max-w-3xl mx-auto text-center">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-800 font-montserrat mb-8">
              Ready to simplify caregiving?
            </h2>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Link href="/signup">
                <Button 
                  size="lg" 
                  className="bg-[#00796B] hover:bg-[#00695C] text-white px-8 py-6 text-lg font-medium rounded-lg shadow-md hover:shadow-lg transition-all duration-300"
                >
                  Create Account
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
            </div>
          </MotionWrapper>
        </div>
      </section>

      {/* Footer with copyright */}
      <footer className="py-8 bg-white border-t border-gray-200">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center mb-4 md:mb-0">
              <Heart className="text-[#00796B] h-5 w-5 mr-2" />
              <span className="text-gray-700 font-montserrat font-semibold">
                WithLove
              </span>
            </div>
            <div className="text-gray-500 text-sm font-opensans">
              © {new Date().getFullYear()} WithLove. All rights reserved.
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Welcome;