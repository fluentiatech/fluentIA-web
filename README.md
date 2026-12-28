# Web de fluentIA

Web estática hecha con Astro, en español e inglés. Necesita Node 22.23.4 o superior.

```
npm ci
npm run dev            # http://127.0.0.1:4321
npm run build:local    # compila en dist-local/, con envío simulado
npm run preview        # sirve dist-local/ con las redirecciones
npm run build          # compila para publicar, en dist/
```

`npm run build` falla si `PUBLIC_ENVIO_URL` no tiene la dirección del servicio que recibe el formulario (FormSubmit: `https://formsubmit.co/<destino>`). No es un secreto: se lee en el HTML.

En Vercel, producción usa `npm run build` y las vistas previas, `build:local`: en ellas el formulario no entrega nada.
