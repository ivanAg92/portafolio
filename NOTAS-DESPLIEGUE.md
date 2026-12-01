# Notas de despliegue (AWS S3 + CloudFront)

## SPA fallback (BrowserRouter)

Esta app usa `BrowserRouter` (react-router-dom), que depende de rutas "reales"
como `/proyectos/presupuestos-app` en vez de `/#/proyectos/presupuestos-app`.

Un request directo a esa URL (recarga de página, link compartido) no existe
como archivo en el bucket S3: solo existe `index.html`. Sin configuración
adicional, S3/CloudFront responde 404/403 en vez de servir la app.

**Hay que configurar CloudFront para redirigir los errores 404 (y 403) hacia
`/index.html` con código de respuesta 200**, para que React Router reciba el
control y resuelva la ruta del lado del cliente.

En la distribución de CloudFront: pestaña "Error pages" → "Create custom error
response":

- HTTP error code: `403: Forbidden` → Response page path: `/index.html` → HTTP
  Response code: `200`
- HTTP error code: `404: Not Found` → Response page path: `/index.html` → HTTP
  Response code: `200`

(403 también se incluye porque un bucket S3 privado sin el objeto exacto suele
responder 403 en vez de 404, dependiendo de la política del bucket.)
