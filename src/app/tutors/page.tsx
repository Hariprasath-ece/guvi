'use client';

import { useState, useMemo } from 'react';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { TutorCard } from '@/components/tutor-card';
import { tutors, subjects } from '@/lib/data';

export default function TutorsPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSubject, setSelectedSubject] = useState('all');
  const [selectedAvailability, setSelectedAvailability] = useState('all');

  const filteredTutors = useMemo(() => {
    return tutors.filter((tutor) => {
      const matchesSearch = tutor.name.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesSubject = selectedSubject === 'all' || tutor.subjects.includes(selectedSubject);
      const matchesAvailability =
        selectedAvailability === 'all' || tutor.availability.includes(selectedAvailability as 'Weekdays' | 'Weekends');
      return matchesSearch && matchesSubject && matchesAvailability;
    });
  }, [searchTerm, selectedSubject, selectedAvailability]);

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="space-y-4 mb-8 text-center">
        <h1 className="text-4xl font-bold font-headline">Find Your Perfect Tutor</h1>
        <p className="text-muted-foreground text-lg">Search, filter, and connect with the best tutors.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8 p-6 bg-card rounded-lg shadow-sm">
        <Input
          placeholder="Search by name..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="md:col-span-1"
        />
        <Select value={selectedSubject} onValueChange={setSelectedSubject}>
          <SelectTrigger>
            <SelectValue placeholder="Filter by subject" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Subjects</SelectItem>
            {subjects.map((subject) => (
              <SelectItem key={subject} value={subject}>
                {subject}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select value={selectedAvailability} onValueChange={setSelectedAvailability}>
          <SelectTrigger>
            <SelectValue placeholder="Filter by availability" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Availabilities</SelectItem>
            <SelectItem value="Weekdays">Weekdays</SelectItem>
            <SelectItem value="Weekends">Weekends</ul_change>
          </SelectContent>
        </Select>
      </div>
      
      {filteredTutors.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredTutors.map((tutor) => (
            <TutorCard key={tutor.id} tutor={tutor} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16 bg-card rounded-lg">
          <h3 className="text-2xl font-semibold">No Tutors Found</h3>
          <p className="text-muted-foreground mt-2">Try adjusting your search filters.</p>
        </div>
      )}
    </div>
  );
}
