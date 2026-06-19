# ALIBUE — Sistema de Gestión Avícola

Aplicación web modular para registrar producción, mortalidad, stock,
tareas, alertas y reportes de la empresa avícola **ALIBUE**.

## Estructura

```
alibue/
├── index.html
├── assets/
│   ├── css/   (main, dashboard, forms, responsive)
│   ├── js/    (app, auth, database, statistics, reports, alerts, tasks, utils)
│   ├── icons/
│   └── images/
├── data/      (reservado para JSON exportados / migración a backend)
├── backups/
└── exports/
```

## Despliegue en GitHub Pages

Esta carpeta es 100% estática (HTML/CSS/JS). Para publicarla:

1. Subir el contenido de `public/alibue/` a la raíz de un repositorio
   (o a una rama `gh-pages`).
2. Activar GitHub Pages en *Settings → Pages* y elegir la rama.
3. Listo: el sistema queda accesible en
   `https://<usuario>.github.io/<repo>/`.

## Perfiles y contraseñas

- **Galponero** — acceso libre.
- **Operario** — contraseña: `Alibue`.
- **Modificación de registros existentes** — contraseña: `4708`
  (se solicita además el motivo de la modificación, que queda guardado
  en el historial de auditoría).

## Persistencia

En GitHub Pages no es posible escribir en `/data` desde el navegador,
por eso la capa `database.js` guarda los datos en `localStorage` del
dispositivo y permite exportar/importar **respaldos JSON** desde el
botón *Exportación*. El diseño está pensado para reemplazar esa capa
por una API REST contra MySQL / PostgreSQL / Firebase sin modificar el
resto del código.

Creado por **Aparicio Agustín**.