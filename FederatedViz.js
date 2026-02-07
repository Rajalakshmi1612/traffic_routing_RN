const FederatedViz = () => {
    const { Server, Shield, Lock } = window.Icons;
    
    // Create CSS for animations dynamically or use style tag
    React.useEffect(() => {
        const style = document.createElement('style');
        style.innerHTML = `
            @keyframes flowIn {
                0% { transform: translate(0, 0); opacity: 0; }
                10% { opacity: 1; }
                90% { transform: translate(var(--tx), var(--ty)); opacity: 1; }
                100% { transform: translate(var(--tx), var(--ty)); opacity: 0; }
            }
            @keyframes pulse-neon {
                0% { box-shadow: 0 0 5px #00f3ff; }
                50% { box-shadow: 0 0 20px #00f3ff, 0 0 10px #00f3ff; }
                100% { box-shadow: 0 0 5px #00f3ff; }
            }
            .particle {
                position: absolute;
                width: 6px;
                height: 6px;
                background-color: #0aff0a;
                border-radius: 50%;
                opacity: 0;
            }
        `;
        document.head.appendChild(style);
        return () => document.head.removeChild(style);
    }, []);

    return (
        <div className="bg-dark-card border border-gray-800 rounded-xl p-6 relative overflow-hidden h-[400px]">
            <div className="absolute top-4 left-4 z-10">
                <h3 className="text-xl font-bold text-white flex items-center gap-2">
                    <Server className="text-neon-blue" />
                    Federated Learning Architecture
                </h3>
                <p className="text-sm text-gray-400 mt-1">
                    Visualizing secure model aggregation. <span className="text-neon-pink">No raw data shared.</span>
                </p>
            </div>

            {/* Central Node (Global Model) */}
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-20 flex flex-col items-center">
                <div className="w-20 h-20 bg-dark-surface rounded-full border-2 border-neon-blue flex items-center justify-center relative" style={{ animation: 'pulse-neon 3s infinite' }}>
                    <Server className="w-8 h-8 text-white" />
                    <div className="absolute -bottom-8 text-xs font-bold text-neon-blue">Global Model</div>
                </div>
            </div>

            {/* Satellite Nodes (Cities) */}
            {[0, 60, 120, 180, 240, 300].map((angle, i) => {
                const radius = 120;
                const rad = angle * (Math.PI / 180);
                const x = Math.cos(rad) * radius;
                const y = Math.sin(rad) * radius;

                return (
                    <div key={i} className="absolute top-1/2 left-1/2" style={{ marginLeft: x, marginTop: y }}>
                        {/* City Node */}
                        <div className="w-12 h-12 bg-dark-surface rounded-full border border-gray-600 flex items-center justify-center transform -translate-x-1/2 -translate-y-1/2 z-20">
                            <div className="text-[10px] text-gray-400 font-mono">City {i+1}</div>
                        </div>

                        {/* Connection Line */}
                        <div 
                            className="absolute top-0 left-0 h-[1px] bg-gray-800 origin-top-left -z-10"
                            style={{ 
                                width: radius, 
                                transform: `rotate(${angle + 180}deg)`,
                                transformOrigin: '0 0'
                            }}
                        ></div>

                        {/* Particle Animation (Inbound - Updates) */}
                        <div 
                            className="particle bg-neon-green shadow-[0_0_5px_#0aff0a]"
                            style={{
                                animation: `flowIn 3s infinite linear`,
                                animationDelay: `${i * 0.5}s`,
                                '--tx': `${-x}px`,
                                '--ty': `${-y}px`,
                                left: 0,
                                top: 0,
                                transform: 'translate(-50%, -50%)'
                            }}
                        ></div>
                    </div>
                );
            })}

            {/* Explanation Overlay */}
            <div className="absolute bottom-4 right-4 bg-black/60 backdrop-blur rounded p-3 border border-gray-700 max-w-xs text-xs text-gray-300">
                <div className="flex items-center gap-2 mb-2">
                    <div className="w-2 h-2 rounded-full bg-neon-green"></div>
                    <span>Encrypted Model Updates</span>
                </div>
                <div className="flex items-center gap-2">
                    <Lock className="w-3 h-3 text-neon-pink" />
                    <span>Secure Aggregation (FedAvg)</span>
                </div>
            </div>
        </div>
    );
};
