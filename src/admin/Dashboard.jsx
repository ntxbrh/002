import { useData } from '../context/DataContext'
import { useLanguage } from '../context/LanguageContext'

const Dashboard = () => {
    const { data } = useData()
    const { t } = useLanguage()

    const stats = [
        { icon: '⚡', value: data.skills.length, label: 'Skills' },
        { icon: '💼', value: data.projects.length, label: 'Projects' },
        { icon: '🏆', value: data.certifications.length, label: 'Certifications' },
        { icon: '🔗', value: Object.values(data.social).filter(v => v).length, label: 'Social Links' },
    ]

    return (
        <div className="admin-dashboard">
            <div className="admin-page-header">
                <h1>🏠 {t('admin.dashboard')}</h1>
                <p>ยินดีต้อนรับสู่หลังบ้าน Portfolio</p>
            </div>

            {/* Stats Grid */}
            <div className="stats-grid">
                {stats.map((stat, index) => (
                    <div key={index} className="stat-card">
                        <div className="stat-icon">{stat.icon}</div>
                        <div className="stat-value">{stat.value}</div>
                        <div className="stat-label">{stat.label}</div>
                    </div>
                ))}
            </div>

            {/* Quick Actions */}
            <div className="admin-card">
                <div className="admin-card-header">
                    <h3>⚡ Quick Actions</h3>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '15px' }}>
                    <a href="/admin/profile" className="btn btn-secondary" style={{ textDecoration: 'none' }}>
                        👤 แก้ไขโปรไฟล์
                    </a>
                    <a href="/admin/skills" className="btn btn-secondary" style={{ textDecoration: 'none' }}>
                        ⚡ จัดการทักษะ
                    </a>
                    <a href="/admin/projects" className="btn btn-secondary" style={{ textDecoration: 'none' }}>
                        💼 จัดการผลงาน
                    </a>
                </div>
            </div>

            {/* Profile Preview */}
            <div className="admin-card">
                <div className="admin-card-header">
                    <h3>👤 ข้อมูลปัจจุบัน</h3>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '150px 1fr', gap: '25px', alignItems: 'center' }}>
                    <div className="image-uploader has-image" style={{ padding: '15px', textAlign: 'center' }}>
                        {data.personal.profileImage ? (
                            <img src={data.personal.profileImage} alt="Profile" />
                        ) : (
                            <div style={{ fontSize: '4rem' }}>👤</div>
                        )}
                    </div>
                    <div>
                        <h2 style={{ color: '#00ff41', marginBottom: '8px', fontFamily: 'Orbitron' }}>
                            {data.personal.name}
                        </h2>
                        <p style={{ color: '#b0b0c0', marginBottom: '5px' }}>{data.personal.title}</p>
                        <p style={{ color: '#6a6a7a', fontSize: '0.9rem' }}>{data.personal.email}</p>
                        <p style={{ color: '#6a6a7a', fontSize: '0.9rem', marginTop: '5px' }}>
                            📍 {data.personal.location}
                        </p>
                    </div>
                </div>
            </div>

            {/* Tips */}
            <div className="admin-card" style={{ borderColor: 'rgba(0, 212, 255, 0.15)' }}>
                <div className="admin-card-header">
                    <h3>💡 Tips</h3>
                </div>
                <ul style={{ color: '#b0b0c0', lineHeight: '2', paddingLeft: '20px' }}>
                    <li>ข้อมูลทั้งหมดจะเก็บใน Browser (LocalStorage)</li>
                    <li>กดปุ่ม 👁️ Preview เพื่อดูผลลัพธ์บนหน้าเว็บจริง</li>
                    <li>เปลี่ยนภาษาได้โดยกดปุ่มด้านล่างของ Sidebar</li>
                    <li>อัปโหลดรูปโดยการลากไฟล์หรือคลิกที่พื้นที่ Upload</li>
                </ul>
            </div>
        </div>
    )
}

export default Dashboard
