import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Heart, Calendar, Users, FileText } from "lucide-react";

const Home = () => {
  return (
    <div className="flex-grow">
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-primary-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="lg:flex lg:items-center lg:justify-between">
            <div className="lg:w-1/2 lg:pr-10">
              <h1 className="text-4xl font-bold text-gray-900 sm:text-5xl md:text-6xl">
                <span className="block text-primary">With Love</span>
                <span className="block mt-2">Supporting Caregivers Every Day</span>
              </h1>
              <p className="mt-3 max-w-md mx-auto text-lg text-gray-600 sm:text-xl md:mt-5 md:max-w-3xl">
                A comprehensive platform designed to support family caregivers with the resources, tools, and community they need on their caregiving journey.
              </p>
              <div className="mt-10 sm:flex">
                <Link href="/signup">
                  <a className="w-full flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-white bg-primary hover:bg-primary-700 md:py-4 md:text-lg md:px-10">
                    Get started
                  </a>
                </Link>
                <Link href="#how-it-works">
                  <a className="mt-3 sm:mt-0 sm:ml-3 w-full flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-primary bg-white hover:bg-gray-50 md:py-4 md:text-lg md:px-10">
                    Learn more
                  </a>
                </Link>
              </div>
            </div>
            <div className="mt-12 lg:mt-0 lg:w-1/2">
              <img 
                className="w-full rounded-lg shadow-lg" 
                src="https://images.unsplash.com/photo-1532938911079-1b06ac7ceec7?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80" 
                alt="Caregiver helping elderly person" 
              />
            </div>
          </div>
        </div>
      </section>
      
      {/* Features Section */}
      <section id="features" className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-gray-900">Features Designed for Caregivers</h2>
            <p className="mt-4 max-w-2xl text-xl text-gray-600 mx-auto">
              Everything you need to make caregiving more manageable and less stressful.
            </p>
          </div>
          
          <div className="mt-16 grid gap-8 md:grid-cols-3">
            {/* Feature 1 */}
            <div className="bg-gray-50 rounded-lg p-8 hover:shadow-lg transition-shadow">
              <div className="flex items-center justify-center h-12 w-12 rounded-md bg-primary text-white mb-4">
                <Calendar className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Care Schedule Management</h3>
              <p className="text-gray-600">
                Easily organize appointments, medication times, and care tasks in one central place.
              </p>
            </div>
            
            {/* Feature 2 */}
            <div className="bg-gray-50 rounded-lg p-8 hover:shadow-lg transition-shadow">
              <div className="flex items-center justify-center h-12 w-12 rounded-md bg-pink-500 text-white mb-4">
                <Users className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Support Network</h3>
              <p className="text-gray-600">
                Connect with other caregivers, share experiences, and find support when you need it.
              </p>
            </div>
            
            {/* Feature 3 */}
            <div className="bg-gray-50 rounded-lg p-8 hover:shadow-lg transition-shadow">
              <div className="flex items-center justify-center h-12 w-12 rounded-md bg-purple-500 text-white mb-4">
                <FileText className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Resource Library</h3>
              <p className="text-gray-600">
                Access helpful articles, videos, and guides about caregiving best practices.
              </p>
            </div>
          </div>
        </div>
      </section>
      
      {/* How It Works Section */}
      <section id="how-it-works" className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-gray-900">How It Works</h2>
            <p className="mt-4 max-w-2xl text-xl text-gray-600 mx-auto">
              Three simple steps to get started with With Love's caregiving support platform.
            </p>
          </div>
          
          <div className="mt-16 relative">
            {/* Connection Line (desktop only) */}
            <div className="hidden md:block absolute top-1/2 left-0 right-0 h-0.5 bg-gray-200 transform -translate-y-1/2"></div>
            
            <div className="relative grid gap-12 md:grid-cols-3">
              {/* Step 1 */}
              <div className="text-center relative">
                <div className="flex items-center justify-center h-16 w-16 rounded-full bg-primary text-white text-xl font-bold mx-auto relative z-10">1</div>
                <h3 className="mt-6 text-xl font-bold text-gray-900">Sign Up</h3>
                <p className="mt-3 text-gray-600">
                  Create your free account and complete a brief profile about your caregiving situation.
                </p>
              </div>
              
              {/* Step 2 */}
              <div className="text-center relative">
                <div className="flex items-center justify-center h-16 w-16 rounded-full bg-primary text-white text-xl font-bold mx-auto relative z-10">2</div>
                <h3 className="mt-6 text-xl font-bold text-gray-900">Personalize Your Dashboard</h3>
                <p className="mt-3 text-gray-600">
                  Set up your care schedule, add important contacts, and customize your resource feed.
                </p>
              </div>
              
              {/* Step 3 */}
              <div className="text-center relative">
                <div className="flex items-center justify-center h-16 w-16 rounded-full bg-primary text-white text-xl font-bold mx-auto relative z-10">3</div>
                <h3 className="mt-6 text-xl font-bold text-gray-900">Start Your Supported Journey</h3>
                <p className="mt-3 text-gray-600">
                  Access tools, connect with others, and find resources that make caregiving easier.
                </p>
              </div>
            </div>
          </div>
          
          <div className="mt-16 text-center">
            <Link href="/signup">
              <Button size="lg">Start Today</Button>
            </Link>
          </div>
        </div>
      </section>
      
      {/* Testimonials Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-gray-900">What Caregivers Say</h2>
            <p className="mt-4 max-w-2xl text-xl text-gray-600 mx-auto">
              Hear from caregivers who have found support through our platform.
            </p>
          </div>
          
          <div className="mt-16 grid gap-8 md:grid-cols-3">
            {/* Testimonial 1 */}
            <div className="bg-primary-50 rounded-lg p-8 relative">
              <div className="text-primary absolute -top-4 left-8 text-5xl">"</div>
              <p className="text-gray-700 mb-6 pt-4">
                With Love has transformed how I manage my mother's care. The scheduling tools alone have saved me countless hours of stress and confusion.
              </p>
              <div className="flex items-center">
                <div className="h-10 w-10 rounded-full bg-gray-300 flex-shrink-0"></div>
                <div className="ml-4">
                  <h4 className="font-medium text-gray-900">Sarah J.</h4>
                  <p className="text-sm text-gray-600">Caring for parent with dementia</p>
                </div>
              </div>
            </div>
            
            {/* Testimonial 2 */}
            <div className="bg-primary-50 rounded-lg p-8 relative">
              <div className="text-primary absolute -top-4 left-8 text-5xl">"</div>
              <p className="text-gray-700 mb-6 pt-4">
                The support community here is incredible. Being able to talk to others who understand exactly what I'm going through has been invaluable.
              </p>
              <div className="flex items-center">
                <div className="h-10 w-10 rounded-full bg-gray-300 flex-shrink-0"></div>
                <div className="ml-4">
                  <h4 className="font-medium text-gray-900">Miguel R.</h4>
                  <p className="text-sm text-gray-600">Caring for spouse with chronic illness</p>
                </div>
              </div>
            </div>
            
            {/* Testimonial 3 */}
            <div className="bg-primary-50 rounded-lg p-8 relative">
              <div className="text-primary absolute -top-4 left-8 text-5xl">"</div>
              <p className="text-gray-700 mb-6 pt-4">
                I was feeling completely overwhelmed until I found With Love. Now I have all the resources and support I need in one place.
              </p>
              <div className="flex items-center">
                <div className="h-10 w-10 rounded-full bg-gray-300 flex-shrink-0"></div>
                <div className="ml-4">
                  <h4 className="font-medium text-gray-900">Jamie T.</h4>
                  <p className="text-sm text-gray-600">Caring for child with special needs</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* CTA Section */}
      <section className="py-16 bg-primary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white">Ready to Start Your Supported Caregiving Journey?</h2>
          <p className="mt-4 max-w-2xl text-xl text-primary-100 mx-auto">
            Join thousands of caregivers who have found relief, community, and resources with With Love.
          </p>
          <div className="mt-8 flex justify-center flex-wrap gap-4">
            <Link href="/signup">
              <a className="inline-flex items-center justify-center px-5 py-3 border border-transparent text-base font-medium rounded-md text-primary bg-white hover:bg-gray-50">
                Create Free Account
              </a>
            </Link>
            <Link href="/login">
              <a className="inline-flex items-center justify-center px-5 py-3 border border-transparent text-base font-medium rounded-md text-white bg-primary-700 hover:bg-primary-800">
                Log In
              </a>
            </Link>
          </div>
        </div>
      </section>
      
      {/* About Section */}
      <section id="about" className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:flex lg:items-center lg:justify-between">
            <div className="lg:w-1/2 lg:pr-10">
              <h2 className="text-3xl font-bold text-gray-900">About With Love</h2>
              <p className="mt-4 text-lg text-gray-600">
                With Love was founded by caregivers for caregivers. We understand the challenges you face because we've been there too.
              </p>
              <p className="mt-4 text-lg text-gray-600">
                Our mission is to ensure that no caregiver feels alone or unsupported. We're building technology that makes caregiving more manageable and connects people to the resources and community they need.
              </p>
              <p className="mt-4 text-lg text-gray-600">
                We believe that by supporting caregivers, we're helping to improve care for everyone.
              </p>
            </div>
            <div className="mt-10 lg:mt-0 lg:w-1/2">
              <img 
                className="w-full rounded-lg shadow-lg" 
                src="https://images.unsplash.com/photo-1581579438747-104c53d7fce4?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80" 
                alt="Team of caregiving support specialists" 
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
