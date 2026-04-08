import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const { code, language } = await req.json();

    if (!code || !language) {
      return NextResponse.json({ error: 'Code and language are required' }, { status: 400 });
    }

    if (!process.env.GROQ_API_KEY) {
      return NextResponse.json({ error: 'Groq API key is not configured' }, { status: 500 });
    }

    const prompt = `You are a senior software engineer with 10+ years of experience. Review the following ${language} code and provide a detailed analysis in this exact format:

🐛 BUG ANALYSIS:
[List all bugs found or say "No bugs found"]

⚡ PERFORMANCE ISSUES:
[List performance problems or "No issues found"]

🔒 SECURITY VULNERABILITIES:
[List security issues or "No vulnerabilities found"]

✅ SUGGESTED IMPROVEMENTS:
[List specific improvements with examples]

📊 CODE QUALITY SCORE: [X/10]

💡 EXPLANATION:
[Brief explanation of what this code does]

Code to review:
${code}`;

    const response = await fetch(
      "https://api.groq.com/openai/v1/chat/completions",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${process.env.GROQ_API_KEY}`
        },
        body: JSON.stringify({
          model: "llama-3.3-70b-versatile",
          messages: [{ role: "user", content: prompt }],
          max_tokens: 1000
        })
      }
    );

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.error?.message || "Failed to fetch from Groq API");
    }

    const text = data.choices?.[0]?.message?.content;
    
    if (!text) {
      throw new Error("No text generated from Groq API");
    }

    // Helper to extract sections
    const extractSection = (header: string, nextHeader?: string) => {
      // Escape for regex
      const escapedHeader = header.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      
      let regexStr = `${escapedHeader}[\\s\\S]*?(?=\\n(?:🐛|⚡|🔒|✅|📊|💡) |$)`;
      if (nextHeader) {
         regexStr = `${escapedHeader}([\\s\\S]*?)(?=${nextHeader.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}|$)`;
      }
      
      const regex = new RegExp(regexStr, 'i');
      const match = text.match(regex);
      
      if (match) {
        // Find the text after the header
        const contentStr = match[0].substring(header.length).trim();
        return contentStr;
      }
      return "";
    };

    const bugs = extractSection("🐛 BUG ANALYSIS:");
    const performance = extractSection("⚡ PERFORMANCE ISSUES:");
    const security = extractSection("🔒 SECURITY VULNERABILITIES:");
    const improvements = extractSection("✅ SUGGESTED IMPROVEMENTS:");
    
    // Score needs special extraction
    const scoreMatch = text.match(/📊 CODE QUALITY SCORE:\s*\[?(.*?\/10)\]?/i);
    const score = scoreMatch ? scoreMatch[1] : "N/A";
    
    const explanation = extractSection("💡 EXPLANATION:");

    return NextResponse.json({
      bugs: bugs || "No bugs found.",
      performance: performance || "No issues found.",
      security: security || "No vulnerabilities found.",
      improvements: improvements || "No suggestions provided.",
      score,
      explanation: explanation || "No explanation provided.",
      raw: text
    });

  } catch (error: any) {
    console.error('Error generating AI review:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to review code' },
      { status: 500 }
    );
  }
}
