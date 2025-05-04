import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'wouter';
import MotionWrapper from '@/components/ui/motion-wrapper';

const Testimonials: React.FC = () => {
  return (
    <div className="min-h-screen pt-24 bg-[#FAFAFA]">
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <MotionWrapper variant="fade" className="mb-16 text-center">
            <h1 className="text-3xl md:text-5xl font-bold text-gray-800 font-montserrat mb-6">
              Loved by Families Everywhere
            </h1>
            <p className="text-gray-600 font-opensans max-w-2xl mx-auto text-lg">
              Hear how WithLove is making a difference in the lives of caregivers and their families.
            </p>
          </MotionWrapper>

          <div className="max-w-6xl mx-auto">
            {/* Featured testimonial */}
            <MotionWrapper variant="fade" delay={0.1} className="mb-16">
              <div className="bg-white rounded-xl shadow-md p-8 md:p-12">
                <div className="flex flex-col md:flex-row items-center gap-8">
                  <div className="md:w-1/3">
                    <div className="rounded-full overflow-hidden w-32 h-32 mx-auto">
                      <img 
                        src="/GettyImages-1478455547.jpeg" 
                        alt="Testimonial from Angela P." 
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>
                  <div className="md:w-2/3">
                    <svg className="h-10 w-10 text-[#00796B]/30 mb-4" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                    </svg>
                    <p className="text-gray-700 text-xl md:text-2xl leading-relaxed font-opensans mb-6">
                      "WithLove completely transformed how our family manages Mom's care. Before, we were lost in group texts and missed appointments. Now, everyone knows exactly what's happening and when. It's brought us peace of mind during a challenging time."
                    </p>
                    <div className="flex items-center">
                      <div>
                        <p className="font-semibold text-gray-800">Angela P.</p>
                        <p className="text-sm text-gray-500">Brooklyn, NY</p>
                      </div>
                      <div className="ml-auto flex">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <svg key={star} className="h-5 w-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                          </svg>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </MotionWrapper>

            {/* Testimonial grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Testimonial 1 */}
              <MotionWrapper variant="slide" direction="up" delay={0.1}>
                <div className="bg-white rounded-xl shadow-sm p-8 text-left border border-gray-200 h-full">
                  <div className="flex mb-6">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <svg key={star} className="h-5 w-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                  <p className="text-gray-700 text-lg leading-relaxed font-opensans">
                    "WithLove helped us stay on top of appointments and updates for my dad — all without a single group text. It's brought us peace of mind."
                  </p>
                  <div className="mt-6 text-sm font-medium text-gray-600">— Derek F., San Diego, CA</div>
                </div>
              </MotionWrapper>

              {/* Testimonial 2 */}
              <MotionWrapper variant="slide" direction="up" delay={0.2}>
                <div className="bg-white rounded-xl shadow-sm p-8 text-left border border-gray-200 h-full">
                  <div className="flex mb-6">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <svg key={star} className="h-5 w-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                  <p className="text-gray-700 text-lg leading-relaxed font-opensans">
                    "Simple to use and beautifully designed. My siblings and I finally feel like we're working as a team."
                  </p>
                  <div className="mt-6 text-sm font-medium text-gray-600">— Maria G., Raleigh, NC</div>
                </div>
              </MotionWrapper>

              {/* Testimonial 3 */}
              <MotionWrapper variant="slide" direction="up" delay={0.3}>
                <div className="bg-white rounded-xl shadow-sm p-8 text-left border border-gray-200 h-full">
                  <div className="flex mb-6">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <svg key={star} className="h-5 w-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                  <p className="text-gray-700 text-lg leading-relaxed font-opensans">
                    "This app made caregiving feel manageable. I no longer feel like I'm doing this alone."
                  </p>
                  <div className="mt-6 text-sm font-medium text-gray-600">— James T., Chicago, IL</div>
                </div>
              </MotionWrapper>

              {/* Testimonial 4 */}
              <MotionWrapper variant="slide" direction="up" delay={0.4}>
                <div className="bg-white rounded-xl shadow-sm p-8 text-left border border-gray-200 h-full">
                  <div className="flex mb-6">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <svg key={star} className="h-5 w-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                  <p className="text-gray-700 text-lg leading-relaxed font-opensans">
                    "The appointment syncing feature is a lifesaver. I used to constantly call my mom about her upcoming doctors' visits, and now it's all right here."
                  </p>
                  <div className="mt-6 text-sm font-medium text-gray-600">— Rebecca L., Austin, TX</div>
                </div>
              </MotionWrapper>

              {/* Testimonial 5 */}
              <MotionWrapper variant="slide" direction="up" delay={0.5}>
                <div className="bg-white rounded-xl shadow-sm p-8 text-left border border-gray-200 h-full">
                  <div className="flex mb-6">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <svg key={star} className="h-5 w-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                  <p className="text-gray-700 text-lg leading-relaxed font-opensans">
                    "Being able to track medications and appointments in one place has reduced my anxiety tremendously. Such a thoughtfully designed app."
                  </p>
                  <div className="mt-6 text-sm font-medium text-gray-600">— Michael P., Seattle, WA</div>
                </div>
              </MotionWrapper>

              {/* Testimonial 6 */}
              <MotionWrapper variant="slide" direction="up" delay={0.6}>
                <div className="bg-white rounded-xl shadow-sm p-8 text-left border border-gray-200 h-full">
                  <div className="flex mb-6">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <svg key={star} className="h-5 w-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                  <p className="text-gray-700 text-lg leading-relaxed font-opensans">
                    "As someone living far from my parents, WithLove lets me stay involved in their care. The shared notes feature is invaluable for our family."
                  </p>
                  <div className="mt-6 text-sm font-medium text-gray-600">— Sarah K., Denver, CO</div>
                </div>
              </MotionWrapper>
            </div>

            <MotionWrapper variant="fade" delay={0.7} className="mt-16 text-center">
              <Link href="/signup">
                <Button className="bg-[#00796B] hover:bg-[#00695C] text-white group text-lg py-6 px-8 rounded-md shadow-md">
                  Join These Families
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
            </MotionWrapper>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Testimonials;