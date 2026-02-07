const PrivacyPanel = () => {
    const { Lock, Shield, Server } = window.Icons;

    return (
        <div className="bg-dark-card border border-gray-800 rounded-xl p-6">
            <div className="flex items-center gap-3 mb-6">
                <div className="p-3 bg-neon-blue/10 rounded-lg border border-neon-blue/30">
                    <Shield className="w-6 h-6 text-neon-blue" />
                </div>
                <div>
                    <h3 className="text-xl font-bold text-white">Privacy & Security Core</h3>
                    <p className="text-sm text-gray-400">Built on Zero-Trust Principles</p>
                </div>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
                <div className="p-4 rounded-lg bg-dark-surface border border-gray-700 hover:border-neon-blue transition-colors group">
                    <div className="mb-3 text-neon-green group-hover:scale-110 transition-transform origin-left">
                        <Server className="w-8 h-8" />
                    </div>
                    <h4 className="font-bold text-white mb-2">Federated Learning</h4>
                    <p className="text-sm text-gray-400 leading-relaxed">
                        Instead of sending raw video or sensor data to the cloud, AI models are trained locally on edge devices (traffic lights, RSUs). Only weight updates are shared.
                    </p>
                </div>

                <div className="p-4 rounded-lg bg-dark-surface border border-gray-700 hover:border-neon-pink transition-colors group">
                    <div className="mb-3 text-neon-pink group-hover:scale-110 transition-transform origin-left">
                        <Shield className="w-8 h-8" />
                    </div>
                    <h4 className="font-bold text-white mb-2">Differential Privacy</h4>
                    <p className="text-sm text-gray-400 leading-relaxed">
                        Mathematical noise is injected into model updates before they leave the local node. This guarantees that no single vehicle's trajectory can be reverse-engineered.
                    </p>
                </div>

                <div className="p-4 rounded-lg bg-dark-surface border border-gray-700 hover:border-yellow-400 transition-colors group">
                    <div className="mb-3 text-yellow-400 group-hover:scale-110 transition-transform origin-left">
                        <Lock className="w-8 h-8" />
                    </div>
                    <h4 className="font-bold text-white mb-2">Secure Aggregation</h4>
                    <p className="text-sm text-gray-400 leading-relaxed">
                        The central server only sees the summed updates from thousands of nodes. It cannot inspect individual contributions, ensuring cryptographic anonymity.
                    </p>
                </div>
            </div>
        </div>
    );
};
