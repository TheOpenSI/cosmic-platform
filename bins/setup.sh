#!/usr/bin/env bash

set -euo pipefail


# Navigate to project root (one level up from 'bins/')
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PROJECT_ROOT="$(dirname "$SCRIPT_DIR")"
cd "$PROJECT_ROOT"

echo "==> Checking and preparing environment/configuration files..."

# Helper function to conditionally copy files safely
safe_copy() {
    local src="$1"
    local dest="$2"

    if [ -f "$dest" ]; then
        echo "Skipped: [$dest] already exists (left untouched)."
    else
        cp "$src" "$dest"
        echo "Copied: [$src] -> [$dest]"
    fi
}

# Frontend (cosmic_cfg.env)
safe_copy "examples/cosmic_cfg.example.env" "cosmic_cfg.env"

echo "==> Setup complete!"
echo "IMPORTANT:"
echo " 1. Review all generated files and update credentials/configurations as needed."
echo " 2. Remove insecure default values before running the system."