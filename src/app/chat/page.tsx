import ChatInterface from '@/components/chat-interface';
import { MessageSquare } from 'lucide-react';

export default function ChatPage() {
  return (
    <div className="container mx-auto px-4 py-8 h-[calc(100vh-8rem)] flex flex-col">
      <div className="text-center space-y-4 mb-8">
        <div className="inline-block bg-primary/10 p-3 rounded-full">
            <MessageSquare className="w-8 h-8 text-primary"/>
        </div>
        <h1 className="text-4xl font-bold font-headline">Tutor Chatbot</h1>
        <p className="text-muted-foreground text-lg">
          Chat with our AI tutor. Start by telling it which subject you'd like to discuss.
        </p>
      </div>

      <ChatInterface />
    </div>
  );
}
