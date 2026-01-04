# 🚀 AI Career Roadmap Generator

A production-ready React + Vite web application that generates personalized learning roadmaps for 50+ careers. Learn at your pace, track progress, and achieve your career goals!

![React](https://img.shields.io/badge/React-18.2-blue?logo=react)
![Vite](https://img.shields.io/badge/Vite-5.0-purple?logo=vite)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.3-teal?logo=tailwindcss)
![License](https://img.shields.io/badge/License-MIT-green)

## ✨ Features

### 📚 Career Paths
- **50+ Supported Careers** across multiple domains:
  - Tech & Engineering (Frontend, Backend, ML, DevOps, etc.)
  - Business & Management (Product, Project Management, Marketing)
  - Creative & Media (Design, Animation, Content Creation)
  - Professional Fields (Engineering, Finance, Accounting)
  - Academic (GATE, UPSC, CAT, GRE, IELTS)

### 🎯 Personalized Learning
- Adaptive roadmaps based on:
  - Experience level (Beginner/Intermediate/Advanced)
  - Daily time commitment (10m - 1h+)
  - Learning style (Reading, Video, Practice, Mixed)
  - Total duration (30 days - 1 year)
  - Optional weak areas focus

### 📊 Progress Tracking
- Daily task management with completion tracking
- Weekly consistency charts and progress visualization
- XP points and gamified streak system
- Monthly milestones and achievement badges

### 🎨 Modern UI/UX
- **Dark/Light Mode** toggle
- Mobile-first responsive design
- Glassmorphism UI components
- Smooth animations and transitions
- Floating cards and sticky elements

### 📈 AI-Powered Insights
- Adaptive difficulty based on performance
- Personalized project recommendations
- Certification suggestions
- Portfolio building guidance
- Motivational daily quotes

### 💾 Data Persistence
- Browser localStorage for all user data
- Export progress as JSON
- Automatic state restoration

## 🛠️ Tech Stack

- **Frontend**: React 18.2
- **Build Tool**: Vite 5.0
- **Styling**: Tailwind CSS 3.3
- **Routing**: React Router DOM 6.20
- **Charts**: Recharts 2.10
- **Icons**: Lucide React 0.294
- **State Management**: React Context API

## 📦 Installation

### Prerequisites
- Node.js 16+ and npm/yarn/pnpm

### Setup

```bash
# Clone the repository
git clone <repository-url>
cd ai-career-roadmap-generator

# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

The app will open at `http://localhost:3000`

## 🚀 Deployment

### Deploy to Vercel (Recommended)

1. **Connect Repository**
   ```bash
   npm i -g vercel
   vercel
   ```

2. **Configure**
   - Framework: Vite
   - Root Directory: ./
   - Build Command: `npm run build`
   - Output Directory: `dist`

3. **Deploy**
   ```bash
   vercel --prod
   ```

### Deploy to GitHub Pages

```bash
# Add to package.json
"homepage": "https://yourusername.github.io/ai-career-roadmap-generator"

# Build and deploy
npm run build
npm i gh-pages
npx gh-pages -d dist
```

### Deploy to Netlify

```bash
# Deploy using CLI
npm i -g netlify-cli
netlify deploy --prod --dir=dist
```

Or connect your GitHub repo directly in Netlify dashboard.

## 📁 Project Structure

```
ai-career-roadmap-generator/
├── index.html                 # Main HTML entry
├── package.json              # Dependencies
├── vite.config.js           # Vite configuration
├── postcss.config.js        # PostCSS config
├── tailwind.config.js       # Tailwind config
│
├── src/
│   ├── main.jsx            # React entry point
│   ├── App.jsx             # Main app component
│   ├── index.css           # Global styles
│   │
│   ├── pages/
│   │   ├── Home.jsx        # Landing page
│   │   ├── Onboarding.jsx  # 5-step setup wizard
│   │   ├── Dashboard.jsx   # Main dashboard
│   │   ├── Roadmap.jsx     # Full roadmap view
│   │   └── Profile.jsx     # User profile
│   │
│   ├── components/
│   │   ├── Navbar.jsx      # Navigation bar
│   │   ├── Footer.jsx      # Footer section
│   │   ├── ThemeToggle.jsx # Dark/Light toggle
│   │   ├── CareerSelector.jsx  # Career picker
│   │   ├── DailyTaskCard.jsx   # Task display
│   │   ├── ProgressBar.jsx     # Progress indicator
│   │   ├── StreakBadge.jsx     # Streak display
│   │   └── MotivationalQuote.jsx # Daily quotes
│   │
│   ├── context/
│   │   └── UserContext.jsx # Global state (Context API)
│   │
│   ├── data/
│   │   └── careers.js      # All career data
│   │
│   ├── utils/
│   │   └── roadmapGenerator.js # AI logic & calculations
│   │
│   └── assets/             # Static assets
│
└── README.md               # This file
```

## 🎮 Usage Guide

### 1. **Onboarding Flow**
   - Enter your name
   - Select career domain and specific career
   - Choose experience level
   - Set daily time and total duration
   - Select learning style and weak areas

### 2. **Dashboard**
   - View overall progress
   - Track streaks and XP
   - See weekly consistency
   - Complete daily tasks
   - Get motivational quotes

### 3. **Roadmap**
   - View complete learning path
   - See monthly goals
   - Check daily tasks
   - Get adaptive recommendations
   - Find certifications and projects

### 4. **Profile**
   - Track learning statistics
   - Export progress data
   - Reset progress if needed
   - Manage account settings

## 🔮 Future Enhancements

### Phase 2: API Integration
```javascript
// TODO: Replace mock AI with OpenAI API
// In src/utils/roadmapGenerator.js
const response = await fetch('/api/generate-roadmap', {
  method: 'POST',
  body: JSON.stringify(userPreferences),
  headers: { 'Authorization': `Bearer ${OPENAI_API_KEY}` }
});
```

### Phase 3: Features
- [ ] Real OpenAI API integration
- [ ] Community features (leaderboards, discussions)
- [ ] Live mentor chat
- [ ] Video course recommendations
- [ ] Mobile app (React Native)
- [ ] Social sharing
- [ ] Achievements and badges
- [ ] Team/Group learning
- [ ] Calendar integration

## 🤝 Contributing

Contributions are welcome! Please:

1. Fork the repository
2. Create feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open Pull Request

## 📝 API Integration Guide

### Adding OpenAI Integration

1. **Install OpenAI SDK**
   ```bash
   npm install openai
   ```

2. **Create API route** (if using backend)
   ```javascript
   // backend/routes/roadmap.js
   const { OpenAI } = require("openai");
   
   const openai = new OpenAI({
     apiKey: process.env.OPENAI_API_KEY
   });
   
   async function generateRoadmap(userPreferences) {
     const completion = await openai.chat.completions.create({
       model: "gpt-4",
       messages: [{
         role: "user",
         content: `Generate a ${userPreferences.totalDuration} learning roadmap for ${userPreferences.careerName}...`
       }]
     });
     return completion.choices[0].message.content;
   }
   ```

3. **Call from frontend**
   ```javascript
   // src/utils/roadmapGenerator.js
   const generateRoadmapWithAI = async (userPreferences) => {
     const response = await fetch('/api/roadmap', {
       method: 'POST',
       body: JSON.stringify(userPreferences)
     });
     return response.json();
   };
   ```

## 🎓 Learning Resources

- [React Documentation](https://react.dev)
- [Vite Guide](https://vitejs.dev)
- [Tailwind CSS](https://tailwindcss.com)
- [React Router](https://reactrouter.com)
- [Recharts](https://recharts.org)

## 🐛 Troubleshooting

### Port 3000 already in use
```bash
# Use different port
npm run dev -- --port 3001
```

### Build errors
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
npm run build
```

### Theme not persisting
- Check browser localStorage is enabled
- Check DevTools console for errors
- Clear browser cache

## 📜 License

This project is licensed under the MIT License - see [LICENSE](LICENSE) file.

## 🙏 Acknowledgments

- Built with ❤️ for career learners
- Icons from [Lucide React](https://lucide.dev)
- Charts powered by [Recharts](https://recharts.org)
- Styled with [Tailwind CSS](https://tailwindcss.com)

## 📧 Contact & Support

- 📧 Email: support@aicareorroadmap.com
- 🐦 Twitter: [@AIRoadmap](https://twitter.com)
- 💬 Discord: [Join Community](https://discord.gg)
- 🌐 Website: https://aicareorroadmap.com

---

## 🎯 Quick Start Checklist

- [x] Clone repository
- [ ] Install dependencies (`npm install`)
- [ ] Start dev server (`npm run dev`)
- [ ] Open `http://localhost:3000`
- [ ] Create account and select career
- [ ] Start learning!

## ⭐ Show Your Support

If this project helped you, please give it a star! ⭐

---

**Happy Learning! 🚀**
