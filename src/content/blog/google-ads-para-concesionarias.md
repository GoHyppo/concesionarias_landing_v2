---
title: 'Google Ads para concesionarias: por qué el panel no te dice qué vendiste'
seoTitle: 'Google Ads para concesionarias: qué medir'
description: 'El panel de Google Ads cuenta formularios y llamadas como conversión, no autos vendidos. Cómo cerrar ese circuito para optimizar pauta por venta real.'
summary: 'Google Ads optimiza tus campañas para conseguir más de la conversión que configuraste: formularios, llamadas o clics. Ninguna de esas es una venta, y si no le devuelves a la cuenta el resultado real del ERP, Smart Bidding puede terminar gastando más presupuesto en consultas que nunca compran un auto.'
category: 'medicion-y-atribucion'
author: 'nicolas-lew-deveali'
publishedAt: 2026-12-10
image: '../../assets/blog/google-ads-para-concesionarias.webp'
imageAlt: 'Ilustración de un panel de métricas con varias filas de datos y una sola fila conectada por una línea a un auto en miniatura, el resto de las filas sin conexión'
keyTakeaways:
  - 'Google Ads optimiza la puja hacia la conversión que configuraste (formulario, llamada, clic), no hacia la venta real, salvo que le devuelvas ese dato.'
  - 'El clic a WhatsApp desde un anuncio no se registra como conversión en Google Ads por defecto: hace falta configurarlo a mano.'
  - 'Importar conversiones fuera de línea con el resultado del ERP permite que Target ROAS puje por valor real y no por volumen de consultas.'
  - 'La ventana de atribución que usa Google Ads por defecto suele ser más corta que el ciclo real de venta de un auto, y descarta ventas tardías sin avisar.'
faq:
  - q: '¿Por qué Google Ads no muestra cuántos autos vendió cada campaña?'
    a: 'Porque Google Ads solo ve lo que pasa dentro de su propio ecosistema: clics, formularios y llamadas con extensión de llamada. La venta se registra después, en el ERP de la concesionaria, sin ninguna conexión automática hacia la cuenta de Ads, salvo que la concesionaria configure la importación de conversiones fuera de línea.'
  - q: '¿Cómo registro un clic a WhatsApp como conversión en Google Ads?'
    a: 'Google Ads no trae una acción de conversión de clic a WhatsApp lista para usar. Hace falta armarla con Google Tag Manager, disparando un evento cuando alguien hace clic en el botón o link de WhatsApp del sitio, y conectar ese evento a Google Ads como una acción de conversión nueva.'
  - q: '¿Qué es importar conversiones fuera de línea?'
    a: 'Es devolverle a Google Ads el resultado real de un lead después del clic: la venta registrada en el ERP, con el mismo identificador (teléfono o email) que usó esa persona al completar el formulario o llamar. Con esa información, Google Ads puede pujar por el resultado real en vez de por el formulario.'
  - q: '¿Qué ventana de atribución conviene usar en Google Ads para autos?'
    a: 'Una ventana larga, acorde al ciclo de venta real de un auto, que puede llevar meses. El seguimiento de conversiones de Google Ads tiene sus propios límites de ventana según el tipo de conversión, y suele ser más corto que ese ciclo, así que una venta tardía puede no vincularse nunca a la campaña que la originó.'
related: ['que-campana-vende-autos', 'costo-por-venta-vs-costo-por-lead']
cta: '/calculadora-roi/'
draft: false
---

El panel de Google Ads de una concesionaria suele mostrar un número que tranquiliza: cien conversiones este mes. El problema es qué cuenta como conversión. Casi siempre es un formulario completado o una llamada con la extensión de llamadas de Ads, nunca un auto vendido. Google Ads optimiza tu presupuesto para conseguir más de exactamente eso, aunque ese formulario nunca se convierta en una venta.

## Qué cuenta Ads como conversión, y por qué no alcanza

Cuando configuras una campaña, eliges una o varias acciones de conversión: envío de formulario, llamada desde el anuncio, a veces una extensión de formulario de leads. Smart Bidding (Maximizar conversiones, CPA objetivo, ROAS objetivo) ajusta la puja para conseguir más de esa acción puntual, al menor costo posible. Si la acción configurada es "formulario enviado", el algoritmo va a mostrar tu anuncio a perfiles con más probabilidad de completar un formulario, no a perfiles con más probabilidad de comprar un auto. Son dos públicos distintos, y Ads no tiene forma de saberlo si nadie se lo dice.

### El clic a WhatsApp no cuenta solo

En una concesionaria de Latinoamérica, buena parte del contacto real pasa por WhatsApp, no por un formulario. Google Ads no trae una acción de conversión de clic a WhatsApp lista para usar: hace falta armarla con Google Tag Manager, disparando un evento cuando alguien toca el botón o el link de WhatsApp del sitio, y dárselo de alta como conversión en la cuenta. Sin ese paso, el canal donde más gente arranca la conversación con tu concesionaria directamente no existe para el algoritmo de puja.

## Smart Bidding puja por la métrica que le diste, no por la que importa

Target ROAS necesita un valor en dinero por cada conversión para decidir cuánto pujar. Sin ese dato, el valor que usa es una estimación pareja para todas las conversiones, o directamente no hay ROAS real: solo hay costo por conversión, sin saber si esa conversión valió algo. La tabla siguiente compara las dos formas de leer el mismo panel:

| Pregunta | Pujando por formularios/llamadas | Pujando por venta importada |
|---|---|---|
| ¿Qué campaña conviene escalar? | La que trae conversiones más baratas | La que trae compradores, aunque cueste más por conversión |
| ¿Qué hace Smart Bidding con un modelo que genera muchas consultas y pocas ventas? | Lo sigue empujando, porque cumple la métrica configurada | Baja su puja, porque el valor real que retorna es bajo |
| ¿Se puede usar ROAS objetivo de forma confiable? | No, el valor por conversión es una estimación pareja | Sí, el valor es la venta real importada desde el ERP |
| ¿Una venta que tardó tres meses en cerrarse cuenta? | Depende de la ventana de conversión configurada, casi siempre más corta | Sí, si la importación de conversiones fuera de línea usa la ventana real del negocio |

## Cómo cerrar el circuito dentro de la cuenta de Google Ads

Cerrar el circuito dentro de la cuenta de Ads no requiere cambiar la plataforma de anuncios, solo alimentarla con el dato que ya existe en otro sistema.

1. **Da de alta cada acción de conversión real por separado.** Formulario, llamada y clic a WhatsApp (este último armado con Google Tag Manager) como tres acciones distintas, no una sola genérica, para poder ver qué canal rinde mejor.
2. **Guarda el identificador del lead desde el primer contacto.** Teléfono o email, el mismo dato que vas a necesitar para reconocer a esa persona cuando aparezca en el ERP como venta. El mecanismo completo para [unir el lead con la factura](/blog/que-campana-vende-autos/) es el mismo que usa cualquier circuito de atribución cerrado en una concesionaria.
3. **Importa la conversión fuera de línea cuando se cierre la venta.** Google Ads tiene una función para esto: subes el identificador del lead junto con la fecha y el valor de la venta, y la plataforma la asocia al clic original que generó esa conversión.
4. **Asigna un valor real a cada venta importada**, aunque sea un margen promedio por modelo en vez de la ganancia exacta de cada unidad. Sin un valor, Target ROAS no tiene de qué optimizar.
5. **Ajusta la ventana de conversión a tu ciclo de venta real**, no a la que trae Ads por defecto. Si el ciclo promedio de tu concesionaria es de varios meses, una ventana corta descarta ventas tardías sin que lo notes en el panel.

Qué sistemas se pueden conectar para automatizar este cruce (CRM, DMS y ERP) está en la página de [integraciones](/integraciones/).

## Qué mirar en el panel una vez que el circuito está cerrado

Con la conversión fuera de línea importada, el panel de Google Ads deja de mostrar costo por formulario y empieza a mostrar costo por venta real, campaña por campaña. Ahí se ve algo que el panel de formularios nunca mostró: una campaña con costo por conversión alto puede tener el mejor costo por venta, y una campaña barata por consulta puede estar financiando curiosos que nunca cruzan la puerta del salón.

Revisarlo con una cadencia fija, por ejemplo una vez por mes, evita decisiones basadas en una sola semana ruidosa. Y antes de mover presupuesto entre campañas, conviene estimar cuánto representa en autos vendidos: para eso está la [calculadora de ROI](/calculadora-roi/), que hace la cuenta con tus propios números de leads, tasa de cierre y ganancia por auto.
