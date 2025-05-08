import React from "react";
import DailyCareTasks from "@/components/DailyCareTasks";
import { useAuth } from "@/context/AuthContext";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { logoutUser } from "@/lib/auth";
import { useToast } from "@/hooks/use-toast";

const DashboardSimple = () => {
  const { currentUser } = useAuth();
  const { toast } = useToast();
  const [, navigate] = useLocation();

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

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Simple Header */}
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-semibold text-primary">With Love</h1>
          <Button onClick={handleLogout}>Sign Out</Button>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 py-8">
        <h2 className="text-2xl font-bold mb-6">Caregiver Dashboard</h2>
        
        <div className="grid grid-cols-1 gap-8">
          {/* Daily Care Tasks Section */}
          <div>
            <DailyCareTasks />
          </div>
        </div>
      </main>
    </div>
  );
};

export default DashboardSimple;