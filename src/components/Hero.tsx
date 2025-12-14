import { useState, useEffect, useRef } from 'react';
import { Github, Linkedin, Mail, Download, ChevronDown, Smartphone } from 'lucide-react';
import anime from 'animejs';
import { slideInAnimation, scaleAnimation } from '../utils/animations';

const CV_URL = "/cv/Hamza_Maatougui_CV.pdf";


// (optional) fallback for browsers that ignore `download`
const downloadCV = () => {
  const a = document.createElement("a");
  a.href = CV_URL;
  a.download = "Hamza_Maatougui_CV.pdf";
  document.body.appendChild(a);
  a.click();
  a.remove();
};

const Hero = () => {
  const [displayedText, setDisplayedText] = useState('');
  const fullText = 'Mobile Developer';
  const [isTypingComplete, setIsTypingComplete] = useState(false);
  const textRef = useRef<HTMLDivElement>(null);
  const circlRef = useRef<HTMLDivElement>(null);
  const mobileIconRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let index = 0;
    const typingInterval = setInterval(() => {
      if (index < fullText.length) {
        setDisplayedText(fullText.slice(0, index + 1));
        index++;
      } else {
        setIsTypingComplete(true);
        clearInterval(typingInterval);
      }
    }, 100);

    return () => clearInterval(typingInterval);
  }, []);

  useEffect(() => {
    if (textRef.current) {
      slideInAnimation(textRef.current, 'left', 50);
    }

    if (circlRef.current) {
      scaleAnimation(circlRef.current, 0.8);
    }

    if (mobileIconRef.current) {
      anime
        .timeline({ loop: true })
        .add({
          targets: mobileIconRef.current,
          rotate: [0, 10, -10, 0],
          duration: 2000,
          easing: 'easeInOutQuad',
        })
        .add(
          {
            targets: mobileIconRef.current,
            scale: [1, 1.1, 1],
            duration: 1500,
            easing: 'easeInOutQuad',
          },
          0
        );
    }
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  const stats = [
    { value: '20+', label: 'Apps Built' },
    { value: '50K+', label: 'Downloads' },
    { value: '1', label: 'Years Experience' },
    { value: '4.7', label: 'Avg Rating' },
  ];

  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-blue-600 via-cyan-500 to-teal-400">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMzLjMxNCAwIDYgMi42ODYgNiA2cy0yLjY4NiA2LTYgNi02LTIuNjg2LTYtNiAyLjY4Ni02IDYtNnoiIHN0cm9rZT0iI2ZmZiIgc3Ryb2tlLW9wYWNpdHk9Ii4xIi8+PC9nPjwvc3ZnPg==')] opacity-20"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div ref={textRef} className="text-white space-y-8 animate-fade-in">
            <div className="space-y-4">
              <p className="text-lg sm:text-xl font-medium text-white/90">Hello, I&apos;m</p>
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold leading-tight">Hamza Maatougui</h1>
              <div className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white/90 h-16">
                {displayedText}
                <span
                  className={`inline-block w-1 h-12 bg-white ml-1 ${isTypingComplete ? 'animate-pulse' : ''}`}
                ></span>
              </div>
              <p className="text-lg sm:text-xl text-white/80 max-w-xl">
                Crafting beautiful, high-performance mobile experiences for iOS, Android, and cross-platform
                applications.
              </p>
            </div>

            <div className="flex flex-wrap gap-4">
              <button
                onClick={() => scrollToSection('projects')}
                className="px-8 py-4 bg-white text-blue-600 font-semibold rounded-xl hover:bg-gray-100 transform hover:scale-105 transition-all duration-200 shadow-lg hover:shadow-xl"
              >
                View Projects
              </button>

              {/* Download CV: served from your uploaded file path */}
              <a
                href={CV_URL}
                download="Hamza_Maatougui_CV.pdf"
                className="px-8 py-4 bg-white/10 backdrop-blur-sm text-white font-semibold rounded-xl hover:bg-white/20 transform hover:scale-105 transition-all duration-200 border-2 border-white/20 flex items-center gap-2"
                aria-label="Download CV"
              >
                <Download className="w-5 h-5" />
                Download CV
              </a>
            </div>

            <div className="flex items-center gap-4">
              <a
                href="https://github.com/Hamza-Maa"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-white/10 backdrop-blur-sm rounded-lg hover:bg-white/20 transition-all duration-200 transform hover:scale-110"
              >
                <Github className="w-6 h-6 text-white" />
              </a>
              <a
                href="https://linkedin.com/in/hamza-maatougui"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-white/10 backdrop-blur-sm rounded-lg hover:bg-white/20 transition-all duration-200 transform hover:scale-110"
              >
                <Linkedin className="w-6 h-6 text-white" />
              </a>
              <a
                href="mailto:hamza.maatougui@outlook.com"
                className="p-3 bg-white/10 backdrop-blur-sm rounded-lg hover:bg-white/20 transition-all duration-200 transform hover:scale-110"
              >
                <Mail className="w-6 h-6 text-white" />
              </a>
            </div>
          </div>

          <div className="hidden lg:flex justify-center items-center">
            <div className="relative">
              <div
                ref={circlRef}
                className="w-80 h-80 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center border-4 border-white/20 shadow-2xl"
              >
                <div className="w-64 h-64 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
                  <div
                    ref={mobileIconRef}
                    className="w-48 h-48 bg-white rounded-full flex items-center justify-center shadow-xl transform-gpu"
                  >
                    <Smartphone className="w-24 h-24 text-blue-600 stroke-[1.5]" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16 pt-16 border-t border-white/20">
          {stats.map((stat, index) => (
            <div key={index} className="text-center transform hover:scale-105 transition-transform duration-200">
              <div className="text-4xl sm:text-5xl font-bold text-white mb-2">{stat.value}</div>
              <div className="text-sm sm:text-base text-white/80 font-medium">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      <button
        onClick={() => scrollToSection('projects')}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white animate-bounce"
        aria-label="Scroll to projects"
      >
        <ChevronDown className="w-8 h-8" />
      </button>
    </section>
  );
};

export default Hero;
