# Netflix

Netflix on the TV, as far as it can go: a shortcut from the TV to Netflix on your phone. An app for
[pivi](https://github.com/m1212e/pivi).

Netflix has no public API and every stream it serves is Widevine-DRM protected, which pivi's
player cannot decrypt. So the app doesn't pretend to be a catalog. It opens Netflix on the
paired phone instead (the start page, My List, New & Popular, and a search typed on the TV), in Netflix's own
app when it is installed, and explains why it can't play on the TV. See `AGENTS.md`.

```sh
bun install
bun run dev        # run against a fake pivi host, type "help" for commands
bun run validate   # static checks
bun test
bun run image      # bundle the app and build its image with buildah (or podman)
```

Install the published image in pivi with `ghcr.io/m1212e/pivi-netflix`. A version tag (`v*`)
publishes it from CI (`.github/workflows/publish.yml`). To install your own build, publish
it to any OCI registry and enter the printed reference on pivi's Apps page:

```sh
bun run publish -- ghcr.io/<you>/pivi-netflix
```

The image is described by `Containerfile`: your `main.ts`, bundled with tsdown into one
file, on Node, for linux/amd64 and linux/arm64.
