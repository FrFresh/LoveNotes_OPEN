import React from 'react';
import { 
  ArrowRight,
  UserRound,
  Users,
  ListChecks,
  Bell,
  ClipboardCheck,
  Calendar,
  MessageSquareText,
  Library,
  CheckCircle2
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'wouter';
import MotionWrapper from '@/components/ui/motion-wrapper';

interface StepProps {
  number: number;
  title: string;
  description: string;
  bulletPoints: string[];
  icon: React.ReactNode;
  imageSrc: string;
  bgColor: string;
}

const Step: React.FC<StepProps> = ({ 
  number, 
  title, 
  description, 
  bulletPoints, 
  icon, 
  imageSrc, 
  bgColor 
}) => {
  return (
    <div className={`py-16 md:py-24 ${bgColor}`} id={`step-${number}`}>
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="relative">
            {/* Timeline connector */}
            {number < 4 && (
              <div className="absolute left-6 top-16 bottom-0 w-0.5 bg-[#E0F2F1] hidden md:block"></div>
            )}
            
            <div className="flex flex-col md:flex-row gap-8 md:gap-16 relative">
              {/* Left side with number and icon */}
              <div className="md:w-1/3 relative">
                <MotionWrapper variant="fade">
                  <div className="flex items-start md:items-center">
                    {/* Numbered circle */}
                    <div className="w-12 h-12 rounded-full bg-[#00796B] text-white flex items-center justify-center text-xl font-semibold z-10">
                      {number}
                    </div>
                    
                    {/* Title */}
                    <h2 className="text-xl md:text-2xl font-bold ml-4 md:hidden">
                      {title}
                    </h2>
                  </div>
                  
                  <div className="hidden md:block mt-8">
                    <h2 className="text-2xl md:text-3xl font-bold mb-4 text-gray-800">
                      {title}
                    </h2>
                    <p className="text-gray-600 mb-6 text-lg">
                      {description}
                    </p>
                    
                    {/* Icon section for desktop */}
                    <div className="bg-white shadow-lg rounded-xl p-6 flex flex-col items-center">
                      <div className="p-4 bg-[#E0F2F1] rounded-full inline-flex mb-4">
                        {icon}
                      </div>
                      <img 
                        src={imageSrc} 
                        alt={`Step ${number}: ${title}`} 
                        className="w-full h-auto rounded-lg"
                      />
                    </div>
                  </div>
                </MotionWrapper>
              </div>
              
              {/* Right side content */}
              <div className="md:w-2/3">
                <MotionWrapper variant="slide" direction="right">
                  {/* Mobile description */}
                  <div className="md:hidden mb-6 pl-12">
                    <p className="text-gray-600 text-lg">
                      {description}
                    </p>
                  </div>
                  
                  {/* Mobile image */}
                  <div className="md:hidden mb-8">
                    <div className="bg-white shadow-md rounded-xl p-4">
                      <div className="flex items-center justify-center mb-4">
                        <div className="p-3 bg-[#E0F2F1] rounded-full inline-flex">
                          {icon}
                        </div>
                      </div>
                      <img 
                        src={imageSrc} 
                        alt={`Step ${number}: ${title}`} 
                        className="w-full h-auto rounded-lg"
                      />
                    </div>
                  </div>
                  
                  {/* Content block - shown on both mobile and desktop */}
                  <div className="bg-white shadow-md md:shadow-lg rounded-xl p-6 md:p-8 md:ml-8">
                    <h3 className="text-xl font-semibold mb-4 text-gray-800 hidden md:block">
                      What You'll Do:
                    </h3>
                    
                    <ul className="space-y-4">
                      {bulletPoints.map((point, index) => (
                        <li key={index} className="flex items-start">
                          <CheckCircle2 className="h-6 w-6 text-[#00796B] mr-3 flex-shrink-0 mt-0.5" />
                          <span className="text-gray-700">{point}</span>
                        </li>
                      ))}
                    </ul>
                    
                    {number === 1 && (
                      <div className="mt-8 pt-6 border-t border-gray-100">
                        <Link href="/signup">
                          <Button className="bg-[#00796B] hover:bg-[#00695C] text-white group w-full md:w-auto">
                            Get Started Now
                            <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                          </Button>
                        </Link>
                      </div>
                    )}
                  </div>
                </MotionWrapper>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const HowItWorks: React.FC = () => {
  // Define step data
  const steps: StepProps[] = [
    {
      number: 1,
      title: "Create a profile",
      description: "The first step in your caregiving journey is creating a personalized care profile.",
      bulletPoints: [
        "Let us know who you're caring for and what conditions they face",
        "Set up preferences for notifications and reminders",
        "Customize your dashboard with the features you need most",
        "Add health details that inform your care plan"
      ],
      icon: <UserRound className="h-8 w-8 text-[#00796B]" />,
      imageSrc: "/GettyImages-1073796694.jpeg",
      bgColor: "bg-[#F8F9FA]"
    },
    {
      number: 2,
      title: "Invite loved ones or professionals",
      description: "Caregiving is a team effort—easily bring everyone onto the same page.",
      bulletPoints: [
        "Give family members and health professionals access to a shared dashboard",
        "Set different permission levels for various care team members",
        "Enable collaboration without overwhelming communication",
        "Maintain privacy by controlling who sees what information"
      ],
      icon: <Users className="h-8 w-8 text-[#00796B]" />,
      imageSrc: "/GettyImages-641818592.jpeg",
      bgColor: "bg-white"
    },
    {
      number: 3,
      title: "Manage tasks and appointments",
      description: "Keep track of everything in one place—no more missed appointments or forgotten medications.",
      bulletPoints: [
        "Add care routines and medical appointments in one place",
        "Set up recurring tasks for medications and daily care",
        "Sync with healthcare systems to automatically import appointments",
        "Assign tasks to specific care team members with deadlines"
      ],
      icon: <Calendar className="h-8 w-8 text-[#00796B]" />,
      imageSrc: "/GettyImages-1478455547.jpeg",
      bgColor: "bg-[#F8F9FA]"
    },
    {
      number: 4,
      title: "Stay informed and connected",
      description: "Get insights and updates that make caregiving more manageable and effective.",
      bulletPoints: [
        "Share notes, receive weekly summaries, and access suggested resources",
        "Get condition-specific care recommendations and resources",
        "Find local support groups and services based on your situation",
        "Track progress and celebrate care milestones as a team"
      ],
      icon: <Bell className="h-8 w-8 text-[#00796B]" />,
      imageSrc: "/GettyImages-1390975112-e1712176512942.webp",
      bgColor: "bg-white"
    }
  ];

  return (
    <div className="min-h-screen pt-24 bg-[#FAFAFA]">
      {/* Hero Section */}
      <section className="py-16 md:py-20 bg-[#E0F2F1]">
        <div className="container mx-auto px-4">
          <MotionWrapper variant="fade" className="text-center max-w-4xl mx-auto">
            <h1 className="text-3xl md:text-5xl font-bold text-gray-800 mb-6">
              How It Works
            </h1>
            <p className="text-gray-700 text-lg md:text-xl leading-relaxed max-w-3xl mx-auto mb-10">
              WithLove is built to support real caregivers with real-life needs — here's how.
            </p>
            
            {/* Quick navigation */}
            <div className="hidden md:flex justify-center gap-4">
              {steps.map((step) => (
                <Link key={step.number} href={`#step-${step.number}`}>
                  <Button variant="outline" size="sm" className="rounded-full">
                    Step {step.number}
                  </Button>
                </Link>
              ))}
            </div>
          </MotionWrapper>
        </div>
      </section>

      {/* Steps Sections */}
      {steps.map((step) => (
        <Step key={step.number} {...step} />
      ))}

      {/* CTA Section */}
      <section className="py-16 bg-[#00796B] text-white">
        <div className="container mx-auto px-4">
          <MotionWrapper variant="fade" className="text-center max-w-3xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-bold mb-6">
              Ready to get started?
            </h2>
            <p className="text-white/90 text-lg mb-8">
              Begin your caregiving journey with WithLove today. It only takes a few minutes to create your account and bring calm to your care routine.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Link href="/signup">
                <Button className="bg-white text-[#00796B] hover:bg-gray-100 group px-8">
                  Create Your Account
                  <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <Link href="/features">
                <Button variant="outline" className="border-white text-white hover:bg-white/10">
                  Explore Features
                </Button>
              </Link>
            </div>
          </MotionWrapper>
        </div>
      </section>
    </div>
  );
};

export default HowItWorks;