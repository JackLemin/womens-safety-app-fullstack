# RouteHer - Women's Safety Navigation

A comprehensive global safety platform for women travelers providing safety scores, time-based risk analysis, legal information about self-defense tools, and emergency resources worldwide.

## 🚀 Features

### 1. Interactive Safety Map 
- Global map showing safety scores for locations worldwide
- Detailed breakdown of crime statistics and safety factors
- Color-coded risk indicators (green, yellow, red)

### 2. Time-Based Risk Analysis
- Interactive graphs showing how safety risks change throughout the day
- Identification of highest and lowest risk hours
- Time-specific safety recommendations

### 3. Legal & Transportation Information
- Country-specific legal information about self-defense tools (pepper spray, stun guns, etc.)
- Transportation safety ratings and recommendations
- Women's legal protection insights

### 4. Emergency Contacts & Resources
- Country-specific emergency numbers
- Embassy information for travelers
- Personal emergency contacts management
- SOS emergency button (simulation)

## 📋 Tech Stack

### Frontend
- React with TypeScript
- Material UI for component design
- React Router for navigation
- Recharts for data visualization
- Mapbox GL for interactive maps

### Backend
- Node.js with Express
- MongoDB database
- Mongoose ODM
- TypeScript for type safety

## 🛠️ Setup & Installation

### Prerequisites
- Node.js (v14+)
- npm or yarn
- MongoDB (local or Atlas)

### Backend Setup
1. Navigate to the server directory:
   ```
   cd server
   ```

2. Install dependencies:
   ```
   npm install
   ```

3. Create a `.env` file with the following variables:
   ```
   PORT=5000
   MONGO_URI=mongodb://localhost:27017/womenSafetyApp
   ```
   
   Note: You can use a local MongoDB instance or MongoDB Atlas.

4. Build and run the server:
   ```
   npm run build
   npm start
   ```
   
   For development with hot-reload:
   ```
   npm run dev
   ```

### Frontend Setup
1. Navigate to the client directory:
   ```
   cd client
   ```

2. Install dependencies:
   ```
   npm install
   ```

3. Create a `.env` file for any environment variables:
   ```
   REACT_APP_API_URL=http://localhost:5000/api
   REACT_APP_MAPBOX_TOKEN=your_mapbox_token_here
   ```

4. Start the development server:
   ```
   npm start
   ```

5. Build for production:
   ```
   npm run build
   ```

## 📱 Usage

1. The app opens on the Dashboard with an overview of features and high-risk locations
2. Use the navigation menu to explore different sections:
   - Safety Map: Explore safety scores worldwide
   - Time Risk: View how safety changes by hour
   - Legal Info: Check country-specific laws about safety tools
   - Emergency: Access emergency numbers and manage contacts

## 📊 Data Sources

- The app currently uses sample data for demonstration purposes
- In a production environment, it would integrate with:
  - Crime statistics APIs
  - Government travel advisories
  - Real-time safety alerts
  - User reports

## 🔮 Future Enhancements

- Real-time crime data integration
- User-submitted safety reports and reviews
- Mobile app with offline capabilities
- Multi-language support
- Push notifications for safety alerts
- AI-powered risk predictions

## 🔒 Privacy & Security

- Location sharing is only enabled with explicit user consent
- Personal emergency contacts are stored securely
- No personal data is shared with third parties

## 📜 License

MIT

## 🙏 Acknowledgements

- Material UI for the component library
- Mapbox for mapping capabilities
- Recharts for data visualization
