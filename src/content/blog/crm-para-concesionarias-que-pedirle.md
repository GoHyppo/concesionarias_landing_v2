---
title: 'CRM para concesionarias: qué pedirle antes de implementarlo'
seoTitle: 'CRM para concesionarias: qué pedirle'
description: 'Un CRM genérico no tiene campos para plan de ahorro, parte de pago ni test drive. Qué pedirle para que sirva en una concesionaria, no solo registre contactos.'
summary: 'Un CRM genérico registra contactos, no ventas de autos: le faltan campos para modelo de interés, forma de pago, vehículo de parte de pago y fecha de test drive. Pedirle a un CRM que sirva en una concesionaria significa exigir esos campos específicos y que reconozca al mismo cliente en WhatsApp, el portal y el ERP, no reemplazar el sistema que ya usa el equipo.'
category: 'gestion-comercial'
author: 'tomas-lagomarsino'
publishedAt: 2026-11-30
image: '../../assets/blog/crm-para-concesionarias-que-pedirle.webp'
imageAlt: 'Dos fichas de cliente junto a un auto y repuestos en línea: la de la izquierda con varios campos vacíos, la de la derecha con todos los campos completos y uno de ellos resaltado'
keyTakeaways:
  - 'Un CRM genérico guarda nombre, teléfono y un campo de notas libres: no tiene un lugar fijo para modelo de interés, forma de pago, vehículo de parte de pago ni fecha de test drive.'
  - 'Sin esos campos estructurados, cada vendedor anota la información a su manera y el reporte del mes depende de leer notas de texto, no de contar datos.'
  - 'El campo más fácil de pasar por alto es el que identifica al mismo cliente cuando escribe por WhatsApp, entra por un portal y después firma en el ERP: sin eso, un mismo lead aparece como tres personas distintas.'
  - 'El objetivo no es cambiar de CRM: es que el que ya tienes reciba esos campos completos desde el primer mensaje, sin que alguien los tipee a mano después.'
faq:
  - q: '¿Tengo que cambiar de CRM para que funcione en mi concesionaria?'
    a: 'No necesariamente. El problema casi nunca es el CRM en sí, sino que llega vacío: sin campos de modelo de interés, forma de pago o vehículo de parte de pago, y sin un mecanismo que una al mismo cliente entre WhatsApp, el portal y el ERP. Pedirle esos campos a quien te implementa el sistema resuelve más que migrar de plataforma.'
  - q: '¿Qué campos tiene que tener un CRM para una concesionaria, como mínimo?'
    a: 'Modelo y versión de interés, 0km o usado, forma de pago (contado, financiado o plan de ahorro), vehículo de parte de pago si lo hay, fecha de test drive agendada, canal de origen del lead y vendedor asignado. Sin estos siete campos, cualquier reporte posterior depende de leer notas sueltas en vez de contar datos.'
  - q: '¿Cómo se completan estos campos sin que el vendedor tenga que tipearlos a mano?'
    a: 'El agente de IA que atiende por WhatsApp puede extraer esos datos de la conversación misma (qué modelo preguntó, si mencionó un plan de ahorro o un auto para entregar) y completarlos en el CRM automáticamente. En Grupo Garden, ese mecanismo clasifica el 94% de los leads que entran por WhatsApp sin que nadie los tipee, según el caso publicado.'
related: ['como-medir-vendedores-de-autos', 'metricas-que-necesita-el-dueno-de-concesionaria']
cta: '/integraciones/'
draft: false
---

## Un CRM genérico no tiene campos para vender autos

Nombre, teléfono, email y un campo de notas libres: eso trae un CRM genérico apenas lo instalás, pensado para cualquier rubro que venda lo que sea. Una concesionaria no vende "lo que sea". Vende un modelo puntual, en una versión puntual, con una forma de pago que cambia el margen y el plazo de la operación, y a veces con un auto usado de por medio que hay que tasar antes de cerrar nada. Ninguno de esos datos tiene un campo propio en un CRM genérico, así que cada vendedor los anota donde puede: en el campo de notas, en un chat aparte, en una planilla propia que nadie más ve.

El problema aparece recién al mes siguiente, cuando alguien intenta armar un reporte. Contar cuántos leads pidieron plan de ahorro, o cuántos tenían un auto para entregar, significa leer una por una las notas de cada vendedor y clasificarlas a mano. Un dato que existe desde el primer mensaje del cliente se vuelve un trabajo manual de fin de mes, con el margen de error que eso implica.

## Los campos que sí hacen falta

Pedirle un CRM a un proveedor, o auditar el que ya tienes, empieza por chequear si estos campos existen como datos estructurados, no como texto libre.

### Datos del vehículo de interés

Modelo y versión, si es 0km o usado, y si la consulta es por un vehículo puntual del stock o por una línea completa. Sin este campo, un lead de la versión tope de gama y uno de la versión base quedan mezclados en el mismo reporte, aunque el margen y el ciclo de venta de cada uno sean distintos.

### Datos de la operación

Forma de pago (contado, financiado o plan de ahorro), y si hay un vehículo de parte de pago que todavía no está tasado. Un lead de plan de ahorro sigue un proceso distinto al de un contado, con otros tiempos y otra documentación: si el CRM no distingue uno de otro desde el principio, el equipo comercial lo descubre recién en la segunda llamada.

### Datos del seguimiento

Fecha de test drive agendada (si la hay), canal de origen del lead (WhatsApp, portal, redes, showroom) y vendedor asignado desde el primer contacto. Estos tres campos son los que después permiten medir [a cada vendedor por lo que realmente le tocó atender](/blog/como-medir-vendedores-de-autos/), en vez de compararlos a todos por el resultado final del mes.

| Campo | Qué resuelve si está | Qué pasa si falta |
|---|---|---|
| Modelo y versión de interés | Reporta demanda por modelo, no solo volumen total de leads | Todos los leads se ven iguales en el reporte |
| Forma de pago | Separa plan de ahorro de contado y financiado desde el inicio | El equipo lo descubre recién en la segunda llamada |
| Vehículo de parte de pago | Anticipa la tasación antes de que el cliente llegue al salón | La tasación se improvisa en el momento, con el cliente esperando |
| Canal de origen | Permite saber qué campaña trajo cada venta | La atribución depende de preguntarle al vendedor de memoria |
| Vendedor asignado desde el primer contacto | Habilita medir desempeño real por vendedor | El reporte de cierre de mes se arma a mano, lead por lead |

## El campo que casi nadie pide: la identidad única del cliente

Hay un campo que no aparece en ninguna lista de requisitos y que termina siendo el más caro de no tener: el que reconoce al mismo cliente cuando escribe por WhatsApp, entra por un portal de clasificados y después firma el contrato en el ERP. Sin un identificador común (teléfono, número de documento o email), ese cliente aparece como tres registros separados, y la venta que cerró el ERP no se puede atribuir al lead que entró por WhatsApp tres semanas antes.

Esto no es un detalle técnico menor: es la diferencia entre poder decir "esta campaña trajo esta venta" y tener que asumirlo. [ConcesionarIA se integra sobre el CRM y el ERP que la concesionaria ya usa](/integraciones/) (SAP, Dynamics, Pilot, HubSpot, Salesforce y los DMS más comunes) y une el perfil del cliente entre sistemas por ese mismo identificador, en vez de pedir que se reemplace nada de lo que el equipo ya tiene andando.

## Cómo auditar el CRM que ya tienes

1. **Elige diez leads cerrados del último mes** y fíjate si modelo, forma de pago y vehículo de parte de pago quedaron como campos propios o como texto dentro de una nota.
2. **Busca un lead que haya entrado por un canal y cerrado por otro** (por ejemplo, consultó por WhatsApp y firmó en el salón) y confirma si el sistema lo muestra como una sola persona o como dos registros distintos.
3. **Pídele a un vendedor que te muestre dónde anota la fecha de test drive.** Si la respuesta es "en mi agenda" o "en un grupo de WhatsApp aparte", ese dato no está en el CRM, está en la cabeza de esa persona.

Si alguno de los tres pasos de arriba expone un campo que falta, el problema no es necesariamente el CRM: es que nadie se lo pidió completo desde el principio. En Grupo Garden, el agente de IA que atiende por WhatsApp extrae estos datos de la conversación misma y los completa automáticamente, sin que un vendedor los tipee: según el [caso publicado](https://hyppo.io/casos/garden/), así clasifica el 94% de los leads que entran por ese canal. Es el mismo principio que separa [qué reporte necesita ver el dueño de la concesionaria](/blog/metricas-que-necesita-el-dueno-de-concesionaria/) de uno armado a mano: el dato tiene que nacer estructurado, no reconstruirse a fin de mes.

Si tu CRM actual no distingue un plan de ahorro de un contado, o no reconoce al mismo cliente entre WhatsApp y el salón, ese es el primer diagnóstico que hacemos en [ConcesionarIA](/para-concesionarias/) antes de tocar cualquier flujo de mensajes.
