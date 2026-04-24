import { mongoose } from "mongoose";

const authorSchema = new mongoose.Schema({
    fullName: {
        type: String,
        required: true,
        minLength: 3
    },
    bio: {
        type: String,
        maxLength: 500
    },
    birthYear: {
        type: Number,
        max: new Date().getFullYear()
    },
    country: {
        type: String,
    }
});

export default authorSchema;