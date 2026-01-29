'use client';

import { useState } from 'react';
import { Calendar } from '@/components/ui/calendar';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';

export function BookingSection({ hourlyRate }: { hourlyRate: number }) {
  const [date, setDate] = useState<Date | undefined>(new Date());
  const { toast } = useToast();

  const handleBooking = () => {
    if (date) {
      toast({
        title: 'Session Booked!',
        description: `Your session on ${date.toLocaleDateString()} has been successfully requested.`,
        variant: 'default',
      });
    } else {
      toast({
        title: 'Booking Failed',
        description: 'Please select a date for your session.',
        variant: 'destructive',
      });
    }
  };

  return (
    <Card className="sticky top-24">
      <CardHeader>
        <CardTitle className="text-center">Book a Session</CardTitle>
      </CardHeader>
      <CardContent className="flex justify-center">
        <Calendar
          mode="single"
          selected={date}
          onSelect={setDate}
          className="rounded-md"
          disabled={(date) => date < new Date(new Date().setDate(new Date().getDate() - 1))}
        />
      </CardContent>
      <CardFooter className="flex-col gap-2">
        <p className="text-lg font-semibold">
            ${hourlyRate} <span className="text-sm font-normal text-muted-foreground">/ hour</span>
        </p>
        <Button className="w-full" size="lg" onClick={handleBooking}>
          Book Now
        </Button>
      </CardFooter>
    </Card>
  );
}
