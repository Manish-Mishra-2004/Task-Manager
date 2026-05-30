import mongoose from "mongoose"
import colors from "colors"

const connectDB = async () => {
    try {
        const conn = await mongoose.connect(process.env.MONGO_URL)
        console.log(`Connected To Mongodb ${mongoose.connection.host}`.bgCyan)
    } catch (error) {
        console.log(`Mongodb Error ${error}`.bgRed)
    }
}

export default connectDB;