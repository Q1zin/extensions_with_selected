// Тестовое контекстное меню со всеми возможными типами пунктов.
// Появляется по ПКМ на иконке расширения (contexts: ["action"]).
//
// ВАЖНО про Chrome: у меню иконки расширения жёсткий лимит —
// максимум 6 пунктов НА ВЕРХНЕМ УРОВНЕ (ACTION_MENU_TOP_LEVEL_LIMIT).
// Всё, что выше 6-го пункта, Chrome молча отбрасывает — поэтому подменю
// и прочее вынесены внутрь подменю, а верхний уровень держим ≤ 6.
//
// Покрываемые типы: normal, checkbox, radio, separator, вложенные submenu,
// disabled-пункты, длинный текст / юникод / эмодзи.

const CTX = ["action"];

// Декларативное дерево меню. Поддерживаемые поля узла:
//   id        — уникальный идентификатор
//   title     — подпись (не нужен для separator)
//   type      — "normal" | "checkbox" | "radio" | "separator"
//   checked   — для checkbox/radio
//   enabled   — false → пункт недоступен
//   visible   — false → пункт скрыт (в UI не показывается)
//   children  — массив вложенных узлов (делает пункт подменю)
const MENU = [
  { id: "root-normal", title: "Обычный пункт" },
  { id: "root-action", title: "Быстрое действие 🚀" },

  // ── Подменю 1: все базовые типы ──────────────────────────────────
  {
    id: "types",
    title: "Типы пунктов",
    children: [
      { id: "t-normal", title: "Обычный пункт" },
      { id: "t-disabled", title: "Недоступный пункт (disabled)", enabled: false },
      { type: "separator", id: "t-sep-1" },

      { id: "t-check-1", type: "checkbox", title: "Чекбокс A (вкл)", checked: true },
      { id: "t-check-2", type: "checkbox", title: "Чекбокс B (выкл)", checked: false },
      { id: "t-check-3", type: "checkbox", title: "Чекбокс C (выкл)", checked: false },
      { type: "separator", id: "t-sep-2" },

      { id: "t-radio-1", type: "radio", title: "Радио — вариант 1", checked: true },
      { id: "t-radio-2", type: "radio", title: "Радио — вариант 2" },
      { id: "t-radio-3", type: "radio", title: "Радио — вариант 3" },
      { id: "t-radio-4", type: "radio", title: "Радио — вариант 4" },

      // Проверка определения границ radio-групп: несколько групп подряд,
      // разделённых сепаратором и обычным пунктом. Фронт должен вывести
      // ТРИ независимые группы (в каждой свой checked), а не одну общую.
      {
        id: "rg",
        title: "Radio: несколько групп подряд",
        children: [
          // Группа A
          { id: "rg-a-1", type: "radio", title: "Группа A — 1", checked: true },
          { id: "rg-a-2", type: "radio", title: "Группа A — 2" },
          { id: "rg-a-3", type: "radio", title: "Группа A — 3" },
          // Границу задаёт сепаратор
          { id: "rg-sep", type: "separator" },
          // Группа B
          { id: "rg-b-1", type: "radio", title: "Группа B — 1" },
          { id: "rg-b-2", type: "radio", title: "Группа B — 2", checked: true },
          // Границу задаёт обычный пункт (без сепаратора)
          { id: "rg-mid", title: "— обычный пункт между группами —" },
          // Группа C
          { id: "rg-c-1", type: "radio", title: "Группа C — 1", checked: true },
          { id: "rg-c-2", type: "radio", title: "Группа C — 2" },
        ],
      },
    ],
  },

  // ── Подменю 2: глубокая вложенность (5 уровней) ──────────────────
  {
    id: "nesting",
    title: "Вложенность (много уровней)",
    children: [
      { id: "n1-item", title: "Пункт на уровне 1" },
      { id: "n1-check", type: "checkbox", title: "Чекбокс на уровне 1", checked: true },
      {
        id: "n2",
        title: "Уровень 2",
        children: [
          { id: "n2-item", title: "Пункт на уровне 2" },
          { id: "n2-radio-1", type: "radio", title: "Радио 2 — A", checked: true },
          { id: "n2-radio-2", type: "radio", title: "Радио 2 — B" },
          { type: "separator", id: "n2-sep" },
          {
            id: "n3",
            title: "Уровень 3",
            children: [
              { id: "n3-item", title: "Пункт на уровне 3" },
              {
                id: "n4",
                title: "Уровень 4",
                children: [
                  { id: "n4-item", title: "Пункт на уровне 4" },
                  {
                    id: "n5",
                    title: "Уровень 5",
                    children: [
                      { id: "n5-item", title: "Самый глубокий пункт 🎯" },
                      { id: "n5-check", type: "checkbox", title: "Глубокий чекбокс" },
                    ],
                  },
                ],
              },
            ],
          },
        ],
      },
    ],
  },

  // ── Подменю 3: крайние случаи вёрстки ────────────────────────────
  {
    id: "edge",
    title: "Крайние случаи (вёрстка)",
    children: [
      {
        id: "e-long",
        title:
          "Очень длинный пункт меню чтобы проверить перенос или обрезание текста в интерфейсе фронта и посмотреть как ведёт себя ширина",
      },
      { id: "e-emoji", title: "Эмодзи и юникод 🚀 ✓ ★ ∑ ♥ → ← ↑ ↓" },
      { id: "e-short", title: "A" },
      { id: "e-amp", title: "Символы & < > \" ' спецсимволы" },
      { type: "separator", id: "e-sep" },
      { id: "e-check-long", type: "checkbox", title: "Длинный чекбокс с очень подробным описанием действия", checked: true },
      { id: "e-disabled-check", type: "checkbox", title: "Недоступный чекбокс", checked: true, enabled: false },
      { id: "e-disabled-radio", type: "radio", title: "Недоступное радио", checked: true, enabled: false },

      // Скрытые пункты (visible: false). В обычном UI Chrome они не
      // показываются; проверяем, как их отдаёт/помечает фронт.
      { id: "e-sep-hidden-before", type: "separator" },
      { id: "e-visible-marker", title: "Видимый пункт (до скрытых)" },
      { id: "e-hidden-normal", title: "Скрытый обычный пункт", visible: false },
      { id: "e-hidden-check", type: "checkbox", title: "Скрытый чекбокс", checked: true, visible: false },
      { id: "e-hidden-radio", type: "radio", title: "Скрытое радио", checked: true, visible: false },
      { id: "e-hidden-submenu", title: "Скрытое подменю", visible: false, children: [
        { id: "e-hidden-child", title: "Пункт внутри скрытого подменю" },
      ] },
      { id: "e-visible-after", title: "Видимый пункт (после скрытых)" },
    ],
  },

  // ── Подменю 4: имитация настроек ─────────────────────────────────
  {
    id: "settings",
    title: "Настройки",
    children: [
      // Радио-группа «тема»
      { id: "s-theme-light", type: "radio", title: "Тема: светлая" },
      { id: "s-theme-dark", type: "radio", title: "Тема: тёмная", checked: true },
      { id: "s-theme-auto", type: "radio", title: "Тема: авто" },
      { type: "separator", id: "s-sep-1" },
      // Независимые тумблеры
      { id: "s-toggle-notify", type: "checkbox", title: "Уведомления", checked: true },
      { id: "s-toggle-sound", type: "checkbox", title: "Звук", checked: false },
      { id: "s-toggle-beta", type: "checkbox", title: "Бета-функции", checked: false },
      { type: "separator", id: "s-sep-2" },
      // Вложенная подгруппа с ещё одной радио-группой
      {
        id: "s-lang",
        title: "Язык",
        children: [
          { id: "s-lang-ru", type: "radio", title: "Русский", checked: true },
          { id: "s-lang-en", type: "radio", title: "English" },
          { id: "s-lang-de", type: "radio", title: "Deutsch" },
        ],
      },
      { id: "s-about", title: "О расширении…" },
    ],
  },
];

// Рекурсивно создаёт узлы дерева, проставляя parentId и contexts.
function createNode(node, parentId) {
  const props = {
    id: node.id,
    type: node.type || "normal",
    contexts: CTX,
  };
  if (parentId) props.parentId = parentId;
  if (node.type !== "separator") props.title = node.title;
  if ("checked" in node) props.checked = node.checked;
  if ("enabled" in node) props.enabled = node.enabled;
  if ("visible" in node) props.visible = node.visible;

  chrome.contextMenus.create(props);

  if (node.children) {
    for (const child of node.children) createNode(child, node.id);
  }
}

function build() {
  chrome.contextMenus.removeAll(() => {
    for (const node of MENU) createNode(node, null);
  });
}

// Пересоздаём меню при установке и при запуске service worker'а.
chrome.runtime.onInstalled.addListener(build);
chrome.runtime.onStartup.addListener(build);

// Логируем клики — удобно смотреть в консоли service worker'а.
// Для checkbox/radio приходят состояния checked / wasChecked.
chrome.contextMenus.onClicked.addListener((info) => {
  console.log("[context-menu click]", {
    menuItemId: info.menuItemId,
    checked: info.checked,
    wasChecked: info.wasChecked,
    menuItemType: info.menuItemType,
  });
});
