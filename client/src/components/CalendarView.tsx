import React, { useState, useRef } from 'react';
import FullCalendar from '@fullcalendar/react';
import dayGridPlugin from '@fullcalendar/daygrid';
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
import { Calendar, Clock, MapPin, FileText, FileEdit, X } from 'lucide-react';

interface CalendarViewProps {
  appointments: FirebaseAppointment[];
}

const CalendarView: React.FC<CalendarViewProps> = ({ appointments }) => {
  const [selectedAppointment, setSelectedAppointment] = useState<any>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const calendarRef = useRef<any>(null);
  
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
  
  // Format appointments for the calendar
  const formattedEvents = appointments.map(appointment => ({
    title: appointment.title,
    date: appointment.date, // Format: '2025-04-21'
    id: appointment.id,
    backgroundColor: getEventColor(appointment.title),
    borderColor: getEventColor(appointment.title),
    extendedProps: {
      location: appointment.location,
      time: appointment.time,
      description: appointment.description,
      notes: appointment.notes
    }
  }));

  // Assign consistent colors based on appointment title
  function getEventColor(title: string): string {
    const colors = [
      '#4f46e5', // indigo
      '#0891b2', // cyan
      '#059669', // emerald
      '#d946ef', // fuchsia
      '#f59e0b', // amber
      '#8b5cf6', // violet
      '#ec4899'  // pink
    ];
    
    // Simple hash function to get a consistent color based on title
    let hash = 0;
    for (let i = 0; i < title.length; i++) {
      hash = title.charCodeAt(i) + ((hash << 5) - hash);
    }
    
    const index = Math.abs(hash) % colors.length;
    return colors[index];
  }

  // Navigate to today
  const handleTodayClick = () => {
    if (calendarRef.current) {
      const calendarApi = calendarRef.current.getApi();
      calendarApi.today();
    }
  };

  return (
    <div className="mt-2">
      <div className="mb-4 flex justify-end">
        <Button 
          variant="outline" 
          size="sm" 
          onClick={handleTodayClick}
          className="flex items-center gap-1"
        >
          <Calendar className="h-4 w-4" />
          <span>Today</span>
        </Button>
      </div>
      
      <div className="border rounded-lg p-4 shadow-sm bg-white">
        <FullCalendar
          ref={calendarRef}
          plugins={[dayGridPlugin]}
          initialView="dayGridMonth"
          events={formattedEvents}
          height="auto"
          headerToolbar={{
            left: 'prev,next',
            center: 'title',
            right: ''
          }}
          eventTimeFormat={{
            hour: 'numeric',
            minute: '2-digit',
            meridiem: 'short'
          }}
          eventClick={(info) => {
            // Set the selected appointment and open the dialog
            setSelectedAppointment({
              title: info.event.title,
              date: info.event.startStr,
              ...info.event.extendedProps
            });
            setIsDialogOpen(true);
          }}
          eventContent={(eventInfo) => {
            return (
              <div className="fc-event-main-content p-1">
                <div className="text-xs font-medium truncate">{eventInfo.event.title}</div>
                <div className="text-xs opacity-80">{formatTo12Hour(eventInfo.event.extendedProps.time)}</div>
              </div>
            );
          }}
          dayMaxEvents={3}
        />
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