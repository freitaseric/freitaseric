(() => {
	/*
	 * EDITE SEUS DADOS AQUI (PORTFOLIO_DATA)
	 * Troque textos, projetos, experiências e links sem precisar alterar o HTML ou CSS.
	 */
	var PORTFOLIO_DATA = {
		contact: {
			email: "ericfreitas371@gmail.com",
			links: [
				{
					label: "GitHub",
					url: "https://github.com/freitaseric",
					placeholder: {
						"pt-BR": "GitHub",
						en: "GitHub",
					},
				},
				{
					label: "LinkedIn",
					url: "https://www.linkedin.com/in/eric-freitas-aa442a342/",
					placeholder: {
						"pt-BR": "LinkedIn",
						en: "LinkedIn",
					},
				},
				{
					label: {
						"pt-BR": "E-mail",
						en: "Email",
					},
					url: "mailto:ericfreitas371@gmail.com",
					placeholder: {
						"pt-BR": "E-mail",
						en: "Email",
					},
				},
			],
		},

		experience: [
			{
				period: {
					"pt-BR": "Atual · Projetos autorais e open source",
					en: "Present · Independent & open-source builds",
				},
				role: {
					"pt-BR": "Desenvolvimento Independente de Software",
					en: "Independent Software Development",
				},
				organization: {
					"pt-BR":
						"Produtos próprios e bibliotecas open source · Boa Vista, RR",
					en: "Proprietary products & open-source libraries · Boa Vista, Brazil",
				},
				summary: {
					"pt-BR":
						"Construção completa de aplicações web autohospedadas, apps nativos para macOS e ferramentas open source, conduzindo validação do problema, arquitetura, testes automatizados e documentação.",
					en: "End-to-end engineering of self-hosted web apps, native macOS software, and open-source tools, driving problem validation, system architecture, automated testing, and documentation.",
				},
			},
			{
				period: {
					"pt-BR": "Em andamento · Formação acadêmica",
					en: "In progress · Education",
				},
				role: {
					"pt-BR": "Análise e Desenvolvimento de Sistemas (ADS)",
					en: "Systems Analysis and Development (ADS)",
				},
				organization: {
					"pt-BR": "IFRR · Instituto Federal de Roraima · Boa Vista, RR",
					en: "IFRR · Federal Institute of Roraima · Boa Vista, Brazil",
				},
				summary: {
					"pt-BR":
						"Formação superior focada em engenharia de software, arquitetura de sistemas, bancos de dados e desenvolvimento fullstack.",
					en: "Undergraduate degree focused on software engineering, systems architecture, databases, and fullstack development.",
				},
			},
		],

		secondaryProjectIds: ["astris", "aresta"],

		/*
		 * Exemplo discreto exibido no canto superior do palco do Hero (por plataforma e por trilha).
		 * Use null para ocultar quando ainda não houver projeto público listado para aquela combinação.
		 */
		stageExamples: {
			web: {
				default: { name: "Trilha", href: "#projeto-trilha" },
				ts: null,
				elixir: { name: "Trilha", href: "#projeto-trilha" },
				go: { name: "DiscordKit", href: "#projeto-discordkit" },
			},
			mobile: {
				default: null,
				ts: null,
				elixir: null,
			},
			desktop: {
				default: { name: "ClaudeUsageTracker.app", href: "#projeto-claude" },
				swift: { name: "ClaudeUsageTracker.app", href: "#projeto-claude" },
				tauri: null,
			},
		},

		projects: {
			trilha: {
				title: "Trilha",
				meta: {
					"pt-BR": "Projeto pessoal · Aplicação web autohospedada",
					en: "Personal project · Self-hosted web app",
				},
				description: {
					"pt-BR":
						"Gestor autohospedado de projetos de software com histórico automático. Registra deploys, repositórios e eventos do GitHub em trilha de auditoria com o mínimo de digitação manual.",
					en: "Self-hosted software project tracker with automatic activity history. Logs deployments, repositories, and GitHub events in an audit trail with minimal manual typing.",
				},
				highlights: {
					"pt-BR": [
						"Arquitetura autohospedada single-user projetada para uso privado com mínimo esforço manual.",
						"Registro automático transacional de mudanças de status, conexões de repositório e deploys (sucesso/falha).",
						"Tabela polimórfica espelhando commits, PRs, issues, releases, milestones e workflows do GitHub para análise por agentes.",
						"Interface PWA em Phoenix LiveView + DaisyUI com PostgreSQL 18 e pipeline de CI no GitHub Actions.",
					],
					en: [
						"Single-user self-hosted architecture designed for private use with minimal manual input.",
						"Transactional automatic audit log for status transitions, repository links, and deployments (success/failure).",
						"Polymorphic GitHub mirror storing commits, PRs, issues, releases, milestones, and workflow runs for agent analysis.",
						"PWA interface built with Phoenix LiveView + DaisyUI, backed by PostgreSQL 18 and GitHub Actions CI.",
					],
				},
				stack:
					"Elixir · Phoenix LiveView · Ecto · PostgreSQL · Tailwind CSS · DaisyUI · PWA",
				links: [
					{
						labelKey: "dialogRepoLink",
						url: "https://github.com/freitaseric/trilha",
						primary: true,
					},
				],
			},
			claude: {
				title: "ClaudeUsageTracker",
				meta: {
					"pt-BR": "Projeto pessoal · App nativo macOS (Menu Bar)",
					en: "Personal project · Native macOS Menu Bar app",
				},
				description: {
					"pt-BR":
						"Aplicativo nativo na barra de menus do macOS para acompanhar a sessão de 5h e a cota semanal do Claude, com histórico de 24h em Swift Charts, projeção linear de limite, alertas em 80%/95% e atalho ⌃⌥⌘U.",
					en: "Native macOS menu bar application to track your 5-hour Claude session and weekly quota in real time, with 24h Swift Charts history, linear limit projection, 80%/95% alerts, and ⌃⌥⌘U global hotkey.",
				},
				highlights: {
					"pt-BR": [
						"Agente discreto na barra de menus (LSUIElement, oculto do Dock) exibindo consumo da sessão de 5h e cota de 7 dias.",
						"Gráfico das últimas 24h com Swift Charts, persistência de 7 dias em SwiftData e regressão linear estimando quando atinge 100%.",
						"Notificações locais em 80%, 95% e no reset da sessão, atalho global ⌃⌥⌘U e opção Iniciar no login (SMAppService).",
						"Zero dependências externas: login via WKWebView com cookies protegidos no Keychain, App Sandbox e testes unitários e de UI.",
					],
					en: [
						"Menu bar agent (LSUIElement, hidden from the Dock) showing live 5-hour session and 7-day weekly usage with reset countdowns.",
						"24-hour Swift Charts history backed by 7-day SwiftData storage and linear regression projection to 100%.",
						"Local macOS notifications at 80%, 95%, and session reset, global hotkey ⌃⌥⌘U, and launch-at-login via SMAppService.",
						"Zero third-party dependencies: WKWebView authentication stored in macOS Keychain, App Sandbox, plus unit and UI test suites.",
					],
				},
				stack: "Swift · SwiftUI · SwiftData · Swift Charts · macOS",
				links: [
					{
						labelKey: "dialogRepoLink",
						url: "https://github.com/freitaseric/ClaudeUsageTracker",
						primary: true,
					},
				],
			},
			discordkit: {
				title: "DiscordKit",
				meta: {
					"pt-BR": "Open source · v0.1.0 · MIT · Biblioteca Go",
					en: "Open source · v0.1.0 · MIT · Go library",
				},
				description: {
					"pt-BR":
						"Camada ergonômica em Go sobre o discordgo sem esconder seus tipos nativos. Traz router unificado, custom_id parametrizado, DSL tipada com diff/sync de comandos, Components V2 e máquina de estados de resposta.",
					en: "Ergonomic Go framework layer built on top of discordgo while preserving native domain types. Provides unified routing, parameterized custom_ids, typed command DSL with diff/sync, Components V2, and response lifecycle safety.",
				},
				highlights: {
					"pt-BR": [
						"Router unificado para slash commands, componentes, modais e autocomplete, com grupos e middlewares (Recovery, Logging, permissões).",
						"Rotas parametrizadas em custom_id (ex.: /jobs/:jobID/cancel) com validação automática do limite de 100 caracteres do Discord.",
						"DSL tipada de comandos com validação em build-time e DiffCommands/SyncCommands para sincronizar com chamadas mínimas à API.",
						"Builders para Components V2, modais com FileUpload, máquina de estados evitando respostas duplicadas e cookbook bilíngue.",
					],
					en: [
						"Unified router for slash commands, components, modals, and autocomplete with route groups and middleware (Recovery, Logging, permissions).",
						"Parameterized custom_id routing (e.g., /jobs/:jobID/cancel) with escaping and Discord 100-character limit validation.",
						"Typed command DSL with build-time checks plus DiffCommands/SyncCommands for minimal-diff API synchronization.",
						"Components V2 DSL, modal forms with FileUpload, response lifecycle state machine preventing double-acknowledges, and bilingual cookbook.",
					],
				},
				stack: "Go · discordgo",
				links: [
					{
						labelKey: "dialogRepoLink",
						url: "https://github.com/freitaseric/discordkit",
						primary: true,
					},
					{
						labelKey: "dialogDocsLink",
						url: "https://discordkit.freitaseric.com",
						primary: false,
					},
				],
			},
			astris: {
				title: "Astris",
				badge: {
					"pt-BR": "Open source · MIT",
					en: "Open source · MIT",
				},
				meta: {
					"pt-BR": "Projeto open source · Framework web fullstack em Bun",
					en: "Open-source project · Fullstack Bun web framework",
				},
				description: {
					"pt-BR":
						"Framework web fullstack em TypeScript construído 100% sobre Bun, com roteamento baseado em arquivos, APIs tipadas, SSR + hidratação SPA e compilação em binário único.",
					en: "Fullstack TypeScript web framework built 100% on Bun, featuring file-based routing, type-safe APIs, SSR with SPA client hydration, and single-executable native binary builds.",
				},
				highlights: {
					"pt-BR": [
						"Roteamento baseado em arquivos (page.tsx, route.ts e rotas dinâmicas [id]/page.tsx).",
						"Endpoints de API tipados integrados com renderização no servidor (SSR) e hidratação no cliente.",
						"Distribuição simplificada com compilação para executável nativo único via Bun.",
						"Arquitetura em monorepo Turborepo com pacotes modulares (@astrisjs/cli, core, server e web).",
					],
					en: [
						"File-based routing convention (page.tsx, route.ts, and dynamic [id]/page.tsx routes).",
						"Type-safe API routes paired with server-side rendering (SSR) and SPA client hydration.",
						"Streamlined deployment via single-executable native binary builds powered by Bun.",
						"Modular Turborepo monorepo separating @astrisjs/cli, core, server, and web packages.",
					],
				},
				stack: "TypeScript · Bun · Turborepo · Biome",
				links: [
					{
						labelKey: "dialogRepoLink",
						url: "https://github.com/astrisjs/astris.js",
						primary: true,
					},
				],
			},
			aresta: {
				title: "Aresta",
				badge: {
					"pt-BR": "Arquivado · AGPL-3.0",
					en: "Archived · AGPL-3.0",
				},
				archived: true,
				meta: {
					"pt-BR":
						"Projeto arquivado · Plataforma autohospedada de agentes de IA",
					en: "Archived project · Self-hosted AI agent platform",
				},
				description: {
					"pt-BR":
						"Plataforma autohospedada em Go para criar e executar agentes de IA especializados com Ollama. Arquivado deliberadamente para priorizar a validação do problema antes de construir.",
					en: "Self-hosted Go platform for building and running specialized AI agents with Ollama. Intentionally archived as a product lesson to validate the problem before building.",
				},
				highlights: {
					"pt-BR": [
						"Interface web renderizada no servidor em Go com templ e HTMX integrada à API HTTP.",
						"Persistência em PostgreSQL 18 com queries tipadas geradas por sqlc sobre pgx/v5 e migrações com goose.",
						"Execução local de modelos com Ollama e ambiente reproduzível via Docker Compose e Makefile.",
						"Suíte versionada de testes de contrato de API executada com Bruno CLI.",
					],
					en: [
						"Server-rendered Go web interface using templ and HTMX alongside an HTTP API.",
						"PostgreSQL 18 persistence with type-safe SQL codegen via sqlc over pgx/v5 and goose migrations.",
						"Local LLM execution with Ollama and reproducible workflows via Docker Compose and Makefile.",
						"Versioned API contract test suite automated with Bruno CLI.",
					],
				},
				stack: "Go · templ · HTMX · PostgreSQL · sqlc · Ollama · Bruno CLI",
				links: [
					{
						labelKey: "dialogRepoLink",
						url: "https://github.com/freitaseric/aresta",
						primary: true,
					},
				],
			},
		},

		i18n: {
			"pt-BR": {
				pageTitle: "Eric Freitas Sampaio · Desenvolvedor Full Stack",
				pageDescription:
					"Portfólio profissional de Eric Freitas Sampaio, desenvolvedor fullstack versátil com experiência em Web, Mobile e Desktop.",
				skipToContent: "Pular para o conteúdo",
				navLabel: "Navegação principal",
				mobileNavLabel: "Navegação móvel",
				langLabel: "Selecionar idioma",
				menuOpenLabel: "Abrir menu",
				menuCloseLabel: "Fechar menu",
				navProjects: "Projetos",
				navStack: "Stack",
				navJourney: "Trajetória",
				navContact: "Contato",
				heroSubtitle:
					"Desenvolvedor fullstack construindo produtos próprios e ferramentas open source para Web, Mobile e Desktop.",
				heroCta: "Explorar projetos",
				heroStageAria: "Demonstração multiplataforma",
				platformSwitcherAria: "Selecionar plataforma",
				stageCaptionHint: "Passe o cursor ou clique para conectar cada stack",
				trackCaptionTs: "Ecossistema TypeScript · Fullstack ponta a ponta",
				trackCaptionElixir:
					"Ecossistema Elixir e Phoenix · Tempo real e alta concorrência",
				trackCaptionGo: "Ecossistema Go · Serviços enxutos e SQL tipado",
				trackCaptionSwift:
					"Ecossistema Apple nativo · Swift, SwiftUI e SwiftData",
				trackCaptionTauri:
					"Ecossistema Tauri · Core nativo em Rust e interface em TypeScript",
				stageExampleFeatured: "Em destaque:",
				stageExampleStack: "Exemplo:",
				surfaceWebFrontendTitle: "Frontend",
				surfaceWebServerTitle: "Servidor",
				surfaceWebDataTitle: "Dados",
				surfaceMobileUiTitle: "App",
				surfaceMobileApiTitle: "API",
				surfaceMobileDataTitle: "Dados",
				archMobileTargets: "Expo Router · UI multiplataforma",
				surfaceDesktopUiTitle: "Interface",
				surfaceDesktopSystemTitle: "Sistema",
				surfaceDesktopDataTitle: "Dados",
				archDesktopSystem: "Tauri Core · WebView",
				archDesktopSqlite: "Rust · Banco local",
				projectsHeading: "Projetos selecionados",
				trilhaMeta: "Projeto pessoal · Aplicação web autohospedada",
				trilhaDesc:
					"Gestor autohospedado de projetos de software com histórico automático. Registra deploys, repositórios e eventos do GitHub em trilha de auditoria com o mínimo de digitação manual.",
				trilhaPreviewAria: "Prévia interativa do projeto Trilha",
				trilhaTask1: "Conectar repositório e espelhar eventos do GitHub",
				trilhaTask2: "Registrar deploy em produção (PostgreSQL 18)",
				trilhaTask3: "Auditar histórico automático de status",
				trilhaTask4: "Exportar relatório do período (JSON / CSV)",
				trilhaHint: "Clique nos marcos acima para testar o acompanhamento.",
				claudeMeta: "Projeto pessoal · App nativo macOS (Menu Bar)",
				claudeDesc:
					"Aplicativo nativo na barra de menus do macOS para acompanhar a sessão de 5h e a cota semanal do Claude, com histórico de 24h em Swift Charts, projeção linear de limite, alertas em 80%/95% e atalho ⌃⌥⌘U.",
				claudePreviewAria: "Simulador do aplicativo ClaudeUsageTracker",
				planSwitcherAria: "Plano Claude",
				claudeRemaining: "Sessão atual (5h) · disponível",
				claudeSessionLabel: "Uso semanal (7 dias)",
				claudeHint:
					"Alertas em 80% e 95% · Histórico 24h em Swift Charts · Atalho ⌃⌥⌘U",
				claudeResetPro: "Renova em 2h 40m",
				claudeResetMax: "Renova em 4h 15m",
				claudeResetUltra: "Renova em 6h 00m",
				discordkitMeta: "Open source · v0.1.0 · MIT · Biblioteca Go",
				discordkitDesc:
					"Camada ergonômica em Go sobre o discordgo sem esconder seus tipos nativos. Traz router unificado, custom_id parametrizado, DSL tipada com diff/sync de comandos, Components V2 e máquina de estados de resposta.",
				discordkitPreviewAria: "Prévia interativa do DiscordKit",
				dkTabsAria: "Recursos do DiscordKit",
				dkCaptionRouter:
					"Router unificado com parâmetros em custom_id e middlewares tipados.",
				dkCaptionSync:
					"Sincronização declarativa com diff mínimo antes de chamar a API do Discord.",
				dkCaptionComponents:
					"DSL direta para Components V2 validada antes do envio.",
				docsLink: "Documentação",
				moreProjectsHeading: "Mais projetos e experimentos",
				viewDetails: "Ver detalhes",
				stackHeading: "Stack técnica",
				stackFilterAria: "Filtrar por camada técnica",
				filterAll: "Tudo",
				filterDatabase: "Banco de dados",
				stackDatabaseTitle: "Banco de dados",
				stackWebNote:
					"Interfaces rápidas, acessíveis e aplicações fullstack orientadas a produto.",
				stackBackendNote:
					"APIs de baixa latência, processos concorrentes, CLIs e serviços resilientes.",
				stackMobileNote:
					"Aplicativos multiplataforma com entrega contínua para iOS e Android.",
				stackDesktopNote:
					"Apps nativos leves integrados ao sistema operacional.",
				stackDatabaseNote:
					"Persistência local embarcada e modelagem relacional escalável.",
				journeyHeading: "Trajetória",
				journeyIntro:
					"Formação acadêmica e desenvolvimento autoral de produtos próprios e bibliotecas open source.",
				contactHeading: "Vamos conversar",
				contactLead:
					"Disponível para projetos sob medida, colaborações técnicas e oportunidades fullstack em Web, Mobile e Desktop.",
				copyEmailBtn: "Copiar e-mail",
				emailCopied: "E-mail copiado para a área de transferência.",
				emailCopyManual: "E-mail pronto em app.js: ",
				colophonCopy:
					"© 2026 Eric Freitas Sampaio. Construído em HTML, CSS e JavaScript.",
				backToTop: "Voltar ao topo",
				dialogCloseLabel: "Fechar janela",
				dialogRepoLink: "Abrir repositório",
				dialogDocsLink: "Documentação",
				dialogTabsAria: "Seções do projeto",
				dialogTabOverview: "Visão geral",
				dialogTabArch: "Arquitetura",
				dialogTabRun: "Uso rápido",
				dialogCopyCmd: "Copiar",
				dialogCopied: "Copiado",
				dialogPrev: "Projeto anterior",
				dialogNext: "Próximo projeto",
				specLang: "Linguagem",
				specLicense: "Licença",
				specStatus: "Status",
				specDb: "Banco de dados",
				specCi: "Integração contínua",
				specDeploy: "Implantação",
				specSecurity: "Segurança",
				specTests: "Testes",
				specInstall: "Instalação",
				specRelease: "Versão",
				specRuntime: "Runtime",
				specMonorepo: "Monorepo",
				dialogRepoPlaceholder:
					"Link do repositório ou demonstração pode ser adicionado em PORTFOLIO_DATA no arquivo app.js.",
			},
			en: {
				pageTitle: "Eric Freitas Sampaio · Full Stack Developer",
				pageDescription:
					"Portfolio of Eric Freitas Sampaio, a versatile fullstack developer with hands-on experience across Web, Mobile, and Desktop.",
				skipToContent: "Skip to content",
				navLabel: "Main navigation",
				mobileNavLabel: "Mobile navigation",
				langLabel: "Select language",
				menuOpenLabel: "Open menu",
				menuCloseLabel: "Close menu",
				navProjects: "Projects",
				navStack: "Stack",
				navJourney: "Journey",
				navContact: "Contact",
				heroSubtitle:
					"Fullstack developer building proprietary products and open-source tools across Web, Mobile, and Desktop.",
				heroCta: "Explore projects",
				heroStageAria: "Cross-platform showcase",
				platformSwitcherAria: "Select platform",
				stageCaptionHint:
					"Hover or click any layer to trace the connected stack",
				trackCaptionTs: "TypeScript ecosystem · End-to-end fullstack",
				trackCaptionElixir:
					"Elixir & Phoenix ecosystem · Real-time and fault-tolerant",
				trackCaptionGo: "Go ecosystem · Lean services and type-safe SQL",
				trackCaptionSwift:
					"Native Apple ecosystem · Swift, SwiftUI, and SwiftData",
				trackCaptionTauri:
					"Tauri ecosystem · Rust native core with TypeScript UI",
				stageExampleFeatured: "Featured:",
				stageExampleStack: "Example:",
				surfaceWebFrontendTitle: "Frontend",
				surfaceWebServerTitle: "Server",
				surfaceWebDataTitle: "Data",
				surfaceMobileUiTitle: "App",
				surfaceMobileApiTitle: "API",
				surfaceMobileDataTitle: "Data",
				archMobileTargets: "Expo Router · Cross-platform UI",
				surfaceDesktopUiTitle: "Interface",
				surfaceDesktopSystemTitle: "System",
				surfaceDesktopDataTitle: "Data",
				archDesktopSystem: "Tauri Core · WebView",
				archDesktopSqlite: "Rust · Local storage",
				projectsHeading: "Selected projects",
				trilhaMeta: "Personal project · Self-hosted web app",
				trilhaDesc:
					"Self-hosted software project tracker with automatic activity history. Logs deployments, repositories, and GitHub events in an audit trail with minimal manual typing.",
				trilhaPreviewAria: "Interactive preview of Trilha",
				trilhaTask1: "Connect repository and mirror GitHub events",
				trilhaTask2: "Log production deployment (PostgreSQL 18)",
				trilhaTask3: "Audit automatic status history",
				trilhaTask4: "Export period report (JSON / CSV)",
				trilhaHint:
					"Click the milestones above to test live progress tracking.",
				claudeMeta: "Personal project · Native macOS Menu Bar app",
				claudeDesc:
					"Native macOS menu bar application to track your 5-hour Claude session and weekly quota in real time, with 24h Swift Charts history, linear limit projection, 80%/95% alerts, and ⌃⌥⌘U global hotkey.",
				claudePreviewAria: "ClaudeUsageTracker simulator",
				planSwitcherAria: "Claude plan",
				claudeRemaining: "Current 5h session · available",
				claudeSessionLabel: "Weekly usage (7 days)",
				claudeHint: "80% & 95% alerts · 24h Swift Charts history · ⌃⌥⌘U hotkey",
				claudeResetPro: "Resets in 2h 40m",
				claudeResetMax: "Resets in 4h 15m",
				claudeResetUltra: "Resets in 6h 00m",
				discordkitMeta: "Open source · v0.1.0 · MIT · Go library",
				discordkitDesc:
					"Ergonomic Go framework layer built on top of discordgo while preserving native domain types. Provides unified routing, parameterized custom_ids, typed command DSL with diff/sync, Components V2, and response lifecycle safety.",
				discordkitPreviewAria: "DiscordKit interactive preview",
				dkTabsAria: "DiscordKit features",
				dkCaptionRouter:
					"Unified interaction router with parameterized custom_id routes and middleware.",
				dkCaptionSync:
					"Declarative command sync computing minimal diffs before calling the Discord API.",
				dkCaptionComponents:
					"Direct Components V2 DSL validated before sending messages.",
				docsLink: "Documentation",
				moreProjectsHeading: "More projects & experiments",
				viewDetails: "View details",
				stackHeading: "Technical stack",
				stackFilterAria: "Filter by technical layer",
				filterAll: "All",
				filterDatabase: "Databases",
				stackDatabaseTitle: "Databases",
				stackWebNote:
					"Fast, accessible interfaces and product-focused fullstack web applications.",
				stackBackendNote:
					"Low-latency APIs, concurrent processes, CLIs, and resilient backend services.",
				stackMobileNote:
					"Cross-platform mobile applications with streamlined iOS and Android delivery.",
				stackDesktopNote:
					"Lightweight native desktop apps deeply integrated with the operating system.",
				stackDatabaseNote:
					"Embedded local persistence and scalable relational data modeling.",
				journeyHeading: "Journey",
				journeyIntro:
					"Academic background and independent development of proprietary products and open-source libraries.",
				contactHeading: "Let's talk",
				contactLead:
					"Open to tailored software builds, technical collaborations, and fullstack roles across Web, Mobile, and Desktop.",
				copyEmailBtn: "Copy email",
				emailCopied: "Email copied to your clipboard.",
				emailCopyManual: "Email configured in app.js: ",
				colophonCopy:
					"© 2026 Eric Freitas Sampaio. Built with HTML, CSS, and JavaScript.",
				backToTop: "Back to top",
				dialogCloseLabel: "Close dialog",
				dialogRepoLink: "Open repository",
				dialogDocsLink: "Documentation",
				dialogTabsAria: "Project sections",
				dialogTabOverview: "Overview",
				dialogTabArch: "Architecture",
				dialogTabRun: "Quick start",
				dialogCopyCmd: "Copy",
				dialogCopied: "Copied",
				dialogPrev: "Previous project",
				dialogNext: "Next project",
				specLang: "Language",
				specLicense: "License",
				specStatus: "Status",
				specDb: "Database",
				specCi: "Continuous integration",
				specDeploy: "Deployment",
				specSecurity: "Security",
				specTests: "Tests",
				specInstall: "Install",
				specRelease: "Release",
				specRuntime: "Runtime",
				specMonorepo: "Monorepo",
				dialogRepoPlaceholder:
					"Repository or live demo link can be added inside PORTFOLIO_DATA in app.js.",
			},
		},
	};

	var PROJECT_ORDER = ["trilha", "claude", "discordkit", "astris", "aresta"];

	/*
	 * Detalhes extras exibidos no modal: fluxo de arquitetura, especificações e comando de uso.
	 * Valores como string são iguais nos dois idiomas; use { "pt-BR": "", en: "" } quando precisar traduzir.
	 */
	var PROJECT_DETAILS = {
		trilha: {
			accent: "#FF4D2A",
			flow: [
				["GitHub", "Issues · PRs · Releases"],
				["Ecto", "Projects · Github · Activities"],
				["PostgreSQL 18", "jsonb · UUID"],
				["LiveView", "PWA · DaisyUI"],
			],
			specs: [
				["specLang", "Elixir (83%)"],
				["specDb", "PostgreSQL 18"],
				["specCi", "GitHub Actions"],
				[
					"specDeploy",
					{ "pt-BR": "mix release + systemd", en: "mix release + systemd" },
				],
			],
			cmd: {
				label: { "pt-BR": "Ambiente local", en: "Local environment" },
				lines: ["docker compose up -d", "mix setup", "mix phx.server"],
				note: {
					"pt-BR":
						"Abre em localhost:4000 com PostgreSQL 18 no Docker Compose.",
					en: "Opens at localhost:4000 with PostgreSQL 18 on Docker Compose.",
				},
			},
		},
		claude: {
			accent: "#FF4D2A",
			flow: [
				["claude.ai", "WKWebView"],
				["ClaudeAPIService", "URLSession · Keychain"],
				["SwiftData", "7 dias de histórico"],
				["MenuBarExtra", "SwiftUI · Swift Charts"],
			],
			specs: [
				["specLang", "Swift"],
				["specSecurity", "App Sandbox + Hardened Runtime"],
				[
					"specTests",
					{ "pt-BR": "13 arquivos unitários + UI", en: "13 unit files + UI" },
				],
				["specInstall", "install.sh"],
			],
			cmd: {
				label: { "pt-BR": "Build e instalação", en: "Build and install" },
				lines: [
					"git clone https://github.com/freitaseric/ClaudeUsageTracker",
					"cd ClaudeUsageTracker",
					"./install.sh",
				],
				note: {
					"pt-BR":
						"Compila em Release, copia para /Applications, verifica a assinatura e abre o app.",
					en: "Builds in Release, copies to /Applications, verifies the signature, and launches the app.",
				},
			},
		},
		discordkit: {
			accent: "#38BDF8",
			flow: [
				["Interaction", "Slash · Componente · Modal"],
				["Router", "Middleware · custom_id"],
				["Context", "Ciclo de resposta"],
				["discordgo", "API do Discord"],
			],
			specs: [
				["specLang", "Go"],
				["specLicense", "MIT"],
				["specRelease", "v0.1.0"],
				["specDeploy", "discordkit.freitaseric.com"],
			],
			cmd: {
				label: { "pt-BR": "Instalação", en: "Install" },
				lines: ["go get github.com/freitaseric/discordkit"],
				note: {
					"pt-BR": "Requer Go 1.26 ou superior.",
					en: "Requires Go 1.26 or newer.",
				},
			},
		},
		astris: {
			accent: "#4C7BFF",
			flow: [
				["Rotas", "page.tsx · route.ts"],
				["@astrisjs/core", "Roteamento tipado"],
				["@astrisjs/server", "SSR + hidratação"],
				["Binário único", "bun build"],
			],
			specs: [
				["specLang", "TypeScript"],
				["specLicense", "MIT"],
				["specRuntime", "Bun"],
				["specMonorepo", "Turborepo + Changesets"],
			],
			cmd: {
				label: { "pt-BR": "Novo projeto", en: "New project" },
				lines: ["bunx @astris/cli init my-app"],
				note: {
					"pt-BR":
						"Cria a estrutura com roteamento por arquivos pronta para rodar.",
					en: "Scaffolds a file-routing project ready to run.",
				},
			},
		},
		aresta: {
			accent: "#FF4D2A",
			flow: [
				["templ + HTMX", "UI no servidor"],
				["Servidor Go", "HTTP API"],
				["sqlc + pgx", "PostgreSQL 18"],
				["Ollama", "Modelos locais"],
			],
			specs: [
				["specLang", "Go"],
				["specLicense", "AGPL-3.0"],
				[
					"specStatus",
					{ "pt-BR": "Arquivado em set 2026", en: "Archived Sep 2026" },
				],
				["specTests", "Bruno CLI"],
			],
			cmd: {
				label: { "pt-BR": "Ambiente local", en: "Local environment" },
				lines: ["docker compose up -d", "make build", "./bin/aresta"],
				note: {
					"pt-BR":
						"Serve a interface em localhost:8080. Projeto arquivado, mantido como referência.",
					en: "Serves the UI at localhost:8080. Archived project kept as reference.",
				},
			},
		},
	};

	var DISCORDKIT_TABS = {
		router: {
			captionKey: "dkCaptionRouter",
			code: [
				"r := discordkit.NewRouter()",
				"r.Use(discordkit.Recovery(), discordkit.Logging(log))",
				'r.Command("ping", handlePing)',
				'r.Component("/jobs/:jobID/cancel", handleCancel)',
			].join("\n"),
		},
		sync: {
			captionKey: "dkCaptionSync",
			code: [
				'cmd := discordkit.Slash("deploy", "Trigger release").',
				'    Option(discordkit.String("env", "Target").Required())',
				"plan := discordkit.DiffCommands(remote, []*discordkit.Command{cmd})",
				"_, err := discordkit.SyncCommands(session, appID, guildID, plan)",
			].join("\n"),
		},
		components: {
			captionKey: "dkCaptionComponents",
			code: [
				"msg := discordkit.NewMessage().Components(",
				"    discordkit.Container(",
				'        discordkit.Text("## Build #42 ready"),',
				'        discordkit.Row(discordkit.Button("Approve", "/jobs/42/approve")),',
				"    ),",
				")",
			].join("\n"),
		},
	};

	var PLAN_DATA = {
		pro: {
			remainingPct: 68,
			sessionPct: 32,
			resetKey: "claudeResetPro",
		},
		max: {
			remainingPct: 84,
			sessionPct: 16,
			resetKey: "claudeResetMax",
		},
		ultra: {
			remainingPct: 93,
			sessionPct: 7,
			resetKey: "claudeResetUltra",
		},
	};

	var state = {
		lang: "pt-BR",
		surface: "web",
		lockedTrack: null,
		previewTrack: null,
		plan: "pro",
		dkTab: "router",
		stackFilter: "all",
		activeProjectId: null,
		dialogTab: "overview",
		dialogCmdText: "",
		lastFocusedTrigger: null,
	};

	var reducedMotionQuery = window.matchMedia(
		"(prefers-reduced-motion: reduce)",
	);

	function getSavedLanguage() {
		try {
			var saved = window.localStorage.getItem("eric_portfolio_lang");
			if (saved === "pt-BR" || saved === "en") {
				return saved;
			}
		} catch (err) {
			// Ignore storage errors in restricted contexts
		}
		return "pt-BR";
	}

	function saveLanguage(lang) {
		try {
			window.localStorage.setItem("eric_portfolio_lang", lang);
		} catch (err) {
			// Ignore storage errors in restricted contexts
		}
	}

	function t(key) {
		var dict = PORTFOLIO_DATA.i18n[state.lang] || PORTFOLIO_DATA.i18n["pt-BR"];
		return dict[key] || "";
	}

	function positionSegmentedThumb(group) {
		if (!group) {
			return;
		}
		var thumb = group.querySelector(".segmented-thumb");
		var activeBtn = group.querySelector(".segmented-btn.is-active");
		if (!thumb || !activeBtn) {
			return;
		}
		var offsetLeft = activeBtn.offsetLeft;
		var width = activeBtn.offsetWidth;
		thumb.style.width = width + "px";
		thumb.style.transform = "translateX(" + (offsetLeft - 4) + "px)";
	}

	function positionAllThumbs() {
		var groups = document.querySelectorAll(".segmented");
		for (var i = 0; i < groups.length; i += 1) {
			positionSegmentedThumb(groups[i]);
		}
	}

	function renderJourney() {
		var container = document.getElementById("journey-list");
		if (!container) {
			return;
		}
		container.innerHTML = "";
		var entries = PORTFOLIO_DATA.experience;
		for (var i = 0; i < entries.length; i += 1) {
			var item = entries[i];
			var row = document.createElement("article");
			row.className = "journey-row";

			var period = document.createElement("p");
			period.className = "journey-period";
			period.textContent = item.period[state.lang];

			var body = document.createElement("div");

			var role = document.createElement("h3");
			role.className = "journey-role";
			role.textContent = item.role[state.lang];

			var org = document.createElement("p");
			org.className = "journey-org";
			org.textContent = item.organization[state.lang];

			var summary = document.createElement("p");
			summary.className = "journey-summary";
			summary.textContent = item.summary[state.lang];

			body.appendChild(role);
			body.appendChild(org);
			body.appendChild(summary);

			row.appendChild(period);
			row.appendChild(body);
			container.appendChild(row);
		}
	}

	function renderContactLinks() {
		var list = document.getElementById("contact-links");
		if (!list) {
			return;
		}
		list.innerHTML = "";
		var links = PORTFOLIO_DATA.contact.links;
		for (var i = 0; i < links.length; i += 1) {
			var item = links[i];
			var li = document.createElement("li");

			if (item.url) {
				var anchor = document.createElement("a");
				anchor.className = "contact-link";
				anchor.href = item.url;
				anchor.textContent =
					typeof item.label === "object" ? item.label[state.lang] : item.label;
				if (item.url.indexOf("http") === 0) {
					anchor.target = "_blank";
					anchor.rel = "noopener noreferrer";
				}
				li.appendChild(anchor);
			} else {
				var placeholder = document.createElement("span");
				placeholder.className = "contact-placeholder";
				placeholder.textContent = item.placeholder[state.lang];
				li.appendChild(placeholder);
			}

			list.appendChild(li);
		}
	}

	var TRACK_CAPTION_KEYS = {
		ts: "trackCaptionTs",
		elixir: "trackCaptionElixir",
		go: "trackCaptionGo",
		swift: "trackCaptionSwift",
		tauri: "trackCaptionTauri",
	};

	function bindSegmentedKeyboard(container, onSelect) {
		if (!container) {
			return;
		}
		var buttons = container.querySelectorAll(".segmented-btn");
		for (var i = 0; i < buttons.length; i += 1) {
			buttons[i].addEventListener("keydown", function (event) {
				var index = Array.prototype.indexOf.call(buttons, this);
				var nextIndex = -1;
				if (event.key === "ArrowRight" || event.key === "ArrowDown") {
					nextIndex = (index + 1) % buttons.length;
				} else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
					nextIndex = (index - 1 + buttons.length) % buttons.length;
				} else if (event.key === "Home") {
					nextIndex = 0;
				} else if (event.key === "End") {
					nextIndex = buttons.length - 1;
				}
				if (nextIndex !== -1) {
					event.preventDefault();
					var targetBtn = buttons[nextIndex];
					targetBtn.focus();
					onSelect(targetBtn);
				}
			});
		}
	}

	function updateStageCaption() {
		var captionEl = document.getElementById("stage-caption");
		var activeTrack = state.previewTrack || state.lockedTrack;
		if (captionEl) {
			var key =
				(activeTrack && TRACK_CAPTION_KEYS[activeTrack]) || "stageCaptionHint";
			captionEl.textContent = t(key);
		}

		var exampleEl = document.getElementById("arch-example");
		var prefixEl = document.getElementById("arch-example-prefix");
		var nameEl = document.getElementById("arch-example-name");
		if (!exampleEl || !prefixEl || !nameEl) {
			return;
		}

		var surfaceMap =
			(PORTFOLIO_DATA.stageExamples &&
				PORTFOLIO_DATA.stageExamples[state.surface]) ||
			null;
		var example = null;
		if (surfaceMap) {
			example = activeTrack ? surfaceMap[activeTrack] : surfaceMap.default;
		}

		if (example && example.name && example.href) {
			prefixEl.textContent = t(
				activeTrack ? "stageExampleStack" : "stageExampleFeatured",
			);
			nameEl.textContent = example.name;
			exampleEl.setAttribute("href", example.href);
			exampleEl.hidden = false;
		} else {
			exampleEl.hidden = true;
		}
	}

	var TRACK_COLORS = {
		ts: "#4C7BFF",
		tauri: "#4C7BFF",
		elixir: "#FF4D2A",
		swift: "#FF4D2A",
		go: "#38BDF8",
	};

	function withViewTransition(fn) {
		if (
			typeof document.startViewTransition === "function" &&
			!reducedMotionQuery.matches &&
			!document.hidden
		) {
			try {
				document.startViewTransition(fn);
				return;
			} catch (err) {
				// Fallback synchronously below
			}
		}
		fn();
	}

	function drawArchWires() {
		var svg = document.getElementById("arch-wires");
		var viewport = document.getElementById("stage-viewport");
		var panel = document.getElementById("stage-panel-" + state.surface);
		if (!svg || !viewport || !panel || reducedMotionQuery.matches) {
			return;
		}

		while (svg.firstChild) {
			svg.removeChild(svg.firstChild);
		}

		var activeTrack = state.previewTrack || state.lockedTrack;
		if (!activeTrack) {
			return;
		}

		var lanes = panel.querySelectorAll(".arch-lane");
		if (lanes.length < 2) {
			return;
		}

		var vpRect = viewport.getBoundingClientRect();
		if (!vpRect.width || !vpRect.height) {
			return;
		}

		// Skip wire drawing when lanes are stacked vertically (mobile / narrow container)
		var lane0Rect = lanes[0].getBoundingClientRect();
		var lane1Rect = lanes[1].getBoundingClientRect();
		if (Math.abs(lane1Rect.left - lane0Rect.left) < 40) {
			return;
		}

		svg.setAttribute("viewBox", "0 0 " + vpRect.width + " " + vpRect.height);
		var strokeColor = TRACK_COLORS[activeTrack] || "#FF4D2A";
		var ns = "http://www.w3.org/2000/svg";

		function connectLanes(fromLane, toLane) {
			var fromTiles = fromLane.querySelectorAll(
				'.arch-tile[data-track="' + activeTrack + '"]',
			);
			var toTiles = toLane.querySelectorAll(
				'.arch-tile[data-track="' + activeTrack + '"]',
			);
			if (!fromTiles.length || !toTiles.length) {
				return;
			}

			for (var i = 0; i < fromTiles.length; i += 1) {
				var r1 = fromTiles[i].getBoundingClientRect();
				var x1 = r1.right - vpRect.left;
				var y1 = r1.top + r1.height * 0.5 - vpRect.top;

				for (var j = 0; j < toTiles.length; j += 1) {
					var r2 = toTiles[j].getBoundingClientRect();
					var x2 = r2.left - vpRect.left;
					var y2 = r2.top + r2.height * 0.5 - vpRect.top;
					var dx = Math.max(18, (x2 - x1) * 0.52);
					var d =
						"M " +
						x1.toFixed(1) +
						" " +
						y1.toFixed(1) +
						" C " +
						(x1 + dx).toFixed(1) +
						" " +
						y1.toFixed(1) +
						", " +
						(x2 - dx).toFixed(1) +
						" " +
						y2.toFixed(1) +
						", " +
						x2.toFixed(1) +
						" " +
						y2.toFixed(1);

					var glow = document.createElementNS(ns, "path");
					glow.setAttribute("d", d);
					glow.setAttribute("stroke", strokeColor);
					glow.setAttribute("class", "arch-wire-glow");
					svg.appendChild(glow);

					var beam = document.createElementNS(ns, "path");
					beam.setAttribute("d", d);
					beam.setAttribute("stroke", strokeColor);
					beam.setAttribute("class", "arch-wire-beam");
					svg.appendChild(beam);

					var dotStart = document.createElementNS(ns, "circle");
					dotStart.setAttribute("cx", x1.toFixed(1));
					dotStart.setAttribute("cy", y1.toFixed(1));
					dotStart.setAttribute("r", "3.2");
					dotStart.setAttribute("fill", strokeColor);
					dotStart.setAttribute("class", "arch-wire-node");
					svg.appendChild(dotStart);

					var dotEnd = document.createElementNS(ns, "circle");
					dotEnd.setAttribute("cx", x2.toFixed(1));
					dotEnd.setAttribute("cy", y2.toFixed(1));
					dotEnd.setAttribute("r", "3.2");
					dotEnd.setAttribute("fill", strokeColor);
					dotEnd.setAttribute("class", "arch-wire-node");
					svg.appendChild(dotEnd);
				}
			}
		}

		for (var k = 0; k < lanes.length - 1; k += 1) {
			connectLanes(lanes[k], lanes[k + 1]);
		}
	}

	function syncActiveArchTrack() {
		var panel = document.getElementById("stage-panel-" + state.surface);
		if (!panel) {
			return;
		}
		var activeTrack = state.previewTrack || state.lockedTrack;
		if (activeTrack) {
			panel.setAttribute("data-active-track", activeTrack);
		} else {
			panel.removeAttribute("data-active-track");
		}
		var tiles = panel.querySelectorAll(".arch-tile");
		for (var i = 0; i < tiles.length; i += 1) {
			var isLocked = Boolean(
				state.lockedTrack &&
					tiles[i].getAttribute("data-track") === state.lockedTrack,
			);
			tiles[i].setAttribute("aria-pressed", isLocked ? "true" : "false");
		}
		updateStageCaption();
		window.requestAnimationFrame(drawArchWires);
	}

	var claudeTweenState = {
		remaining: 68,
		session: 32,
		rafId: null,
	};

	function updateClaudeSimulator(animateNumbers) {
		var plan = PLAN_DATA[state.plan] || PLAN_DATA.pro;
		var ringFill = document.getElementById("claude-ring-fill");
		var pctEl = document.getElementById("claude-pct");
		var resetEl = document.getElementById("claude-reset");
		var sessionPctEl = document.getElementById("claude-session-pct");
		var sessionBarEl = document.getElementById("claude-session-bar");

		if (ringFill) {
			var circumference = 2 * Math.PI * 50;
			var offset = circumference * (1 - plan.remainingPct / 100);
			ringFill.style.strokeDasharray = circumference.toFixed(2);
			ringFill.style.strokeDashoffset = offset.toFixed(2);
		}
		if (resetEl) {
			resetEl.textContent = t(plan.resetKey);
		}
		if (sessionBarEl) {
			sessionBarEl.style.width = plan.sessionPct + "%";
		}

		if (claudeTweenState.rafId) {
			window.cancelAnimationFrame(claudeTweenState.rafId);
			claudeTweenState.rafId = null;
		}

		if (!animateNumbers || reducedMotionQuery.matches) {
			claudeTweenState.remaining = plan.remainingPct;
			claudeTweenState.session = plan.sessionPct;
			if (pctEl) {
				pctEl.textContent = plan.remainingPct + "%";
			}
			if (sessionPctEl) {
				sessionPctEl.textContent = plan.sessionPct + "%";
			}
			return;
		}

		var startRem = claudeTweenState.remaining;
		var startSes = claudeTweenState.session;
		var endRem = plan.remainingPct;
		var endSes = plan.sessionPct;
		var startTime = null;
		var duration = 340;

		function stepNumber(ts) {
			if (!startTime) {
				startTime = ts;
			}
			var progress = Math.min(1, (ts - startTime) / duration);
			var eased = 1 - (1 - progress) ** 3;
			var curRem = Math.round(startRem + (endRem - startRem) * eased);
			var curSes = Math.round(startSes + (endSes - startSes) * eased);
			claudeTweenState.remaining = curRem;
			claudeTweenState.session = curSes;
			if (pctEl) {
				pctEl.textContent = curRem + "%";
			}
			if (sessionPctEl) {
				sessionPctEl.textContent = curSes + "%";
			}
			if (progress < 1) {
				claudeTweenState.rafId = window.requestAnimationFrame(stepNumber);
			} else {
				claudeTweenState.rafId = null;
			}
		}

		claudeTweenState.rafId = window.requestAnimationFrame(stepNumber);
	}

	function updateDiscordKitPreview() {
		var tab = DISCORDKIT_TABS[state.dkTab] || DISCORDKIT_TABS.router;
		var codeEl = document.getElementById("dk-code");
		var captionEl = document.getElementById("dk-caption");
		if (codeEl) {
			codeEl.innerHTML = "";
			var lines = tab.code.split("\n");
			for (var i = 0; i < lines.length; i += 1) {
				var span = document.createElement("span");
				span.className = "dk-line";
				span.style.setProperty("--line-i", String(i));
				span.textContent = lines[i];
				codeEl.appendChild(span);
			}
		}
		if (captionEl) {
			captionEl.textContent = t(tab.captionKey);
		}
	}

	function renderSecondaryProjects() {
		var container = document.getElementById("secondary-projects-grid");
		if (!container) {
			return;
		}
		container.innerHTML = "";
		var ids = PORTFOLIO_DATA.secondaryProjectIds || [];
		for (var i = 0; i < ids.length; i += 1) {
			var id = ids[i];
			var project = PORTFOLIO_DATA.projects[id];
			if (!project) {
				continue;
			}

			var card = document.createElement("article");
			card.className = "secondary-project-card";

			var head = document.createElement("div");

			var title = document.createElement("h3");
			title.className = "secondary-project-title";
			title.textContent = project.title;
			head.appendChild(title);

			var meta = document.createElement("p");
			meta.className = "secondary-project-meta";
			meta.textContent = project.meta[state.lang];
			head.appendChild(meta);

			var desc = document.createElement("p");
			desc.className = "secondary-project-desc";
			desc.textContent = project.description[state.lang];

			var stack = document.createElement("p");
			stack.className = "secondary-project-stack";
			stack.textContent = project.stack;

			var actions = document.createElement("div");
			actions.className = "secondary-project-actions";

			var detailsBtn = document.createElement("button");
			detailsBtn.type = "button";
			detailsBtn.className = "btn-primary";
			detailsBtn.setAttribute("data-open-project", id);
			detailsBtn.textContent = t("viewDetails");
			actions.appendChild(detailsBtn);

			card.appendChild(head);
			card.appendChild(desc);
			card.appendChild(stack);
			card.appendChild(actions);
			container.appendChild(card);
		}
	}

	function pickLang(value) {
		return value && typeof value === "object" ? value[state.lang] : value;
	}

	function setDialogTab(tab) {
		state.dialogTab = tab;
		var switcher = document.querySelector(".dialog-tabs");
		if (!switcher) {
			return;
		}
		var buttons = switcher.querySelectorAll(".segmented-btn");
		for (var i = 0; i < buttons.length; i += 1) {
			var active = buttons[i].getAttribute("data-dialog-tab") === tab;
			buttons[i].classList.toggle("is-active", active);
			buttons[i].setAttribute("aria-selected", active ? "true" : "false");
			buttons[i].setAttribute("tabindex", active ? "0" : "-1");
		}
		var views = document.querySelectorAll(".dialog-view");
		for (var j = 0; j < views.length; j += 1) {
			var match = views[j].id === "dialog-tab-" + tab;
			views[j].classList.toggle("is-active", match);
			views[j].hidden = !match;
		}
		positionSegmentedThumb(switcher);
	}

	function renderProjectDialogContent() {
		if (!state.activeProjectId) {
			return;
		}
		var project = PORTFOLIO_DATA.projects[state.activeProjectId];
		if (!project) {
			return;
		}
		var detail = PROJECT_DETAILS[state.activeProjectId] || {};

		var panelEl = document.getElementById("dialog-panel");
		var titleEl = document.getElementById("dialog-title");
		var metaEl = document.getElementById("dialog-meta");
		var descEl = document.getElementById("dialog-description");
		var gridEl = document.getElementById("dialog-highlights-grid");
		var stackEl = document.getElementById("dialog-stack");
		var footerEl = document.getElementById("dialog-footer");
		var flowEl = document.getElementById("dialog-arch-flow");
		var specsEl = document.getElementById("dialog-specs");
		var cmdCodeEl = document.getElementById("dialog-cmd-code");
		var cmdLabelEl = document.getElementById("dialog-terminal-label");
		var cmdNoteEl = document.getElementById("dialog-cmd-note");
		var counterEl = document.getElementById("dialog-counter");
		var prevBtn = document.getElementById("dialog-prev");
		var nextBtn = document.getElementById("dialog-next");

		if (panelEl) {
			panelEl.style.setProperty("--dlg-accent", detail.accent || "#FF4D2A");
		}
		titleEl.textContent = project.title;
		metaEl.textContent = project.meta[state.lang];
		descEl.textContent = project.description[state.lang];
		stackEl.textContent = project.stack;

		gridEl.innerHTML = "";
		var list = project.highlights[state.lang];
		for (var i = 0; i < list.length; i += 1) {
			var item = document.createElement("div");
			item.className = "dialog-highlight";
			item.style.setProperty("--hl-i", String(i));
			var mark = document.createElement("span");
			mark.className = "dialog-highlight-mark";
			mark.setAttribute("aria-hidden", "true");
			var text = document.createElement("p");
			text.textContent = list[i];
			item.appendChild(mark);
			item.appendChild(text);
			gridEl.appendChild(item);
		}

		flowEl.innerHTML = "";
		var flow = detail.flow || [];
		for (var f = 0; f < flow.length; f += 1) {
			if (f > 0) {
				var link = document.createElement("span");
				link.className = "dialog-arch-link";
				link.setAttribute("aria-hidden", "true");
				flowEl.appendChild(link);
			}
			var node = document.createElement("div");
			node.className = "dialog-arch-node";
			node.style.setProperty("--node-i", String(f));
			var nodeTitle = document.createElement("span");
			nodeTitle.className = "dialog-arch-node-title";
			nodeTitle.textContent = flow[f][0];
			var nodeSub = document.createElement("span");
			nodeSub.className = "dialog-arch-node-sub";
			nodeSub.textContent = flow[f][1];
			node.appendChild(nodeTitle);
			node.appendChild(nodeSub);
			flowEl.appendChild(node);
		}

		specsEl.innerHTML = "";
		var specs = detail.specs || [];
		for (var s = 0; s < specs.length; s += 1) {
			var row = document.createElement("dl");
			row.className = "dialog-spec";
			row.style.margin = "0";
			var dt = document.createElement("dt");
			dt.textContent = t(specs[s][0]);
			var dd = document.createElement("dd");
			dd.textContent = pickLang(specs[s][1]);
			row.appendChild(dt);
			row.appendChild(dd);
			specsEl.appendChild(row);
		}

		cmdCodeEl.innerHTML = "";
		var cmd = detail.cmd;
		state.dialogCmdText = cmd ? cmd.lines.join("\n") : "";
		if (cmd) {
			cmdLabelEl.textContent = pickLang(cmd.label);
			cmdNoteEl.textContent = pickLang(cmd.note);
			for (var c = 0; c < cmd.lines.length; c += 1) {
				var cmdLine = document.createElement("span");
				cmdLine.className = "dialog-cmd-line";
				cmdLine.style.setProperty("--line-i", String(c));
				cmdLine.textContent = cmd.lines[c];
				cmdCodeEl.appendChild(cmdLine);
			}
		}

		footerEl.innerHTML = "";
		var links =
			project.links ||
			(project.repoUrl
				? [{ labelKey: "dialogRepoLink", url: project.repoUrl, primary: true }]
				: []);
		var renderedLink = false;
		for (var j = 0; j < links.length; j += 1) {
			var linkItem = links[j];
			if (!linkItem.url) {
				continue;
			}
			var anchor = document.createElement("a");
			anchor.className = linkItem.primary
				? "btn-primary"
				: "dialog-inline-link";
			anchor.href = linkItem.url;
			anchor.target = "_blank";
			anchor.rel = "noopener noreferrer";
			anchor.textContent = t(linkItem.labelKey) || linkItem.label || "GitHub";
			footerEl.appendChild(anchor);
			renderedLink = true;
		}

		if (!renderedLink) {
			var note = document.createElement("p");
			note.style.margin = "0";
			note.textContent = t("dialogRepoPlaceholder");
			footerEl.appendChild(note);
		}

		var index = PROJECT_ORDER.indexOf(state.activeProjectId);
		counterEl.textContent = index + 1 + " / " + PROJECT_ORDER.length;
		prevBtn.setAttribute("aria-label", t("dialogPrev"));
		nextBtn.setAttribute("aria-label", t("dialogNext"));

		var copyBtn = document.getElementById("dialog-copy-btn");
		if (copyBtn) {
			copyBtn.textContent = t("dialogCopyCmd");
		}

		setDialogTab(state.dialogTab);
	}

	function applyLanguage(lang) {
		state.lang = lang;
		saveLanguage(lang);
		document.documentElement.lang = lang;
		document.title = t("pageTitle");

		var metaDesc = document.querySelector('meta[name="description"]');
		if (metaDesc) {
			metaDesc.setAttribute("content", t("pageDescription"));
		}

		var textNodes = document.querySelectorAll("[data-i18n]");
		for (var i = 0; i < textNodes.length; i += 1) {
			var key = textNodes[i].getAttribute("data-i18n");
			var value = t(key);
			if (value) {
				textNodes[i].textContent = value;
			}
		}

		var ariaNodes = document.querySelectorAll("[data-i18n-aria]");
		for (var j = 0; j < ariaNodes.length; j += 1) {
			var ariaKey = ariaNodes[j].getAttribute("data-i18n-aria");
			var ariaValue = t(ariaKey);
			if (ariaValue) {
				ariaNodes[j].setAttribute("aria-label", ariaValue);
			}
		}

		var langButtons = document.querySelectorAll(
			"[data-lang-switch] .segmented-btn",
		);
		for (var k = 0; k < langButtons.length; k += 1) {
			var btn = langButtons[k];
			var isSelected = btn.getAttribute("data-lang") === lang;
			btn.classList.toggle("is-active", isSelected);
			btn.setAttribute("aria-checked", isSelected ? "true" : "false");
			btn.setAttribute("tabindex", isSelected ? "0" : "-1");
		}

		var copyFeedback = document.getElementById("copy-feedback");
		if (copyFeedback) {
			copyFeedback.textContent = "";
		}

		updateStageCaption();
		updateClaudeSimulator();
		updateDiscordKitPreview();
		renderSecondaryProjects();
		renderJourney();
		renderContactLinks();
		renderProjectDialogContent();

		window.requestAnimationFrame(positionAllThumbs);
	}

	function initLanguageSwitcher() {
		var group = document.querySelector("[data-lang-switch]");
		if (!group) {
			return;
		}
		var buttons = group.querySelectorAll(".segmented-btn");
		function selectLang(btn) {
			var nextLang = btn.getAttribute("data-lang");
			if (nextLang && nextLang !== state.lang) {
				applyLanguage(nextLang);
			}
		}
		for (var i = 0; i < buttons.length; i += 1) {
			buttons[i].addEventListener("click", function () {
				selectLang(this);
			});
		}
		bindSegmentedKeyboard(group, selectLang);
	}

	function initHeaderAndMenu() {
		var header = document.getElementById("site-header");
		var menuToggle = document.getElementById("menu-toggle");
		var drawer = document.getElementById("mobile-drawer");

		function updateScrollState() {
			if (!header) {
				return;
			}
			header.classList.toggle("is-scrolled", window.scrollY > 32);
		}

		function setDrawerOpen(isOpen) {
			if (!menuToggle || !drawer) {
				return;
			}
			menuToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
			menuToggle.setAttribute(
				"aria-label",
				isOpen ? t("menuCloseLabel") : t("menuOpenLabel"),
			);
			drawer.hidden = !isOpen;
		}

		window.addEventListener("scroll", updateScrollState, { passive: true });
		updateScrollState();

		if (menuToggle && drawer) {
			menuToggle.addEventListener("click", () => {
				var isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
				setDrawerOpen(!isExpanded);
			});

			var drawerLinks = drawer.querySelectorAll(".mobile-nav-link");
			for (var i = 0; i < drawerLinks.length; i += 1) {
				drawerLinks[i].addEventListener("click", () => {
					setDrawerOpen(false);
				});
			}

			document.addEventListener("keydown", (event) => {
				if (
					event.key === "Escape" &&
					menuToggle.getAttribute("aria-expanded") === "true"
				) {
					setDrawerOpen(false);
					menuToggle.focus();
				}
			});
		}
	}

	function initHeroStage() {
		var switcher = document.querySelector(".stage-switcher");
		var viewport = document.querySelector(".stage-viewport");
		if (!switcher || !viewport) {
			return;
		}

		var buttons = switcher.querySelectorAll(".segmented-btn");
		var panels = viewport.querySelectorAll(".stage-panel");

		function selectSurface(surface) {
			state.surface = surface;
			state.lockedTrack = null;
			state.previewTrack = null;
			viewport.setAttribute("data-active-surface", surface);

			for (var i = 0; i < buttons.length; i += 1) {
				var btn = buttons[i];
				var active = btn.getAttribute("data-surface") === surface;
				btn.classList.toggle("is-active", active);
				btn.setAttribute("aria-selected", active ? "true" : "false");
				btn.setAttribute("tabindex", active ? "0" : "-1");
			}

			for (var j = 0; j < panels.length; j += 1) {
				var panel = panels[j];
				var match = panel.id === "stage-panel-" + surface;
				panel.classList.toggle("is-active", match);
				panel.hidden = !match;
				panel.removeAttribute("data-active-track");
			}

			syncActiveArchTrack();
			positionSegmentedThumb(switcher);
		}

		for (var i = 0; i < buttons.length; i += 1) {
			buttons[i].addEventListener("click", function () {
				selectSurface(this.getAttribute("data-surface"));
			});
		}

		bindSegmentedKeyboard(switcher, (btn) => {
			selectSurface(btn.getAttribute("data-surface"));
		});

		var tiles = viewport.querySelectorAll(".arch-tile");
		for (var k = 0; k < tiles.length; k += 1) {
			tiles[k].addEventListener("pointerenter", function () {
				state.previewTrack = this.getAttribute("data-track");
				syncActiveArchTrack();
			});

			tiles[k].addEventListener("pointerleave", () => {
				state.previewTrack = null;
				syncActiveArchTrack();
			});

			tiles[k].addEventListener("focus", function () {
				state.previewTrack = this.getAttribute("data-track");
				syncActiveArchTrack();
			});

			tiles[k].addEventListener("blur", () => {
				state.previewTrack = null;
				syncActiveArchTrack();
			});

			tiles[k].addEventListener("click", function () {
				var track = this.getAttribute("data-track");
				state.lockedTrack = state.lockedTrack === track ? null : track;
				syncActiveArchTrack();
			});
		}
	}

	function initTrilhaBoard() {
		var list = document.getElementById("trilha-tasks");
		var progressText = document.getElementById("trilha-progress-text");
		var progressBar = document.getElementById("trilha-progress-bar");
		if (!list || !progressText || !progressBar) {
			return;
		}

		var board = list.closest(".trilha-board");
		var tasks = list.querySelectorAll(".trilha-task");

		function updateProgress() {
			var doneCount = 0;
			for (var i = 0; i < tasks.length; i += 1) {
				if (tasks[i].classList.contains("is-done")) {
					doneCount += 1;
				}
			}
			var pct = (doneCount / tasks.length) * 100;
			progressText.textContent = doneCount + " / " + tasks.length;
			progressBar.style.width = pct + "%";
			if (board) {
				board.classList.toggle("is-complete", doneCount === tasks.length);
			}
		}

		for (var i = 0; i < tasks.length; i += 1) {
			tasks[i].addEventListener("click", function () {
				var nextDone = !this.classList.contains("is-done");
				this.classList.toggle("is-done", nextDone);
				this.setAttribute("aria-pressed", nextDone ? "true" : "false");
				updateProgress();
			});
		}

		updateProgress();
	}

	function initClaudeSimulator() {
		var switcher = document.querySelector(".plan-switcher");
		if (!switcher) {
			return;
		}
		var buttons = switcher.querySelectorAll(".segmented-btn");

		function selectPlan(nextPlan) {
			if (!nextPlan) {
				return;
			}
			state.plan = nextPlan;
			for (var j = 0; j < buttons.length; j += 1) {
				var active = buttons[j].getAttribute("data-plan") === nextPlan;
				buttons[j].classList.toggle("is-active", active);
				buttons[j].setAttribute("aria-checked", active ? "true" : "false");
				buttons[j].setAttribute("tabindex", active ? "0" : "-1");
			}
			updateClaudeSimulator(true);
			positionSegmentedThumb(switcher);
		}

		for (var i = 0; i < buttons.length; i += 1) {
			buttons[i].addEventListener("click", function () {
				selectPlan(this.getAttribute("data-plan"));
			});
		}

		bindSegmentedKeyboard(switcher, (btn) => {
			selectPlan(btn.getAttribute("data-plan"));
		});

		updateClaudeSimulator();
	}

	function initDiscordKitPreview() {
		var switcher = document.querySelector(".dk-switcher");
		if (!switcher) {
			return;
		}
		var buttons = switcher.querySelectorAll(".segmented-btn");

		function selectTab(nextTab) {
			if (!nextTab || !DISCORDKIT_TABS[nextTab]) {
				return;
			}
			state.dkTab = nextTab;
			for (var i = 0; i < buttons.length; i += 1) {
				var btn = buttons[i];
				var active = btn.getAttribute("data-dk-tab") === nextTab;
				btn.classList.toggle("is-active", active);
				btn.setAttribute("aria-selected", active ? "true" : "false");
				btn.setAttribute("tabindex", active ? "0" : "-1");
			}
			updateDiscordKitPreview();
			positionSegmentedThumb(switcher);
		}

		for (var i = 0; i < buttons.length; i += 1) {
			buttons[i].addEventListener("click", function () {
				selectTab(this.getAttribute("data-dk-tab"));
			});
		}

		bindSegmentedKeyboard(switcher, (btn) => {
			selectTab(btn.getAttribute("data-dk-tab"));
		});

		updateDiscordKitPreview();
	}

	function initStackFilter() {
		var filterBar = document.querySelector(".stack-filter");
		var rows = document.querySelectorAll(".stack-row");
		if (!filterBar || !rows.length) {
			return;
		}

		var buttons = filterBar.querySelectorAll(".segmented-btn");

		function applyFilter(category) {
			if (category === state.stackFilter) {
				return;
			}
			state.stackFilter = category;
			for (var i = 0; i < buttons.length; i += 1) {
				var btn = buttons[i];
				var isMatch = btn.getAttribute("data-filter") === category;
				btn.classList.toggle("is-active", isMatch);
				btn.setAttribute("aria-selected", isMatch ? "true" : "false");
				btn.setAttribute("tabindex", isMatch ? "0" : "-1");
			}

			positionSegmentedThumb(filterBar);

			withViewTransition(() => {
				for (var j = 0; j < rows.length; j += 1) {
					var row = rows[j];
					var show =
						category === "all" ||
						row.getAttribute("data-category") === category;
					row.hidden = !show;
				}
			});
		}

		for (var i = 0; i < buttons.length; i += 1) {
			buttons[i].addEventListener("click", function () {
				applyFilter(this.getAttribute("data-filter"));
			});
		}

		bindSegmentedKeyboard(filterBar, (btn) => {
			applyFilter(btn.getAttribute("data-filter"));
		});
	}

	function initProjectDialog() {
		var dialog = document.getElementById("project-dialog");
		var closeBtn = document.getElementById("dialog-close");
		if (!dialog || !closeBtn) {
			return;
		}

		function openProject(projectId, trigger) {
			state.activeProjectId = projectId;
			state.lastFocusedTrigger = trigger;
			state.dialogTab = "overview";
			renderProjectDialogContent();
			if (typeof dialog.showModal === "function") {
				dialog.showModal();
			} else {
				dialog.setAttribute("open", "");
			}
			dialog.scrollTop = 0;
			window.requestAnimationFrame(() => {
				setDialogTab(state.dialogTab);
			});
		}

		function stepProject(delta) {
			var index = PROJECT_ORDER.indexOf(state.activeProjectId);
			var next =
				PROJECT_ORDER[
					(index + delta + PROJECT_ORDER.length) % PROJECT_ORDER.length
				];
			state.activeProjectId = next;
			renderProjectDialogContent();
			dialog.scrollTop = 0;
			var body = document.getElementById("dialog-body");
			if (body && !reducedMotionQuery.matches) {
				body.classList.remove("is-swapping");
				void body.offsetWidth;
				body.classList.add("is-swapping");
			}
		}

		function closeProject() {
			if (typeof dialog.close === "function" && dialog.open) {
				dialog.close();
			} else {
				dialog.removeAttribute("open");
			}
			if (state.lastFocusedTrigger) {
				state.lastFocusedTrigger.focus();
			}
		}

		document.addEventListener("click", (event) => {
			var trigger =
				event.target && typeof event.target.closest === "function"
					? event.target.closest("[data-open-project]")
					: null;
			if (!trigger) {
				return;
			}
			openProject(trigger.getAttribute("data-open-project"), trigger);
		});

		closeBtn.addEventListener("click", closeProject);

		var tabSwitcher = dialog.querySelector(".dialog-tabs");
		if (tabSwitcher) {
			var tabButtons = tabSwitcher.querySelectorAll(".segmented-btn");
			for (var tb = 0; tb < tabButtons.length; tb += 1) {
				tabButtons[tb].addEventListener("click", function () {
					setDialogTab(this.getAttribute("data-dialog-tab"));
				});
			}
			bindSegmentedKeyboard(tabSwitcher, (btn) => {
				setDialogTab(btn.getAttribute("data-dialog-tab"));
			});
		}

		var prevProjectBtn = document.getElementById("dialog-prev");
		var nextProjectBtn = document.getElementById("dialog-next");
		if (prevProjectBtn) {
			prevProjectBtn.addEventListener("click", () => {
				stepProject(-1);
			});
		}
		if (nextProjectBtn) {
			nextProjectBtn.addEventListener("click", () => {
				stepProject(1);
			});
		}

		var copyCmdBtn = document.getElementById("dialog-copy-btn");
		if (copyCmdBtn) {
			copyCmdBtn.addEventListener("click", () => {
				var done = () => {
					copyCmdBtn.textContent = t("dialogCopied");
					window.setTimeout(() => {
						copyCmdBtn.textContent = t("dialogCopyCmd");
					}, 1600);
				};
				if (
					navigator.clipboard &&
					typeof navigator.clipboard.writeText === "function"
				) {
					navigator.clipboard
						.writeText(state.dialogCmdText)
						.then(done, () => {});
				}
			});
		}

		dialog.addEventListener("click", (event) => {
			if (event.target === dialog) {
				closeProject();
			}
		});

		dialog.addEventListener("cancel", () => {
			if (state.lastFocusedTrigger) {
				window.setTimeout(() => {
					state.lastFocusedTrigger.focus();
				}, 0);
			}
		});
	}

	function initCopyEmail() {
		var btn = document.getElementById("copy-email-btn");
		var feedback = document.getElementById("copy-feedback");
		if (!btn || !feedback) {
			return;
		}

		btn.addEventListener("click", () => {
			var email = PORTFOLIO_DATA.contact.email;
			if (
				navigator.clipboard &&
				typeof navigator.clipboard.writeText === "function"
			) {
				navigator.clipboard.writeText(email).then(
					() => {
						feedback.textContent = t("emailCopied") + " (" + email + ")";
					},
					() => {
						feedback.textContent = t("emailCopyManual") + email;
					},
				);
			} else {
				feedback.textContent = t("emailCopyManual") + email;
			}
		});
	}

	function initScrollReveal() {
		var elements = document.querySelectorAll(".reveal");
		if (
			!elements.length ||
			reducedMotionQuery.matches ||
			!("IntersectionObserver" in window)
		) {
			return;
		}

		document.documentElement.classList.add("js-reveal-ready");

		for (var s = 0; s < elements.length; s += 1) {
			if (elements[s].classList.contains("stack-row")) {
				elements[s].style.setProperty("--reveal-delay", (s % 5) * 55 + "ms");
			}
		}

		var observer = new IntersectionObserver(
			(entries) => {
				for (var i = 0; i < entries.length; i += 1) {
					if (entries[i].isIntersecting) {
						entries[i].target.classList.add("is-visible");
						observer.unobserve(entries[i].target);
					}
				}
			},
			{ threshold: 0.1, rootMargin: "0px 0px -28px 0px" },
		);

		for (var j = 0; j < elements.length; j += 1) {
			observer.observe(elements[j]);
		}
	}

	function initInteractiveMotion() {
		if (reducedMotionQuery.matches) {
			return;
		}

		// Scroll progress fallback when CSS animation-timeline: scroll() isn't supported
		var supportsScrollTimeline =
			typeof window.CSS !== "undefined" &&
			typeof window.CSS.supports === "function" &&
			window.CSS.supports("animation-timeline: scroll()");

		if (!supportsScrollTimeline) {
			var progressBar = document.getElementById("scroll-progress");
			var scrollTicking = false;
			var syncProgress = () => {
				scrollTicking = false;
				if (!progressBar) {
					return;
				}
				var maxScroll =
					document.documentElement.scrollHeight - window.innerHeight;
				var ratio =
					maxScroll > 0
						? Math.min(1, Math.max(0, window.scrollY / maxScroll))
						: 0;
				progressBar.style.setProperty("--scroll-progress", ratio.toFixed(4));
			};
			window.addEventListener(
				"scroll",
				() => {
					if (!scrollTicking) {
						scrollTicking = true;
						window.requestAnimationFrame(syncProgress);
					}
				},
				{ passive: true },
			);
			syncProgress();
		}

		// Radial cursor spotlight across dark interactive cards
		var spotSurfaces = document.querySelectorAll(
			".arch-stage, .trilha-board, .claude-popover, .discordkit-preview",
		);
		for (var i = 0; i < spotSurfaces.length; i += 1) {
			((surface) => {
				var canTilt = !surface.classList.contains("arch-stage");
				surface.addEventListener(
					"pointermove",
					(event) => {
						var rect = surface.getBoundingClientRect();
						if (!rect.width || !rect.height) {
							return;
						}
						var x = event.clientX - rect.left;
						var y = event.clientY - rect.top;
						surface.style.setProperty("--spot-x", x.toFixed(1) + "px");
						surface.style.setProperty("--spot-y", y.toFixed(1) + "px");
						surface.style.setProperty("--spot-opacity", "1");

						if (canTilt) {
							var nx = x / rect.width - 0.5;
							var ny = y / rect.height - 0.5;
							surface.style.setProperty(
								"--tilt-x",
								(-ny * 5.2).toFixed(2) + "deg",
							);
							surface.style.setProperty(
								"--tilt-y",
								(nx * 5.2).toFixed(2) + "deg",
							);
						}
					},
					{ passive: true },
				);

				surface.addEventListener("pointerleave", () => {
					surface.style.setProperty("--spot-opacity", "0");
					if (canTilt) {
						surface.style.setProperty("--tilt-x", "0deg");
						surface.style.setProperty("--tilt-y", "0deg");
					}
				});
			})(spotSurfaces[i]);
		}

		// Magnetic hover pull on primary buttons (delegated so dynamic buttons get it too)
		document.addEventListener(
			"pointermove",
			(event) => {
				var btn =
					event.target && typeof event.target.closest === "function"
						? event.target.closest(".btn-primary")
						: null;
				if (!btn) {
					return;
				}
				var rect = btn.getBoundingClientRect();
				var mx = ((event.clientX - rect.left) / rect.width - 0.5) * 10;
				var my = ((event.clientY - rect.top) / rect.height - 0.5) * 8;
				btn.style.setProperty("--mag-x", mx.toFixed(2) + "px");
				btn.style.setProperty("--mag-y", my.toFixed(2) + "px");
			},
			{ passive: true },
		);

		document.addEventListener("pointerout", (event) => {
			var btn =
				event.target && typeof event.target.closest === "function"
					? event.target.closest(".btn-primary")
					: null;
			if (btn && (!event.relatedTarget || !btn.contains(event.relatedTarget))) {
				btn.style.setProperty("--mag-x", "0px");
				btn.style.setProperty("--mag-y", "0px");
			}
		});
	}

	function initHeroCanvas() {
		var canvas = document.getElementById("hero-canvas");
		if (!canvas) {
			return;
		}
		var ctx = canvas.getContext("2d");
		if (!ctx) {
			return;
		}

		var width = 0;
		var height = 0;
		var rafId = null;
		var time = 0;
		var pointerX = 0.72;
		var pointerY = 0.28;
		var targetX = 0.72;
		var targetY = 0.28;

		function resize() {
			var rect = canvas.getBoundingClientRect();
			var dpr = Math.min(window.devicePixelRatio || 1, 2);
			width = rect.width;
			height = rect.height;
			canvas.width = Math.max(1, Math.floor(width * dpr));
			canvas.height = Math.max(1, Math.floor(height * dpr));
			ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
			drawFrame();
		}

		var particles = [];
		for (var p = 0; p < 16; p += 1) {
			particles.push({
				x: 0.32 + Math.random() * 0.65,
				y: 0.06 + Math.random() * 0.72,
				r: 2.2 + Math.random() * 4.5,
				speed: 0.35 + Math.random() * 0.75,
				phase: Math.random() * Math.PI * 2,
				accent: p % 3 === 0,
			});
		}

		function drawFrame() {
			if (!width || !height) {
				return;
			}
			ctx.clearRect(0, 0, width, height);

			var offsetX = (pointerX - 0.5) * 64;
			var offsetY = (pointerY - 0.5) * 44;

			// Sweeping cobalt ribbon along the upper right edge
			ctx.save();
			ctx.beginPath();
			ctx.moveTo(width * 0.44, -50);
			ctx.bezierCurveTo(
				width * 0.66 + offsetX,
				height * 0.14 + Math.sin(time * 1.1) * 26,
				width * 0.7 - offsetX * 0.55,
				height * 0.48 + offsetY + Math.cos(time * 0.85) * 18,
				width + 70,
				height * 0.4,
			);
			ctx.lineWidth = Math.max(68, width * 0.088);
			ctx.lineCap = "round";
			ctx.strokeStyle = "rgba(36, 88, 255, 0.16)";
			ctx.stroke();
			ctx.restore();

			// Bold vermilion arc anchoring the right-hand composition
			ctx.save();
			ctx.beginPath();
			ctx.arc(
				width * 0.86 + offsetX * 0.7,
				height * 0.25 + offsetY * 0.7 + Math.sin(time * 0.7) * 14,
				Math.min(width, height) * 0.33,
				Math.PI * 0.62 + Math.sin(time * 0.45) * 0.08,
				Math.PI * 1.88 + Math.cos(time * 0.45) * 0.08,
			);
			ctx.lineWidth = Math.max(46, width * 0.058);
			ctx.lineCap = "round";
			ctx.strokeStyle = "rgba(255, 77, 42, 0.2)";
			ctx.stroke();
			ctx.restore();

			// Secondary crisp kinetic contour lines
			ctx.save();
			ctx.beginPath();
			ctx.moveTo(width * 0.3, height * 0.06);
			ctx.quadraticCurveTo(
				width * 0.74 + offsetX * 0.5,
				height * 0.22 + Math.cos(time * 0.9) * 20,
				width * 0.96,
				height * 0.64,
			);
			ctx.lineWidth = 2;
			ctx.strokeStyle = "rgba(12, 20, 43, 0.12)";
			ctx.stroke();
			ctx.restore();

			// Floating interactive accent orbs reacting to pointer
			var px = pointerX * width;
			var py = pointerY * height;
			for (var i = 0; i < particles.length; i += 1) {
				var pt = particles[i];
				var bx = pt.x * width + Math.cos(time * pt.speed + pt.phase) * 22;
				var by =
					pt.y * height + Math.sin(time * pt.speed * 1.2 + pt.phase) * 18;
				var dx = bx - px;
				var dy = by - py;
				var dist = Math.sqrt(dx * dx + dy * dy) || 1;
				if (dist < 180) {
					var push = ((180 - dist) / 180) * 28;
					bx += (dx / dist) * push;
					by += (dy / dist) * push;
				}
				ctx.beginPath();
				ctx.arc(bx, by, pt.r, 0, Math.PI * 2);
				ctx.fillStyle = pt.accent
					? "rgba(255, 77, 42, 0.28)"
					: "rgba(36, 88, 255, 0.24)";
				ctx.fill();
			}
		}

		function tick() {
			if (reducedMotionQuery.matches || document.hidden) {
				rafId = null;
				return;
			}
			time += 0.015;
			pointerX += (targetX - pointerX) * 0.06;
			pointerY += (targetY - pointerY) * 0.06;
			drawFrame();
			rafId = window.requestAnimationFrame(tick);
		}

		function startLoop() {
			if (!reducedMotionQuery.matches && !document.hidden && rafId === null) {
				rafId = window.requestAnimationFrame(tick);
			}
		}

		window.addEventListener(
			"pointermove",
			(event) => {
				if (!width || !height || reducedMotionQuery.matches) {
					return;
				}
				targetX = event.clientX / window.innerWidth;
				targetY = event.clientY / window.innerHeight;
			},
			{ passive: true },
		);

		document.addEventListener("visibilitychange", () => {
			if (!document.hidden) {
				startLoop();
			}
		});

		if ("ResizeObserver" in window) {
			var observer = new ResizeObserver(resize);
			observer.observe(canvas);
		} else {
			window.addEventListener("resize", resize);
		}

		resize();
		startLoop();
	}

	function init() {
		initLanguageSwitcher();
		initHeaderAndMenu();
		initHeroStage();
		initTrilhaBoard();
		initClaudeSimulator();
		initDiscordKitPreview();
		initStackFilter();
		initProjectDialog();
		initCopyEmail();
		initScrollReveal();
		initInteractiveMotion();
		initHeroCanvas();

		applyLanguage(getSavedLanguage());

		window.addEventListener("resize", () => {
			positionAllThumbs();
			drawArchWires();
		});
		if (document.fonts && document.fonts.ready) {
			document.fonts.ready.then(positionAllThumbs);
		}
	}

	if (document.readyState === "loading") {
		document.addEventListener("DOMContentLoaded", init);
	} else {
		init();
	}
})();
