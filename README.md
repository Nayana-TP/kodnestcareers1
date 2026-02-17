# KodNest Careers – Unified Placement Intelligence Platform

A production-ready monorepo that integrates three placement-focused applications into a unified ecosystem.

## 🚀 Quick Start

### Prerequisites
- Node.js >= 16.0.0
- npm >= 8.0.0

### Installation
```bash
# Install all dependencies for all modules
npm run install:all
```

### Development
```bash
# Start all applications simultaneously
npm run dev
```

This will launch:
- **Gateway Dashboard**: http://localhost:3000
- **Job Module**: http://localhost:3001
- **Readiness Module**: http://localhost:3002
- **Resume Module**: http://localhost:3003

## 📁 Project Structure

```
kodnest-careers/
├── apps/
│   ├── gateway/              # Main dashboard (Port 3000)
│   │   ├── src/
│   │   │   ├── App.jsx       # Navigation dashboard
│   │   │   └── App.css       # Styling
│   │   └── package.json
│   ├── job-module/           # Job Notification Tracker (Port 3001)
│   │   └── [existing project files]
│   ├── readiness-module/     # Placement Readiness Platform (Port 3002)
│   │   └── [existing project files]
│   └── resume-module/        # AI Resume Builder (Port 3003)
│       └── [existing project files]
├── package.json              # Root orchestration
└── README.md
```

## 🎯 Architecture

### Port Allocation
- **3000**: Gateway Dashboard (Navigation Hub)
- **3001**: Job Notification Tracker
- **3002**: Placement Readiness Platform  
- **3003**: AI Resume Builder

### Integration Strategy
- **No Internal Logic Changes**: Each module preserves its original business logic
- **Clean Orchestration**: Uses `concurrently` to run all apps simultaneously
- **Unified Entry Point**: Gateway dashboard provides navigation to all modules
- **Production Ready**: Proper port management and dependency orchestration

## 🛠️ Available Scripts

### Root Level Commands
```bash
npm run dev              # Start all applications
npm run install:all      # Install dependencies for all modules
npm run build            # Build all applications
```

### Individual Module Commands
```bash
npm run dev:gateway         # Start gateway only
npm run dev:job-module      # Start job module only
npm run dev:readiness-module # Start readiness module only
npm run dev:resume-module   # Start resume module only
```

## 🌐 Gateway Dashboard

The gateway serves as the central navigation hub featuring:
- **Modern UI**: Clean, responsive design with gradient background
- **Module Cards**: Interactive cards for each application
- **Port Information**: Clear display of running ports
- **One-Click Access**: Opens each module in new tab

### Features
- Real-time port status display
- Hover effects and smooth transitions
- Mobile-responsive design
- Professional gradient styling

## 📦 Dependencies

### Root Dependencies
- `concurrently`: Run multiple npm scripts simultaneously

### Module Dependencies
Each module maintains its original dependencies:
- **Gateway**: React 18 + Vite
- **Job Module**: React 18 + Vite + React Router
- **Readiness Module**: React 18 + Vite + TypeScript + Tailwind
- **Resume Module**: Express.js + EJS + Multer

## 🚀 Deployment

### Development
```bash
npm run dev
```

### Production Build
```bash
npm run build
```

### Individual Module Deployment
Each module can be deployed independently:
1. Build the specific module
2. Deploy to your preferred hosting platform
3. Update port configurations as needed

## 🔧 Configuration

### Port Customization
To change ports, modify the `--port` flag in each module's `package.json`:
- Gateway: `vite.config.js`
- Job Module: `"dev": "vite --port 3001"`
- Readiness Module: `"dev": "vite --port 3002"`
- Resume Module: `"dev": "nodemon server.js --port 3003"`

### Adding New Modules
1. Create new folder in `apps/`
2. Add to root `package.json` scripts
3. Update gateway navigation in `App.jsx`

## 📈 Future Enhancements

### Microservices Migration Path
- Extract each module into independent services
- Implement API gateway for centralized routing
- Add shared authentication layer
- Implement inter-service communication

### Production Optimizations
- Docker containerization
- Load balancing
- Database integration
- Monitoring and logging

## 🤝 Contributing

1. Maintain module independence
2. Update root package.json for new dependencies
3. Test all modules work together
4. Update documentation

## 📄 License

Each module maintains its original license terms.
