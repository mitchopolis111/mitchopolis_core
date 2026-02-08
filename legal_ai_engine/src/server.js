const app = require('./app');
const connectDB = require('./db/connectDB');

const PORT = process.env.PORT || 3000;
const COMMIT = process.env.COMMIT || 'unknown';

const start = async () => {
  try {
    await connectDB();
    app.listen(PORT, () => {
      console.log(`legal_ai_engine listening on port ${PORT} (commit ${COMMIT})`);
    });
  } catch (err) {
    console.error('Failed to start server:', err);
    process.exit(1);
  }
};

start();
