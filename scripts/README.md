# Data pipeline

The app reads one bundle, `story.json`, from the pinned FDP release on R2. It is
built from the FDP common data model (`fdp/data/repos/main`) and is not committed
to this repo.

## Rebuild and publish

From the `fgdp` root, export the bundle into the FDP data tree:

```bash
~/.local/bin/uv run --project fdp python scripts/export_story_data.py
# writes fdp/data/repos/main/xray/story.json
```

Then build and publish a release from `fdp/`. The release picks up the new bundle
along with the rest of `repos/main`:

```bash
cd ~/codebox/fgdp/fdp
~/.local/bin/uv run --project . python scripts/publish.py build
~/.local/bin/uv run --project . python scripts/publish.py push --env staging --release <RID>
~/.local/bin/uv run --project . python scripts/publish.py push --env prod --release <RID>
```

## Build the app

`npm run build` runs `scripts/resolve-data.mjs`, which pins the release named in
`latest.json` and writes `src/lib/dataIndex.json`. Commit that file if the
pinned release changes.
