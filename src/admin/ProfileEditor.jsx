import { useState, useRef } from 'react'
import { useData } from '../context/DataContext'
import { useLanguage } from '../context/LanguageContext'

const ProfileEditor = () => {
    const { data, updatePersonal, updateSocial } = useData()
    const { t } = useLanguage()
    const [saved, setSaved] = useState(false)
    const fileInputRef = useRef(null)

    const handlePersonalChange = (field, value) => {
        updatePersonal({ [field]: value })
    }

    const handleSocialChange = (field, value) => {
        updateSocial({ [field]: value })
    }

    const handleImageUpload = (e) => {
        const file = e.target.files[0]
        if (file) {
            const reader = new FileReader()
            reader.onloadend = () => {
                updatePersonal({ profileImage: reader.result })
            }
            reader.readAsDataURL(file)
        }
    }

    const handleSave = () => {
        setSaved(true)
        setTimeout(() => setSaved(false), 2000)
    }

    return (
        <div className="profile-editor">
            <div className="admin-page-header">
                <h1>👤 {t('admin.profile')}</h1>
                <p>แก้ไขข้อมูลส่วนตัวของคุณ</p>
            </div>

            {/* Profile Image */}
            <div className="admin-card">
                <div className="admin-card-header">
                    <h3>📷 รูปโปรไฟล์</h3>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '25px' }}>
                    <div
                        className={`image-uploader ${data.personal.profileImage ? 'has-image' : ''}`}
                        onClick={() => fileInputRef.current?.click()}
                        style={{ width: '180px', height: '180px' }}
                    >
                        {data.personal.profileImage ? (
                            <img
                                src={data.personal.profileImage}
                                alt="Profile"
                                style={{ width: '150px', height: '150px', borderRadius: '50%' }}
                            />
                        ) : (
                            <>
                                <div className="upload-icon">📷</div>
                                <div className="upload-text">คลิกเพื่ออัปโหลด</div>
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
                    <div>
                        <p style={{ color: '#b0b0c0', marginBottom: '10px' }}>
                            แนะนำ: รูปขนาด 500x500 pixels หรือใหญ่กว่า
                        </p>
                        <p style={{ color: '#6a6a7a', fontSize: '0.85rem' }}>
                            รองรับ: JPG, PNG, GIF (ไม่เกิน 5MB)
                        </p>
                        {data.personal.profileImage && (
                            <button
                                className="btn btn-danger btn-sm"
                                style={{ marginTop: '15px' }}
                                onClick={() => updatePersonal({ profileImage: null })}
                            >
                                🗑️ ลบรูป
                            </button>
                        )}
                    </div>
                </div>
            </div>

            {/* Personal Info */}
            <div className="admin-card">
                <div className="admin-card-header">
                    <h3>📝 ข้อมูลส่วนตัว</h3>
                </div>
                <div className="form-row">
                    <div className="form-group">
                        <label>ชื่อ (ภาษาไทย)</label>
                        <input
                            type="text"
                            value={data.personal.name}
                            onChange={(e) => handlePersonalChange('name', e.target.value)}
                            placeholder="ชื่อ นามสกุล"
                        />
                    </div>
                    <div className="form-group">
                        <label>Name (English)</label>
                        <input
                            type="text"
                            value={data.personal.nameEn || ''}
                            onChange={(e) => handlePersonalChange('nameEn', e.target.value)}
                            placeholder="Your Name"
                        />
                    </div>
                </div>
                <div className="form-row">
                    <div className="form-group">
                        <label>ตำแหน่ง / Title</label>
                        <input
                            type="text"
                            value={data.personal.title}
                            onChange={(e) => handlePersonalChange('title', e.target.value)}
                            placeholder="Cybersecurity Student"
                        />
                    </div>
                    <div className="form-group">
                        <label>มหาวิทยาลัย</label>
                        <input
                            type="text"
                            value={data.personal.university}
                            onChange={(e) => handlePersonalChange('university', e.target.value)}
                            placeholder="ชื่อมหาวิทยาลัย"
                        />
                    </div>
                </div>
                <div className="form-row">
                    <div className="form-group">
                        <label>Email</label>
                        <input
                            type="email"
                            value={data.personal.email}
                            onChange={(e) => handlePersonalChange('email', e.target.value)}
                            placeholder="student@university.ac.th"
                        />
                    </div>
                    <div className="form-group">
                        <label>โทรศัพท์</label>
                        <input
                            type="tel"
                            value={data.personal.phone}
                            onChange={(e) => handlePersonalChange('phone', e.target.value)}
                            placeholder="+66 XX XXX XXXX"
                        />
                    </div>
                </div>
                <div className="form-group">
                    <label>สถานที่</label>
                    <input
                        type="text"
                        value={data.personal.location}
                        onChange={(e) => handlePersonalChange('location', e.target.value)}
                        placeholder="Bangkok, Thailand"
                    />
                </div>
            </div>

            {/* Bio */}
            <div className="admin-card">
                <div className="admin-card-header">
                    <h3>📄 แนะนำตัว</h3>
                </div>
                <div className="form-group">
                    <label>Bio (ภาษาไทย)</label>
                    <textarea
                        rows="3"
                        value={data.personal.bio}
                        onChange={(e) => handlePersonalChange('bio', e.target.value)}
                        placeholder="แนะนำตัวเองสั้นๆ..."
                    />
                </div>
                <div className="form-group">
                    <label>Bio ย่อหน้าที่ 2</label>
                    <textarea
                        rows="3"
                        value={data.personal.bioSecond}
                        onChange={(e) => handlePersonalChange('bioSecond', e.target.value)}
                        placeholder="รายละเอียดเพิ่มเติม..."
                    />
                </div>
            </div>

            {/* Social Links */}
            <div className="admin-card">
                <div className="admin-card-header">
                    <h3>🔗 Social Links</h3>
                </div>
                <div className="form-row">
                    <div className="form-group">
                        <label>🐙 GitHub</label>
                        <input
                            type="url"
                            value={data.social.github}
                            onChange={(e) => handleSocialChange('github', e.target.value)}
                            placeholder="https://github.com/username"
                        />
                    </div>
                    <div className="form-group">
                        <label>💼 LinkedIn</label>
                        <input
                            type="url"
                            value={data.social.linkedin}
                            onChange={(e) => handleSocialChange('linkedin', e.target.value)}
                            placeholder="https://linkedin.com/in/username"
                        />
                    </div>
                </div>
                <div className="form-row">
                    <div className="form-group">
                        <label>🎯 TryHackMe</label>
                        <input
                            type="url"
                            value={data.social.tryhackme}
                            onChange={(e) => handleSocialChange('tryhackme', e.target.value)}
                            placeholder="https://tryhackme.com/p/username"
                        />
                    </div>
                    <div className="form-group">
                        <label>📦 HackTheBox</label>
                        <input
                            type="url"
                            value={data.social.hackthebox}
                            onChange={(e) => handleSocialChange('hackthebox', e.target.value)}
                            placeholder="https://app.hackthebox.com/profile/id"
                        />
                    </div>
                </div>
                <div className="form-row">
                    <div className="form-group">
                        <label>🐦 Twitter</label>
                        <input
                            type="url"
                            value={data.social.twitter}
                            onChange={(e) => handleSocialChange('twitter', e.target.value)}
                            placeholder="https://twitter.com/username"
                        />
                    </div>
                    <div className="form-group">
                        <label>📘 Facebook</label>
                        <input
                            type="url"
                            value={data.social.facebook}
                            onChange={(e) => handleSocialChange('facebook', e.target.value)}
                            placeholder="https://facebook.com/username"
                        />
                    </div>
                </div>
            </div>

            {/* Save Button */}
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '15px' }}>
                <button className="btn btn-primary" onClick={handleSave}>
                    💾 {t('admin.save')}
                </button>
            </div>

            {/* Toast */}
            {saved && (
                <div className="toast">
                    ✅ {t('admin.saved')}
                </div>
            )}
        </div>
    )
}

export default ProfileEditor
