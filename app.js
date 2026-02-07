const App = () => {
    const [selectedCity, setSelectedCity] = React.useState(null);
    const [cities, setCities] = React.useState([]);

    React.useEffect(() => {
        // Load data
        if (window.CITY_DATA) {
            setCities(window.CITY_DATA);
        }
    }, []);

    const { Globe, Signal } = window.Icons;

    return (
        <div className="min-h-screen bg-dark-bg text-gray-200 pb-12">
            {/* Navbar */}
            <nav className="border-b border-gray-800 bg-black/50 backdrop-blur-lg sticky top-0 z-50">
                <div className="container mx-auto px-6 h-16 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded bg-gradient-to-br from-neon-blue to-blue-600 flex items-center justify-center shadow-[0_0_15px_rgba(0,243,255,0.3)]">
                            <Globe className="text-white w-5 h-5" />
                        </div>
                        <h1 className="text-xl font-bold tracking-tight text-white">
                            Privacy-First <span className="text-neon-blue">Traffic Orchestrator</span>
                        </h1>
                    </div>
                    <div className="flex items-center gap-6">
                        <div className="hidden md:flex items-center gap-2 text-sm text-gray-400">
                            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                            System Operational
                        </div>
                        <button className="px-4 py-2 bg-neon-blue/10 hover:bg-neon-blue/20 text-neon-blue border border-neon-blue/50 rounded-lg text-sm font-medium transition-all">
                            Connect Node
                        </button>
                    </div>
                </div>
            </nav>

            <main className="container mx-auto px-6 py-8 space-y-8">
                
                {/* Hero Section / Map */}
                <section>
                    <div className="flex justify-between items-end mb-4">
                        <div>
                            <h2 className="text-2xl font-bold text-white mb-1">Global Traffic Dashboard</h2>
                            <p className="text-gray-400">Real-time congestion monitoring across {cities.length} smart cities.</p>
                        </div>
                        <div className="text-right hidden md:block">
                            <div className="text-sm text-gray-500">Global Optimization Score</div>
                            <div className="text-2xl font-mono text-neon-green">94.2%</div>
                        </div>
                    </div>
                    
                    <TrafficMap 
                        cities={cities} 
                        selectedCity={selectedCity} 
                        onCitySelect={setSelectedCity} 
                    />
                </section>

                {/* Info Grid */}
                <section className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    <FederatedViz />
                    <Analytics />
                </section>

                {/* Privacy Panel */}
                <section>
                    <PrivacyPanel />
                </section>

                {/* V2X Context */}
                <section className="bg-gradient-to-r from-dark-card to-dark-surface border border-gray-800 rounded-xl p-8 relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-32 bg-neon-blue/5 rounded-full blur-3xl -mr-16 -mt-16 pointer-events-none"></div>
                    <div className="relative z-10">
                        <h3 className="text-2xl font-bold text-white mb-4">Future-Ready V2X Infrastructure</h3>
                        <div className="grid md:grid-cols-2 gap-8">
                            <div>
                                <h4 className="font-bold text-neon-blue mb-2 flex items-center gap-2">
                                    <Signal className="w-4 h-4" /> V2I (Vehicle-to-Infrastructure)
                                </h4>
                                <p className="text-sm text-gray-400">
                                    Traffic lights and RSUs broadcast signal timing and hazard warnings directly to connected vehicles, optimizing flow without central tracking.
                                </p>
                            </div>
                            <div>
                                <h4 className="font-bold text-neon-pink mb-2 flex items-center gap-2">
                                    <Globe className="w-4 h-4" /> V2V (Vehicle-to-Vehicle)
                                </h4>
                                <p className="text-sm text-gray-400">
                                    Designed for future autonomous fleets to coordinate lane changes and platooning locally, reducing phantom traffic jams.
                                </p>
                            </div>
                        </div>
                        <div className="mt-6 p-3 bg-white/5 rounded border border-white/10 inline-block">
                            <span className="text-xs font-mono text-neon-green">
                                &gt; COMPATIBLE WITH SAE J2735 / C-V2X STANDARDS
                            </span>
                        </div>
                    </div>
                </section>

                {/* Final Message */}
                <div className="text-center py-12 border-t border-gray-800">
                    <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
                        “This platform demonstrates how <span className="text-white font-bold">federated learning</span> can reduce traffic congestion globally by <span className="text-neon-green font-bold">45%</span> while preserving individual mobility privacy.”
                    </p>
                </div>
            </main>

            {/* City Detail Overlay */}
            {selectedCity && (
                <CityDetail 
                    city={selectedCity} 
                    onClose={() => setSelectedCity(null)} 
                />
            )}
        </div>
    );
};

// Render
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
