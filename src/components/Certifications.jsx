import { useData } from '../context/DataContext'
import { useLanguage } from '../context/LanguageContext'
import './Certifications.css'

const Certifications = () => {
    const { data } = useData()
    const { t, language } = useLanguage()

    const getStatusBadge = (status) => {
        switch (status) {
            case 'completed':
                return { text: t('certifications.completed'), class: 'completed', icon: '✅' }
            case 'studying':
                return { text: t('certifications.studying'), class: 'studying', icon: '📖' }
            case 'goal':
                return { text: t('certifications.goal'), class: 'goal', icon: '🎯' }
            default:
                return { text: status, class: '', icon: '📋' }
        }
    }

    return (
        <section className="certifications" id="certifications">
            <div className="container">
                <div className="section-title">
                    <span className="section-subtitle">{t('certifications.subtitle')}</span>
                    <h2>{t('certifications.title')}</h2>
                </div>

                <div className="cert-grid">
                    {data.certifications.map((cert, index) => {
                        const statusBadge = getStatusBadge(cert.status)
                        return (
                            <div
                                key={cert.id}
                                className={`cert-card glass-card ${cert.status}`}
                                style={{ animationDelay: `${index * 0.1}s` }}
                            >
                                <div className="cert-badge-wrapper">
                                    <div className="cert-badge-icon">{cert.icon}</div>
                                </div>

                                <div className="cert-content">
                                    <span className={`cert-status ${statusBadge.class}`}>
                                        <span>{statusBadge.icon}</span>
                                        {statusBadge.text}
                                    </span>

                                    <h3 className="cert-name">{cert.name}</h3>
                                    <p className="cert-issuer">{cert.issuer}</p>
                                    <p className="cert-description">
                                        {language === 'th' && cert.descriptionTh ? cert.descriptionTh : cert.description}
                                    </p>
                                </div>

                                <div className="cert-footer">
                                    <span className="cert-date">
                                        <span className="date-icon">📅</span>
                                        {language === 'th' && cert.dateTh ? cert.dateTh : cert.date}
                                    </span>
                                </div>

                                <div className="cert-corner cert-corner-tl"></div>
                                <div className="cert-corner cert-corner-br"></div>
                            </div>
                        )
                    })}
                </div>

                {/* Learning Path CTA */}
                <div className="learning-cta glass-card">
                    <div className="learning-icon">📚</div>
                    <div className="learning-content">
                        <h3>{t('certifications.learningTitle')}</h3>
                        <p>{t('certifications.learningDesc')}</p>
                    </div>
                    <div className="learning-platforms">
                        <div className="platform-badge">
                            <span>🎯</span>
                            TryHackMe
                        </div>
                        <div className="platform-badge">
                            <span>📦</span>
                            HackTheBox
                        </div>
                        <div className="platform-badge">
                            <span>🏴</span>
                            CTFtime
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Certifications
