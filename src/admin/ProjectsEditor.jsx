import { useState, useRef } from 'react'
import { useData } from '../context/DataContext'
import { useLanguage } from '../context/LanguageContext'

const ProjectsEditor = () => {
    const { data, updateProjects, addProject, removeProject } = useData()
    const { t } = useLanguage()
    const [showModal, setShowModal] = useState(false)
    const [editingProject, setEditingProject] = useState(null)
    const [saved, setSaved] = useState(false)
    const fileInputRef = useRef(null)

    const [formData, setFormData] = useState({
        title: '',
        titleTh: '',
        description: '',
        descriptionEn: '',
        category: 'tool',
        tags: [],
        icon: '💻',
        image: null,
        github: '',
    })

    const categories = [
        { id: 'ctf', name: 'CTF Writeup', icon: '🏁' },
        { id: 'tool', name: 'Security Tool', icon: '🔧' },
        { id: 'research', name: 'Research', icon: '📚' },
    ]

    const iconOptions = ['💻', '🔒', '🔓', '💉', '📝', '🔍', '⚡', '🔐', '🌐', '📡', '🛡️', '🎯', '🧰', '🐍', '📊']

    const openAddModal = () => {
        setEditingProject(null)
        setFormData({ title: '', titleTh: '', description: '', descriptionEn: '', category: 'tool', tags: [], icon: '💻', image: null, github: '' })
        setShowModal(true)
    }

    const openEditModal = (project) => {
        setEditingProject(project)
        setFormData({
            title: project.title,
            titleTh: project.titleTh || '',
            description: project.description,
            descriptionEn: project.descriptionEn || '',
            category: project.category,
            tags: project.tags || [],
            icon: project.icon,
            image: project.image,
            github: project.github || '',
        })
        setShowModal(true)
    }

    const handleImageUpload = (e) => {
        const file = e.target.files[0]
        if (file) {
            const reader = new FileReader()
            reader.onloadend = () => {
                setFormData({ ...formData, image: reader.result })
            }
            reader.readAsDataURL(file)
        }
    }

    const handleTagsChange = (value) => {
        const tags = value.split(',').map(t => t.trim()).filter(t => t)
        setFormData({ ...formData, tags })
    }

    const handleSave = () => {
        if (editingProject) {
            const updated = data.projects.map(p =>
                p.id === editingProject.id ? { ...p, ...formData } : p
            )
            updateProjects(updated)
        } else {
            addProject(formData)
        }
        setShowModal(false)
        setSaved(true)
        setTimeout(() => setSaved(false), 2000)
    }

    const handleDelete = (id) => {
        if (confirm(t('admin.confirmDelete'))) {
            removeProject(id)
        }
    }

    return (
        <div className="projects-editor">
            <div className="admin-page-header">
                <h1>💼 {t('admin.projects')}</h1>
                <p>จัดการผลงานของคุณ</p>
            </div>

            {/* Add Button */}
            <div style={{ marginBottom: '25px' }}>
                <button className="btn btn-primary" onClick={openAddModal}>
                    ➕ เพิ่มผลงานใหม่
                </button>
            </div>

            {/* Projects List */}
            <div className="admin-card">
                <div className="admin-card-header">
                    <h3>📁 รายการผลงาน</h3>
                    <span style={{ color: '#6a6a7a' }}>{data.projects.length} projects</span>
                </div>
                <div className="item-list">
                    {data.projects.map((project) => (
                        <div key={project.id} className="item-card">
                            <div className="item-icon" style={{
                                background: project.image ? 'none' : undefined,
                                overflow: 'hidden'
                            }}>
                                {project.image ? (
                                    <img src={project.image} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '8px' }} />
                                ) : (
                                    project.icon
                                )}
                            </div>
                            <div className="item-content">
                                <div className="item-title">{project.title}</div>
                                <div className="item-subtitle">
                                    {project.tags?.join(' • ') || 'No tags'}
                                </div>
                            </div>
                            <span style={{
                                padding: '5px 12px',
                                background: 'rgba(0,212,255,0.1)',
                                borderRadius: '20px',
                                fontSize: '0.75rem',
                                color: '#00d4ff'
                            }}>
                                {categories.find(c => c.id === project.category)?.name || project.category}
                            </span>
                            <div className="item-actions">
                                <button className="btn btn-secondary btn-sm" onClick={() => openEditModal(project)}>
                                    ✏️
                                </button>
                                <button className="btn btn-danger btn-sm" onClick={() => handleDelete(project.id)}>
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
                    <div className="modal-content" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '700px' }}>
                        <div className="modal-header">
                            <h3>{editingProject ? '✏️ แก้ไขผลงาน' : '➕ เพิ่มผลงาน'}</h3>
                            <button className="modal-close" onClick={() => setShowModal(false)}>×</button>
                        </div>

                        {/* Image Upload */}
                        <div className="form-group">
                            <label>รูปภาพ Project</label>
                            <div
                                className={`image-uploader ${formData.image ? 'has-image' : ''}`}
                                onClick={() => fileInputRef.current?.click()}
                                style={{ height: '150px' }}
                            >
                                {formData.image ? (
                                    <img src={formData.image} alt="Project" style={{ maxHeight: '120px' }} />
                                ) : (
                                    <>
                                        <div className="upload-icon">🖼️</div>
                                        <div className="upload-text">คลิกเพื่ออัปโหลดรูป</div>
                                    </>
                                )}
                            </div>
                            <input
                                type="file"
                                ref={fileInputRef}
                                onChange={handleImageUpload}
                                accept="image/*"
                                style={{ display: 'none' }}
                            />
                            {formData.image && (
                                <button
                                    className="btn btn-danger btn-sm"
                                    style={{ marginTop: '10px' }}
                                    onClick={() => setFormData({ ...formData, image: null })}
                                >
                                    🗑️ ลบรูป
                                </button>
                            )}
                        </div>

                        <div className="form-row">
                            <div className="form-group">
                                <label>ชื่อ Project (English)</label>
                                <input
                                    type="text"
                                    value={formData.title}
                                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                                    placeholder="Project Name"
                                />
                            </div>
                            <div className="form-group">
                                <label>ชื่อ (ไทย)</label>
                                <input
                                    type="text"
                                    value={formData.titleTh}
                                    onChange={(e) => setFormData({ ...formData, titleTh: e.target.value })}
                                    placeholder="ชื่อโปรเจค"
                                />
                            </div>
                        </div>

                        <div className="form-group">
                            <label>รายละเอียด (ไทย)</label>
                            <textarea
                                rows="3"
                                value={formData.description}
                                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                placeholder="รายละเอียดโปรเจค..."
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
                                <label>Tags (คั่นด้วย comma)</label>
                                <input
                                    type="text"
                                    value={formData.tags.join(', ')}
                                    onChange={(e) => handleTagsChange(e.target.value)}
                                    placeholder="Python, Security, CTF"
                                />
                            </div>
                        </div>

                        <div className="form-group">
                            <label>🐙 GitHub URL</label>
                            <input
                                type="url"
                                value={formData.github}
                                onChange={(e) => setFormData({ ...formData, github: e.target.value })}
                                placeholder="https://github.com/username/project"
                            />
                        </div>

                        <div className="form-group">
                            <label>Icon (ถ้าไม่มีรูป)</label>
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

export default ProjectsEditor
