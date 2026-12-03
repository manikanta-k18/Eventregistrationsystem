const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const { MongoMemoryServer } = require('mongodb-memory-server');

const app = express();
app.use(express.json());
app.use(cors());

// Local In-Memory Database Setup (Zero network/DNS issues)
let mongoServer;

const startServer = async () => {
  try {
    mongoServer = await MongoMemoryServer.create();
    const mongoUri = mongoServer.getUri();
    
    await mongoose.connect(mongoUri);
    console.log('✅ Local In-Memory Database Connected Successfully!');

    const PORT = 5000;
    app.listen(PORT, () => {
      console.log(`🚀 Server is running on port ${PORT}`);
    });
  } catch (err) {
    console.log('❌ Database Connection Error: ', err);
  }
};

startServer();

// Event & Registration Schemas & Models
const EventSchema = new mongoose.Schema({ title: String, date: String, location: String });
const Event = mongoose.model('Event', EventSchema);

const RegistrationSchema = new mongoose.Schema({ name: String, email: String, eventName: String });
const Registration = mongoose.model('Registration', RegistrationSchema);

// --- API ROUTES ---

// 1. GET: Fetch all events
app.get('/api/events', async (req, res) => {
  try {
    const events = await Event.find();
    res.json(events);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 2. POST: Create new event
app.post('/api/events', async (req, res) => {
  try {
    const newEvent = new Event(req.body);
    await newEvent.save();
    res.json({ message: 'Event created successfully!', newEvent });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 3. GET: Fetch all registrations
app.get('/api/registrations', async (req, res) => {
  try {
    const registrations = await Registration.find();
    res.json(registrations);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 4. POST: Create registration
app.post('/api/register', async (req, res) => {
  try {
    const newRegistration = new Registration(req.body);
    await newRegistration.save();
    res.json({ message: 'Registration successful!', newRegistration });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});