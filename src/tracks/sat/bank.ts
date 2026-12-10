import type { Domain, L, Question, SkillId } from "./types";

/**
 * The question bank: 40 original SAT-style questions, 10 per domain.
 * Written for this site; none is copied from a published test.
 * Maths lives in $…$ and is the same in every language (Russian and Georgian use a decimal comma, `{,}`).
 */
const l = (en: string, ru: string, ka: string): L => ({ en, ru, ka });

export const BANK: Question[] = [
  /* ───────────────────────── Algebra ───────────────────────── */
  {
    id: "a1",
    domain: "algebra",
    skill: "linear-eq",
    difficulty: 1,
    type: "grid",
    answer: 11,
    stem: l(
      "If $4(x - 3) = 2x + 10$, what is the value of $x$?",
      "Если $4(x - 3) = 2x + 10$, чему равно $x$?",
      "თუ $4(x - 3) = 2x + 10$, რისი ტოლია $x$?",
    ),
    steps: [
      l(
        "Distribute the 4: $4x - 12 = 2x + 10$.",
        "Раскройте скобки: $4x - 12 = 2x + 10$.",
        "გახსენით ფრჩხილები: $4x - 12 = 2x + 10$.",
      ),
      l(
        "Collect the $x$-terms on one side: $2x = 22$.",
        "Соберите слагаемые с $x$ в одной части: $2x = 22$.",
        "$x$-ის შემცველი წევრები ერთ მხარეს გადაიტანეთ: $2x = 22$.",
      ),
      l("Divide by 2: $x = 11$.", "Разделите на 2: $x = 11$.", "გაყავით 2-ზე: $x = 11$."),
    ],
  },
  {
    id: "a2",
    domain: "algebra",
    skill: "linear-eq",
    difficulty: 2,
    type: "mc",
    choices: ["8", "14", "18", "22"],
    answer: 1,
    stem: l(
      "If $\\frac{2x}{3} - 5 = 7$, what is the value of $x - 4$?",
      "Если $\\frac{2x}{3} - 5 = 7$, чему равно $x - 4$?",
      "თუ $\\frac{2x}{3} - 5 = 7$, რისი ტოლია $x - 4$?",
    ),
    steps: [
      l(
        "Add 5 to both sides: $\\frac{2x}{3} = 12$.",
        "Прибавьте 5 к обеим частям: $\\frac{2x}{3} = 12$.",
        "ორივე მხარეს დაუმატეთ 5: $\\frac{2x}{3} = 12$.",
      ),
      l(
        "Multiply by $\\frac{3}{2}$: $x = 18$.",
        "Умножьте на $\\frac{3}{2}$: $x = 18$.",
        "გაამრავლეთ $\\frac{3}{2}$-ზე: $x = 18$.",
      ),
      l(
        "The question asks for $x - 4$, so the answer is $14$, not $18$.",
        "Спрашивают $x - 4$, поэтому ответ $14$, а не $18$.",
        "კითხვაა $x - 4$, ამიტომ პასუხია $14$ და არა $18$.",
      ),
    ],
    fast: l(
      "Underline what the question asks for before you solve. 18 is the trap answer.",
      "Перед решением подчеркните, что именно спрашивают. 18 — ответ-ловушка.",
      "ამოხსნამდე ხაზი გაუსვით, რას გეკითხებიან. 18 მახე-პასუხია.",
    ),
  },
  {
    id: "a3",
    domain: "algebra",
    skill: "systems",
    difficulty: 2,
    type: "grid",
    answer: 5,
    stem: l(
      "The solution to the system below is $(x, y)$. What is the value of $x$? $$\\begin{cases}2x + 3y = 19\\\\ x - y = 2\\end{cases}$$",
      "Решение системы ниже — пара $(x, y)$. Чему равно $x$? $$\\begin{cases}2x + 3y = 19\\\\ x - y = 2\\end{cases}$$",
      "ქვემოთ მოცემული სისტემის ამონახსნია $(x, y)$. რისი ტოლია $x$? $$\\begin{cases}2x + 3y = 19\\\\ x - y = 2\\end{cases}$$",
    ),
    steps: [
      l(
        "From the second equation, $x = y + 2$.",
        "Из второго уравнения $x = y + 2$.",
        "მეორე განტოლებიდან $x = y + 2$.",
      ),
      l(
        "Substitute: $2(y + 2) + 3y = 19$, so $5y = 15$ and $y = 3$.",
        "Подставьте: $2(y + 2) + 3y = 19$, откуда $5y = 15$ и $y = 3$.",
        "ჩასვით: $2(y + 2) + 3y = 19$, ე.ი. $5y = 15$ და $y = 3$.",
      ),
      l("Then $x = 3 + 2 = 5$.", "Тогда $x = 3 + 2 = 5$.", "მაშინ $x = 3 + 2 = 5$."),
    ],
    fast: l(
      "Multiply the second equation by 3 and add it to the first: $5x = 25$.",
      "Умножьте второе уравнение на 3 и сложите с первым: $5x = 25$.",
      "მეორე განტოლება გაამრავლეთ 3-ზე და შეკრიბეთ პირველთან: $5x = 25$.",
    ),
  },
  {
    id: "a4",
    domain: "algebra",
    skill: "systems",
    difficulty: 3,
    type: "mc",
    choices: ["6", "3", "-3", "-6"],
    answer: 3,
    stem: l(
      "In the system below, $k$ is a constant. For what value of $k$ does the system have no solution? $$\\begin{cases}3x - 2y = 8\\\\ kx + 4y = 5\\end{cases}$$",
      "В системе ниже $k$ — константа. При каком значении $k$ система не имеет решений? $$\\begin{cases}3x - 2y = 8\\\\ kx + 4y = 5\\end{cases}$$",
      "ქვემოთ მოცემულ სისტემაში $k$ მუდმივაა. $k$-ს რა მნიშვნელობისთვის არ აქვს სისტემას ამონახსნი? $$\\begin{cases}3x - 2y = 8\\\\ kx + 4y = 5\\end{cases}$$",
    ),
    steps: [
      l(
        "No solution means the two lines are parallel: same slope, different $y$-intercepts.",
        "Нет решений — значит, прямые параллельны: наклон одинаковый, точки пересечения с осью $y$ разные.",
        "ამონახსნი რომ არ ჰქონდეს, წრფეები პარალელური უნდა იყოს: დახრა ერთნაირი, $y$ ღერძთან გადაკვეთა კი განსხვავებული.",
      ),
      l(
        "The first line has slope $\\frac{3}{2}$; the second has slope $-\\frac{k}{4}$.",
        "Наклон первой прямой $\\frac{3}{2}$, второй — $-\\frac{k}{4}$.",
        "პირველი წრფის დახრაა $\\frac{3}{2}$, მეორისა — $-\\frac{k}{4}$.",
      ),
      l(
        "$-\\frac{k}{4} = \\frac{3}{2}$ gives $k = -6$. The $y$-intercepts $-4$ and $\\frac{5}{4}$ differ, so there is no solution.",
        "Из $-\\frac{k}{4} = \\frac{3}{2}$ получаем $k = -6$. Точки пересечения с осью $y$ равны $-4$ и $\\frac{5}{4}$ — они разные, значит решений нет.",
        "$-\\frac{k}{4} = \\frac{3}{2}$ ტოლობიდან $k = -6$. $y$ ღერძთან გადაკვეთები $-4$ და $\\frac{5}{4}$ განსხვავდება, ამიტომ ამონახსნი არ არსებობს.",
      ),
    ],
    fast: l(
      "Multiply the first equation by $-2$: $-6x + 4y = -16$. Matching the $x$-coefficients gives $k = -6$.",
      "Умножьте первое уравнение на $-2$: $-6x + 4y = -16$. Совпадение коэффициентов при $x$ даёт $k = -6$.",
      "პირველი განტოლება გაამრავლეთ $-2$-ზე: $-6x + 4y = -16$. $x$-ის კოეფიციენტების დამთხვევა იძლევა $k = -6$-ს.",
    ),
  },
  {
    id: "a5",
    domain: "algebra",
    skill: "linear-fn",
    difficulty: 1,
    type: "mc",
    choices: ["f(x) = \\frac{1}{2}x - 2", "f(x) = -2x - 2", "f(x) = 2x - 2", "f(x) = 2x + 4"],
    answer: 2,
    figure: {
      kind: "plot",
      x: [-3, 5],
      y: [-5, 6],
      line: { m: 2, b: -2 },
      points: [
        [0, -2],
        [3, 4],
      ],
    },
    stem: l(
      "The graph of the linear function $f$ is shown. Which equation defines $f$?",
      "На рисунке — график линейной функции $f$. Какое уравнение задаёт $f$?",
      "ნახაზზე მოცემულია წრფივი $f$ ფუნქციის გრაფიკი. რომელი განტოლება განსაზღვრავს $f$-ს?",
    ),
    steps: [
      l(
        "The line crosses the $y$-axis at $(0, -2)$, so the intercept is $-2$.",
        "Прямая пересекает ось $y$ в точке $(0, -2)$, значит свободный член равен $-2$.",
        "წრფე $y$ ღერძს კვეთს $(0, -2)$ წერტილში, ამიტომ თავისუფალი წევრია $-2$.",
      ),
      l(
        "It also passes through $(3, 4)$: slope $= \\frac{4 - (-2)}{3 - 0} = 2$.",
        "Она также проходит через $(3, 4)$: наклон $= \\frac{4 - (-2)}{3 - 0} = 2$.",
        "წრფე გადის $(3, 4)$ წერტილზეც: დახრა $= \\frac{4 - (-2)}{3 - 0} = 2$.",
      ),
      l("So $f(x) = 2x - 2$.", "Итак, $f(x) = 2x - 2$.", "მაშასადამე, $f(x) = 2x - 2$."),
    ],
  },
  {
    id: "a6",
    domain: "algebra",
    skill: "linear-ineq",
    difficulty: 1,
    type: "mc",
    choices: ["3", "0", "-3", "-4"],
    answer: 3,
    stem: l(
      "Which value of $x$ satisfies $5 - 2x > 11$?",
      "Какое значение $x$ удовлетворяет неравенству $5 - 2x > 11$?",
      "$x$-ის რომელი მნიშვნელობა აკმაყოფილებს $5 - 2x > 11$ უტოლობას?",
    ),
    steps: [
      l("Subtract 5: $-2x > 6$.", "Вычтите 5: $-2x > 6$.", "გამოაკელით 5: $-2x > 6$."),
      l(
        "Divide by $-2$ and flip the inequality: $x < -3$.",
        "Разделите на $-2$ и поменяйте знак неравенства: $x < -3$.",
        "გაყავით $-2$-ზე და შეცვალეთ უტოლობის ნიშანი: $x < -3$.",
      ),
      l(
        "Only $-4$ is less than $-3$. The value $-3$ itself fails: $5 + 6 = 11$ is not greater than 11.",
        "Меньше $-3$ только $-4$. Само $-3$ не подходит: $5 + 6 = 11$ не больше 11.",
        "$-3$-ზე ნაკლებია მხოლოდ $-4$. თავად $-3$ არ გამოდგება: $5 + 6 = 11$ არ არის 11-ზე მეტი.",
      ),
    ],
    fast: l(
      "Test the choices: plug each into $5 - 2x$ and look for a result above 11.",
      "Проверьте варианты: подставьте каждый в $5 - 2x$ и ищите результат больше 11.",
      "შეამოწმეთ პასუხები: თითოეული ჩასვით $5 - 2x$-ში და მოძებნეთ 11-ზე მეტი შედეგი.",
    ),
  },
  {
    id: "a7",
    domain: "algebra",
    skill: "linear-fn",
    difficulty: 2,
    type: "grid",
    answer: 3,
    stem: l(
      "A taxi in Tbilisi charges a fixed fee plus a constant amount per kilometre. A 4 km ride costs 9 lari and a 10 km ride costs 18 lari. What is the fixed fee, in lari?",
      "Такси в Тбилиси берёт фиксированную плату плюс одинаковую сумму за каждый километр. Поездка на 4 км стоит 9 лари, на 10 км — 18 лари. Какова фиксированная плата в лари?",
      "თბილისში ტაქსი იღებს ფიქსირებულ გადასახადს და დამატებით ერთსა და იმავე თანხას ყოველ კილომეტრზე. 4 კმ-იანი მგზავრობა 9 ლარი ღირს, 10 კმ-იანი კი — 18 ლარი. რამდენი ლარია ფიქსირებული გადასახადი?",
    ),
    steps: [
      l(
        "The 6 extra kilometres cost $18 - 9 = 9$ lari, so the rate is $\\frac{9}{6} = 1.5$ lari per km.",
        "Лишние 6 километров стоят $18 - 9 = 9$ лари, значит тариф $\\frac{9}{6} = 1{,}5$ лари за км.",
        "დამატებითი 6 კმ ღირს $18 - 9 = 9$ ლარი, ამიტომ ტარიფია $\\frac{9}{6} = 1{,}5$ ლარი კილომეტრზე.",
      ),
      l(
        "In the 4 km ride, the distance costs $4 \\cdot 1.5 = 6$ lari.",
        "В поездке на 4 км за расстояние платят $4 \\cdot 1{,}5 = 6$ лари.",
        "4 კმ-იან მგზავრობაში მანძილი ღირს $4 \\cdot 1{,}5 = 6$ ლარი.",
      ),
      l(
        "The fixed fee is $9 - 6 = 3$ lari.",
        "Фиксированная плата: $9 - 6 = 3$ лари.",
        "ფიქსირებული გადასახადია $9 - 6 = 3$ ლარი.",
      ),
    ],
  },
  {
    id: "a8",
    domain: "algebra",
    skill: "linear-fn",
    difficulty: 1,
    type: "mc",
    choices: [
      l(
        "The oven's temperature when it was switched off",
        "Температура духовки в момент выключения",
        "ღუმელის ტემპერატურა გამორთვის მომენტში",
      ),
      l(
        "The number of degrees the temperature drops each minute",
        "На сколько градусов температура падает каждую минуту",
        "რამდენი გრადუსით ეცემა ტემპერატურა ყოველ წუთში",
      ),
      l(
        "The number of minutes the oven needs to cool down fully",
        "Сколько минут нужно духовке, чтобы полностью остыть",
        "რამდენი წუთი სჭირდება ღუმელს სრულად გასაციებლად",
      ),
      l(
        "The temperature of the oven after 40 minutes",
        "Температура духовки через 40 минут",
        "ღუმელის ტემპერატურა 40 წუთის შემდეგ",
      ),
    ],
    answer: 1,
    stem: l(
      "The equation $T = 180 - 2.5m$ models the temperature $T$, in °C, of an oven $m$ minutes after it is switched off, for $0 \\le m \\le 40$. What does $2.5$ represent?",
      "Уравнение $T = 180 - 2{,}5m$ описывает температуру $T$ (в °C) духовки через $m$ минут после выключения, при $0 \\le m \\le 40$. Что означает число $2{,}5$?",
      "განტოლება $T = 180 - 2{,}5m$ აღწერს ღუმელის ტემპერატურას $T$ (°C-ში) გამორთვიდან $m$ წუთის შემდეგ, როცა $0 \\le m \\le 40$. რას აღნიშნავს რიცხვი $2{,}5$?",
    ),
    steps: [
      l(
        "In $T = 180 - 2.5m$, the number multiplying $m$ is the rate of change.",
        "В $T = 180 - 2{,}5m$ число при $m$ — это скорость изменения.",
        "$T = 180 - 2{,}5m$-ში $m$-ის კოეფიციენტი ცვლილების სიჩქარეა.",
      ),
      l(
        "Each extra minute subtracts $2.5$ degrees, so it is the drop per minute.",
        "Каждая лишняя минута отнимает $2{,}5$ градуса — это падение за минуту.",
        "ყოველი დამატებითი წუთი აკლებს $2{,}5$ გრადუსს, ანუ ეს არის ვარდნა წუთში.",
      ),
      l(
        "180 is the starting temperature, and $180 - 2.5 \\cdot 40 = 80$ is the temperature at 40 minutes.",
        "180 — начальная температура, а $180 - 2{,}5 \\cdot 40 = 80$ — температура через 40 минут.",
        "180 საწყისი ტემპერატურაა, $180 - 2{,}5 \\cdot 40 = 80$ კი — ტემპერატურა 40 წუთის შემდეგ.",
      ),
    ],
  },
  {
    id: "a9",
    domain: "algebra",
    skill: "linear-eq",
    difficulty: 3,
    type: "grid",
    answer: 4,
    stem: l(
      "In the equation $6(x + a) = 3(2x + 8)$, $a$ is a constant. The equation has infinitely many solutions. What is the value of $a$?",
      "В уравнении $6(x + a) = 3(2x + 8)$ число $a$ — константа. Уравнение имеет бесконечно много решений. Чему равно $a$?",
      "განტოლებაში $6(x + a) = 3(2x + 8)$ $a$ მუდმივაა. განტოლებას უსასრულოდ ბევრი ამონახსნი აქვს. რისი ტოლია $a$?",
    ),
    steps: [
      l(
        "Expand both sides: $6x + 6a = 6x + 24$.",
        "Раскройте скобки: $6x + 6a = 6x + 24$.",
        "გახსენით ფრჩხილები: $6x + 6a = 6x + 24$.",
      ),
      l(
        "The $x$-terms already match, so every $x$ works only if the constants match too.",
        "Слагаемые с $x$ уже совпадают, поэтому подходит любое $x$, только если совпадают и свободные члены.",
        "$x$-ის შემცველი წევრები უკვე ტოლია, ამიტომ ნებისმიერი $x$ გამოდგება მხოლოდ მაშინ, თუ თავისუფალი წევრებიც ტოლია.",
      ),
      l("$6a = 24$, so $a = 4$.", "$6a = 24$, значит $a = 4$.", "$6a = 24$, ე.ი. $a = 4$."),
    ],
  },
  {
    id: "a10",
    domain: "algebra",
    skill: "linear-ineq",
    difficulty: 2,
    type: "grid",
    answer: 22,
    stem: l(
      "A lift can carry at most 630 kg. A worker who weighs 85 kg rides with boxes that weigh 24 kg each. What is the greatest number of boxes he can take in one trip?",
      "Лифт выдерживает не более 630 кг. Рабочий весом 85 кг едет с ящиками по 24 кг каждый. Какое наибольшее число ящиков он может взять за один раз?",
      "ლიფტს შეუძლია მაქსიმუმ 630 კგ-ის აწევა. 85 კგ წონის მუშა ლიფტით ადის ყუთებთან ერთად; თითო ყუთი 24 კგ-ს იწონის. ყველაზე მეტი რამდენი ყუთის წაღება შეუძლია ერთ ჯერზე?",
    ),
    steps: [
      l(
        "Write the inequality: $85 + 24b \\le 630$.",
        "Запишите неравенство: $85 + 24b \\le 630$.",
        "ჩაწერეთ უტოლობა: $85 + 24b \\le 630$.",
      ),
      l(
        "$24b \\le 545$, so $b \\le 22.7\\ldots$",
        "$24b \\le 545$, откуда $b \\le 22{,}7\\ldots$",
        "$24b \\le 545$, ე.ი. $b \\le 22{,}7\\ldots$",
      ),
      l(
        "Boxes are whole, so round down to $22$. Check: $85 + 24 \\cdot 22 = 613 \\le 630$.",
        "Ящики целые, поэтому округляем вниз: $22$. Проверка: $85 + 24 \\cdot 22 = 613 \\le 630$.",
        "ყუთი მთლიანია, ამიტომ ვამრგვალებთ ქვემოთ: $22$. შემოწმება: $85 + 24 \\cdot 22 = 613 \\le 630$.",
      ),
    ],
    link: {
      chapter: "cargo",
      text: l(
        "Packing under a weight limit is the knapsack problem. See it solved in the aid-logistics lab",
        "Упаковка с ограничением по весу — это задача о рюкзаке. Посмотрите её решение в лаборатории логистики",
        "წონის ლიმიტით ჩალაგება ზურგჩანთის ამოცანაა. ნახეთ მისი ამოხსნა ლოგისტიკის ლაბორატორიაში",
      ),
    },
  },

  /* ───────────────────────── Advanced math ───────────────────────── */
  {
    id: "m1",
    domain: "advanced",
    skill: "quadratics",
    difficulty: 2,
    type: "mc",
    choices: [
      "f(x) = (x - 1)(x + 3)",
      "f(x) = (x + 1)(x - 3)",
      "f(x) = -(x + 1)(x - 3)",
      "f(x) = (x - 1)^2 + 4",
    ],
    answer: 1,
    figure: {
      kind: "plot",
      x: [-3, 5],
      y: [-5, 6],
      quad: { a: 1, b: -2, c: -3 },
      points: [
        [-1, 0],
        [3, 0],
        [1, -4],
      ],
    },
    stem: l(
      "The graph of the quadratic function $f$ is shown. Which equation could define $f$?",
      "На рисунке — график квадратичной функции $f$. Каким уравнением может задаваться $f$?",
      "ნახაზზე მოცემულია კვადრატული $f$ ფუნქციის გრაფიკი. რომელი განტოლებით შეიძლება იყოს განსაზღვრული $f$?",
    ),
    steps: [
      l(
        "The graph crosses the $x$-axis at $x = -1$ and $x = 3$, so the factors are $(x + 1)$ and $(x - 3)$.",
        "График пересекает ось $x$ в точках $x = -1$ и $x = 3$, значит множители — $(x + 1)$ и $(x - 3)$.",
        "გრაფიკი $x$ ღერძს კვეთს $x = -1$ და $x = 3$ წერტილებში, ამიტომ მამრავლებია $(x + 1)$ და $(x - 3)$.",
      ),
      l(
        "The parabola opens upward, so the leading coefficient is positive.",
        "Ветви параболы направлены вверх, значит старший коэффициент положителен.",
        "პარაბოლის შტოები ზემოთაა მიმართული, ამიტომ უფროსი კოეფიციენტი დადებითია.",
      ),
      l(
        "Check the vertex: $f(1) = (2)(-2) = -4$, which matches the lowest point $(1, -4)$.",
        "Проверьте вершину: $f(1) = (2)(-2) = -4$ — это и есть нижняя точка $(1, -4)$.",
        "შეამოწმეთ წვერო: $f(1) = (2)(-2) = -4$, რაც ემთხვევა უდაბლეს წერტილს $(1, -4)$.",
      ),
    ],
  },
  {
    id: "m2",
    domain: "advanced",
    skill: "quadratics",
    difficulty: 1,
    type: "grid",
    answer: 7,
    stem: l(
      "What is the positive solution to $x^2 - 5x - 14 = 0$?",
      "Найдите положительный корень уравнения $x^2 - 5x - 14 = 0$.",
      "იპოვეთ $x^2 - 5x - 14 = 0$ განტოლების დადებითი ფესვი.",
    ),
    steps: [
      l(
        "Find two numbers with product $-14$ and sum $-5$: $-7$ and $2$.",
        "Найдите два числа с произведением $-14$ и суммой $-5$: это $-7$ и $2$.",
        "იპოვეთ ორი რიცხვი, რომელთა ნამრავლია $-14$, ჯამი კი $-5$: ესენია $-7$ და $2$.",
      ),
      l(
        "Factor: $(x - 7)(x + 2) = 0$.",
        "Разложите на множители: $(x - 7)(x + 2) = 0$.",
        "დაშალეთ მამრავლებად: $(x - 7)(x + 2) = 0$.",
      ),
      l(
        "The solutions are $7$ and $-2$; the positive one is $7$.",
        "Корни: $7$ и $-2$; положительный — $7$.",
        "ფესვებია $7$ და $-2$; დადებითია $7$.",
      ),
    ],
  },
  {
    id: "m3",
    domain: "advanced",
    skill: "quadratics",
    difficulty: 3,
    type: "mc",
    choices: ["-6", "\\frac{5}{2}", "6", "12"],
    answer: 2,
    stem: l(
      "What is the sum of the solutions to $2x^2 - 12x + 5 = 0$?",
      "Чему равна сумма корней уравнения $2x^2 - 12x + 5 = 0$?",
      "რისი ტოლია $2x^2 - 12x + 5 = 0$ განტოლების ფესვების ჯამი?",
    ),
    steps: [
      l(
        "Divide by 2: $x^2 - 6x + \\frac{5}{2} = 0$.",
        "Разделите на 2: $x^2 - 6x + \\frac{5}{2} = 0$.",
        "გაყავით 2-ზე: $x^2 - 6x + \\frac{5}{2} = 0$.",
      ),
      l(
        "The quadratic formula gives $x = 3 \\pm \\sqrt{\\frac{13}{2}}$.",
        "По формуле корней $x = 3 \\pm \\sqrt{\\frac{13}{2}}$.",
        "კვადრატული განტოლების ფესვების ფორმულით $x = 3 \\pm \\sqrt{\\frac{13}{2}}$.",
      ),
      l(
        "The roots cancel when you add: the sum is $3 + 3 = 6$.",
        "При сложении радикалы сокращаются: сумма равна $3 + 3 = 6$.",
        "შეკრებისას ფესვები ბათილდება: ჯამია $3 + 3 = 6$.",
      ),
    ],
    fast: l(
      "For $ax^2 + bx + c = 0$, the sum of the solutions is $-\\frac{b}{a} = \\frac{12}{2} = 6$.",
      "Для $ax^2 + bx + c = 0$ сумма корней равна $-\\frac{b}{a} = \\frac{12}{2} = 6$ (теорема Виета).",
      "$ax^2 + bx + c = 0$ განტოლების ფესვების ჯამია $-\\frac{b}{a} = \\frac{12}{2} = 6$ (ვიეტის თეორემა).",
    ),
  },
  {
    id: "m4",
    domain: "advanced",
    skill: "quadratics",
    difficulty: 3,
    type: "grid",
    answer: 9,
    stem: l(
      "In the equation $x^2 + 6x + c = 0$, $c$ is a constant. The equation has exactly one real solution. What is the value of $c$?",
      "В уравнении $x^2 + 6x + c = 0$ число $c$ — константа. Уравнение имеет ровно одно действительное решение. Чему равно $c$?",
      "განტოლებაში $x^2 + 6x + c = 0$ $c$ მუდმივაა. განტოლებას ზუსტად ერთი ნამდვილი ამონახსნი აქვს. რისი ტოლია $c$?",
    ),
    steps: [
      l(
        "One real solution means the discriminant is zero: $b^2 - 4ac = 0$.",
        "Одно решение — значит, дискриминант равен нулю: $b^2 - 4ac = 0$.",
        "ერთი ამონახსნი ნიშნავს, რომ დისკრიმინანტი ნულია: $b^2 - 4ac = 0$.",
      ),
      l("$36 - 4c = 0$, so $c = 9$.", "$36 - 4c = 0$, откуда $c = 9$.", "$36 - 4c = 0$, ე.ი. $c = 9$."),
    ],
    fast: l(
      "Spot the perfect square: $x^2 + 6x + 9 = (x + 3)^2$.",
      "Узнайте полный квадрат: $x^2 + 6x + 9 = (x + 3)^2$.",
      "ამოიცანით სრული კვადრატი: $x^2 + 6x + 9 = (x + 3)^2$.",
    ),
  },
  {
    id: "m5",
    domain: "advanced",
    skill: "exponential",
    difficulty: 2,
    type: "mc",
    choices: [
      "N(t) = 500 \\cdot 2^{3t}",
      "N(t) = 500 \\cdot 2^{t/3}",
      "N(t) = 500 + 2^{t/3}",
      "N(t) = 500 \\cdot 3^{t/2}",
    ],
    answer: 1,
    stem: l(
      "A culture starts with 500 bacteria, and the number doubles every 3 hours. Which function gives the number of bacteria $t$ hours after the start?",
      "В культуре сначала 500 бактерий, и их число удваивается каждые 3 часа. Какая функция задаёт число бактерий через $t$ часов?",
      "კულტურაში თავდაპირველად 500 ბაქტერიაა და მათი რაოდენობა ყოველ 3 საათში ორმაგდება. რომელი ფუნქცია გვაძლევს ბაქტერიების რაოდენობას $t$ საათის შემდეგ?",
    ),
    steps: [
      l(
        "Doubling means the base is 2, and the starting amount 500 is the multiplier.",
        "Удвоение означает основание 2, а начальное количество 500 — множитель.",
        "გაორმაგება ნიშნავს, რომ ფუძე 2-ია, საწყისი რაოდენობა 500 კი მამრავლია.",
      ),
      l(
        "One doubling takes 3 hours, so after $t$ hours there have been $\\frac{t}{3}$ doublings.",
        "Одно удвоение занимает 3 часа, поэтому за $t$ часов их происходит $\\frac{t}{3}$.",
        "ერთ გაორმაგებას 3 საათი სჭირდება, ამიტომ $t$ საათში ხდება $\\frac{t}{3}$ გაორმაგება.",
      ),
      l(
        "Check: $N(3) = 500 \\cdot 2 = 1000$.",
        "Проверка: $N(3) = 500 \\cdot 2 = 1000$.",
        "შემოწმება: $N(3) = 500 \\cdot 2 = 1000$.",
      ),
    ],
  },
  {
    id: "m6",
    domain: "advanced",
    skill: "exponential",
    difficulty: 2,
    type: "grid",
    answer: 0.85,
    stem: l(
      "A car bought for 20,000 lari loses 15% of its value every year. Its value after $n$ years is $20\\,000 \\cdot r^n$ lari. What is the value of $r$?",
      "Машину купили за 20 000 лари, и каждый год она теряет 15% стоимости. Через $n$ лет она стоит $20\\,000 \\cdot r^n$ лари. Чему равно $r$?",
      "20 000 ლარად ნაყიდი მანქანა ყოველწლიურად კარგავს ღირებულების 15%-ს. $n$ წლის შემდეგ მისი ღირებულებაა $20\\,000 \\cdot r^n$ ლარი. რისი ტოლია $r$?",
    ),
    steps: [
      l(
        "Losing 15% leaves $100\\% - 15\\% = 85\\%$ of the value each year.",
        "Потеря 15% оставляет $100\\% - 15\\% = 85\\%$ стоимости каждый год.",
        "15%-ის დაკარგვის შემდეგ ყოველ წელს რჩება ღირებულების $100\\% - 15\\% = 85\\%$.",
      ),
      l(
        "As a decimal, $r = 0.85$ (the fraction $\\frac{17}{20}$ is also accepted).",
        "В десятичной записи $r = 0{,}85$ (дробь $\\frac{17}{20}$ тоже засчитывается).",
        "ათწილადის სახით $r = 0{,}85$ (წილადი $\\frac{17}{20}$-იც ჩაითვლება).",
      ),
    ],
    fast: l(
      "A decrease of $p\\%$ means multiplying by $1 - \\frac{p}{100}$.",
      "Уменьшение на $p\\%$ — это умножение на $1 - \\frac{p}{100}$.",
      "$p\\%$-ით შემცირება ნიშნავს $1 - \\frac{p}{100}$-ზე გამრავლებას.",
    ),
  },
  {
    id: "m7",
    domain: "advanced",
    skill: "functions",
    difficulty: 1,
    type: "grid",
    answer: 17,
    stem: l(
      "The function $f$ is defined by $f(x) = 3x^2 - 2x + 1$. What is the value of $f(-2)$?",
      "Функция $f$ задана формулой $f(x) = 3x^2 - 2x + 1$. Чему равно $f(-2)$?",
      "$f$ ფუნქცია მოცემულია ფორმულით $f(x) = 3x^2 - 2x + 1$. რისი ტოლია $f(-2)$?",
    ),
    steps: [
      l(
        "Substitute $-2$ for every $x$: $3(-2)^2 - 2(-2) + 1$.",
        "Подставьте $-2$ вместо каждого $x$: $3(-2)^2 - 2(-2) + 1$.",
        "ყოველი $x$-ის ნაცვლად ჩასვით $-2$: $3(-2)^2 - 2(-2) + 1$.",
      ),
      l(
        "Since $(-2)^2 = 4$, this is $12 + 4 + 1$.",
        "Так как $(-2)^2 = 4$, получаем $12 + 4 + 1$.",
        "რადგან $(-2)^2 = 4$, ვიღებთ $12 + 4 + 1$-ს.",
      ),
      l("So $f(-2) = 17$.", "Итак, $f(-2) = 17$.", "მაშასადამე, $f(-2) = 17$."),
    ],
  },
  {
    id: "m8",
    domain: "advanced",
    skill: "functions",
    difficulty: 2,
    type: "mc",
    choices: ["1", "3", "9", "22"],
    answer: 1,
    stem: l(
      "If $f(x) = 2x + 1$ and $g(x) = x^2 - 3$, what is the value of $f(g(2))$?",
      "Если $f(x) = 2x + 1$ и $g(x) = x^2 - 3$, чему равно $f(g(2))$?",
      "თუ $f(x) = 2x + 1$ და $g(x) = x^2 - 3$, რისი ტოლია $f(g(2))$?",
    ),
    steps: [
      l(
        "Work from the inside out: $g(2) = 4 - 3 = 1$.",
        "Действуйте изнутри наружу: $g(2) = 4 - 3 = 1$.",
        "იმოქმედეთ შიგნიდან გარეთ: $g(2) = 4 - 3 = 1$.",
      ),
      l(
        "Then $f(1) = 2 \\cdot 1 + 1 = 3$.",
        "Тогда $f(1) = 2 \\cdot 1 + 1 = 3$.",
        "მაშინ $f(1) = 2 \\cdot 1 + 1 = 3$.",
      ),
      l(
        "Watch the order: $g(f(2)) = g(5) = 22$ is a different number.",
        "Следите за порядком: $g(f(2)) = g(5) = 22$ — это другое число.",
        "ყურადღება მიაქციეთ რიგს: $g(f(2)) = g(5) = 22$ სხვა რიცხვია.",
      ),
    ],
  },
  {
    id: "m9",
    domain: "advanced",
    skill: "expressions",
    difficulty: 2,
    type: "mc",
    choices: ["3x^2 - 12x + 8", "5x^2 - 12x + 8", "3x^2 - 12x + 10", "3x^2 + 10"],
    answer: 2,
    stem: l(
      "Which expression is equivalent to $(2x - 3)^2 - (x - 1)(x + 1)$?",
      "Какое выражение тождественно равно $(2x - 3)^2 - (x - 1)(x + 1)$?",
      "რომელი გამოსახულებაა $(2x - 3)^2 - (x - 1)(x + 1)$-ის ტოლფასი?",
    ),
    steps: [
      l(
        "Square the binomial: $(2x - 3)^2 = 4x^2 - 12x + 9$.",
        "Возведите двучлен в квадрат: $(2x - 3)^2 = 4x^2 - 12x + 9$.",
        "აიყვანეთ ორწევრი კვადრატში: $(2x - 3)^2 = 4x^2 - 12x + 9$.",
      ),
      l(
        "Use the difference of squares: $(x - 1)(x + 1) = x^2 - 1$.",
        "Примените разность квадратов: $(x - 1)(x + 1) = x^2 - 1$.",
        "გამოიყენეთ კვადრატების სხვაობა: $(x - 1)(x + 1) = x^2 - 1$.",
      ),
      l(
        "Subtract: $4x^2 - 12x + 9 - x^2 + 1 = 3x^2 - 12x + 10$.",
        "Вычтите: $4x^2 - 12x + 9 - x^2 + 1 = 3x^2 - 12x + 10$.",
        "გამოაკელით: $4x^2 - 12x + 9 - x^2 + 1 = 3x^2 - 12x + 10$.",
      ),
    ],
    fast: l(
      "Plug in $x = 1$: the original gives $1 - 0 = 1$, and only $3 - 12 + 10 = 1$ matches.",
      "Подставьте $x = 1$: исходное выражение даёт $1 - 0 = 1$, и совпадает только $3 - 12 + 10 = 1$.",
      "ჩასვით $x = 1$: საწყისი გამოსახულება იძლევა $1 - 0 = 1$-ს, და ემთხვევა მხოლოდ $3 - 12 + 10 = 1$.",
    ),
  },
  {
    id: "m10",
    domain: "advanced",
    skill: "polynomials",
    difficulty: 3,
    type: "grid",
    answer: 1,
    stem: l(
      "In the polynomial $p(x) = x^3 - 4x^2 + kx + 6$, $k$ is a constant. If $x - 3$ is a factor of $p(x)$, what is the value of $k$?",
      "В многочлене $p(x) = x^3 - 4x^2 + kx + 6$ число $k$ — константа. Если $x - 3$ — множитель $p(x)$, чему равно $k$?",
      "მრავალწევრში $p(x) = x^3 - 4x^2 + kx + 6$ $k$ მუდმივაა. თუ $x - 3$ არის $p(x)$-ის მამრავლი, რისი ტოლია $k$?",
    ),
    steps: [
      l(
        "If $x - 3$ is a factor, then $p(3) = 0$.",
        "Если $x - 3$ — множитель, то $p(3) = 0$.",
        "თუ $x - 3$ მამრავლია, მაშინ $p(3) = 0$.",
      ),
      l(
        "$p(3) = 27 - 36 + 3k + 6 = 3k - 3$.",
        "$p(3) = 27 - 36 + 3k + 6 = 3k - 3$.",
        "$p(3) = 27 - 36 + 3k + 6 = 3k - 3$.",
      ),
      l("$3k - 3 = 0$, so $k = 1$.", "$3k - 3 = 0$, значит $k = 1$.", "$3k - 3 = 0$, ე.ი. $k = 1$."),
    ],
    fast: l(
      "Factor theorem: $x - a$ is a factor exactly when $p(a) = 0$.",
      "Теорема Безу: $x - a$ — множитель тогда и только тогда, когда $p(a) = 0$.",
      "ბეზუს თეორემა: $x - a$ მამრავლია მაშინ და მხოლოდ მაშინ, როცა $p(a) = 0$.",
    ),
  },

  /* ─────────────── Problem-solving and data analysis ─────────────── */
  {
    id: "p1",
    domain: "psda",
    skill: "ratios",
    difficulty: 1,
    type: "grid",
    answer: 140,
    stem: l(
      "A bread recipe uses flour and sugar in the ratio $5 : 2$ by weight. How many grams of sugar are needed for 350 grams of flour?",
      "В рецепте хлеба мука и сахар берутся в отношении $5 : 2$ по массе. Сколько граммов сахара нужно на 350 граммов муки?",
      "პურის რეცეპტში ფქვილი და შაქარი წონით $5 : 2$ შეფარდებითაა. რამდენი გრამი შაქარია საჭირო 350 გრამ ფქვილზე?",
    ),
    steps: [
      l(
        "One part is $350 \\div 5 = 70$ grams.",
        "Одна часть: $350 \\div 5 = 70$ граммов.",
        "ერთი ნაწილია $350 \\div 5 = 70$ გრამი.",
      ),
      l(
        "Sugar is 2 parts: $2 \\cdot 70 = 140$ grams.",
        "Сахар — это 2 части: $2 \\cdot 70 = 140$ граммов.",
        "შაქარი 2 ნაწილია: $2 \\cdot 70 = 140$ გრამი.",
      ),
    ],
  },
  {
    id: "p2",
    domain: "psda",
    skill: "percent",
    difficulty: 2,
    type: "mc",
    choices: ["92\\%", "96\\%", "100\\%", "104\\%"],
    answer: 1,
    stem: l(
      "The price of a jacket is raised by 20%. Later the new price is lowered by 20%. The final price is what percent of the original price?",
      "Цену куртки подняли на 20%, а потом новую цену снизили на 20%. Сколько процентов от первоначальной цены составляет итоговая?",
      "ქურთუკის ფასი 20%-ით გაზარდეს, შემდეგ კი ახალი ფასი 20%-ით შეამცირეს. საწყისი ფასის რამდენ პროცენტს შეადგენს საბოლოო ფასი?",
    ),
    steps: [
      l(
        "A 20% increase multiplies the price by $1.2$.",
        "Рост на 20% — это умножение на $1{,}2$.",
        "20%-ით ზრდა ფასს ამრავლებს $1{,}2$-ზე.",
      ),
      l(
        "A 20% decrease multiplies it by $0.8$.",
        "Снижение на 20% — умножение на $0{,}8$.",
        "20%-ით შემცირება ამრავლებს $0{,}8$-ზე.",
      ),
      l(
        "$1.2 \\times 0.8 = 0.96$, so the final price is $96\\%$ of the original.",
        "$1{,}2 \\times 0{,}8 = 0{,}96$, то есть итоговая цена составляет $96\\%$ от исходной.",
        "$1{,}2 \\times 0{,}8 = 0{,}96$, ამიტომ საბოლოო ფასი საწყისის $96\\%$-ია.",
      ),
    ],
    fast: l(
      "Pick a price of 100: $100 \\to 120 \\to 96$.",
      "Возьмите цену 100: $100 \\to 120 \\to 96$.",
      "აიღეთ ფასი 100: $100 \\to 120 \\to 96$.",
    ),
  },
  {
    id: "p3",
    domain: "psda",
    skill: "units",
    difficulty: 1,
    type: "grid",
    answer: 20,
    stem: l(
      "A train travels at a constant speed of 72 kilometres per hour. What is its speed in metres per second?",
      "Поезд едет с постоянной скоростью 72 километра в час. Какова его скорость в метрах в секунду?",
      "მატარებელი მოძრაობს მუდმივი სიჩქარით, 72 კილომეტრი საათში. რისი ტოლია მისი სიჩქარე მეტრებში წამში?",
    ),
    steps: [
      l(
        "There are $72\\,000$ metres in 72 km and $3600$ seconds in an hour.",
        "В 72 км — $72\\,000$ метров, а в часе — $3600$ секунд.",
        "72 კმ-ში $72\\,000$ მეტრია, საათში კი $3600$ წამი.",
      ),
      l(
        "$\\frac{72\\,000}{3600} = 20$, so the speed is 20 m/s.",
        "$\\frac{72\\,000}{3600} = 20$, то есть 20 м/с.",
        "$\\frac{72\\,000}{3600} = 20$, ანუ 20 მ/წმ.",
      ),
    ],
    fast: l(
      "To go from km/h to m/s, divide by $3.6$.",
      "Чтобы перевести км/ч в м/с, разделите на $3{,}6$.",
      "კმ/სთ-დან მ/წმ-ზე გადასაყვანად გაყავით $3{,}6$-ზე.",
    ),
  },
  {
    id: "p4",
    domain: "psda",
    skill: "statistics",
    difficulty: 2,
    type: "grid",
    answer: 18,
    stem: l(
      "The mean of five numbers is 12. When a sixth number is added, the mean of all six numbers is 13. What is the sixth number?",
      "Среднее арифметическое пяти чисел равно 12. Когда добавили шестое число, среднее всех шести стало 13. Чему равно шестое число?",
      "ხუთი რიცხვის საშუალო არითმეტიკულია 12. მეექვსე რიცხვის დამატების შემდეგ ექვსივე რიცხვის საშუალო გახდა 13. რისი ტოლია მეექვსე რიცხვი?",
    ),
    steps: [
      l(
        "The five numbers add up to $5 \\cdot 12 = 60$.",
        "Сумма пяти чисел: $5 \\cdot 12 = 60$.",
        "ხუთი რიცხვის ჯამია $5 \\cdot 12 = 60$.",
      ),
      l(
        "The six numbers add up to $6 \\cdot 13 = 78$.",
        "Сумма шести чисел: $6 \\cdot 13 = 78$.",
        "ექვსი რიცხვის ჯამია $6 \\cdot 13 = 78$.",
      ),
      l(
        "The sixth number is the difference: $78 - 60 = 18$.",
        "Шестое число — это разность: $78 - 60 = 18$.",
        "მეექვსე რიცხვი სხვაობაა: $78 - 60 = 18$.",
      ),
    ],
    fast: l(
      "The new number must lift all six values 1 above the old mean: $12 + 6 \\cdot 1 = 18$.",
      "Новое число должно поднять среднее на 1 для всех шести: $12 + 6 \\cdot 1 = 18$.",
      "ახალმა რიცხვმა ექვსივე მნიშვნელობის საშუალო 1-ით უნდა გაზარდოს: $12 + 6 \\cdot 1 = 18$.",
    ),
    link: {
      chapter: "quake",
      text: l(
        "A centroid is just a mean of coordinates. Watch centroids move in the earthquake lab",
        "Центроид — это просто среднее координат. Посмотрите, как они движутся, в лаборатории о землетрясениях",
        "ცენტროიდი უბრალოდ კოორდინატების საშუალოა. ნახეთ, როგორ მოძრაობს ისინი მიწისძვრის ლაბორატორიაში",
      ),
    },
  },
  {
    id: "p5",
    domain: "psda",
    skill: "statistics",
    difficulty: 2,
    type: "mc",
    choices: [
      l("Only the mean decreases.", "Уменьшается только среднее.", "მცირდება მხოლოდ საშუალო."),
      l(
        "Both decrease, and the median decreases more.",
        "Уменьшаются оба, причём медиана — сильнее.",
        "ორივე მცირდება, მედიანა — უფრო მეტად.",
      ),
      l(
        "Both decrease, and the mean decreases more.",
        "Уменьшаются оба, причём среднее — сильнее.",
        "ორივე მცირდება, საშუალო — უფრო მეტად.",
      ),
      l(
        "Neither the mean nor the median changes.",
        "Ни среднее, ни медиана не меняются.",
        "არც საშუალო იცვლება და არც მედიანა.",
      ),
    ],
    answer: 2,
    figure: { kind: "dots", values: [3, 7, 7, 9, 12, 15, 40], x: [0, 42], step: 5, highlight: 40 },
    stem: l(
      "The dot plot shows how many books 7 students read last year: $3, 7, 7, 9, 12, 15, 40$. If the value 40 is removed, which statement is true?",
      "На точечной диаграмме — сколько книг прочитали за год 7 учеников: $3, 7, 7, 9, 12, 15, 40$. Если убрать значение 40, какое утверждение верно?",
      "წერტილოვან დიაგრამაზე ნაჩვენებია, რამდენი წიგნი წაიკითხა გასულ წელს 7 მოსწავლემ: $3, 7, 7, 9, 12, 15, 40$. თუ 40-ს ამოვიღებთ, რომელი დებულებაა ჭეშმარიტი?",
    ),
    steps: [
      l(
        "Before: the mean is $\\frac{93}{7} \\approx 13.3$ and the median is the 4th value, $9$.",
        "До: среднее $\\frac{93}{7} \\approx 13{,}3$, медиана — 4-е значение, $9$.",
        "მანამდე: საშუალოა $\\frac{93}{7} \\approx 13{,}3$, მედიანა კი მე-4 მნიშვნელობა, $9$.",
      ),
      l(
        "After: the mean is $\\frac{53}{6} \\approx 8.8$ and the median is $\\frac{7 + 9}{2} = 8$.",
        "После: среднее $\\frac{53}{6} \\approx 8{,}8$, медиана $\\frac{7 + 9}{2} = 8$.",
        "შემდეგ: საშუალოა $\\frac{53}{6} \\approx 8{,}8$, მედიანა კი $\\frac{7 + 9}{2} = 8$.",
      ),
      l(
        "The mean drops by about 4.5, the median by 1. An outlier pulls the mean much harder.",
        "Среднее падает примерно на 4,5, медиана — на 1. Выброс тянет среднее гораздо сильнее.",
        "საშუალო დაახლოებით 4,5-ით მცირდება, მედიანა — 1-ით. გამოვარდნილი მნიშვნელობა საშუალოზე გაცილებით მეტად მოქმედებს.",
      ),
    ],
  },
  {
    id: "p6",
    domain: "psda",
    skill: "probability",
    difficulty: 2,
    type: "mc",
    choices: ["\\frac{9}{50}", "\\frac{3}{7}", "\\frac{18}{55}", "\\frac{4}{7}"],
    answer: 1,
    figure: {
      kind: "table",
      cols: [l("Python", "Python", "Python"), l("Other language", "Другой язык", "სხვა ენა")],
      rows: [
        { head: l("Grade 10", "10-й класс", "მე-10 კლასი"), cells: [48, 42] },
        { head: l("Grade 11", "11-й класс", "მე-11 კლასი"), cells: [36, 74] },
      ],
      total: l("Total", "Всего", "სულ"),
    },
    stem: l(
      "A school asked 200 students which programming language they want to learn first. The table shows the results. A student who chose Python is picked at random. What is the probability that this student is in grade 11?",
      "В школе спросили 200 учеников, какой язык программирования они хотят изучить первым. Результаты — в таблице. Случайно выбирают ученика, выбравшего Python. Какова вероятность, что он из 11-го класса?",
      "სკოლაში 200 მოსწავლეს ჰკითხეს, რომელი პროგრამირების ენის სწავლა სურთ პირველ რიგში. შედეგები ცხრილშია. შემთხვევით არჩეულია მოსწავლე, რომელმაც Python აირჩია. რისი ტოლია ალბათობა, რომ ის მე-11 კლასშია?",
    ),
    steps: [
      l(
        "The student chose Python, so only the Python column counts: $48 + 36 = 84$ students.",
        "Ученик выбрал Python, поэтому считаем только столбец Python: $48 + 36 = 84$ ученика.",
        "მოსწავლემ Python აირჩია, ამიტომ ვითვლით მხოლოდ Python-ის სვეტს: $48 + 36 = 84$ მოსწავლე.",
      ),
      l("Of those, $36$ are in grade 11.", "Из них $36$ — из 11-го класса.", "მათგან $36$ მე-11 კლასშია."),
      l(
        "$P = \\frac{36}{84} = \\frac{3}{7}$.",
        "$P = \\frac{36}{84} = \\frac{3}{7}$.",
        "$P = \\frac{36}{84} = \\frac{3}{7}$.",
      ),
    ],
    fast: l(
      "A condition shrinks the total to one row or column. $\\frac{9}{50}$ is the trap that divides by all 200.",
      "Условие сужает общее число до одной строки или столбца. $\\frac{9}{50}$ — ловушка: деление на все 200.",
      "პირობა ჯამს ერთ სტრიქონამდე ან სვეტამდე ამცირებს. $\\frac{9}{50}$ მახეა: ის მთელ 200-ზე იყოფა.",
    ),
  },
  {
    id: "p7",
    domain: "psda",
    skill: "scatter",
    difficulty: 2,
    type: "mc",
    choices: ["88", "90", "94", "98"],
    answer: 2,
    figure: {
      kind: "scatter",
      x: [0, 8],
      y: [40, 110],
      xStep: 1,
      yStep: 10,
      fit: { m: 6, b: 52 },
      points: [
        [1, 57],
        [1.5, 63],
        [2, 62],
        [2.5, 69],
        [3, 72],
        [3.5, 71],
        [4, 77],
        [4.5, 78],
        [5, 80],
        [5.5, 87],
        [6, 88],
        [6.5, 90],
        [7.5, 96],
      ],
      xLabel: l("Hours of preparation", "Часы подготовки", "მომზადების საათები"),
      yLabel: l("Score", "Балл", "ქულა"),
    },
    stem: l(
      "The scatterplot shows how many hours 13 students spent preparing for a test and the score each one got. The line of best fit is $y = 6x + 52$. Based on the line, what score is predicted for a student who prepares for 7 hours?",
      "На диаграмме рассеяния — сколько часов 13 учеников готовились к тесту и какой балл получил каждый. Линия тренда: $y = 6x + 52$. Какой балл она предсказывает для ученика, который готовился 7 часов?",
      "გაფანტვის დიაგრამაზე ნაჩვენებია, რამდენ საათს ემზადებოდა ტესტისთვის 13 მოსწავლე და რა ქულა მიიღო თითოეულმა. საუკეთესო მიახლოების წრფეა $y = 6x + 52$. ამ წრფის მიხედვით, რა ქულაა მოსალოდნელი მოსწავლისთვის, რომელიც 7 საათს ემზადება?",
    ),
    steps: [
      l(
        "Substitute $x = 7$ into the line: $y = 6 \\cdot 7 + 52$.",
        "Подставьте $x = 7$: $y = 6 \\cdot 7 + 52$.",
        "ჩასვით $x = 7$: $y = 6 \\cdot 7 + 52$.",
      ),
      l("$y = 42 + 52 = 94$.", "$y = 42 + 52 = 94$.", "$y = 42 + 52 = 94$."),
      l(
        "The slope 6 means each extra hour adds about 6 points.",
        "Наклон 6 означает, что каждый лишний час добавляет около 6 баллов.",
        "დახრა 6 ნიშნავს, რომ ყოველი დამატებითი საათი დაახლოებით 6 ქულას მატებს.",
      ),
    ],
    link: {
      chapter: "quake",
      text: l(
        "A best-fit line and k-means both minimise squared distances. See k-means in the earthquake lab",
        "Линия тренда и метод k-средних минимизируют сумму квадратов расстояний. Посмотрите k-средних в лаборатории о землетрясениях",
        "საუკეთესო მიახლოების წრფეც და k-საშუალოს მეთოდიც მანძილების კვადრატების ჯამს ამცირებს. ნახეთ k-საშუალო მიწისძვრის ლაბორატორიაში",
      ),
    },
  },
  {
    id: "p8",
    domain: "psda",
    skill: "probability",
    difficulty: 1,
    type: "grid",
    answer: 0.3,
    stem: l(
      "A bag holds 4 red, 6 blue and 10 green marbles. One marble is drawn at random. What is the probability that it is blue?",
      "В мешке 4 красных, 6 синих и 10 зелёных шариков. Наугад достают один шарик. Какова вероятность, что он синий?",
      "ტომარაში 4 წითელი, 6 ლურჯი და 10 მწვანე ბურთულაა. შემთხვევით იღებენ ერთ ბურთულას. რისი ტოლია ალბათობა, რომ ის ლურჯია?",
    ),
    steps: [
      l(
        "There are $4 + 6 + 10 = 20$ marbles in total.",
        "Всего шариков: $4 + 6 + 10 = 20$.",
        "სულ არის $4 + 6 + 10 = 20$ ბურთულა.",
      ),
      l(
        "Six of them are blue: $P = \\frac{6}{20} = \\frac{3}{10} = 0.3$.",
        "Синих из них шесть: $P = \\frac{6}{20} = \\frac{3}{10} = 0{,}3$.",
        "მათგან ექვსი ლურჯია: $P = \\frac{6}{20} = \\frac{3}{10} = 0{,}3$.",
      ),
    ],
  },
  {
    id: "p9",
    domain: "psda",
    skill: "percent",
    difficulty: 3,
    type: "grid",
    answer: 3.5,
    stem: l(
      "A town's population grew from 40,000 to 46,000. The next year it fell by 10%. By what percent is the final population greater than 40,000? (Enter a number without the % sign.)",
      "Население города выросло с 40 000 до 46 000. На следующий год оно уменьшилось на 10%. На сколько процентов итоговое население больше 40 000? (Введите число без знака %.)",
      "ქალაქის მოსახლეობა 40 000-დან 46 000-მდე გაიზარდა. მომდევნო წელს ის 10%-ით შემცირდა. რამდენი პროცენტით აღემატება საბოლოო მოსახლეობა 40 000-ს? (შეიყვანეთ რიცხვი % ნიშნის გარეშე.)",
    ),
    steps: [
      l(
        "After the fall: $46\\,000 \\cdot 0.9 = 41\\,400$.",
        "После спада: $46\\,000 \\cdot 0{,}9 = 41\\,400$.",
        "შემცირების შემდეგ: $46\\,000 \\cdot 0{,}9 = 41\\,400$.",
      ),
      l(
        "The gain over the start is $41\\,400 - 40\\,000 = 1400$.",
        "Прирост относительно начала: $41\\,400 - 40\\,000 = 1400$.",
        "საწყისთან შედარებით ნამატია $41\\,400 - 40\\,000 = 1400$.",
      ),
      l(
        "$\\frac{1400}{40\\,000} = 0.035$, which is $3.5\\%$.",
        "$\\frac{1400}{40\\,000} = 0{,}035$, то есть $3{,}5\\%$.",
        "$\\frac{1400}{40\\,000} = 0{,}035$, ანუ $3{,}5\\%$.",
      ),
    ],
    fast: l(
      "Chain the multipliers: $1.15 \\times 0.9 = 1.035$.",
      "Перемножьте коэффициенты: $1{,}15 \\times 0{,}9 = 1{,}035$.",
      "გადაამრავლეთ კოეფიციენტები: $1{,}15 \\times 0{,}9 = 1{,}035$.",
    ),
  },
  {
    id: "p10",
    domain: "psda",
    skill: "inference",
    difficulty: 2,
    type: "mc",
    choices: [
      l(
        "Exactly 58% of all voters in the city support the park.",
        "Ровно 58% всех избирателей города поддерживают парк.",
        "ქალაქის ყველა ამომრჩევლის ზუსტად 58% უჭერს მხარს პარკს.",
      ),
      l(
        "The share of all city voters who support the park is plausibly between 53% and 63%.",
        "Доля сторонников парка среди всех избирателей города, вероятно, лежит между 53% и 63%.",
        "პარკის მომხრეთა წილი ქალაქის ყველა ამომრჩეველში სავარაუდოდ 53%-სა და 63%-ს შორისაა.",
      ),
      l(
        "Between 53% and 63% of the 400 people in the sample support the park.",
        "От 53% до 63% из 400 опрошенных поддерживают парк.",
        "შერჩევის 400 ადამიანიდან 53%-დან 63%-მდე უჭერს მხარს პარკს.",
      ),
      l(
        "A sample of 400 is too small to say anything about the city.",
        "Выборка из 400 человек слишком мала, чтобы делать выводы о городе.",
        "400-კაციანი შერჩევა ძალიან მცირეა ქალაქზე რაიმეს სათქმელად.",
      ),
    ],
    answer: 1,
    stem: l(
      "A random sample of 400 voters in a city of 120,000 found that 58% support building a new park. The margin of error is 5 percentage points. Which conclusion is most appropriate?",
      "Случайная выборка из 400 избирателей города с населением 120 000 показала, что 58% поддерживают строительство нового парка. Погрешность — 5 процентных пунктов. Какой вывод наиболее обоснован?",
      "120 000-მოსახლიან ქალაქში 400 ამომრჩევლის შემთხვევითმა შერჩევამ აჩვენა, რომ 58% მხარს უჭერს ახალი პარკის აშენებას. ცდომილების ზღვარი 5 პროცენტული პუნქტია. რომელი დასკვნაა ყველაზე მართებული?",
    ),
    steps: [
      l(
        "A margin of error describes the whole population, not the sample: in the sample it is exactly 58%.",
        "Погрешность относится ко всей совокупности, а не к выборке: в самой выборке ровно 58%.",
        "ცდომილების ზღვარი მთელ პოპულაციას ეხება და არა შერჩევას: თავად შერჩევაში ზუსტად 58%-ია.",
      ),
      l(
        "The plausible range is $58 \\pm 5$, from 53% to 63%.",
        "Правдоподобный интервал: $58 \\pm 5$, от 53% до 63%.",
        "სავარაუდო შუალედია $58 \\pm 5$, ანუ 53%-დან 63%-მდე.",
      ),
      l(
        "A random sample of 400 is enough for an estimate like this, so the last choice is wrong.",
        "Случайной выборки из 400 человек достаточно для такой оценки, поэтому последний вариант неверен.",
        "400-კაციანი შემთხვევითი შერჩევა საკმარისია ასეთი შეფასებისთვის, ამიტომ ბოლო პასუხი მცდარია.",
      ),
    ],
  },

  /* ─────────────── Geometry and trigonometry ─────────────── */
  {
    id: "g1",
    domain: "geometry",
    skill: "triangles",
    difficulty: 1,
    type: "grid",
    answer: 15,
    figure: { kind: "triangle", a: 12, b: 9, labels: { a: "12", b: "9", c: "x" } },
    stem: l(
      "In the right triangle shown, the legs measure 9 and 12. What is the length $x$ of the hypotenuse?",
      "В прямоугольном треугольнике на рисунке катеты равны 9 и 12. Найдите длину гипотенузы $x$.",
      "ნახაზზე მოცემულ მართკუთხა სამკუთხედში კათეტებია 9 და 12. იპოვეთ ჰიპოტენუზის სიგრძე $x$.",
    ),
    steps: [
      l(
        "Pythagorean theorem: $x^2 = 9^2 + 12^2 = 81 + 144 = 225$.",
        "Теорема Пифагора: $x^2 = 9^2 + 12^2 = 81 + 144 = 225$.",
        "პითაგორას თეორემა: $x^2 = 9^2 + 12^2 = 81 + 144 = 225$.",
      ),
      l("$x = \\sqrt{225} = 15$.", "$x = \\sqrt{225} = 15$.", "$x = \\sqrt{225} = 15$."),
    ],
    fast: l(
      "9, 12, 15 is the 3, 4, 5 triangle scaled by 3.",
      "9, 12, 15 — это треугольник 3, 4, 5, увеличенный в 3 раза.",
      "9, 12, 15 არის 3, 4, 5 სამკუთხედი, გადიდებული 3-ჯერ.",
    ),
    link: {
      chapter: "ambulance",
      text: l(
        "Straight-line distance is only a lower bound for road distance. The ambulance lab finds real street routes",
        "Расстояние по прямой — лишь нижняя граница пути по дорогам. В лаборатории скорой помощи ищут настоящие маршруты по улицам",
        "პირდაპირი მანძილი გზით მანძილის მხოლოდ ქვედა ზღვარია. სასწრაფოს ლაბორატორიაში ნამდვილი მარშრუტები იძებნება ქუჩებით",
      ),
    },
  },
  {
    id: "g2",
    domain: "geometry",
    skill: "trig",
    difficulty: 2,
    type: "mc",
    choices: ["\\frac{8}{17}", "\\frac{15}{17}", "\\frac{8}{15}", "\\frac{15}{8}"],
    answer: 1,
    figure: { kind: "triangle", a: 15, b: 8, labels: { a: "15", b: "8", c: "17" }, vertices: true },
    stem: l(
      "In right triangle $ABC$, angle $C$ is the right angle, $AC = 8$, $BC = 15$ and $AB = 17$. What is $\\sin A$?",
      "В прямоугольном треугольнике $ABC$ угол $C$ прямой, $AC = 8$, $BC = 15$ и $AB = 17$. Чему равен $\\sin A$?",
      "მართკუთხა $ABC$ სამკუთხედში $C$ კუთხე მართია, $AC = 8$, $BC = 15$ და $AB = 17$. რისი ტოლია $\\sin A$?",
    ),
    steps: [
      l(
        "Sine is the opposite side over the hypotenuse.",
        "Синус — это отношение противолежащего катета к гипотенузе.",
        "სინუსი არის მოპირდაპირე კათეტის შეფარდება ჰიპოტენუზასთან.",
      ),
      l(
        "The side opposite $A$ is $BC = 15$, and the hypotenuse is $AB = 17$.",
        "Против угла $A$ лежит $BC = 15$, а гипотенуза — $AB = 17$.",
        "$A$ კუთხის მოპირდაპირე გვერდია $BC = 15$, ჰიპოტენუზა კი — $AB = 17$.",
      ),
      l("$\\sin A = \\frac{15}{17}$.", "$\\sin A = \\frac{15}{17}$.", "$\\sin A = \\frac{15}{17}$."),
    ],
    fast: l(
      "Sine takes the opposite side, cosine the adjacent one; both divide by the hypotenuse.",
      "Синусу нужен противолежащий катет, косинусу — прилежащий; оба делятся на гипотенузу.",
      "სინუსს სჭირდება მოპირდაპირე კათეტი, კოსინუსს — მიმდებარე; ორივე იყოფა ჰიპოტენუზაზე.",
    ),
  },
  {
    id: "g3",
    domain: "geometry",
    skill: "trig",
    difficulty: 3,
    type: "grid",
    answer: 35,
    stem: l(
      "In the equation $\\sin(x^\\circ) = \\cos\\big((2x - 15)^\\circ\\big)$, $0 < x < 90$. What is the value of $x$?",
      "В уравнении $\\sin(x^\\circ) = \\cos\\big((2x - 15)^\\circ\\big)$ известно, что $0 < x < 90$. Чему равно $x$?",
      "განტოლებაში $\\sin(x^\\circ) = \\cos\\big((2x - 15)^\\circ\\big)$ ცნობილია, რომ $0 < x < 90$. რისი ტოლია $x$?",
    ),
    steps: [
      l(
        "$\\sin\\theta = \\cos(90^\\circ - \\theta)$: the sine of an angle equals the cosine of its complement.",
        "$\\sin\\theta = \\cos(90^\\circ - \\theta)$: синус угла равен косинусу дополнительного угла.",
        "$\\sin\\theta = \\cos(90^\\circ - \\theta)$: კუთხის სინუსი მისი დამატებითი კუთხის კოსინუსის ტოლია.",
      ),
      l(
        "So the two angles add to $90^\\circ$: $x + 2x - 15 = 90$.",
        "Значит, углы в сумме дают $90^\\circ$: $x + 2x - 15 = 90$.",
        "ე.ი. ორი კუთხის ჯამია $90^\\circ$: $x + 2x - 15 = 90$.",
      ),
      l("$3x = 105$, so $x = 35$.", "$3x = 105$, откуда $x = 35$.", "$3x = 105$, ე.ი. $x = 35$."),
    ],
  },
  {
    id: "g4",
    domain: "geometry",
    skill: "circles",
    difficulty: 2,
    type: "mc",
    choices: ["2\\pi", "4\\pi", "8\\pi", "18\\pi"],
    answer: 1,
    figure: { kind: "circle", angle: 80, mode: "arc", radiusLabel: "9" },
    stem: l(
      "In the circle shown, the radius is 9 and the central angle is $80^\\circ$. What is the length of the highlighted arc?",
      "Радиус окружности на рисунке равен 9, центральный угол — $80^\\circ$. Найдите длину выделенной дуги.",
      "ნახაზზე წრეწირის რადიუსია 9, ცენტრალური კუთხე კი — $80^\\circ$. იპოვეთ გამოყოფილი რკალის სიგრძე.",
    ),
    steps: [
      l(
        "The whole circumference is $2\\pi r = 18\\pi$.",
        "Длина всей окружности: $2\\pi r = 18\\pi$.",
        "მთელი წრეწირის სიგრძეა $2\\pi r = 18\\pi$.",
      ),
      l(
        "The arc is $\\frac{80}{360} = \\frac{2}{9}$ of the circle.",
        "Дуга составляет $\\frac{80}{360} = \\frac{2}{9}$ окружности.",
        "რკალი წრეწირის $\\frac{80}{360} = \\frac{2}{9}$ ნაწილია.",
      ),
      l(
        "$\\frac{2}{9} \\cdot 18\\pi = 4\\pi$.",
        "$\\frac{2}{9} \\cdot 18\\pi = 4\\pi$.",
        "$\\frac{2}{9} \\cdot 18\\pi = 4\\pi$.",
      ),
    ],
  },
  {
    id: "g5",
    domain: "geometry",
    skill: "circles",
    difficulty: 3,
    type: "grid",
    answer: 6,
    stem: l(
      "A circle in the $xy$-plane has the equation $x^2 + y^2 - 6x + 10y = 2$. What is the radius of the circle?",
      "Окружность на плоскости $xy$ задана уравнением $x^2 + y^2 - 6x + 10y = 2$. Найдите её радиус.",
      "$xy$ სიბრტყეზე წრეწირი მოცემულია განტოლებით $x^2 + y^2 - 6x + 10y = 2$. იპოვეთ მისი რადიუსი.",
    ),
    steps: [
      l(
        "Complete the square: $(x^2 - 6x + 9) + (y^2 + 10y + 25) = 2 + 9 + 25$.",
        "Выделите полные квадраты: $(x^2 - 6x + 9) + (y^2 + 10y + 25) = 2 + 9 + 25$.",
        "გამოყავით სრული კვადრატები: $(x^2 - 6x + 9) + (y^2 + 10y + 25) = 2 + 9 + 25$.",
      ),
      l(
        "This is $(x - 3)^2 + (y + 5)^2 = 36$.",
        "Получаем $(x - 3)^2 + (y + 5)^2 = 36$.",
        "ვიღებთ $(x - 3)^2 + (y + 5)^2 = 36$.",
      ),
      l("$r^2 = 36$, so $r = 6$.", "$r^2 = 36$, значит $r = 6$.", "$r^2 = 36$, ე.ი. $r = 6$."),
    ],
    fast: l(
      "For $x^2 + y^2 + Dx + Ey = F$: $r^2 = F + \\left(\\frac{D}{2}\\right)^2 + \\left(\\frac{E}{2}\\right)^2$.",
      "Для $x^2 + y^2 + Dx + Ey = F$: $r^2 = F + \\left(\\frac{D}{2}\\right)^2 + \\left(\\frac{E}{2}\\right)^2$.",
      "$x^2 + y^2 + Dx + Ey = F$-სთვის: $r^2 = F + \\left(\\frac{D}{2}\\right)^2 + \\left(\\frac{E}{2}\\right)^2$.",
    ),
  },
  {
    id: "g6",
    domain: "geometry",
    skill: "volume",
    difficulty: 1,
    type: "mc",
    choices: ["15\\pi", "30\\pi", "45\\pi", "90\\pi"],
    answer: 2,
    stem: l(
      "A cylindrical water tank has a radius of 3 metres and a height of 5 metres. What is its volume, in cubic metres?",
      "Цилиндрический бак для воды имеет радиус 3 метра и высоту 5 метров. Каков его объём в кубических метрах?",
      "წყლის ცილინდრული ავზის რადიუსია 3 მეტრი, სიმაღლე კი — 5 მეტრი. რისი ტოლია მისი მოცულობა კუბურ მეტრებში?",
    ),
    steps: [
      l(
        "Volume of a cylinder: $V = \\pi r^2 h$.",
        "Объём цилиндра: $V = \\pi r^2 h$.",
        "ცილინდრის მოცულობა: $V = \\pi r^2 h$.",
      ),
      l(
        "$V = \\pi \\cdot 3^2 \\cdot 5 = 45\\pi$.",
        "$V = \\pi \\cdot 3^2 \\cdot 5 = 45\\pi$.",
        "$V = \\pi \\cdot 3^2 \\cdot 5 = 45\\pi$.",
      ),
      l(
        "$30\\pi$ is the trap from using $2r$ instead of $r^2$.",
        "$30\\pi$ — ловушка: $2r$ вместо $r^2$.",
        "$30\\pi$ მახეა: $r^2$-ის ნაცვლად აღებულია $2r$.",
      ),
    ],
  },
  {
    id: "g7",
    domain: "geometry",
    skill: "volume",
    difficulty: 2,
    type: "grid",
    answer: 27,
    stem: l(
      "The edge length of a cube is tripled. The volume of the new cube is how many times the volume of the original cube?",
      "Ребро куба увеличили в 3 раза. Во сколько раз объём нового куба больше объёма исходного?",
      "კუბის წიბო 3-ჯერ გაზარდეს. რამდენჯერ მეტია ახალი კუბის მოცულობა საწყისი კუბის მოცულობაზე?",
    ),
    steps: [
      l("Volume of a cube: $V = s^3$.", "Объём куба: $V = s^3$.", "კუბის მოცულობა: $V = s^3$."),
      l(
        "With edge $3s$: $(3s)^3 = 27s^3$.",
        "С ребром $3s$: $(3s)^3 = 27s^3$.",
        "$3s$ წიბოთი: $(3s)^3 = 27s^3$.",
      ),
      l(
        "So the volume is $27$ times larger.",
        "Значит, объём больше в $27$ раз.",
        "მაშასადამე, მოცულობა $27$-ჯერ მეტია.",
      ),
    ],
    fast: l(
      "Lengths scale by $k$, areas by $k^2$, volumes by $k^3$.",
      "Длины умножаются на $k$, площади — на $k^2$, объёмы — на $k^3$.",
      "სიგრძეები მრავლდება $k$-ზე, ფართობები — $k^2$-ზე, მოცულობები — $k^3$-ზე.",
    ),
  },
  {
    id: "g8",
    domain: "geometry",
    skill: "angles",
    difficulty: 1,
    type: "mc",
    choices: ["10", "26", "30", "50"],
    answer: 2,
    stem: l(
      "Two parallel lines are cut by a transversal. Two same-side interior angles measure $(3x + 10)^\\circ$ and $(2x + 20)^\\circ$. What is the value of $x$?",
      "Две параллельные прямые пересечены секущей. Два внутренних односторонних угла равны $(3x + 10)^\\circ$ и $(2x + 20)^\\circ$. Чему равно $x$?",
      "ორი პარალელური წრფე გადაკვეთილია მკვეთით. ორი შიდა ცალმხრივი კუთხეა $(3x + 10)^\\circ$ და $(2x + 20)^\\circ$. რისი ტოლია $x$?",
    ),
    steps: [
      l(
        "Same-side interior angles are supplementary: they add to $180^\\circ$.",
        "Внутренние односторонние углы в сумме дают $180^\\circ$.",
        "შიდა ცალმხრივი კუთხეების ჯამია $180^\\circ$.",
      ),
      l(
        "$3x + 10 + 2x + 20 = 180$, so $5x = 150$.",
        "$3x + 10 + 2x + 20 = 180$, откуда $5x = 150$.",
        "$3x + 10 + 2x + 20 = 180$, ე.ი. $5x = 150$.",
      ),
      l(
        "$x = 30$. Check: $100^\\circ + 80^\\circ = 180^\\circ$.",
        "$x = 30$. Проверка: $100^\\circ + 80^\\circ = 180^\\circ$.",
        "$x = 30$. შემოწმება: $100^\\circ + 80^\\circ = 180^\\circ$.",
      ),
    ],
    fast: l(
      "Setting the angles equal gives $x = 10$, the trap. Equal angles come from alternate pairs, not same-side ones.",
      "Если приравнять углы, получится $x = 10$ — ловушка. Равны накрест лежащие углы, а не односторонние.",
      "კუთხეების გატოლება იძლევა $x = 10$-ს, რაც მახეა. ტოლია შიდა ჯვარედინი კუთხეები და არა ცალმხრივი.",
    ),
  },
  {
    id: "g9",
    domain: "geometry",
    skill: "triangles",
    difficulty: 2,
    type: "grid",
    answer: 20,
    stem: l(
      "Triangle $ABC$ is similar to triangle $DEF$, with $A$, $B$ and $C$ corresponding to $D$, $E$ and $F$. If $AB = 6$, $DE = 15$ and $BC = 8$, what is $EF$?",
      "Треугольник $ABC$ подобен треугольнику $DEF$, причём $A$, $B$ и $C$ соответствуют $D$, $E$ и $F$. Если $AB = 6$, $DE = 15$ и $BC = 8$, чему равно $EF$?",
      "$ABC$ სამკუთხედი $DEF$ სამკუთხედის მსგავსია, ამასთან $A$, $B$ და $C$ შეესაბამება $D$, $E$ და $F$ წვეროებს. თუ $AB = 6$, $DE = 15$ და $BC = 8$, რისი ტოლია $EF$?",
    ),
    steps: [
      l(
        "The scale factor is $\\frac{DE}{AB} = \\frac{15}{6} = 2.5$.",
        "Коэффициент подобия: $\\frac{DE}{AB} = \\frac{15}{6} = 2{,}5$.",
        "მსგავსების კოეფიციენტია $\\frac{DE}{AB} = \\frac{15}{6} = 2{,}5$.",
      ),
      l(
        "$EF$ corresponds to $BC$: $EF = 8 \\cdot 2.5 = 20$.",
        "$EF$ соответствует $BC$: $EF = 8 \\cdot 2{,}5 = 20$.",
        "$EF$ შეესაბამება $BC$-ს: $EF = 8 \\cdot 2{,}5 = 20$.",
      ),
    ],
  },
  {
    id: "g10",
    domain: "geometry",
    skill: "circles",
    difficulty: 3,
    type: "mc",
    choices: ["6\\pi", "12\\pi", "16\\pi", "24\\pi"],
    answer: 3,
    figure: { kind: "circle", angle: 135, mode: "sector" },
    stem: l(
      "A circle has an area of $64\\pi$. A sector of the circle has a central angle of $135^\\circ$. What is the area of the sector?",
      "Площадь круга равна $64\\pi$. Центральный угол сектора этого круга — $135^\\circ$. Найдите площадь сектора.",
      "წრის ფართობია $64\\pi$. ამ წრის სექტორის ცენტრალური კუთხეა $135^\\circ$. იპოვეთ სექტორის ფართობი.",
    ),
    steps: [
      l(
        "The sector is $\\frac{135}{360} = \\frac{3}{8}$ of the circle.",
        "Сектор — это $\\frac{135}{360} = \\frac{3}{8}$ круга.",
        "სექტორი წრის $\\frac{135}{360} = \\frac{3}{8}$ ნაწილია.",
      ),
      l(
        "Its area is $\\frac{3}{8} \\cdot 64\\pi = 24\\pi$.",
        "Его площадь: $\\frac{3}{8} \\cdot 64\\pi = 24\\pi$.",
        "მისი ფართობია $\\frac{3}{8} \\cdot 64\\pi = 24\\pi$.",
      ),
      l(
        "$6\\pi$ is the arc length (with $r = 8$), not the area.",
        "$6\\pi$ — это длина дуги (при $r = 8$), а не площадь.",
        "$6\\pi$ რკალის სიგრძეა ($r = 8$-ისას) და არა ფართობი.",
      ),
    ],
    fast: l(
      "You never need the radius: take the fraction of the full area directly.",
      "Радиус не нужен: сразу возьмите нужную долю площади круга.",
      "რადიუსი საჭირო არ არის: პირდაპირ აიღეთ წრის ფართობის შესაბამისი ნაწილი.",
    ),
  },
];

export const BY_ID: Record<string, Question> = Object.fromEntries(BANK.map((q) => [q.id, q]));

export const SKILL_NAMES: Record<SkillId, L> = {
  "linear-eq": l("Linear equations", "Линейные уравнения", "წრფივი განტოლებები"),
  "linear-ineq": l("Linear inequalities", "Линейные неравенства", "წრფივი უტოლობები"),
  systems: l("Systems of equations", "Системы уравнений", "განტოლებათა სისტემები"),
  "linear-fn": l("Linear functions", "Линейные функции", "წრფივი ფუნქციები"),
  quadratics: l("Quadratics", "Квадратные уравнения", "კვადრატული განტოლებები"),
  exponential: l("Exponential models", "Показательные модели", "მაჩვენებლიანი მოდელები"),
  functions: l("Function notation", "Запись функций", "ფუნქციის ჩანაწერი"),
  expressions: l("Equivalent expressions", "Тождественные выражения", "ტოლფასი გამოსახულებები"),
  polynomials: l("Polynomials", "Многочлены", "მრავალწევრები"),
  ratios: l("Ratios and rates", "Отношения и пропорции", "შეფარდებები და პროპორციები"),
  percent: l("Percentages", "Проценты", "პროცენტები"),
  units: l("Units and conversions", "Единицы измерения", "ერთეულები და გადაყვანა"),
  statistics: l("Mean and median", "Среднее и медиана", "საშუალო და მედიანა"),
  probability: l("Probability", "Вероятность", "ალბათობა"),
  scatter: l("Scatterplots", "Диаграммы рассеяния", "გაფანტვის დიაგრამები"),
  inference: l("Sampling and inference", "Выборки и выводы", "შერჩევა და დასკვნები"),
  triangles: l("Triangles", "Треугольники", "სამკუთხედები"),
  trig: l(
    "Right-triangle trigonometry",
    "Тригонометрия прямоугольного треугольника",
    "მართკუთხა სამკუთხედის ტრიგონომეტრია",
  ),
  circles: l("Circles", "Окружности", "წრეწირები"),
  volume: l("Area and volume", "Площадь и объём", "ფართობი და მოცულობა"),
  angles: l("Lines and angles", "Прямые и углы", "წრფეები და კუთხეები"),
};

export function questionsIn(domain: Domain): Question[] {
  return BANK.filter((q) => q.domain === domain);
}
