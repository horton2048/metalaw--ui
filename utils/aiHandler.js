const DEFAULT_CONFIG = {
    apiKey: "e548b664-3ab2-43e7-bf57-2730b6188c08",
    endpoint: "https://ark.cn-beijing.volces.com/api/v3/chat/completions",
    model: "doubao-1-5-pro-32k-250115"
};

async function analyzeContract(text, userApiKey) {
    // Split text into paragraphs
    const paragraphs = text.split('\n').filter(p => p.trim().length > 0);

    // Determine configuration
    const apiKey = userApiKey || DEFAULT_CONFIG.apiKey;
    const model = userApiKey ? "gpt-4o" : DEFAULT_CONFIG.model; // Use a smart model
    
    // Construct Proxy URL
    const targetUrl = userApiKey ? "https://api.openai.com/v1/chat/completions" : DEFAULT_CONFIG.endpoint;
    const finalUrl = `https://proxy-api.trickle-app.host/?url=${encodeURIComponent(targetUrl)}`;

    // Prepare Request Body
    const requestBody = {
        model: model,
        messages: [
            {
                role: "system",
                content: `You are a Senior Legal Auditor AI.
Your Task: Analyze the user's contract text and identify risks across exactly 4 categories.
Output Requirement: You MUST output ONLY valid JSON. No markdown, no conversational text.

JSON Structure:
{
  "critical": [ { "quote": "...", "issue": "..." } ],  // Deal breakers, high liability
  "legal": [ { "quote": "...", "issue": "..." } ],     // Missing clauses, unbalanced terms
  "ambiguity": [ { "quote": "...", "issue": "..." } ], // Vague definitions, unclear timelines
  "format": [ { "quote": "...", "issue": "..." } ]     // Typos, numbering errors
}

Rules:
1. If no risks found in a category, return an empty array [].
2. The "issue" field should be concise (under 20 words).
3. Detect the language of the contract. Output the "issue" in the SAME language as the contract.`
            },
            {
                role: "user",
                content: `Here is the contract content:\n${text.substring(0, 15000)}` // Truncate if too long to avoid token limits
            }
        ],
        temperature: 0.1
    };

    try {
        const response = await fetch(finalUrl, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${apiKey}`
            },
            body: JSON.stringify(requestBody)
        });

        if (!response.ok) {
            const errText = await response.text();
            throw new Error(`API Error: ${response.status} - ${errText}`);
        }

        const data = await response.json();
        const content = data.choices[0].message.content;
        
        // Clean markdown code blocks if present
        let cleanContent = content.replace(/```json/g, '').replace(/```/g, '');
        
        // Robust Extraction
        const firstBrace = cleanContent.indexOf('{');
        const lastBrace = cleanContent.lastIndexOf('}');
        
        if (firstBrace !== -1 && lastBrace !== -1 && lastBrace > firstBrace) {
            cleanContent = cleanContent.substring(firstBrace, lastBrace + 1);
        }

        const parsed = JSON.parse(cleanContent);
        
        // Ensure structure
        return {
            critical: parsed.critical || [],
            legal: parsed.legal || [],
            ambiguity: parsed.ambiguity || [],
            format: parsed.format || []
        };

    } catch (error) {
        console.error("AI Analysis Error:", error);
        // Fallback for demo if API fails
        return {
            critical: [],
            legal: [],
            ambiguity: [],
            format: []
        };
    }
}