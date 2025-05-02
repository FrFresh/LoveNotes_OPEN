import React, { useState } from 'react';
import { useLocation } from 'wouter';
import { z } from 'zod';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { createUserWithEmailAndPassword, updateProfile } from 'firebase/auth';
import { auth } from '@/lib/firebase';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { Heart } from 'lucide-react';
import { Link } from 'wouter';
import MotionWrapper, { MotionItem } from '@/components/ui/motion-wrapper';

// Form validation schema
const signupSchema = z.object({
  fullName: z.string().min(2, { message: 'Name must be at least 2 characters' }),
  email: z.string().email({ message: 'Please enter a valid email address' }),
  password: z.string().min(6, { message: 'Password must be at least 6 characters' }),
  role: z.enum(['Family Member', 'Professional Caregiver', 'Medical Professional'], {
    required_error: 'Please select your role',
  }),
  conditions: z.string().optional(),
});

type SignupFormValues = z.infer<typeof signupSchema>;

const SignupNew = () => {
  const [, navigate] = useLocation();
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SignupFormValues>({
    resolver: zodResolver(signupSchema),
    defaultValues: {
      fullName: '',
      email: '',
      password: '',
      conditions: '',
    },
  });

  const onSubmit = async (data: SignupFormValues) => {
    setLoading(true);
    try {
      // Create user in Firebase
      const userCredential = await createUserWithEmailAndPassword(auth, data.email, data.password);
      
      // Update profile with display name
      if (userCredential.user) {
        await updateProfile(userCredential.user, {
          displayName: data.fullName
        });
        
        // Save additional user data to PostgreSQL/Firebase
        try {
          await fetch('/api/users', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              uid: userCredential.user.uid,
              email: userCredential.user.email || '',
              fullName: data.fullName,
              role: data.role.toLowerCase().replace(' ', '-'),
              conditions: data.conditions,
            })
          });
        } catch (dbError) {
          console.error('Failed to save extended user data:', dbError);
          // Continue signup even if extended data save fails
        }
      }
      
      toast({
        title: 'Account created!',
        description: 'Your account has been successfully created.',
      });
      navigate('/onboarding');
    } catch (error: any) {
      toast({
        title: 'Signup failed',
        description: error.message || 'Failed to create account. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm py-4 px-6">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <Link href="/">
            <div className="flex items-center cursor-pointer">
              <Heart className="text-brand h-6 w-6 mr-2" />
              <span className="text-xl font-montserrat font-bold text-gray-800">WithLove</span>
            </div>
          </Link>
          <Link href="/login">
            <Button variant="outline" className="border-brand text-brand">
              Log In
            </Button>
          </Link>
        </div>
      </header>

      {/* Main Content */}
      <section className="min-h-[calc(100vh-68px)] flex items-center justify-center px-6 py-12">
        <MotionWrapper 
          variant="fade" 
          className="max-w-xl w-full space-y-8 bg-white p-8 md:p-10 rounded-lg shadow-md"
        >
          <div className="text-center">
            <h2 className="text-3xl font-semibold text-gray-900 font-montserrat">Create Your Account</h2>
            <p className="mt-2 text-gray-600">Join the WithLove community and start coordinating care</p>
          </div>

          <form className="space-y-6" onSubmit={handleSubmit(onSubmit)}>
            {/* Basic Info */}
            <div>
              <Label htmlFor="fullName" className="block text-sm font-medium text-gray-700">
                Full Name
              </Label>
              <Input
                id="fullName"
                type="text"
                {...register('fullName')}
                className="mt-1 w-full rounded-md border-gray-300 shadow-sm focus:border-brand focus:ring-brand"
              />
              {errors.fullName && <p className="mt-1 text-sm text-red-600">{errors.fullName.message}</p>}
            </div>

            <div>
              <Label htmlFor="email" className="block text-sm font-medium text-gray-700">
                Email Address
              </Label>
              <Input
                id="email"
                type="email"
                {...register('email')}
                className="mt-1 w-full rounded-md border-gray-300 shadow-sm focus:border-brand focus:ring-brand"
              />
              {errors.email && <p className="mt-1 text-sm text-red-600">{errors.email.message}</p>}
            </div>

            <div>
              <Label htmlFor="password" className="block text-sm font-medium text-gray-700">
                Password
              </Label>
              <Input
                id="password"
                type="password"
                {...register('password')}
                className="mt-1 w-full rounded-md border-gray-300 shadow-sm focus:border-brand focus:ring-brand"
              />
              {errors.password && <p className="mt-1 text-sm text-red-600">{errors.password.message}</p>}
            </div>

            {/* Role Selection */}
            <div>
              <p className="block text-sm font-medium text-gray-700 mb-1">I am a:</p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {['Family Member', 'Professional Caregiver', 'Medical Professional'].map((role) => (
                  <label
                    key={role}
                    className="flex items-center border border-gray-300 rounded-lg px-4 py-2 hover:border-brand cursor-pointer"
                  >
                    <input
                      type="radio"
                      value={role}
                      {...register('role')}
                      className="mr-2"
                    />
                    {role}
                  </label>
                ))}
              </div>
              {errors.role && <p className="mt-1 text-sm text-red-600">{errors.role.message}</p>}
            </div>

            {/* Condition Input */}
            <div>
              <Label htmlFor="conditions" className="block text-sm font-medium text-gray-700">
                What conditions or diagnoses is your loved one managing?
              </Label>
              <Textarea
                id="conditions"
                {...register('conditions')}
                rows={3}
                placeholder="e.g., Stroke recovery, Alzheimer's, mobility issues"
                className="mt-1 w-full rounded-md border-gray-300 shadow-sm focus:border-brand focus:ring-brand"
              />
            </div>

            <Button
              type="submit"
              disabled={loading}
              className="w-full py-3 px-6 bg-brand text-white rounded-md font-medium hover:bg-brand/90 transition"
            >
              {loading ? 'Creating Account...' : 'Create Account'}
            </Button>
          </form>

          <div className="text-center mt-4">
            <p className="text-sm text-gray-600">
              Already have an account?{' '}
              <Link href="/login">
                <span className="text-brand hover:text-brand/80 font-medium cursor-pointer">
                  Log in
                </span>
              </Link>
            </p>
          </div>
        </MotionWrapper>
      </section>
    </div>
  );
};

export default SignupNew;