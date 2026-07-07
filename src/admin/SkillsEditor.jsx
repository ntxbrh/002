import { useState } from 'react'
import { useData } from '../context/DataContext'
import { useLanguage } from '../context/LanguageContext'

const SkillsEditor = () => {
    const { data, updateSkills, addSkill, removeSkill } = useData()
    const { t } = useLanguage()
    const [showModal, setShowModal] = useState(false)
    const [editingSkill, setEditingSkill] = useState(null)
    const [saved, setSaved] = useState(false)

    const [formData, setFormData] = useState({
        name: '',
        nameTh: '',
        level: 70,
        category: 'offensive',
        icon: '💻',
    })

    const categories = [
        { id: 'offensive', name: 'Offensive', icon: '⚔️' },
        { id: 'defensive', name: 'Defensive', icon: '🛡️' },
        { id: 'tools', name: 'Tools', icon: '🧰' },
        { id: 'programming', name: 'Programming', icon: '💻' },
    ]

    const iconOptions = ['🔓', '🌐', '📡', '🎭', '📶', '📊', '🚨', '🔍', '🦠', '🔬', '🧰', '💉', '🗺️', '🦈', '🐉', '🐍', '💻', '⚡', '🗄️', '🐘']

    const openAddModal = () => {
        setEditingSkill(null)
        setFormData({ name: '', nameTh: '', level: 70, category: 'offensive', icon: '💻' })
        setShowModal(true)
    }

    const openEditModal = (skill) => {
        setEditingSkill(skill)
        setFormData({
            name: skill.name,
            nameTh: skill.nameTh || '',
            level: skill.level,
            category: skill.category,
            icon: skill.icon,
        })
        setShowModal(true)
    }

    const handleSave = () => {
        if (editingSkill) {
            const updated = data.skills.map(s =>
                s.id === editingSkill.id ? { ...s, ...formData } : s
            )
            updateSkills(updated)
        } else {
            addSkill(formData)
        }
        setShowModal(false)
        setSaved(true)
        setTimeout(() => setSaved(false), 2000)
    }

    const handleDelete = (id) => {
        if (confirm(t('admin.confirmDelete'))) {
            removeSkill(id)
        }
    }

    const handleLevelChange = (id, newLevel) => {
        const updated = data.skills.map(s =>
            s.id === id ? { ...s, level: parseInt(newLevel) } : s
        )
        updateSkills(updated)
    }

    return (
        <div className="skills-editor">
            <div className="admin-page-header">
                <h1>⚡ {t('admin.skills')}</h1>
                <p>จัดการทักษะของคุณ</p>
            </div>

            {/* Add Button */}
            <div style={{ marginBottom: '25px' }}>
                <button className="btn btn-primary" onClick={openAddModal}>
                    ➕ เพิ่มทักษะใหม่
                </button>
            </div>

            {/* Skills by Category */}
            {categories.map((cat) => {
                const catSkills = data.skills.filter(s => s.category === cat.id)
                if (catSkills.length === 0) return null

                return (
                    <div key={cat.id} className="admin-card">
                        <div className="admin-card-header">
                            <h3>{cat.icon} {cat.name}</h3>
                            <span style={{ color: '#6a6a7a' }}>{catSkills.length} skills</span>
                        </div>
                        <div className="item-list">
                            {catSkills.map((skill) => (
                                <div key={skill.id} className="item-card">
                                    <div className="item-icon">{skill.icon}</div>
                                    <div className="item-content" style={{ flex: 1 }}>
                                        <div className="item-title">{skill.name}</div>
                                        <div className="item-subtitle">{skill.nameTh || '-'}</div>
                                    </div>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '15px', minWidth: '200px' }}>
                                        <input
                                            type="range"
                                            min="0"
                                            max="100"
                                            value={skill.level}
                                            onChange={(e) => handleLevelChange(skill.id, e.target.value)}
                                            style={{ flex: 1 }}
                                        />
                                        <span style={{ color: '#00ff41', fontFamily: 'Orbitron', width: '40px' }}>
                                            {skill.level}%
                                        </span>
                                    </div>
                                    <div className="item-actions">
                                        <button className="btn btn-secondary btn-sm" onClick={() => openEditModal(skill)}>
                                            ✏️
                                        </button>
                                        <button className="btn btn-danger btn-sm" onClick={() => handleDelete(skill.id)}>
                                            🗑️
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )
            })}

            {/* Modal */}
            {showModal && (
                <div className="modal-overlay" onClick={() => setShowModal(false)}>
                    <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                        <div className="modal-header">
                            <h3>{editingSkill ? '✏️ แก้ไขทักษะ' : '➕ เพิ่มทักษะ'}</h3>
                            <button className="modal-close" onClick={() => setShowModal(false)}>×</button>
                        </div>

                        <div className="form-group">
                            <label>ชื่อ (English)</label>
                            <input
                                type="text"
                                value={formData.name}
                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                placeholder="Skill name"
                            />
                        </div>

                        <div className="form-group">
                            <label>ชื่อ (ไทย)</label>
                            <input
                                type="text"
                                value={formData.nameTh}
                                onChange={(e) => setFormData({ ...formData, nameTh: e.target.value })}
                                placeholder="ชื่อทักษะภาษาไทย"
                            />
                        </div>

                        <div className="form-row">
                            <div className="form-group">
                                <label>Category</label>
                                <select
                                    value={formData.category}
                                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                                >
                                    {categories.map((cat) => (
                                        <option key={cat.id} value={cat.id}>{cat.icon} {cat.name}</option>
                                    ))}
                                </select>
                            </div>
                            <div className="form-group">
                                <label>Level: {formData.level}%</label>
                                <input
                                    type="range"
                                    min="0"
                                    max="100"
                                    value={formData.level}
                                    onChange={(e) => setFormData({ ...formData, level: parseInt(e.target.value) })}
                                />
                            </div>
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

export default SkillsEditor
