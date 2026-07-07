import { useState } from 'react'
import { useData } from '../context/DataContext'
import { useLanguage } from '../context/LanguageContext'

const CertEditor = () => {
    const { data, updateCertifications, addCertification, removeCertification } = useData()
    const { t } = useLanguage()
    const [showModal, setShowModal] = useState(false)
    const [editingCert, setEditingCert] = useState(null)
    const [saved, setSaved] = useState(false)

    const [formData, setFormData] = useState({
        name: '',
        issuer: '',
        date: '',
        dateTh: '',
        icon: '🏆',
        status: 'completed',
        description: '',
        descriptionTh: '',
    })

    const statuses = [
        { id: 'completed', name: 'สำเร็จแล้ว', icon: '✅', color: '#00ff41' },
        { id: 'studying', name: 'กำลังศึกษา', icon: '📖', color: '#00d4ff' },
        { id: 'goal', name: 'เป้าหมาย', icon: '🎯', color: '#ff0080' },
    ]

    const iconOptions = ['🏆', '🛡️', '🔓', '⚔️', '🎯', '📜', '🥇', '🥈', '🎓', '💎', '⭐', '🌟']

    const openAddModal = () => {
        setEditingCert(null)
        setFormData({ name: '', issuer: '', date: '', dateTh: '', icon: '🏆', status: 'completed', description: '', descriptionTh: '' })
        setShowModal(true)
    }

    const openEditModal = (cert) => {
        setEditingCert(cert)
        setFormData({
            name: cert.name,
            issuer: cert.issuer,
            date: cert.date,
            dateTh: cert.dateTh || '',
            icon: cert.icon,
            status: cert.status,
            description: cert.description || '',
            descriptionTh: cert.descriptionTh || '',
        })
        setShowModal(true)
    }

    const handleSave = () => {
        if (editingCert) {
            const updated = data.certifications.map(c =>
                c.id === editingCert.id ? { ...c, ...formData } : c
            )
            updateCertifications(updated)
        } else {
            addCertification(formData)
        }
        setShowModal(false)
        setSaved(true)
        setTimeout(() => setSaved(false), 2000)
    }

    const handleDelete = (id) => {
        if (confirm(t('admin.confirmDelete'))) {
            removeCertification(id)
        }
    }

    const getStatusStyle = (status) => {
        const s = statuses.find(st => st.id === status)
        return {
            padding: '5px 12px',
            background: `${s?.color}15`,
            border: `1px solid ${s?.color}30`,
            borderRadius: '20px',
            fontSize: '0.75rem',
            color: s?.color,
        }
    }

    return (
        <div className="cert-editor">
            <div className="admin-page-header">
                <h1>🏆 {t('admin.certifications')}</h1>
                <p>จัดการใบรับรองของคุณ</p>
            </div>

            {/* Stats */}
            <div className="stats-grid" style={{ gridTemplateColumns: 'repeat(3, 1fr)', marginBottom: '30px' }}>
                {statuses.map((status) => (
                    <div key={status.id} className="stat-card">
                        <div className="stat-icon">{status.icon}</div>
                        <div className="stat-value">
                            {data.certifications.filter(c => c.status === status.id).length}
                        </div>
                        <div className="stat-label">{status.name}</div>
                    </div>
                ))}
            </div>

            {/* Add Button */}
            <div style={{ marginBottom: '25px' }}>
                <button className="btn btn-primary" onClick={openAddModal}>
                    ➕ เพิ่มใบรับรอง
                </button>
            </div>

            {/* Certifications List */}
            <div className="admin-card">
                <div className="admin-card-header">
                    <h3>📜 รายการใบรับรอง</h3>
                    <span style={{ color: '#6a6a7a' }}>{data.certifications.length} items</span>
                </div>
                <div className="item-list">
                    {data.certifications.map((cert) => (
                        <div key={cert.id} className="item-card">
                            <div className="item-icon">{cert.icon}</div>
                            <div className="item-content">
                                <div className="item-title">{cert.name}</div>
                                <div className="item-subtitle">
                                    {cert.issuer} • {cert.date}
                                </div>
                            </div>
                            <span style={getStatusStyle(cert.status)}>
                                {statuses.find(s => s.id === cert.status)?.icon} {statuses.find(s => s.id === cert.status)?.name}
                            </span>
                            <div className="item-actions">
                                <button className="btn btn-secondary btn-sm" onClick={() => openEditModal(cert)}>
                                    ✏️
                                </button>
                                <button className="btn btn-danger btn-sm" onClick={() => handleDelete(cert.id)}>
                                    🗑️
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Modal */}
            {showModal && (
                <div className="modal-overlay" onClick={() => setShowModal(false)}>
                    <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                        <div className="modal-header">
                            <h3>{editingCert ? '✏️ แก้ไขใบรับรอง' : '➕ เพิ่มใบรับรอง'}</h3>
                            <button className="modal-close" onClick={() => setShowModal(false)}>×</button>
                        </div>

                        <div className="form-group">
                            <label>ชื่อใบรับรอง</label>
                            <input
                                type="text"
                                value={formData.name}
                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                placeholder="CompTIA Security+"
                            />
                        </div>

                        <div className="form-row">
                            <div className="form-group">
                                <label>ผู้ออก (Issuer)</label>
                                <input
                                    type="text"
                                    value={formData.issuer}
                                    onChange={(e) => setFormData({ ...formData, issuer: e.target.value })}
                                    placeholder="CompTIA"
                                />
                            </div>
                            <div className="form-group">
                                <label>วันที่/สถานะ</label>
                                <input
                                    type="text"
                                    value={formData.date}
                                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                                    placeholder="2024 หรือ In Progress"
                                />
                            </div>
                        </div>

                        <div className="form-group">
                            <label>Status</label>
                            <div style={{ display: 'flex', gap: '10px' }}>
                                {statuses.map((status) => (
                                    <button
                                        key={status.id}
                                        type="button"
                                        onClick={() => setFormData({ ...formData, status: status.id })}
                                        className={formData.status === status.id ? 'btn btn-primary' : 'btn btn-secondary'}
                                        style={{ flex: 1 }}
                                    >
                                        {status.icon} {status.name}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className="form-group">
                            <label>รายละเอียด</label>
                            <textarea
                                rows="2"
                                value={formData.descriptionTh}
                                onChange={(e) => setFormData({ ...formData, descriptionTh: e.target.value })}
                                placeholder="รายละเอียดใบรับรอง..."
                            />
                        </div>

                        <div className="form-group">
                            <label>Icon</label>
                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                                {iconOptions.map((icon) => (
                                    <button
                                        key={icon}
                                        type="button"
                                        onClick={() => setFormData({ ...formData, icon })}
                                        style={{
                                            fontSize: '1.5rem',
                                            padding: '8px',
                                            background: formData.icon === icon ? 'rgba(0,255,65,0.2)' : 'rgba(0,0,0,0.3)',
                                            border: formData.icon === icon ? '2px solid #00ff41' : '2px solid transparent',
                                            borderRadius: '8px',
                                            cursor: 'pointer',
                                        }}
                                    >
                                        {icon}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className="modal-footer">
                            <button className="btn btn-secondary" onClick={() => setShowModal(false)}>
                                {t('admin.cancel')}
                            </button>
                            <button className="btn btn-primary" onClick={handleSave}>
                                💾 {t('admin.save')}
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {saved && <div className="toast">✅ {t('admin.saved')}</div>}
        </div>
    )
}

export default CertEditor
