import { useData } from '../context/DataContext'
import { useLanguage } from '../context/LanguageContext'
import './About.css'

const About = () => {
    const { data } = useData()
    const { t, language } = useLanguage()
    const { personal, social, highlights } = data

    const socialLinks = [
        { name: 'GitHub', icon: '🐙', url: social.github, show: !!social.github },
        { name: 'LinkedIn', icon: '💼', url: social.linkedin, show: !!social.linkedin },
        { name: 'Twitter', icon: '🐦', url: social.twitter, show: !!social.twitter },
        { name: 'TryHackMe', icon: '🎯', url: social.tryhackme, show: !!social.tryhackme },
        { name: 'HackTheBox', icon: '📦', url: social.hackthebox, show: !!social.hackthebox },
    ].filter(link => link.show)

    return (
        <section className="about" id="about">
            <div className="container">
                <div className="section-title">
                    <span className="section-subtitle">{t('about.subtitle')}</span>
                    <h2>{t('about.title')}</h2>
                </div>

                <div className="about-grid">
                    {/* Profile Card */}
                    <div className="profile-card glass-card">
                        <div className="profile-image-wrapper">
                            <div className="profile-image">
                                {personal.profileImage ? (
                                    <img
                                        src={personal.profileImage}
                                        alt={personal.name}
                                        className="profile-photo"
                                    />
                                ) : (
                                    <div className="profile-placeholder">
                                        <span className="profile-icon">👨‍💻</span>
                                    </div>
                                )}
                                <div className="profile-ring"></div>
                                <div className="profile-ring ring-2"></div>
                            </div>
                            <div className="status-badge">
                                <span className="status-dot"></span>
                                {t('about.available')}
                            </div>
                        </div>

                        <h3 className="profile-name">
                            {language === 'th' ? personal.name : (personal.nameEn || personal.name)}
                        </h3>
                        <p className="profile-title">{personal.title}</p>

                        <div className="profile-socials">
                            {socialLinks.map((link) => (
                                <a
                                    key={link.name}
                                    href={link.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="social-link"
                                    title={link.name}
                                >
                                    <span>{link.icon}</span>
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* About Content */}
                    <div className="about-content">
                        <div className="about-text glass-card">
                            <h3>{t('about.whoAmI')}</h3>
                            <p>{language === 'th' ? personal.bio : (personal.bioEn || personal.bio)}</p>
                            <p>{language === 'th' ? personal.bioSecond : (personal.bioSecondEn || personal.bioSecond)}</p>

                            <div className="about-highlights">
                                {highlights.map((item, index) => (
                                    <div key={index} className="highlight-item">
                                        <span className="highlight-icon">{item.icon}</span>
                                        <span className="highlight-text">
                                            {language === 'th' ? item.text : (item.textEn || item.text)}
                                        </span>
                                    </div>
                                ))}
                            </div>

                            <div className="about-cta">
                                <a href="#contact" className="btn-neon">
                                    <span>📩</span>
                                    {t('about.letsConnect')}
                                </a>
                                <a
                                    href="/resume.pdf"
                                    className="btn-neon secondary"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    <span>📄</span>
                                    {t('about.downloadCV')}
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default About
