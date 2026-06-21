# Weather Dashboard

A vanilla JavaScript weather dashboard that looks up current weather for any city using the free [Open-Meteo](https://open-meteo.com/) API — no API key required.

## Features

- City search with geocoding
- Current temperature, "feels like", humidity, and wind speed
- Clean responsive card UI
- Error handling for unknown cities / network issues

## Usage

Just open `index.html` in a browser — no build step or server needed.

```bash
# e.g. with Python's built-in server
python -m http.server 8000
# then visit http://localhost:8000
```

## How it works

1. `app.js` geocodes the entered city name via Open-Meteo's geocoding API to get latitude/longitude.
2. It then requests current weather conditions from Open-Meteo's forecast API for those coordinates.
3. Results are rendered into the card, with weather codes mapped to human-readable descriptions.

## Tech

- HTML5 / CSS3
- Vanilla JavaScript (Fetch API, `async`/`await`)
- No frameworks, no build tools
