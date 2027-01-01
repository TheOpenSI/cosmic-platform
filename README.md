<h1 align="center">Directory Hierarchy</h1>

```md
cosmic-platform/
├── bins/                       # Helper scripts
├── docker/                     # Containerization resources and orchestration files
│   └── react/                  # React Dockerfile
├── examples/                   # Template files and default values for rapid environment setup
│   └── cosmic_cfg.example.env  # Example environment variable file
├── public/                     # Static assets served directly by Vite
├── src/                        # Application source code
│   ├── api/                    # API integration layer and fetch utilities
│   ├── assets/                 # Static assets imported by source files
│   ├── components/             # Reusable UI components
│   │   └── sidebar/            # Sidebar-specific components
│   ├── layout/                 # Top-level layout components
│   ├── lib/                    # Shared utility functions and helpers
│   ├── pages/                  # Route-level page components
│   │   └── admin_sub_pages/    # Sub-pages rendered within the Admin panel
│   ├── stores/                 # Global state management via Zustand
│   ├── types/                  # Custom type definitions to pre-validate payload data to API endpoints
│   ├── App.tsx                 # Root component with routing configuration
│   ├── index.css               # Global styles
│   └── main.tsx                # Application entry point
├── .dockerignore               # Files excluded from Docker builds
├── .gitattributes              # Git configuration for path attributes
├── .gitignore                  # Files excluded from version control
├── compose.yaml                # Docker Compose specification for service orchestration
├── eslint.config.js            # ESLint configuration
├── index.html                  # HTML entry point for Vite
├── package.json                # Project metadata and dependency definitions
├── README.md                   # This's what you're seeing right now
├── tsconfig.app.json           # TypeScript config for application source
├── tsconfig.json               # Root TypeScript config (references app + node)
├── tsconfig.node.json          # TypeScript config for Vite/Node tooling
├── vite.config.ts              # Vite build configuration
└── yarn.lock                   # Pinned dependency lockfile via `yarn`
```

---
# Quick Start

Before setting up, ensure you have the appropriate tools installed depending on your chosen setup method. This guide supports:
- Native setup (running CoSMIC FE directly on your machine)
- Docker setup (running CoSMIC FE in isolated containers)

> [!NOTE]
> The rest of this guide covers **Purpose 1**. For **Purpose 2**, refer to the
> setup instructions in [cosmic-docker repository](https://github.com/TheOpenSI/cosmic-docker)

1. **Module-only**: you are working on this part of the project in isolation (e.g., only CoSMIC FE).
2. **Full-stack**: you need an end-to-end test run across all services (Front-end &rarr; Back-end &rarr; CoSMIC).

Next, ensure you have the appropriate tools installed depending on your chosen execution method. This guide supports:

| **Tool** | **Docker Setup**                       | **Native Setup**                                |
| -------- | -------------------------------------- | ----------------------------------------------- |
| Docker   | $\textcolor{green}{\text{Mandatory}}$  | $\textcolor{red}{\text{Not required}}$          |
| Node.js  | $\textcolor{red}{\text{Not required}}$ | $\textcolor{green}{\text{Mandatory (v24.15+)}}$ |
| yarn     | $\textcolor{red}{\text{Not required}}$ | $\textcolor{green}{\text{Mandatory (latest)}}$  |


Then, start by cloning the repository using your preferred method:

```bash
# Linux/MacOS
git clone https://github.com/TheOpenSI/cosmic-platform.git    # Using HTTPS (recommended for most users)
git clone git@github.com:TheOpenSI/cosmic-platform.git        # Using SSH (recommended if you've SSH keys configured)
```
```ps1
# Windows
git clone https://github.com/TheOpenSI/cosmic-platform.git    # Using HTTPS (recommended for most users)
git clone git@github.com:TheOpenSI/cosmic-platform.git        # Using SSH (recommended if you've SSH keys configured)
```

Once cloned, navigate to the project root directory:

```bash
# Linux/MacOS
cd cosmic-platform/
```
```ps1
# Windows
Set-Location cosmic-platform\
```

---
# Understanding Configuration Setup

## Docker Configuration

Create a `cosmic_cfg.env` file in the project root directory by running the setup script:

```bash
# Linux/MacOS
./bins/setup.sh
```
```ps1
# Windows
.\bins\setup.ps1
```

Alternatively, copy the example file manually:

```bash
# Linux/MacOS
cp ./examples/cosmic_cfg.example.env ./cosmic_cfg.env
```
```ps1
# Windows
Copy-Item -Path .\examples\cosmic_cfg.example.env -Destination .\cosmic_cfg.env
```

Then, edit `cosmic_cfg.env` and set the URLs to match your running backend microservices. For example:

```bash
# Linux/MacOS
VITE_API_BASE_URL="http://localhost:3000"       # For cosmic-core
VITE_API_DATABASE_URL="http://localhost:8000"   # For cosmic-db
VITE_BFF_URL="http://localhost:8081"            # For cosmic-auth
```
```ps1
# Windows
VITE_API_BASE_URL="http://localhost:3000"       # For cosmic-core
VITE_API_DATABASE_URL="http://localhost:8000"   # For cosmic-db
VITE_BFF_URL="http://localhost:8081"            # For cosmic-auth
```

## Native Configuration

> [!TIP]
> The `cosmic_cfg.env` file approach is recommended as it keeps your configuration
> organised and prevents accidentally committing secrets to version control.
> Make sure to add `cosmic_cfg.env` to your `.gitignore` file.

### **Option 1: Create a `cosmic_cfg.env` file in the project root directory**

Run the setup script to create `cosmic_cfg.env` from `examples/cosmic_cfg.example.env`:

```bash
# Linux/MacOS
./bins/setup.sh
```
```ps1
# Windows
.\bins\setup.ps1
```

Alternatively, copy the example file manually:

```bash
# Linux/MacOS
cp ./examples/cosmic_cfg.example.env ./cosmic_cfg.env
```
```ps1
# Windows
Copy-Item -Path .\examples\cosmic_cfg.example.env -Destination .\cosmic_cfg.env
```

Then, edit `cosmic_cfg.env` and set the URLs to match your running backend services. For example:

```bash
# Linux/MacOS
VITE_API_BASE_URL="http://localhost:3000"       # For cosmic-core
VITE_API_DATABASE_URL="http://localhost:8000"   # For cosmic-db
VITE_BFF_URL="http://localhost:8081"            # For cosmic-auth
```
```ps1
# Windows
VITE_API_BASE_URL="http://localhost:3000"       # For cosmic-core
VITE_API_DATABASE_URL="http://localhost:8000"   # For cosmic-db
VITE_BFF_URL="http://localhost:8081"            # For cosmic-auth
```

### **Option 2: Set environment variables directly in your shell**

Alternatively, export variables directly before running the application:

```bash
# Linux/MacOS
export VITE_API_BASE_URL="http://localhost:3000"        # For cosmic-core
export VITE_API_DATABASE_URL="http://localhost:8000"    # For cosmic-db
export VITE_BFF_URL="http://localhost:8081"             # For cosmic-auth
```
```ps1
# Windows
$env:VITE_API_BASE_URL="http://localhost:3000"          # For cosmic-core
$env:VITE_API_DATABASE_URL="http://localhost:8000"      # For cosmic-db
$env:VITE_BFF_URL="http://localhost:8081"               # For cosmic-auth
```

---
# Setup & Execution

> [!IMPORTANT]
> Our frontend has environment variables that specify the connection to both of
> the backend microservices ([cosmic-db](https://github.com/TheOpenSI/cosmic-db/tree/dev) & [cosmic-core](https://github.com/TheOpenSI/cosmic-core/tree/Development)).
> Understanding this structure will help you prepare the environment correctly.

> [!TIP]
> Docker provides an isolated environment where the frontend runs in a container.
> This approach is recommended if you want a consistent environment without
> installing Node.js dependencies directly on your machine.

## Docker Setup

> [!NOTE]
> It's possible to run Docker in rootless mode on Linux. However, the way to set
> it up differs across Linux distros. Please refer to [this](https://docs.docker.com/engine/install) and [this](https://docs.docker.com/engine/security/rootless/)
> (both sourced from Docker documentation) to choose the one that fits your
> current Linux distro.

Before you begin, ensure you have **Docker** & **Docker Compose** installed:

1. [**Docker**](https://docs.docker.com/get-docker/)
2. [**Docker Compose**](https://docs.docker.com/compose/install/)

### **1. Starting Docker Services**

From the project root directory, ensure you've completed  the steps in the [Docker Configuration](#docker-configuration) section above. Then start all the service using the Docker Compose file:

```bash
# Linux/MacOS
docker compose up --build -d    # Refer to NOTE above if running in rootless mode
```
```ps1
# Windows
docker compose up --build -d    # Docker runs through a lightweight Linux VM on Windows, so it's rootless by default
```

### **2. Verifying Docker Services**

Once the container is running, verify the frontend is working:

1. **React**: [localhost:5173](http://localhost:5173)

## Native Setup

Before you begin, ensure you have `Node.js (v24.15+)` and `yarn` installed on your system:

```bash
# Linux/MacOS
node --version
yarn --version
```
```ps1
# Windows
node --version
yarn --version
```

### **1. Installing Dependencies**

From the project root directory, install the project's dependencies using `yarn` package manager:

```bash
# Linux/MacOS
yarn install
```
```ps1
# Windows
yarn install
```

### **2. Starting Frontend Server**

After dependencies are installed, ensure you've completed the steps from the [Native Configuration](#native-configuration) section above. Then start the Vite development server:

```bash
# Linux/MacOS
yarn dev
```
```ps1
# Windows
yarn dev
```

### **3. Verifying Native Setup**

You can now verify the frontend is running correctly:

1. **React**: [localhost:5173](http://localhost:5173)

---
# Conventions

This repository follows the shared [EditorConfig conventions](docs/conventions/EDITORCONFIG.md). See the [live documentation](https://github.com/TheOpenSI/cosmic-docs/blob/main/docs/06-development/editorconfig.md) for the rules and editor setup.

This repository also follows the shared [Git commit conventions](docs/conventions/GIT.md) for commit messages.

---

# Contact

For technical or project support, refer to the [CODEOWNERS](CODEOWNERS) file to find the maintainer responsible for the part of the repository you are working on.