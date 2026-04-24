import { mongoose } from "mongoose";

const bookSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
        unique: true,
    },
    author: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Author",
        required: true,
    },
    genres: {
        type: [String],
    },
    pageCount: {
        type: Number,
        min: 10,
    },
    isAvailable: {
        type: Boolean,
        default: true,
    },
    reviews: {
        type: [{
            reviewerName: {
                type: String,
                required: true,
            },
            rating: {
                type: Number,
                min: 1,
                max: 5,
            },
            comment: {
                type: String,
            }
        }]
    }
})

export default bookSchema;