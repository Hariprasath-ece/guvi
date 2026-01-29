'use server';
/**
 * @fileOverview An AI-powered tutor suggestion flow.
 *
 * - suggestTutors - A function that suggests suitable tutors based on student learning needs and preferences.
 * - TutorSuggestionInput - The input type for the suggestTutors function.
 * - TutorSuggestionOutput - The return type for the suggestTutors function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const TutorSuggestionInputSchema = z.object({
  learningNeeds: z.string().describe('The learning needs of the student.'),
  preferences: z.string().describe('The preferences of the student.'),
  tutorQualifications: z.string().describe('Tutor qualifications.'),
  tutorExperience: z.string().describe('Tutor experience.'),
  studentReviews: z.string().describe('Student reviews of tutors.'),
});
export type TutorSuggestionInput = z.infer<typeof TutorSuggestionInputSchema>;

const TutorSuggestionOutputSchema = z.object({
  suggestedTutors: z.array(z.string()).describe('A list of suggested tutors based on the input.'),
});
export type TutorSuggestionOutput = z.infer<typeof TutorSuggestionOutputSchema>;

export async function suggestTutors(input: TutorSuggestionInput): Promise<TutorSuggestionOutput> {
  return suggestTutorsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'tutorSuggestionPrompt',
  input: {schema: TutorSuggestionInputSchema},
  output: {schema: TutorSuggestionOutputSchema},
  prompt: `You are an AI-powered tutor suggestion tool. Based on the student's learning needs, preferences, tutor qualifications, experience and student reviews, suggest the best tutors for the student.

Learning Needs: {{{learningNeeds}}}
Preferences: {{{preferences}}}
Tutor Qualifications: {{{tutorQualifications}}}
Tutor Experience: {{{tutorExperience}}}
Student Reviews: {{{studentReviews}}}

Suggested Tutors:`, // Ensure the prompt is well-formatted and clear
});

const suggestTutorsFlow = ai.defineFlow(
  {
    name: 'suggestTutorsFlow',
    inputSchema: TutorSuggestionInputSchema,
    outputSchema: TutorSuggestionOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
