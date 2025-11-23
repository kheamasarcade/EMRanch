# Emerald Ranch Worker Shift Tracker - Troubleshooting

## Known Issue: Report Generation Error

If you're experiencing issues with viewing or downloading the report, here are the fixes:

### Problem
The report generation button may fail due to:
1. html2canvas library not loading properly
2. Browser security restrictions
3. Font loading timing issues

### Solutions to Try

#### Solution 1: Check Browser Console
1. Press F12 to open Developer Tools
2. Click the Console tab
3. Try generating a report
4. Look for error messages (usually red text)
5. Share the error message for specific help

#### Solution 2: Try Different Browser
- Chrome/Edge: Best compatibility
- Firefox: Good compatibility
- Safari: May have CORS issues

#### Solution 3: Clear Browser Cache
1. Press Ctrl+Shift+Delete (or Cmd+Shift+Delete on Mac)
2. Clear cached images and files
3. Reload the page
4. Try generating report again

#### Solution 4: Check Internet Connection
- The html2canvas library loads from CDN
- Ensure you have stable internet connection
- Try refreshing the page

### Alternative: Manual Screenshot
If report generation continues to fail:
1. Fill out your shift data
2. Use your operating system's screenshot tool:
   - Windows: Win+Shift+S
   - Mac: Cmd+Shift+4
   - Linux: Print Screen or Shift+Print Screen
3. Crop and save the image
4. Share on Discord

### Getting Help
If issues persist, please provide:
- Browser name and version
- Error messages from console (F12)
- Screenshot of what you see when clicking the button

## Website Features

- Western newspaper theme
- Worker name tracking
- 7 animal species tracking
- 6 daily tasks per animal
- Discord-optimized report format
- Browser storage for current shift

## Usage

1. Enter ranch hand name
2. Check completed tasks
3. Click Generate Shift Report
4. Right-click image to save
5. Share on Discord