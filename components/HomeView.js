function HomeView({ onFileSelect, selectedFile, onStartReview, stance, setStance, context, setContext, texts }) {
    return (
        <div className="min-h-screen flex flex-col items-center justify-center p-6 relative overflow-hidden" data-name="home-view" data-file="components/HomeView.js">
            
            {/* Ambient Background Elements */}
            <div className="absolute top-[-20%] left-[-10%] w-[50vw] h-[50vw] bg-orange-100/30 rounded-full blur-[120px] pointer-events-none"></div>
            <div className="absolute bottom-[-10%] right-[-5%] w-[40vw] h-[40vw] bg-blue-50/40 rounded-full blur-[100px] pointer-events-none"></div>

            <div className="w-full max-w-[800px] flex flex-col gap-12 z-10 fade-in">
                
                {/* 1. Hero Upload Zone */}
                <UploadZone selectedFile={selectedFile} onFileSelect={onFileSelect} texts={texts.upload} />

                {/* 2. Floating Control Bar */}
                <ControlBar 
                    stance={stance} 
                    setStance={setStance} 
                    context={context} 
                    setContext={setContext} 
                    texts={texts.control}
                />

                {/* 3. Main Action Button */}
                <div className="flex justify-center">
                    <button 
                        onClick={onStartReview}
                        disabled={!selectedFile}
                        className={`
                            px-10 py-4 rounded-xl text-white font-medium text-lg tracking-wide shadow-xl 
                            transition-all duration-500 transform
                            ${selectedFile 
                                ? 'bg-[#1a1a1a] hover:shadow-2xl hover:-translate-y-1 cursor-pointer' 
                                : 'bg-gray-300 shadow-none cursor-not-allowed opacity-50'}
                        `}
                    >
                        {texts.action.start}
                    </button>
                </div>

            </div>
        </div>
    );
}
