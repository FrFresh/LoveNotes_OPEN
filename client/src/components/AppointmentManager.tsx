import { useState } from 'react';
import { useAppointments, AppointmentInput } from '@/services/appointmentService';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Calendar, Clock, MapPin, Trash2, Edit, Check } from 'lucide-react';

const AppointmentManager = () => {
  const { 
    appointments, 
    upcomingAppointments, 
    loading, 
    error, 
    addAppointment, 
    updateAppointment, 
    removeAppointment,
    formatAppointmentDate
  } = useAppointments();

  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState<AppointmentInput>({
    title: '',
    description: '',
    location: '',
    date: new Date().toISOString().split('T')[0], // Today's date in YYYY-MM-DD format
    time: '09:00',
    notes: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      await addAppointment(formData);
      // Reset form
      setFormData({
        title: '',
        description: '',
        location: '',
        date: new Date().toISOString().split('T')[0],
        time: '09:00',
        notes: ''
      });
      setShowForm(false);
    } catch (err) {
      console.error('Error saving appointment:', err);
    }
  };

  const handleDelete = async (id: string) => {
    if (confirm('Are you sure you want to delete this appointment?')) {
      await removeAppointment(id);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-4 text-red-500 border border-red-200 rounded">
        <p>Error: {error}</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">Upcoming Appointments</h2>
        <Button 
          onClick={() => setShowForm(!showForm)}
          variant={showForm ? "outline" : "default"}
        >
          {showForm ? 'Cancel' : 'Add Appointment'}
        </Button>
      </div>

      {showForm && (
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>New Appointment</CardTitle>
            <CardDescription>Schedule a new appointment</CardDescription>
          </CardHeader>
          <form onSubmit={handleSubmit}>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="title">Title</Label>
                  <Input
                    id="title"
                    name="title"
                    placeholder="Appointment title"
                    value={formData.title}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="location">Location</Label>
                  <Input
                    id="location"
                    name="location"
                    placeholder="Location"
                    value={formData.location}
                    onChange={handleInputChange}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="date">Date</Label>
                  <Input
                    id="date"
                    name="date"
                    type="date"
                    value={formData.date}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="time">Time</Label>
                  <Input
                    id="time"
                    name="time"
                    type="time"
                    value={formData.time}
                    onChange={handleInputChange}
                    required
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  name="description"
                  placeholder="Description of the appointment"
                  value={formData.description}
                  onChange={handleInputChange}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="notes">Notes</Label>
                <Textarea
                  id="notes"
                  name="notes"
                  placeholder="Additional notes"
                  value={formData.notes}
                  onChange={handleInputChange}
                />
              </div>
            </CardContent>
            <CardFooter>
              <Button type="submit" className="w-full">Save Appointment</Button>
            </CardFooter>
          </form>
        </Card>
      )}

      {upcomingAppointments.length === 0 ? (
        <div className="text-center p-8 border border-dashed rounded-lg">
          <p className="text-muted-foreground">No upcoming appointments</p>
          <Button 
            variant="link" 
            onClick={() => setShowForm(true)}
            className="mt-2"
          >
            Create your first appointment
          </Button>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
          {upcomingAppointments.map((appointment) => (
            <Card key={appointment.id} className="overflow-hidden">
              <CardHeader className="pb-3">
                <CardTitle className="text-lg font-bold">{appointment.title}</CardTitle>
                <CardDescription className="flex items-center mt-1">
                  <Calendar className="w-4 h-4 mr-1" />
                  <span>{formatAppointmentDate(appointment.date)}</span>
                  <span className="mx-1">•</span>
                  <Clock className="w-4 h-4 mr-1" />
                  <span>{appointment.time}</span>
                </CardDescription>
              </CardHeader>
              <CardContent className="pb-3">
                {appointment.location && (
                  <div className="flex items-start mb-2 text-sm">
                    <MapPin className="w-4 h-4 mr-2 mt-0.5 text-muted-foreground" />
                    <span>{appointment.location}</span>
                  </div>
                )}
                {appointment.description && (
                  <p className="mt-2 text-sm">{appointment.description}</p>
                )}
                {appointment.notes && (
                  <div className="mt-3 p-2 bg-muted rounded-md text-sm">
                    <p className="font-medium mb-1">Notes:</p>
                    <p>{appointment.notes}</p>
                  </div>
                )}
              </CardContent>
              <CardFooter className="flex justify-end space-x-2 border-t pt-3">
                <Button 
                  size="sm" 
                  variant="outline" 
                  className="flex items-center"
                  onClick={() => appointment.id && handleDelete(appointment.id)}
                >
                  <Trash2 className="w-4 h-4 mr-1" />
                  Delete
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};

export default AppointmentManager;