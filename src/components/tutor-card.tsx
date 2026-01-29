import Link from 'next/link';
import Image from 'next/image';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { StarRating } from '@/components/star-rating';
import type { Tutor } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { ArrowRight } from 'lucide-react';

interface TutorCardProps {
  tutor: Tutor;
}

export function TutorCard({ tutor }: TutorCardProps) {
  const profileImage = PlaceHolderImages.find((img) => img.id === tutor.imageId);

  return (
    <Card className="flex flex-col h-full overflow-hidden transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
      <CardHeader className="flex-row gap-4 items-center">
        <Avatar className="h-16 w-16">
          {profileImage && <AvatarImage src={profileImage.imageUrl} alt={tutor.name} data-ai-hint={profileImage.imageHint}/>}
          <AvatarFallback>{tutor.name.charAt(0)}</AvatarFallback>
        </Avatar>
        <div>
          <CardTitle className="text-lg font-bold">{tutor.name}</CardTitle>
          <div className="flex items-center gap-2 mt-1">
            <StarRating rating={tutor.rating} />
            <span className="text-xs text-muted-foreground">{tutor.rating.toFixed(1)}</span>
          </div>
        </div>
      </CardHeader>
      <CardContent className="flex-grow">
        <div className="flex flex-wrap gap-2">
          {tutor.subjects.slice(0, 3).map((subject) => (
            <Badge key={subject} variant="secondary" className="font-normal">
              {subject}
            </Badge>
          ))}
          {tutor.subjects.length > 3 && (
            <Badge variant="secondary" className="font-normal">
              +{tutor.subjects.length - 3} more
            </Badge>
          )}
        </div>
        <p className="text-sm text-muted-foreground mt-4">
          <span className="font-semibold text-foreground">${tutor.hourlyRate}</span> / hour
        </p>
      </CardContent>
      <CardFooter>
        <Button asChild className="w-full">
          <Link href={`/tutors/${tutor.id}`}>
            View Profile <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
