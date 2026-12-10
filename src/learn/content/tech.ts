import type { Topic } from "../types";
import type { FlowDef } from "../viz/ConceptViz";
import { bug, CMP, CODE, fill, mcq, order, P, predict, TIP, tr, UL, VIZ, WARN, write } from "./dsl";

const REACT_FLOW: FlowDef = {
  nodes: [
    { id: "event", label: "onClick", sub: tr("user event", "событие", "მოვლენა"), x: 10, y: 50 },
    { id: "state", label: "setState", sub: tr("schedule update", "запланировать обновление", "განახლების დაგეგმვა"), x: 35, y: 20 },
    { id: "render", label: "render()", sub: tr("new virtual tree", "новое виртуальное дерево", "ახალი ვირტუალური ხე"), x: 62, y: 50 },
    { id: "diff", label: "diff", sub: tr("compare with old tree", "сравнение со старым деревом", "ძველ ხესთან შედარება"), x: 62, y: 85 },
    { id: "dom", label: "DOM", sub: tr("patch only changes", "менять только отличия", "მხოლოდ განსხვავებების შეცვლა"), x: 90, y: 50 },
  ],
  steps: [
    { from: "event", to: "state", msg: "setCount(c + 1)", say: tr("An event handler asks React to change state. Nothing is drawn yet.", "Обработчик события просит React изменить состояние. Пока ничего не рисуется.", "მოვლენის დამმუშავებელი React-ს მდგომარეობის შეცვლას სთხოვს. ჯერ არაფერი იხატება.") },
    { from: "state", to: "render", msg: "re-render", say: tr("React calls the component function again with the new state.", "React снова вызывает функцию компонента с новым состоянием.", "React კომპონენტის ფუნქციას ახალი მდგომარეობით ხელახლა იძახებს.") },
    { from: "render", to: "diff", msg: "JSX tree", say: tr("The returned JSX is a lightweight description of the UI, compared with the previous one.", "Возвращённый JSX — лёгкое описание интерфейса; его сравнивают с предыдущим.", "დაბრუნებული JSX ინტერფეისის მსუბუქი აღწერაა; მას წინასთან ადარებენ.") },
    { from: "diff", to: "dom", msg: "1 text node changed", say: tr("Only the parts that changed touch the real DOM, which is the slow part.", "Реальный DOM — медленная часть — меняется только там, где есть отличия.", "ნამდვილი DOM — ნელი ნაწილი — მხოლოდ იქ იცვლება, სადაც განსხვავებაა.") },
  ],
};

const FASTAPI_FLOW: FlowDef = {
  nodes: [
    { id: "client", label: "Client", x: 8, y: 50 },
    { id: "uvicorn", label: "Uvicorn", sub: tr("ASGI server", "ASGI-сервер", "ASGI სერვერი"), x: 30, y: 50 },
    { id: "router", label: "Router", sub: tr("path + method", "путь + метод", "გზა + მეთოდი"), x: 52, y: 20 },
    { id: "pydantic", label: "Pydantic", sub: tr("validate types", "проверка типов", "ტიპების შემოწმება"), x: 52, y: 80 },
    { id: "handler", label: "def create_task()", x: 80, y: 50 },
  ],
  steps: [
    { from: "client", to: "uvicorn", msg: "POST /tasks {…}", say: tr("Uvicorn receives the HTTP request and hands it to FastAPI.", "Uvicorn принимает HTTP-запрос и передаёт его FastAPI.", "Uvicorn HTTP მოთხოვნას იღებს და FastAPI-ს გადასცემს.") },
    { from: "uvicorn", to: "router", msg: "match route", say: tr("FastAPI finds the function registered for POST /tasks.", "FastAPI находит функцию, зарегистрированную для POST /tasks.", "FastAPI POST /tasks-ისთვის რეგისტრირებულ ფუნქციას პოულობს.") },
    { from: "router", to: "pydantic", msg: "TaskIn(**body)", say: tr("The JSON body is parsed into a Pydantic model. Wrong types return 422 automatically.", "JSON-тело разбирается в модель Pydantic. Неверные типы автоматически дают 422.", "JSON სხეული Pydantic მოდელად იშლება. არასწორი ტიპები ავტომატურად 422-ს იძლევა.") },
    { from: "pydantic", to: "handler", msg: "task: TaskIn", say: tr("Your function receives clean, typed data and its dependencies (database session, current user).", "Ваша функция получает чистые типизированные данные и зависимости (сессию базы, текущего пользователя).", "თქვენი ფუნქცია სუფთა, ტიპიზებულ მონაცემებს და დამოკიდებულებებს იღებს (ბაზის სესია, მიმდინარე მომხმარებელი).") },
    { from: "handler", to: "client", msg: "201 {id, title}", say: tr("The return value is serialized to JSON with the declared response model.", "Возвращаемое значение сериализуется в JSON по объявленной модели ответа.", "დაბრუნებული მნიშვნელობა გამოცხადებული პასუხის მოდელით JSON-ად სერიალიზდება.") },
  ],
};

const EXPRESS_FLOW: FlowDef = {
  nodes: [
    { id: "req", label: "req", x: 8, y: 50 },
    { id: "log", label: "logger", sub: tr("middleware", "промежуточный слой", "შუალედური ფენა"), x: 30, y: 50 },
    { id: "auth", label: "requireAuth", sub: tr("middleware", "промежуточный слой", "შუალედური ფენა"), x: 52, y: 50 },
    { id: "route", label: "GET /grades", sub: tr("route handler", "обработчик маршрута", "მარშრუტის დამმუშავებელი"), x: 76, y: 50 },
    { id: "res", label: "res", x: 95, y: 20 },
  ],
  steps: [
    { from: "req", to: "log", msg: "next()", say: tr("Each middleware receives (req, res, next) and calls next() to pass control on.", "Каждый промежуточный слой получает (req, res, next) и вызывает next(), передавая управление дальше.", "ყოველი შუალედური ფენა იღებს (req, res, next)-ს და next()-ით მართვას გადასცემს.") },
    { from: "log", to: "auth", msg: "next()", say: tr("Order matters: middleware runs in the order it was registered.", "Порядок важен: слои выполняются в порядке регистрации.", "წესრიგი მნიშვნელოვანია: ფენები რეგისტრაციის წესრიგით სრულდება.") },
    { from: "auth", to: "res", msg: "401", say: tr("If authentication fails, the middleware ends the request itself and the route never runs.", "Если аутентификация не прошла, слой сам завершает запрос, и маршрут не выполняется.", "თუ ავთენტიფიკაცია ვერ გაიარა, ფენა თავად ამთავრებს მოთხოვნას და მარშრუტი არ სრულდება.") },
    { from: "auth", to: "route", msg: "next()", say: tr("Otherwise control reaches the route handler.", "Иначе управление доходит до обработчика маршрута.", "სხვა შემთხვევაში მართვა მარშრუტის დამმუშავებლამდე აღწევს.") },
    { from: "route", to: "res", msg: "res.json(…)", say: tr("The handler sends the response.", "Обработчик отправляет ответ.", "დამმუშავებელი პასუხს აგზავნის.") },
  ],
};

export const TECH: Topic[] = [
  {
    id: "html",
    area: "tech",
    title: tr("HTML", "HTML", "HTML"),
    summary: tr("The structure and meaning of a page: semantic elements, forms, accessibility.", "Структура и смысл страницы: семантические элементы, формы, доступность.", "გვერდის სტრუქტურა და აზრი: სემანტიკური ელემენტები, ფორმები, ხელმისაწვდომობა."),
    prereqs: [],
    minutes: 12,
    body: [
      P(
        "HTML describes **what** each part of a page is: a heading, a navigation bar, a button, a form field. Browsers, search engines and screen readers rely on that meaning, so prefer **semantic** elements (`<nav>`, `<main>`, `<button>`, `<label>`) over generic `<div>`s with click handlers.",
        "HTML описывает, **что** представляет собой каждая часть страницы: заголовок, навигация, кнопка, поле формы. Браузеры, поисковики и экранные дикторы опираются на этот смысл, поэтому предпочитайте **семантические** элементы (`<nav>`, `<main>`, `<button>`, `<label>`) обычным `<div>` с обработчиками кликов.",
        "HTML აღწერს, **რა** არის გვერდის ყოველი ნაწილი: სათაური, ნავიგაცია, ღილაკი, ფორმის ველი. ბრაუზერები, საძიებოები და ეკრანის წამკითხველები ამ აზრს ეყრდნობა, ამიტომ **სემანტიკური** ელემენტები (`<nav>`, `<main>`, `<button>`, `<label>`) ამჯობინეთ ჩვეულებრივ `<div>`-ებს დაწკაპუნების დამმუშავებლებით.",
      ),
      CODE(`
<main>
  <h1>Sign up for the olympiad</h1>
  <form action="/register" method="post">
    <label for="email">Email</label>
    <input id="email" name="email" type="email" required autocomplete="email">
    <button type="submit">Register</button>
  </form>
</main>
`, "html"),
      TIP(
        "A real `<button>` is focusable, works with Enter and Space and is announced as a button. A `<div onclick>` does none of that unless you rebuild it all.",
        "Настоящая `<button>` получает фокус, работает с Enter и пробелом и озвучивается как кнопка. `<div onclick>` ничего этого не умеет, если не воссоздать всё вручную.",
        "ნამდვილი `<button>` ფოკუსს იღებს, Enter-თან და Space-თან მუშაობს და ღილაკად ცხადდება. `<div onclick>` ამას ვერაფერს აკეთებს, თუ ყველაფერს ხელით არ ააგებთ.",
      ),
    ],
    exercises: [
      mcq(
        "html-1",
        "beginner",
        tr("Which markup lets a screen reader announce what an input is for?", "Какая разметка позволяет экранному диктору объявить назначение поля?", "რომელი მარკირება აძლევს ეკრანის წამკითხველს ველის დანიშნულების გამოცხადების საშუალებას?"),
        [["<input placeholder=\"Email\">", false, tr("Placeholders disappear when typing and are not a reliable label.", "Placeholder исчезает при вводе и не является надёжной подписью.", "placeholder აკრეფისას ქრება და საიმედო წარწერა არ არის.")], ["<label for=\"e\">Email</label><input id=\"e\">", true], ["<div>Email</div><input>"], ["<b>Email</b><input>"]],
        [tr("The label must be linked to the input.", "Подпись должна быть связана с полем.", "წარწერა ველთან უნდა იყოს დაკავშირებული.")],
        tr("`for`/`id` links the label; clicking the label also focuses the field.", "`for`/`id` связывает подпись; клик по подписи ещё и фокусирует поле.", "`for`/`id` წარწერას აკავშირებს; წარწერაზე დაწკაპუნება ველს ფოკუსსაც აძლევს."),
      ),
      order(
        "html-2",
        "beginner",
        tr("Order a page's top-level landmarks from top to bottom in a typical layout.", "Расположите основные области страницы сверху вниз в типичной вёрстке.", "დაალაგეთ გვერდის ძირითადი უბნები ზემოდან ქვემოთ ტიპურ განლაგებაში."),
        [tr("`<header>` with the site name", "`<header>` с названием сайта", "`<header>` საიტის სახელით"), tr("`<nav>` with links", "`<nav>` со ссылками", "`<nav>` ბმულებით"), tr("`<main>` with the content", "`<main>` с содержимым", "`<main>` შინაარსით"), tr("`<footer>`", "`<footer>`", "`<footer>`")],
        [tr("Think of any news site.", "Вспомните любой новостной сайт.", "გაიხსენეთ ნებისმიერი საინფორმაციო საიტი.")],
        tr("Landmarks let screen-reader users jump straight to the part they need.", "Области позволяют пользователям экранных дикторов сразу перейти к нужной части.", "უბნები ეკრანის წამკითხველის მომხმარებლებს საჭირო ნაწილზე პირდაპირ გადასვლის საშუალებას აძლევს."),
      ),
    ],
  },
  {
    id: "css",
    area: "tech",
    title: tr("CSS", "CSS", "CSS"),
    summary: tr("Presentation: the cascade, the box model, flexbox and grid, responsive design.", "Оформление: каскад, блочная модель, flexbox и grid, адаптивность.", "გაფორმება: კასკადი, ბლოკური მოდელი, flexbox და grid, ადაპტიურობა."),
    prereqs: ["html"],
    minutes: 14,
    body: [
      P(
        "CSS rules select elements and set properties. When rules conflict, the **cascade** decides by importance, **specificity** (id > class > element) and order. Every element is a **box**: content, padding, border, margin. Lay out rows and columns with **flexbox** (one dimension) or **grid** (two), and adapt to screens with **media queries**.",
        "Правила CSS выбирают элементы и задают свойства. При конфликте правил **каскад** решает по важности, **специфичности** (id > класс > элемент) и порядку. Каждый элемент — **блок**: содержимое, внутренний отступ, рамка, внешний отступ. Строки и столбцы раскладывают **flexbox** (одно измерение) или **grid** (два), а под экраны подстраиваются **медиазапросами**.",
        "CSS წესები ელემენტებს ირჩევს და თვისებებს აყენებს. წესების კონფლიქტისას **კასკადი** წყვეტს მნიშვნელობით, **სპეციფიკურობით** (id > კლასი > ელემენტი) და წესრიგით. ყოველი ელემენტი **ბლოკია**: შინაარსი, შიდა დაშორება, ჩარჩო, გარე დაშორება. სტრიქონებსა და სვეტებს **flexbox** (ერთი განზომილება) ან **grid** (ორი) ალაგებს, ეკრანებს კი **მედიამოთხოვნებით** ერგება.",
      ),
      CODE(`
.cards {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(16rem, 1fr));
  gap: 1rem;
}
.card { padding: 1rem; border-radius: 12px; }
@media (prefers-reduced-motion: reduce) {
  * { animation: none !important; transition: none !important; }
}
`, "css"),
    ],
    exercises: [
      mcq(
        "css-1",
        "intermediate",
        tr("`#submit { color: red }` and `.btn.primary { color: blue }` both match a button. Which colour wins?", "`#submit { color: red }` и `.btn.primary { color: blue }` подходят к одной кнопке. Какой цвет победит?", "`#submit { color: red }` და `.btn.primary { color: blue }` ერთ ღილაკს ერგება. რომელი ფერი იმარჯვებს?"),
        [[tr("Red — an id beats any number of classes", "Красный — id сильнее любого числа классов", "წითელი — id ნებისმიერი რაოდენობის კლასს სჯობს"), true], [tr("Blue — two classes beat one id", "Синий — два класса сильнее одного id", "ლურჯი — ორი კლასი ერთ id-ს სჯობს"), false, tr("Specificity compares column by column: ids first.", "Специфичность сравнивается по разрядам: сначала id.", "სპეციფიკურობა თანრიგებით დარდება: ჯერ id.")], [tr("Whichever comes last in the file", "Тот, что ниже в файле", "რომელიც ფაილში ბოლოა")], [tr("Purple", "Фиолетовый", "იისფერი")]],
        [tr("Specificity is (ids, classes, elements).", "Специфичность — (id, классы, элементы).", "სპეციფიკურობაა (id, კლასები, ელემენტები).")],
        tr("(1,0,0) beats (0,2,0). Source order only breaks ties of equal specificity.", "(1,0,0) сильнее (0,2,0). Порядок в файле решает только при равной специфичности.", "(1,0,0) სჯობს (0,2,0)-ს. ფაილში წესრიგი მხოლოდ თანაბარ სპეციფიკურობას წყვეტს."),
      ),
      fill(
        "css-2",
        "beginner",
        tr("Complete the property that lays children out in a row with flexbox.", "Допишите свойство, раскладывающее дочерние элементы в ряд через flexbox.", "დაასრულეთ თვისება, რომელიც შვილობილ ელემენტებს flexbox-ით მწკრივში ალაგებს."),
        ".toolbar {\n  display: ____;\n  gap: 8px;\n}",
        ["flex"],
        [tr("The value is the name of the layout model.", "Значение — название модели раскладки.", "მნიშვნელობა განლაგების მოდელის სახელია.")],
        tr("`display: flex` makes the children flex items in a row by default.", "`display: flex` по умолчанию выстраивает дочерние элементы в ряд.", "`display: flex` ნაგულისხმევად შვილობილ ელემენტებს მწკრივში აწყობს."),
      ),
    ],
  },
  {
    id: "javascript",
    area: "tech",
    title: tr("JavaScript", "JavaScript", "JavaScript"),
    summary: tr("The language of the browser: values, functions, objects, the event loop and async/await.", "Язык браузера: значения, функции, объекты, цикл событий и async/await.", "ბრაუზერის ენა: მნიშვნელობები, ფუნქციები, ობიექტები, მოვლენების ციკლი და async/await."),
    prereqs: ["functions", "html"],
    minutes: 16,
    body: [
      P(
        "JavaScript runs in every browser and, with Node.js, on servers. It looks like other C-style languages but has quirks: use `const`/`let` (never `var`), compare with `===` (never `==`), and remember that objects and arrays are passed by reference.",
        "JavaScript работает в каждом браузере, а с Node.js — и на серверах. Он похож на другие C-подобные языки, но со странностями: используйте `const`/`let` (никогда `var`), сравнивайте через `===` (никогда `==`) и помните, что объекты и массивы передаются по ссылке.",
        "JavaScript ყოველ ბრაუზერში მუშაობს, Node.js-ით კი — სერვერებზეც. ის სხვა C-სტილის ენებს ჰგავს, მაგრამ უცნაურობებით: გამოიყენეთ `const`/`let` (არასოდეს `var`), შეადარეთ `===`-ით (არასოდეს `==`) და გახსოვდეთ, რომ ობიექტები და მასივები მითითებით გადაეცემა.",
      ),
      P(
        "JavaScript is single-threaded. Slow work (network, timers) is handed to the browser, and its callback is queued; the **event loop** runs queued callbacks when the current code finishes. `async`/`await` writes that asynchronous code as if it were sequential.",
        "JavaScript однопоточен. Медленная работа (сеть, таймеры) передаётся браузеру, а её колбэк ставится в очередь; **цикл событий** выполняет колбэки, когда текущий код закончится. `async`/`await` позволяет писать такой асинхронный код как последовательный.",
        "JavaScript ერთნაკადიანია. ნელი სამუშაო (ქსელი, ტაიმერები) ბრაუზერს გადაეცემა, მისი ქოლბექი კი რიგში დგება; **მოვლენების ციკლი** რიგის ქოლბექებს მიმდინარე კოდის დასრულებისას ასრულებს. `async`/`await` ასეთ ასინქრონულ კოდს თანმიმდევრულივით წერს.",
      ),
      CODE(`
async function loadGrades(studentId) {
  const res = await fetch(\`/api/students/\${studentId}/grades\`);
  if (!res.ok) throw new Error(\`HTTP \${res.status}\`);
  const grades = await res.json();
  return grades.filter((g) => g.score >= 8).map((g) => g.subject);
}
`, "js"),
    ],
    exercises: [
      predict(
        "javascript-1",
        "intermediate",
        tr("In what order are the numbers logged?", "В каком порядке выведутся числа?", "რა წესრიგით დაიბეჭდება რიცხვები?"),
        "console.log(1);\nsetTimeout(() => console.log(2), 0);\nPromise.resolve().then(() => console.log(3));\nconsole.log(4);",
        [["1 2 3 4"], ["1 4 3 2", true], ["1 4 2 3", false, tr("Promise callbacks (microtasks) run before timer callbacks (tasks).", "Колбэки промисов (микрозадачи) выполняются раньше колбэков таймеров (задач).", "პრომისების ქოლბექები (მიკროამოცანები) ტაიმერის ქოლბექებზე (ამოცანებზე) ადრე სრულდება.")], ["4 3 2 1"]],
        [tr("Synchronous code first; then microtasks; then tasks.", "Сначала синхронный код; затем микрозадачи; затем задачи.", "ჯერ სინქრონული კოდი; შემდეგ მიკროამოცანები; შემდეგ ამოცანები.")],
        tr("1 and 4 run immediately. When the script finishes, the microtask queue (promise → 3) drains before the next task (timer → 2).", "1 и 4 выполняются сразу. Когда скрипт заканчивается, очередь микрозадач (промис → 3) опустошается раньше следующей задачи (таймер → 2).", "1 და 4 მაშინვე სრულდება. სკრიპტის დასრულებისას მიკროამოცანების რიგი (პრომისი → 3) შემდეგ ამოცანამდე (ტაიმერი → 2) იცლება."),
      ),
      mcq(
        "javascript-2",
        "beginner",
        tr("What does `0 == \"\"` evaluate to, and what should you write instead?", "Чему равно `0 == \"\"` и что писать вместо этого?", "რისი ტოლია `0 == \"\"` და რა უნდა დაწეროთ ნაცვლად?"),
        [[tr("`true`; use `===`, which does not convert types", "`true`; используйте `===`, который не преобразует типы", "`true`; გამოიყენეთ `===`, რომელიც ტიპებს არ გარდაქმნის"), true], [tr("`false`; `==` is fine", "`false`; `==` подходит", "`false`; `==` გამოდგება")], [tr("It throws a TypeError", "Выбрасывает TypeError", "TypeError-ს აგდებს")], [tr("`undefined`", "`undefined`", "`undefined`")]],
        [tr("`==` converts both sides to a common type first.", "`==` сначала приводит обе стороны к общему типу.", "`==` ჯერ ორივე მხარეს საერთო ტიპზე დაჰყავს.")],
        tr("Loose equality turns `\"\"` into 0, so they compare equal. Strict `===` compares type and value.", "Нестрогое равенство превращает `\"\"` в 0, и они равны. Строгое `===` сравнивает тип и значение.", "არამკაცრი ტოლობა `\"\"`-ს 0-ად აქცევს და ისინი ტოლია. მკაცრი `===` ტიპსა და მნიშვნელობას ადარებს."),
      ),
    ],
  },
  {
    id: "typescript",
    area: "tech",
    title: tr("TypeScript", "TypeScript", "TypeScript"),
    summary: tr("JavaScript with static types: catch mistakes before running the code.", "JavaScript со статическими типами: ловить ошибки до запуска кода.", "JavaScript სტატიკური ტიპებით: შეცდომების დაჭერა კოდის გაშვებამდე."),
    prereqs: ["javascript"],
    minutes: 12,
    body: [
      P(
        "TypeScript adds **type annotations** that a compiler checks and then erases, producing plain JavaScript. It catches typos in property names, `undefined` where a value is required and wrong argument types — while you type, in the editor. **Union types** and **narrowing** make it model real data well.",
        "TypeScript добавляет **аннотации типов**, которые компилятор проверяет и затем удаляет, выдавая обычный JavaScript. Он ловит опечатки в именах свойств, `undefined` там, где нужно значение, и неверные типы аргументов — прямо в редакторе при наборе. **Объединения типов** и **сужение** позволяют хорошо моделировать реальные данные.",
        "TypeScript **ტიპების ანოტაციებს** ამატებს, რომლებსაც კომპილატორი ამოწმებს და შემდეგ შლის, ჩვეულებრივ JavaScript-ს იძლევა. ის იჭერს თვისებების სახელებში შეცდომებს, `undefined`-ს იქ, სადაც მნიშვნელობაა საჭირო, და არგუმენტების არასწორ ტიპებს — აკრეფისას, რედაქტორში. **ტიპების გაერთიანებები** და **შევიწროება** რეალური მონაცემების კარგად აღწერის საშუალებას იძლევა.",
      ),
      CODE(`
type Result =
  | { ok: true; value: number }
  | { ok: false; error: string };

function show(r: Result): string {
  if (r.ok) return \`Score: \${r.value}\`;   // narrowed: r.value exists here
  return \`Failed: \${r.error}\`;            // and r.error exists here
}
`, "ts"),
    ],
    exercises: [
      mcq(
        "typescript-1",
        "intermediate",
        tr("Where do TypeScript types exist at run time?", "Где существуют типы TypeScript во время выполнения?", "სად არსებობს TypeScript-ის ტიპები შესრულებისას?"),
        [[tr("Nowhere — they are erased; validate external data (API responses) yourself", "Нигде — они стираются; внешние данные (ответы API) проверяйте сами", "არსად — ისინი იშლება; გარე მონაცემები (API პასუხები) თავად შეამოწმეთ"), true], [tr("In the browser, which checks every assignment", "В браузере, который проверяет каждое присваивание", "ბრაუზერში, რომელიც ყოველ მინიჭებას ამოწმებს"), false, tr("Browsers run plain JavaScript; types are gone after compilation.", "Браузеры выполняют обычный JavaScript; после компиляции типов нет.", "ბრაუზერები ჩვეულებრივ JavaScript-ს ასრულებს; კომპილაციის შემდეგ ტიპები აღარ არის.")], [tr("In a hidden JSON file", "В скрытом JSON-файле", "დამალულ JSON ფაილში")], [tr("In the server's database", "В базе данных сервера", "სერვერის ბაზაში")]],
        [tr("What does the compiler output?", "Что выдаёт компилятор?", "რას იძლევა კომპილატორი?")],
        tr("Types guarantee your own code is consistent. Data from outside (JSON, user input) can still be anything, so check it at the boundary (for example with Zod).", "Типы гарантируют согласованность вашего кода. Внешние данные (JSON, ввод) всё равно могут быть чем угодно, поэтому проверяйте их на границе (например, Zod).", "ტიპები თქვენი კოდის თანმიმდევრულობას უზრუნველყოფს. გარე მონაცემები (JSON, შეყვანა) მაინც შეიძლება ნებისმიერი იყოს, ამიტომ საზღვარზე შეამოწმეთ (მაგ. Zod-ით)."),
      ),
      bug(
        "typescript-2",
        "intermediate",
        tr("Which line does the TypeScript compiler reject?", "Какую строку отвергнет компилятор TypeScript?", "რომელ სტრიქონს უარყოფს TypeScript-ის კომპილატორი?"),
        `
interface Student { name: string; grade?: number }
function label(s: Student): string {
  const g = s.grade;
  return s.name + ": " + g.toFixed(1);
}
`,
        4,
        [tr("`grade` is optional. What is its type?", "`grade` необязателен. Какой у него тип?", "`grade` არასავალდებულოა. რა ტიპი აქვს?")],
        tr("`g` is `number | undefined`, so `g.toFixed` may crash. Check first: `g === undefined ? \"—\" : g.toFixed(1)`.", "`g` имеет тип `number | undefined`, и `g.toFixed` может упасть. Сначала проверьте: `g === undefined ? \"—\" : g.toFixed(1)`.", "`g`-ს ტიპია `number | undefined`, ამიტომ `g.toFixed` შეიძლება ჩავარდეს. ჯერ შეამოწმეთ: `g === undefined ? \"—\" : g.toFixed(1)`."),
      ),
    ],
  },
  {
    id: "react",
    area: "tech",
    title: tr("React", "React", "React"),
    summary: tr("Build UIs from components; describe the UI for a state and let React update the DOM.", "Строить интерфейс из компонентов; описывать интерфейс для состояния, а DOM обновит React.", "ინტერფეისის აგება კომპონენტებისგან; მდგომარეობისთვის ინტერფეისის აღწერა, DOM-ს კი React განაახლებს."),
    prereqs: ["javascript", "dom-events"],
    recommended: ["async-js", "typescript"],
    minutes: 16,
    body: [
      P(
        "A React **component** is a function from props and state to JSX. You never edit the page directly: you change state with a setter, React calls your function again, compares the new tree with the old one and patches only the differences into the DOM. This very site is built with React.",
        "**Компонент** React — функция из props и состояния в JSX. Вы никогда не правите страницу напрямую: вы меняете состояние сеттером, React снова вызывает функцию, сравнивает новое дерево со старым и переносит в DOM только отличия. Этот сайт сам построен на React.",
        "React-ის **კომპონენტი** ფუნქციაა props-ებიდან და მდგომარეობიდან JSX-ში. გვერდს პირდაპირ არასოდეს ცვლით: მდგომარეობას სეტერით ცვლით, React ფუნქციას ხელახლა იძახებს, ახალ ხეს ძველს ადარებს და DOM-ში მხოლოდ განსხვავებებს გადაიტანს. ეს საიტი თავად React-ზეა აგებული.",
      ),
      VIZ("flow", { flow: REACT_FLOW }),
      CODE(`
import { useState } from "react";

export function Counter({ label }: { label: string }) {
  const [count, setCount] = useState(0);
  return (
    <button onClick={() => setCount((c) => c + 1)}>
      {label}: {count}
    </button>
  );
}
`, "ts"),
      WARN(
        "Never mutate state (`items.push(x)` then `setItems(items)`): React sees the same array and may skip the update. Create a new one: `setItems([...items, x])`.",
        "Никогда не изменяйте состояние на месте (`items.push(x)`, потом `setItems(items)`): React видит тот же массив и может пропустить обновление. Создайте новый: `setItems([...items, x])`.",
        "არასოდეს შეცვალოთ მდგომარეობა ადგილზე (`items.push(x)`, შემდეგ `setItems(items)`): React იგივე მასივს ხედავს და განახლებას შეიძლება გამოტოვებდეს. შექმენით ახალი: `setItems([...items, x])`.",
      ),
    ],
    exercises: [
      bug(
        "react-1",
        "intermediate",
        tr("Clicking \"Add\" does not update the list on screen. Which line is the problem?", "Нажатие «Add» не обновляет список на экране. Какая строка виновата?", "„Add“-ზე დაწკაპუნება ეკრანზე სიას არ აახლებს. რომელი სტრიქონია პრობლემა?"),
        `
function Todo() {
  const [items, setItems] = useState([]);
  function add() {
    items.push("new task");
    setItems(items);
  }
  return <button onClick={add}>Add ({items.length})</button>;
}
`,
        5,
        [tr("Is a new array ever created?", "Создаётся ли новый массив?", "იქმნება ახალი მასივი?")],
        tr("`push` mutates the existing array, so the state reference does not change and React bails out. Use `setItems([...items, \"new task\"])`.", "`push` меняет существующий массив, ссылка на состояние не меняется, и React пропускает обновление. Используйте `setItems([...items, \"new task\"])`.", "`push` არსებულ მასივს ცვლის, მდგომარეობის მითითება არ იცვლება და React განახლებას ტოვებს. გამოიყენეთ `setItems([...items, \"new task\"])`."),
        { 6: tr("The setter is called — but with the same array object, which React treats as unchanged.", "Сеттер вызывается — но с тем же объектом массива, который React считает неизменным.", "სეტერი გამოიძახება — მაგრამ იმავე მასივის ობიექტით, რომელსაც React უცვლელად თვლის.") },
      ),
      mcq(
        "react-2",
        "intermediate",
        tr("Why does React need a `key` prop on list items?", "Зачем React нужен проп `key` у элементов списка?", "რატომ სჭირდება React-ს `key` props სიის ელემენტებზე?"),
        [[tr("To match items between renders so the right DOM nodes and state are kept when the list changes", "Чтобы сопоставлять элементы между отрисовками и сохранять нужные узлы DOM и состояние при изменении списка", "რომ ელემენტები გადახატვებს შორის დააკავშიროს და სიის ცვლილებისას სწორი DOM კვანძები და მდგომარეობა შეინარჩუნოს"), true], [tr("For CSS styling", "Для стилей CSS", "CSS სტილებისთვის")], [tr("To sort the list", "Чтобы сортировать список", "სიის დასალაგებლად")], [tr("Keys are optional decoration", "Ключи — необязательное украшение", "გასაღებები არასავალდებულო მორთულობაა"), false, tr("Missing or index keys cause wrong state to stick to the wrong row after inserts.", "Отсутствие ключей или ключи-индексы приводят к тому, что после вставок состояние «прилипает» не к той строке.", "გასაღებების არქონა ან ინდექსი-გასაღებები ჩასმის შემდეგ მდგომარეობას არასწორ სტრიქონზე „აწებებს“.")]],
        [tr("Think about inserting an item at the top.", "Представьте вставку элемента в начало.", "წარმოიდგინეთ ელემენტის დასაწყისში ჩასმა.")],
        tr("Stable keys (database ids) let the diff algorithm know which item is which; it is the same idea as using a hash key to identify records.", "Стабильные ключи (id из базы) дают алгоритму сравнения понять, где какой элемент; та же идея, что и хеш-ключ для записей.", "სტაბილური გასაღებები (ბაზის id-ები) შედარების ალგორითმს აგებინებს, სად რომელი ელემენტია; იგივე იდეაა, რაც ჩანაწერების ჰეშ-გასაღები."),
      ),
    ],
  },
  {
    id: "state-management",
    area: "tech",
    title: tr("State management", "Управление состоянием", "მდგომარეობის მართვა"),
    summary: tr("Lift state up, share it with context or a store, and keep server data in a cache.", "Поднимать состояние вверх, делиться им через контекст или хранилище, а данные сервера держать в кеше.", "მდგომარეობის ზემოთ აწევა, კონტექსტით ან საცავით გაზიარება, სერვერის მონაცემების ქეშში შენახვა."),
    prereqs: ["react", "frontend-architecture"],
    minutes: 12,
    body: [
      P(
        "Start with local state. When two components need the same data, **lift** it to their closest common parent. When many distant components need it (current user, theme, language), share it with **context** or a small **store** (Zustand, Redux). Data that comes from an API is **server state**: use a cache library (TanStack Query) that handles loading, errors and refetching.",
        "Начинайте с локального состояния. Когда двум компонентам нужны одни данные, **поднимите** их к ближайшему общему родителю. Когда они нужны многим далёким компонентам (текущий пользователь, тема, язык), делитесь ими через **контекст** или небольшое **хранилище** (Zustand, Redux). Данные из API — это **серверное состояние**: используйте библиотеку кеша (TanStack Query), которая берёт на себя загрузку, ошибки и перезапросы.",
        "დაიწყეთ ლოკალური მდგომარეობით. როცა ორ კომპონენტს ერთი მონაცემები სჭირდება, **აწიეთ** ისინი უახლოეს საერთო მშობლამდე. როცა ბევრ შორეულ კომპონენტს სჭირდება (მიმდინარე მომხმარებელი, თემა, ენა), გააზიარეთ **კონტექსტით** ან პატარა **საცავით** (Zustand, Redux). API-დან მიღებული მონაცემები **სერვერის მდგომარეობაა**: გამოიყენეთ ქეშის ბიბლიოთეკა (TanStack Query), რომელიც ჩატვირთვას, შეცდომებს და ხელახლა მოთხოვნებს მართავს.",
      ),
      TIP(
        "This site's language switch is context; your progress is a tiny store over localStorage that components subscribe to.",
        "Переключатель языка на этом сайте — контекст; ваш прогресс — маленькое хранилище поверх localStorage, на которое подписаны компоненты.",
        "ამ საიტზე ენის გადამრთველი კონტექსტია; თქვენი პროგრესი localStorage-ზე აგებული პატარა საცავია, რომელზეც კომპონენტებია გამოწერილი.",
      ),
    ],
    exercises: [
      mcq(
        "state-management-1",
        "intermediate",
        tr("A search box and a results list are siblings and both need the query. Where should the query state live?", "Поле поиска и список результатов — соседи, и обоим нужен запрос. Где хранить состояние запроса?", "საძიებო ველი და შედეგების სია მეზობლებია და ორივეს მოთხოვნა სჭირდება. სად უნდა ინახებოდეს მოთხოვნის მდგომარეობა?"),
        [[tr("In their common parent, passed down as props", "В их общем родителе, передаётся вниз как props", "მათ საერთო მშობელში, ქვემოთ props-ებად გადაცემული"), true], [tr("Duplicated in both components", "Продублировать в обоих компонентах", "ორივე კომპონენტში დუბლირებული"), false, tr("Two copies drift apart.", "Две копии расходятся.", "ორი ასლი ერთმანეთს შორდება.")], [tr("In a global Redux store, always", "Всегда в глобальном хранилище Redux", "ყოველთვის გლობალურ Redux საცავში")], [tr("In localStorage", "В localStorage", "localStorage-ში")]],
        [tr("The smallest shared owner.", "Наименьший общий владелец.", "უმცირესი საერთო მფლობელი.")],
        tr("Lifting state up keeps one source of truth with the least machinery.", "Подъём состояния даёт один источник истины с минимумом механизмов.", "მდგომარეობის აწევა ჭეშმარიტების ერთ წყაროს უმცირესი მექანიზმით ინარჩუნებს."),
      ),
      mcq(
        "state-management-2",
        "intermediate",
        tr("Which belongs in a server-state cache like TanStack Query rather than a UI store?", "Что относится к кешу серверного состояния (TanStack Query), а не к хранилищу интерфейса?", "რა ეკუთვნის სერვერის მდგომარეობის ქეშს (TanStack Query) და არა ინტერფეისის საცავს?"),
        [[tr("The list of courses fetched from `/api/courses`", "Список курсов, полученный из `/api/courses`", "`/api/courses`-დან მიღებული კურსების სია"), true], [tr("Whether a modal is open", "Открыто ли модальное окно", "ღიაა თუ არა მოდალური ფანჯარა")], [tr("The current dark/light theme", "Текущая тёмная/светлая тема", "მიმდინარე მუქი/ღია თემა")], [tr("Text typed in an input", "Текст, введённый в поле", "ველში აკრეფილი ტექსტი")]],
        [tr("Who owns the data — the browser or the server?", "Кто владеет данными — браузер или сервер?", "ვინ ფლობს მონაცემებს — ბრაუზერი თუ სერვერი?")],
        tr("Server data can go stale and needs loading/error states and refetching — exactly what server-state libraries handle.", "Данные сервера устаревают и требуют состояний загрузки/ошибки и перезапросов — именно этим занимаются библиотеки серверного состояния.", "სერვერის მონაცემები ძველდება და ჩატვირთვის/შეცდომის მდგომარეობებს და ხელახლა მოთხოვნას საჭიროებს — ზუსტად ამას აკეთებს სერვერის მდგომარეობის ბიბლიოთეკები."),
      ),
    ],
  },
  {
    id: "nextjs",
    area: "tech",
    title: tr("Next.js", "Next.js", "Next.js"),
    summary: tr("A React framework with file-based routing and server rendering for fast, indexable pages.", "React-фреймворк с маршрутизацией по файлам и серверной отрисовкой для быстрых, индексируемых страниц.", "React ფრეიმვორკი ფაილებზე დაფუძნებული მარშრუტიზაციით და სერვერზე დახატვით სწრაფი, ინდექსირებადი გვერდებისთვის."),
    prereqs: ["react", "nodejs"],
    minutes: 12,
    body: [
      P(
        "Next.js turns folders into routes (`app/courses/[id]/page.tsx` → `/courses/42`). Pages can render on the server, so the first HTML already contains content — faster first paint and better for search engines. **Server components** fetch data directly on the server and send no JavaScript; **client components** (`\"use client\"`) handle interactivity. Pages can also be generated at build time (static) or on each request (dynamic).",
        "Next.js превращает папки в маршруты (`app/courses/[id]/page.tsx` → `/courses/42`). Страницы могут отрисовываться на сервере, и первый HTML уже содержит контент — быстрее первая отрисовка и лучше для поисковиков. **Серверные компоненты** загружают данные прямо на сервере и не отправляют JavaScript; **клиентские** (`\"use client\"`) отвечают за интерактивность. Страницы можно генерировать при сборке (статически) или при каждом запросе (динамически).",
        "Next.js საქაღალდეებს მარშრუტებად აქცევს (`app/courses/[id]/page.tsx` → `/courses/42`). გვერდების სერვერზე დახატვა შეიძლება, ამიტომ პირველი HTML უკვე შინაარსს შეიცავს — სწრაფი პირველი ჩვენება და უკეთესი საძიებოებისთვის. **სერვერის კომპონენტები** მონაცემებს პირდაპირ სერვერზე ტვირთავს და JavaScript-ს არ აგზავნის; **კლიენტის** (`\"use client\"`) ინტერაქტიულობაზეა პასუხისმგებელი. გვერდების გენერირება შეიძლება აწყობისას (სტატიკურად) ან ყოველ მოთხოვნაზე (დინამიკურად).",
      ),
      CODE(`
// app/courses/[id]/page.tsx  — a server component
export default async function CoursePage({ params }: { params: { id: string } }) {
  const course = await db.course.findUnique({ where: { id: params.id } });
  if (!course) notFound();
  return <h1>{course.title}</h1>;
}
`, "ts"),
    ],
    exercises: [
      mcq(
        "nextjs-1",
        "intermediate",
        tr("A component reads from the database and shows a list, with no buttons. What kind of component should it be?", "Компонент читает базу и показывает список, без кнопок. Каким компонентом ему быть?", "კომპონენტი ბაზას კითხულობს და სიას აჩვენებს, ღილაკების გარეშე. როგორი კომპონენტი უნდა იყოს?"),
        [[tr("A server component", "Серверный компонент", "სერვერის კომპონენტი"), true], [tr("A client component", "Клиентский компонент", "კლიენტის კომპონენტი"), false, tr("It would ship JavaScript and need an API call for no benefit.", "Он отправил бы JavaScript и потребовал бы вызова API без пользы.", "ის JavaScript-ს გაგზავნიდა და API-ს გამოძახებას უსარგებლოდ მოითხოვდა.")], [tr("A web worker", "Веб-воркер", "ვებ-ვორკერი")], [tr("A CSS module", "CSS-модуль", "CSS მოდული")]],
        [tr("Does it need to run in the browser at all?", "Нужно ли ему вообще выполняться в браузере?", "საერთოდ სჭირდება ბრაუზერში შესრულება?")],
        tr("Server components can query data directly and send only HTML, keeping secrets on the server and bundles small.", "Серверные компоненты обращаются к данным напрямую и отправляют лишь HTML, сохраняя секреты на сервере и бандлы маленькими.", "სერვერის კომპონენტები მონაცემებს პირდაპირ მიმართავს და მხოლოდ HTML-ს აგზავნის, საიდუმლოებებს სერვერზე ინახავს, ბანდლებს კი პატარას."),
      ),
      fill(
        "nextjs-2",
        "beginner",
        tr("Which URL does this file serve? Fill in the path.", "Какой URL обслуживает этот файл? Впишите путь.", "რომელ URL-ს ემსახურება ეს ფაილი? ჩაწერეთ გზა."),
        "// file: app/blog/[slug]/page.tsx\n// visiting ____ renders it with slug = \"heaps\"",
        ["/blog/heaps"],
        [tr("Folders become path segments; `[slug]` is a placeholder.", "Папки становятся частями пути; `[slug]` — заполнитель.", "საქაღალდეები გზის ნაწილებად იქცევა; `[slug]` ჩანაცვლების ადგილია.")],
        tr("`app/blog/[slug]/page.tsx` handles `/blog/anything`, passing the segment as `params.slug`.", "`app/blog/[slug]/page.tsx` обрабатывает `/blog/что-угодно`, передавая часть пути как `params.slug`.", "`app/blog/[slug]/page.tsx` ამუშავებს `/blog/ნებისმიერი`-ს და ნაწილს `params.slug`-ად გადასცემს."),
      ),
    ],
  },
  {
    id: "nodejs",
    area: "tech",
    title: tr("Node.js", "Node.js", "Node.js"),
    summary: tr("JavaScript on the server: one thread, an event loop and non-blocking I/O.", "JavaScript на сервере: один поток, цикл событий и неблокирующий ввод-вывод.", "JavaScript სერვერზე: ერთი ნაკადი, მოვლენების ციკლი და არაბლოკირებადი შეტანა-გამოტანა."),
    prereqs: ["javascript", "os"],
    minutes: 12,
    body: [
      P(
        "Node.js runs JavaScript outside the browser using the same event-loop model. One thread handles thousands of connections because it never waits: file and network operations are handed to the OS and the callback runs when they finish. The flip side: one CPU-heavy loop blocks **every** request. Move heavy computation to worker threads or another service.",
        "Node.js выполняет JavaScript вне браузера по той же модели цикла событий. Один поток обслуживает тысячи соединений, потому что никогда не ждёт: операции с файлами и сетью передаются ОС, а колбэк выполняется по их завершении. Обратная сторона: один тяжёлый цикл блокирует **все** запросы. Выносите тяжёлые вычисления в рабочие потоки или другой сервис.",
        "Node.js JavaScript-ს ბრაუზერის გარეთ მოვლენების ციკლის იმავე მოდელით ასრულებს. ერთი ნაკადი ათასობით კავშირს ემსახურება, რადგან არასოდეს ელოდება: ფაილებისა და ქსელის ოპერაციები ოს-ს გადაეცემა, ქოლბექი კი მათი დასრულებისას სრულდება. მეორე მხარე: ერთი მძიმე ციკლი **ყველა** მოთხოვნას ბლოკავს. მძიმე გამოთვლები სამუშაო ნაკადებში ან სხვა სერვისში გაიტანეთ.",
      ),
      CODE(`
import { readFile } from "node:fs/promises";

const config = JSON.parse(await readFile("config.json", "utf8"));  // non-blocking
console.log("loaded", Object.keys(config).length, "settings");
`, "js"),
    ],
    exercises: [
      mcq(
        "nodejs-1",
        "intermediate",
        tr("A Node.js API computes a 3-second report inside a request handler. What happens to other users meanwhile?", "API на Node.js считает отчёт 3 секунды прямо в обработчике запроса. Что происходит с другими пользователями?", "Node.js API 3-წამიან ანგარიშს მოთხოვნის დამმუშავებელში ითვლის. რა ემართება ამ დროს სხვა მომხმარებლებს?"),
        [[tr("They wait — the single thread is busy and the event loop is blocked", "Они ждут — единственный поток занят, и цикл событий заблокирован", "ელოდებიან — ერთადერთი ნაკადი დაკავებულია და მოვლენების ციკლი დაბლოკილია"), true], [tr("Nothing; Node runs each request in its own thread", "Ничего; Node запускает каждый запрос в своём потоке", "არაფერი; Node ყოველ მოთხოვნას საკუთარ ნაკადში უშვებს"), false, tr("That is the thread-per-request model; Node uses one event loop.", "Это модель «поток на запрос»; Node использует один цикл событий.", "ეს „ნაკადი მოთხოვნაზე“ მოდელია; Node ერთ მოვლენების ციკლს იყენებს.")], [tr("They get a 404", "Они получают 404", "ისინი 404-ს იღებენ")], [tr("The OS speeds up the CPU", "ОС ускоряет процессор", "ოს პროცესორს აჩქარებს")]],
        [tr("Is a computation I/O?", "Является ли вычисление вводом-выводом?", "არის გამოთვლა შეტანა-გამოტანა?")],
        tr("Non-blocking only helps with waiting on I/O. CPU work holds the thread; offload it to a worker or a job queue.", "Неблокирующий режим помогает только при ожидании ввода-вывода. Вычисления держат поток; выносите их в воркер или очередь задач.", "არაბლოკირებადი რეჟიმი მხოლოდ შეტანა-გამოტანის ლოდინისას გვეხმარება. გამოთვლა ნაკადს იჭერს; გაიტანეთ ვორკერში ან ამოცანების რიგში."),
      ),
      order(
        "nodejs-2",
        "intermediate",
        tr("Order what happens for `await readFile(...)` in Node.", "Расположите, что происходит при `await readFile(...)` в Node.", "დაალაგეთ, რა ხდება `await readFile(...)`-ისას Node-ში."),
        [
          tr("The read is handed to the OS / thread pool", "Чтение передаётся ОС / пулу потоков", "წაკითხვა ოს-ს / ნაკადების აუზს გადაეცემა"),
          tr("The async function pauses; the event loop serves other work", "Асинхронная функция приостанавливается; цикл событий занимается другой работой", "ასინქრონული ფუნქცია ჩერდება; მოვლენების ციკლი სხვა სამუშაოს ემსახურება"),
          tr("The file read completes", "Чтение файла завершается", "ფაილის წაკითხვა სრულდება"),
          tr("A callback is queued", "Колбэк ставится в очередь", "ქოლბექი რიგში დგება"),
          tr("The function resumes with the file contents", "Функция продолжается с содержимым файла", "ფუნქცია ფაილის შიგთავსით გრძელდება"),
        ],
        [tr("Nothing blocks while the disk works.", "Пока диск работает, ничего не блокируется.", "სანამ დისკი მუშაობს, არაფერი იბლოკება.")],
        tr("`await` releases the thread until the result is ready, which is how one thread serves many clients.", "`await` освобождает поток до готовности результата — так один поток обслуживает многих клиентов.", "`await` ნაკადს შედეგის მზადყოფნამდე ათავისუფლებს — ასე ემსახურება ერთი ნაკადი ბევრ კლიენტს."),
      ),
    ],
  },
  {
    id: "express",
    area: "tech",
    title: tr("Express", "Express", "Express"),
    summary: tr("Minimal Node.js web framework: routes plus a chain of middleware.", "Минималистичный веб-фреймворк для Node.js: маршруты и цепочка промежуточных слоёв.", "მინიმალისტური ვებ-ფრეიმვორკი Node.js-ისთვის: მარშრუტები და შუალედური ფენების ჯაჭვი."),
    prereqs: ["nodejs", "apis"],
    minutes: 12,
    body: [
      P(
        "Express apps are a list of **middleware** functions `(req, res, next)`. Each can inspect or change the request, end it with a response, or call `next()` to pass it on. Routes are middleware bound to a method and path. Logging, JSON parsing, authentication and error handling are all middleware.",
        "Приложение Express — список функций **промежуточного слоя** `(req, res, next)`. Каждая может изучить или изменить запрос, завершить его ответом или вызвать `next()`, передав дальше. Маршруты — промежуточные слои, привязанные к методу и пути. Логирование, разбор JSON, аутентификация и обработка ошибок — всё это промежуточные слои.",
        "Express აპლიკაცია **შუალედური ფენის** ფუნქციების `(req, res, next)` სიაა. თითოეულს შეუძლია მოთხოვნის შესწავლა ან შეცვლა, პასუხით დასრულება ან `next()`-ით შემდეგზე გადაცემა. მარშრუტები მეთოდსა და გზაზე მიბმული შუალედური ფენებია. ლოგირება, JSON-ის გარჩევა, ავთენტიფიკაცია და შეცდომების დამუშავება — ყველაფერი შუალედური ფენებია.",
      ),
      VIZ("flow", { flow: EXPRESS_FLOW }),
      CODE(`
import express from "express";
const app = express();

app.use(express.json());
app.use((req, _res, next) => { console.log(req.method, req.url); next(); });

function requireAuth(req, res, next) {
  if (!req.headers.authorization) return res.status(401).json({ error: "login required" });
  next();
}

app.get("/grades", requireAuth, (req, res) => res.json([{ subject: "math", score: 9 }]));
app.listen(3000);
`, "js"),
    ],
    exercises: [
      bug(
        "express-1",
        "intermediate",
        tr("Requests to `/grades` hang forever. Which line is wrong?", "Запросы к `/grades` висят бесконечно. Какая строка ошибочна?", "`/grades`-ზე მოთხოვნები სამუდამოდ ეკიდება. რომელი სტრიქონია მცდარი?"),
        `
app.use((req, res, next) => {
  req.startedAt = Date.now();
});
app.get("/grades", (req, res) => {
  res.json({ ok: true });
});
`,
        2,
        [tr("What must middleware do if it does not send a response?", "Что должен сделать промежуточный слой, если не отправляет ответ?", "რა უნდა გააკეთოს შუალედურმა ფენამ, თუ პასუხს არ აგზავნის?")],
        tr("The middleware never calls `next()`, so the request never reaches the route and no response is sent. Add `next();` after setting `startedAt`.", "Промежуточный слой не вызывает `next()`, поэтому запрос не доходит до маршрута и ответ не отправляется. Добавьте `next();` после `startedAt`.", "შუალედური ფენა `next()`-ს არ იძახებს, ამიტომ მოთხოვნა მარშრუტამდე არ აღწევს და პასუხი არ იგზავნება. `startedAt`-ის შემდეგ დაამატეთ `next();`."),
      ),
      mcq(
        "express-2",
        "intermediate",
        tr("Why must `app.use(express.json())` come before your routes?", "Почему `app.use(express.json())` должен идти до маршрутов?", "რატომ უნდა იყოს `app.use(express.json())` მარშრუტებამდე?"),
        [[tr("Middleware runs in registration order; routes registered earlier would see an unparsed body", "Промежуточные слои выполняются в порядке регистрации; маршруты, зарегистрированные раньше, увидят неразобранное тело", "შუალედური ფენები რეგისტრაციის წესრიგით სრულდება; ადრე რეგისტრირებული მარშრუტები გაურჩეველ სხეულს დაინახავს"), true], [tr("Express requires it syntactically", "Этого требует синтаксис Express", "ამას Express-ის სინტაქსი მოითხოვს")], [tr("It makes requests faster", "Это ускоряет запросы", "ეს მოთხოვნებს აჩქარებს")], [tr("Order does not matter", "Порядок не важен", "წესრიგს მნიშვნელობა არ აქვს"), false, tr("In Express, order is everything.", "В Express порядок решает всё.", "Express-ში წესრიგი ყველაფერს წყვეტს.")]],
        [tr("Look at the pipeline in the visualization.", "Посмотрите на конвейер в визуализации.", "შეხედეთ კონვეიერს ვიზუალიზაციაში.")],
        tr("`req.body` is only filled once the JSON middleware has run for that request.", "`req.body` заполняется только после того, как для запроса выполнился слой JSON.", "`req.body` მხოლოდ მას შემდეგ ივსება, რაც მოთხოვნისთვის JSON ფენა შესრულდა."),
      ),
    ],
  },
  {
    id: "fastapi",
    area: "tech",
    title: tr("FastAPI", "FastAPI", "FastAPI"),
    summary: tr("Python APIs from type hints: automatic validation, docs and async support.", "API на Python по аннотациям типов: автоматическая проверка, документация и async.", "Python API ტიპების მინიშნებებით: ავტომატური ვალიდაცია, დოკუმენტაცია და async."),
    prereqs: ["apis", "classes"],
    minutes: 14,
    body: [
      P(
        "FastAPI reads your function signatures. A parameter typed `int` in the path is converted and checked; a Pydantic model parameter is parsed from the JSON body; invalid input returns **422** with a precise error, before your code runs. It also generates interactive docs at `/docs` from the same types.",
        "FastAPI читает сигнатуры ваших функций. Параметр пути с типом `int` преобразуется и проверяется; параметр-модель Pydantic разбирается из JSON-тела; неверный ввод возвращает **422** с точной ошибкой ещё до запуска вашего кода. По тем же типам он строит интерактивную документацию на `/docs`.",
        "FastAPI თქვენი ფუნქციების ხელმოწერებს კითხულობს. გზის `int` ტიპის პარამეტრი გარდაიქმნება და მოწმდება; Pydantic მოდელის პარამეტრი JSON სხეულიდან იშლება; არასწორი შეყვანა **422**-ს ზუსტი შეცდომით აბრუნებს თქვენი კოდის გაშვებამდე. იმავე ტიპებით ის `/docs`-ზე ინტერაქტიულ დოკუმენტაციას ქმნის.",
      ),
      VIZ("flow", { flow: FASTAPI_FLOW }),
      CODE(`
from fastapi import Depends, FastAPI, HTTPException
from pydantic import BaseModel, Field

app = FastAPI()

class TaskIn(BaseModel):
    title: str = Field(min_length=1, max_length=200)
    priority: int = Field(default=3, ge=1, le=5)

@app.post("/tasks", status_code=201)
def create_task(task: TaskIn, db=Depends(get_db)):
    return db.insert_task(task.title, task.priority)

@app.get("/tasks/{task_id}")
def read_task(task_id: int, db=Depends(get_db)):
    task = db.get_task(task_id)
    if task is None:
        raise HTTPException(404, "task not found")
    return task
`),
    ],
    exercises: [
      predict(
        "fastapi-1",
        "intermediate",
        tr("With the code above, what does `POST /tasks` with body `{\"title\": \"\", \"priority\": 9}` return?", "Что вернёт `POST /tasks` с телом `{\"title\": \"\", \"priority\": 9}` для кода выше?", "რას დააბრუნებს ზემოთ მოცემული კოდისთვის `POST /tasks` სხეულით `{\"title\": \"\", \"priority\": 9}`?"),
        "class TaskIn(BaseModel):\n    title: str = Field(min_length=1, max_length=200)\n    priority: int = Field(default=3, ge=1, le=5)",
        [["201 Created"], ["422 with two validation errors", true], ["500 Internal Server Error", false, tr("Validation happens before your function, so it never crashes on this input.", "Проверка идёт до вашей функции, поэтому на этом вводе она не падает.", "ვალიდაცია თქვენს ფუნქციამდე ხდება, ამიტომ ამ შეყვანაზე არ ვარდება.")], ["400 Bad Request"]],
        [tr("Check each field against its constraints.", "Проверьте каждое поле на ограничения.", "შეამოწმეთ ყოველი ველი შეზღუდვებზე.")],
        tr("The empty title violates `min_length=1` and 9 violates `le=5`; FastAPI reports both in one 422 response.", "Пустой заголовок нарушает `min_length=1`, а 9 — `le=5`; FastAPI сообщает об обоих в одном ответе 422.", "ცარიელი სათაური არღვევს `min_length=1`-ს, 9 კი — `le=5`-ს; FastAPI ორივეს ერთ 422 პასუხში იტყობინება."),
      ),
      write(
        "fastapi-2",
        "advanced",
        tr("Without FastAPI, write the validation it does for you: `validate_task(body)` returns a list of error strings (`\"title\"` if missing or empty, `\"priority\"` if present and not an int in 1..5). Empty list means valid.", "Без FastAPI напишите проверку, которую он делает за вас: `validate_task(body)` возвращает список строк-ошибок (`\"title\"`, если отсутствует или пуст; `\"priority\"`, если задан и не целое из 1..5). Пустой список — всё верно.", "FastAPI-ს გარეშე დაწერეთ ვალიდაცია, რომელსაც ის თქვენ ნაცვლად აკეთებს: `validate_task(body)` შეცდომების სტრიქონების სიას აბრუნებს (`\"title\"`, თუ აკლია ან ცარიელია; `\"priority\"`, თუ მოცემულია და 1..5-ის მთელი რიცხვი არ არის). ცარიელი სია ნიშნავს სწორს."),
        {
          fn: "validate_task",
          starter: "def validate_task(body):\n    pass",
          tests: [["{'title': 'Read', 'priority': 2}", "[]"], ["{'title': '', 'priority': 9}", "['title', 'priority']"], ["{}", "['title']"], ["{'title': 'x', 'priority': '3'}", "['priority']"], ["{'title': 'x', 'priority': True}", "['priority']"]],
          solution: "def validate_task(body):\n    errors = []\n    title = body.get('title')\n    if not isinstance(title, str) or not title:\n        errors.append('title')\n    if 'priority' in body:\n        p = body['priority']\n        if type(p) is not int or not 1 <= p <= 5:\n            errors.append('priority')\n    return errors",
        },
        [tr("`True` is an `int` subclass in Python — check `type(p) is int`.", "`True` — подкласс `int` в Python, проверяйте `type(p) is int`.", "`True` Python-ში `int`-ის ქვეკლასია — შეამოწმეთ `type(p) is int`."), tr("Collect all errors rather than stopping at the first.", "Собирайте все ошибки, а не останавливайтесь на первой.", "შეაგროვეთ ყველა შეცდომა და ნუ გაჩერდებით პირველზე.")],
        tr("Writing it by hand shows why declarative models help: every rule here is one annotation in Pydantic.", "Ручная реализация показывает пользу декларативных моделей: каждое правило здесь — одна аннотация в Pydantic.", "ხელით დაწერა აჩვენებს დეკლარაციული მოდელების სარგებელს: აქ ყოველი წესი Pydantic-ში ერთი ანოტაციაა."),
      ),
    ],
  },
  {
    id: "django",
    area: "tech",
    title: tr("Django", "Django", "Django"),
    summary: tr("A batteries-included Python framework: ORM, migrations, admin, auth and templates.", "Python-фреймворк «всё включено»: ORM, миграции, админка, аутентификация и шаблоны.", "Python ფრეიმვორკი „ყველაფერი შიგნით“: ORM, მიგრაციები, ადმინი, ავთენტიფიკაცია და შაბლონები."),
    prereqs: ["relational", "classes", "http"],
    minutes: 14,
    body: [
      P(
        "Django follows **MTV**: **models** (Python classes mapped to tables by the ORM), **templates** (HTML) and **views** (functions that turn requests into responses). Change a model, run `makemigrations` and `migrate`, and the database schema follows. The built-in admin gives staff a working back office in minutes — useful for a school's enrolment system.",
        "Django следует схеме **MTV**: **модели** (классы Python, которые ORM отображает на таблицы), **шаблоны** (HTML) и **представления** (функции, превращающие запросы в ответы). Измените модель, выполните `makemigrations` и `migrate` — и схема базы последует. Встроенная админка за минуты даёт сотрудникам рабочий бэк-офис — полезно для системы зачисления в школу.",
        "Django **MTV** სქემას მიჰყვება: **მოდელები** (Python კლასები, რომლებსაც ORM ცხრილებზე ასახავს), **შაბლონები** (HTML) და **წარმოდგენები** (ფუნქციები, რომლებიც მოთხოვნებს პასუხებად აქცევს). შეცვალეთ მოდელი, გაუშვით `makemigrations` და `migrate` — და ბაზის სქემა მიჰყვება. ჩაშენებული ადმინი თანამშრომლებს წუთებში სამუშაო ბექ-ოფისს აძლევს — სასარგებლოა სკოლის ჩარიცხვის სისტემისთვის.",
      ),
      CODE(`
# models.py
class Student(models.Model):
    name = models.CharField(max_length=100)
    school = models.ForeignKey("School", on_delete=models.CASCADE)

# views.py
def students_in(request, school_id):
    students = Student.objects.filter(school_id=school_id).order_by("name")
    return render(request, "students.html", {"students": students})
`),
      WARN(
        "The **N+1 query** trap: looping over students and reading `s.school.name` runs one query per student. Use `select_related(\"school\")` to fetch them in one join.",
        "Ловушка **N+1 запросов**: цикл по ученикам с чтением `s.school.name` выполняет запрос на каждого ученика. Используйте `select_related(\"school\")`, чтобы получить всё одним JOIN.",
        "**N+1 მოთხოვნის** ხაფანგი: მოსწავლეებზე ციკლი `s.school.name`-ის წაკითხვით ყოველ მოსწავლეზე ერთ მოთხოვნას ასრულებს. გამოიყენეთ `select_related(\"school\")`, რომ ყველაფერი ერთი JOIN-ით მიიღოთ.",
      ),
    ],
    exercises: [
      mcq(
        "django-1",
        "intermediate",
        tr("A page listing 500 students takes 501 database queries. What is the fix?", "Страница со списком 500 учеников делает 501 запрос к базе. Как исправить?", "500 მოსწავლის სიის გვერდი ბაზას 501 მოთხოვნას უგზავნის. როგორ გავასწოროთ?"),
        [[tr("`Student.objects.select_related(\"school\")`", "`Student.objects.select_related(\"school\")`", "`Student.objects.select_related(\"school\")`"), true], [tr("Add more database servers", "Добавить серверов баз данных", "ბაზის სერვერების დამატება"), false, tr("The number of round-trips is the problem, not capacity.", "Проблема в числе обращений, а не в мощности.", "პრობლემა მიმართვების რაოდენობაა და არა სიმძლავრე.")], [tr("Paginate to 10 per page and accept 11 queries", "Разбить по 10 на страницу и смириться с 11 запросами", "გვერდზე 10-ად დაყოფა და 11 მოთხოვნასთან შეგუება")], [tr("Use raw SQL everywhere", "Везде использовать сырой SQL", "ყველგან ნედლი SQL-ის გამოყენება")]],
        [tr("1 query for the list + 1 per student for the school.", "1 запрос на список + по 1 на каждого ученика для школы.", "1 მოთხოვნა სიისთვის + თითო ყოველ მოსწავლეზე სკოლისთვის.")],
        tr("`select_related` performs a SQL JOIN so the related school comes back in the same query: 1 query total.", "`select_related` выполняет SQL JOIN, и связанная школа приходит в том же запросе: всего 1 запрос.", "`select_related` SQL JOIN-ს ასრულებს და დაკავშირებული სკოლა იმავე მოთხოვნაში მოდის: სულ 1 მოთხოვნა."),
      ),
      order(
        "django-2",
        "beginner",
        tr("Order the steps to add a `birth_date` field to an existing Django model.", "Расположите шаги добавления поля `birth_date` в существующую модель Django.", "დაალაგეთ ნაბიჯები არსებულ Django მოდელში `birth_date` ველის დასამატებლად."),
        [
          tr("Add the field to the model class", "Добавить поле в класс модели", "ველის დამატება მოდელის კლასში"),
          tr("Run `python manage.py makemigrations`", "Выполнить `python manage.py makemigrations`", "`python manage.py makemigrations`-ის გაშვება"),
          tr("Review the generated migration file", "Проверить созданный файл миграции", "შექმნილი მიგრაციის ფაილის გადახედვა"),
          tr("Run `python manage.py migrate`", "Выполнить `python manage.py migrate`", "`python manage.py migrate`-ის გაშვება"),
          tr("Use the field in forms and views", "Использовать поле в формах и представлениях", "ველის გამოყენება ფორმებსა და წარმოდგენებში"),
        ],
        [tr("Code first, then the migration, then the database.", "Сначала код, потом миграция, потом база.", "ჯერ კოდი, შემდეგ მიგრაცია, შემდეგ ბაზა.")],
        tr("Migrations are versioned schema changes committed with the code, so every environment's database evolves the same way.", "Миграции — версионированные изменения схемы, коммитящиеся с кодом, поэтому база в каждом окружении меняется одинаково.", "მიგრაციები სქემის ვერსიონირებული ცვლილებებია, კოდთან ერთად კომიტდება, ამიტომ ყოველ გარემოში ბაზა ერთნაირად ვითარდება."),
      ),
    ],
  },
  {
    id: "flask",
    area: "tech",
    title: tr("Flask", "Flask", "Flask"),
    summary: tr("A micro-framework: routes and requests, and you choose everything else.", "Микрофреймворк: маршруты и запросы, а всё остальное выбираете вы.", "მიკროფრეიმვორკი: მარშრუტები და მოთხოვნები, დანარჩენს კი თქვენ ირჩევთ."),
    prereqs: ["http", "functions"],
    minutes: 10,
    body: [
      P(
        "Flask gives you routing, a request object and templates, and stops there. Database, validation and auth come from extensions you pick. That makes it quick to learn and good for small services or prototypes; larger apps need discipline (blueprints, an application factory) to stay organised.",
        "Flask даёт маршрутизацию, объект запроса и шаблоны — и всё. База, проверка и аутентификация — расширения на ваш выбор. Поэтому его быстро освоить, и он хорош для небольших сервисов и прототипов; большим приложениям нужна дисциплина (blueprints, фабрика приложения), чтобы оставаться упорядоченными.",
        "Flask გაძლევთ მარშრუტიზაციას, მოთხოვნის ობიექტს და შაბლონებს — და ესაა. ბაზა, ვალიდაცია და ავთენტიფიკაცია თქვენ მიერ არჩეული გაფართოებებია. ამიტომ სწრაფად ისწავლება და კარგია პატარა სერვისებისა და პროტოტიპებისთვის; დიდ აპლიკაციებს მოწესრიგებისთვის დისციპლინა სჭირდება (blueprints, აპლიკაციის ქარხანა).",
      ),
      CODE(`
from flask import Flask, jsonify, request

app = Flask(__name__)
tasks = []

@app.post("/tasks")
def add_task():
    data = request.get_json(silent=True) or {}
    if not data.get("title"):
        return jsonify(error="title required"), 400
    tasks.append({"id": len(tasks) + 1, "title": data["title"]})
    return jsonify(tasks[-1]), 201
`),
      CMP(
        [tr("Framework", "Фреймворк", "ფრეიმვორკი"), tr("Strength", "Сильная сторона", "ძლიერი მხარე"), tr("Typical use", "Типичное применение", "ტიპური გამოყენება")],
        [tr("Flask", "Flask", "Flask"), tr("Small, flexible", "Маленький, гибкий", "პატარა, მოქნილი"), tr("Small services, prototypes", "Небольшие сервисы, прототипы", "პატარა სერვისები, პროტოტიპები")],
        [tr("Django", "Django", "Django"), tr("Everything included", "Всё включено", "ყველაფერი შიგნით"), tr("Content sites, admin-heavy apps", "Контентные сайты, приложения с админкой", "კონტენტის საიტები, ადმინიანი აპლიკაციები")],
        [tr("FastAPI", "FastAPI", "FastAPI"), tr("Typed validation, async, auto docs", "Типизированная проверка, async, автодокументация", "ტიპიზებული ვალიდაცია, async, ავტოდოკუმენტაცია"), tr("JSON APIs", "JSON API", "JSON API")],
      ),
    ],
    exercises: [
      mcq(
        "flask-1",
        "beginner",
        tr("In the Flask example, what does `return jsonify(error=...), 400` do?", "Что делает `return jsonify(error=...), 400` в примере Flask?", "რას აკეთებს `return jsonify(error=...), 400` Flask-ის მაგალითში?"),
        [[tr("Sends a JSON body with status 400", "Отправляет JSON-тело с кодом 400", "JSON სხეულს 400 კოდით აგზავნის"), true], [tr("Raises an exception", "Выбрасывает исключение", "გამონაკლისს აგდებს")], [tr("Logs an error and returns 200", "Пишет ошибку в лог и возвращает 200", "შეცდომას ლოგში წერს და 200-ს აბრუნებს"), false, tr("The second tuple item is the status code.", "Второй элемент кортежа — код состояния.", "კორტეჟის მეორე ელემენტი სტატუსის კოდია.")], [tr("Redirects to /error", "Перенаправляет на /error", "/error-ზე გადამისამართებს")]],
        [tr("A view may return `(body, status)`.", "Представление может вернуть `(body, status)`.", "წარმოდგენას შეუძლია `(body, status)`-ის დაბრუნება.")],
        tr("Flask lets a view return a tuple of body and status, so validation errors get an honest 400.", "Flask позволяет вернуть кортеж из тела и кода, поэтому ошибки проверки получают честный 400.", "Flask წარმოდგენას სხეულისა და კოდის კორტეჟის დაბრუნების საშუალებას აძლევს, ამიტომ ვალიდაციის შეცდომები პატიოსან 400-ს იღებს."),
      ),
      mcq(
        "flask-2",
        "intermediate",
        tr("The example stores tasks in a Python list. What breaks in production?", "В примере задачи хранятся в списке Python. Что сломается в продакшене?", "მაგალითში ამოცანები Python-ის სიაში ინახება. რა გაფუჭდება წარმოებაში?"),
        [[tr("Data is lost on restart and each server process has its own different list", "Данные теряются при перезапуске, и у каждого процесса сервера свой список", "მონაცემები გადატვირთვისას იკარგება და სერვერის ყოველ პროცესს საკუთარი სია აქვს"), true], [tr("Lists cannot hold dicts", "Списки не могут хранить словари", "სიები ლექსიკონებს ვერ ინახავს")], [tr("Flask forbids global variables", "Flask запрещает глобальные переменные", "Flask გლობალურ ცვლადებს კრძალავს")], [tr("Nothing", "Ничего", "არაფერი")]],
        [tr("Production runs several worker processes.", "В продакшене работает несколько процессов-обработчиков.", "წარმოებაში რამდენიმე დამმუშავებელი პროცესი მუშაობს.")],
        tr("In-memory state is neither durable nor shared; use a database. This is the stateless-server rule in action.", "Состояние в памяти не надёжно и не общее; используйте базу. Это правило серверов без состояния в действии.", "მეხსიერებაში მდგომარეობა არც საიმედოა და არც საერთო; გამოიყენეთ ბაზა. ეს მდგომარეობის გარეშე სერვერების წესია მოქმედებაში."),
      ),
    ],
  },
  {
    id: "postgresql",
    area: "tech",
    title: tr("PostgreSQL", "PostgreSQL", "PostgreSQL"),
    summary: tr("A powerful open-source relational database: constraints, indexes, transactions, JSONB.", "Мощная открытая реляционная база: ограничения, индексы, транзакции, JSONB.", "ძლიერი ღია რელაციური ბაზა: შეზღუდვები, ინდექსები, ტრანზაქციები, JSONB."),
    prereqs: ["relational"],
    minutes: 12,
    body: [
      P(
        "PostgreSQL enforces your rules at the data layer: `NOT NULL`, `UNIQUE`, `CHECK (score BETWEEN 0 AND 10)`, foreign keys. It supports real transactions, many index types (B-tree, GIN for full-text and JSONB), and `EXPLAIN ANALYZE` to see exactly how a query runs.",
        "PostgreSQL соблюдает правила на уровне данных: `NOT NULL`, `UNIQUE`, `CHECK (score BETWEEN 0 AND 10)`, внешние ключи. Он поддерживает настоящие транзакции, много типов индексов (B-дерево, GIN для полнотекстового поиска и JSONB) и `EXPLAIN ANALYZE`, показывающий, как именно выполняется запрос.",
        "PostgreSQL წესებს მონაცემების დონეზე იცავს: `NOT NULL`, `UNIQUE`, `CHECK (score BETWEEN 0 AND 10)`, გარე გასაღებები. ის ნამდვილ ტრანზაქციებს, ინდექსების ბევრ ტიპს (B-ხე, GIN სრულტექსტური ძებნისა და JSONB-სთვის) და `EXPLAIN ANALYZE`-ს უჭერს მხარს, რომელიც აჩვენებს, ზუსტად როგორ სრულდება მოთხოვნა.",
      ),
      CODE(`
BEGIN;
UPDATE accounts SET balance = balance - 50 WHERE id = 1;
UPDATE accounts SET balance = balance + 50 WHERE id = 2;
COMMIT;      -- both or neither

CREATE INDEX ON grades (student_id);
EXPLAIN ANALYZE SELECT * FROM grades WHERE student_id = 42;
`, "sql"),
    ],
    exercises: [
      mcq(
        "postgresql-1",
        "intermediate",
        tr("Where should the rule \"a score is between 0 and 10\" be enforced?", "Где обеспечивать правило «оценка от 0 до 10»?", "სად უნდა იყოს დაცული წესი „ქულა 0-დან 10-მდეა“?"),
        [[tr("In the API and also as a `CHECK` constraint in the database", "В API и дополнительно как ограничение `CHECK` в базе", "API-ში და დამატებით `CHECK` შეზღუდვად ბაზაში"), true], [tr("Only in the frontend form", "Только в форме на фронтенде", "მხოლოდ ფრონტენდის ფორმაში"), false, tr("Anyone can call the API directly and skip the form.", "Любой может вызвать API напрямую и обойти форму.", "ნებისმიერს შეუძლია API პირდაპირ გამოიძახოს და ფორმას გვერდი აუაროს.")], [tr("Only in a nightly cleanup script", "Только в ночном скрипте очистки", "მხოლოდ ღამის გაწმენდის სკრიპტში")], [tr("Nowhere — trust users", "Нигде — доверять пользователям", "არსად — მომხმარებლებს ვენდოთ")]],
        [tr("Defence in depth.", "Эшелонированная защита.", "მრავალშრიანი დაცვა.")],
        tr("The API gives friendly errors; the database constraint guarantees no code path (scripts, future services, bugs) can store invalid data.", "API выдаёт понятные ошибки; ограничение базы гарантирует, что никакой путь (скрипты, будущие сервисы, баги) не сохранит неверные данные.", "API გასაგებ შეცდომებს იძლევა; ბაზის შეზღუდვა უზრუნველყოფს, რომ არცერთმა გზამ (სკრიპტები, მომავალი სერვისები, ხარვეზები) არასწორი მონაცემები ვერ შეინახოს."),
      ),
      fill(
        "postgresql-2",
        "beginner",
        tr("Complete the command that shows how PostgreSQL actually executed a query.", "Допишите команду, показывающую, как PostgreSQL на самом деле выполнил запрос.", "დაასრულეთ ბრძანება, რომელიც აჩვენებს, როგორ შეასრულა PostgreSQL-მა მოთხოვნა სინამდვილეში."),
        "____ SELECT * FROM grades WHERE student_id = 42;",
        ["EXPLAIN ANALYZE", "explain analyze"],
        [tr("Two words: one plans, one runs and measures.", "Два слова: одно планирует, другое выполняет и измеряет.", "ორი სიტყვა: ერთი გეგმავს, მეორე ასრულებს და ზომავს.")],
        tr("`EXPLAIN ANALYZE` runs the query and shows the plan with real timings — the first step for any slow query.", "`EXPLAIN ANALYZE` выполняет запрос и показывает план с реальным временем — первый шаг для любого медленного запроса.", "`EXPLAIN ANALYZE` მოთხოვნას ასრულებს და გეგმას რეალური დროებით აჩვენებს — პირველი ნაბიჯი ნებისმიერი ნელი მოთხოვნისთვის."),
      ),
    ],
  },
  {
    id: "redis",
    area: "tech",
    title: tr("Redis", "Redis", "Redis"),
    summary: tr("An in-memory key-value store for caches, sessions, rate limits and queues.", "Хранилище ключ-значение в памяти для кешей, сессий, ограничений частоты и очередей.", "მეხსიერებაში გასაღები-მნიშვნელობის საცავი ქეშების, სესიების, სიხშირის შეზღუდვებისა და რიგებისთვის."),
    prereqs: ["hash-tables", "databases"],
    minutes: 12,
    body: [
      P(
        "Redis keeps data in RAM, so reads and writes take well under a millisecond. Values can be strings, lists, sets, sorted sets and hashes; every key can **expire** after a time. Common uses: caching slow query results, storing sessions, counting requests per minute for **rate limiting**, leaderboards (sorted sets) and simple job queues (lists).",
        "Redis держит данные в оперативной памяти, поэтому чтение и запись занимают гораздо меньше миллисекунды. Значения бывают строками, списками, множествами, упорядоченными множествами и хешами; любой ключ может **истекать** через время. Типичные применения: кеш медленных запросов, сессии, подсчёт запросов в минуту для **ограничения частоты**, таблицы лидеров (упорядоченные множества) и простые очереди задач (списки).",
        "Redis მონაცემებს ოპერატიულ მეხსიერებაში ინახავს, ამიტომ კითხვა და ჩაწერა მილიწამზე ბევრად ნაკლებს იკავებს. მნიშვნელობები შეიძლება იყოს სტრიქონები, სიები, სიმრავლეები, დალაგებული სიმრავლეები და ჰეშები; ყოველ გასაღებს დროის შემდეგ **ვადის გასვლა** შეუძლია. ტიპური გამოყენება: ნელი მოთხოვნების ქეში, სესიები, წუთში მოთხოვნების დათვლა **სიხშირის შეზღუდვისთვის**, ლიდერბორდები (დალაგებული სიმრავლეები) და მარტივი ამოცანების რიგები (სიები).",
      ),
      CODE(`
SET lesson:42:html "<h1>Heaps</h1>…" EX 300   # cache for 5 minutes
GET lesson:42:html
INCR rate:203.0.113.7:2026-12-10T10:15        # requests this minute
EXPIRE rate:203.0.113.7:2026-12-10T10:15 60
ZADD olympiad 87 "Ana" 92 "Gio"
ZREVRANGE olympiad 0 9 WITHSCORES             # top 10
`, "bash"),
    ],
    exercises: [
      write(
        "redis-1",
        "advanced",
        tr("Simulate a cache with expiry. `run(ops)` processes `(\"set\", key, value, ttl, now)` and `(\"get\", key, now)` operations and returns the list of `get` results (`None` when missing or expired). An entry set at time t with ttl d is valid while `now < t + d`.", "Смоделируйте кеш с истечением. `run(ops)` обрабатывает операции `(\"set\", key, value, ttl, now)` и `(\"get\", key, now)` и возвращает список результатов `get` (`None`, если нет или истёк). Запись, заданная в момент t с ttl d, действительна, пока `now < t + d`.", "მოახდინეთ ვადიანი ქეშის სიმულაცია. `run(ops)` ამუშავებს ოპერაციებს `(\"set\", key, value, ttl, now)` და `(\"get\", key, now)` და აბრუნებს `get`-ის შედეგების სიას (`None`, თუ არ არის ან ვადა გავიდა). t მომენტში d ttl-ით დაყენებული ჩანაწერი მოქმედებს, სანამ `now < t + d`."),
        {
          fn: "run",
          starter: "def run(ops):\n    pass",
          tests: [["[('set', 'a', 1, 10, 0), ('get', 'a', 5), ('get', 'a', 10)]", "[1, None]"], ["[('get', 'x', 0)]", "[None]"], ["[('set', 'k', 'v', 5, 0), ('set', 'k', 'w', 5, 4), ('get', 'k', 8)]", "['w']"]],
          solution: "def run(ops):\n    store, out = {}, []\n    for op in ops:\n        if op[0] == 'set':\n            _, key, value, ttl, now = op\n            store[key] = (value, now + ttl)\n        else:\n            _, key, now = op\n            entry = store.get(key)\n            if entry and now < entry[1]:\n                out.append(entry[0])\n            else:\n                store.pop(key, None)\n                out.append(None)\n    return out",
        },
        [tr("Store `(value, expires_at)` in a dict.", "Храните в словаре `(value, expires_at)`.", "ლექსიკონში შეინახეთ `(value, expires_at)`."), tr("Expire lazily: check the time when reading.", "Истекайте лениво: проверяйте время при чтении.", "ვადის გასვლა ზარმაცად: დრო წაკითხვისას შეამოწმეთ.")],
        tr("Redis does the same: it expires keys lazily on access plus a background sweep, so expired data never leaks out.", "Redis делает так же: истекает ключи лениво при обращении плюс фоновая очистка, поэтому устаревшие данные не просачиваются.", "Redis იგივეს აკეთებს: გასაღებებს მიმართვისას ზარმაცად აუქმებს და ფონურად წმენდს, ამიტომ ვადაგასული მონაცემები არ ჟონავს."),
      ),
      mcq(
        "redis-2",
        "intermediate",
        tr("Which Redis structure gives a live top-10 olympiad leaderboard most directly?", "Какая структура Redis проще всего даёт живую таблицу топ-10 олимпиады?", "Redis-ის რომელი სტრუქტურა იძლევა ოლიმპიადის ცოცხალ ტოპ-10-ს ყველაზე პირდაპირ?"),
        [[tr("Sorted set (ZADD / ZREVRANGE)", "Упорядоченное множество (ZADD / ZREVRANGE)", "დალაგებული სიმრავლე (ZADD / ZREVRANGE)"), true], [tr("A list, sorted on every read", "Список, сортируемый при каждом чтении", "სია, ყოველ წაკითხვაზე დალაგებული"), false, tr("Sorting on every read is O(n log n) each time.", "Сортировка при каждом чтении — O(n log n) каждый раз.", "ყოველ წაკითხვაზე დალაგება ყოველ ჯერზე O(n log n)-ია.")], [tr("A plain string with JSON", "Обычная строка с JSON", "ჩვეულებრივი სტრიქონი JSON-ით")], [tr("A set", "Множество", "სიმრავლე")]],
        [tr("You need members kept in score order.", "Нужно, чтобы участники хранились по очкам.", "საჭიროა, რომ მონაწილეები ქულების მიხედვით ინახებოდეს.")],
        tr("Sorted sets keep members ordered by score (a skip list inside): updates are O(log n) and the top k is O(log n + k).", "Упорядоченные множества держат участников по очкам (внутри — список с пропусками): обновление O(log n), топ k — O(log n + k).", "დალაგებული სიმრავლეები მონაწილეებს ქულებით ინახავს (შიგნით — გამოტოვებების სია): განახლება O(log n)-ია, ტოპ k — O(log n + k)."),
      ),
    ],
  },
  {
    id: "docker",
    area: "tech",
    title: tr("Docker", "Docker", "Docker"),
    summary: tr("Package an app with its exact dependencies into an image that runs the same everywhere.", "Упаковать приложение с точными зависимостями в образ, который везде работает одинаково.", "აპლიკაციის ზუსტი დამოკიდებულებებით შეფუთვა იმიჯში, რომელიც ყველგან ერთნაირად მუშაობს."),
    prereqs: ["os", "networking"],
    minutes: 12,
    body: [
      P(
        "A **Dockerfile** lists steps to build an **image**: a base OS layer, your dependencies, your code and the start command. A **container** is a running instance of an image, isolated from others but sharing the host's kernel — much lighter than a virtual machine. \"Works on my machine\" becomes \"works in this image\".",
        "**Dockerfile** перечисляет шаги сборки **образа**: базовый слой ОС, зависимости, ваш код и команда запуска. **Контейнер** — запущенный экземпляр образа, изолированный от других, но использующий ядро хоста, — гораздо легче виртуальной машины. «Работает на моей машине» превращается в «работает в этом образе».",
        "**Dockerfile** **იმიჯის** აწყობის ნაბიჯებს ჩამოთვლის: ოს-ის საბაზო ფენა, დამოკიდებულებები, თქვენი კოდი და გაშვების ბრძანება. **კონტეინერი** იმიჯის გაშვებული ეგზემპლარია, სხვებისგან იზოლირებული, მაგრამ მასპინძლის ბირთვს იყენებს — ვირტუალურ მანქანაზე ბევრად მსუბუქია. „ჩემს მანქანაზე მუშაობს“ ხდება „ამ იმიჯში მუშაობს“.",
      ),
      CODE(`
FROM python:3.13-slim
WORKDIR /app
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt   # cached unless requirements change
COPY . .
USER 1000                                            # do not run as root
CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000"]
`, "bash"),
      UL(
        tr("Each instruction is a cached **layer**; copy dependency files before source code so code edits do not reinstall everything.", "Каждая инструкция — кешируемый **слой**; копируйте файлы зависимостей до исходного кода, чтобы правки кода не переустанавливали всё.", "ყოველი ინსტრუქცია ქეშირებადი **ფენაა**; დამოკიდებულებების ფაილები წყაროს კოდამდე დააკოპირეთ, რომ კოდის შესწორებამ ყველაფერი ხელახლა არ დააყენოს."),
        tr("**Docker Compose** starts several containers together (API + PostgreSQL + Redis) with one command.", "**Docker Compose** запускает несколько контейнеров вместе (API + PostgreSQL + Redis) одной командой.", "**Docker Compose** რამდენიმე კონტეინერს ერთად უშვებს (API + PostgreSQL + Redis) ერთი ბრძანებით."),
        tr("Pass secrets as environment variables at run time; never bake them into the image.", "Передавайте секреты переменными окружения при запуске; никогда не вшивайте их в образ.", "საიდუმლოებები გაშვებისას გარემოს ცვლადებად გადაეცით; არასოდეს ჩააშენოთ იმიჯში."),
      ),
    ],
    exercises: [
      bug(
        "docker-1",
        "intermediate",
        tr("Every one-line code change makes `docker build` reinstall all packages (slow). Which line should move later?", "Каждое изменение одной строки кода заставляет `docker build` переустанавливать все пакеты (медленно). Какую строку нужно перенести ниже?", "კოდის ერთი სტრიქონის ყოველი ცვლილება `docker build`-ს ყველა პაკეტის ხელახლა დაყენებას აიძულებს (ნელა). რომელი სტრიქონი უნდა გადავიდეს ქვემოთ?"),
        `
FROM python:3.13-slim
WORKDIR /app
COPY . .
RUN pip install -r requirements.txt
CMD ["python", "main.py"]
`,
        3,
        [tr("A layer's cache breaks when anything it copies changes.", "Кеш слоя сбрасывается, когда меняется что-либо из копируемого им.", "ფენის ქეში ირღვევა, როცა მის მიერ დაკოპირებული რამე იცვლება.")],
        tr("`COPY . .` before `pip install` means any code edit invalidates the install layer. Copy `requirements.txt` first, install, then `COPY . .`.", "`COPY . .` перед `pip install` значит, что любая правка кода сбрасывает слой установки. Сначала скопируйте `requirements.txt`, установите, затем `COPY . .`.", "`COPY . .` `pip install`-მდე ნიშნავს, რომ კოდის ნებისმიერი შესწორება ინსტალაციის ფენას აუქმებს. ჯერ `requirements.txt` დააკოპირეთ, დააყენეთ, შემდეგ `COPY . .`."),
      ),
      mcq(
        "docker-2",
        "beginner",
        tr("What is the main difference between a container and a virtual machine?", "Главное отличие контейнера от виртуальной машины?", "რა არის კონტეინერისა და ვირტუალური მანქანის მთავარი განსხვავება?"),
        [[tr("Containers share the host's kernel; VMs each run a full operating system", "Контейнеры используют ядро хоста; каждая ВМ запускает полную ОС", "კონტეინერები მასპინძლის ბირთვს იყენებს; ყოველი ვმ სრულ ოს-ს უშვებს"), true], [tr("Containers cannot use the network", "Контейнеры не могут пользоваться сетью", "კონტეინერებს ქსელის გამოყენება არ შეუძლია")], [tr("VMs are always faster", "ВМ всегда быстрее", "ვმ ყოველთვის უფრო სწრაფია"), false, tr("Containers usually start in milliseconds; VMs take far longer to boot.", "Контейнеры обычно стартуют за миллисекунды; ВМ загружаются гораздо дольше.", "კონტეინერები ჩვეულებრივ მილიწამებში ეშვება; ვმ ბევრად დიდხანს იტვირთება.")], [tr("There is no difference", "Разницы нет", "განსხვავება არ არის")]],
        [tr("What does each one have to boot?", "Что каждому нужно загрузить?", "რა უნდა ჩატვირთოს თითოეულმა?")],
        tr("Sharing the kernel makes containers small and fast to start, at the cost of weaker isolation than a VM.", "Общее ядро делает контейнеры маленькими и быстрыми в запуске ценой более слабой изоляции, чем у ВМ.", "საერთო ბირთვი კონტეინერებს პატარას და სწრაფად გასაშვებს ხდის, ვმ-ზე სუსტი იზოლაციის ფასად."),
      ),
    ],
  },
];
