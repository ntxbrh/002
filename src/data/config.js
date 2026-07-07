// ============================================
// 🛡️ CYBERSECURITY PORTFOLIO - CONFIG FILE
// แก้ไขข้อมูลส่วนตัวได้ที่นี่!
// ============================================

export const siteConfig = {
    // ===== ข้อมูลส่วนตัว =====
    personal: {
        name: "ชื่อ นามสกุล",
        nameEn: "Your Name",
        title: "Cybersecurity Student",
        email: "student@university.ac.th",
        phone: "+66 XX XXX XXXX",
        location: "Bangkok, Thailand",
        university: "ชื่อมหาวิทยาลัย",

        // รูปโปรไฟล์ (ใส่ path หรือ URL)
        // ถ้าไม่มีรูป ให้ใส่ null จะแสดง avatar แทน
        profileImage: null, // เช่น "/images/profile.jpg" หรือ "https://..."

        // Bio สั้นๆ
        bio: "สวัสดีครับ! ผมเป็นนักศึกษาที่มีความหลงใหลในโลกของ Cybersecurity และ Ethical Hacking ผมชอบการค้นหาช่องโหว่ และเรียนรู้วิธีการปกป้องระบบจากภัยคุกคามทางไซเบอร์",

        bioSecond: "ปัจจุบันผมกำลังศึกษาอยู่ปีที่ 4 สาขา Cybersecurity และใช้เวลาว่างในการแข่งขัน CTF, ทำ Lab บน TryHackMe/HackTheBox และพัฒนา Security Tools",
    },

    // ===== Social Links =====
    social: {
        github: "https://github.com/yourusername",
        linkedin: "https://linkedin.com/in/yourusername",
        twitter: "https://twitter.com/yourusername",
        tryhackme: "https://tryhackme.com/p/yourusername",
        hackthebox: "https://app.hackthebox.com/profile/yourusername",
        facebook: "", // ใส่ link หรือเว้นว่างถ้าไม่ต้องการแสดง
        instagram: "",
    },

    // ===== Hero Section =====
    hero: {
        greeting: "Welcome to",
        mainTitle: "CyberSec Portfolio",
        typingTexts: [
            "Ethical Hacker",
            "Penetration Tester",
            "Security Researcher",
            "CTF Player",
            "Bug Hunter"
        ],
        description: "สวัสดีครับ! ผมเป็นนักศึกษาที่หลงใหลในโลก Cybersecurity พร้อมปกป้องโลกดิจิทัลด้วยทักษะ Ethical Hacking",

        // Stats
        stats: [
            { number: "10+", label: "CTF Competitions" },
            { number: "5+", label: "Security Projects" },
            { number: "3+", label: "Certifications" },
        ],
    },

    // ===== Highlights (About Section) =====
    highlights: [
        { icon: "🎓", text: "นักศึกษา ปี 4 สาขา Cybersecurity" },
        { icon: "🏆", text: "Top 10% TryHackMe Thailand" },
        { icon: "🔐", text: "Passion in Penetration Testing" },
        { icon: "💻", text: "Active CTF Competitor" },
    ],

    // ===== Theme Colors (ปรับสีได้) =====
    theme: {
        primaryColor: "#00ff41",     // สีหลัก (neon green)
        secondaryColor: "#00d4ff",   // สีรอง (cyan)
        accentColor: "#ff0080",      // สี accent (pink)
        backgroundColor: "#0a0a0f",  // สีพื้นหลัง
    },
}

// ===== SKILLS =====
export const skillsData = [
    // Offensive Security
    { name: "Penetration Testing", level: 85, category: "offensive", icon: "🔓" },
    { name: "Web App Security", level: 80, category: "offensive", icon: "🌐" },
    { name: "Network Exploitation", level: 75, category: "offensive", icon: "📡" },
    { name: "Social Engineering", level: 70, category: "offensive", icon: "🎭" },
    { name: "Wireless Security", level: 65, category: "offensive", icon: "📶" },

    // Defensive Security
    { name: "SIEM & Log Analysis", level: 75, category: "defensive", icon: "📊" },
    { name: "Incident Response", level: 70, category: "defensive", icon: "🚨" },
    { name: "Threat Hunting", level: 65, category: "defensive", icon: "🔍" },
    { name: "Malware Analysis", level: 60, category: "defensive", icon: "🦠" },
    { name: "Digital Forensics", level: 55, category: "defensive", icon: "🔬" },

    // Tools
    { name: "Burp Suite", level: 85, category: "tools", icon: "🧰" },
    { name: "Metasploit", level: 80, category: "tools", icon: "💉" },
    { name: "Nmap", level: 90, category: "tools", icon: "🗺️" },
    { name: "Wireshark", level: 85, category: "tools", icon: "🦈" },
    { name: "Kali Linux", level: 90, category: "tools", icon: "🐉" },

    // Programming
    { name: "Python", level: 85, category: "programming", icon: "🐍" },
    { name: "Bash Scripting", level: 80, category: "programming", icon: "💻" },
    { name: "JavaScript", level: 70, category: "programming", icon: "⚡" },
    { name: "SQL", level: 75, category: "programming", icon: "🗄️" },
    { name: "PHP", level: 65, category: "programming", icon: "🐘" },
]

// ===== PROJECTS =====
export const projectsData = [
    {
        id: 1,
        title: "SQLi Scanner Tool",
        description: "Python tool สำหรับตรวจจับช่องโหว่ SQL Injection บนเว็บแอปพลิเคชัน พร้อม auto-detection และ payload bypass techniques",
        category: "tool",
        tags: ["Python", "SQLi", "Automation"],
        icon: "💉",
        image: null, // ใส่ path รูป เช่น "/images/projects/sqli.png"
        github: "https://github.com/username/sqli-scanner",
        demo: null,
    },
    {
        id: 2,
        title: "HackTheBox Writeups",
        description: "รวม writeups จากการแก้ boxes ใน HackTheBox รวมถึง Active Directory, Web, และ Privilege Escalation techniques",
        category: "ctf",
        tags: ["HTB", "Pentest", "AD"],
        icon: "📝",
        image: null,
        github: "https://github.com/username/htb-writeups",
        demo: null,
    },
    {
        id: 3,
        title: "Network Scanner",
        description: "Bash script สำหรับ network reconnaissance รวม host discovery, port scanning, และ service enumeration",
        category: "tool",
        tags: ["Bash", "Nmap", "Recon"],
        icon: "🔍",
        image: null,
        github: "https://github.com/username/net-scanner",
        demo: null,
    },
    {
        id: 4,
        title: "XSS Payload Collection",
        description: "รวบรวม XSS payloads พร้อม bypass techniques สำหรับ WAF หลากหลายรูปแบบ",
        category: "research",
        tags: ["XSS", "WAF Bypass", "Payloads"],
        icon: "⚡",
        image: null,
        github: "https://github.com/username/xss-payloads",
        demo: null,
    },
    {
        id: 5,
        title: "TryHackMe Path Notes",
        description: "บันทึกการเรียนรู้จาก TryHackMe learning paths รวมถึง Jr Penetration Tester และ SOC Level 1",
        category: "ctf",
        tags: ["TryHackMe", "Notes", "Learning"],
        icon: "🎓",
        image: null,
        github: "https://github.com/username/thm-notes",
        demo: null,
    },
    {
        id: 6,
        title: "API Security Research",
        description: "งานวิจัยเกี่ยวกับ OWASP API Security Top 10 พร้อมตัวอย่าง vulnerable APIs",
        category: "research",
        tags: ["API", "OWASP", "Research"],
        icon: "🔐",
        image: null,
        github: "https://github.com/username/api-security",
        demo: null,
    },
]

// ===== CERTIFICATIONS =====
export const certificationsData = [
    {
        id: 1,
        name: "CompTIA Security+",
        issuer: "CompTIA",
        date: "In Progress",
        icon: "🛡️",
        status: "studying", // completed, studying, goal
        description: "Foundational cybersecurity certification covering threat assessment, network security, and compliance",
        badgeImage: null, // ใส่ path รูป badge
    },
    {
        id: 2,
        name: "eJPT (Junior Penetration Tester)",
        issuer: "INE Security",
        date: "2024",
        icon: "🔓",
        status: "completed",
        description: "Entry-level penetration testing certification focusing on practical hands-on skills",
        badgeImage: null,
    },
    {
        id: 3,
        name: "TryHackMe Jr Penetration Tester",
        issuer: "TryHackMe",
        date: "2024",
        icon: "🎯",
        status: "completed",
        description: "Learning path covering web app security, network exploitation, and privilege escalation",
        badgeImage: null,
    },
    {
        id: 4,
        name: "Google Cybersecurity Certificate",
        issuer: "Google",
        date: "2024",
        icon: "🔐",
        status: "completed",
        description: "Professional certificate covering SIEM, incident response, and security operations",
        badgeImage: null,
    },
    {
        id: 5,
        name: "OSCP (Offensive Security)",
        issuer: "OffSec",
        date: "Goal 2025",
        icon: "⚔️",
        status: "goal",
        description: "Advanced penetration testing certification - my ultimate goal",
        badgeImage: null,
    },
]
