Full-Stack Developer Portfolio (Spring Boot + PostgreSQL)

A dynamic, full-stack personal portfolio built with Java 21, Spring Boot, Spring Data JPA, and PostgreSQL, featuring a server-authenticated Admin Panel that persists live content updates globally across all devices.
Live Portfolio: https://mayank-portfolio-production.up.railway.app/

Key Features

• Database-Backed Content Management: All portfolio sections (hero text, bio, skills, projects, contact info, and accent colors) are stored in PostgreSQL and served dynamically via REST APIs—no redeploy needed to update content.
• Server-Side Admin Authentication: Protected Admin Panel verified against backend environment variables (ADMIN_PASSWORD) via custom HTTP headers (X-Admin-Password).
• Interactive UI & UX:
	• Dark & Light theme switcher with persistent preference.
	• Custom animated cursor, 3D tilt cards, git-commit-style engineering timeline, and responsive mobile side-drawer navigation.
	• Interactive Easter eggs (Konami code ↑↑↓↓←→←→BA Matrix rain & scroll achievements) and Formspree-integrated contact form.
• Containerized Cloud Deployment: Packaged with a multi-stage Dockerfile and deployed on Railway alongside a managed PostgreSQL instance.

Tech Stack

• Backend: Java 21, Spring Boot (Spring Web, Spring Data JPA)
• Database: PostgreSQL
• Frontend: HTML5, CSS3, Vanilla JavaScript (Fetch API, HTML5 Canvas)
• Build & Deployment: Maven, Docker, GitHub, Railway

API Endpoints


Method	Endpoint	Auth	Description
GET
	/api/portfolio	Public	Retrieves the stored portfolio JSON configuration from PostgreSQL.
POST
	/api/portfolio/verify	X-Admin-Password	Validates the admin password against the server environment variable.
PUT
	/api/portfolio	X-Admin-Password	Updates and persists new portfolio content in PostgreSQL.

API EndpointsExport to Sheets

Run Locally

1. Clone the repository:bash
git clone https://github.com/mayankvishwakarma86437-wq/mayankvishwakarma86437-wq.github.io.git
cd mayankvishwakarma86437-wq.github.io/portfolio-backend
Use code with caution.
2. Configure PostgreSQL & Admin Password:
Ensure PostgreSQL is running locally (default database: portfolio), or pass environment variables:bash
export PGHOST=localhost
export PGPORT=5432
export PGDATABASE=portfolio
export PGUSER=postgres
export PGPASSWORD=your_db_password
export ADMIN_PASSWORD=your_admin_password
Use code with caution.
3. Run the application:bash
./mvnw spring-boot:run
Use code with caution.
Open http://localhost:8080/ in your browser.
