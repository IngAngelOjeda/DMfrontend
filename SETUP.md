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
# En desarrollo usamos el proxy — el frontend apunta a sí mismo
API_URL=http://localhost:4200/api

# Puerto del servidor de desarrollo de Angular
PORT=4200
```

> ⚠️ El archivo `.env` está en `.gitignore` y nunca debe subirse al repositorio.

> El valor `http://localhost:4200/api` no llega al backend directamente. Angular dev server intercepta cualquier request a `/api/**` y la redirige a `http://localhost:8088` según la configuración en `proxy.conf.json`. El backend nunca queda expuesto al browser.

---

## 3. Levantar en desarrollo

```bash
npm start
```

Esto ejecuta en paralelo:
- `scripts/set-env.js` → genera `src/environments/environment.ts` desde `.env`
- `tailwindcss --watch` → compila los estilos en modo watch
- `ng serve` → servidor de desarrollo Angular en `http://localhost:4200`

El proxy está configurado en `proxy.conf.json`. Todas las requests a `http://localhost:4200/api/**` se redirigen internamente a `http://localhost:8088/api/**` sin pasar por el browser.

---

## 4. Build para producción

```bash
npm run build
```

El output queda en `/dist/DMfrontend/browser/`.

---

## 5. Cambiar la URL del backend

El backend real se configura en `proxy.conf.json`, no en `.env`. Editá el `target`:

```json
{
  "/api": {
    "target": "http://192.168.1.50:8088",
    ...
  }
}
```

El `.env` siempre apunta al proxy local (`http://localhost:4200/api`) sin importar dónde esté el backend real.

```bash
# Ctrl+C para detener, luego:
npm start
```

---

## Estructura de archivos de entorno

```
.env              ← tu config local (ignorado por git)
.env.example      ← plantilla commiteada al repo
proxy.conf.json   ← configuración del proxy de desarrollo (target del backend)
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

**CORS bloqueado**
Con el proxy activo el browser nunca habla directo con el backend, por lo que CORS no debería ser un problema en desarrollo. Si igual aparece, verificá que `proxy.conf.json` tenga `"changeOrigin": true`.

**El proxy no redirige / 404 en `/api`**
Verificá que `angular.json` tenga `"proxyConfig": "proxy.conf.json"` dentro de `serve > options` y que el backend esté corriendo en el `target` configurado.
