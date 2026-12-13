---
title: Tu propio servidor de salas
description: Aloja tú mismo las salas en línea del juego con Docker - un archivo de Compose, docker run, la primera configuración, tu red de casa o HTTPS, las opciones, el panel de administración y las actualizaciones. Además, el plan para las partidas en red local.
sidebar:
  order: 3
---

Las salas en línea funcionan en el servidor oficial del juego mientras no elijas otro. Puedes ejecutar ese mismo servidor
por tu cuenta, en un servidor doméstico, un NAS, una Raspberry Pi o una pequeña máquina en la nube, y jugar ahí con tu
grupo.

- **Un servidor aloja muchas salas a la vez**, cada una con su código, sus jugadores, sus espectadores y su chat.
- **Solo las salas pasan a tu servidor**: crearlas, unirse, ver partidas y **En vivo**. La sincronización en la nube, el
  envío de datos, las estadísticas globales y los enlaces de repeticiones siguen en el servidor oficial.
- **Solo entra quien tiene su contraseña**, para crear salas, unirse o ver partidas.
- El modo en solitario y sin conexión nunca depende de ningún servidor.

Necesitas Docker. Para amigos de fuera de tu casa, o para quien juegue en el navegador o en el móvil, también necesitas un
nombre de dominio.

## La imagen

Cada versión del juego a partir de la v1.7.0 publica una imagen de Docker. Es gratis y no necesitas una cuenta para
descargarla. La misma imagen está en dos sitios, así que usa el que prefieras:

| Registro | Imagen |
| --- | --- |
| Registro de contenedores de GitHub (GHCR) | `ghcr.io/quincarter/mc-room-server` |
| Docker Hub | `lquincarter/mc-room-server` |

Los ejemplos de esta página usan GHCR. Para Docker Hub, cambia solo el nombre de la imagen. Las etiquetas son las mismas
en los dos:

| Etiqueta | Qué obtienes |
| --- | --- |
| `latest` | La versión completa más reciente del juego. |
| `1.7.0` (una versión del juego, sin la `v`) | El servidor creado a partir de esa versión. Nunca cambia a otra. |

Funciona en equipos Intel y AMD de 64 bits y en ARM de 64 bits, como una Raspberry Pi 4 o 5 con un sistema de 64 bits.

## Iniciarlo con Docker Compose

Es la forma que recomendamos: un solo archivo describe el servidor y actualizar es un solo comando. Guarda esto como
`docker-compose.yml`:

```yaml
services:
  room-server:
    image: ghcr.io/quincarter/mc-room-server:latest
    restart: unless-stopped
    ports:
      # Solo este ordenador, hasta que dejes entrar a los jugadores.
      - "127.0.0.1:8787:8787"
      # El panel de administración. No lo pongas en internet.
      - "127.0.0.1:8788:8788"
    environment:
      ADMIN_PORT: 8788
    volumes:
      - room-data:/data

volumes:
  room-data:
```

Inícialo y lee su registro:

```sh
docker compose up -d
docker compose logs room-server
```

El registro muestra una contraseña de un solo uso para el panel de administración, que necesitas en el
[paso siguiente](#configurarlo).

Para comprobar que el servidor responde, ejecuta `curl http://localhost:8787/health`. Muestra el nombre del servidor, su
versión y cuántas salas y conexiones tiene:

```json
{"ok":true,"server":"mc-room-server","name":"Room server","version":"1.7.0","protocol":1,"password":true,"rooms":0,"sockets":0}
```

Esta comprobación es lo único que no pide contraseña.

## O con docker run

El mismo servidor en un solo comando, útil para una prueba rápida:

```sh
docker run -d --name mc-room-server --restart unless-stopped -p 127.0.0.1:8787:8787 -p 127.0.0.1:8788:8788 -e ADMIN_PORT=8788 -v mc-room-data:/data ghcr.io/quincarter/mc-room-server:latest
```

`docker logs mc-room-server` muestra su registro, con la contraseña de un solo uso.

Un contenedor creado así conserva sus puertos y variables. Para cambiar algo, elimínalo con `docker rm -f mc-room-server` y
repite el comando con el cambio. El volumen conserva los datos.

## Configurarlo

Si el servidor está en otra máquina, como un NAS o una máquina en la nube, ejecuta antes esto en tu propio ordenador, con el
nombre de tu servidor, y déjalo abierto. Trae el panel a tu ordenador sin ponerlo en la red:

```sh
ssh -L 8788:localhost:8788 tu-servidor
```

Abre `http://localhost:8788` e inicia sesión como `admin` con la contraseña de un solo uso del
registro. La primera vez, el panel te guía por la configuración:

1. **Cuenta:** tu propia contraseña para el panel, de 12 caracteres como mínimo.
2. **Nombre:** lo que ven los jugadores cuando añaden tu servidor, hasta 40 caracteres.
3. **Red:** quién se va a conectar, **Amigos por internet** o **Solo gente de mi red de casa**, y la dirección que usan.
   Puedes rellenar la dirección más tarde, cuando hayas [dejado entrar a los jugadores](#dejar-entrar-a-los-jugadores).
4. **Acceso:** la contraseña que escriben los jugadores. Quédate con la que creó el servidor o escribe la tuya.
5. **Invitar:** un mensaje con la dirección y la contraseña, listo para copiar y enviar a tus amigos.

Después del primer paso puedes pulsar **Omitir**. Todo está también en **Ajustes**, dentro del panel, y los cambios que
haces ahí se aplican al momento. Mientras no elijas tu propia contraseña, cada arranque del servidor muestra otra de un
solo uso, y la anterior deja de servir.

## Dejar entrar a los jugadores

Hasta ahora solo llega al servidor este ordenador. Lo que sigue depende de dónde estén tus jugadores.

### En tu red de casa

1. En el archivo de Compose, cambia `"127.0.0.1:8787:8787"` por `"8787:8787"`. Deja como está la línea del panel de
   administración.
2. Ejecuta `docker compose up -d`. Si el ordenador tiene un cortafuegos, deja pasar el puerto 8787. Con `docker run`, vuelve
   a crear el contenedor con `-p 8787:8787`.
3. En el panel, elige **Solo gente de mi red de casa** y escribe la dirección del ordenador en tu red con el puerto, por
   ejemplo `http://192.168.1.20:8787`.

Para esto los jugadores necesitan la **app de escritorio**. La versión web y las apps de móvil solo abren conexiones
seguras, también en casa.

### Por internet, con HTTPS

La versión web y las apps de móvil necesitan una dirección `https://`. Un proxy inverso se la da al servidor. Con [Caddy](https://caddyserver.com/), que consigue el certificado por
ti, cambia el archivo de Compose por este y pon a su lado un `Caddyfile` con tu propio dominio:

```yaml title="docker-compose.yml"
services:
  room-server:
    image: ghcr.io/quincarter/mc-room-server:latest
    restart: unless-stopped
    ports:
      # Solo el panel de administración. Caddy llega por su cuenta al puerto de los jugadores.
      - "127.0.0.1:8788:8788"
    environment:
      ADMIN_PORT: 8788
      TRUST_PROXY: "true"
    volumes:
      - room-data:/data

  caddy:
    image: caddy:2
    restart: unless-stopped
    ports:
      - "80:80"
      - "443:443"
    volumes:
      - ./Caddyfile:/etc/caddy/Caddyfile
      - caddy-data:/data

volumes:
  room-data:
  caddy-data:
```

```txt title="Caddyfile"
salas.ejemplo.com {
  reverse_proxy room-server:8787
}
```

Si empezaste con `docker run`, elimina antes ese contenedor con `docker rm -f mc-room-server`. Para conservar sus datos,
escribe así el volumen `room-data` al final del archivo de Compose:

```yaml
volumes:
  room-data:
    external: true
    name: mc-room-data
  caddy-data:
```

Apunta el dominio a la máquina, abre los puertos 80 y 443 y vuelve a ejecutar `docker compose up -d`. Comprueba
`https://salas.ejemplo.com/health` en un navegador. En el panel, elige **Amigos por internet** y escribe
`https://salas.ejemplo.com`.

Otro proxy inverso o un túnel de Cloudflare también sirven, siempre que dejen pasar las conexiones WebSocket y añadan la
dirección del jugador a la cabecera `X-Forwarded-For`. Caddy hace las dos cosas por su cuenta. nginx necesita
estas líneas:

```nginx
location / {
    proxy_pass http://127.0.0.1:8787;
    proxy_http_version 1.1;
    proxy_set_header Upgrade $http_upgrade;
    proxy_set_header Connection "upgrade";
    proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
}
```

:::caution[Que el proxy sea la única entrada]
Con `TRUST_PROXY`, el servidor se fía de las direcciones de los jugadores que le indica el proxy. Si también se puede
llegar directamente al puerto 8787, cualquiera puede hacerse pasar por otra dirección y saltarse los límites. Por eso este
archivo no publica el puerto 8787. Si tu proxy funciona fuera de Compose, publica el puerto
como `127.0.0.1:8787:8787`.
:::

## Elegir tu servidor en el juego

1. Abre **Jugar en línea** y pulsa **Cambiar servidor**. También está en **Opciones › Más › Servidor de salas**.
2. Elige **Personalizado**, escribe la dirección, por ejemplo `salas.ejemplo.com`, y pulsa **Comprobar**. Una dirección de
   casa se escribe con `http://` delante y con el puerto, por ejemplo `http://192.168.1.20:8787`. El juego muestra el nombre
   y la versión del servidor.
3. Escribe la **Contraseña del servidor** y pulsa **Guardar**.

Cada dispositivo pide la contraseña una sola vez. Guarda una clave que le da el servidor, no la contraseña.

En Android 17 o posterior, la app pide permiso para usar tu red local cuando la dirección lleva a un ordenador de tu wifi.
Dáselo, o el teléfono no podrá llegar al servidor desde casa.

**Tus amigos pueden ahorrárselo con un enlace.** El enlace para unirse que copias en la sala de espera dice cuál es tu
servidor, y el enlace para ver una partida también. El juego les pregunta si quieren usar el servidor, les pide la
contraseña y abre la sala o la partida. Quien se une solo con el código elige antes el servidor.

Si un amigo abre un enlace a un servidor que aún no usa, sus salas pasan también a ese servidor hasta que lo cambie en
**Jugar en línea**. Al abrir en el navegador de un ordenador un enlace para ver una partida, el juego ofrece primero la app
de escritorio, porque es posible que un servidor de una red de casa solo se abra ahí.

Las partidas de tu servidor no tienen en Discord el botón para verlas en vivo, así que tu dirección no acaba en el perfil
de nadie.

Tu servidor funciona por su cuenta. No se conecta al servidor oficial ni a los servidores de otras personas. Tus salas
aparecen en **En vivo** solo para quienes usan tu servidor. Para ver las oficiales junto a las tuyas, pulsa **Ver también
las oficiales**: cada sala lleva entonces una etiqueta, **Oficial** o **Autoalojado**. Al unirte a una sala oficial usas
el servidor oficial solo para esa sala, y las que tú creas siguen en el tuyo.

**Oficial**, en **Cambiar servidor**, te devuelve al servidor oficial.

## Opciones del servidor

El nombre del servidor, su dirección y la contraseña de los jugadores están en **Ajustes**, en el
[panel de administración](#el-panel-de-administración). Todo lo demás son variables de entorno: en `environment`, en el
archivo de Compose, o con `-e` en `docker run`. Para aplicar un cambio, vuelve a ejecutar
`docker compose up -d` o [vuelve a crear el contenedor](#o-con-docker-run).

| Variable | Por defecto | Qué hace |
| --- | --- | --- |
| `SERVER_NAME` | se pone en el panel | El nombre que el juego muestra para tu servidor. |
| `SERVER_PASSWORD` | se pone en el panel | Lo que escriben los jugadores para usar tu servidor, de 8 a 128 caracteres ([más](#la-contraseña)). |
| `ADMIN_PORT` | desactivado | El puerto del panel de administración dentro del contenedor, `8788` en los archivos de arriba. |
| `TRUST_PROXY` | desactivado | Pon `true` detrás de tu propio proxy inverso (ver arriba). |
| `ROOMS_PER_IP_PER_DAY` | `20` | Salas que puede crear una dirección de red en 24 horas. |
| `ROOM_LOOKUPS_PER_IP_PER_HOUR` | `60` | Códigos de sala que puede consultar una dirección de red en una hora. Unirse con un código es una consulta. |
| `MAX_ROOM_PARTICIPANTS` | `25` | Personas que caben en una sala, espectadores incluidos. |
| `MAX_ROOM_MESSAGE_BYTES` | `65536` | El mensaje de sala más grande. |
| `MAX_ROOM_LOG_BYTES` | `8388608` (8 MiB) | La partida más grande que guarda una mesa. |
| `SEND_BUFFER_BYTES` | `268435456` (256 MiB) | Memoria para los mensajes que esperan a conexiones lentas, entre todas las salas. |
| `ALLOWED_ORIGINS` | los sitios y apps del juego | Qué páginas web pueden usar el servidor. No lo cambies salvo que también alojes el juego. |
| `PORT` | `8787` | El puerto dentro del contenedor. |
| `ADMIN_TRUST_PROXY` | desactivado | Pon `true` solo si un proxy inverso tuyo es la única entrada al panel de administración. El proxy tiene que pasar la cabecera `Host` del navegador, con su puerto (Caddy lo hace; nginx necesita `proxy_set_header Host $http_host`). |

Un nombre o una contraseña puestos como variable tienen prioridad sobre los del panel. El panel los muestra entonces
bloqueados y dice qué variable los fija.

### La contraseña

Todos los servidores tienen una contraseña. Sin ella nadie puede crear salas en el tuyo, unirse, ver partidas ni ver la
lista. El servidor crea una la primera vez que arranca y la guarda.

- **¿Eliges la tuya?** Necesita 8 caracteres como mínimo. Si se puede llegar a tu servidor desde internet, que sea larga,
  por ejemplo cuatro o cinco palabras.
- **Para cambiarla**, abre **Ajustes** en el panel. A todos se les pide la nueva, también a quienes están en plena partida.
  Sus salas y asientos los esperan.
- **Diez contraseñas incorrectas en 15 minutos** hacen esperar a una dirección de red antes de volver a probar. Quienes
  ya están dentro no lo notan.
- **Sin el panel**, pon `SERVER_PASSWORD`, o no la pongas y lee en el registro la que creó el servidor. En un archivo de
  Compose, escribe `$` como `$$`.

### Cuando todos cuentan como una sola dirección

El servidor cuenta las contraseñas incorrectas y las salas por dirección de red. Algunas instalaciones ocultan de dónde
viene una conexión, y entonces todos comparten esos límites: Docker Desktop en Windows y macOS, Docker sin root y un
proxy inverso sin `TRUST_PROXY`. Docker Engine en Linux muestra las direcciones reales, igual que un proxy que las ve él
mismo.

### Dónde están los datos

El único volumen es `/data`. Contiene las salas abiertas (`rooms.sqlite`), la contraseña y la clave con la que entran los
jugadores (`access.json`), el nombre y la dirección del servidor (`settings.json`) y los usuarios del panel de
administración (`admin.sqlite`).

### Muchas mesas en un mismo lugar

Una noche de juegos, un club o un torneo suelen compartir una sola conexión a internet, así que todos los jugadores
cuentan como la misma dirección de red. Añade estas dos líneas para subir los límites que cuentan por dirección:

```yaml
    environment:
      ROOMS_PER_IP_PER_DAY: "200"
      ROOM_LOOKUPS_PER_IP_PER_HOUR: "1000"
```

El servidor no organiza torneos ni eliminatorias.

## El panel de administración

El panel está disponible cuando pones `ADMIN_PORT`, como en los archivos de arriba. Está en inglés y en español.

- **Resumen**, **Personas** y **Salas** muestran las salas abiertas, quién está en ellas, sus dispositivos, su ping y sus
  direcciones IP, y cuánto tiempo lleva en marcha el servidor.
- **Ajustes** tiene el nombre del servidor, cómo llegan los jugadores, su contraseña y el mensaje para enviarles.

Si pierdes tu propia contraseña, esto muestra otra de un solo uso para `admin`:

```sh
docker compose exec room-server node room-server.mjs reset-admin
```

Con `docker run`, es `docker exec mc-room-server node room-server.mjs reset-admin`.

:::caution[No pongas el panel en internet]
Los jugadores nunca lo necesitan. Para abrirlo desde otro ordenador, usa el túnel SSH de [la configuración](#configurarlo),
no un puerto más abierto.
:::

## Actualizarlo

```sh
docker compose pull
docker compose up -d
```

Las salas abiertas siguen abiertas: los jugadores se reconectan cuando vuelve el servidor.

Todos los jugadores de una sala necesitan la versión del juego del anfitrión. Si tu grupo actualiza a la vez, `latest`
sirve. Si no, usa como etiqueta la versión de tu grupo (`mc-room-server:1.7.0`) y cámbiala cuando actualicéis todos. El
juego te avisa si la versión del servidor no es la tuya.

Con `docker run`, descarga la imagen nueva, elimina el contenedor anterior con `docker rm -f mc-room-server` y repite el
mismo comando. El volumen conserva las salas.

## Hacer una copia

Las salas duran solo mientras alguien las usa, pero conviene guardar la contraseña y el acceso de los jugadores. Copia
todo el volumen de datos con el servidor parado. Ejecuta esto en la carpeta donde está tu archivo de Compose:

```sh
docker compose stop room-server
docker run --rm --volumes-from "$(docker compose ps -aq room-server)" -v "${PWD}/room-backup:/backup" alpine cp -a /data/. /backup/
docker compose start room-server
```

Para recuperar la copia, ejecuta esto en la misma carpeta. Sustituye todo lo que el servidor tiene ahora. En una máquina
nueva, copia antes `room-backup` junto al archivo de Compose e inicia el servidor una vez. Si ese archivo tiene
`external: true`, ejecuta `docker volume create mc-room-data` antes de iniciarlo. Si falta la copia, el comando se
detiene y no borra nada.

```sh
docker compose stop room-server
docker run --rm --volumes-from "$(docker compose ps -aq room-server)" -v "${PWD}/room-backup:/backup" alpine sh -c "ls /backup/* && rm -rf /data/* && cp -a /backup/. /data/ && chown -R 1000:1000 /data"
docker compose start room-server
```

Con `docker run`, escribe `--volumes-from mc-room-server` en los dos comandos, y para e inicia el servidor con
`docker stop mc-room-server` y `docker start mc-room-server`.

Guarda la copia en privado, porque contiene la contraseña. Un servidor que arranca sin `access.json` vuelve a pedir la
contraseña a todos, y crea una nueva si no pusiste ninguna.

## Qué saber antes de jugar en uno

- **El dueño puede leer las salas.** Quien ejecuta un servidor puede leer las partidas que se juegan en él, el chat y los
  nombres en línea. Juega en el servidor de alguien de confianza.
- **Aún sin cambio de anfitrión.** En el servidor oficial, otro jugador toma el papel de anfitrión cuando este se va. En
  tu servidor, la partida espera a que vuelva. Si el anfitrión cierra la sala, cada jugador conserva la partida como
  partida en solitario.
- **Ahí no se comprueban cuentas.** Iniciar sesión y la sincronización en la nube siguen en el servidor oficial.

## Partidas en red local (previsto)

Ya puedes jugar en casa con [un servidor en tu red](#en-tu-red-de-casa). Lo que viene no necesita Docker. Previsto en [#956](https://github.com/quincarter/marvel-champions-digital-game/issues/956) (en inglés): las apps de Windows, macOS y Linux ejecutan este mismo servidor en el ordenador del
anfitrión, para que los amigos de la misma red jueguen sin internet.

- Las apps de escritorio alojan partidas en red local y las encuentran solas. Android las encuentra y se une.
- Las versiones web e iOS se unen escribiendo la dirección donde la plataforma lo permite. Los navegadores no pueden
  descubrir dispositivos de la red, y una página segura no puede abrir una conexión simple a una dirección local, así que
  al principio esto es limitado.
- Si el anfitrión se va, la sala se va con él, y cada jugador conserva su copia como partida en solitario.

## Un anfitrión siempre encendido (previsto)

Previsto en [#1396](https://github.com/quincarter/marvel-champions-digital-game/issues/1396) (en inglés): tu servidor ejecuta el motor de reglas y es el anfitrión de la partida, así que todos
los jugadores son asientos y la partida sigue aunque se bloquee el teléfono de alguien. También es lo que permitiría que
Civil War competitivo lo oculte todo a todos, anfitrión incluido ([#924](https://github.com/quincarter/marvel-champions-digital-game/issues/924)). El servidor oficial no puede hacerlo: el
motor no cabe en el plan gratuito de Cloudflare.
