const Analytics = () => {
    const chartRef = React.useRef(null);
    const chartInstance = React.useRef(null);
    const { Activity } = window.Icons;

    React.useEffect(() => {
        if (!chartRef.current) return;

        // Cleanup previous instance
        if (chartInstance.current) {
            chartInstance.current.destroy();
        }

        const ctx = chartRef.current.getContext('2d');
        
        // Gradient
        const gradient1 = ctx.createLinearGradient(0, 0, 0, 400);
        gradient1.addColorStop(0, 'rgba(0, 243, 255, 0.5)');
        gradient1.addColorStop(1, 'rgba(0, 243, 255, 0)');

        const gradient2 = ctx.createLinearGradient(0, 0, 0, 400);
        gradient2.addColorStop(0, 'rgba(255, 0, 85, 0.5)');
        gradient2.addColorStop(1, 'rgba(255, 0, 85, 0)');

        chartInstance.current = new Chart(ctx, {
            type: 'line',
            data: {
                labels: ['00:00', '04:00', '08:00', '12:00', '16:00', '20:00', '23:59'],
                datasets: [
                    {
                        label: 'With Federated Learning',
                        data: [20, 15, 45, 55, 60, 50, 30],
                        borderColor: '#00f3ff',
                        backgroundColor: gradient1,
                        borderWidth: 2,
                        tension: 0.4,
                        fill: true
                    },
                    {
                        label: 'Traditional Control',
                        data: [25, 20, 85, 75, 95, 80, 40],
                        borderColor: '#ff0055',
                        backgroundColor: gradient2,
                        borderWidth: 2,
                        tension: 0.4,
                        fill: true,
                        borderDash: [5, 5]
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        labels: { color: '#9ca3af' }
                    }
                },
                scales: {
                    y: {
                        grid: { color: '#374151' },
                        ticks: { color: '#9ca3af' },
                        title: { display: true, text: 'Congestion Index', color: '#6b7280' }
                    },
                    x: {
                        grid: { color: '#374151' },
                        ticks: { color: '#9ca3af' }
                    }
                }
            }
        });

        return () => {
            if (chartInstance.current) {
                chartInstance.current.destroy();
            }
        };
    }, []);

    return (
        <div className="bg-dark-card border border-gray-800 rounded-xl p-6 h-[400px] flex flex-col">
            <div className="mb-4 flex justify-between items-center">
                <div>
                    <h3 className="text-xl font-bold text-white flex items-center gap-2">
                        <Activity className="text-neon-pink" />
                        Congestion Reduction Analytics
                    </h3>
                    <p className="text-sm text-gray-400">Comparing traditional traffic control vs. Federated Orchestration</p>
                </div>
                <div className="text-right">
                    <div className="text-3xl font-bold text-neon-green">45%</div>
                    <div className="text-xs text-gray-400 uppercase tracking-wide">Reduction Achieved</div>
                </div>
            </div>
            <div className="flex-1 relative w-full min-h-0">
                <canvas ref={chartRef}></canvas>
            </div>
        </div>
    );
};
