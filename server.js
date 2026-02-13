const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const helmet = require('helmet');
const path = require('path');
const uploadRoutes = require('./routes/uploadRoutes');
const xss = require('xss-clean');
const rateLimit = require('express-rate-limit');
const hpp = require('hpp');
const errorHandler = require('./middleware/errorMiddleware');
const { AppDataSource } = require('./config/database');

// Load env vars
dotenv.config();


// Route files
const authRoutes = require('./routes/userRoutes');
const orderRoutes = require('./routes/orderRoutes');
const productRoutes = require('./routes/productRoutes');
const categoryRoutes = require('./routes/categoryRoutes');
const vendorRoutes = require('./routes/vendorRoutes');
const paymentRoutes = require('./routes/paymentRoutes');
const adminRoutes = require('./routes/adminRoutes');
const logisticsRoutes = require('./routes/logisticsRoutes');
const returnRoutes = require('./routes/returnRoutes');
const searchRoutes = require('./routes/searchRoutes');
const marketingRoutes = require('./routes/marketingRoutes');

const app = express();

// Body parser
app.use(express.json());

// Static file serving for uploads
app.use('/uploads', express.static(path.join(__dirname, 'public/uploads'), {
    maxAge: '30d', // Cache for 30 days
    immutable: true // Content won't change
}));

// Set security headers
app.use(helmet());

// Prevent XSS attacks
app.use(xss());

// Rate limiting
const limiter = rateLimit({
    windowMs: 10 * 60 * 1000, // 10 mins
    max: 100
});
app.use(limiter);

// Prevent http param pollution
app.use(hpp());

// Enable CORS
app.use(cors());

// Mount routes
app.use('/api/auth', authRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/products', productRoutes);
app.use('/api/categories', categoryRoutes);
app.use('/api/vendors', vendorRoutes);
app.use('/api/payments', paymentRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/logistics', logisticsRoutes);
app.use('/api/returns', returnRoutes);
app.use('/api/search', searchRoutes);
app.use('/api/search', searchRoutes);
app.use('/api/marketing', marketingRoutes);
app.use('/api/upload', uploadRoutes);

app.get('/', (req, res) => {
    res.send('API is running...');
});

// Centralized Error Handler
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

// Initialize TypeORM and start server
AppDataSource.initialize()
    .then(() => {
        console.log('✅ TypeORM connected to Database');
        console.log('✅ Database synchronized');

        app.listen(PORT, () => {
            console.log(`🚀 Server running in ${process.env.NODE_ENV || 'development'} mode on port ${PORT}`);
        });
    })
    .catch((error) => {
        console.error('❌ TypeORM connection error:', error);
        process.exit(1);
    });
