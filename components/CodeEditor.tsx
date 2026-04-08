"use client";




import Editor from "@monaco-editor/react";

interface CodeEditorProps {
  language: string;
  code: string;
  onChange: (value: string | undefined) => void;
}

export function CodeEditor({ language, code, onChange }: CodeEditorProps) {
  // Monaco editor expects "cpp" for c++
  const editorLang = language === 'c++' ? 'cpp' : language;

  return (
    <div className="relative w-full h-[500px] rounded-xl overflow-hidden glass-panel border border-white/10 shadow-2xl transition-all duration-300 hover:border-white/20">
      {/* Decorative top bar */}
      <div className="absolute top-0 w-full h-10 bg-black/60 flex items-center px-4 gap-2 z-10 border-b border-white/5 backdrop-blur-md">
        <div className="flex gap-2">
          <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
          <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
          <div className="w-3 h-3 rounded-full bg-purple-500/80"></div>
        </div>
        <span className="ml-4 text-xs font-mono text-white/40 uppercase tracking-widest">{language} Source</span>
      </div>
      
      <div className="pt-10 h-full bg-[#0d0d0d]">
        <Editor
          height="100%"
          language={editorLang}
          theme="vs-dark"
          value={code}
          onChange={onChange}
          loading={<div className="h-full flex items-center justify-center font-mono text-sm text-white/50">Loading Editor...</div>}
          options={{
            minimap: { enabled: false },
            fontSize: 14,
            fontFamily: "var(--font-mono), monospace",
            padding: { top: 16, bottom: 16 },
            scrollBeyondLastLine: false,
            smoothScrolling: true,
            cursorBlinking: "smooth",
            cursorSmoothCaretAnimation: "on",
            formatOnPaste: true,
            scrollbar: {
              verticalScrollbarSize: 8,
              horizontalScrollbarSize: 8
            }
          }}
        />
      </div>
    </div>
  );
}
