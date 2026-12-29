# Fadia Tours, fadiatours.com

- `public/` : le site, envoyé par FTP sur le cPanel à chaque push sur `main`.
- `src/` : les sources (`build4.py`). `MODE=final` retire le filigrane, les protections et le noindex.
- Secrets GitHub Actions : `FTP_SERVER`, `FTP_USERNAME`, `FTP_PASSWORD`. `FTP_DIR` est facultatif, si le site n'est pas dans `public_html`.
