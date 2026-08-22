import mongoose from 'mongoose';
import User from '../backend/models/User.js';
import Shelter from '../backend/models/Shelter.js';
import EmergencyTeam from '../backend/models/EmergencyTeam.js';
import HazardPrediction from '../backend/models/HazardPrediction.js';
import Alert from '../backend/models/Alert.js';
import bcrypt from 'bcryptjs';

const mongoURI = process.env.MONGODB_URI || 'mongodb://localhost:27017/hazard_system';

async function seed() {
  await mongoose.connect(mongoURI);
  console.log('Connected to MongoDB');

  // Clear existing data
  await Promise.all([
    User.deleteMany({}),
    Shelter.deleteMany({}),
    EmergencyTeam.deleteMany({}),
    HazardPrediction.deleteMany({}),
    Alert.deleteMany({}),
  ]);
  console.log('Cleared existing collections');

  // Seed admin user
  const admin = await User.create({
    name: 'System Administrator',
    email: 'admin@hazard.gov',
    passwordHash: await bcrypt.hash('Admin@12345', 12),
    role: 'admin',
    isActive: true,
  });
  console.log('Admin user created:', admin.email);

  // Seed shelters
  const shelters = await Shelter.insertMany([
    { name: 'City Convention Center', capacity: 500, currentOccupancy: 120, latitude: 12.9716, longitude: 77.5946, facilities: 'Medical, Food, Water', status: 'open' },
    { name: 'Community School Hall', capacity: 300, currentOccupancy: 80, latitude: 12.9352, longitude: 77.6245, facilities: 'Food, Water', status: 'open' },
    { name: 'Sports Complex Shelter', capacity: 450, currentOccupancy: 200, latitude: 13.0827, longitude: 77.5718, facilities: 'Medical, Food, Water, Power', status: 'open' },
  ]);
  console.log('Shelters created:', shelters.length);

  // Seed emergency teams
  const teams = await EmergencyTeam.insertMany([
    { teamCode: 'RES-001', name: 'Rapid Response Unit A', type: 'Fire & Rescue', members: 12, vehicle: 'Fire Engine', latitude: 12.9716, longitude: 77.5946, status: 'available', isActive: true },
    { teamCode: 'MED-001', name: 'Medical Emergency Team', type: 'Medical', members: 8, vehicle: 'Ambulance', latitude: 12.9352, longitude: 77.6245, status: 'available', isActive: true },
    { teamCode: 'FLO-001', name: 'Flood Rescue Squad', type: 'Water Rescue', members: 15, vehicle: 'Rescue Boat', latitude: 13.0827, longitude: 77.5718, status: 'standby', isActive: true },
  ]);
  console.log('Emergency teams created:', teams.length);

  // Seed hazard predictions
  const predictions = await HazardPrediction.insertMany([
    { hazardType: 'Flood', locationName: 'River Basin Area', probability: 0.75, riskScore: 0.8, riskLevel: 'High', latitude: 12.9716, longitude: 77.5946 },
    { hazardType: 'Fire', locationName: 'Industrial Zone', probability: 0.45, riskScore: 0.5, riskLevel: 'Moderate', latitude: 12.9352, longitude: 77.6245 },
    { hazardType: 'Cyclone', locationName: 'Coastal Region', probability: 0.3, riskScore: 0.35, riskLevel: 'Low', latitude: 13.0827, longitude: 77.5718 },
  ]);
  console.log('Hazard predictions created:', predictions.length);

  // Seed alerts
  const alerts = await Alert.insertMany([
    { hazardType: 'Flood', riskLevel: 'High', affectedArea: 'Riverbank', message: 'Heavy rainfall expected. Prepare for possible flooding.', recommendedAction: 'Evacuate low-lying areas', deliveryStatus: 'sent' },
    { hazardType: 'Fire', riskLevel: 'Moderate', affectedArea: 'Industrial Zone', message: 'High fire risk due to dry conditions.', recommendedAction: 'Avoid open flames', deliveryStatus: 'sent' },
  ]);
  console.log('Alerts created:', alerts.length);

  console.log('Seeding completed successfully');
  await mongoose.disconnect();
}

seed().catch((error) => {
  console.error('Seeding failed:', error);
  process.exit(1);
});