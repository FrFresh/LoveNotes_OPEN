import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { Heart, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet";
import { useAuth } from "@/context/AuthContext";
import { logoutUser } from "@/lib/auth";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";

interface NavbarProps {
  activePath?: string;
}

const Navbar = ({ activePath }: NavbarProps) => {
  const { currentUser } = useAuth();
  const [, navigate] = useLocation();
  const { toast } = useToast();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Handle scroll events to change navbar appearance
  useEffect(() => {
    const handleScroll = () => {
      const offset = window.scrollY;
      if (offset > 80) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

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

  // Helper function to check if a path is active
  const isActive = (path: string) => {
    // Remove any hash part for comparison (e.g., "/about#section1" becomes "/about")
    const currentPath = activePath?.split('#')[0];
    return currentPath === path;
  };
  
  // Helper to generate link classes based on active state
  const getLinkClass = (path: string) => {
    return cn(
      "px-3 py-2 text-sm font-medium transition-colors",
      isActive(path) 
        ? "text-primary font-semibold" 
        : "text-gray-600 hover:text-primary"
    );
  };

  // Helper to generate mobile link classes based on active state
  const getMobileLinkClass = (path: string) => {
    return cn(
      "block px-3 py-2 rounded-md text-base font-medium hover:bg-gray-100 transition-colors",
      isActive(path) 
        ? "text-primary bg-gray-50" 
        : "text-gray-600 hover:text-primary"
    );
  };

  return (
    <nav className={cn(
      "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
      scrolled ? "bg-white/95 backdrop-blur-sm shadow-sm py-3" : "bg-white py-4 shadow-sm"
    )}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link href="/" className="flex items-center">
              <Heart className="h-8 w-8 mr-2 text-primary" />
              <span className="font-semibold text-xl text-primary">WithLove</span>
            </Link>
          </div>
          
          {/* Desktop Navigation */}
          <div className="hidden md:flex md:items-center md:space-x-6">
            <Link href="/" className={getLinkClass("/")}>
              Home
            </Link>
            <Link href="/features" className={getLinkClass("/features")}>
              Features
            </Link>
            <Link href="/how-it-works" className={getLinkClass("/how-it-works")}>
              How It Works
            </Link>
            <Link href="/about" className={getLinkClass("/about")}>
              About
            </Link>
            <Link href="/testimonials" className={getLinkClass("/testimonials")}>
              Testimonials
            </Link>
            
            {currentUser && (
              <Link href="/dashboard" className={getLinkClass("/dashboard")}>
                Dashboard
              </Link>
            )}
            
            <div className="flex items-center space-x-4 ml-2">
              {currentUser ? (
                <Button variant="outline" onClick={handleLogout}>Log out</Button>
              ) : (
                <>
                  <Link href="/login" className={cn(getLinkClass("/login"), "text-primary")}>
                    Log in
                  </Link>
                  <Link href="/signup">
                    <Button size="sm" className="rounded-md shadow-sm hover:shadow">
                      Create Account
                    </Button>
                  </Link>
                </>
              )}
            </div>
          </div>
          
          {/* Mobile menu button */}
          <div className="flex items-center md:hidden">
            <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon">
                  {mobileMenuOpen ? (
                    <X className="h-6 w-6" />
                  ) : (
                    <Menu className="h-6 w-6" />
                  )}
                  <span className="sr-only">Toggle menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="right">
                <div className="flex items-center mt-6 mb-8">
                  <Heart className="h-6 w-6 mr-2 text-primary" />
                  <span className="font-semibold text-lg text-primary">WithLove</span>
                </div>
                <div className="space-y-4">
                  <Link 
                    href="/" 
                    className={getMobileLinkClass("/")}
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    Home
                  </Link>
                  <Link 
                    href="/features" 
                    className={getMobileLinkClass("/features")}
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    Features
                  </Link>
                  <Link 
                    href="/how-it-works" 
                    className={getMobileLinkClass("/how-it-works")}
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    How It Works
                  </Link>
                  <Link 
                    href="/about" 
                    className={getMobileLinkClass("/about")}
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    About
                  </Link>
                  <Link 
                    href="/testimonials" 
                    className={getMobileLinkClass("/testimonials")}
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    Testimonials
                  </Link>
                  
                  {currentUser && (
                    <Link 
                      href="/dashboard" 
                      className={getMobileLinkClass("/dashboard")}
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      Dashboard
                    </Link>
                  )}
                  
                  <div className="pt-4 border-t border-gray-100">
                    {currentUser ? (
                      <Button 
                        variant="default" 
                        className="w-full" 
                        onClick={() => { 
                          handleLogout(); 
                          setMobileMenuOpen(false); 
                        }}
                      >
                        Log out
                      </Button>
                    ) : (
                      <>
                        <Link 
                          href="/login" 
                          className={getMobileLinkClass("/login")}
                          onClick={() => setMobileMenuOpen(false)}
                        >
                          Log in
                        </Link>
                        <div className="mt-3" onClick={() => setMobileMenuOpen(false)}>
                          <Link href="/signup">
                            <Button className="w-full">Create Account</Button>
                          </Link>
                        </div>
                      </>
                    )}
                  </div>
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
