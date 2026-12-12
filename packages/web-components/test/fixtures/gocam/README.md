# GO-CAM model fixtures

GO-CAM models in the JSON format returned by the GO API and Barista (`individuals`, `facts`,
`annotations`). They are shared by the tests and the dev pages, and are not part of the published
package.

## Using them

- **Tests:** import the JSON directly, e.g.
  `import model from "../../test/fixtures/gocam/causal-relations/immediately-constitutively-upstream.json";`
  and pass it to `NoctuaGraphService.getCam()`. See `src/globals/relations.unit.ts`.
- **Dev server:** run `npm run start:web-components` and open
  `http://localhost:3333/components/gocam-viewer/local.html?model=<path without .json>`, e.g.
  `?model=causal-relations/immediately-constitutively-upstream`.

## Layout

Group models by what they exercise, one case per file, and keep them as small as the case allows.

| Folder              | Contents                                                                 |
| ------------------- | ------------------------------------------------------------------------ |
| `causal-relations/` | Causal relations between activities                                      |
| `local/`            | Git-ignored. Your own exports from Noctua, for checking real models only |

### `causal-relations/`

| File                                       | Case                                                                                       |
| ------------------------------------------ | ------------------------------------------------------------------------------------------ |
| `immediately-constitutively-upstream.json` | Two activities joined by immediately constitutively upstream of (RO:0019004): drawn solid  |
| `constitutively-upstream-replaced.json`    | The same model with constitutively upstream of (RO:0012009), which was replaced: not drawn |
