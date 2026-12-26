import { L, s, n } from "./_kit.mjs";
export const d3 = true;
export const meta = {
  id: "agentic-2-2", topic: "2.2",
  title: L("Транспорты и вход через OAuth", "Transports and OAuth sign-in", "Transportes y acceso con OAuth"),
  cap: L("Слева локальный сервер (stdio) на компьютере пользователя, справа удалённый (Streamable HTTP) по ссылке. Внизу — вход: пользователь один раз разрешает доступ, хост получает токен и показывает его серверу.",
    "Left: a local server (stdio) on the user's computer; right: a remote one (Streamable HTTP) at a link. Below, sign-in: the user grants access once, the host gets a token and shows it to the server.",
    "Izquierda: un servidor local (stdio) en el ordenador del usuario; derecha: uno remoto (Streamable HTTP) en un enlace. Abajo, el acceso: el usuario autoriza una vez, el host recibe un token y lo muestra al servidor."),
  nodes: [
    n("stdio", "stdio|local|локальн", L("Локально: stdio", "Local: stdio", "Local: stdio"), L("Программа на компьютере; хост запускает её и общается через ввод-вывод", "A program on the computer; the host starts it and talks over standard input/output", "Un programa en el ordenador; el host lo lanza y habla por entrada/salida estándar")),
    n("http", "HTTP|remote|удалённ|remoto|link|ссылк|enlace|Streamable", L("Удалённо: HTTP", "Remote: HTTP", "Remoto: HTTP"), L("Сервер в интернете по адресу; подключают одной ссылкой", "A server on the internet at an address; connected with one link", "Un servidor en internet en una dirección; se conecta con un enlace")),
    n("consent", "OAuth|allow|разреш|autoriz|Google|consent", L("Разрешение (OAuth)", "Consent (OAuth)", "Autorización (OAuth)"), L("Как «Войти через Google»: пользователь один раз разрешает доступ", "Like \"Sign in with Google\": the user grants access once", "Como «Iniciar sesión con Google»: el usuario autoriza una vez")),
    n("token", "token|токен|access|доступ|acceso", L("Токен доступа", "Access token", "Token de acceso"), L("Хост показывает токен серверу при каждом запросе", "The host shows the token to the server on every request", "El host muestra el token al servidor en cada petición")),
    n("apikey", "API key|API-ключ|clave API|header|заголов|cabecera", L("API-ключ", "API key", "Clave API"), L("Простой вариант: ключ в заголовке запроса", "The simple option: a key in the request header", "La opción simple: una clave en la cabecera de la petición")),
  ],
  steps: [
    s("stdio", ["loc"], "MCP-сервер подключают двумя способами. Локально (stdio): сервер — программа на компьютере пользователя, хост запускает её и общается через стандартный ввод и вывод.", "An MCP server connects in two ways. Locally (stdio): the server is a program on the user's computer; the host starts it and talks over standard input and output.", "Un servidor MCP se conecta de dos formas. En local (stdio): el servidor es un programa en el ordenador del usuario; el host lo lanza y habla por entrada y salida estándar."),
    s("http", ["rem"], "Удалённо (Streamable HTTP): сервер живёт в интернете, хост ходит к нему по HTTP. Это удобнее: подключают одной ссылкой, ставить ничего не нужно.", "Remotely (Streamable HTTP): the server lives on the internet and the host calls it over HTTP. It's easier: one link, nothing to install.", "En remoto (Streamable HTTP): el servidor vive en internet y el host lo llama por HTTP. Es más cómodo: un enlace y nada que instalar."),
    s("consent", ["auth"], "Удалённому серверу нужно знать, кто пришёл. Для этого MCP использует OAuth — как кнопка «Войти через Google»: пользователь один раз разрешает доступ.", "A remote server needs to know who is calling. For that MCP uses OAuth, like the \"Sign in with Google\" button: the user grants access once.", "Un servidor remoto necesita saber quién llama. Para eso MCP usa OAuth, como el botón «Iniciar sesión con Google»: el usuario autoriza una vez."),
    s("token", ["auth", "tok"], "Хост получает токен доступа и показывает его серверу при каждом запросе.", "The host gets an access token and shows it to the server on every request.", "El host recibe un token de acceso y lo muestra al servidor en cada petición."),
    s("apikey", [], "Другой простой вариант — API-ключ в заголовке запроса.", "Another simple option is an API key in the request header.", "Otra opción simple es una clave API en la cabecera de la petición."),
  ],
};
