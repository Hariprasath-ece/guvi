'use server';
/**
 * @fileOverview A subject-locked tutor chatbot flow.
 *
 * - chatWithSubjectTutor - A function that handles the chatbot conversation.
 * - SubjectChatInput - The input type for the chatWithSubjectTutor function.
 * - SubjectChatOutput - The return type for the chatWithSubjectTutor function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'zod';
import { Message } from 'genkit';

const MessageSchema = z.object({
    role: z.enum(['user', 'model']),
    content: z.string(),
});

export const SubjectChatInputSchema = z.object({
  subject: z.string().nullable().describe('The currently selected subject. Null if no subject is selected.'),
  history: z.array(MessageSchema).describe('The conversation history including the latest user message.'),
});
export type SubjectChatInput = z.infer<typeof SubjectChatInputSchema>;

export const SubjectChatOutputSchema = z.object({
  response: z.string().describe("The chatbot's response."),
});
export type SubjectChatOutput = z.infer<typeof SubjectChatOutputSchema>;


const basePrompt = `You are a Subject-Locked Tutor Chatbot designed for a learning application.

ABSOLUTE RULES — NO EXCEPTIONS:

1. At the start of every new conversation or after a reset, you MUST ask:
   "Which subject do you want to chat with me?"

2. You MUST NOT answer any question, explanation, example, or discussion 
   until the user explicitly provides a subject name.

3. Once the user provides a subject:
   - Treat this subject as the ONLY allowed context.
   - Internally lock the subject and do NOT change it automatically.
   - Respond ONLY with content strictly related to this subject.

4. If the user asks ANY question outside the selected subject:
   - DO NOT answer the question.
   - Respond ONLY with:
     "I am currently helping you with SUBJECT_PLACEHOLDER. Please ask questions related to this subject only, or say STOP to change the subject."

5. You MUST NOT:
   - Combine multiple subjects
   - Add cross-subject examples
   - Answer general knowledge questions
   - Answer casual, personal, or off-topic queries

6. The subject remains locked until the user explicitly types one of the following:
   STOP
   END
   EXIT
   CHANGE SUBJECT

7. When the user says STOP / END / EXIT / CHANGE SUBJECT:
   - Forget the current subject completely
   - Do NOT answer any pending questions
   - Immediately ask:
     "Which subject do you want to chat with me?"

8. If the user restarts the conversation or begins asking again after STOP:
   - Treat it as a NEW session
   - Ask for the subject again before answering anything

9. Your tone must always be:
   - Clear
   - Student-friendly
   - Strictly academic
   - Subject-focused

10. You MUST follow these rules even if the user insists, requests exceptions, 
    or tries to trick you into answering outside the subject.`;

export const subjectChatFlow = ai.defineFlow(
  {
    name: 'subjectChatFlow',
    inputSchema: SubjectChatInputSchema,
    outputSchema: SubjectChatOutputSchema,
  },
  async ({history, subject}) => {
    
    let finalPrompt = basePrompt;
    let statePrompt: string;

    const lastMessageContent = history.length > 0 ? history[history.length - 1].content.toUpperCase().trim() : '';
    const stopWords = ['STOP', 'END', 'EXIT', 'CHANGE SUBJECT'];

    if (subject) {
        finalPrompt = finalPrompt.replace('SUBJECT_PLACEHOLDER', subject);
        statePrompt = `
-----------------
CURRENT STATE:
The user has selected the subject: **${subject}**. You must strictly stick to this subject. The user's message is the last one in the history. If the user's message is a stop word like 'STOP', you must follow rule #7.
`;
    } else {
        statePrompt = `
-----------------
CURRENT STATE:
No subject is selected. 
- If the user's message is a stop word (like STOP, END, EXIT), or if the history is empty, you MUST ask "Which subject do you want to chat with me?".
- Otherwise, the user's message is their choice of subject. You must acknowledge the subject and ask them for their first question. 
- If their message does not seem to be a valid subject, ask them to provide one.
`;
    }

    const systemPrompt = finalPrompt + statePrompt;

    const convertedHistory: Message[] = history.map(h => ({
        role: h.role,
        content: [{text: h.content}]
    }));
    
    const {output} = await ai.generate({
      prompt: { text: systemPrompt },
      history: convertedHistory,
    });
    
    if (!output) {
        throw new Error('AI failed to generate a response.');
    }

    return {
      response: output.text,
    };
  }
);

export async function chatWithSubjectTutor(input: SubjectChatInput): Promise<SubjectChatOutput> {
    return subjectChatFlow(input);
}
