# DM Fleet Manager — Frontend

## Requisitos previos

| Herramienta | Versión mínima |
|---|---|
| Node.js | 20+ |
| npm | 10+ |
| Angular CLI | `npm install -g @angular/cli` |
| Backend DMBackend | corriendo en el puerto configurado |

---

## 1. Clonar e instalar dependencias

```bash
git clone <url-del-repo>
cd DMfrontend
npm install
```

---

## 2. Configurar el entorno

Copiá el archivo de ejemplo y completá los valores:

```bash
cp .env.example .env
```

Editá `.env`:

```env
# URL base del backend (sin slash al final)
API_URL=http://localhost:8088/api

# Puerto del servidor de desarrollo de Angular
PORT=4200
```

> ⚠️ El archivo `.env` está en `.gitignore` y nunca debe subirse al repositorio.

---

## 3. Levantar en desarrollo

```bash
npm start
```

Esto ejecuta en paralelo:
- `scripts/set-env.js` → genera `src/environments/environment.ts` desde `.env`
- `tailwindcss --watch` → compila los estilos en modo watch
- `ng serve` → servidor de desarrollo Angular en `http://localhost:4200`

---

## 4. Build para producción

```bash
npm run build
```

El output queda en `/dist/DMfrontend/browser/`.

---

## 5. Cambiar la URL del backend

Solo editás `.env` y reiniciás:

```env
API_URL=http://192.168.1.50:8088/api
```

```bash
# Ctrl+C para detener, luego:
npm start
```

---

## Estructura de archivos de entorno

```
.env              ← tu config local (ignorado por git)
.env.example      ← plantilla commiteada al repo
scripts/
  set-env.js      ← lee .env y genera environment.ts
src/
  environments/
    environment.ts  ← generado automáticamente (ignorado por git)
```

---

## Solución de problemas

**Error: Cannot find module '../environments/environment'**
```bash
npm run set-env   # genera el archivo manualmente
```

**Estilos no cargan**
```bash
npx tailwindcss -i ./src/tailwind.css -o ./src/styles.css
# Luego Ctrl+Shift+R en el navegador
```

**CORS bloqueado**
Asegurate que el backend tenga habilitado CORS para `http://localhost:4200`.