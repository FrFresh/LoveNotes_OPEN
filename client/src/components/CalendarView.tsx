import React from 'react';
import FullCalendar from '@fullcalendar/react';
import dayGridPlugin from '@fullcalendar/daygrid';
import { FirebaseAppointment } from '@/services/appointmentService';

interface CalendarViewProps {
  appointments: FirebaseAppointment[];
}

const CalendarView: React.FC<CalendarViewProps> = ({ appointments }) => {
  // Format appointments for the calendar
  const formattedEvents = appointments.map(appointment => ({
    title: appointment.title,
    date: appointment.date, // Format: '2025-04-21'
    id: appointment.id,
    extendedProps: {
      location: appointment.location,
      time: appointment.time,
      description: appointment.description,
      notes: appointment.notes
    }
  }));

  return (
    <div className="mt-6 border rounded-lg p-4 shadow-sm bg-white">
      <FullCalendar
        plugins={[dayGridPlugin]}
        initialView="dayGridMonth"
        events={formattedEvents}
        height="auto"
        headerToolbar={{
          left: 'prev,next today',
          center: 'title',
          right: 'dayGridMonth'
        }}
        eventTimeFormat={{
          hour: 'numeric',
          minute: '2-digit',
          meridiem: 'short'
        }}
        eventClick={(info) => {
          // Display event details when clicked
          const appointment = info.event;
          const extendedProps = appointment.extendedProps;
          
          alert(
            `${appointment.title}\n` +
            `Date: ${appointment.startStr}\n` +
            `Time: ${extendedProps.time}\n` +
            (extendedProps.location ? `Location: ${extendedProps.location}\n` : '') +
            (extendedProps.description ? `Description: ${extendedProps.description}\n` : '') +
            (extendedProps.notes ? `Notes: ${extendedProps.notes}` : '')
          );
        }}
      />
    </div>
  );
};

export default CalendarView;