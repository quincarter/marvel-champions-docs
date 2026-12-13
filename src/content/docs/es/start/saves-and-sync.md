---
title: Partidas guardadas y sincronización
description: Dónde guarda el juego tus datos, cómo hacer una copia, llevarlos a otro dispositivo y mantener tus dispositivos sincronizados.
sidebar:
  order: 6
---

El juego lo guarda todo en tu dispositivo, en su propio almacenamiento de navegador integrado (IndexedDB y
`localStorage`), igual en el navegador que en cada app. No hay un archivo de partida aparte en el disco, y las partidas
en solitario no necesitan conexión a internet. Las funciones opcionales de abajo (sincronizar, enviar a otro
dispositivo, compartir resultados) sí usan la red, y solo cuando las activas.

## Qué se guarda

- Las partidas guardadas, con sus repeticiones (tus estadísticas salen de ellas)
- Los mazos importados y los que construyes
- Las campañas
- Desbloqueos, puntos, logros y preferencias de la guía
- Las opciones (ventana, resolución, energía, volumen)
- Los paquetes instalados de la Tienda de mods (aparte y sin sincronizar: una exportación solo los enumera, y al importarla
  en otro dispositivo el juego ofrece volver a instalar los que faltan)

## Hacer una copia

Todo está en **Datos guardados**, en la pantalla de título.

- **Exportar** escribe todo (salvo los paquetes instalados) en un archivo que puedes guardar. **Importar** en otro
  dispositivo reemplaza lo que haya, después de que lo confirmes.
- **Enviar a otro dispositivo** y **Recibir de otro dispositivo** hacen lo mismo por la red, con un código o un código
  QR. La transferencia está cifrada de extremo a extremo: el servidor intermedio nunca ve tus datos.
- **Sincronizar entre dispositivos** mantiene tus dispositivos al día con un **código de recuperación** y sin iniciar
  sesión. Los registros se comprimen y se sellan con AES-256-GCM con una clave derivada de tu código de recuperación, y
  sus nombres se ocultan con un HMAC, así que el servidor de sincronización no puede leerlos. Se sincronizan partidas, mazos,
  campañas, desbloqueos y preferencias, pero no las opciones propias de un dispositivo (como el tamaño de la ventana).

:::caution[Si este dispositivo ya tiene datos guardados]
Al unirte a un espacio de sincronización, el juego pregunta antes si los dos lados tienen datos:

- **Usar los datos sincronizados** elimina las partidas, campañas y mazos de este dispositivo y pone en su lugar los
  sincronizados.
- **Añadir los datos de este dispositivo** los fusiona con el espacio, y todos los dispositivos enlazados los reciben. Los
  historiales fusionados no se pueden separar después, así que comprueba que es **tu** espacio y no el de otra persona.

**Guardar antes una copia en un archivo** exporta este dispositivo antes de que elijas.
:::

:::caution[Guarda tu código de recuperación en privado]
Tu código de recuperación es la llave de tus datos sincronizados: quien lo tenga puede leerlos y sincronizar en ellos.
No lo publiques ni lo compartas; guárdalo como una contraseña.
:::

:::caution
Sin una exportación ni sincronización, la única copia es la de tu dispositivo. Desinstalar la app, borrar su
almacenamiento o borrar los datos del sitio en el navegador puede eliminarlo todo.
:::

## Dónde los guarda cada app

| Plataforma | Carpeta |
| --- | --- |
| Windows | `%LOCALAPPDATA%\com.quincarter.marvelchampions\EBWebView\Default\` |
| Linux | `~/.local/share/com.quincarter.marvelchampions/` |
| macOS | `~/Library/WebKit/com.quincarter.marvelchampions/WebsiteData/` |
| Android | El almacenamiento privado de la app (no accesible sin root) |
| iPhone y iPad | El espacio aislado de la app (no accesible desde el dispositivo) |
| Web | Los datos del sitio del juego en el navegador |

Estas carpetas son una base de datos, no archivos para copiar a mano: copiarlas entre equipos o versiones puede
corromperlas. Usa Exportar o la sincronización.

## Cuentas

La cuenta es opcional. Inicia sesión con Google, Discord o un código que llega a tu correo, y tus datos se sincronizan con
la cuenta, sin un código de recuperación que guardar. Se abre con el botón **Perfil** de la pantalla de título.

- **De momento, en el navegador.** Está previsto iniciar sesión desde las apps de escritorio y móvil ([#1159](https://github.com/quincarter/marvel-champions-digital-game/issues/1159), en inglés);
  mientras tanto se sincronizan con un código de recuperación.
- **Los códigos de recuperación siguen funcionando.** Puedes seguir con uno o pasar un dispositivo de su código a tu
  cuenta.
- **Tus dispositivos** aparecen en la página Cuenta. Ahí puedes cambiarles el nombre o cerrar su sesión.
- **Eliminar mi cuenta** borra la cuenta, sus dispositivos y sus datos en la nube. Los datos de tu dispositivo se quedan en
  él.

El juego se abre, se juega y guarda sin cuenta, y el modo de un jugador funciona sin ninguna conexión. Un dispositivo inicia
sesión una vez y después la conserva.

Una cuenta no está cifrada de extremo a extremo como un código de recuperación. Consulta la
[política de privacidad](https://champions-digital-game.com/privacy/) del juego.

Para proteger el servidor de sincronización de los scripts, las cuentas tienen estos límites:

- **30 inicios de sesión al día desde una misma dirección de red.** Un hogar nunca se acerca, pero quienes comparten una
  dirección pública (un campus, una convención, algunas operadoras móviles) podrían llegar. Si se rechaza un inicio de
  sesión, la página Cuenta lo indica y puedes volver a intentarlo al día siguiente; mientras tanto, las partidas, los
  guardados y la sincronización con código de recuperación siguen funcionando.
- **120 consultas por hora de la lista de dispositivos desde una misma dirección de red** (la lista de tus dispositivos
  en la página Cuenta). Si se superan, la lista indica que lo intentes más tarde.
- **20 dispositivos por cuenta.** Al iniciar sesión en uno más, se cierra la del dispositivo que lleva más tiempo sin usarse.
