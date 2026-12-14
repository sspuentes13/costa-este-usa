# Costa Este de EE. UU. · Mapa y planes

Guía de viaje para recorrer Washington DC, Arlington, Old Town Alexandria, Baltimore, Filadelfia y Nueva York. Son 14 días de planes, cada uno con un mapa, actividades gratis y de pago, costos estimados y restaurantes recomendados.

**Ver en línea:** https://sspuentes13.github.io/costa-este-usa/

## Qué incluye

- **14 días de planes** agrupados por zona, para caminar poco entre un lugar y otro.
- **Actividades gratis y de pago**, con el costo estimado por persona.
- **Restaurantes** para cada día, de comida callejera a sitios clásicos (marcados con ★ Top).
- **Mapa interactivo**: al abrir un día se muestran sus lugares, y al tocar uno el mapa va hasta él.
- Filtro por ciudad.

| Días | Ciudad |
|---|---|
| 1, 2 y 9 | Arlington, Alexandria y alrededores |
| 3 a 8 | Washington DC |
| 10 | Baltimore |
| 11 | Filadelfia |
| 12 a 14 | Nueva York |

El orden es una sugerencia: cada día funciona por separado.

## Costos

Los precios son estimados por persona adulta en dólares. Cambian seguido, así que conviene confirmarlos en la página oficial de cada lugar antes de ir. Muchos museos de Washington (Smithsonian) son gratis, pero algunos piden reservar un pase con hora.

## Cómo usarlo

Es una página estática: no hay que instalar nada. Para verla en tu computador basta con abrir `index.html` o servir la carpeta:

```
npx serve .
```

## Estructura

```
index.html       página
css/estilo.css   estilos
js/datos.js      ciudades, días, actividades y restaurantes
js/app.js        lista de días y mapa
js/leaflet.js    librería del mapa (Leaflet 1.9.4)
```

Para agregar o cambiar planes solo hay que editar `js/datos.js`.

## Créditos

Mapa con [Leaflet](https://leafletjs.com/) y teselas de © [OpenStreetMap](https://www.openstreetmap.org/copyright).
