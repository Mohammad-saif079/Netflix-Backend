import http from 'http'
import app from './src/app.js'
import dotenv from "dotenv";

dotenv.config();

const server = http.createServer(app);

// session (required by passport)




// // GOOGLE STRATEGY


server.listen(5000, () => {
    console.log("Server running on http://localhost:5000");
});
