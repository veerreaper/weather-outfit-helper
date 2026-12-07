# Dayform — Weather Outfit Helper

A small, responsive weather app that turns a city forecast into a practical outfit idea. Search a city to see current conditions, switch between Celsius and Fahrenheit, and get clothing suggestions based on temperature, rain, snow, wind, and UV.

## Run locally

Requirements: Node.js 18 or newer and npm.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite. Run `npm test` for the weather and outfit logic tests. Run `npm run build` to create a production bundle in `dist/`.

## Use it

1. Enter a city name and choose **Get my outfit**.
2. Review the current temperature, feels-like reading, wind, precipitation chance, and UV forecast.
3. Switch between °C and °F in the top-right corner. Outfit suggestions use Celsius internally and update to the selected city's conditions.
4. Search another city whenever you like.

Suggestions are general ideas; choose clothing that fits your own comfort and local conditions.

## Weather data and privacy

Dayform uses the Open-Meteo geocoding endpoint to resolve a city and its forecast endpoint to retrieve current/hourly/daily weather fields. The selected city and resulting coordinates are sent directly from your browser to Open-Meteo. Dayform has no login, backend, analytics, or saved search history; the city is kept only in the open page while you use it. Open-Meteo's own terms and privacy practices apply to those requests. See [Open-Meteo Terms](https://open-meteo.com/en/terms).

Weather data are attributed in the app footer and are available under [CC BY 4.0](https://open-meteo.com/en/license). Open-Meteo's free API is limited to non-commercial use under its [terms](https://open-meteo.com/en/terms). Use an appropriately licensed plan if you adapt this project for a commercial service.

## Tech

HTML, CSS, vanilla JavaScript, Vite, Node's built-in test runner, Open-Meteo Geocoding API, and Weather Forecast API. No API key is required for the free non-commercial endpoints.
