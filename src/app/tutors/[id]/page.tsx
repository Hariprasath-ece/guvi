import { notFound } from 'next/navigation';
import Image from 'next/image';
import { tutors } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { StarRating } from '@/components/star-rating';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckCircle, BookCopy, Briefcase, DollarSign, Clock } from 'lucide-react';
import { BookingSection } from '@/components/booking-section';
import { Separator } from '@/components/ui/separator';

export default function TutorProfilePage({ params }: { params: { id: string } }) {
  const tutor = tutors.find((t) => t.id === params.id);

  if (!tutor) {
    notFound();
  }

  const profileImage = PlaceHolderImages.find((img) => img.id === tutor.imageId);

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="grid lg:grid-cols-3 gap-8">
        {/* Left Column: Profile & Booking */}
        <div className="lg:col-span-2 space-y-8">
          {/* Header */}
          <Card>
            <CardContent className="p-6 flex flex-col sm:flex-row gap-6 items-start">
              <Avatar className="w-32 h-32 border-4 border-background shadow-md">
                {profileImage && <AvatarImage src={profileImage.imageUrl} alt={tutor.name} data-ai-hint={profileImage.imageHint}/>}
                <AvatarFallback className="text-4xl">{tutor.name.charAt(0)}</AvatarFallback>
              </Avatar>
              <div className="flex-grow">
                <h1 className="text-3xl font-bold font-headline">{tutor.name}</h1>
                <div className="flex items-center gap-2 mt-2">
                  <StarRating rating={tutor.rating} />
                  <span className="text-muted-foreground">
                    {tutor.rating.toFixed(1)} ({tutor.reviews.length} reviews)
                  </span>
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  {tutor.subjects.map((subject) => (
                    <Badge key={subject} variant="default" className="text-sm">
                      {subject}
                    </Badge>
                  ))}
                </div>
                 <div className="mt-4 flex flex-wrap gap-6 text-sm text-muted-foreground">
                    <div className="flex items-center gap-2">
                        <DollarSign className="w-4 h-4 text-primary"/>
                        <span className="font-semibold text-foreground">${tutor.hourlyRate} / hour</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4 text-primary"/>
                        <span>Available on {tutor.availability.join(' & ')}</span>
                    </div>
                 </div>
              </div>
            </CardContent>
          </Card>

          {/* Details */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><Briefcase className="w-6 h-6 text-primary"/> Experience</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">{tutor.experience}</p>
            </CardContent>
          </Card>

           <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><BookCopy className="w-6 h-6 text-primary"/> Qualifications</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-muted-foreground">
                {tutor.qualifications.map((q, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 mt-0.5 text-green-500 flex-shrink-0" /> 
                    <span>{q}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>

        {/* Right Column: Booking & Reviews */}
        <div className="space-y-8">
            <BookingSection hourlyRate={tutor.hourlyRate} />

            <Card>
                <CardHeader>
                    <CardTitle>Student Reviews</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6 max-h-[600px] overflow-y-auto">
                    {tutor.reviews.map((review, i) => (
                        <div key={i}>
                            <div className="flex items-start gap-4">
                                <Avatar className="h-10 w-10">
                                    <AvatarFallback>{review.reviewer.charAt(0)}</AvatarFallback>
                                </Avatar>
                                <div>
                                    <p className="font-semibold">{review.reviewer}</p>
                                    <StarRating rating={review.rating} className="my-1"/>
                                    <p className="text-sm text-muted-foreground">{review.comment}</p>
                                </div>
                            </div>
                            {i < tutor.reviews.length - 1 && <Separator className="mt-6"/>}
                        </div>
                    ))}
                </CardContent>
            </Card>
        </div>
      </div>
    </div>
  );
}
