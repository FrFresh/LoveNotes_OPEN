import { useState, useEffect } from 'react';
import { useAuth } from '@/context/AuthContext';
import {
  UserProfile,
  getUserProfile,
  updateUserProfile
} from '@/lib/firestore';

// Hook for managing user profile
export const useUserProfile = () => {
  const { currentUser } = useAuth();
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Fetch user profile data
  const fetchProfile = async () => {
    if (!currentUser) {
      // Return placeholder data when not authenticated (for development)
      if (process.env.NODE_ENV === 'development') {
        return {
          id: 'dev-user-id',
          uid: 'dev-user-id',
          displayName: 'Caregiver User',
          email: 'caregiver@example.com',
          role: 'caregiver' as const,
          bio: 'I am a dedicated caregiver with 5 years of experience.',
          phoneNumber: '555-123-4567'
        };
      }
      return null;
    }

    try {
      const userProfile = await getUserProfile(currentUser.uid);
      return userProfile;
    } catch (error) {
      console.error('Error fetching user profile:', error);
      setError('Failed to load profile. Please try again later.');
      return null;
    }
  };

  // Load profile on component mount or when user changes
  useEffect(() => {
    const loadProfile = async () => {
      setLoading(true);
      setError(null);
      
      try {
        const profileData = await fetchProfile();
        setProfile(profileData);
      } catch (err) {
        console.error('Error in loadProfile:', err);
        setError('Failed to load profile');
      } finally {
        setLoading(false);
      }
    };

    loadProfile();
  }, [currentUser]);

  // Update user profile
  const updateProfile = async (updates: Partial<UserProfile>) => {
    if (!currentUser || !profile) {
      setError('You must be logged in to update your profile');
      return false;
    }

    try {
      const success = await updateUserProfile(currentUser.uid, updates);
      if (success) {
        setProfile(prevProfile => prevProfile ? { ...prevProfile, ...updates } : null);
      }
      return success;
    } catch (error) {
      console.error('Error updating profile:', error);
      setError('Failed to update profile. Please try again.');
      return false;
    }
  };

  return {
    profile,
    loading,
    error,
    updateProfile,
    refreshProfile: async () => {
      setLoading(true);
      const profileData = await fetchProfile();
      setProfile(profileData);
      setLoading(false);
    }
  };
};