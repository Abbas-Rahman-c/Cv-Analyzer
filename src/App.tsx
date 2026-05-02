import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Upload, FileText, Loader2, Sparkles, AlertCircle, ShieldCheck } from "lucide-react";
import { analyzeCV, type CVAnalysis } from "./lib/gemini";
import { ResultsDisplay } from "./components/ResultsDisplay";
import { cn } from "./lib/utils";

export default function App() {
  const [file, setFile] = useState<File | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<CVAnalysis | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [dragActive, setDragActive] = useState(false);

  const handleFileAction = async (uploadedFile: File) => {
    if (uploadedFile.type !== "application/pdf") {
      setError("Please upload a PDF file.");
      return;
    }
    
    setError(null);
    setFile(uploadedFile);
    setIsAnalyzing(true);

    try {
      const reader = new FileReader();
      reader.readAsDataURL(uploadedFile);
      reader.onload = async () => {
        const base64Data = (reader.result as string).split(",")[1];
        const result = await analyzeCV(base64Data);
        setAnalysisResult(result);
        setIsAnalyzing(false);
      };
    } catch (err: any) {
      console.error(err);
      setError("Failed to analyze. Please try again with a different file.");
      setIsAnalyzing(false);
    }
  };

  const onDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setDragActive(false);
    const uploadedFile = e.dataTransfer.files[0];
    if (uploadedFile) handleFileAction(uploadedFile);
  }, []);

  const onDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setDragActive(true);
  };

  const onDragLeave = () => setDragActive(false);

  const onFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const uploadedFile = e.target.files?.[0];
    if (uploadedFile) handleFileAction(uploadedFile);
  };

  return (
    <div className="min-h-screen selection:bg-brand-emerald/30">
      {/* Dynamic Background */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-brand-emerald/10 blur-[120px] rounded-full animate-pulse" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[30%] h-[30%] bg-blue-500/10 blur-[100px] rounded-full delay-700 animate-pulse" />
      </div>

      <main className="relative z-10 pt-8 pb-16">
        <AnimatePresence mode="wait">
          {!analysisResult && (
            <motion.div
              key="upload-view"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="max-w-4xl mx-auto px-6 text-center pt-24"
            >
              {/* Logo / Title */}
              <div className="space-y-4 mb-16">
                <motion.div
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.5 }}
                  className="w-16 h-16 bg-brand-emerald/10 border border-brand-emerald/20 rounded-2xl flex items-center justify-center mx-auto mb-6"
                >
                  <Sparkles className="w-8 h-8 text-brand-emerald" />
                </motion.div>
                <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-white">
                  Unlock Your <span className="text-brand-emerald emerald-glow">Career Potential</span>
                </h1>
                <p className="text-slate-400 text-xl max-w-2xl mx-auto leading-relaxed">
                  InsightCV uses advanced AI to decode your experience, score your readiness, and map your path to the perfect role.
                </p>
              </div>

              {/* Upload Zone */}
              <div className="relative group max-w-xl mx-auto">
                <div className="absolute -inset-1 bg-gradient-to-r from-brand-emerald/50 to-blue-500/50 rounded-[2rem] blur opacity-25 group-hover:opacity-40 transition duration-1000 group-hover:duration-200" />
                
                <div 
                  onDragOver={onDragOver}
                  onDragLeave={onDragLeave}
                  onDrop={onDrop}
                  className={cn(
                    "relative flex flex-col items-center justify-center py-20 px-12 glass-card border-dashed border-2 cursor-pointer transition-all",
                    dragActive ? "border-brand-emerald bg-brand-emerald/5 scale-[1.02]" : "border-white/10 group-hover:border-white/20",
                    isAnalyzing && "pointer-events-none opacity-50"
                  )}
                  onClick={() => !isAnalyzing && document.getElementById("file-upload")?.click()}
                >
                  <input
                    id="file-upload"
                    type="file"
                    className="hidden"
                    accept=".pdf"
                    onChange={onFileChange}
                  />

                  {isAnalyzing ? (
                    <div className="space-y-6">
                      <div className="relative">
                        <Loader2 className="w-16 h-16 text-brand-emerald animate-spin mx-auto" />
                        <motion.div 
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ repeat: Infinity, duration: 1, repeatType: "reverse" }}
                          className="absolute inset-0 flex items-center justify-center"
                        >
                          <FileText className="w-6 h-6 text-brand-emerald/50" />
                        </motion.div>
                      </div>
                      <div className="space-y-2">
                        <h3 className="text-xl font-semibold text-white">Decoding CV...</h3>
                        <p className="text-slate-500 text-sm animate-pulse italic">Gemini is extracting professional insights</p>
                      </div>
                    </div>
                  ) : (
                    <>
                      <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                        <Upload className={cn("w-8 h-8", dragActive ? "text-brand-emerald" : "text-slate-400")} />
                      </div>
                      <div className="space-y-2">
                        <p className="text-lg font-medium text-slate-200">
                          {dragActive ? "Release to Analyze" : "Drop your CV here or click to browse"}
                        </p>
                        <p className="text-sm text-slate-500">PDF Files only • Fast AI Processing</p>
                      </div>
                    </>
                  )}
                </div>
              </div>

              {error && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-6 flex items-center justify-center gap-2 text-red-400 text-sm bg-red-400/10 py-3 px-4 rounded-xl border border-red-400/20 max-w-sm mx-auto"
                >
                  <AlertCircle className="w-4 h-4" />
                  {error}
                </motion.div>
              )}

              {/* Trust Section */}
              <div className="mt-20 flex items-center justify-center gap-12 text-slate-500">
                <div className="flex items-center gap-2 grayscale brightness-50 hover:grayscale-0 hover:brightness-100 transition-all cursor-default">
                  <ShieldCheck className="w-5 h-5" />
                  <span className="text-xs font-bold uppercase tracking-widest">Privacy Secured</span>
                </div>
                <div className="flex items-center gap-2 grayscale brightness-50 hover:grayscale-0 hover:brightness-100 transition-all cursor-default">
                  <Sparkles className="w-5 h-5" />
                  <span className="text-xs font-bold uppercase tracking-widest">Gemini 1.5 Powered</span>
                </div>
              </div>
            </motion.div>
          )}

          {analysisResult && (
            <ResultsDisplay 
              key="results-view"
              data={analysisResult} 
              onReset={() => {
                setAnalysisResult(null);
                setFile(null);
              }} 
            />
          )}
        </AnimatePresence>
      </main>

      {/* Footer Branding */}
      <footer className="fixed bottom-6 w-full text-center pointer-events-none opacity-40">
        <p className="font-mono text-[10px] tracking-[0.3em] uppercase text-slate-600">
          InsightCV // Professional Grade Intelligence
        </p>
      </footer>
    </div>
  );
}
