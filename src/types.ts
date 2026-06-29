/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type AppView = 'home' | 'about' | 'courses' | 'workshops' | 'contact';

export interface Workshop {
  id: string;
  title: string;
  shortDescription: string;
  description: string;
  theme: string;
  date: string;
  time: string;
  price: string;
  status: 'available' | 'fully_booked' | 'few_left';
  backgroundTheory: string;
  pedagogicalImportance: string;
  workshopFlow: string[];
}

export interface Course {
  id: string;
  day: 'Dienstag' | 'Mittwoch' | 'Donnerstag' | 'Freitag';
  name: string;
  audience: string;
  time: string;
  status: 'fully_booked' | 'available';
  location: string;
}

export interface Qualification {
  title: string;
  period: string;
  description?: string;
  category: 'pedagogy' | 'experience' | 'yoga';
}
