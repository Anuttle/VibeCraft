# The Printing Press

A bilingual (English / Latin American Spanish) educational game about the history of printing, from Bi Sheng's clay type to the first press in the Americas. It runs in the browser and is built for iPads.

- **Teachers:** see [docs/TEACHER_GUIDE.md](docs/TEACHER_GUIDE.md).
- **Design:** [docs/GAME_DESIGN.md](docs/GAME_DESIGN.md)
- **Writing content:** [docs/CONTENT_GUIDE.md](docs/CONTENT_GUIDE.md)
- **Adding textures:** [docs/TEXTURES.md](docs/TEXTURES.md)
- **3D models:** [docs/MODELS.md](docs/MODELS.md)
- **World History Unit 3 alignment:** [docs/UNIT3_ALIGNMENT.md](docs/UNIT3_ALIGNMENT.md)
- **Student worksheets:** [docs/worksheets/STUDENT_WORKSHEETS.md](docs/worksheets/STUDENT_WORKSHEETS.md), with a [teacher answer key](docs/worksheets/TEACHER_ANSWER_KEY.md)

## Branches

| Branch | Use |
|---|---|
| `Stable` | The version students play, published at the site's main address. |
| `unstable` | Where new work goes. It is published as a test version under `/unstable/`, with its own saves and settings and a "Test version" badge. |

A push to either branch rebuilds and republishes both.

To release, merge `unstable` into `Stable`.

## Development

| Command | What it does |
|---|---|
| `npm install` | Install dependencies (bun also works) |
| `npm run dev` | Local server on port 3000 |
| `npm run validate` | Check all chapter content (tiers, languages, glossary links, activities) |
| `npm run lint` | Typecheck |
| `npm run build` | Static site in `dist/` |
| `npm run audio -- list \| script \| manifest \| gemini` | Read-aloud recordings |

Add `?debug=1` to the URL for automated tests. This enables `window.__ppTeleport` and a skip button on activities.
