// Important: DO NOT remove this `ErrorBoundary` component.
class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('ErrorBoundary caught an error:', error, errorInfo.componentStack);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-gray-900 mb-4">Something went wrong</h1>
            <p className="text-gray-600 mb-4">We're sorry, but something unexpected happened.</p>
            <button
              onClick={() => window.location.reload()}
              className="px-4 py-2 bg-black text-white rounded hover:bg-gray-800"
            >
              Reload Page
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

function App() {
  // State Machine: 'home' | 'loading' | 'result'
  const [view, setView] = React.useState('home');
  const [apiKey, setApiKey] = React.useState('');
  const [showKeyModal, setShowKeyModal] = React.useState(false);
  const [showLoginModal, setShowLoginModal] = React.useState(false);
  const [language, setLanguage] = React.useState('EN');
  
  // Translation Helper
  const t = window.TRANSLATIONS[language] || window.TRANSLATIONS['EN'];

  // Data States
  const [selectedFile, setSelectedFile] = React.useState(null);
  const [stance, setStance] = React.useState('Neutral');
  const [context, setContext] = React.useState('');
  
  // Analysis Data
  const [analysisResults, setAnalysisResults] = React.useState(null);
  const [viewerData, setViewerData] = React.useState(null); // Data for DocumentViewer (Optional preview)
  const [counts, setCounts] = React.useState(null);
  const [isAnalysisComplete, setIsAnalysisComplete] = React.useState(false);

  // Handlers
  const handleFileSelect = (file) => {
      setSelectedFile(file);
  };

  const handleLoginClick = () => {
      setShowLoginModal(true);
  };

  const handleStartReview = async () => {
    if (!selectedFile) return;

    try {
      // 1. Transition to LOADING
      setView('loading');
      setIsAnalysisComplete(false);
      setCounts(null);
      setViewerData(null);

      // 2. Parse File (Mammoth) - using window.parseDocxToText from docxHandler.js
      const text = await window.parseDocxToText(selectedFile);
      
      // 3. AI Analysis
      const result = await analyzeContract(text, apiKey);
      
      // 4. Update Data
      setAnalysisResults(result);
      setCounts({
          critical: result.critical?.length || 0,
          legal: result.legal?.length || 0,
          ambiguity: result.ambiguity?.length || 0,
          format: result.format?.length || 0
      });

      // 5. Prepare Viewer Data (Optional, for internal use if needed later)
      // This part constructs the data needed if we were to show the doc preview again
      const paragraphs = text.split(/\n+/).filter(p => p.trim().length > 0);
      setViewerData({
          title: selectedFile.name,
          paragraphs: paragraphs,
          meta: {
              ref: "REF-" + Math.floor(Math.random() * 10000),
              version: "Auto-Detected",
              parties: {
                  company: "Unknown Party",
                  provider: "Unknown Party"
              }
          },
          comments: [] // Initialize with empty array to prevent access errors
      });
      
      // 6. Signal that analysis is done (Green bar will fill)
      setIsAnalysisComplete(true);

    } catch (error) {
      console.error("Processing failed:", error);
      alert("Failed to process document. Please try a valid .docx file.");
      setView('home');
    }
  };

  // The Bridge: Transition from Loading -> Result
  // This is passed to ProcessingGrid.js and called when animation finishes
  const handleAnimationComplete = React.useCallback(() => {
      console.log("Animation complete, switching to result view");
      setView('result');
  }, []);

  const handleExportClick = () => {
     if (analysisResults && selectedFile) {
         const newName = selectedFile.name.replace(".docx", "") + "_Reviewed.docx";
         // Use window.generateAnnotatedDocx from docxHandler.js
         if (window.generateAnnotatedDocx) {
             window.generateAnnotatedDocx(selectedFile, analysisResults, newName);
         } else {
             alert("Export module not loaded. Please reload.");
         }
     } else {
         alert("No analysis results or original file to export.");
     }
  };

  const handleBackToHome = () => {
      setView('home');
      setSelectedFile(null);
      setAnalysisResults(null);
      setCounts(null);
      setViewerData(null);
      setIsAnalysisComplete(false);
  };

  try {
    return (
      <div className="min-h-screen relative font-sans text-main bg-paper" data-name="app" data-file="app.js">
        
        {/* Navigation - Always present, changes mode based on view */}
        <Navbar 
            showBack={view === 'result'} 
            onBack={handleBackToHome}
            language={language}
            setLanguage={setLanguage}
            onLoginClick={handleLoginClick}
            texts={t}
        />
        
        {/* Settings Trigger (Hidden in Result View to reduce clutter, or kept minimal) */}
        {view !== 'result' && (
            <div className="fixed top-8 left-8 z-40">
                <button 
                    onClick={() => setShowKeyModal(true)} 
                    className="opacity-20 hover:opacity-100 transition-opacity fixed bottom-4 left-4"
                    aria-label={t.action.settings}
                >
                    <div className="icon-settings w-4 h-4"></div>
                </button>
            </div>
        )}

        {/* API Key Modal */}
        {showKeyModal && (
            <ApiKeyModal 
                currentKey={apiKey} 
                onSave={(key) => { setApiKey(key); setShowKeyModal(false); }} 
                onClose={() => setShowKeyModal(false)}
                texts={t.settings}
                actionTexts={t.action}
            />
        )}

        {/* Login Modal */}
        {showLoginModal && (
            <LoginModal 
                onClose={() => setShowLoginModal(false)}
                texts={t.login}
            />
        )}

        {/* View: Home */}
        {view === 'home' && (
            <HomeView 
                selectedFile={selectedFile}
                onFileSelect={handleFileSelect}
                onStartReview={handleStartReview}
                stance={stance}
                setStance={setStance}
                context={context}
                setContext={setContext}
                texts={t}
            />
        )}

        {/* View: Loading (Overlay) */}
        {view === 'loading' && (
             <div className="fixed inset-0 z-50 bg-paper flex items-center justify-center">
                <ProcessingGrid 
                    isReady={isAnalysisComplete} 
                    onComplete={handleAnimationComplete} 
                    targetCounts={counts}
                    texts={t.processing}
                />
            </div>
        )}

        {/* View: Result */}
        {view === 'result' && (
            <ResultPage 
                results={analysisResults}
                onExport={handleExportClick}
                viewerData={viewerData}
                status="REVIEW"
                texts={t.result}
                actionTexts={t.action}
            />
        )}
      </div>
    );
  } catch (error) {
    console.error('App component error:', error);
    return null;
  }
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <ErrorBoundary>
    <App />
  </ErrorBoundary>
);