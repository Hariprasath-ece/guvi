'use client';

import { useState, useTransition } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { suggestTutors } from '@/ai/flows/ai-tutor-suggestions';
import { tutors } from '@/lib/data';
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Loader2, Sparkles, UserCheck } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import Link from 'next/link';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const formSchema = z.object({
  learningNeeds: z.string().min(20, 'Please describe your learning needs in at least 20 characters.'),
  preferences: z.string().min(10, 'Please describe your preferences in at least 10 characters.'),
});

type FormValues = z.infer<typeof formSchema>;

export default function MatcherForm() {
  const [isPending, startTransition] = useTransition();
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const { toast } = useToast();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      learningNeeds: '',
      preferences: '',
    },
  });

  async function onSubmit(data: FormValues) {
    startTransition(async () => {
      try {
        const tutorQualifications = tutors.map((t) => `${t.name}: ${t.qualifications.join(', ')}`).join('\n');
        const tutorExperience = tutors.map((t) => `${t.name}: ${t.experience}`).join('\n');
        const studentReviews = tutors.map((t) => `${t.name} Reviews: ${t.reviews.map((r) => `${r.rating}/5 - "${r.comment}"`).join('; ')}`).join('\n');

        const result = await suggestTutors({
          learningNeeds: data.learningNeeds,
          preferences: data.preferences,
          tutorQualifications,
          tutorExperience,
          studentReviews,
        });

        setSuggestions(result.suggestedTutors);
      } catch (error) {
        console.error('AI matching failed:', error);
        toast({
          title: 'Error',
          description: 'Failed to get AI suggestions. Please try again.',
          variant: 'destructive',
        });
      }
    });
  }

  const suggestedTutorDetails = tutors.filter(tutor => suggestions.includes(tutor.name));

  return (
    <>
      <Card>
        <CardContent className="p-6">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="learningNeeds"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-lg">What do you want to learn?</FormLabel>
                    <FormControl>
                      <Textarea placeholder="e.g., 'I need help with calculus, specifically differentiation and integration for my upcoming exam.'" {...field} rows={5} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="preferences"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-lg">Any preferences for a tutor?</FormLabel>
                    <FormControl>
                      <Textarea placeholder="e.g., 'I prefer a tutor with a patient teaching style and real-world examples.'" {...field} rows={3} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" disabled={isPending} className="w-full" size="lg">
                {isPending ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Finding Your Match...
                  </>
                ) : (
                  <>
                    <Sparkles className="mr-2 h-4 w-4" />
                    Get Suggestions
                  </>
                )}
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>
      
      {suggestions.length > 0 && (
        <div className="mt-8">
            <h2 className="text-2xl font-bold text-center mb-6 flex items-center justify-center gap-2">
                <UserCheck className="w-7 h-7 text-primary"/>
                Recommended Tutors
            </h2>
            <div className="space-y-4">
                {suggestedTutorDetails.map(tutor => {
                    const profileImage = PlaceHolderImages.find((img) => img.id === tutor.imageId);
                    return (
                        <Link href={`/tutors/${tutor.id}`} key={tutor.id}>
                            <Card className="hover:bg-muted/50 transition-colors">
                                <CardContent className="p-4 flex items-center gap-4">
                                     <Avatar className="h-16 w-16">
                                        {profileImage && <AvatarImage src={profileImage.imageUrl} alt={tutor.name} data-ai-hint={profileImage.imageHint} />}
                                        <AvatarFallback>{tutor.name.charAt(0)}</AvatarFallback>
                                    </Avatar>
                                    <div>
                                        <h3 className="font-semibold text-lg">{tutor.name}</h3>
                                        <p className="text-sm text-muted-foreground">{tutor.subjects.join(', ')}</p>
                                    </div>
                                </CardContent>
                            </Card>
                        </Link>
                    )
                })}
            </div>
        </div>
      )}
    </>
  );
}
