import axios from 'axios';

// Simplified appointment format for the frontend
export interface EpicAppointment {
  id: string;
  type: string;
  date: string;
  time: string;
  location: string;
  notes: string;
}

// Mock appointments for development when no Epic integration is available
export const mockAppointments: EpicAppointment[] = [
  {
    id: "apt-001",
    type: "Cardiology",
    date: "2025-04-24",
    time: "10:30 AM",
    location: "NYU Langone Health, Room 410",
    notes: "Follow-up after heart medication adjustment"
  },
  {
    id: "apt-002",
    type: "Occupational Therapy",
    date: "2025-04-25",
    time: "3:00 PM",
    location: "Mount Sinai, Floor 2",
    notes: "Hand mobility exercises"
  }
];

// Format date from ISO to YYYY-MM-DD
const formatDate = (isoDate: string): string => {
  const date = new Date(isoDate);
  return date.toISOString().split('T')[0];
};

// Format time from ISO to 12-hour format
const formatTime = (isoDate: string): string => {
  const date = new Date(isoDate);
  return date.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true });
};

// Convert FHIR appointment to our simplified format
const convertFhirAppointmentToSimple = (fhirAppointment: any): EpicAppointment => {
  // Extract appointment type from the serviceCategory or appointmentType
  let type = 'Medical Appointment';
  if (fhirAppointment.serviceCategory?.[0]?.coding?.[0]?.display) {
    type = fhirAppointment.serviceCategory[0].coding[0].display;
  } else if (fhirAppointment.appointmentType?.coding?.[0]?.display) {
    type = fhirAppointment.appointmentType.coding[0].display;
  }

  // Extract location from participant
  let location = 'Not specified';
  const locationParticipant = fhirAppointment.participant?.find(
    (p: any) => p.actor?.reference?.startsWith('Location/')
  );
  if (locationParticipant?.actor?.display) {
    location = locationParticipant.actor.display;
  }

  return {
    id: fhirAppointment.id || 'unknown-id',
    type,
    date: formatDate(fhirAppointment.start),
    time: formatTime(fhirAppointment.start),
    location,
    notes: fhirAppointment.comment || fhirAppointment.description || ''
  };
};

// API Functions
export const useEpicFhir = () => {
  const baseUrl = '/api/epic-fhir';
  
  const login = async () => {
    try {
      const response = await axios.get(`${baseUrl}/login`);
      return response.data;
    } catch (error) {
      console.error("Error during Epic FHIR login:", error);
      throw error;
    }
  };

  const checkAuth = async () => {
    try {
      const response = await axios.get(`${baseUrl}/check-auth`);
      return response.data;
    } catch (error) {
      console.error("Error checking Epic FHIR auth status:", error);
      return { isAuthenticated: false };
    }
  };

  const getAppointments = async (): Promise<EpicAppointment[]> => {
    try {
      const response = await axios.get(`${baseUrl}/appointments`);
      
      if (response.data.success && response.data.data) {
        // Check if we have bundle entries
        if (response.data.data.entry && Array.isArray(response.data.data.entry)) {
          // Map FHIR appointments to our simplified format
          return response.data.data.entry.map((entry: any) => 
            convertFhirAppointmentToSimple(entry.resource)
          );
        }
      }
      
      // If something goes wrong or the format is unexpected, return empty array
      console.warn("No appointments found or unexpected format from Epic FHIR API");
      return [];
    } catch (error) {
      console.error("Error fetching Epic FHIR appointments:", error);
      
      // If unauthorized, we could trigger a login
      if (axios.isAxiosError(error) && error.response?.status === 401) {
        console.log("Authentication required for Epic FHIR API. Redirecting to login...");
        // You could handle this by redirecting to login or showing a notification
      }
      
      // Return empty array on error
      return [];
    }
  };

  const getAppointmentById = async (appointmentId: string): Promise<EpicAppointment | null> => {
    try {
      const response = await axios.get(`${baseUrl}/appointment/${appointmentId}`);
      
      if (response.data.success && response.data.data) {
        return convertFhirAppointmentToSimple(response.data.data);
      }
      
      return null;
    } catch (error) {
      console.error(`Error fetching Epic FHIR appointment ${appointmentId}:`, error);
      return null;
    }
  };

  const logout = async () => {
    try {
      const response = await axios.get(`${baseUrl}/logout`);
      return response.data;
    } catch (error) {
      console.error("Error during Epic FHIR logout:", error);
      throw error;
    }
  };

  return {
    login,
    checkAuth,
    getAppointments,
    getAppointmentById,
    logout
  };
};

export default useEpicFhir;