import { useState } from 'react';
import { z } from 'zod';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Card, CardContent } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { MessageSquare, ArrowRight } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';

// Define the form schema with validation
const formSchema = z.object({
  title: z.string().min(5, 'Title must be at least 5 characters').max(100, 'Title is too long'),
  message: z.string().min(20, 'Message must be at least 20 characters').max(2000, 'Message is too long'),
  topic: z.enum(['Caregiver Burnout', 'Stress Management', 'Mobility Aids', 'Time Management']),
});

type FormValues = z.infer<typeof formSchema>;

// Sample discussion data
interface Discussion {
  id: number;
  title: string;
  snippet: string;
  replyCount: number;
  author: string;
  createdAt: string;
  topic: string;
}

export default function StartDiscussion() {
  const { currentUser } = useAuth();
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  // Sample discussions
  const [discussions, setDiscussions] = useState<Discussion[]>([
    {
      id: 1,
      title: "Tips for handling caregiver burnout?",
      snippet: "Lately I have been feeling overwhelmed with caregiving responsibilities...",
      replyCount: 7,
      author: "Maria S.",
      createdAt: "2 days ago",
      topic: "Caregiver Burnout"
    },
    {
      id: 2,
      title: "Recommended mobility aids for seniors?",
      snippet: "My mother is having trouble getting around the house. What mobility aids have worked well...",
      replyCount: 12,
      author: "David L.",
      createdAt: "1 week ago",
      topic: "Mobility Aids"
    },
    {
      id: 3,
      title: "How do you find time for yourself?",
      snippet: "Between work and caregiving, I hardly have any time for self-care. How do others manage...",
      replyCount: 15,
      author: "Jennifer R.",
      createdAt: "3 days ago",
      topic: "Time Management"
    },
    {
      id: 4,
      title: "Caregiver Workshop: Stress Management",
      snippet: "I attended a workshop on stress management techniques last weekend and wanted to share some...",
      replyCount: 5,
      author: "Michael T.",
      createdAt: "5 days ago",
      topic: "Stress Management"
    }
  ]);

  // Initialize form with react-hook-form
  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: '',
      message: '',
      topic: undefined,
    },
  });

  const onSubmit = async (data: FormValues) => {
    setIsSubmitting(true);
    
    try {
      // In a real app, this would be an API call to save the new discussion
      console.log('Submitting discussion:', data);
      
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Add the new discussion to the top of the list
      const newDiscussion: Discussion = {
        id: Date.now(),
        title: data.title,
        snippet: data.message.substring(0, 70) + '...',
        replyCount: 0,
        author: currentUser?.displayName || 'Anonymous',
        createdAt: 'Just now',
        topic: data.topic
      };
      
      setDiscussions([newDiscussion, ...discussions]);
      
      // Reset the form
      form.reset();
      
      // Show success message (in a real app, this would use a toast notification)
      alert('Discussion posted successfully!');
    } catch (error) {
      console.error('Error posting discussion:', error);
      alert('Failed to post discussion. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-12">
      {/* Page Header */}
      <div className="bg-teal-50 pt-12 pb-16 px-4">
        <div className="container mx-auto max-w-4xl">
          <h1 className="text-3xl font-bold text-teal-900 mb-3">Start a New Discussion</h1>
          <p className="text-teal-700 max-w-2xl">
            Contribute to the caregiver community by sharing your thoughts, questions, or advice.
          </p>
        </div>
      </div>
      
      {/* Form Section */}
      <div className="container mx-auto max-w-4xl px-4 -mt-8">
        <Card className="shadow-lg">
          <CardContent className="p-8">
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="title">Discussion Title</Label>
                <Input
                  id="title"
                  placeholder="Enter a clear, specific title for your discussion"
                  {...form.register('title')}
                />
                {form.formState.errors.title && (
                  <p className="text-sm text-red-500">{form.formState.errors.title.message}</p>
                )}
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="topic">Topic</Label>
                <Select 
                  onValueChange={(value) => form.setValue('topic', value as any)}
                  defaultValue={form.getValues('topic')}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select a relevant topic" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Caregiver Burnout">Caregiver Burnout</SelectItem>
                    <SelectItem value="Stress Management">Stress Management</SelectItem>
                    <SelectItem value="Mobility Aids">Mobility Aids</SelectItem>
                    <SelectItem value="Time Management">Time Management</SelectItem>
                  </SelectContent>
                </Select>
                {form.formState.errors.topic && (
                  <p className="text-sm text-red-500">{form.formState.errors.topic.message}</p>
                )}
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="message">Message or Question</Label>
                <Textarea
                  id="message"
                  rows={6}
                  placeholder="Share your question, insights, or experiences in detail..."
                  {...form.register('message')}
                />
                {form.formState.errors.message && (
                  <p className="text-sm text-red-500">{form.formState.errors.message.message}</p>
                )}
              </div>
              
              <Button 
                type="submit" 
                className="bg-teal-600 hover:bg-teal-700 text-white w-full md:w-auto"
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Posting...' : 'Post Discussion'}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
      
      {/* Current Discussions Section */}
      <div className="container mx-auto max-w-4xl px-4 mt-12">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">Current Discussions</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {discussions.map((discussion) => (
            <Card key={discussion.id} className="hover:shadow-md transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-start justify-between">
                  <div className="space-y-1">
                    <p className="text-xs text-teal-600 font-medium">{discussion.topic}</p>
                    <h3 className="font-semibold text-lg">{discussion.title}</h3>
                  </div>
                </div>
                <p className="text-gray-600 text-sm mt-2">{discussion.snippet}</p>
                <div className="flex items-center justify-between mt-4 pt-3 border-t border-gray-100">
                  <div className="flex items-center text-sm text-gray-500">
                    <MessageSquare className="h-4 w-4 mr-1" />
                    <span>{discussion.replyCount} replies</span>
                    <span className="mx-2">•</span>
                    <span>{discussion.createdAt}</span>
                  </div>
                  <Button variant="ghost" size="sm" className="text-teal-600 hover:text-teal-700">
                    Read More 
                    <ArrowRight className="h-4 w-4 ml-1" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}