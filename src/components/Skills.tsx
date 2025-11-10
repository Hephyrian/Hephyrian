import { useState } from 'react'

interface Skill {
  name: string
  level: number
  category: string
  icon: string
}

export default function Skills() {
  const skills: Skill[] = [
    { name: 'TypeScript', level: 95, category: 'Languages', icon: '⚡' },
    { name: 'React', level: 98, category: 'Frontend', icon: '⚛️' },
    { name: 'Node.js', level: 90, category: 'Backend', icon: '🟢' },
    { name: 'Python', level: 88, category: 'Languages', icon: '🐍' },
    { name: 'Docker', level: 85, category: 'DevOps', icon: '🐳' },
    { name: 'PostgreSQL', level: 92, category: 'Database', icon: '🗄️' },
    { name: 'AWS', level: 87, category: 'Cloud', icon: '☁️' },
    { name: 'GraphQL', level: 90, category: 'API', icon: '📊' },
  ]

  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null)

  return (
    <section id="skills" className="py-32 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-20">
          <h2 className="text-5xl md:text-6xl font-bold mb-6">
            <span className="text-gradient">Technical Expertise</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Years of experience crafting robust, scalable solutions with cutting-edge technologies
          </p>
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {skills.map((skill) => (
            <div
              key={skill.name}
              className="glass glass-hover rounded-2xl p-6 transition-all duration-300 transform hover:scale-105"
              onMouseEnter={() => setHoveredSkill(skill.name)}
              onMouseLeave={() => setHoveredSkill(null)}
            >
              {/* Icon and Category */}
              <div className="flex items-center justify-between mb-4">
                <span className="text-4xl">{skill.icon}</span>
                <span className="text-xs text-cyan-400 glass px-3 py-1 rounded-full">
                  {skill.category}
                </span>
              </div>

              {/* Skill Name */}
              <h3 className="text-xl font-semibold mb-3">{skill.name}</h3>

              {/* Progress Bar */}
              <div className="relative h-2 bg-white/10 rounded-full overflow-hidden">
                <div
                  className={`absolute top-0 left-0 h-full bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full transition-all duration-1000 ease-out ${
                    hoveredSkill === skill.name ? 'glow-effect' : ''
                  }`}
                  style={{
                    width: hoveredSkill === skill.name ? `${skill.level}%` : '0%',
                    transition: hoveredSkill === skill.name ? 'width 1s ease-out' : 'width 0.3s ease-out'
                  }}
                ></div>
              </div>

              {/* Level Percentage */}
              <div className="mt-2 text-right">
                <span className={`text-sm font-semibold transition-all duration-300 ${
                  hoveredSkill === skill.name ? 'text-cyan-400' : 'text-gray-500'
                }`}>
                  {hoveredSkill === skill.name ? `${skill.level}%` : ''}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
