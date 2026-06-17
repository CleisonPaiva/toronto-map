# Toronto Explorer 🗺️

Interactive map application exploring real open data from Toronto, built as a hands-on comparison between two of the most widely used JavaScript mapping libraries: **Leaflet** and **OpenLayers**.

![Toronto Explorer Demo](/src/assets/demo.gif)

## About

This project visualizes five real datasets from Toronto on an interactive map:

- **Neighbourhoods** (boroughs) — polygon boundaries
- **Hospitals** — polygon footprints with name popups
- **Subway stations** — point markers with custom icons
- **Schools** — point markers with custom icons
- **Flood-prone zones** (TRCA) — watershed and flood risk areas

The same dataset is rendered twice, once with each library, so the implementations can be directly compared side by side.

## Why two libraries?

Leaflet and OpenLayers solve the same problem with different philosophies. Leaflet favors a simpler API tightly integrated with React (`react-leaflet`), while OpenLayers offers more granular control at the cost of more verbose setup (manual projections, overlays, and refs). Both appear frequently in GIS developer job postings, so this project serves as a practical reference for working with either.

## Features

- Toggle layers on/off independently (PrimeReact checkboxes)
- Click any feature to see a popup with its details
- Tooltips on hover for points (subway stations, schools)
- Custom marker icons (🚇 for subway, 🏫 for schools)
- Choropleth-style styling for polygons (neighbourhoods, hospitals, flood zones)
- Client-side route switching between the Leaflet and OpenLayers views

## Tech Stack

- **React 19** + **TypeScript** + **Vite**
- **React Router** — navigation between map implementations
- **PrimeReact** — UI components (Menubar, Checkbox)
- **Leaflet** + **react-leaflet** — first map implementation
- **OpenLayers** — second map implementation
- **GeoJSON** — data format for all layers

## Data Sources

- Neighbourhoods: [jasonicarter/toronto-geojson](https://github.com/jasonicarter/toronto-geojson)
- Subway stations, schools, hospitals: [OpenStreetMap](https://www.openstreetmap.org/) via `osmnx`
- Flood zones: [TRCA (Toronto and Region Conservation Authority)](https://trca.ca/)

## Running locally

```bash
npm install
npm run dev
```

## Project Structure

```
src/
├── components/
│   ├── MapLeaflet.tsx     # Leaflet implementation
│   └── MapOpenlayer.tsx   # OpenLayers implementation
├── App.tsx                # Navigation and layout
public/
└── data/                  # GeoJSON files for each layer
```

## Roadmap

This is the foundation of a larger project: a **Toronto Infrastructure Risk Dashboard**, which will calculate which critical infrastructure (hospitals, schools, subway stations) falls within flood-risk zones using PostGIS spatial queries, served through an ASP.NET Core API.
