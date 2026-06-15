import 'leaflet/dist/leaflet.css';
import { MapContainer, TileLayer, GeoJSON } from 'react-leaflet';
import { useState, useEffect } from 'react'
import L from 'leaflet';
import "primereact/resources/themes/lara-light-cyan/theme.css";
import { Checkbox } from 'primereact/checkbox';

export function MapLeaflet() {

    const [boroughs, setBoroughs] = useState(null);
    const [hospitals, setHospitals] = useState(null);
    const [subways, setSubways] = useState(null);
    const [schools, setSchools] = useState(null);
    const [floodZones, setFloodZones] = useState(null);

    const [showBoroughs, setShowBoroughs] = useState(true);
    const [showHospitals, setShowHospitals] = useState(true);
    const [showSubways, setShowSubways] = useState(true);
    const [showSchools, setShowSchools] = useState(true);
    const [showFloodZones, setShowFloodZones] = useState(true);

    // ===== Bairros =====

    useEffect(() => {
        fetch('/data/toronto_boroughs.geojson')
            .then(response => response.json())
            .then(data => setBoroughs(data));
    }, []);

    const getBoroughStyle = (feature: any) => {
        return {
            color: "blue",
            weight: 1,
            fillColor: "cyan",
            fillOpacity: 0.1
        };
    }

    const onEachBorough = (feature: any, layer: any) => {
        layer.bindPopup(feature.properties.AREA_NAME);
    };

    // ===== Hospitais =====

    useEffect(() => {
        fetch('/data/toronto_hospitals.geojson')
            .then(response => response.json())
            .then(data => setHospitals(data));
    }, []);

    const getHospitalStyle = (feature: any) => {
        return {
            color: "red",
            weight: 1,
            fillColor: "red",
            fillOpacity: 0.5
        };
    }

    const onEachHospital = (feature: any, layer: any) => {
        const name = feature.properties.name || "Sem nome";

        layer.bindPopup(`<b>${name}</b>`);
        layer.bindTooltip(name, { permanent: false, direction: 'top' });
    };

    // ===== Metrô =====

    useEffect(() => {
        fetch('/data/toronto_subway.geojson')
            .then(response => response.json())
            .then(data => setSubways(data));
    }, []);

    /*const pointToLayerSubway = (feature: any, latlng: any) => {
        return L.circleMarker(latlng, {
            radius: 5,
            fillColor: "yellow",
            color: "red",
            weight: 1,
            fillOpacity: 0.8
        });
    }*/
    const pointToLayerSubway = (feature: any, latlng: any) => {
        return L.marker(latlng, {
            icon: L.divIcon({
                html: '🚇',
                className: '',
                iconSize: [20, 20],
                iconAnchor: [10, 10]
            })
        });
    }

    const onEachSubway = (feature: any, layer: any) => {
        const name = feature.properties.name || "Sem nome";
        const wikipedia = feature.properties.wikipedia || "Sem linha";

        layer.bindPopup(`
            <b>${name}</b><br/>
            Wikipedia: ${wikipedia}
        `);

        layer.bindTooltip(name, { permanent: false, direction: 'top' });
    }

    // ===== Escolas =====

    useEffect(() => {
        fetch('/data/toronto_schools.geojson')
            .then(response => response.json())
            .then(data => setSchools(data));
    }, []);

    /*const pointToLayerSchool = (feature: any, latlng: any) => {
        return L.circleMarker(latlng, {
            radius: 5,
            fillColor: "gray",
            color: "darkgreen",
            weight: 1,
            fillOpacity: 0.8
        });
    }*/
    const pointToLayerSchool = (feature: any, latlng: any) => {
        return L.marker(latlng, {
            icon: L.divIcon({
                html: '🏫',
                className: '',
                iconSize: [20, 20],
                iconAnchor: [10, 10]
            })
        });
    }

    const onEachSchool = (feature: any, layer: any) => {
        const name = feature.properties.name || "Sem nome";
        const website = feature.properties.website || "Sem website";

        layer.bindPopup(`
            <b>${name}</b><br/>
            Website: ${website}
        `);

        layer.bindTooltip(name, { permanent: false, direction: 'top' });
    }

    // ===== Zonas de Inundação =====

    useEffect(() => {
        fetch('/data/toronto_flood_zones.geojson')
            .then(response => response.json())
            .then(data => setFloodZones(data));
    }, []);

    const getFloodZoneStyle = (feature: any) => {
        return {
            color: "blue",
            weight: 1,
            fillColor: "lightblue",
            fillOpacity: 0.5
        };
    }

    const onEachFloodZone = (feature: any, layer: any) => {
        const watershed = feature.properties.watershed || "Sem nome";

        layer.bindPopup(`<b>${watershed}</b>`);
        layer.bindTooltip(watershed, { permanent: false, direction: 'top' });
    };

    return (
        <>
            {/* Painel de controle de camadas */}
            <div style={{
                position: "absolute",
                top: 60,
                right: 10,
                zIndex: 1000,
                background: "white",
                padding: "12px 16px",
                borderRadius: "8px",
                boxShadow: "0 2px 6px rgba(0,0,0,0.3)",
                display: "flex",
                flexDirection: "column",
                gap: "8px"
            }}>
                <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                    <Checkbox
                        checked={showBoroughs}
                        onChange={(e) => setShowBoroughs(e.checked ?? false)}
                    />
                    <label>Boroughs</label>
                </div>

                <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                    <Checkbox
                        checked={showHospitals}
                        onChange={(e) => setShowHospitals(e.checked ?? false)}
                    />
                    <label>Hospitals</label>
                </div>

                <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                    <Checkbox
                        checked={showSubways}
                        onChange={(e) => setShowSubways(e.checked ?? false)}
                    />
                    <label>Subways</label>
                </div>

                <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                    <Checkbox
                        checked={showSchools}
                        onChange={(e) => setShowSchools(e.checked ?? false)}
                    />
                    <label>Schools</label>
                </div>

                <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                    <Checkbox
                        checked={showFloodZones}
                        onChange={(e) => setShowFloodZones(e.checked ?? false)}
                    />
                    <label>Flood Zones</label>
                </div>
            </div>

            {/* Mapa */}
            <MapContainer key="leaflet-map" center={[43.718371, -79.3528644]} zoom={12} style={{ height: "100vh", width: "100%" }}>
                <TileLayer
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                    attribution='&copy; OpenStreetMap contributors'
                />

                {showBoroughs && boroughs && <GeoJSON data={boroughs} style={getBoroughStyle} onEachFeature={onEachBorough} />}

                {showHospitals && hospitals && <GeoJSON data={hospitals} style={getHospitalStyle} onEachFeature={onEachHospital} />}

                {showSubways && subways && <GeoJSON data={subways} pointToLayer={pointToLayerSubway} onEachFeature={onEachSubway} />}

                {showSchools && schools && <GeoJSON data={schools} pointToLayer={pointToLayerSchool} onEachFeature={onEachSchool} />}

                {showFloodZones && floodZones && <GeoJSON data={floodZones} style={getFloodZoneStyle} onEachFeature={onEachFloodZone} />}
            </MapContainer>
        </>
    );

    {/*  LayersControl permite alternar a visibilidade das camadas */ }
    {/* <LayersControl position="topright">
                <LayersControl.Overlay name="Bairros" checked>
                    {showBoroughs && boroughs && <GeoJSON data={boroughs} style={getBoroughStyle} onEachFeature={onEachBorough} />}
                </LayersControl.Overlay>

                <LayersControl.Overlay name="Hospitais" checked>
                    {showHospitals && hospitals && <GeoJSON data={hospitals} style={getHospitalStyle} onEachFeature={onEachHospital} />}
                </LayersControl.Overlay>

                <LayersControl.Overlay name="Metrô" checked>
                    {showSubways && subways && <GeoJSON data={subways} pointToLayer={pointToLayerSubway} onEachFeature={onEachSubway} />}
                </LayersControl.Overlay>

                <LayersControl.Overlay name="Escolas" checked>
                    {showSchools && schools && <GeoJSON data={schools} pointToLayer={pointToLayerSchool} onEachFeature={onEachSchool} />}
                </LayersControl.Overlay>
            </LayersControl>*/}
}


