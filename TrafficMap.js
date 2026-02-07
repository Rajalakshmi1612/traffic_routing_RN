const TrafficMap = ({ cities, selectedCity, onCitySelect }) => {
    const mapRef = React.useRef(null);
    const mapInstanceRef = React.useRef(null);
    const markersRef = React.useRef({});

    React.useEffect(() => {
        if (!mapRef.current) return;

        // Initialize Map
        if (!mapInstanceRef.current) {
            mapInstanceRef.current = L.map(mapRef.current).setView([20, 0], 2);

            // Dark Matter Tile Layer (CartoDB)
            L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}.png', {
                attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>',
                subdomains: 'abcd',
                maxZoom: 19
            }).addTo(mapInstanceRef.current);
        }

        const map = mapInstanceRef.current;

        // Update Markers
        cities.forEach(city => {
            const color = window.getCongestionColor(city.congestionScore);
            
            // Create custom icon
            const customIcon = L.divIcon({
                className: 'custom-div-icon',
                html: `<div style="
                    background-color: ${color};
                    width: 12px;
                    height: 12px;
                    border-radius: 50%;
                    box-shadow: 0 0 10px ${color}, 0 0 20px ${color};
                    border: 2px solid white;
                "></div>`,
                iconSize: [20, 20],
                iconAnchor: [10, 10]
            });

            if (markersRef.current[city.id]) {
                // Update existing marker
                markersRef.current[city.id].setIcon(customIcon);
            } else {
                // Create new marker
                const marker = L.marker(city.coordinates, { icon: customIcon })
                    .addTo(map)
                    .bindPopup(`<b>${city.name}</b><br>Congestion: ${city.congestionScore}%`)
                    .on('click', () => onCitySelect(city));
                
                markersRef.current[city.id] = marker;
            }
        });

        // Fly to selected city
        if (selectedCity) {
            map.flyTo(selectedCity.coordinates, 10, {
                animate: true,
                duration: 1.5
            });
            markersRef.current[selectedCity.id].openPopup();
        } else {
            map.flyTo([20, 0], 2, {
                animate: true,
                duration: 1.5
            });
            map.closePopup();
        }

    }, [cities, selectedCity]);

    return (
        <div className="relative w-full h-[500px] rounded-xl overflow-hidden border border-gray-800 shadow-2xl">
            <div ref={mapRef} className="w-full h-full z-0"></div>
            
            {/* Overlay Legend */}
            <div className="absolute bottom-4 left-4 z-[400] bg-black/80 backdrop-blur-md p-4 rounded-lg border border-gray-700">
                <h3 className="text-xs font-bold text-gray-400 mb-2 uppercase tracking-wider">Congestion Levels</h3>
                <div className="flex items-center gap-2 mb-1">
                    <div className="w-3 h-3 rounded-full bg-neon-green shadow-[0_0_5px_#0aff0a]"></div>
                    <span className="text-xs text-gray-300">Low (&lt;50%)</span>
                </div>
                <div className="flex items-center gap-2 mb-1">
                    <div className="w-3 h-3 rounded-full bg-yellow-400 shadow-[0_0_5px_#fbbf24]"></div>
                    <span className="text-xs text-gray-300">Medium (50-75%)</span>
                </div>
                <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-neon-red shadow-[0_0_5px_#ff0055]"></div>
                    <span className="text-xs text-gray-300">High (&gt;75%)</span>
                </div>
            </div>
        </div>
    );
};
