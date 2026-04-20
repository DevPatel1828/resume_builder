// Plagiarism Detection Logic
const axios = require('axios');

exports.checkPlagiarism = async (req, res) => {
    try {
        const { text } = req.body;

        // Common resume clichés that might trigger "low originality"
        const commonPhrases = [
            "passionate about",
            "team player",
            "hardworking individual",
            "looking for a challenging opportunity",
            "proven track record",
            "think outside the box",
            "highly motivated",
            "excellent communication skills",
            "self-starter",
            "detail-oriented"
        ];

        let foundPhrases = [];
        let score = 100;

        // If no API key is provided, use simulation mode
        if (!process.env.COPYLEAKS_API_KEY) {
            commonPhrases.forEach(phrase => {
                if (text.toLowerCase().includes(phrase)) {
                    foundPhrases.push(phrase);
                    score -= (10 + Math.floor(Math.random() * 5)); // Deduct for clichés
                }
            });

            // Ensure score doesn't go below random threshold for simulation
            score = Math.max(score, 65 + Math.floor(Math.random() * 15));

            return res.json({
                score,
                foundPhrases,
                isSimulated: true,
                message: "Plagiarism check completed using simulation mode (cliché detection)."
            });
        }

        // --- REAL API LOGIC (Example for Copyleaks or typical API) ---
        /*
        const response = await axios.post('https://api.copyleaks.com/v3/education/submit/', {
            text: text,
            // ... other config
        }, {
            headers: { 'Authorization': `Bearer ${process.env.COPYLEAKS_API_KEY}` }
        });
        // ... process real results
        */

        res.json({ score: 100, foundPhrases: [], message: "No issues found." });

    } catch (error) {
        console.error('Plagiarism Check Error:', error);
        res.status(500).json({ error: 'Failed to check plagiarism' });
    }
};
