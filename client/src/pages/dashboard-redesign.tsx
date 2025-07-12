import { useState, useEffect } from 'react';
import { useAuth } from '@/context/AuthContext';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { CalendarClock, CheckSquare, ClipboardList, Plus, RefreshCcw } from 'lucide-react';
import { format, parseISO } from 'date-fns';
import { 
  getCareTasks, 
  getFamilyNotes, 
  updateCareTask, 
  saveFamilyNote, 
  saveCareTask,
  CareTask, 
  FamilyNote 
} from '@/lib/dummyDataInjector';

export default function DashboardRedesign() {
  const { currentUser } = useAuth();
  const [greeting, setGreeting] = useState('');
  const [careCondition, setCareCondition] = useState('Stroke recovery and mobility support');
  
  // Dashboard specific state (converted from DummyDataInjector types)
  interface DashboardCareTask {
    id: string | number;
    title: string;
    priority: string;
    date: string;
    completed?: boolean;
  }
  
  interface DashboardFamilyNote {
    id: string | number;
    author: string;
    time: string;
    note: string;
  }
  
  // Initialize with empty arrays
  const [careTasks, setCareTasks] = useState<DashboardCareTask[]>([]);
  const [familyNotes, setFamilyNotes] = useState<DashboardFamilyNote[]>([]);
  
  // Load dummy care tasks and notes from localStorage or injector
  useEffect(() => {
    // Get tasks from localStorage
    const storedTasks = getCareTasks();
    if (storedTasks.length > 0) {
      // Convert from CareTask type to DashboardCareTask type
      const formattedTasks = storedTasks.map(task => ({
        id: task.id,
        title: task.title,
        priority: task.priority,
        date: task.dueDate,
        completed: task.completed
      }));
      setCareTasks(formattedTasks);
    } else {
      // Fallback to hardcoded tasks
      setCareTasks([
        { id: 1, title: "Check blood pressure", priority: "High", date: "Today" },
        { id: 2, title: "Stretching exercises", priority: "Medium", date: "Today" },
      ]);
    }

    // Get notes from localStorage
    const storedNotes = getFamilyNotes();
    if (storedNotes.length > 0) {
      // Convert from FamilyNote type to DashboardFamilyNote type
      const formattedNotes = storedNotes.map(note => {
        const date = parseISO(note.timestamp);
        return {
          id: note.id,
          author: note.author,
          time: format(date, 'MMM d, h:mm a'),
          note: note.message
        };
      });
      setFamilyNotes(formattedNotes);
    } else {
      // Fallback to hardcoded notes
      setFamilyNotes([
        { id: 1, author: "Francis Rutledge III", time: "Today, 9:00 AM", note: "Remind mom to bring her insurance card." },
        { id: 2, author: "Francis Rutledge III", time: "Yesterday, 6:45 PM", note: "Follow-up with speech therapist confirmed." },
      ]);
    }
  }, []);

  // Define interface for appointments
  interface Appointment {
    id: string;
    title: string;
    date: Date;
    time: string;
    location: string;
    description: string;
  }
  
  // Sample data for appointments
  const [appointments, setAppointments] = useState<Appointment[]>([
    {
      id: "apt-001",
      title: "Cardiology",
      date: new Date("2025-04-24"),
      time: "10:30 AM",
      location: "NYU Langone Health, Room 410",
      description: "Follow-up after heart medication adjustment"
    },
    {
      id: "apt-002",
      title: "Occupational Therapy",
      date: new Date("2025-04-25"),
      time: "3:00 PM",
      location: "Mount Sinai, Floor 2",
      description: "Hand mobility exercises"
    }
  ]);

  // New task and note state
  const [newNote, setNewNote] = useState('');
  const [showTasks, setShowTasks] = useState(true);
  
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

  // Handle add task
  const handleAddTask = () => {
    // This would open a task modal in a real implementation
    console.log('Opening add task modal');
  };

  // Handle generate task from plan
  const handleGenerateTaskFromPlan = () => {
    // Generate a new care task based on predefined care plans
    const carePlans = [
      { title: "Physical therapy exercises", priority: "High", type: "Mobility" },
      { title: "Medication reminder check", priority: "High", type: "Medical" },
      { title: "Daily vitals monitoring", priority: "Medium", type: "Health" },
      { title: "Social engagement activity", priority: "Medium", type: "Wellness" },
      { title: "Nutrition tracking", priority: "Low", type: "Diet" },
      { title: "Hydration reminder", priority: "Medium", type: "Health" },
      { title: "Speech therapy practice", priority: "High", type: "Therapy" },
      { title: "Cognitive exercises", priority: "Medium", type: "Mental Health" }
    ];

    // Randomly select a care plan task
    const randomTask = carePlans[Math.floor(Math.random() * carePlans.length)];
    
    const newGeneratedTask = {
      id: `generated-task-${Date.now()}`,
      title: randomTask.title,
      priority: randomTask.priority,
      date: "Today",
      completed: false
    };

    // Add to local state
    setCareTasks([newGeneratedTask, ...careTasks]);

    // Save to localStorage
    const storageTask: CareTask = {
      id: newGeneratedTask.id,
      title: newGeneratedTask.title,
      dueDate: new Date().toISOString().split('T')[0], // Today's date in YYYY-MM-DD format
      priority: newGeneratedTask.priority as "High" | "Medium" | "Low",
      completed: false
    };

    // Save to localStorage using our utility
    saveCareTask(storageTask);

    console.log(`Generated task from care plan: ${randomTask.title}`);
  };

  // Handle add appointment
  const handleAddAppointment = () => {
    // This would open an appointment modal in a real implementation
    console.log('Opening add appointment modal');
  };

  // Handle add note
  const handleAddNote = () => {
    if (!newNote.trim()) return;
    
    // Create a dashboard-formatted note
    const newNoteObj = {
      id: `note-${Date.now()}`,
      author: currentUser?.displayName || 'Francis Rutledge III',
      time: `Today, ${format(new Date(), 'h:mm a')}`,
      note: newNote
    };
    
    // Update local state
    setFamilyNotes([newNoteObj, ...familyNotes]);
    
    // Also save to localStorage via our utility function
    const storageNote: FamilyNote = {
      id: newNoteObj.id as string,
      author: newNoteObj.author,
      timestamp: new Date().toISOString(),
      message: newNote
    };
    
    // Save to localStorage
    saveFamilyNote(storageNote);
    
    // Clear the input
    setNewNote('');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <svg 
              className="w-6 h-6 text-teal-600" 
              viewBox="0 0 24 24" 
              fill="none" 
              stroke="currentColor" 
              strokeWidth="2"
            >
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
            <span className="text-teal-600 font-semibold text-xl">WithLove</span>
          </div>
          
          <nav className="hidden md:flex items-center space-x-6">
            <a href="#" className="text-gray-600 hover:text-teal-600">Home</a>
            <a href="#" className="text-gray-600 hover:text-teal-600">Features</a>
            <a href="#" className="text-gray-600 hover:text-teal-600">How It Works</a>
            <a href="#" className="text-gray-600 hover:text-teal-600">About</a>
            <a href="#" className="text-gray-600 hover:text-teal-600">Testimonials</a>
            <a href="#" className="text-teal-600 font-medium">Dashboard</a>
          </nav>
          
          <div>
            <Button variant="ghost" className="text-gray-600 hover:text-gray-900">
              Log out
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-800">
            Welcome back, {currentUser?.displayName || 'Francis'}
          </h1>
          <p className="text-gray-600 mt-1">
            Here's what's happening with your caregiving today.
          </p>
          <div className="mt-2 inline-block bg-gray-100 px-3 py-1 rounded-full text-sm text-gray-700">
            Caring for: {careCondition}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap gap-4 mb-8">
          <Button onClick={handleAddTask} className="bg-teal-600 hover:bg-teal-700">
            <Plus className="w-4 h-4 mr-2" />
            Add Care Task
          </Button>
          <Button onClick={handleGenerateTaskFromPlan} className="bg-green-600 hover:bg-green-700">
            <RefreshCcw className="w-4 h-4 mr-2" />
            Generate Task from Plan
          </Button>
          <Button onClick={handleAddAppointment} className="bg-teal-600 hover:bg-teal-700">
            <Plus className="w-4 h-4 mr-2" />
            Add Appointment
          </Button>
          <Button variant="outline" className="border-gray-300 text-gray-700">
            <CalendarClock className="w-4 h-4 mr-2" />
            Manage Appointments
          </Button>
        </div>

        {/* Dashboard Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Appointments Section */}
          <Card>
            <CardHeader className="pb-3 flex items-center">
              <div className="flex items-center text-teal-800 space-x-2">
                <CalendarClock className="w-5 h-5" />
                <CardTitle>Upcoming Appointments</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm text-gray-500">Synced with your healthcare providers</p>
              
              <div className="flex items-center justify-between">
                <h3 className="font-semibold">Upcoming Appointments</h3>
                <Button variant="ghost" size="sm">
                  <RefreshCcw className="w-4 h-4 mr-1" />
                  Refresh
                </Button>
              </div>
              
              <div className="space-y-4">
                {appointments.map((appointment) => (
                  <div key={appointment.id} className="border-b pb-4">
                    <div className="flex justify-between items-start mb-1">
                      <h4 className="font-semibold">{appointment.title}</h4>
                      <span className="text-xs text-gray-500">{appointment.id}</span>
                    </div>
                    <div className="space-y-1 text-sm">
                      <div className="flex items-center">
                        <CalendarClock className="w-4 h-4 mr-2 text-gray-500" />
                        <span>
                          {format(appointment.date, 'yyyy-MM-dd')} • {appointment.time}
                        </span>
                      </div>
                      <div className="flex items-start">
                        <svg className="w-4 h-4 mr-2 text-gray-500 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                        <span>{appointment.location}</span>
                      </div>
                      <div className="flex items-start">
                        <svg className="w-4 h-4 mr-2 text-gray-500 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                        </svg>
                        <span>{appointment.description}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Daily Care Tasks Section */}
          <Card>
            <CardHeader className="pb-3 flex items-center">
              <div className="flex items-center text-teal-800 space-x-2">
                <CheckSquare className="w-5 h-5" />
                <CardTitle>Daily Care Tasks</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-500">Track your caregiving activities</p>
              
              <div className="mt-4 space-y-3">
                {careTasks.length > 0 ? (
                  careTasks.map(task => (
                    <div key={task.id} className="flex items-center justify-between p-3 border rounded-md">
                      <div className="flex items-center">
                        <input 
                          type="checkbox" 
                          className="h-5 w-5 rounded border-gray-300 text-teal-600 focus:ring-teal-600"
                          checked={task.completed || false}
                          onChange={() => {
                            // Create an updated list of tasks with this one toggled
                            const updatedTasks = careTasks.map(t => 
                              t.id === task.id 
                                ? {...t, completed: !t.completed} 
                                : t
                            );
                            
                            // Update the local state
                            setCareTasks(updatedTasks);
                            
                            // Also update in localStorage if it has a string ID (from our data store)
                            if (typeof task.id === 'string') {
                              updateCareTask(task.id, { completed: !task.completed });
                            }
                          }}
                        />
                        <div className="ml-3">
                          <p className="font-medium">{task.title}</p>
                          <p className="text-xs text-gray-500">{task.date}</p>
                        </div>
                      </div>
                      <span className={`text-xs px-2 py-1 rounded-full ${
                        task.priority === 'High' ? 'bg-red-100 text-red-800' : 
                        task.priority === 'Medium' ? 'bg-yellow-100 text-yellow-800' : 
                        'bg-green-100 text-green-800'
                      }`}>
                        {task.priority}
                      </span>
                    </div>
                  ))
                ) : (
                  <div className="mt-6 text-center py-12">
                    <p className="text-gray-500 mb-2">No tasks found. Create a new task to get started.</p>
                  </div>
                )}
              </div>
              
              <div className="mt-4">
                <Button 
                  onClick={handleAddTask} 
                  className="w-full" 
                  variant="outline"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Add Care Task
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Family Notes Section */}
          <Card>
            <CardHeader className="pb-3 flex items-center">
              <div className="flex items-center text-teal-800 space-x-2">
                <ClipboardList className="w-5 h-5" />
                <CardTitle>Family Notes & Updates</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-500">Share information with everyone involved</p>
              
              <div className="mt-4 space-y-3">
                {familyNotes.length > 0 ? (
                  familyNotes.map((note) => (
                    <div key={note.id} className="border rounded-md p-3">
                      <div className="flex justify-between mb-1">
                        <span className="font-medium">{note.author}</span>
                        <span className="text-xs text-gray-500">{note.time}</span>
                      </div>
                      <p className="text-sm">{note.note}</p>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-4">
                    <p className="text-gray-500">No family notes added yet.</p>
                  </div>
                )}
              </div>
              
              <div className="mt-4 space-y-3">
                <Textarea 
                  placeholder="Add a note for the family..." 
                  className="min-h-[80px]"
                  value={newNote}
                  onChange={(e) => setNewNote(e.target.value)}
                />
                <Button 
                  onClick={handleAddNote} 
                  className="w-full bg-gray-200 hover:bg-gray-300 text-gray-800"
                >
                  Post Note
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}