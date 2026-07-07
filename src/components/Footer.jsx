import { useData } from '../context/DataContext'
import { useLanguage } from '../context/LanguageContext'
import './Footer.css'

const Footer = () => {
    const { data } = useData()
    const { t, language } = useLanguage()
    const currentYear = new Date().getFullYear()
    const { personal, social } = data

    const quickLinks = [
        { name: t('nav.home'), href: '#home' },
        { name: t('nav.about'), href: '#about' },
        { name: t('nav.skills'), href: '#skills' },
        { name: t('nav.projects'), href: '#projects' },
        { name: t('nav.contact'), href: '#contact' },
    ]

    const socialLinks = [
        { name: 'GitHub', icon: '🐙', url: social.github, show: !!social.github },
        { name: 'LinkedIn', icon: '💼', url: social.linkedin, show: !!social.linkedin },
        { name: 'TryHackMe', icon: '🎯', url: social.tryhackme, show: !!social.tryhackme },
    ].filter(link => link.show)

    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' })
    }

    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-content">
                    {/* Logo & Description */}
                    <div className="footer-brand">
                        <a href="#home" className="footer-logo">
                            <span className="logo-bracket">&lt;</span>
                            <span className="logo-text">CyberSec</span>
                            <span className="logo-slash">/</span>
                            <span className="logo-bracket">&gt;</span>
                        </a>
                        <p className="footer-description">{t('footer.description')}</p>
                        <div className="footer-socials">
                            {socialLinks.map((link) => (
                                <a key={link.name} href={link.url} target="_blank" rel="noopener noreferrer"
                                    className="social-link" title={link.name}>
                                    {link.icon}
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div className="footer-links">
                        <h4>{t('footer.quickLinks')}</h4>
                        <ul>
                            {quickLinks.map((link) => (
                                <li key={link.name}>
                                    <a href={link.href}>
                                        <span className="link-arrow">→</span>
                                        {link.name}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact */}
                    <div className="footer-contact">
                        <h4>{t('footer.contact')}</h4>
                        <ul>
                            <li>
                                <span className="contact-icon">📧</span>
                                {personal.email}
                            </li>
                            <li>
                                <span className="contact-icon">📍</span>
                                {personal.location}
                            </li>
                            <li>
                                <span className="contact-icon">🎓</span>
                                {personal.university}
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Footer Bottom */}
                <div className="footer-bottom">
                    <p className="copyright">
                        <span className="code-style">&lt;/&gt;</span>
                        {' '}{t('footer.madeWith')} <span className="heart">💚</span> {t('footer.by')} {personal.name}
                        <span className="separator">|</span>
                        © {currentYear}
                    </p>
                    <button className="scroll-top" onClick={scrollToTop} aria-label="Scroll to top">
                        <span>↑</span>
                    </button>
                </div>
            </div>
        </footer>
    )
}

export default Footer
