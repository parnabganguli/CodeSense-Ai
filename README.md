# 🧠 CodeSense AI
### AI-Powered Code Review Tool for Modern Developers

Built by **Parnab Ganguli**, this project demonstrates a production-ready AI 
integration that reviews your code in real time — detecting bugs, security 
vulnerabilities, performance issues, and providing quality scores instantly.

---

## 🚀 Tech Stack

- **Framework:** Next.js 15+ (App Router)
- **AI Engine:** Groq API (LLaMA 3.3 70B Versatile)
- **Code Editor:** Monaco Editor (VS Code Engine)
- **Styling:** Tailwind CSS (Dark Theme & Glassmorphism UI)
- **Language Support:** Python, JavaScript, TypeScript, Java, C++, Go, Rust
- **Deployment:** Netlify

---

## 🧠 AI Review Logic

The AI is configured as a senior software engineer with 10+ years of experience:

- **Bug Analysis:** Detects logical errors, off-by-one issues, and crashes
- **Security Scanning:** Flags hardcoded secrets, SQL injection, exposed passwords
- **Performance Review:** Identifies O(n²) loops, missing async/await, memory leaks
- **Suggested Improvements:** Provides actionable fixes with examples
- **Quality Scoring:** Rates code from 1–10 with detailed justification
- **Review History:** Saves all past reviews locally with timestamps

---

## 📂 Project Structure

\```
codesense-ai/
├── app/
│   ├── api/review/route.ts   <-- AI logic & Groq API integration
│   ├── page.tsx              <-- Main UI with Monaco Editor
│   └── layout.tsx            <-- Global fonts & metadata
├── components/
│   ├── CodeEditor.tsx        <-- Monaco Editor wrapper
│   ├── ReviewOutput.tsx      <-- AI feedback display
│   ├── LanguageSelector.tsx  <-- Language dropdown
│   └── LoadingSpinner.tsx    <-- Loading animation
├── public/                   <-- Static assets
└── .env.local                <-- API Key (Secured)
\```

---

## 🛠️ How to Run the Project

**Clone the Repo:**
\```bash
git clone https://github.com/parnabganguli/CodeSense-Ai.git
\```

**Install Dependencies:**
\```bash
npm install
\```

**Set Environment Variables:**
Create a `.env.local` file and add your key:
\```
GROQ_API_KEY=your_key_here
\```

**Launch:**
\```bash
npm run dev
\```

---

## 👤 Author Details

- **Author:** Parnab Ganguli
- **Domain:** Machine Learning | Generative AI | Full-Stack Development
- **Project Type:** Professional / Portfolio Project (Developer Tools Focus)
- **Location:** Asansol, West Bengal, India

---

## 🎯 Conclusion

CodeSense AI is a prime example of how Generative AI can be embedded into 
developer workflows to save time, catch critical bugs, and improve code quality 
before production. By combining Monaco Editor with the Groq LLaMA model and a 
clean dark UI, this project demonstrates my ability to build end-to-end AI-powered 
developer tools in 2026.