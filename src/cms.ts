import { Course, Workshop, Qualification } from './types';
import {
  INSTRUCTOR_BIO,
  STORY_TIMELINE,
  QUALIFICATIONS,
  FORTBILDUNGEN,
  COURSES,
  WORKSHOPS
} from './data';

// ============================================================================
// HEADLESS CMS ABSTRACTION LAYER
// ============================================================================
// This file simulates fetching data from a Headless CMS (like Sanity, Strapi,
// Storyblok, or Contentful). In a real-world scenario, these functions would
// make asynchronous fetch calls to the CMS API endpoints.
// ============================================================================

const simulateDelay = (ms: number = 300) => new Promise(resolve => setTimeout(resolve, ms));

export const fetchInstructorBio = async () => {
  await simulateDelay();
  return INSTRUCTOR_BIO;
};

export const fetchStoryTimeline = async () => {
  await simulateDelay();
  return STORY_TIMELINE;
};

export const fetchQualifications = async (): Promise<Qualification[]> => {
  await simulateDelay();
  return QUALIFICATIONS;
};

export const fetchFortbildungen = async () => {
  await simulateDelay();
  return FORTBILDUNGEN;
};

export const fetchCourses = async (): Promise<Course[]> => {
  await simulateDelay();
  return COURSES;
};

export const fetchWorkshops = async (): Promise<Workshop[]> => {
  await simulateDelay();
  return WORKSHOPS;
};
