# CityGlow · 明斯克·城市光标 · Минск·Светоград

![Designed by Alex Liu](docs/banners/designed-by-alex-liu.svg)

**明斯克城市光标，跃动留学生活。**

Static, query-first city map for Chinese international students.
First city: Minsk, Belarus — **3,097 verified places**, Chinese/Russian
bilingual, no account, no login, open and use.

为在白俄罗斯的中国留学生而作的静态地图查询工具：不注册、不登录、
开箱即用。首站明斯克，收录 **3,097 条经过校验的地点**，中俄双语，
包括地理信息在内全部精翻。

- 🌐 Live site / 在线使用: https://cityglow-minsk.pages.dev
- 👤 Author / maintainer · 作者: Alex Liu — https://github.com/AlexLiu-369
- 🗺️ Engine repository · 引擎仓: https://github.com/AlexLiu-369/CityGlow

## Why CityGlow · 为什么做它

Newcomers in a foreign city face an information wall: where to eat,
where to live, how to get around, where to handle paperwork.
CityGlow tears that wall down with curated, verified, bilingual place
data — students are travellers too, and Chinese and Belarusian places
belong on the same map.

初到异国，信息墙无处不在：吃什么、住哪里、怎么出行、去哪办事。
城市光标以精选、校验、双语的地点数据拆除这堵墙：学习之外，
生活亦可精彩纷呈，中国地点与白俄罗斯地点同在一张地图上，
一键直达，便捷查阅。

Principles · 原则:

- **Query-first** — browsing is the core function; navigation is an
  external jump (Yandex / Google Maps), not built in.
  以查询为先，浏览是核心功能；导航外跳，不内置。
- **Verified, never guessed** — unverified details stay blank.
  拆除信息墙：核实才写，未核实留空，绝不猜测。
- **No funnel** — no accounts, no ads, no paid ranking.
  不引流：无账号、无广告、无付费排名。
- **Free to use, noncommercial licence** — the hosted page is free for
  everyone; code is PolyForm Noncommercial 1.0.0, curated data is
  CC BY-NC-ND 4.0. Place-data corrections are taken in Issues.
  免费使用，非商业许可：页面人人免费；代码为 PolyForm 非商业许可，
  汇编数据为 CC BY-NC-ND 4.0，地点数据纠错在本仓 Issues 受理。

## Features · 功能

- 🗂️ **8 categories / 56 subcategories** — 餐饮 · 住宿 · 交通 · 游览 ·
  购物 · 娱乐 · 学校 · 办事，plus a **精选 (featured, 670)** switch
  that stacks with any category.
- 🔍 **Bilingual search** — Chinese and Russian names, aliases and
  metro station numbers.
- 🃏 **Postcard detail cards** — every place is a city postcard and a
  verified information credential: names, recommendation, practical
  info, address, transport, introduction and verification sources.
  41 murals carry real photographs with credits.
- 🚇 **Metro layer** — all 36 Minsk metro stations, line colours and
  station numbers, Chinese/Russian labels.
- 🌗 **Day / night themes**, Chinese/Russian interface and map labels
  switching together, map + atlas (图鉴) browsing modes.
- 📱 **Responsive** — desktop, tablet and phone layouts.

### Places by category · 分类收录

| Category 分类 | Places 地点 |
| --- | ---: |
| 餐饮 Dining | 355 |
| 住宿 Lodging | 130 |
| 交通 Transport | 55 |
| 游览 Sightseeing | 217 |
| 购物 Shopping | 762 |
| 娱乐 Entertainment | 246 |
| 学校 Education | 135 |
| 办事 Services | 1,197 |
| **Total 合计** | **3,097** |
| 精选 Featured | 670 |

## Architecture · 架构

- Hosted on Cloudflare Pages (the sole live site); basemap archive
  served from Cloudflare R2. An anonymous click counter records only
  aggregate place-card opens (no identity, no IP, no cookies).
  托管于 Cloudflare Pages（唯一主站），底图存 Cloudflare R2；
  非记名点击计数只存地点详情卡打开的聚合数，不记身份/IP/Cookie。
- Basemap: self-hosted PMTiles (OpenStreetMap data, ODbL) rendered
  with MapLibre GL. The archive is a single binary file,
  `assets/minsk.pmtiles`, read on demand by byte range, so the
  browser only downloads the tiles it shows; in production the
  archive is served from Cloudflare R2 by byte range.
- Mural photographs (41) and the static fallback map images are
  plain image files under `assets/`, loaded on demand.
- **One city, one map**: the engine hardcodes no city; a new city
  reuses this engine with its own place dataset.
  一城一图：引擎不写死任何城市，新增城市复用引擎、配自己的地点数据。

## Develop · 本地运行

Serve the folder with any static server, then open `index.html`.
No build step is required.

```bash
python3 -m http.server
# open http://localhost:8000/
```

## Contributing · 参与贡献

Corrections, new places and new cities are welcome — open an Issue
in this repository (see [CONTRIBUTING.md](CONTRIBUTING.md)).
Please keep the verification bar: a place enters the map only with
a checkable source.

欢迎纠错、补充地点与新增城市：请在本仓 Issues 提交，见
[CONTRIBUTING.md](CONTRIBUTING.md)。请守住核验门槛：地点入图须有可查来源。

## Licence · 许可

- Code 代码: PolyForm Noncommercial 1.0.0 (see [LICENSE](LICENSE)) —
  noncommercial use only; commercial use needs prior written permission.
- Curated place data 汇编地点数据: CC BY-NC-ND 4.0
  (see [DATA-LICENSE.md](DATA-LICENSE.md)).
- Basemap data 底图数据: © OpenStreetMap contributors, ODbL.
- Brand 品牌: "CityGlow / 城市光标 / Минск·Светоград" name and badge
  are reserved (see [TRADEMARK.md](TRADEMARK.md)); forks must rename.
- © 2026 Alex Liu Design. All Rights Reserved (brand assets).

![© OpenMapTiles © OpenStreetMap contributors](docs/banners/map-attribution.svg)

![Powered by Meta](docs/banners/powered-by-meta.svg)
