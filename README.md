# GitHub Analytics Dashboard

A modern, interactive analytics dashboard built with React and TypeScript that visualizes GitHub repository data. This project demonstrates core frontend engineering skills including API integration, data transformation, state management, and responsive UI design.

## 🚀 Features

### Core Functionality
- **API Integration**: Fetches real-time data from GitHub REST API
- **Interactive Charts**: 
  - Bar chart showing total stars by programming language
  - Line chart displaying repository creation trends over time
- **Summary Statistics**: 
  - Total count, min, max, and average values for:
    - Repositories
    - Stars
    - Forks
    - Open Issues
- **Advanced Filtering**:
  - Date range filtering (start and end dates)
  - Language filter (filter by programming language)
  - Reset filters functionality
- **State Management**: 
  - Loading states with spinner
  - Error handling with retry functionality
  - Empty state handling
  - Real-time filter updates

### Technical Highlights
- **Modular Architecture**:
  - Separated API client layer
  - Reusable data transformation utilities
  - Component-based UI structure
- **TypeScript**: Full type safety throughout the application
- **Data Transformation**:
  - Custom aggregation functions
  - Filtering utilities
  - Data normalization
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **Modern UI/UX**: Clean, intuitive interface with smooth interactions

## 📋 Prerequisites

- Node.js (v18 or higher recommended)
- npm or yarn package manager

## 🛠️ Setup Instructions

1. **Clone or navigate to the project directory**:
   ```bash
   cd analytics-dashboard
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the development server**:
   ```bash
   npm run dev
   ```

4. **Open your browser**:
   Navigate to `http://localhost:5173` (or the port shown in your terminal)

5. **Build for production** (optional):
   ```bash
   npm run build
   ```

6. **Preview production build** (optional):
   ```bash
   npm run preview
   ```

## 📁 Project Structure

```
analytics-dashboard/
├── src/
│   ├── api/
│   │   └── githubClient.ts          # GitHub API client
│   ├── components/
│   │   ├── ChartCard.tsx            # Chart wrapper component
│   │   ├── ErrorState.tsx           # Error state component
│   │   ├── EmptyState.tsx           # Empty state component
│   │   ├── FilterControls.tsx       # Filter controls component
│   │   ├── LoadingState.tsx         # Loading state component
│   │   ├── ReposByDateChart.tsx     # Line chart component
│   │   ├── StarsByLanguageChart.tsx  # Bar chart component
│   │   └── StatisticsCard.tsx        # Statistics card component
│   ├── types/
│   │   └── index.ts                 # TypeScript type definitions
│   ├── utils/
│   │   └── transformers.ts          # Data transformation utilities
│   ├── App.tsx                      # Main application component
│   ├── App.css                      # Application styles
│   ├── index.css                    # Global styles
│   └── main.tsx                     # Application entry point
├── public/                          # Static assets
├── package.json                     # Dependencies and scripts
├── tsconfig.json                    # TypeScript configuration
├── vite.config.ts                   # Vite configuration
└── README.md                        # This file
```

## 🔌 API Reference

This application uses the **GitHub REST API** to fetch repository data.

### Endpoint Used
- **Search Repositories**: `GET https://api.github.com/search/repositories`
  - Query parameters:
    - `q`: Search query (e.g., "stars:>1000")
    - `sort`: Sort field (stars, forks, updated, etc.)
    - `order`: Sort order (asc or desc)
    - `per_page`: Number of results (max 100)

### API Rate Limits
GitHub API has rate limits:
- **Unauthenticated requests**: 60 requests per hour
- **Authenticated requests**: 5,000 requests per hour

For production use, consider:
- Adding GitHub Personal Access Token for higher rate limits
- Implementing caching to reduce API calls

### Example API Response
```json
{
  "total_count": 1000,
  "incomplete_results": false,
  "items": [
    {
      "id": 123456,
      "name": "example-repo",
      "full_name": "user/example-repo",
      "stargazers_count": 5000,
      "forks_count": 200,
      "open_issues_count": 10,
      "language": "TypeScript",
      "created_at": "2023-01-15T10:30:00Z",
      ...
    }
  ]
}
```

## 🎯 Key Features Explained

### Data Transformation
The application includes custom utility functions for:
- **Aggregation**: Groups data by language and date, calculates totals
- **Filtering**: Applies multiple filter criteria simultaneously
- **Normalization**: Ensures consistent data format across all repositories

### State Management
- Uses React hooks (`useState`, `useEffect`) for state management
- Centralized filter state that updates all visualizations
- Proper loading and error state handling

### Component Architecture
- **Reusable Components**: Each component has a single responsibility
- **Type Safety**: Full TypeScript coverage
- **Separation of Concerns**: API logic, data transformation, and UI are separated

## 🎨 Technologies Used

- **React 19**: UI library
- **TypeScript**: Type safety
- **Vite**: Build tool and dev server
- **Recharts**: Charting library for React
- **date-fns**: Date manipulation and formatting
- **GitHub REST API**: Data source

## 📝 Assumptions

1. **API Availability**: Assumes GitHub API is accessible and responsive
2. **Data Format**: Assumes GitHub API response structure remains consistent
3. **Browser Support**: Modern browsers with ES6+ support
4. **Network**: Stable internet connection for API calls
5. **Rate Limits**: For demo purposes, uses unauthenticated API access (60 requests/hour)

## 🚧 Future Improvements (Given More Time)

If given more time, here are the improvements I would prioritize:

### Performance Optimizations
- **Data Caching**: Implement localStorage or IndexedDB to cache API responses and reduce redundant API calls
- **Pagination**: Add pagination support to load more repositories beyond the initial 100 results
- **Memoization**: Add more strategic use of useMemo and useCallback to prevent unnecessary re-renders

### Enhanced Features
- **Real-time Updates**: 
  - Implement WebSocket connections for live data updates
  - Add theme toggle (light/dark mode)

### Code Quality & Testing
- **Accessibility**: 
  - Improve ARIA labels and roles
  - Add keyboard navigation support
  - Ensure screen reader compatibility
  - Add focus management
### UI/UX Improvements
- **Animations**: 
  - Add smooth transitions and micro-interactions
  - Loading skeletons instead of spinners
  - Chart animations on data updates




