import express from 'express';
import mongoose from 'mongoose';
import bodyParser from 'body-parser';
import sampleRoutes from './routes/sampleRoutes';
import errorHandler from './middleware/errorHandler';

const app = express();
const PORT = process.env.PORT || 3000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/sample-tracking';

app.use(bodyParser.json());
app.use('/api', sampleRoutes);
app.use(errorHandler);

mongoose.connect(MONGO_URI)
  .then(() => {
    console.log('Connected to MongoDB');
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error('MongoDB connection error:', err);
  });