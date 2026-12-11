# Publicar la app en bernadiaz.web.app (5 minutos, desde el PC)

Solo hay que hacerlo una vez; después, cada cambio se publica con el último comando.

1. Instala Node.js (si no lo tienes): https://nodejs.org (versión LTS).
2. Abre una terminal (Windows: busca "PowerShell") y ejecuta:

```
npm install -g firebase-tools
firebase login
```
Se abre el navegador: entra con la cuenta de Google con la que creaste el proyecto.

3. Descarga el repositorio (botón verde "Code" → "Download ZIP" en GitHub), descomprímelo, entra en esa carpeta desde la terminal (`cd ruta\de\la\carpeta`) y ejecuta:

```
firebase deploy --only hosting
```

Al terminar muestra: `Hosting URL: https://bernadiaz.web.app`

Notas
- No toca la base de datos ni las reglas de Firestore: solo publica las páginas.
- La web de GitHub Pages sigue funcionando igual; ambas usan los mismos datos.
- Después de publicar, abre https://bernadiaz.web.app y prueba entrar. Si "Entrar con Google" diera error de dominio, avisa y se autoriza en Authentication → Configuración → Dominios autorizados.
