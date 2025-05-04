import React from 'react';
import { Heart, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'wouter';
import MotionWrapper from '@/components/ui/motion-wrapper';

const About: React.FC = () => {
  return (
    <div className="min-h-screen pt-24 bg-[#FFF8F5]">
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="flex flex-col md:flex-row items-center gap-10 md:gap-16">
              {/* Image - Bottom on mobile, left on desktop */}
              <div className="w-full md:w-1/2 order-2 md:order-1 mt-8 md:mt-0">
                <MotionWrapper variant="slide" direction="right">
                  <div className="rounded-2xl overflow-hidden shadow-lg">
                    <img 
                      src="/GettyImages-1390975112-e1712176512942.webp" 
                      alt="Caregiver helping elderly woman" 
                      className="w-full h-auto object-cover transform hover:scale-105 transition-transform duration-500" 
                    />
                  </div>
                </MotionWrapper>
              </div>
              
              {/* Text content - Top on mobile, right on desktop */}
              <div className="w-full md:w-1/2 order-1 md:order-2">
                <MotionWrapper variant="fade" delay={0.1}>
                  <h1 className="text-3xl md:text-5xl font-bold text-gray-800 font-montserrat mb-6">
                    Why We Built WithLove
                  </h1>
                  <p className="text-gray-700 text-lg leading-relaxed font-inter mb-8">
                    WithLove was born from personal experience. Caring for a loved one is emotional, overwhelming, and often lonely. We built this platform to help families coordinate care, stay organized, and feel supported—because love is in the details.
                  </p>
                  <div className="flex items-center mb-8">
                    <Heart className="text-[#FF6F61] h-6 w-6 mr-3" />
                    <span className="text-[#00796B] font-medium font-inter">
                      Built with love, by caregivers.
                    </span>
                  </div>
                  <p className="text-gray-700 font-inter mb-10">
                    Our mission is to reduce stress and bring harmony to the caregiving journey, helping families provide the best care possible while taking care of themselves too.
                  </p>
                </MotionWrapper>
              </div>
            </div>

            <MotionWrapper variant="fade" delay={0.3} className="mt-20">
              <div className="bg-white rounded-xl shadow-md p-8 md:p-12">
                <h2 className="text-2xl md:text-3xl font-bold text-gray-800 font-montserrat mb-6 text-center">
                  Our Core Values
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-10">
                  <div className="text-center">
                    <div className="bg-[#E0F2F1] w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Heart className="h-8 w-8 text-[#00796B]" />
                    </div>
                    <h3 className="text-xl font-semibold mb-3 text-gray-800">Compassion</h3>
                    <p className="text-gray-600">
                      We approach every feature with deep empathy for caregivers and the emotional journey they navigate.
                    </p>
                  </div>
                  <div className="text-center">
                    <div className="bg-[#E0F2F1] w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                      <svg className="h-8 w-8 text-[#00796B]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                      </svg>
                    </div>
                    <h3 className="text-xl font-semibold mb-3 text-gray-800">Connection</h3>
                    <p className="text-gray-600">
                      We believe in bringing families together, even when miles apart, through shared care experiences.
                    </p>
                  </div>
                  <div className="text-center">
                    <div className="bg-[#E0F2F1] w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                      <svg className="h-8 w-8 text-[#00796B]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                      </svg>
                    </div>
                    <h3 className="text-xl font-semibold mb-3 text-gray-800">Reliability</h3>
                    <p className="text-gray-600">
                      We create tools you can depend on daily, providing stability in the often unpredictable world of caregiving.
                    </p>
                  </div>
                </div>
              </div>
            </MotionWrapper>

            <MotionWrapper variant="fade" delay={0.4} className="mt-20">
              <div className="bg-[#00796B] text-white rounded-xl shadow-md p-8 md:p-12 text-center">
                <h2 className="text-2xl md:text-3xl font-bold font-montserrat mb-6">
                  Join Our Community
                </h2>
                <p className="max-w-3xl mx-auto mb-8 text-white/90 font-inter">
                  Thousands of families are already experiencing more coordinated, less stressful caregiving with WithLove. Start your journey today with our free account.
                </p>
                <Link href="/signup">
                  <Button className="bg-white text-[#00796B] hover:bg-gray-100 text-lg py-6 px-8 rounded-md shadow-md hover:shadow-lg transition-all duration-300 group">
                    Create Free Account
                    <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </Link>
              </div>
            </MotionWrapper>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <MotionWrapper variant="fade" className="max-w-4xl mx-auto text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-800 font-montserrat mb-4">
              From Our Founder
            </h2>
            <div className="flex justify-center mb-6">
              <div className="w-20 h-1 bg-[#00796B]/30 rounded-full"></div>
            </div>
          </MotionWrapper>

          <div className="max-w-3xl mx-auto">
            <blockquote className="text-xl md:text-2xl text-gray-700 font-montserrat italic mb-8 text-center">
              "WithLove was inspired by real caregiving challenges — trying to juggle medical portals, missed appointments, and family check-ins. It was built to bring peace of mind, clarity, and connection to families caring for loved ones."
            </blockquote>
            <div className="flex justify-center">
              <div className="text-center">
                <div className="w-16 h-16 bg-gray-200 rounded-full mx-auto mb-3 overflow-hidden">
                  <img src="/GettyImages-1073796694.jpeg" alt="Founder" className="w-full h-full object-cover" />
                </div>
                <p className="font-semibold text-gray-800">Sarah Johnson</p>
                <p className="text-sm text-gray-500">Founder & CEO</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;