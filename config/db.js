import mongoose from "mongoose";

const dbUri = "mongodb://localhost:27017/ika_libraryDB";

const connectDB = async () => {
    try {
        await mongoose.connect(dbUri);
        console.log(`Connected to MongoDB <URL: <${dbUri}>`);
    } catch (e) {
        console.error(`Failed to connect to MongoDB <URL: <${dbUri}>:`, e);
        return false;
    }
}

export default connectDB;