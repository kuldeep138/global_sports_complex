
import { Sport, NavLink } from './types';

export const PHONE_NUMBER = "9818366733";
export const WHATSAPP_LINK_BASE = "https://wa.me/919818366733";
export const CONTACT_EMAIL = "kuldeep.ripenapps@gmail.com";

export const NAV_LINKS: NavLink[] = [
  // { name: 'Home', href: '#hero' },
  { name: 'About Us', href: '#about' },
  { name: 'Tennis', href: '#lawn-tennis' },
  { name: 'Basketball', href: '#basketball' },
  { name: 'Pickleball', href: '#pickleball' },
  { name: 'Cricket', href: '#cricket' },
  { name: 'Football', href: '#football' },
  { name: 'Contact Us', href: '#contact' },
];

export const SPORTS_DATA: Sport[] = [
  {
    id: 'lawn-tennis',
    name: 'Lawn Tennis',
    icon: '🎾',
    headline: 'Experience Tennis Excellence',
    description: `Step onto our 3 spacious synthetic courts and discover why tennis enthusiasts across Delhi NCR choose us as their home ground. 
    Our facilities feature 3 premium synthetic surface courts with ample playing space for comfortable rallies and professional-grade surfaces. 
    Whether you're picking up a racket for the first time or perfecting your serve, we welcome beginners, intermediate, and advanced players. 
    Our certified coaches provide expert training for adults and children.`,
    highlights: ['3 Premium Synthetic Courts', 'Certified Professional Coaches', 'Self-Play Sessions Available', 'Regular Tournaments'],
    mainImage: 'https://images.unsplash.com/photo-1554068865-24cecd4e34b8?w=1200&q=90',
    galleryImages: [
      'https://images.unsplash.com/photo-1595435934249-5df7ed86e1c0?w=800&q=85',
      'https://images.unsplash.com/photo-1622279457486-62dcc4a431d6?w=800&q=85',
      'https://images.unsplash.com/photo-1542144582-1ba00456b5e3?w=800&q=85'
    ],
    accentColor: '#00ff88',
    whatsappMessage: 'Hi, I want to book a LAWN TENNIS court at Global Sports Complex, Noida Sector 75. Please share available slots.'
  },
  {
    id: 'basketball',
    name: 'Basketball',
    icon: '🏀',
    headline: 'Where Champions Are Made',
    description: `Our full-size synthetic basketball court is the training ground for tomorrow's stars. 
    Experience basketball at its finest with regulation synthetic flooring for optimal performance and safety. 
    Our elite coaching program trains players competing at District, State, and National levels. 
    We offer structured training for youth development and invigorating morning self-play sessions for adults.`,
    highlights: ['Full-size Regulation Court', 'State/National Level Coaching', 'Youth Development Programs', 'High-Grip Synthetic Floor'],
    mainImage: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?w=1200&q=90',
    galleryImages: [
      'https://images.unsplash.com/photo-1574623452334-1e0ac2b3ccb4?w=800&q=85',
      'https://images.unsplash.com/photo-1515523110800-9415d13b84a8?w=800&q=85',
      'https://images.unsplash.com/photo-1559692048-79a3f837883d?w=800&q=85'
    ],
    accentColor: '#ff6b35',
    whatsappMessage: 'Hi, I want to book the BASKETBALL court at Global Sports Complex, Noida Sector 75. Please share available slots.'
  },
  {
    id: 'pickleball',
    name: 'Pickleball',
    icon: '🏓',
    headline: 'The Fastest Growing Sport',
    description: `Join the pickleball revolution on our 4 premium synthetic courts! 
    Combining elements of tennis, badminton, and ping-pong, Pickleball is incredibly fun and accessible for all ages. 
    We offer 4 dedicated courts with a flexible slot booking system for morning and evening sessions. 
    Meet like-minded players in our rapidly growing community.`,
    highlights: ['4 Dedicated Synthetic Courts', 'Easy-to-Book Slot System', 'Flexible Morning/Evening Play', 'Vibrant Community'],
    mainImage: 'https://images.unsplash.com/photo-1612534847738-b3af9bc31f0c?w=1200&q=90',
    galleryImages: [
      'https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?w=800&q=85',
      'https://images.unsplash.com/photo-1594470117722-de4b9a02ebed?w=800&q=85'
    ],
    accentColor: '#00d4ff',
    whatsappMessage: 'Hi, I want to book a PICKLEBALL court at Global Sports Complex, Noida Sector 75. Please share available slots.'
  },
  {
    id: 'cricket',
    name: 'Cricket',
    icon: '🏏',
    headline: 'Nurturing Future Cricketers',
    description: `Fuel your passion for cricket at our dedicated cricket ground featuring professional training facilities. 
    We provide a spacious ground with 2 practice pitches for focused skill development in a safe environment. 
    Our youth training focuses on batting techniques, bowling skills, and match awareness.`,
    highlights: ['Professional Practice Pitches', 'Youth Coaching Academy', 'Spacious Ground', 'Expert Bowling Analysis'],
    mainImage: 'https://images.unsplash.com/photo-1531415074968-036ba1b575da?w=1200&q=90',
    galleryImages: [
      'https://images.unsplash.com/photo-1624526267942-ab0ff8a3e972?w=800&q=85',
      'https://images.unsplash.com/photo-1580674684081-7617fbf3d745?w=800&q=85'
    ],
    accentColor: '#ffffff',
    whatsappMessage: 'Hi, I am interested in CRICKET coaching at Global Sports Complex, Noida Sector 75. Please share details.'
  },
  {
    id: 'football',
    name: 'Football',
    icon: '⚽',
    headline: 'The Beautiful Game Awaits',
    description: `Experience the thrill of football on our dedicated football ground with professional coaching for young athletes. 
    Help your child develop a love for the world's most popular sport while building fitness, teamwork, and discipline 
    under our experienced coaches focusing on ball control, passing, and team play.`,
    highlights: ['Safe Playing Surface', 'Dedicated Coaching Area', 'Structured Youth Programs', 'Agility Training'],
    mainImage: 'https://images.unsplash.com/photo-1575361204480-aadea25e6e68?w=1200&q=90',
    galleryImages: [
      'https://images.unsplash.com/photo-1526232761682-d26e03ac148e?w=800&q=85',
      'https://images.unsplash.com/photo-1553778263-73a83bab9b0c?w=800&q=85'
    ],
    accentColor: '#00ff88',
    whatsappMessage: 'Hi, I am interested in FOOTBALL coaching at Global Sports Complex, Noida Sector 75. Please share details.'
  },
];
