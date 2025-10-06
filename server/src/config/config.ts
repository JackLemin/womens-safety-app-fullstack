import dotenv from 'dotenv';

dotenv.config();

export const config = {
  googleMapsApiKey: process.env.GOOGLE_MAPS_API_KEY,
  openWeatherMapApiKey: process.env.OPENWEATHERMAP_API_KEY,
  port: process.env.PORT || 3000
};
