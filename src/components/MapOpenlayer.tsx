import 'ol/ol.css'; // estilos padrão do OpenLayers (controles de zoom, attribution, etc.)
import { useEffect, useRef, useState } from 'react';
import Map from 'ol/Map';
import View from 'ol/View';
import TileLayer from 'ol/layer/Tile';
import OSM from 'ol/source/OSM';
import { fromLonLat } from 'ol/proj';
import VectorLayer from 'ol/layer/Vector';
import VectorSource from 'ol/source/Vector';
import GeoJSON from 'ol/format/GeoJSON';
import Overlay from 'ol/Overlay';
import { Style, Circle, Fill, Stroke, Text } from 'ol/style';
import { Checkbox } from 'primereact/checkbox';


export function MapOpenlayer() {

    const [showBoroughs, setShowBoroughs] = useState(true);
    const [showSubways, setShowSubways] = useState(true);
    const [showHospitals, setShowHospitals] = useState(true);
    const [showSchools, setShowSchools] = useState(true);
    const [showFloodZones, setShowFloodZones] = useState(true);

    // Referência para o elemento HTML onde o mapa será renderizado
    const mapRef = useRef<HTMLDivElement>(null);

    // Referência para o elemento HTML do popup (mostrado ao clicar numa feature)
    const popupRef = useRef<HTMLDivElement>(null);


    // Referências para as layers, para poder mostrar/esconder com os checkboxes
    const boroughsLayerRef = useRef<VectorLayer | null>(null);
    const subwayLayerRef = useRef<VectorLayer | null>(null);
    const hospitalsLayerRef = useRef<VectorLayer | null>(null);
    const schoolLayerRef = useRef<VectorLayer | null>(null);
    const floodZoneLayerRef = useRef<VectorLayer | null>(null);


    useEffect(() => {

        //  — Estilo para pontos (metrô) — um círculo amarelo com borda vermelha
        const pointStyleSubway = new Style({
            text: new Text({
                text: '🚇',
                font: '12px serif',
                offsetY: -10
            })
        });
        /* const pointStyleSubway = new Style({
             image: new Circle({
                 radius: 5,
                 fill: new Fill({ color: 'yellow' }),
                 stroke: new Stroke({ color: 'red', width: 1 })
             })
         });*/

        //  — Cria a layer de metrô (pontos) a partir do GeoJSON, usando o estilo definido
        const subwayLayer = new VectorLayer({
            source: new VectorSource({
                url: '/data/toronto_subway.geojson',
                format: new GeoJSON({
                    featureProjection: 'EPSG:3857',
                    dataProjection: 'EPSG:4326'
                })
            }),
            style: pointStyleSubway
        });
        subwayLayerRef.current = subwayLayer;

        //  — Estilo para pontos (escolas) — um círculo cinza com borda verde
        /*const pointStyleSchool = new Style({
            image: new Circle({
                radius: 5,
                fill: new Fill({ color: 'gray' }),
                stroke: new Stroke({ color: 'darkgreen', width: 1 })
            })
        });*/
        const pointStyleSchool = new Style({
            text: new Text({
                text: '🏫',
                font: '12px serif',
                offsetY: -10
            })
        });

        //  — Cria a layer de escolas (pontos) a partir do GeoJSON, usando o estilo definido
        const schoolLayer = new VectorLayer({
            source: new VectorSource({
                url: '/data/toronto_schools.geojson',
                format: new GeoJSON({
                    featureProjection: 'EPSG:3857',
                    dataProjection: 'EPSG:4326'
                })
            }),
            style: pointStyleSchool
        });
        schoolLayerRef.current = schoolLayer;

        //  — Cria a layer de hospitais  a partir do GeoJSON, usando o mesmo estilo
        const hospitalsLayer = new VectorLayer({
            source: new VectorSource({
                url: '/data/toronto_hospitals.geojson',
                format: new GeoJSON({
                    featureProjection: 'EPSG:3857',
                    dataProjection: 'EPSG:4326'
                })
            }),
            style: new Style({
                stroke: new Stroke({ color: 'red', width: 1 }), // cor/espessura da borda
                fill: new Fill({ color: 'rgba(241, 141, 101, 0.1)' }) // cor de preenchimento
            })
        });
        hospitalsLayerRef.current = hospitalsLayer;

        //  — Cria a layer de zonas de inundação a partir do GeoJSON, usando um estilo de preenchimento azul claro
        const floodZoneLayer = new VectorLayer({
            source: new VectorSource({
                url: '/data/toronto_flood_zones.geojson',
                format: new GeoJSON({
                    featureProjection: 'EPSG:3857',
                    dataProjection: 'EPSG:4326'
                })
            }),
            style: new Style({
                stroke: new Stroke({ color: 'blue', width: 1 }), // cor/espessura da borda
                fill: new Fill({ color: 'rgba(1, 171, 238, 0.1)' }) // cor de preenchimento
            })
        });
        floodZoneLayerRef.current = floodZoneLayer;


        //  — Cria a layer de bairros (polígonos) a partir do GeoJSON
        const boroughsLayer = new VectorLayer({
            source: new VectorSource({
                url: '/data/toronto_boroughs.geojson',
                format: new GeoJSON({
                    featureProjection: 'EPSG:3857', // projeção usada pelo mapa (metros)
                    dataProjection: 'EPSG:4326'     // projeção dos dados do GeoJSON (lat/lon)
                })
            }),
            style: new Style({
                stroke: new Stroke({ color: 'blue', width: 1 }), // cor/espessura da borda
                fill: new Fill({ color: 'rgba(0, 255, 255, 0.1)' }) // cor de preenchimento
            })
        });
        boroughsLayerRef.current = boroughsLayer;

        //  — Cria o mapa, com o tile base (OSM) e a layer de bairros
        const map = new Map({
            target: mapRef.current!,
            layers: [
                new TileLayer({ source: new OSM() }), // mapa base (ruas)
                boroughsLayer,                        // camada de bairros
                subwayLayer,                          // camada de metrô
                hospitalsLayer,                       // camada de hospitais
                schoolLayer,                          // camada de escolas
                floodZoneLayer                         // camada de zonas de enchente
            ],
            view: new View({
                center: fromLonLat([-79.35286442, 43.718371]), // centro: Toronto (lon, lat)
                zoom: 12
            })
        });

        //  — Cria o Overlay (popup) e anexa ao mapa
        const popupOverlay = new Overlay({
            element: popupRef.current!,   // elemento HTML que será posicionado
            positioning: 'bottom-center', // o popup fica acima do ponto clicado
            offset: [0, -10]               // pequeno deslocamento para não cobrir o clique
        });
        map.addOverlay(popupOverlay);

        //  — Listener de clique: detecta a feature clicada e mostra o popup
        map.on('click', (event) => {
            const feature = map.forEachFeatureAtPixel(event.pixel, (f) => f);

            if (feature) {
                // get() lê uma propriedade do GeoJSON (AREA_NAME = nome do bairro)
                const name = feature.get('AREA_NAME') || feature.get('name') || 'Sem nome';

                popupRef.current!.innerHTML = `${name}`;
                popupRef.current!.style.display = "block";
                popupOverlay.setPosition(event.coordinate); // posiciona no ponto clicado
            } else {
                // clicou fora de qualquer feature — esconde o popup
                popupRef.current!.style.display = "none";
                popupOverlay.setPosition(undefined);
            }
        });

        // Cleanup: remove o mapa quando o componente desmonta (evita memory leak)
        return () => map.setTarget(undefined);
    }, []);

    useEffect(() => {
        boroughsLayerRef.current?.setVisible(showBoroughs);
        subwayLayerRef.current?.setVisible(showSubways);
        hospitalsLayerRef.current?.setVisible(showHospitals);
        schoolLayerRef.current?.setVisible(showSchools);
        floodZoneLayerRef.current?.setVisible(showFloodZones);
    }, [showBoroughs, showSubways, showHospitals, showSchools, showFloodZones]);

    return (
        <>
            {/* Container do mapa */}
            <div ref={mapRef} style={{ height: "100vh", width: "100%" }} />

            {/* Popup — fica escondido até o clique numa feature */}
            <div ref={popupRef} style={{
                position: "absolute",
                background: "white",
                padding: "8px 12px",
                borderRadius: "4px",
                boxShadow: "0 2px 6px rgba(0,0,0,0.3)",
                display: "none"
            }}></div>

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
        </>
    );
}
