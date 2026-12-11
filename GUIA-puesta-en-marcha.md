# Puesta en marcha · Berna Díaz Peluquero

Archivos: `index.html` (clientes) · `admin.html` (peluquero) · `firestore.rules` (reglas). Todo en plan gratuito (Spark), sin tarjeta.

## 1. Crear el proyecto (10 min)
1. Entra en https://console.firebase.google.com con la cuenta de Gmail del peluquero → **Crear un proyecto** → nombre `berna-peluqueria` → desactiva Analytics → Crear.
2. **Compilación → Authentication → Comenzar** → pestaña *Método de acceso*:
   - Activa **Anónimo**.
   - Activa **Google** (pon su Gmail como correo de asistencia).
3. **Compilación → Firestore Database → Crear base de datos** → ubicación **eur3 (Europa)** o `europe-southwest1 (Madrid)` → **modo producción**.
4. Pestaña **Reglas** → borra lo que haya, pega el contenido de `firestore.rules`, cambia `PEGAR_EMAIL_DEL_PELUQUERO@gmail.com` por su Gmail → **Publicar**.
5. ⚙ **Configuración del proyecto → General → Tus apps → icono `</>` (Web)** → registrar app → copia el bloque `firebaseConfig`.

## 2. Pegar los datos en los dos HTML
Abre `index.html` y `admin.html` con el Bloc de notas (o cualquier editor). Arriba del todo hay un bloque `FIREBASE_CONFIG`: sustituye cada `PEGAR_AQUI` por tus valores (es el **mismo** bloque en los dos archivos).
En `admin.html` cambia además `PEGAR_EMAIL_DEL_PELUQUERO@gmail.com` por su Gmail (el mismo que en las reglas).

## 3. Publicar
Opción fácil: **GitHub Pages** (gratis). Sube los dos HTML a un repositorio → Settings → Pages.
Después, en Firebase: **Authentication → Configuración → Dominios autorizados → Añadir dominio** → `tuusuario.github.io`.
(Con Firebase Hosting no hace falta este paso.)
Enlaces: clientes `…/index.html` · peluquero `…/admin.html`.

## 4. Primera prueba (en este orden)
1. Abre `admin.html` → **Entrar con Google** con su cuenta. La primera vez crea los datos de la peluquería (servicios, precios, horario). Revisa **Ajustes**.
2. Abre `index.html` en otro móvil → escribe un nombre → reserva una cita. Debe aparecer al instante en la agenda del peluquero.
3. Con **dos móviles** intenta reservar la misma hora a la vez: solo uno debe conseguirla.
4. Cliente A con cita tarde y aviso activado (*Adelantar → Avisarme*); cliente B anula una cita anterior → A recibe el aviso y puede adelantar.
5. Recordatorio: reserva una cita para **mañana** y abre la app **después de las 18:00** de hoy → sale "¿Vienes?" con *Sí, voy / No puedo ir*.
6. Peluquero: cancelar una cita con motivo, marcar "no vino", bloquear un hueco, publicar un aviso.

Si algo dice "permiso denegado", copia el texto exacto del error y consúltalo.

## 5. Consumo estimado (plan gratuito: 50.000 lecturas y 20.000 escrituras al día)
- Cada vez que un cliente abre la app: ~140 lecturas. Peluquero: ~1.000.
- **40 clientes activos** (2 aperturas/día) + peluquero (4/día): **~15.000 lecturas/día** (30 % del límite).
- Escrituras: una reserva son 3-4; con 15 reservas y unas pocas anulaciones al día: **100-200** (1 % del límite).
- Con 100 clientes activos se acercaría al límite en días punta. Se vigila en Firestore → Uso.

## 6. Qué hay que saber (limitaciones reales)
- **No lo he podido probar contra un Firebase real** (desde aquí no hay acceso). La lógica sí está probada con una base de datos simulada, pero las reglas no se han ejecutado: por eso el paso 4 de pruebas es obligatorio antes de dar el enlace a los clientes.
- **Los avisos no suenan con la app cerrada.** Salen dentro de la app (campana, aviso en pantalla, número rojo) cuando está abierta o al abrirla. El plan gratuito no permite el servidor que enviaría notificaciones push. Por eso, si un cliente no responde al recordatorio, el peluquero tiene el botón **Preguntar por WhatsApp**. Las notificaciones reales se pueden añadir después con un script gratuito de Google, pero es un paso aparte.
- **El recordatorio del día antes** aparece a partir de las 18:00 del día anterior, cuando el cliente abre la app.
- **Entrar solo con el nombre** vincula la cuenta a ese móvil. Si el cliente cambia de móvil o borra datos del navegador, empezará de cero salvo que haya pulsado **Guardar con Google** (Perfil). En iPhone, Safari puede borrar los datos si no se usa en una semana: conviene "Añadir a pantalla de inicio".
- **Quien tenga el enlace puede crear cuentas.** Es lo que pidió el peluquero (enlace solo para habituales). Si alguien hace mal uso: se le bloquea desde su ficha. Mismo nombre en dos móviles = dos fichas.
- **Máximo de 2 citas pendientes por persona** se controla en la app, no en las reglas (Firebase no puede contar). Es una barrera contra descuidos, no contra alguien que quiera saltársela.
- El peluquero ve el historial de los **últimos 4 meses** (para ahorrar lecturas). Los clientes ven todo el suyo.
- Las claves de `FIREBASE_CONFIG` son públicas por diseño; lo que protege los datos son las reglas.
