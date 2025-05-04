import React from 'react';
import { motion } from 'framer-motion';
import { 
  ArrowRight, 
  Calendar, 
  ClipboardCheck, 
  Users, 
  Database, 
  HeartPulse, 
  CheckCircle2, 
  Link as LinkIcon
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'wouter';
import MotionWrapper from '@/components/ui/motion-wrapper';

const FeatureSection = ({ 
  icon, 
  title, 
  description, 
  bulletPoints, 
  bgColor, 
  iconColor,
  imageUrl,
  reversed = false
}: { 
  icon: React.ReactNode; 
  title: string; 
  description: string; 
  bulletPoints: string[]; 
  bgColor: string;
  iconColor: string;
  imageUrl: string;
  reversed?: boolean;
}) => {
  return (
    <div className={`py-16 md:py-24 ${bgColor}`}>
      <div className="container mx-auto px-4">
        <div className={`flex flex-col ${reversed ? 'md:flex-row-reverse' : 'md:flex-row'} items-center gap-8 md:gap-16 max-w-6xl mx-auto`}>
          <MotionWrapper 
            variant="slide" 
            direction={reversed ? "left" : "right"} 
            className="w-full md:w-1/2"
          >
            <div className="rounded-2xl overflow-hidden shadow-lg">
              <img 
                src={imageUrl} 
                alt={title} 
                className="w-full h-auto object-cover"
              />
            </div>
          </MotionWrapper>

          <MotionWrapper 
            variant="slide" 
            direction={reversed ? "right" : "left"} 
            className="w-full md:w-1/2"
          >
            <div className={`p-6 ${iconColor} rounded-full inline-flex items-center justify-center mb-6`}>
              {icon}
            </div>
            <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-4">
              {title}
            </h2>
            <p className="text-gray-600 text-lg mb-8">
              {description}
            </p>
            <ul className="space-y-4">
              {bulletPoints.map((point, index) => (
                <li key={index} className="flex items-start">
                  <CheckCircle2 className="h-6 w-6 text-[#00796B] mr-3 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700">{point}</span>
                </li>
              ))}
            </ul>
          </MotionWrapper>
        </div>
      </div>
    </div>
  );
};

const Features: React.FC = () => {
  return (
    <div className="min-h-screen pt-24 bg-white">
      {/* Hero Section */}
      <section className="py-16 md:py-20 bg-[#f8f9fa]">
        <div className="container mx-auto px-4">
          <MotionWrapper variant="fade" className="text-center max-w-4xl mx-auto">
            <h1 className="text-3xl md:text-5xl font-bold text-gray-800 mb-6">
              Why WithLove Works
            </h1>
            <p className="text-gray-600 text-lg md:text-xl leading-relaxed max-w-3xl mx-auto mb-10">
              WithLove brings together all the essential tools caregivers need for seamless coordination, 
              communication, and support—all in one calm, intuitive interface.
            </p>
            <div className="flex flex-wrap justify-center gap-4 md:gap-8">
              <Link href="#daily-coordination">
                <Button variant="outline" className="rounded-full">
                  Daily Tasks
                </Button>
              </Link>
              <Link href="#unified-appointments">
                <Button variant="outline" className="rounded-full">
                  Appointments
                </Button>
              </Link>
              <Link href="#shared-dashboard">
                <Button variant="outline" className="rounded-full">
                  Collaboration
                </Button>
              </Link>
              <Link href="#health-resources">
                <Button variant="outline" className="rounded-full">
                  Resources
                </Button>
              </Link>
            </div>
          </MotionWrapper>
        </div>
      </section>

      {/* Feature Section 1: Daily Coordination */}
      <div id="daily-coordination">
        <FeatureSection 
          icon={<ClipboardCheck className="h-8 w-8 text-[#00796B]" />}
          title="Daily Coordination"
          description="Keep track of everything that needs to be done—no more sticky notes or forgotten tasks."
          bulletPoints={[
            "Track care tasks, exercises, and reminders with ease",
            "Set recurring tasks for medications and routine care",
            "Receive gentle notifications for important deadlines",
            "Assign tasks to different family members"
          ]}
          bgColor="bg-[#F7FAFC]"
          iconColor="bg-[#E0F2F1]"
          imageUrl="/GettyImages-1073796694.jpeg"
        />
      </div>

      {/* Feature Section 2: Unified Appointments */}
      <div id="unified-appointments">
        <FeatureSection 
          icon={<Calendar className="h-8 w-8 text-[#00796B]" />}
          title="Unified Appointments"
          description="No more juggling multiple calendars or missing important visits."
          bulletPoints={[
            "Sync appointments across multiple systems, all in one calendar",
            "Connect with Epic and other electronic health record systems",
            "Set reminders for transportation and preparation",
            "Share appointment details with your care team"
          ]}
          bgColor="bg-white"
          iconColor="bg-[#E0F2F1]"
          imageUrl="/GettyImages-1478455547.jpeg"
          reversed={true}
        />
      </div>

      {/* Feature Section 3: Shared Dashboard */}
      <div id="shared-dashboard">
        <FeatureSection 
          icon={<Users className="h-8 w-8 text-[#00796B]" />}
          title="Shared Dashboard"
          description="Bring everyone onto the same page with real-time updates and communication."
          bulletPoints={[
            "Give loved ones and professionals one place to collaborate and stay informed",
            "Share notes, observations, and updates with the entire care team",
            "Control privacy settings for sensitive information",
            "Reduce miscommunication between family members"
          ]}
          bgColor="bg-[#F7FAFC]"
          iconColor="bg-[#E0F2F1]"
          imageUrl="/GettyImages-641818592.jpeg"
        />
      </div>

      {/* Feature Section 4: Health Resources */}
      <div id="health-resources">
        <FeatureSection 
          icon={<HeartPulse className="h-8 w-8 text-[#00796B]" />}
          title="Health Resources"
          description="Access trusted information and support relevant to your unique situation."
          bulletPoints={[
            "Get suggested support groups and clinical trials based on health conditions",
            "Access evidence-based care guides for specific conditions",
            "Connect with local caregiver resources and support services",
            "Save and organize important medical documents in one secure place"
          ]}
          bgColor="bg-white"
          iconColor="bg-[#E0F2F1]"
          imageUrl="/GettyImages-1390975112-e1712176512942.webp"
          reversed={true}
        />
      </div>

      {/* CTA Section */}
      <section className="py-16 md:py-20 bg-[#00796B] text-white">
        <div className="container mx-auto px-4">
          <MotionWrapper variant="fade" className="text-center max-w-4xl mx-auto">
            <h2 className="text-2xl md:text-4xl font-bold mb-6">
              Ready to make caregiving calmer?
            </h2>
            <p className="text-white/90 text-lg md:text-xl leading-relaxed max-w-3xl mx-auto mb-8">
              Join thousands of families who've found relief with WithLove's integrated care platform.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Link href="/signup">
                <Button size="lg" className="bg-white text-[#00796B] hover:bg-gray-100 text-lg px-8 py-6 rounded-md shadow-md hover:shadow-lg transition-all duration-300 w-full sm:w-auto">
                  Create Free Account
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link href="/testimonials">
                <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10 text-lg px-8 py-6 rounded-md w-full sm:w-auto">
                  See What Families Say
                </Button>
              </Link>
            </div>
          </MotionWrapper>
        </div>
      </section>
    </div>
  );
};

export default Features;