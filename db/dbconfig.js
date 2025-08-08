const mongoose = require('mongoose');

const connectDb = async (url, mode) => {
    try {
        await mongoose.connect(url);
        console.log(`Connected to MongoDB in ${mode} mode`);
    } catch (error) {
        console.error('Error connecting to MongoDB:', error.message);
        process.exit(1);
    }
};

module.exports = connectDb;
