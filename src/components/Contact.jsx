import { useState } from 'react'
import { useData } from '../context/DataContext'
import { useLanguage } from '../context/LanguageContext'
import './Contact.css'

const Contact = () => {
    const { data } = useData()
    const { t, language } = useLanguage()
    const { personal, social } = data

    const [formData, setFormData] = useState({
        name: '',
        email: '',
        subject: '',
        message: '',
    })
    const [status, setStatus] = useState('')

    const contacts = [
        { icon: '📧', label: t('contact.email') || 'Email', value: personal.email, link: `mailto:${personal.email}` },
        { icon: '💼', label: 'LinkedIn', value: 'Connect', link: social.linkedin, show: !!social.linkedin },
        { icon: '🐙', label: 'GitHub', value: 'View', link: social.github, show: !!social.github },
        { icon: '📍', label: 'Location', value: personal.location, link: null },
    ].filter(c => c.show !== false)

    const handleChange = (e) => {
        const { name, value } = e.target
        setFormData(prev => ({ ...prev, [name]: value }))
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        setStatus('sending')
        setTimeout(() => {
            setStatus('success')
            setFormData({ name: '', email: '', subject: '', message: '' })
            setTimeout(() => setStatus(''), 3000)
        }, 1500)
    }

    return (
        <section className="contact" id="contact">
            <div className="container">
                <div className="section-title">
                    <span className="section-subtitle">{t('contact.subtitle')}</span>
                    <h2>{t('contact.title')}</h2>
                </div>

                <div className="contact-grid">
                    {/* Contact Info */}
                    <div className="contact-info">
                        <div className="info-header glass-card">
                            <h3>{t('contact.letsConnect')}</h3>
                            <p>{t('contact.description')}</p>
                        </div>

                        <div className="contact-cards">
                            {contacts.map((contact) => (
                                <div key={contact.label} className="contact-card glass-card">
                                    <span className="contact-icon">{contact.icon}</span>
                                    <div className="contact-details">
                                        <span className="contact-label">{contact.label}</span>
                                        {contact.link ? (
                                            <a href={contact.link} target={contact.link.startsWith('http') ? '_blank' : '_self'}
                                                rel="noopener noreferrer" className="contact-value">
                                                {contact.value}
                                            </a>
                                        ) : (
                                            <span className="contact-value">{contact.value}</span>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="contact-terminal glass-card">
                            <div className="terminal-line">
                                <span className="prompt">$ </span>
                                <span className="command">echo "{t('contact.terminal')}"</span>
                            </div>
                            <div className="terminal-output">{t('contact.opportunities')}</div>
                        </div>
                    </div>

                    {/* Contact Form */}
                    <div className="contact-form-wrapper glass-card">
                        <h3>{t('contact.sendMessage')}</h3>
                        <form onSubmit={handleSubmit} className="contact-form">
                            <div className="form-row">
                                <div className="form-group">
                                    <label htmlFor="name">
                                        <span className="label-icon">👤</span>
                                        {t('contact.name')}
                                    </label>
                                    <input type="text" id="name" name="name" value={formData.name}
                                        onChange={handleChange} placeholder={t('contact.namePlaceholder')} required />
                                </div>
                                <div className="form-group">
                                    <label htmlFor="email">
                                        <span className="label-icon">📧</span>
                                        {t('contact.email')}
                                    </label>
                                    <input type="email" id="email" name="email" value={formData.email}
                                        onChange={handleChange} placeholder={t('contact.emailPlaceholder')} required />
                                </div>
                            </div>

                            <div className="form-group">
                                <label htmlFor="subject">
                                    <span className="label-icon">📝</span>
                                    {t('contact.subject')}
                                </label>
                                <input type="text" id="subject" name="subject" value={formData.subject}
                                    onChange={handleChange} placeholder={t('contact.subjectPlaceholder')} required />
                            </div>

                            <div className="form-group">
                                <label htmlFor="message">
                                    <span className="label-icon">💬</span>
                                    {t('contact.message')}
                                </label>
                                <textarea id="message" name="message" value={formData.message}
                                    onChange={handleChange} placeholder={t('contact.messagePlaceholder')} rows="5" required />
                            </div>

                            <button type="submit" className={`btn-neon submit-btn ${status}`} disabled={status === 'sending'}>
                                {status === 'sending' ? (
                                    <><span className="spinner"></span>{t('contact.sending')}</>
                                ) : status === 'success' ? (
                                    <><span>✅</span>{t('contact.sent')}</>
                                ) : (
                                    <><span>🚀</span>{t('contact.submit')}</>
                                )}
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Contact
