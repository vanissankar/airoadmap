# 🚀 Quick Start Guide

Welcome to the AI Career Roadmap Generator! This guide will get you up and running in minutes.

## ✅ What's Included

Your project includes:
- ✓ Complete React + Vite setup
- ✓ Tailwind CSS styling
- ✓ React Router for navigation
- ✓ Recharts for data visualization
- ✓ 50+ career paths database
- ✓ AI-powered roadmap generation logic
- ✓ Dark/Light theme support
- ✓ Full data persistence with localStorage
- ✓ Production-ready build

## 🎯 Project Structure

```
src/
├── pages/              # 5 main pages
│   ├── Home.jsx       # Landing page
│   ├── Onboarding.jsx # Wizard
│   ├── Dashboard.jsx  # Main hub
│   ├── Roadmap.jsx    # Full view
│   └── Profile.jsx    # User profile
├── components/        # 8 reusable components
├── context/          # State management
├── data/            # Career database
├── utils/           # AI logic & helpers
└── assets/          # Static files
```

## 🚀 Getting Started

### 1. Start Development Server
```bash
npm run dev
```
Opens at `http://localhost:3000`

### 2. Build for Production
```bash
npm run build
```
Creates optimized build in `dist/` folder

### 3. Preview Production Build
```bash
npm run preview
```

## 📋 User Flow

1. **Home Page** → View features and stats
2. **Onboarding** (5 steps) → Select career, level, time, etc.
3. **Dashboard** → Track progress, view stats
4. **Roadmap** → See full learning path
5. **Profile** → Manage account & export data

## 🎓 Career Categories

The app supports careers across 5 main domains:

### Tech & Engineering
- Frontend, Backend, Full-Stack, Mobile App
- AI/ML, Data Science, Data Analyst
- Cybersecurity, Cloud, DevOps, Blockchain
- Game Dev, UI/UX, QA

### Business & Management
- Business Analyst, Product Manager
- Project Manager, Digital Marketing
- SEO, Growth Marketing, Sales, CRM
- Entrepreneurship

### Creative & Media
- Graphic Design, Motion Design
- Video Editing, Content Creation
- Copywriting, Social Media, Animation

### Professional Fields
- Engineering (Mechanical, Electrical, Civil)
- Architecture, Finance, Accounting
- Banking, Investment, Trading, HR

### Students & Exams
- 10th/12th Grade, College Prep
- GATE, UPSC, CAT, GRE, IELTS

## 🔑 Key Features

### 📊 Dashboard Analytics
- Progress tracking (0-100%)
- XP points & leveling
- Streak system 🔥
- Weekly consistency charts
- Daily task management

### 🎯 Personalization
- Adaptive difficulty levels
- Custom daily time (10m - 1h+)
- Learning style selection
- Weak area focus

### 🎨 UI/UX
- Dark/Light mode
- Mobile responsive
- Smooth animations
- Glassmorphism effects
- Intuitive navigation

### 💾 Data Management
- Browser localStorage persistence
- Export progress as JSON
- Automatic state restoration
- Session management

## 🔧 Configuration

### Port Change
```bash
npm run dev -- --port 3001
```

### Environment Setup
Create `.env` file for future API keys:
```
VITE_OPENAI_API_KEY=your_key_here
VITE_API_URL=your_api_url
```

## 📚 Technology Stack

| Technology | Version | Purpose |
|-----------|---------|---------|
| React | 18.2 | UI Framework |
| Vite | 5.0 | Build Tool |
| Tailwind CSS | 3.3 | Styling |
| React Router | 6.20 | Navigation |
| Recharts | 2.10 | Charts |
| Lucide React | Latest | Icons |

## 🚀 Deployment

### Option 1: Vercel (Recommended)
```bash
npm i -g vercel
vercel --prod
```

### Option 2: Netlify
```bash
npm i -g netlify-cli
netlify deploy --prod --dir=dist
```

### Option 3: GitHub Pages
```bash
npm run build
npx gh-pages -d dist
```

## 🐛 Troubleshooting

### Port already in use
```bash
npm run dev -- --port 3001
```

### Build fails
```bash
rm -r node_modules package-lock.json
npm install
npm run build
```

### Module not found errors
```bash
npm install
npm run dev
```

## 🎯 Next Steps

1. **Run the app locally**
   ```bash
   npm run dev
   ```

2. **Create an account**
   - Enter name
   - Select career
   - Choose preferences

3. **Start learning**
   - View your roadmap
   - Complete daily tasks
   - Track progress

4. **Deploy**
   - Build for production
   - Deploy to Vercel/Netlify

## 📖 File Reference

| File | Purpose |
|------|---------|
| `src/App.jsx` | Main app component with routing |
| `src/context/UserContext.jsx` | Global state management |
| `src/data/careers.js` | All career data |
| `src/utils/roadmapGenerator.js` | AI logic & calculations |
| `tailwind.config.js` | Tailwind customization |
| `vite.config.js` | Vite configuration |

## 🔮 Future Enhancements

- [ ] OpenAI API integration
- [ ] Community leaderboards
- [ ] Mentor chat system
- [ ] Video recommendations
- [ ] Mobile app (React Native)
- [ ] Social features
- [ ] Advanced analytics
- [ ] Team learning

## 📞 Support

For issues or questions:
- Check README.md for detailed documentation
- Review component files for code examples
- Check browser console for errors

## 🎓 Learning Resources

- [React Docs](https://react.dev)
- [Vite Docs](https://vitejs.dev)
- [Tailwind CSS](https://tailwindcss.com)
- [React Router](https://reactrouter.com)
- [Recharts Docs](https://recharts.org)

## ✨ Tips

1. **Dark Mode**: Click moon icon in navbar
2. **Mobile Responsive**: Try resizing browser
3. **Data Persists**: Close browser and reopen
4. **Export Data**: Go to Profile → Export
5. **New Roadmap**: Profile → Reset Progress → Start Over

## 🎉 Ready to Launch!

```bash
npm run dev
```

Your AI Career Roadmap Generator is ready to help learners achieve their goals!

---

**Happy Learning! 🚀**
