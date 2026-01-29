import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { ArrowRight } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

export default function Home() {
  const heroImage = PlaceHolderImages.find((img) => img.id === 'hero-1');

  return (
    <div className="container mx-auto px-4 py-12 md:py-20">
      <div className="grid md:grid-cols-2 gap-12 items-center">
        <div className="space-y-6 text-center md:text-left">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-headline font-bold text-primary-foreground tracking-tight">
            TutorLink: Your Connection to Quality Education
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground">
            Find expert tutors in any subject, ready to help you succeed. Personalized learning, flexible scheduling.
          </p>
          <div className="flex gap-4 justify-center md:justify-start">
            <Button asChild size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90">
              <Link href="/tutors">
                Find Your Tutor <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/match">AI Matcher</Link>
            </Button>
          </div>
        </div>
        <div className="relative h-80 md:h-full w-full rounded-lg overflow-hidden shadow-2xl">
          {heroImage && (
            <Image
              src={heroImage.imageUrl}
              alt={heroImage.description}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
              priority
              data-ai-hint={heroImage.imageHint}
            />
          )}
        </div>
      </div>
    </div>
  );
}
