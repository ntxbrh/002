import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useLanguage } from '../context/LanguageContext'
import './Navbar.css'

const Navbar = () => {
    const { t, language, toggleLanguage } = useLanguage()
    const [isScrolled, setIsScrolled] = useState(false)
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50)
        }
        window.addEventListener('scroll', handleScroll)
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    const navLinks = [
        { name: t('nav.home'), href: '#home' },
        { name: t('nav.about'), href: '#about' },
        { name: t('nav.skills'), href: '#skills' },
        { name: t('nav.projects'), href: '#projects' },
        { name: t('nav.certifications'), href: '#certifications' },
        { name: t('nav.contact'), href: '#contact' },
    ]

    const handleNavClick = (e, href) => {
        e.preventDefault()
        const element = document.querySelector(href)
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' })
        }
        setIsMobileMenuOpen(false)
    }

    return (
        <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
            <div className="nav-container">
                {/* Logo */}
                <a href="#home" className="nav-logo" onClick={(e) => handleNavClick(e, '#home')}>
                    <span className="logo-bracket">&lt;</span>
                    <span className="logo-text">CyberSec</span>
                    <span className="logo-slash">/</span>
                    <span className="logo-bracket">&gt;</span>
                </a>

                {/* Desktop Navigation */}
                <ul className={`nav-links ${isMobileMenuOpen ? 'mobile-open' : ''}`}>
                    {navLinks.map((link) => (
                        <li key={link.href}>
                            <a href={link.href} onClick={(e) => handleNavClick(e, link.href)}>
                                {link.name}
                            </a>
                        </li>
                    ))}
                </ul>

                {/* Right Actions */}
                <div className="nav-actions">
                    {/* Language Toggle */}
                    <button className="lang-btn" onClick={toggleLanguage} title="Toggle Language">
                        {language === 'th' ? '🇹🇭' : '🇬🇧'}
                    </button>

                    {/* Admin Link */}
                    <Link to="/admin" className="admin-btn" title="Admin Panel">
                        ⚙️
                    </Link>

                    {/* Mobile Menu Toggle */}
                    <button
                        className={`mobile-toggle ${isMobileMenuOpen ? 'open' : ''}`}
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    >
                        <span></span>
                        <span></span>
                        <span></span>
                    </button>
                </div>
            </div>
        </nav>
    )
}

export default Navbar
