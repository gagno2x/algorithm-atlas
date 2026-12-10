import type { Topic } from "../types";
import { bug, CODE, fill, H, mcq, order, P, TIP, tr, UL, WARN, write } from "./dsl";

/** Backend path additions: security basics, indexes and transactions, caching and background work. */
export const BACKEND_LESSONS: Topic[] = [
  {
    id: "web-security",
    area: "engineering",
    title: tr("Web application security", "Безопасность веб-приложений", "ვებ-აპლიკაციების უსაფრთხოება"),
    summary: tr("The attacks every backend must expect (injection, cross-site scripting, cross-site request forgery, leaked secrets) and the standard defences.", "Атаки, которых должен ждать любой бэкенд (инъекции, межсайтовый скриптинг, подделка межсайтовых запросов, утечка секретов), и стандартная защита от них.", "შეტევები, რომლებსაც ნებისმიერი ბექენდი უნდა ელოდოს (ინექციები, საიტთაშორისი სკრიპტინგი, საიტთაშორისი მოთხოვნების გაყალბება, საიდუმლოებების გაჟონვა), და სტანდარტული დაცვა."),
    prereqs: ["http", "sql"],
    recommended: ["auth"],
    minutes: 18,
    body: [
      P(
        "Every request that reaches your server may have been written by an attacker, whatever your own frontend sends. The rule behind almost every defence below: **never mix untrusted data into code**, whether that code is SQL, HTML or a shell command, and check every request on the server.",
        "Любой запрос к серверу может быть составлен злоумышленником — что бы ни отправлял ваш фронтенд. Правило, на котором держится почти вся защита ниже: **никогда не смешивайте недоверенные данные с кодом**, будь то SQL, HTML или команда оболочки, и проверяйте каждый запрос на сервере.",
        "სერვერზე მოსული ნებისმიერი მოთხოვნა შეიძლება თავდამსხმელმა შეადგინა — რაც არ უნდა აგზავნიდეს თქვენი ფრონტენდი. წესი, რომელსაც ქვემოთ მოცემული თითქმის მთელი დაცვა ეყრდნობა: **არასოდეს შეურიოთ არასანდო მონაცემები კოდს**, იქნება ეს SQL, HTML თუ გარსის ბრძანება, და ყოველი მოთხოვნა სერვერზე შეამოწმეთ.",
      ),
      H("SQL injection", "SQL-инъекции", "SQL-ინექციები"),
      P(
        "Building a query with string formatting lets input become part of the SQL. A “name” such as `' OR '1'='1` turns a lookup into “return every row”; worse inputs delete tables. **Parameterised queries** send the SQL and the values separately, so values can never be read as SQL. ORMs do this for you as long as you do not paste strings into raw queries.",
        "Если собирать запрос форматированием строк, ввод становится частью SQL. «Имя» вроде `' OR '1'='1` превращает поиск в «вернуть все строки», а ввод похуже удаляет таблицы. **Параметризованные запросы** передают SQL и значения отдельно, поэтому значения никогда не читаются как SQL. ORM делают это за вас — если не вклеивать строки в сырые запросы.",
        "თუ მოთხოვნას სტრიქონების ფორმატირებით აწყობთ, შესავალი SQL-ის ნაწილი ხდება. „სახელი“, როგორიცაა `' OR '1'='1`, ძებნას „დააბრუნე ყველა სტრიქონად“ აქცევს, უარესი შესავალი კი ცხრილებს შლის. **პარამეტრიზებული მოთხოვნები** SQL-სა და მნიშვნელობებს ცალ-ცალკე აგზავნის, ამიტომ მნიშვნელობები SQL-ად არასოდეს იკითხება. ORM-ები ამას თქვენ ნაცვლად აკეთებს — თუ ნედლ მოთხოვნებში სტრიქონებს არ ჩასვამთ.",
      ),
      CODE(`
# Dangerous: the input becomes SQL
cur.execute(f"SELECT * FROM students WHERE name = '{name}'")

# Safe: the driver sends the value separately
cur.execute("SELECT * FROM students WHERE name = %s", (name,))
`),
      H("XSS, CSRF and CORS", "XSS, CSRF и CORS", "XSS, CSRF და CORS"),
      UL(
        tr("**Cross-site scripting (XSS)**: user text rendered as HTML runs scripts in other users' browsers. Escape output (templates and React do it by default), never insert user text as raw HTML, and add a Content-Security-Policy header.", "**Межсайтовый скриптинг (XSS)**: текст пользователя, отображённый как HTML, запускает скрипты в браузерах других людей. Экранируйте вывод (шаблонизаторы и React делают это по умолчанию), никогда не вставляйте пользовательский текст как сырой HTML и добавьте заголовок Content-Security-Policy.", "**საიტთაშორისი სკრიპტინგი (XSS)**: HTML-ად ნაჩვენები მომხმარებლის ტექსტი სხვა ადამიანების ბრაუზერებში სკრიპტებს უშვებს. გამოსავალი ეკრანირეთ (შაბლონიზატორები და React ამას ნაგულისხმევად აკეთებს), მომხმარებლის ტექსტი ნედლ HTML-ად არასოდეს ჩასვათ და დაამატეთ Content-Security-Policy სათაური."),
        tr("**Cross-site request forgery (CSRF)**: a page on another site makes the victim's browser send a request to yours, and the browser attaches their cookie. Defend with `SameSite=Lax` or `Strict` cookies and CSRF tokens on state-changing forms; never change data on `GET`.", "**Подделка межсайтовых запросов (CSRF)**: страница другого сайта заставляет браузер жертвы отправить запрос на ваш, и браузер прикладывает её cookie. Защита — cookie с `SameSite=Lax` или `Strict` и CSRF-токены в формах, меняющих данные; никогда не меняйте данные на `GET`.", "**საიტთაშორისი მოთხოვნის გაყალბება (CSRF)**: სხვა საიტის გვერდი მსხვერპლის ბრაუზერს თქვენს საიტზე მოთხოვნის გაგზავნას აიძულებს და ბრაუზერი მის cookie-ს ურთავს. დაცვა — cookie `SameSite=Lax`-ით ან `Strict`-ით და CSRF-ტოკენები მონაცემების შემცვლელ ფორმებში; `GET`-ზე მონაცემები არასოდეს შეცვალოთ."),
        tr("**CORS** is not a protection for your server: it tells browsers which other origins may *read* your responses. `Access-Control-Allow-Origin: *` together with credentials is a mistake; list the exact origins you trust.", "**CORS** — не защита сервера: он сообщает браузерам, каким другим источникам можно *читать* ваши ответы. `Access-Control-Allow-Origin: *` вместе с учётными данными — ошибка; перечислите точные доверенные источники.", "**CORS** სერვერის დაცვა არ არის: ის ბრაუზერებს ეუბნება, რომელ სხვა წყაროებს შეუძლიათ თქვენი პასუხების *წაკითხვა*. `Access-Control-Allow-Origin: *` სერთიფიკატებთან ერთად შეცდომაა; ჩამოთვალეთ ზუსტი სანდო წყაროები."),
      ),
      H("Secrets and permissions", "Секреты и права", "საიდუმლოებები და უფლებები"),
      P(
        "Keys, passwords and tokens belong in environment variables or a secret manager, never in the repository: anything ever committed should be treated as leaked and rotated. Check **authorisation** on every request (“may this user edit *this* record?”), not just authentication, and give each service the least privilege it needs, for example a database user that cannot drop tables.",
        "Ключи, пароли и токены хранятся в переменных окружения или менеджере секретов, но никогда в репозитории: всё, что однажды попало в коммит, считайте утёкшим и меняйте. Проверяйте **авторизацию** в каждом запросе («может ли этот пользователь менять *эту* запись?»), а не только аутентификацию, и давайте каждому сервису минимум нужных прав — например, пользователя базы, который не может удалять таблицы.",
        "გასაღებები, პაროლები და ტოკენები გარემოს ცვლადებში ან საიდუმლოებების მენეჯერში ინახება და არასოდეს რეპოზიტორიაში: ყველაფერი, რაც ოდესმე კომიტში მოხვდა, გაჟონილად ჩათვალეთ და შეცვალეთ. ყოველ მოთხოვნაში შეამოწმეთ **ავტორიზაცია** („შეუძლია ამ მომხმარებელს *ამ* ჩანაწერის შეცვლა?“), და არა მხოლოდ ავთენტიფიკაცია, და ყოველ სერვისს საჭირო მინიმალური უფლებები მიეცით — მაგალითად, ბაზის მომხმარებელი, რომელსაც ცხრილების წაშლა არ შეუძლია.",
      ),
      WARN(
        "Common mistakes: trusting checks done only in the frontend, returning stack traces or SQL errors to users, using `GET` for actions, and reading `user_id` from the request body instead of from the authenticated session (anyone can then act as anyone).",
        "Частые ошибки: доверие проверкам только во фронтенде, отдача пользователю стектрейсов и ошибок SQL, `GET` для действий и чтение `user_id` из тела запроса вместо аутентифицированной сессии (тогда любой может действовать от чужого имени).",
        "ხშირი შეცდომები: მხოლოდ ფრონტენდში შემოწმებების ნდობა, მომხმარებლისთვის სტეკის კვალისა და SQL შეცდომების დაბრუნება, `GET` მოქმედებებისთვის და `user_id`-ის მოთხოვნის სხეულიდან წაკითხვა ავთენტიფიცირებული სესიის ნაცვლად (მაშინ ნებისმიერს შეუძლია სხვის სახელით მოქმედება).",
      ),
    ],
    exercises: [
      bug(
        "web-security-1",
        "intermediate",
        tr("This endpoint lets anyone read every student's grades with a crafted name. Click the vulnerable line.", "Этот эндпоинт позволяет любому прочитать оценки всех учеников, подставив особое имя. Нажмите на уязвимую строку.", "ეს ენდპოინტი ნებისმიერს აძლევს ყველა მოსწავლის ნიშნების წაკითხვის საშუალებას სპეციალური სახელით. დააწკაპუნეთ დაუცველ სტრიქონზე."),
        `@app.get("/grades")\ndef grades(name: str, db=Depends(get_db)):\n    query = f"SELECT subject, mark FROM grades WHERE student = '{name}'"\n    rows = db.execute(query).fetchall()\n    return [dict(r) for r in rows]`,
        3,
        [tr("Where does user input become part of the SQL text?", "Где пользовательский ввод становится частью текста SQL?", "სად ხდება მომხმარებლის შესავალი SQL ტექსტის ნაწილი?")],
        tr("The f-string pastes `name` into the SQL, so `x' OR '1'='1` returns all rows. Pass it as a parameter: `db.execute(text(\"... WHERE student = :name\"), {\"name\": name})`.", "f-строка вклеивает `name` в SQL, и `x' OR '1'='1` вернёт все строки. Передавайте его параметром: `db.execute(text(\"... WHERE student = :name\"), {\"name\": name})`.", "f-სტრიქონი `name`-ს SQL-ში ჩასვამს და `x' OR '1'='1` ყველა სტრიქონს დააბრუნებს. გადაეცით პარამეტრად: `db.execute(text(\"... WHERE student = :name\"), {\"name\": name})`."),
        { 4: tr("Executing a query is fine; the problem is the text it was given.", "Выполнять запрос — нормально; проблема в тексте, который ему передали.", "მოთხოვნის შესრულება ნორმალურია; პრობლემა მისთვის გადაცემულ ტექსტშია.") },
      ),
      mcq(
        "web-security-2",
        "intermediate",
        tr("A logged-in user visits an evil page that silently submits a form to `POST /transfer` on your bank site. Which measure stops it?", "Пользователь, вошедший в систему, открывает вредоносную страницу, которая незаметно отправляет форму на `POST /transfer` вашего банка. Что это остановит?", "სისტემაში შესული მომხმარებელი ხსნის მავნე გვერდს, რომელიც ფარულად აგზავნის ფორმას თქვენი ბანკის `POST /transfer`-ზე. რა შეაჩერებს ამას?"),
        [[tr("Session cookies with `SameSite=Lax` plus a CSRF token in the form", "Cookie сессии с `SameSite=Lax` и CSRF-токен в форме", "სესიის cookie `SameSite=Lax`-ით და CSRF-ტოკენი ფორმაში"), true], [tr("HTTPS", "HTTPS", "HTTPS"), false, tr("HTTPS protects data in transit; the forged request is also sent over HTTPS.", "HTTPS защищает данные в пути; поддельный запрос тоже идёт по HTTPS.", "HTTPS გზაში მონაცემებს იცავს; გაყალბებული მოთხოვნაც HTTPS-ით მიდის.")], [tr("A strict CORS policy", "Строгая политика CORS", "მკაცრი CORS პოლიტიკა"), false, tr("CORS limits reading responses, not sending simple form posts.", "CORS ограничивает чтение ответов, а не отправку простых форм.", "CORS პასუხების წაკითხვას ზღუდავს და არა მარტივი ფორმების გაგზავნას.")], [tr("Hashing the passwords", "Хеширование паролей", "პაროლების ჰეშირება")]],
        [tr("The browser attaches the victim's cookie automatically. What can stop that, or detect a request your site did not create?", "Браузер прикладывает cookie жертвы автоматически. Что может это остановить или распознать запрос, который создал не ваш сайт?", "ბრაუზერი მსხვერპლის cookie-ს ავტომატურად ურთავს. რას შეუძლია ამის შეჩერება ან იმ მოთხოვნის ამოცნობა, რომელიც თქვენმა საიტმა არ შექმნა?")],
        tr("`SameSite` keeps the cookie off cross-site posts, and a CSRF token proves the form came from your own page. This is CSRF; HTTPS, CORS and hashing solve different problems.", "`SameSite` не даёт прикладывать cookie к межсайтовым POST, а CSRF-токен доказывает, что форма пришла с вашей страницы. Это CSRF; HTTPS, CORS и хеширование решают другие задачи.", "`SameSite` cookie-ს საიტთაშორის POST-ებზე არ ამაგრებს, CSRF-ტოკენი კი ამტკიცებს, რომ ფორმა თქვენი გვერდიდან მოვიდა. ეს CSRF-ია; HTTPS, CORS და ჰეშირება სხვა ამოცანებს წყვეტს."),
      ),
      mcq(
        "web-security-3",
        "beginner",
        tr("You find an API key committed to a public repository last month, then deleted. What should you do?", "Вы нашли API-ключ, попавший в публичный репозиторий месяц назад и потом удалённый. Что делать?", "აღმოაჩინეთ API-გასაღები, რომელიც თვის წინ საჯარო რეპოზიტორიაში მოხვდა და შემდეგ წაიშალა. რა უნდა გააკეთოთ?"),
        [[tr("Revoke and replace the key, then move it to an environment variable", "Отозвать и заменить ключ, затем перенести его в переменную окружения", "გასაღების გაუქმება და შეცვლა, შემდეგ კი გარემოს ცვლადში გადატანა"), true], [tr("Nothing: it was deleted", "Ничего: его же удалили", "არაფერი: ხომ წაიშალა"), false, tr("It is still in the Git history and may already have been copied by bots that scan GitHub.", "Он остался в истории Git и, возможно, уже скопирован ботами, сканирующими GitHub.", "ის Git-ის ისტორიაში დარჩა და შესაძლოა უკვე დააკოპირეს ბოტებმა, რომლებიც GitHub-ს ასკანირებს.")], [tr("Make the repository private", "Сделать репозиторий приватным", "რეპოზიტორიის პირადად გადაქცევა")], [tr("Rewrite the Git history only", "Только переписать историю Git", "მხოლოდ Git-ის ისტორიის გადაწერა")]],
        [tr("Assume that anything once public has been seen.", "Считайте, что всё, что было публичным, уже кто-то видел.", "ჩათვალეთ, რომ ყველაფერი, რაც საჯარო იყო, უკვე ვიღაცამ ნახა.")],
        tr("A leaked secret must be rotated; hiding it afterwards does not un-leak it. Then keep secrets out of the code so it cannot happen again.", "Утёкший секрет нужно заменить: если спрятать его потом, утечка не отменится. Затем держите секреты вне кода, чтобы это не повторилось.", "გაჟონილი საიდუმლოება უნდა შეიცვალოს: შემდეგ დამალვა გაჟონვას არ აუქმებს. შემდეგ საიდუმლოებები კოდის გარეთ შეინახეთ, რომ ეს არ განმეორდეს."),
      ),
    ],
  },
  {
    id: "transactions",
    area: "engineering",
    title: tr("Indexes, transactions and concurrency", "Индексы, транзакции и конкурентность", "ინდექსები, ტრანზაქციები და კონკურენტულობა"),
    summary: tr("Making queries fast with the right index, keeping data consistent with transactions, and avoiding lost updates when many requests run at once.", "Как ускорить запросы правильным индексом, сохранить согласованность данных транзакциями и избежать потерянных обновлений, когда запросов много одновременно.", "როგორ დავაჩქაროთ მოთხოვნები სწორი ინდექსით, შევინარჩუნოთ მონაცემთა შეთანხმებულობა ტრანზაქციებით და ავიცილოთ დაკარგული განახლებები, როცა ბევრი მოთხოვნა ერთდროულად სრულდება."),
    prereqs: ["sql", "relational"],
    recommended: ["bst"],
    minutes: 18,
    body: [
      H("Indexes", "Индексы", "ინდექსები"),
      P(
        "An index is a sorted structure (usually a B-tree) that points to rows, like the index at the back of a book. With one, `WHERE email = ?` jumps to the row in O(log n); without one, the database reads the whole table. Indexes cost disk space and slow down every insert and update a little, so add them for the queries you actually run, and confirm with `EXPLAIN ANALYZE`.",
        "Индекс — упорядоченная структура (обычно B-дерево), указывающая на строки, как предметный указатель в конце книги. С ним `WHERE email = ?` находит строку за O(log n), без него база читает всю таблицу. Индексы занимают место и немного замедляют каждую вставку и обновление, поэтому создавайте их под реально выполняемые запросы и проверяйте через `EXPLAIN ANALYZE`.",
        "ინდექსი დალაგებული სტრუქტურაა (ჩვეულებრივ B-ხე), რომელიც სტრიქონებზე მიუთითებს, როგორც საძიებელი წიგნის ბოლოს. მისით `WHERE email = ?` სტრიქონს O(log n)-ში პოულობს, მის გარეშე კი ბაზა მთელ ცხრილს კითხულობს. ინდექსები ადგილს იკავებს და ყოველ ჩასმასა და განახლებას ოდნავ ანელებს, ამიტომ შექმენით ისინი რეალურად შესრულებადი მოთხოვნებისთვის და შეამოწმეთ `EXPLAIN ANALYZE`-ით.",
      ),
      CODE(`
CREATE INDEX idx_grades_student_date ON grades (student_id, created_at);

-- uses the index: leftmost column first
SELECT * FROM grades WHERE student_id = 42 ORDER BY created_at DESC;

-- cannot use it efficiently: skips the first column
SELECT * FROM grades WHERE created_at > '2026-09-01';
`, "sql"),
      P(
        "A composite index on `(a, b)` is sorted by `a`, then by `b` within each `a`, like a phone book sorted by surname, then first name. It helps queries that filter on `a`, or on `a` and `b`, but not on `b` alone.",
        "Составной индекс по `(a, b)` упорядочен по `a`, а внутри каждого `a` — по `b`, как телефонный справочник: по фамилии, потом по имени. Он помогает запросам с фильтром по `a` или по `a` и `b`, но не по одному `b`.",
        "შედგენილი ინდექსი `(a, b)`-ზე დალაგებულია `a`-ით, ყოველი `a`-ს შიგნით კი `b`-ით, როგორც სატელეფონო ცნობარი: გვარით, შემდეგ სახელით. ის ეხმარება მოთხოვნებს `a`-ით ან `a`-თი და `b`-თი ფილტრით, მაგრამ არა მხოლოდ `b`-თი.",
      ),
      H("Transactions", "Транзакции", "ტრანზაქციები"),
      P(
        "A transaction groups statements so that they all succeed or none do, and other users never see the half-done state. That is the **A** (atomicity) and **I** (isolation) of ACID; **C** (consistency) means constraints still hold, and **D** (durability) means a committed change survives a crash.",
        "Транзакция объединяет операторы так, что выполняются либо все, либо ни один, а другие пользователи никогда не видят промежуточного состояния. Это **A** (атомарность) и **I** (изолированность) в ACID; **C** (согласованность) означает, что ограничения соблюдаются, а **D** (долговечность) — что зафиксированное изменение переживёт сбой.",
        "ტრანზაქცია ოპერატორებს ისე აერთიანებს, რომ ან ყველა სრულდება, ან არცერთი, და სხვა მომხმარებლები შუალედურ მდგომარეობას ვერასოდეს ხედავენ. ეს არის ACID-ის **A** (ატომურობა) და **I** (იზოლირებულობა); **C** (შეთანხმებულობა) ნიშნავს, რომ შეზღუდვები დაცულია, **D** (მდგრადობა) კი — რომ დაფიქსირებული ცვლილება ავარიას გადაურჩება.",
      ),
      CODE(`
BEGIN;
UPDATE accounts SET balance = balance - 50 WHERE id = 1;
UPDATE accounts SET balance = balance + 50 WHERE id = 2;
COMMIT;      -- or ROLLBACK; if anything failed
`, "sql"),
      H("Lost updates", "Потерянные обновления", "დაკარგული განახლებები"),
      P(
        "Two requests read `stock = 1`, both decide there is one left, both write `stock = 0`, and two tickets are sold for one seat. Reading in the application and writing back later is the cause. Let the database do the check and the change in one statement (`UPDATE ... SET stock = stock - 1 WHERE id = ? AND stock > 0`, then check how many rows changed), or lock the row with `SELECT ... FOR UPDATE` inside a transaction.",
        "Два запроса читают `stock = 1`, оба решают, что место есть, оба пишут `stock = 0` — и на одно место продано два билета. Причина — чтение в приложении и запись позже. Пусть база сделает проверку и изменение одним оператором (`UPDATE ... SET stock = stock - 1 WHERE id = ? AND stock > 0`, затем проверьте число изменённых строк) или заблокируйте строку через `SELECT ... FOR UPDATE` внутри транзакции.",
        "ორი მოთხოვნა კითხულობს `stock = 1`-ს, ორივე წყვეტს, რომ ადგილი არის, ორივე წერს `stock = 0`-ს — და ერთ ადგილზე ორი ბილეთი იყიდება. მიზეზი აპლიკაციაში წაკითხვა და მოგვიანებით ჩაწერაა. ბაზას შეამოწმებინეთ და შეცვლევინეთ ერთი ოპერატორით (`UPDATE ... SET stock = stock - 1 WHERE id = ? AND stock > 0`, შემდეგ შეამოწმეთ შეცვლილი სტრიქონების რაოდენობა) ან ტრანზაქციის შიგნით სტრიქონი `SELECT ... FOR UPDATE`-ით დაბლოკეთ.",
      ),
      WARN(
        "Common mistakes: an index on every column (slow writes, little gain), forgetting the foreign-key columns you join on (they are not indexed automatically in PostgreSQL), long transactions that hold locks while calling external services, and read-then-write logic in Python for counters and stock.",
        "Частые ошибки: индекс на каждом столбце (медленная запись при малой пользе), забытые индексы на внешних ключах, по которым идёт соединение (в PostgreSQL они не создаются автоматически), долгие транзакции, держащие блокировки во время вызова внешних сервисов, и логика «прочитать, потом записать» в Python для счётчиков и остатков.",
        "ხშირი შეცდომები: ინდექსი ყველა სვეტზე (ნელი ჩაწერა მცირე სარგებლით), დავიწყებული ინდექსები გარე გასაღებებზე, რომლებითაც შეერთება ხდება (PostgreSQL-ში ისინი ავტომატურად არ იქმნება), გრძელი ტრანზაქციები, რომლებიც გარე სერვისების გამოძახებისას ბლოკირებებს იჭერს, და ლოგიკა „წაიკითხე, შემდეგ ჩაწერე“ Python-ში მთვლელებისა და ნაშთებისთვის.",
      ),
    ],
    exercises: [
      mcq(
        "transactions-1",
        "intermediate",
        tr("There is an index on `(school_id, last_name)`. Which query can use it best?", "Есть индекс по `(school_id, last_name)`. Какой запрос использует его лучше всего?", "არის ინდექსი `(school_id, last_name)`-ზე. რომელი მოთხოვნა გამოიყენებს მას საუკეთესოდ?"),
        [["WHERE school_id = 7 AND last_name = 'Beridze'", true], ["WHERE last_name = 'Beridze'", false, tr("The index is sorted by school first; without a school, matching names are scattered across it.", "Индекс упорядочен сначала по школе; без школы нужные фамилии разбросаны по всему индексу.", "ინდექსი ჯერ სკოლით არის დალაგებული; სკოლის გარეშე საჭირო გვარები მთელ ინდექსშია მიმოფანტული.")], ["WHERE first_name = 'Nino'"], ["WHERE lower(last_name) = 'beridze'", false, tr("Wrapping the column in a function hides it from a plain index.", "Функция вокруг столбца скрывает его от обычного индекса.", "სვეტის ფუნქციაში მოქცევა მას ჩვეულებრივი ინდექსისგან მალავს.")]],
        [tr("Think of a phone book sorted by surname, then by first name.", "Вспомните телефонный справочник, упорядоченный по фамилии, затем по имени.", "გაიხსენეთ სატელეფონო ცნობარი, დალაგებული გვარით, შემდეგ სახელით.")],
        tr("A composite index serves filters that start from its leftmost column. Filtering on both columns uses it fully.", "Составной индекс работает для фильтров, начинающихся с его самого левого столбца. Фильтр по обоим столбцам использует его полностью.", "შედგენილი ინდექსი მუშაობს ფილტრებისთვის, რომლებიც მისი ყველაზე მარცხენა სვეტიდან იწყება. ორივე სვეტით ფილტრი მას სრულად იყენებს."),
      ),
      mcq(
        "transactions-2",
        "advanced",
        tr("Which way of selling the last ticket is safe when two requests arrive at the same moment?", "Какой способ продать последний билет безопасен, если два запроса приходят одновременно?", "ბოლო ბილეთის გაყიდვის რომელი გზაა უსაფრთხო, როცა ორი მოთხოვნა ერთდროულად მოდის?"),
        [[tr("`UPDATE events SET seats = seats - 1 WHERE id = 5 AND seats > 0`, then sell only if one row changed", "`UPDATE events SET seats = seats - 1 WHERE id = 5 AND seats > 0`, затем продавать, только если изменилась одна строка", "`UPDATE events SET seats = seats - 1 WHERE id = 5 AND seats > 0`, შემდეგ გაყიდვა მხოლოდ თუ ერთი სტრიქონი შეიცვალა"), true], [tr("Read `seats` in Python, check `> 0`, then write `seats - 1`", "Прочитать `seats` в Python, проверить `> 0`, затем записать `seats - 1`", "`seats`-ის Python-ში წაკითხვა, `> 0`-ის შემოწმება, შემდეგ `seats - 1`-ის ჩაწერა"), false, tr("Both requests can read 1 before either writes: a lost update.", "Оба запроса могут прочитать 1 до того, как кто-то запишет: потерянное обновление.", "ორივე მოთხოვნამ შეიძლება წაიკითხოს 1, სანამ რომელიმე ჩაწერს: დაკარგული განახლება.")], [tr("Add an index on `seats`", "Добавить индекс на `seats`", "`seats`-ზე ინდექსის დამატება"), false, tr("Indexes make lookups faster; they do not coordinate writers.", "Индексы ускоряют поиск, но не согласуют параллельные записи.", "ინდექსები ძებნას აჩქარებს, მაგრამ პარალელურ ჩაწერებს არ ათანხმებს.")], [tr("Retry the request if the user complains", "Повторить запрос, если пользователь пожалуется", "მოთხოვნის გამეორება, თუ მომხმარებელი იჩივლებს")]],
        [tr("Where should the check and the change happen so nothing can slip in between?", "Где должны происходить проверка и изменение, чтобы между ними ничего не вклинилось?", "სად უნდა მოხდეს შემოწმება და ცვლილება, რომ მათ შორის არაფერი ჩაიჭედოს?")],
        tr("A single `UPDATE` with the condition is atomic: the database locks the row, and the second request sees `seats = 0` and changes nothing.", "Один `UPDATE` с условием атомарен: база блокирует строку, и второй запрос увидит `seats = 0` и ничего не изменит.", "ერთი `UPDATE` პირობით ატომურია: ბაზა სტრიქონს ბლოკავს და მეორე მოთხოვნა დაინახავს `seats = 0`-ს და არაფერს შეცვლის."),
      ),
      order(
        "transactions-3",
        "beginner",
        tr("Order the steps of moving a pupil from one class to another safely.", "Расставьте по порядку шаги безопасного перевода ученика из одного класса в другой.", "დაალაგეთ მოსწავლის ერთი კლასიდან მეორეში უსაფრთხო გადაყვანის ნაბიჯები."),
        [tr("`BEGIN` a transaction", "Начать транзакцию: `BEGIN`", "ტრანზაქციის დაწყება: `BEGIN`"), tr("Remove the pupil from the old class", "Убрать ученика из старого класса", "მოსწავლის ძველი კლასიდან ამოღება"), tr("Add the pupil to the new class", "Добавить ученика в новый класс", "მოსწავლის ახალ კლასში დამატება"), tr("`COMMIT` if both worked, otherwise `ROLLBACK`", "`COMMIT`, если оба шага удались, иначе `ROLLBACK`", "`COMMIT`, თუ ორივე ნაბიჯი შესრულდა, თორემ `ROLLBACK`")],
        [tr("Nothing should be visible to others until both changes are done.", "Ничего не должно быть видно другим, пока оба изменения не выполнены.", "არაფერი არ უნდა ჩანდეს სხვებისთვის, სანამ ორივე ცვლილება არ შესრულდება.")],
        tr("Wrapping both changes in one transaction means a crash in the middle cannot leave the pupil in no class or in two.", "Если оба изменения в одной транзакции, сбой посередине не оставит ученика ни в одном классе или сразу в двух.", "თუ ორივე ცვლილება ერთ ტრანზაქციაშია, შუაში ავარია მოსწავლეს ვერც უკლასოდ დატოვებს და ვერც ორ კლასში."),
      ),
    ],
  },
  {
    id: "caching",
    area: "engineering",
    title: tr("Caching", "Кэширование", "ქეშირება"),
    summary: tr("Keeping copies of expensive results close to where they are needed: browser and HTTP caching, application caches, expiry and invalidation.", "Хранение копий дорогих результатов поближе к месту использования: кэш браузера и HTTP, кэш приложения, срок жизни и инвалидация.", "ძვირი შედეგების ასლების გამოყენების ადგილთან ახლოს შენახვა: ბრაუზერისა და HTTP ქეში, აპლიკაციის ქეში, სიცოცხლის ვადა და ინვალიდაცია."),
    prereqs: ["http", "databases"],
    recommended: ["redis", "hash-tables"],
    minutes: 16,
    body: [
      P(
        "A cache stores the result of slow work (a database query, a call to another service, a rendered page) so the next request can reuse it. It can save most of the load on a busy system. The price is that a copy can be **stale**: out of date compared with the source. Every caching decision is about how stale is acceptable.",
        "Кэш хранит результат медленной работы (запроса к базе, вызова другого сервиса, отрисованной страницы), чтобы следующий запрос использовал его повторно. На нагруженной системе это снимает большую часть нагрузки. Цена — копия может быть **устаревшей** по сравнению с источником. Каждое решение о кэшировании — о том, какая степень устаревания допустима.",
        "ქეში ინახავს ნელი სამუშაოს შედეგს (ბაზის მოთხოვნას, სხვა სერვისის გამოძახებას, დახატულ გვერდს), რომ შემდეგმა მოთხოვნამ ის ხელახლა გამოიყენოს. დატვირთულ სისტემაზე ეს დატვირთვის უმეტეს ნაწილს ხსნის. ფასი ისაა, რომ ასლი შეიძლება **მოძველებული** იყოს წყაროსთან შედარებით. ქეშირების ყოველი გადაწყვეტილება ეხება იმას, მოძველების რა ხარისხია დასაშვები.",
      ),
      H("Where caches live", "Где живут кэши", "სად ცხოვრობს ქეშები"),
      UL(
        tr("**Browser and CDN**, controlled by HTTP headers: `Cache-Control: max-age=31536000, immutable` for files with a hash in their name, `no-cache` (store, but check with the server each time) for HTML, `private` or `no-store` for personal data.", "**Браузер и CDN** управляются HTTP-заголовками: `Cache-Control: max-age=31536000, immutable` для файлов с хешем в имени, `no-cache` (хранить, но каждый раз сверяться с сервером) для HTML, `private` или `no-store` для личных данных.", "**ბრაუზერი და CDN** HTTP სათაურებით იმართება: `Cache-Control: max-age=31536000, immutable` ფაილებისთვის, რომელთა სახელშიც ჰეშია, `no-cache` (შენახვა, მაგრამ ყოველ ჯერზე სერვერთან შემოწმება) HTML-ისთვის, `private` ან `no-store` პირადი მონაცემებისთვის."),
        tr("**Validation**: the server sends an `ETag`; the browser later asks with `If-None-Match`, and an unchanged resource returns a tiny `304 Not Modified`.", "**Проверка актуальности**: сервер отдаёт `ETag`; позже браузер спрашивает с `If-None-Match`, и для неизменённого ресурса приходит крошечный `304 Not Modified`.", "**აქტუალობის შემოწმება**: სერვერი `ETag`-ს აგზავნის; მოგვიანებით ბრაუზერი `If-None-Match`-ით ეკითხება და შეუცვლელი რესურსისთვის მოდის პაწაწინა `304 Not Modified`."),
        tr("**Application cache**, such as Redis or an in-process dictionary, for query results and computed data shared by many users.", "**Кэш приложения**, например Redis или словарь в процессе, — для результатов запросов и вычисленных данных, общих для многих пользователей.", "**აპლიკაციის ქეში**, მაგალითად Redis ან პროცესის შიგნით ლექსიკონი, — მოთხოვნების შედეგებისა და გამოთვლილი მონაცემებისთვის, რომლებიც ბევრი მომხმარებლისთვის საერთოა."),
      ),
      H("Cache-aside", "Cache-aside", "Cache-aside"),
      CODE(`
def get_timetable(school_id):
    key = f"timetable:{school_id}"
    cached = redis.get(key)
    if cached is not None:
        return json.loads(cached)                 # hit
    data = load_timetable_from_db(school_id)      # miss: do the slow work
    redis.set(key, json.dumps(data), ex=300)      # keep for 5 minutes
    return data

def update_timetable(school_id, changes):
    save_to_db(school_id, changes)
    redis.delete(f"timetable:{school_id}")        # invalidate after writing
`),
      P(
        "Each entry gets a **time to live** (TTL), a hard limit on staleness. When the data changes, delete the cached copy after the database write succeeds, so the next read reloads it. When a popular key expires, hundreds of requests may miss at once and all hit the database (a **cache stampede**); add jitter to TTLs or let only one request rebuild the value.",
        "Каждой записи задаётся **время жизни** (TTL) — жёсткий предел устаревания. Когда данные меняются, удалите копию из кэша после успешной записи в базу, чтобы следующее чтение загрузило свежие данные. Когда истекает популярный ключ, сотни запросов могут одновременно не найти его и обрушиться на базу (**cache stampede**); добавляйте к TTL случайный разброс или позволяйте пересчитывать значение только одному запросу.",
        "ყოველ ჩანაწერს ენიჭება **სიცოცხლის ხანგრძლივობა** (TTL) — მოძველების მკაცრი ზღვარი. როცა მონაცემები იცვლება, ბაზაში წარმატებული ჩაწერის შემდეგ ქეშიდან ასლი წაშალეთ, რომ შემდეგმა წაკითხვამ ახალი ჩატვირთოს. როცა პოპულარული გასაღების ვადა იწურება, ასობით მოთხოვნამ შეიძლება ერთდროულად ვერ იპოვოს ის და ბაზას დაეცეს (**cache stampede**); TTL-ს შემთხვევითი გაბნევა დაუმატეთ ან მნიშვნელობის თავიდან გამოთვლა მხოლოდ ერთ მოთხოვნას მიანდეთ.",
      ),
      TIP(
        "Cache what is read often, changes rarely and is expensive to produce. Measure the hit rate: a cache that is rarely hit only adds complexity.",
        "Кэшируйте то, что часто читается, редко меняется и дорого вычисляется. Измеряйте долю попаданий: кэш, в который редко попадают, только добавляет сложности.",
        "დაქეშეთ ის, რაც ხშირად იკითხება, იშვიათად იცვლება და ძვირად გამოითვლება. გაზომეთ მოხვედრების წილი: ქეში, რომელშიც იშვიათად ხვდებიან, მხოლოდ სირთულეს მატებს.",
      ),
      WARN(
        "Common mistakes: caching personal data under a shared key (one user sees another's page), forgetting to invalidate after updates, caching errors as if they were results, and adding a cache before measuring whether the slow part is where you think it is.",
        "Частые ошибки: кэширование личных данных под общим ключом (один пользователь видит страницу другого), забытая инвалидация после обновлений, кэширование ошибок как результатов и добавление кэша до того, как вы измерили, где на самом деле медленно.",
        "ხშირი შეცდომები: პირადი მონაცემების საერთო გასაღებით დაქეშვა (ერთი მომხმარებელი მეორის გვერდს ხედავს), განახლებების შემდეგ დავიწყებული ინვალიდაცია, შეცდომების შედეგებივით დაქეშვა და ქეშის დამატება მანამ, სანამ გაზომავდით, სად არის რეალურად ნელა.",
      ),
    ],
    exercises: [
      mcq(
        "caching-1",
        "intermediate",
        tr("Your build produces `app.3f9a1c.js`; the hash changes whenever the file changes. Which header fits?", "Сборка создаёт `app.3f9a1c.js`; хеш меняется при каждом изменении файла. Какой заголовок подходит?", "აწყობა ქმნის `app.3f9a1c.js`-ს; ჰეში ფაილის ყოველ ცვლილებაზე იცვლება. რომელი სათაური ერგება?"),
        [["Cache-Control: max-age=31536000, immutable", true], ["Cache-Control: no-store", false, tr("That forces a full download on every visit for a file that never changes.", "Это заставит скачивать при каждом визите файл, который никогда не меняется.", "ეს ყოველ ვიზიტზე აიძულებს ფაილის ჩამოტვირთვას, რომელიც არასოდეს იცვლება.")], ["Cache-Control: max-age=60"], ["Cache-Control: private, no-cache"]],
        [tr("Can the content behind this exact URL ever change?", "Может ли содержимое по этому точному адресу когда-нибудь измениться?", "შეიძლება ოდესმე შეიცვალოს შინაარსი ამ ზუსტ მისამართზე?")],
        tr("A new version gets a new name, so this URL's content is fixed forever and can be cached for a year. The HTML that references it should use `no-cache` so users pick up new file names.", "Новая версия получает новое имя, поэтому содержимое по этому адресу неизменно и его можно кэшировать на год. HTML, который на него ссылается, должен идти с `no-cache`, чтобы пользователи получали новые имена файлов.", "ახალი ვერსია ახალ სახელს იღებს, ამიტომ ამ მისამართის შინაარსი სამუდამოდ ფიქსირებულია და მისი ერთი წლით დაქეშვა შეიძლება. HTML, რომელიც მას მიმართავს, `no-cache`-ით უნდა მიდიოდეს, რომ მომხმარებლებმა ფაილების ახალი სახელები მიიღონ."),
      ),
      order(
        "caching-2",
        "beginner",
        tr("Order what a cache-aside read does.", "Расставьте по порядку действия чтения по схеме cache-aside.", "დაალაგეთ cache-aside სქემით წაკითხვის მოქმედებები."),
        [tr("Look up the key in the cache", "Найти ключ в кэше", "გასაღების ქეშში ძებნა"), tr("If found, return the cached value", "Если найден — вернуть значение из кэша", "თუ იპოვა — ქეშიდან მნიშვნელობის დაბრუნება"), tr("Otherwise load the data from the database", "Иначе загрузить данные из базы", "თორემ მონაცემების ბაზიდან ჩატვირთვა"), tr("Store it in the cache with a TTL and return it", "Сохранить в кэш с TTL и вернуть", "ქეშში TTL-ით შენახვა და დაბრუნება")],
        [tr("The slow source is only touched on a miss.", "К медленному источнику обращаются только при промахе.", "ნელ წყაროს მხოლოდ აცილებისას მიმართავენ.")],
        tr("The application, not the cache, decides when to load and store. The TTL bounds staleness even if an invalidation is missed.", "Решает, когда загружать и сохранять, приложение, а не кэш. TTL ограничивает устаревание, даже если инвалидацию пропустили.", "იმას, როდის ჩატვირთოს და შეინახოს, აპლიკაცია წყვეტს და არა ქეში. TTL მოძველებას ზღუდავს მაშინაც, თუ ინვალიდაცია გამოტოვეს."),
      ),
      bug(
        "caching-3",
        "advanced",
        tr("After this ran in production, some users saw other users' dashboards. Click the line that causes it.", "После выкладки некоторые пользователи увидели чужие панели. Нажмите на строку-причину.", "გაშვების შემდეგ ზოგმა მომხმარებელმა სხვისი პანელი დაინახა. დააწკაპუნეთ მიზეზ სტრიქონზე."),
        `def dashboard(user):\n    key = "dashboard"\n    cached = cache.get(key)\n    if cached:\n        return cached\n    page = render_dashboard(user)\n    cache.set(key, page, ex=60)\n    return page`,
        2,
        [tr("Is the cached page the same for every user?", "Одинакова ли закэшированная страница для всех пользователей?", "ერთნაირია დაქეშილი გვერდი ყველა მომხმარებლისთვის?")],
        tr("The key ignores who the user is, so the first user's page is served to everyone for a minute. Personal data needs the user in the key: `f\"dashboard:{user.id}\"`.", "Ключ не учитывает пользователя, поэтому страница первого пользователя минуту отдаётся всем. Личным данным нужен пользователь в ключе: `f\"dashboard:{user.id}\"`.", "გასაღები მომხმარებელს არ ითვალისწინებს, ამიტომ პირველი მომხმარებლის გვერდი ერთი წუთის განმავლობაში ყველას მიეწოდება. პირად მონაცემებს გასაღებში მომხმარებელი სჭირდება: `f\"dashboard:{user.id}\"`."),
        { 7: tr("Storing with a TTL is right; the key it is stored under is the problem.", "Сохранение с TTL верно; проблема в ключе, под которым сохраняется.", "TTL-ით შენახვა სწორია; პრობლემა გასაღებშია, რომლითაც ინახება.") },
      ),
    ],
  },
  {
    id: "background-jobs",
    area: "engineering",
    title: tr("Background jobs and queues", "Фоновые задачи и очереди", "ფონური ამოცანები და რიგები"),
    summary: tr("Moving slow or unreliable work out of the request: queues and workers, retries with backoff, and idempotent jobs that are safe to run twice.", "Как вынести медленную или ненадёжную работу из запроса: очереди и воркеры, повторы с нарастающей задержкой и идемпотентные задачи, которые безопасно выполнить дважды.", "როგორ გავიტანოთ ნელი ან არასაიმედო სამუშაო მოთხოვნიდან: რიგები და ვორკერები, გამეორებები მზარდი დაყოვნებით და იდემპოტენტური ამოცანები, რომელთა ორჯერ შესრულება უსაფრთხოა."),
    prereqs: ["apis", "databases"],
    recommended: ["queues", "errors"],
    minutes: 16,
    body: [
      P(
        "Some work should not happen while the user waits: sending emails, generating a PDF report, resizing photos, calling a slow external API. The request handler instead puts a **job** on a **queue** (Redis, RabbitMQ, a database table) and answers at once, often with `202 Accepted`. Separate **worker** processes take jobs from the queue and run them.",
        "Некоторую работу не стоит делать, пока пользователь ждёт: отправку писем, создание PDF-отчёта, обработку фотографий, вызов медленного внешнего API. Вместо этого обработчик запроса кладёт **задачу** в **очередь** (Redis, RabbitMQ, таблицу базы) и сразу отвечает, часто кодом `202 Accepted`. Отдельные процессы-**воркеры** берут задачи из очереди и выполняют их.",
        "ზოგიერთი სამუშაო არ უნდა სრულდებოდეს, სანამ მომხმარებელი ელოდება: წერილების გაგზავნა, PDF-ანგარიშის შექმნა, ფოტოების დამუშავება, ნელი გარე API-ის გამოძახება. სამაგიეროდ მოთხოვნის დამმუშავებელი **ამოცანას** **რიგში** დებს (Redis, RabbitMQ, ბაზის ცხრილი) და მაშინვე პასუხობს, ხშირად `202 Accepted`-ით. ცალკე **ვორკერი** პროცესები ამოცანებს რიგიდან იღებს და ასრულებს.",
      ),
      CODE(`
@app.post("/reports", status_code=202)
def request_report(params: ReportParams, user=Depends(current_user)):
    job_id = queue.enqueue("build_report", user_id=user.id, params=params.model_dump())
    return {"job_id": job_id, "status": "queued"}     # the client polls /reports/{job_id}

# worker.py, a separate process
def build_report(user_id, params):
    pdf = render_pdf(load_grades(user_id, params))
    storage.save(f"reports/{user_id}/{params['term']}.pdf", pdf)
`),
      H("Failures and retries", "Сбои и повторы", "ჩავარდნები და გამეორებები"),
      P(
        "Workers crash and external services time out, so jobs are retried. Wait longer after each failure (**exponential backoff**: 1 s, 2 s, 4 s, 8 s… up to a cap) so a struggling service gets room to recover, and add a little randomness (**jitter**) so thousands of jobs do not retry at the same instant. After a maximum number of attempts, move the job to a **dead-letter queue** for a person to look at.",
        "Воркеры падают, внешние сервисы не отвечают, поэтому задачи повторяют. После каждого сбоя ждите дольше (**экспоненциальная задержка**: 1 с, 2 с, 4 с, 8 с… до предела), чтобы перегруженный сервис успел восстановиться, и добавляйте немного случайности (**джиттер**), чтобы тысячи задач не повторялись в одну и ту же секунду. После максимального числа попыток переносите задачу в **очередь недоставленных** (dead-letter), чтобы её разобрал человек.",
        "ვორკერები ვარდება, გარე სერვისები არ პასუხობს, ამიტომ ამოცანები მეორდება. ყოველი ჩავარდნის შემდეგ უფრო დიდხანს დაელოდეთ (**ექსპონენციალური დაყოვნება**: 1 წმ, 2 წმ, 4 წმ, 8 წმ… ზღვრამდე), რომ გადატვირთულმა სერვისმა აღდგენა მოასწროს, და დაამატეთ ცოტა შემთხვევითობა (**ჯიტერი**), რომ ათასობით ამოცანა ერთსა და იმავე წამში არ გამეორდეს. მაქსიმალური მცდელობების შემდეგ ამოცანა **ჩაუბარებელთა რიგში** (dead-letter) გადაიტანეთ, რომ ადამიანმა გაარჩიოს.",
      ),
      H("Idempotency", "Идемпотентность", "იდემპოტენტურობა"),
      P(
        "Most queues deliver **at least once**: if a worker finishes the work but crashes before confirming it, the job runs again. So jobs must be **idempotent**: running one twice has the same effect as running it once. Use a unique job or request id and record that it was done (“send email for invitation 812” checks a `sent_at` column first), or design the write so repeating it changes nothing.",
        "Большинство очередей доставляют задачу **как минимум один раз**: если воркер закончил работу, но упал до подтверждения, задача выполнится снова. Поэтому задачи должны быть **идемпотентными**: двойной запуск даёт тот же эффект, что и одиночный. Используйте уникальный id задачи или запроса и записывайте факт выполнения («отправить письмо по приглашению 812» сначала проверяет столбец `sent_at`) или стройте запись так, чтобы повтор ничего не менял.",
        "რიგების უმეტესობა ამოცანას **მინიმუმ ერთხელ** აწვდის: თუ ვორკერმა სამუშაო დაასრულა, მაგრამ დადასტურებამდე ჩავარდა, ამოცანა თავიდან შესრულდება. ამიტომ ამოცანები **იდემპოტენტური** უნდა იყოს: ორჯერ გაშვება იგივე ეფექტს იძლევა, რასაც ერთხელ. გამოიყენეთ ამოცანის ან მოთხოვნის უნიკალური id და ჩაწერეთ შესრულების ფაქტი („მოსაწვევი 812-ის წერილის გაგზავნა“ ჯერ `sent_at` სვეტს ამოწმებს) ან ჩაწერა ისე ააგეთ, რომ გამეორებამ არაფერი შეცვალოს.",
      ),
      WARN(
        "Common mistakes: passing whole objects to the queue instead of ids (the job then works on stale data), retrying forever without a limit, retrying errors that will never succeed (a 400 Bad Request), and non-idempotent jobs that charge a card or send an email twice.",
        "Частые ошибки: передача в очередь целых объектов вместо id (задача потом работает с устаревшими данными), бесконечные повторы без предела, повторы ошибок, которые никогда не пройдут (400 Bad Request), и неидемпотентные задачи, которые дважды списывают деньги или отправляют письмо.",
        "ხშირი შეცდომები: რიგში მთელი ობიექტების გადაცემა id-ების ნაცვლად (ამოცანა შემდეგ მოძველებულ მონაცემებთან მუშაობს), უსასრულო გამეორებები ზღვრის გარეშე, იმ შეცდომების გამეორება, რომლებიც არასოდეს გაივლის (400 Bad Request), და არაიდემპოტენტური ამოცანები, რომლებიც ფულს ან წერილს ორჯერ აგზავნის.",
      ),
    ],
    exercises: [
      write(
        "background-jobs-1",
        "intermediate",
        tr("Write `backoff_delays(base, attempts, cap)` returning the wait before each retry: `base`, doubled each time, never above `cap`. `backoff_delays(1, 5, 10)` → `[1, 2, 4, 8, 10]`.", "Напишите `backoff_delays(base, attempts, cap)`, возвращающую паузы перед каждым повтором: `base`, удваиваемая каждый раз, но не больше `cap`. `backoff_delays(1, 5, 10)` → `[1, 2, 4, 8, 10]`.", "დაწერეთ `backoff_delays(base, attempts, cap)`, რომელიც აბრუნებს პაუზებს ყოველი გამეორების წინ: `base`, ყოველ ჯერზე გაორმაგებული, მაგრამ არა `cap`-ზე მეტი. `backoff_delays(1, 5, 10)` → `[1, 2, 4, 8, 10]`."),
        {
          fn: "backoff_delays",
          starter: `def backoff_delays(base, attempts, cap):\n    return [base] * attempts`,
          tests: [["1, 5, 10", "[1, 2, 4, 8, 10]"], ["2, 3, 100", "[2, 4, 8]"], ["5, 0, 60", "[]"], ["30, 4, 60", "[30, 60, 60, 60]"]],
          solution: `def backoff_delays(base, attempts, cap):\n    delays = []\n    delay = base\n    for _ in range(attempts):\n        delays.append(min(delay, cap))\n        delay *= 2\n    return delays`,
        },
        [tr("Keep a current delay, double it after each attempt, and record `min(delay, cap)`.", "Храните текущую паузу, удваивайте её после каждой попытки и записывайте `min(delay, cap)`.", "შეინახეთ მიმდინარე პაუზა, გააორმაგეთ ყოველი მცდელობის შემდეგ და ჩაწერეთ `min(delay, cap)`.")],
        tr("Doubling grows fast, so the cap keeps the longest wait reasonable. Real systems also add random jitter to each delay.", "Удвоение растёт быстро, поэтому предел держит самую долгую паузу разумной. Реальные системы ещё добавляют к каждой паузе случайный разброс.", "გაორმაგება სწრაფად იზრდება, ამიტომ ზღვარი უგრძეს პაუზას გონივრულს ინარჩუნებს. რეალური სისტემები ყოველ პაუზას შემთხვევით გაბნევასაც უმატებს."),
      ),
      mcq(
        "background-jobs-2",
        "intermediate",
        tr("A worker sends a “welcome” email, then crashes before acknowledging the job. The queue delivers it again. How do you avoid a second email?", "Воркер отправляет приветственное письмо и падает до подтверждения задачи. Очередь доставляет её снова. Как избежать второго письма?", "ვორკერი მისასალმებელ წერილს აგზავნის და ამოცანის დადასტურებამდე ვარდება. რიგი მას ხელახლა აწვდის. როგორ ავიცილოთ მეორე წერილი?"),
        [[tr("Record that the email for this user was sent, and check it before sending", "Записывать, что письмо этому пользователю отправлено, и проверять это перед отправкой", "ჩაწერა, რომ ამ მომხმარებლისთვის წერილი გაიგზავნა, და გაგზავნამდე ამის შემოწმება"), true], [tr("Disable retries", "Отключить повторы", "გამეორებების გამორთვა"), false, tr("Then a crash before sending would mean the email is never sent.", "Тогда сбой до отправки означал бы, что письмо не уйдёт никогда.", "მაშინ გაგზავნამდე ჩავარდნა ნიშნავდა, რომ წერილი არასოდეს გაიგზავნება.")], [tr("Run only one worker", "Запускать только один воркер", "მხოლოდ ერთი ვორკერის გაშვება"), false, tr("One worker can still crash and receive the same job again.", "Один воркер тоже может упасть и получить ту же задачу снова.", "ერთი ვორკერიც შეიძლება ჩავარდეს და იგივე ამოცანა ხელახლა მიიღოს.")], [tr("Send the email inside a database transaction", "Отправлять письмо внутри транзакции базы", "წერილის ბაზის ტრანზაქციის შიგნით გაგზავნა")]],
        [tr("Delivery is at-least-once; what makes a second run harmless?", "Доставка «как минимум один раз»; что делает второй запуск безвредным?", "მიწოდება „მინიმუმ ერთხელ“-ია; რა ხდის მეორე გაშვებას უვნებელს?")],
        tr("Make the job idempotent: a recorded `welcome_sent_at` (or the job id in a processed table) turns the repeat into a no-op. A transaction cannot undo an email that has already left.", "Сделайте задачу идемпотентной: записанный `welcome_sent_at` (или id задачи в таблице обработанных) превращает повтор в пустую операцию. Транзакция не отменит уже отправленное письмо.", "ამოცანა იდემპოტენტური გახადეთ: ჩაწერილი `welcome_sent_at` (ან ამოცანის id დამუშავებულთა ცხრილში) გამეორებას ცარიელ ოპერაციად აქცევს. ტრანზაქცია უკვე გაგზავნილ წერილს ვერ გააუქმებს."),
      ),
      fill(
        "background-jobs-3",
        "beginner",
        tr("The endpoint has queued the job but not finished it. Fill in the fitting HTTP status code.", "Эндпоинт поставил задачу в очередь, но ещё не выполнил её. Впишите подходящий код состояния HTTP.", "ენდპოინტმა ამოცანა რიგში ჩააყენა, მაგრამ ჯერ არ შეასრულა. ჩაწერეთ შესაფერისი HTTP სტატუსის კოდი."),
        `@app.post("/reports", status_code=____)`,
        ["202"],
        [tr("It means “accepted for processing, not done yet”.", "Он означает «принято к обработке, ещё не выполнено».", "ის ნიშნავს „მიღებულია დასამუშავებლად, ჯერ არ შესრულებულა“.")],
        tr("`202 Accepted` tells the client the work will happen later; return a job id so it can check the status. `201 Created` would claim the report already exists.", "`202 Accepted` сообщает клиенту, что работа будет выполнена позже; верните id задачи, чтобы он мог проверить статус. `201 Created` означал бы, что отчёт уже существует.", "`202 Accepted` კლიენტს ეუბნება, რომ სამუშაო მოგვიანებით შესრულდება; დააბრუნეთ ამოცანის id, რომ სტატუსი შეამოწმოს. `201 Created` ნიშნავდა, რომ ანგარიში უკვე არსებობს."),
      ),
    ],
  },
];
