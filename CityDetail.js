const CityDetail = ({ city, onClose }) => {
    if (!city) return null;

    const { 
        Car, Activity, Zap, Shield, Lock, Server, 
        Wind, Signal, Thermometer 
    } = window.Icons;

    return (
        <div className="fixed inset-y-0 right-0 w-full md:w-[500px] bg-dark-card border-l border-gray-800 shadow-2xl z-[1000] overflow-y-auto transform transition-transform duration-300">
            <div className="p-6">
                {/* Header */}
                <div className="flex justify-between items-start mb-6">
                    <div>
                        <h2 className="text-3xl font-bold text-white mb-1 flex items-center gap-2">
                            {city.name}
                            <span className={`px-2 py-0.5 rounded text-xs font-bold border ${
                                city.congestionLevel === 'Low' ? 'border-neon-green text-neon-green' :
                                city.congestionLevel === 'Medium' ? 'border-yellow-400 text-yellow-400' :
                                'border-neon-red text-neon-red'
                            }`}>
                                {city.congestionLevel.toUpperCase()}
                            </span>
                        </h2>
                        <div className="text-sm text-gray-400 flex items-center gap-1">
                            <span className="w-2 h-2 rounded-full bg-neon-blue animate-pulse"></span>
                            Live Traffic Orchestration
                        </div>
                    </div>
                    <button onClick={onClose} className="text-gray-400 hover:text-white">
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
                    </button>
                </div>

                {/* Privacy Badge */}
                <div className="bg-blue-900/20 border border-blue-500/30 rounded-lg p-4 mb-6 flex items-start gap-3">
                    <div className="mt-1 text-neon-blue"><Lock className="w-5 h-5" /></div>
                    <div>
                        <h4 className="text-neon-blue font-bold text-sm mb-1">Privacy-First Architecture</h4>
                        <p className="text-xs text-blue-200/80">
                            Raw traffic data never leaves {city.name}. Only encrypted model updates are shared via Federated Learning.
                        </p>
                    </div>
                </div>

                {/* Key Metrics Grid */}
                <div className="grid grid-cols-2 gap-4 mb-6">
                    <div className="bg-dark-surface p-4 rounded-lg border border-gray-800">
                        <div className="flex items-center gap-2 text-gray-400 mb-2">
                            <Car className="w-4 h-4" />
                            <span className="text-xs">Vehicle Density</span>
                        </div>
                        <div className="text-xl font-bold text-white">{city.vehicleDensity} <span className="text-xs font-normal text-gray-500">veh/km</span></div>
                    </div>
                    <div className="bg-dark-surface p-4 rounded-lg border border-gray-800">
                        <div className="flex items-center gap-2 text-gray-400 mb-2">
                            <Activity className="w-4 h-4" />
                            <span className="text-xs">Avg Speed</span>
                        </div>
                        <div className="text-xl font-bold text-white">{city.avgSpeed} <span className="text-xs font-normal text-gray-500">km/h</span></div>
                    </div>
                    <div className="bg-dark-surface p-4 rounded-lg border border-gray-800">
                        <div className="flex items-center gap-2 text-gray-400 mb-2">
                            <Zap className="w-4 h-4" />
                            <span className="text-xs">Signal Efficiency</span>
                        </div>
                        <div className="text-xl font-bold text-neon-green">{city.signalEfficiency}%</div>
                    </div>
                    <div className="bg-dark-surface p-4 rounded-lg border border-gray-800">
                        <div className="flex items-center gap-2 text-gray-400 mb-2">
                            <Signal className="w-4 h-4" />
                            <span className="text-xs">Smart Score</span>
                        </div>
                        <div className="text-xl font-bold text-neon-pink">{city.smartCityScore}/100</div>
                    </div>
                </div>

                {/* Local Model Status */}
                <div className="mb-6">
                    <h3 className="text-sm font-bold text-gray-400 mb-3 uppercase">AI Model Status</h3>
                    <div className="flex items-center justify-between bg-dark-surface p-3 rounded-lg border border-gray-800">
                        <div className="flex items-center gap-3">
                            <div className="w-2 h-2 rounded-full bg-neon-green"></div>
                            <span className="text-sm text-white">Trained Locally</span>
                        </div>
                        <span className="text-xs text-gray-500 font-mono">v4.2.0</span>
                    </div>
                </div>

                {/* Congestion Reduction */}
                <div className="mb-6">
                    <h3 className="text-sm font-bold text-gray-400 mb-3 uppercase">Optimization Impact</h3>
                    <div className="bg-dark-surface p-4 rounded-lg border border-gray-800 relative overflow-hidden">
                        <div className="absolute top-0 right-0 p-2">
                            <span className="text-xs font-bold text-neon-green px-2 py-1 bg-neon-green/10 rounded">
                                {city.reduction}% Reduction
                            </span>
                        </div>
                        
                        <div className="mt-4 space-y-3">
                            <div>
                                <div className="flex justify-between text-xs mb-1">
                                    <span className="text-gray-400">Before Optimization</span>
                                    <span className="text-gray-300">{city.peakCongestion}% Congestion</span>
                                </div>
                                <div className="w-full bg-gray-700 h-2 rounded-full overflow-hidden">
                                    <div className="bg-neon-red h-full" style={{ width: `${city.peakCongestion}%` }}></div>
                                </div>
                            </div>
                            <div>
                                <div className="flex justify-between text-xs mb-1">
                                    <span className="text-gray-400">After Optimization</span>
                                    <span className="text-gray-300">{(city.peakCongestion * (1 - city.reduction/100)).toFixed(0)}% Congestion</span>
                                </div>
                                <div className="w-full bg-gray-700 h-2 rounded-full overflow-hidden">
                                    <div className="bg-neon-green h-full" style={{ width: `${city.peakCongestion * (1 - city.reduction/100)}%` }}></div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Advanced Features */}
                <div className="mb-6">
                    <h3 className="text-sm font-bold text-gray-400 mb-3 uppercase">Active Features</h3>
                    <div className="space-y-2">
                        {[
                            { name: 'Predictive Forecasting', icon: Wind, status: 'Active' },
                            { name: 'Adaptive Signal Timing', icon: Zap, status: 'Active' },
                            { name: 'Emergency Routing', icon: Shield, status: 'Ready' },
                            { name: 'Weather Adaptation', icon: Thermometer, status: city.weather }
                        ].map((feature, i) => (
                            <div key={i} className="flex items-center justify-between p-2 hover:bg-white/5 rounded transition-colors">
                                <div className="flex items-center gap-3">
                                    <feature.icon className="w-4 h-4 text-neon-blue" />
                                    <span className="text-sm text-gray-300">{feature.name}</span>
                                </div>
                                <span className="text-xs text-gray-500">{feature.status}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};
