import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'wouter';
import MotionWrapper from '@/components/ui/motion-wrapper';
import ImageCarousel from '@/components/ImageCarousel';

const HowItWorks: React.FC = () => {
  return (
    <div className="min-h-screen pt-24 bg-[#FAFAFA]">
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <MotionWrapper variant="fade" className="mb-16 text-center">
            <h1 className="text-3xl md:text-5xl font-bold text-gray-800 font-montserrat mb-6">
              How WithLove Works
            </h1>
            <p className="text-gray-600 font-opensans max-w-2xl mx-auto text-lg">
              WithLove makes getting started with organized caregiving simple and intuitive.
            </p>
          </MotionWrapper>

          <div className="max-w-5xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              {/* Steps on the left */}
              <div className="grid grid-cols-1 gap-8">
                {/* Step 1 */}
                <MotionWrapper variant="slide" direction="left" delay={0.1}>
                  <div className="flex items-start">
                    <div className="w-12 h-12 bg-[#E0F2F1] rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                      <span className="text-[#00796B] text-xl font-bold">1</span>
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-gray-800 mb-2 font-montserrat">
                        Create your care team
                      </h3>
                      <p className="text-gray-600 font-opensans">
                        Sign up for a free account and invite family members to join your care circle, ensuring everyone stays informed.
                      </p>
                    </div>
                  </div>
                </MotionWrapper>
                
                {/* Step 2 */}
                <MotionWrapper variant="slide" direction="left" delay={0.2}>
                  <div className="flex items-start">
                    <div className="w-12 h-12 bg-[#E0F2F1] rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                      <span className="text-[#00796B] text-xl font-bold">2</span>
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-gray-800 mb-2 font-montserrat">
                        Setup your dashboard
                      </h3>
                      <p className="text-gray-600 font-opensans">
                        Add care tasks, appointments, and notes that everyone on your team can access and update in real-time.
                      </p>
                    </div>
                  </div>
                </MotionWrapper>
                
                {/* Step 3 */}
                <MotionWrapper variant="slide" direction="left" delay={0.3}>
                  <div className="flex items-start">
                    <div className="w-12 h-12 bg-[#E0F2F1] rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                      <span className="text-[#00796B] text-xl font-bold">3</span>
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-gray-800 mb-2 font-montserrat">
                        Stay connected & organized
                      </h3>
                      <p className="text-gray-600 font-opensans">
                        Keep track of everything in one place and receive important updates and reminders when you need them most.
                      </p>
                    </div>
                  </div>
                </MotionWrapper>
                
                <MotionWrapper variant="fade" delay={0.4}>
                  <Link href="/signup">
                    <Button 
                      size="lg" 
                      className="bg-[#00796B] hover:bg-[#00695C] text-white group mt-4"
                    >
                      Get Started Free
                      <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </Link>
                </MotionWrapper>
              </div>
              
              {/* Image carousel on the right */}
              <MotionWrapper variant="slide" direction="right" delay={0.3} className="h-[450px]">
                <div className="h-full">
                  <ImageCarousel 
                    images={[
                      {
                        src: "/GettyImages-641818592.jpeg",
                        alt: "Multigenerational family spending time together"
                      },
                      {
                        src: "/GettyImages-1073796694.jpeg",
                        alt: "Caregiver helping senior family member"
                      },
                      {
                        src: "/GettyImages-1478455547.jpeg",
                        alt: "Adult child helping elderly parent"
                      }
                    ]}
                    className="h-full"
                  />
                </div>
              </MotionWrapper>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <MotionWrapper variant="fade" className="max-w-4xl mx-auto text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-800 font-montserrat mb-4">
              Easy to Use, Powerful to Help
            </h2>
            <p className="text-gray-600 font-opensans">
              We've simplified every aspect of the caregiving experience to focus on what matters most: providing care with love.
            </p>
          </MotionWrapper>

          <div className="max-w-5xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <MotionWrapper variant="slide" direction="up" delay={0.1} className="bg-gray-50 p-8 rounded-xl">
                <h3 className="text-xl font-semibold mb-4 text-gray-800">For Primary Caregivers</h3>
                <ul className="space-y-3">
                  <li className="flex items-start">
                    <div className="bg-[#E0F2F1] rounded-full p-1 mr-3 mt-1">
                      <svg className="w-3 h-3 text-[#00796B]" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"></path>
                      </svg>
                    </div>
                    <span className="text-gray-600">Centralize all care information in one secure location</span>
                  </li>
                  <li className="flex items-start">
                    <div className="bg-[#E0F2F1] rounded-full p-1 mr-3 mt-1">
                      <svg className="w-3 h-3 text-[#00796B]" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"></path>
                      </svg>
                    </div>
                    <span className="text-gray-600">Set up clear task lists that can be assigned and tracked</span>
                  </li>
                  <li className="flex items-start">
                    <div className="bg-[#E0F2F1] rounded-full p-1 mr-3 mt-1">
                      <svg className="w-3 h-3 text-[#00796B]" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"></path>
                      </svg>
                    </div>
                    <span className="text-gray-600">Automate appointment syncing to reduce scheduling stress</span>
                  </li>
                  <li className="flex items-start">
                    <div className="bg-[#E0F2F1] rounded-full p-1 mr-3 mt-1">
                      <svg className="w-3 h-3 text-[#00796B]" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"></path>
                      </svg>
                    </div>
                    <span className="text-gray-600">Share the care burden with trusted family members</span>
                  </li>
                </ul>
              </MotionWrapper>

              <MotionWrapper variant="slide" direction="up" delay={0.2} className="bg-gray-50 p-8 rounded-xl">
                <h3 className="text-xl font-semibold mb-4 text-gray-800">For Family Members</h3>
                <ul className="space-y-3">
                  <li className="flex items-start">
                    <div className="bg-[#E0F2F1] rounded-full p-1 mr-3 mt-1">
                      <svg className="w-3 h-3 text-[#00796B]" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"></path>
                      </svg>
                    </div>
                    <span className="text-gray-600">Stay updated on your loved one's needs and progress</span>
                  </li>
                  <li className="flex items-start">
                    <div className="bg-[#E0F2F1] rounded-full p-1 mr-3 mt-1">
                      <svg className="w-3 h-3 text-[#00796B]" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"></path>
                      </svg>
                    </div>
                    <span className="text-gray-600">Contribute to care from anywhere, even remotely</span>
                  </li>
                  <li className="flex items-start">
                    <div className="bg-[#E0F2F1] rounded-full p-1 mr-3 mt-1">
                      <svg className="w-3 h-3 text-[#00796B]" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"></path>
                      </svg>
                    </div>
                    <span className="text-gray-600">View the calendar to coordinate visits and support</span>
                  </li>
                  <li className="flex items-start">
                    <div className="bg-[#E0F2F1] rounded-full p-1 mr-3 mt-1">
                      <svg className="w-3 h-3 text-[#00796B]" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"></path>
                      </svg>
                    </div>
                    <span className="text-gray-600">Leave notes and updates for other care team members</span>
                  </li>
                </ul>
              </MotionWrapper>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HowItWorks;