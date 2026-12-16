# CityGlow · 明斯克·城市光标

Static, query-first city map for Chinese international students. First city: Minsk, Belarus.
3097 verified places, Chinese/Russian bilingual, no account, no login, open and use.

Live site: https://alexliu-369.github.io/CityGlow/

## Architecture
- Pure frontend static site (HTML/CSS/JS), no backend, no database, no tracking.
- Basemap: self-hosted PMTiles (OpenStreetMap data, ODbL) rendered with MapLibre GL.
- City data lives in the companion repo: https://github.com/AlexLiu-369/CityGlow-Minsk
  One city, one map: add a city by adding a data repo, reuse this engine.

## Develop
Serve the folder with any static server, e.g. `python3 -m http.server`.
Binary assets (basemap, images) are stored base64-encoded under `assets-b64/`
and decoded by the GitHub Pages workflow at deploy time.

## License
Code: GNU AGPL-3.0 (see LICENSE). Curated place data: CC BY-NC-SA 4.0
(see CityGlow-Minsk). Basemap data: © OpenStreetMap contributors, ODbL.
Brand: "CityGlow / 城市光标" name and badge are reserved; forks must rename.
© 2026 Alex Liu Design. All Rights Reserved (brand assets).
