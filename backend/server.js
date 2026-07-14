const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const { connectDB } = require('./config/db');
const User = require('./models/User');
const bcrypt = require('bcryptjs');

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

app.use('/api', require('./routes/auth'));
app.use('/api/notes', require('./routes/notes'));

const seedAdminUser = async () => {
  try {
    const adminEmail = 'admin@test.com';
    const adminUser = await User.findOne({ email: adminEmail });
    if (!adminUser) {
      console.log('Seeding admin user...');
      const hashedPassword = await bcrypt.hash('123456', 10);
      const newUser = new User({
        email: adminEmail,
        password: hashedPassword
      });
      await newUser.save();
      console.log('Admin user seeded successfully (admin@test.com / 123456).');
    } else {
      console.log('Admin user already exists.');
    }
  } catch (err) {
    console.error('Error seeding admin user:', err);
  }
};

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  await connectDB();
  await seedAdminUser();
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
};

startServer();
