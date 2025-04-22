import { useState, useEffect } from 'react';
import { 
  ref, 
  push, 
  get, 
  update, 
  remove, 
  onValue, 
  off, 
  DatabaseReference, 
  DataSnapshot 
} from 'firebase/database';
import { realtimeDb } from '@/lib/firebase';
import { useAuth } from '@/context/AuthContext';
import { Appointment } from '@shared/schema';

export interface FirebaseAppointment {
  id?: string;
  uid: string;
  title: string;
  description?: string;
  location?: string;
  date: string; // ISO date string
  time: string; // Time string (e.g., "14:30")
  notes?: string; // Additional notes
  createdAt?: string;
  updatedAt?: string;
}

export interface AppointmentInput {
  title: string;
  description?: string;
  location?: string;
  date: string; // ISO date string
  time: string; // Time string
  notes?: string; // Additional notes
}

export const useAppointments = () => {
  const { currentUser } = useAuth();
  const [firebaseAppointments, setFirebaseAppointments] = useState<FirebaseAppointment[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Subscribe to appointment changes when component mounts or user changes
  useEffect(() => {
    // Ensure we have a user
    if (!currentUser) {
      setFirebaseAppointments([]);
      setLoading(false);
      return;
    }

    setLoading(true);
    setError(null);

    try {
      // Make sure realtimeDb is properly initialized
      if (!realtimeDb) {
        setError('Firebase Realtime Database is not properly initialized.');
        setLoading(false);
        return;
      }

      const appointmentsRef = ref(realtimeDb, `users/${currentUser.uid}/appointments`);
      
      // Setup real-time listener
      const unsubscribe = onValue(
        appointmentsRef,
        (snapshot: DataSnapshot) => {
          try {
            const appointmentsData = snapshot.val();
            if (appointmentsData) {
              // Convert object of objects to array of objects with id
              const appointmentsList = Object.entries(appointmentsData).map(([id, data]) => ({
                id,
                ...(data as Omit<FirebaseAppointment, 'id'>)
              }));
              
              setFirebaseAppointments(appointmentsList);
            } else {
              setFirebaseAppointments([]);
            }
            setLoading(false);
          } catch (error) {
            console.error('Error processing appointments data:', error);
            setError('Error processing appointments data. Please try again.');
            setLoading(false);
          }
        },
        (error) => {
          console.error('Error fetching appointments:', error);
          setError('Failed to load appointments. Please check your internet connection and try again.');
          setLoading(false);
        }
      );

      // Cleanup listener on unmount
      return () => {
        off(appointmentsRef);
      };
    } catch (error) {
      console.error('Firebase initialization error:', error);
      setError('Could not connect to appointment service. Please refresh the page and try again.');
      setLoading(false);
      // Return empty cleanup function
      return () => {};
    }
  }, [currentUser]);

  // Add a new appointment
  const addAppointment = async (appointmentData: AppointmentInput) => {
    if (!currentUser) {
      setError('You must be logged in to add appointments');
      return null;
    }

    // Make sure Firebase is initialized
    if (!realtimeDb) {
      setError('Could not connect to appointment service. Please refresh the page and try again.');
      return null;
    }

    try {
      // Create the appointment in Firebase first
      const appointmentsRef = ref(realtimeDb, `users/${currentUser.uid}/appointments`);
      
      // Add required fields to the appointment data
      const appointmentWithMeta = {
        ...appointmentData,
        uid: currentUser.uid,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };
      
      // Push to Firebase
      const newAppointmentRef = await push(appointmentsRef, appointmentWithMeta);
      
      if (!newAppointmentRef.key) {
        throw new Error('Failed to generate appointment ID');
      }

      // Also save to PostgreSQL for redundancy
      try {
        // Find the database user ID for the current Firebase user
        const userResponse = await fetch(`/api/users/uid/${currentUser.uid}`);
        if (userResponse.ok) {
          const user = await userResponse.json();
          
          // Create a PostgreSQL compatible appointment
          const dbAppointmentData = {
            userId: user.id,
            title: appointmentData.title,
            description: appointmentData.description || '',
            date: appointmentData.date,
            time: appointmentData.time,
            location: appointmentData.location || '',
            notes: appointmentData.notes || ''
          };
          
          // Send to API
          const dbResponse = await fetch('/api/appointments', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(dbAppointmentData)
          });
          
          if (!dbResponse.ok) {
            console.warn('Database appointment save failed, but Firebase save succeeded');
          }
        } else {
          console.warn('Could not find user in database, appointment only saved to Firebase');
        }
      } catch (dbError) {
        console.error('Error saving appointment to database:', dbError);
        // Continue even if database save fails - we already have Firebase data
      }

      return newAppointmentRef.key;
    } catch (error) {
      console.error('Error adding appointment:', error);
      setError('Failed to add appointment. Please try again.');
      return null;
    }
  };

  // Update an appointment
  const updateAppointment = async (appointmentId: string, updates: Partial<AppointmentInput>) => {
    if (!currentUser) {
      setError('You must be logged in to update appointments');
      return false;
    }

    try {
      const appointmentRef = ref(realtimeDb, `users/${currentUser.uid}/appointments/${appointmentId}`);
      
      // First get the current data
      const snapshot = await get(appointmentRef);
      if (!snapshot.exists()) {
        setError('Appointment not found');
        return false;
      }
      
      // Update with the new data
      await update(appointmentRef, {
        ...updates,
        updatedAt: new Date().toISOString()
      });

      return true;
    } catch (error) {
      console.error('Error updating appointment:', error);
      setError('Failed to update appointment. Please try again.');
      return false;
    }
  };

  // Delete an appointment
  const removeAppointment = async (appointmentId: string) => {
    if (!currentUser) {
      setError('You must be logged in to delete appointments');
      return false;
    }

    // Make sure Firebase is initialized
    if (!realtimeDb) {
      setError('Could not connect to appointment service. Please refresh the page and try again.');
      return false;
    }

    try {
      const appointmentRef = ref(realtimeDb, `users/${currentUser.uid}/appointments/${appointmentId}`);
      
      // Check if appointment exists first
      const snapshot = await get(appointmentRef);
      if (!snapshot.exists()) {
        console.warn('Attempted to delete non-existent appointment');
        // Return true anyway since the end state is what the user wanted (appointment gone)
        return true;
      }
      
      // Remove from Firebase
      await remove(appointmentRef);
      
      // Also try to remove from database
      try {
        // Find the database user ID for the current Firebase user
        const userResponse = await fetch(`/api/users/uid/${currentUser.uid}`);
        if (userResponse.ok) {
          const user = await userResponse.json();
          
          // Try to delete from database - don't wait for this to complete
          fetch(`/api/appointments/${appointmentId}`, {
            method: 'DELETE'
          }).catch(err => console.warn('Failed to delete from database, but Firebase delete succeeded:', err));
        }
      } catch (dbError) {
        console.warn('Database error during appointment deletion, but Firebase delete succeeded:', dbError);
      }
      
      return true;
    } catch (error) {
      console.error('Error removing appointment:', error);
      setError('Failed to remove appointment. Please try again.');
      return false;
    }
  };

  // Get upcoming appointments (today or later)
  const getUpcomingAppointments = () => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    return firebaseAppointments
      .filter((appointment: FirebaseAppointment) => {
        const appointmentDate = new Date(appointment.date);
        appointmentDate.setHours(0, 0, 0, 0);
        return appointmentDate >= today;
      })
      .sort((a: FirebaseAppointment, b: FirebaseAppointment) => {
        // Sort by date first
        const dateA = new Date(a.date);
        const dateB = new Date(b.date);
        const dateDiff = dateA.getTime() - dateB.getTime();
        
        // If same date, sort by time
        if (dateDiff === 0) {
          return a.time.localeCompare(b.time);
        }
        
        return dateDiff;
      });
  };

  // Format appointment date
  const formatAppointmentDate = (dateString: string) => {
    const options: Intl.DateTimeFormatOptions = { 
      weekday: 'short', 
      month: 'short', 
      day: 'numeric' 
    };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };
  
  // Format time to 12-hour format
  const formatTo12Hour = (timeString: string) => {
    if (!timeString) return '';
    
    const [hour, minute] = timeString.split(':');
    const date = new Date();
    date.setHours(parseInt(hour));
    date.setMinutes(parseInt(minute));
    return date.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit', hour12: true });
  };

  return {
    appointments: firebaseAppointments,
    upcomingAppointments: getUpcomingAppointments(),
    loading,
    error,
    addAppointment,
    updateAppointment,
    removeAppointment,
    formatAppointmentDate,
    formatTo12Hour
  };
};