# How to Download and Run This Portfolio on Your Laptop

## Simple Steps (No Git Required!)

### Step 1: Download from Replit
1. **Find the menu**: Look for three dots (⋯) at the top of your Replit screen
2. **Click "Download as ZIP"**: This will download all your project files
3. **Save the file**: Save it to your Downloads folder (or anywhere you like)

### Step 2: Extract the Files
1. **Find the ZIP file** you just downloaded (probably in Downloads folder)
2. **Right-click** on the ZIP file
3. **Select "Extract All"** (Windows) or **double-click** (Mac)
4. **Choose a location** like your Desktop or Documents folder
5. **Remember the folder name** - it will be something like "portfolio-website"

### Step 3: Install Node.js (One-time setup)
1. **Go to**: https://nodejs.org/
2. **Download** the LTS version (recommended for most users)
3. **Install** by double-clicking the downloaded file
4. **Follow the installation wizard** (just click "Next" for most steps)

### Step 4: Open Terminal/Command Prompt
**On Windows:**
- Press `Windows key + R`
- Type `cmd` and press Enter

**On Mac:**
- Press `Cmd + Space`
- Type `terminal` and press Enter

**On Linux:**
- Press `Ctrl + Alt + T`

### Step 5: Navigate to Your Project
In the terminal, type these commands (press Enter after each):

```bash
cd Desktop/portfolio-website
```
*(Replace "Desktop" with wherever you extracted the files)*

### Step 6: Install Project Dependencies
```bash
npm install
```
*This will take a few minutes - it's downloading all the required tools*

### Step 7: Start Your Portfolio
```bash
npm run dev
```

### Step 8: View Your Portfolio
- Your browser should automatically open
- If not, go to: http://localhost:5000
- You should see your beautiful portfolio website!

## That's It! 🎉

Your portfolio is now running on your laptop. Any changes you make to the code will automatically show up in the browser.

## To Stop the Server
Press `Ctrl + C` in the terminal when you're done.

## To Start Again Later
1. Open terminal
2. Navigate to your project folder: `cd Desktop/portfolio-website`
3. Run: `npm run dev`

## Need Help?
- Make sure Node.js is installed: `node --version`
- If you get errors, try: `npm cache clean --force`
- Then run: `npm install` again

---

**No GitHub or Git knowledge needed - just follow these simple steps!**