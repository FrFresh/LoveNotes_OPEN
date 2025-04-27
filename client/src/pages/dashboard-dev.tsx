import React, { useState } from "react";
import {
  BellIcon,
  CalendarIcon,
  PlusIcon,
  BarChart3Icon,
  BookOpenIcon,
} from "lucide-react";
import { 
  Card, 
  CardContent, 
  CardHeader, 
  CardTitle 
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import CareTaskModalDev from "@/components/CareTaskModalDev";
import SimpleCalendar from "@/components/SimpleCalendar";
import CareTaskListDev from "@/components/CareTaskListDev";
import FamilyNotesDev from "@/components/FamilyNotesDev";
import { mockAppointments as epicMockAppointments } from "@/services/epicFhirService";
import { useToast } from "@/hooks/use-toast";
import EpicAppointments from "@/components/EpicAppointments";

/**
 * Development version of the Dashboard component
 * Uses dummy data directly without requiring authentication
 */
const DashboardDev = () => {
  const { toast } = useToast();
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [careTaskModalOpen, setCareTaskModalOpen] = useState(false);
  const [showCalendarView, setShowCalendarView] = useState(false);
  const [newTask, setNewTask] = useState(null);
  
  // Use static user info for development
  const displayName = "Caregiver Test";
  const firstName = "Caregiver";
  const initials = "CT";
  
  const handleLogout = () => {
    toast({
      title: "Logged out (demo)",
      description: "This is a demo logout - no actual authentication",
    });
  };

  const today = new Date().toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric'
  });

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
                  <span className="mr-2">{displayName}</span>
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
        <div className="md:flex md:items-center md:justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Welcome back, {firstName}</h1>
            <p className="mt-1 text-sm text-gray-600">Here's what's happening with your caregiving today.</p>
          </div>
          <div className="mt-4 md:mt-0 flex space-x-3">
            <Button onClick={() => setCareTaskModalOpen(true)}>
              <PlusIcon className="mr-2 h-4 w-4" />
              Add Care Task
            </Button>
            <Button 
              variant="default"
              onClick={() => {
                toast({
                  title: "Add Appointment",
                  description: "This would open the appointment creation form in a complete implementation.",
                });
              }}
            >
              <PlusIcon className="mr-2 h-4 w-4" />
              Add Appointment
            </Button>
            <Button 
              variant="outline"
              onClick={() => setShowCalendarView(!showCalendarView)}
            >
              <CalendarIcon className="mr-2 h-4 w-4" />
              {showCalendarView ? "Hide Calendar" : "Manage Appointments"}
            </Button>
          </div>
        </div>
        
        {/* Calendar View when enabled */}
        {showCalendarView && (
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="text-lg font-medium">Calendar View</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex justify-center">
                <SimpleCalendar appointments={epicMockAppointments} />
              </div>
            </CardContent>
          </Card>
        )}
        
        {/* Dashboard Grid */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {/* 1. Upcoming Appointments Section */}
          <div className="lg:col-span-1">
            <EpicAppointments useMockData={true} />
          </div>
          
          {/* 2. Daily Care Tasks Section */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg font-medium">Daily Care Tasks</CardTitle>
            </CardHeader>
            <CardContent>
              <CareTaskListDev newTask={newTask} />
            </CardContent>
          </Card>
          
          {/* 3. Family Notes Section */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg font-medium">Family Notes & Updates</CardTitle>
            </CardHeader>
            <CardContent>
              <FamilyNotesDev />
            </CardContent>
          </Card>
        </div>
        
        {/* Support Community Section */}
        <Card className="mt-8">
          <CardHeader>
            <CardTitle className="text-lg font-medium">Support Community</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid gap-6 md:grid-cols-2">
              {/* Community Events */}
              <div>
                <h3 className="text-sm font-medium text-gray-700 mb-3">Upcoming Events</h3>
                <div className="space-y-3">
                  {/* Event 1 */}
                  <div className="border border-gray-200 rounded-md p-3">
                    <p className="font-medium text-gray-900">Virtual Support Group</p>
                    <p className="text-sm text-gray-500">Mar 18, 7:00 PM - 8:30 PM</p>
                    <div className="mt-2 flex">
                      <Button 
                        variant="link" 
                        size="sm" 
                        className="h-auto p-0 text-xs text-primary hover:text-primary-800"
                        onClick={() => {
                          toast({
                            title: "Event Details",
                            description: "Virtual Support Group details would display here.",
                          });
                        }}
                      >
                        View Details
                      </Button>
                      <span className="mx-2 text-gray-300">|</span>
                      <Button 
                        variant="link" 
                        size="sm" 
                        className="h-auto p-0 text-xs text-primary hover:text-primary-800"
                        onClick={() => {
                          toast({
                            title: "Join Event",
                            description: "This would open the virtual meeting room.",
                          });
                        }}
                      >
                        Join Event
                      </Button>
                    </div>
                  </div>
                  
                  {/* Event 2 */}
                  <div className="border border-gray-200 rounded-md p-3">
                    <p className="font-medium text-gray-900">Caregiver Workshop: Stress Management</p>
                    <p className="text-sm text-gray-500">Mar 23, 6:00 PM - 7:00 PM</p>
                    <div className="mt-2 flex">
                      <Button 
                        variant="link" 
                        size="sm" 
                        className="h-auto p-0 text-xs text-primary hover:text-primary-800"
                        onClick={() => {
                          toast({
                            title: "Workshop Details",
                            description: "Stress Management workshop details would display here.",
                          });
                        }}
                      >
                        View Details
                      </Button>
                      <span className="mx-2 text-gray-300">|</span>
                      <Button 
                        variant="link" 
                        size="sm" 
                        className="h-auto p-0 text-xs text-primary hover:text-primary-800"
                        onClick={() => {
                          toast({
                            title: "Join Workshop",
                            description: "This would open the workshop meeting room.",
                          });
                        }}
                      >
                        Join Event
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Recent Discussions */}
              <div>
                <h3 className="text-sm font-medium text-gray-700 mb-3">Recent Discussions</h3>
                <div className="space-y-3">
                  {/* Discussion 1 */}
                  <div className="border border-gray-200 rounded-md p-3">
                    <p className="font-medium text-gray-900">Tips for handling caregiver burnout?</p>
                    <p className="text-sm text-gray-500">Started by Maria K. • 12 replies</p>
                    <div className="mt-2">
                      <Button 
                        variant="link" 
                        size="sm" 
                        className="h-auto p-0 text-xs text-primary hover:text-primary-800"
                        onClick={() => {
                          toast({
                            title: "Discussion Thread",
                            description: "This would open the full thread about caregiver burnout.",
                          });
                        }}
                      >
                        Read More
                      </Button>
                    </div>
                  </div>
                  
                  {/* Discussion 2 */}
                  <div className="border border-gray-200 rounded-md p-3">
                    <p className="font-medium text-gray-900">Recommended mobility aids for seniors?</p>
                    <p className="text-sm text-gray-500">Started by James T. • 8 replies</p>
                    <div className="mt-2">
                      <Button 
                        variant="link" 
                        size="sm" 
                        className="h-auto p-0 text-xs text-primary hover:text-primary-800"
                        onClick={() => {
                          toast({
                            title: "Discussion Thread",
                            description: "This would open the thread about mobility aids for seniors.",
                          });
                        }}
                      >
                        Read More
                      </Button>
                    </div>
                  </div>
                  
                  {/* Discussion 3 */}
                  <div className="border border-gray-200 rounded-md p-3">
                    <p className="font-medium text-gray-900">How do you find time for yourself?</p>
                    <p className="text-sm text-gray-500">Started by You • 5 replies</p>
                    <div className="mt-2">
                      <Button 
                        variant="link" 
                        size="sm" 
                        className="h-auto p-0 text-xs text-primary hover:text-primary-800"
                        onClick={() => {
                          toast({
                            title: "Your Discussion",
                            description: "This would open your discussion about finding personal time.",
                          });
                        }}
                      >
                        Read More
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="mt-6 flex justify-center">
              <Button
                onClick={() => {
                  toast({
                    title: "New Discussion",
                    description: "This would open a form to create a new discussion thread.",
                  });
                }}
              >
                Start New Discussion
              </Button>
            </div>
          </CardContent>
        </Card>
      </main>
      
      {/* Care Task Modal */}
      <CareTaskModalDev 
        isOpen={careTaskModalOpen} 
        onClose={() => setCareTaskModalOpen(false)}
        onAddTask={(task) => setNewTask(task)}
      />
    </div>
  );
};

export default DashboardDev;