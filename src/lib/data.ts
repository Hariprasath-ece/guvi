export type Review = {
  reviewer: string;
  rating: number;
  comment: string;
};

export type Tutor = {
  id: string;
  name: string;
  imageId: string;
  subjects: string[];
  availability: ('Weekdays' | 'Weekends')[];
  rating: number;
  reviews: Review[];
  qualifications: string[];
  experience: string;
  hourlyRate: number;
};

export const tutors: Tutor[] = [
  {
    id: '1',
    name: 'Dr. Eleanor Vance',
    imageId: 'tutor-1',
    subjects: ['Physics', 'Quantum Mechanics', 'Astrophysics'],
    availability: ['Weekdays'],
    rating: 4.9,
    reviews: [
      {
        reviewer: 'Alex Johnson',
        rating: 5,
        comment: 'Dr. Vance explains complex topics in a very understandable way. Highly recommended!',
      },
      {
        reviewer: 'Sam Lee',
        rating: 5,
        comment: 'Absolutely fantastic tutor. My grades have improved significantly.',
      },
    ],
    qualifications: ['PhD in Physics from MIT', '10+ years of university-level teaching'],
    experience: 'Specializes in preparing students for advanced placement (AP) exams and university entrance tests. Known for her engaging and patient teaching style.',
    hourlyRate: 75,
  },
  {
    id: '2',
    name: 'Marcus Holloway',
    imageId: 'tutor-2',
    subjects: ['Computer Science', 'Python', 'JavaScript', 'Data Structures'],
    availability: ['Weekdays', 'Weekends'],
    rating: 4.8,
    reviews: [
      {
        reviewer: 'Casey Smith',
        rating: 5,
        comment: 'Marcus is a coding wizard. He helped me ace my data structures class.',
      },
      {
        reviewer: 'Jordan Miller',
        rating: 4,
        comment: 'Great at explaining algorithms. Sometimes scheduling can be tough, but worth it.',
      },
    ],
    qualifications: ['B.S. in Computer Science from Stanford', 'Lead Software Engineer at a tech startup'],
    experience: 'Focuses on practical, project-based learning to build real-world skills. Mentored over 50 students in coding bootcamps.',
    hourlyRate: 60,
  },
  {
    id: '3',
    name: 'Sofia Reyes',
    imageId: 'tutor-3',
    subjects: ['English Literature', 'Creative Writing', 'History'],
    availability: ['Weekends'],
    rating: 4.7,
    reviews: [
      {
        reviewer: 'Emily White',
        rating: 5,
        comment: 'Sofia is an inspiring writing coach. My college essays are so much better now.',
      },
      {
        reviewer: 'Michael Brown',
        rating: 4.5,
        comment: 'Very knowledgeable about literature. Her passion is contagious.',
      },
    ],
    qualifications: ['M.A. in English Literature from Oxford', 'Published author'],
    experience: 'Expert in literary analysis and essay writing. Helps students find their unique voice and craft compelling narratives.',
    hourlyRate: 50,
  },
  {
    id: '4',
    name: 'Ben Carter',
    imageId: 'tutor-4',
    subjects: ['Mathematics', 'Algebra', 'Calculus', 'Geometry'],
    availability: ['Weekdays', 'Weekends'],
    rating: 4.9,
    reviews: [
      {
        reviewer: 'Olivia Davis',
        rating: 5,
        comment: "Ben makes math fun! I finally understand calculus.",
      },
      {
        reviewer: 'William Garcia',
        rating: 5,
        comment: 'The best math tutor I have ever had. Patient and encouraging.',
      },
    ],
    qualifications: ['Certified High School Math Teacher', 'M.Ed. in Mathematics Education'],
    experience: 'Over 15 years of experience teaching math to students of all levels. Uses visual aids and real-life examples to make abstract concepts concrete.',
    hourlyRate: 55,
  },
];

export const subjects = [...new Set(tutors.flatMap((t) => t.subjects))].sort();
