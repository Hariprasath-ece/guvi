'use client';

import { useState, useTransition, useRef, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import * as z from 'zod';
import { chatWithSubjectTutor } from '@/ai/flows/subject-chat-flow';
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Loader2, Send, User, Bot } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { zodResolver } from '@hookform/resolvers/zod';
import { ScrollArea } from './ui/scroll-area';
import { Avatar, AvatarFallback } from './ui/avatar';
import { cn } from '@/lib/utils';

const formSchema = z.object({
  message: z.string().min(1, 'Message cannot be empty.'),
});

type FormValues = z.infer<typeof formSchema>;

type Message = {
    role: 'user' | 'model';
    content: string;
};

const STOP_WORDS = ['STOP', 'END', 'EXIT', 'CHANGE SUBJECT'];

export default function ChatInterface() {
  const [isPending, startTransition] = useTransition();
  const { toast } = useToast();
  const [messages, setMessages] = useState<Message[]>([]);
  const [subject, setSubject] = useState<string | null>(null);
  const viewportRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom
  useEffect(() => {
    if (viewportRef.current) {
        viewportRef.current.scrollTop = viewportRef.current.scrollHeight;
    }
  }, [messages, isPending]);

  // Initial message from bot
  useEffect(() => {
    if (messages.length === 0 && !isPending) {
        startTransition(async () => {
            try {
                const result = await chatWithSubjectTutor({
                    subject: null,
                    history: [],
                });
                setMessages([{ role: 'model', content: result.response }]);
            } catch (error) {
                toast({
                  title: 'Error',
                  description: 'Failed to initialize chat. Please refresh the page.',
                  variant: 'destructive',
                });
            }
        });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function onSubmit(data: FormValues) {
    const userMessage: Message = { role: 'user', content: data.message };
    const currentHistory = [...messages, userMessage];
    setMessages(currentHistory);
    form.reset();

    startTransition(async () => {
      try {
        let nextSubject = subject;
        let historyForApi: Message[] = currentHistory;

        if (subject && STOP_WORDS.includes(data.message.toUpperCase().trim())) {
          nextSubject = null;
        } else if (!subject) {
          nextSubject = data.message;
        }
        
        const result = await chatWithSubjectTutor({
          subject: nextSubject,
          history: historyForApi,
        });

        setSubject(nextSubject);
        setMessages(prev => [...prev, { role: 'model', content: result.response }]);

      } catch (error) {
        console.error('AI chat failed:', error);
        toast({
          title: 'Error',
          description: 'Failed to get AI response. Please try again.',
          variant: 'destructive',
        });
        setMessages(prev => prev.slice(0, -1)); // Remove user message on failure
      }
    });
  }
  
  return (
    <div className="flex flex-col h-full border rounded-lg bg-card text-card-foreground shadow-sm">
        <ScrollArea className="flex-grow p-4" viewportRef={viewportRef}>
            <div className="space-y-6">
                {messages.map((message, index) => (
                    <div key={index} className={cn("flex items-start gap-4", message.role === 'user' ? "justify-end" : "")}>
                        {message.role === 'model' && (
                            <Avatar className="h-8 w-8 border">
                                <AvatarFallback><Bot size={20}/></AvatarFallback>
                            </Avatar>
                        )}
                        <div className={cn(
                            "max-w-[75%] rounded-lg p-3 text-sm break-words", 
                            message.role === 'user' ? 'bg-primary text-primary-foreground' : 'bg-muted'
                        )}>
                            <p style={{ whiteSpace: 'pre-wrap' }}>{message.content}</p>
                        </div>
                         {message.role === 'user' && (
                            <Avatar className="h-8 w-8 border">
                                <AvatarFallback><User size={20}/></AvatarFallback>
                            </Avatar>
                        )}
                    </div>
                ))}
                 {isPending && messages[messages.length-1]?.role === 'user' && (
                    <div className="flex items-start gap-4">
                        <Avatar className="h-8 w-8 border">
                             <AvatarFallback><Bot size={20}/></AvatarFallback>
                        </Avatar>
                        <div className="max-w-[75%] rounded-lg p-3 text-sm bg-muted flex items-center">
                            <Loader2 className="h-4 w-4 animate-spin" />
                        </div>
                    </div>
                )}
            </div>
        </ScrollArea>
        <div className="p-4 border-t">
            <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="flex items-center gap-2">
                <FormField
                    control={form.control}
                    name="message"
                    render={({ field }) => (
                    <FormItem className="flex-grow">
                        <FormControl>
                        <Input placeholder={subject ? `Ask about ${subject}...` : "Enter a subject to begin..."} {...field} disabled={isPending || messages.length === 0} autoComplete="off"/>
                        </FormControl>
                    </FormItem>
                    )}
                />
                <Button type="submit" disabled={isPending || messages.length === 0} size="icon">
                    <Send className="h-4 w-4" />
                </Button>
                </form>
            </Form>
        </div>
    </div>
  );
}
