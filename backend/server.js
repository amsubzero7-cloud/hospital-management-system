const app = require('./src/app');
const db = require('./src/config/database');

const PORT = process.env.PORT || 5000;

// Initialize database connection
db.connect().then(() => {
  console.log('✅ Database connected successfully');
  
  app.listen(PORT, () => {
    console.log(`🚀 HMS Backend running on port ${PORT}`);
    console.log(`📚 API Documentation: http://localhost:${PORT}/api/docs`);
  });
}).catch(err => {
  console.error('❌ Database connection failed:', err);
  process.exit(1);
});

// Graceful shutdown
process.on('SIGINT', () => {
  console.log('\n⛔ Shutting down gracefully...');
  db.end(() => {
    process.exit(0);
  });
});
