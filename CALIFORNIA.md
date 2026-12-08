# OSIRIS California extension

Open `/california/index.html` in the deployed Next.js app. The original global OSIRIS remains at `/`. No API keys required for the California feeds. Caltrans district 7 defaults to Los Angeles/Ventura; all 12 districts are selectable. USGS earthquakes (all magnitudes in 24 hours), CHP KML (availability depends on provider), Caltrans cameras and scheduled closures, NASA EONET wildfire events and NWS California alerts are served by `/api/california?kind=quakes|chp|cameras|closures|fires|alerts&district=7`. Traffic speeds, CAL FIRE and local emergency alerts are official outbound links, not native feeds. Error/stale states are shown. Run `node --test tests/california-feeds.test.mjs` and `npm run build`. Add the deployed URL to Android Chrome home screen. Public information only, not a dispatch or emergency warning service.

## Map views (v2)

Street and tactical dark use OpenFreeMap. Satellite/aerial uses NASA GIBS Blue Marble overview and USGS National Map NAIP aerial detail in the continental US. 3D uses MapLibre with Mapzen/AWS Terrarium elevation data: real terrain relief, not photorealistic 3D buildings. Basemap imagery is historical, not live. No map API key is required. Map mode is saved locally; switching preserves feed data and selected layers. If WebGL or a map provider is unavailable the lists and official links remain usable. The standalone Vercel deployment points Global OSIRIS at the original public site.

## GPS (v3)

GPS is OFF by default, requires explicit activation and HTTPS browser permission. GPS ON watches device location in the foreground and draws a blue marker and an accuracy radius. Follow mode pauses on user map navigation; Center on me resumes it. GPS OFF removes the marker, discards the current fix and cancels the watch. Leaving the page or hiding it turns GPS off. Coordinates are not stored or sent to the dashboard API; third-party map providers receive normal tile requests for the viewed area. No background tracking. Accuracy varies by phone and environment.
