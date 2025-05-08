import { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import DailyCareTasks from '@/components/DailyCareTasks';
import FamilyNotes from '@/components/FamilyNotes';
import CarePhotoGallery from '@/components/CarePhotoGallery';
import { useAuth } from '@/context/AuthContext';
import { format } from 'date-fns';
import { useToast } from '@/hooks/use-toast';
// Custom calendar styling
import FullCalendar from '@fullcalendar/react';
import dayGridPlugin from '@fullcalendar/daygrid';

// Sample appointments data
const sampleAppointments = [
  {
    id: 'appt-1',
    title: 'Dr. Smith - Checkup',
    date: new Date('2025-05-10T10:00:00'),
    allDay: false,
    backgroundColor: '#00796B',
    borderColor: '#00796B'
  },
  {
    id: 'appt-2',
    title: 'Physical Therapy',
    date: new Date('2025-05-12T14:30:00'),
    allDay: false,
    backgroundColor: '#7E57C2',
    borderColor: '#7E57C2'
  },
  {
    id: 'appt-3',
    title: 'Neurologist Appointment',
    date: new Date('2025-05-15T11:00:00'),
    allDay: false,
    backgroundColor: '#EF5350',
    borderColor: '#EF5350'
  }
];

export default function DashboardSimple() {
  const { currentUser } = useAuth();
  const { toast } = useToast();
  const [appointments, setAppointments] = useState(sampleAppointments);
  const [activeTab, setActiveTab] = useState('overview');
  const [greeting, setGreeting] = useState('');

  // Set greeting based on time of day
  useEffect(() => {
    const currentHour = new Date().getHours();
    let newGreeting = '';
    
    if (currentHour < 12) {
      newGreeting = 'Good morning';
    } else if (currentHour < 18) {
      newGreeting = 'Good afternoon';
    } else {
      newGreeting = 'Good evening';
    }
    
    setGreeting(newGreeting);
  }, []);

  return (
    <div className="container mx-auto px-4 py-8 max-w-7xl">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">
          {greeting}, {currentUser?.displayName || 'Caregiver'}
        </h1>
        <p className="text-muted-foreground">
          Today is {format(new Date(), 'EEEE, MMMM d, yyyy')}
        </p>
      </div>

      {/* Main Dashboard Content */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="grid grid-cols-3 w-full max-w-md mb-4">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="appointments">Appointments</TabsTrigger>
          <TabsTrigger value="tasks">Tasks</TabsTrigger>
        </TabsList>

        {/* Overview Tab - Shows all sections */}
        <TabsContent value="overview" className="space-y-6">
          {/* Main two-column grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
            {/* Left Column */}
            <div className="space-y-6">
              <Card className="overflow-hidden">
                <CardHeader className="bg-cyan-50 pb-2">
                  <CardTitle className="text-xl">Upcoming Appointments</CardTitle>
                </CardHeader>
                <CardContent className="pt-6">
                  {appointments.length === 0 ? (
                    <p className="text-center text-muted-foreground py-4">No upcoming appointments.</p>
                  ) : (
                    <div className="space-y-3">
                      {appointments.slice(0, 3).map(appointment => (
                        <div key={appointment.id} className="flex items-center p-3 border rounded-md">
                          <div className="w-2 h-12 rounded-full bg-primary mr-4"></div>
                          <div className="flex-1">
                            <h4 className="font-medium">{appointment.title}</h4>
                            <p className="text-sm text-muted-foreground">
                              {format(appointment.date, 'MMM d, yyyy - h:mm a')}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>

              <DailyCareTasks />
            </div>

            {/* Right Column */}
            <div className="space-y-6">
              <FamilyNotes />
            </div>
          </div>
          
          {/* Full-width Photo Gallery */}
          <CarePhotoGallery />
        </TabsContent>

        {/* Appointments Tab */}
        <TabsContent value="appointments">
          <Card>
            <CardHeader>
              <CardTitle>Calendar</CardTitle>
            </CardHeader>
            <CardContent>
              <FullCalendar
                plugins={[dayGridPlugin]}
                initialView="dayGridMonth"
                events={appointments}
                height="auto"
                headerToolbar={{
                  left: 'prev,next today',
                  center: 'title',
                  right: 'dayGridMonth,dayGridWeek'
                }}
              />
            </CardContent>
          </Card>
        </TabsContent>

        {/* Tasks Tab */}
        <TabsContent value="tasks">
          <DailyCareTasks />
        </TabsContent>
      </Tabs>
    </div>
  );
}