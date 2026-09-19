import { useLanguage } from "../context/LanguageContext";
import { motion } from "framer-motion";
import { 
    Code2, 
    Rocket, 
    Bot,
    Coins,
    Swords,
    TrendingUp,
    Layout,
    Factory,
    Boxes,
    ScanBarcode,
    ClipboardCheck
} from "lucide-react";
import Carousel from "./Carousel";

// Keep images mapping with fallback to showcase
const projectImages = [
    "/projects-showcase/gmail-pdf-agent.png",
    "/projects-showcase/ico-platform.png",
    "/projects-showcase/chronowar.png",
    "/projects-showcase/trading-bot.png",
    "/projects-showcase/aei-fundicion.png",
    "/projects-showcase/aei-sislog.png"
];

export default function Projects() {
    const { t: dictionary } = useLanguage();
    const t = dictionary.projects;

    // Obtener icono dinámicamente según el título o índice del proyecto
    const getProjectIcon = (title, index) => {
        const lower = title.toLowerCase();
        if (lower.includes("planner") || lower.includes("trazabilidad") || lower.includes("traceability")) return <ScanBarcode className="w-5 h-5 text-emerald-400" />;
        if (lower.includes("inspection") || lower.includes("inspección") || lower.includes("aql")) return <ClipboardCheck className="w-5 h-5 text-purple-400" />;
        if (lower.includes("tuuci") || lower.includes("agent") || lower.includes("ia")) return <Bot className="w-5 h-5 text-sky-400" />;
        if (lower.includes("chronowar") || lower.includes("combat") || lower.includes("arena")) return <Swords className="w-5 h-5 text-rose-400" />;
        if (lower.includes("token") || lower.includes("crowdfunding") || lower.includes("kyc") || lower.includes("ico")) return <Coins className="w-5 h-5 text-amber-400" />;
        if (lower.includes("trading") || lower.includes("mql4") || lower.includes("quant")) return <TrendingUp className="w-5 h-5 text-emerald-400" />;
        if (lower.includes("fundici") || lower.includes("casting") || lower.includes("industrial monitoring")) return <Factory className="w-5 h-5 text-orange-400" />;
        if (lower.includes("sislog") || lower.includes("logística") || lower.includes("logistics")) return <Boxes className="w-5 h-5 text-cyan-400" />;
        
        const fallbackIcons = [
            <ScanBarcode key={0} className="w-5 h-5 text-emerald-400" />,
            <Bot key={1} className="w-5 h-5 text-sky-400" />,
            <ClipboardCheck key={2} className="w-5 h-5 text-purple-400" />,
            <Swords key={3} className="w-5 h-5 text-rose-400" />,
            <Coins key={4} className="w-5 h-5 text-amber-400" />,
            <TrendingUp key={5} className="w-5 h-5 text-emerald-400" />,
            <Factory key={6} className="w-5 h-5 text-orange-400" />,
            <Boxes key={7} className="w-5 h-5 text-cyan-400" />
        ];
        return fallbackIcons[index % fallbackIcons.length] || <Code2 className="w-5 h-5" />;
    };

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.15 }
        }
    };

    const cardVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: { 
            opacity: 1, 
            y: 0,
            transition: { type: "spring", stiffness: 100 }
        }
    };

    return (
        <section id="projects">
            <motion.h3 
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
            >
                <Layout className="w-6 h-6 text-indigo-400" />
                {t.title}
            </motion.h3>

            <Carousel images={projectImages} />

            <motion.div 
                className="tech-explanation-premium"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
            >
                <h4 className="explanation-title">
                    <Rocket className="w-5 h-5 text-amber-400" />
                    {t.evolutionTitle}
                </h4>
                <p className="explanation-text">
                    {t.evolutionDesc1} {t.evolutionDesc2}
                </p>
                <div className="implementation-note">
                    <strong>{t.newImplementations}:</strong> {t.evolutionDesc3}
                </div>
            </motion.div>

            <motion.div 
                className="projects-grid-modern"
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-100px" }}
            >
                {t.items.map((p, i) => (
                    <motion.div 
                        key={i} 
                        className={`project-card-premium ${i === 0 ? 'featured' : ''}`}
                        variants={cardVariants}
                        whileHover={{ y: -10 }}
                    >
                        <div className="card-header-main">
                            <div className="card-icon-wrapper">
                                {getProjectIcon(p.title, i)}
                            </div>
                            <h4>{p.title}</h4>
                        </div>
                        
                        <div className="tech-stack-row">
                            {p.tech.split(',').map((tech, idx) => (
                                <span key={idx} className="tech-pill-mini">{tech.trim()}</span>
                            ))}
                        </div>
                        
                        <p className="card-description">{p.description}</p>
                    </motion.div>
                ))}
            </motion.div>
        </section>
    );
}
