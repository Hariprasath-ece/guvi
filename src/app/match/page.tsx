import MatcherForm from '@/components/matcher-form';
import { Bot } from 'lucide-react';

export default function MatchPage() {
  return (
    <div className="container mx-auto px-4 py-8 max-w-3xl">
      <div className="text-center space-y-4 mb-8">
        <div className="inline-block bg-primary/10 p-3 rounded-full">
            <Bot className="w-8 h-8 text-primary"/>
        </div>
        <h1 className="text-4xl font-bold font-headline">AI-Powered Tutor Matching</h1>
        <p className="text-muted-foreground text-lg">
          Describe your learning needs and preferences, and our AI will suggest the best tutors for you.
        </p>
      </div>

      <MatcherForm />
    </div>
  );
}
