import type { Topic } from "../types";
import type { FlowDef } from "../viz/ConceptViz";
import { bug, CMP, CODE, fill, mcq, order, P, tr, UL, VIZ, WARN, TIP, write } from "./dsl";

const HTTP_FLOW: FlowDef = {
  nodes: [
    { id: "browser", label: "Browser", sub: tr("your laptop", "ваш ноутбук", "თქვენი ლეპტოპი"), x: 10, y: 50 },
    { id: "dns", label: "DNS", sub: tr("name → IP", "имя → IP", "სახელი → IP"), x: 40, y: 15 },
    { id: "server", label: "Server", sub: tr("web app", "веб-приложение", "ვებ-აპლიკაცია"), x: 70, y: 50 },
    { id: "db", label: "Database", x: 92, y: 85 },
  ],
  steps: [
    { from: "browser", to: "dns", msg: "atlas.ge ?", say: tr("The browser asks DNS for the IP address of the domain.", "Браузер спрашивает у DNS IP-адрес домена.", "ბრაუზერი DNS-ს დომენის IP მისამართს ეკითხება.") },
    { from: "dns", to: "browser", msg: "203.0.113.7", say: tr("DNS answers with an IP address (often cached for minutes or hours).", "DNS отвечает IP-адресом (часто кешируется на минуты или часы).", "DNS IP მისამართით პასუხობს (ხშირად წუთებით ან საათებით ქეშდება).") },
    { from: "browser", to: "server", msg: "GET /lessons/7", say: tr("Over a TCP + TLS connection the browser sends an HTTP request: method, path, headers.", "По соединению TCP + TLS браузер отправляет HTTP-запрос: метод, путь, заголовки.", "TCP + TLS კავშირით ბრაუზერი HTTP მოთხოვნას აგზავნის: მეთოდი, გზა, სათაურები.") },
    { from: "server", to: "db", msg: "SELECT …", say: tr("The server's code runs the route handler, which queries the database.", "Код сервера запускает обработчик маршрута, который обращается к базе.", "სერვერის კოდი მარშრუტის დამმუშავებელს უშვებს, რომელიც ბაზას მიმართავს.") },
    { from: "db", to: "server", msg: "rows", say: tr("The database returns rows.", "База возвращает строки.", "ბაზა სტრიქონებს აბრუნებს.") },
    { from: "server", to: "browser", msg: "200 OK + HTML/JSON", say: tr("The server replies with a status code, headers and a body. The browser renders it.", "Сервер отвечает кодом состояния, заголовками и телом. Браузер отображает ответ.", "სერვერი სტატუსის კოდით, სათაურებით და სხეულით პასუხობს. ბრაუზერი პასუხს აჩვენებს.") },
  ],
};

const AUTH_FLOW: FlowDef = {
  nodes: [
    { id: "client", label: "Client", x: 10, y: 50 },
    { id: "api", label: "API", x: 55, y: 50 },
    { id: "users", label: "Users DB", sub: tr("password hashes", "хеши паролей", "პაროლების ჰეშები"), x: 90, y: 20 },
  ],
  steps: [
    { from: "client", to: "api", msg: "POST /login {email, password}", say: tr("Credentials travel once, over HTTPS only.", "Учётные данные передаются один раз и только по HTTPS.", "მონაცემები ერთხელ გადაიცემა, მხოლოდ HTTPS-ით.") },
    { from: "api", to: "users", msg: "find user", say: tr("The server loads the stored hash for that email.", "Сервер загружает сохранённый хеш для этой почты.", "სერვერი ამ ფოსტისთვის შენახულ ჰეშს ტვირთავს.") },
    { from: "users", to: "api", msg: "bcrypt hash", say: tr("It hashes the submitted password with the same salt and compares. The plain password is never stored.", "Он хеширует присланный пароль с той же солью и сравнивает. Пароль в открытом виде никогда не хранится.", "ის გამოგზავნილ პაროლს იმავე მარილით ჰეშავს და ადარებს. ღია პაროლი არასოდეს ინახება.") },
    { from: "api", to: "client", msg: "Set-Cookie: session=…", say: tr("On success the server issues a session cookie (HttpOnly, Secure) or a signed token.", "При успехе сервер выдаёт сессионную cookie (HttpOnly, Secure) или подписанный токен.", "წარმატებისას სერვერი სესიის cookie-ს (HttpOnly, Secure) ან ხელმოწერილ ტოკენს გასცემს.") },
    { from: "client", to: "api", msg: "GET /me + cookie", say: tr("Later requests carry the cookie; the server checks it on every request (authentication) and checks permissions (authorization).", "Последующие запросы несут cookie; сервер проверяет её на каждом запросе (аутентификация) и проверяет права (авторизация).", "შემდეგი მოთხოვნები cookie-ს ატარებს; სერვერი მას ყოველ მოთხოვნაზე ამოწმებს (ავთენტიფიკაცია) და უფლებებს ამოწმებს (ავტორიზაცია).") },
  ],
};

const LAYERS_FLOW: FlowDef = {
  nodes: [
    { id: "client", label: "Client", x: 8, y: 50 },
    { id: "route", label: "Router / controller", sub: tr("HTTP in, HTTP out", "HTTP на входе и выходе", "HTTP შესავალი და გამოსავალი"), x: 32, y: 50 },
    { id: "service", label: "Service", sub: tr("business rules", "бизнес-правила", "ბიზნეს-წესები"), x: 57, y: 50 },
    { id: "repo", label: "Repository", sub: tr("data access", "доступ к данным", "მონაცემებზე წვდომა"), x: 80, y: 50 },
    { id: "db", label: "DB", x: 95, y: 85 },
  ],
  steps: [
    { from: "client", to: "route", msg: "POST /orders", say: tr("The controller parses and validates the request — nothing more.", "Контроллер разбирает и проверяет запрос — и только.", "კონტროლერი მოთხოვნას შლის და ამოწმებს — მეტი არაფერი.") },
    { from: "route", to: "service", msg: "place_order(cmd)", say: tr("The service applies business rules: stock, limits, prices. It knows nothing about HTTP.", "Сервис применяет бизнес-правила: остатки, лимиты, цены. О HTTP он ничего не знает.", "სერვისი ბიზნეს-წესებს იყენებს: მარაგი, ლიმიტები, ფასები. HTTP-ზე არაფერი იცის.") },
    { from: "service", to: "repo", msg: "save(order)", say: tr("The repository hides SQL behind methods, so storage can change without touching rules.", "Репозиторий прячет SQL за методами, поэтому хранилище можно менять, не трогая правила.", "რეპოზიტორი SQL-ს მეთოდებს მიღმა მალავს, ამიტომ საცავის შეცვლა წესების შეუხებლად შეიძლება.") },
    { from: "repo", to: "db", msg: "INSERT …", say: tr("Only this layer talks to the database.", "Только этот слой общается с базой.", "მხოლოდ ეს ფენა ესაუბრება ბაზას.") },
    { from: "route", to: "client", msg: "201 Created", say: tr("The controller turns the result into an HTTP response.", "Контроллер превращает результат в HTTP-ответ.", "კონტროლერი შედეგს HTTP პასუხად აქცევს.") },
  ],
};

export const ENGINEERING: Topic[] = [
  {
    id: "git",
    area: "engineering",
    title: tr("Git and version control", "Git и контроль версий", "Git და ვერსიების კონტროლი"),
    summary: tr("Snapshots of your project you can compare, branch, merge and undo.", "Снимки проекта, которые можно сравнивать, ветвить, сливать и откатывать.", "პროექტის სნეპშოტები, რომელთა შედარება, დატოტვა, შერწყმა და გაუქმება შეიძლება."),
    prereqs: ["debugging"],
    minutes: 14,
    body: [
      P(
        "Git records **commits**: snapshots of every tracked file plus a message and a pointer to the parent commit. A **branch** is just a movable name pointing at a commit, so creating one is instant. You change files, `git add` them to the **staging area**, and `git commit` to save the snapshot.",
        "Git записывает **коммиты**: снимки всех отслеживаемых файлов с сообщением и ссылкой на родительский коммит. **Ветка** — просто подвижное имя, указывающее на коммит, поэтому создаётся мгновенно. Вы меняете файлы, `git add` добавляет их в **индекс**, а `git commit` сохраняет снимок.",
        "Git **კომიტებს** იწერს: ყველა თვალყურდევნებული ფაილის სნეპშოტს შეტყობინებით და მშობელ კომიტზე მითითებით. **ტოტი** უბრალოდ მოძრავი სახელია, რომელიც კომიტზე მიუთითებს, ამიტომ მყისიერად იქმნება. ფაილებს ცვლით, `git add` მათ **ინდექსში** ამატებს, `git commit` კი სნეპშოტს ინახავს.",
      ),
      CODE(`
git switch -c fix-login        # new branch
git add src/auth.py
git commit -m "Reject empty passwords"
git push -u origin fix-login   # then open a pull request
git log --oneline --graph      # see history
git restore src/auth.py        # discard uncommitted edits to a file
`, "bash"),
      UL(
        tr("**Merge** joins two branches with a merge commit; **rebase** replays your commits on top of another branch for a straight history.", "**Merge** объединяет две ветки коммитом слияния; **rebase** переигрывает ваши коммиты поверх другой ветки ради прямой истории.", "**Merge** ორ ტოტს შერწყმის კომიტით აერთიანებს; **rebase** თქვენს კომიტებს სხვა ტოტის თავზე იმეორებს სწორი ისტორიისთვის."),
        tr("A **conflict** happens when both branches changed the same lines; Git asks you to choose.", "**Конфликт** возникает, когда обе ветки изменили одни и те же строки; Git просит выбрать.", "**კონფლიქტი** ხდება, როცა ორივე ტოტმა ერთი და იგივე სტრიქონები შეცვალა; Git გთხოვთ აირჩიოთ."),
        tr("Never commit secrets (`.env`, keys). Once pushed they are in history forever; rotate the key instead.", "Никогда не коммитьте секреты (`.env`, ключи). После push они навсегда в истории; меняйте ключ.", "არასოდეს დაკომიტოთ საიდუმლოებები (`.env`, გასაღებები). push-ის შემდეგ ისინი სამუდამოდ ისტორიაშია; გასაღები შეცვალეთ."),
      ),
    ],
    exercises: [
      order(
        "git-1",
        "beginner",
        tr("Order the steps to contribute a fix to a team project.", "Расположите шаги, чтобы внести исправление в командный проект.", "დაალაგეთ ნაბიჯები გუნდურ პროექტში შესწორების შესატანად."),
        [
          tr("Create a branch: `git switch -c fix-typo`", "Создать ветку: `git switch -c fix-typo`", "ტოტის შექმნა: `git switch -c fix-typo`"),
          tr("Edit the files", "Изменить файлы", "ფაილების რედაქტირება"),
          tr("Stage them: `git add`", "Добавить в индекс: `git add`", "ინდექსში დამატება: `git add`"),
          tr("Commit with a clear message", "Закоммитить с понятным сообщением", "კომიტი გასაგები შეტყობინებით"),
          tr("Push and open a pull request for review", "Отправить и открыть pull request на ревью", "push და pull request-ის გახსნა რევიუსთვის"),
        ],
        [tr("Work happens on a branch, then gets reviewed.", "Работа идёт в ветке, затем проходит ревью.", "სამუშაო ტოტში მიმდინარეობს, შემდეგ რევიუს გადის.")],
        tr("Branch → edit → stage → commit → push + PR. Main stays working while your change is reviewed.", "Ветка → правка → индекс → коммит → push + PR. Основная ветка остаётся рабочей, пока изменение на ревью.", "ტოტი → რედაქტირება → ინდექსი → კომიტი → push + PR. მთავარი ტოტი სამუშაოდ რჩება, სანამ ცვლილება რევიუზეა."),
      ),
      mcq(
        "git-2",
        "intermediate",
        tr("You pushed a commit containing an API key. What is the right first move?", "Вы запушили коммит с API-ключом. Каков правильный первый шаг?", "API გასაღებიანი კომიტი გააგზავნეთ. რა არის სწორი პირველი ნაბიჯი?"),
        [[tr("Delete the file in a new commit", "Удалить файл новым коммитом", "ფაილის წაშლა ახალი კომიტით"), false, tr("The key is still in history and may already be copied.", "Ключ остаётся в истории и, возможно, уже скопирован.", "გასაღები ისტორიაში რჩება და შესაძლოა უკვე დაკოპირებულია.")], [tr("Revoke the key and issue a new one", "Отозвать ключ и выпустить новый", "გასაღების გაუქმება და ახლის გაცემა"), true], [tr("Make the repository private", "Сделать репозиторий приватным", "რეპოზიტორიის პრივატულად გადაქცევა")], [tr("Amend the commit message", "Исправить сообщение коммита", "კომიტის შეტყობინების შესწორება")]],
        [tr("Assume someone already saw it.", "Считайте, что его уже кто-то увидел.", "ჩათვალეთ, რომ ის უკვე ვიღაცამ ნახა.")],
        tr("Bots scan public repositories within seconds. Rotate the secret first; cleaning history is secondary.", "Боты сканируют публичные репозитории за секунды. Сначала замените секрет; чистка истории вторична.", "ბოტები საჯარო რეპოზიტორიებს წამებში ათვალიერებს. ჯერ საიდუმლო შეცვალეთ; ისტორიის გაწმენდა მეორეხარისხოვანია."),
      ),
    ],
  },
  {
    id: "networking",
    area: "engineering",
    title: tr("Networking basics", "Основы сетей", "ქსელების საფუძვლები"),
    summary: tr("IP addresses, ports, TCP vs UDP, DNS and TLS: how bytes cross the internet.", "IP-адреса, порты, TCP и UDP, DNS и TLS: как байты пересекают интернет.", "IP მისამართები, პორტები, TCP და UDP, DNS და TLS: როგორ კვეთს ბაიტები ინტერნეტს."),
    prereqs: ["io"],
    minutes: 14,
    body: [
      P(
        "Every machine on a network has an **IP address**; a **port** picks the program on that machine (443 for HTTPS, 5432 for PostgreSQL). **TCP** gives a reliable, ordered byte stream with retransmission — web pages, email. **UDP** sends independent packets with no guarantees — video calls and games prefer fresh data to perfect data.",
        "У каждой машины в сети есть **IP-адрес**; **порт** выбирает программу на ней (443 для HTTPS, 5432 для PostgreSQL). **TCP** даёт надёжный упорядоченный поток байтов с повторной передачей — веб-страницы, почта. **UDP** отправляет независимые пакеты без гарантий — видеозвонки и игры предпочитают свежие данные идеальным.",
        "ქსელში ყოველ მანქანას **IP მისამართი** აქვს; **პორტი** მასზე პროგრამას ირჩევს (443 HTTPS-ისთვის, 5432 PostgreSQL-ისთვის). **TCP** საიმედო, მოწესრიგებულ ბაიტების ნაკადს იძლევა ხელახალი გადაცემით — ვებგვერდები, ფოსტა. **UDP** დამოუკიდებელ პაკეტებს გარანტიების გარეშე აგზავნის — ვიდეოზარები და თამაშები ახალ მონაცემებს სრულყოფილს ამჯობინებს.",
      ),
      P(
        "**DNS** turns names into IP addresses. **TLS** encrypts the connection and proves the server's identity with a certificate — the padlock in HTTPS. Data travels in layers: your HTTP message rides inside TLS, inside TCP, inside IP packets, inside Wi-Fi or Ethernet frames.",
        "**DNS** превращает имена в IP-адреса. **TLS** шифрует соединение и доказывает подлинность сервера сертификатом — замок в HTTPS. Данные идут слоями: ваше HTTP-сообщение едет внутри TLS, внутри TCP, внутри IP-пакетов, внутри кадров Wi-Fi или Ethernet.",
        "**DNS** სახელებს IP მისამართებად აქცევს. **TLS** კავშირს შიფრავს და სერვერის ნამდვილობას სერტიფიკატით ამტკიცებს — ბოქლომი HTTPS-ში. მონაცემები ფენებად მოძრაობს: თქვენი HTTP შეტყობინება TLS-ში, TCP-ში, IP პაკეტებში, Wi-Fi-ის ან Ethernet-ის კადრებში მოგზაურობს.",
      ),
      VIZ("flow", { flow: HTTP_FLOW, caption: tr("Step through what happens when you open a lesson page.", "Пройдите по шагам, что происходит при открытии страницы урока.", "ნაბიჯ-ნაბიჯ გაიარეთ, რა ხდება გაკვეთილის გვერდის გახსნისას.") }),
    ],
    exercises: [
      mcq(
        "networking-1",
        "beginner",
        tr("A live video call drops a packet. What should happen?", "В видеозвонке потерялся пакет. Что должно произойти?", "ცოცხალ ვიდეოზარში პაკეტი დაიკარგა. რა უნდა მოხდეს?"),
        [[tr("Pause until it is resent (TCP behaviour)", "Пауза до повторной отправки (поведение TCP)", "პაუზა ხელახლა გაგზავნამდე (TCP ქცევა)"), false, tr("Waiting makes the call lag; old video is useless.", "Ожидание создаёт задержку; старое видео бесполезно.", "ლოდინი ზარს აყოვნებს; ძველი ვიდეო უსარგებლოა.")], [tr("Skip it and show the next frame (UDP behaviour)", "Пропустить и показать следующий кадр (поведение UDP)", "გამოტოვება და შემდეგი კადრის ჩვენება (UDP ქცევა)"), true], [tr("Restart the call", "Перезапустить звонок", "ზარის თავიდან დაწყება")], [tr("Switch to DNS", "Переключиться на DNS", "DNS-ზე გადართვა")]],
        [tr("Is late data still useful in real time?", "Полезны ли опоздавшие данные в реальном времени?", "სასარგებლოა დაგვიანებული მონაცემები რეალურ დროში?")],
        tr("Real-time media prefers UDP-based protocols: a small glitch beats a growing delay.", "Медиа в реальном времени предпочитают протоколы на UDP: небольшой сбой лучше растущей задержки.", "რეალური დროის მედია UDP-ზე დაფუძნებულ პროტოკოლებს ამჯობინებს: პატარა ხარვეზი მზარდ დაყოვნებას სჯობს."),
      ),
      order(
        "networking-2",
        "intermediate",
        tr("Order what happens when you type a URL and press Enter.", "Расположите, что происходит, когда вы вводите URL и нажимаете Enter.", "დაალაგეთ, რა ხდება, როცა URL-ს აკრეფთ და Enter-ს აჭერთ."),
        [
          tr("DNS lookup: domain → IP address", "Запрос DNS: домен → IP-адрес", "DNS მოთხოვნა: დომენი → IP მისამართი"),
          tr("TCP connection to port 443", "TCP-соединение с портом 443", "TCP კავშირი 443 პორტთან"),
          tr("TLS handshake and certificate check", "TLS-рукопожатие и проверка сертификата", "TLS ხელის ჩამორთმევა და სერტიფიკატის შემოწმება"),
          tr("HTTP request sent", "Отправка HTTP-запроса", "HTTP მოთხოვნის გაგზავნა"),
          tr("HTTP response received and rendered", "Получение и отображение HTTP-ответа", "HTTP პასუხის მიღება და ჩვენება"),
        ],
        [tr("You need an address before you can connect, and a secure channel before sending.", "Нужен адрес, прежде чем подключиться, и защищённый канал, прежде чем отправлять.", "დაკავშირებამდე მისამართი გჭირდებათ, გაგზავნამდე კი დაცული არხი.")],
        tr("Name → connection → encryption → request → response.", "Имя → соединение → шифрование → запрос → ответ.", "სახელი → კავშირი → დაშიფვრა → მოთხოვნა → პასუხი."),
      ),
    ],
  },
  {
    id: "http",
    area: "engineering",
    title: tr("HTTP", "HTTP", "HTTP"),
    summary: tr("The request/response protocol of the web: methods, status codes, headers.", "Протокол запрос/ответ в вебе: методы, коды состояния, заголовки.", "ვების მოთხოვნა/პასუხის პროტოკოლი: მეთოდები, სტატუსის კოდები, სათაურები."),
    prereqs: ["networking"],
    minutes: 14,
    body: [
      P(
        "An HTTP **request** has a method, a path, headers and an optional body. The **response** has a status code, headers and a body. HTTP is **stateless**: each request stands alone, so logins are remembered with cookies or tokens.",
        "HTTP-**запрос** содержит метод, путь, заголовки и необязательное тело. **Ответ** — код состояния, заголовки и тело. HTTP **не хранит состояние**: каждый запрос самостоятелен, поэтому вход запоминается через cookie или токены.",
        "HTTP **მოთხოვნას** აქვს მეთოდი, გზა, სათაურები და არასავალდებულო სხეული. **პასუხს** — სტატუსის კოდი, სათაურები და სხეული. HTTP **მდგომარეობას არ ინახავს**: ყოველი მოთხოვნა დამოუკიდებელია, ამიტომ შესვლა cookie-ებით ან ტოკენებით ახსოვს.",
      ),
      CODE(`
POST /api/tasks HTTP/1.1
Host: atlas.example
Content-Type: application/json
Authorization: Bearer eyJhbGciOi...

{"title": "Revise heaps", "due": "2026-12-14"}

HTTP/1.1 201 Created
Location: /api/tasks/42
Content-Type: application/json

{"id": 42, "title": "Revise heaps", "done": false}
`, "http"),
      CMP(
        [tr("Method", "Метод", "მეთოდი"), tr("Meaning", "Смысл", "მნიშვნელობა"), tr("Safe to repeat?", "Можно повторять?", "გამეორება უსაფრთხოა?")],
        [tr("GET", "GET", "GET"), tr("Read a resource", "Прочитать ресурс", "რესურსის წაკითხვა"), tr("Yes (no side effects)", "Да (без побочных эффектов)", "კი (გვერდითი ეფექტების გარეშე)")],
        [tr("POST", "POST", "POST"), tr("Create / perform an action", "Создать / выполнить действие", "შექმნა / მოქმედების შესრულება"), tr("No — may create duplicates", "Нет — может создать дубликаты", "არა — შეიძლება დუბლიკატები შექმნას")],
        [tr("PUT", "PUT", "PUT"), tr("Replace a resource", "Заменить ресурс", "რესურსის ჩანაცვლება"), tr("Yes (idempotent)", "Да (идемпотентен)", "კი (იდემპოტენტური)")],
        [tr("PATCH", "PATCH", "PATCH"), tr("Change part of a resource", "Изменить часть ресурса", "რესურსის ნაწილის შეცვლა"), tr("Depends", "Зависит", "დამოკიდებულია")],
        [tr("DELETE", "DELETE", "DELETE"), tr("Remove a resource", "Удалить ресурс", "რესურსის წაშლა"), tr("Yes (idempotent)", "Да (идемпотентен)", "კი (იდემპოტენტური)")],
      ),
      UL(
        tr("**2xx** success (200 OK, 201 Created, 204 No Content)", "**2xx** успех (200 OK, 201 Created, 204 No Content)", "**2xx** წარმატება (200 OK, 201 Created, 204 No Content)"),
        tr("**3xx** redirect (301 moved permanently, 304 not modified)", "**3xx** перенаправление (301 перемещён навсегда, 304 не изменён)", "**3xx** გადამისამართება (301 სამუდამოდ გადატანილია, 304 არ შეცვლილა)"),
        tr("**4xx** the client's fault (400 bad request, 401 not logged in, 403 forbidden, 404 not found, 429 too many requests)", "**4xx** ошибка клиента (400 плохой запрос, 401 не выполнен вход, 403 запрещено, 404 не найдено, 429 слишком много запросов)", "**4xx** კლიენტის შეცდომა (400 ცუდი მოთხოვნა, 401 შესვლა არ არის, 403 აკრძალულია, 404 ვერ მოიძებნა, 429 მეტისმეტად ბევრი მოთხოვნა)"),
        tr("**5xx** the server's fault (500 internal error, 502 bad gateway, 503 unavailable)", "**5xx** ошибка сервера (500 внутренняя ошибка, 502 плохой шлюз, 503 недоступен)", "**5xx** სერვერის შეცდომა (500 შიდა შეცდომა, 502 ცუდი შლუზი, 503 მიუწვდომელია)"),
      ),
    ],
    exercises: [
      mcq(
        "http-1",
        "beginner",
        tr("A logged-in student tries to open another student's grades. Which status fits?", "Вошедший ученик пытается открыть оценки другого ученика. Какой код подходит?", "შესული მოსწავლე სხვა მოსწავლის ქულების გახსნას ცდილობს. რომელი კოდი ერგება?"),
        [["401 Unauthorized", false, tr("401 means \"we do not know who you are\" — but they are logged in.", "401 означает «мы не знаем, кто вы», а ученик вошёл.", "401 ნიშნავს „არ ვიცით, ვინ ხართ“ — მოსწავლე კი შესულია.")], ["403 Forbidden", true], ["404 Not Found"], ["500 Internal Server Error"]],
        [tr("Authentication succeeded; authorization did not.", "Аутентификация прошла, авторизация — нет.", "ავთენტიფიკაცია გაიარა, ავტორიზაცია — არა.")],
        tr("403: the server knows who you are and refuses. (Some APIs return 404 to avoid revealing that the record exists.)", "403: сервер знает, кто вы, и отказывает. (Некоторые API возвращают 404, чтобы не раскрывать, что запись существует.)", "403: სერვერმა იცის, ვინ ხართ, და უარს ამბობს. (ზოგი API 404-ს აბრუნებს, რომ ჩანაწერის არსებობა არ გაამჟღავნოს.)"),
      ),
      write(
        "http-2",
        "intermediate",
        tr("Write `parse_request(raw)` that turns the first line and headers of an HTTP request into `[method, path, headers_dict]` (header names lower-cased).", "Напишите `parse_request(raw)`, превращающую первую строку и заголовки HTTP-запроса в `[method, path, headers_dict]` (имена заголовков в нижнем регистре).", "დაწერეთ `parse_request(raw)`, რომელიც HTTP მოთხოვნის პირველ სტრიქონსა და სათაურებს `[method, path, headers_dict]`-ად აქცევს (სათაურების სახელები პატარა ასოებით)."),
        {
          fn: "parse_request",
          starter: "def parse_request(raw):\n    pass",
          tests: [["'GET /lessons?id=7 HTTP/1.1\\r\\nHost: atlas.ge\\r\\nAccept: text/html\\r\\n\\r\\n'", "['GET', '/lessons?id=7', {'host': 'atlas.ge', 'accept': 'text/html'}]"], ["'DELETE /tasks/3 HTTP/1.1\\r\\n\\r\\n'", "['DELETE', '/tasks/3', {}]"]],
          solution: "def parse_request(raw):\n    head = raw.split('\\r\\n\\r\\n', 1)[0]\n    lines = head.split('\\r\\n')\n    method, path, _version = lines[0].split(' ')\n    headers = {}\n    for line in lines[1:]:\n        name, value = line.split(':', 1)\n        headers[name.strip().lower()] = value.strip()\n    return [method, path, headers]",
        },
        [tr("Lines end with `\\r\\n`; a blank line ends the headers.", "Строки заканчиваются на `\\r\\n`; пустая строка завершает заголовки.", "სტრიქონები `\\r\\n`-ით მთავრდება; ცარიელი სტრიქონი სათაურებს ამთავრებს."), tr("Split each header on the first `:` only — values may contain colons.", "Делите заголовок только по первому `:` — значения могут содержать двоеточия.", "სათაური მხოლოდ პირველ `:`-ზე გაყავით — მნიშვნელობები შეიძლება ორწერტილს შეიცავდეს.")],
        tr("This is the first thing every web server does. Header names are case-insensitive, hence the lower-casing.", "Это первое, что делает любой веб-сервер. Имена заголовков нечувствительны к регистру, отсюда нижний регистр.", "ეს პირველია, რასაც ნებისმიერი ვებ-სერვერი აკეთებს. სათაურების სახელები რეგისტრს არ არჩევს, აქედან პატარა ასოები."),
      ),
    ],
  },
  {
    id: "json",
    area: "engineering",
    title: tr("JSON", "JSON", "JSON"),
    summary: tr("The text format APIs speak: objects, arrays, strings, numbers, booleans, null.", "Текстовый формат, на котором говорят API: объекты, массивы, строки, числа, логические значения, null.", "ტექსტური ფორმატი, რომლითაც API-ები საუბრობს: ობიექტები, მასივები, სტრიქონები, რიცხვები, ლოგიკური მნიშვნელობები, null."),
    prereqs: ["functions", "hash-tables"],
    minutes: 8,
    body: [
      P(
        "**JSON** (JavaScript Object Notation) is plain text that maps neatly onto Python dicts and lists. Keys must be double-quoted strings; there are no comments, no trailing commas, no dates (send ISO strings like `\"2026-12-10\"`).",
        "**JSON** (JavaScript Object Notation) — простой текст, который удобно ложится на словари и списки Python. Ключи — строки в двойных кавычках; нет комментариев, висячих запятых и дат (передавайте ISO-строки вроде `\"2026-12-10\"`).",
        "**JSON** (JavaScript Object Notation) უბრალო ტექსტია, რომელიც Python-ის ლექსიკონებსა და სიებზე მოხერხებულად ეწყობა. გასაღებები ორმაგ ბრჭყალებში სტრიქონებია; კომენტარები, ბოლო მძიმეები და თარიღები არ არის (გაგზავნეთ ISO სტრიქონები, როგორიცაა `\"2026-12-10\"`).",
      ),
      CODE(`
import json

text = '{"student": "Ana", "scores": [9, 10], "graduated": false, "mentor": null}'
data = json.loads(text)          # str  -> dict
data["scores"].append(8)
print(json.dumps(data, ensure_ascii=False))   # dict -> str
`),
      WARN(
        "Never build JSON (or SQL, or HTML) by gluing strings together. Use `json.dumps`: it escapes quotes and newlines correctly.",
        "Никогда не собирайте JSON (как и SQL или HTML) склейкой строк. Используйте `json.dumps`: он правильно экранирует кавычки и переносы.",
        "არასოდეს ააწყოთ JSON (ისევე როგორც SQL ან HTML) სტრიქონების შეწებებით. გამოიყენეთ `json.dumps`: ის ბრჭყალებს და ახალ სტრიქონებს სწორად აესკეიპებს.",
      ),
    ],
    exercises: [
      mcq(
        "json-1",
        "beginner",
        tr("Which is valid JSON?", "Что из этого — правильный JSON?", "რომელია სწორი JSON?"),
        [["{'name': 'Ana'}", false, tr("JSON requires double quotes.", "JSON требует двойных кавычек.", "JSON ორმაგ ბრჭყალებს მოითხოვს.")], ["{\"name\": \"Ana\", \"age\": 17}", true], ["{\"name\": \"Ana\",}"], ["{name: \"Ana\"}"]],
        [tr("Check quotes and commas.", "Проверьте кавычки и запятые.", "შეამოწმეთ ბრჭყალები და მძიმეები.")],
        tr("Double-quoted keys and strings, no trailing comma.", "Ключи и строки в двойных кавычках, без висячей запятой.", "გასაღებები და სტრიქონები ორმაგ ბრჭყალებში, ბოლო მძიმის გარეშე."),
      ),
      write(
        "json-2",
        "intermediate",
        tr("Write `average_score(text)`: `text` is a JSON array of objects with `name` and `scores`. Return a dict name → average rounded to 1 decimal (skip students with no scores).", "Напишите `average_score(text)`: `text` — JSON-массив объектов с `name` и `scores`. Верните словарь имя → среднее, округлённое до 1 знака (пропускайте учеников без оценок).", "დაწერეთ `average_score(text)`: `text` ობიექტების JSON მასივია `name` და `scores` ველებით. დააბრუნეთ ლექსიკონი სახელი → საშუალო, 1 ათწილადამდე დამრგვალებული (ქულების გარეშე მოსწავლეები გამოტოვეთ)."),
        {
          fn: "average_score",
          starter: "import json\n\n\ndef average_score(text):\n    pass",
          tests: [["'[{\"name\": \"Ana\", \"scores\": [9, 10]}, {\"name\": \"Gio\", \"scores\": [7, 8, 8]}]'", "{'Ana': 9.5, 'Gio': 7.7}"], ["'[{\"name\": \"Nino\", \"scores\": []}]'", "{}"], ["'[]'", "{}"]],
          solution: "import json\n\n\ndef average_score(text):\n    out = {}\n    for s in json.loads(text):\n        if s['scores']:\n            out[s['name']] = round(sum(s['scores']) / len(s['scores']), 1)\n    return out",
        },
        [tr("`json.loads` gives a list of dicts.", "`json.loads` даёт список словарей.", "`json.loads` ლექსიკონების სიას იძლევა.")],
        tr("Parse first, then work with ordinary Python data — never with the raw text.", "Сначала разберите, затем работайте с обычными данными Python — а не с сырым текстом.", "ჯერ გაარჩიეთ, შემდეგ ჩვეულებრივ Python მონაცემებთან იმუშავეთ — და არა ნედლ ტექსტთან."),
      ),
    ],
  },
  {
    id: "apis",
    area: "engineering",
    title: tr("REST APIs", "REST API: интерфейсы", "REST API: ინტერფეისები"),
    summary: tr("Design URLs around resources, use HTTP methods for actions, return JSON and honest status codes.", "Проектировать URL вокруг ресурсов, действия — методами HTTP, возвращать JSON и честные коды.", "URL-ების რესურსებზე დაპროექტება, მოქმედებები — HTTP მეთოდებით, JSON-ისა და პატიოსანი კოდების დაბრუნება."),
    prereqs: ["http", "json"],
    minutes: 14,
    body: [
      P(
        "An **API** is a contract other programs call. In a **REST** API, URLs name **resources** (nouns) and HTTP methods are the verbs: `GET /tasks`, `POST /tasks`, `GET /tasks/42`, `PATCH /tasks/42`, `DELETE /tasks/42`. Good APIs validate input, return consistent error bodies, paginate long lists and are versioned (`/v1/`) so clients do not break.",
        "**API** — контракт, который вызывают другие программы. В **REST** API URL называют **ресурсы** (существительные), а методы HTTP — глаголы: `GET /tasks`, `POST /tasks`, `GET /tasks/42`, `PATCH /tasks/42`, `DELETE /tasks/42`. Хорошие API проверяют ввод, возвращают единообразные ошибки, разбивают длинные списки на страницы и версионируются (`/v1/`), чтобы клиенты не ломались.",
        "**API** კონტრაქტია, რომელსაც სხვა პროგრამები იძახებს. **REST** API-ში URL-ები **რესურსებს** (არსებით სახელებს) ასახელებს, HTTP მეთოდები კი ზმნებია: `GET /tasks`, `POST /tasks`, `GET /tasks/42`, `PATCH /tasks/42`, `DELETE /tasks/42`. კარგი API შესავალს ამოწმებს, შეცდომებს ერთნაირად აბრუნებს, გრძელ სიებს გვერდებად ყოფს და ვერსიონირებულია (`/v1/`), რომ კლიენტები არ დაზიანდეს.",
      ),
      VIZ("flow", { flow: LAYERS_FLOW, caption: tr("A request through a well-layered API.", "Запрос через хорошо разделённое на слои API.", "მოთხოვნა კარგად ფენებად დაყოფილ API-ში.") }),
      CODE(`
GET /v1/tasks?done=false&limit=20&cursor=abc   -> 200 {"items": [...], "next": "def"}
POST /v1/tasks {"title": ""}                    -> 422 {"error": "title must not be empty"}
GET /v1/tasks/999                               -> 404 {"error": "task not found"}
`, "http"),
    ],
    exercises: [
      mcq(
        "apis-1",
        "beginner",
        tr("Which endpoint follows REST conventions to mark task 7 as done?", "Какой эндпоинт по правилам REST отмечает задачу 7 выполненной?", "რომელი ენდპოინტი აღნიშნავს 7-ე ამოცანას შესრულებულად REST-ის წესებით?"),
        [["GET /markTaskDone?id=7", false, tr("GET must not change data; crawlers and prefetchers call GETs freely.", "GET не должен менять данные; краулеры и предзагрузка свободно вызывают GET.", "GET მონაცემებს არ უნდა ცვლიდეს; კრაულერები და წინასწარი ჩატვირთვა GET-ს თავისუფლად იძახებს.")], ["PATCH /tasks/7 {\"done\": true}", true], ["POST /tasks/7/delete"], ["PUT /done/7"]],
        [tr("Noun in the URL, verb in the method.", "Существительное в URL, глагол в методе.", "არსებითი სახელი URL-ში, ზმნა მეთოდში.")],
        tr("PATCH updates part of an existing resource identified by its URL.", "PATCH обновляет часть существующего ресурса, заданного его URL.", "PATCH URL-ით განსაზღვრული არსებული რესურსის ნაწილს აახლებს."),
      ),
      mcq(
        "apis-2",
        "intermediate",
        tr("Why paginate `GET /students` instead of returning all 200,000 rows?", "Зачем разбивать `GET /students` на страницы, а не возвращать все 200 000 строк?", "რატომ დავყოთ `GET /students` გვერდებად და არ დავაბრუნოთ 200 000-ვე სტრიქონი?"),
        [[tr("Memory, response time and bandwidth stay bounded no matter how the data grows", "Память, время ответа и трафик остаются ограниченными при любом росте данных", "მეხსიერება, პასუხის დრო და ტრაფიკი შეზღუდული რჩება მონაცემების ნებისმიერი ზრდისას"), true], [tr("JSON cannot hold more than 1,000 items", "JSON не вмещает больше 1000 элементов", "JSON 1000-ზე მეტ ელემენტს ვერ იტევს")], [tr("HTTP forbids large responses", "HTTP запрещает большие ответы", "HTTP დიდ პასუხებს კრძალავს")], [tr("To hide data from users", "Чтобы скрыть данные от пользователей", "მომხმარებლებისთვის მონაცემების დასამალად")]],
        [tr("What happens next year when there are 2 million rows?", "Что будет через год, когда строк станет 2 миллиона?", "რა მოხდება მომავალ წელს, როცა 2 მილიონი სტრიქონი იქნება?")],
        tr("Pagination keeps each request O(page size) instead of O(table size).", "Пагинация держит каждый запрос в O(размер страницы), а не O(размер таблицы).", "გვერდებად დაყოფა ყოველ მოთხოვნას O(გვერდის ზომა)-ში ინარჩუნებს და არა O(ცხრილის ზომა)-ში."),
      ),
    ],
  },
  {
    id: "databases",
    area: "engineering",
    title: tr("Databases", "Базы данных", "მონაცემთა ბაზები"),
    summary: tr("Durable, concurrent, queryable storage: relational vs key-value vs document, indexes and transactions.", "Надёжное, многопользовательское, запрашиваемое хранилище: реляционные, ключ-значение, документные, индексы и транзакции.", "საიმედო, მრავალმომხმარებლიანი, მოთხოვნადი საცავი: რელაციური, გასაღები-მნიშვნელობა, დოკუმენტური, ინდექსები და ტრანზაქციები."),
    prereqs: ["hash-tables", "bst"],
    minutes: 14,
    body: [
      P(
        "A file can store data; a **database** also lets many users read and write at once without corrupting it, survives crashes, and answers questions fast. **Relational** databases (PostgreSQL, SQLite) store tables with a schema; **key-value** stores (Redis) are giant hash tables; **document** stores (MongoDB) keep JSON-like records.",
        "Файл может хранить данные; **база данных** вдобавок позволяет многим пользователям одновременно читать и писать без порчи, переживает сбои и быстро отвечает на вопросы. **Реляционные** базы (PostgreSQL, SQLite) хранят таблицы со схемой; хранилища **ключ-значение** (Redis) — огромные хеш-таблицы; **документные** (MongoDB) хранят записи, похожие на JSON.",
        "ფაილს მონაცემების შენახვა შეუძლია; **მონაცემთა ბაზა** ამას გარდა ბევრ მომხმარებელს ერთდროულად წერისა და კითხვის საშუალებას აძლევს დაზიანების გარეშე, ავარიებს უძლებს და კითხვებს სწრაფად პასუხობს. **რელაციური** ბაზები (PostgreSQL, SQLite) სქემიან ცხრილებს ინახავს; **გასაღები-მნიშვნელობის** საცავები (Redis) უზარმაზარი ჰეშ-ცხრილებია; **დოკუმენტური** (MongoDB) JSON-ის მსგავს ჩანაწერებს ინახავს.",
      ),
      UL(
        tr("An **index** (usually a B-tree) turns a full table scan, O(n), into a lookup, O(log n). It speeds reads and slows writes slightly.", "**Индекс** (обычно B-дерево) превращает полный просмотр таблицы O(n) в поиск O(log n). Ускоряет чтение и немного замедляет запись.", "**ინდექსი** (ჩვეულებრივ B-ხე) ცხრილის სრულ დათვალიერებას O(n) ძებნად O(log n) აქცევს. კითხვას აჩქარებს და ჩაწერას ოდნავ ანელებს."),
        tr("A **transaction** groups changes so they all happen or none do (**ACID**): moving money between accounts must not lose half the transfer.", "**Транзакция** объединяет изменения, чтобы произошли все или ни одно (**ACID**): перевод денег между счетами не должен потерять половину.", "**ტრანზაქცია** ცვლილებებს აერთიანებს, რომ ან ყველა მოხდეს, ან არცერთი (**ACID**): ანგარიშებს შორის ფულის გადარიცხვამ ნახევარი არ უნდა დაკარგოს."),
      ),
    ],
    exercises: [
      mcq(
        "databases-1",
        "intermediate",
        tr("`SELECT * FROM patients WHERE national_id = '01001012345'` is slow on 5 million rows. Best fix?", "`SELECT * FROM patients WHERE national_id = '01001012345'` медленно работает на 5 миллионах строк. Лучшее исправление?", "`SELECT * FROM patients WHERE national_id = '01001012345'` 5 მილიონ სტრიქონზე ნელა მუშაობს. საუკეთესო გამოსავალი?"),
        [[tr("Add an index on `national_id`", "Добавить индекс по `national_id`", "`national_id`-ზე ინდექსის დამატება"), true], [tr("Buy a faster server", "Купить более быстрый сервер", "უფრო სწრაფი სერვერის ყიდვა"), false, tr("A scan is still O(n); hardware only shifts the constant.", "Просмотр всё равно O(n); железо меняет лишь константу.", "დათვალიერება მაინც O(n)-ია; აპარატურა მხოლოდ მუდმივას ცვლის.")], [tr("Cache the whole table in the browser", "Закешировать всю таблицу в браузере", "მთელი ცხრილის ბრაუზერში დაქეშვა")], [tr("Split the table into 5 tables", "Разделить таблицу на 5 таблиц", "ცხრილის 5 ცხრილად დაყოფა")]],
        [tr("How does the database find matching rows without an index?", "Как база находит строки без индекса?", "როგორ პოულობს ბაზა სტრიქონებს ინდექსის გარეშე?")],
        tr("Without an index the database checks every row. A B-tree index makes it ~23 steps for 5 million rows.", "Без индекса база проверяет каждую строку. С B-деревом — около 23 шагов на 5 миллионов строк.", "ინდექსის გარეშე ბაზა ყოველ სტრიქონს ამოწმებს. B-ხით — დაახლოებით 23 ნაბიჯი 5 მილიონ სტრიქონზე."),
      ),
      mcq(
        "databases-2",
        "beginner",
        tr("Which guarantee stops a bank transfer from debiting one account without crediting the other?", "Какая гарантия не даёт переводу списать деньги с одного счёта, не зачислив на другой?", "რომელი გარანტია არ აძლევს გადარიცხვას ერთი ანგარიშიდან ჩამოჭრის საშუალებას მეორეზე ჩარიცხვის გარეშე?"),
        [[tr("Atomicity", "Атомарность", "ატომურობა"), true], [tr("Indexing", "Индексация", "ინდექსაცია")], [tr("Normalization", "Нормализация", "ნორმალიზაცია")], [tr("Caching", "Кеширование", "ქეშირება")]],
        [tr("All or nothing.", "Всё или ничего.", "ყველაფერი ან არაფერი.")],
        tr("Atomicity (the A in ACID) means a transaction's changes are applied completely or not at all.", "Атомарность (A в ACID) означает, что изменения транзакции применяются целиком или никак.", "ატომურობა (A ACID-ში) ნიშნავს, რომ ტრანზაქციის ცვლილებები ან სრულად სრულდება, ან საერთოდ არა."),
      ),
    ],
  },
  {
    id: "sql",
    area: "engineering",
    title: tr("SQL", "SQL", "SQL"),
    summary: tr("Ask a relational database for exactly the rows you need: SELECT, WHERE, JOIN, GROUP BY.", "Запрашивать у реляционной базы ровно нужные строки: SELECT, WHERE, JOIN, GROUP BY.", "რელაციური ბაზიდან ზუსტად საჭირო სტრიქონების მოთხოვნა: SELECT, WHERE, JOIN, GROUP BY."),
    prereqs: ["databases"],
    minutes: 16,
    body: [
      P(
        "SQL is **declarative**: you describe the result, the database plans how to get it. A query reads like a sentence: choose columns, from tables, filter rows, group them, sort, limit.",
        "SQL **декларативен**: вы описываете результат, а база планирует, как его получить. Запрос читается как предложение: выбрать столбцы из таблиц, отфильтровать строки, сгруппировать, отсортировать, ограничить.",
        "SQL **დეკლარაციულია**: შედეგს აღწერთ, ბაზა კი გეგმავს, როგორ მიიღოს. მოთხოვნა წინადადებასავით იკითხება: სვეტების არჩევა ცხრილებიდან, სტრიქონების გაფილტვრა, დაჯგუფება, დალაგება, შეზღუდვა.",
      ),
      CODE(`
SELECT s.name, AVG(g.score) AS avg_score
FROM students AS s
JOIN grades AS g ON g.student_id = s.id
WHERE g.subject = 'math'
GROUP BY s.name
HAVING AVG(g.score) >= 8
ORDER BY avg_score DESC
LIMIT 10;
`, "sql"),
      WARN(
        "Never paste user input into SQL text: `\"... WHERE name = '\" + name + \"'\"` lets `' OR 1=1 --` read every row (**SQL injection**). Always pass values as parameters: `cur.execute(\"SELECT * FROM users WHERE name = ?\", (name,))`.",
        "Никогда не вставляйте ввод пользователя в текст SQL: `\"... WHERE name = '\" + name + \"'\"` позволяет `' OR 1=1 --` прочитать все строки (**SQL-инъекция**). Всегда передавайте значения параметрами: `cur.execute(\"SELECT * FROM users WHERE name = ?\", (name,))`.",
        "არასოდეს ჩასვათ მომხმარებლის შეყვანა SQL ტექსტში: `\"... WHERE name = '\" + name + \"'\"` `' OR 1=1 --`-ს ყველა სტრიქონის წაკითხვის საშუალებას აძლევს (**SQL ინექცია**). მნიშვნელობები ყოველთვის პარამეტრებად გადაეცით: `cur.execute(\"SELECT * FROM users WHERE name = ?\", (name,))`.",
      ),
    ],
    exercises: [
      order(
        "sql-1",
        "intermediate",
        tr("Put the clauses of a SELECT in the order they must be written.", "Расположите части SELECT в порядке их записи.", "დაალაგეთ SELECT-ის ნაწილები ჩაწერის წესრიგით."),
        [tr("SELECT", "SELECT", "SELECT"), tr("FROM … JOIN", "FROM … JOIN", "FROM … JOIN"), tr("WHERE", "WHERE", "WHERE"), tr("GROUP BY", "GROUP BY", "GROUP BY"), tr("HAVING", "HAVING", "HAVING"), tr("ORDER BY", "ORDER BY", "ORDER BY"), tr("LIMIT", "LIMIT", "LIMIT")],
        [tr("WHERE filters rows before grouping; HAVING filters groups after.", "WHERE фильтрует строки до группировки; HAVING — группы после.", "WHERE სტრიქონებს დაჯგუფებამდე ფილტრავს; HAVING — ჯგუფებს შემდეგ.")],
        tr("Written order differs from execution order: the database runs FROM, WHERE, GROUP BY, HAVING, SELECT, ORDER BY, LIMIT.", "Порядок записи отличается от порядка выполнения: база выполняет FROM, WHERE, GROUP BY, HAVING, SELECT, ORDER BY, LIMIT.", "ჩაწერის წესრიგი შესრულების წესრიგისგან განსხვავდება: ბაზა ასრულებს FROM, WHERE, GROUP BY, HAVING, SELECT, ORDER BY, LIMIT."),
      ),
      bug(
        "sql-2",
        "intermediate",
        tr("Which line makes this login vulnerable to SQL injection?", "Какая строка делает этот вход уязвимым к SQL-инъекции?", "რომელი სტრიქონი ხდის ამ შესვლას SQL ინექციისთვის მოწყვლადს?"),
        `
def find_user(cur, email):
    email = email.strip().lower()
    query = "SELECT id, hash FROM users WHERE email = '" + email + "'"
    cur.execute(query)
    return cur.fetchone()
`,
        3,
        [tr("Where does user input become part of the SQL text?", "Где ввод пользователя становится частью текста SQL?", "სად ხდება მომხმარებლის შეყვანა SQL ტექსტის ნაწილი?")],
        tr("String concatenation lets the input change the query's structure. Use `cur.execute(\"... WHERE email = ?\", (email,))`.", "Склейка строк позволяет вводу менять структуру запроса. Используйте `cur.execute(\"... WHERE email = ?\", (email,))`.", "სტრიქონების შეწებება შეყვანას მოთხოვნის სტრუქტურის შეცვლის საშუალებას აძლევს. გამოიყენეთ `cur.execute(\"... WHERE email = ?\", (email,))`."),
        { 4: tr("`execute` is fine — the damage was done when the string was built.", "`execute` в порядке — вред нанесён при сборке строки.", "`execute` წესრიგშია — ზიანი სტრიქონის აწყობისას მოხდა.") },
      ),
    ],
  },
  {
    id: "relational",
    area: "engineering",
    title: tr("Relational design", "Реляционное проектирование", "რელაციური დაპროექტება"),
    summary: tr("Primary and foreign keys, one-to-many and many-to-many, normalization.", "Первичные и внешние ключи, один-ко-многим и многие-ко-многим, нормализация.", "პირველადი და გარე გასაღებები, ერთი-ბევრთან და ბევრი-ბევრთან, ნორმალიზაცია."),
    prereqs: ["sql"],
    minutes: 14,
    body: [
      P(
        "Each table describes one kind of thing; each row has a **primary key**. Relationships are stored as **foreign keys**: a `grades.student_id` column points at `students.id` (one student, many grades). A many-to-many relationship (students ↔ courses) needs a **join table** `enrollments(student_id, course_id)`.",
        "Каждая таблица описывает один вид сущностей; у каждой строки есть **первичный ключ**. Связи хранятся **внешними ключами**: столбец `grades.student_id` указывает на `students.id` (один ученик — много оценок). Связь многие-ко-многим (ученики ↔ курсы) требует **связующей таблицы** `enrollments(student_id, course_id)`.",
        "ყოველი ცხრილი ერთი სახის საგანს აღწერს; ყოველ სტრიქონს **პირველადი გასაღები** აქვს. კავშირები **გარე გასაღებებით** ინახება: სვეტი `grades.student_id` `students.id`-ზე მიუთითებს (ერთი მოსწავლე — ბევრი ქულა). ბევრი-ბევრთან კავშირს (მოსწავლეები ↔ კურსები) **დამაკავშირებელი ცხრილი** სჭირდება `enrollments(student_id, course_id)`.",
      ),
      CODE(`
CREATE TABLE students (id SERIAL PRIMARY KEY, name TEXT NOT NULL);
CREATE TABLE courses  (id SERIAL PRIMARY KEY, title TEXT NOT NULL);
CREATE TABLE enrollments (
  student_id INT REFERENCES students(id) ON DELETE CASCADE,
  course_id  INT REFERENCES courses(id),
  PRIMARY KEY (student_id, course_id)
);
`, "sql"),
      P(
        "**Normalization** stores each fact once. If a teacher's phone number is copied into every course row, changing it means updating many rows — and forgetting one creates contradictions. Put it in a `teachers` table and reference it.",
        "**Нормализация** хранит каждый факт один раз. Если телефон учителя скопирован в каждую строку курса, его смена требует обновить много строк — а забытая строка создаёт противоречие. Вынесите его в таблицу `teachers` и ссылайтесь на неё.",
        "**ნორმალიზაცია** ყოველ ფაქტს ერთხელ ინახავს. თუ მასწავლებლის ტელეფონი ყოველი კურსის სტრიქონშია დაკოპირებული, მისი შეცვლა ბევრი სტრიქონის განახლებას მოითხოვს — დავიწყებული კი წინააღმდეგობას ქმნის. გაიტანეთ `teachers` ცხრილში და მასზე მიუთითეთ.",
      ),
    ],
    exercises: [
      mcq(
        "relational-1",
        "intermediate",
        tr("A doctor treats many patients and a patient sees many doctors. How do you model it?", "Врач лечит многих пациентов, а пациент ходит ко многим врачам. Как это смоделировать?", "ექიმი ბევრ პაციენტს მკურნალობს, პაციენტი კი ბევრ ექიმთან დადის. როგორ ავაგოთ მოდელი?"),
        [[tr("A `doctor_id` column in `patients`", "Столбец `doctor_id` в `patients`", "`doctor_id` სვეტი `patients`-ში"), false, tr("That allows only one doctor per patient.", "Так у пациента может быть лишь один врач.", "ასე პაციენტს მხოლოდ ერთი ექიმი ეყოლება.")], [tr("A comma-separated list of patient ids in `doctors`", "Список id пациентов через запятую в `doctors`", "პაციენტების id-ების მძიმით გამოყოფილი სია `doctors`-ში")], [tr("A join table `visits(doctor_id, patient_id, …)`", "Связующая таблица `visits(doctor_id, patient_id, …)`", "დამაკავშირებელი ცხრილი `visits(doctor_id, patient_id, …)`"), true], [tr("One table with all doctor and patient columns", "Одна таблица со всеми столбцами врачей и пациентов", "ერთი ცხრილი ექიმებისა და პაციენტების ყველა სვეტით")]],
        [tr("Many-to-many needs a table in the middle.", "Многие-ко-многим требует таблицы посередине.", "ბევრი-ბევრთან შუაში ცხრილს მოითხოვს.")],
        tr("The join table can also store facts about the relationship itself, such as the visit date.", "Связующая таблица может хранить и факты о самой связи, например дату визита.", "დამაკავშირებელ ცხრილს თავად კავშირის ფაქტების შენახვაც შეუძლია, მაგ. ვიზიტის თარიღის."),
      ),
      fill(
        "relational-2",
        "beginner",
        tr("Complete the column so each grade must belong to an existing student.", "Допишите столбец, чтобы каждая оценка принадлежала существующему ученику.", "დაასრულეთ სვეტი, რომ ყოველი ქულა არსებულ მოსწავლეს ეკუთვნოდეს."),
        "CREATE TABLE grades (\n  id SERIAL PRIMARY KEY,\n  student_id INT ____ students(id),\n  score INT\n);",
        ["REFERENCES", "references"],
        [tr("The SQL keyword for a foreign key in a column definition.", "Ключевое слово SQL для внешнего ключа в определении столбца.", "SQL საკვანძო სიტყვა გარე გასაღებისთვის სვეტის განსაზღვრაში.")],
        tr("`REFERENCES students(id)` makes the database reject grades for students that do not exist.", "`REFERENCES students(id)` заставляет базу отклонять оценки несуществующих учеников.", "`REFERENCES students(id)` ბაზას აიძულებს უარყოს არარსებული მოსწავლეების ქულები."),
      ),
    ],
  },
  {
    id: "auth",
    area: "engineering",
    title: tr("Authentication and authorization", "Аутентификация и авторизация", "ავთენტიფიკაცია და ავტორიზაცია"),
    summary: tr("Who are you, and what may you do? Password hashing, sessions, tokens.", "Кто вы и что вам можно? Хеширование паролей, сессии, токены.", "ვინ ხართ და რა შეგიძლიათ? პაროლების ჰეშირება, სესიები, ტოკენები."),
    prereqs: ["apis", "hash-tables"],
    minutes: 16,
    body: [
      P(
        "**Authentication** proves identity (login). **Authorization** decides what that identity may do (roles, ownership). Passwords are stored only as slow, salted hashes (bcrypt, Argon2) so a stolen database does not reveal them. After login the server issues a **session cookie** (marked HttpOnly and Secure) or a signed **token** (JWT) that later requests carry.",
        "**Аутентификация** подтверждает личность (вход). **Авторизация** решает, что этой личности можно (роли, владение). Пароли хранятся только как медленные хеши с солью (bcrypt, Argon2), чтобы украденная база их не раскрыла. После входа сервер выдаёт **сессионную cookie** (с флагами HttpOnly и Secure) или подписанный **токен** (JWT), который несут последующие запросы.",
        "**ავთენტიფიკაცია** პიროვნებას ადასტურებს (შესვლა). **ავტორიზაცია** წყვეტს, რა შეუძლია ამ პიროვნებას (როლები, მფლობელობა). პაროლები მხოლოდ ნელი, მარილიანი ჰეშებით ინახება (bcrypt, Argon2), რომ მოპარულმა ბაზამ ისინი არ გაამჟღავნოს. შესვლის შემდეგ სერვერი გასცემს **სესიის cookie-ს** (HttpOnly და Secure დროშებით) ან ხელმოწერილ **ტოკენს** (JWT), რომელსაც შემდეგი მოთხოვნები ატარებს.",
      ),
      VIZ("flow", { flow: AUTH_FLOW }),
      UL(
        tr("Rate-limit login attempts and offer two-factor authentication.", "Ограничивайте частоту попыток входа и предлагайте двухфакторную аутентификацию.", "შეზღუდეთ შესვლის მცდელობების სიხშირე და შესთავაზეთ ორფაქტორიანი ავთენტიფიკაცია."),
        tr("Check authorization on the server for every request; hiding a button in the UI is not security.", "Проверяйте авторизацию на сервере при каждом запросе; скрытая в интерфейсе кнопка — не защита.", "ავტორიზაცია სერვერზე ყოველ მოთხოვნაზე შეამოწმეთ; ინტერფეისში დამალული ღილაკი დაცვა არ არის."),
        tr("Use one generic error (\"wrong email or password\") so attackers cannot discover which emails exist.", "Используйте одну общую ошибку («неверная почта или пароль»), чтобы атакующие не узнали, какие почты существуют.", "გამოიყენეთ ერთი ზოგადი შეცდომა („არასწორი ფოსტა ან პაროლი“), რომ თავდამსხმელებმა ვერ გაიგონ, რომელი ფოსტები არსებობს."),
      ),
    ],
    exercises: [
      mcq(
        "auth-1",
        "intermediate",
        tr("Why use bcrypt instead of SHA-256 for passwords?", "Почему для паролей bcrypt, а не SHA-256?", "რატომ bcrypt და არა SHA-256 პაროლებისთვის?"),
        [[tr("bcrypt is deliberately slow and salted, so guessing billions of passwords is impractical", "bcrypt намеренно медленный и с солью, поэтому перебор миллиардов паролей непрактичен", "bcrypt განზრახ ნელია და მარილიანი, ამიტომ მილიარდობით პაროლის გამოცნობა არაპრაქტიკულია"), true], [tr("SHA-256 can be reversed", "SHA-256 можно обратить", "SHA-256-ის შებრუნება შეიძლება"), false, tr("It cannot be reversed, but it is fast — attackers simply try guesses at billions per second.", "Его нельзя обратить, но он быстрый — атакующие просто перебирают миллиарды вариантов в секунду.", "მისი შებრუნება შეუძლებელია, მაგრამ სწრაფია — თავდამსხმელები წამში მილიარდობით ვარიანტს ცდიან.")], [tr("bcrypt produces shorter hashes", "bcrypt даёт более короткие хеши", "bcrypt უფრო მოკლე ჰეშებს იძლევა")], [tr("SHA-256 is not supported in Python", "SHA-256 не поддерживается в Python", "SHA-256 Python-ში არ არის მხარდაჭერილი")]],
        [tr("What does an attacker with a stolen database do?", "Что делает атакующий с украденной базой?", "რას აკეთებს თავდამსხმელი მოპარული ბაზით?")],
        tr("Password hashing must be slow (work factor) and salted (no precomputed tables). General-purpose hashes are built to be fast.", "Хеширование паролей должно быть медленным (фактор сложности) и с солью (без заранее вычисленных таблиц). Хеши общего назначения созданы быстрыми.", "პაროლების ჰეშირება ნელი (სირთულის ფაქტორი) და მარილიანი (წინასწარ გამოთვლილი ცხრილების გარეშე) უნდა იყოს. ზოგადი დანიშნულების ჰეშები სწრაფად არის შექმნილი."),
      ),
      write(
        "auth-2",
        "advanced",
        tr("Write `can_edit(user, doc)`: admins may edit anything; others only documents they own and that are not `locked`. Both are dicts.", "Напишите `can_edit(user, doc)`: админы могут редактировать всё; остальные — только свои незаблокированные (`locked`) документы. Оба аргумента — словари.", "დაწერეთ `can_edit(user, doc)`: ადმინებს ყველაფრის რედაქტირება შეუძლიათ; სხვებს — მხოლოდ საკუთარი, დაუბლოკავი (`locked`) დოკუმენტების. ორივე ლექსიკონია."),
        {
          fn: "can_edit",
          starter: "def can_edit(user, doc):\n    pass",
          tests: [["{'id': 1, 'role': 'admin'}, {'owner': 2, 'locked': True}", "True"], ["{'id': 2, 'role': 'student'}, {'owner': 2, 'locked': False}", "True"], ["{'id': 2, 'role': 'student'}, {'owner': 2, 'locked': True}", "False"], ["{'id': 3, 'role': 'student'}, {'owner': 2, 'locked': False}", "False"]],
          solution: "def can_edit(user, doc):\n    if user['role'] == 'admin':\n        return True\n    return doc['owner'] == user['id'] and not doc['locked']",
        },
        [tr("Handle the admin rule first, then ownership and lock together.", "Сначала правило для админа, затем владение и блокировка вместе.", "ჯერ ადმინის წესი, შემდეგ მფლობელობა და ბლოკი ერთად.")],
        tr("Keep authorization in one small, tested function that every endpoint calls — not scattered `if`s.", "Держите авторизацию в одной маленькой протестированной функции, которую вызывает каждый эндпоинт, а не в разбросанных `if`.", "ავტორიზაცია ერთ პატარა, ტესტირებულ ფუნქციაში შეინახეთ, რომელსაც ყოველი ენდპოინტი იძახებს — და არა მიმოფანტულ `if`-ებში."),
      ),
    ],
  },
  {
    id: "testing",
    area: "engineering",
    title: tr("Testing", "Тестирование", "ტესტირება"),
    summary: tr("Automated checks that let you change code without fear: unit, integration, end-to-end.", "Автоматические проверки, позволяющие менять код без страха: модульные, интеграционные, сквозные.", "ავტომატური შემოწმებები, რომლებიც კოდის უშიშრად შეცვლის საშუალებას იძლევა: ერთეულის, ინტეგრაციის, ბოლომდე."),
    prereqs: ["functions", "errors"],
    minutes: 14,
    body: [
      P(
        "A test runs your code with known input and checks the output. **Unit tests** check one function in milliseconds; **integration tests** check pieces together (API + database); **end-to-end tests** drive a real browser. Write many fast unit tests and a few slow end-to-end ones — the testing pyramid. This site's own exercises are checked by tests.",
        "Тест запускает код с известным входом и проверяет выход. **Модульные тесты** проверяют одну функцию за миллисекунды; **интеграционные** — части вместе (API + база); **сквозные** управляют настоящим браузером. Пишите много быстрых модульных тестов и немного медленных сквозных — пирамида тестирования. Упражнения этого сайта сами проверяются тестами.",
        "ტესტი კოდს ცნობილი შესავლით უშვებს და გამოსავალს ამოწმებს. **ერთეულის ტესტები** ერთ ფუნქციას მილიწამებში ამოწმებს; **ინტეგრაციის** — ნაწილებს ერთად (API + ბაზა); **ბოლომდე ტესტები** ნამდვილ ბრაუზერს მართავს. დაწერეთ ბევრი სწრაფი ერთეულის ტესტი და ცოტა ნელი ბოლომდე ტესტი — ტესტირების პირამიდა. ამ საიტის სავარჯიშოები თავად ტესტებით მოწმდება.",
      ),
      CODE(`
# test_grades.py  —  run with:  pytest
import pytest
from grades import letter

@pytest.mark.parametrize("score, expected", [(95, "A"), (90, "A"), (89, "B"), (0, "F")])
def test_letter(score, expected):
    assert letter(score) == expected

def test_rejects_out_of_range():
    with pytest.raises(ValueError):
        letter(101)
`),
      TIP(
        "Test the **edges**: empty input, one item, boundaries (89/90), invalid values. Most bugs live there.",
        "Тестируйте **границы**: пустой ввод, один элемент, пороги (89/90), недопустимые значения. Большинство ошибок живёт там.",
        "შეამოწმეთ **საზღვრები**: ცარიელი შესავალი, ერთი ელემენტი, ზღვრები (89/90), დაუშვებელი მნიშვნელობები. შეცდომების უმეტესობა იქ ცხოვრობს.",
      ),
    ],
    exercises: [
      write(
        "testing-1",
        "intermediate",
        tr("`letter(score)` (given) has a boundary bug. Write `find_failing(cases)` that returns the list of `(score, expected)` pairs for which `letter` disagrees.", "`letter(score)` (дана) содержит ошибку на границе. Напишите `find_failing(cases)`, возвращающую пары `(score, expected)`, на которых `letter` ошибается.", "`letter(score)` (მოცემულია) ზღვარზე შეცდომას შეიცავს. დაწერეთ `find_failing(cases)`, რომელიც აბრუნებს `(score, expected)` წყვილებს, რომლებზეც `letter` ცდება."),
        {
          fn: "find_failing",
          starter: "def letter(score):\n    if score > 90:\n        return 'A'\n    if score > 80:\n        return 'B'\n    return 'F'\n\n\ndef find_failing(cases):\n    pass",
          tests: [["[(95, 'A'), (90, 'A'), (85, 'B'), (80, 'B'), (10, 'F')]", "[(90, 'A'), (80, 'B')]"], ["[(99, 'A')]", "[]"]],
          solution: "def letter(score):\n    if score > 90:\n        return 'A'\n    if score > 80:\n        return 'B'\n    return 'F'\n\n\ndef find_failing(cases):\n    return [(s, e) for s, e in cases if letter(s) != e]",
        },
        [tr("Call `letter` on each score and compare with `expected`.", "Вызовите `letter` для каждой оценки и сравните с `expected`.", "გამოიძახეთ `letter` ყოველ ქულაზე და შეადარეთ `expected`-ს.")],
        tr("The boundary cases 90 and 80 expose `>` where `>=` was meant — exactly the cases a good test suite includes.", "Граничные случаи 90 и 80 выявляют `>` вместо задуманного `>=` — ровно те случаи, которые включает хороший набор тестов.", "ზღვრული შემთხვევები 90 და 80 ავლენს `>`-ს ჩაფიქრებული `>=`-ის ნაცვლად — ზუსტად ის შემთხვევები, რასაც კარგი ტესტების ნაკრები შეიცავს."),
      ),
      mcq(
        "testing-2",
        "beginner",
        tr("Which test belongs at the wide base of the testing pyramid?", "Какой тест относится к широкому основанию пирамиды тестирования?", "რომელი ტესტი ეკუთვნის ტესტირების პირამიდის ფართო საფუძველს?"),
        [[tr("A unit test of a pure function", "Модульный тест чистой функции", "სუფთა ფუნქციის ერთეულის ტესტი"), true], [tr("A browser test clicking through checkout", "Тест в браузере, проходящий оформление заказа", "ბრაუზერის ტესტი, რომელიც შეკვეთის გაფორმებას გადის"), false, tr("Valuable but slow and brittle; keep few of them.", "Полезен, но медленный и хрупкий; таких должно быть мало.", "სასარგებლოა, მაგრამ ნელი და მყიფე; ცოტა უნდა იყოს.")], [tr("A manual test by QA", "Ручной тест отдела QA", "QA-ს ხელით ტესტი")], [tr("A load test", "Нагрузочный тест", "დატვირთვის ტესტი")]],
        [tr("The base is where most tests are: cheap and fast.", "В основании больше всего тестов: дешёвых и быстрых.", "საფუძველში ყველაზე მეტი ტესტია: იაფი და სწრაფი.")],
        tr("Unit tests run in milliseconds and pinpoint failures, so you can afford thousands of them.", "Модульные тесты выполняются за миллисекунды и точно указывают на сбой, поэтому их можно иметь тысячи.", "ერთეულის ტესტები მილიწამებში სრულდება და შეცდომას ზუსტად მიუთითებს, ამიტომ ათასობით შეიძლება გქონდეთ."),
      ),
    ],
  },
  {
    id: "clean-code",
    area: "engineering",
    title: tr("Clean code", "Чистый код", "სუფთა კოდი"),
    summary: tr("Names that explain, small functions, no duplication, honest comments.", "Понятные имена, маленькие функции, без дублирования, честные комментарии.", "გასაგები სახელები, პატარა ფუნქციები, დუბლირების გარეშე, პატიოსანი კომენტარები."),
    prereqs: ["functions"],
    minutes: 12,
    body: [
      P(
        "Code is read far more often than it is written. **Names** should say what a thing is (`overdue_invoices`, not `lst2`). **Functions** should do one thing at one level of detail. **Duplication** means two places to fix every bug. **Comments** explain *why*; the code itself should say *what*.",
        "Код читают гораздо чаще, чем пишут. **Имена** должны говорить, что это (`overdue_invoices`, а не `lst2`). **Функции** должны делать одно дело на одном уровне детализации. **Дублирование** — два места для исправления каждой ошибки. **Комментарии** объясняют *почему*; *что* должен говорить сам код.",
        "კოდს წერაზე ბევრად ხშირად კითხულობენ. **სახელებმა** უნდა თქვას, რა არის საგანი (`overdue_invoices` და არა `lst2`). **ფუნქციებმა** ერთი საქმე უნდა გააკეთოს დეტალიზაციის ერთ დონეზე. **დუბლირება** ყოველი შეცდომის გასასწორებლად ორ ადგილს ნიშნავს. **კომენტარები** ხსნის *რატომ*-ს; *რას* თავად კოდმა უნდა თქვას.",
      ),
      CODE(`
# Before
def p(l):
    t = 0
    for x in l:
        if x[2] > 0 and x[3] == 1:   # check
            t += x[2] * 1.18
    return t

# After
VAT = 0.18

def total_due(invoices):
    return sum(inv.amount * (1 + VAT) for inv in invoices if inv.amount > 0 and inv.is_open)
`),
    ],
    exercises: [
      mcq(
        "clean-code-1",
        "beginner",
        tr("Which comment adds the most value?", "Какой комментарий полезнее всего?", "რომელი კომენტარი მატებს ყველაზე მეტ ღირებულებას?"),
        [[tr("`i += 1  # increment i`", "`i += 1  # увеличить i`", "`i += 1  # i-ის გაზრდა`"), false, tr("It repeats the code.", "Он повторяет код.", "ის კოდს იმეორებს.")], [tr("`# Retry once: the payment provider drops ~1% of first attempts`", "`# Повтор один раз: платёжный провайдер теряет ~1% первых попыток`", "`# ერთხელ გამეორება: გადახდის პროვაიდერი პირველი მცდელობების ~1%-ს კარგავს`"), true], [tr("`# TODO`", "`# TODO`", "`# TODO`")], [tr("`# loop`", "`# цикл`", "`# ციკლი`")]],
        [tr("Good comments explain what the code cannot.", "Хорошие комментарии объясняют то, что код не может.", "კარგი კომენტარები ხსნის იმას, რასაც კოდი ვერ ხსნის.")],
        tr("The reason for a retry is invisible in the code; the comment saves the next reader from deleting it.", "Причина повтора в коде не видна; комментарий спасает следующего читателя от его удаления.", "გამეორების მიზეზი კოდში არ ჩანს; კომენტარი შემდეგ მკითხველს მის წაშლას აარიდებს."),
      ),
      order(
        "clean-code-2",
        "intermediate",
        tr("Order a safe refactoring session.", "Расположите шаги безопасного рефакторинга.", "დაალაგეთ უსაფრთხო რეფაქტორინგის ნაბიჯები."),
        [
          tr("Make sure tests pass before you start", "Убедиться, что тесты проходят до начала", "დარწმუნება, რომ ტესტები დაწყებამდე გადის"),
          tr("Make one small change (rename, extract a function)", "Сделать одно небольшое изменение (переименовать, вынести функцию)", "ერთი პატარა ცვლილების გაკეთება (გადარქმევა, ფუნქციის გატანა)"),
          tr("Run the tests again", "Снова запустить тесты", "ტესტების ხელახლა გაშვება"),
          tr("Commit", "Закоммитить", "კომიტი"),
          tr("Repeat with the next small change", "Повторить со следующим небольшим изменением", "გამეორება შემდეგი პატარა ცვლილებით"),
        ],
        [tr("Small steps, each verified.", "Маленькие шаги, каждый проверенный.", "პატარა ნაბიჯები, თითოეული შემოწმებული.")],
        tr("Refactoring changes structure, not behaviour; green tests after every step prove that.", "Рефакторинг меняет структуру, а не поведение; зелёные тесты после каждого шага это доказывают.", "რეფაქტორინგი სტრუქტურას ცვლის და არა ქცევას; ყოველი ნაბიჯის შემდეგ მწვანე ტესტები ამას ამტკიცებს."),
      ),
    ],
  },
  {
    id: "design-principles",
    area: "engineering",
    title: tr("Design principles", "Принципы проектирования", "დაპროექტების პრინციპები"),
    summary: tr("DRY, KISS, YAGNI, separation of concerns, low coupling and high cohesion.", "DRY, KISS, YAGNI, разделение ответственности, слабая связанность и сильное зацепление.", "DRY, KISS, YAGNI, პასუხისმგებლობების გამიჯვნა, სუსტი ბმა და ძლიერი შეკავშირება."),
    prereqs: ["clean-code", "solid"],
    minutes: 12,
    body: [
      UL(
        tr("**DRY** — don't repeat yourself: each piece of knowledge lives in one place.", "**DRY** — не повторяйтесь: каждое знание живёт в одном месте.", "**DRY** — ნუ გაიმეორებთ: ყოველი ცოდნა ერთ ადგილას ცხოვრობს."),
        tr("**KISS** — keep it simple: the simplest design that works is easiest to fix.", "**KISS** — делайте проще: простейшее работающее решение легче всего исправить.", "**KISS** — გააკეთეთ მარტივად: უმარტივესი მომუშავე დიზაინი ყველაზე ადვილად სწორდება."),
        tr("**YAGNI** — you aren't gonna need it: do not build features for imagined futures.", "**YAGNI** — вам это не понадобится: не стройте функции для воображаемого будущего.", "**YAGNI** — ეს არ დაგჭირდებათ: ნუ ააგებთ ფუნქციებს წარმოსახვითი მომავლისთვის."),
        tr("**Separation of concerns** — UI, business rules and storage change for different reasons; keep them apart.", "**Разделение ответственности** — интерфейс, бизнес-правила и хранение меняются по разным причинам; держите их раздельно.", "**პასუხისმგებლობების გამიჯვნა** — ინტერფეისი, ბიზნეს-წესები და შენახვა სხვადასხვა მიზეზით იცვლება; ცალ-ცალკე შეინახეთ."),
        tr("**Low coupling, high cohesion** — modules depend on each other little, and each module's parts belong together.", "**Слабая связанность, сильное зацепление** — модули мало зависят друг от друга, а части модуля связаны по смыслу.", "**სუსტი ბმა, ძლიერი შეკავშირება** — მოდულები ერთმანეთზე ცოტათი არის დამოკიდებული, მოდულის ნაწილები კი აზრობრივად ერთიანია."),
      ),
      WARN(
        "DRY is about knowledge, not identical-looking lines. Merging two similar functions that change for different reasons creates coupling worse than the duplication.",
        "DRY касается знаний, а не одинаково выглядящих строк. Слияние двух похожих функций, меняющихся по разным причинам, создаёт связанность хуже дублирования.",
        "DRY ცოდნას ეხება და არა ერთნაირი იერის სტრიქონებს. ორი მსგავსი ფუნქციის გაერთიანება, რომლებიც სხვადასხვა მიზეზით იცვლება, დუბლირებაზე უარეს ბმას ქმნის.",
      ),
    ],
    exercises: [
      mcq(
        "design-principles-1",
        "intermediate",
        tr("A teammate adds a plugin system \"in case we need it someday\" to a 200-line script. Which principle pushes back?", "Коллега добавляет систему плагинов «на всякий случай» в скрипт на 200 строк. Какой принцип возражает?", "კოლეგა 200-სტრიქონიან სკრიპტს პლაგინების სისტემას „ყოველი შემთხვევისთვის“ უმატებს. რომელი პრინციპი ეწინააღმდეგება?"),
        [["DRY"], ["YAGNI", true], [tr("Open/closed", "Открытость/закрытость", "ღიაობა/დახურულობა"), false, tr("O/C is about changing behaviour by extension when needed, not building for imagined needs.", "O/C — про изменение поведения расширением, когда это нужно, а не про постройку под воображаемые нужды.", "O/C ეხება ქცევის გაფართოებით შეცვლას, როცა საჭიროა, და არა წარმოსახვითი საჭიროებებისთვის აგებას.")], [tr("Liskov substitution", "Подстановка Лисков", "ლისკოვის ჩანაცვლება")]],
        [tr("\"Someday\" is the clue.", "Ключ — «когда-нибудь».", "მინიშნებაა „ოდესმე“.")],
        tr("Speculative generality costs effort now and maintenance forever; add it when a real need appears.", "Спекулятивная общность стоит усилий сейчас и поддержки навсегда; добавляйте её, когда появится реальная нужда.", "სპეკულაციური ზოგადობა ახლა ძალისხმევა და სამუდამოდ მოვლა ღირს; დაამატეთ, როცა ნამდვილი საჭიროება გაჩნდება."),
      ),
      mcq(
        "design-principles-2",
        "advanced",
        tr("A React component fetches data, validates forms, computes taxes and renders. What is the main problem?", "React-компонент загружает данные, проверяет формы, считает налоги и отрисовывает. В чём главная проблема?", "React კომპონენტი მონაცემებს ტვირთავს, ფორმებს ამოწმებს, გადასახადებს ითვლის და ხატავს. რა არის მთავარი პრობლემა?"),
        [[tr("Low cohesion: unrelated concerns mixed in one unit", "Слабое зацепление: несвязанные задачи смешаны в одном модуле", "სუსტი შეკავშირება: დაუკავშირებელი ამოცანები ერთ ერთეულშია შერეული"), true], [tr("Too much duplication", "Слишком много дублирования", "მეტისმეტი დუბლირება")], [tr("It is too simple (violates KISS)", "Он слишком простой (нарушает KISS)", "მეტისმეტად მარტივია (არღვევს KISS-ს)")], [tr("Nothing — components should do everything", "Ничего — компоненты должны делать всё", "არაფერი — კომპონენტებმა ყველაფერი უნდა გააკეთოს")]],
        [tr("Would a tax-law change require editing a UI file?", "Потребует ли изменение налогового закона правки файла интерфейса?", "საგადასახადო კანონის ცვლილება ინტერფეისის ფაილის რედაქტირებას მოითხოვს?")],
        tr("Move tax rules to a plain function, data fetching to a hook or service, and keep the component about rendering.", "Вынесите налоговые правила в обычную функцию, загрузку данных — в хук или сервис, а компоненту оставьте отрисовку.", "გადასახადის წესები ჩვეულებრივ ფუნქციაში გაიტანეთ, მონაცემების ჩატვირთვა — ჰუკში ან სერვისში, კომპონენტს კი ხატვა დაუტოვეთ."),
      ),
    ],
  },
  {
    id: "backend-architecture",
    area: "engineering",
    title: tr("Backend architecture", "Архитектура бэкенда", "ბექენდის არქიტექტურა"),
    summary: tr("Layers, stateless servers, caches, queues and background workers.", "Слои, серверы без состояния, кеши, очереди и фоновые обработчики.", "ფენები, მდგომარეობის გარეშე სერვერები, ქეშები, რიგები და ფონური დამმუშავებლები."),
    prereqs: ["apis", "databases"],
    minutes: 16,
    body: [
      P(
        "A typical backend has **layers**: controllers speak HTTP, services hold business rules, repositories talk to storage. Servers are kept **stateless** (sessions live in a database or Redis) so you can run many copies behind a **load balancer**. Slow work — emails, PDF reports, video — goes onto a **queue** for **background workers**, and the request returns immediately.",
        "Типичный бэкенд состоит из **слоёв**: контроллеры говорят на HTTP, сервисы держат бизнес-правила, репозитории общаются с хранилищем. Серверы делают **без состояния** (сессии живут в базе или Redis), чтобы запускать много копий за **балансировщиком нагрузки**. Медленная работа — письма, PDF-отчёты, видео — уходит в **очередь** к **фоновым обработчикам**, а запрос возвращается сразу.",
        "ტიპურ ბექენდს **ფენები** აქვს: კონტროლერები HTTP-ზე საუბრობს, სერვისები ბიზნეს-წესებს ინახავს, რეპოზიტორები საცავს ესაუბრება. სერვერებს **მდგომარეობის გარეშე** ტოვებენ (სესიები ბაზაში ან Redis-შია), რომ **დატვირთვის ბალანსერის** უკან ბევრი ასლი გაუშვან. ნელი სამუშაო — წერილები, PDF ანგარიშები, ვიდეო — **რიგში** მიდის **ფონური დამმუშავებლებისთვის**, მოთხოვნა კი მაშინვე ბრუნდება.",
      ),
      VIZ("flow", { flow: LAYERS_FLOW }),
      UL(
        tr("A **cache** (Redis) keeps hot results in memory; the hard part is invalidating it when data changes.", "**Кеш** (Redis) держит горячие результаты в памяти; сложнее всего сбрасывать его при изменении данных.", "**ქეში** (Redis) ცხელ შედეგებს მეხსიერებაში ინახავს; ყველაზე რთული მონაცემების ცვლილებისას მისი გაუქმებაა."),
        tr("Start with a well-structured **monolith**; split into services only when teams or scaling needs demand it.", "Начинайте с хорошо организованного **монолита**; делите на сервисы, только когда этого требуют команды или масштаб.", "დაიწყეთ კარგად ორგანიზებული **მონოლითით**; სერვისებად დაყავით მხოლოდ მაშინ, როცა გუნდები ან მასშტაბი ამას მოითხოვს."),
      ),
    ],
    exercises: [
      mcq(
        "backend-architecture-1",
        "intermediate",
        tr("Generating a report card PDF takes 20 seconds. How should the endpoint behave?", "Генерация PDF с табелем занимает 20 секунд. Как должен вести себя эндпоинт?", "ტაბელის PDF-ის გენერირებას 20 წამი სჭირდება. როგორ უნდა მოიქცეს ენდპოინტი?"),
        [[tr("Keep the HTTP request open for 20 seconds", "Держать HTTP-запрос открытым 20 секунд", "HTTP მოთხოვნის 20 წამით ღიად დატოვება"), false, tr("Timeouts, blocked workers and impatient users follow.", "Последуют тайм-ауты, заблокированные обработчики и нетерпеливые пользователи.", "მოჰყვება ვადების ამოწურვა, დაბლოკილი დამმუშავებლები და მოუთმენელი მომხმარებლები.")], [tr("Queue a job, return 202 Accepted with a job id, let the client poll or get notified", "Поставить задачу в очередь, вернуть 202 Accepted с id задачи, клиент опрашивает или получает уведомление", "ამოცანის რიგში ჩაყენება, 202 Accepted-ის დაბრუნება ამოცანის id-ით, კლიენტი ამოწმებს ან შეტყობინებას იღებს"), true], [tr("Generate it in the browser", "Генерировать в браузере", "ბრაუზერში გენერირება")], [tr("Cache it forever", "Закешировать навсегда", "სამუდამოდ დაქეშვა")]],
        [tr("Who should wait — the user or a worker?", "Кто должен ждать — пользователь или обработчик?", "ვინ უნდა დაელოდოს — მომხმარებელი თუ დამმუშავებელი?")],
        tr("Queues decouple slow work from requests, so the web servers stay responsive and failed jobs can be retried.", "Очереди отделяют медленную работу от запросов, и веб-серверы остаются отзывчивыми, а упавшие задачи можно повторить.", "რიგები ნელ სამუშაოს მოთხოვნებისგან გამოყოფს, ვებ-სერვერები სწრაფად პასუხობს, ჩავარდნილი ამოცანები კი შეიძლება გამეორდეს."),
      ),
      mcq(
        "backend-architecture-2",
        "intermediate",
        tr("Why keep application servers stateless?", "Зачем делать серверы приложения без состояния?", "რატომ უნდა იყოს აპლიკაციის სერვერები მდგომარეობის გარეშე?"),
        [[tr("Any copy can serve any request, so you can add, remove or restart servers freely", "Любая копия обслуживает любой запрос, поэтому серверы можно свободно добавлять, убирать и перезапускать", "ნებისმიერი ასლი ნებისმიერ მოთხოვნას ემსახურება, ამიტომ სერვერების დამატება, მოხსნა და გადატვირთვა თავისუფლად შეიძლება"), true], [tr("Stateless code runs faster", "Код без состояния быстрее", "მდგომარეობის გარეშე კოდი უფრო სწრაფია")], [tr("Databases require it", "Этого требуют базы данных", "ამას ბაზები მოითხოვს")], [tr("It removes the need for authentication", "Это убирает необходимость аутентификации", "ეს ავთენტიფიკაციის საჭიროებას აქრობს")]],
        [tr("What happens to in-memory sessions when a server restarts?", "Что происходит с сессиями в памяти при перезапуске сервера?", "რა ემართება მეხსიერებაში შენახულ სესიებს სერვერის გადატვირთვისას?")],
        tr("State in shared storage lets the load balancer send each request anywhere and survive restarts.", "Состояние в общем хранилище позволяет балансировщику отправлять запрос куда угодно и переживать перезапуски.", "საერთო საცავში შენახული მდგომარეობა ბალანსერს მოთხოვნის ნებისმიერ ადგილას გაგზავნის და გადატვირთვების გადატანის საშუალებას აძლევს."),
      ),
    ],
  },
  {
    id: "frontend-architecture",
    area: "engineering",
    title: tr("Frontend architecture", "Архитектура фронтенда", "ფრონტენდის არქიტექტურა"),
    summary: tr("Components, one-way data flow, where state lives, and how the UI talks to the API.", "Компоненты, однонаправленный поток данных, где живёт состояние и как интерфейс общается с API.", "კომპონენტები, ცალმხრივი მონაცემთა ნაკადი, სად ცხოვრობს მდგომარეობა და როგორ ესაუბრება ინტერფეისი API-ს."),
    prereqs: ["react", "apis"],
    minutes: 14,
    body: [
      P(
        "Modern frontends are trees of **components**. Data flows **down** as props and events flow **up** as callbacks. Distinguish **server state** (data owned by the API: cache it, refetch it) from **UI state** (which tab is open: keep it local) and **URL state** (filters, page: put it in the address so links work). This site keeps your progress in localStorage, its page in the URL hash, and lesson content as typed data.",
        "Современный фронтенд — дерево **компонентов**. Данные идут **вниз** как props, а события поднимаются **вверх** как колбэки. Различайте **серверное состояние** (данные API: кешировать, перезапрашивать), **состояние интерфейса** (какая вкладка открыта: держать локально) и **состояние URL** (фильтры, страница: в адресе, чтобы ссылки работали). Этот сайт хранит прогресс в localStorage, страницу — в хеше URL, а содержимое уроков — как типизированные данные.",
        "თანამედროვე ფრონტენდი **კომპონენტების** ხეა. მონაცემები **ქვემოთ** props-ებად მიდის, მოვლენები კი **ზემოთ** ქოლბექებად ადის. განასხვავეთ **სერვერის მდგომარეობა** (API-ს მონაცემები: დაქეშვა, ხელახლა მოთხოვნა), **ინტერფეისის მდგომარეობა** (რომელი ჩანართია ღია: ლოკალურად) და **URL-ის მდგომარეობა** (ფილტრები, გვერდი: მისამართში, რომ ბმულები მუშაობდეს). ეს საიტი პროგრესს localStorage-ში ინახავს, გვერდს — URL-ის ჰეშში, გაკვეთილების შინაარსს კი — ტიპიზებულ მონაცემებად.",
      ),
      CODE(`
src/
  features/tasks/        # everything about one feature together
    TaskList.tsx
    useTasks.ts          # server state: fetch + cache
    api.ts               # the only place that calls /api/tasks
  ui/                    # shared, dumb components (Button, Modal)
  lib/                   # pure helpers, easy to unit-test
`, "text"),
    ],
    exercises: [
      mcq(
        "frontend-architecture-1",
        "intermediate",
        tr("Where should the current search filter on a product list live so users can share the link?", "Где хранить текущий фильтр поиска по товарам, чтобы ссылкой можно было поделиться?", "სად უნდა ინახებოდეს პროდუქტების სიის მიმდინარე ფილტრი, რომ ბმულის გაზიარება შეიძლებოდეს?"),
        [[tr("In a component's local state", "В локальном состоянии компонента", "კომპონენტის ლოკალურ მდგომარეობაში"), false, tr("It is lost on reload and invisible in the link.", "Он теряется при перезагрузке и не виден в ссылке.", "გადატვირთვისას იკარგება და ბმულში არ ჩანს.")], [tr("In the URL query string", "В строке запроса URL", "URL-ის მოთხოვნის სტრიქონში"), true], [tr("In localStorage", "В localStorage", "localStorage-ში")], [tr("In a global variable", "В глобальной переменной", "გლობალურ ცვლადში")]],
        [tr("What survives copying the address bar?", "Что сохраняется при копировании адресной строки?", "რა რჩება მისამართის ზოლის დაკოპირებისას?")],
        tr("URL state is shareable, bookmarkable and works with the back button.", "Состояние в URL можно передать, сохранить в закладки, и оно работает с кнопкой «назад».", "URL-ის მდგომარეობის გაზიარება, სანიშნეში შენახვა შეიძლება და „უკან“ ღილაკთან მუშაობს."),
      ),
      mcq(
        "frontend-architecture-2",
        "beginner",
        tr("In one-way data flow, how does a child component change data owned by its parent?", "Как при однонаправленном потоке данных дочерний компонент меняет данные родителя?", "ცალმხრივ ნაკადში როგორ ცვლის შვილი კომპონენტი მშობლის მონაცემებს?"),
        [[tr("It modifies the props object directly", "Меняет объект props напрямую", "props ობიექტს პირდაპირ ცვლის"), false, tr("Props are read-only; mutating them leads to stale, confusing UI.", "Props только для чтения; их изменение ведёт к устаревшему и запутанному интерфейсу.", "props მხოლოდ წასაკითხია; მათი შეცვლა მოძველებულ, დამაბნეველ ინტერფეისს იწვევს.")], [tr("It calls a callback the parent passed down", "Вызывает колбэк, переданный родителем", "მშობლის გადმოცემულ ქოლბექს იძახებს"), true], [tr("It reloads the page", "Перезагружает страницу", "გვერდს გადატვირთავს")], [tr("It writes to the DOM", "Пишет в DOM", "DOM-ში წერს")]],
        [tr("Data down, events up.", "Данные вниз, события вверх.", "მონაცემები ქვემოთ, მოვლენები ზემოთ.")],
        tr("The parent owns the state and the function to change it; the child just asks.", "Родитель владеет состоянием и функцией его изменения; дочерний компонент лишь просит.", "მშობელი ფლობს მდგომარეობას და მისი შეცვლის ფუნქციას; შვილი მხოლოდ ითხოვს."),
      ),
    ],
  },
  {
    id: "os",
    area: "engineering",
    title: tr("Operating systems", "Операционные системы", "ოპერაციული სისტემები"),
    summary: tr("Processes, threads, memory and files: what the OS does for every program you run.", "Процессы, потоки, память и файлы: что ОС делает для каждой запущенной программы.", "პროცესები, ნაკადები, მეხსიერება და ფაილები: რას აკეთებს ოს ყოველი გაშვებული პროგრამისთვის."),
    prereqs: ["io"],
    minutes: 14,
    body: [
      P(
        "The operating system shares one machine among many programs. Each running program is a **process** with its own memory space; inside it, **threads** share that memory and can run in parallel on different CPU cores. The OS **scheduler** switches between them many times a second, and **virtual memory** gives each process the illusion of a large private address space.",
        "Операционная система делит одну машину между многими программами. Каждая запущенная программа — **процесс** со своим адресным пространством; внутри него **потоки** делят эту память и могут работать параллельно на разных ядрах. **Планировщик** ОС переключается между ними много раз в секунду, а **виртуальная память** даёт каждому процессу иллюзию большого личного адресного пространства.",
        "ოპერაციული სისტემა ერთ მანქანას ბევრ პროგრამას შორის ანაწილებს. ყოველი გაშვებული პროგრამა **პროცესია** საკუთარი მეხსიერების სივრცით; მის შიგნით **ნაკადები** ამ მეხსიერებას იზიარებს და სხვადასხვა ბირთვზე პარალელურად მუშაობს. ოს-ის **დამგეგმავი** მათ შორის წამში ბევრჯერ გადართავს, **ვირტუალური მეხსიერება** კი ყოველ პროცესს დიდი პირადი მისამართების სივრცის ილუზიას აძლევს.",
      ),
      UL(
        tr("Threads sharing memory need **locks**; two threads doing `count += 1` at once can lose updates (a **race condition**).", "Потокам с общей памятью нужны **блокировки**; два потока, одновременно делающие `count += 1`, могут потерять обновления (**состояние гонки**).", "საერთო მეხსიერების ნაკადებს **ბლოკირებები** სჭირდება; ორი ნაკადი, რომელიც ერთდროულად `count += 1`-ს აკეთებს, განახლებებს შეიძლება კარგავდეს (**რბოლის მდგომარეობა**)."),
        tr("A **deadlock** happens when two threads each hold a lock the other needs — a cycle in the wait-for graph.", "**Взаимоблокировка** — когда два потока держат блокировки, нужные друг другу: цикл в графе ожидания.", "**ურთიერთბლოკირება** ხდება, როცა ორი ნაკადი ერთმანეთისთვის საჭირო ბლოკირებებს იჭერს — ციკლი ლოდინის გრაფში."),
        tr("Programs ask the OS for files, network and memory through **system calls**; the OS enforces permissions.", "Программы запрашивают у ОС файлы, сеть и память через **системные вызовы**; ОС проверяет права.", "პროგრამები ოს-ს ფაილებს, ქსელს და მეხსიერებას **სისტემური გამოძახებებით** სთხოვს; ოს უფლებებს ამოწმებს."),
      ),
    ],
    exercises: [
      mcq(
        "os-1",
        "intermediate",
        tr("Two threads run `balance = balance + 10` 1,000 times each, without a lock. The final balance is sometimes less than 20,000. Why?", "Два потока по 1000 раз выполняют `balance = balance + 10` без блокировки. Итог иногда меньше 20 000. Почему?", "ორი ნაკადი ბლოკირების გარეშე 1000-ჯერ ასრულებს `balance = balance + 10`-ს. საბოლოო ბალანსი ზოგჯერ 20 000-ზე ნაკლებია. რატომ?"),
        [[tr("Both threads read the same old value, add 10, and one write overwrites the other", "Оба потока читают одно старое значение, прибавляют 10, и одна запись затирает другую", "ორივე ნაკადი ერთსა და იმავე ძველ მნიშვნელობას კითხულობს, 10-ს უმატებს და ერთი ჩანაწერი მეორეს გადაწერს"), true], [tr("Integer overflow", "Переполнение целого", "მთელი რიცხვის გადავსება"), false, tr("Python integers do not overflow, and 20,000 is tiny.", "Целые в Python не переполняются, и 20 000 — мало.", "Python-ის მთელი რიცხვები არ გადაივსება, 20 000 კი პატარაა.")], [tr("The OS deletes some threads", "ОС удаляет часть потоков", "ოს ზოგ ნაკადს შლის")], [tr("Floating-point rounding", "Округление дробных", "მცურავწერტილიანი დამრგვალება")]],
        [tr("Read–modify–write is three steps, not one.", "Прочитать–изменить–записать — три шага, а не один.", "წაკითხვა–შეცვლა–ჩაწერა სამი ნაბიჯია და არა ერთი.")],
        tr("This is a race condition. Wrap the update in a lock (or use an atomic operation) so only one thread does it at a time.", "Это состояние гонки. Оберните обновление в блокировку (или атомарную операцию), чтобы его выполнял только один поток за раз.", "ეს რბოლის მდგომარეობაა. განახლება ბლოკირებაში (ან ატომურ ოპერაციაში) მოაქციეთ, რომ ერთდროულად მხოლოდ ერთმა ნაკადმა შეასრულოს."),
      ),
      mcq(
        "os-2",
        "beginner",
        tr("What is the main difference between a process and a thread?", "Главное отличие процесса от потока?", "რა არის პროცესისა და ნაკადის მთავარი განსხვავება?"),
        [[tr("Processes have separate memory; threads of one process share memory", "У процессов отдельная память; потоки одного процесса делят память", "პროცესებს ცალკე მეხსიერება აქვს; ერთი პროცესის ნაკადები მეხსიერებას იზიარებს"), true], [tr("Threads are always faster", "Потоки всегда быстрее", "ნაკადები ყოველთვის უფრო სწრაფია")], [tr("Processes cannot run in parallel", "Процессы не могут работать параллельно", "პროცესები პარალელურად ვერ მუშაობს")], [tr("There is no difference", "Разницы нет", "განსხვავება არ არის")]],
        [tr("Think about what a crash in one affects.", "Подумайте, на что влияет сбой одного из них.", "იფიქრეთ, რაზე მოქმედებს ერთ-ერთის ავარია.")],
        tr("Separate memory isolates processes (a crashing browser tab does not kill the others); shared memory makes threads cheap to communicate but needs synchronization.", "Отдельная память изолирует процессы (упавшая вкладка браузера не убивает другие); общая память облегчает общение потоков, но требует синхронизации.", "ცალკე მეხსიერება პროცესებს იზოლირებს (ბრაუზერის ჩავარდნილი ჩანართი სხვებს არ კლავს); საერთო მეხსიერება ნაკადების კომუნიკაციას აიაფებს, მაგრამ სინქრონიზაციას მოითხოვს."),
      ),
    ],
  },
];

