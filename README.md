# Berkeley Horizon Containers website

Public product site for the FreeBSD-focused Berkeley Horizon Containers dashboard.

**Live site:** https://berkeley-horizon.github.io/berkeley-horizon-containers-site/

The dependency-free site is in `site/`. It uses local assets and no analytics, cookies or external fonts. The hero image is a capture of the current application’s Podman Desktop renderer, using demonstration inventory supplied through fixture APIs. It is not a native FreeBSD desktop capture. Image provenance and source hashes are recorded in `docs/screenshot-provenance.json`. The app repository remains private, and project links disclose that access is required.

## Preview

```sh
python3 -m http.server 8080 --directory site
```

Run `node --test tests/*.test.cjs` for the dependency-free dashboard-image provenance regression test.

Open http://localhost:8080. Check desktop and mobile widths, keyboard navigation, the full-size dashboard image, FAQ disclosure controls and documentation links. Update availability claims against the app's current validation and releases before publishing them.

## Publish

GitHub Pages is configured to use GitHub Actions. Push changes to `main`, or run the **Publish website** workflow manually. The workflow publishes only `site/`, never repository metadata or application source. Official Actions are pinned to immutable commits.

The website introduces the app and its preview requirements. The application is based on Podman Desktop; FreeBSD and upstream project names remain their respective owners' marks. Sylve is a design reference for the app's optional host backend, not a website or runtime dependency.
