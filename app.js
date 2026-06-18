const { useState, createElement: h } = React;

const games = [
  { id: 1, name: "Cyber Drift", genre: "Гонки", price: 599, emoji: "🏎️" },
  { id: 2, name: "Shadow Quest", genre: "RPG", price: 799, emoji: "⚔️" },
  { id: 3, name: "Pixel Wars", genre: "Шутер", price: 499, emoji: "🔫" },
  { id: 4, name: "Dream City", genre: "Симулятор", price: 449, emoji: "🏙️" },
];

function Home({ onGoShop }) {
  return h("section", { className: "text-center py-10" },
    h("p", { className: "text-purple-400 uppercase tracking-widest text-sm mb-3" }, "Ласкаво просимо"),
    h("h2", { className: "text-4xl font-bold text-white mb-4" },
      "Магазин ігор ", h("span", { className: "text-purple-400" }, "Neon Game")
    ),
    h("p", { className: "text-gray-300 max-w-md mx-auto mb-8" },
      "Купуй хіти, збирай колекцію і грай у найкрутіші тайтли сезону."
    ),
    h("button", {
      onClick: onGoShop,
      className: "bg-purple-600 hover:bg-purple-500 text-white px-8 py-3 rounded-full font-bold"
    }, "Перейти до каталогу →"),
    h("div", { className: "grid grid-cols-3 gap-4 mt-12 max-w-lg mx-auto" },
      h("div", { className: "bg-white/10 rounded-xl p-4" },
        h("p", { className: "text-2xl font-bold text-purple-400" }, "120+"),
        h("p", { className: "text-gray-400 text-sm" }, "ігор")
      ),
      h("div", { className: "bg-white/10 rounded-xl p-4" },
        h("p", { className: "text-2xl font-bold text-purple-400" }, "4.9"),
        h("p", { className: "text-gray-400 text-sm" }, "рейтинг")
      ),
      h("div", { className: "bg-white/10 rounded-xl p-4" },
        h("p", { className: "text-2xl font-bold text-purple-400" }, "24/7"),
        h("p", { className: "text-gray-400 text-sm" }, "підтримка")
      )
    )
  );
}

function Shop({ cart, onAdd }) {
  const total = cart.reduce((sum, g) => sum + g.price, 0);

  return h("section", null,
    h("h2", { className: "text-3xl font-bold text-white mb-2" }, "Каталог ігор"),
    h("p", { className: "text-gray-400 mb-8" }, "Обери гру і додай у кошик"),
    h("div", { className: "grid sm:grid-cols-2 gap-4" },
      games.map((game) =>
        h("article", {
          key: game.id,
          className: "card-glow bg-white/10 rounded-2xl p-5 border border-purple-500/30"
        },
          h("span", { className: "text-4xl" }, game.emoji),
          h("h3", { className: "text-xl font-bold text-white mt-3" }, game.name),
          h("p", { className: "text-purple-300 text-sm" }, game.genre),
          h("div", { className: "flex justify-between items-center mt-4" },
            h("span", { className: "text-white font-bold" }, game.price + " грн"),
            h("button", {
              onClick: () => onAdd(game),
              className: "bg-purple-600 hover:bg-purple-500 text-white px-4 py-2 rounded-lg text-sm"
            }, "У кошик")
          )
        )
      )
    ),
    h("div", { className: "mt-8 bg-purple-900/40 border border-purple-500/30 rounded-2xl p-6" },
      h("h3", { className: "text-white font-bold mb-3" }, "🛒 Кошик"),
      cart.length === 0
        ? h("p", { className: "text-gray-400" }, "Порожньо — додай гру!")
        : h("div", null,
            h("ul", { className: "text-gray-300 space-y-1 mb-3" },
              cart.map((g, i) =>
                h("li", { key: i }, g.emoji + " " + g.name + " — " + g.price + " грн")
              )
            ),
            h("p", { className: "text-purple-300 font-bold text-lg" }, "Разом: " + total + " грн")
          )
    )
  );
}

function About() {
  return h("section", { className: "max-w-lg" },
    h("h2", { className: "text-3xl font-bold text-white mb-4" }, "Про магазин"),
    h("p", { className: "text-gray-300 mb-4" },
      "Neon Game — це онлайн-магазин відеоігор. Ми продаємо ігри для ПК та консолей з миттєвою доставкою ключа на email."
    ),
    h("div", { className: "bg-white/10 rounded-2xl p-5 border border-purple-500/30 space-y-3" },
      h("p", { className: "text-gray-300" }, "📧 support@neongame.ua"),
      h("p", { className: "text-gray-300" }, "📍 Київ, вул. Геймерська 7"),
      h("p", { className: "text-gray-300" }, "⏰ Пн–Нд: 10:00 – 22:00")
    )
  );
}

function App() {
  const [page, setPage] = useState("home");
  const [cart, setCart] = useState([]);

  function addToCart(game) {
    setCart([...cart, game]);
  }

  function navBtn(name, label) {
    const active = page === name;
    const count = name === "shop" && cart.length > 0 ? " (" + cart.length + ")" : "";
    return h("button", {
      onClick: () => setPage(name),
      className: "px-4 py-2 rounded-full text-sm font-medium " +
        (active ? "bg-purple-600 text-white" : "text-gray-300 hover:bg-white/10")
    }, label + count);
  }

  return h("div", { className: "max-w-3xl mx-auto px-4 py-6" },
    h("header", { className: "flex flex-wrap justify-between items-center mb-10 gap-4" },
      h("h1", {
        className: "text-2xl font-bold text-white cursor-pointer",
        onClick: () => setPage("home")
      }, "🎮 Neon Game"),
      h("nav", { className: "flex gap-2" },
        navBtn("home", "Головна"),
        navBtn("shop", "Каталог"),
        navBtn("about", "Про нас")
      )
    ),
    h("main", null,
      page === "home" && h(Home, { onGoShop: () => setPage("shop") }),
      page === "shop" && h(Shop, { cart: cart, onAdd: addToCart }),
      page === "about" && h(About)
    ),
    h("footer", { className: "text-center text-gray-500 text-sm mt-16 py-4" },
      "React · JavaScript · Tailwind CSS"
    )
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(h(App));
