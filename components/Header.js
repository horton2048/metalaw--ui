function Header({ onSettingsClick }) {
    return (
        <header className="fixed top-0 left-0 w-full p-8 z-50 mix-blend-multiply flex justify-between items-start pointer-events-none" data-name="header" data-file="components/Header.js">
            <h1 className="text-sm tracking-widest uppercase font-medium text-main opacity-80">
                Contract AI
            </h1>
            <button 
                onClick={onSettingsClick} 
                className="pointer-events-auto opacity-50 hover:opacity-100 transition-opacity"
                aria-label="Settings"
            >
                <div className="icon-settings w-5 h-5"></div>
            </button>
        </header>
    );
}