import { useState } from "react";
import {
  BellIcon,
  CalendarIcon,
  PlusIcon,
  BarChart3Icon,
  BookOpenIcon
} from "lucide-react";
import { 
  Card, 
  CardContent, 
  CardHeader, 
  CardTitle 
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Progress } from "@/components/ui/progress";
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

const Dashboard = () => {
  const { currentUser } = useAuth();
  const { toast } = useToast();
  const [, navigate] = useLocation();
  const [userMenuOpen, setUserMenuOpen] = useState(false);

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

  // Get first name from display name
  const firstName = currentUser?.displayName?.split(' ')[0] || 'User';
  // Get initials from display name
  const initials = currentUser?.displayName
    ?.split(' ')
    .map(name => name[0])
    .join('') || 'U';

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
                  <span className="mr-2">{currentUser?.displayName}</span>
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
          <div className="mt-4 md:mt-0 flex">
            <Button>
              <PlusIcon className="mr-2 h-4 w-4" />
              Add Care Task
            </Button>
          </div>
        </div>
        
        {/* Dashboard Grid */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {/* Today's Schedule */}
          <Card>
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg font-medium">Today's Schedule</CardTitle>
                <span className="text-sm text-gray-500">{today}</span>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {/* Task 1 */}
                <div className="bg-gray-50 p-3 rounded-md">
                  <div className="flex items-start">
                    <Checkbox id="task1" className="mt-1" />
                    <div className="ml-3">
                      <label htmlFor="task1" className="text-sm font-medium text-gray-900">Medication - Morning</label>
                      <p className="text-xs text-gray-500">8:00 AM</p>
                    </div>
                  </div>
                </div>
                
                {/* Task 2 */}
                <div className="bg-gray-50 p-3 rounded-md">
                  <div className="flex items-start">
                    <Checkbox id="task2" className="mt-1" />
                    <div className="ml-3">
                      <label htmlFor="task2" className="text-sm font-medium text-gray-900">Doctor Appointment</label>
                      <p className="text-xs text-gray-500">11:30 AM - Dr. Smith</p>
                    </div>
                  </div>
                </div>
                
                {/* Task 3 */}
                <div className="bg-gray-50 p-3 rounded-md">
                  <div className="flex items-start">
                    <Checkbox id="task3" className="mt-1" />
                    <div className="ml-3">
                      <label htmlFor="task3" className="text-sm font-medium text-gray-900">Physical Therapy</label>
                      <p className="text-xs text-gray-500">3:00 PM - 30 minutes</p>
                    </div>
                  </div>
                </div>
                
                {/* Task 4 */}
                <div className="bg-gray-50 p-3 rounded-md">
                  <div className="flex items-start">
                    <Checkbox id="task4" className="mt-1" />
                    <div className="ml-3">
                      <label htmlFor="task4" className="text-sm font-medium text-gray-900">Medication - Evening</label>
                      <p className="text-xs text-gray-500">8:00 PM</p>
                    </div>
                  </div>
                </div>
              </div>
              
              <Button variant="outline" className="mt-4 w-full">
                <CalendarIcon className="mr-2 h-4 w-4" />
                View Full Schedule
              </Button>
            </CardContent>
          </Card>
          
          {/* Health Metrics */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg font-medium">Health Metrics</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {/* Blood Pressure */}
                <div>
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-medium text-gray-700">Blood Pressure</p>
                    <p className="text-sm font-medium text-primary">130/85</p>
                  </div>
                  <Progress value={75} className="h-2 mt-1" />
                </div>
                
                {/* Blood Sugar */}
                <div>
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-medium text-gray-700">Blood Sugar</p>
                    <p className="text-sm font-medium text-primary">110 mg/dL</p>
                  </div>
                  <Progress value={60} className="h-2 mt-1" />
                </div>
                
                {/* Weight */}
                <div>
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-medium text-gray-700">Weight</p>
                    <p className="text-sm font-medium text-primary">165 lbs</p>
                  </div>
                  <Progress value={90} className="h-2 mt-1" />
                </div>
                
                {/* Pain Level */}
                <div>
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-medium text-gray-700">Pain Level</p>
                    <p className="text-sm font-medium text-primary">2/10</p>
                  </div>
                  <Progress value={20} className="h-2 mt-1" />
                </div>
              </div>
              
              <Button variant="outline" className="mt-6 w-full">
                <BarChart3Icon className="mr-2 h-4 w-4" />
                Record New Metrics
              </Button>
            </CardContent>
          </Card>
          
          {/* Resources */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg font-medium">Recent Resources</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {/* Resource 1 */}
                <a href="#" className="block bg-gray-50 p-4 rounded-md hover:bg-gray-100">
                  <p className="text-sm font-medium text-primary">Caregiver Self-Care Tips</p>
                  <p className="text-xs text-gray-500 mt-1">5 min read • Mental Health</p>
                </a>
                
                {/* Resource 2 */}
                <a href="#" className="block bg-gray-50 p-4 rounded-md hover:bg-gray-100">
                  <p className="text-sm font-medium text-primary">Understanding Medicare Benefits</p>
                  <p className="text-xs text-gray-500 mt-1">7 min read • Healthcare</p>
                </a>
                
                {/* Resource 3 */}
                <a href="#" className="block bg-gray-50 p-4 rounded-md hover:bg-gray-100">
                  <p className="text-sm font-medium text-primary">Nutrition Guide for Seniors</p>
                  <p className="text-xs text-gray-500 mt-1">10 min read • Health</p>
                </a>
              </div>
              
              <Button variant="outline" className="mt-4 w-full">
                <BookOpenIcon className="mr-2 h-4 w-4" />
                Browse All Resources
              </Button>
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
                      <Button variant="link" size="sm" className="h-auto p-0 text-xs text-primary hover:text-primary-800">View Details</Button>
                      <span className="mx-2 text-gray-300">|</span>
                      <Button variant="link" size="sm" className="h-auto p-0 text-xs text-primary hover:text-primary-800">Join Event</Button>
                    </div>
                  </div>
                  
                  {/* Event 2 */}
                  <div className="border border-gray-200 rounded-md p-3">
                    <p className="font-medium text-gray-900">Caregiver Workshop: Stress Management</p>
                    <p className="text-sm text-gray-500">Mar 23, 6:00 PM - 7:00 PM</p>
                    <div className="mt-2 flex">
                      <Button variant="link" size="sm" className="h-auto p-0 text-xs text-primary hover:text-primary-800">View Details</Button>
                      <span className="mx-2 text-gray-300">|</span>
                      <Button variant="link" size="sm" className="h-auto p-0 text-xs text-primary hover:text-primary-800">Join Event</Button>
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
                      <Button variant="link" size="sm" className="h-auto p-0 text-xs text-primary hover:text-primary-800">Read More</Button>
                    </div>
                  </div>
                  
                  {/* Discussion 2 */}
                  <div className="border border-gray-200 rounded-md p-3">
                    <p className="font-medium text-gray-900">Recommended mobility aids for seniors?</p>
                    <p className="text-sm text-gray-500">Started by James T. • 8 replies</p>
                    <div className="mt-2">
                      <Button variant="link" size="sm" className="h-auto p-0 text-xs text-primary hover:text-primary-800">Read More</Button>
                    </div>
                  </div>
                  
                  {/* Discussion 3 */}
                  <div className="border border-gray-200 rounded-md p-3">
                    <p className="font-medium text-gray-900">How do you find time for yourself?</p>
                    <p className="text-sm text-gray-500">Started by You • 5 replies</p>
                    <div className="mt-2">
                      <Button variant="link" size="sm" className="h-auto p-0 text-xs text-primary hover:text-primary-800">Read More</Button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="mt-6 flex justify-center">
              <Button>
                Start New Discussion
              </Button>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
};

export default Dashboard;
