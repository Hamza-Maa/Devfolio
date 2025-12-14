import { useState, useEffect, useRef } from 'react';
import * as Icons from 'lucide-react';
import anime from 'animejs';
import { supabase, Skill } from '../lib/supabase';
import { animateStaggered } from '../utils/animations';

const Skills = () => {
  const [skills, setSkills] = useState<Skill[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const skillsContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    fetchSkills();
  }, []);

  useEffect(() => {
    if (!isLoading && skillsContainerRef.current) {
      animateStaggered('.skill-card', {
        opacity: [0, 1],
        translateY: [30, 0],
        duration: 600,
        easing: 'easeOutCubic'
      });
    }
  }, [isLoading]);

  const fetchSkills = async () => {
    setIsLoading(true);
    const { data, error } = await supabase
      .from('skills')
      .select('*')
      .order('display_order', { ascending: true });

    if (error) {
      console.error('Error fetching skills:', error);
    } else {
      setSkills(data || []);
    }
    setIsLoading(false);
  };

  const groupedSkills = skills.reduce((acc, skill) => {
    if (!acc[skill.category]) {
      acc[skill.category] = [];
    }
    acc[skill.category].push(skill);
    return acc;
  }, {} as Record<string, Skill[]>);

  const getIcon = (iconName: string | undefined) => {
    if (!iconName) return <Icons.Code className="w-6 h-6" />;

    const iconMap: Record<string, any> = {
      'apple': Icons.Smartphone,
      'smartphone': Icons.Smartphone,
      'layout': Icons.Layout,
      'android': Icons.Smartphone,
      'layers': Icons.Layers,
      'code': Icons.Code,
      'zap': Icons.Zap,
      'code-2': Icons.Code2,
      'file-code': Icons.FileCode,
      'database': Icons.Database,
      'cloud': Icons.Cloud,
      'share-2': Icons.Share2,
      'git-branch': Icons.GitBranch,
      'hammer': Icons.Hammer,
      'wrench': Icons.Wrench
    };

    const IconComponent = iconMap[iconName] || Icons.Code;
    return <IconComponent className="w-6 h-6" />;
  };

  const getCategoryColor = (category: string) => {
    const colors: Record<string, { bg: string; text: string; border: string }> = {
      'iOS': { bg: 'bg-blue-50', text: 'text-blue-700', border: 'border-blue-200' },
      'Android': { bg: 'bg-green-50', text: 'text-green-700', border: 'border-green-200' },
      'Cross-Platform': { bg: 'bg-purple-50', text: 'text-purple-700', border: 'border-purple-200' },
      'Languages': { bg: 'bg-orange-50', text: 'text-orange-700', border: 'border-orange-200' },
      'Backend': { bg: 'bg-cyan-50', text: 'text-cyan-700', border: 'border-cyan-200' },
      'Tools': { bg: 'bg-gray-50', text: 'text-gray-700', border: 'border-gray-200' }
    };
    return colors[category] || { bg: 'bg-gray-50', text: 'text-gray-700', border: 'border-gray-200' };
  };

  return (
    <section id="skills" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            Skills & Technologies
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Experienced in a wide range of mobile development technologies and frameworks
          </p>
        </div>

        {isLoading ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="bg-gray-50 rounded-2xl p-6 animate-pulse">
                <div className="h-6 bg-gray-300 rounded w-1/2 mb-4"></div>
                <div className="space-y-3">
                  <div className="h-16 bg-gray-300 rounded"></div>
                  <div className="h-16 bg-gray-300 rounded"></div>
                  <div className="h-16 bg-gray-300 rounded"></div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div ref={skillsContainerRef} className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Custom order so Android doesn’t appear last */}
            {Object.entries(groupedSkills)
              .sort(([a], [b]) => {
                const ORDER = [
                  'Android',
                  'iOS',
                  'Flutter',
                  'React Native',
                  'Cross-Platform',
                  'Languages',
                  'Backend',
                  'Tools',
                  'Design Tools'
                ];
                const ai = ORDER.indexOf(a);
                const bi = ORDER.indexOf(b);
                return (ai === -1 ? 999 : ai) - (bi === -1 ? 999 : bi);
              })
              .map(([category, categorySkills]) => {


                const colors = getCategoryColor(category);
                return (
                  <div
                    key={category}
                    className={`skill-card ${colors.bg} border-2 ${colors.border} rounded-2xl p-6 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1`}
                  >
                    <h3 className={`text-2xl font-bold ${colors.text} mb-6 flex items-center gap-2`}>
                      <div className={`w-3 h-3 ${colors.text.replace('text-', 'bg-')} rounded-full`}></div>
                      {category}
                    </h3>
                    <div className="space-y-4">
                      {categorySkills.map((skill) => (
                        <div
                          key={skill.id}
                          className="bg-white rounded-xl p-4 hover:shadow-md transition-all duration-200"
                        >
                          <div className="flex items-center justify-between mb-3">
                            <div className="flex items-center gap-3">
                              <div className={`${colors.bg} ${colors.text} p-2 rounded-lg`}>
                                {getIcon(skill.icon_name)}
                              </div>
                              <div>
                                <div className="font-semibold text-gray-900">{skill.name}</div>
                                <div className="text-sm text-gray-600">{skill.years_experience} years</div>
                              </div>
                            </div>
                            <div className={`${colors.bg} ${colors.text} px-3 py-1 rounded-lg text-sm font-bold`}>
                              {skill.proficiency_level}/10
                            </div>
                          </div>
                          <div className="relative h-2 bg-gray-200 rounded-full overflow-hidden">
                            <div
                              className={`absolute top-0 left-0 h-full ${colors.text.replace('text-', 'bg-')} rounded-full transition-all duration-1000`}
                              style={{ width: `${skill.proficiency_level * 10}%` }}
                            ></div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
          </div>
        )}

        <div className="mt-16 bg-gradient-to-br from-blue-600 to-cyan-500 rounded-2xl p-8 sm:p-12 text-center text-white">
          <h3 className="text-3xl sm:text-4xl font-bold mb-4">Always Learning</h3>
          <p className="text-xl text-white/90 max-w-2xl mx-auto mb-6">
            Technology evolves rapidly, and I'm committed to staying current with the latest mobile development trends, frameworks, and best practices.
          </p>
          <div className="flex flex-wrap justify-center gap-4 text-sm font-semibold">
            <span className="px-4 py-2 bg-white/20 backdrop-blur-sm rounded-lg">SwiftUI 6.0</span>
            <span className="px-4 py-2 bg-white/20 backdrop-blur-sm rounded-lg">Jetpack Compose 1.5</span>
            <span className="px-4 py-2 bg-white/20 backdrop-blur-sm rounded-lg">React Native 0.74</span>
            <span className="px-4 py-2 bg-white/20 backdrop-blur-sm rounded-lg">Flutter 3.13</span>
            <span className="px-4 py-2 bg-white/20 backdrop-blur-sm rounded-lg">AI & ML</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
