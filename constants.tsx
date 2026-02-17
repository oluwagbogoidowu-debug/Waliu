
import React from 'react';
import { 
  Wrench, 
  Flame, 
  Layout, 
  ShieldCheck, 
  Clock, 
  Users, 
  Lightbulb,
  Maximize
} from 'lucide-react';
import { Project, Skill } from './types';

export const PROJECTS: Project[] = [
  {
    id: '1',
    name: 'Industrial Steel Frame Assembly',
    description: 'Precision assembly of heavy-duty steel frames for warehouse storage systems.',
    role: 'Primary Fabricator',
    workDone: ['Precision Cutting', 'MIG Welding', 'Structural Assembly', 'Surface Finishing'],
    tools: ['Angle Grinder', 'MIG Welder', 'Laser Level', 'Hydraulic Press'],
    outcome: 'Completed 2 weeks ahead of schedule; passed all 12 structural load-bearing tests.',
    image: 'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: '2',
    name: 'Custom Ornamental Security Gates',
    description: 'High-finish security gates combining aesthetic design with robust structural integrity.',
    role: 'Lead Welder & Finisher',
    workDone: ['Intricate Cutting', 'TIG/Arc Welding', 'Decorative Assembly', 'Grinding & Polishing'],
    tools: ['TIG Welder', 'Bench Grinder', 'Measuring Tape', 'Square Rule'],
    outcome: 'Successfully installed with zero defects; client praised the clean weld seams.',
    image: 'https://images.unsplash.com/photo-1534312527009-56c7016453e6?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: '3',
    name: 'Workshop Equipment Refurbishment',
    description: 'Restoration and structural reinforcement of heavy-duty metal machinery benches.',
    role: 'Fabrication Technician',
    workDone: ['Material Preparation', 'Joint Reinforcement', 'Weld Clean-up', 'Protective Coating'],
    tools: ['Cutting Machine', 'Arc Welder', 'Wire Brush', 'Safety Gear'],
    outcome: 'Increased equipment lifespan by an estimated 5 years; improved workshop safety.',
    image: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&q=80&w=800'
  }
];

export const CORE_SKILLS: Skill[] = [
  { name: 'Metal Cutting & Preparation', level: 'Intermediate', percentage: 75 },
  { name: 'Arc/MIG Welding', level: 'Intermediate', percentage: 80 },
  { name: 'Grinding & Finishing', level: 'Advanced', percentage: 90 },
  { name: 'Structural Assembly', level: 'Intermediate', percentage: 70 },
  { name: 'Workshop Tool Handling', level: 'Advanced', percentage: 95 },
  { name: 'Drawing Interpretation', level: 'Basic', percentage: 40 }
];

export const PHILOSOPHY_ITEMS = [
  { title: 'Accuracy', desc: 'Precise measurements are the foundation of all quality work.', icon: <Maximize className="w-6 h-6" /> },
  { title: 'Strength', desc: 'Durable joints ensure the longevity and safety of structures.', icon: <Flame className="w-6 h-6" /> },
  { title: 'Cleanliness', desc: 'Professional finishing reflects the pride taken in the craft.', icon: <Layout className="w-6 h-6" /> },
  { title: 'Efficiency', desc: 'Smart material usage reduces waste and optimizes resources.', icon: <Lightbulb className="w-6 h-6" /> },
  { title: 'Safety', desc: 'A secure environment is non-negotiable for excellence.', icon: <ShieldCheck className="w-6 h-6" /> }
];

export const VALUE_STRIP = [
  { text: 'Reliable', icon: <Clock className="w-4 h-4" /> },
  { text: 'Detail-oriented', icon: <Wrench className="w-4 h-4" /> },
  { text: 'Safety-conscious', icon: <ShieldCheck className="w-4 h-4" /> },
  { text: 'Ready to contribute', icon: <Users className="w-4 h-4" /> }
];
