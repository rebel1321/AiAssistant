import mongoose from "mongoose";
function connectDB() {
    mongoose.connect(`${process.env.MONGO_URI}/VirtualAssistant`)
        .then(() => {
            console.log('Connected to MongoDB');
        })
        .catch(err => {
            console.error('Error connecting to MongoDB:', err);
        });
}

export default connectDB;