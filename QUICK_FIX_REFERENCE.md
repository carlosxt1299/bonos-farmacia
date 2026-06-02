# ⚡ QUICK FIX REFERENCE - Si falla mañana/pasado

## El Problema (si vuelve a pasar):
```
Frontend no conecta al API = Error CORS
```

## Causa Real:
**Frontend compilado sin saber dónde está el API**

---

## Solución Rápida (LOCAL):

```bash
docker-compose -f docker-compose-local.yml down
docker-compose -f docker-compose-local.yml up -d --build
```

✅ Recompila frontend con `VITE_API_URL=http://localhost:8005`

---

## Solución Rápida (PRODUCCIÓN/VPS):

### Paso 1: Reconstruir imágenes en tu máquina

```bash
cd /home/carlos/Documents/proyectos_2026/control-bonos-farmacia-developer

# Frontend
docker build -f frontend/Dockerfile \
  --build-arg VITE_API_URL=https://api.cxuct.com \
  -t cxuct/bonos-frontend:v1.2 \
  ./frontend

# Backend
docker build -f backend/Dockerfile \
  -t cxuct/bonos-backend:v1.2 \
  ./backend

# Push
docker push cxuct/bonos-frontend:v1.2
docker push cxuct/bonos-backend:v1.2
```

### Paso 2: En la VPS

```bash
cd /root/control-bonos

# Actualizar docker-compose.yml (cambiar v1.1 por v1.2)
nano docker-compose.yml

# Luego:
docker compose pull
docker compose up -d
```

---

## Verificación (en VPS):

```bash
# ¿Backend responde?
curl http://localhost:8005/api/health

# ¿Login funciona?
curl -X POST http://localhost:8005/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username":"admin","password":"admin123"}'

# ¿Frontend accesible?
curl http://localhost:8080
```

---

## Checklist si NADA funciona:

- [ ] ¿Los containers están corriendo? `docker ps | grep bonos`
- [ ] ¿Nginx Proxy Manager tiene `api.cxuct.com` → `http://localhost:8005`?
- [ ] ¿DNS resuelve `api.cxuct.com` a tu IP?
- [ ] ¿Las imágenes v1.2 fueron buildeadas Y pusheadas?

---

**Última actualización:** 23 de mayo de 2026

Ver: `DIAGNOSTICS_v1.1.md` para más detalles
