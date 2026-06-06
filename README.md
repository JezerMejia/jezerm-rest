# REST API

Este proyecto se hizo con Svelte + SvelteKit, usando únicamente el `fetch` por
defecto para obtener los datos de un sitio WordPress dado.

A pesar de estar construido con SvelteKit, no se usa su funcionalidad de SSR o
pre-renderizado. El sitio retorna únicamente el HTML y el Javascript a usar,
realizando las acciones de `fetch` en el cliente/navegador.

## Configuración

Para que este sitio funcione se necesita añadir la configuración de entorno
adecuada en el archivo `.env`, por ejemplo:

```env
PUBLIC_WP_BASE_URL=http://wp-jezerm-rest.local
PUBLIC_WP_USER=jezerm
PUBLIC_WP_API_KEY=7vEV s5tW leNg oUHn vT86 tPws
```

## Ejecutar en modo desarrollo

Para ejecutar el sitio localmente:

```
pnpm dev --open
```

## Compilar

Para crear una compilación del sitio y hostear en cualquier plataforma como
HTML y Javascript:

```sh
npm run build
```

Puedes mostrar el resultado ejecutando `pnpm preview`.
