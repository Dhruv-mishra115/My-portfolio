export const projects = [
  {
    id: "smart-file-organizer",
    number: "01",
    title: "Smart File Organizer",
    status: "Completed",
    icon: "folder",
    description:
      "A Python tool that organizes files by type, with command-line use and real-time folder monitoring.",
    technologies: ["Python", "PySide6", "Watchdog", "SQLite", "argparse", "JSON configuration", "Logging", "MD5 content hashing"],
    githubUrl: "https://github.com/Dhruv-mishra115/smart-file-organizer",
    liveDemoUrl: null,
    pages: [
      {
        id: "overview",
        label: "Overview",
        heading: "Project overview",
        body:
          "Smart File Organizer sorts files into category folders based on their extensions. A shared Python processing core is used by the PySide6 desktop GUI, argparse command-line interface and optional Watchdog folder monitor, with operation records stored locally in SQLite.",
        objective:
          "Make file sorting repeatable while allowing users to preview planned moves, review operation history and undo an eligible move.",
        textOnly: true,
        points: [
          "Desktop interface built with PySide6 and a CLI built with argparse",
          "Categories and extensions loaded from a JSON configuration file",
          "Content-based duplicate checks and collision-safe destination names",
          "Dry-run preview, operation statistics, history and undo",
        ],
      },
      {
        id: "architecture",
        label: "Architecture",
        heading: "Shared processing architecture",
        body:
          "The PySide6 GUI, argparse CLI and Watchdog event handler call the same organizer logic. That core applies category rules, checks for duplicates, moves files through the filesystem and records operations in SQLite; logging provides runtime records.",
        points: ["GUI and CLI delegate file handling to the organizer module", "The watcher passes stable new files to the same processing function", "SQLite stores operation history and status"],
        images: [
          {
            src: "/images/projects/smart-file-organizer/architecture.png",
            alt: "Smart File Organizer architecture: desktop GUI, CLI and Watchdog feed a shared organizer core connected to the filesystem, SQLite and logging.",
            caption: "Application architecture — interfaces share one organizer core.",
          },
        ],
      },
      {
        id: "workflow",
        label: "Workflow",
        heading: "From file intake to operation history",
        body:
          "A selected folder can be processed on demand through the GUI or CLI, or watched for new files. The organizer hashes each file, determines its category from the configured extension, checks recorded successful moves for a matching hash, and then either skips a duplicate or chooses a safe destination and moves the file. Successful moves and outcomes are recorded for later review.",
        points: ["The watcher waits for a new file’s size to stabilize before processing", "Dry-run reports the planned category and destination without moving the file", "The GUI can show recent history and operation statistics"],
        images: [
          {
            src: "/images/projects/smart-file-organizer/workflow.png",
            alt: "Workflow diagram showing file intake, entry points, processing, category decision, file operations, persistence and user feedback.",
            caption: "Documented workflow from intake through feedback and recovery.",
          },
        ],
      },
      {
        id: "interface",
        label: "Interface",
        heading: "Desktop application",
        body:
          "The PySide6 desktop window provides folder selection, organization and dry-run actions, Watchdog controls, statistics, recent history and undo. These are screenshots of the application itself.",
        images: [
          {
            src: "/images/projects/smart-file-organizer/dashboard.png",
            alt: "Smart File Organizer desktop dashboard with folder selection and organize, dry-run, watch, statistics, history and undo controls.",
            caption: "Dashboard and available operations.",
          },
          {
            src: "/images/projects/smart-file-organizer/folder-selection.png",
            alt: "Desktop application with the folder picker open for selecting a directory.",
            caption: "Selecting a folder.",
          },
          {
            src: "/images/projects/smart-file-organizer/organization-result.png",
            alt: "Desktop activity log after an organization run, including total, moved, duplicate, failed and dry-run counts.",
            caption: "Organization summary in the activity log.",
          },
          {
            src: "/images/projects/smart-file-organizer/advanced-operations.png",
            alt: "Desktop activity log with watcher, statistics, recent history and undo operation output.",
            caption: "Watcher status, statistics, history and undo output.",
          },
        ],
      },
      {
        id: "decisions",
        label: "Engineering",
        heading: "Engineering decisions and constraints",
        body:
          "Several safeguards are explicit in the implementation. Before a move, the organizer checks the file’s MD5 content hash against successful move records; this is used for duplicate detection, not security. If a destination filename already exists, a numbered alternative is chosen instead of overwriting it. Dry-run returns the proposed destination before directory creation or file movement.",
        points: ["Watchdog checks for file-size stability before processing a new file", "Configured category folders are excluded from recursive scanning", "SQLite history records move, duplicate, undo and error outcomes", "Undo checks that the moved file exists and the original path is unoccupied"],
        images: [
          {
            src: "/images/projects/smart-file-organizer/advanced-operations.png",
            alt: "Application activity output showing dry-run results, Watchdog status, operation statistics, recent history and an undo attempt.",
            caption: "The interface exposes operational feedback and recovery actions.",
          },
        ],
      },
      {
        id: "challenges",
        label: "Edge cases",
        heading: "Constraints handled in the processing flow",
        body:
          "The code accounts for several filesystem conditions that can interrupt automatic organization. The watcher checks for file-size stability before it processes a newly created file, while the organizer avoids reprocessing its configured category folders during a recursive scan.",
        textOnly: true,
        points: ["Duplicate checks compare file contents rather than filenames", "Existing destination names receive a numbered alternative instead of being overwritten", "Undo stops if the moved file is missing or the original path is already occupied"],
      },
      {
        id: "limitations",
        label: "Limitations",
        heading: "Current scope and possible next steps",
        body:
          "The current watcher handles file-created events and waits for a stable size using a bounded series of checks. The organizer is a local desktop/CLI utility backed by a local SQLite database; the repository does not implement a remote API or AI integration.",
        textOnly: true,
        points: ["The README lists broader automated test coverage as a future improvement", "A REST API, remote control and AI-assisted commands are roadmap ideas, not implemented features", "Larger-scale persistence is also listed as a possible future direction"],
      },
    ],
  },
  {
    id: "sales-management-system",
    number: "02",
    title: "Sales Management System",
    status: "Completed",
    icon: "layers",
    description:
      "A sales management application built with React and Vite, backed by an ASP.NET Core Web API.",
    technologies: ["React 19", "JavaScript", "Vite 8", "ASP.NET Core Web API", ".NET 10", "PostgreSQL 18.6", "EF Core 10", "Identity + JWT", "Gemini API"],
    githubUrl: null,
    liveDemoUrl: null,
    pages: [
      {
        id: "overview",
        label: "Overview",
        heading: "Project overview",
        body:
          "Sales Management System brings core sales records and the lead-to-order process into one web application. Its modules cover leads, customers, products, opportunities, quotes, orders and a dashboard, with an AI Sales Assistant available as a separate feature.",
        objective:
          "Support the sales workflow from tracking a lead and opportunity through quote review and order creation, with role-based access for Admin and Sales Rep accounts.",
        textOnly: true,
        points: ["Frontend: React 19, JavaScript and Vite 8", "Backend: ASP.NET Core Web API on .NET 10", "Data layer: Entity Framework Core 10 and PostgreSQL 18.6", "Authentication: ASP.NET Core Identity and JWT"],
      },
      {
        id: "architecture",
        label: "Architecture",
        heading: "Frontend, API and data services",
        body:
          "The React client handles module navigation, forms and dashboard views, and sends authenticated requests to the ASP.NET Core API. Domain controllers handle sales records and rules; Entity Framework Core maps application data through SalesDbContext to PostgreSQL. Authentication requests use Identity and JWT. The AssistantController follows a separate path to the Gemini service and does not persist sales records through Gemini.",
        points: ["API areas include authentication, leads, customers, products, opportunities, quotes, orders, users and assistant requests", "Entity Framework Core migrations define database schema changes", "The assistant path uses a separate aggregate-summary service and Gemini integration"],
        images: [
          {
            src: "/images/projects/sales-management/Architecture Diagram.png",
            alt: "Architecture diagram showing the React and Vite client, ASP.NET Core API controllers, Identity and JWT, Entity Framework Core, PostgreSQL, and the separate Gemini assistant service.",
            caption: "Application architecture — sales data and AI requests follow separate paths.",
          },
        ],
      },
      {
        id: "workflow",
        label: "Workflow",
        heading: "From lead tracking to order creation",
        body:
          "The sales process links a lead to an opportunity, then a quote and an order. A quote begins as Draft or Pending; an Admin can approve or reject it. An order can be created from an approved quote. The frontend also provides a journey view that follows saved record relationships rather than assuming a lead link where one is absent.",
        points: ["Lead conversion or linking establishes the opportunity relationship", "Quotes reference opportunities and move through a restricted approval transition", "Orders are created from approved quotes", "The AI Sales Assistant is a separate, read-only summary and question-answer flow"],
        images: [
          {
            src: "/images/projects/sales-management/Workflow Diagram.png",
            alt: "Workflow diagram showing a React client, JWT roles, ASP.NET Core API validation, sales business modules, Entity Framework Core and PostgreSQL, with a separate Assistant API to Gemini path.",
            caption: "High-level sales-record flow and separate assistant route.",
          },
        ],
      },
      {
        id: "interface",
        label: "Interface",
        heading: "Application screens",
        body:
          "These screenshots document the available interface in preview state. They are visual references and do not establish a successful live database connection or end-to-end operation. The sign-in and dashboard preview may use a development-only authentication bypass; that bypass is not production authentication.",
        images: [
          {
            src: "/images/projects/sales-management/Login Page.png",
            alt: "SalesFlow sign-in screen as captured in the application preview; the screenshot shows a failed fetch state.",
            caption: "Sign-in screen preview — the captured failed-fetch state is not evidence of a successful login flow.",
          },
          {
            src: "/images/projects/sales-management/Dashboard.png",
            alt: "Sales management dashboard preview with navigation and zero-valued lead, opportunity, quote, order, customer and inventory summaries.",
            caption: "Dashboard layout in preview state; displayed zero values are not live business results.",
          },
          {
            src: "/images/projects/sales-management/Sidebar.png",
            alt: "SalesFlow sidebar preview showing dashboard, sales modules, analytics and a preview Sales Rep session.",
            caption: "Module navigation preview with development-only session identity.",
          },
          {
            src: "/images/projects/sales-management/AI Sales Assistant.png",
            alt: "Sales assistant panel preview with a question input and no generated response displayed.",
            caption: "Assistant interface preview — no successful Gemini response is shown.",
          },
        ],
      },
      {
        id: "engineering",
        label: "Engineering",
        heading: "Domain rules and service boundaries",
        body:
          "The backend organizes sales operations into dedicated ASP.NET Core controllers and uses SalesDbContext with Entity Framework Core migrations for persistence. ASP.NET Core Identity manages user and role records; JWT bearer tokens authenticate API requests. The React client attaches the token to API calls and clears the session when a request returns an expired-auth response.",
        points: ["Admin and Sales Rep roles separate administrative actions from everyday sales work", "Quote approval is enforced by the API: only Admin can change Draft or Pending to Approved or Rejected", "Finalized quotes cannot have key quote fields edited, and orders must reference approved quotes", "The assistant endpoint builds an aggregate, read-only sales summary and sends it through a separate Gemini service; it does not mutate records"],
        textOnly: true,
      },
      {
        id: "edge-cases",
        label: "Edge Cases",
        heading: "Validation, authorization and unavailable services",
        body:
          "API controllers reject unsupported quote states and references to missing opportunities, return not-found responses for missing records, and forbid non-Admin quote status changes. The assistant validates question and conversation-history size, applies a request limit and returns a service-unavailable response if Gemini cannot answer. The API also converts unexpected server errors to a generic response.",
        points: ["New quotes must start Draft or Pending; only Admin can approve or reject them", "Approved or rejected quotes cannot be edited, and orders cannot be created from unapproved quotes", "Expired tokens clear the client session and require sign-in again", "The database connection currently needs restoration, so data-dependent behavior must not be treated as verified end-to-end"],
        textOnly: true,
      },
      {
        id: "limitations",
        label: "Limitations",
        heading: "Current status and next verification steps",
        body:
          "The PostgreSQL connection needs restoration. The supplied screenshots were captured from a preview state, and the development-only authentication bypass used to access some screens is not production authentication. No production deployment or successful end-to-end operation is established by these materials.",
        points: ["Restore the configured PostgreSQL connection before verifying persisted sales workflows", "Recheck real sign-in, role-based actions, quote approvals and order creation against the restored database", "Verify the Assistant API and Gemini configuration separately; the AI service does not replace database persistence", "Treat the current screenshots as interface previews rather than evidence of live operation"],
        textOnly: true,
      },
    ],
  },
  {
    id: "football-player-showcase",
    number: "03",
    title: "Football Player Showcase Platform",
    status: "Completed",
    icon: "football",
    description:
      "A Flask and SQLite web app where football players can present profiles and connect with clubs, scouts and recruiters.",
    technologies: ["Python", "Flask", "SQLite", "Jinja", "HTML", "CSS"],
    githubUrl: null,
    liveDemoUrl: null,
    pages: [
      {
        id: "overview",
        label: "Overview",
        heading: "Project overview",
        body:
          "Football Player Showcase Platform is a Flask web application where players can create and manage a profile, choose whether it appears in discovery, and share profile details and highlight-video links. Signed-in users can search the discoverable player directory and open individual profiles.",
        objective:
          "Give football players one place to present their playing information and give signed-in visitors a way to find profiles by name and position.",
        textOnly: true,
        points: ["Account signup and login with session-based access", "Player registration, dashboard and profile editing", "Search, position filtering, sorting and pagination in discovery", "Profile visibility is opt-in; contact details are shown to the profile owner"],
      },
      {
        id: "architecture",
        label: "Architecture",
        heading: "Flask, SQLite and rendered templates",
        body:
          "Browser requests are handled by Flask routes in app.py. Those routes apply account and profile rules, read or write player and user records through SQLite, and pass the results to Jinja templates for pages such as the dashboard, player directory and individual profile. The project does not use a separate API service or frontend framework.",
        points: ["Flask handles signup, login, profile, discovery and photo routes", "SQLite stores account and player records", "Jinja renders route-specific pages from database results"],
        images: [
          {
            src: "/images/projects/football-player-showcase/06-application-architecture.png",
            alt: "Application architecture diagram connecting a browser to Flask routes, authentication and player features, SQLite records, and Jinja-rendered pages.",
            caption: "Application architecture — browser requests flow through Flask to SQLite and rendered Jinja pages.",
          },
        ],
      },
      {
        id: "workflow",
        label: "Workflow",
        heading: "From player profile to discovery",
        body:
          "A user signs up or logs in before accessing player registration and discovery. A player submits profile information and can opt in to discovery; the application validates the submitted fields and stores the profile in SQLite. Signed-in visitors can then search, filter by position, sort and page through discoverable profiles, opening an individual profile for more detail.",
        points: ["Profiles begin private and must be opted in to appear in discovery", "The directory supports name search, position filters, sorting and pagination", "Missing or private profiles are not shown to other signed-in users"],
        images: [
          {
            src: "/images/projects/football-player-showcase/07-player-discovery-workflow.png",
            alt: "Workflow diagram showing account access, player information submission, Flask request handling, SQLite storage, Jinja presentation and profile discovery.",
            caption: "Registration and discovery flow, aligned with the authenticated routes in the application.",
          },
        ],
      },
      {
        id: "interface",
        label: "Interface",
        heading: "Application screens",
        body:
          "These supplied screenshots show the homepage, searchable player directory, profile registration form and an individual player profile.",
        images: [
          {
            src: "/images/projects/football-player-showcase/01-homepage.png",
            alt: "Football Player Showcase homepage with navigation, platform introduction and actions to register or browse players.",
            caption: "Homepage and first impression.",
          },
          {
            src: "/images/projects/football-player-showcase/02-player-discovery.png",
            alt: "Player discovery page with name search, position and sort filters, and player profile cards.",
            caption: "Discoverable player listing and search controls.",
          },
          {
            src: "/images/projects/football-player-showcase/03-player-registration.png",
            alt: "Player registration form for entering player details and choosing discovery visibility.",
            caption: "Player registration and profile information form.",
          },
          {
            src: "/images/projects/football-player-showcase/05-player-details.png",
            alt: "Individual player details page showing a profile, position, selected player information and highlight action.",
            caption: "Individual player profile details.",
          },
        ],
      },
      {
        id: "engineering",
        label: "Engineering",
        heading: "Routes, data and rendered profiles",
        body:
          "The Flask application keeps request handling, validation and SQLite queries in app.py, then renders pages with Jinja templates. A player account can own one profile; profile records include playing details, optional biography, photo and video fields, and a discoverability flag. Directory queries only return opted-in profiles and support search, position filters, sorting and pagination.",
        points: ["Profile routes require a signed-in session", "Required name, age and position fields are validated before storage", "Optional photo uploads are checked and normalized to WebP", "Player records are linked to their account through a SQLite foreign key"],
        images: [
          {
            src: "/images/projects/football-player-showcase/03-player-registration.png",
            alt: "Player registration form showing required and optional profile fields and the opt-in visibility control.",
            caption: "Registration fields and profile visibility controls.",
          },
        ],
      },
      {
        id: "edge-cases",
        label: "Edge Cases",
        heading: "Validation and access boundaries",
        body:
          "The implementation handles invalid profile submissions by returning the form with validation errors. The player directory has an empty state when no profiles match, and discovery queries filter to profiles whose owners opted in. Requests for missing or non-discoverable profiles return not found unless the signed-in user owns the profile.",
        textOnly: true,
        points: ["A unique database index enforces one player profile per account", "Invalid age, position, height, video URL and photo input are rejected", "Unauthenticated users are redirected to sign in for protected routes", "The empty directory state offers a path to registration"],
      },
      {
        id: "limitations",
        label: "Limitations",
        heading: "Current scope and future directions",
        body:
          "The current discovery and profile routes are available to signed-in users; the code does not provide separate club or scout account workflows. The repository README lists club accounts, scout dashboards and player-statistics tracking as possible future improvements. These are roadmap items, not implemented features.",
        textOnly: true,
        points: ["No distinct club or scout roles and dashboards are implemented", "The project does not establish a live deployment or ongoing maintenance status", "Club accounts, scout dashboards and player statistics appear as future ideas in the README"],
      },
    ],
  },
  {
    id: "personal-ai-automation",
    number: "04",
    title: "Personal AI Automation System",
    status: "In Progress",
    icon: "brain",
    description: "An AI-powered assistant for personal task automation and productivity.",
    technologies: ["Python", "LLM", "FastAPI"],
    githubUrl: null,
    liveDemoUrl: null,
    pages: [
      {
        id: "overview",
        label: "Overview",
        heading: "Project overview",
        body: "An AI-powered assistant for personal task automation and productivity.",
        placeholder: "Additional verified implementation details will be added when available.",
      },
    ],
  },
  {
    id: "marketing-response-prediction",
    number: "05",
    title: "Marketing Response Prediction System",
    status: "Planned",
    icon: "chart",
    description: "A machine learning project to predict customer response to marketing campaigns.",
    technologies: ["Machine Learning", "Scikit-learn", "FastAPI"],
    githubUrl: null,
    liveDemoUrl: null,
    pages: [
      {
        id: "overview",
        label: "Overview",
        heading: "Project overview",
        body: "A planned machine learning project focused on predicting customer response to marketing campaigns.",
        placeholder: "Implementation details and project materials have not been supplied.",
      },
    ],
  },
]
