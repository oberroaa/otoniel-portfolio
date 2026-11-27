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
    ClipboardCheck,
    ShieldCheck,
    Warehouse,
    Kanban
} from "lucide-react";
import Carousel from "./Carousel";

const PROJECT_ICONS = {
    "avanzyx-5s-audit": <ShieldCheck className="w-5 h-5 text-cyan-400" />,
    "tuuci-material-handler": <Warehouse className="w-5 h-5 text-blue-400" />,
    "tuuci-production-planner": <ScanBarcode className="w-5 h-5 text-emerald-400" />,
    "tuuci-canopy-inspection": <ClipboardCheck className="w-5 h-5 text-purple-400" />,
    "chronowar": <Swords className="w-5 h-5 text-rose-400" />,
    "sync-flow": <Kanban className="w-5 h-5 text-indigo-400" />,
    "tuuci-operations-platform": <Bot className="w-5 h-5 text-sky-400" />,
    "quantitative-trading": <TrendingUp className="w-5 h-5 text-emerald-400" />,
    "tokenization-ico": <Coins className="w-5 h-5 text-amber-400" />,
    "aei-fundicion": <Factory className="w-5 h-5 text-orange-400" />,
    "aei-sislog": <Boxes className="w-5 h-5 text-cyan-400" />
};

export default function Projects() {
    const { t: dictionary } = useLanguage();
    const t = dictionary.projects;

    const carouselSlides = t.items
        .filter((item) => Boolean(item.image))
        .map((item) => ({
            image: item.image,
            title: item.title
        }));

    const getProjectIcon = (project) => {
        return PROJECT_ICONS[project.id] || <Code2 className="w-5 h-5 text-sky-400" />;
    };

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.1 }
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

            <Carousel
                slides={carouselSlides}
                prevLabel={t.carouselPrev}
                nextLabel={t.carouselNext}
            />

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
                viewport={{ once: true, margin: "-80px" }}
            >
                {t.items.map((p, i) => (
                    <motion.div
                        key={p.id || i}
                        className={`project-card-premium ${i === 0 ? 'featured' : ''}`}
                        variants={cardVariants}
                        whileHover={{ y: -8 }}
                    >
                        {p.image && (
                            <div className="project-card-thumb">
                                <img src={p.image} alt={p.title} loading="lazy" />
                            </div>
                        )}

                        <div className="card-header-main">
                            <div className="card-icon-wrapper">
                                {getProjectIcon(p)}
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
