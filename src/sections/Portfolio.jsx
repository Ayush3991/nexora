import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import projects, { projectCategories } from '../data/projects'
import SectionHead from '../components/SectionHead'
import Reveal from '../components/Reveal'
import ProjectPreview from '../components/ProjectPreview'
import { startProject } from '../utils/projectIntent'
import './Portfolio.css'

const PROJECT_TYPE_BY_CATEGORY = {
  Restaurant: 'Restaurant Solution',
  Websites: 'Website',
  Events: 'Event Experience',
  Apps: 'Custom Web App',
}

function ProjectCard({ project, index }) {
  const hasLink = project.status === 'Client' && project.link

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.97 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={`work-card ${project.featured ? 'work-card--featured' : ''}`}
      aria-labelledby={`work-${project.id}`}
    >
      <div className="work-card__media" data-cursor="hover">
        <ProjectPreview project={project} />
        <span className="work-card__index mono">{String(index + 1).padStart(2, '0')}</span>
      </div>

      <div className="work-card__info">
        <div className="work-card__meta">
          <span className="mono">{project.category}</span>
          <span className={project.status === 'Client' ? 'tag' : 'badge-demo'}>
            {project.status === 'Client' ? project.client : project.status}
          </span>
        </div>
        <h3 id={`work-${project.id}`} className="work-card__title">
          {project.title}
        </h3>
        <p className="work-card__desc">{project.description}</p>
        <ul className="work-card__tech" aria-label="Technologies">
          {project.technologies.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
        {hasLink ? (
          <a className="link-arrow" href={project.link} target="_blank" rel="noopener noreferrer">
            View project <ArrowUpRight aria-hidden="true" />
          </a>
        ) : (
          <a
            className="link-arrow"
            href="#contact"
            onClick={(e) => {
              e.preventDefault()
              startProject(PROJECT_TYPE_BY_CATEGORY[project.category])
            }}
          >
            Discuss a similar project <ArrowUpRight aria-hidden="true" />
          </a>
        )}
      </div>
    </motion.article>
  )
}

export default function Portfolio() {
  const [filter, setFilter] = useState('All')
  const visible = filter === 'All' ? projects : projects.filter((p) => p.category === filter)

  return (
    <section id="work" className="section work" aria-labelledby="work-title">
      <div className="container">
        <SectionHead
          id="work-title"
          eyebrow="Selected work"
          title={
            <>
              Concepts and demos that show <span className="serif">how we think.</span>
            </>
          }
          aside="We're a new studio, so we label everything honestly: concepts and demos are our own explorations. Client work will be added here as it launches."
        />

        <Reveal className="work__filters" role="group" aria-label="Filter projects">
          {projectCategories.map((c) => (
            <button
              key={c}
              className={`work__filter ${filter === c ? 'is-active' : ''}`}
              aria-pressed={filter === c}
              onClick={() => setFilter(c)}
            >
              {c}
            </button>
          ))}
        </Reveal>

        <motion.div layout className="work__grid">
          <AnimatePresence mode="popLayout">
            {visible.map((project) => (
              <ProjectCard key={project.id} project={project} index={projects.indexOf(project)} />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}
