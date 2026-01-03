const mongoose = require(`mongoose`);

const connectDB = async () => {
    try {
        const uri = process.env.NODE_ENV ===`producton`? process.env.MONGO_ATLAS_URL : process.env.MONGO_LOCAL_URL;
        await mongoose.connect(uri);
        console.log("MongoDB connected");
    } catch (error) {
        console.log("MongoDB connection failed");
        process.exit(1);
    }
};

module.exports = connectDB;