import { existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// Load the setup script's config file into process.env so Vite exposes its VITE_* values
const envFile = fileURLToPath(new URL("./cosmic_cfg.env", import.meta.url));
if (existsSync(envFile)) {
	process.loadEnvFile(envFile);
}

// https://vite.dev/config/
export default defineConfig({
	plugins: [react(), tailwindcss()],
});