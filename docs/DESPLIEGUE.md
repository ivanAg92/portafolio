# Despliegue (AWS S3 + CloudFront)

Cuenta: `038269110810` (perfil `default`, usuario `ivan-admin`) · Región: `us-east-1`.

## Recursos creados

| Recurso | Identificador | Notas |
|---|---|---|
| Bucket S3 | `portafolio-ivan-arguello-038269110810` | Privado. Block Public Access activado (los 4 flags). Sin static website hosting. |
| Origin Access Control | `E33KS2XX6PZIX5` (nombre `portafolio-oac`) | Permite que solo CloudFront firme requests al bucket. |
| Distribución CloudFront | `E3R39I7XKXMIZC` | Dominio: `d205gd4zxvi1bx.cloudfront.net` |

Ninguno de estos valores es una credencial — son identificadores de recursos
(como el nombre de un repo), por eso están a la vista aquí y en
`scripts/deploy.sh`. Las credenciales de AWS nunca viven en el repo: las
resuelve el AWS CLI desde el perfil `default` configurado en tu máquina.

## Por qué cada configuración

**Bucket privado + Block Public Access**, sin "static website hosting": el
bucket no es un punto de entrada público. La única forma de leerlo es a
través de CloudFront, que firma sus requests con el OAC — así hay un solo
punto de entrada (HTTPS, con caché, con el SPA fallback) en vez de dos URLs
sirviendo el mismo contenido.

**Origin Access Control (OAC)** en vez de dejar el bucket público o usar el
OAI legacy: CloudFront firma cada request a S3 con SigV4, y la bucket policy
solo confía en requests que vengan de *esta* distribución específica
(`Condition.StringEquals["AWS:SourceArn"]` = el ARN de la distribución). Ni
siquiera otra distribución CloudFront tuya podría leer el bucket sin que se
le agregue explícitamente a la policy.

**`DefaultRootObject: index.html`**: para que `/` sirva `index.html` sin que
el navegador lo pida explícito.

**`ViewerProtocolPolicy: redirect-to-https`**: cualquier request por HTTP se
redirige a HTTPS automáticamente (código 301).

**`PriceClass_100`**: solo edge locations de Norteamérica y Europa — la
opción más barata de CloudFront. Suficiente (y probablemente más rápido, por
el ruteo) para una audiencia en México/Guatemala/Honduras.

**`CustomErrorResponses` (403 y 404 → `/index.html` con 200)** — el SPA
fallback: el bucket es privado, así que cuando CloudFront pide un objeto que
no existe (ej. `/proyectos/presupuestos-app`, que no es un archivo real en
S3), el bucket responde **403** (no 404 — un bucket privado nunca confirma si
un objeto existe o no). CloudFront intercepta ese 403 (y también un 404, por
si acaso) y sirve `index.html` con código 200. Ahí React Router toma el
control en el navegador y resuelve la ruta del lado del cliente. Sin esto,
entrar directo a una URL de proyecto, o recargar la página estando en una,
mostraría un error en vez del sitio.

**Cache policy administrada "CachingOptimized"** en vez del método legacy de
`ForwardedValues`: es la opción recomendada actualmente por AWS, y respeta
los `Cache-Control` que manda el origin (S3) dentro de un rango de 1s a 1
año — que es justo lo que necesitamos para el esquema de caché del script de
deploy (ver abajo).

## Cómo volver a desplegar

```bash
npm run deploy
```

Este comando (`scripts/deploy.sh`) hace, en orden:

1. `npm run build` — compila el sitio a `dist/`.
2. `aws s3 sync dist/ s3://portafolio-ivan-arguello-038269110810 --delete --exclude index.html --cache-control "public,max-age=31536000,immutable"` — sube todo excepto `index.html`. Los archivos bajo `/assets` llevan un hash en el nombre (ej. `index-BN43IPmK.js`): si cambia el contenido, cambia el nombre. Por eso pueden cachearse "para siempre" sin riesgo de servir una versión vieja. `--delete` limpia del bucket los archivos de un build anterior que ya no existen.
3. `aws s3 cp dist/index.html s3://.../index.html --cache-control "no-cache"` — sube `index.html` aparte, con una cabecera que obliga a revalidar siempre: su nombre nunca cambia, pero su contenido sí (referencia los nuevos archivos con hash de cada build).
4. `aws cloudfront create-invalidation --distribution-id E3R39I7XKXMIZC --paths "/index.html"` — invalida solo `index.html` en el caché de CloudFront. Los archivos con hash no necesitan invalidación: al tener un nombre nuevo en cada build, CloudFront nunca tuvo una versión vieja cacheada bajo esa URL.

**Costo de las invalidaciones:** las primeras 1,000 rutas invalidadas por mes
son gratis. Como cada deploy invalida una sola ruta, no hay forma realista de
acercarse a ese límite.

## Verificación

- `https://d205gd4zxvi1bx.cloudfront.net/` → 200, sirve el sitio.
- `https://d205gd4zxvi1bx.cloudfront.net/proyectos/presupuestos-app`, incluida
  una recarga de página → 200 (gracias al SPA fallback).
- `https://portafolio-ivan-arguello-038269110810.s3.us-east-1.amazonaws.com/index.html`
  (acceso directo al bucket) → 403 Access Denied, como se espera.

## Pendiente

- Dominio propio (opcional): hoy el sitio vive en el dominio de CloudFront
  (`*.cloudfront.net`). Agregar un dominio propio requeriría un certificado
  en ACM (región `us-east-1`, obligatorio para CloudFront) y un alias (CNAME)
  en el DNS del dominio.
