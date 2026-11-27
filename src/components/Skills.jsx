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

const SKILL_ICONS = {
    languages: <Code2 className="text-sky-400" />,
    ai: <Brain className="text-emerald-400" />,
    backend: <Server className="text-indigo-400" />,
    databases: <Database className="text-amber-400" />,
    frontend: <Monitor className="text-pink-400" />,
    iot: <Radio className="text-cyan-400" />,
    devops: <Cpu className="text-teal-400" />
};

export default function Skills() {
    const { t: dictionary } = useLanguage();
    const t = dictionary.skills;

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
                {t.groups.map((group) => (
                    <motion.div
                        key={group.id}
                        className="card skill-card"
                        variants={itemVariants}
                        whileHover={{ y: -5, borderColor: 'var(--accent-primary)' }}
                    >
                        <div className="skill-header">
                            {SKILL_ICONS[group.id] || <Code2 className="text-sky-400" />}
                            <h4>{group.title}</h4>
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
