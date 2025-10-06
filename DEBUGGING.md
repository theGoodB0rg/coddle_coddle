# 🔍 Coddle Interaction Debugging Guide

## Problem Summary
- Cannot click buttons or use keyboard input
- Issue persists even in incognito mode
- Typed input not visible

## Quick Diagnosis Steps

### Step 1: Test Basic Browser Functionality
1. Open the test file: `scripts/test-interaction.html` in your browser
2. Try clicking and typing
3. **If this works**: Problem is specific to your Coddle app
4. **If this doesn't work**: Browser/system issue

### Step 2: Get Detailed App Diagnostics

#### Method A: Browser Console Debug Script
1. Start your dev server: `pnpm dev`
2. Open `http://localhost:3000` in your browser
3. Press `F12` to open DevTools
4. Go to **Console** tab
5. Copy and paste the entire contents of `scripts/debug-browser.js`
6. Press Enter
7. Copy the JSON output that appears
8. Share it back for analysis

#### Method B: Use PowerShell Script
```powershell
# Navigate to project
cd "c:\Users\HP\Desktop\Personal Websites\coddle"

# Run debug helper
.\scripts\debug.ps1

# Choose option B to get the debug script
```

## Potential Issues & Fixes

### Issue 1: Hydration Mismatch (Most Likely)
**Symptoms**: UI appears but doesn't respond to clicks/keyboard
**Cause**: Server-rendered HTML doesn't match client-side Vue render

**Fix Options:**

#### A) Force Client-Side Rendering
Add to `nuxt.config.ts`:
```typescript
export default defineNuxtConfig({
  ssr: false, // Disable SSR temporarily
  // ... rest of config
})
```

#### B) Check for Hydration Errors
1. Open browser console (F12)
2. Look for errors containing "hydration" or "mismatch"
3. These will point to the problematic component

### Issue 2: Event Listeners Not Attaching
**Symptoms**: Keyboard works elsewhere but not in app
**Cause**: Vue lifecycle issues or event listener registration problems

**Check**: In `Keyboard.vue`, the `onMounted` hook should register listeners
```vue
onMounted(() => {
  window.addEventListener('keydown', handleKeydown)
})
```

**Debug**: Add console.log to verify:
```vue
onMounted(() => {
  console.log('✅ Keyboard mounted, adding listener')
  window.addEventListener('keydown', handleKeydown)
})
```

### Issue 3: CSS Pointer Events Disabled
**Symptoms**: UI visible but not clickable
**Cause**: CSS `pointer-events: none` somewhere

**Check**: In browser DevTools:
1. Right-click on a button
2. Inspect element
3. Look for `pointer-events: none` in Computed styles
4. Check parent elements too

### Issue 4: Z-Index Overlay
**Symptoms**: Something invisible blocking interactions
**Cause**: Modal or overlay with high z-index

**Check**: In browser console:
```javascript
// Find elements with high z-index
Array.from(document.querySelectorAll('*'))
  .map(el => ({ el, z: window.getComputedStyle(el).zIndex }))
  .filter(({z}) => z !== 'auto' && parseInt(z) > 100)
  .sort((a, b) => parseInt(b.z) - parseInt(a.z))
```

### Issue 5: JavaScript Errors Blocking Execution
**Symptoms**: Nothing works at all
**Cause**: Critical JS error preventing Vue from initializing

**Check**: Browser console for red error messages

## Component Analysis

### Keyboard.vue
✅ Has click handlers: `@click="handleClick(key)"`
✅ Has keydown listener: `window.addEventListener('keydown', handleKeydown)`
✅ Emits events: `emit('press', key)`
⚠️  Depends on lifecycle hooks working

### index.vue
✅ Receives keyboard events: `@press="handleKeyPress"`
✅ Has game logic: `game.inputLetter(key)`
✅ Template properly binds props

### Possible Root Causes

1. **Hydration Issue** (80% likely)
   - SSR HTML doesn't match client render
   - Vue attaches event listeners to wrong elements
   - **Solution**: Disable SSR or fix hydration

2. **Build/Bundle Issue** (10% likely)
   - Vue not properly initialized
   - Missing dependencies
   - **Solution**: Clear cache, rebuild

3. **Browser Extension** (5% likely)
   - Ad blocker or extension interfering
   - **Solution**: Test in incognito (you already did)

4. **Local Storage Corruption** (3% likely)
   - State management broken
   - **Solution**: Clear localStorage

5. **System/Browser Issue** (2% likely)
   - Accessibility settings blocking input
   - **Solution**: Test on different browser

## Immediate Actions to Try

### Action 1: Clear Everything
```powershell
# Clear node modules and reinstall
Remove-Item -Recurse -Force node_modules
pnpm install

# Clear Nuxt cache
Remove-Item -Recurse -Force .nuxt
Remove-Item -Recurse -Force .output

# Rebuild
pnpm dev
```

### Action 2: Disable SSR Temporarily
Edit `nuxt.config.ts`:
```typescript
export default defineNuxtConfig({
  ssr: false, // Add this line
  // ... rest of config
})
```
Then restart: `pnpm dev`

### Action 3: Add Debug Logging
Edit `src/components/Keyboard.vue`:
```vue
onMounted(() => {
  console.log('🎹 Keyboard component mounted')
  console.log('📍 Adding keydown listener to window')
  window.addEventListener('keydown', handleKeydown)
  console.log('✅ Listener added')
})

const handleKeydown = (event: KeyboardEvent) => {
  console.log('⌨️ Key pressed:', event.key)
  // ... rest of function
}

const handleClick = (key: string) => {
  console.log('🖱️ Button clicked:', key)
  emitKey(key)
}
```

### Action 4: Test in Different Browser
- Try Chrome if you're using Edge
- Try Firefox
- Try Safari (if on Mac)

### Action 5: Check Browser Console NOW
1. Open app in browser
2. Press F12
3. Look at Console tab
4. Any red errors?
5. Any warnings about hydration?

## What to Share for Help

When asking for help, provide:
1. ✅ Output from `debug-browser.js` script
2. ✅ Screenshot of browser console (errors/warnings)
3. ✅ Screenshot of Network tab (to see if assets loaded)
4. ✅ Output from `pnpm dev` (any errors during build?)
5. ✅ Browser version (Help → About)
6. ✅ Does the test-interaction.html file work?

## Next Steps

1. **First**: Run `scripts/test-interaction.html` to verify browser works
2. **Second**: Add console.log debugging to Keyboard.vue
3. **Third**: Check browser console for hydration errors
4. **Fourth**: Try disabling SSR
5. **Fifth**: Run the debug-browser.js script and share results

---

Need immediate help? Run:
```powershell
.\scripts\debug.ps1
```

Or open:
```powershell
Start-Process .\scripts\test-interaction.html
```
