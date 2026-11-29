export const BUILTIN_TOOL_HTML: Record<string, string> = {
  timeline: `<!DOCTYPE html>
<html lang="uk">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Лічба років в історії</title>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; font-family: system-ui, -apple-system, sans-serif; }
    body { background: #F2EBE6; color: #3E2723; padding: 24px; line-height: 1.5; }
    .grid { max-width: 820px; margin: 0 auto; display: grid; gap: 18px; }
    .card { background: #fff; border: 1px solid #d7c3ae; border-radius: 12px; padding: 22px; }
    h1, h2 { font-size: 1.3rem; margin-bottom: 8px; }
    .sub { color: #6D4C41; font-size: 0.92rem; margin-bottom: 16px; }
    .row { display: flex; gap: 10px; flex-wrap: wrap; align-items: center; margin-bottom: 12px; }
    input, select { padding: 9px 12px; border: 1px solid #d7c3ae; border-radius: 8px; font-size: 1rem; background: #FAF8F6; color: #3E2723; }
    button { padding: 9px 16px; border: none; border-radius: 8px; background: #A0522D; color: #F2EBE6; font-weight: 600; cursor: pointer; }
    button.secondary { background: #E8D9C5; color: #3E2723; border: 1px solid #d7c3ae; }
    .result { padding: 12px 14px; background: #F2EBE6; border-radius: 8px; font-weight: 600; font-variant-numeric: tabular-nums; }
  </style>
</head>
<body>
  <div class="grid">
    <div class="card">
      <h1>Тренажер: лічба років до н. е. та н. е.</h1>
      <p class="sub">Розв’яжіть хронологічну задачу. Пам’ятайте: у лічбі років нульового року немає, тому різниця між датами різних ер обчислюється за формулою A + B − 1 (або безпосереднім переходом через 1 рік н. е.).</p>
      <div id="taskText" style="font-size:1.1rem; font-weight:600; margin-bottom:14px;"></div>
      <div class="row">
        <input type="number" id="ansInput" placeholder="Відповідь (років)" />
        <button id="checkTask">Перевірити</button>
        <button class="secondary" id="nextTask">Нова задача</button>
      </div>
      <div class="result" id="taskFeedback">Введіть число та натисніть «Перевірити»</div>
    </div>

    <div class="card">
      <h2>Визначення століття за роком</h2>
      <div class="row">
        <input type="number" id="yearInput" value="1648" min="1" max="2100" />
        <select id="eraSelect">
          <option value="ad">н. е.</option>
          <option value="bc">до н. е.</option>
        </select>
        <button id="calcCentury">Визначити століття</button>
      </div>
      <div class="result" id="centuryOut">1648 р. н. е. — XVII століття (друга половина)</div>
    </div>
  </div>

  <script>
    const roman = ["", "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII", "XIII", "XIV", "XV", "XVI", "XVII", "XVIII", "XIX", "XX", "XXI"];
    let currentAnswer = 0;

    function generateTask() {
      const y1 = Math.floor(Math.random() * 600) + 50;
      const y2 = Math.floor(Math.random() * 1900) + 100;
      const crossEra = Math.random() > 0.35;
      if (crossEra) {
        currentAnswer = y1 + y2 - 1;
        document.getElementById("taskText").textContent =
          "Скільки років минуло від " + y1 + " р. до н. е. до " + y2 + " р. н. е.?";
      } else {
        const a = Math.min(y1, y2);
        const b = Math.max(y1, y2) + 25;
        currentAnswer = b - a;
        document.getElementById("taskText").textContent =
          "Скільки років минуло між " + a + " р. н. е. та " + b + " р. н. е.?";
      }
      document.getElementById("ansInput").value = "";
      document.getElementById("taskFeedback").textContent = "Введіть відповідь";
    }

    document.getElementById("checkTask").addEventListener("click", () => {
      const val = Number(document.getElementById("ansInput").value);
      const fb = document.getElementById("taskFeedback");
      if (val === currentAnswer) {
        fb.textContent = "Правильно! Відповідь: " + currentAnswer + " років.";
        fb.style.color = "#2E7D32";
      } else {
        fb.textContent = "Не зовсім. Спробуйте ще раз (перевірте, чи події в різних ерах: A + B − 1).";
        fb.style.color = "#C62828";
      }
    });

    document.getElementById("nextTask").addEventListener("click", () => {
      document.getElementById("taskFeedback").style.color = "#3E2723";
      generateTask();
    });

    document.getElementById("calcCentury").addEventListener("click", () => {
      const y = Math.max(1, Number(document.getElementById("yearInput").value) || 1);
      const era = document.getElementById("eraSelect").value;
      const c = Math.ceil(y / 100);
      const rom = roman[c] || c;
      const rem = y % 100 === 0 ? 100 : y % 100;
      const half = era === "ad"
        ? (rem <= 50 ? "перша половина" : "друга половина")
        : (rem > 50 ? "перша половина" : "друга половина");
      document.getElementById("centuryOut").textContent =
        y + " р. " + (era === "ad" ? "н. е." : "до н. е.") + " — " + rom + " століття (" + half + ")";
    });

    generateTask();
  </script>
</body>
</html>`,

  'figures-quiz': `<!DOCTYPE html>
<html lang="uk">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Вгадай діяча за фактами</title>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; font-family: system-ui, -apple-system, sans-serif; }
    body { background: #F2EBE6; color: #3E2723; padding: 24px; line-height: 1.5; }
    .card { max-width: 700px; margin: 0 auto; background: #fff; border: 1px solid #d7c3ae; border-radius: 12px; padding: 24px; }
    .top { display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px; color: #6D4C41; font-size: 0.92rem; }
    h1 { font-size: 1.4rem; margin-bottom: 14px; }
    .clue { padding: 12px 14px; background: #F2EBE6; border-radius: 8px; margin-bottom: 10px; }
    .options { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin: 18px 0; }
    @media (max-width: 560px) { .options { grid-template-columns: 1fr; } }
    button { padding: 11px 14px; border: 1px solid #d7c3ae; background: #fff; color: #3E2723; border-radius: 8px; font-weight: 600; cursor: pointer; text-align: left; }
    button.primary { background: #A0522D; color: #F2EBE6; border-color: #A0522D; text-align: center; }
    button.correct { background: #E8F5E9; border-color: #2E7D32; color: #1B5E20; }
    button.wrong { background: #FFEBEE; border-color: #C62828; color: #B71C1C; }
    .actions { display: flex; gap: 10px; flex-wrap: wrap; }
  </style>
</head>
<body>
  <div class="card">
    <div class="top">
      <span id="counter">Картка 1 з 4</span>
      <span id="score">Рахунок: 0</span>
    </div>
    <h1>Хто ця історична постать?</h1>
    <div id="clues"></div>
    <div class="options" id="options"></div>
    <div class="actions">
      <button id="hintBtn">Показати ще підказку</button>
      <button class="primary" id="nextBtn">Наступна постать →</button>
    </div>
  </div>

  <script>
    const deck = [
      {
        name: "Княгиня Ольга",
        clues: [
          "Здійснила першу в Київській Русі податкову реформу (установила уроки й погости).",
          "Очолила дипломатичне посольство до Константинополя у 957 році.",
          "Мати князя Святослава Ігоровича."
        ],
        choices: ["Княгиня Ольга", "Анна Ярославна", "Роксолана", "Єлизавета Ярославна"]
      },
      {
        name: "Богдан Хмельницький",
        clues: [
          "Отримав освіту в єзуїтській колегії, служив чигиринським сотником.",
          "Уклав Зборівський та Білоцерківський договори.",
          "Очолив Національно-визвольну війну українського народу 1648 року."
        ],
        choices: ["Іван Мазепа", "Богдан Хмельницький", "Петро Сагайдачний", "Пилип Орлик"]
      },
      {
        name: "Михайло Грушевський",
        clues: [
          "Автор фундаментальної десятитомної праці «Історія України-Руси».",
          "У 1917 році очолив Українську Центральну Раду.",
          "Очолював Наукове товариство імені Шевченка у Львові."
        ],
        choices: ["Володимир Винниченко", "Михайло Грушевський", "Симон Петлюра", "Павло Скоропадський"]
      },
      {
        name: "Пилип Орлик",
        clues: [
          "Обіймав посаду генерального писаря за гетьмана Івана Мазепи.",
          "У 1710 році обраний гетьманом Війська Запорозького у вигнанні.",
          "Співавтор документа «Пакти і Конституції прав і вольностей Війська Запорозького»."
        ],
        choices: ["Пилип Орлик", "Кирило Розумовський", "Іван Скоропадський", "Данило Апостол"]
      }
    ];

    let idx = 0;
    let visibleClues = 1;
    let score = 0;
    let answered = false;

    function render() {
      const item = deck[idx];
      document.getElementById("counter").textContent = "Картка " + (idx + 1) + " з " + deck.length;
      document.getElementById("score").textContent = "Рахунок: " + score;

      const cluesEl = document.getElementById("clues");
      cluesEl.innerHTML = "";
      item.clues.slice(0, visibleClues).forEach((c, i) => {
        const div = document.createElement("div");
        div.className = "clue";
        div.textContent = "Підказка " + (i + 1) + ": " + c;
        cluesEl.appendChild(div);
      });

      const optsEl = document.getElementById("options");
      optsEl.innerHTML = "";
      item.choices.forEach((choice) => {
        const btn = document.createElement("button");
        btn.textContent = choice;
        btn.addEventListener("click", () => {
          if (answered) return;
          answered = true;
          if (choice === item.name) {
            btn.classList.add("correct");
            score += Math.max(1, 4 - visibleClues);
          } else {
            btn.classList.add("wrong");
            Array.from(optsEl.children).forEach(b => {
              if (b.textContent === item.name) b.classList.add("correct");
            });
          }
          document.getElementById("score").textContent = "Рахунок: " + score;
        });
        optsEl.appendChild(btn);
      });

      document.getElementById("hintBtn").disabled = visibleClues >= item.clues.length;
    }

    document.getElementById("hintBtn").addEventListener("click", () => {
      if (visibleClues < deck[idx].clues.length) {
        visibleClues++;
        render();
      }
    });

    document.getElementById("nextBtn").addEventListener("click", () => {
      idx = (idx + 1) % deck.length;
      visibleClues = 1;
      answered = false;
      render();
    });

    render();
  </script>
</body>
</html>`,

  'law-simulator': `<!DOCTYPE html>
<html lang="uk">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Правовий симулятор</title>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; font-family: system-ui, -apple-system, sans-serif; }
    body { background: #F2EBE6; color: #3E2723; padding: 24px; line-height: 1.55; }
    .wrap { max-width: 760px; margin: 0 auto; background: #fff; border: 1px solid #d7c3ae; border-radius: 12px; padding: 24px; }
    h1 { font-size: 1.4rem; margin-bottom: 6px; }
    .meta { color: #6D4C41; font-size: 0.9rem; margin-bottom: 16px; }
    .case-box { background: #F2EBE6; border-radius: 10px; padding: 16px; margin-bottom: 18px; font-size: 1.05rem; }
    .choices { display: grid; gap: 10px; margin-bottom: 16px; }
    button.choice { text-align: left; padding: 12px 14px; border: 1px solid #d7c3ae; background: #fff; color: #3E2723; border-radius: 8px; cursor: pointer; font-weight: 500; font-size: 0.96rem; }
    button.choice:hover { border-color: #A0522D; }
    button.choice.ok { border-color: #2E7D32; background: #E8F5E9; }
    button.choice.bad { border-color: #C62828; background: #FFEBEE; }
    .explain { padding: 14px; border: 1px solid #d7c3ae; border-radius: 8px; margin-bottom: 16px; background: #FAF8F6; display: none; }
    button.next { padding: 10px 18px; border: none; border-radius: 8px; background: #A0522D; color: #F2EBE6; font-weight: 600; cursor: pointer; }
  </style>
</head>
<body>
  <div class="wrap">
    <h1>Правовий симулятор: розбір життєвих ситуацій</h1>
    <p class="meta" id="caseMeta"></p>
    <div class="case-box" id="caseText"></div>
    <div class="choices" id="choices"></div>
    <div class="explain" id="explain"></div>
    <button class="next" id="nextBtn">Наступна ситуація →</button>
  </div>

  <script>
    const cases = [
      {
        meta: "Ситуація 1 з 3 · Галузь права та дієздатність",
        text: "15-річний Максим уклав договір купівлі-продажу дорогого велосипеда без відома батьків. За яких умов такий правочин є чинним?",
        options: [
          "Правочин чинний автоматично, адже Максим має паспорт",
          "Неповнолітня особа (14–18 років) вчиняє такі правочини лише за згодою батьків або піклувальників",
          "Особи до 18 років не мають права здійснювати жодних покупок"
        ],
        correct: 1,
        explanation: "Згідно з Цивільним кодексом України, неповнолітні (14–18 років) мають неповну цивільну дієздатність: самостійно розпоряджаються своїм заробітком чи стипендією, але великі договори потребують згоди батьків."
      },
      {
        meta: "Ситуація 2 з 3 · Трудові права неповнолітніх",
        text: "16-річна Олена влаштувалася на літню роботу в кав’ярню. Роботодавець вимагає працювати по 40 годин на тиждень, включно з нічними змінами. Чи правомірна така вимога?",
        options: [
          "Так, якщо Олена підписала заяву про згоду",
          "Ні: для працівників 16–18 років установлено скорочену тривалість (до 36 год/тиждень) і заборонено нічні зміни",
          "Так, у літній період обмежень немає"
        ],
        correct: 1,
        explanation: "Кодекс законів про працю України гарантує неповнолітнім скорочений робочий час (до 36 годин на тиждень для 16–18 років) та забороняє залучати їх до нічних, надурочних робіт і роботи у вихідні."
      },
      {
        meta: "Ситуація 3 з 3 · Адміністративна чи кримінальна відповідальність",
        text: "15-річний підліток перейшов дорогу на червоне світло світлофора. Який вид юридичної відповідальності настає?",
        options: [
          "Адміністративна відповідальність настає з 16 років; до 16 років можуть застосовуватися заходи виховного впливу та відповідальність батьків",
          "Кримінальна відповідальність зі штрафом",
          "Дисциплінарна відповідальність від школи"
        ],
        correct: 0,
        explanation: "За загальним правилом КУпАП адміністративна відповідальність настає з 16-річного віку. До 16 років за неналежне виховання можуть відповідати батьки (ст. 184 КУпАП)."
      }
    ];

    let idx = 0;

    function render() {
      const c = cases[idx];
      document.getElementById("caseMeta").textContent = c.meta;
      document.getElementById("caseText").textContent = c.text;
      const explain = document.getElementById("explain");
      explain.style.display = "none";
      explain.textContent = c.explanation;

      const list = document.getElementById("choices");
      list.innerHTML = "";
      c.options.forEach((opt, i) => {
        const btn = document.createElement("button");
        btn.className = "choice";
        btn.textContent = opt;
        btn.addEventListener("click", () => {
          Array.from(list.children).forEach((el, j) => {
            el.disabled = true;
            if (j === c.correct) el.classList.add("ok");
            else if (j === i) el.classList.add("bad");
          });
          explain.style.display = "block";
        });
        list.appendChild(btn);
      });
    }

    document.getElementById("nextBtn").addEventListener("click", () => {
      idx = (idx + 1) % cases.length;
      render();
    });

    render();
  </script>
</body>
</html>`,

  fishbone: `<!DOCTYPE html>
<html lang="uk">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Діаграма Ісікави (Фішбоун)</title>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; font-family: system-ui, -apple-system, sans-serif; }
    body { background: #F2EBE6; color: #3E2723; padding: 24px; line-height: 1.5; }
    .wrap { max-width: 980px; margin: 0 auto; background: #fff; border: 1px solid #d7c3ae; border-radius: 12px; padding: 24px; }
    .head-row { display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 12px; margin-bottom: 18px; }
    h1 { font-size: 1.35rem; }
    .board { display: grid; grid-template-columns: 1fr 1fr 220px; gap: 16px; align-items: stretch; }
    @media (max-width: 820px) { .board { grid-template-columns: 1fr; } }
    .col { display: flex; flex-direction: column; gap: 12px; }
    .bone { border: 1px solid #d7c3ae; border-radius: 10px; padding: 12px; background: #F2EBE6; }
    .bone-title { font-size: 0.85rem; font-weight: 700; color: #A0522D; margin-bottom: 6px; }
    textarea { width: 100%; border: 1px solid #d7c3ae; border-radius: 6px; padding: 8px; font-size: 0.9rem; resize: vertical; background: #fff; color: #3E2723; }
    .head-box { border: 2px solid #A0522D; border-radius: 10px; padding: 14px; background: #E8D9C5; display: flex; flex-direction: column; justify-content: space-between; }
    .tail-box { margin-top: 16px; border: 1px solid #2E7D32; background: #E8F5E9; border-radius: 10px; padding: 14px; }
    button { padding: 8px 14px; border: 1px solid #d7c3ae; background: #E8D9C5; color: #3E2723; border-radius: 8px; cursor: pointer; font-weight: 600; }
    @media print { button { display: none; } }
  </style>
</head>
<body>
  <div class="wrap">
    <div class="head-row">
      <div>
        <h1>Діаграма Ісікави (Фішбоун)</h1>
        <p style="color:#6D4C41; font-size:0.9rem;">Редагуйте причини, факти та висновок безпосередньо у блоках схеми.</p>
      </div>
      <div style="display:flex; gap:8px;">
        <button id="clearBtn">Очистити шаблон</button>
        <button id="printBtn">Друк / PDF</button>
      </div>
    </div>

    <div class="board">
      <div class="col">
        <div class="bone">
          <div class="bone-title">Причина 1 (Економіка)</div>
          <textarea rows="3" id="c1">Податковий тиск, панщина та обмеження прав міщан і козацтва в Речі Посполитій</textarea>
        </div>
        <div class="bone">
          <div class="bone-title">Причина 2 (Соціальна сфера)</div>
          <textarea rows="3" id="c2">Покозачення селянства та зростання ролі реєстрового й низового козацтва</textarea>
        </div>
      </div>

      <div class="col">
        <div class="bone">
          <div class="bone-title">Причина 3 (Релігія та культура)</div>
          <textarea rows="3" id="c3">Наступ на православну церкву та боротьба за збереження культурної ідентичності</textarea>
        </div>
        <div class="bone">
          <div class="bone-title">Привід / Безпосередні факти</div>
          <textarea rows="3" id="c4">Конфлікт на хуторі Суботів та перемога під Жовтими Водами (1648 р.)</textarea>
        </div>
      </div>

      <div class="head-box">
        <div>
          <div class="bone-title">Голова (Проблема / Подія)</div>
          <textarea rows="5" id="head">Чому Національно-визвольна війна 1648 р. охопила більшість українських земель?</textarea>
        </div>
      </div>
    </div>

    <div class="tail-box">
      <div class="bone-title" style="color:#1B5E20;">Хвіст (Висновок)</div>
      <textarea rows="2" id="tail">Поєднання соціального, національного та релігійного чинників перетворило козацьке повстання на загальнонародну війну та привело до створення Української козацької держави.</textarea>
    </div>
  </div>

  <script>
    document.getElementById("clearBtn").addEventListener("click", () => {
      ["c1", "c2", "c3", "c4", "head", "tail"].forEach(id => {
        document.getElementById(id).value = "";
      });
    });
    document.getElementById("printBtn").addEventListener("click", () => window.print());
  </script>
</body>
</html>`,
};
