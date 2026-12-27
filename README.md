# Berkeley Horizon Containers website

Public product site for the FreeBSD-focused Berkeley Horizon Containers dashboard.

**Live site:** https://berkeley-horizon.github.io/berkeley-horizon-containers-site/

The dependency-free site is in `site/`. It uses local assets and no analytics, cookies or external fonts. The workspace illustration uses sample data and is explicitly labeled; it is not an application screenshot or a live management connection. The app repository remains private, and project links disclose that access is required.

## Preview

```sh
python3 -m http.server 8080 --directory site
```

Run `node --test tests/*.test.cjs` for the dependency-free keyboard-navigation regression test.

Open http://localhost:8080. Check desktop and mobile widths, keyboard tab navigation, all three illustration tabs, FAQ disclosure controls and documentation links. Update availability claims against the app's current validation and releases before publishing them.

## Publish

GitHub Pages is configured to use GitHub Actions. Push changes to `main`, or run the **Publish website** workflow manually. The workflow publishes only `site/`, never repository metadata or application source. Official Actions are pinned to immutable commits.

The website introduces the app and its preview requirements. The application is based on Podman Desktop; FreeBSD and upstream project names remain their respective owners' marks. Sylve is a design reference for the app's optional host backend, not a website or runtime dependency.
