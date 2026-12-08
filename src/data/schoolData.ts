export interface ProgramItem {
  id: 'playgroup' | 'nursery' | 'lkg' | 'ukg';
  name: string;
  fullName: string;
  ageGroup: string;
  duration: string;
  ratio: string;
  image: string;
  alt: string;
  summary: string;
  highlights: string[];
  dailyFocus: string[];
}

export interface WhyPillar {
  id: string;
  title: string;
  shortDesc: string;
  detailedDesc: string;
  metric: string;
  iconName: 'heart' | 'shield' | 'sparkles' | 'book' | 'users';
}

export interface CollagePhoto {
  id: string;
  title: string;
  tag: string;
  caption: string;
  image: string;
  spanClass?: string;
}

export interface TestimonialItem {
  id: string;
  parentName: string;
  childProgram: string;
  quote: string;
  rating: number;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const SCHOOL_INFO = {
  name: 'Little Star Pre-Primary School',
  shortName: 'Little Star',
  trustName: 'Madhvaraje Multipurpose Social Educational Institute',
  tagline: 'Learning Today, Leading Tomorrow',
  address: 'Lane No. 4, Shreenath Sundarban, Phursungi, Tal-Haveli, Dist-Pune - 412308',
  shortAddress: 'Lane No. 4, Shreenath Sundarban, Phursungi, Pune 412308',
  principalName: 'Radha Nimbalkar (Principal)',
  principalPhoneDisplay: '+91 89751 24779',
  principalPhoneRaw: '8975124779',
  coordinatorName: 'Ashleesha Mam',
  coordinatorPhoneDisplay: '+91 76204 72577',
  coordinatorPhoneRaw: '7620472577',
  timings: 'Monday – Saturday · 8:30 AM – 1:30 PM',
  instagramHandle: '@littlestarpreschool_2022',
  instagramUrl: 'https://www.instagram.com/littlestarpreschool_2022',
  youtubeChannelId: 'UCXSO38VEbhxcR9jeD4bfnRw',
  youtubeUrl: 'https://www.youtube.com/channel/UCXSO38VEbhxcR9jeD4bfnRw',
  googleShareUrl: 'https://share.google/xYNRegK9ctbJJOany',
  logo: './assets/aistudio/preschool_logo_13eea3c6.jpeg',
  mainHeroImage: './assets/aistudio/main_07ed3a4e.jpg',
};

export const PROGRAMS: ProgramItem[] = [
  {
    id: 'playgroup',
    name: 'Playgroup',
    fullName: 'Playgroup Program',
    ageGroup: '1.8 – 2.5 Years',
    duration: '2.5 Hours / Day',
    ratio: '1 : 8 Teacher Ratio',
    image: './assets/aistudio/unnamed__9__8fed5e60.jpg',
    alt: 'Playgroup children celebrating outdoor Green Day together at Little Star',
    summary:
      'A gentle first step away from home filled with sensory discovery, rhymes, colorful tactile toys, and warm social bonding.',
    highlights: [
      'Sensory play & fine motor coordination',
      'Action songs, rhythm & early vocabulary',
      'Gentle social settling & sharing habits',
      'Safe supervised indoor & outdoor play',
    ],
    dailyFocus: [
      'Welcome circle & free exploration',
      'Clay, sand & color recognition games',
      'Storytime with picture flashcards',
      'Music, movement & outdoor cheer',
    ],
  },
  {
    id: 'nursery',
    name: 'Nursery',
    fullName: 'Nursery Program',
    ageGroup: '2.5 – 3.5 Years',
    duration: '3 Hours / Day',
    ratio: '1 : 10 Teacher Ratio',
    image: './assets/aistudio/unnamed__1__154986a6.jpg',
    alt: 'Nursery students dressed in traditional Marathi attire celebrating Savitribai Phule Jayanti',
    summary:
      'Igniting curiosity through structured play, pre-writing strokes, phonetic sounds, creative crafts, and joyful cultural stories.',
    highlights: [
      'Alphabet phonics & oral number concepts',
      'Creative drawing, tearing & origami art',
      'Theme-based days (Green Day, Yoga Day)',
      'Conversational English & confidence building',
    ],
    dailyFocus: [
      'Morning assembly & mindful yoga',
      'Hands-on Montessori & puzzle corners',
      'Phonics sounds & pre-writing patterns',
      'Group storytelling & festive crafts',
    ],
  },
  {
    id: 'lkg',
    name: 'LKG',
    fullName: 'Lower Kindergarten (LKG)',
    ageGroup: '3.5 – 4.5 Years',
    duration: '3.5 Hours / Day',
    ratio: '1 : 12 Teacher Ratio',
    image: './assets/aistudio/unnamed__6__3a0cb635.jpg',
    alt: 'LKG children participating in a colorful cultural classroom celebration',
    summary:
      'Building strong foundational literacy, number sense, environmental awareness, and expressive speaking through engaging activities.',
    highlights: [
      'Two-letter & three-letter phonetic reading',
      'Number recognition, counting & shapes',
      'General knowledge & nature discovery',
      'Stage participation & show-and-tell',
    ],
    dailyFocus: [
      'Interactive phonics & sight words',
      'Hands-on math beads & sorting trays',
      'Show-and-tell expression time',
      'Outdoor games & teamwork activities',
    ],
  },
  {
    id: 'ukg',
    name: 'UKG',
    fullName: 'Upper Kindergarten (UKG)',
    ageGroup: '4.5 – 5.5 Years',
    duration: '3.5 Hours / Day',
    ratio: '1 : 12 Teacher Ratio',
    image: './assets/aistudio/unnamed_63fe5253.jpg',
    alt: 'UKG students in graduation gowns holding certificates at Little Star Open Day',
    summary:
      'Comprehensive readiness for Grade 1 with fluent reading, neat cursive/print writing, mental arithmetic, and proud graduation.',
    highlights: [
      'Sentence formation & reading fluency',
      'Addition, subtraction & logical puzzles',
      'Science curiosity & Pune heritage trips',
      'Annual Graduation & Open Day showcase',
    ],
    dailyFocus: [
      'Guided reading & creative journaling',
      'Early arithmetic & logic challenges',
      'Environmental projects & group quizzes',
      'Public speaking & graduation prep',
    ],
  },
];

export const WHY_PILLARS: WhyPillar[] = [
  {
    id: 'child-first',
    title: 'Child-First Care',
    shortDesc: 'Warm, patient teachers who know every child personally.',
    detailedDesc:
      'Guided by Principal Radha Nimbalkar and dedicated teachers like Ashleesha Mam, every child learns at their own joyful pace in a nurturing home-like environment.',
    metric: '1:10 Care Ratio',
    iconName: 'heart',
  },
  {
    id: 'play-learning',
    title: 'Activity-Based Learning',
    shortDesc: 'Hands-on Montessori tools, rhymes, yoga, and creative art.',
    detailedDesc:
      'Instead of rote memorization, children grasp phonics, numbers, and shapes through tactile blocks, music, yoga sessions, outdoor nature days, and guided craft activities.',
    metric: 'Play + Phonics',
    iconName: 'book',
  },
  {
    id: 'safe-campus',
    title: 'Safe Phursungi Campus',
    shortDesc: 'Secure gated classrooms in Shreenath Sundarban, Lane No. 4.',
    detailedDesc:
      'Located inside a quiet residential neighborhood in Phursungi, our ground-level classrooms feature child-safe furniture, attentive staff supervision from drop-off to pick-up, and clean hygienic facilities.',
    metric: '100% Supervised',
    iconName: 'shield',
  },
  {
    id: 'cultural-roots',
    title: 'Culture & Field Trips',
    shortDesc: 'Shiv Jayanti, Republic Day, Yoga Day & Pune heritage visits.',
    detailedDesc:
      'From celebrating Savitribai Phule Jayanti and Ram Navami to educational picnics at Pune landmarks like Shaniwar Wada and Lal Mahal, children grow rooted in values and real-world curiosity.',
    metric: '12+ Annual Events',
    iconName: 'sparkles',
  },
  {
    id: 'no-donation',
    title: 'Zero Donation Policy',
    shortDesc: 'Transparent, affordable fees with zero hidden charges.',
    detailedDesc:
      'Managed by Madhvaraje Multipurpose Social Educational Institute, Little Star proudly follows a strict No Donation admission policy so every family in Phursungi receives quality early education.',
    metric: 'No Donation',
    iconName: 'users',
  },
];

export const CREATIVE_COLLAGE_PHOTOS: CollagePhoto[] = [
  {
    id: 'c-main',
    title: 'Little Star Campus & Students',
    tag: 'Campus Life',
    caption: 'Students in uniform with Principal Radha Nimbalkar, faculty, and community guests at Phursungi.',
    image: './assets/aistudio/main_07ed3a4e.jpg',
    spanClass: 'md:col-span-6 lg:col-span-5 md:row-span-2',
  },
  {
    id: 'c-grad',
    title: 'Open Day & Graduation Ceremony',
    tag: 'Milestone',
    caption: 'Proud UKG graduates receiving certificates and scrolls with their teachers.',
    image: './assets/aistudio/unnamed_63fe5253.jpg',
    spanClass: 'md:col-span-6 lg:col-span-4',
  },
  {
    id: 'c-yoga',
    title: 'International Yoga Day & Anniversary',
    tag: 'Wellness · 21 June',
    caption: 'Morning meditation and yoga outdoors celebrating mind-body wellness.',
    image: './assets/aistudio/unnamed_f8edbdb5.png',
    spanClass: 'md:col-span-4 lg:col-span-3',
  },
  {
    id: 'c-dance',
    title: 'Republic Day Cultural Dance',
    tag: 'Stage Confidence',
    caption: 'Joyful traditional stage performance celebrating India’s spirit.',
    image: './assets/aistudio/unnamed__2__8c9728de.jpg',
    spanClass: 'md:col-span-4 lg:col-span-3',
  },
  {
    id: 'c-savitri',
    title: 'Savitribai Phule Jayanti',
    tag: 'Cultural Roots',
    caption: 'Honoring Maharashtra’s pioneering educator in traditional attire.',
    image: './assets/aistudio/unnamed__1__154986a6.jpg',
    spanClass: 'md:col-span-4 lg:col-span-4',
  },
  {
    id: 'c-greenday',
    title: 'Green Day & Nature Joy',
    tag: 'Activity Day',
    caption: 'Hands-on color & environmental learning outdoors.',
    image: './assets/aistudio/unnamed__9__8fed5e60.jpg',
    spanClass: 'md:col-span-6 lg:col-span-4',
  },
  {
    id: 'c-trip1',
    title: 'Pune Heritage Field Trip',
    tag: 'Educational Excursion',
    caption: 'Exploring Pune’s iconic landmarks together with parents and teachers.',
    image: './assets/aistudio/unnamed__4__dfb4195b.jpg',
    spanClass: 'md:col-span-6 lg:col-span-4',
  },
  {
    id: 'c-shiv',
    title: 'Shiv Jayanti Celebration',
    tag: 'Values & Pride',
    caption: 'Students dressed in traditional attire honoring Chhatrapati Shivaji Maharaj.',
    image: './assets/aistudio/unnamed__10__ad924d1e.jpg',
    spanClass: 'md:col-span-4 lg:col-span-4',
  },
  {
    id: 'c-ram',
    title: 'Shri Ram Navami Celebration',
    tag: 'Festivals',
    caption: 'Storytelling and traditional dress-up day inside our classroom.',
    image: './assets/aistudio/unnamed__6__3a0cb635.jpg',
    spanClass: 'md:col-span-4 lg:col-span-3',
  },
  {
    id: 'c-trip2',
    title: 'Shaniwar Wada Excursion',
    tag: 'Field Trip',
    caption: 'Outdoor heritage learning at Pune’s historic stone gateway.',
    image: './assets/aistudio/unnamed__13__d522c8cb.jpg',
    spanClass: 'md:col-span-4 lg:col-span-3',
  },
  {
    id: 'c-flag',
    title: 'Flag Hoisting Ceremony',
    tag: 'Community Spirit',
    caption: 'Patriotic morning assembly with respected community guests.',
    image: './assets/aistudio/unnamed__11__81f2f140.jpg',
    spanClass: 'md:col-span-6 lg:col-span-3',
  },
  {
    id: 'c-community',
    title: 'Parents & Teachers Together',
    tag: 'School Family',
    caption: 'Celebrating Independence Day as one warm Phursungi community.',
    image: './assets/aistudio/unnamed__7__747b7184.jpg',
    spanClass: 'md:col-span-6 lg:col-span-3',
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 't1',
    parentName: 'Snehal & Rohan Kulkarni',
    childProgram: 'Parents of Aarav (UKG Graduate)',
    quote:
      'When Aarav joined Nursery, he was very shy around new people. Within months at Little Star, his English speaking, stage confidence, and joy for learning transformed completely. The Open Day graduation made us so proud.',
    rating: 5,
  },
  {
    id: 't2',
    parentName: 'Priya Deshmukh',
    childProgram: 'Mother of Ananya (LKG)',
    quote:
      'Finding a genuine, no-donation preschool right in Shreenath Sundarban was a blessing. Principal Radha Nimbalkar and Ashleesha Mam treat every child like their own and balance phonics with yoga and Pune field trips.',
    rating: 5,
  },
  {
    id: 't3',
    parentName: 'Amol & Kavita Jadhav',
    childProgram: 'Parents of Reyansh (Nursery)',
    quote:
      'Our son wakes up excited for school every single morning. From Green Day to Savitribai Phule Jayanti, the personal attention and warm values taught by the staff give us complete peace of mind.',
    rating: 5,
  },
  {
    id: 't4',
    parentName: 'Meenakshi Pawar',
    childProgram: 'Mother of Swara (Playgroup)',
    quote:
      'Swara settled into Playgroup without tears thanks to the patient teachers. The campus is clean, safe, and welcoming, and the regular parent updates make us feel part of every milestone.',
    rating: 5,
  },
];

export const ADMISSION_STEPS = [
  {
    step: '01',
    title: 'Submit Online Enquiry',
    detail: 'Share your child’s age and preferred program (Playgroup, Nursery, LKG, or UKG) in under a minute.',
  },
  {
    step: '02',
    title: 'Visit Our Phursungi Campus',
    detail: 'Tour our colorful classrooms at Lane No. 4, Shreenath Sundarban and meet Principal Radha Nimbalkar.',
  },
  {
    step: '03',
    title: 'Simple Document Submission',
    detail: 'Bring birth certificate copy, 2 passport photos, and parent ID—with zero donation charges.',
  },
  {
    step: '04',
    title: 'Welcome to Little Star',
    detail: 'Receive uniform details, school calendar, and orientation invite for a joyful start.',
  },
];

export const FAQS: FaqItem[] = [
  {
    id: 'faq1',
    question: 'What programs and age groups are offered at Little Star Pre-Primary School?',
    answer:
      'We offer four structured early childhood programs: Playgroup (1.8 to 2.5 years), Nursery (2.5 to 3.5 years), LKG / Lower Kindergarten (3.5 to 4.5 years), and UKG / Upper Kindergarten (4.5 to 5.5 years).',
  },
  {
    id: 'faq2',
    question: 'Is there any donation fee for admission?',
    answer:
      'No. Little Star Pre-Primary School strictly follows a No Donation policy. We maintain transparent, affordable annual and term fees so families in Phursungi and nearby Pune areas receive quality pre-primary education.',
  },
  {
    id: 'faq3',
    question: 'Where is the school located and what are the school timings?',
    answer:
      'Our campus is located at Lane No. 4, Shreenath Sundarban, Phursungi, Tal-Haveli, Dist-Pune - 412308. School hours run Monday to Saturday between 8:30 AM and 1:30 PM, with program-specific morning batches.',
  },
  {
    id: 'faq4',
    question: 'Who should parents contact for admission queries or a campus tour?',
    answer:
      'You can call Principal Radha Nimbalkar at +91 89751 24779 or Ashleesha Mam at +91 76204 72577, submit the Admissions Open enquiry form at the top of this page, or visit us directly in Shreenath Sundarban.',
  },
  {
    id: 'faq5',
    question: 'What activities besides academics do children participate in?',
    answer:
      'Alongside phonics, pre-math, and writing readiness, students enjoy International Yoga Day, Green Day, cultural stage performances, traditional festival celebrations, art & craft, and supervised heritage field trips in Pune.',
  },
];
