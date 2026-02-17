# Placement Readiness Platform

A React-based platform for students to practice, assess, and prepare for their dream job placements.

## Features

- **Landing Page**: Hero section with call-to-action, features grid, and footer
- **Dashboard**: Full-featured dashboard with circular progress, radar chart, weekly goals, and upcoming assessments
- **JD Analysis**: Analyze job descriptions to extract skills and generate personalized preparation plans
- **Skill Extraction**: Automatic detection of skills across 6 categories (Core CS, Languages, Web, Data, Cloud/DevOps, Testing)
- **Preparation Checklist**: Round-wise checklist (Aptitude, DSA, Tech Interview, HR)
- **7-Day Plan**: Personalized study plan based on detected skills
- **Interview Questions**: 10 likely interview questions based on JD requirements
- **Readiness Score**: Calculated score (0-100) based on skills and JD completeness
- **History**: View and manage all previous analyses (persisted in localStorage)
- **Practice**: Coding problems and practice challenges
- **Assessments**: Mock assessments and evaluations
- **Resources**: Study materials and guides
- **Profile**: User profile and statistics

## Tech Stack

- React 18
- React Router v6
- Tailwind CSS
- Vite
- Lucide React (Icons)

## Getting Started

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser and navigate to `http://localhost:5173`

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## Project Structure

```
src/
├── layouts/
│   └── DashboardLayout.jsx    # Dashboard shell with sidebar and header
├── pages/
│   ├── LandingPage.jsx        # Landing page
│   ├── Dashboard.jsx          # Dashboard page
│   ├── Practice.jsx           # Practice page
│   ├── Assessments.jsx        # Assessments page
│   ├── Resources.jsx          # Resources page
│   └── Profile.jsx            # Profile page
├── App.jsx                    # Main app component with routing
├── main.jsx                   # Entry point
└── index.css                  # Global styles with Tailwind
```

## Color Scheme

- Primary: `hsl(245, 58%, 51%)` (Indigo/Purple)
- The color scheme is configured in `tailwind.config.js`

## Routes

- `/` - Landing page
- `/dashboard` - Dashboard (default route)
- `/dashboard/practice` - Practice problems
- `/dashboard/assessments` - Mock assessments
- `/dashboard/resources` - Study resources
- `/dashboard/analyze` - Analyze job description
- `/dashboard/results` - View analysis results
- `/dashboard/history` - View analysis history
- `/dashboard/profile` - User profile

## JD Analysis Features

The platform includes a powerful job description analysis engine that:

1. **Extracts Skills**: Detects keywords across 6 categories:
   - Core CS (DSA, OOP, DBMS, OS, Networks)
   - Languages (Java, Python, JavaScript, TypeScript, etc.)
   - Web (React, Next.js, Node.js, Express, REST, GraphQL)
   - Data (SQL, MongoDB, PostgreSQL, MySQL, Redis)
   - Cloud/DevOps (AWS, Azure, GCP, Docker, Kubernetes)
   - Testing (Selenium, Cypress, Playwright, JUnit, PyTest)

2. **Generates Personalized Content**:
   - Round-wise preparation checklist (4 rounds, 5-8 items each)
   - 7-day study plan adapted to detected skills
   - 10 likely interview questions specific to requirements

3. **Calculates Readiness Score**:
   - Base score: 35
   - +5 per detected category (max 30)
   - +10 if company name provided
   - +10 if role provided
   - +10 if JD length > 800 characters
   - Capped at 100

4. **Persists Data**: All analyses are saved to localStorage and persist across page refreshes.

See `VERIFICATION.md` for detailed testing instructions and sample JDs.

## Development

The project uses Vite for fast development with hot module replacement. All components are built with React and styled with Tailwind CSS. The analysis engine works entirely offline with no external APIs required.
"# placementreadyness" 
