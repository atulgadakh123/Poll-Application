const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');
const http = require('http'); 
const { Server } = require('socket.io'); 

const authRoutes = require('./routes/AuthRoutes');
const adminRoutes = require('./routes/AdminRoutes');
const voteRoutes = require('./routes/VoteRoutes');

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());

// Routes
app.use("/", authRoutes);
app.use("/", adminRoutes);
app.use("/", voteRoutes);

// MongoDB connect
mongoose.connect(process.env.URL, {
    useNewUrlParser: true,
    useUnifiedTopology: true
})
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

// HTTP Server तयार करा
const server = http.createServer(app);

// Socket.IO attach करा
const io = new Server(server, {
    cors: {
        origin: "*", // frontend URL दिला तरी चालेल
        methods: ["GET", "POST"]
    }
});

// Socket.IO events
io.on("connection", (socket) => {
    console.log("नवीन client connected:", socket.id);

    // जेव्हा vote येतो
    socket.on("voteCast", (data) => {
        console.log("Vote मिळाला:", data);

        // इथे DB update करायचा logic (vote save + poll update)

        // मग सर्व clients ना update broadcast करा
        io.emit("voteUpdate", data);
    });

    socket.on("disconnect", () => {
        console.log("Client disconnected:", socket.id);
    });
});

//  Port listen
const port = process.env.PORT || 3000;
server.listen(port, () => console.log(`🚀 Server चालू आहे port ${port} वर`));
