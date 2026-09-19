export const projects = [
    {
        es: {
            title: "TUUCI Production Planner: Trazabilidad Industrial & IoT",
            description: "Sistema integral de trazabilidad y control de producción para manufactura de parasoles de alta gama. Combina ingestión asistida por cámara cenital USB (IPEVO V4K-PRO) con OCR en estación de corte, generación de rutas dinámicas por línea de producto, etiquetado QR/Code128, y orquestación de piso mediante escáneres inalámbricos Wi-Fi con pantallas OLED (modo LOTE e INDIVIDUAL). Impulsado por una máquina de estados finita (FSM) gobernada por datos y dashboard industrial en tiempo real con Socket.io y Microsoft Entra ID SSO."
        },
        en: {
            title: "TUUCI Production Planner: Industrial Traceability & IoT",
            description: "Comprehensive manufacturing execution and traceability platform for luxury parasol production. Features overhead USB camera (IPEVO V4K-PRO) ingestion with OCR at the cutting station, dynamic line routing, QR/Code128 barcode generation, and shop-floor execution via custom Wi-Fi scanners with OLED displays (supporting BATCH and PIECE modes). Powered by a data-driven finite state machine (FSM), real-time industrial KPI dashboard via Socket.io, and Microsoft Entra ID SSO."
        },
        tech: "Node.js, Express 5, React 19, TypeScript, Socket.io, SQLite (WAL) / PostgreSQL, Microsoft Entra ID SSO, Tailwind CSS, IoT Wi-Fi Scanners, Vitest",
        image: "/projects-showcase/tuuci-planner.png"
    },
    {
        es: {
            title: "TUUCI Operations Platform: IA & Gestión Industrial",
            description: "Plataforma integral de orquestación industrial. Combina un agente inteligente con Google Gemini Vision para extracción automatizada de PDFs complejos, un motor de reglas multicapa para validación de inventario y pedidos en tiempo real, control de stock por BIN/WIP/Pasillo, módulos de Carruseles y Bases, diseño de impresión de movimientos y notificaciones automáticas vía Meta WhatsApp Cloud API y Gmail API."
        },
        en: {
            title: "TUUCI Operations Platform: AI & Industrial Management",
            description: "End-to-end industrial orchestration platform. Integrates an AI agent with Google Gemini Vision for automated PDF parsing, a multi-layer business rules engine for real-time inventory and order validation, BIN/WIP/Aisle stock tracking, Carousel and Base modules, printable movement manifests, and automated notifications via Meta WhatsApp Cloud API and Gmail API."
        },
        tech: "Node.js 22, Express 5, Google Gemini Vision, MongoDB 7, Meta WhatsApp API, Gmail API, React 18, Tailwind CSS, Recharts, Vitest, Playwright, Docker",
        image: "/projects-showcase/gmail-pdf-agent.png"
    },
    {
        es: {
            title: "TUUCI Canopy Inspection: Control de Calidad AQL con IA",
            description: "Sistema de control de calidad de piso de planta para inspección unitaria de lonas de parasoles. Control de defectos con árbol de causas, muestreo estadístico AQL (Acceptable Quality Limit), disposición final y escaneo inteligente de hojas de ruta de producción asistido por IA generativa multimodal (Claude Opus vía OpenRouter). Arquitectura full-stack en Next.js 16 con autenticación empresarial Entra ID y PostgreSQL 17 vía Prisma 7."
        },
        en: {
            title: "TUUCI Canopy Inspection: AQL Quality Control with AI",
            description: "Shop-floor quality assurance system for individual canopy manufacturing inspection. Features hierarchical defect tracking, AQL (Acceptable Quality Limit) sampling, disposition workflows, and AI-assisted production sheet scanning using multimodal generative AI (Claude Opus via OpenRouter). Engineered with Next.js 16, enterprise Microsoft Entra ID SSO, and PostgreSQL 17 with Prisma 7."
        },
        tech: "Next.js 16, React 19, TypeScript 5.9, OpenRouter (Claude Opus), Prisma 7, PostgreSQL 17, Tailwind 4, Auth.js v5 (Entra ID), Docker",
        image: "/projects-showcase/canopy-inspection.png"
    },
    {
        es: {
            title: "ChronoWar: Card Combat Arena (Real-Time WebSockets)",
            description: "Juego de estrategia táctico con motor de combate Match-3 reactivo y multijugador en tiempo real con WebSockets (Socket.io). Tablero 8×8 con 4 razas, cascadas dinámicas con multiplicadores de combo, IA enemiga con ponderación racial, sistema de habilidades en JSON, mecánicas de veneno/escudo/curación y arquitectura backend modular en NestJS con TypeORM y MySQL/PostgreSQL."
        },
        en: {
            title: "ChronoWar: Card Combat Arena (Real-Time WebSockets)",
            description: "Tactical strategy game featuring a reactive Match-3 combat engine and real-time multiplayer via WebSockets (Socket.io). 8×8 board with 4 races, dynamic cascade combo multipliers, race-weighted AI opponent, JSON-driven skill trees, poison/shield/heal mechanics, and a modular NestJS backend architecture with TypeORM and MySQL/PostgreSQL."
        },
        tech: "React 19, TypeScript, NestJS 11, Socket.io, TypeORM, MySQL, PostgreSQL, Zustand, Framer Motion, Styled Components, Vite",
        image: "/projects-showcase/chronowar.png"
    },
    {
        es: {
            title: "Plataforma de Tokenización & Crowdfunding (KYC / ICO)",
            description: "Infraestructura financiera de alta disponibilidad para preventa de tokens y gestión de inversores. Diseñada con enfoque 'Security-First': validación estricta de esquemas con Zod, gestión de estado asíncrono con TanStack Query v5 y Zustand, autenticación JWT con control de tasa (rate-limiting) y flujo de verificación KYC automatizado con almacenamiento encriptado."
        },
        en: {
            title: "Tokenization & Crowdfunding Platform (KYC / ICO)",
            description: "High-availability financial infrastructure for token presales and investor onboarding. Engineered with a 'Security-First' paradigm: strict schema validation with Zod, asynchronous state management via TanStack Query v5 and Zustand, JWT authentication with rate-limiting, and an automated KYC verification flow with encrypted document storage."
        },
        tech: "Express, TypeScript, Prisma ORM 6, PostgreSQL, Zod, TanStack Query v5, Zustand, React, Tailwind CSS",
        image: "/projects-showcase/ico-platform.png"
    },
    {
        es: {
            title: "Algoritmos de Trading Cuantitativo (MT4 – MQL4)",
            description: "Sistemas de trading cuantitativo automatizado de nivel institucional. Implementa cobertura (hedging), monitoreo adaptativo de spreads, protección estricta de equidad, mapas de tickets para cierre optimizado y trailing stop dinámico. Integra análisis técnico multitemporal (EMA, MACD, RSI, Ichimoku, Bollinger, ZigZag) para ejecución de alta precisión y mínima latencia."
        },
        en: {
            title: "Quantitative Trading Algorithms (MT4 – MQL4)",
            description: "Institutional-grade automated quantitative trading systems. Implements dynamic hedging, adaptive spread monitoring, strict equity protection, ticket mapping for optimized order execution, and dynamic trailing stops. Integrates multi-timeframe technical analysis (EMA, MACD, RSI, Ichimoku, Bollinger, ZigZag) for low-latency market execution."
        },
        tech: "MQL4, MetaTrader 4, Quantitative Analysis, Risk Management Engine, Multi-Indicator Analysis",
        image: "/projects-showcase/trading-bot.png"
    },
    {
        es: {
            title: "AEI Fundición: Monitoreo Industrial (Symfony 7 & Laravel 12)",
            description: "Sistema industrial de monitorización y trazabilidad en tiempo real para el proceso de fundición y mezclado. Desarrollado en dos implementaciones completas e idénticas (Symfony 7 y Laravel 12) para demostrar dominio en ambos ecosistemas. Controla fases ('trompos') calculando volúmenes de colada, duraciones operativas y eficiencias con interfaces reactivas en Alpine.js y Tailwind CSS."
        },
        en: {
            title: "AEI Fundición: Industrial Monitoring (Symfony 7 & Laravel 12)",
            description: "Industrial real-time monitoring and traceability system for casting and mixing workflows. Developed in two complete and identical implementations (Symfony 7 and Laravel 12) showcasing dual-framework mastery. Monitors production phases calculating casting volumes, operational durations, and efficiencies with reactive Alpine.js and Tailwind CSS interfaces."
        },
        tech: "Symfony 7.4 / Laravel 12, PHP 8+, Tailwind CSS, Alpine.js, Doctrine / Eloquent ORM, SQLite",
        image: "/projects-showcase/aei-fundicion.png"
    },
    {
        es: {
            title: "AEI Sislog: Control de Logística y Almacén",
            description: "Plataforma corporativa para el control de entrada de mercancías y planificación logística ('SISLOG'). Integra autenticación unificada por LDAP corporativo. Automatiza la importación de datos a través de hojas de cálculo de gran tamaño (PhpSpreadsheet), gestionando facturas de importación/locales, listas de empaque, números de BL (conocimiento de embarque) y partes de entrada."
        },
        en: {
            title: "AEI Sislog: Logistics & Warehouse Control",
            description: "Enterprise platform for merchandise entry control and logistics planning ('SISLOG'). Integrates single sign-on via corporate LDAP. Automates data import from large Excel spreadsheets (PhpSpreadsheet), managing import/local invoices, packing lists, BL (Bill of Lading) numbers, and receiving logs."
        },
        tech: "Symfony 5.2, PHP, LDAP SSO, PhpSpreadsheet, KnpPaginator, Doctrine ORM, MySQL",
        image: "/projects-showcase/aei-sislog.png"
    }
];
