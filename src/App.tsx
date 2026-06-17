import { Menubar } from 'primereact/menubar';
import "primereact/resources/themes/lara-light-cyan/theme.css";
import 'primeicons/primeicons.css';
import { Routes, Route, useNavigate, useLocation } from 'react-router-dom';
import { MapLeaflet } from './components/MapLeaflet';
import { MapOpenlayer } from './components/MapOpenlayer';

export default function App() {
    const navigate = useNavigate();
    const location = useLocation();

    const items = [
        {
            label: 'Leaflet',
            icon: 'pi pi-map',
            command: () => navigate('/leaflet')
        },
        {
            label: 'OpenLayers',
            icon: 'pi pi-map',
            command: () => navigate('/openlayers')
        }
    ];

    const start = <b style={{ fontSize: '18px', marginRight: '16px' }}>🗺️ Toronto Explorer</b>;

    return (
        <>
            <div style={{ position: "absolute", top: 0, left: 0, zIndex: 2000, width: "100%" }}>
                <Menubar model={items} start={start} />
            </div>

            <div style={{ paddingTop: '50px', height: '100vh' }}>
                {/* Sempre renderiza os dois, só esconde um */}
                <div style={{ display: location.pathname === '/openlayers' ? 'none' : 'block', height: '100%' }}>
                    <MapLeaflet />
                </div>
                <div style={{ display: location.pathname === '/openlayers' ? 'block' : 'none', height: '100%' }}>
                    <MapOpenlayer />
                </div>
            </div>
            {/*<div style={{ paddingTop: '50px', height: '100vh' }}>
                <Routes>
                    <Route path="/leaflet" element={<MapLeaflet key="leaflet" />} />
                    <Route path="/openlayers" element={<MapOpenlayer key="openlayers" />} />
                    <Route path="/" element={<MapLeaflet key="leaflet-home" />} />
                </Routes>
            </div> */}
        </>
    );
}
