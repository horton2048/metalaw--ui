const { motion, AnimatePresence, useAnimation } = window.Motion;

const TIMING = {
    // Phase 1: Waiting (The "Unknown" duration)
    // Reduced from 60s to 12s to match typical processing time better, 
    // preventing the "stuck at 10%" feeling before the jump.
    fakeProgressDuration: 12000, 
  
    // Phase 2: Reveal (Data Arrived)
    // Increased to 1.2s for a silky smooth completion fill
    finishProgressDuration: 1200, 
    
    // Phase 3: Victory Landing
    victoryHoldTime: 2500, 
};

// Strict caps to prevent over-promising
const MOCK_CAPS = {
    critical: 1,  
    legal: 2,     
    ambiguity: 2,
    format: 2
};

/**
 * Hook to simulate finding risks while waiting for the real API response.
 * Handles "Conservative Mocking" and "Correction" logic.
 */
function useMockScanner(phase, targetCounts, setCorrectionMessage) {
    // Initialize with zeros
    const [counts, setCounts] = React.useState({ critical: 0, legal: 0, ambiguity: 0, format: 0 });

    React.useEffect(() => {
        let timeoutId;
        
        const scheduleNextIncrement = () => {
            // Random interval between 2.5s and 4.5s
            const delay = Math.random() * 2000 + 2500;
            
            timeoutId = setTimeout(() => {
                if (phase !== 'FETCHING') return;

                setCounts(prev => {
                    const keys = ['critical', 'legal', 'ambiguity', 'format'];
                    const randomKey = keys[Math.floor(Math.random() * keys.length)];
                    
                    // Constraint: Check CAP before incrementing
                    if (prev[randomKey] < MOCK_CAPS[randomKey]) {
                        return { ...prev, [randomKey]: prev[randomKey] + 1 };
                    }
                    return prev; // Cap reached, do nothing this turn
                });
                
                scheduleNextIncrement();
            }, delay);
        };

        if (phase === 'FETCHING') {
            scheduleNextIncrement();
        } else if ((phase === 'REVEAL' || phase === 'VICTORY') && targetCounts) {
            // Calibration Logic: Check for Overshoots
            let hasOvershoot = false;
            const keys = ['critical', 'legal', 'ambiguity', 'format'];
            
            keys.forEach(key => {
                if (counts[key] > targetCounts[key]) {
                    hasOvershoot = true;
                }
            });

            if (hasOvershoot && setCorrectionMessage) {
                setCorrectionMessage("Risk cleared after deep analysis...");
            }

            // Snap/Animate to real values
            // Note: Ticker component handles the visual interpolation (count up/down)
            setCounts(targetCounts);
        }

        return () => clearTimeout(timeoutId);
    }, [phase, targetCounts, setCorrectionMessage]);

    return counts;
}

function ProcessingGrid({ isReady, onComplete, targetCounts, texts }) {
    // Phases: 'FETCHING' | 'REVEAL' | 'VICTORY'
    const [phase, setPhase] = React.useState('FETCHING');
    
    // Progress Control
    const progressControls = useAnimation();
    
    // Correction Message State (for Overshoots)
    const [correctionMessage, setCorrectionMessage] = React.useState(null);
    
    // Mock Scanner Hook
    const currentCounts = useMockScanner(phase, targetCounts, setCorrectionMessage);

    const onCompleteRef = React.useRef(onComplete);
    React.useEffect(() => {
        onCompleteRef.current = onComplete;
    }, [onComplete]);

    // Subtitle State
    const [subtitleIndex, setSubtitleIndex] = React.useState(0);
    const subtitles = texts.subtitles;

    // 1. Subtitle Cycling
    React.useEffect(() => {
        if (phase !== 'FETCHING') return;
        const interval = setInterval(() => {
            setSubtitleIndex(prev => (prev + 1) % subtitles.length);
        }, 1500); 
        return () => clearInterval(interval);
    }, [phase, subtitles]);

    // 2. Progress Physics Logic (The "Catch-up" Algorithm)
    React.useEffect(() => {
        // Phase 1: Asymptotic Creep (Simulate Waiting)
        if (phase === 'FETCHING') {
            progressControls.start({
                width: "95%",
                backgroundColor: "#6366F1", // Indigo while loading
                transition: { 
                    duration: 15, 
                    ease: "easeOut" 
                }
            });
        } 
        // Phase 2: Hyper Sprint (Data Arrived)
        else if (phase === 'REVEAL') {
            progressControls.start({
                width: "100%",
                backgroundColor: "#10B981", // Turn Green on completion
                transition: { 
                    duration: 0.5, 
                    ease: "easeInOut" 
                }
            }).then(() => {
                // Phase 3: Completion Buffer
                setTimeout(() => {
                    setPhase('VICTORY');
                }, 200);
            });
        }
    }, [phase, progressControls]);

    // 3. Trigger REVEAL phase (Data Signal)
    React.useEffect(() => {
        if (isReady && targetCounts && phase === 'FETCHING') {
            setPhase('REVEAL');
        }
    }, [isReady, targetCounts, phase]);

    // 4. Handle VICTORY -> Exit
    React.useEffect(() => {
        if (phase === 'VICTORY') {
            const exitTimer = setTimeout(() => {
                if (onCompleteRef.current) {
                    onCompleteRef.current();
                }
            }, TIMING.victoryHoldTime);
            return () => clearTimeout(exitTimer);
        }
    }, [phase]);

    return (
        <div className="w-full h-full flex flex-col items-center justify-center relative bg-paper/90 backdrop-blur-sm" data-name="processing-grid" data-file="components/ProcessingGrid.js">
            
            {/* Progress Line */}
            <div className="fixed top-0 left-0 w-full h-[3px] bg-gray-200 z-50 overflow-hidden">
                <motion.div 
                    className="h-full shadow-[0_0_10px_rgba(99,102,241,0.5)]"
                    initial={{ width: "0%" }}
                    animate={progressControls}
                ></motion.div>
            </div>

            {/* Grid */}
            <div className="grid grid-cols-2 gap-4 md:gap-6 w-full max-w-2xl aspect-square p-6">
                <LoadingCard 
                    label={texts.cards.critical} 
                    value={currentCounts.critical}
                    activeColor="text-red-600"
                    baseColor="red"
                    phase={phase}
                />
                <LoadingCard 
                    label={texts.cards.legal} 
                    value={currentCounts.legal}
                    activeColor="text-orange-600"
                    baseColor="orange"
                    phase={phase}
                />
                <LoadingCard 
                    label={texts.cards.ambiguity} 
                    value={currentCounts.ambiguity}
                    activeColor="text-yellow-600"
                    baseColor="yellow"
                    phase={phase}
                />
                <LoadingCard 
                    label={texts.cards.format} 
                    value={currentCounts.format}
                    activeColor="text-blue-600"
                    baseColor="blue"
                    phase={phase}
                />
            </div>
            
            {/* Subtitles & Correction Messages */}
            <div className="h-12 flex flex-col items-center justify-center mt-8 relative w-full max-w-md overflow-hidden">
                <AnimatePresence mode="wait">
                    {/* Priority 1: Victory Message */}
                    {phase === 'VICTORY' && !correctionMessage && (
                         <motion.p 
                            key="complete"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            className="font-mono text-xs tracking-widest uppercase text-green-600"
                        >
                            {texts.complete}
                        </motion.p>
                    )}

                    {/* Priority 2: Correction Message (Overrides standard messages during Reveal/Victory if set) */}
                    {(phase === 'REVEAL' || phase === 'VICTORY') && correctionMessage && (
                        <motion.p 
                            key="correction"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            className="font-mono text-xs tracking-widest uppercase text-orange-500 font-bold"
                        >
                            {texts.correction}
                        </motion.p>
                    )}

                    {/* Priority 3: Standard Scanning Subtitles */}
                    {phase === 'FETCHING' && (
                        <motion.p 
                            key={subtitles[subtitleIndex]}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            transition={{ duration: 0.3 }}
                            className="font-mono text-xs tracking-widest uppercase text-gray-400 absolute"
                        >
                            {subtitles[subtitleIndex]}
                        </motion.p>
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
}

function LoadingCard({ label, value, activeColor, baseColor, phase }) {
    // Only consider it an "issue" if value > 0 for coloring purposes
    const hasIssues = value > 0;
    
    // Animation controls for the "Pop" effect
    const numberControls = useAnimation();
    const cardControls = useAnimation();
    const prevValue = React.useRef(value);

    // Detect value change (Mock Discovery or Calibration)
    React.useEffect(() => {
        if (value > prevValue.current) {
            // Count UP: "Bad News" Pop (Visual Alarm)
            numberControls.start({
                scale: [1, 1.3, 1],
                transition: { duration: 0.4, type: "spring" }
            });
            cardControls.start({
                backgroundColor: ["rgba(255,255,255,0.4)", "rgba(255,255,255,0.9)", "rgba(255,255,255,0.4)"],
                transition: { duration: 0.3 }
            });
        } else if (value < prevValue.current) {
            // Count DOWN: "Relief" Fade (Correction)
            // Gently fade the number/card to imply a "False Alarm" correction
            cardControls.start({
                backgroundColor: ["rgba(255,255,255,0.4)", "rgba(220,252,231,0.3)", "rgba(255,255,255,0.4)"], // Subtle green tint
                transition: { duration: 0.8 }
            });
        }
        prevValue.current = value;
    }, [value, numberControls, cardControls]);

    // Colors
    const colors = {
        red: { border: "rgba(239, 68, 68, 0.4)", shadow: "rgba(239, 68, 68, 0.25)" },
        orange: { border: "rgba(249, 115, 22, 0.4)", shadow: "rgba(249, 115, 22, 0.25)" },
        yellow: { border: "rgba(234, 179, 8, 0.4)", shadow: "rgba(234, 179, 8, 0.25)" },
        blue: { border: "rgba(59, 130, 246, 0.4)", shadow: "rgba(59, 130, 246, 0.25)" },
    };
    const targetColor = colors[baseColor];

    // Border Logic: Active if finding issues
    let currentBorderColor = "rgba(229, 231, 235, 0.6)"; 
    if (hasIssues) {
        currentBorderColor = targetColor.border;
    }

    return (
        <motion.div 
            layout 
            animate={cardControls}
            className="relative rounded-3xl flex flex-col items-center justify-center overflow-hidden bg-white/40"
            style={{ borderWidth: '2px', borderColor: currentBorderColor }}
            whileHover={{ scale: 1.02 }}
        >
            {/* 1. The Label */}
            <motion.div
                layout
                className={`font-bold uppercase tracking-[0.2em] absolute top-6 z-10 pointer-events-none text-center w-full px-4 text-xs md:text-sm text-gray-400`}
                animate={{
                    color: hasIssues ? "#4b5563" : "#d1d5db" // Darker gray if active
                }}
            >
                {label}
            </motion.div>

            {/* 2. The Number */}
            <div className="flex items-center justify-center h-full w-full pt-6"> 
                <motion.div
                    animate={numberControls}
                    // If counting down to 0 (correction), fade color back to gray
                    className={`font-mono text-6xl md:text-8xl font-light tracking-tighter transition-colors duration-1000 ${hasIssues ? activeColor : 'text-gray-200'}`}
                >
                    <Ticker value={value} />
                </motion.div>
            </div>
        </motion.div>
    );
}

function Ticker({ value }) {
    // Ticker handles smooth interpolation for both UP and DOWN directions
    const digits = value.toString().split('').map(Number);
    return (
        <div className="flex overflow-hidden h-[1em] leading-none">
            <AnimatePresence mode="popLayout">
                {digits.map((digit, index) => (
                    <Digit key={`${index}-${digits.length}`} value={digit} />
                ))}
            </AnimatePresence>
        </div>
    );
}

const Digit = React.forwardRef(({ value }, ref) => {
    return (
        <div ref={ref} className="relative w-[0.6em] h-[1em]">
            <motion.div 
                className="absolute top-0 left-0"
                initial={false}
                animate={{ y: `-${value * 10}%` }}
                transition={{ 
                    type: "spring",
                    stiffness: 100, // Softer spring for corrections
                    damping: 20
                }}
            >
                {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => (
                    <div key={n} className="h-[1em] flex items-center justify-center">
                        {n}
                    </div>
                ))}
            </motion.div>
        </div>
    );
});
