require('dotenv').config();
const express = require('express');
const cors = require('cors');
const aiController = require('./controllers/aiController');
const plagiarismController = require('./controllers/plagiarismController');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json({ limit: '10mb' }));

// Health Check
app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', message: 'Resume Intelligence Server is running' });
});

// AI Rewriting Routes
app.post('/api/improve-content', aiController.improveContent);

// Plagiarism Detection Routes
app.post('/api/check-plagiarism', plagiarismController.checkPlagiarism);

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
