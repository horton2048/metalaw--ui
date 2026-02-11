function ApiKeyModal({ currentKey, onSave, onClose, texts, actionTexts }) {
    const [key, setKey] = React.useState(currentKey);

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/20 backdrop-blur-sm p-4 fade-in">
            <div className="bg-white rounded-lg shadow-xl p-8 max-w-md w-full">
                <h3 className="font-serif text-xl mb-4 text-main">{texts.title}</h3>
                <div className="bg-green-50 border border-green-200 rounded p-4 mb-6">
                    <div className="flex items-center gap-2 mb-1">
                        <div className="icon-sparkles text-green-600 w-4 h-4"></div>
                        <span className="text-sm font-medium text-green-800">{texts.aiActive}</span>
                    </div>
                    <p className="text-xs text-green-700">
                        {texts.aiDesc}
                    </p>
                </div>

                <p className="text-sm text-gray-500 mb-2">
                    {texts.apiKeyLabel}
                </p>
                
                <input
                    type="password"
                    value={key}
                    onChange={(e) => setKey(e.target.value)}
                    placeholder="sk-..."
                    className="w-full border border-gray-200 rounded px-4 py-3 text-sm focus:outline-none focus:border-accent mb-6"
                />
                
                <div className="flex justify-end gap-3">
                    <button 
                        onClick={onClose}
                        className="px-4 py-2 text-sm text-gray-500 hover:text-main transition-colors"
                    >
                        {actionTexts.cancel}
                    </button>
                    <button 
                        onClick={() => onSave(key)}
                        className="px-6 py-2 text-sm bg-black text-white rounded hover:bg-gray-800 transition-colors"
                    >
                        {actionTexts.save}
                    </button>
                </div>
            </div>
        </div>
    );
}
