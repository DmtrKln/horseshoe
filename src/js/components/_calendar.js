// Календарь бронирования (Заезд / Выезд).
// Рендерится динамически и «листается» по месяцам через стрелки в шапке.
// Разметка: <div class="bunnert__calendar" data-calendar data-selected="12 Октября, 2024"></div>

const MONTHS_NOM = [
  "Январь",
  "Февраль",
  "Март",
  "Апрель",
  "Май",
  "Июнь",
  "Июль",
  "Август",
  "Сентябрь",
  "Октябрь",
  "Ноябрь",
  "Декабрь",
];

const MONTHS_GEN = [
  "Января",
  "Февраля",
  "Марта",
  "Апреля",
  "Мая",
  "Июня",
  "Июля",
  "Августа",
  "Сентября",
  "Октября",
  "Ноября",
  "Декабря",
];

const WEEK = ["Пн", "Вт", "Ср", "Чт", "Пт", "Сб", "Вс"];

const CHEVRON_LEFT = `<svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M8.75 3.5 5.25 7l3.5 3.5" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const CHEVRON_RIGHT = `<svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="m5.25 3.5 3.5 3.5-3.5 3.5" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

// "12 Октября, 2024" -> { day, month(0-11), year }
const parseDate = (str) => {
  if (!str) return null;
  const m = str.match(/^(\d{1,2})\s+([А-Яа-яЁё]+),?\s+(\d{4})$/);
  if (!m) return null;
  const monthIndex = MONTHS_GEN.findIndex(
    (name) => name.toLowerCase() === m[2].toLowerCase()
  );
  if (monthIndex === -1) return null;
  return { day: +m[1], month: monthIndex, year: +m[3] };
};

const formatDate = (day, month, year) =>
  `${day} ${MONTHS_GEN[month]}, ${year}`;

// Детерминированная «цена» за сутки, чтобы выглядело живо, но стабильно
const priceFor = (day, month, year, weekday) => {
  const weekend = weekday >= 5; // Сб/Вс
  const base = 2100 + (weekend ? 800 : 0);
  const jitter = ((day * 37 + month * 11) % 6) * 100;
  return `${base + jitter}₽`;
};

const render = (root) => {
  const { viewMonth, viewYear } = root._state;
  const selected = root._state.selected;

  const firstWeekday = (new Date(viewYear, viewMonth, 1).getDay() + 6) % 7; // 0 = Пн
  const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();

  const weekHtml = WEEK.map((w) => `<span>${w}</span>`).join("");

  let daysHtml = "";
  for (let i = 0; i < firstWeekday; i++) {
    daysHtml += `<span class="bunnert__calendar-empty"></span>`;
  }
  for (let day = 1; day <= daysInMonth; day++) {
    const weekday = (firstWeekday + (day - 1)) % 7;
    const dateStr = formatDate(day, viewMonth, viewYear);
    const isSelected =
      selected &&
      selected.day === day &&
      selected.month === viewMonth &&
      selected.year === viewYear;
    daysHtml += `<button type="button" class="bunnert__calendar-day${
      isSelected ? " selected" : ""
    }" data-date="${dateStr}"><span class="num">${day}</span><span class="price">${priceFor(
      day,
      viewMonth,
      viewYear,
      weekday
    )}</span></button>`;
  }

  root.innerHTML = `
    <div class="bunnert__calendar-head">
      <span class="bunnert__calendar-nav" data-nav="prev">${CHEVRON_LEFT}</span>
      <span>${MONTHS_NOM[viewMonth]} ${viewYear}</span>
      <span class="bunnert__calendar-nav" data-nav="next">${CHEVRON_RIGHT}</span>
    </div>
    <div class="bunnert__calendar-week">${weekHtml}</div>
    <div class="bunnert__calendar-days">${daysHtml}</div>
    <p class="bunnert__calendar-note">Указана минимальная цена номера за 1 сутки</p>`;
};

document.querySelectorAll("[data-calendar]").forEach((root) => {
  const selected = parseDate(root.getAttribute("data-selected"));
  const base = selected || {
    day: new Date().getDate(),
    month: new Date().getMonth(),
    year: new Date().getFullYear(),
  };

  root._state = {
    viewMonth: base.month,
    viewYear: base.year,
    selected,
  };

  render(root);

  // Листание месяцев
  root.addEventListener("click", (e) => {
    const nav = e.target.closest("[data-nav]");
    if (nav && root.contains(nav)) {
      e.stopPropagation();
      const dir = nav.dataset.nav === "next" ? 1 : -1;
      let m = root._state.viewMonth + dir;
      let y = root._state.viewYear;
      if (m < 0) {
        m = 11;
        y -= 1;
      } else if (m > 11) {
        m = 0;
        y += 1;
      }
      root._state.viewMonth = m;
      root._state.viewYear = y;
      render(root);
      return;
    }

    // Запоминаем выбранный день, чтобы подсветка сохранялась при листании.
    // Текст поля и закрытие выпадашки обрабатывает _main.js.
    const day = e.target.closest(".bunnert__calendar-day");
    if (day && root.contains(day)) {
      root._state.selected = parseDate(day.getAttribute("data-date"));
    }
  });
});
