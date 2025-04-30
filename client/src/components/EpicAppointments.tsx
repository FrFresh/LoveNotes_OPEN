import { useState, useEffect } from 'react';
import { useAuth } from '@/context/AuthContext';
import useEpicFhir, { EpicAppointment, mockAppointments } from '@/services/epicFhirService';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { CalendarIcon, Clock, MapPin, FileText, RefreshCw, LogIn } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useToast } from '@/hooks/use-toast';

// Animation variants for appointment cards
const appointmentVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: (index: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: index * 0.1,
      duration: 0.5,
      type: "spring",
      stiffness: 400,
      damping: 25
    }
  }),
  exit: { 
    opacity: 0, 
    x: -20,
    transition: {
      duration: 0.3
    }
  },
  hover: {
    y: -5,
    boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)",
    transition: {
      type: "spring",
      stiffness: 400,
      damping: 10
    }
  }
};

const AppointmentCard = ({ appointment, index = 0 }: { appointment: EpicAppointment, index?: number }) => {
  return (
    <motion.div
      variants={appointmentVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
      whileHover="hover"
      custom={index}
      layout
    >
      <Card className="mb-4 shadow-sm border-gray-200 rounded-xl overflow-hidden">
        <CardHeader className="pb-2">
          <div className="flex justify-between items-center">
            <CardTitle className="text-lg">{appointment.type}</CardTitle>
            <Badge variant="outline">{appointment.id}</Badge>
          </div>
          <CardDescription className="flex items-center mt-1">
            <motion.div
              initial={{ rotate: -10, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              transition={{ delay: 0.2 + (index * 0.1) }}
            >
              <CalendarIcon className="w-4 h-4 mr-1" />
            </motion.div>
            {appointment.date}
            <motion.div
              initial={{ rotate: -10, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              transition={{ delay: 0.3 + (index * 0.1) }}
              className="ml-3"
            >
              <Clock className="w-4 h-4 mr-1" />
            </motion.div>
            {appointment.time}
          </CardDescription>
        </CardHeader>
        <CardContent className="pb-3">
          <motion.div 
            className="flex items-start text-sm text-gray-600"
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 + (index * 0.1) }}
          >
            <MapPin className="w-4 h-4 mr-2 mt-0.5 flex-shrink-0" />
            <span>{appointment.location}</span>
          </motion.div>
          {appointment.notes && (
            <motion.div 
              className="flex items-start mt-2 text-sm text-gray-600"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 + (index * 0.1) }}
            >
              <FileText className="w-4 h-4 mr-2 mt-0.5 flex-shrink-0" />
              <span>{appointment.notes}</span>
            </motion.div>
          )}
        </CardContent>
      </Card>
    </motion.div>
  );
};

const EpicAppointments = ({ useMockData = false }: { useMockData?: boolean }) => {
  const { currentUser } = useAuth();
  const epicFhir = useEpicFhir();
  const [appointments, setAppointments] = useState<EpicAppointment[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const checkAuthStatus = async () => {
    try {
      const authStatus = await epicFhir.checkAuth();
      setIsAuthenticated(authStatus.isAuthenticated);
      return authStatus.isAuthenticated;
    } catch (err) {
      setIsAuthenticated(false);
      return false;
    }
  };

  const handleLogin = async () => {
    setIsLoading(true);
    setError(null);
    try {
      await epicFhir.login();
      const isAuth = await checkAuthStatus();
      if (isAuth) {
        fetchAppointments();
      }
    } catch (err: any) {
      setError('Failed to login to Epic FHIR API: ' + (err.message || 'Unknown error'));
    } finally {
      setIsLoading(false);
    }
  };

  const fetchAppointments = async () => {
    if (useMockData) {
      setAppointments(mockAppointments);
      return;
    }

    setIsLoading(true);
    setError(null);
    try {
      const appointmentsData = await epicFhir.getAppointments();
      setAppointments(appointmentsData);
    } catch (err: any) {
      setError('Failed to fetch appointments: ' + (err.message || 'Unknown error'));
      setAppointments([]);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (!currentUser) return;

    if (useMockData) {
      setAppointments(mockAppointments);
      return;
    }

    const initializeEpicData = async () => {
      const isAuth = await checkAuthStatus();
      if (isAuth) {
        fetchAppointments();
      }
    };

    initializeEpicData();
  }, [currentUser, useMockData]);

  if (!currentUser) {
    return (
      <Card>
        <CardContent className="pt-6">
          <p className="text-center text-gray-500">Please login to view your appointments</p>
        </CardContent>
      </Card>
    );
  }

  const { toast } = useToast();

  // Show a toast when appointments are refreshed successfully
  const handleRefresh = async () => {
    await fetchAppointments();
    
    if (!error) {
      toast({
        title: "Appointments refreshed",
        description: `${appointments.length} appointments loaded`,
        variant: "default",
      });
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
    >
      <motion.div 
        className="flex justify-between items-center mb-4"
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.4 }}
      >
        <h2 className="text-xl font-semibold">Upcoming Appointments</h2>
        <motion.div 
          className="flex space-x-2"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          {!isAuthenticated && !useMockData ? (
            <Button onClick={handleLogin} disabled={isLoading} size="sm">
              <LogIn className="w-4 h-4 mr-2" />
              Connect to Epic
            </Button>
          ) : (
            <Button onClick={handleRefresh} variant="outline" size="sm" disabled={isLoading}>
              <RefreshCw className={`w-4 h-4 mr-2 ${isLoading ? 'animate-spin' : ''}`} />
              Refresh
            </Button>
          )}
        </motion.div>
      </motion.div>

      <AnimatePresence mode="wait">
        {error && (
          <motion.div 
            className="bg-red-50 text-red-800 p-3 rounded-md mb-4 text-sm"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
          >
            {error}
          </motion.div>
        )}
      </AnimatePresence>

      {isLoading ? (
        <motion.div 
          className="flex justify-center p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <RefreshCw className="w-6 h-6 animate-spin text-gray-400" />
        </motion.div>
      ) : (
        <AnimatePresence mode="wait">
          {appointments.length > 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              key="appointments-list"
            >
              {appointments.map((appointment, index) => (
                <AppointmentCard 
                  key={appointment.id} 
                  appointment={appointment}
                  index={index}
                />
              ))}
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3 }}
              key="no-appointments"
            >
              <Card>
                <CardContent className="pt-6 pb-6">
                  <p className="text-center text-gray-500">No appointments found</p>
                </CardContent>
              </Card>
            </motion.div>
          )}
        </AnimatePresence>
      )}
    </motion.div>
  );
};

export default EpicAppointments;