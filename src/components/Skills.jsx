import { useLanguage } from "../context/LanguageContext";
import { motion } from "framer-motion";
import { 
    Code2, 
    Brain, 
    Server, 
    Monitor, 
    Database, 
    Cpu,
    Layers,
    Radio
} from "lucide-react";

export default function Skills() {
    const { t: dictionary } = useLanguage();
    const t = dictionary.skills;

    const skillGroups = [
        { 
            icon: <Code2 className="text-sky-400" />, 
            title: { es: "Lenguajes & Core", en: "Languages & Core" }, 
            items: ["TypeScript 5+", "JavaScript (ES2024+)", "Python", "MQL4 / C++", "PHP 8+", "SQL"] 
        },
        { 
            icon: <Brain className="text-emerald-400" />, 
            title: { es: "IA, Visión & Automatización", en: "AI, Vision & Automation" }, 
            items: ["Google Gemini Vision", "Claude Opus (OpenRouter)", "Autonomous AI Agents", "Computer Vision & OCR", "Meta WhatsApp API", "Gmail API", "Reglas Lógicas Multicapa"] 
        },
        { 
            icon: <Server className="text-indigo-400" />, 
            title: { es: "Backend, Real-Time & Seguridad", en: "Backend, Real-Time & Security" }, 
            items: ["Node.js (Express 5)", "NestJS 11", "WebSockets (Socket.io)", "Microsoft Entra ID (SSO)", "FSM (Finite State Machines)", "Symfony 7.4", "Laravel 12"] 
        },
        { 
            icon: <Database className="text-amber-400" />, 
            title: { es: "Bases de Datos & ORMs", en: "Databases & ORMs" }, 
            items: ["PostgreSQL 17", "SQLite (WAL Mode)", "MongoDB 7 (Aggregation)", "Prisma ORM 7", "TypeORM", "MySQL", "Supabase"] 
        },
        { 
            icon: <Monitor className="text-pink-400" />, 
            title: { es: "Frontend & Visualización", en: "Frontend & Visualization" }, 
            items: ["Next.js 16", "React 19 / 18", "TanStack Query v5", "Zustand v5", "Zod", "Tailwind CSS 4", "Framer Motion", "Recharts"] 
        },
        { 
            icon: <Radio className="text-cyan-400" />, 
            title: { es: "IoT & Piso de Planta", en: "IoT & Shop Floor Systems" }, 
            items: ["Escáneres Wi-Fi Industriales", "Pantallas OLED I2C", "Cámaras Cenitales USB", "Barcode Code128 / QR", "Modo LOTE & Individual"] 
        },
        { 
            icon: <Cpu className="text-teal-400" />, 
            title: { es: "Testing, DevOps & Tooling", en: "Testing, DevOps & Tooling" }, 
            items: ["Vitest", "Playwright (E2E)", "Docker & Compose", "GitHub Actions (CI/CD)", "Jest & Supertest", "Concurrencia & Stress Testing", "PM2"] 
        }
    ];

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.1 }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, scale: 0.9 },
        visible: { opacity: 1, scale: 1 }
    };

    return (
        <section id="skills">
            <motion.h3
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
            >
                <Layers className="w-6 h-6 text-indigo-400" />
                {t.title}
            </motion.h3>

            <motion.div 
                className="grid"
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
            >
                {skillGroups.map((group, i) => (
                    <motion.div 
                        key={i} 
                        className="card skill-card"
                        variants={itemVariants}
                        whileHover={{ y: -5, borderColor: 'var(--accent-primary)' }}
                    >
                        <div className="skill-header">
                            {group.icon}
                            <h4>{dictionary.language === 'es' ? group.title.es : group.title.en}</h4>
                        </div>
                        <div className="skill-pills">
                            {group.items.map((skill, j) => (
                                <span key={j} className="pill-small">{skill}</span>
                            ))}
                        </div>
                    </motion.div>
                ))}
            </motion.div>
        </section>
    );
}
