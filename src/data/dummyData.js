import Sworkshop from '../public/Sworkshop.jpg';
import SstudentInteraction from '../public/SstudentInteraction.jpg';
import ScareerFair from '../public/ScareerFair.jpg';
import SgroupActivity from '../public/SgroupActivity.jpg';
import ScouncellingSession from '../public/ScouncellingSession.jpg';
import StechWorkshop from '../public/StechWorkshop.jpg';
import SstudyGroup from '../public/SstudyGroup.jpg';
import Ssuccess1 from '../public/Ssuccess1.jpg'
import SparentMeeting from '../public/SparentMeeting.jpg';
import vpresidentYTL from '../public/vpresidentYTL.jpg';
import SWtreasurerYTL from '../public/SWtreasurerYTL.jpg';
import SWsecrataryYTL from '../public/SWsecrataryYTL.jpg';
import presidentSWytl from '../public/presidentSWytl.jpg';
import SewaTeamMeeting from '../public/SewaTeamMeeting.jpg';
import meetWmp from '../public/meetWmp.jpg';
import eduConference from '../public/eduConference.jpg';
import swTeamInteraction from '../public/swTeamInteraction.jpg';
import swd2dCamp from '../public/swd2dCamp.jpg';
import teamsewa from '../public/teamsewa.jpeg';
import sewasundayC from '../public/sewasundayC.jpeg';

/**
 * Dummy data for development
 * Replace with API calls in production
 */

export const testimonials = [
  {
    id: 1,
    name: 'Altamash ',
    role: 'Student',
    content: 'Sewa Warud Region changed my way of thinking. Their guidance helped me secure admission to my dream college.',
    avatar: 'https://ui-avatars.com/api/?name=a&background=2563eb&color=fff',
    rating: 5,
  },
  {
    id: 2,
    name: 'Afsar Pathan',
    role: 'Parent',
    content: 'The one-on-one counseling sessions provided clarity about my son\'s career path. We are grateful for their support.',
    avatar: 'https://ui-avatars.com/api/?name=r&background=10b981&color=fff',
    rating: 5,
  },
  {
    id: 3,
    name: 'Suhana',
    role: 'Student',
    content: 'The sessions conducted by Sewa are incredibly helpful. I gained confidence and practical skills that schools don\'t teach.',
    avatar: 'https://ui-avatars.com/api/?name=s&background=2563eb&color=fff',
    rating: 5,
  },
];

export const programs = [
  {
    id: 1,
    title: 'Career Guidance on Sundays',
    description: 'Interactive sessions helping students explore career options and make informed decisions about their future.',
    icon: '🎓',
    duration: '1 day',
    frequency: 'Weekly',
    benefits: [
      'Expert mentorship',
      'Career assessment tests',
      'Industry insights',
      'Personalized roadmaps',
    ],
  },
  {
    id: 2,
    title: 'One-on-One Counseling',
    description: 'Personalized guidance sessions with experienced mentors to address individual challenges and goals.',
    icon: '💬',
    duration: '1 hour',
    frequency: 'On-demand',
    benefits: [
      'Personal attention',
      'Confidential discussions',
      'Tailored advice',
      'Follow-up support',
    ],
  },
  {
    id: 3,
    title: 'Skill Development Seminars',
    description: 'Comprehensive training programs focusing on communication, leadership, and technical skills.',
    icon: '💼',
    duration: '3 days',
    frequency: 'Quarterly',
    benefits: [
      'Practical training',
      'Certificate of completion',
      'Networking opportunities',
      'Resource materials',
    ],
  },
  {
    id: 4,
    title: 'Family Support Programs',
    description: 'Educational sessions for parents to understand modern education systems and support their children effectively.',
    icon: '👨‍👩‍👧‍👦',
    duration: '1 day',
    frequency: 'Bi-monthly',
    benefits: [
      'Parent education',
      'Family counseling',
      'Community building',
      'Resource sharing',
    ],
  },
  {
    id: 5,
    title: 'Scholarship Assistance',
    description: 'Guidance on finding and applying for scholarships and financial aid opportunities.',
    icon: '💰',
    duration: 'Ongoing',
    frequency: 'Continuous',
    benefits: [
      'Scholarship database',
      'Application support',
      'Documentation help',
      'Success tracking',
    ],
  },
  {
    id: 6,
    title: 'Study Material Support',
    description: 'Providing quality educational resources and study materials to deserving students.',
    icon: '📚',
    duration: 'Ongoing',
    frequency: 'As needed',
    benefits: [
      'Free study materials',
      'Reference books',
      'Online resources',
      'Learning tools',
    ],
  },
];

export const events = {
  upcoming: [


            {
      id: 1,
      title: 'Sunday Campaign',
      date: '2025-01-11',
      time: '12:00 PM - 05:00 PM',
      location: 'Warud',
      description: 'Meet industry professionals, explore career options, and participate in interactive sessions.',
      image: teamsewa,
      registrationOpen: false,
      // capacity: 200,
      categories: ['Career', 'Education' ,'Business'],
    },


        {
      id: 2,
      title: 'Career Guidance Program',
      date: '2025-12-21',
      time: '10:00 AM - 11:00 AM',
      location: 'Warud',
      description: 'Meet industry professionals, explore career options, and participate in interactive sessions.',
      image: ScareerFair,
      registrationOpen: false,
      // capacity: 200,
      categories: ['Career', 'Education' ,'Business'],
    },
    // {
    //   id: 1,
    //   title: 'Annual Career Fair 2025',
    //   date: '2025-11-15',
    //   time: '10:00 AM - 4:00 PM',
    //   location: 'Warud Community Hall',
    //   description: 'Meet industry professionals, explore career options, and participate in interactive sessions.',
    //   image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&auto=format&fit=crop',
    //   registrationOpen: true,
    //   capacity: 200,
    //   categories: ['Career', 'Networking'],
    // },
   
    // {
    //   id: 3,
    //   title: 'Coding Bootcamp for Beginners',
    //   date: '2025-12-05',
    //   time: '10:00 AM - 5:00 PM',
    //   location: 'Online (Zoom)',
    //   description: 'Free coding workshop for students interested in learning programming fundamentals.',
    //   image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&auto=format&fit=crop',
    //   registrationOpen: true,
    //   capacity: 100,
    //   categories: ['Technology', 'Skill Development'],
    // },
  ],
  past: [

         {
      id: 1,
      title: 'Business Guidance Session',
      date: '2025-11-09',
      time: '9:00 AM - 1:00 PM',
      location: 'Sewa Office, Warud',
      description: 'Discover practical strategies to elevate your business performance while nurturing team resilience and mental well-being.',
      image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&auto=format&fit=crop',
      registrationOpen: true,
      capacity: 50,
      categories: ['Chief Guest - Misbahuddin Sir'],
    },
    {
      id: 4,
      title: 'Educational Conference',
      date: '2025-10-05',
      time: '10:00 AM - 5:00 PM',
      location: 'Nagpur',
      description: 'Road Map for Educational Upliftment of Community.',
      image: eduConference,
      attendees: 100,
      categories: ['Education', ],
    },
    {
      id: 5,
      title: 'Door to Door Campaign',
      date: '2025-10-12',
      time: '1:00 PM - 5:00 PM',
      location: 'Warud',
      description: 'Met with the several students and guided them about right path.',
      image: swd2dCamp,
      attendees: 10,
      categories: ['Education', 'Guidance' ,'Career'],
    },
    // {
    //   id: 6,
    //   title: 'Summer Learning Camp 2025',
    //   date: '2025-07-01',
    //   time: 'Full Day Program',
    //   location: 'Warud School Campus',
    //   description: 'Month-long intensive program with academic support and extracurricular activities.',
    //   image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=800&auto=format&fit=crop',
    //   attendees: 120,
    //   categories: ['Summer Camp', 'Learning'],
    // },
  ],
};

export const team = [
  {
    id: 1,
    name: 'Riyaz Ahemad Akhtar Hussain',
    role: 'President of Sewa',
    // bio: 'Education advocate with 20+ years of experience in student mentorship and community development.',
    image: presidentSWytl,
    social: {
      linkedin: '#',
      twitter: '#',
    },
  },
  {
    id: 2,
    name: 'Mehfuz Ur Rehman Khan',
    role: 'Vice President of Sewa',
    // bio: 'Former principal passionate about empowering underprivileged students through quality education.',
    image: vpresidentYTL,
    social: {
      linkedin: '#',
      facebook: '#',
    },
  },
  {
    id: 3,
    name: 'Sheikh Nizamuddin Aminuddin',
    role: 'Secretary of Sewa',
    // bio: 'Career counselor specializing in guiding students toward fulfilling and sustainable careers.',
    image: SWsecrataryYTL,
    social: {
      linkedin: '#',
      instagram: '#',
    },
  },
  {
    id: 4,
    name: 'Haji Muhammad Ashraf Noormuhamad Fazlani',
    role: 'Tresurer of Sewa',
    // bio: 'Social worker dedicated to building bridges between students, families, and educational opportunities.',
    image: SWtreasurerYTL,
    social: {
      linkedin: '#',
      twitter: '#',
    },
  },
   {
    id: 5,
    name: 'Er Waseem Qureshi',
    role: 'Team Sewa Warud',
    // bio: 'Social worker dedicated to building bridges between students, families, and educational opportunities.',
    image: 'https://ui-avatars.com/api/?name=Waseem+Qureshi&background=10b981&color=fff&size=200',
    social: {
      linkedin: '#',
      twitter: '#',
    },
  },
   {
    id: 6,
    name: 'Rizwan Ahmad',
    role: 'Team Sewa Warud',
    // bio: 'Social worker dedicated to building bridges between students, families, and educational opportunities.',
    image: 'https://ui-avatars.com/api/?name=R+A&background=10b981&color=fff&size=200',
    social: {
      linkedin: '#',
      twitter: '#',
    },
  },
   {
    id: 7,
    name: 'Haseeb Shaikh',
    role: 'Team Sewa Warud',
    // bio: 'Social worker dedicated to building bridges between students, families, and educational opportunities.',
    image: 'https://ui-avatars.com/api/?name=H+S&background=10b981&color=fff&size=200',
    social: {
      linkedin: '#',
      twitter: '#',
    },
  },
   {
    id: 8,
    name: 'Sameer Pathan',
    role: 'Team Sewa Warud',
    // bio: 'Social worker dedicated to building bridges between students, families, and educational opportunities.',
    image: 'https://ui-avatars.com/api/?name=S+P&background=10b981&color=fff&size=200',
    social: {
      linkedin: '#',
      twitter: '#',
    },
  },
];


export const galleryImages = [
  {
    id: 1,
    url: Sworkshop,
    title: 'Workshop Session',
    category: 'Workshop',
  },
  {
    id: 2,
    url: SstudentInteraction,
    title: 'Student Interaction',
    category: 'Events',
  },
  {
    id: 3,
    url: ScareerFair,
    title: 'Career Fair',
    category: 'Events',
  },
  {
    id: 4,
    url: SgroupActivity,
    title: 'Group Activity',
    category: 'Programs',
  },
  {
    id: 5,
    url: ScouncellingSession,
    title: 'Counseling Session',
    category: 'Programs',
  },
  {
    id: 6,
    url: StechWorkshop,
    title: 'Tech Workshop',
    category: 'Workshop',
  },
  {
    id: 7,
    url: SstudyGroup,
    title: 'Study Group',
    category: 'Programs',
  },
  {
    id: 8,
    url: Ssuccess1,
    title: 'Success Story',
    category: 'Events',
  },
  {
    id: 9,
    url: SparentMeeting,
    title: 'Parent Meeting',
    category: 'Events',
  },
  {
    id: 10,
    url: meetWmp,
    title: 'Meet with MP(Lok Sabha)',
    category: 'Events',
  },
   {
    id: 11,
    url: eduConference,
    title: 'Education Conference',
    category: 'Programs',
  },
   {
    id: 12,
    url: SewaTeamMeeting,
    title: 'Sewa Team Meeting',
    category: 'Workshop',
  },
   {
    id: 13,
    url: swTeamInteraction,
    title: 'Meeting with Other Teams',
    category: 'Events',
  },
  {
    id: 14,
    url: teamsewa,
    title: "Sunday Campaign",
    category: 'Events', 
  },
    {
    id: 15,
    url: sewasundayC,
    title: "Sunday Campaign",
    category: 'Events', 
  },
];


export const socialLinks = {
  whatsapp: "8055397482",
  facebook: "https://facebook.com",
  instagram: "https://instagram.com",
  linkedin: "https://linkedin.com",
  youtube: "https://youtube.com"
};
