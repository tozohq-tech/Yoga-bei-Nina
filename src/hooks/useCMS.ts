import { useState, useEffect } from 'react';
import { 
  fetchInstructorBio, 
  fetchStoryTimeline, 
  fetchQualifications, 
  fetchFortbildungen, 
  fetchCourses, 
  fetchWorkshops 
} from '../cms';

export function useCMS() {
  const [data, setData] = useState<any>({
    bio: null,
    timeline: null,
    qualifications: null,
    fortbildungen: null,
    courses: null,
    workshops: null,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      try {
        const [bio, timeline, qualifications, fortbildungen, courses, workshops] = await Promise.all([
          fetchInstructorBio(),
          fetchStoryTimeline(),
          fetchQualifications(),
          fetchFortbildungen(),
          fetchCourses(),
          fetchWorkshops()
        ]);
        
        setData({
          bio,
          timeline,
          qualifications,
          fortbildungen,
          courses,
          workshops
        });
      } catch (error) {
        console.error("Failed to load CMS data", error);
      } finally {
        setLoading(false);
      }
    }
    
    loadData();
  }, []);

  return { ...data, loading };
}
