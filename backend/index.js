import express from 'express';
import dotenv from 'dotenv';
import connectDB from './database/db.js';
import cors from 'cors';
import jwt from 'jsonwebtoken';
import authenticateToken from './utils.js';
import bcrypt from 'bcrypt';
import User from './models/user.model.js';
import Note from './models/notes.model.js';

dotenv.config();

const app = express();

//middleware
app.use(express.json());
const allowedOrigins = [
    'http://localhost:3000',
    'http://localhost:5173',
    'http://127.0.0.1:5173',
    'https://mynote-frontend.vercel.app'
];

app.use(cors({
    origin(origin, callback) {
        if (!origin || allowedOrigins.includes(origin)) {
            return callback(null, true);
        }

        return callback(new Error('Not allowed by CORS'));
    },
    credentials: true,
}));


// Routes
app.get('/', (req, res) => {
    res.json({Data:"Welcome to MyNote API"});
});

//create user
app.post('/create-account', async (req, res) => {
    const { fullName, email, password } = req.body;

   if (!fullName || !email || !password) {
       return res.status(400).json({ message: "Please provide all required fields" });
   }    

   try {
       // Check if user already exists
       const isUser = await User.findOne({ email });
       if (isUser) {
           return res.status(400).json({ message: "User already exists" });
       }

       // Hash password
     const hashedPassword = await bcrypt.hash(password, 10);

       // Create new user
       const user = new User({
           fullName,
           email,
           password: hashedPassword
       });

       await user.save();

       const accessToken  = jwt.sign({ userId: user._id }, process.env.ACCESS_TOKEN_SECRET, { expiresIn: '1h' });

      return res.status(201).json({ error: false, message: "User created successfully", accessToken });
   } catch (error) {
       console.error("Error creating user:", error);
       res.status(500).json({ error: true, message: "Internal server error" });
   }
});


// Login user
app.post('/login', async (req, res) => {
    const { email, password } = req.body;
if (!email || !password) {
    return res.status(400).json({ message: "Please provide email and password" });
}

try {
    const isUser = await User.findOne({ email });
    if (!isUser) {
        return res.status(400).json({ message: "Invalid email or password" });
    }

    const isMatch = await bcrypt.compare(password, isUser.password);
    if (!isMatch) {
        return res.status(400).json({ message: "Invalid email or password" });
    }

    const accessToken = jwt.sign({ userId: isUser._id }, process.env.ACCESS_TOKEN_SECRET, { expiresIn: '1h' });

    return res.status(200).json({ error: false, message: "Login successful", accessToken });
} catch (error) {
    console.error("Error logging in user:", error);
    res.status(500).json({ error: true, message: "Internal server error" });
}
})


//get user details
app.get('/get-user', authenticateToken, async (req, res) => {
    try {
        const user = await User.findById(req.user.userId).select('-password');
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }
        res.status(200).json({ error: false, user });
    } catch (error) {
        console.error("Error fetching user details:", error);
        res.status(500).json({ error: true, message: "Internal server error" });
    }
}); 

//add note
app.post('/add-note', authenticateToken, async (req, res) => {
    const { title, content, tags = [] } = req.body;
    const userId = req.user.userId;

    if (!title || !content) {
        return res.status(400).json({ message: "Please provide all required fields" });
    }

    try {
        const note = new Note({
            title,
            content,
            tags,
            userId,
        });

        await note.save();

       return res.status(201).json({ error: false, message: "Note added successfully", note });
    } catch (error) {
        console.error("Error adding note:", error);
        return res.status(500).json({ error: true, message: "Internal server error" });
    }
});

//edit note
app.put('/edit-note/:noteId', authenticateToken, async (req, res) => {
    const { noteId } = req.params;
    const { title, content, tags, isPinned } = req.body;
    const userId = req.user.userId;

    if (!title || !content) {
        return res.status(400).json({ message: "Please provide all required fields" });
    }

    try {
        const note = await Note.findOne({ _id: noteId, userId });
        if (!note) {
            return res.status(404).json({ error: true, message: "Note not found" });
        }

        note.title = title;
        note.content = content;
        note.tags = tags || [];
        if (typeof isPinned === "boolean") {
            note.isPinned = isPinned;
        }

        await note.save();

        return res.status(200).json({ error: false, message: "Note updated successfully", note });
    } catch (error) {
        console.error("Error updating note:", error);
        return res.status(500).json({ error: true, message: "Internal server error" });
    }
});


//get all notes
app.get('/get-all-notes', authenticateToken, async (req, res) => {
    try {
        const notes = await Note.find({ userId:req.user.userId }).sort({ isPinned: -1 });
        res.status(200).json({ error: false, notes, message: "Notes fetched successfully" });
    } catch (error) {
        console.error("Error fetching notes:", error);
        res.status(500).json({ error: true, message: "Internal server error" });
    }
}); 


//delete note
app.delete('/delete-note/:noteId', authenticateToken, async (req, res) => {
    const { noteId } = req.params;
    const userId = req.user.userId;

    try {
        const note = await Note.findOne({ _id: noteId, userId });
        if (!note) {
            return res.status(404).json({ error: true, message: "Note not found" });
        }

        await Note.deleteOne({ _id: noteId});
        return res.status(200).json({ error: false, message: "Note deleted successfully" });
    } catch (error) {
        console.error("Error deleting note:", error);
        return res.status(500).json({ error: true, message: "Internal server error" });
    }
});


//update isPinned status
app.put('/update-note-pinned/:noteId', authenticateToken, async (req, res) => {
    const { noteId } = req.params;
    const { isPinned } = req.body;
    const userId = req.user.userId;

    if (typeof isPinned !== "boolean") {
        return res.status(400).json({ message: "Invalid isPinned value" });
    }

    try {
        const note = await Note.findOne({ _id: noteId, userId });
        if (!note) {
            return res.status(404).json({ error: true, message: "Note not found" });
        }

        note.isPinned = isPinned;
        await note.save();

        return res.status(200).json({ error: false, message: "Note pin status updated successfully", note });
    } catch (error) {
        console.error("Error updating note pin status:", error);
        return res.status(500).json({ error: true, message: "Internal server error" });
    }
});

//search notes
app.get('/search-notes', authenticateToken, async (req, res) => {
    const { query } = req.query;
    const userId = req.user.userId;

    if (!query) {
        return res.status(400).json({ message: "Search query is required" });
    }

    try {
        const notes = await Note.find({ userId, $or: [{ title: { $regex: query, $options: "i" } }, { content: { $regex: query, $options: "i" } }] });
        return res.status(200).json({ error: false, notes, message: "Notes fetched successfully" });
    } catch (error) {
        console.error("Error searching notes:", error);
        return res.status(500).json({ error: true, message: "Internal server error" });
    }
});


//start server
const PORT = process.env.PORT || 8000;
connectDB().then(() => {
    app.listen(PORT, () => {
        console.log(`Server is running on port ${PORT}`);
    }); 
}).catch((error) => {
    console.error("Failed to connect to database:", error);
});

