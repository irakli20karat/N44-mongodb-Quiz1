import connectDB from "./config/db.js";
import mongoose from "mongoose";
import authorSchema from "./models/Author.js";
import bookSchema from "./models/Book.js";
import userSchema from "./models/User.js";

connectDB();

const User = new mongoose.model("User", userSchema);
const Author = new mongoose.model("Author", authorSchema);
const Book = new mongoose.model("Book", bookSchema);

const newUser = new User({
    username: "john_doe",
    email: "mail@email.com",
    membership: "premium",
    borrowedBooks: []
})

const newAuthor = new Author({
    fullName: "Mark Twain",
    bio: "An American writer, publisher, and lecturer.",
    birthYear: 1835,
    country: "USA"
});

const newBook = new Book({
    title: "The Adventures of Tom Sawyer",
    author: newAuthor._id,
    genre: ["Fiction", "Adventure"],
    pageCount: 275,
    isAvailable: true,
    reviews: [
        {
            reviewerName: "John",
            rating: 5,
            comment: "A timeless classic!"
        },
        {
            reviewerName: "Jane",
            rating: 4,
            comment: "Great for all ages."
        }
    ]
});

newUser.borrowedBooks.push(newBook._id);
newUser.save();
newAuthor.save();
newBook.save();

