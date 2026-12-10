import type { Block, Exercise, Topic } from "../types";
import { bug, CMP, CODE, fill, H, mcq, order, P, predict, TIP, tr, UL, WARN } from "./dsl";

/**
 * The browser half of the Frontend path: layout, the DOM and events, asynchronous JavaScript and how a
 * page reaches the screen. Each lesson goes from the idea to code to the mistakes people actually make.
 */
export const FRONTEND: Topic[] = [
  {
    id: "css-layout",
    area: "tech",
    title: tr("Layout: box model, Flexbox, Grid", "Вёрстка: блочная модель, Flexbox, Grid", "განლაგება: ბლოკური მოდელი, Flexbox, Grid"),
    summary: tr("Where boxes go: sizing with the box model, one-direction layout with Flexbox, two-direction layout with Grid, and pages that fit any screen.", "Куда встают блоки: размеры по блочной модели, раскладка в одном направлении через Flexbox, в двух — через Grid, и страницы под любой экран.", "სად დგება ბლოკები: ზომები ბლოკური მოდელით, ერთი მიმართულების განლაგება Flexbox-ით, ორი მიმართულების — Grid-ით და გვერდები ნებისმიერი ეკრანისთვის."),
    prereqs: ["css"],
    minutes: 18,
    body: [
      P(
        "Every element on a page is a rectangle. Layout is the work of deciding how big each rectangle is and where it sits. Three tools do almost all of it: the **box model** (how size is counted), **Flexbox** (items in a row or a column) and **Grid** (rows and columns at once).",
        "Каждый элемент страницы — прямоугольник. Вёрстка решает, какого он размера и где стоит. Почти всё делают три инструмента: **блочная модель** (как считается размер), **Flexbox** (элементы в строку или в столбец) и **Grid** (строки и столбцы сразу).",
        "გვერდის ყოველი ელემენტი მართკუთხედია. განლაგება წყვეტს, რა ზომისაა ის და სად დგას. თითქმის ყველაფერს სამი ინსტრუმენტი აკეთებს: **ბლოკური მოდელი** (როგორ ითვლება ზომა), **Flexbox** (ელემენტები მწკრივად ან სვეტად) და **Grid** (მწკრივები და სვეტები ერთდროულად).",
      ),
      H("The box model", "Блочная модель", "ბლოკური მოდელი"),
      P(
        "A box is content, then **padding** (space inside the border), then the **border**, then **margin** (space outside). By default `width` sets only the content, so padding and border are added on top. `box-sizing: border-box` makes `width` include padding and border, which is what people expect; most projects set it for every element.",
        "Блок — это содержимое, затем **padding** (отступ внутри рамки), затем **border** (рамка), затем **margin** (отступ снаружи). По умолчанию `width` задаёт только содержимое, а padding и рамка добавляются сверху. `box-sizing: border-box` включает их в `width` — так, как люди и ожидают; большинство проектов задают это всем элементам.",
        "ბლოკი არის შინაარსი, შემდეგ **padding** (შიდა დაშორება ჩარჩომდე), შემდეგ **border** (ჩარჩო), შემდეგ **margin** (გარე დაშორება). ნაგულისხმევად `width` მხოლოდ შინაარსს აყენებს, padding და ჩარჩო კი ზემოდან ემატება. `box-sizing: border-box` მათ `width`-ში აერთიანებს — ისე, როგორც ადამიანები ელიან; პროექტების უმეტესობა ამას ყველა ელემენტს უყენებს.",
      ),
      CODE(`
*, *::before, *::after { box-sizing: border-box; }

.card {
  width: 20rem;        /* now includes padding and border */
  padding: 1.5rem;
  border: 1px solid #2b3555;
  margin-block: 1rem;  /* space above and below */
}
`, "css"),
      H("Flexbox: one direction", "Flexbox: одно направление", "Flexbox: ერთი მიმართულება"),
      P(
        "`display: flex` lines children up along a **main axis** (a row by default). `justify-content` distributes them along that axis, `align-items` places them on the cross axis, and `gap` puts space between them without margins. `flex: 1` lets an item take the leftover space. Use it for toolbars, navigation bars, a row of buttons, or centring one thing.",
        "`display: flex` выстраивает дочерние элементы вдоль **главной оси** (по умолчанию — строка). `justify-content` распределяет их вдоль неё, `align-items` ставит по поперечной оси, а `gap` задаёт расстояние без margin. `flex: 1` позволяет элементу занять оставшееся место. Подходит для панелей, навигации, ряда кнопок или центровки одного элемента.",
        "`display: flex` შვილობილ ელემენტებს **მთავარი ღერძის** გასწვრივ ალაგებს (ნაგულისხმევად — მწკრივი). `justify-content` მათ ამ ღერძზე ანაწილებს, `align-items` განივ ღერძზე სვამს, `gap` კი margin-ის გარეშე აშორებს. `flex: 1` ელემენტს დარჩენილ ადგილს აკავებინებს. გამოდგება პანელებისთვის, ნავიგაციისთვის, ღილაკების მწკრივისთვის ან ერთი ელემენტის ცენტრირებისთვის.",
      ),
      CODE(`
.toolbar {
  display: flex;
  align-items: center;      /* vertical centre in a row */
  gap: 0.75rem;
}
.toolbar .search { flex: 1; } /* takes the free space */
`, "css"),
      H("Grid: two directions", "Grid: два направления", "Grid: ორი მიმართულება"),
      P(
        "`display: grid` defines rows and columns, and items fill the cells. The `fr` unit shares free space: `1fr 2fr` gives the second column twice as much. `repeat(auto-fit, minmax(16rem, 1fr))` makes as many columns as fit, each at least 16rem wide, so a card gallery reflows on any screen without a single media query.",
        "`display: grid` задаёт строки и столбцы, а элементы заполняют ячейки. Единица `fr` делит свободное место: `1fr 2fr` даёт второму столбцу вдвое больше. `repeat(auto-fit, minmax(16rem, 1fr))` создаёт столько столбцов, сколько поместится, каждый не уже 16rem, — галерея карточек перестраивается на любом экране без единого медиазапроса.",
        "`display: grid` მწკრივებსა და სვეტებს განსაზღვრავს, ელემენტები კი უჯრებს ავსებს. ერთეული `fr` თავისუფალ ადგილს ყოფს: `1fr 2fr` მეორე სვეტს ორჯერ მეტს აძლევს. `repeat(auto-fit, minmax(16rem, 1fr))` იმდენ სვეტს ქმნის, რამდენიც ეტევა, თითოეული მინიმუმ 16rem სიგანის, — ბარათების გალერეა ნებისმიერ ეკრანზე მედიამოთხოვნის გარეშე გადაეწყობა.",
      ),
      CODE(`
.gallery {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(16rem, 1fr));
  gap: 1rem;
}
`, "css"),
      CMP(
        [tr("", "", ""), tr("Flexbox", "Flexbox", "Flexbox"), tr("Grid", "Grid", "Grid")],
        [tr("Thinks in", "Мыслит", "აზროვნებს"), tr("one line of items", "одной линией элементов", "ელემენტების ერთი ხაზით"), tr("rows and columns together", "строками и столбцами вместе", "მწკრივებითა და სვეტებით ერთად")],
        [tr("Size comes from", "Размер задают", "ზომას განსაზღვრავს"), tr("the content of each item", "содержимое каждого элемента", "თითოეული ელემენტის შინაარსი"), tr("the tracks you define", "заданные вами дорожки", "თქვენ მიერ განსაზღვრული ზოლები")],
        [tr("Typical use", "Типичное применение", "ტიპური გამოყენება"), tr("nav bars, button rows, centring", "навигация, ряды кнопок, центровка", "ნავიგაცია, ღილაკების მწკრივი, ცენტრირება"), tr("page layouts, galleries, forms", "макеты страниц, галереи, формы", "გვერდის მაკეტები, გალერეები, ფორმები")],
      ),
      H("Responsive design", "Адаптивная вёрстка", "ადაპტური განლაგება"),
      P(
        "A responsive page works from a 320px phone to a wide monitor. Start from the small screen (**mobile-first**), use relative units (`rem`, `%`, `fr`) instead of fixed pixel widths, and add `@media (min-width: …)` rules only where the larger layout genuinely needs them. Without `<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">` phones pretend to be about 980px wide and shrink your page.",
        "Адаптивная страница работает от телефона шириной 320px до широкого монитора. Начинайте с маленького экрана (**mobile-first**), используйте относительные единицы (`rem`, `%`, `fr`) вместо фиксированных пикселей и добавляйте правила `@media (min-width: …)` только там, где большой макет действительно нужен. Без `<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">` телефоны притворяются экраном шириной около 980px и уменьшают страницу.",
        "ადაპტური გვერდი 320px სიგანის ტელეფონიდან ფართო მონიტორამდე მუშაობს. დაიწყეთ პატარა ეკრანიდან (**mobile-first**), ფიქსირებული პიქსელების ნაცვლად გამოიყენეთ ფარდობითი ერთეულები (`rem`, `%`, `fr`) და `@media (min-width: …)` წესები მხოლოდ იქ დაამატეთ, სადაც დიდ მაკეტს ნამდვილად სჭირდება. `<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">`-ის გარეშე ტელეფონები თავს დაახლოებით 980px სიგანის ეკრანად აჩვენებს და გვერდს აპატარავებს.",
      ),
      CODE(`
.layout { display: grid; gap: 1.5rem; }            /* phone: one column */

@media (min-width: 48rem) {                         /* tablets and up */
  .layout { grid-template-columns: 16rem 1fr; }     /* sidebar + content */
}
`, "css"),
      WARN(
        "Common mistakes: fixed widths like `width: 1200px` (horizontal scrolling on phones), spacing items with margins on every child instead of `gap`, and reaching for `position: absolute` to fix a layout problem that Flexbox or Grid solves.",
        "Частые ошибки: фиксированная ширина вроде `width: 1200px` (горизонтальная прокрутка на телефонах), отступы через margin у каждого элемента вместо `gap` и `position: absolute` там, где задачу решают Flexbox или Grid.",
        "ხშირი შეცდომები: ფიქსირებული სიგანე, როგორიცაა `width: 1200px` (ჰორიზონტალური გადახვევა ტელეფონებზე), დაშორება ყოველ ელემენტზე margin-ით `gap`-ის ნაცვლად და `position: absolute` იქ, სადაც ამოცანას Flexbox ან Grid წყვეტს.",
      ),
    ],
    exercises: [
      mcq(
        "css-layout-1",
        "beginner",
        tr("With the default `box-sizing: content-box`, how wide is this box on screen (border to border)?", "При `box-sizing: content-box` по умолчанию какой ширины этот блок на экране (от рамки до рамки)?", "ნაგულისხმევი `box-sizing: content-box`-ის დროს რა სიგანისაა ეს ბლოკი ეკრანზე (ჩარჩოდან ჩარჩომდე)?"),
        [["200px", false, tr("That is only the content; padding and border are added to it.", "Это только содержимое; padding и рамка добавляются к нему.", "ეს მხოლოდ შინაარსია; padding და ჩარჩო მას ემატება.")], ["240px", false, tr("You added the padding on both sides but forgot the border.", "Вы учли padding с двух сторон, но забыли рамку.", "ორივე მხარის padding გაითვალისწინეთ, მაგრამ ჩარჩო დაგავიწყდათ.")], ["244px", true], ["264px", false, tr("Margin is outside the border and does not count in the box's width.", "Margin лежит за рамкой и в ширину блока не входит.", "margin ჩარჩოს გარეთაა და ბლოკის სიგანეში არ შედის.")]],
        [tr("Count content + left and right padding + left and right border.", "Сложите содержимое, padding слева и справа и рамку слева и справа.", "შეკრიბეთ შინაარსი, მარცხენა და მარჯვენა padding და მარცხენა და მარჯვენა ჩარჩო.")],
        tr("200 + 2×20 + 2×2 = 244px. With `border-box` the same rules would give exactly 200px.", "200 + 2×20 + 2×2 = 244px. С `border-box` те же правила дали бы ровно 200px.", "200 + 2×20 + 2×2 = 244px. `border-box`-ით იგივე წესები ზუსტად 200px-ს მისცემდა."),
        `.box {\n  width: 200px;\n  padding: 20px;\n  border: 2px solid;\n  margin: 10px;\n}`,
      ),
      mcq(
        "css-layout-2",
        "beginner",
        tr("In a flex row, which property spreads the items out horizontally (along the main axis)?", "Какое свойство в flex-строке распределяет элементы по горизонтали (вдоль главной оси)?", "flex მწკრივში რომელი თვისება ანაწილებს ელემენტებს ჰორიზონტალურად (მთავარი ღერძის გასწვრივ)?"),
        [["justify-content", true], ["align-items", false, tr("`align-items` works on the cross axis, which is vertical in a row.", "`align-items` работает по поперечной оси — в строке она вертикальная.", "`align-items` განივ ღერძზე მუშაობს, რომელიც მწკრივში ვერტიკალურია.")], ["text-align", false, tr("`text-align` aligns inline text, not flex items.", "`text-align` выравнивает строчный текст, а не flex-элементы.", "`text-align` ხაზოვან ტექსტს ასწორებს და არა flex ელემენტებს.")], ["float"]],
        [tr("One property is for the main axis, another for the cross axis.", "Одно свойство — для главной оси, другое — для поперечной.", "ერთი თვისება მთავარი ღერძისთვისაა, მეორე — განივისთვის.")],
        tr("`justify-content` works along the main axis; `align-items` across it. If you switch to `flex-direction: column`, the axes swap with it.", "`justify-content` работает вдоль главной оси, `align-items` — поперёк. При `flex-direction: column` оси меняются местами.", "`justify-content` მთავარი ღერძის გასწვრივ მუშაობს, `align-items` — განივად. `flex-direction: column`-ის დროს ღერძები ადგილს იცვლის."),
      ),
      fill(
        "css-layout-3",
        "beginner",
        tr("Give this grid three equal columns that share the available width.", "Сделайте в этой сетке три равных столбца, делящих доступную ширину.", "ამ ბადეს მიეცით სამი თანაბარი სვეტი, რომლებიც ხელმისაწვდომ სიგანეს იყოფს."),
        `.grid {\n  display: grid;\n  grid-template-columns: repeat(3, ____);\n}`,
        ["1fr", "minmax(0,1fr)", "minmax(0, 1fr)"],
        [tr("There is a unit that means “one share of the free space”.", "Есть единица, означающая «одну долю свободного места».", "არსებობს ერთეული, რომელიც „თავისუფალი ადგილის ერთ წილს“ ნიშნავს.")],
        tr("`1fr` is one fraction of the free space, so three `1fr` columns are equal. Percentages would also work but break as soon as you add a `gap`.", "`1fr` — одна доля свободного места, поэтому три столбца `1fr` равны. Проценты тоже сработали бы, но сломались бы при добавлении `gap`.", "`1fr` თავისუფალი ადგილის ერთი წილია, ამიტომ სამი `1fr` სვეტი თანაბარია. პროცენტებიც იმუშავებდა, მაგრამ `gap`-ის დამატებისთანავე გაფუჭდებოდა."),
      ),
      bug(
        "css-layout-4",
        "intermediate",
        tr("On phones this page looks zoomed out, with tiny text. Click the line that causes it.", "На телефонах эта страница выглядит уменьшенной, с крошечным текстом. Нажмите на строку, которая в этом виновата.", "ტელეფონებზე ეს გვერდი დაპატარავებული ჩანს, პაწაწინა ტექსტით. დააწკაპუნეთ სტრიქონზე, რომელიც ამას იწვევს."),
        `<!doctype html>\n<html lang="en">\n<head>\n  <meta charset="utf-8">\n  <meta name="viewport" content="width=1024">\n  <link rel="stylesheet" href="styles.css">\n</head>`,
        5,
        [tr("Which line tells the phone how wide to pretend the screen is?", "Какая строка говорит телефону, какой ширины считать экран?", "რომელი სტრიქონი ეუბნება ტელეფონს, რა სიგანედ ჩათვალოს ეკრანი?")],
        tr("`width=1024` forces a 1024px layout that the phone then shrinks. Use `width=device-width, initial-scale=1` so CSS pixels match the device.", "`width=1024` навязывает макет шириной 1024px, который телефон затем уменьшает. Используйте `width=device-width, initial-scale=1`, чтобы CSS-пиксели соответствовали устройству.", "`width=1024` 1024px სიგანის მაკეტს აიძულებს, რომელსაც ტელეფონი შემდეგ აპატარავებს. გამოიყენეთ `width=device-width, initial-scale=1`, რომ CSS პიქსელები მოწყობილობას შეესაბამებოდეს."),
      ),
    ],
  },
  {
    id: "dom-events",
    area: "tech",
    title: tr("The DOM and events", "DOM и события", "DOM და მოვლენები"),
    summary: tr("How JavaScript reads and changes the page, reacts to clicks and form submissions, and remembers data between visits.", "Как JavaScript читает и меняет страницу, реагирует на клики и отправку форм и запоминает данные между визитами.", "როგორ კითხულობს და ცვლის JavaScript გვერდს, როგორ რეაგირებს დაწკაპუნებებსა და ფორმის გაგზავნაზე და როგორ იმახსოვრებს მონაცემებს ვიზიტებს შორის."),
    prereqs: ["javascript", "html"],
    recommended: ["css"],
    minutes: 18,
    body: [
      P(
        "When the browser reads HTML it builds the **DOM** (Document Object Model): a tree of objects, one per element. JavaScript never edits the HTML file; it changes this tree, and the browser redraws whatever changed.",
        "Читая HTML, браузер строит **DOM** (Document Object Model) — дерево объектов, по одному на элемент. JavaScript не редактирует HTML-файл: он меняет это дерево, а браузер перерисовывает то, что изменилось.",
        "HTML-ის წაკითხვისას ბრაუზერი აგებს **DOM**-ს (Document Object Model) — ობიექტების ხეს, თითო ელემენტზე. JavaScript HTML ფაილს არ არედაქტირებს: ის ამ ხეს ცვლის, ბრაუზერი კი შეცვლილს ხელახლა ხატავს.",
      ),
      H("Find, read, change", "Найти, прочитать, изменить", "პოვნა, წაკითხვა, შეცვლა"),
      CODE(`
const list = document.querySelector("#tasks");     // first match, or null
const items = document.querySelectorAll(".task");  // all matches

const li = document.createElement("li");
li.textContent = "Revise loops";                    // text, never parsed as HTML
li.classList.add("task");
list.append(li);
`, "js"),
      UL(
        tr("`textContent` sets plain text; `innerHTML` parses a string as HTML.", "`textContent` задаёт обычный текст; `innerHTML` разбирает строку как HTML.", "`textContent` ჩვეულებრივ ტექსტს აყენებს; `innerHTML` სტრიქონს HTML-ად შლის."),
        tr("`classList.add/remove/toggle` changes classes, so styling stays in CSS.", "`classList.add/remove/toggle` меняет классы, а оформление остаётся в CSS.", "`classList.add/remove/toggle` კლასებს ცვლის, სტილი კი CSS-ში რჩება."),
        tr("`dataset` reads `data-*` attributes, handy for ids: `li.dataset.id`.", "`dataset` читает атрибуты `data-*` — удобно для id: `li.dataset.id`.", "`dataset` `data-*` ატრიბუტებს კითხულობს — მოსახერხებელია id-ებისთვის: `li.dataset.id`."),
      ),
      H("Events", "События", "მოვლენები"),
      P(
        "`addEventListener(type, handler)` runs `handler` whenever the event happens. The handler receives an **event object**: `event.target` is the element that was actually clicked. Most events **bubble**: after firing on the target they fire on each parent. That allows **event delegation**: one listener on a list handles clicks on every item, including items added later.",
        "`addEventListener(type, handler)` вызывает `handler` каждый раз, когда происходит событие. Обработчик получает **объект события**: `event.target` — элемент, по которому действительно кликнули. Большинство событий **всплывают**: после цели они срабатывают на каждом родителе. Это даёт **делегирование событий**: один обработчик на списке обслуживает клики по всем пунктам, включая добавленные позже.",
        "`addEventListener(type, handler)` `handler`-ს ყოველ ჯერზე იძახებს, როცა მოვლენა ხდება. დამმუშავებელი იღებს **მოვლენის ობიექტს**: `event.target` ის ელემენტია, რომელზეც რეალურად დააწკაპუნეს. მოვლენების უმეტესობა **ამოტივტივდება**: სამიზნის შემდეგ ყოველ მშობელზე ირთვება. ეს იძლევა **მოვლენების დელეგირებას**: სიაზე ერთი დამმუშავებელი ყველა პუნქტზე დაწკაპუნებას ამუშავებს, მოგვიანებით დამატებულების ჩათვლით.",
      ),
      CODE(`
list.addEventListener("click", (event) => {
  const button = event.target.closest("button.remove");
  if (!button) return;                     // a click somewhere else in the list
  button.closest("li").remove();
});

form.addEventListener("submit", (event) => {
  event.preventDefault();                  // stop the full page reload
  const title = new FormData(form).get("title").trim();
  if (title) addTask(title);
});
`, "js"),
      H("Remembering data", "Запоминаем данные", "მონაცემების დამახსოვრება"),
      P(
        "`localStorage` keeps strings for this site in this browser, even after a reload. Store structured data as JSON and always be ready for it to be missing or broken, because users can clear it.",
        "`localStorage` хранит строки для этого сайта в этом браузере даже после перезагрузки. Структурированные данные храните как JSON и всегда будьте готовы, что их нет или они повреждены: пользователь может их очистить.",
        "`localStorage` ამ საიტისთვის ამ ბრაუზერში სტრიქონებს ინახავს გადატვირთვის შემდეგაც. სტრუქტურირებული მონაცემები JSON-ად შეინახეთ და ყოველთვის მზად იყავით, რომ ისინი არ იქნება ან დაზიანებული იქნება: მომხმარებელს მათი გასუფთავება შეუძლია.",
      ),
      CODE(`
function loadTasks() {
  try {
    return JSON.parse(localStorage.getItem("tasks")) ?? [];
  } catch {
    return [];                              // corrupted value: start fresh
  }
}
const saveTasks = (tasks) => localStorage.setItem("tasks", JSON.stringify(tasks));
`, "js"),
      WARN(
        "Never put user input into `innerHTML`. A task titled `<img src=x onerror=alert(1)>` would run code in your page: that is **cross-site scripting (XSS)**. Use `textContent`, or build elements with `createElement`.",
        "Никогда не вставляйте ввод пользователя в `innerHTML`. Задача с названием `<img src=x onerror=alert(1)>` выполнит код на вашей странице — это **межсайтовый скриптинг (XSS)**. Используйте `textContent` или создавайте элементы через `createElement`.",
        "მომხმარებლის შეყვანილი ტექსტი არასოდეს ჩასვათ `innerHTML`-ში. დავალება სათაურით `<img src=x onerror=alert(1)>` თქვენს გვერდზე კოდს გაუშვებს — ეს არის **საიტთაშორისი სკრიპტინგი (XSS)**. გამოიყენეთ `textContent` ან ელემენტები `createElement`-ით შექმენით.",
      ),
      TIP(
        "Load scripts with `<script src=\"app.js\" defer>`. Without `defer`, a script in `<head>` runs before the body exists, and `querySelector` returns `null`.",
        "Подключайте скрипты как `<script src=\"app.js\" defer>`. Без `defer` скрипт в `<head>` выполняется до появления body, и `querySelector` возвращает `null`.",
        "სკრიპტები ჩართეთ ასე: `<script src=\"app.js\" defer>`. `defer`-ის გარეშე `<head>`-ში მოთავსებული სკრიპტი body-ის გაჩენამდე სრულდება და `querySelector` `null`-ს აბრუნებს.",
      ),
    ],
    exercises: [
      predict(
        "dom-events-1",
        "beginner",
        tr("What does the last line print?", "Что выведет последняя строка?", "რას დაბეჭდავს ბოლო სტრიქონი?"),
        `const p = document.createElement("p");\np.textContent = "<b>Hi</b>";\ndocument.body.append(p);\nconsole.log(p.innerHTML);`,
        [["<b>Hi</b>", false, tr("`textContent` never creates elements, so there is no `<b>` element inside.", "`textContent` не создаёт элементов, поэтому внутри нет элемента `<b>`.", "`textContent` ელემენტებს არ ქმნის, ამიტომ შიგნით `<b>` ელემენტი არ არის.")], ["&lt;b&gt;Hi&lt;/b&gt;", true], ["Hi", false, tr("The angle brackets were kept as text, not dropped.", "Угловые скобки сохранились как текст, а не исчезли.", "კუთხოვანი ფრჩხილები ტექსტად შენარჩუნდა და არ გაქრა.")]],
        [tr("Did `textContent` create a bold element, or just text?", "Создал ли `textContent` жирный элемент или только текст?", "შექმნა `textContent`-მა მუქი ელემენტი თუ მხოლოდ ტექსტი?")],
        tr("The text is stored literally; asked for HTML, the browser escapes `<` and `>`. That is exactly why `textContent` is safe for user input.", "Текст хранится как есть; при запросе HTML браузер экранирует `<` и `>`. Именно поэтому `textContent` безопасен для пользовательского ввода.", "ტექსტი ისე ინახება, როგორც არის; HTML-ის მოთხოვნისას ბრაუზერი `<`-სა და `>`-ს ახდენს ეკრანირებას. სწორედ ამიტომაა `textContent` უსაფრთხო მომხმარებლის შეყვანისთვის."),
      ),
      bug(
        "dom-events-2",
        "intermediate",
        tr("This to-do list works, but one line lets a user inject HTML and run scripts. Click it.", "Этот список дел работает, но одна строка позволяет пользователю внедрить HTML и запустить скрипт. Нажмите на неё.", "ეს სია მუშაობს, მაგრამ ერთი სტრიქონი მომხმარებელს HTML-ის ჩანერგვისა და სკრიპტის გაშვების საშუალებას აძლევს. დააწკაპუნეთ მასზე."),
        `form.addEventListener("submit", (event) => {\n  event.preventDefault();\n  const title = input.value.trim();\n  if (!title) return;\n  list.innerHTML += "<li>" + title + "</li>";\n  input.value = "";\n});`,
        5,
        [tr("Where does text typed by the user get parsed as HTML?", "Где введённый пользователем текст разбирается как HTML?", "სად ხდება მომხმარებლის აკრეფილი ტექსტის HTML-ად დაშლა?")],
        tr("`innerHTML +=` parses `title` as markup (and also re-creates every existing item, losing their listeners). Create an `li`, set its `textContent`, and `append` it.", "`innerHTML +=` разбирает `title` как разметку (а ещё пересоздаёт все пункты, теряя их обработчики). Создайте `li`, задайте `textContent` и вызовите `append`.", "`innerHTML +=` `title`-ს მარკირებად შლის (და ყველა არსებულ პუნქტს თავიდან ქმნის, მათ დამმუშავებლებს კარგავს). შექმენით `li`, დააყენეთ `textContent` და გამოიძახეთ `append`."),
        { 2: tr("`preventDefault` is correct here: it stops the browser reloading the page on submit.", "`preventDefault` здесь верен: он не даёт браузеру перезагрузить страницу при отправке.", "`preventDefault` აქ სწორია: ის ბრაუზერს გაგზავნისას გვერდის გადატვირთვას უშლის.") },
      ),
      mcq(
        "dom-events-3",
        "intermediate",
        tr("Why can one click listener on a `<ul>` handle clicks on `<li>` items that are added later?", "Почему один обработчик кликов на `<ul>` обслуживает клики по пунктам `<li>`, добавленным позже?", "რატომ ამუშავებს `<ul>`-ზე ერთი დამმუშავებელი მოგვიანებით დამატებულ `<li>` პუნქტებზე დაწკაპუნებასაც?"),
        [[tr("The click bubbles up from the item to the list, so the list's listener runs", "Клик всплывает от пункта к списку, и срабатывает обработчик списка", "დაწკაპუნება პუნქტიდან სიამდე ამოტივტივდება და სიის დამმუშავებელი ირთვება"), true], [tr("The browser copies listeners to new children automatically", "Браузер автоматически копирует обработчики новым дочерним элементам", "ბრაუზერი დამმუშავებლებს ახალ შვილობილებზე ავტომატურად აკოპირებს"), false, tr("Listeners are never copied; each element keeps only its own.", "Обработчики никогда не копируются; у каждого элемента только свои.", "დამმუშავებლები არასოდეს კოპირდება; თითოეულ ელემენტს მხოლოდ საკუთარი აქვს.")], [tr("`addEventListener` re-runs every time the DOM changes", "`addEventListener` перезапускается при каждом изменении DOM", "`addEventListener` DOM-ის ყოველ ცვლილებაზე თავიდან ეშვება")], [tr("It cannot; you must add a listener to each new item", "Никак: каждому новому пункту нужен свой обработчик", "ვერ ამუშავებს: ყოველ ახალ პუნქტს თავისი დამმუშავებელი სჭირდება"), false, tr("That works too, but delegation makes it unnecessary.", "Так тоже можно, но делегирование делает это ненужным.", "ასეც შეიძლება, მაგრამ დელეგირება ამას ზედმეტს ხდის.")]],
        [tr("Where does a click event go after it fires on the element you clicked?", "Куда идёт событие клика после срабатывания на элементе, по которому кликнули?", "სად მიდის დაწკაპუნების მოვლენა მას შემდეგ, რაც დაწკაპუნებულ ელემენტზე ირთვება?")],
        tr("Events bubble from the target through every ancestor. The list's handler checks `event.target` (often with `closest`) to see which item was clicked.", "События всплывают от цели через всех предков. Обработчик списка проверяет `event.target` (часто через `closest`), чтобы понять, какой пункт нажат.", "მოვლენები სამიზნიდან ყველა წინაპრის გავლით ამოტივტივდება. სიის დამმუშავებელი `event.target`-ს ამოწმებს (ხშირად `closest`-ით), რომ გაიგოს, რომელ პუნქტს დააწკაპუნეს."),
      ),
      fill(
        "dom-events-4",
        "beginner",
        tr("`localStorage` only stores strings. Save the `tasks` array so it can be read back later.", "`localStorage` хранит только строки. Сохраните массив `tasks` так, чтобы его можно было прочитать потом.", "`localStorage` მხოლოდ სტრიქონებს ინახავს. შეინახეთ `tasks` მასივი ისე, რომ შემდეგ წაკითხვა შეიძლებოდეს."),
        `localStorage.setItem("tasks", ____(tasks));`,
        ["JSON.stringify"],
        [tr("Turn the array into JSON text.", "Превратите массив в JSON-текст.", "მასივი JSON ტექსტად აქციეთ.")],
        tr("`JSON.stringify` turns the array into text; `JSON.parse` turns it back. Without it you would store `\"[object Object]\"`.", "`JSON.stringify` превращает массив в текст, `JSON.parse` — обратно. Без этого сохранится `\"[object Object]\"`.", "`JSON.stringify` მასივს ტექსტად აქცევს, `JSON.parse` — უკან. ამის გარეშე შეინახებოდა `\"[object Object]\"`."),
      ),
    ],
  },
  {
    id: "async-js",
    area: "tech",
    title: tr("Asynchronous JavaScript", "Асинхронный JavaScript", "ასინქრონული JavaScript"),
    summary: tr("Waiting without freezing the page: the event loop, promises, async/await, fetch and handling errors and loading states.", "Ожидание без зависания страницы: цикл событий, промисы, async/await, fetch, ошибки и состояния загрузки.", "ლოდინი გვერდის გაყინვის გარეშე: მოვლენების ციკლი, პრომისები, async/await, fetch, შეცდომები და ჩატვირთვის მდგომარეობები."),
    prereqs: ["javascript"],
    recommended: ["http", "json"],
    minutes: 18,
    body: [
      P(
        "JavaScript in a page runs on one thread, the same one that draws the page and handles clicks. If code waited for the network by blocking, the whole page would freeze. Instead, slow work is started, and the code that needs its result runs **later**, when the result is ready.",
        "JavaScript на странице выполняется в одном потоке — том же, что рисует страницу и обрабатывает клики. Если бы код ждал сеть, блокируя поток, вся страница зависла бы. Поэтому медленная работа запускается, а код, которому нужен её результат, выполняется **позже**, когда результат готов.",
        "JavaScript გვერდზე ერთ ნაკადში სრულდება — იმავეში, რომელიც გვერდს ხატავს და დაწკაპუნებებს ამუშავებს. კოდი ქსელს ნაკადის დაბლოკვით რომ ელოდოს, მთელი გვერდი გაიყინებოდა. ამიტომ ნელი სამუშაო იწყება, კოდი კი, რომელსაც მისი შედეგი სჭირდება, **მოგვიანებით** სრულდება, როცა შედეგი მზადაა.",
      ),
      H("The event loop", "Цикл событий", "მოვლენების ციკლი"),
      P(
        "The **event loop** runs your current code to the end, then takes the next waiting job. Promise callbacks wait in the **microtask** queue, which is emptied first; timers and events wait in the **task** queue. So `setTimeout(fn, 0)` means “as soon as possible after everything already queued”, not “now”.",
        "**Цикл событий** выполняет текущий код до конца, затем берёт следующую ожидающую работу. Колбэки промисов ждут в очереди **микрозадач**, которая опустошается первой; таймеры и события — в очереди **задач**. Поэтому `setTimeout(fn, 0)` значит «как можно скорее после всего, что уже в очереди», а не «сейчас».",
        "**მოვლენების ციკლი** მიმდინარე კოდს ბოლომდე ასრულებს, შემდეგ კი რიგში მომლოდინე შემდეგ სამუშაოს იღებს. პრომისების ქოლბექები **მიკროამოცანების** რიგში ელოდება, რომელიც პირველი იცლება; ტაიმერები და მოვლენები — **ამოცანების** რიგში. ამიტომ `setTimeout(fn, 0)` ნიშნავს „რაც შეიძლება მალე, რიგში უკვე მდგომი ყველაფრის შემდეგ“ და არა „ახლავე“.",
      ),
      H("Promises and async/await", "Промисы и async/await", "პრომისები და async/await"),
      P(
        "A **promise** stands for a value that will exist later. It is *pending*, then either *fulfilled* with a value or *rejected* with an error. Inside an `async` function, `await` pauses that function (not the page) until the promise settles, and a rejection becomes an exception you can catch with `try`/`catch`.",
        "**Промис** — это значение, которое появится позже. Сначала он *ожидает* (pending), затем либо *выполняется* со значением, либо *отклоняется* с ошибкой. Внутри функции `async` оператор `await` приостанавливает эту функцию (не страницу), пока промис не завершится, а отклонение становится исключением, которое ловится через `try`/`catch`.",
        "**პრომისი** მნიშვნელობაა, რომელიც მოგვიანებით გაჩნდება. თავიდან ის *მოლოდინშია* (pending), შემდეგ კი ან მნიშვნელობით *სრულდება*, ან შეცდომით *უარყოფილია*. `async` ფუნქციის შიგნით `await` ამ ფუნქციას (და არა გვერდს) აჩერებს, სანამ პრომისი არ დასრულდება, უარყოფა კი გამონაკლისად იქცევა, რომელსაც `try`/`catch`-ით დაიჭერთ.",
      ),
      CODE(`
async function loadCourse(id) {
  const res = await fetch(\`/api/courses/\${id}\`);
  if (!res.ok) throw new Error(\`HTTP \${res.status}\`);  // 404/500 do NOT reject
  return res.json();                                    // also a promise
}

async function show(id) {
  status.textContent = "Loading…";
  try {
    const course = await loadCourse(id);
    render(course);
    status.textContent = "";
  } catch (err) {
    status.textContent = "Could not load the course. Try again.";
  }
}
`, "js"),
      TIP(
        "`fetch` rejects only when the request could not be made at all (offline, blocked). A 404 or 500 still **fulfills**; check `res.ok` yourself.",
        "`fetch` отклоняется, только если запрос вообще не удалось сделать (нет сети, блокировка). Ответы 404 или 500 всё равно **выполняются**; проверяйте `res.ok` сами.",
        "`fetch` მხოლოდ მაშინ უარყოფილია, როცა მოთხოვნის გაკეთება საერთოდ ვერ მოხერხდა (ქსელი არ არის, დაბლოკილია). 404 ან 500 პასუხი მაინც **სრულდება**; `res.ok` თავად შეამოწმეთ.",
      ),
      H("Several requests", "Несколько запросов", "რამდენიმე მოთხოვნა"),
      P(
        "Two `await`s in a row run one after the other. If the requests do not depend on each other, start both and wait for both with `Promise.all`; it rejects as soon as one of them fails.",
        "Два `await` подряд выполняются по очереди. Если запросы не зависят друг от друга, запустите оба и дождитесь их через `Promise.all`; он отклоняется, как только падает любой из них.",
        "ორი `await` ზედიზედ ერთმანეთის მიყოლებით სრულდება. თუ მოთხოვნები ერთმანეთზე არ არის დამოკიდებული, ორივე გაუშვით და `Promise.all`-ით დაელოდეთ; ის უარყოფილია, როგორც კი რომელიმე ჩავარდება.",
      ),
      CODE(`
const [user, grades] = await Promise.all([getUser(id), getGrades(id)]);
`, "js"),
      WARN(
        "Common mistakes: forgetting `await` (you get a pending promise, not data), awaiting independent requests one by one, and showing nothing while loading or after an error. Every request in a UI has three states: loading, success and failure.",
        "Частые ошибки: забытый `await` (вместо данных — ожидающий промис), ожидание независимых запросов по одному и пустой экран во время загрузки или после ошибки. У каждого запроса в интерфейсе три состояния: загрузка, успех и ошибка.",
        "ხშირი შეცდომები: დავიწყებული `await` (მონაცემების ნაცვლად — მომლოდინე პრომისი), დამოუკიდებელი მოთხოვნების სათითაოდ ლოდინი და ცარიელი ეკრანი ჩატვირთვისას ან შეცდომის შემდეგ. ინტერფეისში ყოველ მოთხოვნას სამი მდგომარეობა აქვს: ჩატვირთვა, წარმატება და შეცდომა.",
      ),
    ],
    exercises: [
      predict(
        "async-js-1",
        "intermediate",
        tr("In what order are the letters printed?", "В каком порядке будут выведены буквы?", "რა თანმიმდევრობით დაიბეჭდება ასოები?"),
        `console.log("A");\nsetTimeout(() => console.log("B"), 0);\nPromise.resolve().then(() => console.log("C"));\nconsole.log("D");`,
        [["A B C D", false, tr("Callbacks never interrupt the code that is running; `B` and `C` wait for it to finish.", "Колбэки не прерывают выполняющийся код; `B` и `C` ждут его окончания.", "ქოლბექები მიმდინარე კოდს არ წყვეტს; `B` და `C` მის დასრულებას ელოდება.")], ["A D C B", true], ["A D B C", false, tr("The promise callback is a microtask; microtasks run before timer tasks.", "Колбэк промиса — микрозадача; микрозадачи выполняются раньше задач таймеров.", "პრომისის ქოლბექი მიკროამოცანაა; მიკროამოცანები ტაიმერის ამოცანებზე ადრე სრულდება.")], ["A C D B"]],
        [tr("First finish the current code. Then: which queue is emptied first?", "Сначала дописывается текущий код. Затем: какая очередь опустошается первой?", "ჯერ მიმდინარე კოდი სრულდება. შემდეგ: რომელი რიგი იცლება პირველი?")],
        tr("Synchronous code prints A and D. Then the microtask queue runs (C), and only then the timer task (B).", "Синхронный код печатает A и D. Затем выполняется очередь микрозадач (C), и только потом задача таймера (B).", "სინქრონული კოდი A-სა და D-ს ბეჭდავს. შემდეგ მიკროამოცანების რიგი სრულდება (C) და მხოლოდ ამის შემდეგ ტაიმერის ამოცანა (B)."),
      ),
      mcq(
        "async-js-2",
        "intermediate",
        tr("`fetch(\"/api/missing\")` gets a 404 response. What happens to the promise?", "`fetch(\"/api/missing\")` получает ответ 404. Что происходит с промисом?", "`fetch(\"/api/missing\")` 404 პასუხს იღებს. რა ემართება პრომისს?"),
        [[tr("It fulfills with a Response whose `ok` is `false`", "Он выполняется с Response, у которого `ok` равно `false`", "ის სრულდება Response-ით, რომლის `ok` არის `false`"), true], [tr("It rejects with a 404 error", "Он отклоняется с ошибкой 404", "ის 404 შეცდომით უარყოფილია"), false, tr("Only network failures reject; an HTTP error is still a response.", "Отклоняется только при сбое сети; HTTP-ошибка — всё равно ответ.", "მხოლოდ ქსელის ჩავარდნა იწვევს უარყოფას; HTTP შეცდომა მაინც პასუხია.")], [tr("It stays pending forever", "Он навсегда остаётся в ожидании", "ის სამუდამოდ მოლოდინში რჩება")], [tr("It fulfills with `null`", "Он выполняется со значением `null`", "ის `null`-ით სრულდება")]],
        [tr("Did the server answer?", "Ответил ли сервер?", "უპასუხა სერვერმა?")],
        tr("The server did answer, so `fetch` fulfills. Check `res.ok` (status 200–299) and throw yourself if you want an error.", "Сервер ответил, поэтому `fetch` выполняется. Проверьте `res.ok` (статус 200–299) и сами выбросьте ошибку, если она нужна.", "სერვერმა უპასუხა, ამიტომ `fetch` სრულდება. შეამოწმეთ `res.ok` (სტატუსი 200–299) და, თუ შეცდომა გჭირდებათ, თავად ესროლეთ."),
      ),
      bug(
        "async-js-3",
        "intermediate",
        tr("`loadUser` always throws, even for users that exist. Click the line with the bug.", "`loadUser` всегда выбрасывает ошибку, даже для существующих пользователей. Нажмите на строку с ошибкой.", "`loadUser` ყოველთვის შეცდომას ისვრის, არსებული მომხმარებლებისთვისაც. დააწკაპუნეთ შეცდომიან სტრიქონზე."),
        "async function loadUser(id) {\n  const res = fetch(`/api/users/${id}`);\n  if (!res.ok) throw new Error(`HTTP ${res.status}`);\n  return res.json();\n}",
        2,
        [tr("What is `res` on line 2: a response, or something that will become one?", "Что такое `res` в строке 2: ответ или то, что им станет?", "რა არის `res` მე-2 სტრიქონზე: პასუხი თუ ის, რაც პასუხად იქცევა?")],
        tr("Without `await`, `res` is a pending promise. A promise has no `ok` property, so `!res.ok` is `true` and the function throws. Write `await fetch(...)`.", "Без `await` переменная `res` — ожидающий промис. У промиса нет свойства `ok`, поэтому `!res.ok` равно `true` и функция бросает ошибку. Напишите `await fetch(...)`.", "`await`-ის გარეშე `res` მომლოდინე პრომისია. პრომისს `ok` თვისება არ აქვს, ამიტომ `!res.ok` არის `true` და ფუნქცია შეცდომას ისვრის. დაწერეთ `await fetch(...)`."),
        { 3: tr("This check is right; it just receives the wrong thing.", "Проверка верная; просто ей приходит не то.", "ეს შემოწმება სწორია; უბრალოდ, არასწორ რამეს იღებს.") },
      ),
      fill(
        "async-js-4",
        "intermediate",
        tr("Start both requests at once and wait until both have finished.", "Запустите оба запроса сразу и дождитесь, пока оба завершатся.", "ორივე მოთხოვნა ერთდროულად გაუშვით და დაელოდეთ, სანამ ორივე დასრულდება."),
        "const [user, posts] = await Promise.____([getUser(id), getPosts(id)]);",
        ["all"],
        [tr("Which `Promise` helper waits for every promise in an array?", "Какой помощник `Promise` ждёт все промисы массива?", "`Promise`-ის რომელი დამხმარე ელოდება მასივის ყველა პრომისს?")],
        tr("`Promise.all` fulfills with all the results in order, or rejects with the first error. `Promise.allSettled` would wait for all even if some fail.", "`Promise.all` выполняется со всеми результатами по порядку или отклоняется с первой ошибкой. `Promise.allSettled` дождался бы всех, даже если некоторые упали.", "`Promise.all` ყველა შედეგით თანმიმდევრობით სრულდება ან პირველი შეცდომით უარყოფილია. `Promise.allSettled` ყველას დაელოდებოდა, ზოგიერთი რომც ჩავარდნილიყო."),
      ),
    ],
  },
  {
    id: "web-performance",
    area: "tech",
    title: tr("How the browser renders, and performance", "Как браузер рисует страницу, и производительность", "როგორ ხატავს ბრაუზერი გვერდს და წარმადობა"),
    summary: tr("From HTML to pixels, what blocks the first paint, which changes are cheap, and how to measure before you optimise.", "От HTML до пикселей: что задерживает первую отрисовку, какие изменения дёшевы и как измерять до оптимизации.", "HTML-იდან პიქსელებამდე: რა აყოვნებს პირველ დახატვას, რომელი ცვლილებებია იაფი და როგორ გავზომოთ ოპტიმიზაციამდე."),
    prereqs: ["css-layout", "dom-events"],
    recommended: ["http"],
    minutes: 16,
    body: [
      P(
        "To show a page the browser parses HTML into the DOM and CSS into the CSSOM, combines them into a render tree, computes the geometry of every box (**layout**), fills in pixels (**paint**) and puts the layers together (**composite**). Knowing these steps explains most performance advice.",
        "Чтобы показать страницу, браузер разбирает HTML в DOM и CSS в CSSOM, объединяет их в дерево отрисовки, вычисляет геометрию каждого блока (**layout**), закрашивает пиксели (**paint**) и складывает слои (**composite**). Знание этих шагов объясняет большинство советов по производительности.",
        "გვერდის საჩვენებლად ბრაუზერი HTML-ს DOM-ად შლის, CSS-ს — CSSOM-ად, მათ დახატვის ხედ აერთიანებს, ყოველი ბლოკის გეომეტრიას ითვლის (**layout**), პიქსელებს ღებავს (**paint**) და ფენებს აწყობს (**composite**). ამ ნაბიჯების ცოდნა წარმადობის რჩევების უმეტესობას ხსნის.",
      ),
      H("What blocks the first paint", "Что задерживает первую отрисовку", "რა აყოვნებს პირველ დახატვას"),
      UL(
        tr("CSS blocks rendering: the browser will not paint until the stylesheets it found are loaded. Keep critical CSS small.", "CSS блокирует отрисовку: браузер не рисует, пока не загрузит найденные таблицы стилей. Держите критический CSS небольшим.", "CSS ბლოკავს დახატვას: ბრაუზერი არ ხატავს, სანამ ნაპოვნ სტილის ცხრილებს არ ჩატვირთავს. კრიტიკული CSS მცირე შეინახეთ."),
        tr("A plain `<script>` stops HTML parsing while it downloads and runs. Use `defer` (or `type=\"module\"`, which defers by default).", "Обычный `<script>` останавливает разбор HTML, пока загружается и выполняется. Используйте `defer` (или `type=\"module\"`, который откладывается по умолчанию).", "ჩვეულებრივი `<script>` HTML-ის დაშლას აჩერებს, სანამ იტვირთება და სრულდება. გამოიყენეთ `defer` (ან `type=\"module\"`, რომელიც ნაგულისხმევად გადადებულია)."),
        tr("Big images and fonts delay the largest content. Serve images at the size they are shown, in modern formats, with `loading=\"lazy\"` below the fold.", "Большие изображения и шрифты задерживают крупнейший контент. Отдавайте изображения в отображаемом размере, в современных форматах и с `loading=\"lazy\"` ниже первого экрана.", "დიდი სურათები და შრიფტები უდიდეს შინაარსს აყოვნებს. სურათები იმ ზომით მიაწოდეთ, რომლითაც ჩანს, თანამედროვე ფორმატებში და პირველი ეკრანის ქვემოთ `loading=\"lazy\"`-ით."),
      ),
      H("Cheap and expensive changes", "Дешёвые и дорогие изменения", "იაფი და ძვირი ცვლილებები"),
      P(
        "Changing `width`, `top` or font size forces layout and paint again. Changing `transform` and `opacity` can usually be done by the compositor alone, so animate those. Reading a layout value (`offsetHeight`, `getBoundingClientRect()`) right after writing styles forces the browser to compute layout immediately; doing that in a loop is called **layout thrashing**.",
        "Изменение `width`, `top` или размера шрифта заново запускает layout и paint. Изменения `transform` и `opacity` обычно выполняет один компоновщик, поэтому анимируйте именно их. Чтение размеров (`offsetHeight`, `getBoundingClientRect()`) сразу после записи стилей заставляет браузер немедленно пересчитать layout; делать так в цикле называется **layout thrashing**.",
        "`width`-ის, `top`-ის ან შრიფტის ზომის შეცვლა layout-სა და paint-ს თავიდან იწვევს. `transform`-ისა და `opacity`-ის შეცვლას ჩვეულებრივ მხოლოდ კომპოზიტორი ასრულებს, ამიტომ სწორედ ისინი აანიმაციეთ. ზომების წაკითხვა (`offsetHeight`, `getBoundingClientRect()`) სტილების ჩაწერისთანავე ბრაუზერს layout-ის დაუყოვნებლივ გადათვლას აიძულებს; ციკლში ამის კეთებას **layout thrashing** ჰქვია.",
      ),
      H("Measure first", "Сначала измерьте", "ჯერ გაზომეთ"),
      P(
        "Google's **Core Web Vitals** name three things users feel: **LCP** (how fast the main content appears), **INP** (how fast the page responds to input) and **CLS** (how much the layout jumps). Use the Performance and Lighthouse panels in DevTools, on a throttled connection, before and after a change.",
        "**Core Web Vitals** от Google называют три вещи, которые ощущает пользователь: **LCP** (как быстро появляется основной контент), **INP** (как быстро страница отвечает на действия) и **CLS** (насколько прыгает макет). Пользуйтесь панелями Performance и Lighthouse в DevTools с замедленной сетью — до и после изменения.",
        "Google-ის **Core Web Vitals** სამ რამეს ასახელებს, რასაც მომხმარებელი გრძნობს: **LCP** (რამდენად სწრაფად ჩნდება მთავარი შინაარსი), **INP** (რამდენად სწრაფად პასუხობს გვერდი მოქმედებებს) და **CLS** (რამდენად ხტება მაკეტი). გამოიყენეთ DevTools-ის Performance და Lighthouse პანელები შენელებული ქსელით — ცვლილებამდე და მის შემდეგ.",
      ),
      WARN(
        "The most common mistake is optimising by guesswork. Measure, fix the biggest cost, measure again.",
        "Самая частая ошибка — оптимизация наугад. Измерьте, исправьте самое дорогое, измерьте снова.",
        "ყველაზე ხშირი შეცდომა შემთხვევითი ოპტიმიზაციაა. გაზომეთ, გაასწორეთ ყველაზე ძვირი და კვლავ გაზომეთ.",
      ),
    ],
    exercises: [
      order(
        "web-performance-1",
        "intermediate",
        tr("Put the browser's rendering steps in order.", "Расставьте шаги отрисовки браузера по порядку.", "დაალაგეთ ბრაუზერის დახატვის ნაბიჯები."),
        [tr("Parse HTML into the DOM and CSS into the CSSOM", "Разобрать HTML в DOM и CSS в CSSOM", "HTML-ის DOM-ად და CSS-ის CSSOM-ად დაშლა"), tr("Combine them into the render tree", "Объединить их в дерево отрисовки", "მათი დახატვის ხედ გაერთიანება"), tr("Layout: compute size and position of every box", "Layout: вычислить размер и положение каждого блока", "Layout: ყოველი ბლოკის ზომისა და მდებარეობის გამოთვლა"), tr("Paint: fill in the pixels", "Paint: закрасить пиксели", "Paint: პიქსელების შეღებვა"), tr("Composite: assemble the layers on screen", "Composite: собрать слои на экране", "Composite: ფენების ეკრანზე აწყობა")],
        [tr("You cannot paint a box before you know where it is.", "Нельзя закрасить блок, не зная, где он.", "ბლოკს ვერ შეღებავთ, სანამ არ იცით, სადაა.")],
        tr("Structure, then geometry, then pixels, then layers. A change re-runs the pipeline from the first step it affects.", "Сначала структура, затем геометрия, затем пиксели, затем слои. Изменение перезапускает конвейер с первого затронутого шага.", "ჯერ სტრუქტურა, შემდეგ გეომეტრია, შემდეგ პიქსელები, შემდეგ ფენები. ცვლილება კონვეიერს პირველი შეხებული ნაბიჯიდან თავიდან უშვებს."),
      ),
      mcq(
        "web-performance-2",
        "intermediate",
        tr("Which properties can usually be animated without new layout or paint?", "Какие свойства обычно можно анимировать без нового layout и paint?", "რომელი თვისებების ანიმაცია შეიძლება ჩვეულებრივ ახალი layout-ისა და paint-ის გარეშე?"),
        [["transform, opacity", true], ["width, height", false, tr("Size changes move other boxes, so layout runs on every frame.", "Изменение размера сдвигает другие блоки, и layout выполняется в каждом кадре.", "ზომის ცვლილება სხვა ბლოკებს ანაცვლებს და layout ყოველ კადრში სრულდება.")], ["top, left", false, tr("Position offsets also trigger layout.", "Смещения позиции тоже запускают layout.", "პოზიციის წანაცვლებაც layout-ს იწვევს.")], ["margin, padding"]],
        [tr("Which ones do not change the size or place of any other box?", "Какие из них не меняют размер или место других блоков?", "რომლები არ ცვლის სხვა ბლოკების ზომას ან ადგილს?")],
        tr("`transform` and `opacity` change only how an existing layer is drawn, so the compositor can animate them smoothly.", "`transform` и `opacity` меняют только то, как рисуется уже существующий слой, поэтому компоновщик анимирует их плавно.", "`transform` და `opacity` მხოლოდ არსებული ფენის დახატვის წესს ცვლის, ამიტომ კომპოზიტორი მათ შეუფერხებლად აანიმაციებს."),
      ),
      mcq(
        "web-performance-3",
        "intermediate",
        tr("Text jumps down while the page loads because an image appears above it. What fixes this layout shift (CLS)?", "Пока страница загружается, текст прыгает вниз, потому что над ним появляется картинка. Что исправит этот сдвиг макета (CLS)?", "გვერდის ჩატვირთვისას ტექსტი ქვემოთ ხტება, რადგან მის ზემოთ სურათი ჩნდება. რა გამოასწორებს მაკეტის ამ წანაცვლებას (CLS)?"),
        [[tr("Give the image `width` and `height` attributes (or a CSS `aspect-ratio`)", "Задать изображению атрибуты `width` и `height` (или CSS `aspect-ratio`)", "სურათს `width` და `height` ატრიბუტების (ან CSS `aspect-ratio`-ს) მიცემა"), true], [tr("Add `loading=\"lazy\"`", "Добавить `loading=\"lazy\"`", "`loading=\"lazy\"`-ის დამატება"), false, tr("Lazy loading delays the image; the space is still unknown until it arrives.", "Ленивая загрузка откладывает картинку, но место под неё всё равно неизвестно до её прихода.", "ზარმაცი ჩატვირთვა სურათს აყოვნებს, მაგრამ მისი ადგილი მოსვლამდე მაინც უცნობია.")], [tr("Compress the image more", "Сильнее сжать изображение", "სურათის მეტად შეკუმშვა"), false, tr("Smaller files arrive sooner but still push the text when they do.", "Меньший файл придёт раньше, но всё равно сдвинет текст.", "პატარა ფაილი უფრო ადრე მოვა, მაგრამ ტექსტს მაინც გადაწევს.")], [tr("Move the script to the end of the body", "Перенести скрипт в конец body", "სკრიპტის body-ის ბოლოში გადატანა")]],
        [tr("The browser needs to reserve space before the file arrives.", "Браузеру нужно зарезервировать место до прихода файла.", "ბრაუზერს ადგილის დაჯავშნა ფაილის მოსვლამდე სჭირდება.")],
        tr("With the dimensions known in advance, the browser reserves the box immediately and nothing moves when the image loads.", "Зная размеры заранее, браузер сразу резервирует блок, и при загрузке картинки ничего не сдвигается.", "ზომების წინასწარ ცოდნით ბრაუზერი ბლოკს მაშინვე ჯავშნის და სურათის ჩატვირთვისას არაფერი ინაცვლებს."),
      ),
      mcq(
        "web-performance-4",
        "beginner",
        tr("`<script src=\"app.js\"></script>` sits in `<head>`. What is the simplest way to stop it blocking the page?", "`<script src=\"app.js\"></script>` стоит в `<head>`. Как проще всего не дать ему блокировать страницу?", "`<script src=\"app.js\"></script>` `<head>`-შია. როგორ ავარიდოთ ყველაზე მარტივად გვერდის დაბლოკვას?"),
        [[tr("Add the `defer` attribute", "Добавить атрибут `defer`", "`defer` ატრიბუტის დამატება"), true], [tr("Minify the file", "Минифицировать файл", "ფაილის მინიფიცირება"), false, tr("Smaller helps, but parsing still stops while it downloads and runs.", "Меньше — лучше, но разбор всё равно останавливается на время загрузки и выполнения.", "პატარა უკეთესია, მაგრამ დაშლა ჩამოტვირთვისა და შესრულებისას მაინც ჩერდება.")], [tr("Wrap the code in `setTimeout`", "Обернуть код в `setTimeout`", "კოდის `setTimeout`-ში ჩასმა"), false, tr("The download itself still blocks parsing.", "Загрузка сама по себе всё равно блокирует разбор.", "ჩამოტვირთვა თავისთავად მაინც ბლოკავს დაშლას.")], [tr("Use `async` on every function", "Сделать каждую функцию `async`", "ყველა ფუნქციის `async`-ად გადაქცევა")]],
        [tr("There is an attribute that downloads in parallel and runs after parsing.", "Есть атрибут, который загружает параллельно и выполняет после разбора.", "არსებობს ატრიბუტი, რომელიც პარალელურად ტვირთავს და დაშლის შემდეგ ასრულებს.")],
        tr("`defer` downloads the script in parallel and runs it after the document is parsed, in order. `async` also downloads in parallel but runs as soon as it arrives, in any order.", "`defer` загружает скрипт параллельно и выполняет его после разбора документа, по порядку. `async` тоже грузит параллельно, но выполняет сразу по прибытии, в любом порядке.", "`defer` სკრიპტს პარალელურად ტვირთავს და დოკუმენტის დაშლის შემდეგ თანმიმდევრობით ასრულებს. `async`-იც პარალელურად ტვირთავს, მაგრამ მოსვლისთანავე, ნებისმიერი თანმიმდევრობით ასრულებს."),
      ),
    ],
  },
];

/** Deeper sections and more practice for the existing web lessons, appended after their introductions. */
export const FRONTEND_EXTRA: Record<string, { body: Block[]; exercises: Exercise[] }> = {
  html: {
    body: [
      H("Headings and landmarks", "Заголовки и области", "სათაურები და უბნები"),
      P(
        "Use one `<h1>` for the page's subject and nest `<h2>`–`<h6>` like an outline, without skipping levels for their look. Screen-reader users move through a page by headings and landmarks (`<header>`, `<nav>`, `<main>`, `<footer>`), so these are the page's table of contents.",
        "Используйте один `<h1>` для темы страницы и вкладывайте `<h2>`–`<h6>` как оглавление, не пропуская уровни ради внешнего вида. Пользователи экранных дикторов перемещаются по заголовкам и областям (`<header>`, `<nav>`, `<main>`, `<footer>`) — это оглавление страницы.",
        "გვერდის თემისთვის გამოიყენეთ ერთი `<h1>` და `<h2>`–`<h6>` სარჩევივით ჩადეთ, გარეგნობის გამო დონეების გამოტოვების გარეშე. ეკრანის წამკითხველის მომხმარებლები სათაურებითა და უბნებით (`<header>`, `<nav>`, `<main>`, `<footer>`) მოძრაობენ — ეს გვერდის სარჩევია.",
      ),
      H("Forms that work for everyone", "Формы, удобные всем", "ფორმები, რომლებიც ყველასთვის მუშაობს"),
      P(
        "Every field needs a `<label>`. Choose the right `type` (`email`, `number`, `date`) so phones show the right keyboard, and use built-in validation (`required`, `minlength`, `pattern`) before writing your own. Validation in the browser is for convenience only: the server must check the data again.",
        "У каждого поля должна быть `<label>`. Выбирайте правильный `type` (`email`, `number`, `date`), чтобы телефон показал нужную клавиатуру, и используйте встроенную проверку (`required`, `minlength`, `pattern`), прежде чем писать свою. Проверка в браузере — только для удобства: сервер обязан проверить данные заново.",
        "ყოველ ველს `<label>` სჭირდება. აირჩიეთ სწორი `type` (`email`, `number`, `date`), რომ ტელეფონმა სწორი კლავიატურა აჩვენოს, და საკუთარის დაწერამდე გამოიყენეთ ჩაშენებული შემოწმება (`required`, `minlength`, `pattern`). ბრაუზერში შემოწმება მხოლოდ მოხერხებულობისთვისაა: სერვერმა მონაცემები ხელახლა უნდა შეამოწმოს.",
      ),
      UL(
        tr("Images that carry meaning need `alt` text describing them; decorative images get `alt=\"\"` so they are skipped.", "Значимым изображениям нужен текст `alt` с описанием; декоративным — `alt=\"\"`, чтобы их пропускали.", "მნიშვნელობის მქონე სურათებს აღმწერი `alt` ტექსტი სჭირდება; დეკორატიულს — `alt=\"\"`, რომ გამოტოვონ."),
        tr("Links go somewhere (`<a href>`); buttons do something (`<button>`).", "Ссылки ведут куда-то (`<a href>`), кнопки что-то делают (`<button>`).", "ბმულები სადმე მიდის (`<a href>`), ღილაკები რაღაცას აკეთებს (`<button>`)."),
        tr("Everything you can click must also work with the keyboard and show visible focus.", "Всё, на что можно нажать, должно работать с клавиатуры и показывать видимый фокус.", "ყველაფერი, რასაც დააწკაპუნებთ, კლავიატურითაც უნდა მუშაობდეს და ფოკუსს ხილულად აჩვენებდეს."),
      ),
      WARN(
        "Common mistakes: a `<div>` styled as a button, placeholders used instead of labels, headings chosen for their size, and images without `alt`.",
        "Частые ошибки: `<div>`, оформленный как кнопка, placeholder вместо подписи, заголовки, выбранные по размеру, и изображения без `alt`.",
        "ხშირი შეცდომები: ღილაკად გაფორმებული `<div>`, წარწერის ნაცვლად placeholder, ზომის მიხედვით შერჩეული სათაურები და სურათები `alt`-ის გარეშე.",
      ),
    ],
    exercises: [
      mcq(
        "html-3",
        "beginner",
        tr("A control opens a menu on the same page. Which element should it be?", "Элемент управления открывает меню на этой же странице. Каким элементом он должен быть?", "მართვის ელემენტი იმავე გვერდზე მენიუს ხსნის. რომელი ელემენტი უნდა იყოს?"),
        [["<button type=\"button\">", true], ["<a href=\"#\">", false, tr("Links navigate; a link to `#` jumps to the top and is announced as a link.", "Ссылки ведут на другие места; ссылка на `#` прыгает наверх и озвучивается как ссылка.", "ბმულები გადამისამართებს; ბმული `#`-ზე ზემოთ ხტება და ბმულად ცხადდება.")], ["<div onclick=\"open()\">", false, tr("Not focusable, not announced, no keyboard support.", "Не получает фокус, не озвучивается, не работает с клавиатуры.", "ფოკუსს არ იღებს, არ ცხადდება, კლავიატურით არ მუშაობს.")], ["<span role=\"link\">"]],
        [tr("Does it go somewhere, or do something?", "Он ведёт куда-то или что-то делает?", "სადმე მიდის თუ რაღაცას აკეთებს?")],
        tr("An action on the same page is a `<button>`. `type=\"button\"` stops it submitting a surrounding form.", "Действие на той же странице — это `<button>`. `type=\"button\"` не даёт ему отправить окружающую форму.", "იმავე გვერდზე მოქმედება `<button>`-ია. `type=\"button\"` მას გარშემო ფორმის გაგზავნას უშლის."),
      ),
      bug(
        "html-4",
        "beginner",
        tr("A blind student cannot tell what the chart shows. Click the line to fix.", "Незрячий ученик не может понять, что показывает график. Нажмите на строку, которую нужно исправить.", "უსინათლო მოსწავლე ვერ იგებს, რას აჩვენებს დიაგრამა. დააწკაპუნეთ გასასწორებელ სტრიქონზე."),
        `<main>\n  <h1>Exam results</h1>\n  <p>Scores rose in every class this year.</p>\n  <img src="scores-2026.png">\n  <a href="/details">Full table</a>\n</main>`,
        4,
        [tr("Which element carries information but has no text alternative?", "Какой элемент несёт информацию, но не имеет текстовой альтернативы?", "რომელი ელემენტი შეიცავს ინფორმაციას, მაგრამ ტექსტური ალტერნატივა არ აქვს?")],
        tr("The image needs `alt` that states what it shows, e.g. `alt=\"Average score per class, 2025 vs 2026: all rose\"`.", "Изображению нужен `alt`, описывающий, что на нём, например `alt=\"Средний балл по классам, 2025 и 2026: везде рост\"`.", "სურათს სჭირდება `alt`, რომელიც აღწერს, რას აჩვენებს, მაგ. `alt=\"საშუალო ქულა კლასების მიხედვით, 2025 და 2026: ყველგან ზრდა\"`."),
      ),
    ],
  },
  css: {
    body: [
      H("Which rule wins", "Какое правило побеждает", "რომელი წესი იმარჯვებს"),
      P(
        "When several rules set the same property, the **cascade** decides: rules from more **specific** selectors win (an id beats a class, a class beats an element name); at equal specificity the rule that comes **later** wins. Some properties, such as `color` and `font-family`, are **inherited** by children; layout properties such as `margin` are not.",
        "Когда несколько правил задают одно свойство, решает **каскад**: побеждают правила с более **специфичными** селекторами (id сильнее класса, класс сильнее имени элемента); при равной специфичности побеждает правило, идущее **позже**. Некоторые свойства, например `color` и `font-family`, **наследуются** дочерними элементами; свойства раскладки вроде `margin` — нет.",
        "როცა რამდენიმე წესი ერთსა და იმავე თვისებას აყენებს, წყვეტს **კასკადი**: იმარჯვებს უფრო **სპეციფიკური** სელექტორის წესი (id ძლიერია კლასზე, კლასი — ელემენტის სახელზე); თანაბარი სპეციფიკურობისას იმარჯვებს **მოგვიანებით** მოსული წესი. ზოგიერთ თვისებას, მაგალითად `color`-სა და `font-family`-ს, შვილობილები **იმემკვიდრეობს**; განლაგების თვისებებს, როგორიცაა `margin`, — არა.",
      ),
      CODE(`
.button { color: white; }          /* specificity (0,1,0) */
nav .button { color: gold; }       /* (0,1,1): wins inside nav */
#buy { color: tomato; }            /* (1,0,0): beats both */
`, "css"),
      TIP(
        "Prefer classes for styling and keep selectors short. Reaching for `!important` usually means a specificity fight that a simpler selector would avoid.",
        "Для оформления используйте классы и короткие селекторы. Если тянет написать `!important`, обычно это борьба специфичностей, которой можно избежать более простым селектором.",
        "სტილისთვის კლასები გამოიყენეთ და სელექტორები მოკლე შეინახეთ. `!important`-ის საჭიროება ჩვეულებრივ სპეციფიკურობის ბრძოლას ნიშნავს, რომელსაც უფრო მარტივი სელექტორი აარიდებდა.",
      ),
      P(
        "Use `rem` for sizes that should follow the user's chosen text size (1rem is the root font size, 16px by default), `em` for sizes relative to the element's own text, and custom properties (`--accent: #6a5cff`) for values you repeat.",
        "Используйте `rem` для размеров, которые должны следовать выбранному пользователем размеру текста (1rem — размер шрифта корня, по умолчанию 16px), `em` — для размеров относительно собственного текста элемента, и пользовательские свойства (`--accent: #6a5cff`) для повторяющихся значений.",
        "გამოიყენეთ `rem` ზომებისთვის, რომლებიც მომხმარებლის მიერ არჩეულ ტექსტის ზომას უნდა მიჰყვეს (1rem ძირის შრიფტის ზომაა, ნაგულისხმევად 16px), `em` — ელემენტის საკუთარ ტექსტთან ფარდობითი ზომებისთვის, და მორგებული თვისებები (`--accent: #6a5cff`) განმეორებადი მნიშვნელობებისთვის.",
      ),
    ],
    exercises: [
      mcq(
        "css-3",
        "intermediate",
        tr("Both rules match the same link. Which colour does it get?", "Оба правила подходят одной ссылке. Какой у неё будет цвет?", "ორივე წესი ერთსა და იმავე ბმულს ეხება. რა ფერი ექნება?"),
        [["red", true], ["blue", false, tr("Coming later only matters when specificity is equal; here it is not.", "Порядок важен только при равной специфичности, а здесь она разная.", "თანმიმდევრობას მნიშვნელობა მხოლოდ თანაბარი სპეციფიკურობისას აქვს, აქ კი ის განსხვავებულია.")], [tr("Whichever loads first", "Тот, что загрузится первым", "რომელიც პირველი ჩაიტვირთება")]],
        [tr("Count ids, then classes, then element names for each selector.", "Посчитайте для каждого селектора id, затем классы, затем имена элементов.", "თითოეული სელექტორისთვის დათვალეთ id-ები, შემდეგ კლასები, შემდეგ ელემენტების სახელები.")],
        tr("`#nav a` is (1,0,1); `.menu a.active` is (0,2,1). One id beats any number of classes, so red wins even though blue comes later.", "`#nav a` — это (1,0,1); `.menu a.active` — (0,2,1). Один id сильнее любого числа классов, поэтому побеждает красный, хотя синий идёт позже.", "`#nav a` არის (1,0,1); `.menu a.active` — (0,2,1). ერთი id ნებისმიერი რაოდენობის კლასზე ძლიერია, ამიტომ წითელი იმარჯვებს, თუმცა ლურჯი მოგვიანებით მოდის."),
        `#nav a { color: red; }\n.menu a.active { color: blue; }\n\n/* <nav id="nav" class="menu"><a class="active">Home</a></nav> */`,
      ),
      fill(
        "css-4",
        "beginner",
        tr("Make the heading 1.5 times the root font size, so it grows when the user enlarges text.", "Сделайте заголовок в 1,5 раза больше корневого размера шрифта, чтобы он рос, когда пользователь увеличивает текст.", "სათაური ძირის შრიფტის ზომაზე 1,5-ჯერ დიდი გახადეთ, რომ გაიზარდოს, როცა მომხმარებელი ტექსტს ადიდებს."),
        "h2 {\n  font-size: 1.5____;\n}",
        ["rem"],
        [tr("Which unit is relative to the root element's font size?", "Какая единица зависит от размера шрифта корневого элемента?", "რომელი ერთეულია ძირის ელემენტის შრიფტის ზომასთან ფარდობითი?")],
        tr("`1.5rem` is 1.5 × the root size (24px by default) and scales with the user's settings; `px` would not.", "`1.5rem` — это 1,5 × корневой размер (по умолчанию 24px), и он масштабируется вместе с настройками пользователя; `px` — нет.", "`1.5rem` ძირის ზომის 1,5-ჯერადია (ნაგულისხმევად 24px) და მომხმარებლის პარამეტრებთან ერთად იცვლება; `px` — არა."),
      ),
    ],
  },
  javascript: {
    body: [
      H("Values and comparisons", "Значения и сравнения", "მნიშვნელობები და შედარებები"),
      P(
        "Primitive values (`number`, `string`, `boolean`, `null`, `undefined`) are copied; objects and arrays are shared by reference, so two variables can point at the same array. `==` converts types before comparing (`0 == \"\"` is `true`); `===` does not, which is why it is the one to use.",
        "Примитивные значения (`number`, `string`, `boolean`, `null`, `undefined`) копируются; объекты и массивы передаются по ссылке, поэтому две переменные могут указывать на один массив. `==` приводит типы перед сравнением (`0 == \"\"` даёт `true`); `===` — нет, поэтому используют именно его.",
        "პრიმიტიული მნიშვნელობები (`number`, `string`, `boolean`, `null`, `undefined`) კოპირდება; ობიექტები და მასივები მითითებით გადაეცემა, ამიტომ ორი ცვლადი შეიძლება ერთსა და იმავე მასივზე მიუთითებდეს. `==` შედარებამდე ტიპებს გარდაქმნის (`0 == \"\"` არის `true`); `===` — არა, ამიტომ სწორედ მას იყენებენ.",
      ),
      H("Functions and closures", "Функции и замыкания", "ფუნქციები და ჩაკეტვები"),
      P(
        "Functions are values: you can pass them to other functions (that is what event handlers and `map` are). A function remembers the variables of the place where it was created, even after that code has finished: this is a **closure**.",
        "Функции — это значения: их можно передавать в другие функции (так устроены обработчики событий и `map`). Функция помнит переменные того места, где была создана, даже когда тот код уже закончился, — это **замыкание**.",
        "ფუნქციები მნიშვნელობებია: შეიძლება სხვა ფუნქციებს გადასცეთ (ასეა მოწყობილი მოვლენების დამმუშავებლები და `map`). ფუნქციას ახსოვს იმ ადგილის ცვლადები, სადაც შეიქმნა, მაშინაც კი, როცა ის კოდი დასრულდა, — ეს არის **ჩაკეტვა**.",
      ),
      CODE(`
function makeCounter() {
  let count = 0;               // lives on inside the returned function
  return () => ++count;
}
const next = makeCounter();
next(); next();                // 2
`, "js"),
      H("Arrays and objects", "Массивы и объекты", "მასივები და ობიექტები"),
      CODE(`
const scores = [7, 9, 4, 10];
const passed = scores.filter((s) => s >= 5);        // [7, 9, 10]
const doubled = scores.map((s) => s * 2);           // [14, 18, 8, 20]
const total = scores.reduce((sum, s) => sum + s, 0);// 30

const student = { name: "Nino", grade: 10 };
const { name } = student;                           // destructuring
const older = { ...student, grade: 11 };            // a copy with one change
`, "js"),
      WARN(
        "Common mistakes: comparing with `==`, changing an array you received from elsewhere (`push`, `sort` modify it in place), and forgetting that `const` stops reassignment but not changes inside an object.",
        "Частые ошибки: сравнение через `==`, изменение полученного извне массива (`push` и `sort` меняют его на месте) и забытое правило: `const` запрещает переприсваивание, но не изменения внутри объекта.",
        "ხშირი შეცდომები: `==`-ით შედარება, სხვაგან მიღებული მასივის შეცვლა (`push` და `sort` მას ადგილზე ცვლის) და დავიწყებული წესი: `const` ხელახლა მინიჭებას კრძალავს, მაგრამ არა ობიექტის შიგნით ცვლილებებს.",
      ),
    ],
    exercises: [
      predict(
        "javascript-3",
        "beginner",
        tr("What is printed?", "Что будет выведено?", "რა დაიბეჭდება?"),
        "const xs = [1, 2, 3];\nconsole.log(xs.map((n) => n * 2).filter((n) => n > 2));",
        [["[4, 6]", true], ["[2, 4, 6]", false, tr("`filter` then drops the 2.", "Затем `filter` убирает 2.", "შემდეგ `filter` 2-ს აშორებს.")], ["[3]", false, tr("The filter runs on the doubled values, not the originals.", "Фильтр применяется к удвоенным значениям, а не к исходным.", "ფილტრი გაორმაგებულ მნიშვნელობებზე მუშაობს და არა საწყისებზე.")], ["[6]"]],
        [tr("Do the `map` first, then the `filter`.", "Сначала `map`, потом `filter`.", "ჯერ `map`, შემდეგ `filter`.")],
        tr("`map` gives [2, 4, 6]; `filter` keeps values greater than 2: [4, 6]. Neither changes `xs`.", "`map` даёт [2, 4, 6]; `filter` оставляет значения больше 2: [4, 6]. Ни один не меняет `xs`.", "`map` იძლევა [2, 4, 6]-ს; `filter` 2-ზე მეტ მნიშვნელობებს ტოვებს: [4, 6]. არცერთი არ ცვლის `xs`-ს."),
      ),
      predict(
        "javascript-4",
        "intermediate",
        tr("What is printed?", "Что будет выведено?", "რა დაიბეჭდება?"),
        "const a = [3, 1, 2];\nconst b = a;\nb.push(4);\nconsole.log(a.length);",
        [["3", false, tr("`b = a` does not copy the array; both names point at the same one.", "`b = a` не копирует массив: оба имени указывают на один и тот же.", "`b = a` მასივს არ აკოპირებს: ორივე სახელი ერთსა და იმავეზე მიუთითებს.")], ["4", true], ["undefined"]],
        [tr("Is `b` a new array or another name for the same one?", "`b` — новый массив или другое имя того же?", "`b` ახალი მასივია თუ იმავეს სხვა სახელი?")],
        tr("Arrays are objects, shared by reference. To copy, write `[...a]` or `a.slice()`.", "Массивы — объекты и передаются по ссылке. Чтобы скопировать, пишите `[...a]` или `a.slice()`.", "მასივები ობიექტებია და მითითებით გადაეცემა. კოპირებისთვის დაწერეთ `[...a]` ან `a.slice()`."),
      ),
    ],
  },
  react: {
    body: [
      H("Components and props", "Компоненты и props", "კომპონენტები და props"),
      P(
        "A component is a function that returns JSX, a description of part of the UI. It receives **props** from its parent and must not change them. Splitting the UI into small components with clear props makes each piece easy to reuse and to test.",
        "Компонент — это функция, возвращающая JSX, описание части интерфейса. Он получает **props** от родителя и не должен их менять. Разбиение интерфейса на небольшие компоненты с понятными props делает каждую часть удобной для повторного использования и тестирования.",
        "კომპონენტი ფუნქციაა, რომელიც JSX-ს, ინტერფეისის ნაწილის აღწერას, აბრუნებს. ის მშობლისგან **props**-ს იღებს და მათი შეცვლა არ შეუძლია. ინტერფეისის პატარა, გასაგები props-ის მქონე კომპონენტებად დაყოფა ყოველ ნაწილს ხელახლა გამოყენებისა და ტესტირებისთვის მოსახერხებელს ხდის.",
      ),
      H("State and re-rendering", "Состояние и перерисовка", "მდგომარეობა და ხელახალი რენდერი"),
      P(
        "`useState` gives a component memory between renders. Calling the setter schedules a new render; it does not change the variable you already have. Never modify state in place: create a new array or object, so React can see that something changed.",
        "`useState` даёт компоненту память между отрисовками. Вызов сеттера планирует новую отрисовку и не меняет уже имеющуюся переменную. Никогда не изменяйте состояние на месте: создавайте новый массив или объект, чтобы React увидел изменение.",
        "`useState` კომპონენტს რენდერებს შორის მეხსიერებას აძლევს. სეტერის გამოძახება ახალ რენდერს გეგმავს და უკვე არსებულ ცვლადს არ ცვლის. მდგომარეობა ადგილზე არასოდეს შეცვალოთ: შექმენით ახალი მასივი ან ობიექტი, რომ React-მა ცვლილება დაინახოს.",
      ),
      CODE(`
function TaskList() {
  const [tasks, setTasks] = useState([]);
  const add = (title) => setTasks((prev) => [...prev, { id: crypto.randomUUID(), title }]);
  return (
    <ul>
      {tasks.map((t) => <li key={t.id}>{t.title}</li>)}
    </ul>
  );
}
`, "js"),
      H("Effects and lists", "Эффекты и списки", "ეფექტები და სიები"),
      UL(
        tr("`useEffect` is for synchronising with something outside React (a timer, a subscription, fetching). List every value it uses in the dependency array, and return a cleanup function if it starts something.", "`useEffect` нужен для синхронизации с чем-то вне React (таймер, подписка, загрузка данных). Перечислите в массиве зависимостей все используемые значения и верните функцию очистки, если эффект что-то запускает.", "`useEffect` React-ის გარეთ არსებულ რამესთან სინქრონიზაციისთვისაა (ტაიმერი, გამოწერა, მონაცემების ჩატვირთვა). დამოკიდებულებების მასივში ჩამოთვალეთ ყველა გამოყენებული მნიშვნელობა და, თუ ეფექტი რაღაცას იწყებს, გაწმენდის ფუნქცია დააბრუნეთ."),
        tr("Values you can compute from props or state should be computed during render, not stored in extra state.", "Значения, которые можно вычислить из props или состояния, вычисляйте при отрисовке, а не храните в отдельном состоянии.", "მნიშვნელობები, რომლებიც props-იდან ან მდგომარეობიდან გამოითვლება, რენდერისას გამოთვალეთ და ცალკე მდგომარეობაში ნუ შეინახავთ."),
        tr("Give list items a stable `key` from the data (an id). Array indexes break when items are inserted, removed or reordered.", "Давайте элементам списка устойчивый `key` из данных (id). Индексы массива ломаются при вставке, удалении или перестановке.", "სიის ელემენტებს მონაცემებიდან მდგრადი `key` მიეცით (id). მასივის ინდექსები ჩასმის, წაშლის ან გადალაგებისას ფუჭდება."),
      ),
      WARN(
        "Common mistakes: `tasks.push(x); setTasks(tasks)` (same array, no re-render), an effect with missing dependencies that shows stale data, and fetching in an effect without handling loading and errors.",
        "Частые ошибки: `tasks.push(x); setTasks(tasks)` (тот же массив — нет перерисовки), эффект с пропущенными зависимостями, показывающий устаревшие данные, и загрузка в эффекте без обработки загрузки и ошибок.",
        "ხშირი შეცდომები: `tasks.push(x); setTasks(tasks)` (იგივე მასივი — ხელახალი რენდერი არ ხდება), ეფექტი გამოტოვებული დამოკიდებულებებით, რომელიც მოძველებულ მონაცემებს აჩვენებს, და ეფექტში ჩატვირთვა ჩატვირთვისა და შეცდომების დამუშავების გარეშე.",
      ),
    ],
    exercises: [
      bug(
        "react-3",
        "intermediate",
        tr("Clicking “Add” does nothing visible. Click the line with the bug.", "Нажатие «Добавить» ничего видимого не делает. Нажмите на строку с ошибкой.", "„დამატებაზე“ დაწკაპუნება ხილულ შედეგს არ იძლევა. დააწკაპუნეთ შეცდომიან სტრიქონზე."),
        "function Tasks() {\n  const [tasks, setTasks] = useState([]);\n  function add() {\n    tasks.push({ id: Date.now(), title: \"New\" });\n    setTasks(tasks);\n  }\n  return <button onClick={add}>Add</button>;\n}",
        4,
        [tr("Does React receive a new array, or the same one?", "React получает новый массив или тот же самый?", "React ახალ მასივს იღებს თუ იმავეს?")],
        tr("`push` mutates the existing array, so `setTasks(tasks)` passes the same reference and React skips the update. Write `setTasks((prev) => [...prev, task])`.", "`push` изменяет существующий массив, поэтому `setTasks(tasks)` передаёт ту же ссылку, и React пропускает обновление. Пишите `setTasks((prev) => [...prev, task])`.", "`push` არსებულ მასივს ცვლის, ამიტომ `setTasks(tasks)` იმავე მითითებას გადასცემს და React განახლებას ტოვებს. დაწერეთ `setTasks((prev) => [...prev, task])`."),
        { 5: tr("Calling the setter is right; what it receives is the problem, and that was decided on the line before.", "Вызов сеттера верен; проблема в том, что он получает, а это решилось строкой выше.", "სეტერის გამოძახება სწორია; პრობლემა ისაა, რას იღებს, და ეს წინა სტრიქონზე გადაწყდა.") },
      ),
      predict(
        "react-4",
        "intermediate",
        tr("`count` is 0. After one click, what does the button show?", "`count` равен 0. Что покажет кнопка после одного клика?", "`count` 0-ის ტოლია. რას აჩვენებს ღილაკი ერთი დაწკაპუნების შემდეგ?"),
        "const [count, setCount] = useState(0);\nfunction handleClick() {\n  setCount(count + 1);\n  setCount(count + 1);\n}\n// <button onClick={handleClick}>{count}</button>",
        [["1", true], ["2", false, tr("Both calls read the same `count` from this render, which is 0.", "Оба вызова читают один и тот же `count` из этой отрисовки — 0.", "ორივე გამოძახება ამ რენდერის ერთსა და იმავე `count`-ს კითხულობს — 0-ს.")], ["0"]],
        [tr("What is `count` inside this render, for both lines?", "Чему равен `count` в этой отрисовке для обеих строк?", "რისი ტოლია `count` ამ რენდერში ორივე სტრიქონისთვის?")],
        tr("Each line schedules “set to 0 + 1”. To add twice, use the updater form: `setCount((c) => c + 1)`, which receives the latest value.", "Каждая строка планирует «установить 0 + 1». Чтобы прибавить дважды, используйте функцию-обновитель: `setCount((c) => c + 1)` — она получает последнее значение.", "ყოველი სტრიქონი გეგმავს „დააყენე 0 + 1“. ორჯერ რომ მიუმატოთ, გამოიყენეთ განმაახლებელი ფუნქცია: `setCount((c) => c + 1)` — ის ბოლო მნიშვნელობას იღებს."),
      ),
    ],
  },
};
