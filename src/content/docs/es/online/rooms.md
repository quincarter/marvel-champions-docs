---
title: Salas en línea
description: Ver una partida en vivo, crear salas y unirte a ellas, jugar juntos cada uno en su dispositivo, Multijugador épico y Civil War competitivo.
sidebar:
  order: 1
---

El juego en línea es opcional, desde **Jugar en línea** en la pantalla de título. Las partidas en solitario no necesitan
una sala ni conexión a internet y funcionan totalmente sin conexión. Algunas funciones opcionales sí usan la red cuando
las activas: sincronizar entre dispositivos, enviar datos a otro dispositivo, compartir resultados anónimos en las
estadísticas globales y ver partidas en directo.

## Ver una partida en vivo

Abre el enlace para ver una partida, o el botón para verla en vivo de su tarjeta de Discord, y sigue cada jugada en el
momento, con una marca de EN VIVO. Se ve con el mismo visor que las repeticiones.

Una partida en [el servidor de otra persona](/es/online/self-hosting/#elegir-tu-servidor-en-el-juego) funciona igual: su
enlace dice cuál es el servidor, y el juego pide la contraseña de ese servidor antes de abrirla. Esas partidas no tienen
botón en Discord.

## Crear una sala o unirte

- **Crear una sala** te da un código de 6 caracteres y un enlace para compartir. **Unirse** con el código o el enlace.
- Una sala en [el servidor de otra persona](/es/online/self-hosting/#elegir-tu-servidor-en-el-juego) pide además la
  contraseña de ese servidor, una vez por dispositivo. El enlace dice cuál es el servidor; si solo tienes el código,
  elígelo antes en **Cambiar servidor**.
- Elige tu **nombre en línea**, siéntate en un **asiento** de la sala de espera y **chatea**.
- Cada jugador elige su héroe y su mazo, también mazos personalizados. El anfitrión comprueba todos los mazos al
  **empezar**.
- El anfitrión elige juego estricto o **Control del anfitrión**, quién puede **Deshacer** y si la sala aparece en
  **En vivo** para que cualquiera la vea. Esa lista se actualiza sola mientras la miras y muestra cuántas
  personas faltan en cada sala.
- Todos tienen que usar la misma versión del juego. Si no, la sala dice quién tiene que actualizar. La versión web y las
  apps pueden ejecutar código distinto, así que abre la sala en el mismo tipo de versión que el anfitrión.

Para jugar en una misma red sin internet, crea una [partida LAN](/es/online/lan-games/).

## Jugar juntos

- Cada jugador con asiento juega sus héroes desde su dispositivo. Una línea arriba dice de quién es el turno.
- Puedes enviar **peticiones** al anfitrión, tomar o ceder el asiento de un jugador ausente, chatear durante la partida
  y usar **Mostrar mi mano a la mesa** para partidas de aprendizaje.
- La sala de espera y el menú de pausa muestran el **ping** de cada jugador, para ver qué conexión va lenta.
- Al recargar vuelves a tu sala. Si el anfitrión cierra la sala, los invitados conservan la partida como partida en
  solitario.

## Pasar a otro dispositivo

Puedes seguir desde tu teléfono, tableta u ordenador en plena partida. El dispositivo anterior pasa a mirar, y no se pierde
nada de la partida.

- **Con la sincronización en la nube activada:** abre **Jugar en línea** en el otro dispositivo y pulsa **Continuar aquí**.
- **Sin ella, o en el servidor de otra persona:** pulsa **Pasar a otro dispositivo** en el menú de pausa. Muestra un código, un
  enlace y un código QR para el otro dispositivo. Sirven una sola vez, durante cinco minutos. No los compartas: cualquiera
  que tenga uno puede quedarse con tu asiento.

Los dos dispositivos necesitan la misma versión del juego y los mismos mods. Si eres el anfitrión, tu héroe puede pasar, pero la partida sigue
funcionando en el primer dispositivo, así que mantenlo abierto.

## Cuando el anfitrión se va

La partida sigue sin el anfitrión. Este puede elegir como **Coanfitriones** hasta a tres jugadores sentados, en orden.

- **El anfitrión se desconecta:** la sala lo espera 60 segundos. Después, el primer coanfitrión conectado pasa a ser el
  anfitrión. Si no hay ninguno, cualquier jugador sentado puede tomar el papel. En una sala competitiva, primero
  van los compañeros de equipo del anfitrión.
- **El anfitrión tiene que irse:** **Ceder el papel de anfitrión** pasa la partida a un jugador sentado sin esperar.
- El nuevo anfitrión necesita la misma versión del juego y los mismos mods. Un anfitrión que vuelve más tarde entra como
  jugador.

Funciona en el servidor oficial, pero aún no en
[tu propio servidor](/es/online/self-hosting/#qué-saber-antes-de-jugar-en-uno). Tampoco está listo para las salas épicas: no
tienen coanfitriones ni **Ceder el papel de anfitrión**, una mesa cuyo anfitrión se desconecta puede tener que esperarlo, y
nadie puede tomar el papel del organizador.

## Jugar una campaña juntos

El anfitrión elige **Campaña** y una de las suyas, y cada jugador toma uno de sus héroes. Consulta
[Campañas en línea](/es/play/campaigns/#campañas-en-línea).

## Multijugador épico y competitivo

- Multijugador épico **Trickster Takeover**: varias mesas contra un mismo Loki, God of Lies, con una franja de mesas,
  ataques e intervenciones entre mesas sobre Mangog y la Door Between Worlds, y espectadores que cambian de mesa.
- **Civil War competitivo**: dos equipos (1 contra 1 o 2 contra 2), cada uno sella un escenario para el otro, líder
  contra líder, con Choosing Sides y una hoja de resultados para el desempate. Las partidas competitivas solo cuentan
  como jugadas.

## Resultados y logros

Cada dispositivo guarda su propio resultado de una partida en sala, y los logros y puntos siguen a los asientos que
jugó. Hay 49 logros multijugador por jugar juntos, épico, competitivo, ver partidas y ser anfitrión.

## Cómo funciona una sala

**El dispositivo del anfitrión ejecuta la única copia del motor de reglas** que decide algo. La sala, en el servidor
del juego (o en [el tuyo](/es/online/self-hosting/)), ordena y reenvía el registro de la partida del anfitrión; espectadores y jugadores con asiento reproducen ese
registro. La jugada de un jugador con asiento es una propuesta: el motor del anfitrión la comprueba y el resultado
llega a todos por el registro. Los detalles están en [Cómo funciona](/es/how-it-works/architecture/#salas-en-línea), y
lo previsto en [Lo que viene en línea](/es/online/roadmap/).

:::caution[Qué significa «oculto» hoy en una sala]
El dispositivo de cada asiento guarda y reproduce el registro **completo** de la partida, incluida la mano de cada
jugador y los escenarios que cada equipo selló en Competitivo. El juego oculta lo que no debes ver **solo en
pantalla**: una copia modificada del juego podría leerlo del registro. Ocultar la información en el propio protocolo,
para que un asiento nunca reciba lo que no debe ver, está previsto para las salas competitivas ([#924](https://github.com/quincarter/marvel-champions-digital-game/issues/924), en
inglés) y aún no está en el juego. Juega en Competitivo con gente de confianza.
:::
