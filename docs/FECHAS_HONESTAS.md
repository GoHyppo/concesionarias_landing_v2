# Fechas honestas (regla dura)

Vigente desde el 2026-12-21. Aplica a todo el que toque el blog: rutinas cloud,
sesiones de Claude y personas. La comparten hyppo.io, gochat.ar y
concesionaria.ai (mismo texto en los tres repos).

## Por qué

El 2026-12-10 Google publicó directrices nuevas para sus evaluadores de calidad,
con una sección sobre contenido obsoleto. Las páginas con fechas falsas, puestas
para que contenido viejo parezca nuevo, se califican de calidad Baja o Muy Baja.
Entre el 11 y el 15 de diciembre se reportaron desindexaciones de páginas que
tenían esto en común: una fecha "actualizada" visible (a veces con un
`dateModified` que coincidía) sobre un texto sin cambios. Lo trajo Tomás
(caso de Jan-Willem Bobbink, 2026-12).

"Refrescar la fecha" se popularizó como táctica de GEO porque en laboratorio los
LLM prefieren lo reciente. Pero los AI Overviews y el AI Mode solo pueden citar
páginas que están en el índice de Google: una táctica que gana en el reordenamiento
puede sacarte del grupo de páginas elegibles. La frescura que vale es la real.

## La regla

1. **Nunca tocar `publishedAt` de un post existente.** `publishedAt` es la
   fecha real del día en que se publicó.
2. **`updatedAt` se pone o se mueve solo si el cambio es perceptible para el
   lector**: datos, secciones, pasos, recomendaciones o conclusiones nuevos o
   corregidos, o una fuente o un caso nuevo que cambia lo que el post afirma.
3. **No mueven `updatedAt`**: typos, gramática, una o dos palabras, retitulados
   de CTR (`seoTitle`, `description`), slug, enlaces internos, imagen, schema,
   frontmatter técnico, reordenamientos ni fixes del validador.
4. **Nunca simular novedad**: ni en la fecha visible, ni en `dateModified`, ni
   con un año en `title`, H1, `seoTitle` o `description` (por ejemplo "2026")
   si el contenido no se actualizó para ese año. Un año que es el año del dato
   ("el Hot Sale 2026 facturó...") está bien.
5. **La fecha visible y `dateModified` salen de `updatedAt`** (o de
   `publishedAt` si no hay). No escribir en el cuerpo fechas que la contradigan
   ("actualizado en ...").
6. **Contenido viejo que sigue sirviendo**: agregar contexto histórico
   ("Publicado en 2023; los datos corresponden a ese año") en vez de simular
   novedad. Una página vieja puede calificar Alta si es evidente que no está
   actualizada y el lector distingue lo histórico de lo vigente.
7. **Si detectás un `updatedAt` sin un cambio sustancial detrás, reportalo**
   (digest, reporte o mensaje a Nico) como candidato a restaurar. No lo
   corrijas sin avisar.

## Cómo se controla

- `node scripts/check-dates.mjs` corre dentro de `npm run verify` y falla si
  `updatedAt` es anterior a `publishedAt`, si alguna fecha está en el futuro, o
  si `title`/`seoTitle`/`description` anuncian un año posterior a la fecha
  vigente del post.
- `node scripts/check-dates.mjs --audit` (no falla) busca con git el commit que
  puso cada `updatedAt` y lista como candidato a restaurar los que cambiaron
  menos de 3 líneas del cuerpo. Lo corren SEO ops y el reporte mensual; el
  resultado va al digest. Es una heurística: la decisión final es de una persona.
- Rescates de posts viejos (contenido reescrito sobre una URL nueva con 301
  desde la vieja) conservan el `publishedAt` original y llevan `updatedAt` con
  la fecha de la reescritura: eso es un cambio real y está bien.
