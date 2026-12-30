Construire : `MODE=final python3 build4.py` (photos, .htaccess de base) puis `python3 build5.py` (site + admin dans p5/). Copier p5/ dans public/ et pousser.
Le contenu en ligne vit dans la base du serveur : modifier seed.json n'a aucun effet après la première installation.
Accès perdu : changer `setup_hash` dans adm/wm-api/config.php (hash bcrypt d'un nouveau code), pousser, puis ouvrir /admin/#setup=CODE.
Langues : l'arabe est l'original. Traductions dans i18n-1/2/3.txt (`python3 i18n.py` avant build5.py). Celles du client sont en base et passent avant. /fr/ et /en/ sont rendus par wm-api/i18n.php.
