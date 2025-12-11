const mongoose = require("mongoose"); 
const BookSchema = new mongoose.Schema({ 
    title: String, 
    author: String, 
    year: String, 
    genre: String, 
}); 
module.exports = mongoose.model("Book", BookSchema); 