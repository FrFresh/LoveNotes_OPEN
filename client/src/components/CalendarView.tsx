import React, { useState } from 'react';
import { FirebaseAppointment } from '@/services/appointmentService';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogClose
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Calendar, MapPin, FileText, FileEdit } from 'lucide-react';
import SimpleCalendar from './SimpleCalendar';

interface CalendarViewProps {
  appointments: FirebaseAppointment[];
}

const CalendarView: React.FC<CalendarViewProps> = ({ appointments }) => {
  const [selectedAppointment, setSelectedAppointment] = useState<any>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  
  // Format time to 12-hour format for display
  const formatTo12Hour = (timeString: string) => {
    if (!timeString) return '';
    
    const [hour, minute] = timeString.split(':');
    const date = new Date();
    date.setHours(parseInt(hour));
    date.setMinutes(parseInt(minute));
    return date.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit', hour12: true });
  };

  // Format date for display
  const formatDate = (dateString: string) => {
    const options: Intl.DateTimeFormatOptions = { 
      weekday: 'long', 
      year: 'numeric',
      month: 'long', 
      day: 'numeric' 
    };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };
  
  // Handle date selection from the calendar
  const handleDateSelect = (date: Date) => {
    setSelectedDate(date);
    
    // Format the date to match the appointment date format (YYYY-MM-DD)
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    const dateString = `${year}-${month}-${day}`;
    
    // Find appointments for the selected date
    const appointmentsForDate = appointments.filter(app => app.date === dateString);
    
    if (appointmentsForDate.length > 0) {
      // If there are appointments, show the first one
      setSelectedAppointment({
        ...appointmentsForDate[0],
        date: dateString
      });
      setIsDialogOpen(true);
    }
  };

  return (
    <div className="mt-2">
      <div className="flex justify-center">
        <div className="w-full max-w-md">
          <SimpleCalendar 
            appointments={appointments} 
            onDateSelect={handleDateSelect}
          />
        </div>
      </div>
      
      {/* Appointment Details Dialog */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="text-lg font-semibold">{selectedAppointment?.title}</DialogTitle>
            <DialogDescription>
              Appointment details
            </DialogDescription>
          </DialogHeader>
          
          {selectedAppointment && (
            <div className="space-y-3 py-4">
              <div className="flex items-start">
                <Calendar className="h-5 w-5 text-primary mr-2 mt-0.5" />
                <div>
                  <p className="font-medium">Date & Time</p>
                  <p className="text-sm text-gray-600">{formatDate(selectedAppointment.date)}</p>
                  <p className="text-sm text-gray-600">{formatTo12Hour(selectedAppointment.time)}</p>
                </div>
              </div>
              
              {selectedAppointment.location && (
                <div className="flex items-start">
                  <MapPin className="h-5 w-5 text-primary mr-2 mt-0.5" />
                  <div>
                    <p className="font-medium">Location</p>
                    <p className="text-sm text-gray-600">{selectedAppointment.location}</p>
                  </div>
                </div>
              )}
              
              {selectedAppointment.description && (
                <div className="flex items-start">
                  <FileText className="h-5 w-5 text-primary mr-2 mt-0.5" />
                  <div>
                    <p className="font-medium">Description</p>
                    <p className="text-sm text-gray-600">{selectedAppointment.description}</p>
                  </div>
                </div>
              )}
              
              {selectedAppointment.notes && (
                <div className="flex items-start">
                  <FileEdit className="h-5 w-5 text-primary mr-2 mt-0.5" />
                  <div>
                    <p className="font-medium">Notes</p>
                    <p className="text-sm text-gray-600">{selectedAppointment.notes}</p>
                  </div>
                </div>
              )}
            </div>
          )}
          
          <div className="flex justify-end mt-4">
            <DialogClose asChild>
              <Button variant="outline">Close</Button>
            </DialogClose>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default CalendarView;