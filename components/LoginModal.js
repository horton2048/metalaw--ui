function LoginModal({ onClose, texts }) {
    const [email, setEmail] = React.useState('');
    const [password, setPassword] = React.useState('');
    const [isLoading, setIsLoading] = React.useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        setIsLoading(true);
        // Simulate login
        setTimeout(() => {
            setIsLoading(false);
            onClose();
            alert("Login simulation successful!");
        }, 1500);
    };

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/40 backdrop-blur-sm p-4 fade-in">
            <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-sm w-full relative overflow-hidden">
                {/* Close Button */}
                <button 
                    onClick={onClose}
                    className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors"
                >
                    <div className="icon-x w-5 h-5"></div>
                </button>

                <div className="text-center mb-8">
                    <div className="w-12 h-12 bg-black rounded-full flex items-center justify-center mx-auto mb-4 text-white">
                        <div className="icon-user w-6 h-6"></div>
                    </div>
                    <h3 className="font-serif text-2xl text-gray-900">{texts.title}</h3>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <input
                            type="text"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder={texts.email}
                            className="w-full bg-gray-50 border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-black/5 focus:border-black transition-all"
                            required
                        />
                    </div>
                    <div>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder={texts.password}
                            className="w-full bg-gray-50 border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-black/5 focus:border-black transition-all"
                            required
                        />
                    </div>
                    
                    <button 
                        type="submit"
                        disabled={isLoading}
                        className="w-full bg-black text-white rounded-lg py-3 font-medium text-sm hover:bg-gray-800 transition-all flex items-center justify-center gap-2"
                    >
                        {isLoading && <div className="icon-loader animate-spin w-4 h-4"></div>}
                        {texts.submit}
                    </button>
                </form>

                <div className="mt-6 flex items-center justify-between text-xs text-gray-500">
                    <button className="hover:text-black">{texts.forgot}</button>
                    <button className="hover:text-black font-medium">{texts.signup}</button>
                </div>
            </div>
        </div>
    );
}