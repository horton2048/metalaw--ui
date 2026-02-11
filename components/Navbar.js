function Navbar({ showBack, onBack, language, setLanguage, onLoginClick, texts }) {
    return (
        <nav className="fixed top-0 left-0 w-full z-50 pointer-events-none p-6 md:p-8 flex justify-between items-start transition-colors duration-300" data-name="navbar" data-file="components/Navbar.js">
            
            {/* Left Side: Logo & Back Button Container */}
            <div className="flex flex-col gap-6 pointer-events-auto">
                {/* 1. Product Logo */}
                <div className={`flex items-center gap-3 transition-opacity duration-500 ${showBack ? 'opacity-40' : 'opacity-100'}`}>
                    <img 
                        src="https://app.trickle.so/storage/public/images/usr_19e8985aa0000001/a09949e7-5995-423e-ae43-0a821096472c.png" 
                        alt="MetaLaw Logo" 
                        className="w-8 h-8 object-contain rounded-lg"
                    />
                    <h1 className="text-sm tracking-[0.1em] font-bold text-main">
                        {texts.brand}
                    </h1>
                </div>

                {/* 2. Back Button (Ghost Button Style) */}
                <div className={`transition-all duration-500 origin-top-left ${showBack ? 'opacity-100 translate-y-0 h-auto' : 'opacity-0 -translate-y-4 h-0 pointer-events-none'}`}>
                    <button 
                        onClick={onBack}
                        className="group flex items-center gap-3 px-4 py-2 rounded-full border border-gray-200 bg-white/50 backdrop-blur-sm hover:bg-white hover:border-gray-300 hover:shadow-sm transition-all duration-300"
                    >
                        <div className="icon-arrow-left w-4 h-4 text-gray-500 group-hover:text-main transition-colors"></div>
                        <span className="text-xs font-medium tracking-wide text-gray-600 group-hover:text-main uppercase">{texts.action.back}</span>
                    </button>
                </div>
            </div>

            {/* Right Side: Controls */}
            <div className="pointer-events-auto flex items-center gap-6">
                {/* Language Toggle */}
                <button 
                    onClick={() => setLanguage(language === 'EN' ? 'CN' : 'EN')}
                    className="text-xs font-medium tracking-wider text-gray-400 hover:text-main transition-colors font-mono"
                >
                    <span className={language === 'EN' ? 'text-main' : ''}>EN</span>
                    <span className="mx-2 opacity-30">/</span>
                    <span className={language === 'CN' ? 'text-main' : ''}>中</span>
                </button>

                {/* User Profile */}
                <button 
                    onClick={onLoginClick}
                    className="w-10 h-10 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors flex items-center justify-center group"
                    aria-label="Login"
                >
                    <div className="icon-user w-5 h-5 text-gray-500 group-hover:text-black transition-colors"></div>
                </button>
            </div>
        </nav>
    );
}
