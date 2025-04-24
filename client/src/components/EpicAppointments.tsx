import { useState, useEffect } from 'react';
import { useAuth } from '@/context/AuthContext';
import useEpicFhir, { EpicAppointment, mockAppointments } from '@/services/epicFhirService';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { CalendarIcon, Clock, MapPin, FileText, RefreshCw, LogIn } from 'lucide-react';

const AppointmentCard = ({ appointment }: { appointment: EpicAppointment }) => {
  return (
    <Card className="mb-4 shadow-sm border-gray-200 rounded-xl">
      <CardHeader className="pb-2">
        <div className="flex justify-between items-center">
          <CardTitle className="text-lg">{appointment.type}</CardTitle>
          <Badge variant="outline">{appointment.id}</Badge>
        </div>
        <CardDescription className="flex items-center mt-1">
          <CalendarIcon className="w-4 h-4 mr-1" /> {appointment.date}
          <Clock className="w-4 h-4 ml-3 mr-1" /> {appointment.time}
        </CardDescription>
      </CardHeader>
      <CardContent className="pb-3">
        <div className="flex items-start text-sm text-gray-600">
          <MapPin className="w-4 h-4 mr-2 mt-0.5 flex-shrink-0" />
          <span>{appointment.location}</span>
        </div>
        {appointment.notes && (
          <div className="flex items-start mt-2 text-sm text-gray-600">
            <FileText className="w-4 h-4 mr-2 mt-0.5 flex-shrink-0" />
            <span>{appointment.notes}</span>
          </div>
        )}
      </CardContent>
    </Card>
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

  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-semibold">Upcoming Appointments</h2>
        <div className="flex space-x-2">
          {!isAuthenticated && !useMockData ? (
            <Button onClick={handleLogin} disabled={isLoading} size="sm">
              <LogIn className="w-4 h-4 mr-2" />
              Connect to Epic
            </Button>
          ) : (
            <Button onClick={fetchAppointments} variant="outline" size="sm" disabled={isLoading}>
              <RefreshCw className={`w-4 h-4 mr-2 ${isLoading ? 'animate-spin' : ''}`} />
              Refresh
            </Button>
          )}
        </div>
      </div>

      {error && (
        <div className="bg-red-50 text-red-800 p-3 rounded-md mb-4 text-sm">
          {error}
        </div>
      )}

      {isLoading ? (
        <div className="flex justify-center p-6">
          <RefreshCw className="w-6 h-6 animate-spin text-gray-400" />
        </div>
      ) : appointments.length > 0 ? (
        <div>
          {appointments.map((appointment) => (
            <AppointmentCard key={appointment.id} appointment={appointment} />
          ))}
        </div>
      ) : (
        <Card>
          <CardContent className="pt-6 pb-6">
            <p className="text-center text-gray-500">No appointments found</p>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default EpicAppointments;