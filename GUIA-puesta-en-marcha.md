# Berna Díaz Peluquería · guía rápida

## Direcciones
- Clientes: https://manuelvs8.github.io/Berna/index.html
- Panel del peluquero: https://manuelvs8.github.io/Berna/admin.html
- Demo (datos de ejemplo, sin Firebase): https://manuelvs8.github.io/Berna/demo.html
- Dirección corta (pendiente de publicar): https://bernadiaz.web.app → ver `DESPLEGAR-bernadiaz.web.app.md`

## Firebase (proyecto `berna-peluqueria`, plan gratuito Spark)
- Authentication: Anónimo (clientes), Google y Correo/contraseña (panel).
- Firestore en Europa (eur3), modo producción, con las reglas de `firestore.rules`.
- Acceso de prueba al panel: usuario `berna` (la contraseña la tiene Manuel; no se guarda en el repositorio).
- El panel solo deja entrar a la cuenta cuyo UID figura en `firestore.rules` (`isAdmin()`) y en `admin.html` (`ADMIN_UID`). Aunque alguien conozca la dirección del panel, las reglas de Firestore le impiden leer o escribir.

## Cuando Berna adopte la app (cambiar la cuenta de prueba por su Gmail)
1. En `firestore.rules`, sustituir el cuerpo de `isAdmin()` por la línea de comentario que usa su Gmail (`request.auth.token.email == '...' && email_verified`).
2. En `admin.html`, poner su Gmail en `window.ADMIN_EMAIL`.
3. Publicar las reglas en Firebase → Firestore → Reglas (**hay que republicarlas**) y subir los cambios a GitHub.
4. Entrar con "Entrar con Google" con su cuenta y borrar el usuario de prueba en Authentication → Usuarios.

## Uso del plan gratuito
Firestore Spark: 50.000 lecturas y 20.000 escrituras al día (se reinician a medianoche hora del Pacífico). Con unos 40 clientes activos se estiman ~15.000 lecturas/día. Se revisa en Firebase → Firestore → Uso.

## Instalar como app
Cliente y panel son PWA: al entrar sale una pantalla con el logo y el botón "Instalar app" (o "Continuar sin instalar"). En iPhone se instala desde Safari (Compartir → Añadir a pantalla de inicio).
