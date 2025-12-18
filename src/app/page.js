"use client";

import { useState, useEffect } from "react";
import { ArrowRightLeft, Copy, Check, Sparkles, RefreshCw } from "lucide-react";

export default function Home() {
  const [inputText, setInputText] = useState("");
  const [translatedText, setTranslatedText] = useState("");
  const [sourceLang, setSourceLang] = useState("en");
  const [targetLang, setTargetLang] = useState("es");
  const [isLoading, setIsLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  
  // List of common languages supported by LibreTranslate
  const languages = [
    { code: "en", name: "English" },
    { code: "es", name: "Spanish" },
    { code: "fr", name: "French" },
    { code: "de", name: "German" },
    { code: "it", name: "Italian" },
    { code: "pt", name: "Portuguese" },
    { code: "ru", name: "Russian" },
    { code: "ja", name: "Japanese" },
    { code: "zh-CN", name: "Chinese" }, // Changed to zh-CN for better compatibility
    { code: "hi", name: "Hindi" },
    { code: "ar", name: "Arabic" },
    { code: "ko", name: "Korean" },
    { code: "tr", name: "Turkish" },
    { code: "ml", name: "malayalam" }
  ];

  // Debounce translation trigger
  useEffect(() => {
    const timer = setTimeout(() => {
      if (inputText) {
        handleTranslate();
      }
    }, 800); // Wait 800ms after typing stops

    return () => clearTimeout(timer);
  }, [inputText, sourceLang, targetLang]);

  // ... existing imports

// Inside your Home component...
  const handleTranslate = async () => {
    if (!inputText) return;
    setIsLoading(true);

    try {
      // FIX: Call our own internal API route instead of the external URL
      const res = await fetch("/api/translate", {
        method: "POST",
        body: JSON.stringify({
          q: inputText,
          source: sourceLang,
          target: targetLang,
        }),
        headers: { "Content-Type": "application/json" },
      });

      const data = await res.json();
      
      if (data.translatedText) {
        setTranslatedText(data.translatedText);
      } else if (data.error) {
        setTranslatedText(`Error: ${data.error}`);
      } else {
        setTranslatedText("Error: Failed to translate.");
      }
    } catch (error) {
      console.error(error);
      setTranslatedText("Connection failed. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

// ... rest of the component

  const swapLanguages = () => {
    setSourceLang(targetLang);
    setTargetLang(sourceLang);
    setInputText(translatedText);
    setTranslatedText(inputText);
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(translatedText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-4 bg-gradient-to-br from-gray-900 via-slate-900 to-black relative overflow-hidden">
      
      {/* Background Decor for Pro Look */}
      <div className="absolute top-[-10%] left-[-10%] w-64 h-64 bg-blue-600 rounded-full mix-blend-multiply filter blur-[100px] opacity-40 animate-pulse-slow"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-64 h-64 bg-purple-600 rounded-full mix-blend-multiply filter blur-[100px] opacity-40 animate-pulse-slow"></div>

      {/* Main Container */}
      <div className="z-10 w-full max-w-3xl animate-fade-in">
        
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-400 mb-2 flex items-center justify-center gap-2">
            <Sparkles className="w-8 h-8 text-blue-400" /> Linguist
          </h1>
          <p className="text-gray-400 text-sm">Free Unlimited Neural Translation</p>
        </div>

        {/* Translation Card */}
        <div className="bg-glass backdrop-blur-xl border border-glassBorder rounded-3xl shadow-2xl overflow-hidden animate-slide-up">
          
          {/* Controls Bar */}
          <div className="flex flex-col md:flex-row items-center justify-between p-4 border-b border-glassBorder bg-black/20 gap-4">
            
            <select 
              value={sourceLang}
              onChange={(e) => setSourceLang(e.target.value)}
              className="bg-transparent text-gray-200 font-medium py-2 px-4 rounded-lg hover:bg-white/5 focus:outline-none focus:ring-2 focus:ring-blue-500 w-full md:w-auto transition-all"
            >
              {languages.map((lang) => (
                <option key={lang.code} value={lang.code} className="bg-gray-900">
                  {lang.name}
                </option>
              ))}
            </select>

            <button 
              onClick={swapLanguages}
              className="p-2 rounded-full hover:bg-white/10 transition-transform hover:rotate-180 active:scale-90"
              title="Swap Languages"
            >
              <ArrowRightLeft className="w-5 h-5 text-blue-400" />
            </button>

            <select 
              value={targetLang}
              onChange={(e) => setTargetLang(e.target.value)}
              className="bg-transparent text-blue-400 font-medium py-2 px-4 rounded-lg hover:bg-white/5 focus:outline-none focus:ring-2 focus:ring-blue-500 w-full md:w-auto transition-all"
            >
              {languages.map((lang) => (
                <option key={lang.code} value={lang.code} className="bg-gray-900">
                  {lang.name}
                </option>
              ))}
            </select>
          </div>

          {/* Input/Output Area */}
          <div className="flex flex-col md:flex-row h-[60vh] md:h-96">
            
            {/* Input Section */}
            <div className="flex-1 p-6 border-b md:border-b-0 md:border-r border-glassBorder relative group">
              <textarea
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder="Enter text here..."
                className="w-full h-full bg-transparent resize-none focus:outline-none text-lg text-gray-100 placeholder-gray-500"
                spellCheck="false"
              />
              {inputText && (
                <button 
                  onClick={() => setInputText("")}
                  className="absolute bottom-4 right-4 text-xs text-gray-500 hover:text-white transition-colors"
                >
                  Clear
                </button>
              )}
            </div>

            {/* Output Section */}
            <div className="flex-1 p-6 relative bg-black/10">
              {isLoading ? (
                <div className="flex items-center justify-center h-full">
                  <RefreshCw className="w-8 h-8 text-blue-500 animate-spin" />
                </div>
              ) : (
                <textarea
                  readOnly
                  value={translatedText}
                  placeholder="Translation appears here..."
                  className="w-full h-full bg-transparent resize-none focus:outline-none text-lg text-blue-100 placeholder-gray-600"
                />
              )}
              
              {/* Action Buttons */}
              <div className="absolute bottom-4 right-4 flex gap-2">
                 <button
                  onClick={copyToClipboard}
                  disabled={!translatedText}
                  className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-gray-300 transition-all active:scale-95 disabled:opacity-50"
                  title="Copy Translation"
                >
                  {copied ? <Check className="w-5 h-5 text-green-400" /> : <Copy className="w-5 h-5" />}
                </button>
              </div>
            </div>

          </div>
        </div>
        
        {/* Footer */}
        <div className="mt-6 text-center">
            <button 
                onClick={handleTranslate}
                className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-full shadow-lg shadow-blue-600/30 transition-all active:scale-95 md:hidden w-full"
            >
                Translate Now
            </button>
        </div>

      </div>
    </main>
  );
}