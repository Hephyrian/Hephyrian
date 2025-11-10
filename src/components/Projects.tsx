import { useState } from 'react'

interface Project {
  title: string
  description: string
  tags: string[]
  gradient: string
  stats: { label: string; value: string }[]
}

export default function Projects() {
  const projects: Project[] = [
    {
      title: 'CloudScale Platform',
      description: 'Enterprise-grade cloud infrastructure management platform handling 10M+ requests daily with 99.99% uptime.',
      tags: ['React', 'Node.js', 'AWS', 'PostgreSQL'],
      gradient: 'from-cyan-500 to-blue-600',
      stats: [
        { label: 'Users', value: '50K+' },
        { label: 'Uptime', value: '99.99%' },
        { label: 'Requests/day', value: '10M+' },
      ],
    },
    {
      title: 'AI Analytics Engine',
      description: 'Real-time data processing and analytics platform powered by machine learning algorithms.',
      tags: ['Python', 'TensorFlow', 'FastAPI', 'Redis'],
      gradient: 'from-purple-500 to-pink-600',
      stats: [
        { label: 'Data Points', value: '1B+' },
        { label: 'Processing', value: 'Real-time' },
        { label: 'Accuracy', value: '98%' },
      ],
    },
    {
      title: 'DevOps Automation Suite',
      description: 'Complete CI/CD pipeline automation reducing deployment time by 80% and eliminating manual errors.',
      tags: ['Docker', 'Kubernetes', 'Jenkins', 'Terraform'],
      gradient: 'from-green-500 to-teal-600',
      stats: [
        { label: 'Deployments', value: '500+/month' },
        { label: 'Time Saved', value: '80%' },
        { label: 'Error Rate', value: '< 0.1%' },
      ],
    },
  ]

  const [hoveredProject, setHoveredProject] = useState<number | null>(null)

  return (
    <section id="projects" className="py-32 px-4 relative">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-20">
          <h2 className="text-5xl md:text-6xl font-bold mb-6">
            <span className="text-gradient">Featured Projects</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Transforming ideas into production-ready solutions that scale
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="group relative glass glass-hover rounded-3xl p-8 transition-all duration-500 transform hover:scale-105 hover:-translate-y-2"
              onMouseEnter={() => setHoveredProject(index)}
              onMouseLeave={() => setHoveredProject(null)}
            >
              {/* Gradient Overlay */}
              <div
                className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-0 group-hover:opacity-10 rounded-3xl transition-opacity duration-500`}
              ></div>

              {/* Content */}
              <div className="relative z-10">
                {/* Title */}
                <h3 className="text-2xl font-bold mb-4 group-hover:text-gradient transition-all duration-300">
                  {project.title}
                </h3>

                {/* Description */}
                <p className="text-gray-400 mb-6 leading-relaxed">
                  {project.description}
                </p>

                {/* Stats */}
                <div className="grid grid-cols-3 gap-4 mb-6">
                  {project.stats.map((stat, statIndex) => (
                    <div
                      key={statIndex}
                      className="text-center glass rounded-xl py-3 transform transition-all duration-300"
                      style={{
                        transitionDelay: hoveredProject === index ? `${statIndex * 100}ms` : '0ms',
                      }}
                    >
                      <div className="text-lg font-bold text-cyan-400">{stat.value}</div>
                      <div className="text-xs text-gray-500">{stat.label}</div>
                    </div>
                  ))}
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag, tagIndex) => (
                    <span
                      key={tagIndex}
                      className="text-xs glass px-3 py-1 rounded-full text-gray-300 border border-white/20"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Hover Effect Border */}
              <div
                className={`absolute inset-0 rounded-3xl transition-all duration-500 ${
                  hoveredProject === index
                    ? `bg-gradient-to-br ${project.gradient} opacity-20 blur-xl`
                    : 'opacity-0'
                }`}
                style={{ zIndex: -1 }}
              ></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
