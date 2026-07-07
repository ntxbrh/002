import { useState } from 'react'
import { useData } from '../context/DataContext'
import { useLanguage } from '../context/LanguageContext'
import './Skills.css'

const Skills = () => {
    const { data } = useData()
    const { t, language } = useLanguage()
    const [activeCategory, setActiveCategory] = useState('all')

    const categories = [
        { id: 'all', name: t('skills.all'), icon: '🎯' },
        { id: 'offensive', name: t('skills.offensive'), icon: '⚔️' },
        { id: 'defensive', name: t('skills.defensive'), icon: '🛡️' },
        { id: 'tools', name: t('skills.tools'), icon: '🔧' },
        { id: 'programming', name: t('skills.programming'), icon: '💻' },
    ]

    const filteredSkills = activeCategory === 'all'
        ? data.skills
        : data.skills.filter(skill => skill.category === activeCategory)

    const getSkillLevelLabel = (level) => {
        if (level >= 80) return t('skills.expert')
        if (level >= 60) return t('skills.advanced')
        if (level >= 40) return t('skills.intermediate')
        return t('skills.beginner')
    }

    return (
        <section className="skills" id="skills">
            <div className="container">
                <div className="section-title">
                    <span className="section-subtitle">{t('skills.subtitle')}</span>
                    <h2>{t('skills.title')}</h2>
                </div>

                {/* Category Filters */}
                <div className="skills-filters">
                    {categories.map((cat) => (
                        <button
                            key={cat.id}
                            className={`filter-btn ${activeCategory === cat.id ? 'active' : ''}`}
                            onClick={() => setActiveCategory(cat.id)}
                        >
                            <span className="filter-icon">{cat.icon}</span>
                            {cat.name}
                        </button>
                    ))}
                </div>

                {/* Skills Grid */}
                <div className="skills-grid">
                    {filteredSkills.map((skill, index) => (
                        <div
                            key={skill.id}
                            className="skill-card glass-card"
                            style={{ animationDelay: `${index * 0.05}s` }}
                        >
                            <div className="skill-header">
                                <span className="skill-icon">{skill.icon}</span>
                                <div className="skill-info">
                                    <h4 className="skill-name">
                                        {language === 'th' && skill.nameTh ? skill.nameTh : skill.name}
                                    </h4>
                                    <span className="skill-level-label">
                                        {getSkillLevelLabel(skill.level)}
                                    </span>
                                </div>
                                <div className="skill-percentage-wrapper">
                                    <svg className="skill-circle" viewBox="0 0 36 36">
                                        <path
                                            className="skill-circle-bg"
                                            d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                                        />
                                        <path
                                            className="skill-circle-fill"
                                            strokeDasharray={`${skill.level}, 100`}
                                            d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                                        />
                                    </svg>
                                    <span className="skill-percentage">{skill.level}</span>
                                </div>
                            </div>

                            <div className="skill-bar-wrapper">
                                <div
                                    className="skill-bar"
                                    style={{ '--skill-level': `${skill.level}%` }}
                                >
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default Skills
