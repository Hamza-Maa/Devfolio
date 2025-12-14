import { useState, useEffect, useRef } from 'react';
import { Calendar, MapPin, Briefcase } from 'lucide-react';
import anime from 'animejs';
import { supabase, Experience as ExperienceType } from '../lib/supabase';
import { animateStaggered } from '../utils/animations';

const Experience = () => {
  const [experiences, setExperiences] = useState<ExperienceType[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const experienceContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    fetchExperiences();
  }, []);

  useEffect(() => {
    if (!isLoading && experienceContainerRef.current) {
      animateStaggered('.experience-card', {
        opacity: [0, 1],
        translateX: [-30, 0],
        duration: 600,
        easing: 'easeOutCubic'
      });
    }
  }, [isLoading]);

  const fetchExperiences = async () => {
    setIsLoading(true);
    const { data, error } = await supabase
      .from('experience')
      .select('*')
      .order('display_order', { ascending: true });

    if (error) {
      console.error('Error fetching experiences:', error);
    } else {
      setExperiences(data || []);
    }
    setIsLoading(false);
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short' });
  };

  // ---------- Auto years & since year ----------
  const diffInMonths = (start: Date, end: Date) =>
    (end.getFullYear() - start.getFullYear()) * 12 + (end.getMonth() - start.getMonth());

  const totalMonths = experiences.reduce((sum, exp) => {
    const start = new Date(exp.start_date);
    const end = exp.end_date ? new Date(exp.end_date) : new Date(); // treat current role as ongoing
    // +1 to count the starting month; clamp at 0 in case of bad data
    return sum + Math.max(0, diffInMonths(start, end) + 1);
  }, 0);

  // Auto-calc years (min 1 if you prefer at least 1; change to 0 to show 0 when no data)
  const yearsOfExcellence = Math.max(1, Math.floor(totalMonths / 12));

  const earliestStart = experiences.reduce<Date | null>((min, exp) => {
    const d = new Date(exp.start_date);
    return !min || d < min ? d : min;
  }, null);

  const displaySinceYear =
    earliestStart?.getFullYear() ?? new Date().getFullYear();
  // --------------------------------------------

  return (
    <section id="experience" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            Work Experience
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            A journey through my professional career in mobile development
          </p>
        </div>

        {isLoading ? (
          <div className="max-w-4xl mx-auto space-y-8">
            {[1, 2, 3].map((i) => (
              <div key={i} className="bg-white rounded-2xl p-8 shadow-lg animate-pulse">
                <div className="h-6 bg-gray-300 rounded w-1/3 mb-4"></div>
                <div className="h-4 bg-gray-300 rounded w-1/2 mb-6"></div>
                <div className="space-y-2">
                  <div className="h-4 bg-gray-300 rounded"></div>
                  <div className="h-4 bg-gray-300 rounded"></div>
                  <div className="h-4 bg-gray-300 rounded w-3/4"></div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="max-w-4xl mx-auto">
            <div className="relative">
              <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-600 via-cyan-500 to-teal-400 hidden md:block"></div>

              <div ref={experienceContainerRef} className="space-y-12">
                {experiences.map((exp) => (
                  <div key={exp.id} className="relative">
                    <div className="hidden md:block absolute left-8 top-8 w-4 h-4 bg-blue-600 rounded-full transform -translate-x-[7px] ring-4 ring-white shadow-lg"></div>

                    <div className="experience-card md:ml-20 bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden group">
                      <div className="p-8">
                        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between mb-6">
                          <div className="mb-4 sm:mb-0">
                            <h3 className="text-2xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors mb-2">
                              {exp.position}
                            </h3>
                            <div className="flex items-center gap-2 text-lg font-semibold text-blue-600 mb-2">
                              <Briefcase className="w-5 h-5" />
                              {exp.company}
                            </div>
                            <div className="flex flex-wrap gap-4 text-gray-600">
                              <div className="flex items-center gap-2">
                                <Calendar className="w-4 h-4" />
                                <span>
                                  {formatDate(exp.start_date)} - {exp.is_current ? 'Present' : formatDate(exp.end_date!)}
                                </span>
                              </div>
                              {exp.location && (
                                <div className="flex items-center gap-2">
                                  <MapPin className="w-4 h-4" />
                                  <span>{exp.location}</span>
                                </div>
                              )}
                            </div>
                          </div>
                          {exp.is_current && (
                            <span className="inline-flex items-center px-4 py-2 bg-green-100 text-green-700 rounded-full text-sm font-semibold">
                              Current
                            </span>
                          )}
                        </div>

                        {exp.description && (
                          <p className="text-gray-700 mb-6 leading-relaxed">
                            {exp.description}
                          </p>
                        )}

                        {exp.achievements.length > 0 && (
                          <div className="mb-6">
                            <h4 className="text-lg font-bold text-gray-900 mb-3">Key Achievements</h4>
                            <ul className="space-y-2">
                              {exp.achievements.map((achievement, idx) => (
                                <li key={idx} className="flex items-start gap-3 text-gray-700">
                                  <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0"></div>
                                  <span>{achievement}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}

                        {exp.technologies.length > 0 && (
                          <div>
                            <h4 className="text-sm font-semibold text-gray-900 mb-3">Technologies Used</h4>
                            <div className="flex flex-wrap gap-2">
                              {exp.technologies.map((tech, idx) => (
                                <span
                                  key={idx}
                                  className="px-3 py-1 bg-gray-100 text-gray-700 rounded-lg text-sm font-medium hover:bg-blue-50 hover:text-blue-700 transition-colors"
                                >
                                  {tech}
                                </span>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>

                      <div className="h-2 bg-gradient-to-r from-blue-600 via-cyan-500 to-teal-400 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-16 text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-600 to-cyan-500 rounded-full shadow-lg">
                <Briefcase className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mt-6 mb-2">
                {yearsOfExcellence} {yearsOfExcellence === 1 ? 'Year' : 'Years'} of Excellence
              </h3>
              <p className="text-gray-600">
                Building amazing mobile experiences since {displaySinceYear}
              </p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default Experience;
