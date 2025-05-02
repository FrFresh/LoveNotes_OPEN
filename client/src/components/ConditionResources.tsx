import React, { useEffect, useState } from "react";
import MotionWrapper from "@/components/ui/motion-wrapper";

interface ConditionResourcesProps {
  condition?: string;
}

function ConditionResources({ condition = "stroke" }: ConditionResourcesProps) {
  const [trials, setTrials] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTrials = async () => {
      try {
        const response = await fetch(
          `https://clinicaltrials.gov/api/query/study_fields?expr=${condition}&fields=NCTId,BriefTitle,LocationCity,LocationState,OverallStatus&min_rnk=1&max_rnk=3&fmt=json`
        );
        const data = await response.json();
        setTrials(data.StudyFieldsResponse.StudyFields || []);
      } catch (error) {
        console.error("Error fetching clinical trials:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchTrials();
  }, [condition]);

  return (
    <MotionWrapper variant="fade" delay={0.3}>
      <section className="mt-12 bg-white border border-gray-200 p-6 rounded-lg shadow-md">
        <h2 className="text-xl font-semibold text-gray-900 mb-4 font-montserrat flex items-center">
          <span className="inline-flex items-center justify-center mr-2 w-8 h-8 rounded-full bg-brand/10 text-brand">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M6 4h8a4 4 0 0 1 4 4 4 4 0 0 1-4 4H6z"></path>
              <path d="M6 12h9a4 4 0 0 1 4 4 4 4 0 0 1-4 4H6z"></path>
            </svg>
          </span>
          Helpful Resources for {condition.charAt(0).toUpperCase() + condition.slice(1)}
        </h2>

        <div className="space-y-4">
          {/* Support Group Card */}
          <div className="bg-teal-50 border-l-4 border-brand p-4 rounded">
            <h3 className="text-md font-semibold text-gray-800">
              Virtual Stroke Caregiver Support Group
            </h3>
            <p className="text-sm text-gray-700 mt-1">Meets every Wednesday at 7PM EST via Zoom</p>
            <a
              href="https://stroke.org/en/help-and-support"
              target="_blank"
              className="text-brand hover:text-brand/80 transition-colors inline-flex items-center mt-2 text-sm font-medium"
              rel="noreferrer"
            >
              Join Group
              <svg className="ml-1 w-4 h-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M12.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
              </svg>
            </a>
          </div>

          {/* Upcoming Events Card */}
          <div className="bg-blue-50 border-l-4 border-blue-400 p-4 rounded">
            <h3 className="text-md font-semibold text-blue-800">
              Upcoming Local Events
            </h3>
            <div className="mt-2 space-y-2">
              <div>
                <p className="font-medium text-gray-800">Stroke Recovery Workshop</p>
                <p className="text-sm text-gray-600">May 15, 2025 • Local Community Center</p>
              </div>
              <div>
                <p className="font-medium text-gray-800">Caregiver Self-Care Session</p>
                <p className="text-sm text-gray-600">May 22, 2025 • Memorial Hospital</p>
              </div>
            </div>
            <a
              href="#"
              className="text-blue-700 hover:text-blue-800 transition-colors inline-flex items-center mt-2 text-sm font-medium"
              rel="noreferrer"
            >
              View All Events
              <svg className="ml-1 w-4 h-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M12.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
              </svg>
            </a>
          </div>

          {/* Clinical Trials */}
          <div>
            <h3 className="text-md font-semibold text-gray-700 mb-2 flex items-center">
              <svg className="mr-1 w-5 h-5 text-brand" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"></path>
              </svg>
              Relevant Clinical Trials
            </h3>
            {loading ? (
              <div className="space-y-2">
                <div className="bg-gray-100 h-20 rounded animate-pulse"></div>
                <div className="bg-gray-100 h-20 rounded animate-pulse"></div>
              </div>
            ) : trials.length > 0 ? (
              <div className="space-y-3">
                {trials.map((trial: any, idx: number) => (
                  <div key={idx} className="bg-gray-50 border border-gray-200 p-3 rounded hover:shadow-md transition-shadow">
                    <p className="font-medium text-gray-800">{trial.BriefTitle}</p>
                    <p className="text-sm text-gray-600 mt-1">
                      {trial.LocationCity && trial.LocationState ? 
                        `Location: ${trial.LocationCity}, ${trial.LocationState} | ` : ''}
                      Status: {trial.OverallStatus}
                    </p>
                    <a
                      href={`https://clinicaltrials.gov/ct2/show/${trial.NCTId}`}
                      target="_blank"
                      className="text-brand hover:text-brand/80 transition-colors inline-flex items-center mt-2 text-sm font-medium"
                      rel="noreferrer"
                    >
                      View Study
                      <svg className="ml-1 w-4 h-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M12.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
                      </svg>
                    </a>
                  </div>
                ))}
              </div>
            ) : (
              <div className="bg-gray-50 border border-gray-200 p-4 rounded text-center">
                <p className="text-gray-500">No clinical trials found for this condition.</p>
                <p className="text-sm text-gray-400 mt-1">Try broadening your search criteria.</p>
              </div>
            )}
          </div>

          {/* Resource Links */}
          <div className="bg-gray-50 p-4 rounded border border-gray-200 mt-4">
            <h3 className="text-md font-semibold text-gray-700 mb-2">Additional Resources</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-2">
              <a 
                href="https://www.stroke.org/" 
                target="_blank"
                rel="noreferrer"
                className="flex items-center p-2 hover:bg-gray-100 rounded transition-colors"
              >
                <span className="w-8 h-8 flex items-center justify-center rounded-full bg-red-100 text-red-600 mr-2">
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"></path>
                  </svg>
                </span>
                <span>American Stroke Association</span>
              </a>
              <a 
                href="https://www.strokeassociation.org/en/help-and-support/for-caregivers" 
                target="_blank"
                rel="noreferrer"
                className="flex items-center p-2 hover:bg-gray-100 rounded transition-colors"
              >
                <span className="w-8 h-8 flex items-center justify-center rounded-full bg-blue-100 text-blue-600 mr-2">
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M17 18a2 2 0 0 0-2-2H9a2 2 0 0 0-2 2"></path>
                    <rect width="18" height="18" x="3" y="4" rx="2"></rect>
                    <circle cx="12" cy="10" r="2"></circle>
                    <line x1="8" x2="8" y1="2" y2="4"></line>
                    <line x1="16" x2="16" y1="2" y2="4"></line>
                  </svg>
                </span>
                <span>Caregiver Support Resources</span>
              </a>
              <a 
                href="https://www.heart.org/en/health-topics/high-blood-pressure/the-facts-about-high-blood-pressure" 
                target="_blank"
                rel="noreferrer"
                className="flex items-center p-2 hover:bg-gray-100 rounded transition-colors"
              >
                <span className="w-8 h-8 flex items-center justify-center rounded-full bg-green-100 text-green-600 mr-2">
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M2 12h20"></path>
                    <path d="M7 5.2V3a1 1 0 0 1 1-1h8a1 1 0 0 1 1 1v2.2"></path>
                    <path d="M5.2 13.5L7 12h10l1.8 1.5"></path>
                    <path d="M7 12v4"></path>
                    <path d="M17 12v4"></path>
                  </svg>
                </span>
                <span>Blood Pressure Management</span>
              </a>
              <a 
                href="https://www.nia.nih.gov/health/stroke" 
                target="_blank"
                rel="noreferrer"
                className="flex items-center p-2 hover:bg-gray-100 rounded transition-colors"
              >
                <span className="w-8 h-8 flex items-center justify-center rounded-full bg-purple-100 text-purple-600 mr-2">
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M3 19a9 9 0 0 1 9 0a9 9 0 0 1 9 0"></path>
                    <path d="M3 6a9 9 0 0 1 9 0a9 9 0 0 1 9 0"></path>
                    <path d="M3 6v13"></path>
                    <path d="M12 6v13"></path>
                    <path d="M21 6v13"></path>
                  </svg>
                </span>
                <span>NIH Stroke Information</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </MotionWrapper>
  );
}

export default ConditionResources;