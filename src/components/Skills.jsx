import { useRef, useEffect, useState } from "react";
import { SKILLS } from "../constants";

const Skills = () => {
  const skillsRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.15 }
    );
    if (skillsRef.current) observer.observe(skillsRef.current);
    return () => observer.disconnect();
  }, []);

  const getInitials = (name) => {
    const map = {
      "C++": "C++", CUDA: "CU", NNAPI: "NN", PyTorch: "PT",
      Kotlin: "Kt", Java: "Ja", Android: "An", Spring: "Sp", Vulkan: "Vk",
    };
    return map[name] || name.substring(0, 2).toUpperCase();
  };

  return (
    <section className="py-20 relative overflow-hidden" id="skills" ref={skillsRef}>
      {/* Atmospheric blobs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-40 left-1/4 w-[600px] h-[600px] rounded-full bg-blue-600/5 blur-[100px]" />
        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] rounded-full bg-purple-600/4 blur-[100px]" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <div className="text-center mb-14">
          <p className="text-[11px] font-semibold tracking-[0.35em] uppercase  text-white-100 mb-5">
            Expertise
          </p>
          <h2 className="text-4xl font-bold text-white mb-5 lg:text-5xl tracking-tight">
            Tech Stack
          </h2>
          <div className="w-16 h-px bg-gradient-to-r from-transparent  text-white-100 to-transparent mx-auto" />
        </div>

        {/* Category rows — label a la izquierda, cards medianos a la derecha */}
        <div className="max-w-5xl mx-auto space-y-8">
          {Object.entries(SKILLS).map(([categoryKey, category], categoryIndex) => (
            <div
              key={categoryKey}
              className={`transition-all duration-700 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
              }`}
              style={{ transitionDelay: `${categoryIndex * 110}ms` }}
            >
              {/* Row header */}
              <div className="flex items-center gap-3 mb-4">
                <span className="text-[10px] font-bold uppercase tracking-[0.25em]  text-white-100 flex-shrink-0">
                  {category.title}
                </span>
                <div className="flex-1 h-px bg-gradient-to-r from-white/8 to-transparent" />
                <span className="text-[10px]  text-white-100 flex-shrink-0">{category.subtitle}</span>
              </div>

              {/* Cards */}
              <div className="flex flex-wrap gap-3">
                {category.items.map((skill, skillIndex) => {
                  const delay = categoryIndex * 90 + skillIndex * 60;
                  const color = skill.color || "#9CA3AF";
                  const hasIcon = skill.icon;

                  return (
                    <div
                      key={skill.name}
                      className={`group relative transition-all duration-500 ${
                        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
                      }`}
                      style={{ transitionDelay: `${delay}ms` }}
                    >
                      {/* Glow */}
                      <div
                        className="absolute inset-0 rounded-2xl blur-lg transition-opacity duration-400 opacity-20 group-hover:opacity-50"
                        style={{ backgroundColor: color }}
                      />

                      {/* Card — icono + nombre, tamaño medio */}
                      <div
                        className="relative flex items-center gap-3 px-4 py-3 rounded-2xl cursor-default
                                   transition-all duration-300 group-hover:scale-105 group-hover:-translate-y-1"
                        style={{
                          background: `linear-gradient(135deg, ${color}18 0%, ${color}08 100%)`,
                          border: `1px solid ${color}40`,
                          minWidth: "110px",
                        }}
                      >
                        {/* Icon */}
                        <div className="flex-shrink-0 flex items-center justify-center w-8 h-8 rounded-lg"
                          style={{ background: `${color}15` }}>
                          {hasIcon ? (
                            <img
                              src={skill.icon}
                              alt={skill.name}
                              className="h-5 w-5 object-contain"
                              style={{ filter: "brightness(0) invert(1)" }}
                              onError={(e) => { e.currentTarget.style.display = "none"; }}
                            />
                          ) : (
                            <span className="text-[11px] font-bold" style={{ color }}>
                              {getInitials(skill.name)}
                            </span>
                          )}
                        </div>

                        {/* Name */}
                        <span
                          className="text-[13px] font-semibold whitespace-nowrap"
                          style={{ color: `${color}E0` }}
                        >
                          {skill.name}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;