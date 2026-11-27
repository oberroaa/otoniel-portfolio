import { useLanguage } from '../context/LanguageContext';

export default function PrintView() {
    const { t } = useLanguage();

    return (
        <div className="pv-root">
            <table style={{ width: '100%', borderCollapse: 'collapse', borderSpacing: 0 }}>
                <thead>
                    <tr><td><div style={{ height: '1.5cm' }}></div></td></tr>
                </thead>
                <tbody>
                    <tr><td>
                        {/* ── HEADER ── */}
                        <header className="pv-header">
                            <img src="/profile.jpg" alt="Otoniel Berroa" className="pv-avatar" />
                            <div className="pv-header-info">
                                <h1 className="pv-name">OTONIEL BERROA</h1>
                                <p className="pv-role">{t.header.title}</p>
                                <div className="pv-tags">
                                    {t.header.roles.map((r, i) => <span key={i} className="pv-tag">{r}</span>)}
                                </div>
                                <div className="pv-contacts">
                                    <span>✉ oberroaa@gmail.com</span>
                                    <span>📍 {t.header.location}</span>
                                    <span>🔗 linkedin.com/in/otoniel-berroa</span>
                                    <span>💻 github.com/oberroaa</span>
                                </div>
                            </div>
                        </header>

                        <div className="pv-body">
                            {/* ── COL IZQUIERDA ── */}
                            <div className="pv-left">

                                {/* Perfil */}
                                <section className="pv-section">
                                    <h2 className="pv-section-title">{t.print.profile}</h2>
                                    <p className="pv-text">{t.header.description}</p>
                                    <p className="pv-text" style={{ marginTop: '0.3rem' }}>{t.header.profileDesc}</p>
                                </section>

                                {/* Experiencia */}
                                <section className="pv-section">
                                    <h2 className="pv-section-title">{t.experience.title}</h2>
                                    <div className="pv-exp-header">
                                        <strong className="pv-exp-role">{t.experience.role}</strong>
                                        <span className="pv-period">{t.experience.period}</span>
                                    </div>
                                    <p className="pv-text pv-italic">{t.experience.summary}</p>
                                    <div className="pv-exp-items">
                                        {t.experience.items.map((item, i) => (
                                            <div key={i} className="pv-exp-item">
                                                <span className="pv-bullet">▸</span>
                                                <div>
                                                    <strong>{item.title}:</strong>{' '}
                                                    <span className="pv-text">{item.desc}</span>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </section>

                                {/* Proyectos */}
                                <section className="pv-section">
                                    <h2 className="pv-section-title">{t.print.featuredProjects}</h2>
                                    {t.projects.items.map((p, i) => (
                                        <div key={p.id || i} className="pv-project">
                                            <strong className="pv-project-title">{p.title}</strong>
                                            <p className="pv-text">{p.description}</p>
                                            <p className="pv-tech"><em>{t.print.stackLabel} {p.tech}</em></p>
                                        </div>
                                    ))}
                                </section>
                            </div>

                            {/* ── COL DERECHA ── */}
                            <div className="pv-right">

                                {/* Habilidades */}
                                <section className="pv-section">
                                    <h2 className="pv-section-title">{t.skills.title}</h2>
                                    {t.skills.groups.map((g) => (
                                        <div key={g.id} className="pv-skill-group">
                                            <strong className="pv-skill-label">{g.title}</strong>
                                            <div className="pv-skill-pills">
                                                {g.items.map((s, j) => <span key={j} className="pv-pill">{s}</span>)}
                                            </div>
                                        </div>
                                    ))}
                                </section>

                                {/* Educación */}
                                <section className="pv-section">
                                    <h2 className="pv-section-title">{t.education.title}</h2>
                                    <strong className="pv-degree">{t.education.degree}</strong>
                                    <p className="pv-text">{t.education.university}</p>
                                    <p className="pv-text">{t.education.graduated}</p>
                                </section>

                                {/* Idiomas */}
                                <section className="pv-section">
                                    <h2 className="pv-section-title">{t.languages.title}</h2>
                                    <div className="pv-lang-row">
                                        <span className="pv-lang-name">{t.languages.spanish}</span>
                                        <span className="pv-pill">{t.languages.native}</span>
                                    </div>
                                    <div className="pv-lang-row">
                                        <span className="pv-lang-name">{t.languages.english}</span>
                                        <span className="pv-pill">{t.languages.basic}</span>
                                    </div>
                                </section>

                                {/* Contacto */}
                                <section className="pv-section">
                                    <h2 className="pv-section-title">{t.print.contact}</h2>
                                    <p className="pv-text">oberroaa@gmail.com</p>
                                    <p className="pv-text">linkedin.com/in/otoniel-berroa</p>
                                    <p className="pv-text">github.com/oberroaa</p>
                                    <p className="pv-text">{t.header.location}</p>
                                </section>
                            </div>
                        </div>
                    </td></tr>
                </tbody>
                <tfoot>
                    <tr><td><div style={{ height: '1.5cm' }}></div></td></tr>
                </tfoot>
            </table>
        </div>
    );
}
