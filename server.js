import express from "express";
import morgan from "morgan";
import dotenv from "dotenv";
import colors from "colors";
import cors from "cors";
import testrouter from "./routes/testRoute.js"
import userrouter from "./routes/userRoute.js"
import connectDB from "./config/db.js";

// rest object
const app = express();

// env config
dotenv.config();

// DB Connection
connectDB();

// middlewares
app.use(express.json());
app.use(morgan("dev"));
app.use(cors());

// routes
// app.get("/", (req, res) => {
//   res.status(200).send("<h1>Welcome to Node Server</h1>");
// });
app.use('/api/v1',testrouter)
app.use('/api/v1',userrouter)

// port
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server is listening on port ${PORT}`.white.bgGreen);
});

