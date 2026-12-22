# Jabulile Mashibini: developer portfolio

A portfolio you use like a desktop. My repos, certificates, career and contact details open as
windows you can drag, resize and snap, over a live 3D container yard with one container per repo.

| Host | URL |
|:--|:--|
| GitHub Pages | [jabulile1704.github.io/Jabulile_Dev.github.io](https://jabulile1704.github.io/Jabulile_Dev.github.io/) |
| Azure Static Web Apps | [proud-dune-0e00d6e10.3.azurestaticapps.net](https://proud-dune-0e00d6e10.3.azurestaticapps.net) |

![The portfolio desktop](site/img/desktop-1.webp)

## Run it

Needs Node 20.19 or newer. There are no packages to install.

```bash
npm run dev      # http://localhost:5173, with the same security headers as Azure
npm run build    # checks the site and writes dist/
npm run preview  # serves dist/
```

## Where things are

| Path | What it holds |
|:--|:--|
| `site/content.js` | **All the content**: repos, career, education, stack, certificates. Edit here. |
| `site/repos.js` | Commit, test and language figures shown for each repo |
| `site/img/` | Screenshots, certificates and photo |
| `site/app.js` | The desktop: windows, taskbar, Start menu and each program |
| `site/scene.js` | The Three.js scenes: container yard, devices and screen saver |
| `site/os.css` | All styling |
| `site/staticwebapp.config.json` | Azure security headers and caching |
| `scripts/` | The build check and the local server |

`npm run build` fails if a script has a syntax error or if a project or certificate points at an
image that isn't there, so a broken page doesn't get deployed.

## Add screenshots to a project

1. Put the image in `site/img/`, for example `site/img/yetsa-1.webp`.
2. Add it to that project's `screens` list in `site/content.js`: `['Today', 'img/yetsa-1.webp']`.
3. Run `npm run build`, then push to `main`.

## Direct links

Add one of these to the address to open that window straight away: `#about`, `#built`, `#career`,
`#education`, `#certs`, `#stack`, `#contact`.

## Deployment

Every push to `main` runs two GitHub Actions workflows. Both run the same build. One publishes
`dist/` to the `gh-pages` branch and the other uploads it to Azure Static Web Apps. All paths are
relative, so one build works on both hosts.

The Content Security Policy and other headers in `staticwebapp.config.json` only apply on Azure,
because GitHub Pages doesn't support custom headers. See
[docs/AZURE_DEPLOYMENT.md](docs/AZURE_DEPLOYMENT.md) for the Azure setup.

## Credits

[Three.js](https://threejs.org) r158 is included under the MIT licence
(`site/three.LICENSE.txt`). The icons, wallpapers and Start button are original artwork.
