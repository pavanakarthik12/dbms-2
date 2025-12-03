# Logo Setup Instructions

## Adding the Vidya Jyothi Institute of Technology Logo

To display the VJIT logo in the application:

1. **Save the logo image** as `vjit-logo.png`

2. **Place it in the public folder:**
   ```
   frontend/public/vjit-logo.png
   ```

3. **Recommended logo specifications:**
   - Format: PNG with transparent background
   - Size: 500x500 pixels (or similar square dimensions)
   - File size: Under 100KB for optimal loading

4. **Alternative:** If you don't have the logo file, the application will automatically display a fallback "VJ" badge with the Vidya Jyothi brand colors (red and blue gradient).

## Current Branding

The application now displays:
- **Name:** Vidya Jyothi Hostel
- **Subtitle:** Hostel Management System
- **Institution:** Vidya Jyothi Institute of Technology
- **Logo:** VJIT official logo (when placed in public folder)
- **Fallback:** VJ badge with red-blue gradient
- **Footer:** "Developed by IT Branch"

## Color Scheme

The fallback logo uses:
- Red (#DC2626) to Blue (#1E3A8A) gradient
- Matches VJIT's brand identity

## Testing

After adding the logo:
1. Restart the development server: `npm start`
2. Clear browser cache (Ctrl+Shift+R or Cmd+Shift+R)
3. The logo should appear on:
   - Login page (larger version)
   - Sidebar navigation (smaller version)
