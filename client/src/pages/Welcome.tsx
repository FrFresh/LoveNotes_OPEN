import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'wouter';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { 
  Heart, 
  Calendar, 
  ClipboardList, 
  Users, 
  ArrowRight, 
  CheckCircle,
  FileText,
  RefreshCw,
  UserPlus,
  Lightbulb,
  ChevronDown,
  X as XIcon
} from 'lucide-react';
import MotionWrapper, { MotionItem } from '@/components/ui/motion-wrapper';
import ImageCarousel from '@/components/ImageCarousel';
import { useAuth } from '@/context/AuthContext';
import { toast } from '@/hooks/use-toast';

const Welcome = () => {
  const { currentUser } = useAuth();
  const [, setLocation] = useLocation();

  // Function to handle smooth scrolling
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // State to handle navigation background opacity on scroll
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  // Function to handle dashboard navigation
  const handleDashboardClick = () => {
    if (currentUser) {
      // If user is logged in, navigate to dashboard
      setLocation('/dashboard');
    } else {
      // If user is not logged in, show toast and navigate to login
      toast({
        title: "Authentication Required",
        description: "Please log in to access your dashboard.",
        variant: "default",
      });
      setLocation('/login');
    }
  };
  
  // Effect to handle scroll events
  useEffect(() => {
    const handleScroll = () => {
      const offset = window.scrollY;
      if (offset > 80) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    
    window.addEventListener('scroll', handleScroll);
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAFAFA]">
      {/* Sticky Header with Navigation */}
      <header className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        scrolled ? 'bg-white/95 backdrop-blur-sm shadow-sm py-3' : 'bg-transparent py-4 md:py-6'
      }`}>
        <div className="container mx-auto px-4 flex justify-between items-center">
          <Link href="/">
            <div className="flex items-center cursor-pointer">
              <Heart className="text-[#00796B] h-6 w-6 mr-2" />
              <span className={`text-xl font-montserrat font-bold ${scrolled ? 'text-gray-800' : 'text-white'}`}>
                WithLove
              </span>
            </div>
          </Link>
          
          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center space-x-8">
            <button 
              onClick={() => scrollToSection('about')}
              className={`font-inter text-sm font-medium hover:text-[#00796B] transition-colors ${
                scrolled ? 'text-gray-700' : 'text-white'
              }`}
            >
              About
            </button>
            <button 
              onClick={() => scrollToSection('features')}
              className={`font-inter text-sm font-medium hover:text-[#00796B] transition-colors ${
                scrolled ? 'text-gray-700' : 'text-white'
              }`}
            >
              Features
            </button>
            <button 
              onClick={() => scrollToSection('how-it-works')}
              className={`font-inter text-sm font-medium hover:text-[#00796B] transition-colors ${
                scrolled ? 'text-gray-700' : 'text-white'
              }`}
            >
              How It Works
            </button>
            <button 
              onClick={handleDashboardClick}
              className={`font-inter text-sm font-medium hover:text-[#00796B] transition-colors ${
                scrolled ? 'text-gray-700' : 'text-white'
              }`}
            >
              Dashboard
            </button>
            <div className="flex items-center space-x-4 ml-4">
              <Link href="/login">
                <span className={`font-inter text-sm font-medium hover:text-[#00695C] transition-colors ${
                  scrolled ? 'text-[#00796B]' : 'text-white'
                }`}>
                  Log In
                </span>
              </Link>
              <Link href="/signup">
                <Button 
                  size="sm" 
                  className={`rounded-md shadow-sm hover:shadow ${
                    scrolled 
                      ? 'bg-[#00796B] hover:bg-[#00695C] text-white' 
                      : 'bg-white text-[#00796B] hover:bg-gray-100'
                  }`}
                >
                  Create Account
                </Button>
              </Link>
            </div>
          </nav>
          
          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden flex items-center" 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? (
              <XIcon className={`h-6 w-6 ${scrolled ? 'text-gray-800' : 'text-white'}`} />
            ) : (
              <svg 
                className={`h-6 w-6 ${scrolled ? 'text-gray-800' : 'text-white'}`} 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24" 
                xmlns="http://www.w3.org/2000/svg"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
        
        {/* Mobile Menu Dropdown */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white shadow-md px-4 py-6 absolute w-full">
            <div className="flex flex-col space-y-4">
              <button 
                onClick={() => {
                  scrollToSection('about');
                  setMobileMenuOpen(false);
                }}
                className="text-gray-700 hover:text-[#00796B] font-medium transition-colors font-inter text-sm py-2"
              >
                About
              </button>
              <button 
                onClick={() => {
                  scrollToSection('features');
                  setMobileMenuOpen(false);
                }}
                className="text-gray-700 hover:text-[#00796B] font-medium transition-colors font-inter text-sm py-2"
              >
                Features
              </button>
              <button 
                onClick={() => {
                  scrollToSection('how-it-works');
                  setMobileMenuOpen(false);
                }}
                className="text-gray-700 hover:text-[#00796B] font-medium transition-colors font-inter text-sm py-2"
              >
                How It Works
              </button>
              <button 
                onClick={() => {
                  handleDashboardClick();
                  setMobileMenuOpen(false);
                }}
                className="text-gray-700 hover:text-[#00796B] font-medium transition-colors font-inter text-sm py-2"
              >
                Dashboard
              </button>
              <div className="flex flex-col space-y-3 pt-3 border-t border-gray-100">
                <Link href="/login">
                  <span className="text-[#00796B] hover:text-[#00695C] font-medium font-inter text-sm py-2">
                    Log In
                  </span>
                </Link>
                <Link href="/signup">
                  <Button size="sm" className="bg-[#00796B] hover:bg-[#00695C] text-white w-full justify-center rounded-md">
                    Create Account
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        )}
      </header>

      <main className="flex-1">
        {/* Hero Section with Background Image */}
        <section className="relative w-full h-screen flex items-center justify-center text-center text-white">
          {/* Background image with fade overlay */}
          <div className="absolute inset-0 z-0">
            <img
              src="/GettyImages-1390975112-e1712176512942.webp"
              alt="Caregiver helping elderly woman"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black opacity-40" />
          </div>

          {/* Foreground text content */}
          <div className="z-10 px-6 md:px-12 py-12 relative">
            <MotionWrapper variant="fade" className="max-w-4xl mx-auto text-center">
              <MotionItem>
                <h1 className="text-4xl md:text-6xl font-bold mb-6 font-inter tracking-tight text-white">
                  Caregiving made calmer.
                </h1>
              </MotionItem>
              <MotionItem>
                <p className="text-lg md:text-2xl max-w-2xl mx-auto mb-10 font-lato font-light leading-relaxed">
                  WithLove helps you track care tasks, appointments, and updates — all in one shared dashboard.
                </p>
              </MotionItem>
              <MotionItem>
                <div className="mt-10">
                  <Link href="/signup">
                    <Button 
                      size="lg" 
                      className="bg-[#00796B] hover:bg-[#00796B]/90 text-white py-4 px-8 text-lg font-medium rounded-md shadow-lg hover:shadow-xl transition-all duration-300"
                    >
                      Create an Account
                    </Button>
                  </Link>
                </div>
              </MotionItem>
              <MotionItem>
                <div className="mt-12 flex justify-center">
                  <button 
                    onClick={() => scrollToSection('features')}
                    className="flex flex-col items-center text-white hover:text-gray-200 transition-colors"
                  >
                    <span className="text-sm font-medium mb-2 font-inter">Learn More</span>
                    <ChevronDown className="h-5 w-5 animate-bounce" />
                  </button>
                </div>
              </MotionItem>
            </MotionWrapper>
          </div>
        </section>

        {/* Why It Matters Section */}
        <section className="py-20 md:py-24 bg-[#F7F8FA]">
          <div className="container mx-auto px-6 md:px-8">
            <MotionWrapper variant="fade" delay={0.1} className="max-w-3xl mx-auto text-center mb-12">
              <h2 className="text-2xl md:text-3xl lg:text-4xl font-semibold mb-6 text-gray-800 font-lato">
                Because caregiving shouldn't feel like a solo mission.
              </h2>
              <p className="text-lg md:text-xl text-gray-600 leading-relaxed font-inter">
                Whether you're helping a parent recover, managing medications, or juggling appointments across systems — it's a lot. WithLove brings everything into one place, so your focus can stay where it matters most: on the people you love.
              </p>
            </MotionWrapper>
            
            {/* Family and Caregiving Image Gallery */}
            <div className="max-w-5xl mx-auto mt-16">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
                <MotionWrapper 
                  variant="slide" 
                  direction="up" 
                  delay={0.1} 
                  className="col-span-1 aspect-square"
                >
                  <div className="relative h-full rounded-2xl overflow-hidden shadow-md hover:shadow-lg transition-shadow">
                    <img 
                      src="/GettyImages-641818592.jpeg" 
                      alt="Multigenerational family spending time together" 
                      className="w-full h-full object-cover" 
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end p-6">
                      <p className="text-white font-medium text-sm md:text-base font-inter">
                        Families navigating care journeys together
                      </p>
                    </div>
                  </div>
                </MotionWrapper>
                
                <MotionWrapper 
                  variant="slide" 
                  direction="up" 
                  delay={0.2} 
                  className="col-span-1 aspect-square"
                >
                  <div className="relative h-full rounded-2xl overflow-hidden shadow-md hover:shadow-lg transition-shadow">
                    <img 
                      src="/GettyImages-1073796694.jpeg" 
                      alt="Caregiver helping senior family member" 
                      className="w-full h-full object-cover" 
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end p-6">
                      <p className="text-white font-medium text-sm md:text-base font-inter">
                        Supporting with compassion and dignity
                      </p>
                    </div>
                  </div>
                </MotionWrapper>
                
                <MotionWrapper 
                  variant="slide" 
                  direction="up" 
                  delay={0.3} 
                  className="col-span-1 aspect-square"
                >
                  <div className="relative h-full rounded-2xl overflow-hidden shadow-md hover:shadow-lg transition-shadow">
                    <img 
                      src="/GettyImages-1478455547.jpeg" 
                      alt="Adult child helping elderly parent" 
                      className="w-full h-full object-cover" 
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end p-6">
                      <p className="text-white font-medium text-sm md:text-base font-inter">
                        Finding moments of joy in everyday care
                      </p>
                    </div>
                  </div>
                </MotionWrapper>
              </div>
            </div>
            
            {/* Subtle divider with heart icon */}
            <div className="mt-16 flex justify-center items-center">
              <div className="h-px w-16 bg-gray-200"></div>
              <div className="mx-4 text-[#00796B] opacity-80">
                <Heart className="h-6 w-6" />
              </div>
              <div className="h-px w-16 bg-gray-200"></div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="py-16 md:py-24 bg-white">
          <div className="container mx-auto px-4">
            <MotionWrapper variant="fade" className="mb-16 text-center">
              <h2 className="text-2xl md:text-3xl font-bold text-gray-800 font-montserrat mb-4">
                What WithLove Helps You Do
              </h2>
              <p className="text-gray-600 font-opensans max-w-2xl mx-auto">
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
                <div className="p-4 bg-[#FFEBE9] rounded-full inline-block mb-4">
                  <Lightbulb className="h-8 w-8 text-[#FF6F61]" />
                </div>
                <h3 className="text-xl font-bold font-montserrat text-gray-800 mb-3">
                  Get AI-powered weekly updates
                </h3>
                <p className="text-gray-600 font-opensans">
                  Receive smart summaries and insights about care patterns, appointment history, and upcoming schedule changes.
                </p>
              </MotionWrapper>
            </div>
          </div>
        </section>
        
        {/* What Families Are Saying Section */}
        <section className="py-16 md:py-24 bg-[#FFFDF9]">
          <div className="container mx-auto px-4">
            <MotionWrapper variant="fade" className="mb-16 text-center">
              <h2 className="text-2xl md:text-3xl font-bold text-gray-800 font-montserrat mb-4">
                What Families Are Saying
              </h2>
              <p className="text-gray-600 font-opensans max-w-2xl mx-auto">
                Real stories from caregivers who use WithLove every day.
              </p>
            </MotionWrapper>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
              {/* Testimonial 1 */}
              <MotionWrapper variant="slide" direction="up" delay={0.1}>
                <div className="bg-white rounded-xl p-6 shadow hover:shadow-md transition-all duration-300 h-full flex flex-col">
                  <div className="mb-4 flex items-center">
                    <div className="w-12 h-12 rounded-full overflow-hidden bg-[#E0F2F1] flex items-center justify-center mr-4 flex-shrink-0">
                      <span className="text-[#00796B] font-semibold">LM</span>
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-800">Lisa M.</h3>
                      <p className="text-sm text-gray-500">Daughter & Caregiver</p>
                    </div>
                  </div>
                  <blockquote className="text-gray-600 italic font-serif flex-grow">
                    "WithLove helped our family stay organized when my mom came home from surgery. We could focus on her, not the paperwork."
                  </blockquote>
                  <div className="mt-4 flex">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <svg 
                        key={star} 
                        className="h-4 w-4 text-yellow-500 mr-1" 
                        xmlns="http://www.w3.org/2000/svg" 
                        viewBox="0 0 24 24" 
                        fill="currentColor"
                      >
                        <path fillRule="evenodd" d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.007 5.404.433c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.433 2.082-5.006z" clipRule="evenodd" />
                      </svg>
                    ))}
                  </div>
                </div>
              </MotionWrapper>
              
              {/* Testimonial 2 */}
              <MotionWrapper variant="slide" direction="up" delay={0.2}>
                <div className="bg-white rounded-xl p-6 shadow hover:shadow-md transition-all duration-300 h-full flex flex-col">
                  <div className="mb-4 flex items-center">
                    <div className="w-12 h-12 rounded-full overflow-hidden bg-blue-50 flex items-center justify-center mr-4 flex-shrink-0">
                      <span className="text-blue-600 font-semibold">AW</span>
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-800">Andre W.</h3>
                      <p className="text-sm text-gray-500">Primary Care Partner</p>
                    </div>
                  </div>
                  <blockquote className="text-gray-600 italic font-serif flex-grow">
                    "It's like a shared to-do list, calendar, and support group — all in one place. My sister and I can coordinate dad's care even though we live in different cities."
                  </blockquote>
                  <div className="mt-4 flex">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <svg 
                        key={star} 
                        className="h-4 w-4 text-yellow-500 mr-1" 
                        xmlns="http://www.w3.org/2000/svg" 
                        viewBox="0 0 24 24" 
                        fill="currentColor"
                      >
                        <path fillRule="evenodd" d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.007 5.404.433c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.433 2.082-5.006z" clipRule="evenodd" />
                      </svg>
                    ))}
                  </div>
                </div>
              </MotionWrapper>
              
              {/* Testimonial 3 */}
              <MotionWrapper variant="slide" direction="up" delay={0.3}>
                <div className="bg-white rounded-xl p-6 shadow hover:shadow-md transition-all duration-300 h-full flex flex-col">
                  <div className="mb-4 flex items-center">
                    <div className="w-12 h-12 rounded-full overflow-hidden bg-purple-50 flex items-center justify-center mr-4 flex-shrink-0">
                      <span className="text-purple-600 font-semibold">JR</span>
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-800">Jen R.</h3>
                      <p className="text-sm text-gray-500">Sibling Caregiver</p>
                    </div>
                  </div>
                  <blockquote className="text-gray-600 italic font-serif flex-grow">
                    "This took so much off my plate. I could finally rest without forgetting something important. The app keeps track of everything so I don't have to."
                  </blockquote>
                  <div className="mt-4 flex">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <svg 
                        key={star} 
                        className="h-4 w-4 text-yellow-500 mr-1" 
                        xmlns="http://www.w3.org/2000/svg" 
                        viewBox="0 0 24 24" 
                        fill="currentColor"
                      >
                        <path fillRule="evenodd" d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.007 5.404.433c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.433 2.082-5.006z" clipRule="evenodd" />
                      </svg>
                    ))}
                  </div>
                </div>
              </MotionWrapper>
            </div>
          </div>
        </section>

        {/* How It Works Section */}
        <section id="how-it-works" className="py-16 md:py-24 bg-[#FAFAFA]">
          <div className="container mx-auto px-4">
            <MotionWrapper variant="fade" className="mb-16 text-center">
              <h2 className="text-2xl md:text-3xl font-bold text-gray-800 font-montserrat mb-4">
                How It Works
              </h2>
              <p className="text-gray-600 font-opensans max-w-2xl mx-auto">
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

        {/* About Section */}
        <section id="about" className="py-16 md:py-24 bg-[#E0F2F1]">
          <div className="container mx-auto px-4">
            <MotionWrapper variant="fade" className="max-w-3xl mx-auto text-center">
              <h2 className="text-2xl md:text-3xl font-bold text-gray-800 font-montserrat mb-8">
                Built With Love, By a Caregiver
              </h2>
              <blockquote className="text-xl md:text-2xl text-gray-700 font-montserrat italic mb-8">
                "WithLove was inspired by real caregiving challenges — trying to juggle medical portals, missed appointments, and family check-ins. It was built to bring peace of mind, clarity, and connection to families caring for loved ones."
              </blockquote>
              <p className="text-gray-600 font-opensans mb-10 max-w-2xl mx-auto">
                Our mission is to reduce stress and bring harmony to the caregiving journey, helping families provide the best care possible while taking care of themselves too.
              </p>
              <Link href="/signup">
                <Button className="bg-[#00796B] hover:bg-[#00695C] text-white group">
                  Join Our Community
                  <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
            </MotionWrapper>
          </div>
        </section>
        
        {/* Testimonials Section */}
        <section className="bg-[#f9fafb] py-16 md:py-24">
          <div className="max-w-7xl mx-auto px-6 text-center">
            <MotionWrapper variant="fade" className="mb-12">
              <h2 className="text-3xl md:text-4xl font-semibold text-gray-900 font-montserrat">
                Loved by Families Everywhere
              </h2>
            </MotionWrapper>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10">
              <MotionWrapper variant="slide" direction="up" delay={0.1}>
                <div className="bg-white rounded-xl shadow-sm p-8 text-left border border-gray-200 h-full">
                  <p className="text-gray-700 text-lg leading-relaxed font-opensans">
                    "WithLove helped us stay on top of appointments and updates for my dad — all without a single group text. It's brought us peace of mind."
                  </p>
                  <div className="mt-6 text-sm font-medium text-gray-600">— Angela P., Brooklyn, NY</div>
                </div>
              </MotionWrapper>

              <MotionWrapper variant="slide" direction="up" delay={0.2}>
                <div className="bg-white rounded-xl shadow-sm p-8 text-left border border-gray-200 h-full">
                  <p className="text-gray-700 text-lg leading-relaxed font-opensans">
                    "Simple to use and beautifully designed. My siblings and I finally feel like we're working as a team."
                  </p>
                  <div className="mt-6 text-sm font-medium text-gray-600">— Derek F., San Diego, CA</div>
                </div>
              </MotionWrapper>

              <MotionWrapper variant="slide" direction="up" delay={0.3}>
                <div className="bg-white rounded-xl shadow-sm p-8 text-left border border-gray-200 h-full">
                  <p className="text-gray-700 text-lg leading-relaxed font-opensans">
                    "This app made caregiving feel manageable. I no longer feel like I'm doing this alone."
                  </p>
                  <div className="mt-6 text-sm font-medium text-gray-600">— Maria G., Raleigh, NC</div>
                </div>
              </MotionWrapper>
            </div>
          </div>
        </section>

        {/* About WithLove Section */}
        <section id="about" className="py-16 md:py-24 bg-[#FFF8F5]">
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
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-800 font-montserrat mb-6">
                      Why We Built WithLove
                    </h2>
                    <p className="text-gray-700 text-lg leading-relaxed font-inter mb-8">
                      WithLove was born from personal experience. Caring for a loved one is emotional, overwhelming, and often lonely. We built this platform to help families coordinate care, stay organized, and feel supported—because love is in the details.
                    </p>
                    <div className="flex items-center">
                      <Heart className="text-[#FF6F61] h-6 w-6 mr-3" />
                      <span className="text-[#00796B] font-medium font-inter">
                        Built with love, by caregivers.
                      </span>
                    </div>
                  </MotionWrapper>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Dashboard Preview Section */}
        <section id="dashboard" className="py-16 md:py-24 bg-white">
          <div className="container mx-auto px-4">
            <MotionWrapper variant="fade" className="max-w-5xl mx-auto">
              <div className="text-center mb-12">
                <h2 className="text-2xl md:text-3xl font-bold text-gray-800 font-montserrat mb-4">
                  Your Home for All Things Care
                </h2>
                <p className="text-gray-600 font-opensans max-w-2xl mx-auto">
                  Appointments, tasks, and shared notes all live here — easy to access, update, and share.
                </p>
              </div>

              {/* Dashboard Preview with GIF */}
              <motion.div 
                className="relative bg-white rounded-xl shadow-xl p-4 overflow-hidden"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                viewport={{ once: true }}
              >
                <img 
                  src="/gif_withlove.gif" 
                  alt="WithLove Dashboard Preview" 
                  className="rounded-lg w-full max-w-[800px] h-auto mx-auto shadow-xl" 
                />
                
                {/* Static Image as Fallback */}
                <img 
                  src="/dashboard_preview.png" 
                  alt="WithLove Dashboard Static Preview" 
                  className="hidden rounded-lg w-full max-w-[800px] h-auto mx-auto mt-6 shadow-md" 
                />
              </motion.div>

              <div className="text-center mt-12">
                <p className="text-gray-600 font-opensans mb-8 max-w-2xl mx-auto">
                  Experience the clarity and ease of a dashboard designed specifically for caregivers. 
                  Everything you need, right where you need it.
                </p>
                <Link href="/signup">
                  <Button 
                    size="lg" 
                    className="bg-[#00796B] hover:bg-[#00695C] text-white px-8 py-6 text-lg font-medium rounded-lg shadow-md hover:shadow-lg transition-all duration-300"
                  >
                    Get Started Today
                  </Button>
                </Link>
              </div>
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