import { useState } from "react";
import { Timestamp } from "firebase/firestore";
import {
  BellIcon,
  CalendarIcon,
  PlusIcon,
  BookOpenIcon,
  X as XIcon,
  Check as CheckIcon,
} from "lucide-react";
import { 
  Card, 
  CardContent, 
  CardHeader, 
  CardTitle,
  CardDescription 
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/context/AuthContext";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { logoutUser } from "@/lib/auth";
import { useToast } from "@/hooks/use-toast";
import { useLocation } from "wouter";
import { useTasks } from "@/services/taskService";
import { useFamilyNotes } from "@/services/familyNotesService";
import { useAppointments } from "@/services/appointmentService";
import { mockAppointments as epicMockAppointments } from "@/services/epicFhirService";
import { format } from "date-fns";
import EpicAppointments from "@/components/EpicAppointments";
import CareTaskModal from "@/components/CareTaskModal";
import SimpleCalendar from "@/components/SimpleCalendar";
import CareTaskList from "@/components/CareTaskList";
import SkeletonTaskCard from "@/components/SkeletonTaskCard";
import SkeletonNoteCard from "@/components/SkeletonNoteCard";
import DashboardHeader from "@/components/DashboardHeader";
import ConditionResources from "@/components/ConditionResources";
import MotionWrapper from "@/components/ui/motion-wrapper";

const Dashboard = () => {
  const { currentUser } = useAuth();
  const { toast } = useToast();
  const [, navigate] = useLocation();
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  
  // Tasks state and handlers
  const { 
    tasks, 
    loading: tasksLoading, 
    error: tasksError, 
    toggleTaskCompletion, 
    addTask, 
    refreshTasks,
    deleteTask,
    archiveTask
  } = useTasks();
  const [addingTask, setAddingTask] = useState(false);
  const [newTaskTitle, setNewTaskTitle] = useState("");
  const [newTaskPriority, setNewTaskPriority] = useState<"high" | "medium" | "low">("medium");
  const [savingTask, setSavingTask] = useState(false);
  
  // Notes state and handlers
  const { notes, loading: notesLoading, error: notesError, addNote } = useFamilyNotes();
  const [newNote, setNewNote] = useState("");
  const [submitting, setSubmitting] = useState(false);
  
  // Appointments state
  const { appointments, loading: appointmentsLoading } = useAppointments();
  const [epicAppointments, setEpicAppointments] = useState(epicMockAppointments);
  
  // Modal states
  const [careTaskModalOpen, setCareTaskModalOpen] = useState(false);
  const [showCalendarView, setShowCalendarView] = useState(false);
  
  // Task handlers
  const handleToggleTask = async (taskId: string, completed: boolean) => {
    await toggleTaskCompletion(taskId, !completed);
  };
  
  // Handle adding a new task in the dashboard
  const handleAddTask = async () => {
    if (!newTaskTitle.trim()) return;
    
    setSavingTask(true);
    try {
      // Create task object with all required fields
      const taskData = {
        title: newTaskTitle,
        description: '',
        priority: newTaskPriority,
        date: Timestamp.fromDate(new Date()),
        completed: false
      };
      
      // First add to Firebase directly to get immediate UI update
      const createdTask = await addTask(taskData);
      
      if (createdTask) {
        // Reset form and close add task panel
        setNewTaskTitle('');
        setNewTaskPriority('medium');
        setAddingTask(false);
        
        // Refresh tasks to update the state properly
        refreshTasks();
        
        toast({
          title: "Task added",
          description: "Your care task has been successfully added"
        });
      } else {
        throw new Error("Failed to add task");
      }
    } catch (error) {
      console.error("Error adding task:", error);
      toast({
        title: "Error",
        description: "Failed to create task. Please try again.",
        variant: "destructive"
      });
    } finally {
      setSavingTask(false);
    }
  };
  
  // Note handlers
  const handleAddNote = async () => {
    if (!newNote.trim()) return;
    
    setSubmitting(true);
    try {
      await addNote(newNote);
      setNewNote("");
      toast({
        title: "Note added",
        description: "Your note has been shared with the family",
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to add note. Please try again.",
        variant: "destructive",
      });
    } finally {
      setSubmitting(false);
    }
  };
  
  // Function to get initials from name
  const getInitials = (name?: string) => {
    if (!name) return 'UN';
    return name
      .split(' ')
      .map(part => part[0] || '')
      .join('')
      .toUpperCase() || 'UN';
  };
  
  // Function to format date for notes
  const formatDate = (timestamp: any) => {
    if (!timestamp) return 'Unknown date';
    
    // If the timestamp is already formatted in our desired format, return it
    if (typeof timestamp === 'string' && 
        (timestamp.startsWith('Today') || timestamp.startsWith('Yesterday'))) {
      return timestamp;
    }
    
    const date = timestamp instanceof Date 
      ? timestamp 
      : timestamp.toDate ? timestamp.toDate() : new Date(timestamp);
    
    const now = new Date();
    const yesterday = new Date(now);
    yesterday.setDate(yesterday.getDate() - 1);
    
    if (date.toDateString() === now.toDateString()) {
      return `Today, ${format(date, 'h:mm a')}`;
    } else if (date.toDateString() === yesterday.toDateString()) {
      return `Yesterday, ${format(date, 'h:mm a')}`;
    } else {
      return format(date, 'MMM d, h:mm a');
    }
  };

  const handleLogout = async () => {
    try {
      await logoutUser();
      navigate("/");
      toast({
        title: "Logged out",
        description: "You have been successfully logged out",
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to log out. Please try again.",
        variant: "destructive",
      });
    }
  };

  // Get first name from display name or use default value
  const firstName = currentUser?.displayName?.split(' ')[0] || 'Caregiver';
  // Get initials from display name or use default value
  const initials = currentUser?.displayName
    ? currentUser.displayName
        .split(' ')
        .map(name => name[0])
        .join('')
    : 'CG';

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Dashboard Header */}
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center">
            <span className="text-primary text-3xl mr-2">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
              </svg>
            </span>
            <span className="font-semibold text-xl text-primary">With Love</span>
          </div>
          
          <div className="flex items-center space-x-4">
            <Button variant="ghost" size="icon">
              <BellIcon className="h-5 w-5 text-gray-600" />
            </Button>
            <DropdownMenu open={userMenuOpen} onOpenChange={setUserMenuOpen}>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="flex items-center text-sm font-medium text-gray-700 hover:text-gray-900">
                  <span className="mr-2">{currentUser?.displayName || "Caregiver Account"}</span>
                  <Avatar className="h-8 w-8 bg-primary-200 text-primary-600">
                    <AvatarFallback>{initials}</AvatarFallback>
                  </Avatar>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuLabel>My Account</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem>Your Profile</DropdownMenuItem>
                <DropdownMenuItem>Settings</DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={handleLogout}>Sign out</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </header>
      
      {/* Dashboard Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <DashboardHeader 
          onAddTask={() => setCareTaskModalOpen(true)}
          onAddAppointment={() => navigate("/appointments/new")}
          onManageAppointments={() => setShowCalendarView(!showCalendarView)}
          careCondition="Stroke recovery and mobility support"
        />
        
        {/* Calendar View when enabled */}
        {showCalendarView && (
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="text-lg font-medium">Calendar View</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex justify-center">
                <SimpleCalendar appointments={epicAppointments} />
              </div>
            </CardContent>
          </Card>
        )}
        
        {/* Dashboard Grid */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          {/* 1. Upcoming Appointments Section */}
          <MotionWrapper variant="fade" delay={0.1} className="lg:col-span-1">
            <Card className="border-t-4 border-t-brand shadow-md hover:shadow-lg transition-shadow duration-300">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg font-bold flex items-center">
                  <CalendarIcon className="h-5 w-5 mr-2 text-brand" />
                  Upcoming Appointments
                </CardTitle>
                <CardDescription>
                  Synced with your healthcare providers
                </CardDescription>
              </CardHeader>
              <CardContent>
                <EpicAppointments useMockData={true} />
              </CardContent>
            </Card>
          </MotionWrapper>
          
          {/* 2. Daily Care Tasks Section */}
          <MotionWrapper variant="fade" delay={0.2} className="lg:col-span-1">
            <Card className="border-t-4 border-t-brand shadow-md hover:shadow-lg transition-shadow duration-300">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg font-bold flex items-center">
                  <CheckIcon className="h-5 w-5 mr-2 text-brand" />
                  Daily Care Tasks
                </CardTitle>
                <CardDescription>
                  Track your caregiving activities
                </CardDescription>
              </CardHeader>
              <CardContent>
              {tasksError ? (
                <div className="text-center py-4 text-red-500">
                  <p>{tasksError}</p>
                  <Button variant="outline" size="sm" className="mt-2">
                    Retry
                  </Button>
                </div>
              ) : (
                <>
                  <div className="space-y-4">
                    {/* Console logs for debugging loading state */}
                    {(() => { console.log("Dashboard rendering CareTaskList with loading:", tasksLoading) })()}
                    <CareTaskList 
                      tasks={tasks}
                      loading={tasksLoading} 
                      onComplete={(id) => {
                        const task = tasks.find(t => t.id === id);
                        if (task) {
                          handleToggleTask(id, task.completed);
                        }
                      }}
                      onDelete={(id) => {
                        // Find the task title for a better toast message
                        const taskToDelete = tasks.find(t => t.id === id);
                        const taskTitle = taskToDelete?.title || "Care task";
                        
                        // Start the delete process which handles the animation
                        deleteTask(id);
                        
                        // Show toast after a short delay to match animation timing
                        setTimeout(() => {
                          toast({
                            title: "Task deleted",
                            description: `"${taskTitle}" has been removed`,
                          });
                        }, 300);
                      }}
                      onArchive={(id) => {
                        archiveTask(id);
                        toast({
                          title: "Task archived",
                          description: "Care task has been archived",
                        });
                      }}
                    />
                    
                    {/* Add Task Form */}
                    {addingTask && (
                      <div className="border border-gray-200 rounded-md p-3 bg-white">
                        <h4 className="text-sm font-medium mb-2">Add New Task</h4>
                        <div className="space-y-3">
                          <div>
                            <label htmlFor="task-title" className="block text-xs text-gray-700 mb-1">
                              Task Title
                            </label>
                            <input
                              type="text"
                              id="task-title"
                              className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm"
                              value={newTaskTitle}
                              onChange={e => setNewTaskTitle(e.target.value)}
                              placeholder="Enter task title"
                            />
                          </div>
                          <div>
                            <label htmlFor="task-priority" className="block text-xs text-gray-700 mb-1">
                              Priority
                            </label>
                            <select
                              id="task-priority"
                              className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm"
                              value={newTaskPriority}
                              onChange={e => setNewTaskPriority(e.target.value as any)}
                            >
                              <option value="high">High</option>
                              <option value="medium">Medium</option>
                              <option value="low">Low</option>
                            </select>
                          </div>
                          <div className="flex space-x-2">
                            <Button 
                              size="sm" 
                              variant="default"
                              className="w-full"
                              disabled={!newTaskTitle.trim() || savingTask}
                              onClick={handleAddTask}
                            >
                              {savingTask ? (
                                <>
                                  <span className="mr-2 h-4 w-4 animate-spin rounded-full border-b-2 border-white"></span>
                                  Saving...
                                </>
                              ) : (
                                "Save Task"
                              )}
                            </Button>
                            <Button 
                              size="sm" 
                              variant="outline"
                              className="w-full"
                              onClick={() => setAddingTask(false)}
                            >
                              Cancel
                            </Button>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                  
                  {!addingTask && (
                    <Button 
                      variant="outline" 
                      className="mt-4 w-full"
                      onClick={() => setAddingTask(true)}
                    >
                      <PlusIcon className="mr-2 h-4 w-4" />
                      Add Care Task
                    </Button>
                  )}
                </>
              )}
              </CardContent>
            </Card>
          </MotionWrapper>
          
          {/* 3. Family Notes/Updates Section */}
          <MotionWrapper variant="fade" delay={0.3} className="lg:col-span-1">
            <Card className="border-t-4 border-t-brand shadow-md hover:shadow-lg transition-shadow duration-300">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg font-bold flex items-center">
                  <BookOpenIcon className="h-5 w-5 mr-2 text-brand" />
                  Family Notes & Updates
                </CardTitle>
                <CardDescription>
                  Share information with everyone involved
                </CardDescription>
              </CardHeader>
              <CardContent>
              {notesLoading ? (
                <div>
                  <SkeletonNoteCard />
                  <SkeletonNoteCard />
                  <SkeletonNoteCard />
                </div>
              ) : notesError ? (
                <div className="text-center py-4 text-red-500">
                  <p>{notesError}</p>
                  <Button variant="outline" size="sm" className="mt-2">
                    Retry
                  </Button>
                </div>
              ) : (
                <>
                  <div className="space-y-4">
                    {notes.length === 0 ? (
                      <div className="text-center py-6 text-gray-500">
                        <p>No family notes added yet.</p>
                      </div>
                    ) : (
                      notes.map((note) => (
                        <div key={note.id} className="bg-gray-50 p-3 rounded-md">
                          <div className="flex items-start">
                            <div className="mr-3 flex-shrink-0">
                              <Avatar className="h-8 w-8">
                                <AvatarFallback 
                                  className={note.uid && note.uid.length > 0 ? 
                                    (note.uid.charCodeAt(0) % 5 === 0 ? 'bg-primary text-white' : 
                                    note.uid.charCodeAt(0) % 4 === 0 ? 'bg-purple-500 text-white' : 
                                    note.uid.charCodeAt(0) % 3 === 0 ? 'bg-blue-500 text-white' : 
                                    note.uid.charCodeAt(0) % 2 === 0 ? 'bg-green-500 text-white' : 
                                    'bg-red-500 text-white') : 'bg-gray-500 text-white'}
                                >
                                  {getInitials(note.authorName)}
                                </AvatarFallback>
                              </Avatar>
                            </div>
                            <div>
                              <p className="text-sm font-medium text-gray-900">{note.authorName}</p>
                              <p className="text-xs text-gray-500">{formatDate(note.createdAt)}</p>
                              <p className="mt-1 text-sm text-gray-700">
                                {note.content}
                              </p>
                            </div>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                  
                  <div className="mt-4">
                    <div className="rounded-md border border-gray-200 focus-within:border-primary focus-within:ring-1 focus-within:ring-primary">
                      <textarea 
                        rows={3} 
                        className="block w-full resize-none border-0 bg-transparent py-2 px-3 text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-0 sm:text-sm" 
                        placeholder="Add a note for the family..."
                        value={newNote}
                        onChange={(e) => setNewNote(e.target.value)}
                        disabled={submitting}
                      ></textarea>
                      <div className="flex items-center justify-end p-2 border-t border-gray-200">
                        <Button 
                          size="sm"
                          disabled={!newNote.trim() || submitting}
                          onClick={handleAddNote}
                        >
                          {submitting ? (
                            <>
                              <div className="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-b-transparent"></div>
                              Posting...
                            </>
                          ) : (
                            "Post Note"
                          )}
                        </Button>
                      </div>
                    </div>
                  </div>
                </>
              )}
              </CardContent>
            </Card>
          </MotionWrapper>
        </div>
        
        {/* Condition-specific Resources */}
        <ConditionResources condition="stroke" />
        
        {/* Support Community Section */}
        <Card className="mt-8">
          <CardHeader>
            <CardTitle className="text-lg font-medium flex items-center">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 text-brand" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                <circle cx="9" cy="7" r="4"></circle>
                <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
                <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
              </svg>
              Support Community
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid gap-6 md:grid-cols-2">
              {/* Community Events */}
              <div>
                <h3 className="text-sm font-medium text-gray-700 mb-3 flex items-center">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1 text-brand" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect width="18" height="18" x="3" y="4" rx="2" ry="2"></rect>
                    <line x1="16" x2="16" y1="2" y2="6"></line>
                    <line x1="8" x2="8" y1="2" y2="6"></line>
                    <line x1="3" x2="21" y1="10" y2="10"></line>
                  </svg>
                  Upcoming Events
                </h3>
                <div className="space-y-3">
                  {/* Event 1 */}
                  <div className="border border-gray-200 rounded-md p-3 hover:shadow-sm transition-shadow">
                    <p className="font-medium text-gray-900">Virtual Support Group</p>
                    <p className="text-sm text-gray-500">May 18, 7:00 PM - 8:30 PM</p>
                    <div className="mt-2 flex">
                      <Button variant="link" size="sm" className="h-auto p-0 text-xs text-brand hover:text-brand/80">View Details</Button>
                      <span className="mx-2 text-gray-300">|</span>
                      <Button variant="link" size="sm" className="h-auto p-0 text-xs text-brand hover:text-brand/80">Join Event</Button>
                    </div>
                  </div>
                  
                  {/* Event 2 */}
                  <div className="border border-gray-200 rounded-md p-3 hover:shadow-sm transition-shadow">
                    <p className="font-medium text-gray-900">Caregiver Workshop: Stress Management</p>
                    <p className="text-sm text-gray-500">May 23, 6:00 PM - 7:00 PM</p>
                    <div className="mt-2 flex">
                      <Button variant="link" size="sm" className="h-auto p-0 text-xs text-brand hover:text-brand/80">View Details</Button>
                      <span className="mx-2 text-gray-300">|</span>
                      <Button variant="link" size="sm" className="h-auto p-0 text-xs text-brand hover:text-brand/80">Join Event</Button>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Recent Discussions */}
              <div>
                <h3 className="text-sm font-medium text-gray-700 mb-3 flex items-center">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1 text-brand" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
                  </svg>
                  Recent Discussions
                </h3>
                <div className="space-y-3">
                  {/* Discussion 1 */}
                  <div className="border border-gray-200 rounded-md p-3 hover:shadow-sm transition-shadow">
                    <p className="font-medium text-gray-900">Tips for handling caregiver burnout?</p>
                    <p className="text-sm text-gray-500">Started by Maria K. • 12 replies</p>
                    <div className="mt-2">
                      <Button variant="link" size="sm" className="h-auto p-0 text-xs text-brand hover:text-brand/80">Read More</Button>
                    </div>
                  </div>
                  
                  {/* Discussion 2 */}
                  <div className="border border-gray-200 rounded-md p-3 hover:shadow-sm transition-shadow">
                    <p className="font-medium text-gray-900">Recommended mobility aids for seniors?</p>
                    <p className="text-sm text-gray-500">Started by James T. • 8 replies</p>
                    <div className="mt-2">
                      <Button variant="link" size="sm" className="h-auto p-0 text-xs text-brand hover:text-brand/80">Read More</Button>
                    </div>
                  </div>
                  
                  {/* Discussion 3 */}
                  <div className="border border-gray-200 rounded-md p-3 hover:shadow-sm transition-shadow">
                    <p className="font-medium text-gray-900">How do you find time for yourself?</p>
                    <p className="text-sm text-gray-500">Started by You • 5 replies</p>
                    <div className="mt-2">
                      <Button variant="link" size="sm" className="h-auto p-0 text-xs text-brand hover:text-brand/80">Read More</Button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="mt-6 flex justify-center">
              <Button className="bg-brand hover:bg-brand/90 text-white">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-2" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 5v14"></path>
                  <path d="M5 12h14"></path>
                </svg>
                Start New Discussion
              </Button>
            </div>
          </CardContent>
        </Card>
      </main>
      
      {/* Care Task Modal */}
      <CareTaskModal 
        isOpen={careTaskModalOpen} 
        onClose={() => setCareTaskModalOpen(false)} 
      />
    </div>
  );
};

export default Dashboard;