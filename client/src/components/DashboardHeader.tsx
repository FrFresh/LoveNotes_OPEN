import React from 'react';
import { Button } from '@/components/ui/button';
import { Plus, Calendar } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import MotionWrapper from '@/components/ui/motion-wrapper';

interface DashboardHeaderProps {
  onAddTask?: () => void;
  onAddAppointment?: () => void;
  onManageAppointments?: () => void;
  careCondition?: string;
}

const DashboardHeader: React.FC<DashboardHeaderProps> = ({
  onAddTask,
  onAddAppointment,
  onManageAppointments,
  careCondition = 'Stroke recovery and mobility support'
}) => {
  const { currentUser } = useAuth();
  const firstName = currentUser?.displayName?.split(' ')[0] || 'there';

  return (
    <MotionWrapper variant="fade" className="mb-8">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Welcome back, {firstName}</h1>
          <p className="text-sm text-gray-600">
            Here's what's happening with your caregiving today.
          </p>
          {/* Care Condition Display */}
          {careCondition && (
            <p className="mt-1 text-sm text-brand bg-brand/10 px-3 py-1 rounded-md inline-block font-medium">
              Caring for: {careCondition}
            </p>
          )}
        </div>

        {/* Buttons */}
        <div className="mt-4 sm:mt-0 flex flex-wrap gap-3">
          <Button 
            onClick={onAddTask}
            className="inline-flex items-center px-5 py-2 bg-brand text-white font-semibold rounded-lg hover:bg-brand/90 transition"
          >
            <Plus className="h-4 w-4 mr-1" /> Add Care Task
          </Button>
          <Button 
            onClick={onAddAppointment}
            className="inline-flex items-center px-5 py-2 bg-brand text-white font-semibold rounded-lg hover:bg-brand/90 transition"
          >
            <Plus className="h-4 w-4 mr-1" /> Add Appointment
          </Button>
          <Button 
            variant="outline"
            onClick={onManageAppointments}
            className="inline-flex items-center px-5 py-2 bg-white text-gray-800 border border-gray-300 rounded-lg hover:bg-gray-100 transition"
          >
            <Calendar className="h-4 w-4 mr-1" /> Manage Appointments
          </Button>
        </div>
      </div>
    </MotionWrapper>
  );
};

export default DashboardHeader;