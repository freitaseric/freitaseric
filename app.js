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
					"pt-BR": "Open source · v1.0.1 · MIT · App nativo macOS (Menu Bar)",
					en: "Open source · v1.0.1 · MIT · Native macOS Menu Bar app",
				},
				description: {
					"pt-BR":
						"Aplicativo nativo na barra de menus do macOS para acompanhar a sessão de 5h e a cota semanal do Claude, com histórico de 24h em Swift Charts, alertas em 80%/95%, distribuição via Homebrew Cask com CI/CD no GitHub Actions e site oficial com simulador interativo.",
					en: "Native macOS menu bar application to track your 5-hour Claude session and weekly quota in real time, with 24h Swift Charts history, 80%/95% alerts, Homebrew Cask distribution with GitHub Actions CI/CD, and an official site featuring an interactive simulator.",
				},
				highlights: {
					"pt-BR": [
						"Agente nativo na barra de menus (LSUIElement) com sessão de 5h, cota de 7 dias, histórico 24h em Swift Charts, projeção linear em SwiftData, alertas em 80%/95% e atalho ⌃⌥⌘U.",
						"Pipeline completo de CI/CD no GitHub Actions (ci.yml e release.yml): build Release, assinatura verificada, empacotamento .zip, SHA-256 e atualização automática do Cask por tag (v1.0.1).",
						"Distribuição open source (MIT) com tap próprio no Homebrew Cask, instalador local (install.sh), autenticação no Keychain com App Sandbox e documentação de segurança e contribuição.",
						"Site oficial zero-build no GitHub Pages com simulador interativo do popover macOS usando View Transitions, Scroll-Driven Animations, CSS Anchor Positioning e light-dark().",
					],
					en: [
						"Native menu bar agent (LSUIElement) tracking 5-hour session and 7-day quota, 24h Swift Charts history, SwiftData linear projection, 80%/95% local alerts, and ⌃⌥⌘U global hotkey.",
						"Automated GitHub Actions CI/CD pipeline (ci.yml and release.yml): Release builds, verified code signing, .zip packaging, SHA-256 checksums, and automatic Cask updates per tag (v1.0.1).",
						"Full open-source (MIT) distribution with an in-repo Homebrew Cask tap, one-command local installer (install.sh), Keychain auth in App Sandbox, plus SECURITY.md and CONTRIBUTING.md governance.",
						"Zero-build official GitHub Pages site featuring a live macOS popover simulator built with View Transitions, Scroll-Driven Animations, CSS Anchor Positioning, and light-dark().",
					],
				},
				stack:
					"Swift · SwiftUI · SwiftData · Swift Charts · Homebrew Cask · GitHub Actions · macOS",
				links: [
					{
						labelKey: "dialogRepoLink",
						url: "https://github.com/freitaseric/ClaudeUsageTracker",
						primary: true,
					},
					{
						labelKey: "dialogSiteLink",
						url: "https://freitaseric.github.io/ClaudeUsageTracker/",
						primary: false,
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
				archRailAria: "Etapas da arquitetura",
				projectsDeckAria: "Navegar entre projetos",
				mobileDockAria: "Navegação rápida",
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
				claudeMeta: "Open source · v1.0.1 · MIT · App nativo macOS (Menu Bar)",
				claudeDesc:
					"Aplicativo nativo na barra de menus do macOS para acompanhar a sessão de 5h e a cota semanal do Claude, com histórico de 24h em Swift Charts, alertas em 80%/95%, distribuição via Homebrew Cask com CI/CD no GitHub Actions e site oficial com simulador interativo.",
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
				dialogSiteLink: "Documentação e simulador",
				dialogTabsAria: "Seções do projeto",
				dialogTabOverview: "Visão geral",
				dialogTabArch: "Arquitetura",
				dialogTabRun: "Uso rápido",
				dialogCopyCmd: "Copiar",
				dialogCopied: "Copiado",
				cmdOpenLabel: "Abrir busca rápida",
				cmdPlaceholder: "Buscar seções, projetos e ações",
				cmdEmpty: "Nada encontrado",
				cmdHintNav: "↑ ↓ navegar",
				cmdHintRun: "↵ abrir",
				cmdHintClose: "esc fechar",
				cmdGroupGo: "Navegar",
				cmdGroupProjects: "Projetos",
				cmdGroupActions: "Ações",
				cmdGoTop: "Início",
				cmdProjectHint: "Ver detalhes",
				cmdCopyEmail: "Copiar e-mail",
				cmdSendEmail: "Enviar e-mail",
				cmdOpenGithub: "Abrir GitHub",
				cmdSwitchLang: "Mudar para English",
				cmdToggleTheme: "Alternar tema claro e escuro",
				cmdPrint: "Salvar currículo em PDF",
				themeToDark: "Ativar tema escuro",
				themeToLight: "Ativar tema claro",
				printResume: "Salvar currículo (PDF)",
				liveUpdated: "Última atividade no GitHub:",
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
				archRailAria: "Architecture stages",
				projectsDeckAria: "Browse projects",
				mobileDockAria: "Quick navigation",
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
				claudeMeta: "Open source · v1.0.1 · MIT · Native macOS Menu Bar app",
				claudeDesc:
					"Native macOS menu bar application to track your 5-hour Claude session and weekly quota in real time, with 24h Swift Charts history, 80%/95% alerts, Homebrew Cask distribution with GitHub Actions CI/CD, and an official site featuring an interactive simulator.",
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
				dialogSiteLink: "Docs & simulator",
				dialogTabsAria: "Project sections",
				dialogTabOverview: "Overview",
				dialogTabArch: "Architecture",
				dialogTabRun: "Quick start",
				dialogCopyCmd: "Copy",
				dialogCopied: "Copied",
				cmdOpenLabel: "Open quick search",
				cmdPlaceholder: "Search sections, projects, and actions",
				cmdEmpty: "Nothing found",
				cmdHintNav: "↑ ↓ navigate",
				cmdHintRun: "↵ open",
				cmdHintClose: "esc close",
				cmdGroupGo: "Navigate",
				cmdGroupProjects: "Projects",
				cmdGroupActions: "Actions",
				cmdGoTop: "Top",
				cmdProjectHint: "View details",
				cmdCopyEmail: "Copy email",
				cmdSendEmail: "Send email",
				cmdOpenGithub: "Open GitHub",
				cmdSwitchLang: "Switch to Português",
				cmdToggleTheme: "Toggle light and dark theme",
				cmdPrint: "Save resume as PDF",
				themeToDark: "Switch to dark theme",
				themeToLight: "Switch to light theme",
				printResume: "Save resume (PDF)",
				liveUpdated: "Last GitHub activity:",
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
	var openProjectApi = null;
	var stepProjectApi = null;
	var openPaletteApi = null;
	var toggleThemeApi = null;
	var syncMobileArchRailApi = null;
	var positionMobileDockPillApi = null;
	var THEME_KEY = "eric_portfolio_theme";
	var toastTimer = null;

	/*
	 * Detalhes extras exibidos no modal: fluxo de arquitetura, especificações e comando de uso.
	 * Valores como string são iguais nos dois idiomas; use { "pt-BR": "", en: "" } quando precisar traduzir.
	 */
	var PROJECT_DETAILS = {
		trilha: {
			accent: "#FF4D2A",
			image: {
				src: "./assets/projects/trilha.jpg",
				alt: {
					"pt-BR": "Prévia visual do Trilha, gestor autohospedado com trilha de auditoria e eventos do GitHub",
					en: "Visual preview of Trilha, a self-hosted software tracker with GitHub audit trail",
				},
				caption: {
					"pt-BR": "Trilha de auditoria em tempo real com Phoenix LiveView e PostgreSQL 18.",
					en: "Real-time audit trail powered by Phoenix LiveView and PostgreSQL 18.",
				},
			},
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
			image: {
				src: "./assets/projects/claude.jpg",
				alt: {
					"pt-BR": "Prévia visual do ClaudeUsageTracker na barra de menus do macOS com anel de uso e gráfico de 24h",
					en: "Visual preview of ClaudeUsageTracker macOS menu bar popover with usage ring and 24h chart",
				},
				caption: {
					"pt-BR": "Popover nativo em SwiftUI na barra de menus com histórico de 24h e alertas.",
					en: "Native SwiftUI menu bar popover with 24-hour history and threshold alerts.",
				},
			},
			flow: [
				["claude.ai", "WKWebView · Keychain"],
				["SwiftData", "24h · Regressão linear"],
				["MenuBarExtra", "SwiftUI · Swift Charts"],
				["GitHub Actions", "Release · Homebrew Cask"],
			],
			specs: [
				["specLang", "Swift"],
				["specLicense", "MIT"],
				["specRelease", "v1.0.1"],
				["specDeploy", "freitaseric.github.io/ClaudeUsageTracker"],
				["specInstall", "Homebrew Cask · install.sh"],
				["specCi", "GitHub Actions (CI + Release)"],
				["specSecurity", "App Sandbox · Keychain · SHA-256"],
			],
			cmd: {
				label: { "pt-BR": "Homebrew Cask (macOS)", en: "Homebrew Cask (macOS)" },
				lines: [
					"brew tap freitaseric/claudeusagetracker https://github.com/freitaseric/ClaudeUsageTracker",
					"brew install --cask claude-usage-tracker",
				],
				note: {
					"pt-BR":
						"Instalação direta com validação SHA-256 pelo tap próprio, ou compilação local em Release via ./install.sh.",
					en: "Direct install with SHA-256 verification via the in-repo tap, or local Release build via ./install.sh.",
				},
			},
		},
		discordkit: {
			accent: "#38BDF8",
			image: {
				src: "./assets/projects/discordkit.jpg",
				alt: {
					"pt-BR": "Visualização da arquitetura do DiscordKit com roteamento de interações e Components V2 em Go",
					en: "Architecture visual of DiscordKit showing Go interaction routing and Components V2",
				},
				caption: {
					"pt-BR": "Router unificado, middlewares tipados e Components V2 sobre discordgo.",
					en: "Unified router, typed middleware, and Components V2 built on discordgo.",
				},
			},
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
			image: {
				src: "./assets/projects/astris.jpg",
				alt: {
					"pt-BR": "Visualização do Astris, framework web fullstack em TypeScript sobre Bun com compilação em binário único",
					en: "Visual of Astris, a fullstack TypeScript web framework on Bun with single-binary compilation",
				},
				caption: {
					"pt-BR": "Roteamento por arquivos, SSR com hidratação SPA e binário único via Bun.",
					en: "File-based routing, SSR with SPA hydration, and single-binary builds via Bun.",
				},
			},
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
			image: {
				src: "./assets/projects/aresta.jpg",
				alt: {
					"pt-BR": "Visualização do Aresta, plataforma autohospedada em Go para agentes locais com Ollama",
					en: "Visual of Aresta, a self-hosted Go platform for local AI agents with Ollama",
				},
				caption: {
					"pt-BR": "Orquestração local de agentes em Go, PostgreSQL 18 e Ollama (projeto arquivado).",
					en: "Local agent orchestration in Go, PostgreSQL 18, and Ollama (archived project).",
				},
			},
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
			if (!item.url) {
				continue;
			}
			var li = document.createElement("li");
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
			list.appendChild(li);
		}

		var printItem = document.createElement("li");
		printItem.className = "contact-print";
		var printBtn = document.createElement("button");
		printBtn.type = "button";
		printBtn.className = "contact-link";
		printBtn.textContent = t("printResume");
		printBtn.addEventListener("click", () => {
			window.print();
		});
		printItem.appendChild(printBtn);
		list.appendChild(printItem);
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
		initVanillaTilt(container.querySelectorAll(".secondary-project-card"), {
			max: 6,
			speed: 400,
			perspective: 1000,
			glare: true,
			"max-glare": 0.14,
			scale: 1.01,
			gyroscope: true,
			gyroscopeMinAngleX: -35,
			gyroscopeMaxAngleX: 35,
			gyroscopeMinAngleY: -35,
			gyroscopeMaxAngleY: 35,
		});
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
		var mediaEl = document.getElementById("dialog-media");
		var mediaImgEl = document.getElementById("dialog-media-img");
		var mediaCaptionEl = document.getElementById("dialog-media-caption");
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

		if (mediaEl && mediaImgEl && mediaCaptionEl) {
			if (detail.image && detail.image.src) {
				mediaImgEl.onerror = () => {
					mediaEl.hidden = true;
				};
				mediaImgEl.src = detail.image.src;
				mediaImgEl.alt = pickLang(detail.image.alt) || project.title;
				var captionText = pickLang(detail.image.caption) || "";
				mediaCaptionEl.textContent = captionText;
				mediaCaptionEl.hidden = !captionText;
				mediaEl.hidden = false;
			} else {
				mediaEl.hidden = true;
				mediaImgEl.removeAttribute("src");
				mediaImgEl.alt = "";
				mediaCaptionEl.textContent = "";
			}
		}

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
		loadDialogLive(state.activeProjectId, project);
	}

	function showToast(message) {
		var el = document.getElementById("toast");
		if (!el || !message) {
			return;
		}
		el.textContent = message;
		el.classList.add("is-visible");
		if (toastTimer) {
			window.clearTimeout(toastTimer);
		}
		toastTimer = window.setTimeout(() => {
			el.classList.remove("is-visible");
		}, 2400);
	}

	function parseGitHubRepo(project) {
		var links = project && project.links ? project.links : [];
		for (var i = 0; i < links.length; i += 1) {
			var url = links[i].url || "";
			var match = url.match(/^https:\/\/github\.com\/([^/]+)\/([^/#?]+)/);
			if (match) {
				return match[1] + "/" + match[2];
			}
		}
		return null;
	}

	function formatLiveDate(iso) {
		if (!iso) {
			return "";
		}
		var date = new Date(iso);
		if (Number.isNaN(date.getTime())) {
			return "";
		}
		try {
			return new Intl.DateTimeFormat(state.lang, {
				month: "short",
				year: "numeric",
			}).format(date);
		} catch (err) {
			return iso.slice(0, 10);
		}
	}

	function renderDialogLive(el, data) {
		if (!el) {
			return;
		}
		if (!data) {
			el.hidden = true;
			el.textContent = "";
			return;
		}
		var parts = [];
		if (data.tag) {
			parts.push(data.tag);
		}
		if (typeof data.stars === "number" && data.stars > 0) {
			parts.push("★ " + data.stars);
		}
		var formatted = formatLiveDate(data.pushedAt);
		if (formatted) {
			parts.push(t("liveUpdated") + " " + formatted);
		}
		if (!parts.length) {
			el.hidden = true;
			return;
		}
		el.textContent = parts.join(" · ");
		el.hidden = false;
	}

	function loadDialogLive(projectId, project) {
		var el = document.getElementById("dialog-live");
		if (!el) {
			return;
		}
		el.hidden = true;
		el.textContent = "";
		var slug = parseGitHubRepo(project);
		if (!slug || typeof window.fetch !== "function") {
			return;
		}

		var cacheKey = "eric_gh_" + slug;
		try {
			var raw = window.sessionStorage.getItem(cacheKey);
			if (raw) {
				var cached = JSON.parse(raw);
				if (cached && Date.now() - cached.ts < 60 * 60 * 1000) {
					renderDialogLive(el, cached.data);
					return;
				}
			}
		} catch (err) {
			// Ignore storage errors
		}

		var headers = { Accept: "application/vnd.github+json" };
		var repoReq = window
			.fetch("https://api.github.com/repos/" + slug, { headers: headers })
			.then((res) => (res.ok ? res.json() : null))
			.catch(() => null);
		var relReq = window
			.fetch("https://api.github.com/repos/" + slug + "/releases/latest", {
				headers: headers,
			})
			.then((res) => (res.ok ? res.json() : null))
			.catch(() => null);

		Promise.all([repoReq, relReq]).then((results) => {
			var repo = results[0];
			var rel = results[1];
			if (!repo && !rel) {
				return;
			}
			var data = {
				stars: repo && typeof repo.stargazers_count === "number" ? repo.stargazers_count : 0,
				pushedAt: repo && repo.pushed_at ? repo.pushed_at : "",
				tag: rel && rel.tag_name ? rel.tag_name : "",
			};
			try {
				window.sessionStorage.setItem(
					cacheKey,
					JSON.stringify({ ts: Date.now(), data: data }),
				);
			} catch (err) {
				// Ignore storage errors
			}
			if (state.activeProjectId === projectId) {
				renderDialogLive(el, data);
			}
		});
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
		updateThemeButton();
		updateCmdCopy();
		if (syncMobileArchRailApi) {
			syncMobileArchRailApi();
		}

		window.requestAnimationFrame(() => {
			positionAllThumbs();
			if (positionMobileDockPillApi) {
				positionMobileDockPillApi();
			}
		});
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
			if (syncMobileArchRailApi) {
				syncMobileArchRailApi(true);
			}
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
			tiles[k].addEventListener("pointerenter", function (event) {
				if (event.pointerType === "touch") {
					return;
				}
				state.previewTrack = this.getAttribute("data-track");
				syncActiveArchTrack();
			});

			tiles[k].addEventListener("pointerleave", (event) => {
				if (event.pointerType === "touch") {
					return;
				}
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

		var installBtn = document.getElementById("dk-install-btn");
		if (installBtn) {
			installBtn.addEventListener("click", () => {
				var cmd = installBtn.getAttribute("data-copy") || "";
				var label = installBtn.querySelector(".dk-install-action");
				var done = () => {
					if (label) {
						label.textContent = t("dialogCopied");
						window.setTimeout(() => {
							label.textContent = t("dialogCopyCmd");
						}, 1600);
					}
					showToast(t("dialogCopied") + ": " + cmd);
				};
				if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
					navigator.clipboard.writeText(cmd).then(done, () => {});
				}
			});
		}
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

		openProjectApi = openProject;
		stepProjectApi = stepProject;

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

		// Radial cursor spotlight across dark interactive cards (3D tilt handled by VanillaTilt)
		var spotSurfaces = document.querySelectorAll(
			".arch-stage, .trilha-board, .claude-popover, .discordkit-preview",
		);
		for (var i = 0; i < spotSurfaces.length; i += 1) {
			((surface) => {
				surface.addEventListener(
					"pointermove",
					(event) => {
						if (event.pointerType === "touch") {
							return;
						}
						var rect = surface.getBoundingClientRect();
						if (!rect.width || !rect.height) {
							return;
						}
						var x = event.clientX - rect.left;
						var y = event.clientY - rect.top;
						surface.style.setProperty("--spot-x", x.toFixed(1) + "px");
						surface.style.setProperty("--spot-y", y.toFixed(1) + "px");
						surface.style.setProperty("--spot-opacity", "1");
					},
					{ passive: true },
				);

				surface.addEventListener("pointerleave", () => {
					surface.style.setProperty("--spot-opacity", "0");
				});
			})(spotSurfaces[i]);
		}

		// Magnetic hover pull on primary buttons (delegated so dynamic buttons get it too)
		document.addEventListener(
			"pointermove",
			(event) => {
				if (event.pointerType === "touch") {
					return;
				}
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
		var isInView = true;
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
			ctx.strokeStyle =
				document.documentElement.getAttribute("data-theme") === "dark"
					? "rgba(245, 246, 250, 0.16)"
					: "rgba(12, 20, 43, 0.12)";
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
			if (reducedMotionQuery.matches || document.hidden || !isInView) {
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
			if (
				!reducedMotionQuery.matches &&
				!document.hidden &&
				isInView &&
				rafId === null
			) {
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

		window.addEventListener(
			"pointerdown",
			(event) => {
				if (
					event.pointerType !== "touch" ||
					!width ||
					!height ||
					reducedMotionQuery.matches
				) {
					return;
				}
				targetX = event.clientX / window.innerWidth;
				targetY = event.clientY / window.innerHeight;
			},
			{ passive: true },
		);

		if ("IntersectionObserver" in window) {
			var heroSection = document.getElementById("inicio") || canvas;
			var visObserver = new IntersectionObserver(
				(entries) => {
					for (var e = 0; e < entries.length; e += 1) {
						isInView = entries[e].isIntersecting;
						if (isInView) {
							startLoop();
						}
					}
				},
				{ threshold: 0.02 },
			);
			visObserver.observe(heroSection);
		}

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

	function updateThemeButton() {
		var btn = document.getElementById("theme-toggle");
		var meta = document.querySelector('meta[name="theme-color"]');
		var isDark = document.documentElement.getAttribute("data-theme") === "dark";
		if (btn) {
			btn.setAttribute("aria-pressed", isDark ? "true" : "false");
			btn.setAttribute("aria-label", t(isDark ? "themeToLight" : "themeToDark"));
		}
		if (meta) {
			meta.setAttribute("content", isDark ? "#070B18" : "#F5F6FA");
		}
	}

	function initThemeToggle() {
		var btn = document.getElementById("theme-toggle");
		if (!btn) {
			return;
		}

		function applyTheme(dark) {
			if (dark) {
				document.documentElement.setAttribute("data-theme", "dark");
			} else {
				document.documentElement.removeAttribute("data-theme");
			}
			try {
				window.localStorage.setItem(THEME_KEY, dark ? "dark" : "light");
			} catch (err) {
				// Ignore storage errors
			}
			updateThemeButton();
		}

		function toggleTheme(originX, originY) {
			var nextDark =
				document.documentElement.getAttribute("data-theme") !== "dark";

			if (
				typeof document.startViewTransition !== "function" ||
				reducedMotionQuery.matches
			) {
				applyTheme(nextDark);
				return;
			}

			var x = typeof originX === "number" ? originX : window.innerWidth / 2;
			var y = typeof originY === "number" ? originY : 38;
			var maxRadius = Math.hypot(
				Math.max(x, window.innerWidth - x),
				Math.max(y, window.innerHeight - y),
			);

			document.documentElement.classList.add("theme-transition");
			var transition = document.startViewTransition(() => {
				applyTheme(nextDark);
			});

			transition.ready
				.then(() => {
					document.documentElement.animate(
						{
							clipPath: [
								"circle(0px at " + x + "px " + y + "px)",
								"circle(" + maxRadius + "px at " + x + "px " + y + "px)",
							],
						},
						{
							duration: 480,
							easing: "cubic-bezier(0.22, 1, 0.36, 1)",
							pseudoElement: "::view-transition-new(root)",
						},
					);
				})
				.catch(() => {});

			transition.finished
				.finally(() => {
					document.documentElement.classList.remove("theme-transition");
				})
				.catch(() => {});
		}

		toggleThemeApi = toggleTheme;
		btn.addEventListener("click", (event) => {
			var rect = btn.getBoundingClientRect();
			var x = event.clientX || rect.left + rect.width / 2;
			var y = event.clientY || rect.top + rect.height / 2;
			toggleTheme(x, y);
		});
		updateThemeButton();
	}

	function initScrollSpy() {
		var sections = ["inicio", "projetos", "stack", "trajetoria", "contato"]
			.map((id) => document.getElementById(id))
			.filter(Boolean);
		var links = document.querySelectorAll(
			".nav-link, .mobile-nav-link, .mobile-dock-item",
		);
		if (!sections.length || !links.length) {
			return;
		}

		var currentId = "";
		function setCurrent(id) {
			if (id === currentId) {
				return;
			}
			currentId = id;
			for (var i = 0; i < links.length; i += 1) {
				var match = Boolean(id && links[i].getAttribute("href") === "#" + id);
				links[i].classList.toggle("is-current", match);
				if (match) {
					links[i].setAttribute("aria-current", "true");
				} else {
					links[i].removeAttribute("aria-current");
				}
			}
			if (positionMobileDockPillApi) {
				positionMobileDockPillApi();
			}
		}

		var ticking = false;
		function update() {
			ticking = false;
			var probe = window.scrollY + window.innerHeight * 0.35;
			var active = "inicio";
			if (
				window.innerHeight + window.scrollY >=
				document.documentElement.scrollHeight - 40
			) {
				active = sections[sections.length - 1].id;
			} else {
				for (var i = 0; i < sections.length; i += 1) {
					if (sections[i].offsetTop <= probe) {
						active = sections[i].id;
					}
				}
			}
			setCurrent(active);
		}

		window.addEventListener(
			"scroll",
			() => {
				if (!ticking) {
					ticking = true;
					window.requestAnimationFrame(update);
				}
			},
			{ passive: true },
		);
		update();
	}

	function updateCmdCopy() {
		var input = document.getElementById("cmd-input");
		var dialog = document.getElementById("cmd-palette");
		if (input) {
			input.setAttribute("placeholder", t("cmdPlaceholder"));
		}
		if (dialog) {
			dialog.setAttribute("aria-label", t("cmdOpenLabel"));
		}
	}

	function initCommandPalette() {
		var dialog = document.getElementById("cmd-palette");
		var input = document.getElementById("cmd-input");
		var list = document.getElementById("cmd-list");
		var empty = document.getElementById("cmd-empty");
		var openBtn = document.getElementById("cmd-open-btn");
		var kbdHint = document.getElementById("cmd-kbd-hint");
		if (!dialog || !input || !list || !empty) {
			return;
		}

		var isMac = /Mac|iPhone|iPad/.test(navigator.platform || "");
		if (kbdHint) {
			kbdHint.textContent = isMac ? "⌘K" : "Ctrl K";
		}

		var flat = [];
		var selected = 0;

		function normalize(str) {
			return (str || "")
				.toLowerCase()
				.normalize("NFD")
				.replace(/[\u0300-\u036f]/g, "");
		}

		function scrollToSection(id) {
			var el = document.getElementById(id);
			if (el) {
				el.scrollIntoView({ behavior: reducedMotionQuery.matches ? "auto" : "smooth" });
			}
		}

		function copyEmailWithToast() {
			var email = PORTFOLIO_DATA.contact.email;
			if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
				navigator.clipboard.writeText(email).then(
					() => showToast(t("emailCopied")),
					() => showToast(email),
				);
			} else {
				showToast(email);
			}
		}

		function buildItems() {
			var items = [
				{ group: t("cmdGroupGo"), label: t("cmdGoTop"), hint: "#inicio", run: () => scrollToSection("inicio") },
				{ group: t("cmdGroupGo"), label: t("navProjects"), hint: "#projetos", run: () => scrollToSection("projetos") },
				{ group: t("cmdGroupGo"), label: t("navStack"), hint: "#stack", run: () => scrollToSection("stack") },
				{ group: t("cmdGroupGo"), label: t("navJourney"), hint: "#trajetoria", run: () => scrollToSection("trajetoria") },
				{ group: t("cmdGroupGo"), label: t("navContact"), hint: "#contato", run: () => scrollToSection("contato") },
			];

			for (var i = 0; i < PROJECT_ORDER.length; i += 1) {
				(function (id) {
					var proj = PORTFOLIO_DATA.projects[id];
					if (!proj) {
						return;
					}
					items.push({
						group: t("cmdGroupProjects"),
						label: proj.title,
						hint: t("cmdProjectHint"),
						keywords: proj.stack + " " + proj.meta[state.lang],
						run: () => {
							if (openProjectApi) {
								openProjectApi(id, openBtn);
							}
						},
					});
				})(PROJECT_ORDER[i]);
			}

			items.push(
				{
					group: t("cmdGroupActions"),
					label: t("cmdCopyEmail"),
					hint: PORTFOLIO_DATA.contact.email,
					run: copyEmailWithToast,
				},
				{
					group: t("cmdGroupActions"),
					label: t("cmdSendEmail"),
					hint: "mailto:",
					run: () => {
						window.location.href = "mailto:" + PORTFOLIO_DATA.contact.email;
					},
				},
				{
					group: t("cmdGroupActions"),
					label: t("cmdOpenGithub"),
					hint: "github.com/freitaseric",
					run: () => {
						window.open("https://github.com/freitaseric", "_blank", "noopener,noreferrer");
					},
				},
				{
					group: t("cmdGroupActions"),
					label: t("cmdToggleTheme"),
					hint: document.documentElement.getAttribute("data-theme") === "dark" ? "Light" : "Dark",
					run: () => {
						if (toggleThemeApi) {
							toggleThemeApi();
						}
					},
				},
				{
					group: t("cmdGroupActions"),
					label: t("cmdSwitchLang"),
					hint: state.lang === "pt-BR" ? "EN" : "PT",
					run: () => {
						applyLanguage(state.lang === "pt-BR" ? "en" : "pt-BR");
					},
				},
				{
					group: t("cmdGroupActions"),
					label: t("cmdPrint"),
					hint: "PDF",
					run: () => {
						window.setTimeout(() => window.print(), 120);
					},
				},
			);

			return items;
		}

		function highlight(idx) {
			if (!flat.length) {
				return;
			}
			selected = (idx + flat.length) % flat.length;
			var opts = list.querySelectorAll(".cmd-option");
			for (var i = 0; i < opts.length; i += 1) {
				var on = i === selected;
				opts[i].setAttribute("aria-selected", on ? "true" : "false");
				if (on) {
					input.setAttribute("aria-activedescendant", opts[i].id);
					opts[i].scrollIntoView({ block: "nearest" });
				}
			}
		}

		function renderList(query) {
			var q = normalize(query).trim();
			var all = buildItems();
			flat = q
				? all.filter((it) =>
						normalize(it.label + " " + it.hint + " " + (it.keywords || "")).indexOf(q) !== -1,
					)
				: all;

			list.innerHTML = "";
			selected = 0;

			if (!flat.length) {
				empty.hidden = false;
				input.removeAttribute("aria-activedescendant");
				return;
			}
			empty.hidden = true;

			var lastGroup = "";
			for (var i = 0; i < flat.length; i += 1) {
				var it = flat[i];
				if (it.group !== lastGroup) {
					lastGroup = it.group;
					var heading = document.createElement("li");
					heading.className = "cmd-group";
					heading.setAttribute("role", "presentation");
					heading.textContent = it.group;
					list.appendChild(heading);
				}

				var li = document.createElement("li");
				li.className = "cmd-option";
				li.id = "cmd-opt-" + i;
				li.setAttribute("role", "option");
				li.setAttribute("aria-selected", i === 0 ? "true" : "false");
				li.setAttribute("data-cmd-index", String(i));

				var lbl = document.createElement("span");
				lbl.textContent = it.label;
				var hint = document.createElement("span");
				hint.className = "cmd-option-hint";
				hint.textContent = it.hint;

				li.appendChild(lbl);
				li.appendChild(hint);
				list.appendChild(li);
			}
			input.setAttribute("aria-activedescendant", "cmd-opt-0");
		}

		function openPalette() {
			var projectDialog = document.getElementById("project-dialog");
			if (projectDialog && projectDialog.open) {
				projectDialog.close();
			}
			input.value = "";
			renderList("");
			if (typeof dialog.showModal === "function") {
				dialog.showModal();
			} else {
				dialog.setAttribute("open", "");
			}
			input.focus();
		}

		function closePalette() {
			if (typeof dialog.close === "function" && dialog.open) {
				dialog.close();
			} else {
				dialog.removeAttribute("open");
			}
		}

		function runSelected() {
			var item = flat[selected];
			if (!item) {
				return;
			}
			closePalette();
			item.run();
		}

		openPaletteApi = openPalette;

		if (openBtn) {
			openBtn.addEventListener("click", openPalette);
		}

		input.addEventListener("input", () => {
			renderList(input.value);
		});

		input.addEventListener("keydown", (event) => {
			if (event.key === "ArrowDown") {
				event.preventDefault();
				highlight(selected + 1);
			} else if (event.key === "ArrowUp") {
				event.preventDefault();
				highlight(selected - 1);
			} else if (event.key === "Enter") {
				event.preventDefault();
				runSelected();
			}
		});

		list.addEventListener("click", (event) => {
			var opt = event.target.closest(".cmd-option");
			if (!opt) {
				return;
			}
			selected = Number(opt.getAttribute("data-cmd-index"));
			runSelected();
		});

		list.addEventListener("pointermove", (event) => {
			var opt = event.target.closest(".cmd-option");
			if (!opt) {
				return;
			}
			var idx = Number(opt.getAttribute("data-cmd-index"));
			if (idx !== selected) {
				highlight(idx);
			}
		});

		dialog.addEventListener("click", (event) => {
			if (event.target === dialog) {
				closePalette();
			}
		});

		document.addEventListener("keydown", (event) => {
			if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
				event.preventDefault();
				if (dialog.open) {
					closePalette();
				} else {
					openPalette();
				}
			}
		});
	}

	function initMobileDock() {
		var track = document.getElementById("mobile-dock-track");
		var pill = document.getElementById("mobile-dock-pill");
		var searchBtn = document.getElementById("mobile-dock-search");
		if (!track || !pill) {
			return;
		}

		function positionPill() {
			var activeItem = track.querySelector(".mobile-dock-item.is-current");
			if (!activeItem || !activeItem.offsetWidth) {
				return;
			}
			pill.style.width = activeItem.offsetWidth + "px";
			pill.style.transform = "translateX(" + activeItem.offsetLeft + "px)";
		}

		positionMobileDockPillApi = () => {
			window.requestAnimationFrame(positionPill);
			window.setTimeout(positionPill, 280);
		};

		var items = track.querySelectorAll(".mobile-dock-item");
		for (var i = 0; i < items.length; i += 1) {
			items[i].addEventListener("click", function () {
				for (var j = 0; j < items.length; j += 1) {
					items[j].classList.toggle("is-current", items[j] === this);
				}
				positionMobileDockPillApi();
			});
		}

		if (searchBtn) {
			searchBtn.addEventListener("click", () => {
				if (openPaletteApi) {
					openPaletteApi();
				}
			});
		}

		positionMobileDockPillApi();
	}

	function initMobileArchPipeline() {
		var rail = document.getElementById("arch-mobile-rail");
		var viewport = document.getElementById("stage-viewport");
		if (!rail || !viewport) {
			return;
		}

		var steps = rail.querySelectorAll(".arch-rail-step");
		var wireRaf = null;

		function setActiveStep(idx) {
			for (var i = 0; i < steps.length; i += 1) {
				var active = i === idx;
				steps[i].classList.toggle("is-active", active);
				if (active) {
					steps[i].setAttribute("aria-current", "step");
				} else {
					steps[i].removeAttribute("aria-current");
				}
			}
		}

		function syncRailLabels(resetScroll) {
			var panel = document.getElementById("stage-panel-" + state.surface);
			if (!panel) {
				return;
			}
			var grid = panel.querySelector(".arch-grid");
			var laneHeads = panel.querySelectorAll(".arch-lane-head span");
			for (var i = 0; i < steps.length; i += 1) {
				var lbl = steps[i].querySelector(".arch-rail-label");
				if (lbl && laneHeads[i]) {
					lbl.textContent = laneHeads[i].textContent;
				}
			}
			if (resetScroll && grid) {
				grid.scrollLeft = 0;
				setActiveStep(0);
			}
		}

		syncMobileArchRailApi = syncRailLabels;

		function bindGrid(grid) {
			var lanes = grid.querySelectorAll(".arch-lane");
			if (!lanes.length) {
				return;
			}

			function detectClosestLane() {
				var scrollLeft = grid.scrollLeft;
				var closest = 0;
				var bestDist = Infinity;
				for (var i = 0; i < lanes.length; i += 1) {
					var dist = Math.abs(lanes[i].offsetLeft - scrollLeft);
					if (dist < bestDist) {
						bestDist = dist;
						closest = i;
					}
				}
				setActiveStep(closest);
			}

			grid.addEventListener("scrollsnapchange", (event) => {
				var snapped = event.snapTargetInline;
				if (snapped) {
					var idx = Array.prototype.indexOf.call(lanes, snapped);
					if (idx !== -1) {
						setActiveStep(idx);
					}
				}
				drawArchWires();
			});

			grid.addEventListener(
				"scroll",
				() => {
					if (!wireRaf) {
						wireRaf = window.requestAnimationFrame(() => {
							wireRaf = null;
							detectClosestLane();
							drawArchWires();
						});
					}
				},
				{ passive: true },
			);
		}

		var grids = viewport.querySelectorAll(".arch-grid");
		for (var g = 0; g < grids.length; g += 1) {
			bindGrid(grids[g]);
		}

		for (var s = 0; s < steps.length; s += 1) {
			steps[s].addEventListener("click", function () {
				var idx = Number(this.getAttribute("data-lane-index"));
				var panel = document.getElementById("stage-panel-" + state.surface);
				if (!panel) {
					return;
				}
				var lanes = panel.querySelectorAll(".arch-lane");
				if (lanes[idx]) {
					lanes[idx].scrollIntoView({
						behavior: reducedMotionQuery.matches ? "auto" : "smooth",
						inline: "start",
						block: "nearest",
					});
					setActiveStep(idx);
				}
			});
		}

		syncRailLabels(false);
	}

	function initMobileProjectsDeck() {
		var list = document.getElementById("projects-list");
		var counter = document.getElementById("projects-deck-counter");
		var dotsWrap = document.getElementById("projects-deck-dots");
		if (!list || !counter || !dotsWrap) {
			return;
		}

		var cards = list.querySelectorAll(".project-band");
		var dots = dotsWrap.querySelectorAll(".deck-dot");
		if (!cards.length) {
			return;
		}

		function setActiveCard(idx) {
			var clamped = Math.max(0, Math.min(cards.length - 1, idx));
			counter.textContent = clamped + 1 + " / " + cards.length;
			for (var i = 0; i < dots.length; i += 1) {
				var active = i === clamped;
				dots[i].classList.toggle("is-active", active);
				dots[i].setAttribute("aria-selected", active ? "true" : "false");
			}
		}

		// Modern Web Guidance: native scrollsnapchange with IntersectionObserver fallback
		list.addEventListener("scrollsnapchange", (event) => {
			var snapped = event.snapTargetInline;
			if (snapped) {
				var idx = Array.prototype.indexOf.call(cards, snapped);
				if (idx !== -1) {
					setActiveCard(idx);
				}
			}
		});

		if ("IntersectionObserver" in window) {
			var deckObserver = new IntersectionObserver(
				(entries) => {
					for (var i = 0; i < entries.length; i += 1) {
						if (entries[i].isIntersecting && entries[i].intersectionRatio >= 0.55) {
							var idx = Array.prototype.indexOf.call(cards, entries[i].target);
							if (idx !== -1) {
								setActiveCard(idx);
							}
						}
					}
				},
				{ root: list, threshold: 0.55 },
			);
			for (var c = 0; c < cards.length; c += 1) {
				deckObserver.observe(cards[c]);
			}
		}

		for (var d = 0; d < dots.length; d += 1) {
			dots[d].addEventListener("click", function () {
				var idx = Number(this.getAttribute("data-deck-index"));
				if (cards[idx]) {
					cards[idx].scrollIntoView({
						behavior: reducedMotionQuery.matches ? "auto" : "smooth",
						inline: "center",
						block: "nearest",
					});
					setActiveCard(idx);
				}
			});
		}
	}

	function initBottomSheetGestures() {
		var mobileMq = window.matchMedia("(max-width: 767px)");

		function attachSheetSwipe(dialogId, handleId, allowHorizontalStep) {
			var dialog = document.getElementById(dialogId);
			var handle = document.getElementById(handleId);
			if (!dialog) {
				return;
			}

			var startX = 0;
			var startY = 0;
			var deltaX = 0;
			var deltaY = 0;
			var mode = "";
			var startTime = 0;

			dialog.addEventListener(
				"touchstart",
				(event) => {
					if (!mobileMq.matches || !dialog.open || event.touches.length !== 1) {
						return;
					}
					var touch = event.touches[0];
					startX = touch.clientX;
					startY = touch.clientY;
					deltaX = 0;
					deltaY = 0;
					startTime = Date.now();
					var onHandle = Boolean(handle && handle.contains(event.target));
					var onScrollableInner = Boolean(
						event.target &&
							typeof event.target.closest === "function" &&
							event.target.closest(".dialog-terminal-code, .segmented"),
					);
					mode = onHandle ? "vertical" : onScrollableInner ? "ignore" : "";
				},
				{ passive: true },
			);

			dialog.addEventListener(
				"touchmove",
				(event) => {
					if (
						!mobileMq.matches ||
						!dialog.open ||
						event.touches.length !== 1 ||
						mode === "ignore"
					) {
						return;
					}
					var touch = event.touches[0];
					deltaX = touch.clientX - startX;
					deltaY = touch.clientY - startY;

					if (!mode) {
						if (
							deltaY > 12 &&
							Math.abs(deltaY) > Math.abs(deltaX) * 1.3 &&
							dialog.scrollTop <= 0
						) {
							mode = "vertical";
						} else if (
							allowHorizontalStep &&
							Math.abs(deltaX) > 16 &&
							Math.abs(deltaX) > Math.abs(deltaY) * 1.4
						) {
							mode = "horizontal";
						}
					}

					if (mode === "vertical" && deltaY > 0) {
						dialog.classList.add("is-dragging");
						dialog.style.transform = "translateY(" + deltaY.toFixed(1) + "px)";
					}
				},
				{ passive: true },
			);

			function finishDrag() {
				if (mode === "vertical") {
					dialog.classList.remove("is-dragging");
					var elapsed = Math.max(1, Date.now() - startTime);
					var velocity = deltaY / elapsed;
					if (deltaY > 96 || (deltaY > 40 && velocity > 0.45)) {
						dialog.style.transform = "";
						if (typeof dialog.close === "function" && dialog.open) {
							dialog.close();
						} else {
							dialog.removeAttribute("open");
						}
					} else {
						dialog.style.transform = "";
					}
				} else if (
					mode === "horizontal" &&
					allowHorizontalStep &&
					Math.abs(deltaX) > 58 &&
					stepProjectApi
				) {
					stepProjectApi(deltaX < 0 ? 1 : -1);
				}
				mode = "";
				deltaX = 0;
				deltaY = 0;
			}

			dialog.addEventListener("touchend", finishDrag, { passive: true });
			dialog.addEventListener("touchcancel", finishDrag, { passive: true });
		}

		attachSheetSwipe("project-dialog", "dialog-sheet-handle", true);
		attachSheetSwipe("cmd-palette", "cmd-sheet-handle", false);
	}

	function initVanillaTilt(elements, options) {
		if (
			typeof window.VanillaTilt === "undefined" ||
			reducedMotionQuery.matches ||
			!elements
		) {
			return;
		}
		var list =
			typeof elements.length === "number" ? elements : [elements];
		for (var i = 0; i < list.length; i += 1) {
			var el = list[i];
			if (!el) {
				continue;
			}
			if (el.vanillaTilt && typeof el.vanillaTilt.destroy === "function") {
				el.vanillaTilt.destroy();
			}
			window.VanillaTilt.init(el, options);
		}
	}

	function setupPortfolioTilt() {
		if (
			typeof window.VanillaTilt === "undefined" ||
			reducedMotionQuery.matches
		) {
			return;
		}
		initVanillaTilt(
			document.querySelectorAll(
				".trilha-board, .claude-popover, .discordkit-preview",
			),
			{
				max: 7,
				speed: 420,
				perspective: 1100,
				glare: true,
				"max-glare": 0.16,
				scale: 1.01,
				gyroscope: true,
				gyroscopeMinAngleX: -35,
				gyroscopeMaxAngleX: 35,
				gyroscopeMinAngleY: -35,
				gyroscopeMaxAngleY: 35,
			},
		);
		initVanillaTilt(document.querySelector(".arch-stage"), {
			max: 3,
			speed: 500,
			perspective: 1400,
			glare: true,
			"max-glare": 0.09,
			gyroscope: false,
		});
	}

	function init() {
		initLanguageSwitcher();
		initHeaderAndMenu();
		initThemeToggle();
		initScrollSpy();
		initCommandPalette();
		initHeroStage();
		initTrilhaBoard();
		initClaudeSimulator();
		initDiscordKitPreview();
		initStackFilter();
		initProjectDialog();
		initCopyEmail();
		initScrollReveal();
		initInteractiveMotion();
		setupPortfolioTilt();
		initHeroCanvas();
		initMobileDock();
		initMobileArchPipeline();
		initMobileProjectsDeck();
		initBottomSheetGestures();

		applyLanguage(getSavedLanguage());

		window.addEventListener("resize", () => {
			positionAllThumbs();
			drawArchWires();
			if (positionMobileDockPillApi) {
				positionMobileDockPillApi();
			}
		});
		if (document.fonts && document.fonts.ready) {
			document.fonts.ready.then(() => {
				positionAllThumbs();
				if (positionMobileDockPillApi) {
					positionMobileDockPillApi();
				}
			});
		}
	}

	if (document.readyState === "loading") {
		document.addEventListener("DOMContentLoaded", init);
	} else {
		init();
	}
})();
