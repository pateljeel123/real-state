import { Download, Award, Briefcase, GraduationCap } from 'lucide-react';
import agentData from '../data/agent.json';
import StatsSection from '../components/home/StatsSection';

export default function AboutPage() {
  return (
    <div className="pt-24 bg-bg min-h-screen">
      {/* Hero / Bio */}
      <section className="container mx-auto px-4 md:px-6 py-12 md:py-20">
        <div className="flex flex-col md:flex-row gap-12 items-center">
          <div className="w-full md:w-1/2">
            <div className="relative">
              <div className="absolute inset-0 bg-accent translate-x-4 translate-y-4 shadow-xl"></div>
              <img 
                src={agentData.photo} 
                alt={agentData.name} 
                className="relative z-10 w-full h-auto object-cover aspect-[3/4] grayscale hover:grayscale-0 transition-all duration-700"
              />
            </div>
          </div>
          <div className="w-full md:w-1/2">
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-primary mb-2">{agentData.name}</h1>
            <p className="text-xl font-sans text-accent mb-6">{agentData.title}</p>
            <p className="font-sans text-muted leading-relaxed mb-8 text-lg">
              {agentData.bio}
            </p>
            
            <div className="flex flex-wrap gap-4 mb-8">
              {agentData.skills.map((skill, i) => (
                <span key={i} className="px-4 py-2 bg-white border border-gray-200 text-primary font-sans text-sm font-medium shadow-sm">
                  {skill}
                </span>
              ))}
            </div>

            <button className="flex items-center gap-2 px-8 py-4 bg-primary text-white font-sans font-medium hover:bg-primary/90 transition-colors shadow-lg">
              <Download className="w-5 h-5" />
              Download Profile (PDF)
            </button>
          </div>
        </div>
      </section>

      {/* Stats */}
      <StatsSection />

      {/* Experience Timeline */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 md:px-6 max-w-4xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif font-bold text-primary mb-4">Professional Journey</h2>
            <p className="text-muted font-sans">A track record of excellence and continuous growth.</p>
          </div>

          <div className="space-y-12 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-gray-200 before:to-transparent">
            {agentData.experience.map((exp, index) => (
              <div key={index} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                {/* Icon */}
                <div className="flex items-center justify-center w-10 h-10 rounded-full border border-white bg-accent text-white shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
                  <Briefcase className="w-5 h-5" />
                </div>
                
                {/* Content */}
                <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] bg-white p-6 shadow-sm border border-gray-100 hover:shadow-xl transition-shadow">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-2">
                    <h3 className="font-serif font-bold text-xl text-primary">{exp.role}</h3>
                    <span className="font-sans text-sm font-bold text-accent">{exp.year}</span>
                  </div>
                  <h4 className="font-sans font-medium text-muted mb-4">{exp.company}</h4>
                  <p className="font-sans text-gray-600 leading-relaxed text-sm">
                    {exp.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}
