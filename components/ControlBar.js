function ControlBar({ stance, setStance, context, setContext, texts }) {
    const stanceKeys = ['Client', 'Neutral', 'Provider'];

    return (
        <div className="mx-auto w-full max-w-2xl" data-name="control-bar" data-file="components/ControlBar.js">
            <div className="bg-white/60 backdrop-blur-xl border border-white/50 rounded-full p-2 shadow-[0_8px_30px_rgb(0,0,0,0.04)] flex items-center justify-between gap-4 transition-all duration-300 hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)]">
                
                {/* Left Side: Stance Selector */}
                <div className="flex items-center gap-3 pl-4">
                    <span className="text-xs font-medium text-gray-400 uppercase tracking-wider">{texts.stance}</span>
                    <div className="bg-gray-100/50 p-1 rounded-full flex gap-1 relative">
                        {stanceKeys.map((s) => (
                            <button
                                key={s}
                                onClick={() => setStance(s)}
                                className={`
                                    relative px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-300 z-10
                                    ${stance === s ? 'text-gray-800' : 'text-gray-400 hover:text-gray-600'}
                                `}
                            >
                                {stance === s && (
                                    <div className="absolute inset-0 bg-white rounded-full shadow-sm border border-gray-100 -z-10 transition-all duration-300"></div>
                                )}
                                {texts.stances[s]}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Divider */}
                <div className="w-px h-8 bg-gray-200/50"></div>

                {/* Right Side: Advanced Rules (Context) */}
                <div className="flex-1 pr-2">
                    <input
                        type="text"
                        value={context}
                        onChange={(e) => setContext(e.target.value)}
                        placeholder={texts.contextPlaceholder}
                        className="w-full bg-transparent border-none outline-none text-sm text-gray-700 placeholder-gray-400 px-3 py-2 focus:ring-0 transition-all"
                    />
                </div>
            </div>
        </div>
    );
}
