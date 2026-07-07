import { useState, useEffect } from 'react'
import { useData } from '../context/DataContext'
import { useLanguage } from '../context/LanguageContext'
import './Hero.css'

const Hero = () => {
    const { data } = useData()
    const { t, language } = useLanguage()
    const [displayText, setDisplayText] = useState('')
    const [currentIndex, setCurrentIndex] = useState(0)
    const [isDeleting, setIsDeleting] = useState(false)

    const titles = data.hero.typingTexts

    useEffect(() => {
        const currentTitle = titles[currentIndex]
        const typeSpeed = isDeleting ? 50 : 100
        const pauseDuration = 2000

        const timeout = setTimeout(() => {
            if (!isDeleting) {
                if (displayText.length < currentTitle.length) {
                    setDisplayText(currentTitle.slice(0, displayText.length + 1))
                } else {
                    setTimeout(() => setIsDeleting(true), pauseDuration)
                }
            } else {
                if (displayText.length > 0) {
                    setDisplayText(displayText.slice(0, -1))
                } else {
                    setIsDeleting(false)
                    setCurrentIndex((prev) => (prev + 1) % titles.length)
                }
            }
        }, typeSpeed)

        return () => clearTimeout(timeout)
    }, [displayText, currentIndex, isDeleting, titles])

    const scrollToSection = (sectionId) => {
        const element = document.querySelector(sectionId)
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' })
        }
    }

    return (
        <section className="hero" id="home">
            <div className="hero-content">
                {/* Terminal Window */}
                <div className="terminal-window">
                    <div className="terminal-header">
                        <div className="terminal-buttons">
                            <span className="btn-close"></span>
                            <span className="btn-minimize"></span>
                            <span className="btn-maximize"></span>
                        </div>
                        <span className="terminal-title">root@cybersec:~</span>
                    </div>
                    <div className="terminal-body">
                        <div className="terminal-line">
                            <span className="prompt">$ </span>
                            <span className="command">whoami</span>
                        </div>
                        <div className="terminal-output">
                            <span className="output-name">{data.personal.name}</span>
                        </div>
                        <div className="terminal-line">
                            <span className="prompt">$ </span>
                            <span className="command">cat role.txt</span>
                        </div>
                        <div className="terminal-output typing-container">
                            <span className="typing-text">{displayText}</span>
                            <span className="cursor">|</span>
                        </div>
                    </div>
                </div>

                {/* Main Title */}
                <h1 className="hero-title">
                    <span className="title-line">{t('hero.greeting')}</span>
                    <span className="title-highlight">
                        <span className="bracket">&lt;</span>
                        CyberSec Portfolio
                        <span className="bracket">/&gt;</span>
                    </span>
                </h1>

                <p className="hero-description">
                    {t('hero.description')}
                </p>

                {/* CTA Buttons */}
                <div className="hero-buttons">
                    <button
                        className="btn-neon"
                        onClick={() => scrollToSection('#projects')}
                    >
                        <span className="btn-icon">🔒</span>
                        {t('hero.viewProjects')}
                    </button>
                    <button
                        className="btn-neon secondary"
                        onClick={() => scrollToSection('#contact')}
                    >
                        <span className="btn-icon">📧</span>
                        {t('hero.contactMe')}
                    </button>
                </div>

                {/* Stats */}
                <div className="hero-stats">
                    {data.hero.stats.map((stat, index) => (
                        <div key={index}>
                            {index > 0 && <div className="stat-divider"></div>}
                            <div className="stat-item">
                                <span className="stat-number">{stat.number}</span>
                                <span className="stat-label">
                                    {language === 'th' && stat.labelTh ? stat.labelTh : stat.label}
                                </span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Scroll Indicator */}
            <div className="scroll-indicator">
                <div className="mouse">
                    <div className="wheel"></div>
                </div>
                <span>{t('hero.scrollDown')}</span>
            </div>
        </section>
    )
}

export default Hero
