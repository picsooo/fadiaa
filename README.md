# Fadia Tours, fadiatours.com

- `public/` : le site, envoyé par FTP sur le cPanel à chaque push sur `main`.
- `src/` : les sources. Construire avec `MODE=final python3 build4.py` (sans `MODE=final`, la version maquette avec filigrane).
- Secrets GitHub Actions : `FTP_SERVER`, `FTP_USERNAME`, `FTP_PASSWORD`. `FTP_DIR` est facultatif, si le site n'est pas dans `public_html`.
