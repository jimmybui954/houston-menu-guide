import type { LocalizedText } from "./translations";

export const DIETARY_TAGS = ["vegetarian", "vegan", "gluten-free", "halal"] as const;
export type DietaryTag = (typeof DIETARY_TAGS)[number];

export const DAY_KEYS = ["mon", "tue", "wed", "thu", "fri", "sat", "sun"] as const;
export type DayKey = (typeof DAY_KEYS)[number];

export interface DayHours {
  open: string;
  close: string;
}

export type OpeningHours = Record<DayKey, DayHours | null>;

export interface MenuItem {
  id: string;
  name: LocalizedText;
  description: LocalizedText;
  price: number | null;
  dietaryTags: DietaryTag[];
  imageUrl: string | null;
  imageAlt: LocalizedText | null;
}

export interface MenuCategory {
  id: string;
  name: LocalizedText;
  items: MenuItem[];
}

export interface RestaurantMenu {
  id: string;
  name: string;
  city: string;
  state: string;
  neighborhood: string;
  zip: string;
  address: string;
  phone: string;
  openingHours: OpeningHours | null;
  lastVerified: string | null;
  sourceUrl: string | null;
  isPlaceholder: boolean;
  categories: MenuCategory[];
}

export const houstonMenus: RestaurantMenu[] = [
  {
    "id": "local-foods-houston",
    "name": "Local Foods",
    "city": "Houston",
    "state": "TX",
    "neighborhood": "Rice Village",
    "zip": "77005",
    "address": "2424 Dunstan Rd",
    "phone": "(713) 521-7800",
    "openingHours": {
      "mon": {
        "open": "10:30",
        "close": "20:00"
      },
      "tue": {
        "open": "10:30",
        "close": "20:00"
      },
      "wed": {
        "open": "10:30",
        "close": "20:00"
      },
      "thu": {
        "open": "10:30",
        "close": "20:00"
      },
      "fri": {
        "open": "10:30",
        "close": "21:00"
      },
      "sat": {
        "open": "10:30",
        "close": "21:00"
      },
      "sun": {
        "open": "10:30",
        "close": "20:00"
      }
    },
    "lastVerified": "2027-01-01",
    "sourceUrl": "https://www.localfoodstexas.com/",
    "isPlaceholder": false,
    "categories": [
      {
        "id": "starters-sides-1",
        "name": {
          "en": "Starters & Sides",
          "es": "Entradas y Acompañamientos",
          "zh-CN": "开胃菜与配菜",
          "vi": "Khai vị & Món ăn kèm",
          "tl": "Pampagana at Mga Gilid"
        },
        "items": [
          {
            "id": "tru-le-potato-chips-1",
            "name": {
              "en": "Truﬀle Potato Chips",
              "es": "Papas Fritas con Trufa",
              "zh-CN": "松露薯片",
              "vi": "Khoai tây chiên vị nấm truffle",
              "tl": "Mga Truffle Potato Chips"
            },
            "description": {
              "en": "House-made potato chips with truffle oil and parmesan.",
              "es": "Papas fritas caseras con aceite de trufa y parmesano.",
              "zh-CN": "自制薯片配松露油和帕玛森芝士。",
              "vi": "Khoai tây chiên nhà làm với dầu nấm truffle và phô mai parmesan.",
              "tl": "Gawang-bahay na potato chips na may truffle oil at parmesan."
            },
            "price": 5.5,
            "dietaryTags": [
              "vegetarian",
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "seasonal-fruit-cup-2",
            "name": {
              "en": "Seasonal Fruit Cup",
              "es": "Copa de Fruta de Temporada",
              "zh-CN": "时令水果杯",
              "vi": "Ly trái cây theo mùa",
              "tl": "Kopa ng Prutas sa Panahon"
            },
            "description": {
              "en": "Selection of fresh seasonal fruit.",
              "es": "Selección de fruta fresca de temporada.",
              "zh-CN": "新鲜时令水果拼盘。",
              "vi": "Tuyển chọn trái cây tươi theo mùa.",
              "tl": "Pili ng sariwang prutas sa panahon."
            },
            "price": 4.95,
            "dietaryTags": [
              "vegetarian",
              "vegan",
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "brussels-sprouts-3",
            "name": {
              "en": "Brussels Sprouts",
              "es": "Coles de Bruselas",
              "zh-CN": "抱子甘蓝",
              "vi": "Bắp cải Brussels",
              "tl": "Brussels Sprouts"
            },
            "description": {
              "en": "Charred brussels sprouts with bacon and balsamic glaze.",
              "es": "Coles de Bruselas carbonizadas con tocino y glaseado balsámico.",
              "zh-CN": "炭烤抱子甘蓝配培根和香醋釉。",
              "vi": "Bắp cải Brussels nướng xém với thịt xông khói và sốt giấm balsamic.",
              "tl": "Inihaw na brussels sprouts na may bacon at balsamic glaze."
            },
            "price": 7.5,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "daily-soup-4",
            "name": {
              "en": "Daily Soup",
              "es": "Sopa del Día",
              "zh-CN": "每日例汤",
              "vi": "Súp trong ngày",
              "tl": "Sabaw ng Araw"
            },
            "description": {
              "en": "Chef's daily rotating house-made soup.",
              "es": "Sopa casera del día seleccionada por el chef.",
              "zh-CN": "主厨每日精选自制汤品。",
              "vi": "Súp nhà làm thay đổi theo ngày của đầu bếp.",
              "tl": "Gawang-bahay na sabaw ng araw mula sa chef."
            },
            "price": 6.25,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          }
        ]
      },
      {
        "id": "sandwiches-2",
        "name": {
          "en": "Sandwiches",
          "es": "Sándwiches",
          "zh-CN": "三明治",
          "vi": "Bánh mì kẹp",
          "tl": "Mga Sandwich"
        },
        "items": [
          {
            "id": "crunchy-chicken-1",
            "name": {
              "en": "Crunchy Chicken",
              "es": "Pollo Crujiente",
              "zh-CN": "脆皮鸡肉三明治",
              "vi": "Gà giòn",
              "tl": "Malutong na Manok"
            },
            "description": {
              "en": "Sesame crusted chicken, white cheddar, jicama slaw, house pickles, and honey mustard.",
              "es": "Pollo empanizado con ajonjolí, cheddar blanco, ensalada de jícama, encurtidos de la casa y mostaza con miel.",
              "zh-CN": "芝麻脆皮鸡肉，白切达干酪，凉薯沙拉，自制腌菜和蜂蜜芥末酱。",
              "vi": "Gà tẩm mè giòn, phô mai cheddar trắng, gỏi củ đậu, dưa chua nhà làm và mù tạt mật ong.",
              "tl": "Manok na may balat na sesame, puting cheddar, jicama slaw, gawang-bahay na atsara, at honey mustard."
            },
            "price": 14.5,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "local-s-burger-2",
            "name": {
              "en": "Local's Burger",
              "es": "Hamburguesa Local",
              "zh-CN": "本地招牌汉堡",
              "vi": "Burger đặc biệt",
              "tl": "Burger ng Lokal"
            },
            "description": {
              "en": "All-natural beef, white cheddar, LTO, house pickles, and special sauce on a brioche bun.",
              "es": "Res 100% natural, cheddar blanco, lechuga, tomate, cebolla, encurtidos y salsa especial en pan brioche.",
              "zh-CN": "纯天然牛肉，白切达干酪，生菜西红柿洋葱，自制腌菜和特色酱料，配布里欧修面包。",
              "vi": "Thịt bò tự nhiên, phô mai cheddar trắng, x̀à lách cà chua hành tây, dưa chua nhà làm và sốt đặc biệt trên bánh brioche.",
              "tl": "Likas na baka, puting cheddar, LTO, gawang-bahay na atsara, at espesyal na sarsa sa brioche bun."
            },
            "price": 15.25,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "smoked-turkey-3",
            "name": {
              "en": "Smoked Turkey",
              "es": "Pavo Ahumado",
              "zh-CN": "熏火鸡三明治",
              "vi": "Gà tây xông khói",
              "tl": "Inusok na Turkey"
            },
            "description": {
              "en": "Smoked provolone, avocado, bacon, tomato, mixed greens, and green goddess dressing.",
              "es": "Provolone ahumado, aguacate, tocino, tomate, hojas verdes mixtas y aderezo green goddess.",
              "zh-CN": "熏波伏洛干酪，牛油果，培根，西红柿，混合生菜及绿神仙酱。",
              "vi": "Phô mai provolone xông khói, bơ, thịt xông khói, cà chua, rau xanh trộn và sốt green goddess.",
              "tl": "Smoked provolone, abukado, bacon, kamatis, pinaghalong gulay, at green goddess dressing."
            },
            "price": 14,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "vietnamese-style-pork-4",
            "name": {
              "en": "Vietnamese-Style Pork",
              "es": "Cerdo al Estilo Vietnamita",
              "zh-CN": "越南风味猪肉三明治",
              "vi": "Thịt heo kiểu Việt Nam",
              "tl": "Baboy na Istilong Vietnamese"
            },
            "description": {
              "en": "Slow-roasted pork shoulder, pickled carrots & daikon, jalapeño, cilantro, and sriracha mayo.",
              "es": "Paleta de cerdo cocinada a fuego lento, zanahorias y nabo encurtidos, jalapeño, cilantro y mayonesa de sriracha.",
              "zh-CN": "慢烤猪肩肉，腌胡萝卜和白萝卜，墨西哥辣椒，香菜及是拉差蛋黄酱。",
              "vi": "Thịt heo quay chậm, cà rốt & củ cải chua ngọt, ớt jalapeño, rau mùi và sốt mayo sriracha.",
              "tl": "Mabagal na inihaw na balikat ng baboy, atsara na karot at labanos, jalapeño, cilantro, at sriracha mayo."
            },
            "price": 14.25,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "portobello-mushroom-5",
            "name": {
              "en": "Portobello Mushroom",
              "es": "Hongo Portobello",
              "zh-CN": "波托贝洛蘑菇三明治",
              "vi": "Nấm Portobello",
              "tl": "Portobello Mushroom"
            },
            "description": {
              "en": "Grilled portobello, goat cheese, roasted red peppers, arugula, and pesto on focaccia.",
              "es": "Portobello a la parrilla, queso de cabra, pimientos rojos asados, arúgula y pesto en pan focaccia.",
              "zh-CN": "烤波托贝洛蘑菇，山羊奶酪，烤红椒，芝麻菜及青酱意式软面包。",
              "vi": "Nấm portobello nướng, phô mai dê, ớt chuông đỏ nướng, rau arugula và sốt pesto trên bánh focaccia.",
              "tl": "Inihaw na portobello, goat cheese, inihaw na pulang sili, arugula, at pesto sa focaccia."
            },
            "price": 13.5,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "tuna-salad-6",
            "name": {
              "en": "Tuna Salad",
              "es": "Ensalada de Atún",
              "zh-CN": "金枪鱼沙拉三明治",
              "vi": "Salad cá ngừ",
              "tl": "Tuna Salad"
            },
            "description": {
              "en": "Line-caught albacore tuna, celery, capers, dill, lettuce, and tomato on multi-grain.",
              "es": "Atún albacora capturado en red, apio, alcaparras, eneldo, lechuga y tomate en pan integral.",
              "zh-CN": "野生长鳍金枪鱼，西芹，酸豆，莳萝，生菜及西红柿配全麦面包。",
              "vi": "Cá ngừ đại dương câu tay, cần tây, nụ bạch hoa, thì là, xà lách và cà chua trên bánh mì ngũ cốc.",
              "tl": "Tuna mula sa dagat, celery, capers, dill, lettuce, at kamatis sa multi-grain bread."
            },
            "price": 13.75,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          }
        ]
      },
      {
        "id": "salads-bowls-3",
        "name": {
          "en": "Salads & Bowls",
          "es": "Ensaladas y Bowls",
          "zh-CN": "沙拉与碗餐",
          "vi": "Salad & Tô",
          "tl": "Mga Salad at Bowl"
        },
        "items": [
          {
            "id": "avocado-green-goddess-1",
            "name": {
              "en": "Avocado Green Goddess",
              "es": "Ensalada Green Goddess de Aguacate",
              "zh-CN": "牛油果绿神仙沙拉",
              "vi": "Salad bơ Green Goddess",
              "tl": "Abukado Green Goddess"
            },
            "description": {
              "en": "Mixed greens, avocado, cucumber, green beans, pistachios, herbs, and green goddess dressing.",
              "es": "Hojas verdes mixtas, aguacate, pepino, ejotes, pistaches, hierbas y aderezo green goddess.",
              "zh-CN": "混合生菜，牛油果，黄瓜，四季豆，开心果，香草及绿神仙酱。",
              "vi": "Rau xanh trộn, bơ, dưa chuột, đậu xanh, hạt dẻ cười, thảo mộc và sốt green goddess.",
              "tl": "Pinaghalong gulay, abukado, pipino, green beans, pistachios, damong-gamot, at green goddess dressing."
            },
            "price": 13,
            "dietaryTags": [
              "vegetarian",
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "the-daily-kale-2",
            "name": {
              "en": "The Daily Kale",
              "es": "El Kale del Día",
              "zh-CN": "每日羽衣甘蓝沙拉",
              "vi": "Salad cải xoăn",
              "tl": "Ang Araw-araw na Kale"
            },
            "description": {
              "en": "Chopped kale, quinoa, roasted sweet potato, dried cranberries, goat cheese, and cider vinaigrette.",
              "es": "Kale picado, quinua, camote asado, arándanos secos, queso de cabra y vinagreta de sidra.",
              "zh-CN": "碎羽衣甘蓝，藜麦，烤红薯，干蔓越莓，山羊奶酪及苹果醋油醋汁。",
              "vi": "Cải xoăn thái nhỏ, diêm mạch, khoai lang nướng, nam việt quất khô, phô mai dê và sốt giấm táo.",
              "tl": "Tinadtad na kale, quinoa, inihaw na kamote, pinatuyong cranberries, goat cheese, at cider vinaigrette."
            },
            "price": 13.5,
            "dietaryTags": [
              "vegetarian",
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "ancient-grain-bowl-3",
            "name": {
              "en": "Ancient Grain Bowl",
              "es": "Bowl de Granos Ancestrales",
              "zh-CN": "古法谷物碗",
              "vi": "Tô ngũ cốc cổ",
              "tl": "Bowl ng Lumang Butil"
            },
            "description": {
              "en": "Farro, brown rice, roasted squash, spinach, pepitas, pomegranate seeds, and tahini dressing.",
              "es": "Farro, arroz integral, calabaza asada, espinacas, pepitas, semillas de granada y aderezo de tahini.",
              "zh-CN": "法罗小麦，糙米，烤南瓜，菠菜，南瓜籽，石榴籽及芝麻酱。",
              "vi": "Lúa mì farro, gạo lứt, bí nướng, rau chân vịt, hạt bí, hạt lựu và sốt mè tahini.",
              "tl": "Farro, brown rice, inihaw na kalabasa, spinach, pepitas, buto ng pomegranata, at tahini dressing."
            },
            "price": 14,
            "dietaryTags": [
              "vegetarian",
              "vegan"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "local-cobb-4",
            "name": {
              "en": "Local Cobb",
              "es": "Cobb Local",
              "zh-CN": "本地科布沙拉",
              "vi": "Salad Cobb đặc sản",
              "tl": "Lokal na Cobb"
            },
            "description": {
              "en": "Grilled chicken, bacon, hard-boiled egg, blue cheese, avocado, cherry tomato, and buttermilk ranch.",
              "es": "Pollo a la parrilla, tocino, huevo cocido, queso azul, aguacate, tomate cherry y aderezo ranch de suero de leche.",
              "zh-CN": "烤鸡肉，培根，水煮蛋，蓝奶酪，牛油果，车厘子西红柿及白脱乳牧场酱。",
              "vi": "Gà nướng, thịt xông khói, trứng luộc, phô mai xanh, bơ, cà chua bi và sốt ranch bơ sữa.",
              "tl": "Inihaw na manok, bacon, pinakuluang itlog, blue cheese, abukado, cherry tomato, at buttermilk ranch."
            },
            "price": 15.5,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          }
        ]
      },
      {
        "id": "drinks-4",
        "name": {
          "en": "Drinks",
          "es": "Bebidas",
          "zh-CN": "饮料",
          "vi": "Đồ uống",
          "tl": "Inumin"
        },
        "items": [
          {
            "id": "house-lemonade-1",
            "name": {
              "en": "House Lemonade",
              "es": "Limonada de la Casa",
              "zh-CN": "自制柠檬水",
              "vi": "Nước chanh nhà làm",
              "tl": "Gawang-bahay na Lemonade"
            },
            "description": {
              "en": "Freshly squeezed lemons and organic cane sugar.",
              "es": "Limones recién exprimidos y azúcar de caña orgánica.",
              "zh-CN": "鲜榨柠檬汁配有机蔗糖。",
              "vi": "Chanh ép tươi và đường mía hữu cơ.",
              "tl": "Sariwang piga na lemon at organic cane sugar."
            },
            "price": 3.75,
            "dietaryTags": [
              "vegetarian",
              "vegan",
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "cold-brew-iced-coffee-2",
            "name": {
              "en": "Cold Brew Iced Coffee",
              "es": "Café Helado Cold Brew",
              "zh-CN": "冷萃冰咖啡",
              "vi": "Cà phê lạnh Cold Brew",
              "tl": "Cold Brew Iced Coffee"
            },
            "description": {
              "en": "Smooth slow-steeped craft cold brew coffee.",
              "es": "Café cold brew artesanal infusionado lentamente.",
              "zh-CN": "精酿慢泡冷萃咖啡，口感顺滑。",
              "vi": "Cà phê cold brew ủ lạnh chậm thủ công mượt mà.",
              "tl": "Malambot at mabagal na ibinabad na craft cold brew na kape."
            },
            "price": 4.5,
            "dietaryTags": [
              "vegetarian",
              "vegan",
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "hibiscus-mint-tea-3",
            "name": {
              "en": "Hibiscus Mint Tea",
              "es": "Té de Hibisco con Menta",
              "zh-CN": "木槿薄荷茶",
              "vi": "Trà hoa dâm bụt bạc hà",
              "tl": "Tsaa na Hibiscus at Mint"
            },
            "description": {
              "en": "Brewed hibiscus tea infused with fresh mint leaves.",
              "es": "Té de hibisco infusionado con hojas de menta fresca.",
              "zh-CN": "冲泡木槿茶融入新鲜薄荷叶。",
              "vi": "Trà hoa dâm bụt ủ với lá bạc hà tươi.",
              "tl": "Ibinabad na tsaa ng hibiscus na may sariwang dahon ng mint."
            },
            "price": 3.95,
            "dietaryTags": [
              "vegetarian",
              "vegan",
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "green-juice-4",
            "name": {
              "en": "Green Juice",
              "es": "Jugo Verde",
              "zh-CN": "绿汁蔬果汁",
              "vi": "Nước ép xanh",
              "tl": "Green Juice"
            },
            "description": {
              "en": "Kale, spinach, green apple, cucumber, lemon, and ginger.",
              "es": "Kale, espinacas, manzana verde, pepino, limón y jengibre.",
              "zh-CN": "羽衣甘蓝，菠菜，青苹果，黄瓜，柠檬及生姜。",
              "vi": "Cải xoăn, rau chân vịt, táo xanh, dưa chuột, chanh và gừng.",
              "tl": "Kale, spinach, berdeng mansanas, pipino, lemon, at luya."
            },
            "price": 7,
            "dietaryTags": [
              "vegetarian",
              "vegan",
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          }
        ]
      },
      {
        "id": "desserts-5",
        "name": {
          "en": "Desserts",
          "es": "Postres",
          "zh-CN": "甜点",
          "vi": "Tráng miệng",
          "tl": "Mga Dessert"
        },
        "items": [
          {
            "id": "chocolate-chip-cookie-1",
            "name": {
              "en": "Chocolate Chip Cookie",
              "es": "Galleta con Chispas de Chocolate",
              "zh-CN": "巧克力曲奇",
              "vi": "Bánh quy sô cô la chip",
              "tl": "Cookie na may Chocolate Chip"
            },
            "description": {
              "en": "Warm, gooey house-baked chocolate chip cookie.",
              "es": "Galleta con chispas de chocolate recién horneada, tibia y suave.",
              "zh-CN": "温热香浓的自制烘焙巧克力曲奇。",
              "vi": "Bánh quy sô cô la chip nướng tại lò ấm áp và dẻo mịn.",
              "tl": "Mainit at malambot na gawang-bahay na chocolate chip cookie."
            },
            "price": 3.5,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "seasonal-berry-tart-2",
            "name": {
              "en": "Seasonal Berry Tart",
              "es": "Tarta de Frutos Rojos de Temporada",
              "zh-CN": "时令浆果塔",
              "vi": "Bánh tart quả mọng theo mùa",
              "tl": "Tart ng mga Berry sa Panahon"
            },
            "description": {
              "en": "Buttery pastry crust filled with vanilla custard and topped with fresh berries.",
              "es": "Costra de masa de mantequilla rellena con crema pastelera de vainilla y cubierta con bayas frescas.",
              "zh-CN": "香酥黄油饼皮填入香草蛋奶酱，铺满新鲜浆果。",
              "vi": "Vỏ bánh bơ thơm béo nhân kem vani phủ quả mọng tươi.",
              "tl": "Mantekikang pastry crust na may palaman na vanilla custard at topped ng sariwang berries."
            },
            "price": 6.5,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "vegan-brownie-3",
            "name": {
              "en": "Vegan Brownie",
              "es": "Brownie Vegano",
              "zh-CN": "纯素布朗尼",
              "vi": "Bánh brownie chay",
              "tl": "Vegan Brownie"
            },
            "description": {
              "en": "Rich, fudgy chocolate brownie made completely plant-based.",
              "es": "Brownie de chocolate rico y denso, elaborado completamente a base de plantas.",
              "zh-CN": "浓郁扎实的纯植物黑巧克力布朗尼。",
              "vi": "Bánh brownie sô cô la đậm đà, đặc quánh làm hoàn toàn từ thực vật.",
              "tl": "Mayaman at malambot na chocolate brownie na gawa sa halaman."
            },
            "price": 4.25,
            "dietaryTags": [
              "vegetarian",
              "vegan",
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "lemon-panna-cotta-4",
            "name": {
              "en": "Lemon Panna Cotta",
              "es": "Panna Cotta de Limón",
              "zh-CN": "柠檬奶冻",
              "vi": "Panna Cotta chanh",
              "tl": "Lemon Panna Cotta"
            },
            "description": {
              "en": "Silky citrus cream dessert with a blackberry coulis drizzle.",
              "es": "Postre sedoso de crema cítrica con un toque de salsa de zarzamora.",
              "zh-CN": "丝滑的柑橘奶酪甜点，淋上黑莓果酱。",
              "vi": "Món tráng miệng kem cam chanh mượt mà kèm sốt mâm xôi đen.",
              "tl": "Malambot na citrus cream dessert na may drizzle ng blackberry coulis."
            },
            "price": 6,
            "dietaryTags": [
              "vegetarian",
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          }
        ]
      }
    ]
  },
  {
    "id": "roma-houston",
    "name": "Roma",
    "city": "Houston",
    "state": "TX",
    "neighborhood": "Rice Village",
    "zip": "77005",
    "address": "2347 University Blvd",
    "phone": "(713) 664-7584",
    "openingHours": {
      "mon": {
        "open": "11:00",
        "close": "22:00"
      },
      "tue": {
        "open": "11:00",
        "close": "22:00"
      },
      "wed": {
        "open": "11:00",
        "close": "22:00"
      },
      "thu": {
        "open": "11:00",
        "close": "22:00"
      },
      "fri": {
        "open": "11:00",
        "close": "23:00"
      },
      "sat": {
        "open": "11:00",
        "close": "23:00"
      },
      "sun": {
        "open": "11:00",
        "close": "21:00"
      }
    },
    "lastVerified": "2027-01-01",
    "sourceUrl": "https://romahoustontx.com/",
    "isPlaceholder": false,
    "categories": [
      {
        "id": "appetizers-1",
        "name": {
          "en": "Appetizers",
          "es": "Entradas",
          "zh-CN": "开胃菜",
          "vi": "Khai vị",
          "tl": "Pampagana"
        },
        "items": [
          {
            "id": "carpaccio-di-manzo-1",
            "name": {
              "en": "Carpaccio di Manzo",
              "es": "Carpaccio de Res",
              "zh-CN": "生牛肉片",
              "vi": "Thịt bò Carpaccio",
              "tl": "Carpaccio ng Baka"
            },
            "description": {
              "en": "Thinly sliced raw beef, arugula, capers, parmesan cheese, lemon oil.",
              "es": "Carne de res cruda cortada en finas láminas, rúcula, alcaparras, queso parmesano, aceite de limón.",
              "zh-CN": "生牛肉薄片，芝麻菜，酸豆，帕玛森干酪，柠檬油。",
              "vi": "Thịt bò sống thái mỏng, rau arugula, nụ bạch hoa, phô mai parmesan, dầu chanh.",
              "tl": "Manipis na hiwa ng hilaw na baka, arugula, capers, kesong parmesan, mantikilya ng limon."
            },
            "price": 18,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "calamari-fritti-2",
            "name": {
              "en": "Calamari Fritti",
              "es": "Calamares Fritos",
              "zh-CN": "炸鱿鱼",
              "vi": "Mực chiên giòn",
              "tl": "Pritong Pusit"
            },
            "description": {
              "en": "Crispy fried squid served with spicy marinara sauce and lemon.",
              "es": "Calamares fritos crujientes servidos con salsa marinara picante y limón.",
              "zh-CN": "香脆炸鱿鱼，配香辣海员酱和柠檬。",
              "vi": "Mực chiên giòn phục vụ kèm sốt marinara cay và chanh.",
              "tl": "Malutong na pritong pusit na inihain na may maanghang na sarsa ng marinara at limon."
            },
            "price": 19,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "bruschetta-3",
            "name": {
              "en": "Bruschetta",
              "es": "Bruschetta",
              "zh-CN": "意式烤面包",
              "vi": "Bánh mì nướng Bruschetta",
              "tl": "Bruschetta"
            },
            "description": {
              "en": "Grilled artisan bread topped with fresh tomatoes, garlic, basil, and extra virgin olive oil.",
              "es": "Pan artesanal a la parrilla cubierto con tomates frescos, ajo, albahaca y aceite de oliva virgen extra.",
              "zh-CN": "烤手工艺面包，配新鲜番茄、大蒜、罗勒和特级初榨橄榄油。",
              "vi": "Bánh mì thủ công nướng phủ cà chua tươi, tỏi, húng quế và dầu ô liu nguyên chất.",
              "tl": "Inihaw na tinapay na may sariwang kamatis, bawang, balanoy, at extra virgin olive oil."
            },
            "price": 14,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "burrata-caprese-4",
            "name": {
              "en": "Burrata Caprese",
              "es": "Burrata Caprese",
              "zh-CN": "布拉塔卡普雷塞",
              "vi": "Phô mai Burrata Caprese",
              "tl": "Burrata Caprese"
            },
            "description": {
              "en": "Fresh burrata cheese, heirloom tomatoes, basil pesto, balsamic reduction.",
              "es": "Queso burrata fresco, tomates heirloom, pesto de albahaca, reducción de balsámico.",
              "zh-CN": "新鲜布拉塔干酪，传家宝番茄，罗勒青酱，意大利黑醋汁。",
              "vi": "Phô mai burrata tươi, cà chua gia bảo, sốt pesto húng quế, giấm balsamic cô đặc.",
              "tl": "Sariwang kesong burrata, kamatis, pesto ng balanoy, balsamic reduction."
            },
            "price": 19,
            "dietaryTags": [
              "vegetarian",
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "eggplant-parmigiana-5",
            "name": {
              "en": "Eggplant Parmigiana",
              "es": "Berenjena a la Parmesana",
              "zh-CN": "帕尔玛茄子",
              "vi": "Cà tím sốt phô mai Parmigiana",
              "tl": "Talong Parmigiana"
            },
            "description": {
              "en": "Baked layers of eggplant, tomato sauce, mozzarella, and parmesan cheese.",
              "es": "Capas horneadas de berenjena, salsa de tomate, mozzarella y queso parmesano.",
              "zh-CN": "烤茄子层，配番茄酱、马苏里拉奶酪和帕玛森干酪。",
              "vi": "Cà tím nướng nhiều lớp, sốt cà chua, phô mai mozzarella và phô mai parmesan.",
              "tl": "Inihurnong patong ng talong, sarsa ng kamatis, mozzarella, at kesong parmesan."
            },
            "price": 17,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          }
        ]
      },
      {
        "id": "entrees-2",
        "name": {
          "en": "Entrees",
          "es": "Platos Principales",
          "zh-CN": "主菜",
          "vi": "Món Chính",
          "tl": "Pangunahing Ulam"
        },
        "items": [
          {
            "id": "spaghetti-carbonara-1",
            "name": {
              "en": "Spaghetti Carbonara",
              "es": "Espaguetis a la Carbonara",
              "zh-CN": "卡尔波纳拉意面",
              "vi": "Mì Ý sốt Carbonara",
              "tl": "Spaghetti Carbonara"
            },
            "description": {
              "en": "Traditional Roman pasta with pancetta, egg yolk, pecorino romano, and black pepper.",
              "es": "Pasta romana tradicional con panceta, yema de huevo, pecorino romano y pimienta negra.",
              "zh-CN": "传统罗马意面，配意式烟肉、蛋黄、罗马羊奶酪和黑胡椒。",
              "vi": "Mì ống truyền thống kiểu Rome với thịt xông khói pancetta, lòng đỏ trứng, phô mai pecorino romano và tiêu đen.",
              "tl": "Tradisyonal na pasta mula sa Roma na may pancetta, pula ng itlog, pecorino romano, at itim na paminta."
            },
            "price": 24,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "fettuccine-alfredo-2",
            "name": {
              "en": "Fettuccine Alfredo",
              "es": "Fettuccine Alfredo",
              "zh-CN": "阿尔弗雷多宽面",
              "vi": "Mì dẹt sốt Alfredo",
              "tl": "Fettuccine Alfredo"
            },
            "description": {
              "en": "House-made fettuccine pasta in a rich, creamy parmesan cheese sauce.",
              "es": "Pasta fettuccine casera en una salsa rica y cremosa de queso parmesano.",
              "zh-CN": "自制宽面，配浓郁奶油帕玛森干酪酱。",
              "vi": "Mì fettuccine tự làm trong sốt phô mai parmesan kem béo ngậy.",
              "tl": "Gawang-bahay na fettuccine pasta sa mayaman at creamy na sarsa ng kesong parmesan."
            },
            "price": 22,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "lasagna-al-forno-3",
            "name": {
              "en": "Lasagna al Forno",
              "es": "Lasaña al Horno",
              "zh-CN": "烤千层面",
              "vi": "Lasagna nướng lò",
              "tl": "Lasagna al Forno"
            },
            "description": {
              "en": "Baked pasta sheets layered with Bolognese meat sauce, béchamel, and mozzarella.",
              "es": "Láminas de pasta horneadas en capas con salsa de carne boloñesa, bechamel y mozzarella.",
              "zh-CN": "烤面皮层，夹有博洛尼亚肉酱、白酱和马苏里拉奶酪。",
              "vi": "Các lớp mì nướng với sốt thịt Bolognese, sốt trắng béchamel và phô mai mozzarella.",
              "tl": "Inihurnong pasta na may patong-patong na sarsa ng karneng Bolognese, bechamel, at mozzarella."
            },
            "price": 26,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "chicken-parmigiana-4",
            "name": {
              "en": "Chicken Parmigiana",
              "es": "Pollo a la Parmesana",
              "zh-CN": "帕尔玛鸡排",
              "vi": "Gà sốt phô mai Parmigiana",
              "tl": "Chicken Parmigiana"
            },
            "description": {
              "en": "Breaded chicken breast, marinara sauce, melted mozzarella, served with spaghetti.",
              "es": "Pechuga de pollo empanizada, salsa marinara, mozzarella derretida, servida con espaguetis.",
              "zh-CN": "面包屑鸡胸肉，海员酱，融化的马苏里拉奶酪，配意面。",
              "vi": "Ức gà tẩm bột chiên giòn, sốt marinara, phô mai mozzarella tan chảy, phục vụ kèm mì Ý.",
              "tl": "Pinapanirang dibdib ng manok, sarsa ng marinara, natunaw na mozzarella, inihain na may spaghetti."
            },
            "price": 28,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "branzino-al-limone-5",
            "name": {
              "en": "Branzino al Limone",
              "es": "Lubina al Limón",
              "zh-CN": "柠檬烤海鲈鱼",
              "vi": "Cá vược nướng chanh",
              "tl": "Branzino al Limone"
            },
            "description": {
              "en": "Whole Mediterranean sea bass, pan-seared with lemon, white wine, and caper sauce.",
              "es": "Lubina mediterránea entera, sellada a la sartén con limón, vino blanco y salsa de alcaparras.",
              "zh-CN": "地中海海鲈鱼整条，用柠檬、白葡萄酒和酸豆汁煎制。",
              "vi": "Cá vược biển Địa Trung Hải nguyên con, áp chảo với chanh, rượu vang trắng và sốt nụ bạch hoa.",
              "tl": "Buong sea bass mula sa Mediterranean, pinirito sa kawali na may limon, puting alak, at sarsa ng caper."
            },
            "price": 38,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "osso-buco-alla-milanese-6",
            "name": {
              "en": "Osso Buco alla Milanese",
              "es": "Osso Buco a la Milanesa",
              "zh-CN": "米兰式炖牛膝",
              "vi": "Thịt cẳng chân bò hầm kiểu Milan",
              "tl": "Osso Buco alla Milanese"
            },
            "description": {
              "en": "Braised veal shanks, saffron risotto, gremolata.",
              "es": "Chamorro de ternera estofado, risotto al azafrán, gremolata.",
              "zh-CN": "炖小牛膝，藏红花炖饭，香菜碎。",
              "vi": "Thịt cẳng chân bê hầm, cơm Ý nghệ saffron, sốt vỏ chanh tỏi tây gremolata.",
              "tl": "Nilagang binti ng guya, saffron risotto, gremolata."
            },
            "price": 44,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "margherita-pizza-7",
            "name": {
              "en": "Margherita Pizza",
              "es": "Pizza Margherita",
              "zh-CN": "玛格丽特披萨",
              "vi": "Pizza Margherita",
              "tl": "Pizza Margherita"
            },
            "description": {
              "en": "San Marzano tomato sauce, fresh mozzarella, basil, extra virgin olive oil.",
              "es": "Salsa de tomate San Marzano, mozzarella fresca, albahaca, aceite de oliva virgen extra.",
              "zh-CN": "圣玛zano番茄酱，新鲜马苏里拉奶酪，罗勒，特级初榨橄榄油。",
              "vi": "Sốt cà chua San Marzano, phô mai mozzarella tươi, húng quế, dầu ô liu nguyên chất.",
              "tl": "Sarsa ng kamatis na San Marzano, sariwang mozzarella, balanoy, extra virgin olive oil."
            },
            "price": 20,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "quattro-formaggi-pizza-8",
            "name": {
              "en": "Quattro Formaggi Pizza",
              "es": "Pizza de Cuatro Quesos",
              "zh-CN": "四重奶酪披萨",
              "vi": "Pizza bốn loại phô mai",
              "tl": "Quattro Formaggi Pizza"
            },
            "description": {
              "en": "Mozzarella, gorgonzola, fontina, and parmesan cheese on a wood-fired crust.",
              "es": "Mozzarella, gorgonzola, fontina y queso parmesano sobre una base al horno de leña.",
              "zh-CN": "马苏里拉、戈贡佐拉、丰蒂纳和帕玛森干酪，烤木炭饼底。",
              "vi": "Phô mai mozzarella, gorgonzola, fontina và parmesan trên đế bánh nướng củi.",
              "tl": "Mozzarella, gorgonzola, fontina, at kesong parmesan sa crust na niluto sa kahoy."
            },
            "price": 23,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "veal-marsala-9",
            "name": {
              "en": "Veal Marsala",
              "es": "Ternera al Marsala",
              "zh-CN": "玛萨拉小牛肉",
              "vi": "Thịt bê sốt rượu Marsala",
              "tl": "Veal Marsala"
            },
            "description": {
              "en": "Sautéed veal scaloppine with mushrooms in a sweet Marsala wine reduction.",
              "es": "Escalopes de ternera salteados con champiñones en una reducción de vino dulce Marsala.",
              "zh-CN": "炒小牛肉片配蘑菇，加甜玛萨拉葡萄酒收汁。",
              "vi": "Thịt bê thái lát áp chảo với nấm trong sốt rượu vang ngọt Marsala cô đặc.",
              "tl": "Inihaw na hiwa ng guya na may kabute sa matamis na sarsa ng Marsala wine reduction."
            },
            "price": 32,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "gnocchi-al-pesto-10",
            "name": {
              "en": "Gnocchi al Pesto",
              "es": "Ñoquis al Pesto",
              "zh-CN": "青酱面疙瘩",
              "vi": "Bánh ñochi sốt Pesto",
              "tl": "Gnocchi al Pesto"
            },
            "description": {
              "en": "Potato dumplings tossed in a vibrant basil, pine nut, and parmesan pesto sauce.",
              "es": "Ñoquis de papa mezclados con una vibrante salsa pesto de albahaca, piñones y parmesano.",
              "zh-CN": "土豆面疙瘩，拌入充满活力的罗勒、松子和帕玛森青酱。",
              "vi": "Bánh khoai tây gnocchi trộn với sốt pesto húng quế, hạt thông và phô mai parmesan thơm lừng.",
              "tl": "Mga dumpling na patato na may matingkad na pesto sauce na gawa sa balanoy, pine nuts, at parmesan."
            },
            "price": 21,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          }
        ]
      },
      {
        "id": "drinks-3",
        "name": {
          "en": "Drinks",
          "es": "Bebidas",
          "zh-CN": "饮料",
          "vi": "Đồ Uống",
          "tl": "Inumin"
        },
        "items": [
          {
            "id": "san-pellegrino-sparkling-water-1",
            "name": {
              "en": "San Pellegrino Sparkling Water",
              "es": "Agua con Gas San Pellegrino",
              "zh-CN": "圣培露气泡水",
              "vi": "Nước khoáng có ga San Pellegrino",
              "tl": "San Pellegrino Sparkling Water"
            },
            "description": {
              "en": "Italian sparkling natural mineral water (750ml).",
              "es": "Agua mineral natural con gas italiana (750 ml).",
              "zh-CN": "意大利天然气泡矿泉水（750毫升）。",
              "vi": "Nước khoáng thiên nhiên có ga Ý (750ml).",
              "tl": "Italyang sparkling natural mineral water (750ml)."
            },
            "price": 8,
            "dietaryTags": [
              "vegan",
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "aperol-spritz-2",
            "name": {
              "en": "Aperol Spritz",
              "es": "Aperol Spritz",
              "zh-CN": "阿佩罗Spritz鸡尾酒",
              "vi": "Cocktail Aperol Spritz",
              "tl": "Aperol Spritz"
            },
            "description": {
              "en": "Aperol, Prosecco, splash of soda water, and fresh orange slice.",
              "es": "Aperol, Prosecco, un toque de agua con gas y rodaja de naranja fresca.",
              "zh-CN": "阿佩罗，普罗塞克起泡酒，少许苏打水和新鲜橙片。",
              "vi": "Rượu Aperol, rượu Prosecco, chút nước soda và một lát cam tươi.",
              "tl": "Aperol, Prosecco, katas ng soda water, at sariwang hiwa ng orange."
            },
            "price": 15,
            "dietaryTags": [
              "vegan",
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "espresso-3",
            "name": {
              "en": "Espresso",
              "es": "Café Expreso",
              "zh-CN": "浓缩咖啡",
              "vi": "Cà phê Espresso",
              "tl": "Espresso"
            },
            "description": {
              "en": "Rich and bold single shot of Italian espresso.",
              "es": "Un trago individual, rico y fuerte de espresso italiano.",
              "zh-CN": "浓郁醇厚的意大利单份浓缩咖啡。",
              "vi": "Một shot cà phê espresso Ý đậm đà.",
              "tl": "Mayaman at matapang na iisang shot ng Italyang espresso."
            },
            "price": 4,
            "dietaryTags": [
              "vegan",
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "chianti-classico-wine-glass-4",
            "name": {
              "en": "Chianti Classico Wine (Glass)",
              "es": "Vino Chianti Clásico (Copa)",
              "zh-CN": "经典基安蒂红葡萄酒（杯）",
              "vi": "Rượu vang Chianti Classico (Ly)",
              "tl": "Chianti Classico Wine (Baso)"
            },
            "description": {
              "en": "Dry red wine from Tuscany with notes of cherry, herbs, and leather.",
              "es": "Vino tinto seco de la Toscana con notas de cereza, hierbas y cuero.",
              "zh-CN": "托斯卡纳干红葡萄酒，带有樱桃、草本和皮革的香气。",
              "vi": "Rượu vang đỏ khô từ vùng Tuscany với hương vị anh đào, thảo mộc và da thuộc.",
              "tl": "Tuyong pulang alak mula sa Tuscany na may mga pahiwatig ng cherry, herbs, at balat."
            },
            "price": 14,
            "dietaryTags": [
              "vegan",
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "italian-lemonade-5",
            "name": {
              "en": "Italian Lemonade",
              "es": "Limonada Italiana",
              "zh-CN": "意大利柠檬水",
              "vi": "Nước chanh kiểu Ý",
              "tl": "Italyang Lemonade"
            },
            "description": {
              "en": "Freshly squeezed lemon juice, simple syrup, and sparkling water.",
              "es": "Jugo de limón recién exprimido, jarabe simple y agua con gas.",
              "zh-CN": "鲜榨柠檬汁，糖浆和气泡水。",
              "vi": "Nước cốt chanh tươi vắt, nước đường và nước có ga.",
              "tl": "Sariwang piniga na katas ng limon, simpleng syrup, at sparkling water."
            },
            "price": 6,
            "dietaryTags": [
              "vegan",
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          }
        ]
      },
      {
        "id": "desserts-4",
        "name": {
          "en": "Desserts",
          "es": "Postres",
          "zh-CN": "甜点",
          "vi": "Tráng Miệng",
          "tl": "Mga Matatamis"
        },
        "items": [
          {
            "id": "tiramisu-1",
            "name": {
              "en": "Tiramisu",
              "es": "Tiramisú",
              "zh-CN": "提拉米苏",
              "vi": "Bánh Tiramisu",
              "tl": "Tiramisu"
            },
            "description": {
              "en": "Classic Italian dessert made of ladyfingers dipped in coffee, layered with mascarpone cream and cocoa.",
              "es": "Postre clásico italiano hecho de bizcochos de soletilla mojados en café, crema de mascarpone y cacao.",
              "zh-CN": "经典意大利甜点，由蘸咖啡的手指饼干、马斯卡彭奶油和可可粉制成。",
              "vi": "Món tráng miệng cổ điển của Ý làm từ bánh banh-ki-bích nhúng cà phê, các lớp kem mascarpone và bột ca cao.",
              "tl": "Klasikong matamis mula sa Italya na gawa sa ladyfingers na ibinabad sa kape, mascarpone cream, at kakaw."
            },
            "price": 10,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "panna-cotta-2",
            "name": {
              "en": "Panna Cotta",
              "es": "Panna Cotta",
              "zh-CN": "意式奶冻",
              "vi": "Bánh Panna Cotta",
              "tl": "Panna Cotta"
            },
            "description": {
              "en": "Silky cooked cream dessert served with a seasonal berry compote.",
              "es": "Postre de crema cocida sedosa servido con una compota de bayas de temporada.",
              "zh-CN": "丝滑的煮奶油甜点，配季节性浆果果酱。",
              "vi": "Món kem nấu mịn màng phục vụ kèm mứt quả mọng theo mùa.",
              "tl": "Malambot at lutong cream dessert na inihain na may siksik na berry compote sa panahon."
            },
            "price": 9,
            "dietaryTags": [
              "vegetarian",
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "cannoli-siciliani-3",
            "name": {
              "en": "Cannoli Siciliani",
              "es": "Cannoli Siciliano",
              "zh-CN": "西西里奶油卷",
              "vi": "Bánh Cannoli Siciliani",
              "tl": "Cannoli Siciliani"
            },
            "description": {
              "en": "Crispy pastry shells filled with sweet ricotta cheese, chocolate chips, and pistachios.",
              "es": "Conchas de masa crujientes rellenas de queso ricotta dulce, chispas de chocolate y pistachos.",
              "zh-CN": "酥脆的糕点壳，填入甜里科塔干酪、巧克力豆和开心果碎。",
              "vi": "Vỏ bánh giòn nhân phô mai ricotta ngọt, vụn sô cô la và hạt dẻ cười.",
              "tl": "Malutong na crust na puno ng matamis na kesong ricotta, chocolate chips, at pistachios."
            },
            "price": 9.5,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "gelato-assortito-4",
            "name": {
              "en": "Gelato Assortito",
              "es": "Gelato Surtido",
              "zh-CN": "意式冰淇淋拼盘",
              "vi": "Kem Gelato tổng hợp",
              "tl": "Pinagsamang Gelato"
            },
            "description": {
              "en": "Selection of house-made Italian gelatos (ask your server for daily flavors).",
              "es": "Selección de gelatos italianos caseros (pregunte a su mesero por los sabores del día).",
              "zh-CN": "精选自制意式冰淇淋（请向服务员询问每日口味）。",
              "vi": "Lựa chọn các loại kem gelato Ý tự làm (hỏi nhân viên phục vụ về hương vị trong ngày).",
              "tl": "Pagpipilian ng gawang-bahay na Italyang gelato (itanong sa server ang lasa sa araw na ito)."
            },
            "price": 8.5,
            "dietaryTags": [
              "vegetarian",
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          }
        ]
      }
    ]
  },
  {
    "id": "sixty-vines-houston",
    "name": "Sixty Vines",
    "city": "Houston",
    "state": "TX",
    "neighborhood": "Rice Village",
    "zip": "77005",
    "address": "2417 Rice Blvd",
    "phone": "(346) 444-5544",
    "openingHours": {
      "mon": {
        "open": "11:00",
        "close": "22:00"
      },
      "tue": {
        "open": "11:00",
        "close": "22:00"
      },
      "wed": {
        "open": "11:00",
        "close": "22:00"
      },
      "thu": {
        "open": "11:00",
        "close": "23:00"
      },
      "fri": {
        "open": "11:00",
        "close": "00:00"
      },
      "sat": {
        "open": "10:00",
        "close": "00:00"
      },
      "sun": {
        "open": "10:00",
        "close": "21:00"
      }
    },
    "lastVerified": "2027-01-01",
    "sourceUrl": "https://sixtyvines.com/location/houston-texas/",
    "isPlaceholder": false,
    "categories": [
      {
        "id": "boards-bites-1",
        "name": {
          "en": "Boards & Bites",
          "es": "Tablas y Bocados",
          "zh-CN": "拼盘与小食",
          "vi": "Món Khay & Đồ Nhẹ",
          "tl": "Mga Salubong at Pica-pica"
        },
        "items": [
          {
            "id": "shrimp-a-la-plancha-1",
            "name": {
              "en": "Shrimp a la Plancha",
              "es": "Camarones a la Plancha",
              "zh-CN": "铁板虾",
              "vi": "Tôm Nướng Vỉ",
              "tl": "Hipon sa Plancha"
            },
            "description": {
              "en": "Garlic butter, white wine, charred lemon, grilled sourdough",
              "es": "Mantequilla de ajo, vino blanco, limón tatemado, pan de masa madre a la parrilla",
              "zh-CN": "蒜香黄油、白葡萄酒、烤柠檬、烤酸面包",
              "vi": "Bơ tỏi, rượu vang trắng, chanh nướng, bánh mì chua nướng",
              "tl": "Bawang mantikilya, puting alak, inihaw na lemon, inihaw na sourdough"
            },
            "price": 18,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "charred-octopus-2",
            "name": {
              "en": "Charred Octopus",
              "es": "Pulpo Tatemado",
              "zh-CN": "炭烤章鱼",
              "vi": "Bạch Tuộc Nướng",
              "tl": "Inihaw na Pugita"
            },
            "description": {
              "en": "Romesco sauce, chorizo oil, fingerling potatoes, crispy capers",
              "es": "Salsa romesco, aceite de chorizo, papas cambray, alcaparras crujientes",
              "zh-CN": "罗梅斯科酱、香肠油、手指土豆、香脆酸豆",
              "vi": "Xốt romesco, dầu xúc xích chorizo, khoai tây ngón tay, nụ bạch hoa giòn",
              "tl": "Sarsa ng romesco, langis ng chorizo, patatas, malutong na capers"
            },
            "price": 21,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "crispy-artichokes-3",
            "name": {
              "en": "Crispy Artichokes",
              "es": "Alcachofas Crujientes",
              "zh-CN": "香酥洋蓟",
              "vi": "Atiso Giòn",
              "tl": "Malutong na Artichoke"
            },
            "description": {
              "en": "Lemon aioli, parmesan, herbs",
              "es": "Aioli de limón, queso parmesano, hierbas",
              "zh-CN": "柠檬蒜泥蛋黄酱、帕玛森干酪、香草",
              "vi": "Sốt aioli chanh, phô mai parmesan, rau thơm",
              "tl": "Lemon aioli, kesong parmesan, mga damo"
            },
            "price": 15,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "house-made-meatballs-4",
            "name": {
              "en": "House Made Meatballs",
              "es": "Albóndigas de la Casa",
              "zh-CN": "自制肉丸",
              "vi": "Thịt Viên Nhà Làm",
              "tl": "Gawang-Bahay na Bola-bola"
            },
            "description": {
              "en": "Veal, pork, and beef, pomodoro sauce, polenta, parmesan",
              "es": "Ternera, cerdo y res, salsa pomodoro, polenta, parmesano",
              "zh-CN": "小牛肉、猪肉和牛肉、番茄酱、玉米糊、帕玛森干酪",
              "vi": "Thịt bê, thịt heo và thịt bò, xốt pomodoro, bột ngô polenta, phô mai parmesan",
              "tl": "Karne ng baka, baboy, at baka, sarsa ng pomodoro, polenta, parmesan"
            },
            "price": 17,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "goat-cheese-croquettes-5",
            "name": {
              "en": "Goat Cheese Croquettes",
              "es": "Croquetas de Queso de Cabra",
              "zh-CN": "山羊奶酪可乐饼",
              "vi": "Bánh Croquete Phô Mai Dê",
              "tl": "Croquettes ng Kesong Kambing"
            },
            "description": {
              "en": "Hot honey, cracked black pepper",
              "es": "Miel picante, pimienta negra agrietada",
              "zh-CN": "辣蜂蜜、现磨黑胡椒",
              "vi": "Mật ong cay, tiêu đen đập dập",
              "tl": "Maanghang na pulot, durog na itim na paminta"
            },
            "price": 14,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "board-for-four-6",
            "name": {
              "en": "Board For Four",
              "es": "Tabla Para Cuatro",
              "zh-CN": "四人拼盘",
              "vi": "Khay Cho Bốn Người",
              "tl": "Platter para sa Apat"
            },
            "description": {
              "en": "Selection of four meats and four cheeses with accompaniments",
              "es": "Selección de cuatro carnes y cuatro quesos con acompañamientos",
              "zh-CN": "精选四款肉类和四款奶酪及配菜",
              "vi": "Lựa chọn bốn loại thịt và bốn loại phô mai kèm gia vị",
              "tl": "Pagpipilian ng apat na uri ng karne at apat na keso na may mga kasama"
            },
            "price": 42,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          }
        ]
      },
      {
        "id": "salads-pizzas-2",
        "name": {
          "en": "Salads & Pizzas",
          "es": "Ensaladas y Pizzas",
          "zh-CN": "沙拉与披萨",
          "vi": "Salad & Pizza",
          "tl": "Mga Salad at Pizza"
        },
        "items": [
          {
            "id": "local-burrata-1",
            "name": {
              "en": "Local Burrata",
              "es": "Burrata Local",
              "zh-CN": "本地布拉塔奶酪",
              "vi": "Phô Mai Burrata Địa Phương",
              "tl": "Lokal na Burrata"
            },
            "description": {
              "en": "Roasted stone fruit, prosciutto, basil oil, grilled sourdough",
              "es": "Fruta de hueso asada, jamón serrano, aceite de albahaca, pan de masa madre a la parrilla",
              "zh-CN": "烤核果、意式生火腿、罗勒油、烤酸面包",
              "vi": "Trái cây hạch nướng, thịt hun khói prosciutto, dầu húng quế, bánh mì chua nướng",
              "tl": "Inihaw na prutas, prosciutto, langis ng basil, inihaw na sourdough"
            },
            "price": 19,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "fig-prosciutto-pizza-2",
            "name": {
              "en": "Fig & Prosciutto Pizza",
              "es": "Pizza de Higo y Jamón Serrano",
              "zh-CN": "无花果意式生火腿披萨",
              "vi": "Pizza Sung & Thịt Prosciutto",
              "tl": "Pizza ng Fig at Prosciutto"
            },
            "description": {
              "en": "Black mission figs, gorgonzola dolce, arugula, balsamic glaze",
              "es": "Higos negros mission, gorgonzola dolce, arúgula, glaseado balsámico",
              "zh-CN": "黑米欣无花果、多尔切戈贡佐拉奶酪、芝麻菜、香醋釉",
              "vi": "Sung đen Mission, phô mai gorgonzola dolce, rau arugula, xốt giấm balsamic",
              "tl": "Black mission figs, gorgonzola dolce, arugula, balsamic glaze"
            },
            "price": 21,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "sausage-peppers-pizza-3",
            "name": {
              "en": "Sausage & Peppers Pizza",
              "es": "Pizza de Salchicha y Pimientos",
              "zh-CN": "香肠青椒披萨",
              "vi": "Pizza Xúc Xích & Ớt Chuông",
              "tl": "Pizza ng Sausage at Sili"
            },
            "description": {
              "en": "House made fennel sausage, sweet peppers, mozzarella, pomodoro",
              "es": "Salchicha de hinojo de la casa, pimientos dulces, mozzarella, pomodoro",
              "zh-CN": "自制茴香香肠、甜椒、马苏里拉奶酪、番茄酱",
              "vi": "Xúc xích thì là nhà làm, ớt ngọt, phô mai mozzarella, xốt pomodoro",
              "tl": "Gawang-bahay na fennel sausage, matamis na sili, mozzarella, pomodoro"
            },
            "price": 20,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "shaved-mushroom-pizza-4",
            "name": {
              "en": "Shaved Mushroom Pizza",
              "es": "Pizza de Hongos Laminados",
              "zh-CN": "切片蘑菇披萨",
              "vi": "Pizza Nấm Thái Mỏng",
              "tl": "Pizza ng Hiwa-hiwang Mushroom"
            },
            "description": {
              "en": "Fontina, thyme, garlic cream, truffle oil",
              "es": "Fontina, tomillo, crema de ajo, aceite de trufa",
              "zh-CN": "芳缇娜奶酪、百里香、大蒜奶油、松露油",
              "vi": "Phô mai fontina, cỏ xạ hương, kem tỏi, dầu nấm truffle",
              "tl": "Fontina, thyme, bawang cream, langis ng truffle"
            },
            "price": 20,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "chopped-chicken-salad-5",
            "name": {
              "en": "Chopped Chicken Salad",
              "es": "Ensalada de Pollo Picada",
              "zh-CN": "鸡肉碎沙拉",
              "vi": "Salad Gà Cắt Nhỏ",
              "tl": "Tinadtad na Salad ng Manok"
            },
            "description": {
              "en": "Rotisserie chicken, avocado, dates, corn, goat cheese, marcona almonds, champagne vinaigrette",
              "es": "Pollo al asador, aguacate, dátiles, maíz, queso de cabra, almendras marcona, vinagreta de champaña",
              "zh-CN": "烤鸡、牛油果、椰枣、玉米、山羊奶酪、马尔科纳杏仁、香槟油醋汁",
              "vi": "Gà quay lò, bơ, chà là, ngô, phô mai dê, hạnh nhân marcona, xốt giấm champagne",
              "tl": "Rotisserie na manok, abukado, dates, mais, kesong kambing, marcona almonds, champagne vinaigrette"
            },
            "price": 21,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "caesar-salad-6",
            "name": {
              "en": "Caesar Salad",
              "es": "Ensalada César",
              "zh-CN": "凯撒沙拉",
              "vi": "Salad Caesar",
              "tl": "Caesar Salad"
            },
            "description": {
              "en": "Little gem lettuce, sourdough croutons, parmesan, classic dressing",
              "es": "Lechuga little gem, picatostes de masa madre, parmesano, aderezo clásico",
              "zh-CN": "小长叶生菜、酸面包脆块、帕玛森干酪、经典沙拉酱",
              "vi": "Xà lách little gem, bánh mì nướng giòn, phô mai parmesan, xốt truyền thống",
              "tl": "Little gem lettuce, sourdough croutons, parmesan, klasikong dressing"
            },
            "price": 16,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          }
        ]
      },
      {
        "id": "entrees-3",
        "name": {
          "en": "Entrees",
          "es": "Platos Principales",
          "zh-CN": "主菜",
          "vi": "Món Chính",
          "tl": "Pangunahing Ulam"
        },
        "items": [
          {
            "id": "bolognese-1",
            "name": {
              "en": "Bolognese",
              "es": "boloñesa",
              "zh-CN": "博洛尼亚肉酱面",
              "vi": "Mì Sốt Thịt Bằm Bolognese",
              "tl": "Bolognese"
            },
            "description": {
              "en": "House made tagliatelle, pork and beef ragu, parmesan",
              "es": "Tagliatelle casero, ragú de cerdo y res, parmesano",
              "zh-CN": "自制宽面条、猪肉牛肉肉酱、帕玛森干酪",
              "vi": "Mì tagliatelle nhà làm, ragu thịt heo và thịt bò, phô mai parmesan",
              "tl": "Gawang-bahay na tagliatelle, ragu ng baboy at baka, parmesan"
            },
            "price": 24,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "pan-seared-salmon-2",
            "name": {
              "en": "Pan Seared Salmon",
              "es": "Salmón a la Plancha",
              "zh-CN": "煎三文鱼",
              "vi": "Cá Hồi Áp Chảo",
              "tl": "Pan Seared Salmon"
            },
            "description": {
              "en": "Sunchoke purée, roasted mushrooms, spinach, lemon herb butter",
              "es": "Puré de tupinambo, hongos asados, espinacas, mantequilla de limón y hierbas",
              "zh-CN": "洋姜泥、烤蘑菇、菠菜、柠檬香草黄油",
              "vi": "Khoai mỡ tây nghiền, nấm nướng, rau chân vịt, bơ chanh thảo mộc",
              "tl": "Sunchoke purée, inihaw na mushroom, spinach, lemon herb butter"
            },
            "price": 29,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "prime-ribeye-3",
            "name": {
              "en": "Prime Ribeye",
              "es": "Ribeye Prime",
              "zh-CN": "极品肋眼牛排",
              "vi": "Bít Tết Ribeye Thượng Hạng",
              "tl": "Prime Ribeye"
            },
            "description": {
              "en": "14oz, roasted fingerling potatoes, chimichurri, garlic butter",
              "es": "14 oz, papas cambray asadas, chimichurri, mantequilla de ajo",
              "zh-CN": "14盎司、烤手指土豆、阿根廷青酱、蒜香黄油",
              "vi": "14oz, khoai tây ngón tay nướng, xốt chimichurri, bơ tỏi",
              "tl": "14oz, inihaw na patatas, chimichurri, bawang mantikilya"
            },
            "price": 46,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "roasted-half-chicken-4",
            "name": {
              "en": "Roasted Half Chicken",
              "es": "Medio Pollo Asado",
              "zh-CN": "烤半鸡",
              "vi": "Nửa Con Gà Quay",
              "tl": "Inihaw na Kalahating Manok"
            },
            "description": {
              "en": "Lemon, garlic, herbs, broccolini, pan jus",
              "es": "Limón, ajo, hierbas, brócolini, jugo de cocción",
              "zh-CN": "柠檬、大蒜、香草、西兰花苗、原汁",
              "vi": "Chanh, tỏi, thảo mộc, bông cải xanh mini, nước xốt gà",
              "tl": "Lemon, bawang, mga damo, broccolini, pan jus"
            },
            "price": 28,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "bucatini-cacio-e-pepe-5",
            "name": {
              "en": "Bucatini Cacio e Pepe",
              "es": "Bucatini Cacio e Pepe",
              "zh-CN": "奶酪黑胡椒 Bucatini 意面",
              "vi": "Mì Bucatini Phô Mai & Tiêu",
              "tl": "Bucatini Cacio e Pepe"
            },
            "description": {
              "en": "Pecorino romano, cracked black pepper, bucatini pasta",
              "es": "Pecorino romano, pimienta negra agrietada, pasta bucatini",
              "zh-CN": "罗马佩科里诺奶酪、现磨黑胡椒、布卡蒂尼面条",
              "vi": "Phô mai pecorino romano, tiêu đen đập dập, mì bucatini",
              "tl": "Pecorino romano, durog na itim na paminta, bucatini pasta"
            },
            "price": 22,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          }
        ]
      },
      {
        "id": "desserts-4",
        "name": {
          "en": "Desserts",
          "es": "Postres",
          "zh-CN": "甜点",
          "vi": "Món Tráng Miệng",
          "tl": "Mga Dessert"
        },
        "items": [
          {
            "id": "olive-oil-cake-1",
            "name": {
              "en": "Olive Oil Cake",
              "es": "Pastel de Aceite de Oliva",
              "zh-CN": "橄榄油蛋糕",
              "vi": "Bánh Ngọt Dầu Ô Liu",
              "tl": "Olive Oil Cake"
            },
            "description": {
              "en": "Citrus marmalade, mascarpone mousse, candied pistachios",
              "es": "Mermelada de cítricos, mousse de mascarpone, pistaches confitados",
              "zh-CN": "柑橘果酱、马斯卡彭慕斯、糖渍开心果",
              "vi": "Mứt cam chanh, mousse mascarpone, hạt dẻ cười ngào đường",
              "tl": "Citrus marmalade, mascarpone mousse, candied pistachios"
            },
            "price": 12,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "salted-caramel-cheesecake-2",
            "name": {
              "en": "Salted Caramel Cheesecake",
              "es": "Cheesecake de Caramelo Salado",
              "zh-CN": "海盐焦糖芝士蛋糕",
              "vi": "Bánh Cheesecake Caramel Muối",
              "tl": "Salted Caramel Cheesecake"
            },
            "description": {
              "en": "Graham cracker crust, dark chocolate shavings, sea salt",
              "es": "Costra de galleta graham, virutas de chocolate amargo, sal marina",
              "zh-CN": "全麦饼干底、黑巧克力碎、海盐",
              "vi": "Đế bánh quy graham, vụn sô cô la đen, muối biển",
              "tl": "Graham cracker crust, dark chocolate shavings, asin sa dagat"
            },
            "price": 13,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "affogato-3",
            "name": {
              "en": "Affogato",
              "es": "Affogato",
              "zh-CN": "阿芙佳朵",
              "vi": "Affogato",
              "tl": "Affogato"
            },
            "description": {
              "en": "Vanilla bean gelato drowned in a shot of hot espresso, biscotti",
              "es": "Gelato de vainilla ahogado en un trago de espresso caliente, biscotti",
              "zh-CN": "香草冰淇淋浇上热浓缩咖啡、意式脆饼",
              "vi": "Kem gelato va ni chan trong một ly espresso nóng, bánh quy biscotti",
              "tl": "Vanilla bean gelato na nilagyan ng mainit na espresso, biscotti"
            },
            "price": 10,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          }
        ]
      }
    ]
  },
  {
    "id": "haverkamp-cafe-houston",
    "name": "Haverkamp Cafe",
    "city": "Houston",
    "state": "TX",
    "neighborhood": "Museum District",
    "zip": "77005",
    "address": "5601 Main St",
    "phone": "(713) 555-0199",
    "openingHours": {
      "mon": {
        "open": "11:00",
        "close": "22:00"
      },
      "tue": {
        "open": "11:00",
        "close": "22:00"
      },
      "wed": {
        "open": "11:00",
        "close": "22:00"
      },
      "thu": {
        "open": "11:00",
        "close": "22:00"
      },
      "fri": {
        "open": "11:00",
        "close": "23:00"
      },
      "sat": {
        "open": "11:00",
        "close": "23:00"
      },
      "sun": null
    },
    "lastVerified": "2027-01-01",
    "sourceUrl": "https://www.haverkampcafe.com",
    "isPlaceholder": false,
    "categories": [
      {
        "id": "appetizers-1",
        "name": {
          "en": "Appetizers",
          "es": "Entradas",
          "zh-CN": "开胃菜",
          "vi": "Khai vị",
          "tl": "Pampagana"
        },
        "items": [
          {
            "id": "house-salad-1",
            "name": {
              "en": "House Salad",
              "es": "Ensalada de la casa",
              "zh-CN": "招牌沙拉",
              "vi": "Xà lách nhà làm",
              "tl": "House Salad"
            },
            "description": {
              "en": "Mixed greens with cherry tomatoes, cucumbers, and house vinaigrette.",
              "es": "Verduras mixtas con tomates cherry, pepinos y vinagreta de la casa.",
              "zh-CN": "混合生菜配圣女果、黄瓜和自制油醋汁。",
              "vi": "Rau trộn với cà chua bi, dưa chuột và sốt dầu giấm nhà làm.",
              "tl": "Mixed greens na may cherry tomatoes, cucumber, at house vinaigrette."
            },
            "price": 8.5,
            "dietaryTags": [
              "vegetarian",
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "tomato-basil-soup-2",
            "name": {
              "en": "Tomato Basil Soup",
              "es": "Sopa de tomate y albahaca",
              "zh-CN": "番茄罗勒汤",
              "vi": "Súp cà chua húng quế",
              "tl": "Tomato Basil Soup"
            },
            "description": {
              "en": "Creamy tomato soup infused with fresh basil and served with croutons.",
              "es": "Sopa cremosa de tomate con albahaca fresca y servida con picatostes.",
              "zh-CN": "奶油番茄汤加入新鲜罗勒，配面包丁。",
              "vi": "Súp cà chua kem hòa quyện với húng quế tươi và phục vụ kèm bánh mì nướng giòn.",
              "tl": "Malinamnam na tomato soup na may sariwang basil at kasamang croutons."
            },
            "price": 7,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "garlic-bread-3",
            "name": {
              "en": "Garlic Bread",
              "es": "Pan de ajo",
              "zh-CN": "大蒜面包",
              "vi": "Bánh mì bơ tỏi",
              "tl": "Garlic Bread"
            },
            "description": {
              "en": "Toasted artisan bread with garlic butter and herbs.",
              "es": "Pan artesanal tostado con mantequilla de ajo y hierbas.",
              "zh-CN": "烤手工面包配大蒜黄油和香草。",
              "vi": "Bánh mì thủ công nướng với bơ tỏi và thảo mộc.",
              "tl": "Inihaw na artisan bread na may garlic butter at herbs."
            },
            "price": 6,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "bruschetta-4",
            "name": {
              "en": "Bruschetta",
              "es": "Bruschetta",
              "zh-CN": "意式烤面包",
              "vi": "Bruschetta",
              "tl": "Bruschetta"
            },
            "description": {
              "en": "Grilled bread rubbed with garlic and topped with diced tomatoes, olive oil, and basil.",
              "es": "Pan a la parrilla frotado con ajo y cubierto con tomates picados, aceite de oliva y albahaca.",
              "zh-CN": "烤面包抹上大蒜，配以番茄丁、橄榄油和罗勒。",
              "vi": "Bánh mì nướng thoa tỏi và phủ cà chua cắt hạt lựu, dầu ô liu và húng quế.",
              "tl": "Inihaw na tinapay na may bawang at tinadtad na kamatis, olive oil, at basil."
            },
            "price": 9,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "stuffed-mushrooms-5",
            "name": {
              "en": "Stuffed Mushrooms",
              "es": "Champiñones rellenos",
              "zh-CN": "酿蘑菇",
              "vi": "Nấm nhồi",
              "tl": "Stuffed Mushrooms"
            },
            "description": {
              "en": "Mushroom caps stuffed with herbs, cheese, and breadcrumbs.",
              "es": "Sombreros de champiñones rellenos de hierbas, queso y pan rallado.",
              "zh-CN": "蘑菇盖里填满香草、奶酪和面包屑。",
              "vi": "Nấm nhồi thảo mộc, phô mai và vụn bánh mì.",
              "tl": "Mga kabute na puno ng herbs, keso, at breadcrumbs."
            },
            "price": 10.5,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          }
        ]
      },
      {
        "id": "entrees-2",
        "name": {
          "en": "Entrees",
          "es": "Platos principales",
          "zh-CN": "主菜",
          "vi": "Món chính",
          "tl": "Pangunahing ulam"
        },
        "items": [
          {
            "id": "grilled-salmon-1",
            "name": {
              "en": "Grilled Salmon",
              "es": "Salmón a la parrilla",
              "zh-CN": "烤三文鱼",
              "vi": "Cá hồi nướng",
              "tl": "Grilled Salmon"
            },
            "description": {
              "en": "Fresh Atlantic salmon served with asparagus and lemon butter sauce.",
              "es": "Salmón fresco del Atlántico servido con espárragos y salsa de mantequilla de limón.",
              "zh-CN": "新鲜大西洋三文鱼配芦笋和柠檬黄油酱。",
              "vi": "Cá hồi Đại Tây Dương tươi phục vụ kèm măng tây và sốt bơ chanh.",
              "tl": "Sariwang Atlantic salmon na may kasamang asparagus at lemon butter sauce."
            },
            "price": 22,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "classic-cheeseburger-2",
            "name": {
              "en": "Classic Cheeseburger",
              "es": "Hamburguesa clásica con queso",
              "zh-CN": "经典芝士汉堡",
              "vi": "Burger phô mai cổ điển",
              "tl": "Classic Cheeseburger"
            },
            "description": {
              "en": "Beef patty with cheddar cheese, lettuce, tomato, and brioche bun.",
              "es": "Carne de res con queso cheddar, lechuga, tomate y pan brioche.",
              "zh-CN": "牛肉饼配切达干酪、生菜、番茄和布里欧面包。",
              "vi": "Thịt bò băm với phô mai cheddar, xà lách, cà chua và bánh mì brioche.",
              "tl": "Beef patty na may cheddar cheese, lettuce, tomato, at brioche bun."
            },
            "price": 15,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "chicken-alfredo-3",
            "name": {
              "en": "Chicken Alfredo",
              "es": "Pollo Alfredo",
              "zh-CN": "奶油鸡肉意面",
              "vi": "Mì gà sốt Alfredo",
              "tl": "Chicken Alfredo"
            },
            "description": {
              "en": "Fettuccine pasta tossed in a creamy parmesan sauce with grilled chicken.",
              "es": "Pasta fettuccine en salsa cremosa de parmesano con pollo a la parrilla.",
              "zh-CN": "宽面条拌入奶油帕尔马干酪酱和烤鸡肉。",
              "vi": "Mì fettuccine trộn với sốt kem parmesan và gà nướng.",
              "tl": "Fettuccine pasta sa creamy parmesan sauce na may grilled chicken."
            },
            "price": 18,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "vegetable-stir-fry-4",
            "name": {
              "en": "Vegetable Stir Fry",
              "es": "Salteado de verduras",
              "zh-CN": "蔬菜炒菜",
              "vi": "Rau xào",
              "tl": "Vegetable Stir Fry"
            },
            "description": {
              "en": "Assorted fresh vegetables tossed in a savory soy-ginger glaze over rice.",
              "es": "Variedad de verduras frescas salteadas en un sabroso glaseado de soja y jengibre sobre arroz.",
              "zh-CN": "各种新鲜蔬菜拌入美味的酱油生姜釉，配米饭。",
              "vi": "Các loại rau tươi xào với sốt xì dầu gừng đậm đà trên nền cơm.",
              "tl": "Iba't ibang sariwang gulay sa soy-ginger glaze sa ibabaw ng kanin."
            },
            "price": 14,
            "dietaryTags": [
              "vegetarian",
              "vegan"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "ribeye-steak-5",
            "name": {
              "en": "Ribeye Steak",
              "es": "Bistec de chuletón",
              "zh-CN": "肋眼牛排",
              "vi": "Bít tết thăn lưng",
              "tl": "Ribeye Steak"
            },
            "description": {
              "en": "Juicy 12oz ribeye steak served with mashed potatoes and seasonal vegetables.",
              "es": "Jugoso bistec de chuletón de 12 oz servido con puré de papas y verduras de temporada.",
              "zh-CN": "多汁的12盎司肋眼牛排配土豆泥和时令蔬菜。",
              "vi": "Bít tết thăn lưng 12oz mọng nước phục vụ kèm khoai tây nghiền và rau củ theo mùa.",
              "tl": "Juicy 12oz ribeye steak na may mashed potatoes at seasonal vegetables."
            },
            "price": 28,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "margherita-pizza-6",
            "name": {
              "en": "Margherita Pizza",
              "es": "Pizza Margherita",
              "zh-CN": "玛格丽塔披萨",
              "vi": "Pizza Margherita",
              "tl": "Margherita Pizza"
            },
            "description": {
              "en": "Traditional pizza with tomato sauce, fresh mozzarella, and basil leaves.",
              "es": "Pizza tradicional con salsa de tomate, mozzarella fresca y hojas de albahaca.",
              "zh-CN": "传统披萨配番茄酱、新鲜马苏里拉奶酪和罗勒叶。",
              "vi": "Pizza truyền thống với sốt cà chua, phô mai mozzarella tươi và lá húng quế.",
              "tl": "Tradisyunal na pizza na may tomato sauce, sariwang mozzarella, at dahon ng basil."
            },
            "price": 16,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "mushroom-risotto-7",
            "name": {
              "en": "Mushroom Risotto",
              "es": "Risotto de champiñones",
              "zh-CN": "蘑菇烩饭",
              "vi": "Cơm Ý nấm",
              "tl": "Mushroom Risotto"
            },
            "description": {
              "en": "Creamy Arborio rice cooked with wild mushrooms, garlic, and parmesan.",
              "es": "Arroz Arborio cremoso cocinado con champiñones silvestres, ajo y parmesano.",
              "zh-CN": "奶油阿尔博里奥米饭配野生蘑菇、大蒜和帕尔马干酪。",
              "vi": "Cơm Arborio béo ngậy nấu với nấm hoang dã, tỏi và phô mai parmesan.",
              "tl": "Creamy Arborio rice na niluto kasama ang wild mushrooms, bawang, at parmesan."
            },
            "price": 17.5,
            "dietaryTags": [
              "vegetarian",
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "pesto-pasta-8",
            "name": {
              "en": "Pesto Pasta",
              "es": "Pasta al pesto",
              "zh-CN": "罗勒青酱意面",
              "vi": "Mì sốt pesto",
              "tl": "Pesto Pasta"
            },
            "description": {
              "en": "Penne pasta tossed in homemade basil pesto with cherry tomatoes and pine nuts.",
              "es": "Pasta penne mezclada con pesto de albahaca casero con tomates cherry y piñones.",
              "zh-CN": "笔管面拌入自制罗勒青酱、圣女果和松子。",
              "vi": "Mì penne trộn với sốt pesto húng quế nhà làm kèm cà chua bi và hạt thông.",
              "tl": "Penne pasta na may homemade basil pesto, cherry tomatoes, at pine nuts."
            },
            "price": 15.5,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          }
        ]
      },
      {
        "id": "drinks-3",
        "name": {
          "en": "Drinks",
          "es": "Bebidas",
          "zh-CN": "饮料",
          "vi": "Đồ uống",
          "tl": "Inumin"
        },
        "items": [
          {
            "id": "iced-tea-1",
            "name": {
              "en": "Iced Tea",
              "es": "Té helado",
              "zh-CN": "冰茶",
              "vi": "Trà đá",
              "tl": "Iced Tea"
            },
            "description": {
              "en": "Freshly brewed sweetened or unsweetened iced tea.",
              "es": "Té helado recién hecho, endulzado o sin endulzar.",
              "zh-CN": "鲜酿甜冰茶或无糖冰茶。",
              "vi": "Trà đá mới pha có đường hoặc không đường.",
              "tl": "Sariwang timplang iced tea na may tamis o wala."
            },
            "price": 3,
            "dietaryTags": [
              "vegetarian",
              "vegan",
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "lemonade-2",
            "name": {
              "en": "Lemonade",
              "es": "Limonada",
              "zh-CN": "柠檬水",
              "vi": "Nước chanh",
              "tl": "Lemonade"
            },
            "description": {
              "en": "Made from scratch with fresh lemons and cane sugar.",
              "es": "Hecho desde cero con limones frescos y azúcar de caña.",
              "zh-CN": "用新鲜柠檬和蔗糖现做。",
              "vi": "Pha chế từ chanh tươi và đường mía.",
              "tl": "Gawa sa sariwang lemon at cane sugar."
            },
            "price": 3.5,
            "dietaryTags": [
              "vegetarian",
              "vegan",
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "espresso-3",
            "name": {
              "en": "Espresso",
              "es": "Café espresso",
              "zh-CN": "意式浓缩咖啡",
              "vi": "Cà phê espresso",
              "tl": "Espresso"
            },
            "description": {
              "en": "Rich and bold single shot of artisan espresso.",
              "es": "Un trago individual, rico y fuerte de espresso artesanal.",
              "zh-CN": "浓郁醇厚的手工意式浓缩咖啡。",
              "vi": "Một shot cà phê espresso thủ công đậm đà.",
              "tl": "Matapang at masining na shot ng espresso."
            },
            "price": 2.75,
            "dietaryTags": [
              "vegetarian",
              "vegan",
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "cappuccino-4",
            "name": {
              "en": "Cappuccino",
              "es": "Capuchino",
              "zh-CN": "卡布奇诺",
              "vi": "Cà phê cappuccino",
              "tl": "Cappuccino"
            },
            "description": {
              "en": "Espresso with equal parts steamed milk and milk foam.",
              "es": "Espresso con partes iguales de leche vaporizada y espuma de leche.",
              "zh-CN": "意式浓缩咖啡配等量蒸牛奶和奶泡。",
              "vi": "Espresso với các phần bằng nhau gồm sữa tươi đánh nóng và bọt sữa.",
              "tl": "Espresso na may pantay na bahagi ng steamed milk at milk foam."
            },
            "price": 4.5,
            "dietaryTags": [
              "vegetarian",
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "sparkling-water-5",
            "name": {
              "en": "Sparkling Water",
              "es": "Agua con gas",
              "zh-CN": "苏打水",
              "vi": "Nước khoáng có ga",
              "tl": "Sparkling Water"
            },
            "description": {
              "en": "Refreshing bottled sparkling mineral water.",
              "es": "Agua mineral con gas embotellada y refrescante.",
              "zh-CN": "清爽的瓶装气泡矿泉水。",
              "vi": "Nước khoáng có ga đóng chai sảng khoái.",
              "tl": "Naka-bote at nakakapanibagong sparkling mineral water."
            },
            "price": 3.25,
            "dietaryTags": [
              "vegetarian",
              "vegan",
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "house-red-wine-6",
            "name": {
              "en": "House Red Wine",
              "es": "Vino tinto de la casa",
              "zh-CN": "招牌红葡萄酒",
              "vi": "Rượu vang đỏ nhà làm",
              "tl": "House Red Wine"
            },
            "description": {
              "en": "Glass of our selected velvety smooth red wine.",
              "es": "Copa de nuestro vino tinto seleccionado, suave y aterciopelado.",
              "zh-CN": "一杯精选的丝滑红葡萄酒。",
              "vi": "Ly rượu vang đỏ mượt mà được chọn lọc của chúng tôi.",
              "tl": "Isang baso ng aming piniling malambot at makinis na red wine."
            },
            "price": 9,
            "dietaryTags": [
              "vegetarian",
              "vegan",
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "house-white-wine-7",
            "name": {
              "en": "House White Wine",
              "es": "Vino blanco de la casa",
              "zh-CN": "招牌白葡萄酒",
              "vi": "Rượu vang trắng nhà làm",
              "tl": "House White Wine"
            },
            "description": {
              "en": "Glass of crisp and refreshing white wine.",
              "es": "Copa de vino blanco fresco y refrescante.",
              "zh-CN": "一杯清爽脆爽的白葡萄酒。",
              "vi": "Ly rượu vang trắng tươi mát và sảng khoái.",
              "tl": "Isang baso ng malutong at nakakapanibagong white wine."
            },
            "price": 9,
            "dietaryTags": [
              "vegetarian",
              "vegan",
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "craft-beer-8",
            "name": {
              "en": "Craft Beer",
              "es": "Cerveza artesanal",
              "zh-CN": "精酿啤酒",
              "vi": "Bia thủ công",
              "tl": "Craft Beer"
            },
            "description": {
              "en": "Selection of rotating local craft beers on tap.",
              "es": "Selección de cervezas artesanales locales de barril.",
              "zh-CN": "精选本地生榨精酿啤酒。",
              "vi": "Tuyển chọn các loại bia thủ công địa phương tươi.",
              "tl": "Seleksyon ng mga lokal na craft beer sa gripo."
            },
            "price": 6.5,
            "dietaryTags": [
              "vegetarian",
              "vegan"
            ],
            "imageUrl": null,
            "imageAlt": null
          }
        ]
      },
      {
        "id": "desserts-4",
        "name": {
          "en": "Desserts",
          "es": "Postres",
          "zh-CN": "甜点",
          "vi": "Tráng miệng",
          "tl": "Mga Dessert"
        },
        "items": [
          {
            "id": "tiramisu-1",
            "name": {
              "en": "Tiramisu",
              "es": "Tiramisú",
              "zh-CN": "提拉米苏",
              "vi": "Bánh Tiramisu",
              "tl": "Tiramisu"
            },
            "description": {
              "en": "Classic Italian dessert made with ladyfingers dipped in coffee, mascarpone, and cocoa.",
              "es": "Postre clásico italiano elaborado con bizcochos de soletilla mojados en café, mascarpone y cacao.",
              "zh-CN": "经典意式甜点，采用浸泡过咖啡的手指饼干、马斯卡彭干酪和可可粉制成。",
              "vi": "Món tráng miệng Ý cổ điển làm từ bánh sampa nhúng cà phê, phô mai mascarpone và cacao.",
              "tl": "Klasikong Italian dessert na gawa sa ladyfingers na nakababad sa kape, mascarpone, at cocoa."
            },
            "price": 8,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "chocolate-cake-2",
            "name": {
              "en": "Chocolate Cake",
              "es": "Pastel de chocolate",
              "zh-CN": "巧克力蛋糕",
              "vi": "Bánh sô cô la",
              "tl": "Chocolate Cake"
            },
            "description": {
              "en": "Rich layered chocolate cake with dark chocolate ganache.",
              "es": "Pastel de chocolate rico en capas con ganache de chocolate oscuro.",
              "zh-CN": "浓郁的多层巧克力蛋糕配黑巧克力甘纳许。",
              "vi": "Bánh sô cô la nhiều lớp đậm đà với ganache sô cô la đen.",
              "tl": "Mayamang layered chocolate cake na may dark chocolate ganache."
            },
            "price": 7.5,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "new-york-cheesecake-3",
            "name": {
              "en": "New York Cheesecake",
              "es": "Tarta de queso estilo Nueva York",
              "zh-CN": "纽约芝士蛋糕",
              "vi": "Bánh phô mai kiểu New York",
              "tl": "New York Cheesecake"
            },
            "description": {
              "en": "Creamy cheesecake with a graham cracker crust and strawberry drizzle.",
              "es": "Tarta de queso cremosa con base de galleta graham y jarabe de fresa.",
              "zh-CN": "奶油芝士蛋糕配全麦饼干底和草莓淋酱。",
              "vi": "Bánh phô mai béo ngậy với lớp vỏ bánh quy graham và sốt dâu tây.",
              "tl": "Creamy cheesecake na may graham cracker crust at strawberry drizzle."
            },
            "price": 8,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "apple-tart-4",
            "name": {
              "en": "Apple Tart",
              "es": "Tarta de manzana",
              "zh-CN": "苹果塔",
              "vi": "Bánh tart táo",
              "tl": "Apple Tart"
            },
            "description": {
              "en": "Baked pastry crust filled with sweet spiced apples and served warm.",
              "es": "Costra de hojaldre horneada rellena de manzanas dulces especiadas y servida tibia.",
              "zh-CN": "烤好的酥皮饼底填满甜香料苹果，温热上桌。",
              "vi": "Vỏ bánh nướng nhân táo tẩm gia vị ngọt, phục vụ khi còn ấm.",
              "tl": "Inihaw na pastry crust na puno ng matamis at may espesyal na pampasapang mansanas."
            },
            "price": 7,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "vanilla-ice-cream-5",
            "name": {
              "en": "Vanilla Ice Cream",
              "es": "Helado de vainilla",
              "zh-CN": "香草冰淇淋",
              "vi": "Kem vani",
              "tl": "Vanilla Ice Cream"
            },
            "description": {
              "en": "Two scoops of artisanal vanilla bean ice cream.",
              "es": "Dos bolas de helado artesanal de vainilla.",
              "zh-CN": "两球手工香草豆冰淇淋。",
              "vi": "Hai viên kem hạt vani thủ công.",
              "tl": "Dalawang scoop ng artisanal vanilla bean ice cream."
            },
            "price": 5,
            "dietaryTags": [
              "vegetarian",
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          }
        ]
      }
    ]
  },
  {
    "id": "bad-astronaut-brewing-co-houston",
    "name": "Bad Astronaut Brewing Co",
    "city": "Houston",
    "state": "TX",
    "neighborhood": "Greater Heights",
    "zip": "77009",
    "address": "1519 Fulton St",
    "phone": "(713) 345-1234",
    "openingHours": {
      "mon": null,
      "tue": {
        "open": "15:00",
        "close": "22:00"
      },
      "wed": {
        "open": "15:00",
        "close": "22:00"
      },
      "thu": {
        "open": "15:00",
        "close": "22:00"
      },
      "fri": {
        "open": "12:00",
        "close": "00:00"
      },
      "sat": {
        "open": "12:00",
        "close": "00:00"
      },
      "sun": {
        "open": "12:00",
        "close": "20:00"
      }
    },
    "lastVerified": "2027-01-01",
    "sourceUrl": "https://www.badastronautbrewing.com",
    "isPlaceholder": false,
    "categories": [
      {
        "id": "drinks-1",
        "name": {
          "en": "Drinks",
          "es": "Bebidas",
          "zh-CN": "饮料",
          "vi": "Đồ uống",
          "tl": "Inumin"
        },
        "items": [
          {
            "id": "space-cadet-blonde-ale-1",
            "name": {
              "en": "Space Cadet Blonde Ale",
              "es": "Cerveza Rubia Space Cadet",
              "zh-CN": "太空 cadet 金色艾尔",
              "vi": "Bia Vàng Space Cadet",
              "tl": "Space Cadet Blonde Ale"
            },
            "description": {
              "en": "A light and refreshing blonde ale with a crisp finish.",
              "es": "Una cerveza rubia ligera y refrescante con un final crujiente.",
              "zh-CN": "一款轻盈爽口的金色艾尔啤酒，口感清脆。",
              "vi": "Bia vàng nhẹ và sảng khoái với hậu vị giòn.",
              "tl": "Isang magaan at nakakapreskong blonde ale na may malutong na tapos."
            },
            "price": 7,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "mission-control-ipa-2",
            "name": {
              "en": "Mission Control IPA",
              "es": "IPA Control de Misión",
              "zh-CN": "任务控制 IPA",
              "vi": "Mission Control IPA",
              "tl": "Mission Control IPA"
            },
            "description": {
              "en": "Hoppy and bold IPA featuring citrus and pine notes.",
              "es": "IPA lupulada y audaz con notas de cítricos y pino.",
              "zh-CN": "带有柑橘和松木风味的浓郁啤酒花 IPA。",
              "vi": "Bia IPA đậm đà với hương cam chanh và thông.",
              "tl": "Malakas at mayaman sa hop na IPA na may mga nota ng sitrus at pino."
            },
            "price": 8,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "dark-matter-stout-3",
            "name": {
              "en": "Dark Matter Stout",
              "es": "Stout Materia Oscura",
              "zh-CN": "暗物质世涛",
              "vi": "Bia Đen Dark Matter Stout",
              "tl": "Dark Matter Stout"
            },
            "description": {
              "en": "Rich and complex stout with hints of chocolate and coffee.",
              "es": "Stout rica y compleja con notas de chocolate y café.",
              "zh-CN": "浓郁复杂的世涛，带有巧克力和咖啡的风味。",
              "vi": "Bia đen đậm đà và phức hợp với chút hương chocolate và cà phê.",
              "tl": "Mayaman at kumplikadong stout na may pahiwatig ng tsokolate at kape."
            },
            "price": 8.5,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "solar-flare-sour-4",
            "name": {
              "en": "Solar Flare Sour",
              "es": "Sour llamarada solar",
              "zh-CN": "太阳耀斑酸啤",
              "vi": "Bia Chua Solar Flare Sour",
              "tl": "Solar Flare Sour"
            },
            "description": {
              "en": "Tart and fruity sour ale brewed with seasonal fruits.",
              "es": "Cerveza agria y frutal elaborada con frutas de temporada.",
              "zh-CN": "用当季水果酿造的酸甜爽口酸艾尔。",
              "vi": "Bia chua trái cây được nấu với trái cây theo mùa.",
              "tl": "Maasim at prutas na sour ale na gawa sa mga prutas sa panahon."
            },
            "price": 8,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "orbit-amber-ale-5",
            "name": {
              "en": "Orbit Amber Ale",
              "es": "Cerveza Ámbar Orbit",
              "zh-CN": "轨道琥珀艾尔",
              "vi": "Bia Hổ Phách Orbit",
              "tl": "Orbit Amber Ale"
            },
            "description": {
              "en": "Balanced amber ale with caramel malt sweetness.",
              "es": "Cerveza ámbar equilibrada con dulzura de malta de caramelo.",
              "zh-CN": "平衡的琥珀艾尔，带有焦糖麦芽的甜味。",
              "vi": "Bia hổ phách cân bằng với vị ngọt mạch nha caramel.",
              "tl": "Balanseng amber ale na may tamis ng karamelo."
            },
            "price": 7.5,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "lunar-lager-6",
            "name": {
              "en": "Lunar Lager",
              "es": "Lager Lunar",
              "zh-CN": "月球拉格",
              "vi": "Bia Lager Lunar",
              "tl": "Lunar Lager"
            },
            "description": {
              "en": "Crisp, clean, and ultra-refreshing traditional lager.",
              "es": "Cerveza lager tradicional crujiente, limpia y ultra refrescante.",
              "zh-CN": "清爽、洁净且超级清爽的传统拉格。",
              "vi": "Bia lager truyền thống giòn, sạch và siêu sảng khoái.",
              "tl": "Malutong, malinis, at napaka-refreshing na tradisyonal na lager."
            },
            "price": 7,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "supernova-hazy-ipa-7",
            "name": {
              "en": "Supernova Hazy IPA",
              "es": "IPA Turbia Supernova",
              "zh-CN": "超新星浑浊 IPA",
              "vi": "Supernova Hazy IPA",
              "tl": "Supernova Hazy IPA"
            },
            "description": {
              "en": "Juicy and hazy IPA loaded with tropical hop aromas.",
              "es": "IPA jugosa y turbia cargada de aromas a lúpulo tropical.",
              "zh-CN": "多汁且浑浊的 IPA，充满热带啤酒花香气。",
              "vi": "Bia IPA mờ đậm đà hương vị trái cây nhiệt đới.",
              "tl": "Makatas at maulap na IPA na mayaman sa mga aroma ng tropikal na hop."
            },
            "price": 8.5,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "meteorite-milk-stout-8",
            "name": {
              "en": "Meteorite Milk Stout",
              "es": "Stout de Leche Meteorite",
              "zh-CN": "陨石牛奶世涛",
              "vi": "Meteorite Milk Stout",
              "tl": "Meteorite Milk Stout"
            },
            "description": {
              "en": "Smooth milk stout with lactose for a creamy body.",
              "es": "Stout de leche suave con lactosa para un cuerpo cremoso.",
              "zh-CN": "顺滑的牛奶世涛，添加乳糖带来丝滑口感。",
              "vi": "Bia đen sữa mượt mà với đường lactose tạo độ béo mịn.",
              "tl": "Malambot na milk stout na may lactose para sa creamy na katawan."
            },
            "price": 8.5,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "cosmic-cider-9",
            "name": {
              "en": "Cosmic Cider",
              "es": "Sidra Cósmica",
              "zh-CN": "宇宙苹果酒",
              "vi": "Rượu Táo Lên Men Cosmic",
              "tl": "Cosmic Cider"
            },
            "description": {
              "en": "Crisp hard apple cider, naturally gluten-free.",
              "es": "Sidra de manzana dura y crujiente, naturalmente sin gluten.",
              "zh-CN": "清脆的硬苹果酒，天然不含麸质。",
              "vi": "Rượu táo lên men giòn, tự nhiên không chứa gluten.",
              "tl": "Malutong na hard apple cider, natural na walang gluten."
            },
            "price": 7.5,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "starlight-seltzer-10",
            "name": {
              "en": "Starlight Seltzer",
              "es": "Seltzer Starlight",
              "zh-CN": "星光苏打水",
              "vi": "Nước Seltzer Starlight",
              "tl": "Starlight Seltzer"
            },
            "description": {
              "en": "Hard sparkling water with a hint of natural berry flavor.",
              "es": "Agua con gas alcohólica con un toque de sabor a bayas naturales.",
              "zh-CN": "带有天然浆果风味的硬苏打水。",
              "vi": "Nước có cồn sủi bọt với chút hương vị quả mọng tự nhiên.",
              "tl": "Hard sparkling water na may pahiwatig ng natural na lasa ng berry."
            },
            "price": 7,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "zero-g-root-beer-11",
            "name": {
              "en": "Zero-G Root Beer",
              "es": "Cerveza de Raíz Zero-G",
              "zh-CN": "零重力沙士",
              "vi": "Bia Xá Xị Zero-G",
              "tl": "Zero-G Root Beer"
            },
            "description": {
              "en": "Non-alcoholic craft root beer brewed in-house.",
              "es": "Cerveza de raíz artesanal sin alcohol elaborada en la casa.",
              "zh-CN": "店内自酿的无酒精精酿沙士。",
              "vi": "Bia xá xị thủ công không cồn được nấu tại quán.",
              "tl": "Non-alcoholic craft root beer na ginawa sa loob ng bahay."
            },
            "price": 4,
            "dietaryTags": [
              "vegetarian",
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "alien-agua-pura-12",
            "name": {
              "en": "Alien Agua Pura",
              "es": "Agua Pura Alien",
              "zh-CN": "外星人纯净水",
              "vi": "Nước Tinh Khiết Alien",
              "tl": "Alien Agua Pura"
            },
            "description": {
              "en": "Canned purified sparkling spring water.",
              "es": "Agua de manantial purificada con gas enlatada.",
              "zh-CN": "罐装纯净气泡泉水。",
              "vi": "Nước khoáng tinh khiết đóng lon.",
              "tl": "Naka-lata na puripikadong sparkling spring water."
            },
            "price": 3,
            "dietaryTags": [
              "vegetarian",
              "vegan",
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          }
        ]
      },
      {
        "id": "food-truck-bites-snacks-2",
        "name": {
          "en": "Food Truck Bites & Snacks",
          "es": "Bocadillos y Antojos",
          "zh-CN": "小吃与零食",
          "vi": "Đồ Ăn Nhẹ",
          "tl": "Mga Panga-snack"
        },
        "items": [
          {
            "id": "galactic-pretzel-1",
            "name": {
              "en": "Galactic Pretzel",
              "es": "Pretzel Galáctico",
              "zh-CN": "银河蝴蝶饼",
              "vi": "Bánh Pretzel Galactic",
              "tl": "Galactic Pretzel"
            },
            "description": {
              "en": "Giant soft Bavarian pretzel served with house beer cheese and mustard.",
              "es": "Pretzel bávaro suave gigante servido con queso de cerveza de la casa y mostaza.",
              "zh-CN": "巨型柔软巴伐利亚蝴蝶饼，配有自制啤酒奶酪和芥末。",
              "vi": "Bánh pretzel mềm lớn kèm phô mai bia và mù tạt nhà làm.",
              "tl": "Malaking malambot na Bavarian pretzel na hinahain kasama ang house beer cheese at mustard."
            },
            "price": 10,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "mission-nachos-2",
            "name": {
              "en": "Mission Nachos",
              "es": "Nachos de Misión",
              "zh-CN": "任务纳乔斯玉米片",
              "vi": "Nachos Mission",
              "tl": "Mission Nachos"
            },
            "description": {
              "en": "Tortilla chips topped with melted cheese, jalapenos, salsa, and sour cream.",
              "es": "Totopos de maíz cubiertos con queso derretido, jalapeños, salsa y crema agria.",
              "zh-CN": "玉米片上铺满融化的奶酪、墨西哥辣椒、莎莎酱和酸奶油。",
              "vi": "Bánh ngô nacho phủ phô mai tan chảy, ớt jalapeno, sốt salsa và kem chua.",
              "tl": "Mga tortilla chips na may tunaw na keso, jalapenos, salsa, at sour cream."
            },
            "price": 12,
            "dietaryTags": [
              "vegetarian",
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "meteor-fries-3",
            "name": {
              "en": "Meteor Fries",
              "es": "Papas Fritas Meteorito",
              "zh-CN": "陨石薯条",
              "vi": "Khoai Tây Chiên Meteor",
              "tl": "Meteor Fries"
            },
            "description": {
              "en": "Crispy seasoned french fries served with special space sauce.",
              "es": "Papas fritas crujientes sazonadas servidas con salsa especial espacial.",
              "zh-CN": "酥脆调味薯条，配以特制太空酱。",
              "vi": "Khoai tây chiên giòn tẩm gia vị phục vụ kèm sốt không gian đặc biệt.",
              "tl": "Malutong na pampasarap na fries na hinahain kasama ang espesyal na space sauce."
            },
            "price": 7,
            "dietaryTags": [
              "vegetarian",
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "rocket-wings-4",
            "name": {
              "en": "Rocket Wings",
              "es": "Alitas Cohete",
              "zh-CN": "火箭鸡翅",
              "vi": "Cánh Gà Rocket",
              "tl": "Rocket Wings"
            },
            "description": {
              "en": "Crispy chicken wings tossed in your choice of buffalo or BBQ sauce.",
              "es": "Alitas de pollo crujientes bañadas en tu elección de salsa búfalo o BBQ.",
              "zh-CN": "香脆鸡翅，可选择水牛城辣酱或烧烤酱。",
              "vi": "Cánh gà chiên giòn trộn với sốt buffalo hoặc sốt BBQ tùy chọn.",
              "tl": "Malutong na chicken wings na may pagpipilian ng buffalo o BBQ sauce."
            },
            "price": 14,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "space-station-sliders-5",
            "name": {
              "en": "Space Station Sliders",
              "es": "Minihamburguesas Estación Espacial",
              "zh-CN": "空间站小汉堡",
              "vi": "Bánh Hamburger Mini Space Station",
              "tl": "Space Station Sliders"
            },
            "description": {
              "en": "Three beef sliders topped with cheddar cheese and pickles.",
              "es": "Tres minihamburguesas de res con queso cheddar y pepinillos.",
              "zh-CN": "三个牛肉小汉堡，配有切达干酪和酸黄瓜。",
              "vi": "Ba chiếc bánh mì kẹp thịt bò mini phủ phô mai cheddar và dưa chuột muối.",
              "tl": "Tatlong beef sliders na may cheddar cheese at pickles."
            },
            "price": 13,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "stardust-quesadilla-6",
            "name": {
              "en": "Stardust Quesadilla",
              "es": "Quesadilla Polvo Estelar",
              "zh-CN": "星尘墨西哥馅饼",
              "vi": "Bánh Quesadilla Stardust",
              "tl": "Stardust Quesadilla"
            },
            "description": {
              "en": "Grilled tortilla stuffed with melted cheese and bell peppers.",
              "es": "Tortilla a la parrilla rellena de queso derretido y pimientos.",
              "zh-CN": "烤玉米饼，填满融化的奶酪和甜椒。",
              "vi": "Bánh tortilla nướng nhồi phô mai tan chảy và ớt chuông.",
              "tl": "Inihaw na tortilla na may palaman na tunaw na keso at bell peppers."
            },
            "price": 11,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "astro-onion-rings-7",
            "name": {
              "en": "Astro Onion Rings",
              "es": "Aros de Cebolla Astro",
              "zh-CN": "阿斯特罗洋葱圈",
              "vi": "Hành Tây Chiên Vòng Astro",
              "tl": "Astro Onion Rings"
            },
            "description": {
              "en": "Crispy battered onion rings served with ranch dressing.",
              "es": "Aros de cebolla rebozados crujientes servidos con aderezo ranch.",
              "zh-CN": "酥脆裹面糊洋葱圈，配以牧场沙拉酱。",
              "vi": "Hành tây chiên giòn áo bột phục vụ kèm sốt ranch.",
              "tl": "Malutong na battered onion rings na hinahain kasama ang ranch dressing."
            },
            "price": 8,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "alien-cheese-quesadilla-8",
            "name": {
              "en": "Alien Cheese Quesadilla",
              "es": "Quesadilla de Queso Alien",
              "zh-CN": "外星人奶酪馅饼",
              "vi": "Bánh Quesadilla Phô Mai Alien",
              "tl": "Alien Cheese Quesadilla"
            },
            "description": {
              "en": "Simple and delicious warm tortilla with a heavy blend of melted cheese.",
              "es": "Tortilla tibia simple y deliciosa con una fuerte mezcla de queso derretido.",
              "zh-CN": "简单美味的温热玉米饼，搭配大量融化的混合奶酪。",
              "vi": "Bánh tortilla ấm đơn giản và ngon miệng với hỗn hợp phô mai tan chảy đậm đà.",
              "tl": "Simple at masarap na mainit na tortilla na may malaking timpla ng tunaw na keso."
            },
            "price": 9,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          }
        ]
      }
    ]
  },
  {
    "id": "monarch-houston",
    "name": "Monarch",
    "city": "Houston",
    "state": "TX",
    "neighborhood": "Museum District",
    "zip": "77005",
    "address": "5701 Main St",
    "phone": "(713) 528-7744",
    "openingHours": {
      "mon": {
        "open": "06:30",
        "close": "22:00"
      },
      "tue": {
        "open": "06:30",
        "close": "22:00"
      },
      "wed": {
        "open": "06:30",
        "close": "22:00"
      },
      "thu": {
        "open": "06:30",
        "close": "22:00"
      },
      "fri": {
        "open": "06:30",
        "close": "23:00"
      },
      "sat": {
        "open": "06:30",
        "close": "23:00"
      },
      "sun": {
        "open": "06:30",
        "close": "22:00"
      }
    },
    "lastVerified": "2027-01-01",
    "sourceUrl": "https://www.monarchhouston.com/",
    "isPlaceholder": false,
    "categories": [
      {
        "id": "appetizers-1",
        "name": {
          "en": "Appetizers",
          "es": "Entradas",
          "zh-CN": "开胃菜",
          "vi": "Khai vị",
          "tl": "Pampagana"
        },
        "items": [
          {
            "id": "jumbo-lump-crab-cake-1",
            "name": {
              "en": "Jumbo Lump Crab Cake",
              "es": "Pastel de jaiba gigante",
              "zh-CN": "巨型珍宝蟹饼",
              "vi": "Bánh cua biển lớn",
              "tl": "Malaking Alimango Cake"
            },
            "description": {
              "en": "Served with remoulade sauce and micro greens.",
              "es": "Servido con salsa rémoulade y microgreens.",
              "zh-CN": "配以蛋黄酱和微型蔬菜。",
              "vi": "Phục vụ với sốt remoulade và rau mầm nhỏ.",
              "tl": "Hinain kasama ang remoulade sauce at mga micro green."
            },
            "price": 22,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "crispy-calamari-2",
            "name": {
              "en": "Crispy Calamari",
              "es": "Calamares crujientes",
              "zh-CN": "香酥鱿鱼",
              "vi": "Mực chiên giòn",
              "tl": "Malutong na Pusit"
            },
            "description": {
              "en": "Lightly fried with cherry peppers and served with marinara.",
              "es": "Ligeramente frito con pimientos cherry y servido con marinara.",
              "zh-CN": "轻炸配樱桃椒并配以玛ри纳拉酱。",
              "vi": "Chiên giòn nhẹ với ớt chuông đỏ và phục vụ kèm sốt marinara.",
              "tl": "Bahagyang pinirito na may cherry peppers at inihain kasama ang marinara."
            },
            "price": 18,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "truffle-fries-3",
            "name": {
              "en": "Truffle Fries",
              "es": "Papas fritas con trufa",
              "zh-CN": "松露薯条",
              "vi": "Khoai tây chiên dầu nấm truffle",
              "tl": "Truffle Fries"
            },
            "description": {
              "en": "Hand-cut fries tossed in truffle oil, parmesan, and herbs.",
              "es": "Papas cortadas a mano con aceite de trufa, queso parmesano y hierbas.",
              "zh-CN": "手工切薯条拌入松露油、帕玛森干酪和香草。",
              "vi": "Khoai tây cắt tay xóc với dầu truffle, phô mai parmesan và các loại thảo mộc.",
              "tl": "Hiniwang kamay na patatas na may truffle oil, parmesan, at mga damo."
            },
            "price": 14,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "tomato-basil-soup-4",
            "name": {
              "en": "Tomato Basil Soup",
              "es": "Sopa de tomate y albahaca",
              "zh-CN": "番茄罗勒汤",
              "vi": "Súp cà chua húng quế",
              "tl": "Tomato Basil Soup"
            },
            "description": {
              "en": "Creamy roasted tomato soup with fresh basil oil and crostini.",
              "es": "Sopa cremosa de tomate asado con aceite de albahaca fresca y crostini.",
              "zh-CN": "奶油烤番茄汤配新鲜罗勒油和烤面包片。",
              "vi": "Súp cà chua nướng kem với dầu húng quế tươi và bánh mì nướng.",
              "tl": "Creamy roasted tomato soup na may sariwang basil oil at crostini."
            },
            "price": 12,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "caesar-salad-5",
            "name": {
              "en": "Caesar Salad",
              "es": "Ensalada César",
              "zh-CN": "凯撒沙拉",
              "vi": "Salad Caesar",
              "tl": "Caesar Salad"
            },
            "description": {
              "en": "Romaine lettuce, garlic croutons, parmesan cheese, house Caesar dressing.",
              "es": "Lechuga romana, picatostes de ajo, queso parmesano, aderezo César de la casa.",
              "zh-CN": "长叶莴苣，大蒜面包丁，帕玛森干酪，自制凯撒酱。",
              "vi": "Rau xà lách romaine, bánh mì nướng tỏi, phô mai parmesan, sốt Caesar nhà làm.",
              "tl": "Romaine lettuce, garlic croutons, parmesan cheese, house Caesar dressing."
            },
            "price": 15,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "charcuterie-board-6",
            "name": {
              "en": "Charcuterie Board",
              "es": "Tabla de embutidos",
              "zh-CN": "熟食拼盘",
              "vi": "Đĩa thịt nguội và phô mai",
              "tl": "Charcuterie Board"
            },
            "description": {
              "en": "Selection of cured meats, artisan cheeses, nuts, and fruit preserves.",
              "es": "Selección de carnes curadas, quesos artesanales, frutos secos y mermeladas de frutas.",
              "zh-CN": "精选腌肉、手工奶酪、坚果和果酱。",
              "vi": "Tuyển tập các loại thịt nguội, phô mai thủ công, các loại hạt và mứt trái cây.",
              "tl": "Pagpipilian ng mga cured meat, artisan cheese, nuts, at fruit preserves."
            },
            "price": 26,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          }
        ]
      },
      {
        "id": "entrees-2",
        "name": {
          "en": "Entrees",
          "es": "Platos principales",
          "zh-CN": "主菜",
          "vi": "Món chính",
          "tl": "Pangunahing ulam"
        },
        "items": [
          {
            "id": "pan-seared-atlantic-salmon-1",
            "name": {
              "en": "Pan-Seared Atlantic Salmon",
              "es": "Salmón del Atlántico a la sartén",
              "zh-CN": "煎大西洋三文鱼",
              "vi": "Cá hồi Đại Tây Dương áp chảo",
              "tl": "Pan-Seared Atlantic Salmon"
            },
            "description": {
              "en": "Served with asparagus, lemon herb butter, and quinoa pilaf.",
              "es": "Servido con espárragos, mantequilla de hierbas y limón, y pilaf de quinua.",
              "zh-CN": "配以芦笋、柠檬香草黄油和藜麦饭。",
              "vi": "Phục vụ với măng tây, bơ chanh thảo mộc và cơm diêm mạch.",
              "tl": "Hinain kasama ang asparagus, lemon herb butter, at quinoa pilaf."
            },
            "price": 34,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "filet-mignon-2",
            "name": {
              "en": "Filet Mignon",
              "es": "Filete Mignon",
              "zh-CN": "菲力牛排",
              "vi": "Thịt bò thăn nội",
              "tl": "Filet Mignon"
            },
            "description": {
              "en": "8oz center-cut beef tenderloin with truffle mashed potatoes and broccolini.",
              "es": "Lomo de res de 8 oz con puré de papas a la trufa y broccolini.",
              "zh-CN": "8盎司中心切牛里脊配松露土豆泥和西兰花苗。",
              "vi": "Thịt thăn bò 8oz cắt giữa với khoai tây nghiền truffle và bông cải xanh nhỏ.",
              "tl": "8oz center-cut beef tenderloin na may truffle mashed potatoes at broccolini."
            },
            "price": 48,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "roasted-organic-chicken-3",
            "name": {
              "en": "Roasted Organic Chicken",
              "es": "Pollo orgánico asado",
              "zh-CN": "烤有机鸡肉",
              "vi": "Gà hữu cơ quay",
              "tl": "Roasted Organic Chicken"
            },
            "description": {
              "en": "Half chicken with garlic herb jus, roasted root vegetables, and polenta.",
              "es": "Medio pollo con jugo de hierbas y ajo, verduras de raíz asadas y polenta.",
              "zh-CN": "半只鸡配大蒜香草肉汁、烤根茎蔬菜和玉米粥。",
              "vi": "Nửa con gà với nước sốt thảo mộc tỏi, rau củ nướng và cháo bắp polenta.",
              "tl": "Kalahating manok na may garlic herb jus, roasted root vegetables, at polenta."
            },
            "price": 32,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "shrimp-and-grits-4",
            "name": {
              "en": "Shrimp and Grits",
              "es": "Camarones con polenta cremosa",
              "zh-CN": "鲜虾玉米粥",
              "vi": "Tôm sốt bơ tỏi ăn kèm cháo bắp",
              "tl": "Shrimp and Grits"
            },
            "description": {
              "en": "Gulf shrimp, smoked bacon, cheddar grits, and Creole barbecue sauce.",
              "es": "Camarones del Golfo, tocino ahumado, polenta con cheddar y salsa barbacoa criolla.",
              "zh-CN": "墨西哥湾虾、熏肉、切达干酪玉米粥和克里奥尔烧烤酱。",
              "vi": "Tôm vùng Vịnh, thịt xông khói, cháo bắp phô mai cheddar và sốt BBQ kiểu Creole.",
              "tl": "Gulf shrimp, smoked bacon, cheddar grits, at Creole barbecue sauce."
            },
            "price": 30,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "wild-mushroom-risotto-5",
            "name": {
              "en": "Wild Mushroom Risotto",
              "es": "Risotto de hongos silvestres",
              "zh-CN": "野山菌烩饭",
              "vi": "Cơm nấm hoang dã Ý",
              "tl": "Wild Mushroom Risotto"
            },
            "description": {
              "en": "Arborio rice, forest mushrooms, parmesan cheese, and truffle oil.",
              "es": "Arroz arborio, hongos del bosque, queso parmesano y aceite de trufa.",
              "zh-CN": "意大利面米、森林蘑菇、帕玛森干酪和松露油。",
              "vi": "Gạo Arborio, nấm rừng, phô mai parmesan và dầu truffle.",
              "tl": "Arborio rice, forest mushrooms, parmesan cheese, at truffle oil."
            },
            "price": 28,
            "dietaryTags": [
              "vegetarian",
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "monarch-burger-6",
            "name": {
              "en": "Monarch Burger",
              "es": "Hamburguesa Monarch",
              "zh-CN": "君主汉堡",
              "vi": "Burger Monarch",
              "tl": "Monarch Burger"
            },
            "description": {
              "en": "Wagyu beef patty, white cheddar, bacon jam, brioche bun, and house fries.",
              "es": "Carne de res Wagyu, cheddar blanco, mermelada de tocino, pan brioche y papas fritas.",
              "zh-CN": "和牛牛肉饼、白切达干酪、培根酱、布里欧修面包和自制薯条。",
              "vi": "Thịt bò Wagyu, phô mai cheddar trắng, mứt thịt xông khói, bánh mì brioche và khoai tây chiên.",
              "tl": "Wagyu beef patty, white cheddar, bacon jam, brioche bun, at house fries."
            },
            "price": 24,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          }
        ]
      },
      {
        "id": "drinks-3",
        "name": {
          "en": "Drinks",
          "es": "Bebidas",
          "zh-CN": "饮料",
          "vi": "Đồ uống",
          "tl": "Inumin"
        },
        "items": [
          {
            "id": "texas-old-fashioned-1",
            "name": {
              "en": "Texas Old Fashioned",
              "es": "Old Fashioned de Texas",
              "zh-CN": "得克萨斯古典鸡尾酒",
              "vi": "Old Fashioned kiểu Texas",
              "tl": "Texas Old Fashioned"
            },
            "description": {
              "en": "Local bourbon, pecan bitters, agave nectar, and orange peel.",
              "es": "Bourbon local, amargo de nuez pecana, néctar de agave y piel de naranja.",
              "zh-CN": "本地波旁威士忌、山核桃苦精、龙舌兰花蜜和橙皮。",
              "vi": "Rượu bourbon địa phương, rượu đắng hồ đào, mật hoa thùa và vỏ cam.",
              "tl": "Local bourbon, pecan bitters, agave nectar, at orange peel."
            },
            "price": 16,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "museum-district-margarita-2",
            "name": {
              "en": "Museum District Margarita",
              "es": "Margarita del Distrito de los Museos",
              "zh-CN": "博物馆区玛格丽特",
              "vi": "Margarita Khu Bảo Tàng",
              "tl": "Museum District Margarita"
            },
            "description": {
              "en": "Reposado tequila, Cointreau, fresh lime juice, and agave with a salted rim.",
              "es": "Tequila reposado, Cointreau, jugo de lima fresco y agave con borde salado.",
              "zh-CN": "陈年龙舌兰、君度橙酒、新鲜青柠汁和龙舌兰蜜，带盐边。",
              "vi": "Rượu tequila reposado, Cointreau, nước cốt chanh tươi và mật hoa thùa với vành muối.",
              "tl": "Reposado tequila, Cointreau, sariwang kalamansi juice, at agave na may asin sa gilid."
            },
            "price": 15,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "lavender-french-75-3",
            "name": {
              "en": "Lavender French 75",
              "es": "French 75 de lavanda",
              "zh-CN": "薰衣草法式75",
              "vi": "Lavender French 75",
              "tl": "Lavender French 75"
            },
            "description": {
              "en": "Gin, lavender simple syrup, lemon juice, topped with sparkling wine.",
              "es": "Ginebra, jarabe simple de lavanda, jugo de limón, cubierto con vino espumoso.",
              "zh-CN": "金酒、薰衣草糖浆、柠檬汁，顶部加起泡酒。",
              "vi": "Rượu gin, si-rô hoa oải hương, nước chanh, phủ lên trên là rượu vang sủi.",
              "tl": "Gin, lavender simple syrup, lemon juice, tinabunan ng sparkling wine."
            },
            "price": 15,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "craft-draft-beer-4",
            "name": {
              "en": "Craft Draft Beer",
              "es": "Cerveza artesanal de barril",
              "zh-CN": "精酿生啤",
              "vi": "Bia tươi thủ công",
              "tl": "Craft Draft Beer"
            },
            "description": {
              "en": "Rotating selection of local Houston craft beers on tap.",
              "es": "Selección rotativa de cervezas artesanales locales de Houston de barril.",
              "zh-CN": "轮换供应的休斯顿本地生鲜精酿啤酒。",
              "vi": "Tuyển chọn các loại bia thủ công địa phương Houston thay đổi theo mùa.",
              "tl": "Nagpapalit-palit na pagpipilian ng mga lokal na craft beer sa Houston."
            },
            "price": 8,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "house-red-wine-5",
            "name": {
              "en": "House Red Wine",
              "es": "Vino tinto de la casa",
              "zh-CN": "招牌红葡萄酒",
              "vi": "Rượu vang đỏ của nhà hàng",
              "tl": "House Red Wine"
            },
            "description": {
              "en": "Glass of Cabernet Sauvignon, California.",
              "es": "Copa de Cabernet Sauvignon, California.",
              "zh-CN": "一杯加州赤霞珠红葡萄酒。",
              "vi": "Ly rượu vang Cabernet Sauvignon, California.",
              "tl": "Baso ng Cabernet Sauvignon, California."
            },
            "price": 12,
            "dietaryTags": [
              "vegan",
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "house-white-wine-6",
            "name": {
              "en": "House White Wine",
              "es": "Vino blanco de la casa",
              "zh-CN": "招牌白葡萄酒",
              "vi": "Rượu vang trắng của nhà hàng",
              "tl": "House White Wine"
            },
            "description": {
              "en": "Glass of Chardonnay, California.",
              "es": "Copa de Chardonnay, California.",
              "zh-CN": "一杯加州霞多丽白葡萄酒。",
              "vi": "Ly rượu vang Chardonnay, California.",
              "tl": "Baso ng Chardonnay, California."
            },
            "price": 12,
            "dietaryTags": [
              "vegan",
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          }
        ]
      },
      {
        "id": "desserts-4",
        "name": {
          "en": "Desserts",
          "es": "Postres",
          "zh-CN": "甜点",
          "vi": "Tráng miệng",
          "tl": "Mga Dessert"
        },
        "items": [
          {
            "id": "new-york-cheesecake-1",
            "name": {
              "en": "New York Cheesecake",
              "es": "Pay de queso estilo Nueva York",
              "zh-CN": "纽约芝士蛋糕",
              "vi": "Bánh phô mai kiểu New York",
              "tl": "New York Cheesecake"
            },
            "description": {
              "en": "Classic rich cheesecake with mixed berry compote and whipped cream.",
              "es": "Pay de queso clásico y cremoso con compota de frutos rojos y crema batida.",
              "zh-CN": "经典浓郁芝士蛋糕配混合浆果酱和鲜奶油。",
              "vi": "Bánh phô mai cổ điển đậm đà với sốt mứt quả mọng và kem tươi.",
              "tl": "Klasikong creamy cheesecake na may mixed berry compote at whipped cream."
            },
            "price": 12,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "molten-chocolate-cake-2",
            "name": {
              "en": "Molten Chocolate Cake",
              "es": "Pastel de chocolate fundido",
              "zh-CN": "熔岩巧克力蛋糕",
              "vi": "Bánh sô-cô-la tan chảy",
              "tl": "Molten Chocolate Cake"
            },
            "description": {
              "en": "Warm chocolate cake with a gooey center, served with vanilla bean ice cream.",
              "es": "Pastel de chocolate tibio con centro fundido, servido con helado de vainilla.",
              "zh-CN": "温热巧克力蛋糕配流心内陷和香草豆冰淇淋。",
              "vi": "Bánh sô-cô-la ấm với phần nhân chảy, phục vụ kèm kem vani.",
              "tl": "Mainit na tsokolateng keyk na may malambot na gitna, inihain kasama ang vanilla ice cream."
            },
            "price": 14,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "tiramisu-3",
            "name": {
              "en": "Tiramisu",
              "es": "Tiramisú",
              "zh-CN": "提拉米苏",
              "vi": "Bánh Tiramisu",
              "tl": "Tiramisu"
            },
            "description": {
              "en": "Ladyfingers dipped in espresso, layered with mascarpone cream and cocoa.",
              "es": "Bizcochos de soletilla mojados en espresso, en capas con crema de mascarpone y cacao.",
              "zh-CN": "浸入浓缩咖啡的手指饼干，夹层为马斯卡彭奶油和可可粉。",
              "vi": "Bánh Savoiardi nhúng cà phê espresso, xen kẽ với kem mascarpone và bột ca cao.",
              "tl": "Ladyfingers na nilubog sa espresso, na may patong-patong na mascarpone cream at cocoa."
            },
            "price": 13,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "seasonal-fruit-tart-4",
            "name": {
              "en": "Seasonal Fruit Tart",
              "es": "Tarta de frutas de temporada",
              "zh-CN": "时令水果挞",
              "vi": "Bánh tart trái cây theo mùa",
              "tl": "Seasonal Fruit Tart"
            },
            "description": {
              "en": "Butter crust filled with pastry cream and topped with fresh seasonal fruits.",
              "es": "Costra de mantequilla rellena de crema pastelera y cubierta con frutas frescas de temporada.",
              "zh-CN": "黄油酥皮填入蛋奶酱，顶部放新鲜时令水果。",
              "vi": "Vỏ bánh bơ nhân kem trứng và phủ trái cây tươi theo mùa.",
              "tl": "Butter crust na puno ng pastry cream at nilagyan ng sariwang pana-panahong prutas."
            },
            "price": 11,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          }
        ]
      }
    ]
  },
  {
    "id": "doc-s-motorworks-texas-grill-austin",
    "name": "Doc's Motorworks Texas Grill",
    "city": "Austin",
    "state": "TX",
    "neighborhood": "South Congress",
    "zip": "78704",
    "address": "1303 Dickinson St",
    "phone": "(512) 448-4333",
    "openingHours": {
      "mon": {
        "open": "11:00",
        "close": "22:00"
      },
      "tue": {
        "open": "11:00",
        "close": "22:00"
      },
      "wed": {
        "open": "11:00",
        "close": "22:00"
      },
      "thu": {
        "open": "11:00",
        "close": "22:00"
      },
      "fri": {
        "open": "11:00",
        "close": "23:00"
      },
      "sat": {
        "open": "11:00",
        "close": "23:00"
      },
      "sun": {
        "open": "11:00",
        "close": "22:00"
      }
    },
    "lastVerified": "2027-01-01",
    "sourceUrl": "https://www.docsmotorworks.com",
    "isPlaceholder": false,
    "categories": [
      {
        "id": "appetizers-1",
        "name": {
          "en": "Appetizers",
          "es": "Entradas",
          "zh-CN": "开胃菜",
          "vi": "Khai vị",
          "tl": "Pampagana"
        },
        "items": [
          {
            "id": "motorworks-queso-1",
            "name": {
              "en": "Motorworks Queso",
              "es": "Queso Motorworks",
              "zh-CN": "特色干酪酱",
              "vi": "Món phô mai Queso Motorworks",
              "tl": "Motorworks Queso"
            },
            "description": {
              "en": "Warm melted cheese blend with green chiles, served with tortilla chips.",
              "es": "Mezcla de queso fundido caliente con chiles verdes, servido con totopos.",
              "zh-CN": "温热融化的奶酪混合绿色辣椒，配玉米片。",
              "vi": "Hỗn hợp phô mai tan chảy ấm với ớt xanh, phục vụ kèm bánh ngô giòn.",
              "tl": "Mainit na tinunaw na keso na may berdeng sili, hinahain kasama ang tortilla chips."
            },
            "price": 8.99,
            "dietaryTags": [
              "vegetarian",
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "guacamole-chips-2",
            "name": {
              "en": "Guacamole & Chips",
              "es": "Guacamole y Totopos",
              "zh-CN": "牛油果酱配玉米片",
              "vi": "Bơ nghi guacamole và bánh ngô giòn",
              "tl": "Guacamole at Chips"
            },
            "description": {
              "en": "Freshly mashed avocados, lime, cilantro, onions, and jalapeños.",
              "es": "Aguacates triturados frescos, lima, cilantro, cebolla y jalapeños.",
              "zh-CN": "新鲜捣碎的牛油果、青柠、香菜、洋葱和墨西哥辣椒。",
              "vi": "Bơ tươi nghiền, chanh, rau mùi, hành tây và ớt jalapeño.",
              "tl": "Sariwang minasang abukado, dayap, cilantro, sibuyas, at jalapeños."
            },
            "price": 9.49,
            "dietaryTags": [
              "vegetarian",
              "vegan",
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "fried-pickles-3",
            "name": {
              "en": "Fried Pickles",
              "es": "Pepinillos Fritos",
              "zh-CN": "炸酸黄瓜",
              "vi": "Dưa chuột muối chiên giòn",
              "tl": "Pritong Pickles"
            },
            "description": {
              "en": "Crispy battered dill pickle chips served with ranch dressing.",
              "es": "Rodajas de pepinillos al eneldo rebozadas crujientes servidas con aderezo ranch.",
              "zh-CN": "香脆裹面糊的莳萝酸黄瓜片，配牧场沙拉酱。",
              "vi": "Miếng dưa chuột muối giòn tẩm bột chiên phục vụ với sốt ranch.",
              "tl": "Malutong na tinapay na dill pickle chips na hinahain kasama ang ranch dressing."
            },
            "price": 7.99,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "loaded-waffle-fries-4",
            "name": {
              "en": "Loaded Waffle Fries",
              "es": "Papas Waffle Cargadas",
              "zh-CN": "豪华格子薯条",
              "vi": "Khoai tây chiên giòn hình tổ ong phủ đầy phô mai thịt xông khói",
              "tl": "Loaded Waffle Fries"
            },
            "description": {
              "en": "Waffle fries topped with melted cheddar, bacon bits, and green onions.",
              "es": "Papas waffle cubiertas con cheddar derretido, trocitos de tocino y cebollas verdes.",
              "zh-CN": "格子薯条配融化切达干酪、培根碎和小葱。",
              "vi": "Khoai tây tổ ong phủ phô mai cheddar tan chảy, vụn thịt xông khói và hành lá.",
              "tl": "Waffle fries na nilagyan ng tunaw na cheddar, bacon bits, at berdeng sibuyas."
            },
            "price": 10.99,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "chicken-wings-5",
            "name": {
              "en": "Chicken Wings",
              "es": "Alitas de Pollo",
              "zh-CN": "鸡翅",
              "vi": "Cánh gà",
              "tl": "Chicken Wings"
            },
            "description": {
              "en": "Jumbo wings tossed in your choice of buffalo or BBQ sauce.",
              "es": "Alitas jumbo bañadas en salsa búfalo o BBQ a tu elección.",
              "zh-CN": "大鸡翅，可选择水牛城辣酱或烧烤酱。",
              "vi": "Cánh gà cỡ lớn trộn với sốt cay buffalo hoặc sốt BBQ tùy chọn.",
              "tl": "Malalakingpakpak ng manok na may pagpipiliang buffalo o BBQ sauce."
            },
            "price": 13.49,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          }
        ]
      },
      {
        "id": "entrees-2",
        "name": {
          "en": "Entrees",
          "es": "Platos principales",
          "zh-CN": "主菜",
          "vi": "Món chính",
          "tl": "Pangunahing ulam"
        },
        "items": [
          {
            "id": "motorworks-burger-1",
            "name": {
              "en": "Motorworks Burger",
              "es": "Hamburguesa Motorworks",
              "zh-CN": "特色汉堡",
              "vi": "Burger Motorworks",
              "tl": "Motorworks Burger"
            },
            "description": {
              "en": "Angus beef patty, cheddar cheese, bacon, lettuce, tomato, and special sauce on a brioche bun.",
              "es": "Carne de res Angus, queso cheddar, tocino, lechuga, tomate y salsa especial en pan brioche.",
              "zh-CN": "安格斯牛肉饼、切达干酪、培根、生菜、番茄和特制酱料，配布里欧修面包。",
              "vi": "Thịt bò Angus, phô mai cheddar, thịt xông khói, xà lách, cà chua và sốt đặc biệt trên bánh brioche.",
              "tl": "Angus beef patty, cheddar cheese, bacon, lettuce, tomato, at special sauce sa brioche bun."
            },
            "price": 14.99,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "texas-cheesesteak-2",
            "name": {
              "en": "Texas Cheesesteak",
              "es": "Cheesesteak de Texas",
              "zh-CN": "得克萨斯 cheesesteak 汉堡",
              "vi": "Sandwich bò bít tết phô mai phong cách Texas",
              "tl": "Texas Cheesesteak"
            },
            "description": {
              "en": "Sliced ribeye, grilled onions, bell peppers, and melted provolone on a hoagie roll.",
              "es": "Ribeye en rodajas, cebollas asadas, pimientos y provolone derretido en pan hoagie.",
              "zh-CN": "切片肋眼牛排、烤洋葱、甜椒和融化波伏洛干酪，配长面包。",
              "vi": "Thịt thăn bò thái mỏng, hành tây nướng, ớt chuông và phô mai provolone tan chảy trên bánh mì dài.",
              "tl": "Hiniwang ribeye, inihaw na sibuyas, bell peppers, at tunaw na provolone sa hoagie roll."
            },
            "price": 15.49,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "grilled-chicken-sandwich-3",
            "name": {
              "en": "Grilled Chicken Sandwich",
              "es": "Sándwich de Pollo a la Parrilla",
              "zh-CN": "烤鸡肉三明治",
              "vi": "Sandwich gà nướng",
              "tl": "Grilled Chicken Sandwich"
            },
            "description": {
              "en": "Marinated grilled chicken breast, avocado, Swiss cheese, lettuce, and honey mustard.",
              "es": "Pechuga de pollo a la parrilla marinada, aguacate, queso suizo, lechuga y mostaza con miel.",
              "zh-CN": "腌制烤鸡胸肉、牛油果、瑞士干酪、生菜和蜂蜜芥末酱。",
              "vi": "Ức gà nướng ướp gia vị, bơ, phô mai Thụy Sĩ, xà lách và mù tạc mật ong.",
              "tl": "Marinated grilled chicken breast, abukado, Swiss cheese, lettuce, at honey mustard."
            },
            "price": 13.99,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "bbq-pork-ribs-4",
            "name": {
              "en": "BBQ Pork Ribs",
              "es": "Costillas de Cerdo BBQ",
              "zh-CN": "烧烤猪排",
              "vi": "Sườn heo sốt BBQ",
              "tl": "BBQ Pork Ribs"
            },
            "description": {
              "en": "Slow-smoked pork ribs brushed with house BBQ sauce, served with coleslaw and fries.",
              "es": "Costillas de cerdo ahumadas lentamente untadas con salsa BBQ de la casa, servidas con ensalada de col y papas fritas.",
              "zh-CN": "慢熏猪排刷上自制烧烤酱，配卷心菜沙拉和薯条。",
              "vi": "Sườn heo hun khói chậm quét sốt BBQ nhà làm, phục vụ kèm xà lách trộn và khoai tây chiên.",
              "tl": "Slow-smoked pork ribs na may house BBQ sauce, hinahain kasama ang coleslaw at fries."
            },
            "price": 18.99,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "southwest-chicken-salad-5",
            "name": {
              "en": "Southwest Chicken Salad",
              "es": "Ensalada de Pollo Suroeste",
              "zh-CN": "西南鸡肉沙拉",
              "vi": "Salad gà phong cách Tây Nam",
              "tl": "Southwest Chicken Salad"
            },
            "description": {
              "en": "Mixed greens, grilled chicken, black beans, corn, tortilla strips, and chipotle ranch.",
              "es": "Verduras mixtas, pollo a la parrilla, frijoles negros, maíz, tiras de tortilla y aderezo ranch de chipotle.",
              "zh-CN": "混合生菜、烤鸡肉、黑豆、玉米、玉米饼条和奇波雷牧场酱。",
              "vi": "Rau trộn, gà nướng, đậu đen, ngô, dải bánh ngô và sốt ranch chipotle.",
              "tl": "Mixed greens, grilled chicken, itim na beans, mais, tortilla strips, at chipotle ranch."
            },
            "price": 12.99,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "fish-tacos-6",
            "name": {
              "en": "Fish Tacos",
              "es": "Tacos de Pescado",
              "zh-CN": "炸鱼塔可",
              "vi": "Tacos cá",
              "tl": "Fish Tacos"
            },
            "description": {
              "en": "Blackened fish in corn tortillas with cabbage slaw, pico de gallo, and lime crema.",
              "es": "Pescado ennegrecido en tortillas de maíz con ensalada de repollo, pico de gallo y crema de lima.",
              "zh-CN": "玉米饼包裹黑椒煎鱼，配卷心菜丝、沙莎酱和青柠酸奶油。",
              "vi": "Cá áp chảo trong bánh ngô với bắp cải thái nhỏ, pico de gallo và kem chanh.",
              "tl": "Blackened fish sa corn tortillas na may cabbage slaw, pico de gallo, at lime crema."
            },
            "price": 14.49,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "bacon-avocado-burger-7",
            "name": {
              "en": "Bacon Avocado Burger",
              "es": "Hamburguesa de Tocino y Aguacate",
              "zh-CN": "培根牛油果汉堡",
              "vi": "Burger thịt xông khói bơ",
              "tl": "Bacon Avocado Burger"
            },
            "description": {
              "en": "Angus beef, fresh avocado slices, crispy bacon, and pepper jack cheese.",
              "es": "Carne de res Angus, rodajas de aguacate fresco, tocino crujiente y queso pepper jack.",
              "zh-CN": "安格斯牛肉、新鲜牛油果片、香脆培根和杰克辣椒干酪。",
              "vi": "Thịt bò Angus, lát bơ tươi, thịt xông khói giòn và phô mai pepper jack.",
              "tl": "Angus beef, sariwang abukado, malutong na bacon, at pepper jack cheese."
            },
            "price": 15.99,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "classic-blt-8",
            "name": {
              "en": "Classic BLT",
              "es": "Sándwich BLT Clásico",
              "zh-CN": "经典 BLT 三明治",
              "vi": "Sandwich thịt xông khói xà lách cà chua cổ điển",
              "tl": "Classic BLT"
            },
            "description": {
              "en": "Crispy bacon, lettuce, tomato, and mayonnaise on toasted sourdough.",
              "es": "Tocino crujiente, lechuga, tomate y mayonesa en pan de masa madre tostado.",
              "zh-CN": "香脆培根、生菜、番茄和蛋黄酱，配烤酸面团面包。",
              "vi": "Thịt xông khói giòn, xà lách, cà chua và sốt mayonnaise trên bánh mì chua nướng.",
              "tl": "Malutong na bacon, lettuce, tomato, at mayonnaise sa toasted sourdough."
            },
            "price": 11.99,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "steak-frites-9",
            "name": {
              "en": "Steak Frites",
              "es": "Bistec con Papas Fritas",
              "zh-CN": "牛排配薯条",
              "vi": "Bít tết khoai tây chiên",
              "tl": "Steak Frites"
            },
            "description": {
              "en": "Grilled flat iron steak served with garlic herb butter and seasoned french fries.",
              "es": "Bistec de paleta a la parrilla servido con mantequilla de hierbas y ajo y papas fritas sazonadas.",
              "zh-CN": "烤平铁牛排，配大蒜香草黄油和调味炸薯条。",
              "vi": "Bít tết nướng phục vụ kèm bơ tỏi thảo mộc và khoai tây chiên tẩm gia vị.",
              "tl": "Inihaw na flat iron steak na hinahain kasama ang garlic herb butter at seasoned french fries."
            },
            "price": 19.99,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "veggie-burger-10",
            "name": {
              "en": "Veggie Burger",
              "es": "Hamburguesa Vegetariana",
              "zh-CN": "素食汉堡",
              "vi": "Burger chay",
              "tl": "Veggie Burger"
            },
            "description": {
              "en": "House-made black bean and grain patty with lettuce, tomato, onion, and vegan mayo.",
              "es": "Hamburguesa casera de frijoles negros y granos con lechuga, tomate, cebolla y mayonesa vegana.",
              "zh-CN": "自制黑豆谷物饼，配生菜、番茄、洋葱和纯素蛋黄酱。",
              "vi": "Miếng chả đậu đen và ngũ cốc tự làm với xà lách, cà chua, hành tây và sốt mayonnaise thuần chay.",
              "tl": "House-made black bean at grain patty na may lettuce, tomato, sibuyas, at vegan mayo."
            },
            "price": 13.49,
            "dietaryTags": [
              "vegetarian",
              "vegan"
            ],
            "imageUrl": null,
            "imageAlt": null
          }
        ]
      },
      {
        "id": "drinks-3",
        "name": {
          "en": "Drinks",
          "es": "Bebidas",
          "zh-CN": "饮料",
          "vi": "Đồ uống",
          "tl": "Inumin"
        },
        "items": [
          {
            "id": "draft-craft-beer-1",
            "name": {
              "en": "Draft Craft Beer",
              "es": "Cerveza Artesanal de Barril",
              "zh-CN": "生扎精酿啤酒",
              "vi": "Bia thủ công tươi",
              "tl": "Draft Craft Beer"
            },
            "description": {
              "en": "Selection of local Texas craft beers on tap.",
              "es": "Selección de cervezas artesanales locales de Texas de barril.",
              "zh-CN": "精选本地得克萨斯精酿生啤。",
              "vi": "Tuyển chọn các loại bia thủ công địa phương Texas vòi.",
              "tl": "Pili ng mga lokal na craft beer ng Texas sa tap."
            },
            "price": 6.5,
            "dietaryTags": [
              "vegetarian",
              "vegan",
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "texas-margarita-2",
            "name": {
              "en": "Texas Margarita",
              "es": "Margarita de Texas",
              "zh-CN": "得克萨斯玛格丽特",
              "vi": "Cocktail Margarita phong cách Texas",
              "tl": "Texas Margarita"
            },
            "description": {
              "en": "Premium tequila, fresh lime juice, and orange liqueur served on the rocks.",
              "es": "Tequila prémium, jugo de lima fresco y licor de naranja servido en las rocas.",
              "zh-CN": "优质龙舌兰酒、新鲜青柠汁和橙酒，加冰块。",
              "vi": "Tequila cao cấp, nước chanh tươi và rượu hương cam phục vụ với đá.",
              "tl": "Premium tequila, sariwang lime juice, at orange liqueur na hinahain na may yelo."
            },
            "price": 9.5,
            "dietaryTags": [
              "vegetarian",
              "vegan",
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "sweet-iced-tea-3",
            "name": {
              "en": "Sweet Iced Tea",
              "es": "Té Helado Dulce",
              "zh-CN": "甜冰茶",
              "vi": "Trà đá ngọt",
              "tl": "Sweet Iced Tea"
            },
            "description": {
              "en": "Southern style freshly brewed sweet iced tea.",
              "es": "Té helado dulce recién preparado al estilo sureño.",
              "zh-CN": "南方风格现煮甜冰茶。",
              "vi": "Trà đá ngọt pha mới theo phong cách miền Nam.",
              "tl": "Southern style na sariwang brewed sweet iced tea."
            },
            "price": 3.25,
            "dietaryTags": [
              "vegetarian",
              "vegan",
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "craft-lemonade-4",
            "name": {
              "en": "Craft Lemonade",
              "es": "Limonada Artesanal",
              "zh-CN": "手工柠檬水",
              "vi": "Nước chanh thủ công",
              "tl": "Craft Lemonade"
            },
            "description": {
              "en": "Made in-house with real lemons and pure cane sugar.",
              "es": "Hecho en casa con limones reales y azúcar de caña pura.",
              "zh-CN": "店内用真柠檬和纯蔗糖制作。",
              "vi": "Pha chế tại quán với chanh tươi và đường mía nguyên chất.",
              "tl": "Ginawa sa bahay na may totoong lemon at purong cane sugar."
            },
            "price": 3.75,
            "dietaryTags": [
              "vegetarian",
              "vegan",
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "mexican-coke-5",
            "name": {
              "en": "Mexican Coke",
              "es": "Coca-Cola Mexicana",
              "zh-CN": "墨西哥可乐",
              "vi": "Coca-Cola Mexico",
              "tl": "Mexican Coke"
            },
            "description": {
              "en": "Bottled Coca-Cola made with real cane sugar.",
              "es": "Coca-Cola embotellada hecha con azúcar de caña real.",
              "zh-CN": "采用纯蔗糖制成的瓶装可口可乐。",
              "vi": "Coca-Cola đóng chai làm bằng đường mía nguyên chất.",
              "tl": "Boteng Coca-Cola na gawa sa totoong cane sugar."
            },
            "price": 4,
            "dietaryTags": [
              "vegetarian",
              "vegan",
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          }
        ]
      },
      {
        "id": "desserts-4",
        "name": {
          "en": "Desserts",
          "es": "Postres",
          "zh-CN": "甜点",
          "vi": "Tráng miệng",
          "tl": "Mga Dessert"
        },
        "items": [
          {
            "id": "texas-pecan-pie-1",
            "name": {
              "en": "Texas Pecan Pie",
              "es": "Pay de Pecana de Texas",
              "zh-CN": "得克萨斯山核桃派",
              "vi": "Bánh hồ đào pecan phong cách Texas",
              "tl": "Texas Pecan Pie"
            },
            "description": {
              "en": "Rich and gooey traditional pecan pie served warm with vanilla ice cream.",
              "es": "Pay de pecanas tradicional, rico y pegajoso, servido tibio con helado de vainilla.",
              "zh-CN": "浓郁粘稠的传统山核桃派，温热上桌并配香草冰淇淋。",
              "vi": "Bánh hồ đào truyền thống đậm đà, dẻo ngọt phục vụ ấm kèm kem vani.",
              "tl": "Mayaman at malagkit na tradisyonal na pecan pie na inihahain na mainit kasama ang vanilla ice cream."
            },
            "price": 7.99,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "chocolate-brownie-skillet-2",
            "name": {
              "en": "Chocolate Brownie Skillet",
              "es": "Sartén de Brownie de Chocolate",
              "zh-CN": "巧克力布朗尼铁锅",
              "vi": "Bánh brownie sô cô la chảo gang",
              "tl": "Chocolate Brownie Skillet"
            },
            "description": {
              "en": "Warm fudgy chocolate brownie in a mini skillet, topped with a scoop of ice cream and chocolate drizzle.",
              "es": "Brownie de chocolate melcochudo tibio en sartén mini, cubierto con una bola de helado y jarabe de chocolate.",
              "zh-CN": "迷你平底锅温热软糯巧克力布朗尼，顶部配一球冰淇淋和巧克力酱。",
              "vi": "Bánh brownie sô cô la ấm dẻo trong chảo nhỏ, phủ một viên kem và sốt sô cô la.",
              "tl": "Mainit na fudgy chocolate brownie sa mini skillet, nilagyan ng isang scoop ng ice cream at chocolate drizzle."
            },
            "price": 8.49,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "key-lime-pie-3",
            "name": {
              "en": "Key Lime Pie",
              "es": "Pay de Limón Key",
              "zh-CN": "青柠派",
              "vi": "Bánh chanh Key lime",
              "tl": "Key Lime Pie"
            },
            "description": {
              "en": "Tart and refreshing citrus custard in a graham cracker crust with whipped cream.",
              "es": "Crema de cítricos agria y refrescante en costra de galleta graham con crema batida.",
              "zh-CN": "酸甜清爽的柑橘卡仕达酱，配全麦饼干底和奶油。",
              "vi": "Bánh custard chanh chua thanh và sảng khoái trong lớp vỏ bánh quy graham với kem tươi.",
              "tl": "Maasim at nakakapanibagong citrus custard sa graham cracker crust na may whipped cream."
            },
            "price": 7.49,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "vanilla-bean-cheesecake-4",
            "name": {
              "en": "Vanilla Bean Cheesecake",
              "es": "Cheesecake de Vainilla",
              "zh-CN": "香草豆芝士蛋糕",
              "vi": "Bánh phô mai hạt vani",
              "tl": "Vanilla Bean Cheesecake"
            },
            "description": {
              "en": "New York style cheesecake infused with real vanilla bean, served with berry compote.",
              "es": "Cheesecake estilo Nueva York infusionado con vainilla real, servido con compota de bayas.",
              "zh-CN": "纽约风格芝士蛋糕，注入真香草豆，配浆果果酱。",
              "vi": "Bánh phô mai phong cách New York pha hạt vani thật, phục vụ kèm mứt quả mọng.",
              "tl": "New York style cheesecake na may tunay na vanilla bean, hinahain kasama ang berry compote."
            },
            "price": 8.99,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          }
        ]
      }
    ]
  },
  {
    "id": "sud-italia-houston",
    "name": "Sud Italia",
    "city": "Houston",
    "state": "TX",
    "neighborhood": "Rice Village",
    "zip": "77005",
    "address": "2347 University Blvd",
    "phone": "(713) 666-3378",
    "openingHours": {
      "mon": {
        "open": "17:00",
        "close": "22:00"
      },
      "tue": {
        "open": "17:00",
        "close": "22:00"
      },
      "wed": {
        "open": "17:00",
        "close": "22:00"
      },
      "thu": {
        "open": "17:00",
        "close": "22:00"
      },
      "fri": {
        "open": "17:00",
        "close": "23:00"
      },
      "sat": {
        "open": "17:00",
        "close": "23:00"
      },
      "sun": null
    },
    "lastVerified": "2027-01-01",
    "sourceUrl": "https://www.suditaliahouston.com",
    "isPlaceholder": false,
    "categories": [
      {
        "id": "appetizers-1",
        "name": {
          "en": "Appetizers",
          "es": "Entradas",
          "zh-CN": "开胃菜",
          "vi": "Khai vị",
          "tl": "Pampagana"
        },
        "items": [
          {
            "id": "carpaccio-di-manzo-1",
            "name": {
              "en": "Carpaccio di Manzo",
              "es": "Carpaccio de Res",
              "zh-CN": "牛肉薄片",
              "vi": "Thịt bò thái mỏng",
              "tl": "Carpaccio ng Baka"
            },
            "description": {
              "en": "Thinly sliced raw beef tenderloin, arugula, capers, parmesan cheese, lemon dressing.",
              "es": "Lomo de res crudo cortado en finas láminas, arúgula, alcaparras, queso parmesano, aderezo de limón.",
              "zh-CN": "薄切生牛肉里脊，芝麻菜，酸豆，帕尔马干酪，柠檬酱。",
              "vi": "Thịt thăn bò sống thái mỏng, rau arugula, nụ bạch hoa, phô mai parmesan, sốt chanh.",
              "tl": "Manipis na hiniwang hilaw na baka, arugula, capers, kesong parmesan, sarsa ng lemon."
            },
            "price": 18,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "burrata-2",
            "name": {
              "en": "Burrata",
              "es": "Burrata",
              "zh-CN": "布拉塔奶酪",
              "vi": "Phô mai Burrata",
              "tl": "Burrata"
            },
            "description": {
              "en": "Fresh burrata cheese, cherry tomatoes, basil, extra virgin olive oil, balsamic glaze.",
              "es": "Queso burrata fresco, tomates cherry, albahaca, aceite de oliva virgen extra, glaseado balsámico.",
              "zh-CN": "新鲜布拉塔奶酪，樱桃番茄，罗勒，特级初榨橄榄油，香醋釉。",
              "vi": "Phô mai burrata tươi, cà chua bi, húng quế, dầu ô liu nguyên chất, sốt giấm balsamic.",
              "tl": "Sariwang kesong burrata, cherry tomatoes, basil, extra virgin olive oil, balsamic glaze."
            },
            "price": 19,
            "dietaryTags": [
              "vegetarian",
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "calamari-fritti-3",
            "name": {
              "en": "Calamari Fritti",
              "es": "Calamares Fritos",
              "zh-CN": "炸鱿鱼",
              "vi": "Mực chiên giòn",
              "tl": "Prpektong Pusit"
            },
            "description": {
              "en": "Crispy fried calamari served with spicy marinara sauce and lemon.",
              "es": "Calamares fritos crujientes servidos con salsa marinara picante y limón.",
              "zh-CN": "香酥炸鱿鱼，配辣味番茄酱和柠檬。",
              "vi": "Mực chiên giòn phục vụ kèm sốt marinara cay và chanh.",
              "tl": "Malutong na pritong pusit na inihain na may maanghang na marinara sauce at lemon."
            },
            "price": 20,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "eggplant-parmigiana-4",
            "name": {
              "en": "Eggplant Parmigiana",
              "es": "Berenjena a la Parmigiana",
              "zh-CN": "奶酪焗茄子",
              "vi": "Cà tím sốt phô mai Parmigiana",
              "tl": "Parmigiana ng Talong"
            },
            "description": {
              "en": "Baked layers of eggplant, mozzarella cheese, parmesan, and tomato basil sauce.",
              "es": "Capas horneadas de berenjena, queso mozzarella, parmesano y salsa de tomate y albahaca.",
              "zh-CN": "烤茄子层，马苏里拉奶酪，帕尔马干酪和罗勒番茄酱。",
              "vi": "Cà tím nướng nhiều lớp, phô mai mozzarella, parmesan và sốt cà chua húng quế.",
              "tl": "Inihurnong patong-patong na talong, kesong mozzarella, parmesan, at sarsa ng kamatis at basil."
            },
            "price": 17,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "bruschetta-5",
            "name": {
              "en": "Bruschetta",
              "es": "Bruschetta",
              "zh-CN": "意式烤面包",
              "vi": "Bánh mì nướng Bruschetta",
              "tl": "Bruschetta"
            },
            "description": {
              "en": "Toasted artisan bread topped with fresh diced tomatoes, garlic, basil, and olive oil.",
              "es": "Pan artesanal tostado cubierto con tomates frescos picados, ajo, albahaca y aceite de oliva.",
              "zh-CN": "烤手工面包，配新鲜番茄丁、大蒜、罗勒和橄榄油。",
              "vi": "Bánh mì thủ công nướng phủ cà chua cắt hạt lựu tươi, tỏi, húng quế và dầu ô liu.",
              "tl": "Inihaw na artisan bread na nilagyan ng sariwang tinadtad na kamatis, bawang, basil, at mantika ng oliba."
            },
            "price": 14,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          }
        ]
      },
      {
        "id": "entrees-2",
        "name": {
          "en": "Entrees",
          "es": "Platos principales",
          "zh-CN": "主菜",
          "vi": "Món chính",
          "tl": "Pangunahing ulam"
        },
        "items": [
          {
            "id": "spaghetti-ai-frutti-di-mare-1",
            "name": {
              "en": "Spaghetti ai Frutti di Mare",
              "es": "Espagueti con Mariscos",
              "zh-CN": "海鲜意面",
              "vi": "Mì ý hải sản",
              "tl": "Spaghetti na may Seafood"
            },
            "description": {
              "en": "Spaghetti pasta with fresh mixed seafood, garlic, white wine, and light tomato sauce.",
              "es": "Pasta espagueti con mariscos mixtos frescos, ajo, vino blanco y salsa ligera de tomate.",
              "zh-CN": "意面配新鲜混合海鲜、大蒜、白葡萄酒和清淡番茄酱。",
              "vi": "Mì Ý với hải sản tươi tổng hợp, tỏi, rượu vang trắng và sốt cà chua nhẹ.",
              "tl": "Spaghetti pasta na may sariwang halo-halong seafood, bawang, puting alak, at magaan na sarsa ng kamatis."
            },
            "price": 32,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "rigatoni-alla-campidanese-2",
            "name": {
              "en": "Rigatoni alla Campidanese",
              "es": "Rigatoni a la Campidanese",
              "zh-CN": "坎皮达诺式管面",
              "vi": "Mì ống Rigatoni kiểu Campidanese",
              "tl": "Rigatoni alla Campidanese"
            },
            "description": {
              "en": "Rigatoni pasta with traditional sausage ragu, saffron, and pecorino cheese.",
              "es": "Pasta rigatoni con ragú de salchicha tradicional, azafrán y queso pecorino.",
              "zh-CN": "粗通心粉配传统香肠肉酱、藏红花和佩科里诺干酪。",
              "vi": "Mì ống rigatoni với sốt thịt xúc xích truyền thống, nghệ tây và phô mai pecorino.",
              "tl": "Rigatoni pasta na may tradisyunal na sausage ragu, saffron, at kesong pecorino."
            },
            "price": 28,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "filetto-di-manzo-3",
            "name": {
              "en": "Filetto di Manzo",
              "es": "Filete de Res",
              "zh-CN": "菲力牛排",
              "vi": "Thăn nội bò",
              "tl": "Tenderloin ng Baka"
            },
            "description": {
              "en": "Grilled beef tenderloin, truffle butter sauce, roasted potatoes, and seasonal vegetables.",
              "es": "Lomo de res a la parrilla, salsa de mantequilla con trufa, papas asadas y vegetales de temporada.",
              "zh-CN": "烤牛肉里脊，松露黄油酱，烤土豆和时令蔬菜。",
              "vi": "Thăn nội bò nướng, sốt bơ nấm truffle, khoai tây nướng và rau củ theo mùa.",
              "tl": "Inihaw na tenderloin ng baka, sarsa ng mantikilya na may truffle, inihaw na patatAS, at mga gulay sa panahon."
            },
            "price": 46,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "branzino-al-cartoccio-4",
            "name": {
              "en": "Branzino al Cartoccio",
              "es": "Lubina en Papillote",
              "zh-CN": "纸包地中海海鲈鱼",
              "vi": "Cá vược nướng giấy bạc",
              "tl": "Branzino sa Papillote"
            },
            "description": {
              "en": "Mediterranean sea bass baked in parchment paper with herbs, cherry tomatoes, olives, and white wine.",
              "es": "Lubina mediterránea horneada en papel pergamino con hierbas, tomates cherry, aceitunas y vino blanco.",
              "zh-CN": "地中海海鲈鱼用羊皮纸烘烤，配香草、樱桃番茄、橄榄和白葡萄酒。",
              "vi": "Cá vược biển Địa Trung Hải nướng giấy nến với các loại thảo mộc, cà chua bi, ô liu và rượu vang trắng.",
              "tl": "Mediterranean sea bass na inihurno sa parchment paper na may mga halamang gamot, cherry tomatoes, olives, at puting alak."
            },
            "price": 38,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "pollo-alla-sorrentina-5",
            "name": {
              "en": "Pollo alla Sorrentina",
              "es": "Pollo a la Sorrentina",
              "zh-CN": "索伦托风味鸡肉",
              "vi": "Gà sốt kiểu Sorrentina",
              "tl": "Manok ala Sorrentina"
            },
            "description": {
              "en": "Pan-seared chicken breast topped with eggplant, mozzarella cheese, and light tomato sauce.",
              "es": "Pechuga de pollo sellada a la sartén cubierta con berenjena, queso mozzarella y salsa ligera de tomate.",
              "zh-CN": "煎鸡胸肉，配茄子、马苏里拉奶酪和清淡番茄酱。",
              "vi": "Ức gà áp chảo phủ cà tím, phô mai mozzarella và sốt cà chua nhẹ.",
              "tl": "Pan-seared na dibdib ng manok na nilagyan ng talong, kesong mozzarella, at magaan na sarsa ng kamatis."
            },
            "price": 27,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "risotto-ai-funghi-6",
            "name": {
              "en": "Risotto ai Funghi",
              "es": "Risotto de Hongos",
              "zh-CN": "野菇烩饭",
              "vi": "Cơm trộn nấm",
              "tl": "Risotto ng Kabute"
            },
            "description": {
              "en": "Arborio rice cooked with wild mushrooms, porcini broth, parmesan cheese, and truffle oil.",
              "es": "Arroz arborio cocinado con hongos silvestres, caldo de porcini, queso parmesano y aceite de trufa.",
              "zh-CN": "意大利大米配野蘑菇、牛肝菌高汤、帕尔马干酪和松露油。",
              "vi": "Gạo arborio nấu với nấm hoang dã, nước dùng nấm porcini, phô mai parmesan và dầu truffle.",
              "tl": "Arborio rice na niluto na may mga ligaw na kabute, porcini broth, kesong parmesan, at truffle oil."
            },
            "price": 29,
            "dietaryTags": [
              "vegetarian",
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "veal-scaloppine-al-limone-7",
            "name": {
              "en": "Veal Scaloppine al Limone",
              "es": "Escalope de Ternera al Limón",
              "zh-CN": "柠檬汁小牛肉片",
              "vi": "Thịt bê sốt chanh",
              "tl": "Veal Scaloppine na may Lemon"
            },
            "description": {
              "en": "Tender veal medallions sautéed in a delicate lemon, butter, and white wine sauce.",
              "es": "Medallones de ternera tiernos salteados en una delicada salsa de limón, mantequilla y vino blanco.",
              "zh-CN": "嫩小牛肉片炒制，配精致的柠檬、黄油和白葡萄酒酱汁。",
              "vi": "Thịt bê mềm xào trong nước sốt chanh, bơ và rượu vang trắng tinh tế.",
              "tl": "Malambot na veal medallions na iginisa sa masarap na lemon, mantikilya, at puting alak na sarsa."
            },
            "price": 34,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          }
        ]
      },
      {
        "id": "drinks-3",
        "name": {
          "en": "Drinks",
          "es": "Bebidas",
          "zh-CN": "饮料",
          "vi": "Đồ uống",
          "tl": "Inumin"
        },
        "items": [
          {
            "id": "chianti-classico-1",
            "name": {
              "en": "Chianti Classico",
              "es": "Chianti Clásico",
              "zh-CN": "基安蒂经典红葡萄酒",
              "vi": "Rượu vang đỏ Chianti Classico",
              "tl": "Chianti Classico"
            },
            "description": {
              "en": "Glass of Italian red wine with notes of red cherry, plum, and earthy undertones.",
              "es": "Copa de vino tinto italiano con notas de cereza roja, ciruela y matices terrosos.",
              "zh-CN": "一杯意大利红葡萄酒，带有红樱桃、李子和泥土气息。",
              "vi": "Ly rượu vang đỏ Ý với hương vị anh đào đỏ, mận và chút hương đất.",
              "tl": "Baso ng Italian red wine na may mga pahiwatig ng pulang cherry, plum, at makalupang undertones."
            },
            "price": 14,
            "dietaryTags": [
              "vegan",
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "prosecco-2",
            "name": {
              "en": "Prosecco",
              "es": "Prosecco",
              "zh-CN": "普罗塞克起泡酒",
              "vi": "Rượu vang sủi Prosecco",
              "tl": "Prosecco"
            },
            "description": {
              "en": "Glass of sparkling Italian white wine, crisp, refreshing, with notes of green apple.",
              "es": "Copa de vino blanco espumoso italiano, crujiente, refrescante, con notas de manzana verde.",
              "zh-CN": "一杯意大利起泡白葡萄酒，清脆爽口，带有青苹果味。",
              "vi": "Ly rượu vang sủi trắng Ý, giòn, sảng khoái, với hương táo xanh.",
              "tl": "Baso ng sparkling Italian white wine, malutong, nakakapanariwa, na may mga pahiwatig ng berdeng mansanas."
            },
            "price": 13,
            "dietaryTags": [
              "vegan",
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "aperol-spritz-3",
            "name": {
              "en": "Aperol Spritz",
              "es": "Aperol Spritz",
              "zh-CN": "阿佩罗爽口酒",
              "vi": "Cocktail Aperol Spritz",
              "tl": "Aperol Spritz"
            },
            "description": {
              "en": "Aperol, prosecco, splash of club soda, and an orange slice.",
              "es": "Aperol, prosecco, un toque de soda y una rodaja de naranja.",
              "zh-CN": "阿佩罗力娇酒、普罗塞克起泡酒、苏打水和橙片。",
              "vi": "Aperol, prosecco, một chút nước soda và một lát cam.",
              "tl": "Aperol, prosecco, patak ng club soda, at isang hiwa ng orange."
            },
            "price": 15,
            "dietaryTags": [
              "vegan",
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "san-pellegrino-sparkling-water-4",
            "name": {
              "en": "San Pellegrino Sparkling Water",
              "es": "Agua con Gas San Pellegrino",
              "zh-CN": "圣培露气泡水",
              "vi": "Nước khoáng có ga San Pellegrino",
              "tl": "San Pellegrino Sparkling Water"
            },
            "description": {
              "en": "Large bottle of Italian sparkling natural mineral water.",
              "es": "Botella grande de agua mineral natural con gas italiana.",
              "zh-CN": "大瓶意大利天然气泡矿泉水。",
              "vi": "Chai lớn nước khoáng thiên nhiên có ga Ý.",
              "tl": "Malaking bote ng Italian sparkling natural mineral water."
            },
            "price": 8,
            "dietaryTags": [
              "vegan",
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "espresso-5",
            "name": {
              "en": "Espresso",
              "es": "Café Espresso",
              "zh-CN": "意式浓缩咖啡",
              "vi": "Cà phê Espresso",
              "tl": "Espresso"
            },
            "description": {
              "en": "Classic Italian dark roast espresso shot.",
              "es": "Clásico trago de café espresso italiano de tueste oscuro.",
              "zh-CN": "经典意式深烘焙浓缩咖啡。",
              "vi": "Ly cà phê espresso rang đậm kiểu Ý cổ điển.",
              "tl": "Klasikong Italian dark roast espresso shot."
            },
            "price": 4.5,
            "dietaryTags": [
              "vegan",
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          }
        ]
      },
      {
        "id": "desserts-4",
        "name": {
          "en": "Desserts",
          "es": "Postres",
          "zh-CN": "甜点",
          "vi": "Tráng miệng",
          "tl": "Mga Dessert"
        },
        "items": [
          {
            "id": "tiramisu-1",
            "name": {
              "en": "Tiramisu",
              "es": "Tiramisú",
              "zh-CN": "提拉米苏",
              "vi": "Bánh Tiramisu",
              "tl": "Tiramisu"
            },
            "description": {
              "en": "Traditional Italian dessert with ladyfingers dipped in espresso, mascarpone cream, and cocoa.",
              "es": "Postre tradicional italiano con bizcotelas mojadas en espresso, crema de mascarpone y cacao.",
              "zh-CN": "传统意式甜点，含浸泡过浓缩咖啡的手指饼干、马斯卡彭奶油和可可粉。",
              "vi": "Món tráng miệng truyền thống của Ý với bánh savoiardi nhúng cà phê espresso, kem mascarpone và ca cao.",
              "tl": "Tradisyunal na Italian dessert na may ladyfingers na ibinabad sa espresso, mascarpone cream, at cocoa."
            },
            "price": 10,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "panna-cotta-2",
            "name": {
              "en": "Panna Cotta",
              "es": "Panna Cotta",
              "zh-CN": "意式奶冻",
              "vi": "Bánh Panna Cotta",
              "tl": "Panna Cotta"
            },
            "description": {
              "en": "Silky cooked cream dessert served with fresh berry compote.",
              "es": "Postre sedoso de crema cocida servido con compota de frutos rojos frescos.",
              "zh-CN": "丝滑的熟奶油甜点，配新鲜浆果果酱。",
              "vi": "Món tráng miệng kem nấu mịn màng phục vụ kèm mứt quả mọng tươi.",
              "tl": "Makinis na inihandang dessert na cream na inihain na may sariwang berry compote."
            },
            "price": 9.5,
            "dietaryTags": [
              "vegetarian",
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "cannoli-siciliani-3",
            "name": {
              "en": "Cannoli Siciliani",
              "es": "Cannoli Siciliano",
              "zh-CN": "西西里奶油卷",
              "vi": "Bánh Cannoli kiểu Sicily",
              "tl": "Cannoli Siciliani"
            },
            "description": {
              "en": "Crispy pastry shell filled with sweet ricotta cream and chocolate chips.",
              "es": "Cáscara de masa crujiente rellena de crema dulce de ricotta y chispas de chocolate.",
              "zh-CN": "酥脆的酥皮外壳，填满甜瑞可塔奶酪奶油和巧克力豆。",
              "vi": "Vỏ bánh giòn nhân kem ricotta ngọt và vụn sô cô la.",
              "tl": "Malutong na pastry shell na puno ng matamis na ricotta cream at chocolate chips."
            },
            "price": 9,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "lemon-sorbet-4",
            "name": {
              "en": "Lemon Sorbet",
              "es": "Sorbete de Limón",
              "zh-CN": "柠檬雪芭",
              "vi": "Kem sorbet chanh",
              "tl": "Lemon Sorbet"
            },
            "description": {
              "en": "Refreshing homemade lemon sorbet served in a frozen lemon shell.",
              "es": "Refrescante sorbete de limón casero servido en una cáscara de limón congelada.",
              "zh-CN": "清爽的自制柠檬雪芭，装在冷冻柠檬壳中。",
              "vi": "Kem sorbet chanh nhà làm sảng khoái phục vụ trong vỏ chanh đông lạnh.",
              "tl": "Nakakapanariwang lutong-bahay na lemon sorbet na inihain sa nagyeyelong lemon shell."
            },
            "price": 8.5,
            "dietaryTags": [
              "vegan",
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "tartufo-nero-5",
            "name": {
              "en": "Tartufo Nero",
              "es": "Tartufo Negro",
              "zh-CN": "黑松露冰淇淋",
              "vi": "Kem sô cô la Tartufo Nero",
              "tl": "Tartufo Nero"
            },
            "description": {
              "en": "Sabayon and chocolate ice cream center, covered with crushed hazelnuts and cocoa powder.",
              "es": "Centro de helado de sabayón y chocolate, cubierto con avellanas trituradas y cacao en polvo.",
              "zh-CN": "沙巴雍和巧克力冰淇淋芯，外面覆盖碎榛子和可可粉。",
              "vi": "Phần kem sabayon và sô cô la ở giữa, phủ hạt phỉ nghiền và bột ca cao.",
              "tl": "Gitna ng sabayon at chocolate ice cream, na natatakpan ng durog na hazelnuts at cocoa powder."
            },
            "price": 11,
            "dietaryTags": [
              "vegetarian",
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          }
        ]
      }
    ]
  },
  {
    "id": "cyclone-anaya-s-mexican-kitchen-houston",
    "name": "Cyclone Anaya's Mexican Kitchen",
    "city": "Houston",
    "state": "TX",
    "neighborhood": "Rice Village",
    "zip": "77005",
    "address": "2521 University Blvd",
    "phone": "(713) 526-3000",
    "openingHours": {
      "mon": {
        "open": "11:00",
        "close": "22:00"
      },
      "tue": {
        "open": "11:00",
        "close": "22:00"
      },
      "wed": {
        "open": "11:00",
        "close": "22:00"
      },
      "thu": {
        "open": "11:00",
        "close": "22:00"
      },
      "fri": {
        "open": "11:00",
        "close": "23:00"
      },
      "sat": {
        "open": "11:00",
        "close": "23:00"
      },
      "sun": {
        "open": "11:00",
        "close": "21:00"
      }
    },
    "lastVerified": "2027-01-01",
    "sourceUrl": "https://www.cycloneanayas.com/",
    "isPlaceholder": false,
    "categories": [
      {
        "id": "appetizers-1",
        "name": {
          "en": "Appetizers",
          "es": "Entradas",
          "zh-CN": "开胃菜",
          "vi": "Khai vị",
          "tl": "Pampagana"
        },
        "items": [
          {
            "id": "chile-con-queso-1",
            "name": {
              "en": "Chile Con Queso",
              "es": "Chile Con Queso",
              "zh-CN": "辣椒乳酪酱",
              "vi": "Sốt phô mai ớt xanh",
              "tl": "Chile Con Queso"
            },
            "description": {
              "en": "A warm blend of melted cheeses and mild chiles.",
              "es": "Una mezcla tibia de quesos derretidos y chiles suaves.",
              "zh-CN": "融化乳酪与温和辣椒的温热混合酱。",
              "vi": "Hỗn hợp phô mai tan chảy ấm và ớt nhẹ.",
              "tl": "Mainit na timpla ng natunaw na keso at banayad na sili."
            },
            "price": 9.99,
            "dietaryTags": [
              "vegetarian",
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "guacamole-2",
            "name": {
              "en": "Guacamole",
              "es": "Guacamole",
              "zh-CN": "鳄梨酱",
              "vi": "Sốt bơ guacamole",
              "tl": "Guacamole"
            },
            "description": {
              "en": "Fresh avocados, tomatoes, onions, cilantro, and fresh lime juice.",
              "es": "Aguacates frescos, tomates, cebollas, cilantro y jugo de lima fresco.",
              "zh-CN": "新鲜牛油果、番茄、洋葱、香菜和新鲜青柠汁。",
              "vi": "Bơ tươi, cà chua, hành tây, rau mùi và nước cốt chanh tươi.",
              "tl": "Sariwang abokado, kamatis, sibuyas, cilantro, at sariwang katas ng dayap."
            },
            "price": 10.99,
            "dietaryTags": [
              "vegetarian",
              "vegan",
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "botanas-platter-3",
            "name": {
              "en": "Botanas Platter",
              "es": "Plato de Botanas",
              "zh-CN": "开胃小吃拼盘",
              "vi": "Đĩa đồ nhắm",
              "tl": "Botanas Platter"
            },
            "description": {
              "en": "A sampler of chicken quesadillas, beef fajita nachos, and taquitos.",
              "es": "Un surtido de quesadillas de pollo, nachos de fajita de res y taquitos.",
              "zh-CN": "鸡肉油炸玉米饼、牛肉法士达玉米片和小卷饼的拼盘。",
              "vi": "Món ăn kèm gồm quesadilla gà, nachos fajita bò và bánh cuộn chiên giòn.",
              "tl": "Isang sampler ng chicken quesadillas, beef fajita nachos, at taquitos."
            },
            "price": 16.99,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "ceviche-4",
            "name": {
              "en": "Ceviche",
              "es": "Ceviche",
              "zh-CN": "酸橘汁腌鱼",
              "vi": "Gỏi cá sống kiểu Mexico",
              "tl": "Ceviche"
            },
            "description": {
              "en": "Fresh fish and shrimp cured in lime juice with tomatoes, onions, and cilantro.",
              "es": "Pescado fresco y camarones curados en jugo de lima con tomates, cebollas y cilantro.",
              "zh-CN": "用青柠汁腌制的新鲜鱼肉和虾，配以番茄、洋葱和香菜。",
              "vi": "Cá tươi và tôm ngâm nước cốt chanh với cà chua, hành tây và rau mùi.",
              "tl": "Sariwang isda at hipon na ibinabad sa katas ng dayap na may kamatis, sibuyas, at cilantro."
            },
            "price": 14.99,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "stuffed-jalapenos-5",
            "name": {
              "en": "Stuffed Jalapenos",
              "es": "Jalapeños Rellenos",
              "zh-CN": "酿墨西哥辣椒",
              "vi": "Ớt Jalapeno nhồi phô mai",
              "tl": "Stuffed Jalapenos"
            },
            "description": {
              "en": "Jalapenos stuffed with cheese, battered and fried golden brown.",
              "es": "Jalapeños rellenados con queso, empanizados y fritos hasta dorar.",
              "zh-CN": "塞满乳酪的墨西哥辣椒，裹面糊炸至金黄。",
              "vi": "Ớt jalapeno nhồi phô mai, tẩm bột chiên vàng giòn.",
              "tl": "Jalapenos na may lamang keso, binuran at pinirito hanggang maging ginintuan."
            },
            "price": 11.49,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          }
        ]
      },
      {
        "id": "entrees-2",
        "name": {
          "en": "Entrees",
          "es": "Platos Principales",
          "zh-CN": "主菜",
          "vi": "Món Chính",
          "tl": "Pangunahing Ulam"
        },
        "items": [
          {
            "id": "beef-fajitas-1",
            "name": {
              "en": "Beef Fajitas",
              "es": "Fajitas de Res",
              "zh-CN": "牛肉法士达",
              "vi": "Fajitas Bò",
              "tl": "Beef Fajitas"
            },
            "description": {
              "en": "Grilled skirt steak served with grilled onions, bell peppers, rice, and beans.",
              "es": "Entraña a la parrilla servida con cebollas asadas, pimientos, arroz y frijoles.",
              "zh-CN": "烤侧腹牛排，配烤洋葱、青椒、米饭和豆子。",
              "vi": "Thịt bò nướng ăn kèm hành tây nướng, ớt chuông, cơm và đậu.",
              "tl": "Inihaw na skirt steak na inihain na may inihaw na sibuyas, bell peppers, kanin, at beans."
            },
            "price": 21.99,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "chicken-fajitas-2",
            "name": {
              "en": "Chicken Fajitas",
              "es": "Fajitas de Pollo",
              "zh-CN": "鸡肉法士达",
              "vi": "Fajitas Gà",
              "tl": "Chicken Fajitas"
            },
            "description": {
              "en": "Marinated grilled chicken breast with peppers, onions, rice, and beans.",
              "es": "Pechuga de pollo a la parrilla marinada con pimientos, cebollas, arroz y frijoles.",
              "zh-CN": "腌制烤鸡胸肉，配青椒、洋葱、米饭和豆子。",
              "vi": "Ức gà nướng ướp gia vị với ớt chuông, hành tây, cơm và đậu.",
              "tl": "Minarinate na inihaw na dibdib ng manok na may bell peppers, sibuyas, kanin, at beans."
            },
            "price": 19.99,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "cheese-enchiladas-3",
            "name": {
              "en": "Cheese Enchiladas",
              "es": "Enchiladas de Queso",
              "zh-CN": "乳酪卷饼",
              "vi": "Enchiladas Phô Mai",
              "tl": "Cheese Enchiladas"
            },
            "description": {
              "en": "Corn tortillas rolled with cheddar cheese, topped with chili con carne and melted cheese.",
              "es": "Tortillas de maíz enrolladas con queso cheddar, cubiertas con chile con carne y queso derretido.",
              "zh-CN": "玉米饼卷切达干酪，浇上肉酱和融化乳酪。",
              "vi": "Bánh ngô cuốn phô mai cheddar, phủ sốt thịt băm ớt và phô mai tan chảy.",
              "tl": "Mga corn tortilla na binalot ng keso cheddar, nilagyan ng chili con carne at natunaw na keso."
            },
            "price": 14.99,
            "dietaryTags": [
              "vegetarian",
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "chicken-enchiladas-4",
            "name": {
              "en": "Chicken Enchiladas",
              "es": "Enchiladas de Pollo",
              "zh-CN": "鸡肉卷饼",
              "vi": "Enchiladas Gà",
              "tl": "Chicken Enchiladas"
            },
            "description": {
              "en": "Shredded chicken enchiladas topped with sour cream sauce and melted cheese.",
              "es": "Enchiladas de pollo desmenuzado cubiertas con salsa de crema agria y queso derretido.",
              "zh-CN": "鸡丝卷饼，浇上酸奶油酱和融化乳酪。",
              "vi": "Enchiladas gà xé phay phủ sốt kem chua và phô mai tan chảy.",
              "tl": "Mga enchilada ng manok na nilagyan ng sour cream sauce at natunaw na keso."
            },
            "price": 15.99,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "carne-asada-5",
            "name": {
              "en": "Carne Asada",
              "es": "Carne Asada",
              "zh-CN": "烤肉排",
              "vi": "Thịt Bò Nướng Kiểu Mexico",
              "tl": "Carne Asada"
            },
            "description": {
              "en": "Grilled flank steak served with guacamole, pico de gallo, rice, and charro beans.",
              "es": "Abanico de res a la parrilla servido con guacamole, pico de gallo, arroz y frijoles charros.",
              "zh-CN": "烤侧腹牛排，配鳄梨酱、鲜蔬沙拉、米饭和查罗豆。",
              "vi": "Thịt sườn bò nướng ăn kèm sốt bơ, salad pico de gallo, cơm và đậu hầm.",
              "tl": "Inihaw na flank steak na inihain na may guacamole, pico de gallo, kanin, at charro beans."
            },
            "price": 22.99,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "tacos-al-carbon-6",
            "name": {
              "en": "Tacos Al Carbon",
              "es": "Tacos Al Carbón",
              "zh-CN": "炭烤肉卷饼",
              "vi": "Tacos Thịt Nướng Than",
              "tl": "Tacos Al Carbon"
            },
            "description": {
              "en": "Flour tortillas filled with grilled fajita beef or chicken, served with rice and beans.",
              "es": "Tortillas de harina rellenas de res o pollo fajita a la parrilla, servidas con arroz y frijoles.",
              "zh-CN": "面粉饼包裹烤法士达牛肉或鸡肉，配米饭和豆子。",
              "vi": "Bánh ngô mềm nhân thịt bò hoặc gà nướng fajita, ăn kèm cơm và đậu.",
              "tl": "Flour tortillas na may laman na inihaw na fajita beef o chicken, inihain na may kanin at beans."
            },
            "price": 17.99,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "fish-tacos-7",
            "name": {
              "en": "Fish Tacos",
              "es": "Tacos de Pescado",
              "zh-CN": "鱼肉卷饼",
              "vi": "Tacos Cá",
              "tl": "Fish Tacos"
            },
            "description": {
              "en": "Grilled or crispy fish in corn tortillas with cabbage slaw and chipotle mayo.",
              "es": "Pescado a la parrilla o crujiente en tortillas de maíz con ensalada de repollo y mayonesa de chipotle.",
              "zh-CN": "玉米饼包裹烤鱼或香酥鱼，配卷心菜沙拉和辣味蛋黄酱。",
              "vi": "Cá nướng hoặc giòn trong bánh ngô với bắp cải trộn và sốt mayonnaise chipotle.",
              "tl": "Inihaw o malutong na isda sa corn tortillas na may repolyo at chipotle mayo."
            },
            "price": 16.99,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "shrimp-tacos-8",
            "name": {
              "en": "Shrimp Tacos",
              "es": "Tacos de Camarón",
              "zh-CN": "虾仁卷饼",
              "vi": "Tacos Tôm",
              "tl": "Shrimp Tacos"
            },
            "description": {
              "en": "Sautéed shrimp with garlic, cilantro, and avocado slices in corn tortillas.",
              "es": "Camarones salteados con ajo, cilantro y rodajas de aguacate en tortillas de maíz.",
              "zh-CN": "蒜香炒虾仁，配香菜和牛油果片，用玉米饼包裹。",
              "vi": "Tôm xào tỏi, rau mùi và lát bơ trong bánh ngô.",
              "tl": "Ginisang hipon na may bawang, cilantro, at hiwa ng abokado sa corn tortillas."
            },
            "price": 18.49,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "pork-carnitas-9",
            "name": {
              "en": "Pork Carnitas",
              "es": "Carnitas de Puerco",
              "zh-CN": "墨西哥烤猪肉",
              "vi": "Thịt Heo Xé Quay",
              "tl": "Pork Carnitas"
            },
            "description": {
              "en": "Slow-cooked tender pork chunks served with pickled onions, jalapeños, and tortillas.",
              "es": "Trozos de cerdo tiernos cocinados a fuego lento servidos con cebollas en escabeche, jalapeños y tortillas.",
              "zh-CN": "慢炖嫩猪肉块，配腌洋葱、墨西哥辣椒和玉米饼。",
              "vi": "Thịt heo nấu nhừ chậm ăn kèm hành ngâm chua, ớt jalapeno và bánh ngô.",
              "tl": "Mabagal na niluto at malambot na piraso ng baboy na inihain na may pickled onions, jalapeños, at tortillas."
            },
            "price": 19.49,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "chicken-flautas-10",
            "name": {
              "en": "Chicken Flautas",
              "es": "Flautas de Pollo",
              "zh-CN": "鸡肉炸长卷饼",
              "vi": "Flautas Gà Giòn",
              "tl": "Chicken Flautas"
            },
            "description": {
              "en": "Crispy rolled corn tortillas filled with chicken, served with sour cream and guacamole.",
              "es": "Tortillas de maíz enrolladas y crujientes rellenas de pollo, servidas con crema agria y guacamole.",
              "zh-CN": "香脆玉米鸡肉长卷饼，配酸奶油和鳄梨酱。",
              "vi": "Bánh ngô cuộn giòn nhân gà, ăn kèm kem chua và sốt bơ.",
              "tl": "Malutong na nakarolyong corn tortillas na puno ng manok, inihain na may sour cream at guacamole."
            },
            "price": 15.49,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          }
        ]
      },
      {
        "id": "drinks-3",
        "name": {
          "en": "Drinks",
          "es": "Bebidas",
          "zh-CN": "饮料",
          "vi": "Đồ Uống",
          "tl": "Inumin"
        },
        "items": [
          {
            "id": "house-margarita-1",
            "name": {
              "en": "House Margarita",
              "es": "Margarita de la Casa",
              "zh-CN": "招牌玛格丽特",
              "vi": "Rượu Margarita Truyền Thống",
              "tl": "House Margarita"
            },
            "description": {
              "en": "Classic cocktail made with tequila, triple sec, and fresh lime juice.",
              "es": "Cóctel clásico hecho con tequila, triple sec y jugo de lima fresco.",
              "zh-CN": "由龙舌兰酒、橙酒和新鲜青柠汁制成的经典鸡尾酒。",
              "vi": "Cocktail cổ điển làm từ rượu tequila, triple sec và nước cốt chanh tươi.",
              "tl": "Klasikong cocktail na gawa sa tequila, triple sec, at sariwang katas ng dayap."
            },
            "price": 8.99,
            "dietaryTags": [
              "vegan",
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "top-shelf-margarita-2",
            "name": {
              "en": "Top Shelf Margarita",
              "es": "Margarita Top Shelf",
              "zh-CN": "高级玛格丽特",
              "vi": "Rượu Margarita Cao Cấp",
              "tl": "Top Shelf Margarita"
            },
            "description": {
              "en": "Made with 100% agave premium tequila and Cointreau.",
              "es": "Hecho con tequila premium 100% de agave y Cointreau.",
              "zh-CN": "采用100%龙舌兰特级龙舌兰酒和君度橙酒调制。",
              "vi": "Làm từ rượu tequila cao cấp 100% agave và Cointreau.",
              "tl": "Gawa sa 100% agave premium tequila at Cointreau."
            },
            "price": 12.99,
            "dietaryTags": [
              "vegan",
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "mexican-cerveza-3",
            "name": {
              "en": "Mexican Cerveza",
              "es": "Cerveza Mexicana",
              "zh-CN": "墨西哥啤酒",
              "vi": "Bia Mexico",
              "tl": "Mexican Cerveza"
            },
            "description": {
              "en": "Selection of imported Mexican beers including Corona, Modelo, and Dos Equis.",
              "es": "Selección de cervezas mexicanas importadas incluyendo Corona, Modelo y Dos Equis.",
              "zh-CN": "精选进口墨西哥啤酒，包括科罗娜、莫德洛和双X。",
              "vi": "Tuyển tập các loại bia nhập khẩu từ Mexico bao gồm Corona, Modelo và Dos Equis.",
              "tl": "Pagpipilian ng mga imported na Mexican beer kabilang ang Corona, Modelo, at Dos Equis."
            },
            "price": 5.99,
            "dietaryTags": [
              "vegan",
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "horchata-4",
            "name": {
              "en": "Horchata",
              "es": "Horchata",
              "zh-CN": "大米肉桂饮料",
              "vi": "Nước gạo quế Horchata",
              "tl": "Horchata"
            },
            "description": {
              "en": "Traditional sweet rice milk flavored with vanilla and cinnamon.",
              "es": "Bebida tradicional dulce de leche de arroz saborizada con vainilla y canela.",
              "zh-CN": "带有香草和肉桂风味的传统甜米浆。",
              "vi": "Thức uống sữa gạo ngọt truyền thống thơm hương vani và quế.",
              "tl": "Tradisyunal na matamis na gatas ng kanin na may lasa ng banilya at kanela."
            },
            "price": 3.99,
            "dietaryTags": [
              "vegetarian",
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "agua-fresca-5",
            "name": {
              "en": "Agua Fresca",
              "es": "Agua Fresca",
              "zh-CN": "鲜果水",
              "vi": "Nước Trái Cây Tươi",
              "tl": "Agua Fresca"
            },
            "description": {
              "en": "Refreshing daily flavored fruit water.",
              "es": "Refrescante agua de fruta saborizada del día.",
              "zh-CN": "每日特调清爽水果水。",
              "vi": "Nước trái cây tươi mát hương vị theo ngày.",
              "tl": "Naka-refresh na fruit water na may iba't ibang lasa araw-araw."
            },
            "price": 3.49,
            "dietaryTags": [
              "vegan",
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          }
        ]
      },
      {
        "id": "desserts-4",
        "name": {
          "en": "Desserts",
          "es": "Postres",
          "zh-CN": "甜点",
          "vi": "Món Tráng Miệng",
          "tl": "Mga Dessert"
        },
        "items": [
          {
            "id": "flan-1",
            "name": {
              "en": "Flan",
              "es": "Flan",
              "zh-CN": "焦糖布丁",
              "vi": "Bánh Flan",
              "tl": "Flan"
            },
            "description": {
              "en": "Traditional Mexican caramel custard baked to perfection.",
              "es": "Tradicional flan de caramelo mexicano horneado a la perfección.",
              "zh-CN": "烤至完美状态的传统墨西哥焦糖蛋奶冻。",
              "vi": "Bánh flan caramel truyền thống của Mexico nướng chín hoàn hảo.",
              "tl": "Tradisyunal na Mexican caramel custard na inihurno nang perpekto."
            },
            "price": 6.99,
            "dietaryTags": [
              "vegetarian",
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "churros-2",
            "name": {
              "en": "Churros",
              "es": "Churros",
              "zh-CN": "吉事果 / 西班牙油条",
              "vi": "Bánh Quẩy Chiên Churros",
              "tl": "Churros"
            },
            "description": {
              "en": "Crispy fried dough pastries dusted with cinnamon sugar, served with chocolate dip.",
              "es": "Pastelitos de masa frita crujientes espolvoreados con azúcar y canela, servidos con salsa de chocolate.",
              "zh-CN": "撒有肉桂糖的酥脆炸面团糕点，配巧克力沾酱。",
              "vi": "Bánh bột chiên giòn phủ đường quế, ăn kèm sốt chocolate.",
              "tl": "Malutong na piniritong pastry na may pulbos na cinnamon sugar, inihain na may chocolate dip."
            },
            "price": 7.49,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "tres-leches-cake-3",
            "name": {
              "en": "Tres Leches Cake",
              "es": "Pastel Tres Leches",
              "zh-CN": "三奶蛋糕",
              "vi": "Bánh Sữa Tres Leches",
              "tl": "Tres Leches Cake"
            },
            "description": {
              "en": "Sponge cake soaked in three sweet milks, topped with whipped cream.",
              "es": "Bizcocho empapado en tres leches dulces, cubierto con crema batida.",
              "zh-CN": "浸泡在三种甜牛奶中的海绵蛋糕，顶部覆有鲜奶油。",
              "vi": "Bánh bông lan ngâm trong ba loại sữa ngọt, phủ kem tươi.",
              "tl": "Sponge cake na ibinabad sa tatlong matamis na gatas, nilagyan ng whipped cream."
            },
            "price": 7.99,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "sopapillas-4",
            "name": {
              "en": "Sopapillas",
              "es": "Sopapillas",
              "zh-CN": "炸面团饼",
              "vi": "Bánh Phồng Chiên Sopapillas",
              "tl": "Sopapillas"
            },
            "description": {
              "en": "Puffed fried pastries dusted with powdered sugar and served with honey.",
              "es": "Pastelitos fritos inflados espolvoreados con azúcar glass y servidos con miel.",
              "zh-CN": "膨化油炸糕点，撒有糖粉并配以蜂蜜。",
              "vi": "Bánh phồng chiên phủ đường bột và ăn kèm mật ong.",
              "tl": "Mga piniritong pastry na may pulbos na asukal at inihain na may pulot."
            },
            "price": 6.49,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          }
        ]
      }
    ]
  },
  {
    "id": "shake-shack-houston",
    "name": "Shake Shack",
    "city": "Houston",
    "state": "TX",
    "neighborhood": "Rice Village",
    "zip": "77005",
    "address": "2502 University Blvd",
    "phone": "(713) 489-3221",
    "openingHours": {
      "mon": {
        "open": "10:30",
        "close": "23:00"
      },
      "tue": {
        "open": "10:30",
        "close": "23:00"
      },
      "wed": {
        "open": "10:30",
        "close": "23:00"
      },
      "thu": {
        "open": "10:30",
        "close": "23:00"
      },
      "fri": {
        "open": "10:30",
        "close": "00:00"
      },
      "sat": {
        "open": "10:30",
        "close": "00:00"
      },
      "sun": {
        "open": "10:30",
        "close": "23:00"
      }
    },
    "lastVerified": "2027-01-01",
    "sourceUrl": "https://shakeshack.com/",
    "isPlaceholder": false,
    "categories": [
      {
        "id": "burgers-1",
        "name": {
          "en": "Burgers",
          "es": "Hamburguesas",
          "zh-CN": "汉堡",
          "vi": "Bánh mì kẹp thịt",
          "tl": "Mga Burger"
        },
        "items": [
          {
            "id": "shackburger-1",
            "name": {
              "en": "ShackBurger",
              "es": "ShackBurger",
              "zh-CN": "招牌牛肉堡",
              "vi": "ShackBurger",
              "tl": "ShackBurger"
            },
            "description": {
              "en": "Cheeseburger with lettuce, tomato, and ShackSauce",
              "es": "Hamburguesa con queso, lechuga, tomate y salsa Shack",
              "zh-CN": "芝士汉堡配生菜、西红柿和招牌酱",
              "vi": "Bánh mì kẹp phô mai với xà lách, cà chua và sốt Shack",
              "tl": "Cheeseburger na may lettuce, kamatis, at ShackSauce"
            },
            "price": 8.59,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "smokeshack-2",
            "name": {
              "en": "SmokeShack",
              "es": "SmokeShack",
              "zh-CN": "烟熏培根堡",
              "vi": "SmokeShack",
              "tl": "SmokeShack"
            },
            "description": {
              "en": "Cheeseburger with all-natural smoked bacon, cherry pepper, and ShackSauce",
              "es": "Hamburguesa con queso, tocino ahumado natural, pimiento cereza y salsa Shack",
              "zh-CN": "芝士汉堡配天然烟熏培根、樱桃椒和招牌酱",
              "vi": "Bánh mì kẹp phô mai với thịt xông khói tự nhiên, ớt anh đào và sốt Shack",
              "tl": "Cheeseburger na may natural na smoked bacon, cherry pepper, at ShackSauce"
            },
            "price": 10.39,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "shroom-burger-3",
            "name": {
              "en": "Shroom Burger",
              "es": "Shroom Burger",
              "zh-CN": "烤菇堡",
              "vi": "Shroom Burger",
              "tl": "Shroom Burger"
            },
            "description": {
              "en": "Crisp-fried portobello mushroom filled with melted muenster and cheddar cheeses",
              "es": "Hongo portobello frito crujiente relleno de quesos muenster y cheddar fundidos",
              "zh-CN": "香脆波多贝罗大蘑菇，填满融化的明斯特芝士和切达芝士",
              "vi": "Nấm portobello chiên giòn nhân phô mai muenster và cheddar tan chảy",
              "tl": "Malutong na portobello mushroom na may tunaw na muenster at cheddar cheese"
            },
            "price": 9.49,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "hamburger-4",
            "name": {
              "en": "Hamburger",
              "es": "Hamburguesa",
              "zh-CN": "普通汉堡",
              "vi": "Bánh mì kẹp thịt bò",
              "tl": "Hamburger"
            },
            "description": {
              "en": "100% Angus beef burger",
              "es": "Hamburguesa de carne 100% Angus",
              "zh-CN": "100%安格斯牛肉汉堡",
              "vi": "Bánh mì kẹp thịt bò 100% Angus",
              "tl": "100% Angus beef burger"
            },
            "price": 7.59,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "double-shackburger-5",
            "name": {
              "en": "Double ShackBurger",
              "es": "Double ShackBurger",
              "zh-CN": "双层招牌牛肉堡",
              "vi": "Double ShackBurger",
              "tl": "Double ShackBurger"
            },
            "description": {
              "en": "Double cheeseburger with lettuce, tomato, and ShackSauce",
              "es": "Hamburguesa doble con queso, lechuga, tomate y salsa Shack",
              "zh-CN": "双层芝士汉堡配生菜、西红柿和招牌酱",
              "vi": "Bánh mì kẹp phô mai đôi với xà lách, cà chua và sốt Shack",
              "tl": "Double cheeseburger na may lettuce, kamatis, at ShackSauce"
            },
            "price": 11.29,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          }
        ]
      },
      {
        "id": "chicken-2",
        "name": {
          "en": "Chicken",
          "es": "Pollo",
          "zh-CN": "鸡肉",
          "vi": "Gà",
          "tl": "Manok"
        },
        "items": [
          {
            "id": "chicken-shack-1",
            "name": {
              "en": "Chicken Shack",
              "es": "Chicken Shack",
              "zh-CN": "招牌鸡肉堡",
              "vi": "Chicken Shack",
              "tl": "Chicken Shack"
            },
            "description": {
              "en": "Crispy chicken breast with lettuce, pickles, and buttermilk herb mayo",
              "es": "Pechuga de pollo crujiente con lechuga, pepinillos y mayonesa de hierbas y suero de leche",
              "zh-CN": "香脆鸡胸肉配生菜、酸黄瓜和脱脂乳草本蛋黄酱",
              "vi": "Ức gà giòn với xà lách, dưa chuột muối và sốt mayonnaise thảo mộc",
              "tl": "Malutong na dibdib ng manok na may lettuce, pickles, at buttermilk herb mayo"
            },
            "price": 9.19,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "chicken-bites-2",
            "name": {
              "en": "Chicken Bites",
              "es": "Bocados de pollo",
              "zh-CN": "鸡米花",
              "vi": "Gà viên",
              "tl": "Chicken Bites"
            },
            "description": {
              "en": "Crispy, white-meat chicken bites served with honey mustard or BBQ sauce",
              "es": "Bocados crujientes de pechuga de pollo servidos con mostaza dulce o salsa barbacoa",
              "zh-CN": "香脆白肉鸡块，配蜂蜜芥末酱或烧烤酱",
              "vi": "Gà viên thịt trắng giòn phục vụ kèm sốt mù tạt mật ong hoặc sốt BBQ",
              "tl": "Malutong na white-meat chicken bites na may kasamang honey mustard o BBQ sauce"
            },
            "price": 6.89,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "spicy-chicken-shack-3",
            "name": {
              "en": "Spicy Chicken Shack",
              "es": "Chicken Shack Picante",
              "zh-CN": "辣味招牌鸡肉堡",
              "vi": "Chicken Shack Cay",
              "tl": "Spicy Chicken Shack"
            },
            "description": {
              "en": "Crispy white-meat chicken breast glazed with a spicy pepper blend",
              "es": "Pechuga de pollo crujiente glaseada con una mezcla de pimienta picante",
              "zh-CN": "香脆白肉鸡胸肉裹上辣味胡椒混合酱汁",
              "vi": "Ức gà giòn phủ sốt hỗn hợp ớt cay",
              "tl": "Malutong na white-meat chicken breast na may maanghang na pepper blend"
            },
            "price": 9.69,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "spicy-chicken-bites-4",
            "name": {
              "en": "Spicy Chicken Bites",
              "es": "Bocados de pollo picantes",
              "zh-CN": "辣味鸡米花",
              "vi": "Gà viên cay",
              "tl": "Spicy Chicken Bites"
            },
            "description": {
              "en": "Crispy chicken bites served with a spicy glaze and dipping sauce",
              "es": "Bocados de pollo crujientes servidos con un glaseado picante y salsa",
              "zh-CN": "香脆鸡块配辣味糖衣和蘸酱",
              "vi": "Gà viên giòn phục vụ với sốt cay và sốt chấm",
              "tl": "Malutong na chicken bites na may maanghang na glaze at sawsawan"
            },
            "price": 7.39,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          }
        ]
      },
      {
        "id": "crinkle-cut-fries-3",
        "name": {
          "en": "Crinkle Cut Fries",
          "es": "Papas fritas onduladas",
          "zh-CN": "波浪纹薯条",
          "vi": "Khoai tây chiên gợn sóng",
          "tl": "Crinkle Cut Fries"
        },
        "items": [
          {
            "id": "fries-1",
            "name": {
              "en": "Fries",
              "es": "Papas fritas",
              "zh-CN": "薯条",
              "vi": "Khoai tây chiên",
              "tl": "Fries"
            },
            "description": {
              "en": "Crispy crinkle cut potatoes",
              "es": "Papas fritas crujientes onduladas",
              "zh-CN": "香脆波浪纹薯条",
              "vi": "Khoai tây chiên gợn sóng giòn",
              "tl": "Malutong na crinkle cut potatoes"
            },
            "price": 4.39,
            "dietaryTags": [
              "vegetarian",
              "vegan"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "cheese-fries-2",
            "name": {
              "en": "Cheese Fries",
              "es": "Papas fritas con queso",
              "zh-CN": "芝士薯条",
              "vi": "Khoai tây chiên sốt phô mai",
              "tl": "Cheese Fries"
            },
            "description": {
              "en": "Crinkle cut fries topped with a blend of cheddar and american cheese sauce",
              "es": "Papas fritas onduladas cubiertas con una mezcla de salsa de queso cheddar y americano",
              "zh-CN": "波浪纹薯条浇上切达和美式芝士酱混合汁",
              "vi": "Khoai tây chiên gợn sóng phủ hỗn hợp sốt phô mai cheddar và mỹ",
              "tl": "Crinkle cut fries na may halo-halong cheddar at american cheese sauce"
            },
            "price": 5.69,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "bacon-cheese-fries-3",
            "name": {
              "en": "Bacon Cheese Fries",
              "es": "Papas fritas con queso y tocino",
              "zh-CN": "培根芝士薯条",
              "vi": "Khoai tây chiên phô mai thịt xông khói",
              "tl": "Bacon Cheese Fries"
            },
            "description": {
              "en": "Fries topped with cheese sauce and smoked bacon",
              "es": "Papas fritas cubiertas con salsa de queso y tocino ahumado",
              "zh-CN": "薯条浇上芝士酱和烟熏培根",
              "vi": "Khoai tây chiên phủ sốt phô mai và thịt xông khói",
              "tl": "Fries na may cheese sauce at smoked bacon"
            },
            "price": 6.79,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          }
        ]
      },
      {
        "id": "shakes-frozen-custard-4",
        "name": {
          "en": "Shakes & Frozen Custard",
          "es": "Batidos y helados artesanales",
          "zh-CN": "奶昔与冰淇淋",
          "vi": "Sữa lắc & Kem trứng",
          "tl": "Shakes & Frozen Custard"
        },
        "items": [
          {
            "id": "vanilla-shake-1",
            "name": {
              "en": "Vanilla Shake",
              "es": "Batido de vainilla",
              "zh-CN": "香草奶昔",
              "vi": "Sữa lắc vị vani",
              "tl": "Vanilla Shake"
            },
            "description": {
              "en": "Hand-spun vanilla frozen custard shake",
              "es": "Batido artesanal de crema helada de vainilla",
              "zh-CN": "手工制作香草冷冻蛋奶奶昔",
              "vi": "Sữa lắc kem trứng vị vani làm thủ công",
              "tl": "Hand-spun vanilla frozen custard shake"
            },
            "price": 6.89,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "chocolate-shake-2",
            "name": {
              "en": "Chocolate Shake",
              "es": "Batido de chocolate",
              "zh-CN": "巧克力奶昔",
              "vi": "Sữa lắc vị sô-cô-la",
              "tl": "Chocolate Shake"
            },
            "description": {
              "en": "Hand-spun chocolate frozen custard shake",
              "es": "Batido artesanal de crema helada de chocolate",
              "zh-CN": "手工制作巧克力冷冻蛋奶奶昔",
              "vi": "Sữa lắc kem trứng vị sô-cô-la làm thủ công",
              "tl": "Hand-spun chocolate frozen custard shake"
            },
            "price": 6.89,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "strawberry-shake-3",
            "name": {
              "en": "Strawberry Shake",
              "es": "Batido de fresa",
              "zh-CN": "草莓奶昔",
              "vi": "Sữa lắc vị dâu",
              "tl": "Strawberry Shake"
            },
            "description": {
              "en": "Hand-spun strawberry frozen custard shake",
              "es": "Batido artesanal de crema helada de fresa",
              "zh-CN": "手工制作草莓冷冻蛋奶奶昔",
              "vi": "Sữa lắc kem trứng vị dâu làm thủ công",
              "tl": "Hand-spun strawberry frozen custard shake"
            },
            "price": 6.89,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "cookies-and-cream-shake-4",
            "name": {
              "en": "Cookies and Cream Shake",
              "es": "Batido de galletas y crema",
              "zh-CN": "曲奇奶油奶昔",
              "vi": "Sữa lắc bánh quy kem",
              "tl": "Cookies and Cream Shake"
            },
            "description": {
              "en": "Hand-spun cookies and cream frozen custard shake",
              "es": "Batido artesanal de crema helada con galletas y crema",
              "zh-CN": "手工制作曲奇奶油冷冻蛋奶奶昔",
              "vi": "Sữa lắc kem trứng bánh quy kem làm thủ công",
              "tl": "Hand-spun cookies and cream frozen custard shake"
            },
            "price": 7.39,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          }
        ]
      },
      {
        "id": "drinks-5",
        "name": {
          "en": "Drinks",
          "es": "Bebidas",
          "zh-CN": "饮料",
          "vi": "Đồ uống",
          "tl": "Inumin"
        },
        "items": [
          {
            "id": "shack-made-lemonade-1",
            "name": {
              "en": "Shack-made Lemonade",
              "es": "Limonada de la casa",
              "zh-CN": "招牌自制柠檬水",
              "vi": "Nước chanh nhà làm",
              "tl": "Shack-made Lemonade"
            },
            "description": {
              "en": "Hand-crafted daily with real lemons and cane sugar",
              "es": "Elaborada a mano diariamente con limones reales y azúcar de caña",
              "zh-CN": "每日用新鲜柠檬和蔗糖手工制作",
              "vi": "Pha chế thủ công hàng ngày với chanh tươi và đường mía",
              "tl": "Hand-crafted araw-araw na may totoong lemon at cane sugar"
            },
            "price": 4.59,
            "dietaryTags": [
              "vegetarian",
              "vegan",
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "fifty-fifty-2",
            "name": {
              "en": "Fifty/Fifty",
              "es": "Cincuenta/Cincuenta",
              "zh-CN": "一半柠檬水一半冰茶",
              "vi": "Nước chanh trà đá",
              "tl": "Fifty/Fifty"
            },
            "description": {
              "en": "Half Shack-made lemonade and half organic iced tea",
              "es": "Mitad limonada de la casa y mitad té helado orgánico",
              "zh-CN": "一半招牌柠檬水配一半有机冰茶",
              "vi": "Một nửa nước chanh nhà làm và một nửa trà đá hữu cơ",
              "tl": "Kalahating Shack-made lemonade at kalahating organic iced tea"
            },
            "price": 4.59,
            "dietaryTags": [
              "vegetarian",
              "vegan",
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "organic-brewed-iced-tea-3",
            "name": {
              "en": "Organic Brewed Iced Tea",
              "es": "Té helado orgánico",
              "zh-CN": "有机冰红茶",
              "vi": "Trà đá hữu cơ",
              "tl": "Organic Brewed Iced Tea"
            },
            "description": {
              "en": "Freshly brewed organic iced tea",
              "es": "Té helado orgánico recién infusionado",
              "zh-CN": "鲜泡有机冰茶",
              "vi": "Trà đá hữu cơ mới pha",
              "tl": "Freshly brewed organic iced tea"
            },
            "price": 4.29,
            "dietaryTags": [
              "vegetarian",
              "vegan",
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "abita-root-beer-4",
            "name": {
              "en": "Abita Root Beer",
              "es": "Cerveza de raíz Abita",
              "zh-CN": "阿比塔乐啤露",
              "vi": "Bia rễ cây Abita",
              "tl": "Abita Root Beer"
            },
            "description": {
              "en": "Draft root beer",
              "es": "Cerveza de raíz de barril",
              "zh-CN": "生根汁汽水",
              "vi": "Bia rễ cây tươi",
              "tl": "Draft root beer"
            },
            "price": 4.69,
            "dietaryTags": [
              "vegetarian",
              "vegan",
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          }
        ]
      }
    ]
  },
  {
    "id": "hungry-s-houston",
    "name": "Hungry's",
    "city": "Houston",
    "state": "TX",
    "neighborhood": "Rice Village",
    "zip": "77005",
    "address": "2356 Rice Blvd",
    "phone": "(713) 523-8652",
    "openingHours": {
      "mon": {
        "open": "11:00",
        "close": "21:00"
      },
      "tue": {
        "open": "11:00",
        "close": "21:00"
      },
      "wed": {
        "open": "11:00",
        "close": "21:00"
      },
      "thu": {
        "open": "11:00",
        "close": "21:00"
      },
      "fri": {
        "open": "11:00",
        "close": "22:00"
      },
      "sat": {
        "open": "10:00",
        "close": "22:00"
      },
      "sun": {
        "open": "10:00",
        "close": "21:00"
      }
    },
    "lastVerified": "2027-01-01",
    "sourceUrl": "https://www.hungryscafe.com/",
    "isPlaceholder": false,
    "categories": [
      {
        "id": "appetizers-1",
        "name": {
          "en": "Appetizers",
          "es": "Entradas",
          "zh-CN": "开胃菜",
          "vi": "Khai vị",
          "tl": "Pampagana"
        },
        "items": [
          {
            "id": "hummus-trio-1",
            "name": {
              "en": "Hummus Trio",
              "es": "Trío de hummus",
              "zh-CN": "三色鹰嘴豆泥",
              "vi": "Bộ ba đậu gà nghiền",
              "tl": "Trio ng Hummus"
            },
            "description": {
              "en": "Traditional, roasted red pepper, and avocado hummus served with warm pita.",
              "es": "Hummus tradicional, de pimiento rojo asado y de aguacate servido con pan pita tibio.",
              "zh-CN": "传统、烤红椒和牛油果鹰嘴豆泥，配温热皮塔饼。",
              "vi": "Đậu gà nghiền truyền thống, ớt chuông đỏ nướng và bơ phục vụ kèm bánh mì pita ấm.",
              "tl": "Tradisyonal, inihaw na pulang sisa, at avocado hummus na isinilbi na may mainit na pita."
            },
            "price": 13.5,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "spanakopita-2",
            "name": {
              "en": "Spanakopita",
              "es": "Spanakopita",
              "zh-CN": "希腊菠菜酥",
              "vi": "Bánh phô mai rau chân vịt Hy Lạp",
              "tl": "Spanakopita"
            },
            "description": {
              "en": "Feta cheese, spinach, and herbs wrapped in flaky phyllo dough.",
              "es": "Queso feta, espinacas y hierbas envueltas en masa hojaldrada filo.",
              "zh-CN": "羊乳酪、菠菜和香草包裹在酥脆的费洛面团中。",
              "vi": "Phô mai feta, rau chân vịt và các loại thảo mộc gói trong lớp bột ngàn lớp giòn.",
              "tl": "Feta keso, spinach, at mga halamang gamot na nakabalot sa malutong na phyllo dough."
            },
            "price": 11.5,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "greek-lemon-chicken-soup-3",
            "name": {
              "en": "Greek Lemon Chicken Soup",
              "es": "Sopa griega de pollo al limón",
              "zh-CN": "希腊柠檬鸡汤",
              "vi": "Súp gà chanh kiểu Hy Lạp",
              "tl": "Greek Lemon Chicken Soup"
            },
            "description": {
              "en": "Traditional broth with tender chicken, rice, lemon, and herbs.",
              "es": "Caldo tradicional con pollo tierno, arroz, limón y hierbas.",
              "zh-CN": "传统高汤配嫩鸡肉、米饭、柠檬和香草。",
              "vi": "Nước dùng truyền thống với thịt gà mềm, cơm, chanh và thảo mộc.",
              "tl": "Tradisyonal na sabaw na may malambot na manok, kanin, lemon, at mga halamang gamot."
            },
            "price": 7.5,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "crispy-brussels-sprouts-4",
            "name": {
              "en": "Crispy Brussels Sprouts",
              "es": "Coles de Bruselas crujientes",
              "zh-CN": "香脆球芽甘蓝",
              "vi": "Bắp cải Brussels giòn",
              "tl": "Malutong na Brussels Sprouts"
            },
            "description": {
              "en": "Tossed with balsamic glaze, parmesan cheese, and bacon.",
              "es": "Mezcladas con glaseado balsámico, queso parmesano y tocino.",
              "zh-CN": "拌入香醋釉、帕玛森干酪和培根。",
              "vi": "Trộn với sốt balsamic, phô mai parmesan và thịt xông khói.",
              "tl": "Hinaluan ng balsamic glaze, parmesan cheese, at bacon."
            },
            "price": 12,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "avocado-fries-5",
            "name": {
              "en": "Avocado Fries",
              "es": "Patatas fritas de aguacate",
              "zh-CN": "牛油果条",
              "vi": "Khoai tây chiên bơ",
              "tl": "Avocado Fries"
            },
            "description": {
              "en": "Panko-crusted avocado slices served with chipotle ranch.",
              "es": "Rodajas de aguacate empanadas en panko servidas con aderezo chipotle ranch.",
              "zh-CN": "日式面包糠裹牛油果片，配墨西哥风味牧场酱。",
              "vi": "Bơ tẩm bột chiên xù phục vụ kèm sốt chipotle ranch.",
              "tl": "Panko-crusted avocado hiwa na isinilbi na may chipotle ranch."
            },
            "price": 12.5,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          }
        ]
      },
      {
        "id": "entrees-2",
        "name": {
          "en": "Entrees",
          "es": "Platos principales",
          "zh-CN": "主菜",
          "vi": "Món chính",
          "tl": "Pangunahing ulam"
        },
        "items": [
          {
            "id": "global-bowl-1",
            "name": {
              "en": "Global Bowl",
              "es": "Tazón Global",
              "zh-CN": "环球碗",
              "vi": "Tô Global",
              "tl": "Global Bowl"
            },
            "description": {
              "en": "Ancient grains, sweet potato, avocado, kale, broccoli, and ginger miso dressing.",
              "es": "Granos ancestrales, camote, aguacate, col rizada, brócoli y aderezo de miso y jengibre.",
              "zh-CN": "远古谷物、红薯、牛油果、羽衣甘蓝、西兰花和姜味味噌酱。",
              "vi": "Ngũ cốc cổ, khoai lang, bơ, cải xoăn, bông cải xanh và sốt gừng miso.",
              "tl": "Mga sinaunang butil, kamote, avocado, kale, broccoli, at ginger miso dressing."
            },
            "price": 16,
            "dietaryTags": [
              "vegan",
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "grilled-salmon-2",
            "name": {
              "en": "Grilled Salmon",
              "es": "Salmón a la parrilla",
              "zh-CN": "烤三文鱼",
              "vi": "Cá hồi nướng",
              "tl": "Inihaw na Salmon"
            },
            "description": {
              "en": "Fresh Atlantic salmon served with lemon herb quinoa and seasonal vegetables.",
              "es": "Salmón fresco del Atlántico servido con quinua al limón y hierbas y verduras de temporada.",
              "zh-CN": "新鲜大西洋三文鱼，配柠檬香草藜麦和时令蔬菜。",
              "vi": "Cá hồi Đại Tây Dương tươi phục vụ kèm diêm mạch chanh thảo mộc và rau theo mùa.",
              "tl": "Sariwang Atlantic salmon na isinilbi na may lemon herb quinoa at mga gulay sa panahon."
            },
            "price": 24.5,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "chicken-souvlaki-3",
            "name": {
              "en": "Chicken Souvlaki",
              "es": "Souvlaki de pollo",
              "zh-CN": "鸡肉串",
              "vi": "Thịt gà xiên nướng Souvlaki",
              "tl": "Chicken Souvlaki"
            },
            "description": {
              "en": "Marinated chicken skewers with greek salad, hummus, rice, and pita bread.",
              "es": "Brochetas de pollo marinadas con ensalada griega, hummus, arroz y pan pita.",
              "zh-CN": "腌制鸡肉串，配希腊沙拉、鹰嘴豆泥、米饭和皮塔饼。",
              "vi": "Xiên gà ướp nướng kèm salad Hy Lạp, đậu gà nghiền, cơm và bánh mì pita.",
              "tl": "Marinated na manok na may greek salad, hummus, kanin, at pita bread."
            },
            "price": 19,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "short-rib-stroganoff-4",
            "name": {
              "en": "Short Rib Stroganoff",
              "es": "Stroganoff de costilla corta",
              "zh-CN": "短肋牛肉酸奶面",
              "vi": "Mì sườn bò sốt nấm Stroganoff",
              "tl": "Short Rib Stroganoff"
            },
            "description": {
              "en": "Braised beef short rib, wild mushrooms, pappardelle pasta, and sour cream sauce.",
              "es": "Costilla corta de res estofada, champiñones silvestres, pasta pappardelle y salsa de crema agria.",
              "zh-CN": "红烧牛短肋、野生菌、帕帕代尔宽面和酸奶油酱。",
              "vi": "Sườn bò hầm, nấm rừng, mì pappardelle và sốt kem chua.",
              "tl": "Braised beef short rib, wild mushrooms, pappardelle pasta, at sour cream sauce."
            },
            "price": 23,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "mediterranean-burger-5",
            "name": {
              "en": "Mediterranean Burger",
              "es": "Hamburguesa mediterránea",
              "zh-CN": "地中海汉堡",
              "vi": "Burger Địa Trung Hải",
              "tl": "Mediterranean Burger"
            },
            "description": {
              "en": "Grass-fed beef, feta cheese, tzatziki, tomato, and arugula on a brioche bun.",
              "es": "Res alimentada con pasto, queso feta, tzatziki, tomate y rúcula en pan brioche.",
              "zh-CN": "草饲牛肉、羊乳酪、扎齐基酱、番茄和芝麻菜，配布里欧修面包。",
              "vi": "Thịt bò cỏ, phô mai feta, sốt tzatziki, cà chua và rau arugula trên bánh brioche.",
              "tl": "Grass-fed na baka, feta cheese, tzatziki, kamatis, at arugula sa brioche bun."
            },
            "price": 17.5,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "shrimp-grits-6",
            "name": {
              "en": "Shrimp & Grits",
              "es": "Camarones con polenta",
              "zh-CN": "虾仁玉米粥",
              "vi": "Tôm và cháo ngô",
              "tl": "Shrimp & Grits"
            },
            "description": {
              "en": "Sautéed shrimp, chorizo, cheesy stone-ground grits, and cajun cream sauce.",
              "es": "Camarones salteados, chorizo, polenta cremosa de grano de piedra y salsa de crema cajún.",
              "zh-CN": "炒虾、西班牙辣香肠、奶酪石磨玉米粥和卡真奶油酱。",
              "vi": "Tôm xào, xúc xích chorizo, cháo ngô phô mai và sốt kem cajun.",
              "tl": "Sautéed shrimp, chorizo, cheesy stone-ground grits, at cajun cream sauce."
            },
            "price": 21,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "turkey-burger-7",
            "name": {
              "en": "Turkey Burger",
              "es": "Hamburguesa de pavo",
              "zh-CN": "火鸡汉堡",
              "vi": "Burger gà tây",
              "tl": "Turkey Burger"
            },
            "description": {
              "en": "Lean ground turkey patty with avocado, lettuce, tomato, and chipotle mayo.",
              "es": "Carne magra de pavo molida con aguacate, lechuga, tomate y mayonesa al chipotle.",
              "zh-CN": "瘦火鸡肉饼配牛油果、生菜、番茄和墨西哥辣椒蛋黄酱。",
              "vi": "Thịt gà tây xay nạc với bơ, xà lách, cà chua và sốt mayo chipotle.",
              "tl": "Lean ground turkey patty na may avocado, lettuce, kamatis, at chipotle mayo."
            },
            "price": 16.5,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "original-greek-salad-8",
            "name": {
              "en": "Original Greek Salad",
              "es": "Ensalada griega original",
              "zh-CN": "正宗希腊沙拉",
              "vi": "Salad Hy Lạp nguyên bản",
              "tl": "Original Greek Salad"
            },
            "description": {
              "en": "Romaine, tomatoes, cucumbers, feta, Kalamata olives, onions, and greek vinaigrette.",
              "es": "Lechuga romana, tomates, pepinos, feta, aceitunas Kalamata, cebollas y vinagreta griega.",
              "zh-CN": "长叶莴苣、番茄、黄瓜、羊乳酪、卡拉马塔橄榄、洋葱和希腊油醋汁。",
              "vi": "Xà lách romaine, cà chua, dưa chuột, phô mai feta, ô liu Kalamata, hành tây và sốt dầu giấm Hy Lạp.",
              "tl": "Romaine, kamatis, pipino, feta, Kalamata olives, sibuyas, at greek vinaigrette."
            },
            "price": 14,
            "dietaryTags": [
              "vegetarian",
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "margherita-pizza-9",
            "name": {
              "en": "Margherita Pizza",
              "es": "Pizza Margherita",
              "zh-CN": "玛格丽特披萨",
              "vi": "Pizza Margherita",
              "tl": "Margherita Pizza"
            },
            "description": {
              "en": "Fresh mozzarella, San Marzano tomato sauce, and fresh basil.",
              "es": "Mozzarella fresca, salsa de tomate San Marzano y albahaca fresca.",
              "zh-CN": "新鲜马苏里拉奶酪、圣马扎诺番茄酱和新鲜罗勒。",
              "vi": "Phô mai mozzarella tươi, sốt cà chua San Marzano và húng quế tươi.",
              "tl": "Sariwang mozzarella, San Marzano tomato sauce, at sariwang basil."
            },
            "price": 15.5,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "pesto-chicken-pasta-10",
            "name": {
              "en": "Pesto Chicken Pasta",
              "es": "Pasta con pollo al pesto",
              "zh-CN": "青酱鸡肉面",
              "vi": "Mì gà sốt húng quế Pesto",
              "tl": "Pesto Chicken Pasta"
            },
            "description": {
              "en": "Grilled chicken, penne pasta, house-made basil pesto, and parmesan cheese.",
              "es": "Pollo a la parrilla, pasta penne, pesto de albahaca casero y queso parmesano.",
              "zh-CN": "烤鸡肉、笔管面、自制罗勒青酱和帕玛森干酪。",
              "vi": "Gà nướng, mì penne, sốt pesto húng quế nhà làm và phô mai parmesan.",
              "tl": "Inihaw na manok, penne pasta, house-made basil pesto, at parmesan cheese."
            },
            "price": 18.5,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          }
        ]
      },
      {
        "id": "drinks-3",
        "name": {
          "en": "Drinks",
          "es": "Bebidas",
          "zh-CN": "饮料",
          "vi": "Đồ uống",
          "tl": "Inumin"
        },
        "items": [
          {
            "id": "fresh-lemonade-1",
            "name": {
              "en": "Fresh Lemonade",
              "es": "Limonada fresca",
              "zh-CN": "鲜榨柠檬水",
              "vi": "Nước chanh tươi",
              "tl": "Sariwang Lemonade"
            },
            "description": {
              "en": "House-made with fresh squeezed lemons and pure cane sugar.",
              "es": "Hecho en casa con limones recién exprimidos y azúcar de caña pura.",
              "zh-CN": "自制，采用鲜榨柠檬和纯甘蔗糖。",
              "vi": "Pha chế nhà làm với chanh ép tươi và đường mía nguyên chất.",
              "tl": "House-made na may sariwang piniga na lemon at purong cane sugar."
            },
            "price": 4,
            "dietaryTags": [
              "vegan",
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "iced-green-tea-2",
            "name": {
              "en": "Iced Green Tea",
              "es": "Té verde helado",
              "zh-CN": "冰绿茶",
              "vi": "Trà xanh đá",
              "tl": "Iced Green Tea"
            },
            "description": {
              "en": "Refreshing brewed green tea served over ice.",
              "es": "Refrescante té verde infusionado servido con hielo.",
              "zh-CN": "清爽的现煮绿茶，加冰块。",
              "vi": "Trà xanh ủ tươi mát lạnh phục vụ với đá.",
              "tl": "Naka-refresh na brewed green tea na isinilbi na may yelo."
            },
            "price": 3.5,
            "dietaryTags": [
              "vegan",
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "fresh-orange-juice-3",
            "name": {
              "en": "Fresh Orange Juice",
              "es": "Jugo de naranja fresco",
              "zh-CN": "鲜榨橙汁",
              "vi": "Nước cam tươi",
              "tl": "Sariwang Orange Juice"
            },
            "description": {
              "en": "100% freshly squeezed oranges.",
              "es": "Naranjas 100% recién exprimidas.",
              "zh-CN": "100%鲜榨橙汁。",
              "vi": "100% cam tươi vắt.",
              "tl": "100% sariwang piniga na orange."
            },
            "price": 5,
            "dietaryTags": [
              "vegan",
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "topo-chico-4",
            "name": {
              "en": "Topo Chico",
              "es": "Topo Chico",
              "zh-CN": "拓培奇科矿泉水",
              "vi": "Nước khoáng Topo Chico",
              "tl": "Topo Chico"
            },
            "description": {
              "en": "Mexican sparkling mineral water.",
              "es": "Agua mineral con gas mexicana.",
              "zh-CN": "墨西哥气泡矿泉水。",
              "vi": "Nước khoáng có ga Mexico.",
              "tl": "Mexican sparkling mineral water."
            },
            "price": 3.75,
            "dietaryTags": [
              "vegan",
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "cold-brew-coffee-5",
            "name": {
              "en": "Cold Brew Coffee",
              "es": "Café cold brew",
              "zh-CN": "冷萃咖啡",
              "vi": "Cà phê cold brew",
              "tl": "Cold Brew Coffee"
            },
            "description": {
              "en": "Slow-steeped smooth and bold cold brew coffee.",
              "es": "Café cold brew suave y fuerte de infusión lenta.",
              "zh-CN": "慢速浸泡的顺滑浓郁冷萃咖啡。",
              "vi": "Cà phê cold brew ủ chậm đậm đà và mượt mà.",
              "tl": "Slow-steeped malambot at matapang na cold brew coffee."
            },
            "price": 4.5,
            "dietaryTags": [
              "vegan",
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          }
        ]
      },
      {
        "id": "desserts-4",
        "name": {
          "en": "Desserts",
          "es": "Postres",
          "zh-CN": "甜点",
          "vi": "Tráng miệng",
          "tl": "Mga Dessert"
        },
        "items": [
          {
            "id": "baklava-1",
            "name": {
              "en": "Baklava",
              "es": "Baklava",
              "zh-CN": "果仁蜜饼",
              "vi": "Bánh Baklava",
              "tl": "Baklava"
            },
            "description": {
              "en": "Traditional layered pastry with walnuts, pistachios, and honey syrup.",
              "es": "Pastel tradicional en capas con nueces, pistachos y almíbar de miel.",
              "zh-CN": "传统层酥点心，配核桃、开心果和蜂蜜糖浆。",
              "vi": "Bánh ngọt truyền thống nhiều lớp với quả óc chó, hạt dẻ cười và si-rô mật ong.",
              "tl": "Tradisyonal na layered pastry na may walnuts, pistachios, at honey syrup."
            },
            "price": 7,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "chocolate-cake-2",
            "name": {
              "en": "Chocolate Cake",
              "es": "Pastel de chocolate",
              "zh-CN": "巧克力蛋糕",
              "vi": "Bánh sô-cô-la",
              "tl": "Chocolate Cake"
            },
            "description": {
              "en": "Rich layered chocolate cake with dark chocolate fudge frosting.",
              "es": "Pastel de chocolate rico en capas con glaseado de dulce de chocolate oscuro.",
              "zh-CN": "浓郁的层叠巧克力蛋糕配黑巧克力软糖霜。",
              "vi": "Bánh sô-cô-la nhiều lớp đậm đà với lớp kem sô-cô-la đen.",
              "tl": "Mayamang layered chocolate cake na may dark chocolate fudge frosting."
            },
            "price": 8.5,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "key-lime-pie-3",
            "name": {
              "en": "Key Lime Pie",
              "es": "Pay de limón Key",
              "zh-CN": "青柠派",
              "vi": "Bánh chanh Key Lime",
              "tl": "Key Lime Pie"
            },
            "description": {
              "en": "Tart and sweet lime filling in a graham cracker crust with whipped cream.",
              "es": "Relleno de limón agrio y dulce en una costra de galleta graham con crema batida.",
              "zh-CN": "酸甜青柠馅，搭配全麦饼干底和鲜奶油。",
              "vi": "Nhân chanh chua ngọt trong lớp vỏ bánh quy graham kèm kem tươi.",
              "tl": "Maasim at matamis na lime filling sa graham cracker crust na may whipped cream."
            },
            "price": 7.5,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "tiramisu-4",
            "name": {
              "en": "Tiramisu",
              "es": "Tiramisú",
              "zh-CN": "提拉米苏",
              "vi": "Bánh Tiramisu",
              "tl": "Tiramisu"
            },
            "description": {
              "en": "Classic Italian dessert with espresso-soaked ladyfingers and mascarpone cream.",
              "es": "Postre clásico italiano con bizcochos empapados en espresso y crema de mascarpone.",
              "zh-CN": "经典意大利甜点，含浓缩咖啡浸润的手指饼干和马斯卡彭奶酪奶油。",
              "vi": "Món tráng miệng Ý cổ điển với bánh ladyfinger ngâm espresso và kem mascarpone.",
              "tl": "Klasikong Italian dessert na may espresso-soaked ladyfingers at mascarpone cream."
            },
            "price": 8,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "cheesecake-5",
            "name": {
              "en": "Cheesecake",
              "es": "Pay de queso",
              "zh-CN": "芝士蛋糕",
              "vi": "Bánh phô mai",
              "tl": "Cheesecake"
            },
            "description": {
              "en": "New York style creamy cheesecake served with fresh berry compote.",
              "es": "Pay de queso cremoso estilo Nueva York servido con compota de frutos rojos frescos.",
              "zh-CN": "纽约风味细腻芝士蛋糕，配新鲜浆果酱。",
              "vi": "Bánh phô mai béo ngậy kiểu New York phục vụ kèm mứt quả mọng tươi.",
              "tl": "New York style creamy cheesecake na may sariwang berry compote."
            },
            "price": 8,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          }
        ]
      }
    ]
  },
  {
    "id": "salata-houston",
    "name": "Salata",
    "city": "Houston",
    "state": "TX",
    "neighborhood": "Rice Village",
    "zip": "77005",
    "address": "2519 University Blvd",
    "phone": "(713) 529-5400",
    "openingHours": {
      "mon": {
        "open": "10:30",
        "close": "21:00"
      },
      "tue": {
        "open": "10:30",
        "close": "21:00"
      },
      "wed": {
        "open": "10:30",
        "close": "21:00"
      },
      "thu": {
        "open": "10:30",
        "close": "21:00"
      },
      "fri": {
        "open": "10:30",
        "close": "21:00"
      },
      "sat": {
        "open": "10:30",
        "close": "21:00"
      },
      "sun": {
        "open": "10:30",
        "close": "21:00"
      }
    },
    "lastVerified": "2027-01-01",
    "sourceUrl": "https://www.salata.com",
    "isPlaceholder": false,
    "categories": [
      {
        "id": "salads-wraps-1",
        "name": {
          "en": "Salads & Wraps",
          "es": "Ensaladas y Wraps",
          "zh-CN": "沙拉与卷饼",
          "vi": "Salad & Cuộn",
          "tl": "Mga Salad at Wrap"
        },
        "items": [
          {
            "id": "standard-salad-1",
            "name": {
              "en": "Standard Salad",
              "es": "Ensalada Estándar",
              "zh-CN": "标准沙拉",
              "vi": "Salad Tiêu Chuẩn",
              "tl": "Karaniwang Salad"
            },
            "description": {
              "en": "Create your own custom salad with unlimited toppings and one protein.",
              "es": "Crea tu propia ensalada personalizada con ingredientes ilimitados y una proteína.",
              "zh-CN": "制作您专属的定制沙拉，配有无限量配料和一份蛋白质。",
              "vi": "Tự làm salad theo ý thích với các loại topping không giới hạn và một loại đạm.",
              "tl": "Lumikha ng iyong sariling custom na salad na may walang limitasyong mga topping at isang protina."
            },
            "price": 10.99,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "large-salad-2",
            "name": {
              "en": "Large Salad",
              "es": "Ensalada Grande",
              "zh-CN": "大份沙拉",
              "vi": "Salad Lớn",
              "tl": "Malaking Salad"
            },
            "description": {
              "en": "A larger portion of our custom salad with unlimited toppings and choice of protein.",
              "es": "Una porción más grande de nuestra ensalada personalizada con ingredientes ilimitados y opción de proteína.",
              "zh-CN": "更大份量的定制沙拉，配有无限量配料和自选蛋白质。",
              "vi": "Phần lớn hơn của món salad tùy chỉnh với topping không giới hạn và lựa chọn đạm.",
              "tl": "Mas malaking bahagi ng aming custom na salad na may walang limitasyong mga topping at pagpipilian ng protina."
            },
            "price": 13.49,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "standard-wrap-3",
            "name": {
              "en": "Standard Wrap",
              "es": "Wrap Estándar",
              "zh-CN": "标准卷饼",
              "vi": "Cuộn Tiêu Chuẩn",
              "tl": "Karaniwang Wrap"
            },
            "description": {
              "en": "Your choice of greens, toppings, and protein wrapped in a fresh tortilla.",
              "es": "Tu elección de verduras, ingredientes y proteína envueltos en una tortilla fresca.",
              "zh-CN": "您选择的蔬菜、配料和蛋白质包裹在新鲜的薄饼中。",
              "vi": "Lựa chọn rau xanh, topping và đạm được cuộn trong bánh mì tortilla tươi.",
              "tl": "Ang iyong pinili ng mga gulay, topping, at protina na nakabalot sa isang sariwang tortilla."
            },
            "price": 10.99,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "large-wrap-4",
            "name": {
              "en": "Large Wrap",
              "es": "Wrap Grande",
              "zh-CN": "大份卷饼",
              "vi": "Cuộn Lớn",
              "tl": "Malaking Wrap"
            },
            "description": {
              "en": "A bigger tortilla loaded with your favorite greens, toppings, and protein.",
              "es": "Una tortilla más grande cargada con tus verduras, ingredientes y proteína favoritos.",
              "zh-CN": "更大一张的薄饼，装满您最喜欢的蔬菜、配料和蛋白质。",
              "vi": "Một chiếc bánh tortilla lớn hơn được nhồi đầy rau xanh, topping và đạm yêu thích của bạn.",
              "tl": "Isang mas malaking tortilla na puno ng iyong mga paboritong gulay, topping, at protina."
            },
            "price": 13.49,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          }
        ]
      },
      {
        "id": "proteins-2",
        "name": {
          "en": "Proteins",
          "es": "Proteínas",
          "zh-CN": "蛋白质",
          "vi": "Chất Đạm",
          "tl": "Mga Protina"
        },
        "items": [
          {
            "id": "organic-chicken-1",
            "name": {
              "en": "Organic Chicken",
              "es": "Pollo Orgánico",
              "zh-CN": "有机鸡肉",
              "vi": "Gà Hữu Cơ",
              "tl": "Organikong Manok"
            },
            "description": {
              "en": "Tender, grilled organic chicken breast.",
              "es": "Pechuga de pollo orgánica tierna y a la parrilla.",
              "zh-CN": "鲜嫩的烤有机鸡胸肉。",
              "vi": "Ức gà hữu cơ nướng mềm.",
              "tl": "Malambot, inihaw na organikong dibdib ng manok."
            },
            "price": 0,
            "dietaryTags": [
              "gluten-free",
              "halal"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "baja-shrimp-2",
            "name": {
              "en": "Baja Shrimp",
              "es": "Camarón Baja",
              "zh-CN": "巴哈虾",
              "vi": "Tôm Baja",
              "tl": "Baja Hipon"
            },
            "description": {
              "en": "Juicy shrimp seasoned with Baja spices.",
              "es": "Camarones jugosos sazonados con especias Baja.",
              "zh-CN": "用巴哈香料调味的鲜美虾仁。",
              "vi": "Tôm mọng nước được nêm gia vị Baja.",
              "tl": "Makatas na hipon na may timplang Baja spices."
            },
            "price": 2.5,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "zesty-steak-3",
            "name": {
              "en": "Zesty Steak",
              "es": "Carne Picante",
              "zh-CN": "风味牛排",
              "vi": "Bít Tết Đậm Đà",
              "tl": "Zesty Steak"
            },
            "description": {
              "en": "Savory, marinated grilled steak strips.",
              "es": "Tiras de carne asada marinadas y sabrosas.",
              "zh-CN": "美味多汁的腌制烤牛排条。",
              "vi": "Những dải bít tết nướng ướp đậm đà.",
              "tl": "Malasa, marinated na inihaw na hiwa ng baka."
            },
            "price": 2,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "baked-salmon-4",
            "name": {
              "en": "Baked Salmon",
              "es": "Salmón al Horno",
              "zh-CN": "烤三文鱼",
              "vi": "Cá Hồi Nướng Lò",
              "tl": "Inihurnong Salmon"
            },
            "description": {
              "en": "Flaky, oven-baked salmon fillet.",
              "es": "Filete de salmón tierno horneado al horno.",
              "zh-CN": "酥软的烤三文鱼排。",
              "vi": "Phi lê cá hồi nướng lò mềm tơi.",
              "tl": "Malambot at inihurnong fillet ng salmon."
            },
            "price": 3,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "organic-tofu-5",
            "name": {
              "en": "Organic Tofu",
              "es": "Tofu Orgánico",
              "zh-CN": "有机豆腐",
              "vi": "Đậu Hũ Hữu Cơ",
              "tl": "Organikong Tofu"
            },
            "description": {
              "en": "Pressed organic tofu cubes, seasoned and baked.",
              "es": "Cubos de tofu orgánico prensado, sazonados y horneados.",
              "zh-CN": "压制有机豆腐块，经调味和烘烤。",
              "vi": "Đậu hũ hữu cơ ép khối, được nêm gia vị và nướng.",
              "tl": "Pinindot na organikong tofu cubes, tinimplahan at inihurno."
            },
            "price": 0,
            "dietaryTags": [
              "vegetarian",
              "vegan",
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "falafel-6",
            "name": {
              "en": "Falafel",
              "es": "Falafel",
              "zh-CN": "中东炸丸子",
              "vi": "Falafel",
              "tl": "Falafel"
            },
            "description": {
              "en": "Crispy baked chickpea fritters.",
              "es": "Croquetas de garbanzos crujientes horneadas.",
              "zh-CN": "酥脆的烤鹰嘴豆饼。",
              "vi": "Bánh rán đậu gà nướng giòn.",
              "tl": "Malutong na inihurnong chickpea fritters."
            },
            "price": 0,
            "dietaryTags": [
              "vegetarian",
              "vegan",
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          }
        ]
      },
      {
        "id": "soups-3",
        "name": {
          "en": "Soups",
          "es": "Sopas",
          "zh-CN": "汤类",
          "vi": "Súp",
          "tl": "Mga Sabaw"
        },
        "items": [
          {
            "id": "tomato-basil-soup-1",
            "name": {
              "en": "Tomato Basil Soup",
              "es": "Sopa de Tomate y Albahaca",
              "zh-CN": "番茄罗勒汤",
              "vi": "Súp Cà Chua Húng Quế",
              "tl": "Tomato Basil Soup"
            },
            "description": {
              "en": "Creamy tomato soup infused with fresh basil.",
              "es": "Sopa cremosa de tomate infusionada con albahaca fresca.",
              "zh-CN": "融入新鲜罗勒的浓郁番茄汤。",
              "vi": "Súp cà chua béo ngậy hòa quyện với húng quế tươi.",
              "tl": "Creamy na sabaw ng kamatis na may sariwang basil."
            },
            "price": 4.49,
            "dietaryTags": [
              "vegetarian",
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "chicken-noodle-soup-2",
            "name": {
              "en": "Chicken Noodle Soup",
              "es": "Sopa de Pollo con Fideos",
              "zh-CN": "鸡肉面汤",
              "vi": "Súp Gà Sợi Mì",
              "tl": "Chicken Noodle Soup"
            },
            "description": {
              "en": "Classic comfort soup with chicken, vegetables, and noodles.",
              "es": "Clásica sopa reconfortante con pollo, verduras y fideos.",
              "zh-CN": "经典的舒适鸡肉汤，配以蔬菜和面条。",
              "vi": "Món súp truyền thống ấm cúng với thịt gà, rau củ và mì.",
              "tl": "Klasikong nakakapanatag na sabaw na may manok, mga gulay, at pansit."
            },
            "price": 4.49,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          }
        ]
      },
      {
        "id": "drinks-4",
        "name": {
          "en": "Drinks",
          "es": "Bebidas",
          "zh-CN": "饮料",
          "vi": "Đồ uống",
          "tl": "Mga Inumin"
        },
        "items": [
          {
            "id": "lemonade-1",
            "name": {
              "en": "Lemonade",
              "es": "Limonada",
              "zh-CN": "柠檬水",
              "vi": "Nước Chanh",
              "tl": "Lemonade"
            },
            "description": {
              "en": "Freshly squeezed classic house-made lemonade.",
              "es": "Limonada clásica casera recién exprimida.",
              "zh-CN": "鲜榨经典自制柠檬水。",
              "vi": "Nước chanh tươi vắt cổ điển tự làm.",
              "tl": "Sariwang piga na klasikong gawang-bahay na lemonade."
            },
            "price": 2.99,
            "dietaryTags": [
              "vegetarian",
              "vegan",
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "strawberry-lemonade-2",
            "name": {
              "en": "Strawberry Lemonade",
              "es": "Limonada de Fresa",
              "zh-CN": "草莓柠檬水",
              "vi": "Nước Chanh Dâu Tây",
              "tl": "Strawberry Lemonade"
            },
            "description": {
              "en": "House lemonade blended with fresh strawberries.",
              "es": "Limonada de la casa mezclada con fresas frescas.",
              "zh-CN": "自制柠檬水混合新鲜草莓。",
              "vi": "Nước chanh nhà làm pha với dâu tây tươi.",
              "tl": "Lemonade ng bahay na hinaluan ng mga sariwang strawberry."
            },
            "price": 3.29,
            "dietaryTags": [
              "vegetarian",
              "vegan",
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "mango-lemonade-3",
            "name": {
              "en": "Mango Lemonade",
              "es": "Limonada de Mango",
              "zh-CN": "芒果柠檬水",
              "vi": "Nước Chanh Xoài",
              "tl": "Mango Lemonade"
            },
            "description": {
              "en": "Refreshing lemonade infused with sweet mango flavor.",
              "es": "Limonada refrescante infusionada con sabor a mango dulce.",
              "zh-CN": "带有甜美芒果风味的清爽柠檬水。",
              "vi": "Nước chanh sảng khoái hòa quyện vị xoài ngọt ngào.",
              "tl": "Nakaa-refresh na lemonade na may tamis ng mangga."
            },
            "price": 3.29,
            "dietaryTags": [
              "vegetarian",
              "vegan",
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "green-tea-4",
            "name": {
              "en": "Green Tea",
              "es": "Té Verde",
              "zh-CN": "绿茶",
              "vi": "Trà Xanh",
              "tl": "Green Tea"
            },
            "description": {
              "en": "Chilled, unsweetened brewed green tea.",
              "es": "Té verde infundido frío y sin azúcar.",
              "zh-CN": "冰镇无糖现煮绿茶。",
              "vi": "Trà xanh ướp lạnh không đường.",
              "tl": "Malamig na unsweetened brewed green tea."
            },
            "price": 2.79,
            "dietaryTags": [
              "vegetarian",
              "vegan",
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "black-tea-5",
            "name": {
              "en": "Black Tea",
              "es": "Té Negro",
              "zh-CN": "红茶",
              "vi": "Trà Đen",
              "tl": "Black Tea"
            },
            "description": {
              "en": "Traditional freshly brewed chilled black tea.",
              "es": "Té negro tradicional recién infusionado y frío.",
              "zh-CN": "传统鲜煮冰镇红茶。",
              "vi": "Trà đen ướp lạnh pha mới truyền thống.",
              "tl": "Tradisyunal na bagongtimpla at malamig na black tea."
            },
            "price": 2.79,
            "dietaryTags": [
              "vegetarian",
              "vegan",
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "hibiscus-tea-6",
            "name": {
              "en": "Hibiscus Tea",
              "es": "Té de Hibisco",
              "zh-CN": "木槿花茶",
              "vi": "Trà Hoa Dâm Rụt",
              "tl": "Hibiscus Tea"
            },
            "description": {
              "en": "Tart and refreshing floral herbal iced tea.",
              "es": "Té herbal helado floral, ácido y refrescante.",
              "zh-CN": "酸爽清新的花草冰茶。",
              "vi": "Trà thảo mộc đá hoa râm bụt chua ngọt sảng khoái.",
              "tl": "Maasim-asim at nakakapereskong herbal iced tea."
            },
            "price": 2.79,
            "dietaryTags": [
              "vegetarian",
              "vegan",
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          }
        ]
      },
      {
        "id": "desserts-5",
        "name": {
          "en": "Desserts",
          "es": "Postres",
          "zh-CN": "甜点",
          "vi": "Tráng Miệng",
          "tl": "Mga Dessert"
        },
        "items": [
          {
            "id": "chocolate-chip-cookie-1",
            "name": {
              "en": "Chocolate Chip Cookie",
              "es": "Galleta con Chispas de Chocolate",
              "zh-CN": "巧克力曲奇",
              "vi": "Bánh Quy Sô-cô-la Chip",
              "tl": "Chocolate Chip Cookie"
            },
            "description": {
              "en": "Freshly baked classic cookie loaded with chocolate chips.",
              "es": "Galleta clásica recién horneada con chispas de chocolate.",
              "zh-CN": "刚出炉的经典巧克力豆曲奇。",
              "vi": "Bánh quy truyền thống mới nướng đầy sô-cô-la chip.",
              "tl": "Sariwang inihurnong klasikong cookie na may chocolate chips."
            },
            "price": 2.29,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "oatmeal-raisin-cookie-2",
            "name": {
              "en": "Oatmeal Raisin Cookie",
              "es": "Galleta de Avena con Pasas",
              "zh-CN": "燕麦葡萄干曲奇",
              "vi": "Bánh Quy Yến Mạch Nho Khô",
              "tl": "Oatmeal Raisin Cookie"
            },
            "description": {
              "en": "Chewy oatmeal cookie baked with sweet raisins and cinnamon.",
              "es": "Galleta de avena suave horneada con pasas dulces y canela.",
              "zh-CN": "带有甜美葡萄干和肉桂香味的软糯燕麦曲奇。",
              "vi": "Bánh quy yến mạch mềm dẻo nướng cùng nho khô ngọt và quế.",
              "tl": "Malambot na oatmeal cookie na inihurno na may matamis na pasas at cinnamon."
            },
            "price": 2.29,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "brownie-3",
            "name": {
              "en": "Brownie",
              "es": "Brownie",
              "zh-CN": "布朗尼",
              "vi": "Bánh Brownie",
              "tl": "Brownie"
            },
            "description": {
              "en": "Fudgy, rich chocolate brownie square.",
              "es": "Cuadrado de brownie de chocolate rico y denso.",
              "zh-CN": "浓郁厚实的巧克力布朗尼方块。",
              "vi": "Bánh brownie sô-cô-la đậm đà, dẻo quánh.",
              "tl": "Malambot at masustansyang chocolate brownie square."
            },
            "price": 2.49,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          }
        ]
      }
    ]
  },
  {
    "id": "sweetgreen-houston",
    "name": "Sweetgreen",
    "city": "Houston",
    "state": "TX",
    "neighborhood": "Rice Village",
    "zip": "77005",
    "address": "2540 University Blvd",
    "phone": "(713) 438-6080",
    "openingHours": {
      "mon": {
        "open": "10:30",
        "close": "22:00"
      },
      "tue": {
        "open": "10:30",
        "close": "22:00"
      },
      "wed": {
        "open": "10:30",
        "close": "22:00"
      },
      "thu": {
        "open": "10:30",
        "close": "22:00"
      },
      "fri": {
        "open": "10:30",
        "close": "22:00"
      },
      "sat": {
        "open": "10:30",
        "close": "22:00"
      },
      "sun": {
        "open": "10:30",
        "close": "22:00"
      }
    },
    "lastVerified": "2027-01-01",
    "sourceUrl": "https://locations.sweetgreen.com/houston/2540-university-blvd",
    "isPlaceholder": false,
    "categories": [
      {
        "id": "warm-bowls-1",
        "name": {
          "en": "Warm Bowls",
          "es": "Platos calientes",
          "zh-CN": "热碗",
          "vi": "Món tô ấm",
          "tl": "Mainit na Mangkok"
        },
        "items": [
          {
            "id": "crispy-rice-bowl-1",
            "name": {
              "en": "Crispy Rice Bowl",
              "es": "Bol de arroz crujiente",
              "zh-CN": "脆米碗",
              "vi": "Tô cơm giòn",
              "tl": "Malutong na Rice Bowl"
            },
            "description": {
              "en": "Blackened chicken, warm wild rice, kaleslaw, cucumber, cilantro, crispy rice, roasted almonds, cashew ginger dressing.",
              "es": "Pollo ennegrecido, arroz silvestre caliente, kaleslaw, pepino, cilantro, arroz crujiente, almendras tostadas, aderezo de anacardo y jengibre.",
              "zh-CN": "黑ened鸡肉，温野生稻米，羽衣甘蓝沙拉，黄瓜，香菜，脆米，烤杏仁，腰果生姜酱。",
              "vi": "Gà tẩm gia vị, cơm hoang dã ấm, xà lách cải xoăn, dưa chuột, rau mùi, cơm giòn, hạnh nhân rang, nước sốt gừng hạt điều.",
              "tl": "Blackened na manok, maligamgam na wild rice, kaleslaw, pipino, cilantro, malutong na kanin, inihaw na almendras, cashew ginger dressing."
            },
            "price": 13.55,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "chicken-pesto-parmesan-2",
            "name": {
              "en": "Chicken Pesto Parmesan",
              "es": "Pollo Pesto Parmesano",
              "zh-CN": "鸡肉青酱帕尔马干酪",
              "vi": "Gà sốt pesto phô mai Parmesan",
              "tl": "Chicken Pesto Parmesan"
            },
            "description": {
              "en": "Roasted chicken, sweet potatoes, tomatoes, shaved parmesan, warm wild rice, shredded kale, pesto vinaigrette.",
              "es": "Pollo asado, batatas, tomates, parmesano rallado, arroz silvestre caliente, col rizada triturada, vinagreta de pesto.",
              "zh-CN": "烤鸡，红薯，西红柿，帕尔马干酪碎，温野生稻米，羽衣甘蓝丝，青酱油醋汁。",
              "vi": "Gà quay, khoai lang, cà chua, phô mai parmesan bào, cơm hoang dã ấm, cải xoăn thái nhỏ, nước sốt pesto.",
              "tl": "Inihaw na manok, kamote, kamatis, gininis na parmesan, maligamgam na wild rice, hiniwang kale, pesto vinaigrette."
            },
            "price": 13.95,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "guacamole-greens-3",
            "name": {
              "en": "Guacamole Greens",
              "es": "Verdes con Guacamole",
              "zh-CN": "鳄梨色拉",
              "vi": "Xà lách bơ guacamole",
              "tl": "Guacamole Greens"
            },
            "description": {
              "en": "Roasted chicken, fresh lime squeeze, guacamole, tomatoes, red onion, tortilla chips, shredded kale, chopped romaine, lime cilantro jalapeño vinaigrette.",
              "es": "Pollo asado, zumo de lima fresco, guacamole, tomates, cebolla roja, totopos, col rizada triturada, lechuga romana picada, vinagreta de lima, cilantro y jalapeño.",
              "zh-CN": "烤鸡，鲜青柠汁，鳄梨酱，西红柿，红洋葱，玉米片，羽衣甘蓝丝，罗曼生菜碎，青柠香菜墨西哥辣椒油醋汁。",
              "vi": "Gà quay, nước cốt chanh tươi, guacamole, cà chua, hành tây đỏ, bánh ngô chiప్, cải xoăn thái nhỏ, xà lách romaine băm, nước sốt chanh rau mùi ớt jalapeño.",
              "tl": "Inihaw na manok, sariwang katas ng dayap, guacamole, kamatis, pulang sibuyas, tortilla chips, hiniwang kale, tinadtad na romaine, lime cilantro jalapeño vinaigrette."
            },
            "price": 13.25,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "shroomami-4",
            "name": {
              "en": "Shroomami",
              "es": "Shroomami",
              "zh-CN": "菌菇碗",
              "vi": "Tô nấm Shroomami",
              "tl": "Shroomami"
            },
            "description": {
              "en": "Warm wild rice, organic kale, portobello mix, raw beets, fresh basil, spicy sunflower seeds, hot honey mustard.",
              "es": "Arroz silvestre caliente, col rizada orgánica, mezcla de portobello, remolacha cruda, albahaca fresca, semillas de girasol picantes, mostaza de miel picante.",
              "zh-CN": "温野生稻米，有机羽衣甘蓝，波特菇混合物，生甜菜，新鲜罗勒，香辣葵花籽，热蜂蜜芥末。",
              "vi": "Cơm hoang dã ấm, cải xoăn hữu cơ, nấm portobello, củ dền sống, húng quế tươi, hạt hướng dương cay, mù tạt mật ong nóng.",
              "tl": "Maligamgam na wild rice, organic kale, portobello mix, hilaw na beets, sariwang basil, maanghang na buto ng sunflower, hot honey mustard."
            },
            "price": 12.75,
            "dietaryTags": [
              "vegetarian",
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "harvest-bowl-5",
            "name": {
              "en": "Harvest Bowl",
              "es": "Bol de Cosecha",
              "zh-CN": "丰收碗",
              "vi": "Tô thu hoạch Harvest",
              "tl": "Harvest Bowl"
            },
            "description": {
              "en": "Roasted chicken, sweet potatoes, apples, goat cheese, roasted almonds, warm wild rice, shredded kale, balsamic vinaigrette.",
              "es": "Pollo asado, batatas, manzanas, queso de cabra, almendras tostadas, arroz silvestre caliente, col rizada triturada, vinagreta balsámica.",
              "zh-CN": "烤鸡，红薯，苹果，山羊奶酪，烤杏仁，温野生稻米，羽衣甘蓝丝，香醋油醋汁。",
              "vi": "Gà quay, khoai lang, táo, phô mai dê, hạnh nhân rang, cơm hoang dã ấm, cải xoăn thái nhỏ, nước sốt balsamic.",
              "tl": "Inihaw na manok, kamote, mansanas, keso ng kambing, inihaw na almendras, maligamgam na wild rice, hiniwang kale, balsamic vinaigrette."
            },
            "price": 13.55,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          }
        ]
      },
      {
        "id": "salads-2",
        "name": {
          "en": "Salads",
          "es": "Ensaladas",
          "zh-CN": "沙拉",
          "vi": "Món salad",
          "tl": "Mga Salad"
        },
        "items": [
          {
            "id": "super-green-goddess-1",
            "name": {
              "en": "Super Green Goddess",
              "es": "Súper Diosa Verde",
              "zh-CN": "超级绿神",
              "vi": "Salad Super Green Goddess",
              "tl": "Super Green Goddess"
            },
            "description": {
              "en": "Roasted chicken, chickpeas, cucumbers, tomatoes, shredded parmesan, toasted almonds, chopped romaine, organic arugula, green goddess ranch dressing.",
              "es": "Pollo asado, garbanzos, pepinos, tomates, parmesano rallado, almendras tostadas, lechuga romana picada, rúcula orgánica, aderezo ranch de diosa verde.",
              "zh-CN": "烤鸡，鹰嘴豆，黄瓜，西红柿，帕尔马干酪碎，烤杏仁，罗曼生菜碎，有机芝麻菜，绿神田园酱。",
              "vi": "Gà quay, đậu gà, dưa chuột, cà chua, phô mai parmesan bào, hạnh nhân rang, xà lách romaine băm, rau arugula hữu cơ, nước sốt ranch green goddess.",
              "tl": "Inihaw na manok, chickpeas, pipino, kamatis, gininis na parmesan, inihaw na almendras, tinadtad na romaine, organic arugula, green goddess ranch dressing."
            },
            "price": 13.55,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "elote-grains-greens-2",
            "name": {
              "en": "Elote Grains & Greens",
              "es": "Granos y Verduras Elote",
              "zh-CN": "玉米粒与蔬菜",
              "vi": "Salad bắp Elote và rau xanh",
              "tl": "Elote Grains & Greens"
            },
            "description": {
              "en": "Warm wild rice, chopped romaine, roasted chicken, spicy sweet corn, tomatoes, cilantro, cotija cheese, tortilla chips, lime cilantro jalapeño vinaigrette.",
              "es": "Arroz silvestre caliente, lechuga romana picada, pollo asado, maíz dulce picante, tomates, cilantro, queso cotija, totopos, vinagreta de lima, cilantro y jalapeño.",
              "zh-CN": "温野生稻米，罗曼生菜碎，烤鸡，香辣甜玉米，西红柿，香菜，科蒂哈干酪，玉米片，青柠香菜墨西哥辣椒油醋汁。",
              "vi": "Cơm hoang dã ấm, xà lách romaine băm, gà quay, ngô ngọt cay, cà chua, rau mùi, phô mai cotija, bánh ngô chiప్, nước sốt chanh rau mùi ớt jalapeño.",
              "tl": "Maligamgam na wild rice, tinadtad na romaine, inihaw na manok, maanghang na sweet corn, kamatis, cilantro, cotija cheese, tortilla chips, lime cilantro jalapeño vinaigrette."
            },
            "price": 13.25,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "buffalo-chicken-salad-3",
            "name": {
              "en": "Buffalo Chicken Salad",
              "es": "Ensalada de Pollo Buffalo",
              "zh-CN": "布法罗鸡肉沙拉",
              "vi": "Salad gà sốt Buffalo",
              "tl": "Buffalo Chicken Salad"
            },
            "description": {
              "en": "Roasted chicken, tomatoes, pickled red onions, carrots, cilantro, blue cheese, shredded kale, chopped romaine, buffalo sauce, ranch dressing.",
              "es": "Pollo asado, tomates, cebollas rojas encurtidas, zanahorias, cilantro, queso azul, col rizada triturada, lechuga romana picada, salsa buffalo, aderezo ranch.",
              "zh-CN": "烤鸡，西红柿，腌红洋葱，胡萝卜，香菜，蓝纹奶酪，羽衣甘蓝丝，罗曼生菜碎，布法罗酱，田园酱。",
              "vi": "Gà quay, cà chua, hành tây đỏ ngâm chua, cà rốt, rau mùi, phô mai xanh, cải xoăn thái nhỏ, xà lách romaine băm, sốt buffalo, nước sốt ranch.",
              "tl": "Inihaw na manok, kamatis, pickled red onions, karot, cilantro, blue cheese, hiniwang kale, tinadtad na romaine, buffalo sauce, ranch dressing."
            },
            "price": 13.55,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "green-goddess-ranch-salad-4",
            "name": {
              "en": "Green Goddess Ranch Salad",
              "es": "Ensalada Green Goddess Ranch",
              "zh-CN": "绿神田园沙拉",
              "vi": "Salad Green Goddess Ranch",
              "tl": "Green Goddess Ranch Salad"
            },
            "description": {
              "en": "Blackened chicken, spring mix, chopped romaine, tomatoes, carrots, cucumbers, pickled red onions, toasted almonds, green goddess ranch dressing.",
              "es": "Pollo ennegrecido, mezcla de primavera, lechuga romana picada, tomates, zanahorias, pepinos, cebollas rojas encurtidas, almendras tostadas, aderezo ranch de diosa verde.",
              "zh-CN": "黑ened鸡肉，春季混合生菜，罗曼生菜碎，西红柿，胡萝卜，黄瓜，腌红洋葱，烤杏仁，绿神田园酱。",
              "vi": "Gà tẩm gia vị, rau trộn, xà lách romaine băm, cà chua, cà rốt, dưa chuột, hành tây đỏ ngâm chua, hạnh nhân rang, nước sốt ranch green goddess.",
              "tl": "Blackened na manok, spring mix, tinadtad na romaine, kamatis, karot, pipino, pickled red onions, inihaw na almendras, green goddess ranch dressing."
            },
            "price": 13.75,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "caesar-salad-5",
            "name": {
              "en": "Caesar Salad",
              "es": "Ensalada César",
              "zh-CN": "凯撒沙拉",
              "vi": "Salad Caesar",
              "tl": "Caesar Salad"
            },
            "description": {
              "en": "Chopped romaine, shredded kale, roasted chicken, shaved parmesan, garlic breadcrumbs, Caesar dressing.",
              "es": "Lechuga romana picada, col rizada triturada, pollo asado, parmesano rallado, picatostes de ajo, aderezo César.",
              "zh-CN": "罗曼生菜碎，羽衣甘蓝丝，烤鸡，帕尔马干酪碎，大蒜面包屑，凯撒酱。",
              "vi": "Xà lách romaine băm, cải xoăn thái nhỏ, gà quay, phô mai parmesan bào, bánh mì nướng tỏi, nước sốt Caesar.",
              "tl": "Tinadtad na romaine, hiniwang kale, inihaw na manok, gininis na parmesan, garlic breadcrumbs, Caesar dressing."
            },
            "price": 12.95,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          }
        ]
      },
      {
        "id": "sides-3",
        "name": {
          "en": "Sides",
          "es": "Acompañamientos",
          "zh-CN": "配菜",
          "vi": "Món ăn kèm",
          "tl": "Mga Tagiliran"
        },
        "items": [
          {
            "id": "focaccia-1",
            "name": {
              "en": "Focaccia",
              "es": "Focaccia",
              "zh-CN": "佛卡夏面包",
              "vi": "Bánh mì Focaccia",
              "tl": "Focaccia"
            },
            "description": {
              "en": "Freshly baked rosemary focaccia with olive oil and sea salt.",
              "es": "Focaccia de romero recién horneada con aceite de oliva y sal marina.",
              "zh-CN": "新鲜出炉的迷迭香佛卡夏面包配橄榄油和海盐。",
              "vi": "Bánh mì focaccia hương thảo nướng tươi với dầu ô liu và muối biển.",
              "tl": "Sariwang lutong rosemary focaccia na may olive oil at sea salt."
            },
            "price": 3.75,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          }
        ]
      },
      {
        "id": "drinks-4",
        "name": {
          "en": "Drinks",
          "es": "Bebidas",
          "zh-CN": "饮料",
          "vi": "Đồ uống",
          "tl": "Inumin"
        },
        "items": [
          {
            "id": "organic-sparkling-apple-cider-1",
            "name": {
              "en": "Organic Sparkling Apple Cider",
              "es": "Sidra de manzana espumosa orgánica",
              "zh-CN": "有机起泡苹果酒",
              "vi": "Nước táo lên men hữu cơ có gas",
              "tl": "Organic Sparkling Apple Cider"
            },
            "description": {
              "en": "Crisp and refreshing organic sparkling apple cider.",
              "es": "Sidra de manzana espumosa orgánica crujiente y refrescante.",
              "zh-CN": "清爽可口的有机起泡苹果酒。",
              "vi": "Nước táo lên men hữu cơ có gas tươi mát và sảng khoái.",
              "tl": "Malutong at nakakapreskong organic sparkling apple cider."
            },
            "price": 3.95,
            "dietaryTags": [
              "vegan",
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "hibiscus-tea-2",
            "name": {
              "en": "Hibiscus Tea",
              "es": "Té de hibisco",
              "zh-CN": "木槿花茶",
              "vi": "Trà hoa dâm bụt",
              "tl": "Hibiscus Tea"
            },
            "description": {
              "en": "House-brewed organic hibiscus tea, unsweetened.",
              "es": "Té de hibisco orgánico preparado en casa, sin azúcar.",
              "zh-CN": "自制有机木槿花茶，无糖。",
              "vi": "Trà hoa dâm bụt hữu cơ nấu tại nhà, không đường.",
              "tl": "House-brewed organic hibiscus tea, unsweetened."
            },
            "price": 3.45,
            "dietaryTags": [
              "vegan",
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "lemonade-3",
            "name": {
              "en": "Lemonade",
              "es": "Limonada",
              "zh-CN": "柠檬水",
              "vi": "Nước chanh",
              "tl": "Lemonade"
            },
            "description": {
              "en": "Freshly squeezed house-made lemonade.",
              "es": "Limonada casera recién exprimida.",
              "zh-CN": "鲜榨自制柠檬水。",
              "vi": "Nước chanh vắt tươi tự làm.",
              "tl": "Sariwang piniga na house-made lemonade."
            },
            "price": 3.45,
            "dietaryTags": [
              "vegan",
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "bottled-sparkling-water-4",
            "name": {
              "en": "Bottled Sparkling Water",
              "es": "Agua con gas embotellada",
              "zh-CN": "瓶装气泡水",
              "vi": "Nước khoáng có gas đóng chai",
              "tl": "Bottled Sparkling Water"
            },
            "description": {
              "en": "Refreshing sparkling mineral water.",
              "es": "Agua mineral con gas refrescante.",
              "zh-CN": "清爽的气泡矿泉水。",
              "vi": "Nước khoáng có gas sảng khoái.",
              "tl": "Nakakapreskong sparkling mineral water."
            },
            "price": 3.25,
            "dietaryTags": [
              "vegan",
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "green-tea-5",
            "name": {
              "en": "Green Tea",
              "es": "Té verde",
              "zh-CN": "绿茶",
              "vi": "Trà xanh",
              "tl": "Green Tea"
            },
            "description": {
              "en": "Brewed organic green tea.",
              "es": "Té verde orgánico infusionado.",
              "zh-CN": "冲泡有机绿茶。",
              "vi": "Trà xanh hữu cơ pha.",
              "tl": "Brewed organic green tea."
            },
            "price": 3.45,
            "dietaryTags": [
              "vegan",
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          }
        ]
      }
    ]
  },
  {
    "id": "cr-food-wine-bar-houston",
    "name": "CRÚ Food & Wine Bar",
    "city": "Houston",
    "state": "TX",
    "neighborhood": "Rice Village",
    "zip": "77005",
    "address": "2519 University Blvd",
    "phone": "(713) 523-9463",
    "openingHours": {
      "mon": {
        "open": "15:00",
        "close": "22:00"
      },
      "tue": {
        "open": "15:00",
        "close": "22:00"
      },
      "wed": {
        "open": "15:00",
        "close": "22:00"
      },
      "thu": {
        "open": "15:00",
        "close": "22:00"
      },
      "fri": {
        "open": "15:00",
        "close": "23:00"
      },
      "sat": {
        "open": "11:00",
        "close": "23:00"
      },
      "sun": {
        "open": "11:00",
        "close": "22:00"
      }
    },
    "lastVerified": "2027-01-01",
    "sourceUrl": "https://www.cruawinebar.com/",
    "isPlaceholder": false,
    "categories": [
      {
        "id": "appetizers-shareables-1",
        "name": {
          "en": "Appetizers & Shareables",
          "es": "Entradas y Para Compartir",
          "zh-CN": "开胃菜与分享拼盘",
          "vi": "Khai vị & Món chia sẻ",
          "tl": "Mga Pampagana at Ibinabahagi"
        },
        "items": [
          {
            "id": "artisan-cheese-flight-1",
            "name": {
              "en": "Artisan Cheese Flight",
              "es": "Tabla de Quesos Artesanales",
              "zh-CN": "手工奶酪拼盘",
              "vi": "Phô mai thủ công",
              "tl": "Artisan Cheese Flight"
            },
            "description": {
              "en": "Selection of three artisan cheeses with traditional accompaniments.",
              "es": "Selección de tres quesos artesanales con acompañamientos tradicionales.",
              "zh-CN": "精选三种手工奶酪，配以传统佐料。",
              "vi": "Lựa chọn ba loại phô mai thủ công kèm theo các món ăn kèm truyền thống.",
              "tl": "Pagpili ng tatlong artisan na keso na may tradisyunal na kasama."
            },
            "price": 19,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "truffle-fries-2",
            "name": {
              "en": "Truffle Fries",
              "es": "Papas Fritas a la Trufa",
              "zh-CN": "松露薯条",
              "vi": "Khoai tây chiên sốt nấm truffle",
              "tl": "Truffle Fries"
            },
            "description": {
              "en": "Crispy fries tossed in truffle oil, parmesan, and herbs.",
              "es": "Papas fritas crujientes con aceite de trufa, parmesano y hierbas.",
              "zh-CN": "香脆薯条，拌有松露油、帕玛森干酪和香草。",
              "vi": "Khoai tây chiên giòn trộn dầu nấm truffle, phô mai parmesan và các loại thảo mộc.",
              "tl": "Malutong na prito na may truffle oil, parmesan, at mga damong-gamot."
            },
            "price": 12,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "crispy-calamari-3",
            "name": {
              "en": "Crispy Calamari",
              "es": "Calamares Crujientes",
              "zh-CN": "香酥鱿鱼",
              "vi": "Mực chiên giòn",
              "tl": "Crispy Calamari"
            },
            "description": {
              "en": "Lightly battered calamari served with lemon and arrabbiata sauce.",
              "es": "Calamares ligeramente empanados servidos con limón y salsa arrabbiata.",
              "zh-CN": "裹着薄面衣的鱿鱼，配柠檬和阿拉比亚塔辣酱。",
              "vi": "Mực tẩm bột nhẹ ăn kèm chanh và sốt arrabbiata.",
              "tl": "Banayad na tinapay na pusit na inihain na may lemon at arrabbiata sauce."
            },
            "price": 16,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "jumbo-lump-crab-cake-4",
            "name": {
              "en": "Jumbo Lump Crab Cake",
              "es": "Pastel de Jaiba Gigante",
              "zh-CN": "巨型蟹饼",
              "vi": "Bánh cua lớn",
              "tl": "Jumbo Lump Crab Cake"
            },
            "description": {
              "en": "Pan-seared crab cake with remoulade sauce and micro greens.",
              "es": "Pastel de cangrejo a la sartén con salsa remoulade y microgreens.",
              "zh-CN": "平底煎蟹饼，配雷莫拉酱和微型蔬菜。",
              "vi": "Bánh cua áp chảo ăn kèm sốt remoulade và rau mầm.",
              "tl": "Pan-seared crab cake na may remoulade sauce at micro greens."
            },
            "price": 21,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "margherita-flatbread-5",
            "name": {
              "en": "Margherita Flatbread",
              "es": "Pan Plano Margherita",
              "zh-CN": "玛格丽特薄饼",
              "vi": "Bánh dẹt Margherita",
              "tl": "Margherita Flatbread"
            },
            "description": {
              "en": "Fresh mozzarella, tomatoes, basil, and balsamic glaze on a crisp crust.",
              "es": "Mozzarella fresca, tomates, albahaca y glaseado balsámico sobre una costra crujiente.",
              "zh-CN": "新鲜马苏里拉奶酪、西红柿、罗勒和香醋釉，脆皮饼底。",
              "vi": "Phô mai mozzarella tươi, cà chua, húng quế và sốt giấm balsamic trên đế bánh giòn.",
              "tl": "Sariwang mozzarella, mga kamatis, basil, at balsamic glaze sa isang malutong na crust."
            },
            "price": 15,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "prosciutto-fig-flatbread-6",
            "name": {
              "en": "Prosciutto & Fig Flatbread",
              "es": "Pan Plano de Prosciutto e Higo",
              "zh-CN": "意式生火腿无花果薄饼",
              "vi": "Bánh dẹt thịt nguội Prosciutto & Sung",
              "tl": "Prosciutto & Fig Flatbread"
            },
            "description": {
              "en": "Fig jam, gorgonzola, prosciutto, arugula, and truffle honey.",
              "es": "Mermelada de higo, gorgonzola, prosciutto, arúgula y miel de trufa.",
              "zh-CN": "无花果酱、戈贡佐拉奶酪、帕尔玛火腿、芝麻菜和松露蜂蜜。",
              "vi": "Mứt sung, phô mai gorgonzola, thịt nguội prosciutto, rau arugula và mật ong truffle.",
              "tl": "Fig jam, gorgonzola, prosciutto, arugula, at truffle honey."
            },
            "price": 17,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          }
        ]
      },
      {
        "id": "entrees-2",
        "name": {
          "en": "Entrees",
          "es": "Platos Principales",
          "zh-CN": "主菜",
          "vi": "Món chính",
          "tl": "Pangunahing Ulam"
        },
        "items": [
          {
            "id": "cr-burger-1",
            "name": {
              "en": "CRÚ Burger",
              "es": "Hamburguesa CRÚ",
              "zh-CN": "CRÚ 汉堡",
              "vi": "Burger CRÚ",
              "tl": "CRÚ Burger"
            },
            "description": {
              "en": "Custom blend beef, fontina cheese, bacon onion jam, and truffle fries.",
              "es": "Carne de res seleccionada, queso fontina, mermelada de tocino y cebolla, y papas fritas a la trufa.",
              "zh-CN": "精选牛肉饼、丰蒂娜奶酪、培根洋葱酱和松露薯条。",
              "vi": "Thịt bò xay đặc biệt, phô mai fontina, mứt hành tây thịt xông khói và khoai tây chiên truffle.",
              "tl": "Custom blend na karne ng baka, fontina cheese, bacon onion jam, at truffle fries."
            },
            "price": 20,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "pan-roasted-salmon-2",
            "name": {
              "en": "Pan Roasted Salmon",
              "es": "Salmón Asado a la Sartén",
              "zh-CN": "香煎三文鱼",
              "vi": "Cá hồi áp chảo",
              "tl": "Pan Roasted Salmon"
            },
            "description": {
              "en": "Served with wild mushroom risotto, asparagus, and lemon beurre blanc.",
              "es": "Servido con risotto de hongos silvestres, espárragos y beurre blanc al limón.",
              "zh-CN": "配野蘑菇烩饭、芦笋和柠檬白黄油酱。",
              "vi": "Phục vụ kèm risotto nấm dại, măng tây và sốt bơ chanh.",
              "tl": "Inihain na may wild mushroom risotto, asparagus, at lemon beurre blanc."
            },
            "price": 28,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "braised-short-ribs-3",
            "name": {
              "en": "Braised Short Ribs",
              "es": "Costillas Breseadas",
              "zh-CN": "红烧牛小排",
              "vi": "Sườn bò hầm",
              "tl": "Braised Short Ribs"
            },
            "description": {
              "en": "Slow-braised beef short ribs with creamy polenta and roasted root vegetables.",
              "es": "Costillas de res braseadas lentamente con polenta cremosa y verduras de raíz asadas.",
              "zh-CN": "慢炖牛小排，配奶油玉米糊和烤根茎蔬菜。",
              "vi": "Sườn bò hầm chậm ăn kèm polenta kem và rau củ nướng.",
              "tl": "Slow-braised beef short ribs na may creamy polenta at roasted root vegetables."
            },
            "price": 32,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "chicken-milanese-4",
            "name": {
              "en": "Chicken Milanese",
              "es": "Pollo a la Milanesa",
              "zh-CN": "米兰式炸鸡排",
              "vi": "Gà rán kiểu Milan",
              "tl": "Chicken Milanese"
            },
            "description": {
              "en": "Crispy chicken breast, arugula salad, cherry tomatoes, and shaved parmesan.",
              "es": "Pechuga de pollo crujiente, ensalada de arúgula, tomates cherry y parmesano rallado.",
              "zh-CN": "脆皮鸡胸肉、芝麻菜沙拉、车厘子西红柿和帕玛森干酪碎。",
              "vi": "Ức gà chiên giòn, salad arugula, cà chua bi và phô mai parmesan bào.",
              "tl": "Crispy chicken breast, arugula salad, cherry tomatoes, at shaved parmesan."
            },
            "price": 24,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "steak-frites-5",
            "name": {
              "en": "Steak Frites",
              "es": "Bistec con Papas Fritas",
              "zh-CN": "牛排薯条",
              "vi": "Bít tết khoai tây chiên",
              "tl": "Steak Frites"
            },
            "description": {
              "en": "Grilled flank steak, garlic herb butter, and crispy french fries.",
              "es": "Bistec de falda a la parrilla, mantequilla de ajo y hierbas, y papas fritas crujientes.",
              "zh-CN": "烤侧腹牛排、大蒜香草黄油和香脆薯条。",
              "vi": "Bít tết nướng, bơ tỏi thảo mộc và khoai tây chiên giòn.",
              "tl": "Inihaw na flank steak, garlic herb butter, at malutong na pritong patatas."
            },
            "price": 29,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "wild-mushroom-pappardelle-6",
            "name": {
              "en": "Wild Mushroom Pappardelle",
              "es": "Pappardelle con Hongos Silvestres",
              "zh-CN": "野蘑菇宽面",
              "vi": "Mì dẹt Pappardelle nấm dại",
              "tl": "Wild Mushroom Pappardelle"
            },
            "description": {
              "en": "Wide ribbon pasta, wild mushrooms, garlic, white wine, and parmesan.",
              "es": "Pasta de cinta ancha, hongos silvestres, ajo, vino blanco y parmesano.",
              "zh-CN": "宽面条、野蘑菇、大蒜、白葡萄酒和帕玛森干酪。",
              "vi": "Mì ống dẹt rộng, nấm dại, tỏi, rượu vang trắng và phô mai parmesan.",
              "tl": "Malawak na ribbon pasta, wild mushrooms, bawang, puting alak, at parmesan."
            },
            "price": 22,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          }
        ]
      },
      {
        "id": "desserts-3",
        "name": {
          "en": "Desserts",
          "es": "Postres",
          "zh-CN": "甜点",
          "vi": "Tráng miệng",
          "tl": "Mga Panghimagas"
        },
        "items": [
          {
            "id": "warm-chocolate-lava-cake-1",
            "name": {
              "en": "Warm Chocolate Lava Cake",
              "es": "Pastel Tibio de Lava de Chocolate",
              "zh-CN": "温热熔岩巧克力蛋糕",
              "vi": "Bánh lava sô cô la ấm",
              "tl": "Warm Chocolate Lava Cake"
            },
            "description": {
              "en": "Decadent chocolate cake with a molten center, served with vanilla ice cream.",
              "es": "Pastel de chocolate decadente con centro fundido, servido con helado de vainilla.",
              "zh-CN": "浓郁的巧克力蛋糕配流心，附香草冰淇淋。",
              "vi": "Bánh sô cô la đậm đà với phần nhân chảy, ăn kèm kem vani.",
              "tl": "Decadent na chocolate cake na may molten center, inihain na may vanilla ice cream."
            },
            "price": 11,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "classic-tiramisu-2",
            "name": {
              "en": "Classic Tiramisu",
              "es": "Tiramisú Clásico",
              "zh-CN": "经典提拉米苏",
              "vi": "Tiramisu cổ điển",
              "tl": "Classic Tiramisu"
            },
            "description": {
              "en": "Ladyfingers soaked in espresso, layered with mascarpone cream and cocoa.",
              "es": "Bizcochos de soletilla mojados en espresso, en capas con crema de mascarpone y cacao.",
              "zh-CN": "浸润浓缩咖啡的手指饼干，分层铺上马斯卡彭奶油和可可粉。",
              "vi": "Bánh savoiardi nhúng espresso, xen kẽ với kem mascarpone và bột ca cao.",
              "tl": "Ladyfingers na ibinabad sa espresso, may patong-patong na mascarpone cream at cocoa."
            },
            "price": 10,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "lemon-tart-3",
            "name": {
              "en": "Lemon Tart",
              "es": "Tarta de Limón",
              "zh-CN": "柠檬塔",
              "vi": "Bánh tart chanh",
              "tl": "Lemon Tart"
            },
            "description": {
              "en": "Tangy lemon curd in a buttery crust with fresh whipped cream and berries.",
              "es": "Curd de limón acidito en costra de mantequilla con crema batida fresca y bayas.",
              "zh-CN": "黄油酥皮包裹酸甜柠檬凝乳，配新鲜打发奶油和浆果。",
              "vi": "Nhân chanh chua ngọt trong lớp vỏ bánh bơ với kem tươi đánh bông và quả mọng.",
              "tl": "Tangy lemon curd sa buttery crust na may sariwang whipped cream at mga berry."
            },
            "price": 10,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "vanilla-bean-cr-me-br-l-e-4",
            "name": {
              "en": "Vanilla Bean Crème Brûlée",
              "es": "Crème Brûlée de Vainilla",
              "zh-CN": "香草豆焦糖布蕾",
              "vi": "Crème Brûlée Vani",
              "tl": "Vanilla Bean Crème Brûlée"
            },
            "description": {
              "en": "Rich custard infused with vanilla bean, topped with a crisp caramelized sugar crust.",
              "es": "Crema rica infundida con vainilla, cubierta con una costra de azúcar caramelizada crujiente.",
              "zh-CN": "浓郁的香草籽蛋奶冻，顶部覆盖酥脆的焦糖层。",
              "vi": "Kem trứng đậm đà hương vani, phủ lớp đường caramel giòn.",
              "tl": "Mayamang custard na may vanilla bean, nilagyan ng malutong na caramelized sugar crust."
            },
            "price": 10,
            "dietaryTags": [
              "vegetarian",
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          }
        ]
      },
      {
        "id": "drinks-wine-4",
        "name": {
          "en": "Drinks & Wine",
          "es": "Bebidas y Vinos",
          "zh-CN": "饮品与葡萄酒",
          "vi": "Đồ uống & Rượu vang",
          "tl": "Mga Inumin at Alak"
        },
        "items": [
          {
            "id": "cr-sparkling-prosecco-1",
            "name": {
              "en": "CRÚ Sparkling Prosecco",
              "es": "Prosecco Espumoso CRÚ",
              "zh-CN": "CRÚ 起泡普洛赛克葡萄酒",
              "vi": "Rượu sủi Prosecco CRÚ",
              "tl": "CRÚ Sparkling Prosecco"
            },
            "description": {
              "en": "Refreshing Italian sparkling wine with notes of green apple and citrus.",
              "es": "Vino espumoso italiano refrescante con notas de manzana verde y cítricos.",
              "zh-CN": "清爽的意大利起泡酒，带有青苹果和柑橘的香气。",
              "vi": "Rượu vang sủi Ý sảng khoái với hương táo xanh và cam quýt.",
              "tl": "Nakakapreskong Italian sparkling wine na may mga pahiwatig ng green apple at citrus."
            },
            "price": 12,
            "dietaryTags": [
              "vegan",
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "napa-valley-cabernet-sauvignon-2",
            "name": {
              "en": "Napa Valley Cabernet Sauvignon",
              "es": "Cabernet Sauvignon del Valle de Napa",
              "zh-CN": "纳帕谷赤霞珠葡萄酒",
              "vi": "Rượu vang Cabernet Sauvignon Thung lũng Napa",
              "tl": "Napa Valley Cabernet Sauvignon"
            },
            "description": {
              "en": "Full-bodied red wine with rich blackberry, cassis, and oak aromas.",
              "es": "Vino tinto con cuerpo con ricos aromas de zarzamora, casis y roble.",
              "zh-CN": "酒体饱满的红葡萄酒，带有浓郁的黑莓、黑加仑和橡木香气。",
              "vi": "Rượu vang đỏ đậm đà với hương thơm phong phú của quả mâm xôi đen, lý chua đen và gỗ sồi.",
              "tl": "Full-bodied red wine na may mayamang blackberry, cassis, at oak aromas."
            },
            "price": 16,
            "dietaryTags": [
              "vegan",
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "french-sauvignon-blanc-3",
            "name": {
              "en": "French Sauvignon Blanc",
              "es": "Sauvignon Blanc Francés",
              "zh-CN": "法国长相思白葡萄酒",
              "vi": "Rượu vang trắng Sauvignon Blanc Pháp",
              "tl": "French Sauvignon Blanc"
            },
            "description": {
              "en": "Crisp white wine featuring bright acidity, tropical fruit, and mineral notes.",
              "es": "Vino blanco crujiente con acidez brillante, fruta tropical y notas minerales.",
              "zh-CN": "清爽的白葡萄酒，酸度明亮，带有热带水果和矿物质气息。",
              "vi": "Rượu vang trắng tươi mát với độ axit sáng, trái cây nhiệt đới và khoáng chất.",
              "tl": "Crisp white wine na nagtatampok ng maliwanag na acidity, tropical fruit, at mineral notes."
            },
            "price": 14,
            "dietaryTags": [
              "vegan",
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "aperol-spritz-4",
            "name": {
              "en": "Aperol Spritz",
              "es": "Aperol Spritz",
              "zh-CN": "阿佩罗Spritz鸡尾酒",
              "vi": "Cocktail Aperol Spritz",
              "tl": "Aperol Spritz"
            },
            "description": {
              "en": "Aperol, prosecco, a splash of club soda, and fresh orange slice.",
              "es": "Aperol, prosecco, un toque de agua con gas y rodaja de naranja fresca.",
              "zh-CN": "阿佩罗开胃酒、普洛赛克、少许苏打水和新鲜橙片。",
              "vi": "Aperol, prosecco, một chút nước soda và lát cam tươi.",
              "tl": "Aperol, prosecco, isang wisik ng club soda, at sariwang hiwa ng orange."
            },
            "price": 14,
            "dietaryTags": [
              "vegan",
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "espresso-martini-5",
            "name": {
              "en": "Espresso Martini",
              "es": "Martini de Espresso",
              "zh-CN": "浓缩咖啡马提尼",
              "vi": "Cà phê Espresso Martini",
              "tl": "Espresso Martini"
            },
            "description": {
              "en": "Vodka, fresh espresso, coffee liqueur, and a dash of simple syrup.",
              "es": "Vodka, espresso fresco, licor de café y un toque de almíbar.",
              "zh-CN": "伏特加、新鲜浓缩咖啡、咖啡利口酒和少许糖浆。",
              "vi": "Vodka, espresso tươi, rượu mùi cà phê và một chút siro đơn.",
              "tl": "Vodka, sariwang espresso, coffee liqueur, at kaunting simple syrup."
            },
            "price": 15,
            "dietaryTags": [
              "vegan",
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "artisan-craft-beer-6",
            "name": {
              "en": "Artisan Craft Beer",
              "es": "Cerveza Artesanal",
              "zh-CN": "手工精酿啤酒",
              "vi": "Bia thủ công",
              "tl": "Artisan Craft Beer"
            },
            "description": {
              "en": "Rotating selection of local and imported craft beers on tap.",
              "es": "Selección rotativa de cervezas artesanales locales e importadas de barril.",
              "zh-CN": "轮换供应的本地和进口生啤酒。",
              "vi": "Lựa chọn bia thủ công trong nước và nhập khẩu theo mùa.",
              "tl": "Umiikot na pagpili ng lokal at imported na craft beers sa tap."
            },
            "price": 8,
            "dietaryTags": [
              "vegan"
            ],
            "imageUrl": null,
            "imageAlt": null
          }
        ]
      }
    ]
  },
  {
    "id": "le-colonial-houston",
    "name": "Le Colonial",
    "city": "Houston",
    "state": "TX",
    "neighborhood": "River Oaks",
    "zip": "77027",
    "address": "4444 Westheimer Rd",
    "phone": "(713) 629-6888",
    "openingHours": {
      "mon": {
        "open": "11:00",
        "close": "22:00"
      },
      "tue": {
        "open": "11:00",
        "close": "22:00"
      },
      "wed": {
        "open": "11:00",
        "close": "22:00"
      },
      "thu": {
        "open": "11:00",
        "close": "22:00"
      },
      "fri": {
        "open": "11:00",
        "close": "23:00"
      },
      "sat": {
        "open": "11:00",
        "close": "23:00"
      },
      "sun": {
        "open": "11:00",
        "close": "21:00"
      }
    },
    "lastVerified": "2027-01-01",
    "sourceUrl": "https://houston.lecolonial.com/",
    "isPlaceholder": false,
    "categories": [
      {
        "id": "appetizers-1",
        "name": {
          "en": "Appetizers",
          "es": "Entradas",
          "zh-CN": "开胃菜",
          "vi": "Khai vị",
          "tl": "Pampagana"
        },
        "items": [
          {
            "id": "crispy-imperial-rolls-1",
            "name": {
              "en": "Crispy Imperial Rolls",
              "es": "Rollitos Imperiales Crujientes",
              "zh-CN": "香酥帝国春卷",
              "vi": "Chả Giò",
              "tl": "Malutong na Imperial Rolls"
            },
            "description": {
              "en": "Pork, shrimp, glass noodles, shiitake mushrooms, fish sauce",
              "es": "Cerdo, camarones, fideos de celofán, hongos shiitake, salsa de pescado",
              "zh-CN": "猪肉、鲜虾、粉丝、香菇、鱼露",
              "vi": "Thịt heo, tôm, miến, nấm hương, nước mắm",
              "tl": "Baboy, hipon, glass noodles, shiitake mushrooms, patis"
            },
            "price": 20,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "chicken-dumplings-2",
            "name": {
              "en": "Chicken Dumplings",
              "es": "Empanadillas de Pollo",
              "zh-CN": "鸡肉水饺",
              "vi": "Bánh Xếp Gà",
              "tl": "Dumplings na Manok"
            },
            "description": {
              "en": "Pan-seared chicken dumplings, sweet soy, chili oil",
              "es": "Empanadillas de pollo a la plancha, salsa de soja dulce, aceite de chile",
              "zh-CN": "香煎鸡肉水饺、甜酱油、辣椒油",
              "vi": "Bánh xếp gà áp chảo, xì dầu ngọt, dầu ớt",
              "tl": "Pan-seared chicken dumplings, sweet soy, chili oil"
            },
            "price": 21,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "green-papaya-salad-3",
            "name": {
              "en": "Green Papaya Salad",
              "es": "Ensalada de Papaya Verde",
              "zh-CN": "青木瓜沙拉",
              "vi": "Gỏi Đu Đủ Xanh",
              "tl": "Ensaladang Papaya"
            },
            "description": {
              "en": "Shrimp, peanut, spicy lime dressing",
              "es": "Camarones, maní, aderezo picante de lima",
              "zh-CN": "鲜虾、花生、香辣青柠酱",
              "vi": "Tôm, đậu phộng, sốt chanh cay",
              "tl": "Hipon, mani, maanghang na lime dressing"
            },
            "price": 24,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "spicy-tuna-tartare-4",
            "name": {
              "en": "Spicy Tuna Tartare",
              "es": "Tartar de Atún Picante",
              "zh-CN": "香辣金枪鱼塔塔",
              "vi": "Tartare Cá Ngừ Cay",
              "tl": "Spicy Tuna Tartare"
            },
            "description": {
              "en": "Yellowfin tuna, avocado, sesame, wonton crisp",
              "es": "Atún de aleta amarilla, aguacate, sésamo, crujiente de wonton",
              "zh-CN": "黄鳍金枪鱼、牛油果、芝麻、云吞脆片",
              "vi": "Cá ngừ vây vàng, bơ, mè, bánh wonton giòn",
              "tl": "Yellowfin tuna, avocado, sesame, wonton crisp"
            },
            "price": 26,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "crispy-calamari-5",
            "name": {
              "en": "Crispy Calamari",
              "es": "Calamares Crujientes",
              "zh-CN": "香酥鱿鱼",
              "vi": "Mực Chiên Giòn",
              "tl": "Malutong na Pusit"
            },
            "description": {
              "en": "Tamarind dipping sauce, scallion",
              "es": "Salsa para dipear de tamarindo, cebolleta",
              "zh-CN": "罗望子蘸酱、葱花",
              "vi": "Sốt chấm me, hành lá",
              "tl": "Tamarind dipping sauce, sibuyas na mura"
            },
            "price": 22,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "vegetable-spring-rolls-6",
            "name": {
              "en": "Vegetable Spring Rolls",
              "es": "Rollitos de Primavera de Verduras",
              "zh-CN": "蔬菜春卷",
              "vi": "Chả Giò Chay",
              "tl": "Vegetable Spring Rolls"
            },
            "description": {
              "en": "Tofu, taro, glass noodles, mushroom, sweet soy",
              "es": "Tofu, taro, fideos de celofán, champiñón, soja dulce",
              "zh-CN": "豆腐、香芋、粉丝、蘑菇、甜酱油",
              "vi": "Đậu hũ, khoai môn, miến, nấm, xì dầu ngọt",
              "tl": "Tofu, taro, glass noodles, mushroom, sweet soy"
            },
            "price": 18,
            "dietaryTags": [
              "vegetarian",
              "vegan"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "chicken-satay-7",
            "name": {
              "en": "Chicken Satay",
              "es": "Satay de Pollo",
              "zh-CN": "鸡肉沙爹",
              "vi": "Gà Xiên Nướng",
              "tl": "Chicken Satay"
            },
            "description": {
              "en": "Grilled chicken skewers, peanut sauce, cucumber pickle",
              "es": "Brochetas de pollo a la parrilla, salsa de maní, pepino encurtido",
              "zh-CN": "烤鸡肉串、花生酱、腌黄瓜",
              "vi": "Gà xiên nướng, sốt đậu phộng, dưa leo ngâm",
              "tl": "Grilled chicken skewers, peanut sauce, cucumber pickle"
            },
            "price": 19,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "shrimp-summer-rolls-8",
            "name": {
              "en": "Shrimp Summer Rolls",
              "es": "Rollitos de Verano de Camarones",
              "zh-CN": "鲜虾越南春卷",
              "vi": "Gỏi Cuốn Tôm",
              "tl": "Shrimp Summer Rolls"
            },
            "description": {
              "en": "Rice paper, shrimp, vermicelli, mint, peanut hoisin sauce",
              "es": "Papel de arroz, camarones, fideos de arroz, menta, salsa hoisin de maní",
              "zh-CN": "米纸、鲜虾、粉丝、薄荷、花生海鲜酱",
              "vi": "Bánh tráng, tôm, bún, bạc hà, sốt hoisin đậu phộng",
              "tl": "Rice paper, shrimp, vermicelli, mint, peanut hoisin sauce"
            },
            "price": 18,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          }
        ]
      },
      {
        "id": "entrees-2",
        "name": {
          "en": "Entrees",
          "es": "Platos principales",
          "zh-CN": "主菜",
          "vi": "Món chính",
          "tl": "Pangunahing ulam"
        },
        "items": [
          {
            "id": "caramelized-black-cod-1",
            "name": {
              "en": "Caramelized Black Cod",
              "es": "Bacalao Negro Caramelizado",
              "zh-CN": "焦糖黑鳕鱼",
              "vi": "Cá Tuyết Kho Tộ",
              "tl": "Caramelized Black Cod"
            },
            "description": {
              "en": "Sautéed shiitake mushrooms, baby bok choy, ginger soy",
              "es": "Hongos shiitake salteados, baby bok choy, soja con jengibre",
              "zh-CN": "炒香菇、小白菜、姜汁酱油",
              "vi": "Nấm hương xào, cải bó xôi baby, xì dầu gừng",
              "tl": "Sautéed shiitake mushrooms, baby bok choy, ginger soy"
            },
            "price": 46,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "shaking-beef-2",
            "name": {
              "en": "Shaking Beef",
              "es": "Lomo Salteado (Shaking Beef)",
              "zh-CN": "摇摇牛肉",
              "vi": "Bò Lúc Lắc",
              "tl": "Shaking Beef"
            },
            "description": {
              "en": "Wok-seared filet mignon, watercress, red onion, lime pepper vinaigrette",
              "es": "Filet mignon salteado al wok, berro, cebolla morada, vinagreta de lima y pimienta",
              "zh-CN": "炒菲力牛排、西洋菜、红洋葱、青柠胡椒油醋汁",
              "vi": "Thịt thăn bò xào wok, cải xoong, hành tím, sốt chanh tiêu",
              "tl": "Wok-seared filet mignon, watercress, red onion, lime pepper vinaigrette"
            },
            "price": 48,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "lemongrass-chicken-3",
            "name": {
              "en": "Lemongrass Chicken",
              "es": "Pollo al Limoncillo",
              "zh-CN": "香茅鸡",
              "vi": "Gà Xào Sả Ớt",
              "tl": "Lemongrass Chicken"
            },
            "description": {
              "en": "Organic chicken breast, chili, shallots, garlic, lemongrass sauce",
              "es": "Pechuga de pollo orgánica, chile, chalotas, ajo, salsa de limoncillo",
              "zh-CN": "有机鸡胸肉、辣椒、红葱头、大蒜、香茅酱",
              "vi": "Ức gà hữu cơ, ớt, hành củ, tỏi, sốt sả",
              "tl": "Organic chicken breast, chili, shallots, garlic, lemongrass sauce"
            },
            "price": 34,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "wok-seared-halibut-4",
            "name": {
              "en": "Wok Seared Halibut",
              "es": "Halibut al Wok",
              "zh-CN": "锅烧大比目鱼",
              "vi": "Cá Bơn Xào Wok",
              "tl": "Wok Seared Halibut"
            },
            "description": {
              "en": "Jumbo lump crab, asparagus, yellow curry sauce",
              "es": "Cangrejo jumbo, espárragos, salsa de curry amarillo",
              "zh-CN": "大块蟹肉、芦笋、黄咖喱酱",
              "vi": "Thịt cua biển, măng tây, sốt cà ri vàng",
              "tl": "Jumbo lump crab, asparagus, yellow curry sauce"
            },
            "price": 44,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "crispy-whole-flounder-5",
            "name": {
              "en": "Crispy Whole Flounder",
              "es": "Lenguado Entero Crujiente",
              "zh-CN": "香酥全鲽鱼",
              "vi": "Cá Bơn Chiên Giòn",
              "tl": "Crispy Whole Flounder"
            },
            "description": {
              "en": "Spicy sweet and sour garlic sauce",
              "es": "Salsa de ajo agridulce picante",
              "zh-CN": "香辣糖醋蒜泥酱",
              "vi": "Sốt tỏi chua ngọt cay",
              "tl": "Spicy sweet and sour garlic sauce"
            },
            "price": 52,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "tamarind-glazed-pork-chop-6",
            "name": {
              "en": "Tamarind Glazed Pork Chop",
              "es": "Chuleta de Cerdo Glaseada con Tamarindo",
              "zh-CN": "罗望子酱猪排",
              "vi": "Sườn Heo Sốt Me",
              "tl": "Tamarind Glazed Pork Chop"
            },
            "description": {
              "en": "Crispy Kurobuta pork chop, caramelized tamarind glaze, Asian pear slaw",
              "es": "Chuleta de cerdo Kurobuta crujiente, glaseado de tamarindo caramelizado, ensalada de pera asiática",
              "zh-CN": "香酥黑豚猪排、焦糖罗望子酱、亚洲梨沙拉",
              "vi": "Sườn heo Kurobuta giòn, sốt me caramel, gỏi lê châu Á",
              "tl": "Crispy Kurobuta pork chop, caramelized tamarind glaze, Asian pear slaw"
            },
            "price": 42,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "wok-tossed-rice-noodles-7",
            "name": {
              "en": "Wok Tossed Rice Noodles",
              "es": "Fideos de Arroz Salteados al Wok",
              "zh-CN": "炒河粉",
              "vi": "Phở Xào",
              "tl": "Wok Tossed Rice Noodles"
            },
            "description": {
              "en": "Tofu, bean sprouts, scallions, peanuts, tamarind sauce",
              "es": "Tofu, brotes de soja, cebollitas, maní, salsa de tamarindo",
              "zh-CN": "豆腐、豆芽、葱、花生、罗望子酱",
              "vi": "Đậu hũ, giá đỗ, hành lá, đậu phộng, sốt me",
              "tl": "Tofu, bean sprouts, scallions, peanuts, tamarind sauce"
            },
            "price": 28,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "saffron-coconut-rice-8",
            "name": {
              "en": "Saffron Coconut Rice",
              "es": "Arroz con Coco y Azafrán",
              "zh-CN": "藏红花椰香饭",
              "vi": "Cơm Dừa Nghệ Tây",
              "tl": "Saffron Coconut Rice"
            },
            "description": {
              "en": "Jasmine rice, coconut milk, lemongrass, saffron",
              "es": "Arroz jazmín, leche de coco, limoncillo, azafrán",
              "zh-CN": "茉莉香米、椰奶、香茅、藏红花",
              "vi": "Cơm nhài, nước cốt dừa, sả, nghệ tây",
              "tl": "Jasmine rice, coconut milk, lemongrass, saffron"
            },
            "price": 12,
            "dietaryTags": [
              "vegetarian",
              "vegan",
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          }
        ]
      },
      {
        "id": "drinks-3",
        "name": {
          "en": "Drinks",
          "es": "Bebidas",
          "zh-CN": "饮料",
          "vi": "Đồ uống",
          "tl": "Inumin"
        },
        "items": [
          {
            "id": "saigon-sunset-1",
            "name": {
              "en": "Saigon Sunset",
              "es": "Atardecer de Saigón",
              "zh-CN": "西贡日落",
              "vi": "Hoàng Hôn Sài Gòn",
              "tl": "Saigon Sunset"
            },
            "description": {
              "en": "Vodka, passion fruit, lime, ginger beer",
              "es": "Vodka, maracuyá, lima, cerveza de jengibre",
              "zh-CN": "伏特加、百香果、青柠、姜汁啤酒",
              "vi": "Vodka, chanh dây, chanh, bia gừng",
              "tl": "Vodka, passion fruit, lime, ginger beer"
            },
            "price": 18,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "hanoi-old-fashioned-2",
            "name": {
              "en": "Hanoi Old Fashioned",
              "es": "Hanoi Old Fashioned",
              "zh-CN": "河内老式鸡尾酒",
              "vi": "Hanoi Old Fashioned",
              "tl": "Hanoi Old Fashioned"
            },
            "description": {
              "en": "Bourbon, angostura bitters, star anise, palm sugar",
              "es": "Bourbon, amargo de angostura, anís estrellado, azúcar de palma",
              "zh-CN": "波旁威士忌、安格ostura苦精、八角、棕榈糖",
              "vi": "Bourbon, rượu đắng angostura, hoa hồi, đường thốt nốt",
              "tl": "Bourbon, angostura bitters, star anise, palm sugar"
            },
            "price": 19,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "mekong-mule-3",
            "name": {
              "en": "Mekong Mule",
              "es": "Mekong Mule",
              "zh-CN": "湄公河骡子",
              "vi": "Mekong Mule",
              "tl": "Mekong Mule"
            },
            "description": {
              "en": "Vietnamese coffee infused rum, lime, ginger beer",
              "es": "Ron infusionado con café vietnamita, lima, cerveza de jengibre",
              "zh-CN": "越南咖啡浸泡朗姆酒、青柠、姜汁啤酒",
              "vi": "Rum ngâm cà phê Việt Nam, chanh, bia gừng",
              "tl": "Vietnamese coffee infused rum, lime, ginger beer"
            },
            "price": 18,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "saigon-sling-4",
            "name": {
              "en": "Saigon Sling",
              "es": "Saigon Sling",
              "zh-CN": "西贡司令",
              "vi": "Saigon Sling",
              "tl": "Saigon Sling"
            },
            "description": {
              "en": "Gin, bénédictine, cherry liqueur, lime, pineapple",
              "es": "Ginebra, bénédictine, licor de cereza, lima, piña",
              "zh-CN": "金酒、班尼狄克汀、樱桃利口酒、青柠、菠萝",
              "vi": "Gin, rượu bénédictine, rượu mùi anh đào, chanh, dứa",
              "tl": "Gin, bénédictine, cherry liqueur, lime, pineapple"
            },
            "price": 19,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "indochine-cooler-5",
            "name": {
              "en": "Indochine Cooler",
              "es": "Bebida Refrescante Indochine",
              "zh-CN": "印度支那冰饮",
              "vi": "Indochine Cooler",
              "tl": "Indochine Cooler"
            },
            "description": {
              "en": "Cucumber, lemongrass, mint, lime, club soda",
              "es": "Pepino, limoncillo, menta, lima, soda",
              "zh-CN": "黄瓜、香茅、薄荷、青柠、苏打水",
              "vi": "Dưa leo, sả, bạc hà, chanh, nước soda",
              "tl": "Cucumber, lemongrass, mint, lime, club soda"
            },
            "price": 12,
            "dietaryTags": [
              "vegetarian",
              "vegan",
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "vietnamese-iced-coffee-6",
            "name": {
              "en": "Vietnamese Iced Coffee",
              "es": "Café Helado Vietnamita",
              "zh-CN": "越南冰咖啡",
              "vi": "Cà Phê Sữa Đá",
              "tl": "Vietnamese Iced Coffee"
            },
            "description": {
              "en": "Dark roast drip coffee, sweetened condensed milk",
              "es": "Café filtrado de tueste oscuro, leche condensada azucarada",
              "zh-CN": "深烘焙滴漏咖啡、甜炼乳",
              "vi": "Cà phê phin rang đậm, sữa đặc có đường",
              "tl": "Dark roast drip coffee, sweetened condensed milk"
            },
            "price": 9,
            "dietaryTags": [
              "vegetarian",
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          }
        ]
      },
      {
        "id": "desserts-4",
        "name": {
          "en": "Desserts",
          "es": "Postres",
          "zh-CN": "甜点",
          "vi": "Tráng miệng",
          "tl": "Mga Dessert"
        },
        "items": [
          {
            "id": "banana-beignets-1",
            "name": {
              "en": "Banana Beignets",
              "es": "Buñuelos de Plátano",
              "zh-CN": "香蕉贝奈特饼",
              "vi": "Bánh Chuối Chiên",
              "tl": "Banana Beignets"
            },
            "description": {
              "en": "Caramel, vanilla bean ice cream",
              "es": "Caramelo, helado de vainilla en grano",
              "zh-CN": "焦糖、香草豆冰淇淋",
              "vi": "Caramel, kem vani",
              "tl": "Caramel, vanilla bean ice cream"
            },
            "price": 16,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "vietnamese-coffee-tiramisu-2",
            "name": {
              "en": "Vietnamese Coffee Tiramisu",
              "es": "Tiramisú de Café Vietnamita",
              "zh-CN": "越南咖啡提拉米苏",
              "vi": "Tiramisu Cà Phê Việt Nam",
              "tl": "Vietnamese Coffee Tiramisu"
            },
            "description": {
              "en": "Mascarpone, Vietnamese coffee, ladyfingers, cocoa",
              "es": "Mascarpone, café vietnamita, bizcochos de soletilla, cacao",
              "zh-CN": "马斯卡彭奶酪、越南咖啡、手指饼干、可可粉",
              "vi": "Phô mai mascarpone, cà phê Việt Nam, bánh sampa, cacao",
              "tl": "Mascarpone, Vietnamese coffee, ladyfingers, cocoa"
            },
            "price": 15,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "mango-sticky-rice-3",
            "name": {
              "en": "Mango Sticky Rice",
              "es": "Arroz Glutinoso con Mango",
              "zh-CN": "芒果糯米饭",
              "vi": "Xôi Xoài",
              "tl": "Mango Sticky Rice"
            },
            "description": {
              "en": "Sweet sticky rice, fresh mango, coconut cream, toasted sesame",
              "es": "Arroz glutinoso dulce, mango fresco, crema de coco, sésamo tostado",
              "zh-CN": "甜糯米、新鲜芒果、椰浆、烤芝麻",
              "vi": "Xôi ngọt, xoài tươi, nước cốt dừa, mè rang",
              "tl": "Sweet sticky rice, fresh mango, coconut cream, toasted sesame"
            },
            "price": 15,
            "dietaryTags": [
              "vegetarian",
              "vegan",
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "chocolate-lava-cake-4",
            "name": {
              "en": "Chocolate Lava Cake",
              "es": "Pastel de Chocolate Lava",
              "zh-CN": "熔岩巧克力蛋糕",
              "vi": "Bánh Socola Tan Chảy",
              "tl": "Chocolate Lava Cake"
            },
            "description": {
              "en": "Dark chocolate cake, molten center, coconut ice cream",
              "es": "Pastel de chocolate oscuro, centro fundido, helado de coco",
              "zh-CN": "黑巧克力蛋糕、流心夹心、椰子冰淇淋",
              "vi": "Bánh socola đen, nhân tan chảy, kem dừa",
              "tl": "Dark chocolate cake, molten center, coconut ice cream"
            },
            "price": 17,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          }
        ]
      }
    ]
  }
];
