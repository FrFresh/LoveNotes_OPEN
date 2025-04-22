import { useState } from 'react';
import { useAppointments, AppointmentInput } from '@/services/appointmentService';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Calendar, Clock, MapPin, Trash2, Edit, Check, Plus as PlusIcon, X as XIcon, FileText, FileEdit } from 'lucide-react';
import CalendarView from './CalendarView';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogClose
} from '@/components/ui/dialog';

const AppointmentManager = () => {
  const { 
    appointments, 
    upcomingAppointments, 
    loading, 
    error, 
    addAppointment, 
    updateAppointment, 
    removeAppointment,
    formatAppointmentDate,
    formatTo12Hour
  } = useAppointments();

  const [showForm, setShowForm] = useState(false);
  const [selectedAppointment, setSelectedAppointment] = useState<any>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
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
      <div className="space-y-6">
        <div className="flex justify-between items-center mb-4">
          <div>
            <h2 className="text-xl font-bold">Upcoming Appointments</h2>
            <p className="text-sm text-gray-500">Manage your care schedule</p>
          </div>
          <Button 
            onClick={() => setShowForm(!showForm)}
            variant={showForm ? "outline" : "default"}
            size="sm"
            className="flex items-center"
          >
            {showForm ? (
              <>
                <XIcon className="w-4 h-4 mr-1" />
                Cancel
              </>
            ) : (
              <>
                <PlusIcon className="w-4 h-4 mr-1" />
                Add Appointment
              </>
            )}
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
        
        <Tabs defaultValue="list" className="mt-6">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="list">List View</TabsTrigger>
            <TabsTrigger value="calendar">Calendar View</TabsTrigger>
          </TabsList>
          
          <TabsContent value="list" className="mt-4">
            <div className="p-4 border border-red-100 bg-red-50 rounded-lg">
              <div className="flex flex-col items-center text-center">
                <XIcon className="h-8 w-8 text-red-500 mb-2" />
                <h3 className="font-medium text-red-900">Error Loading Appointments</h3>
                <p className="text-sm text-red-700 mt-1 mb-3">{error}</p>
                <div className="flex space-x-3">
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => window.location.reload()}
                  >
                    Refresh
                  </Button>
                  <Button 
                    variant="default" 
                    size="sm"
                    onClick={() => setShowForm(true)}
                  >
                    Add New Appointment
                  </Button>
                </div>
              </div>
            </div>
          </TabsContent>
          
          <TabsContent value="calendar" className="mt-4">
            <div className="p-4 border border-red-100 bg-red-50 rounded-lg">
              <div className="flex flex-col items-center text-center">
                <XIcon className="h-8 w-8 text-red-500 mb-2" />
                <h3 className="font-medium text-red-900">Calendar View Unavailable</h3>
                <p className="text-sm text-red-700 mt-1 mb-3">Cannot display calendar while appointments are loading</p>
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => window.location.reload()}
                >
                  Refresh
                </Button>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    );
  }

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

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center mb-4">
        <div>
          <h2 className="text-xl font-bold">Upcoming Appointments</h2>
          <p className="text-sm text-gray-500">Manage your care schedule</p>
        </div>
        <Button 
          onClick={() => setShowForm(!showForm)}
          variant={showForm ? "outline" : "default"}
          size="sm"
          className="flex items-center"
        >
          {showForm ? (
            <>
              <XIcon className="w-4 h-4 mr-1" />
              Cancel
            </>
          ) : (
            <>
              <PlusIcon className="w-4 h-4 mr-1" />
              Add Appointment
            </>
          )}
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

      <Tabs defaultValue="list" className="mt-6">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="list">List View</TabsTrigger>
          <TabsTrigger value="calendar">Calendar View</TabsTrigger>
        </TabsList>
        
        <TabsContent value="list" className="mt-4">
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
            <div className="space-y-3">
              {upcomingAppointments.map((appointment) => (
                <div 
                  key={appointment.id} 
                  className="bg-[#F3F0FF] px-4 py-3 rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition-shadow duration-200"
                >
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="font-medium text-gray-900">{appointment.title}</p>
                      <p className="text-sm text-gray-600">
                        🗓️ {formatAppointmentDate(appointment.date)} — {formatTo12Hour(appointment.time)}
                      </p>
                      {appointment.location && (
                        <p className="text-sm text-gray-600 mt-1">📍 {appointment.location}</p>
                      )}
                    </div>
                    <div className="flex space-x-2">
                      <Button 
                        variant="ghost" 
                        size="sm" 
                        className="text-primary hover:bg-primary/10 h-8 px-2"
                        onClick={() => {
                          setSelectedAppointment(appointment);
                          setIsDialogOpen(true);
                        }}
                      >
                        <span className="sr-only">View Details</span>
                        👁️ Details
                      </Button>
                      <Button 
                        variant="ghost" 
                        size="sm" 
                        className="text-red-500 hover:bg-red-50 h-8 px-2"
                        onClick={() => appointment.id && handleDelete(appointment.id)}
                      >
                        <span className="sr-only">Delete</span>
                        🗑️ Delete
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </TabsContent>
        
        <TabsContent value="calendar" className="mt-4">
          {upcomingAppointments.length === 0 ? (
            <div className="text-center p-8 border border-dashed rounded-lg">
              <p className="text-muted-foreground">No appointments to display on calendar</p>
              <Button 
                variant="link" 
                onClick={() => setShowForm(true)}
                className="mt-2"
              >
                Create your first appointment
              </Button>
            </div>
          ) : (
            <CalendarView appointments={appointments} />
          )}
        </TabsContent>
      </Tabs>
      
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

export default AppointmentManager;