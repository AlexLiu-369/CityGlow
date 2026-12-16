# CityGlow · 明斯克·城市光标

Static, query-first city map for Chinese international students. First city: Minsk, Belarus.
3097 verified places, Chinese/Russian bilingual, no account, no login, open and use.

- Live site: https://alexliu-369.github.io/CityGlow/
- Author / maintainer: Alex Liu — https://github.com/AlexLiu-369
- Engine repository: https://github.com/AlexLiu-369/CityGlow
- Minsk data repository: https://github.com/AlexLiu-369/CityGlow-Minsk

## Architecture
- Pure frontend static site (HTML/CSS/JS), no backend, no database, no tracking.
- Basemap: self-hosted PMTiles (OpenStreetMap data, ODbL) rendered with MapLibre GL.
  The archive is stored base64-encoded in eight parts under `assets/pmtiles-00.txt`
  … `assets/pmtiles-07.txt` and reassembled in the browser by `index.html`;
  any plain static host (including GitHub Pages) can serve it as-is.
- Place data for Minsk is maintained in the companion CityGlow-Minsk repository.
  One city, one map: add a city by adding a data repository and reusing this engine.

## Develop
Serve the folder with any static server, e.g. `python3 -m http.server`, then open
`index.html`. No build step is required.

## License
Code: GNU AGPL-3.0 (see LICENSE). Curated place data: CC BY-NC-SA 4.0
(see CityGlow-Minsk). Basemap data: © OpenStreetMap contributors, ODbL.
Brand: "CityGlow / 城市光标 / Минск·Светоград" name and badge are reserved
(see TRADEMARK.md); forks must rename.
© 2026 Alex Liu Design. All Rights Reserved (brand assets).
