# Personal Portfolio Website

A modern, responsive personal portfolio website built with React, TypeScript, and Express.js featuring a stunning dark theme with animated effects.

## Features

- 🎨 Beautiful dark theme with gradient animations
- 📱 Fully responsive design
- ⚡ Fast performance with Vite
- 🎭 Glass morphism effects and floating animations
- 📧 Working contact form
- 🔧 Built with modern technologies

## Technologies Used

- **Frontend**: React 18, TypeScript, Tailwind CSS, Wouter (routing)
- **Backend**: Node.js, Express.js, TypeScript
- **UI Components**: Shadcn/ui, Radix UI, Lucide React
- **Build Tool**: Vite
- **Styling**: Tailwind CSS with custom animations

## Prerequisites

Before running this project, make sure you have the following installed on your laptop:

- **Node.js** (version 18 or higher) - [Download here](https://nodejs.org/)
- **npm** (comes with Node.js) or **yarn**
- **Git** - [Download here](https://git-scm.com/)

## Installation & Setup

### Step 1: Download the Project from Replit

Since this project is on Replit, here's how to get it on your laptop:

#### Option A: Download ZIP from Replit (Easiest)
1. In your Replit project, click the **three dots menu** (⋯) at the top
2. Select **"Download as ZIP"**
3. Save the ZIP file to your laptop (e.g., Downloads folder)
4. Extract/unzip the file to a folder like `portfolio-website`
5. Open terminal/command prompt in that folder

#### Option B: If you want to use Git later
1. First download using Option A above
2. In the extracted folder, open terminal and run:
```bash
git init
git add .
git commit -m "Initial commit"
```
3. If you want to push to GitHub, create a new repository on GitHub and follow their instructions

### Step 2: Install Dependencies

Open your terminal/command prompt in the project directory and run:

```bash
npm install
```

This will install all the required packages and dependencies.

### Step 3: Run the Development Server

Start the development server with:

```bash
npm run dev
```

This command will:
- Start the Express backend server
- Start the Vite frontend development server
- Automatically open your browser to view the portfolio

### Step 4: View Your Portfolio

Once the server is running, you can view your portfolio at:

```
http://localhost:5000
```

The development server supports hot reloading, so any changes you make to the code will automatically refresh in the browser.

## Project Structure

```
portfolio-website/
├── client/                 # Frontend React application
│   ├── src/
│   │   ├── components/     # Reusable UI components
│   │   ├── pages/         # Page components
│   │   ├── hooks/         # Custom React hooks
│   │   └── lib/           # Utility functions
│   └── index.html         # Main HTML file
├── server/                # Backend Express application
│   ├── index.ts          # Server entry point
│   ├── routes.ts         # API routes
│   └── storage.ts        # Data storage logic
├── shared/               # Shared types and schemas
└── package.json         # Project dependencies
```

## Customization

### Personalizing Content

1. **Personal Information**: Edit the content in `client/src/pages/portfolio.tsx`
2. **Skills**: Update the skills array in `client/src/components/sections/skills.tsx`
3. **Projects**: Modify projects in `client/src/components/sections/projects.tsx`
4. **Contact Info**: Update social links in `client/src/components/sections/contact.tsx`

### Styling

- **Colors**: Modify the color scheme in `client/src/index.css`
- **Animations**: Custom animations are defined in the CSS file
- **Components**: Individual component styles can be found in their respective files

## Building for Production

To create a production build:

```bash
npm run build
```

This will create optimized files in the `dist` directory ready for deployment.

## Troubleshooting

### Common Issues

1. **Port already in use**: If port 5000 is busy, the server will automatically try other ports
2. **Module not found**: Run `npm install` to ensure all dependencies are installed
3. **Permission errors**: On Mac/Linux, you might need to use `sudo` for global installations

### System Requirements

- **RAM**: 4GB minimum, 8GB recommended
- **Storage**: 500MB free space for project and dependencies
- **Operating System**: Windows 10+, macOS 10.14+, or Linux

## Contact Form

The contact form is fully functional and will:
- Validate input fields
- Show success/error messages
- Store form submissions (currently in memory)

## Support

If you encounter any issues:

1. Make sure Node.js version is 18 or higher: `node --version`
2. Clear npm cache: `npm cache clean --force`
3. Delete `node_modules` and reinstall: `rm -rf node_modules && npm install`

## License

This project is open source and available under the MIT License.

---

**Enjoy building your portfolio! 🚀**