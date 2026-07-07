import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import { useLanguage } from '../context/LanguageContext'
import './AdminStyles.css'

const AdminLayout = () => {
    const { t, language, toggleLanguage } = useLanguage()
    const navigate = useNavigate()

    const menuItems = [
        { path: '/admin', icon: '🏠', label: t('admin.dashboard'), exact: true },
        { path: '/admin/profile', icon: '👤', label: t('admin.profile') },
        { path: '/admin/skills', icon: '⚡', label: t('admin.skills') },
        { path: '/admin/projects', icon: '💼', label: t('admin.projects') },
        { path: '/admin/certifications', icon: '🏆', label: t('admin.certifications') },
    ]

    return (
        <div className="admin-layout">
            {/* Sidebar */}
            <aside className="admin-sidebar">
                <div className="sidebar-header">
                    <span className="admin-logo">🛡️</span>
                    <h2>{t('admin.title')}</h2>
                </div>

                <nav className="sidebar-nav">
                    {menuItems.map((item) => (
                        <NavLink
                            key={item.path}
                            to={item.path}
                            end={item.exact}
                            className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
                        >
                            <span className="nav-icon">{item.icon}</span>
                            <span className="nav-label">{item.label}</span>
                        </NavLink>
                    ))}
                </nav>

                <div className="sidebar-footer">
                    {/* Language Toggle */}
                    <button className="lang-toggle" onClick={toggleLanguage}>
                        <span>{language === 'th' ? '🇹🇭' : '🇬🇧'}</span>
                        <span>{language === 'th' ? 'ไทย' : 'EN'}</span>
                    </button>

                    {/* Preview & Back */}
                    <a href="/" target="_blank" className="preview-btn">
                        <span>👁️</span>
                        {t('admin.preview')}
                    </a>

                    <button className="back-btn" onClick={() => navigate('/')}>
                        <span>←</span>
                        กลับหน้าเว็บ
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <main className="admin-main">
                <Outlet />
            </main>
        </div>
    )
}

export default AdminLayout
