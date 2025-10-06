# Coddle Debug Helper
# This script helps diagnose interaction issues

Write-Host "🔍 Coddle Interaction Debugger" -ForegroundColor Cyan
Write-Host "================================`n" -ForegroundColor Cyan

# Check if dev server is running
Write-Host "1️⃣ Checking if dev server is running..." -ForegroundColor Yellow
$processes = Get-NetTCPConnection -LocalPort 3000 -ErrorAction SilentlyContinue
if ($processes) {
    Write-Host "   ✅ Server detected on port 3000`n" -ForegroundColor Green
} else {
    Write-Host "   ⚠️  No server on port 3000 - start with: pnpm dev`n" -ForegroundColor Red
}

Write-Host "2️⃣ Available debugging options:`n" -ForegroundColor Yellow

Write-Host "   A) Test basic browser interaction (isolated test page)" -ForegroundColor White
Write-Host "      - Opens a simple test page to verify browser works" -ForegroundColor Gray
Write-Host ""

Write-Host "   B) Get debug script for your actual Coddle app" -ForegroundColor White
Write-Host "      - Copy/paste into browser console while on Coddle" -ForegroundColor Gray
Write-Host ""

Write-Host "   C) Check component files for issues" -ForegroundColor White
Write-Host "      - Analyzes Vue components for common problems" -ForegroundColor Gray
Write-Host ""

$choice = Read-Host "`nSelect option (A/B/C)"

switch ($choice.ToUpper()) {
    "A" {
        Write-Host "`n🚀 Opening interaction test page..." -ForegroundColor Green
        $testFile = Join-Path $PSScriptRoot "test-interaction.html"
        Start-Process $testFile
        Write-Host "   Try clicking and typing. If it works, the problem is in your app." -ForegroundColor Cyan
    }
    "B" {
        Write-Host "`n📋 Debug Script for Browser Console:" -ForegroundColor Green
        Write-Host "======================================`n" -ForegroundColor Green
        $debugScript = Get-Content (Join-Path $PSScriptRoot "debug-browser.js") -Raw
        Write-Host $debugScript -ForegroundColor White
        Write-Host "`n======================================" -ForegroundColor Green
        Write-Host "`n📝 Instructions:" -ForegroundColor Yellow
        Write-Host "   1. Copy ALL the code above" -ForegroundColor White
        Write-Host "   2. Open your Coddle app in browser" -ForegroundColor White
        Write-Host "   3. Press F12 to open DevTools" -ForegroundColor White
        Write-Host "   4. Go to Console tab" -ForegroundColor White
        Write-Host "   5. Paste the code and press Enter" -ForegroundColor White
        Write-Host "   6. Copy the JSON output and share it" -ForegroundColor White
        
        # Also copy to clipboard if possible
        try {
            $debugScript | Set-Clipboard
            Write-Host "`n   ✅ Script copied to clipboard!" -ForegroundColor Green
        } catch {
            Write-Host "`n   ⚠️  Could not copy to clipboard, please copy manually" -ForegroundColor Yellow
        }
    }
    "C" {
        Write-Host "`n🔍 Analyzing component files..." -ForegroundColor Green
        
        # Check if components exist and have basic structure
        $componentsPath = Join-Path (Split-Path $PSScriptRoot -Parent) "src\components"
        $components = Get-ChildItem $componentsPath -Filter "*.vue"
        
        foreach ($comp in $components) {
            Write-Host "`n  📄 $($comp.Name)" -ForegroundColor Cyan
            $content = Get-Content $comp.FullName -Raw
            
            # Check for v-on or @ event handlers
            $hasEventHandlers = $content -match '@click|@keydown|@keyup|v-on:'
            if ($hasEventHandlers) {
                Write-Host "     ✅ Has event handlers" -ForegroundColor Green
            } else {
                Write-Host "     ⚠️  No event handlers found" -ForegroundColor Yellow
            }
            
            # Check for script setup
            $hasScriptSetup = $content -match '<script setup'
            if ($hasScriptSetup) {
                Write-Host "     ✅ Uses <script setup>" -ForegroundColor Green
            } else {
                Write-Host "     ℹ️  Uses Options API" -ForegroundColor Gray
            }
        }
    }
    default {
        Write-Host "`n❌ Invalid option. Please run again and choose A, B, or C." -ForegroundColor Red
    }
}

Write-Host "`n✨ Need more help? Run this script again or check the component files.`n" -ForegroundColor Cyan
