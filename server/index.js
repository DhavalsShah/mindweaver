const express = require('express');
const cors = require('cors');
// Ensure you are using the correct SDK import based on what Antigravity installed
const { GoogleGenAI } = require('@google/genai'); 
require('dotenv').config();

const app = express();

// 1. CRITICAL: Middleware to parse incoming JSON and handle CORS
app.use(cors());
app.use(express.json()); 

// Initialize SDK
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

app.post('/api/compile', async (req, res) => {
    try {
        const { masteredDomain, targetSubject, currentState, userRebuttal } = req.body;

        if (!masteredDomain || !targetSubject) {
             return res.status(400).json({ error: "Missing required domains" });
        }

        // Construct the prompt based on state
        let promptContext = `You are the MindWeaver Engine. You output ONLY valid JSON.
        Mastered Domain: ${masteredDomain}
        Target Subject: ${targetSubject}
        Current State: ${currentState}
        `;

        if (currentState === 'MAPPING') {
            promptContext += `\nFind structural similarities. Return JSON format: { "state": "MAPPING", "nodes": [ { "source": "string", "target": "string", "explanation": "string" } ] }`;
        } else if (currentState === 'SABOTAGE') {
            promptContext += `\nUser Rebuttal: ${userRebuttal || 'None'}. If rebuttal is empty, generate an intentional flaw. Return JSON format: { "state": "SABOTAGE", "sabotage_prompt": "string", "mastery_achieved": false }. If rebuttal exists, evaluate it. If they caught the flaw, return { "state": "SABOTAGE", "mastery_achieved": true }.`;
        }

        // 2. Call the Model, forcing JSON output
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: promptContext,
            config: {
                responseMimeType: "application/json", // Forces JSON return
            }
        });

        let rawText = response.text;

        // 3. The Regex Safety Net: Strip markdown formatting if the model ignored the mimeType
        rawText = rawText.replace(/```json/g, '').replace(/```/g, '').trim();

        const parsedData = JSON.parse(rawText);
        
        // Send successful payload back to the frontend
        res.status(200).json(parsedData);

    } catch (error) {
        console.error("🔥 Backend Compilation Error:", error);
        res.status(500).json({ error: "Failed to compile concept. Check server logs." });
    }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server live on port ${PORT}`));