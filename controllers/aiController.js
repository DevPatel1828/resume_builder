const { OpenAI } = require('openai');

let openai = null;
if (process.env.OPENAI_API_KEY && process.env.OPENAI_API_KEY !== 'your_openai_api_key_here') {
    openai = new OpenAI({
        apiKey: process.env.OPENAI_API_KEY
    });
}

exports.improveContent = async (req, res) => {
    try {
        const { text, section } = req.body;

        if (!openai) {
            return res.status(400).json({ 
                error: 'OpenAI API key missing. Please add it to your .env file.',
                simulated: true,
                improvedText: `[SIMULATED IMPROVEMENT for ${section}] This is a professionally rewritten version of your content. Since No OpenAI key was found, I am showing this placeholder. Once you add a key, I will use GPT-4o-mini to generate high-quality, ATS-optimized snippets!`
            });
        }

        const prompt = `
            You are a professional resume writer and ATS optimization expert.
            Improve the following content for a resume ${section} section.
            
            Rules:
            1. Make it professional and high-impact.
            2. Use strong action verbs (e.g., "Spearheaded", "Orchestrated", "Leveraged").
            3. Ensure it is ATS-friendly by using industry-standard keywords.
            4. Keep the original meaning but improve clarity and grammar.
            5. Return ONLY the improved text.
            
            Original Text:
            "${text}"
        `;

        const response = await openai.chat.completions.create({
            model: "gpt-4o-mini",
            messages: [{ role: "user", content: prompt }],
            temperature: 0.7,
        });

        const improvedText = response.choices[0].message.content.trim();
        res.json({ improvedText });

    } catch (error) {
        console.error('AI Improvement Error:', error);
        res.status(500).json({ error: 'Failed to improve content' });
    }
};
