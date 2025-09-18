# JalChetna - Real-time Groundwater Evaluation System 🌊

A comprehensive web and mobile application for real-time groundwater monitoring and management, designed for government officials (CGWB, State Water Departments) and farmers.

## 🚀 Features

### Government Dashboard
- **Real-time Monitoring**: Live groundwater level tracking across multiple regions
- **Interactive Map Visualization**: Visual representation of aquifer health with color-coded zones
- **Alert Management**: Critical, overexploited, and semicritical zone alerts
- **Data Analytics**: Comprehensive charts and trends analysis
- **Atal Bhujal Yojana Integration**: Performance tracking and fund utilization

### Farmer Portal
- **Personalized Insights**: Location-based groundwater status and recommendations
- **Smart Irrigation Guidance**: Weekly water usage limits and optimal irrigation windows  
- **Crop Recommendations**: Water-efficient crop suggestions based on current conditions
- **Scheme Integration**: Access to government water conservation schemes
- **KVK Support**: Direct connection to Krishi Vigyan Kendra experts

## 🛠️ Technology Stack

- **Frontend**: React 18, Framer Motion, Tailwind CSS
- **Charts**: Recharts for data visualization
- **Maps**: React Leaflet for interactive mapping
- **State Management**: React Hooks and Context
- **Styling**: Tailwind CSS with custom design system
- **Animations**: Professional transitions with Framer Motion
- **API Integration**: Axios for HTTP requests
- **Notifications**: React Hot Toast

## 📁 Project Structure

```
sih/
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── Layout.js           # Main layout with navigation
│   │   ├── StatusCard.js       # Animated status cards
│   │   ├── MapComponent.js     # Interactive map display
│   │   ├── AlertsPanel.js      # Real-time alerts panel
│   │   └── CropRecommendationCard.js  # Crop suggestion cards
│   ├── pages/              # Main application pages
│   │   ├── GovDashboard.js     # Government dashboard
│   │   ├── FarmerDashboard.js  # Farmer portal
│   │   ├── AlertsPage.js       # Alert management
│   │   ├── SchemesPage.js      # Scheme monitoring
│   │   └── RegionalView.js     # Detailed regional analysis
│   ├── services/           # API and data services
│   │   └── mockData.js         # Mock data for development
│   ├── hooks/              # Custom React hooks
│   ├── utils/              # Utility functions
│   └── styles/             # Additional styling
├── public/                 # Static assets
└── API_DOCUMENTATION.md    # Complete API documentation
```

## 🎨 Design Features

- **Professional Animations**: Subtle, smooth transitions using Framer Motion
- **Responsive Design**: Mobile-first approach with adaptive layouts
- **Accessibility**: WCAG compliant with proper contrast and keyboard navigation
- **Color-coded Status System**: 
  - 🔴 Critical (Red zone)
  - 🟠 Overexploited (Orange zone) 
  - 🟡 Semicritical (Yellow zone)
  - 🟢 Safe (Green zone)

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd sih
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000`

### Available Scripts

- `npm start` - Runs the app in development mode
- `npm build` - Builds the app for production
- `npm test` - Launches the test runner
- `npm run eject` - Ejects from Create React App (one-way operation)

## 📊 API Integration

The application is designed to integrate with real groundwater monitoring APIs. Currently uses mock data for demonstration. See `API_DOCUMENTATION.md` for complete API specifications.

### Key Endpoints:
- `GET /groundwater/overview` - National groundwater overview
- `GET /groundwater/region/{id}` - Regional detailed data  
- `GET /farmer/recommendations/{location}` - Farmer-specific insights
- `GET /alerts/active` - Real-time alerts
- `GET /schemes/atal-bhujal/{state}` - Scheme performance data

## 🎯 Key Components

### StatusCard
Animated cards displaying key metrics with trend indicators and professional hover effects.

### MapComponent  
Interactive map showing regional groundwater status with real-time updates and tooltips.

### AlertsPanel
Real-time alert management with severity-based styling and recommended actions.

### CropRecommendationCard
Smart crop suggestions with water requirement indicators and profitability analysis.

## 🔧 Customization

### Tailwind Configuration
The project uses a custom Tailwind configuration with:
- Extended color palette for water status indicators
- Custom animations and transitions
- Professional shadow and spacing system

### Animation System
Built with Framer Motion for:
- Page transitions
- Component entrance animations  
- Hover and interaction effects
- Loading states

## 📱 Mobile Responsiveness

- **Adaptive Navigation**: Collapsible menu for mobile devices
- **Touch-friendly Controls**: Optimized for tablet and mobile interaction
- **Responsive Charts**: Charts adapt to screen size
- **Mobile-optimized Cards**: Stacked layout on smaller screens

## 🌐 Browser Support

- Chrome (recommended)
- Firefox
- Safari
- Edge
- Mobile browsers (iOS Safari, Chrome Mobile)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 👥 Team

Developed for Smart India Hackathon 2024 - Creating solutions for real-time groundwater monitoring and sustainable water management.

## 🙏 Acknowledgments

- Central Ground Water Board (CGWB)
- State Water Departments
- Krishi Vigyan Kendra network
- Smart India Hackathon organizers

---

**Built with ❤️ for sustainable water management and supporting farmers across India**