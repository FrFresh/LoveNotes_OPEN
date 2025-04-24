import React, { useState, useEffect } from 'react';
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { FirebaseAppointment } from '@/services/appointmentService';
import { EpicAppointment } from '@/services/epicFhirService';

interface SimpleCalendarProps {
  appointments: FirebaseAppointment[] | EpicAppointment[];
  onDateSelect?: (date: Date) => void;
}

const SimpleCalendar: React.FC<SimpleCalendarProps> = ({ appointments, onDateSelect }) => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  
  // Get the current month and year
  const currentMonth = currentDate.getMonth();
  const currentYear = currentDate.getFullYear();
  
  // Get days in current month
  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
  
  // Get the day of the week of the first day of the month (0 = Sunday, 1 = Monday, etc.)
  const firstDayOfMonth = new Date(currentYear, currentMonth, 1).getDay();
  
  // Adjust first day to start week with Monday (0 = Monday, 6 = Sunday)
  const firstDayAdjusted = firstDayOfMonth === 0 ? 6 : firstDayOfMonth - 1;
  
  // Get days from previous month to display
  const daysFromPrevMonth = firstDayAdjusted;
  const prevMonth = currentMonth === 0 ? 11 : currentMonth - 1;
  const prevMonthYear = currentMonth === 0 ? currentYear - 1 : currentYear;
  const daysInPrevMonth = new Date(prevMonthYear, prevMonth + 1, 0).getDate();
  
  // Days from next month to display (to fill the calendar grid)
  const totalCells = 42; // 6 rows of 7 days
  const daysFromNextMonth = totalCells - daysInMonth - daysFromPrevMonth;
  
  // Get month name and year for display
  const monthNames = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];
  
  // Check if a date has appointments
  const hasAppointmentsOnDate = (year: number, month: number, day: number) => {
    const dateString = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    return appointments.some(appointment => appointment.date === dateString);
  };
  
  // Navigate to previous month
  const goToPrevMonth = () => {
    setCurrentDate(new Date(currentYear, currentMonth - 1, 1));
  };
  
  // Navigate to next month
  const goToNextMonth = () => {
    setCurrentDate(new Date(currentYear, currentMonth + 1, 1));
  };
  
  // Handle date selection
  const handleDateClick = (year: number, month: number, day: number) => {
    const newSelectedDate = new Date(year, month, day);
    setSelectedDate(newSelectedDate);
    
    if (onDateSelect) {
      onDateSelect(newSelectedDate);
    }
  };
  
  // Check if a date is today
  const isToday = (year: number, month: number, day: number) => {
    const today = new Date();
    return (
      day === today.getDate() &&
      month === today.getMonth() &&
      year === today.getFullYear()
    );
  };
  
  // Check if a date is selected
  const isSelected = (year: number, month: number, day: number) => {
    if (!selectedDate) return false;
    
    return (
      day === selectedDate.getDate() &&
      month === selectedDate.getMonth() &&
      year === selectedDate.getFullYear()
    );
  };
  
  return (
    <div className="rounded-[32px] bg-white p-6 shadow-lg">
      {/* Calendar Header */}
      <div className="flex items-center justify-between mb-6">
        <Button 
          variant="ghost" 
          size="icon" 
          className="rounded-full bg-gray-50 hover:bg-gray-100 h-12 w-12 flex items-center justify-center"
          onClick={goToPrevMonth}
        >
          <ChevronLeft className="h-5 w-5" />
          <span className="sr-only">Previous month</span>
        </Button>
        
        <h2 className="text-2xl font-medium text-gray-900">
          {monthNames[currentMonth]} {currentYear}
        </h2>
        
        <Button 
          variant="ghost" 
          size="icon" 
          className="rounded-full bg-gray-50 hover:bg-gray-100 h-12 w-12 flex items-center justify-center"
          onClick={goToNextMonth}
        >
          <ChevronRight className="h-5 w-5" />
          <span className="sr-only">Next month</span>
        </Button>
      </div>
      
      <div className="w-full h-px bg-gray-200 mb-6"></div>
      
      {/* Day Labels */}
      <div className="grid grid-cols-7 gap-1 text-center mb-4">
        <div className="text-gray-400 font-medium text-lg">Mo</div>
        <div className="text-gray-400 font-medium text-lg">Tu</div>
        <div className="text-gray-400 font-medium text-lg">We</div>
        <div className="text-gray-400 font-medium text-lg">Th</div>
        <div className="text-gray-400 font-medium text-lg">Fr</div>
        <div className="text-gray-400 font-medium text-lg">Sa</div>
        <div className="text-gray-400 font-medium text-lg">Su</div>
      </div>
      
      {/* Calendar Grid */}
      <div className="grid grid-cols-7 gap-3 text-center">
        {/* Previous month days */}
        {Array.from({ length: daysFromPrevMonth }).map((_, index) => {
          const day = daysInPrevMonth - daysFromPrevMonth + index + 1;
          return (
            <div 
              key={`prev-${day}`} 
              className="p-2 text-gray-400 text-lg font-medium"
              onClick={() => handleDateClick(prevMonthYear, prevMonth, day)}
            >
              {day}
            </div>
          );
        })}
        
        {/* Current month days */}
        {Array.from({ length: daysInMonth }).map((_, index) => {
          const day = index + 1;
          const hasAppointments = hasAppointmentsOnDate(currentYear, currentMonth, day);
          return (
            <div 
              key={`current-${day}`} 
              className={`p-2 cursor-pointer text-lg font-medium relative ${
                isToday(currentYear, currentMonth, day) 
                  ? 'text-primary font-bold' 
                  : 'text-gray-900'
              } ${
                isSelected(currentYear, currentMonth, day)
                  ? 'rounded-xl border-2 border-primary bg-primary/10 font-bold'
                  : hasAppointments 
                    ? 'font-bold' 
                    : ''
              }`}
              onClick={() => handleDateClick(currentYear, currentMonth, day)}
            >
              {day}
              {hasAppointments && !isSelected(currentYear, currentMonth, day) && (
                <div className="absolute bottom-1 left-1/2 transform -translate-x-1/2 w-3 h-3 rounded-full bg-primary"></div>
              )}
            </div>
          );
        })}
        
        {/* Next month days */}
        {Array.from({ length: daysFromNextMonth }).map((_, index) => {
          const day = index + 1;
          return (
            <div 
              key={`next-${day}`} 
              className="p-2 text-gray-400 text-lg font-medium"
              onClick={() => handleDateClick(
                currentMonth === 11 ? currentYear + 1 : currentYear,
                currentMonth === 11 ? 0 : currentMonth + 1,
                day
              )}
            >
              {day}
            </div>
          );
        })}
      </div>
      
      <div className="flex justify-end mt-8">
        <Button 
          className="rounded-full px-10 py-6 text-lg font-medium h-auto"
          onClick={() => {
            // Handle done action - could close modal or trigger another action
            if (onDateSelect && selectedDate) {
              onDateSelect(selectedDate);
            }
          }}
        >
          Done
        </Button>
      </div>
    </div>
  );
};

export default SimpleCalendar;