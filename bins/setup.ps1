# Similar concept to the shebang defined in Bash script version
#Requires -Version 7.0

# Similar concept to the `set -e` flag in Bash script version
$ErrorActionPreference = "Stop"


# Navigate to project root (one level up from 'bins/')
$scriptRoot = $PSScriptRoot
$projectRoot = Split-Path -Parent $scriptRoot
Set-Location $projectRoot

Write-Host "==> Checking and preparing environment/configuration files..."

# Helper function to conditionally copy files safely
function Invoke-SafeCopy {
    param(
        $Source,
        $Destination
    )

    if (Test-Path $Destination) {
        Write-Host "Skipped: [$Destination] already exists (left untouched)."
    } else {
        Copy-Item -Path $Source -Destination $Destination
        Write-Host "Copied: [$Source] -> [$Destination]"
    }
}

# Frontend (cosmic_cfg.env)
Invoke-SafeCopy -Source "examples/cosmic_cfg.example.env" -Destination "cosmic_cfg.env"

Write-Host "==> Setup complete!"
Write-Host "IMPORTANT:"
Write-Host " 1. Review all generated files and update credentials/configurations as needed."
Write-Host " 2. Remove insecure default values before running the system."