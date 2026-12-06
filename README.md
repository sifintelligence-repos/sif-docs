# SIF Docs — portafolio de prueba

Sitio de demostración de Strategic Intelligence Firm: agente documental sobre la carpeta ficticia de Estudio Norte (estudio contable), automatizaciones simuladas y planes comerciales.

## Arranque

```sh
sh install.sh
npm run dev
```

Requisito: Node.js 20 o superior.

`install.sh` instala dependencias y explica cómo levantar el sitio. **No es un instalador de Windows o macOS.**

## Qué muestra

- Caso único: Estudio Norte, seis personas.
- Chat con cita a contrato, factura Atlas, sueldos Luma y minuta de Gabi.
- Tres flujos con aviso de WhatsApp o mail (no se envía nada).
- Planes Starter / Pro / Premium en dólares, con botón a WhatsApp.

## WhatsApp real

En `src/lib/demo.ts`, función `planWhatsApp`: reemplazá el enlace por `https://wa.me/549XXXXXXXXXX?text=...` con el número de la empresa (código país sin + ni 0 ni 15).

Los datos son ficticios y no constituyen una oferta cerrada.
