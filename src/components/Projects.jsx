import { useState } from 'react'
import { useData } from '../context/DataContext'
import { useLanguage } from '../context/LanguageContext'
import './Projects.css'

const Projects = () => {
    const { data } = useData()
    const { t, language } = useLanguage()
    const [activeFilter, setActiveFilter] = useState('all')

    const filters = [
        { id: 'all', name: t('projects.all'), icon: '🎯' },
        { id: 'ctf', name: t('projects.ctf'), icon: '🏁' },
        { id: 'tool', name: t('projects.tool'), icon: '🔧' },
        { id: 'research', name: t('projects.research'), icon: '📚' },
    ]

    const filteredProjects = activeFilter === 'all'
        ? data.projects
        : data.projects.filter(project => project.category === activeFilter)

    return (
        <section className="projects" id="projects">
            <div className="container">
                <div className="section-title">
                    <span className="section-subtitle">{t('projects.subtitle')}</span>
                    <h2>{t('projects.title')}</h2>
                </div>

                {/* Filter Buttons */}
                <div className="project-filters">
                    {filters.map((filter) => (
                        <button
                            key={filter.id}
                            className={`filter-btn ${activeFilter === filter.id ? 'active' : ''}`}
                            onClick={() => setActiveFilter(filter.id)}
                        >
                            <span className="filter-icon">{filter.icon}</span>
                            {filter.name}
                        </button>
                    ))}
                </div>

                {/* Projects Grid */}
                <div className="projects-grid">
                    {filteredProjects.map((project, index) => (
                        <div
                            key={project.id}
                            className="project-card glass-card"
                            style={{ animationDelay: `${index * 0.1}s` }}
                        >
                            {/* Project Image or Icon */}
                            <div className="project-visual">
                                {project.image ? (
                                    <img src={project.image} alt={project.title} className="project-image" />
                                ) : (
                                    <div className="project-icon-wrapper">
                                        <span className="project-icon">{project.icon}</span>
                                    </div>
                                )}
                                <div className="project-overlay">
                                    <div className="overlay-links">
                                        {project.github && (
                                            <a
                                                href={project.github}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="overlay-link"
                                                title="View on GitHub"
                                            >
                                                🐙
                                            </a>
                                        )}
                                    </div>
                                </div>
                            </div>

                            <div className="project-content">
                                <h3 className="project-title">
                                    {language === 'th' && project.titleTh ? project.titleTh : project.title}
                                </h3>
                                <p className="project-description">
                                    {language === 'th' ? project.description : (project.descriptionEn || project.description)}
                                </p>

                                <div className="project-tags">
                                    {project.tags?.map((tag) => (
                                        <span key={tag} className="tag">{tag}</span>
                                    ))}
                                </div>
                            </div>

                            <div className="project-footer">
                                {project.github && (
                                    <a
                                        href={project.github}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="project-link"
                                    >
                                        <span>🐙</span>
                                        {t('projects.viewCode')}
                                    </a>
                                )}
                            </div>
                        </div>
                    ))}
                </div>

                {/* GitHub CTA */}
                <div className="github-cta glass-card">
                    <div className="github-icon">🐙</div>
                    <div className="github-content">
                        <h3>{t('projects.exploreGithub')}</h3>
                        <p>{t('projects.githubDescription')}</p>
                    </div>
                    <a
                        href={data.social.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-neon"
                    >
                        {t('projects.viewGithub')}
                    </a>
                </div>
            </div>
        </section>
    )
}

export default Projects
