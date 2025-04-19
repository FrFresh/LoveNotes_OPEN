import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet";
import { useAuth } from "@/context/AuthContext";
import { logoutUser } from "@/lib/auth";
import { useToast } from "@/hooks/use-toast";

const Navbar = () => {
  const { currentUser } = useAuth();
  const [, navigate] = useLocation();
  const { toast } = useToast();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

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
    <nav className="bg-white shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link href="/">
              <a className="flex items-center">
                <Heart className="h-8 w-8 mr-2 text-primary" />
                <span className="font-semibold text-xl text-primary">With Love</span>
              </a>
            </Link>
          </div>
          
          {/* Desktop Navigation */}
          <div className="hidden md:flex md:items-center md:space-x-8">
            <Link href="/#features">
              <a className="text-gray-600 hover:text-primary px-3 py-2 text-sm font-medium">Features</a>
            </Link>
            <Link href="/#how-it-works">
              <a className="text-gray-600 hover:text-primary px-3 py-2 text-sm font-medium">How it Works</a>
            </Link>
            <Link href="/#about">
              <a className="text-gray-600 hover:text-primary px-3 py-2 text-sm font-medium">About</a>
            </Link>
            
            {currentUser ? (
              <>
                <Link href="/dashboard">
                  <a className="text-gray-600 hover:text-primary px-3 py-2 text-sm font-medium">Dashboard</a>
                </Link>
                <Button variant="outline" onClick={handleLogout}>Log out</Button>
              </>
            ) : (
              <>
                <Link href="/login">
                  <a className="text-gray-600 hover:text-primary px-3 py-2 text-sm font-medium">Log in</a>
                </Link>
                <Link href="/signup">
                  <a>
                    <Button>Sign up</Button>
                  </a>
                </Link>
              </>
            )}
          </div>
          
          {/* Mobile menu button */}
          <div className="flex items-center md:hidden">
            <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                  </svg>
                  <span className="sr-only">Open menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="right">
                <div className="mt-6 space-y-4">
                  <Link href="/#features">
                    <a className="block px-3 py-2 rounded-md text-base font-medium text-gray-600 hover:text-primary hover:bg-gray-100" onClick={() => setMobileMenuOpen(false)}>
                      Features
                    </a>
                  </Link>
                  <Link href="/#how-it-works">
                    <a className="block px-3 py-2 rounded-md text-base font-medium text-gray-600 hover:text-primary hover:bg-gray-100" onClick={() => setMobileMenuOpen(false)}>
                      How it Works
                    </a>
                  </Link>
                  <Link href="/#about">
                    <a className="block px-3 py-2 rounded-md text-base font-medium text-gray-600 hover:text-primary hover:bg-gray-100" onClick={() => setMobileMenuOpen(false)}>
                      About
                    </a>
                  </Link>
                  
                  {currentUser ? (
                    <>
                      <Link href="/dashboard">
                        <a className="block px-3 py-2 rounded-md text-base font-medium text-gray-600 hover:text-primary hover:bg-gray-100" onClick={() => setMobileMenuOpen(false)}>
                          Dashboard
                        </a>
                      </Link>
                      <Button variant="default" className="w-full" onClick={() => { handleLogout(); setMobileMenuOpen(false); }}>
                        Log out
                      </Button>
                    </>
                  ) : (
                    <>
                      <Link href="/login">
                        <a className="block px-3 py-2 rounded-md text-base font-medium text-gray-600 hover:text-primary hover:bg-gray-100" onClick={() => setMobileMenuOpen(false)}>
                          Log in
                        </a>
                      </Link>
                      <Link href="/signup">
                        <a className="block" onClick={() => setMobileMenuOpen(false)}>
                          <Button className="w-full">Sign up</Button>
                        </a>
                      </Link>
                    </>
                  )}
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
