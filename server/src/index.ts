import express, { Application, Request, Response } from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import locationRoutes from './routes/location.routes';
import safetyRoutes from './routes/safety.routes';
import legalRoutes from './routes/legal.routes';
import safetyServicesRoutes from './routes/safetyServicesRoutes';

// Load environment variables
dotenv.config();

// Initialize express app
const app: Application = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/locations', locationRoutes);
app.use('/api/safety', safetyRoutes);
app.use('/api/legal', legalRoutes);
app.use('/api/services', safetyServicesRoutes);

// Default route
app.get('/', (req: Request, res: Response) => {
  res.send('Women\'s Safety API is running');
});

// Start the server directly without MongoDB
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

export default app;
