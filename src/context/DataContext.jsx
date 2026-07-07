import { createContext, useContext, useState, useEffect } from 'react'

// Default data
const defaultData = {
    personal: {
        name: 'ชื่อ นามสกุล',
        nameEn: 'Your Name',
        title: 'Cybersecurity Student',
        email: 'student@university.ac.th',
        phone: '+66 XX XXX XXXX',
        location: 'Bangkok, Thailand',
        university: 'ชื่อมหาวิทยาลัย',
        profileImage: null,
        bio: 'สวัสดีครับ! ผมเป็นนักศึกษาที่มีความหลงใหลในโลกของ Cybersecurity และ Ethical Hacking ผมชอบการค้นหาช่องโหว่ และเรียนรู้วิธีการปกป้องระบบจากภัยคุกคามทางไซเบอร์',
        bioEn: 'Hello! I am a student passionate about Cybersecurity and Ethical Hacking. I love finding vulnerabilities and learning how to protect systems from cyber threats.',
        bioSecond: 'ปัจจุบันผมกำลังศึกษาอยู่ปีที่ 4 สาขา Cybersecurity และใช้เวลาว่างในการแข่งขัน CTF, ทำ Lab บน TryHackMe/HackTheBox และพัฒนา Security Tools',
        bioSecondEn: 'Currently, I am a 4th year Cybersecurity student. In my free time, I participate in CTF competitions, work on TryHackMe/HackTheBox labs, and develop security tools.',
    },
    social: {
        github: 'https://github.com/yourusername',
        linkedin: 'https://linkedin.com/in/yourusername',
        twitter: '',
        tryhackme: 'https://tryhackme.com/p/yourusername',
        hackthebox: '',
        facebook: '',
        instagram: '',
    },
    hero: {
        typingTexts: ['Ethical Hacker', 'Penetration Tester', 'Security Researcher', 'CTF Player'],
        stats: [
            { number: '10+', label: 'CTF Competitions', labelTh: 'การแข่ง CTF' },
            { number: '5+', label: 'Security Projects', labelTh: 'โปรเจค' },
            { number: '3+', label: 'Certifications', labelTh: 'ใบรับรอง' },
        ],
    },
    highlights: [
        { icon: '🎓', text: 'นักศึกษา ปี 4 สาขา Cybersecurity', textEn: '4th Year Cybersecurity Student' },
        { icon: '🏆', text: 'Top 10% TryHackMe Thailand', textEn: 'Top 10% TryHackMe Thailand' },
        { icon: '🔐', text: 'Passion in Penetration Testing', textEn: 'Passion in Penetration Testing' },
        { icon: '💻', text: 'Active CTF Competitor', textEn: 'Active CTF Competitor' },
    ],
    skills: [
        { id: 1, name: 'Penetration Testing', nameTh: 'การทดสอบเจาะระบบ', level: 85, category: 'offensive', icon: '🔓' },
        { id: 2, name: 'Web App Security', nameTh: 'ความปลอดภัยเว็บ', level: 80, category: 'offensive', icon: '🌐' },
        { id: 3, name: 'Network Security', nameTh: 'ความปลอดภัยเครือข่าย', level: 75, category: 'offensive', icon: '📡' },
        { id: 4, name: 'SIEM & Log Analysis', nameTh: 'วิเคราะห์ Log', level: 75, category: 'defensive', icon: '📊' },
        { id: 5, name: 'Incident Response', nameTh: 'ตอบสนองเหตุการณ์', level: 70, category: 'defensive', icon: '🚨' },
        { id: 6, name: 'Burp Suite', level: 85, category: 'tools', icon: '🧰' },
        { id: 7, name: 'Nmap', level: 90, category: 'tools', icon: '🗺️' },
        { id: 8, name: 'Kali Linux', level: 90, category: 'tools', icon: '🐉' },
        { id: 9, name: 'Python', level: 85, category: 'programming', icon: '🐍' },
        { id: 10, name: 'Bash Scripting', level: 80, category: 'programming', icon: '💻' },
    ],
    projects: [
        { id: 1, title: 'SQLi Scanner Tool', titleTh: 'เครื่องมือสแกน SQLi', description: 'Python tool สำหรับตรวจจับช่องโหว่ SQL Injection', descriptionEn: 'Python tool for detecting SQL Injection vulnerabilities', category: 'tool', tags: ['Python', 'SQLi'], icon: '💉', image: null, github: 'https://github.com/username/sqli-scanner' },
        { id: 2, title: 'HackTheBox Writeups', description: 'รวม writeups จากการแก้ boxes ใน HackTheBox', descriptionEn: 'Collection of HackTheBox writeups', category: 'ctf', tags: ['HTB', 'Pentest'], icon: '📝', image: null, github: 'https://github.com/username/htb-writeups' },
        { id: 3, title: 'Network Scanner', titleTh: 'สแกนเนอร์เครือข่าย', description: 'Bash script สำหรับ network reconnaissance', descriptionEn: 'Bash script for network reconnaissance', category: 'tool', tags: ['Bash', 'Nmap'], icon: '🔍', image: null, github: 'https://github.com/username/net-scanner' },
    ],
    certifications: [
        { id: 1, name: 'CompTIA Security+', issuer: 'CompTIA', date: 'In Progress', dateTh: 'กำลังศึกษา', icon: '🛡️', status: 'studying', description: 'Foundational cybersecurity certification', descriptionTh: 'ใบรับรองพื้นฐาน Cybersecurity' },
        { id: 2, name: 'eJPT', issuer: 'INE Security', date: '2024', icon: '🔓', status: 'completed', description: 'Entry-level penetration testing certification', descriptionTh: 'ใบรับรองการทดสอบเจาะระบบระดับเริ่มต้น' },
        { id: 3, name: 'OSCP', issuer: 'OffSec', date: 'Goal 2025', dateTh: 'เป้าหมาย 2025', icon: '⚔️', status: 'goal', description: 'Advanced penetration testing certification', descriptionTh: 'ใบรับรองการทดสอบเจาะระบบขั้นสูง' },
    ],
}

const DataContext = createContext()

export const useData = () => {
    const context = useContext(DataContext)
    if (!context) {
        throw new Error('useData must be used within DataProvider')
    }
    return context
}

export const DataProvider = ({ children }) => {
    const [data, setData] = useState(() => {
        const saved = localStorage.getItem('portfolio_data')
        return saved ? JSON.parse(saved) : defaultData
    })

    useEffect(() => {
        localStorage.setItem('portfolio_data', JSON.stringify(data))
    }, [data])

    const updatePersonal = (updates) => {
        setData(prev => ({ ...prev, personal: { ...prev.personal, ...updates } }))
    }

    const updateSocial = (updates) => {
        setData(prev => ({ ...prev, social: { ...prev.social, ...updates } }))
    }

    const updateHero = (updates) => {
        setData(prev => ({ ...prev, hero: { ...prev.hero, ...updates } }))
    }

    const updateHighlights = (highlights) => {
        setData(prev => ({ ...prev, highlights }))
    }

    const updateSkills = (skills) => {
        setData(prev => ({ ...prev, skills }))
    }

    const addSkill = (skill) => {
        const newId = Math.max(...data.skills.map(s => s.id), 0) + 1
        setData(prev => ({ ...prev, skills: [...prev.skills, { ...skill, id: newId }] }))
    }

    const removeSkill = (id) => {
        setData(prev => ({ ...prev, skills: prev.skills.filter(s => s.id !== id) }))
    }

    const updateProjects = (projects) => {
        setData(prev => ({ ...prev, projects }))
    }

    const addProject = (project) => {
        const newId = Math.max(...data.projects.map(p => p.id), 0) + 1
        setData(prev => ({ ...prev, projects: [...prev.projects, { ...project, id: newId }] }))
    }

    const removeProject = (id) => {
        setData(prev => ({ ...prev, projects: prev.projects.filter(p => p.id !== id) }))
    }

    const updateCertifications = (certifications) => {
        setData(prev => ({ ...prev, certifications }))
    }

    const addCertification = (cert) => {
        const newId = Math.max(...data.certifications.map(c => c.id), 0) + 1
        setData(prev => ({ ...prev, certifications: [...prev.certifications, { ...cert, id: newId }] }))
    }

    const removeCertification = (id) => {
        setData(prev => ({ ...prev, certifications: prev.certifications.filter(c => c.id !== id) }))
    }

    const resetData = () => {
        setData(defaultData)
        localStorage.removeItem('portfolio_data')
    }

    return (
        <DataContext.Provider value={{
            data,
            updatePersonal,
            updateSocial,
            updateHero,
            updateHighlights,
            updateSkills,
            addSkill,
            removeSkill,
            updateProjects,
            addProject,
            removeProject,
            updateCertifications,
            addCertification,
            removeCertification,
            resetData,
        }}>
            {children}
        </DataContext.Provider>
    )
}
