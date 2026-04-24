import { mongoose } from "mongoose";

const userSchema = new mongoose.Schema({
    username: {
        type: String,
        required: true,
        unique: true,
    },
    email: {
        type: String,
        lowercase: true,
        required: true,
        unique: true,
    },
    membership: {
        type: String,
        enum: ['standard', 'premium', 'vip'],
        default: 'standard',
    },
    borrowedBooks: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: "Book",
    }]
}, { timestamps: true });

export default userSchema;