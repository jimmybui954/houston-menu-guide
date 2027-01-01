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
    "id": "weights-measures-houston",
    "name": "Weights + Measures",
    "city": "Houston",
    "state": "TX",
    "neighborhood": "Midtown",
    "zip": "77002",
    "address": "2808 Caroline St",
    "phone": "(713) 654-1970",
    "openingHours": {
      "mon": {
        "open": "08:00",
        "close": "22:00"
      },
      "tue": {
        "open": "08:00",
        "close": "22:00"
      },
      "wed": {
        "open": "08:00",
        "close": "22:00"
      },
      "thu": {
        "open": "08:00",
        "close": "22:00"
      },
      "fri": {
        "open": "08:00",
        "close": "23:00"
      },
      "sat": {
        "open": "08:00",
        "close": "23:00"
      },
      "sun": {
        "open": "08:00",
        "close": "22:00"
      }
    },
    "lastVerified": "2027-01-01",
    "sourceUrl": "https://weights-measures.com/",
    "isPlaceholder": false,
    "categories": [
      {
        "id": "bakery-1",
        "name": {
          "en": "Bakery",
          "es": "Panadería",
          "zh-CN": "面包房",
          "vi": "Tiệm bánh",
          "tl": "Panaderya"
        },
        "items": [
          {
            "id": "croissant-1",
            "name": {
              "en": "Croissant",
              "es": "Cruasán",
              "zh-CN": "牛角面包",
              "vi": "Bánh sừng bò",
              "tl": "Croissant"
            },
            "description": {
              "en": "Flaky, buttery French pastry baked fresh daily.",
              "es": "Pastel francés hojaldrado y mantecoso horneado fresco todos los días.",
              "zh-CN": "每天新鲜烘焙的酥脆黄油法式糕点。",
              "vi": "Bánh ngọt kiểu Pháp giòn, thơm béo vị bơ nướng tươi mỗi ngày.",
              "tl": "Malutong at may mantikilya na French pastry na sariwang hinurno araw-araw."
            },
            "price": 4.5,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "chocolate-croissant-2",
            "name": {
              "en": "Chocolate Croissant",
              "es": "Cruasán de Chocolate",
              "zh-CN": "巧克力牛角面包",
              "vi": "Bánh sừng bò sô cô la",
              "tl": "Chocolate Croissant"
            },
            "description": {
              "en": "Classic croissant filled with rich dark chocolate.",
              "es": "Cruasán clásico relleno de rico chocolate oscuro.",
              "zh-CN": "夹有浓郁黑巧克力的经典牛角面包。",
              "vi": "Bánh sừng bò cổ điển nhân sô cô la đen đậm đà.",
              "tl": "Klasikong croissant na puno ng masaganang dark chocolate."
            },
            "price": 5,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "cinnamon-roll-3",
            "name": {
              "en": "Cinnamon Roll",
              "es": "Rollo de Canela",
              "zh-CN": "肉桂卷",
              "vi": "Bánh cuộn quế",
              "tl": "Cinnamon Roll"
            },
            "description": {
              "en": "Soft sweet dough rolled with cinnamon and topped with icing.",
              "es": "Masa dulce suave enrollada con canela y cubierta con glaseado.",
              "zh-CN": "卷有肉桂并淋上糖霜的软甜面团。",
              "vi": "Bột ngọt mềm cuộn quế và phủ kem đường.",
              "tl": "Malambot at matamis na masa na may cinnamon at may icing sa ibabaw."
            },
            "price": 5.5,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "sourdough-bread-4",
            "name": {
              "en": "Sourdough Bread",
              "es": "Pan de Masa Madre",
              "zh-CN": "酸面包",
              "vi": "Bánh mì chua",
              "tl": "Sourdough Bread"
            },
            "description": {
              "en": "Artisan fermented sourdough loaf with a crispy crust.",
              "es": "Pan de masa madre fermentado artesanal con corteza crujiente.",
              "zh-CN": "带有脆皮的手工发酵酸面包。",
              "vi": "Ổ bánh mì chua lên men thủ công với lớp vỏ giòn.",
              "tl": "Artisan fermented sourdough loaf na may malutong na balat."
            },
            "price": 8,
            "dietaryTags": [
              "vegetarian",
              "vegan"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "blueberry-muffin-5",
            "name": {
              "en": "Blueberry Muffin",
              "es": "Muffin de Arándanos",
              "zh-CN": "蓝莓松饼",
              "vi": "Bánh muffin việt quất",
              "tl": "Blueberry Muffin"
            },
            "description": {
              "en": "Moist muffin packed with fresh blueberries and a crumb topping.",
              "es": "Muffin húmedo repleto de arándanos frescos y cubierta de migajas.",
              "zh-CN": "塞满新鲜蓝莓和碎屑顶层的湿润松饼。",
              "vi": "Bánh muffin ẩm chứa đầy việt quất tươi và lớp phủ vụn bánh.",
              "tl": "Basang muffin na puno ng sariwang blueberries at may crumb topping."
            },
            "price": 4,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          }
        ]
      },
      {
        "id": "starters-small-plates-2",
        "name": {
          "en": "Starters & Small Plates",
          "es": "Entrantes y Platos Pequeños",
          "zh-CN": "开胃菜与小吃",
          "vi": "Khai vị & Món nhỏ",
          "tl": "Pampagana at Maliliit na Pinggan"
        },
        "items": [
          {
            "id": "guacamole-chips-1",
            "name": {
              "en": "Guacamole & Chips",
              "es": "Guacamole y Chips",
              "zh-CN": "鳄梨酱配玉米片",
              "vi": "Guacamole & Khoai tây chiên",
              "tl": "Guacamole at Chips"
            },
            "description": {
              "en": "Freshly mashed avocados, lime, cilantro, served with house tortilla chips.",
              "es": "Aguacates triturados frescos, lima, cilantro, servidos con totopos caseros.",
              "zh-CN": "新鲜捣碎的牛油果、青柠、香菜，配以自制玉米片。",
              "vi": "Bơ nghiền tươi, chanh, rau mùi, ăn kèm bánh tortilla chiên giòn nhà làm.",
              "tl": "Sariwang minasang abukado, dayap, cilantro, at hinahain kasama ang house tortilla chips."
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
            "id": "crispy-calamari-2",
            "name": {
              "en": "Crispy Calamari",
              "es": "Calamares Crujientes",
              "zh-CN": "香酥鱿鱼",
              "vi": "Mực chiên giòn",
              "tl": "Crispy Calamari"
            },
            "description": {
              "en": "Lightly fried squid served with spicy aioli and fresh lemon.",
              "es": "Calamares ligeramente fritos servidos con alioli picante y limón fresco.",
              "zh-CN": "微炸鱿鱼，配香辣蒜泥蛋黄酱和新鲜柠檬。",
              "vi": "Mực chiên giòn nhẹ ăn kèm sốt aioli cay và chanh tươi.",
              "tl": "Bahagyang pinirito na pusit na hinahain kasama ang maanghang na aioli at sariwang lemon."
            },
            "price": 16,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "charred-shishito-peppers-3",
            "name": {
              "en": "Charred Shishito Peppers",
              "es": "Pimientos Shishito tatemados",
              "zh-CN": "烤狮子唐辛子",
              "vi": "Ớt Shishito nướng cháy",
              "tl": "Charred Shishito Peppers"
            },
            "description": {
              "en": "Blistered shishito peppers tossed with sea salt and lime.",
              "es": "Pimientos shishito ampollados mezclados con sal marina y lima.",
              "zh-CN": "起泡的狮子唐辛子，拌以海盐和青柠。",
              "vi": "Ớt shishito phồng rộp trộn với muối biển và chanh.",
              "tl": "Nag-blister na shishito peppers na hinaluan ng sea salt at dayap."
            },
            "price": 11,
            "dietaryTags": [
              "vegetarian",
              "vegan",
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "local-burrata-4",
            "name": {
              "en": "Local Burrata",
              "es": "Burrata Local",
              "zh-CN": "本地布拉塔奶酪",
              "vi": "Phô mai Burrata địa phương",
              "tl": "Lokal na Burrata"
            },
            "description": {
              "en": "Served with seasonal fruit, grilled bread, and balsamic glaze.",
              "es": "Servido con fruta de temporada, pan tostado y glaseado balsámico.",
              "zh-CN": "配以时令水果、烤面包和香醋糖浆。",
              "vi": "Phục vụ kèm trái cây theo mùa, bánh mì nướng và sốt giấm balsamic.",
              "tl": "Hinahain kasama ang prutas sa panahon, inihaw na tinapay, at balsamic glaze."
            },
            "price": 18,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "soup-of-the-day-5",
            "name": {
              "en": "Soup of the Day",
              "es": "Sopa del Día",
              "zh-CN": "今日例汤",
              "vi": "Súp trong ngày",
              "tl": "Sabaw ng Araw"
            },
            "description": {
              "en": "Chef's daily rotating seasonal soup creation.",
              "es": "Creación de sopa de temporada rotativa diaria del chef.",
              "zh-CN": "主厨每日轮换的时令汤品。",
              "vi": "Món súp theo mùa thay đổi mỗi ngày của đầu bếp.",
              "tl": "Pang-araw-araw na nilikhang sabaw ng chef na ayon sa panahon."
            },
            "price": 9,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          }
        ]
      },
      {
        "id": "mains-3",
        "name": {
          "en": "Mains",
          "es": "Platos Principales",
          "zh-CN": "主菜",
          "vi": "Món chính",
          "tl": "Mga Pangunahing Pinggan"
        },
        "items": [
          {
            "id": "w-m-cheeseburger-1",
            "name": {
              "en": "W+M Cheeseburger",
              "es": "Hamburguesa con Queso W+M",
              "zh-CN": "W+M 芝士汉堡",
              "vi": "Burger phô mai W+M",
              "tl": "W+M Cheeseburger"
            },
            "description": {
              "en": "Double beef patty, American cheese, special sauce, lettuce, tomato, brioche bun.",
              "es": "Doble carne de res, queso americano, salsa especial, lechuga, tomate, pan brioche.",
              "zh-CN": "双层牛肉饼、美式奶酪、特制酱汁、生菜、番茄、布里欧修面包。",
              "vi": "Hai lớp thịt bò, phô mai Mỹ, sốt đặc biệt, xà lách, cà chua, bánh mì brioche.",
              "tl": "Dobleng patty ng baka, American cheese, espesyal na salsa, lettuce, kamatis, brioche bun."
            },
            "price": 18.5,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "wood-fired-roasted-chicken-2",
            "name": {
              "en": "Wood-Fired Roasted Chicken",
              "es": "Pollo Asado a la Leña",
              "zh-CN": "木火烤鸡",
              "vi": "Gà quay củi",
              "tl": "Wood-Fired Roasted Chicken"
            },
            "description": {
              "en": "Half chicken, garlic herb butter, roasted root vegetables.",
              "es": "Medio pollo, mantequilla de hierbas y ajo, verduras de raíz asadas.",
              "zh-CN": "半只鸡、大蒜香草黄油、烤根茎蔬菜。",
              "vi": "Nửa con gà, bơ tỏi thảo mộc, rau củ nướng.",
              "tl": "Kalahating manok, garlic herb butter, inihaw na root vegetables."
            },
            "price": 28,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "pan-seared-salmon-3",
            "name": {
              "en": "Pan-Seared Salmon",
              "es": "Salmón a la Plancha",
              "zh-CN": "煎三文鱼",
              "vi": "Cá hồi áp chảo",
              "tl": "Pan-Seared Salmon"
            },
            "description": {
              "en": "Fresh Atlantic salmon, quinoa salad, lemon-dill vinaigrette.",
              "es": "Salmón atlántico fresco, ensalada de quinua, vinagreta de limón y eneldo.",
              "zh-CN": "新鲜大西洋三文鱼、藜麦沙拉、柠檬莳萝油醋汁。",
              "vi": "Cá hồi Đại Tây Dương tươi, salad hạt diêm mạch, sốt chanh thì là.",
              "tl": "Sariwang Atlantic salmon, quinoa salad, lemon-dill vinaigrette."
            },
            "price": 32,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "rigatoni-bolognese-4",
            "name": {
              "en": "Rigatoni Bolognese",
              "es": "Rigatoni a la Boloñesa",
              "zh-CN": "贝壳粉肉酱面",
              "vi": "Mì Rigatoni sốt thịt bò băm",
              "tl": "Rigatoni Bolognese"
            },
            "description": {
              "en": "Slow-cooked beef and pork ragu, parmesan cheese, fresh herbs.",
              "es": "Ragú de res y cerdo cocinado a fuego lento, queso parmesano, hierbas frescas.",
              "zh-CN": "慢炖牛肉猪肉肉酱、帕玛森奶酪、新鲜香草。",
              "vi": "Sốt ragu bò và heo nấu chậm, phô mai parmesan, thảo mộc tươi.",
              "tl": "Mabagal na nilutong beef at pork ragu, parmesan cheese, sariwang herbs."
            },
            "price": 24,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "mushroom-risotto-5",
            "name": {
              "en": "Mushroom Risotto",
              "es": "Risotto de Hongos",
              "zh-CN": "蘑菇烩饭",
              "vi": "Cơm Ý nấm",
              "tl": "Mushroom Risotto"
            },
            "description": {
              "en": "Arborio rice, wild mushrooms, truffle oil, pecorino cheese.",
              "es": "Arroz arborio, setas silvestres, aceite de trufa, queso pecorino.",
              "zh-CN": "意大利白米饭、野生菌菇、松露油、佩科里诺奶酪。",
              "vi": "Gạo Arborio, nấm dại, dầu nấm truffle, phô mai pecorino.",
              "tl": "Arborio rice, wild mushrooms, truffle oil, pecorino cheese."
            },
            "price": 22,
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
        "id": "wood-fired-pizzas-4",
        "name": {
          "en": "Wood-Fired Pizzas",
          "es": "Pizzas al Horno de Leña",
          "zh-CN": "木火烤披萨",
          "vi": "Pizza nướng lò củi",
          "tl": "Wood-Fired Pizzas"
        },
        "items": [
          {
            "id": "margherita-pizza-1",
            "name": {
              "en": "Margherita Pizza",
              "es": "Pizza Margarita",
              "zh-CN": "玛格丽特披萨",
              "vi": "Pizza Margherita",
              "tl": "Margherita Pizza"
            },
            "description": {
              "en": "San Marzano tomato sauce, fresh mozzarella, basil, extra virgin olive oil.",
              "es": "Salsa de tomate San Marzano, mozzarella fresca, albahaca, aceite de oliva virgen extra.",
              "zh-CN": "圣玛zano番茄酱、新鲜马苏里拉奶酪、罗勒、特级初榨橄榄油。",
              "vi": "Sốt cà chua San Marzano, phô mai mozzarella tươi, húng quế, dầu ô liu nguyên chất.",
              "tl": "San Marzano tomato sauce, sariwang mozzarella, basil, extra virgin olive oil."
            },
            "price": 16,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "pepperoni-pizza-2",
            "name": {
              "en": "Pepperoni Pizza",
              "es": "Pizza de Pepperoni",
              "zh-CN": "意式辣香肠披萨",
              "vi": "Pizza xúc xích Ý Pepperoni",
              "tl": "Pepperoni Pizza"
            },
            "description": {
              "en": "Tomato sauce, mozzarella, spicy pepperoni, hot honey drizzle.",
              "es": "Salsa de tomate, mozzarella, pepperoni picante, chorrito de miel picante.",
              "zh-CN": "番茄酱、马苏里拉奶酪、香辣意式香肠、辣蜂蜜淋汁。",
              "vi": "Sốt cà chua, phô mai mozzarella, xúc xích cay, rưới mật ong cay.",
              "tl": "Tomato sauce, mozzarella, maanghang na pepperoni, mainit na honey drizzle."
            },
            "price": 19,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "mushroom-truffle-pizza-3",
            "name": {
              "en": "Mushroom & Truffle Pizza",
              "es": "Pizza de Hongos y Trufa",
              "zh-CN": "蘑菇松露披萨",
              "vi": "Pizza nấm & Truffle",
              "tl": "Mushroom & Truffle Pizza"
            },
            "description": {
              "en": "Fontina cheese, roasted mushrooms, thyme, truffle cream.",
              "es": "Queso fontina, champiñones asados, tomillo, crema de trufa.",
              "zh-CN": "丰缇娜奶酪、烤蘑菇、百里香、松露奶油。",
              "vi": "Phô mai Fontina, nấm nướng, cỏ xạ hương, kem truffle.",
              "tl": "Fontina cheese, inihaw na mushroom, thyme, truffle cream."
            },
            "price": 21,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "proscuitto-arugula-pizza-4",
            "name": {
              "en": "Proscuitto & Arugula Pizza",
              "es": "Pizza de Prosciutto y Rúcula",
              "zh-CN": "帕尔玛火腿芝麻菜披萨",
              "vi": "Pizza thịt nguội Prosciutto & Xà lách arugula",
              "tl": "Prosciutto & Arugula Pizza"
            },
            "description": {
              "en": "Mozzarella, topped with fresh arugula, prosciutto di Parma, shaved parmesan.",
              "es": "Mozzarella, cubierta con rúcula fresca, prosciutto di Parma, parmesano rallado.",
              "zh-CN": "马苏里拉奶酪，铺上新鲜芝麻菜、帕尔玛火腿、帕玛森干酪碎。",
              "vi": "Phô mai mozzarella, phủ xà lách arugula tươi, thịt nguội prosciutto di Parma, phô mai parmesan bào.",
              "tl": "Mozzarella, nilagyan ng sariwang arugula, prosciutto di Parma, gadgad na parmesan."
            },
            "price": 22,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "sausage-fennel-pizza-5",
            "name": {
              "en": "Sausage & Fennel Pizza",
              "es": "Pizza de Salchicha y Hinojo",
              "zh-CN": "香肠茴香披萨",
              "vi": "Pizza xúc xích & Thì là",
              "tl": "Sausage & Fennel Pizza"
            },
            "description": {
              "en": "House pork sausage, roasted fennel, red onion, mozzarella.",
              "es": "Salchicha de cerdo de la casa, hinojo asado, cebolla morada, mozzarella.",
              "zh-CN": "自制猪肉香肠、烤茴香、红洋葱、马苏里拉奶酪。",
              "vi": "Xúc xích heo nhà làm, thì là nướng, hành tím, phô mai mozzarella.",
              "tl": "House pork sausage, inihaw na fennel, pulang sibuyas, mozzarella."
            },
            "price": 20,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          }
        ]
      }
    ]
  },
  {
    "id": "brennan-s-of-houston-houston",
    "name": "Brennan's of Houston",
    "city": "Houston",
    "state": "TX",
    "neighborhood": "Midtown",
    "zip": "77002",
    "address": "3300 Smith St",
    "phone": "(713) 522-9711",
    "openingHours": {
      "mon": {
        "open": "11:00",
        "close": "20:00"
      },
      "tue": {
        "open": "11:00",
        "close": "20:00"
      },
      "wed": {
        "open": "11:00",
        "close": "20:00"
      },
      "thu": {
        "open": "11:00",
        "close": "20:00"
      },
      "fri": {
        "open": "11:00",
        "close": "21:00"
      },
      "sat": {
        "open": "10:00",
        "close": "21:00"
      },
      "sun": {
        "open": "10:00",
        "close": "20:00"
      }
    },
    "lastVerified": "2027-01-01",
    "sourceUrl": "https://www.brennanshouston.com/",
    "isPlaceholder": false,
    "categories": [
      {
        "id": "soup-salads-1",
        "name": {
          "en": "Soup & Salads",
          "es": "Sopas y Ensaladas",
          "zh-CN": "汤与沙拉",
          "vi": "Súp & Salad",
          "tl": "Sabaw at Mga Ensalada"
        },
        "items": [
          {
            "id": "snapping-turtle-soup-1",
            "name": {
              "en": "Snapping Turtle Soup",
              "es": "Sopa de Tortuga",
              "zh-CN": " snapping 龟汤",
              "vi": "Súp Ba Ba",
              "tl": "Sabaw ng Pagong"
            },
            "description": {
              "en": "A Creole tradition with chopped eggs and aged sherry",
              "es": "Una tradición criolla con huevos picados y jerez añejo",
              "zh-CN": "克 Creole 传统，配碎鸡蛋和陈年雪利酒",
              "vi": "Món ăn truyền thống kiểu Creole với trứng băm và rượu sherry lâu năm",
              "tl": "Isang tradisyong Creole na may tinadtad na itlog at lumang sherry"
            },
            "price": 14,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "texas-wild-shrimp-remoulade-2",
            "name": {
              "en": "Texas Wild Shrimp Remoulade",
              "es": "Camarones Salvajes de Texas con Remoulade",
              "zh-CN": "德州野生虾配法国蛋黄酱",
              "vi": "Tôm Hoang Dã Texas Sốt Remoulade",
              "tl": "Goujon ng Hipon sa Texas na may Remoulade"
            },
            "description": {
              "en": "Ablaze with horseradish, avocado, and pickled green tomatoes",
              "es": "Con rábano picante, aguacate y tomates verdes encurtidos",
              "zh-CN": "伴以辣根、牛油果和腌绿西红柿",
              "vi": "Kết hợp với mù tạt ngựa, bơ, và cà chua xanh muối chua",
              "tl": "May kasamang horseradish, abukado, at atsarang berdeng kamatis"
            },
            "price": 17,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "creole-tomato-salad-3",
            "name": {
              "en": "Creole Tomato Salad",
              "es": "Ensalada de Tomate Criollo",
              "zh-CN": "克里奥尔番茄沙拉",
              "vi": "Salad Cà Chua Creole",
              "tl": "Ensalada ng Kamatis na Creole"
            },
            "description": {
              "en": "Heart of palm, Texas peaches, goat cheese, and sugarcane vinaigrette",
              "es": "Corazón de palma, duraznos de Texas, queso de cabra y vinagreta de caña de azúcar",
              "zh-CN": "棕榈心、德州桃子、山羊奶酪和甘蔗油醋汁",
              "vi": "Củ hũ dừa, đào Texas, phô mai dê, và sốt giấm đường mía",
              "tl": "Puso ng palma, mga milokoton mula sa Texas, keso ng kambing, at suka ng tubo"
            },
            "price": 15,
            "dietaryTags": [
              "vegetarian",
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "gulf-seafood-gumbo-4",
            "name": {
              "en": "Gulf Seafood Gumbo",
              "es": "Gumbo de Mariscos del Golfo",
              "zh-CN": "墨西哥湾海鲜秋葵汤",
              "vi": "Súp Hải Sản Vịnh Mexico",
              "tl": "Gumbo ng Seafood sa Golpo"
            },
            "description": {
              "en": "Dark roux, gulf shrimp, blue crab, and long grain rice",
              "es": "Roux oscuro, camarones del golfo, jaiba azul y arroz de grano largo",
              "zh-CN": "深色面糊高汤、海湾虾、蓝蟹和长粒米",
              "vi": "Sốt roux đậm màu, tôm vịnh, cua xanh, và cơm hạt dài",
              "tl": "Madilim na roux, hipon sa golpo, asul na alimango, at mahabang bigas"
            },
            "price": 15,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          }
        ]
      },
      {
        "id": "appetizers-2",
        "name": {
          "en": "Appetizers",
          "es": "Entradas",
          "zh-CN": "开胃菜",
          "vi": "Khai vị",
          "tl": "Pampagana"
        },
        "items": [
          {
            "id": "eggs-sardou-1",
            "name": {
              "en": "Eggs Sardou",
              "es": "Huevos Sardou",
              "zh-CN": "萨尔多水煮蛋",
              "vi": "Trứng Sardou",
              "tl": "Mga Itlog Sardou"
            },
            "description": {
              "en": "Poached eggs, creamed spinach, artichoke bottoms, and hollandaise",
              "es": "Huevos pochados, espinacas a la crema, fondos de alcachofa y salsa holandesa",
              "zh-CN": "水波蛋、奶油菠菜、洋蓟底和荷兰酱",
              "vi": "Trứng chần, cải bó xôi sốt kem, đế atiso, và sốt hollandaise",
              "tl": "Pochadong itlog, creamed spinach, ilalim ng artichoke, at hollandaise"
            },
            "price": 16,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "creole-crawfish-etouffee-2",
            "name": {
              "en": "Creole Crawfish Etouffee",
              "es": "Etouffee de Cangrejo de Río Criollo",
              "zh-CN": "克里奥尔小龙虾浓汤饭",
              "vi": "Món Tôm Hùm đất Sốt Etouffee Creole",
              "tl": "Creole Crawfish Etouffee"
            },
            "description": {
              "en": "Louisiana crawfish tails, trinity vegetables, and buttered rice",
              "es": "Colas de cangrejo de río de Luisiana, verduras trinity y arroz con mantequilla",
              "zh-CN": "路易斯安那小龙虾尾、三位一体蔬菜和黄油饭",
              "vi": "Thịt tôm hùm đất Louisiana, rau củ truyền thống, và cơm bơ",
              "tl": "Mga buntot ng crawfish mula Louisiana, mga gulay na trinity, at kaning may mantikilya"
            },
            "price": 22,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "crispy-boudin-balls-3",
            "name": {
              "en": "Crispy Boudin Balls",
              "es": "Bolitas Crujientes de Boudin",
              "zh-CN": "脆皮布丁香肠丸",
              "vi": "Bánh Boudin Chiên Giòn",
              "tl": "Malutong na Boudin Balls"
            },
            "description": {
              "en": "Pork and rice sausage with pepper jelly and pickled mustard seeds",
              "es": "Salchicha de cerdo y arroz con gelatina de pimienta y semillas de mostaza encurtidas",
              "zh-CN": "猪肉大米香肠配辣椒果冻和腌芥菜籽",
              "vi": "Xúc xích heo và gạo với thạch ớt và hạt mù tạt muối chua",
              "tl": "Sausage ng baboy at kanin na may jelly ng silya at atsarang buto ng mustasa"
            },
            "price": 16,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "gulf-fish-ceviche-4",
            "name": {
              "en": "Gulf Fish Ceviche",
              "es": "Ceviche de Pescado del Golfo",
              "zh-CN": "墨西哥湾鲜鱼生",
              "vi": "Gỏi Cá Biển Vịnh Mexico",
              "tl": "Ceviche ng Isda sa Golpo"
            },
            "description": {
              "en": "Citrus marinated fish, sweet peppers, cilantro, and plantain chips",
              "es": "Pescado marinado en cítricos, pimientos dulces, cilantro y chips de plátano",
              "zh-CN": "柑橘腌制鱼肉、甜椒、香菜和大蕉片",
              "vi": "Cá ướp nước cam chanh, ớt ngọt, rau mùi, và bánh chuối chiên",
              "tl": "Isdang binabad sa sitrus, matamis na sili, cilantro, at chips ng saging"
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
        "id": "entrees-3",
        "name": {
          "en": "Entrees",
          "es": "Platos Principales",
          "zh-CN": "主菜",
          "vi": "Món Chính",
          "tl": "Mga Pangunahing Pinggan"
        },
        "items": [
          {
            "id": "wood-grilled-redfish-1",
            "name": {
              "en": "Wood Grilled Redfish",
              "es": "Pescado Rojo a la Parrilla de Leña",
              "zh-CN": "木烤红鱼",
              "vi": "Cá Rỏ Nướng Củi",
              "tl": "Inihaw na Redfish sa Kahoy"
            },
            "description": {
              "en": "Jumbo lump crabmeat, garlic butter, and roasted fingerling potatoes",
              "es": "Carne de jaiba jumbo, mantequilla de ajo y papas rostizadas",
              "zh-CN": "特大蟹肉块、蒜香黄油和烤指形土豆",
              "vi": "Thịt cua cục lớn, bơ tỏi, và khoai tây ngón tay nướng",
              "tl": "Malaking piraso ng alimango, mantikilya ng bawang, at inihaw na patatas"
            },
            "price": 46,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "gulf-coast-blue-crab-cakes-2",
            "name": {
              "en": "Gulf Coast Blue Crab Cakes",
              "es": "Tortitas de Jaiba Azul de la Costa del Golfo",
              "zh-CN": "墨西哥湾蓝蟹饼",
              "vi": "Chả Cua Xanh Vịnh Gulf Coast",
              "tl": "Mga Crab Cake ng Asul na Alimango mula sa Golpo"
            },
            "description": {
              "en": "Mirliton slaw, Creole mustard emulsion, and charred lemon",
              "es": "Ensalada de mirliton, emulsión de mostaza criolla y limón carbonizado",
              "zh-CN": "佛手瓜沙拉、克里奥尔芥末乳液和炭烤柠檬",
              "vi": "Salad su su, sốt mù tạt Creole, và chanh nướng cháy",
              "tl": "Mirliton slaw, emulsion ng mustasa na Creole, at sinunog na lemon"
            },
            "price": 38,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "filet-mignon-3",
            "name": {
              "en": "Filet Mignon",
              "es": "Filete Mignon",
              "zh-CN": "菲力牛排",
              "vi": "Thịt Bò Thăn Nội",
              "tl": "Filet Mignon"
            },
            "description": {
              "en": "Truffle butter, potato gratin, and Marchand de Vin sauce",
              "es": "Mantequilla de trufa, gratinado de papa y salsa Marchand de Vin",
              "zh-CN": "松露黄油、土豆焗烤和红酒少司",
              "vi": "Bơ nấm truffle, khoai tây đút lò phô mai, và sốt rượu vang đỏ",
              "tl": "Mantikilya ng truffle, patatas gratin, at sawsawsan ng Marchand de Vin"
            },
            "price": 52,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "creole-pecan-crusted-pork-chop-4",
            "name": {
              "en": "Creole Pecan Crusted Pork Chop",
              "es": "Chuleta de Cerdo Empanizada con Pecanas Criollas",
              "zh-CN": "克里奥尔山核桃酥皮猪排",
              "vi": "Sườn Heo Tẩm Hạt Pecan Kiểu Creole",
              "tl": "Pork Chop na May Balot na Pecan ng Creole"
            },
            "description": {
              "en": "Sweet potato mash, braised collard greens, and Steen's cane syrup glaze",
              "es": "Puré de camote, berzas estofadas y glaseado de jarabe de caña de Steen",
              "zh-CN": "红薯泥、炖羽衣甘蓝和斯蒂恩甘蔗糖浆釉",
              "vi": "Khoai lang nghiền, cải rổ om, và sốt si rô mía Steen",
              "tl": "Mash ng kamote, nilagang collard greens, at glaze ng syrup ng tubo ni Steen"
            },
            "price": 36,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "pan-seared-duck-breast-5",
            "name": {
              "en": "Pan-Seared Duck Breast",
              "es": "Pechuga de Pato Sellada a la Sartén",
              "zh-CN": "香煎鸭胸",
              "vi": "Ức Vịt Áp Chảo",
              "tl": "Pinirito at Sinangag na Dibdib ng Pato"
            },
            "description": {
              "en": "Dirty rice cake, blackberry gastrique, and charred baby carrots",
              "es": "Pastel de arroz sucio, gastrique de zarzamora y zanahorias baby carbonizadas",
              "zh-CN": "污米饼、黑莓果酸酱和炭烤小胡萝卜",
              "vi": "Bánh cơm trộn lòng mề, sốt caramel mâm xôi đen, và cà rốt non nướng",
              "tl": "Keyk ng maruming kanin, gastrique ng blackberry, at sinunog na maliit na karot"
            },
            "price": 42,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "wild-mushroom-pasta-6",
            "name": {
              "en": "Wild Mushroom Pasta",
              "es": "Pasta con Hongos Silvestres",
              "zh-CN": "野生蘑菇意面",
              "vi": "Mì Ý Nấm Hoang Dã",
              "tl": "Pasta na may Wild Mushroom"
            },
            "description": {
              "en": "Housemade fettuccine, forest mushrooms, parmesan, and herb butter",
              "es": "Fettuccine casero, hongos silvestres, parmesano y mantequilla de hierbas",
              "zh-CN": "自制宽面条、森林蘑菇、帕玛森奶酪和香草黄油",
              "vi": "Mì fettuccine nhà làm, nấm rừng, phô mai parmesan, và bơ thảo mộc",
              "tl": "Gawang-bahay na fettuccine, mga kabute sa kagubatan, parmesan, at mantikilya ng damo"
            },
            "price": 28,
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
            "id": "creole-cream-cheesecake-1",
            "name": {
              "en": "Creole Cream Cheesecake",
              "es": "Pay de Queso con Crema Criolla",
              "zh-CN": "克里奥尔奶油芝士蛋糕",
              "vi": "Bánh Phô Mai Kem Creole",
              "tl": "Creole Cream Cheesecake"
            },
            "description": {
              "en": "Graham cracker crust, seasonal fruit compote, and chantilly cream",
              "es": "Costra de galleta Graham, compota de fruta de temporada y crema chantilly",
              "zh-CN": "全麦饼干底、季节水果拼盘和尚蒂伊奶油",
              "vi": "Đế bánh quy graham, mứt trái cây theo mùa, và kem chantilly",
              "tl": "Crust ng graham cracker, kompot ng prutas sa panahon, at chantilly cream"
            },
            "price": 12,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "bananas-foster-2",
            "name": {
              "en": "Bananas Foster",
              "es": "Plátanos Foster",
              "zh-CN": "火焰香蕉冰淇淋",
              "vi": "Chuối Xào Bơ Đường Quế (Bananas Foster)",
              "tl": "Bananas Foster"
            },
            "description": {
              "en": "Flambéed tableside with rum, banana liqueur, and vanilla bean ice cream",
              "es": "Flambeado en la mesa con ron, licor de plátano y helado de vainilla",
              "zh-CN": "在桌边用朗姆酒、香蕉利口酒和香草豆冰淇淋火焰烹制",
              "vi": "Đốt lửa tại bàn với rượu rum, rượu mùi chuối, và kem vani",
              "tl": "Sinindihan sa mesa na may rum, likor ng saging, at sorbetes na vanilla"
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
            "id": "new-orleans-bread-pudding-3",
            "name": {
              "en": "New Orleans Bread Pudding",
              "es": "Pudin de Pan de Nueva Orleans",
              "zh-CN": "新奥尔良面包布丁",
              "vi": "Bánh Pudding Bơ Kiểu New Orleans",
              "tl": "New Orleans Bread Pudding"
            },
            "description": {
              "en": "Bourbon hard sauce, toasted pecans, and raisins",
              "es": "Salsa dura de bourbon, pacas tostadas y pasas",
              "zh-CN": "波旁威士忌硬酱、烤山核桃和葡萄干",
              "vi": "Sốt rượu bourbon, hạt pecan rang, và nho khô",
              "tl": "Bourbon hard sauce, toasted pecans, at pasas"
            },
            "price": 11,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "chocolate-doberge-cake-4",
            "name": {
              "en": "Chocolate Doberge Cake",
              "es": "Pastel Doberge de Chocolate",
              "zh-CN": "巧克力多贝奇蛋糕",
              "vi": "Bánh Doberge Sô Cô La",
              "tl": "Chocolate Doberge Cake"
            },
            "description": {
              "en": "Multi-layered cake with chocolate buttercream and ganache glaze",
              "es": "Pastel de múltiples capas con crema de mantequilla de chocolate y glaseado de ganache",
              "zh-CN": "多层蛋糕，配巧克力奶油霜和甘纳许糖衣",
              "vi": "Bánh nhiều lớp với kem bơ sô cô la và lớp men ganache",
              "tl": "Maraming patong na keyk na may chocolate buttercream at ganache glaze"
            },
            "price": 13,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "pecan-pie-5",
            "name": {
              "en": "Pecan Pie",
              "es": "Pay de Pecanas",
              "zh-CN": "山核桃派",
              "vi": "Bánh Pie Hạt Pecan",
              "tl": "Pecan Pie"
            },
            "description": {
              "en": "Texas pecans, bourbon caramel, and vanilla bean whipped cream",
              "es": "Pacanas de Texas, caramelo de bourbon y crema batida de vainilla",
              "zh-CN": "德州山核桃、波旁焦糖和香草豆鲜奶油",
              "vi": "Hạt pecan Texas, caramel rượu bourbon, và kem tươi vị vani",
              "tl": "Mga pecan mula sa Texas, bourbon caramel, at whipped cream na may vanilla"
            },
            "price": 12,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "lemon-meringue-tart-6",
            "name": {
              "en": "Lemon Meringue Tart",
              "es": "Tarta de Merengue de Limón",
              "zh-CN": "柠檬蛋白霜挞",
              "vi": "Bánh Tart Chanh Meringue",
              "tl": "Lemon Meringue Tart"
            },
            "description": {
              "en": "Meyer lemon curd, toasted Italian meringue, and graham crust",
              "es": "Curd de limón Meyer, merengue italiano tostado y costra de galleta",
              "zh-CN": "迈耶柠檬凝乳、烤意大利蛋白霜和全麦饼干底",
              "vi": "Kem chanh Meyer, lòng trắng trứng đánh bông kiểu Ý nướng, và đế bánh quy",
              "tl": "Curd ng lemon Meyer, toasted Italian meringue, at graham crust"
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
    "id": "axelrad-beer-garden-houston",
    "name": "Axelrad Beer Garden",
    "city": "Houston",
    "state": "TX",
    "neighborhood": "Midtown",
    "zip": "77002",
    "address": "1517 Alabama St",
    "phone": "(713) 598-8815",
    "openingHours": {
      "mon": {
        "open": "14:00",
        "close": "00:00"
      },
      "tue": {
        "open": "14:00",
        "close": "00:00"
      },
      "wed": {
        "open": "14:00",
        "close": "00:00"
      },
      "thu": {
        "open": "14:00",
        "close": "02:00"
      },
      "fri": {
        "open": "14:00",
        "close": "02:00"
      },
      "sat": {
        "open": "12:00",
        "close": "02:00"
      },
      "sun": {
        "open": "12:00",
        "close": "00:00"
      }
    },
    "lastVerified": "2027-01-01",
    "sourceUrl": "https://www.axelradbeergarden.com/",
    "isPlaceholder": false,
    "categories": [
      {
        "id": "pizza-1",
        "name": {
          "en": "Pizza",
          "es": "Pizza",
          "zh-CN": "比萨",
          "vi": "Pizza",
          "tl": "Pizza"
        },
        "items": [
          {
            "id": "cheese-pizza-1",
            "name": {
              "en": "Cheese Pizza",
              "es": "Pizza de Queso",
              "zh-CN": "奶酪比萨",
              "vi": "Pizza Phô Mai",
              "tl": "Pizza ng Keso"
            },
            "description": {
              "en": "Classic mozzarella cheese and tomato sauce",
              "es": "Queso mozzarella clásico y salsa de tomate",
              "zh-CN": "经典马苏里拉奶酪和番茄酱",
              "vi": "Phô mai mozzarella cổ điển và sốt cà chua",
              "tl": "Klasikong mozzarella cheese at tomato sauce"
            },
            "price": 10,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "pepperoni-pizza-2",
            "name": {
              "en": "Pepperoni Pizza",
              "es": "Pizza de Pepperoni",
              "zh-CN": "意大利辣香肠比萨",
              "vi": "Pizza Xúc Xích Ý",
              "tl": "Pizza ng Pepperoni"
            },
            "description": {
              "en": "Pepperoni, mozzarella cheese, and tomato sauce",
              "es": "Pepperoni, queso mozzarella y salsa de tomate",
              "zh-CN": "意式辣香肠、马苏里拉奶酪和番茄酱",
              "vi": "Xúc xích Ý, phô mai mozzarella và sốt cà chua",
              "tl": "Pepperoni, mozzarella cheese, at tomato sauce"
            },
            "price": 12,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "margherita-pizza-3",
            "name": {
              "en": "Margherita Pizza",
              "es": "Pizza Margherita",
              "zh-CN": "玛格丽特比萨",
              "vi": "Pizza Margherita",
              "tl": "Pizza Margherita"
            },
            "description": {
              "en": "Fresh mozzarella, tomatoes, and basil",
              "es": "Mozzarella fresca, tomates y albahaca",
              "zh-CN": "新鲜马苏里拉奶酪、西红柿和罗勒",
              "vi": "Phô mai mozzarella tươi, cà chua và húng quế",
              "tl": "Sariwang mozzarella, mga kamatis, at basil"
            },
            "price": 11,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "mushroom-pizza-4",
            "name": {
              "en": "Mushroom Pizza",
              "es": "Pizza de Champiñones",
              "zh-CN": "蘑菇比萨",
              "vi": "Pizza Nấm",
              "tl": "Pizza ng Kabute"
            },
            "description": {
              "en": "Sauted mushrooms, garlic, and mozzarella",
              "es": "Champiñones salteados, ajo y mozzarella",
              "zh-CN": "炒蘑菇、大蒜和马苏里拉奶酪",
              "vi": "Nấm xào, tỏi và phô mai mozzarella",
              "tl": "Ginisang kabute, bawang, at mozzarella"
            },
            "price": 12,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          }
        ]
      },
      {
        "id": "cocktails-2",
        "name": {
          "en": "Cocktails",
          "es": "Cócteles",
          "zh-CN": "鸡尾酒",
          "vi": "Cocktail",
          "tl": "Mga Cocktail"
        },
        "items": [
          {
            "id": "mojito-1",
            "name": {
              "en": "Mojito",
              "es": "Mojito",
              "zh-CN": "莫吉托",
              "vi": "Mojito",
              "tl": "Mojito"
            },
            "description": {
              "en": "Rum, fresh mint, lime juice, sugar, and club soda",
              "es": "Ron, menta fresca, jugo de lima, azúcar y agua con gas",
              "zh-CN": "朗姆酒、鲜薄荷、青柠汁、糖苏打水",
              "vi": "Rượu rum, bạc hà tươi, nước cốt chanh, đường và soda",
              "tl": "Rum, sariwang mint, katas ng kalamansi, asukal, at soda"
            },
            "price": 10,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "margarita-2",
            "name": {
              "en": "Margarita",
              "es": "Margarita",
              "zh-CN": "玛格丽塔",
              "vi": "Margarita",
              "tl": "Margarita"
            },
            "description": {
              "en": "Tequila, triple sec, and fresh lime juice",
              "es": "Tequila, triple sec y jugo de lima fresco",
              "zh-CN": "龙舌兰酒、君度橙酒和鲜青柠汁",
              "vi": "Rượu tequila, triple sec và nước cốt chanh tươi",
              "tl": "Tequila, triple sec, at sariwang katas ng kalamansi"
            },
            "price": 10,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "old-fashioned-3",
            "name": {
              "en": "Old Fashioned",
              "es": "Old Fashioned",
              "zh-CN": "古典鸡尾酒",
              "vi": "Old Fashioned",
              "tl": "Old Fashioned"
            },
            "description": {
              "en": "Bourbon, angostura bitters, sugar, and orange peel",
              "es": "Bourbon, amargo de angostura, azúcar y cáscara de naranja",
              "zh-CN": "波本威士忌、安格斯图拉苦精、糖和橙皮",
              "vi": "Rượu bourbon, bitters angostura, đường và vỏ cam",
              "tl": "Bourbon, angostura bitters, asukal, at balat ng kahel"
            },
            "price": 11,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "paloma-4",
            "name": {
              "en": "Paloma",
              "es": "Paloma",
              "zh-CN": "帕洛玛",
              "vi": "Paloma",
              "tl": "Paloma"
            },
            "description": {
              "en": "Tequila, grapefruit soda, and lime",
              "es": "Tequila, refresco de toronja y lima",
              "zh-CN": "龙舌兰酒、西柚苏打水和青柠",
              "vi": "Rượu tequila, soda bưởi và chanh",
              "tl": "Tequila, soda ng suha, at kalamansi"
            },
            "price": 10,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          }
        ]
      },
      {
        "id": "draft-beer-3",
        "name": {
          "en": "Draft Beer",
          "es": "Cerveza de Barril",
          "zh-CN": "生啤酒",
          "vi": "Bia tươi",
          "tl": "Draft Beer"
        },
        "items": [
          {
            "id": "axelrad-ipa-1",
            "name": {
              "en": "Axelrad IPA",
              "es": "Axelrad IPA",
              "zh-CN": "Axelrad 印度淡色艾尔",
              "vi": "Axelrad IPA",
              "tl": "Axelrad IPA"
            },
            "description": {
              "en": "Local house IPA with citrus notes",
              "es": "IPA de la casa local con notas cítricas",
              "zh-CN": "本地自酿IPA，带有柑橘风味",
              "vi": "Bia IPA nhà làm địa phương với hương cam quýt",
              "tl": "Lokal na house IPA na may citrus notes"
            },
            "price": 7,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "pilsner-2",
            "name": {
              "en": "Pilsner",
              "es": "Pilsner",
              "zh-CN": "比尔森啤酒",
              "vi": "Bia Pilsner",
              "tl": "Pilsner"
            },
            "description": {
              "en": "Crisp and refreshing traditional pilsner",
              "es": "Cerveza pilsner tradicional crujiente y refrescante",
              "zh-CN": "清爽的传统比尔森啤酒",
              "vi": "Bia pilsner truyền thống sảng khoái và tươi mát",
              "tl": "Malutong at nakakapreskong tradisyonal na pilsner"
            },
            "price": 6,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "stout-3",
            "name": {
              "en": "Stout",
              "es": "Stout",
              "zh-CN": "世涛啤酒",
              "vi": "Bia Stout",
              "tl": "Stout"
            },
            "description": {
              "en": "Dark, rich stout with coffee and chocolate notes",
              "es": "Stout oscura y rica con notas de café y chocolate",
              "zh-CN": "浓郁的黑色世涛啤酒，带有咖啡和巧克力风味",
              "vi": "Bia stout đen đậm đà với hương cà phê và sô cô la",
              "tl": "Madilim at masaganang stout na may kape at tsokolate"
            },
            "price": 7.5,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "amber-ale-4",
            "name": {
              "en": "Amber Ale",
              "es": "Amber Ale",
              "zh-CN": "琥珀艾尔",
              "vi": "Bia Amber Ale",
              "tl": "Amber Ale"
            },
            "description": {
              "en": "Balanced malt-forward amber ale",
              "es": "Cerveza amber ale equilibrada con predominio de malta",
              "zh-CN": "口感均衡、麦芽香气突出的琥珀艾尔",
              "vi": "Bia amber ale cân bằng với hương vị mạch nha",
              "tl": "Balanseng amber ale na may lasang malt"
            },
            "price": 6.5,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          }
        ]
      },
      {
        "id": "wine-4",
        "name": {
          "en": "Wine",
          "es": "Vino",
          "zh-CN": "葡萄酒",
          "vi": "Rượu vang",
          "tl": "Alak"
        },
        "items": [
          {
            "id": "house-red-wine-1",
            "name": {
              "en": "House Red Wine",
              "es": "Vino Tinto de la Casa",
              "zh-CN": "招牌红葡萄酒",
              "vi": "Rượu vang đỏ của quán",
              "tl": "House Red Wine"
            },
            "description": {
              "en": "Smooth red wine with berry notes",
              "es": "Vino tinto suave con notas de frutos bayas",
              "zh-CN": "口感顺滑的红葡萄酒，带有浆果风味",
              "vi": "Rượu vang đỏ êm dịu với hương mọng quả",
              "tl": "Malambot na pulang alak na may mga nota ng berry"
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
            "id": "house-white-wine-2",
            "name": {
              "en": "House White Wine",
              "es": "Vino Blanco de la Casa",
              "zh-CN": "招牌白葡萄酒",
              "vi": "Rượu vang trắng của quán",
              "tl": "House White Wine"
            },
            "description": {
              "en": "Crisp white wine with citrus and green apple notes",
              "es": "Vino blanco crujiente con notas de cítricos y manzana verde",
              "zh-CN": "清爽的白葡萄酒，带有柑橘和青苹果风味",
              "vi": "Rượu vang trắng tươi mát với hương cam quýt và táo xanh",
              "tl": "Malutong na puting alak na may citrus at berdeng mansanas"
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
            "id": "ros-3",
            "name": {
              "en": "Rosé",
              "es": "Rosé",
              "zh-CN": "桃红葡萄酒",
              "vi": "Rượu Rosé",
              "tl": "Rosé"
            },
            "description": {
              "en": "Dry and refreshing rosé wine",
              "es": "Vino rosado seco y refrescante",
              "zh-CN": "干型爽口桃红葡萄酒",
              "vi": "Rượu rosé khô và tươi mát",
              "tl": "Tuytuyong at nakakapreskong rosé na alak"
            },
            "price": 9,
            "dietaryTags": [
              "vegan",
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "prosecco-4",
            "name": {
              "en": "Prosecco",
              "es": "Prosecco",
              "zh-CN": "普罗赛克起泡酒",
              "vi": "Prosecco",
              "tl": "Prosecco"
            },
            "description": {
              "en": "Sparkling Italian white wine",
              "es": "Vino blanco espumoso italiano",
              "zh-CN": "意大利起泡白葡萄酒",
              "vi": "Rượu vang sủi trắng Ý",
              "tl": "Makikinang na puting alak mula sa Italya"
            },
            "price": 9.5,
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
        "id": "non-alcoholic-5",
        "name": {
          "en": "Non-Alcoholic",
          "es": "Sin Alcohol",
          "zh-CN": "无酒精饮品",
          "vi": "Không cồn",
          "tl": "Walang Alak"
        },
        "items": [
          {
            "id": "mexican-coke-1",
            "name": {
              "en": "Mexican Coke",
              "es": "Coca-Cola Mexicana",
              "zh-CN": "墨西哥可口可乐",
              "vi": "Coca-Cola Mexico",
              "tl": "Mexican Coke"
            },
            "description": {
              "en": "Made with real cane sugar in a glass bottle",
              "es": "Elaborada con azúcar de caña real en botella de vidrio",
              "zh-CN": "采用真实蔗糖制成的玻璃瓶装可乐",
              "vi": "Làm từ đường mía thật trong chai thủy tinh",
              "tl": "Gawa sa tunay na asukal sa tubo sa bote ng salamin"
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
            "id": "topo-chico-2",
            "name": {
              "en": "Topo Chico",
              "es": "Topo Chico",
              "zh-CN": "拓卜奇科矿泉水",
              "vi": "Nước khoáng Topo Chico",
              "tl": "Topo Chico"
            },
            "description": {
              "en": "Sparkling mineral water from Mexico",
              "es": "Agua mineral con gas de México",
              "zh-CN": "来自墨西哥的含气矿泉水",
              "vi": "Nước khoáng có ga từ Mexico",
              "tl": "Sparkling mineral water mula sa Mexico"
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
            "id": "lemonade-3",
            "name": {
              "en": "Lemonade",
              "es": "Limonada",
              "zh-CN": "柠檬水",
              "vi": "Nước chanh",
              "tl": "Limonada"
            },
            "description": {
              "en": "Freshly squeezed house lemonade",
              "es": "Limonada de la casa recién exprimida",
              "zh-CN": "鲜榨自制柠檬水",
              "vi": "Nước chanh nhà làm vắt tươi",
              "tl": "Sariwang piniga na house lemonade"
            },
            "price": 4,
            "dietaryTags": [
              "vegetarian",
              "vegan",
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "iced-tea-4",
            "name": {
              "en": "Iced Tea",
              "es": "Té Helado",
              "zh-CN": "冰茶",
              "vi": "Trà đá",
              "tl": "Yelo na Tsa"
            },
            "description": {
              "en": "Freshly brewed iced tea, sweet or unsweet",
              "es": "Té helado recién infusionado, dulce o sin azúcar",
              "zh-CN": "鲜酿冰茶，可选加糖或无糖",
              "vi": "Trà đá mới pha, ngọt hoặc không đường",
              "tl": "Sariwang timpla na yelo na tsa, matamis o hindi matamis"
            },
            "price": 3.5,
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
    "id": "mai-s-restaurant-houston",
    "name": "Mai's Restaurant",
    "city": "Houston",
    "state": "TX",
    "neighborhood": "Midtown",
    "zip": "77002",
    "address": "3403 Milam St",
    "phone": "(713) 526-5642",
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
        "close": "03:00"
      },
      "sat": {
        "open": "11:00",
        "close": "03:00"
      },
      "sun": {
        "open": "11:00",
        "close": "22:00"
      }
    },
    "lastVerified": "2027-01-01",
    "sourceUrl": "https://www.maisrestaurant.com/",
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
            "id": "egg-rolls-2-1",
            "name": {
              "en": "Egg Rolls (2)",
              "es": "Rollitos de Huevo (2)",
              "zh-CN": "蛋卷 (2)",
              "vi": "Chả Giò (2)",
              "tl": "Egg Rolls (2)"
            },
            "description": {
              "en": "Crispy fried rolls filled with pork and vegetables.",
              "es": "Rollitos fritos crujientes rellenos de cerdo y verduras.",
              "zh-CN": "酥脆炸春卷，填有猪肉和蔬菜。",
              "vi": "Chả giò giòn nhân thịt heo và rau củ.",
              "tl": "Malutong na pritong rolly na may laman na baboy at mga gulay."
            },
            "price": 4.5,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "spring-rolls-2-2",
            "name": {
              "en": "Spring Rolls (2)",
              "es": "Rollitos Primavera (2)",
              "zh-CN": "春卷 (2)",
              "vi": "Gỏi Cuốn (2)",
              "tl": "Spring Rolls (2)"
            },
            "description": {
              "en": "Fresh rice paper rolls with shrimp, pork, and vermicelli.",
              "es": "Rollitos frescos de papel de arroz con camarones, cerdo y fideos.",
              "zh-CN": "鲜虾、猪肉和米粉鲜春卷。",
              "vi": "Gỏi cuốn tươi tôm thịt và bún.",
              "tl": "Sariwang rice paper rolls na may hipon, baboy, at bihon."
            },
            "price": 5.5,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "fried-wontons-8-3",
            "name": {
              "en": "Fried Wontons (8)",
              "es": "Wantones Fritos (8)",
              "zh-CN": "炸云吞 (8)",
              "vi": "Hoành Thánh Chiên (8)",
              "tl": "Pritong Wonton (8)"
            },
            "description": {
              "en": "Crispy wontons stuffed with seasoned minced pork.",
              "es": "Wantones crujientes rellenos de cerdo picado sazonado.",
              "zh-CN": "香脆云吞，内含调味猪肉碎。",
              "vi": "Hoành thánh chiên giòn nhân thịt heo băm nêm gia vị.",
              "tl": "Malutong na wonton na may palamet na giniling na baboy."
            },
            "price": 7.5,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "pot-stickers-6-4",
            "name": {
              "en": "Pot Stickers (6)",
              "es": "Empanadillas Japonesas (6)",
              "zh-CN": "锅贴 (6)",
              "vi": "Bánh Xếp Chiên (6)",
              "tl": "Pot Stickers (6)"
            },
            "description": {
              "en": "Pan-fried pork and vegetable dumplings.",
              "es": "Empanadillas de cerdo y verduras fritas en sartén.",
              "zh-CN": "煎猪肉蔬菜饺子。",
              "vi": "Bánh xếp chiên áp chảo nhân thịt heo và rau củ.",
              "tl": "Pan-fried na dumplings na may baboy at mga gulay."
            },
            "price": 8.5,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "grilled-pork-dumplings-6-5",
            "name": {
              "en": "Grilled Pork Dumplings (6)",
              "es": "Dumplings de Cerdo a la Parrilla (6)",
              "zh-CN": "烤猪肉饺 (6)",
              "vi": "Háio Cảo Nướng (6)",
              "tl": "Inihaw na Dumplings ng Baboy (6)"
            },
            "description": {
              "en": "Savory grilled pork dumplings served with dipping sauce.",
              "es": "Sabrosos dumplings de cerdo a la parrilla servidos con salsa para dipear.",
              "zh-CN": "美味的烤猪肉饺，配以蘸酱。",
              "vi": "Há cảo heo nướng thơm ngon ăn kèm nước chấm.",
              "tl": "Masasarap na inihaw na dumpling ng baboy na inihain na may sawsawang sarsa."
            },
            "price": 8.95,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          }
        ]
      },
      {
        "id": "noodle-soups-2",
        "name": {
          "en": "Noodle Soups",
          "es": "Sopas de Fideos",
          "zh-CN": "汤面",
          "vi": "Món Súp Mì",
          "tl": "Sopas na Noodles"
        },
        "items": [
          {
            "id": "beef-ph-1",
            "name": {
              "en": "Beef Phở",
              "es": "Phở de Res",
              "zh-CN": "牛肉河粉",
              "vi": "Phở Bò",
              "tl": "Beef Phở"
            },
            "description": {
              "en": "Traditional Vietnamese noodle soup with sliced beef.",
              "es": "Sopa de fideos tradicional vietnamita con carne de res en rodajas.",
              "zh-CN": "传统越南牛肉河粉。",
              "vi": "Phở bò truyền thống với thịt bò lát.",
              "tl": "Tradisyonal na sopas ng noodles mula sa Vietnam na may hiwa-hiwang baka."
            },
            "price": 13.5,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "chicken-ph-2",
            "name": {
              "en": "Chicken Phở",
              "es": "Phở de Pollo",
              "zh-CN": "鸡肉河粉",
              "vi": "Phở Gà",
              "tl": "Chicken Phở"
            },
            "description": {
              "en": "Traditional Vietnamese noodle soup with shredded chicken.",
              "es": "Sopa de fideos tradicional vietnamita con pollo desmenuzado.",
              "zh-CN": "传统越南鸡肉河粉。",
              "vi": "Phở gà truyền thống với thịt gà xé phay.",
              "tl": "Tradisyonal na sopas ng noodles mula sa Vietnam na may hinimay na manok."
            },
            "price": 13,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "seafood-ph-3",
            "name": {
              "en": "Seafood Phở",
              "es": "Phở de Mariscos",
              "zh-CN": "海鲜河粉",
              "vi": "Phở Hải Sản",
              "tl": "Seafood Phở"
            },
            "description": {
              "en": "Rice noodle soup with a variety of fresh seafood.",
              "es": "Sopa de fideos de arroz con una variedad de mariscos frescos.",
              "zh-CN": "河粉配各种新鲜海鲜。",
              "vi": "Phở hải sản với nhiều loại hải sản tươi sống.",
              "tl": "Sopas ng bihon na may iba't ibang sariwang pagkaing-dagat."
            },
            "price": 15.5,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "wonton-noodle-soup-4",
            "name": {
              "en": "Wonton Noodle Soup",
              "es": "Sopa de Fideos con Wanton",
              "zh-CN": "云吞面",
              "vi": "Mì Hoành Thánh",
              "tl": "Wonton Noodle Soup"
            },
            "description": {
              "en": "Egg noodles with pork wontons in a clear broth.",
              "es": "Fideos de huevo con wantones de cerdo en un caldo claro.",
              "zh-CN": "鸡蛋面配猪肉云吞和清汤。",
              "vi": "Mì trứng với hoành thánh heo trong nước dùng thanh.",
              "tl": "Egg noodles na may wonton ng baboy sa malinaw na sabaw."
            },
            "price": 13.5,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "spicy-beef-noodle-soup-b-n-b-hu-5",
            "name": {
              "en": "Spicy Beef Noodle Soup (Bún Bò Huế)",
              "es": "Sopa Picante de Fideos con Res (Bún Bò Huế)",
              "zh-CN": "顺化牛肉米粉",
              "vi": "Bún Bò Huế",
              "tl": "Spicy Beef Noodle Soup (Bún Bò Huế)"
            },
            "description": {
              "en": "Hue style spicy beef noodle soup with thick vermicelli.",
              "es": "Sopa picante de fideos de res estilo Hue con fideos gruesos.",
              "zh-CN": "顺化风格香辣牛肉粗米粉。",
              "vi": "Bún bò cay phong cách Huế với bún sợi to.",
              "tl": "Maanghang na sopas ng noodles na istilong Hue na may makapal na bihon."
            },
            "price": 14.5,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          }
        ]
      },
      {
        "id": "rice-vermicelli-dishes-3",
        "name": {
          "en": "Rice & Vermicelli Dishes",
          "es": "Platos de Arroz y Fideos",
          "zh-CN": "米饭与细米粉面食",
          "vi": "Cơm và Bún",
          "tl": "Mga Pagkaing Kanin at Bihon"
        },
        "items": [
          {
            "id": "grilled-pork-vermicelli-1",
            "name": {
              "en": "Grilled Pork Vermicelli",
              "es": "Fideos de Arroz con Cerdo Asado",
              "zh-CN": "烤猪肉细米粉",
              "vi": "Bún Thịt Nướng",
              "tl": "Grilled Pork Vermicelli"
            },
            "description": {
              "en": "Vermicelli noodles topped with grilled pork, peanuts, and herbs.",
              "es": "Fideos de arroz con cerdo a la parrilla, cacahuetes y hierbas.",
              "zh-CN": "细米粉配烤猪肉、花生和香草。",
              "vi": "Bún chan thịt heo nướng, đậu phộng và rau thơm.",
              "tl": "Bihon na may inihaw na baboy, mani, at mga damong pampalasa."
            },
            "price": 13.5,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "grilled-chicken-vermicelli-2",
            "name": {
              "en": "Grilled Chicken Vermicelli",
              "es": "Fideos de Arroz con Pollo Asado",
              "zh-CN": "烤鸡肉细米粉",
              "vi": "Bún Gà Nướng",
              "tl": "Grilled Chicken Vermicelli"
            },
            "description": {
              "en": "Vermicelli noodles with grilled chicken, peanuts, and fish sauce.",
              "es": "Fideos de arroz con pollo a la parrilla, cacahuetes y salsa de pescado.",
              "zh-CN": "细米粉配烤鸡肉、花生和鱼露。",
              "vi": "Bún gà nướng, đậu phộng và nước mắm.",
              "tl": "Bihon na may inihaw na manok, mani, at patis."
            },
            "price": 13.5,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "grilled-shrimp-vermicelli-3",
            "name": {
              "en": "Grilled Shrimp Vermicelli",
              "es": "Fideos de Arroz con Camarones a la Parrilla",
              "zh-CN": "烤虾细米粉",
              "vi": "Bún Tôm Nướng",
              "tl": "Grilled Shrimp Vermicelli"
            },
            "description": {
              "en": "Vermicelli noodles topped with grilled shrimp and fresh greens.",
              "es": "Fideos de arroz con camarones a la parrilla y verduras frescas.",
              "zh-CN": "细米粉配烤虾和新鲜蔬菜。",
              "vi": "Bún tôm nướng ăn kèm rau sống tươi.",
              "tl": "Bihon na may inihaw na hipon at sariwang mga gulay."
            },
            "price": 14.5,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "broken-rice-with-grilled-pork-chop-4",
            "name": {
              "en": "Broken Rice with Grilled Pork Chop",
              "es": "Arroz Roto con Chuleta de Cerdo Asada",
              "zh-CN": "碎米饭配烤猪排",
              "vi": "Cơm Sườn Nướng",
              "tl": "Broken Rice with Grilled Pork Chop"
            },
            "description": {
              "en": "Traditional broken rice served with a seasoned grilled pork chop.",
              "es": "Arroz roto tradicional servido con una chuleta de cerdo asada sazonada.",
              "zh-CN": "传统碎米饭配调味烤猪排。",
              "vi": "Cơm tấm truyền thống ăn kèm sườn heo nướng tẩm gia vị.",
              "tl": "Tradisyonal na broken rice na inihain na may inihaw na pork chop."
            },
            "price": 14,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "shaking-beef-b-l-c-l-c-5",
            "name": {
              "en": "Shaking Beef (Bò Lúc Lắc)",
              "es": "Carne Salteada (Bò Lúc Lắc)",
              "zh-CN": "Luc Lac 摇摇牛肉",
              "vi": "Bò Lúc Lắc",
              "tl": "Shaking Beef (Bò Lúc Lắc)"
            },
            "description": {
              "en": "Wok-seared cubed beef tenderloin with onions and bell peppers over greens.",
              "es": "Lomo de res en cubos salteado al wok con cebolla y pimientos sobre verduras.",
              "zh-CN": "炒牛里脊肉块配洋葱和青椒，铺在蔬菜上。",
              "vi": "Thịt bò thăn cắt khối xào lúc lắc với hành tây và ớt chuông.",
              "tl": "Wok-seared na cubed beef tenderloin na may sibuyas at bell peppers."
            },
            "price": 18.5,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          }
        ]
      },
      {
        "id": "chef-s-specials-stir-fry-4",
        "name": {
          "en": "Chef's Specials & Stir-Fry",
          "es": "Especialidades del Chef y Salteados",
          "zh-CN": "主厨特色菜与炒菜",
          "vi": "Món Đặc Biệt Của Bếp Trưởng và Món Xào",
          "tl": "Mga Espesyal ng Chef at Stir-Fry"
        },
        "items": [
          {
            "id": "crispy-garlic-chicken-1",
            "name": {
              "en": "Crispy Garlic Chicken",
              "es": "Pollo Crujiente al Ajo",
              "zh-CN": "脆皮蒜香鸡",
              "vi": "Gà Xào Tỏi Giòn",
              "tl": "Crispy Garlic Chicken"
            },
            "description": {
              "en": "Crispy chicken tossed in a savory garlic glaze.",
              "es": "Pollo crujiente bañado en un sabroso glaseado de ajo.",
              "zh-CN": "香脆鸡肉裹上香浓蒜蓉酱。",
              "vi": "Gà chiên giòn xóc sốt tỏi đậm đà.",
              "tl": "Malutong na manok na hinaluan ng masarap na garlic glaze."
            },
            "price": 15.5,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "lemongrass-beef-2",
            "name": {
              "en": "Lemongrass Beef",
              "es": "Res con Hierba Luisa",
              "zh-CN": "香茅牛肉",
              "vi": "Bò Xào Sả Ớt",
              "tl": "Lemongrass Beef"
            },
            "description": {
              "en": "Stir-fried beef with spicy lemongrass and chili.",
              "es": "Carne de res salteada con hierba luisa picante y chile.",
              "zh-CN": "香茅辣椒炒牛肉。",
              "vi": "Thịt bò xào sả ớt cay thơm.",
              "tl": "Stir-fried na baka na may maanghang na lemongrass at sili."
            },
            "price": 16,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "lemongrass-chicken-3",
            "name": {
              "en": "Lemongrass Chicken",
              "es": "Pollo con Hierba Luisa",
              "zh-CN": "香茅鸡肉",
              "vi": "Gà Xào Sả Ớt",
              "tl": "Lemongrass Chicken"
            },
            "description": {
              "en": "Stir-fried chicken with fragrant lemongrass and chili.",
              "es": "Pollo salteado con fragante hierba luisa y chile.",
              "zh-CN": "香茅辣椒炒鸡肉。",
              "vi": "Thịt gà xào sả ớt thơm lừng.",
              "tl": "Stir-fried na manok na may mabangong lemongrass at sili."
            },
            "price": 15.5,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "pad-thai-4",
            "name": {
              "en": "Pad Thai",
              "es": "Pad Thai",
              "zh-CN": "泰式炒河粉",
              "vi": "Phở Xào Kiểu Thái (Pad Thai)",
              "tl": "Pad Thai"
            },
            "description": {
              "en": "Classic stir-fried rice noodles with eggs, tofu, bean sprouts, and peanuts.",
              "es": "Fideos de arroz salteados clásicos con huevos, tofu, brotes de soja y cacahuetes.",
              "zh-CN": "经典炒河粉，配鸡蛋、豆腐、豆芽和花生。",
              "vi": "Mì xào kiểu Thái kinh điển với trứng, đậu hũ, giá đỗ và đậu phộng.",
              "tl": "Klasikong stir-fried rice noodles na may itlog, tokwa, tauge, at mani."
            },
            "price": 14.5,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "house-fried-rice-5",
            "name": {
              "en": "House Fried Rice",
              "es": "Arroz Frito de la Casa",
              "zh-CN": "招牌炒饭",
              "vi": "Cơm Chiên Đặc Biệt",
              "tl": "House Fried Rice"
            },
            "description": {
              "en": "Fried rice mixed with chicken, pork, shrimp, and mixed vegetables.",
              "es": "Arroz frito mezclado con pollo, cerdo, camarones y verduras mixtas.",
              "zh-CN": "炒饭搭配鸡肉、猪肉、虾仁和什锦蔬菜。",
              "vi": "Cơm chiên trộn thịt gà, thịt heo, tôm và rau củ.",
              "tl": "Sinangag na may halong manok, baboy, hipon, at halo-halong gulay."
            },
            "price": 14,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          }
        ]
      }
    ]
  },
  {
    "id": "the-breakfast-klub-houston",
    "name": "The Breakfast Klub",
    "city": "Houston",
    "state": "TX",
    "neighborhood": "Midtown",
    "zip": "77002",
    "address": "3711 Travis St",
    "phone": "(713) 528-8561",
    "openingHours": {
      "mon": {
        "open": "07:00",
        "close": "14:00"
      },
      "tue": {
        "open": "07:00",
        "close": "14:00"
      },
      "wed": {
        "open": "07:00",
        "close": "14:00"
      },
      "thu": {
        "open": "07:00",
        "close": "14:00"
      },
      "fri": {
        "open": "07:00",
        "close": "14:00"
      },
      "sat": {
        "open": "07:00",
        "close": "13:00"
      },
      "sun": {
        "open": "08:00",
        "close": "13:00"
      }
    },
    "lastVerified": "2027-01-01",
    "sourceUrl": "https://thebreakfastklub.com/",
    "isPlaceholder": false,
    "categories": [
      {
        "id": "specialties-1",
        "name": {
          "en": "Specialties",
          "es": "Especialidades",
          "zh-CN": "特色菜",
          "vi": "Món đặc sản",
          "tl": "Mga Espesyalidad"
        },
        "items": [
          {
            "id": "wings-waffle-1",
            "name": {
              "en": "Wings & Waffle",
              "es": "Alitas y Waffle",
              "zh-CN": "鸡翅华夫饼",
              "vi": "Cánh gà & Bánh quế",
              "tl": "Pakpak at Waffle"
            },
            "description": {
              "en": "Six wings served with a golden Belgian waffle.",
              "es": "Seis alitas servidas con un waffle belga dorado.",
              "zh-CN": "六只鸡翅配金黄比利时华夫饼。",
              "vi": "Sáu cánh gà ăn kèm với bánh quế Bỉ vàng giòn.",
              "tl": "Anim na pakpak na hinahain kasama ang ginintuang Belgian waffle."
            },
            "price": 14.5,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "catfish-grits-2",
            "name": {
              "en": "Catfish & Grits",
              "es": "Pagre y Grits",
              "zh-CN": "鲶鱼配玉米粥",
              "vi": "Cá nheo & Cháo bột ngô",
              "tl": "Hito at Grits"
            },
            "description": {
              "en": "Fried catfish served with creamy southern grits.",
              "es": "Pescado frito servido con grits sureños cremosos.",
              "zh-CN": "炸鲶鱼配浓郁南方玉米粥。",
              "vi": "Cá nheo chiên giòn ăn kèm cháo bột ngô miền Nam béo ngậy.",
              "tl": "Pritong hito na hinahain kasama ang creamy southern grits."
            },
            "price": 15.25,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "wings-grits-3",
            "name": {
              "en": "Wings & Grits",
              "es": "Alitas y Grits",
              "zh-CN": "鸡翅配玉米粥",
              "vi": "Cánh gà & Cháo bột ngô",
              "tl": "Pakpak at Grits"
            },
            "description": {
              "en": "Six wings served with creamy southern grits.",
              "es": "Seis alitas servidas con grits sureños cremosos.",
              "zh-CN": "六只鸡翅配浓郁南方玉米粥。",
              "vi": "Sáu cánh gà ăn kèm cháo bột ngô miền Nam béo ngậy.",
              "tl": "Anim na pakpak na hinahain kasama ang creamy southern grits."
            },
            "price": 14,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "chicken-waffle-4",
            "name": {
              "en": "Chicken & Waffle",
              "es": "Pollo y Waffle",
              "zh-CN": "炸鸡华夫饼",
              "vi": "Gà rán & Bánh quế",
              "tl": "Manok at Waffle"
            },
            "description": {
              "en": "Half a chicken seasoned and fried, served with a golden Belgian waffle.",
              "es": "Medio pollo sazonado y frito, servido con un waffle belga dorado.",
              "zh-CN": "半只调味炸鸡，配金色比利时华夫饼。",
              "vi": "Nửa con gà tẩm ướp chiên giòn, ăn kèm bánh quế Bỉ vàng giòn.",
              "tl": "Kalahating manok na may timpla at pinirito, hinahain kasama ang ginintuang Belgian waffle."
            },
            "price": 15,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "fish-waffle-5",
            "name": {
              "en": "Fish & Waffle",
              "es": "Pescado y Waffle",
              "zh-CN": "鱼排华夫饼",
              "vi": "Cá & Bánh quế",
              "tl": "Isda at Waffle"
            },
            "description": {
              "en": "Fried catfish served with a golden Belgian waffle.",
              "es": "Pescado frito servido con un waffle belga dorado.",
              "zh-CN": "炸鲶鱼配金色比利时华夫饼。",
              "vi": "Cá nheo chiên ăn kèm bánh quế Bỉ vàng giòn.",
              "tl": "Pritong hito na hinahain kasama ang ginintuang Belgian waffle."
            },
            "price": 14.75,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "big-breakfast-6",
            "name": {
              "en": "Big Breakfast",
              "es": "Desayuno Grande",
              "zh-CN": "丰盛早餐",
              "vi": "Bữa sáng lớn",
              "tl": "Malaking Almusal"
            },
            "description": {
              "en": "Eggs, grits or potatoes, biscuit or toast, and choice of meat.",
              "es": "Huevos, grits o papas, galleta o tostada y carne a elegir.",
              "zh-CN": "鸡蛋、玉米粥或土豆、饼干或吐司，以及自选肉类。",
              "vi": "Trứng, cháo bột ngô hoặc khoai tây, bánh quy hoặc bánh mì nướng, và thịt tự chọn.",
              "tl": "Itlog, grits o patatas, biscuit o toast, at pagpipiliang karne."
            },
            "price": 11.5,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "pork-chop-eggs-7",
            "name": {
              "en": "Pork Chop & Eggs",
              "es": "Chuleta de Cerdo y Huevos",
              "zh-CN": "猪排配鸡蛋",
              "vi": "Sườn heo & Trứng",
              "tl": "Pork Chop at Itlog"
            },
            "description": {
              "en": "Tender pork chops served with eggs and choice of side.",
              "es": "Tiernas chuletas de cerdo servidas con huevos y guarnición a elegir.",
              "zh-CN": "嫩猪排配鸡蛋和自选配菜。",
              "vi": "Sườn heo mềm ăn kèm trứng và món phụ tự chọn.",
              "tl": "Malambot na pork chop na hinahain kasama ang itlog at side dish."
            },
            "price": 13.5,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "ribeye-steak-eggs-8",
            "name": {
              "en": "Ribeye Steak & Eggs",
              "es": "Bistec Ribeye y Huevos",
              "zh-CN": "肋眼牛排配鸡蛋",
              "vi": "Bít tết Ribeye & Trứng",
              "tl": "Ribeye Steak at Itlog"
            },
            "description": {
              "en": "Juicy ribeye steak served with eggs and choice of side.",
              "es": "Jugoso bistec ribeye servido con huevos y guarnición a elegir.",
              "zh-CN": "多汁肋眼牛排配鸡蛋和自选配菜。",
              "vi": "Bít tết ribeye mọng nước ăn kèm trứng và món phụ tự chọn.",
              "tl": "Makatas na ribeye steak na hinahain kasama ang itlog at side dish."
            },
            "price": 18.5,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          }
        ]
      },
      {
        "id": "breakfast-classics-2",
        "name": {
          "en": "Breakfast Classics",
          "es": "Clásicos del Desayuno",
          "zh-CN": "经典早餐",
          "vi": "Bữa sáng truyền thống",
          "tl": "Mga Klasikong Almusal"
        },
        "items": [
          {
            "id": "traditional-breakfast-1",
            "name": {
              "en": "Traditional Breakfast",
              "es": "Desayuno Tradicional",
              "zh-CN": "传统早餐",
              "vi": "Bữa sáng truyền thống",
              "tl": "Tradisyonal na Almusal"
            },
            "description": {
              "en": "Two eggs, choice of meat, and toast or biscuit.",
              "es": "Dos huevos, carne a elegir y tostada o galleta.",
              "zh-CN": "两个鸡蛋、自选肉类以及吐司或饼干。",
              "vi": "Hai quả trứng, thịt tự chọn, và bánh mì nướng hoặc bánh quy.",
              "tl": "Dalawang itlog, pagpipiliang karne, at toast o biscuit."
            },
            "price": 9.25,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "french-toast-2",
            "name": {
              "en": "French Toast",
              "es": "Tostadas Francesas",
              "zh-CN": "法式吐司",
              "vi": "Bánh mì nướng kiểu Pháp",
              "tl": "French Toast"
            },
            "description": {
              "en": "Thick-cut bread dipped in rich batter and grilled golden brown.",
              "es": "Pan cortado grueso sumergido en mezcla rica y dorado a la parrilla.",
              "zh-CN": "厚切面包浸入浓郁蛋液，煎至金黄。",
              "vi": "Bánh mì cắt dày nhúng trong hỗn hợp trứng sữa và nướng vàng.",
              "tl": "Makapal na hiwa ng tinapay na isinawsaw sa masustansyang batter at pinirito hanggang maging ginintuan."
            },
            "price": 8.5,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "belgian-waffle-3",
            "name": {
              "en": "Belgian Waffle",
              "es": "Waffle Belga",
              "zh-CN": "比利时华夫饼",
              "vi": "Bánh quế Bỉ",
              "tl": "Belgian Waffle"
            },
            "description": {
              "en": "Crispy on the outside, fluffy on the inside golden waffle.",
              "es": "Waffle dorado crujiente por fuera y esponjoso por dentro.",
              "zh-CN": "外脆内软的金黄华夫饼。",
              "vi": "Bánh quế vàng giòn bên ngoài, mềm xốp bên trong.",
              "tl": "Malutong sa labas, malambot sa loob na ginintuang waffle."
            },
            "price": 7.75,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "pancakes-4",
            "name": {
              "en": "Pancakes",
              "es": "Panqueques",
              "zh-CN": "美式松饼",
              "vi": "Bánh kếp",
              "tl": "Pancakes"
            },
            "description": {
              "en": "Stack of fluffy, warm griddle cakes.",
              "es": "Pila de pasteles de sartén esponjosos y calientes.",
              "zh-CN": "松软温热的煎饼叠。",
              "vi": "Mấy lớp bánh kếp nóng hổi, xốp mềm.",
              "tl": "Salansan ng malambot, mainit na pancake."
            },
            "price": 7.5,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "klub-omelet-5",
            "name": {
              "en": "Klub Omelet",
              "es": "Omelet Klub",
              "zh-CN": "俱乐部煎蛋卷",
              "vi": "Trứng ốp lết Klub",
              "tl": "Klub Omelet"
            },
            "description": {
              "en": "Loaded with cheese, peppers, onions, and choice of meat.",
              "es": "Relleno de queso, pimientos, cebollas y carne a elegir.",
              "zh-CN": "加入芝士、辣椒、洋葱和自选肉类。",
              "vi": "Đầy ắp phô mai, ớt chuông, hành tây và thịt tự chọn.",
              "tl": "Punong-puno ng keso, sili, sibuyas, at pagpipiliang karne."
            },
            "price": 10.5,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "cheese-grits-bowl-6",
            "name": {
              "en": "Cheese Grits Bowl",
              "es": "Tazón de Grits con Queso",
              "zh-CN": "芝士玉米粥碗",
              "vi": "Tô cháo bột ngô phô mai",
              "tl": "Cheese Grits Bowl"
            },
            "description": {
              "en": "Southern grits topped with melted cheddar cheese.",
              "es": "Grits sureños cubiertos con queso cheddar derretido.",
              "zh-CN": "南方玉米粥铺上融化的切达芝士。",
              "vi": "Cháo bột ngô miền Nam phủ phô mai cheddar tan chảy.",
              "tl": "Southern grits na nilagyan ng natunaw na cheddar cheese."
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
            "id": "oatmeal-7",
            "name": {
              "en": " Oatmeal",
              "es": "Avena",
              "zh-CN": "燕麦粥",
              "vi": "Cháo yến mạch",
              "tl": "Oatmeal"
            },
            "description": {
              "en": "Warm, hearty oatmeal served with brown sugar and milk.",
              "es": "Avena caliente y sustanciosa servida con azúcar morena y leche.",
              "zh-CN": "温热浓郁的燕麦粥，配红糖和牛奶。",
              "vi": "Cháo yến mạch nóng, ấm bụng ăn kèm đường nâu và sữa.",
              "tl": "Mainit, masustansyang oatmeal na hinahain kasama ang brown sugar at gatas."
            },
            "price": 5,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          }
        ]
      },
      {
        "id": "sides-3",
        "name": {
          "en": "Sides",
          "es": "Guarniciones",
          "zh-CN": "配菜",
          "vi": "Món phụ",
          "tl": "Mga Side Dish"
        },
        "items": [
          {
            "id": "bacon-1",
            "name": {
              "en": "Bacon",
              "es": "Tocino",
              "zh-CN": "培根",
              "vi": "Thịt xông khói",
              "tl": "Bacon"
            },
            "description": {
              "en": "Crispy smoked bacon strips.",
              "es": "Tiras de tocino ahumado crujiente.",
              "zh-CN": "香脆熏培根条。",
              "vi": "Miếng thịt xông khói giòn rụm.",
              "tl": "Malutong na smoked bacon strips."
            },
            "price": 4.25,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "sausage-links-2",
            "name": {
              "en": "Sausage Links",
              "es": "Salchichas",
              "zh-CN": "香肠",
              "vi": "Xúc xích",
              "tl": "Sausage Links"
            },
            "description": {
              "en": "Juicy pork sausage links.",
              "es": "Salchichas de cerdo jugosas.",
              "zh-CN": "多汁猪肉香肠。",
              "vi": "Xúc xích heo mọng nước.",
              "tl": "Makatas na pork sausage links."
            },
            "price": 4.25,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "turkey-sausage-3",
            "name": {
              "en": "Turkey Sausage",
              "es": "Salchicha de Pavo",
              "zh-CN": "火鸡香肠",
              "vi": "Xúc xích gà tây",
              "tl": "Turkey Sausage"
            },
            "description": {
              "en": "Lean and savory turkey sausage links.",
              "es": "Salchichas de pavo magras y sabrosas.",
              "zh-CN": "瘦肉且美味的火鸡香肠。",
              "vi": "Xúc xích gà tây thơm ngon, ít béo.",
              "tl": "Manas at masarap na turkey sausage links."
            },
            "price": 4.25,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "home-fries-4",
            "name": {
              "en": "Home Fries",
              "es": "Papas Caseras",
              "zh-CN": "家常薯块",
              "vi": "Khoai tây chiên kiểu nhà làm",
              "tl": "Home Fries"
            },
            "description": {
              "en": "Diced potatoes seasoned and pan-fried with onions and peppers.",
              "es": "Papas en dados sazonadas y salteadas con cebolla y pimientos.",
              "zh-CN": "切丁土豆加洋葱和青椒调味煎制。",
              "vi": "Khoai tây cắt hạt lựu tẩm gia vị xào cùng hành tây và ớt chuông.",
              "tl": "Tinadtad na patatas na may timpla at pinirito kasama ang sibuyas at sili."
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
            "id": "southern-grits-5",
            "name": {
              "en": "Southern Grits",
              "es": "Grits Sureños",
              "zh-CN": "南方玉米粥",
              "vi": "Cháo bột ngô miền Nam",
              "tl": "Southern Grits"
            },
            "description": {
              "en": "Traditional creamy stone-ground southern grits.",
              "es": "Grits sureños tradicionales y cremosos molidos a piedra.",
              "zh-CN": "传统香浓石磨南方玉米粥。",
              "vi": "Cháo bột ngô truyền thống xay bằng cối đá béo ngậy.",
              "tl": "Tradisyonal at creamy na stone-ground southern grits."
            },
            "price": 3.5,
            "dietaryTags": [
              "vegetarian",
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "biscuit-6",
            "name": {
              "en": "Biscuit",
              "es": "Galleta",
              "zh-CN": "美式松饼",
              "vi": "Bánh quy bơ",
              "tl": "Biscuit"
            },
            "description": {
              "en": "Flaky, buttery southern-style biscuit.",
              "es": "Galleta estilo sureño hojaldrada y mantecosa.",
              "zh-CN": "层层酥脆、充满黄油香气的南方风味饼干。",
              "vi": "Bánh quy bơ kiểu miền Nam xốp mềm, thơm phức.",
              "tl": "Malutong at masustansyang southern-style biscuit."
            },
            "price": 2.5,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "toast-7",
            "name": {
              "en": "Toast",
              "es": "Tostada",
              "zh-CN": "吐司",
              "vi": "Bánh mì nướng",
              "tl": "Toast"
            },
            "description": {
              "en": "Choice of white or wheat toast served with butter and jelly.",
              "es": "Elección de pan blanco o integral servido con mantequilla y mermelada.",
              "zh-CN": "可选白吐司或全麦吐司，配黄油和果酱。",
              "vi": "Tùy chọn bánh mì trắng hoặc mì nguyên cám ăn kèm bơ và mứt.",
              "tl": "Pagpipilian ng puti o wheat toast na hinahain na may butter at jelly."
            },
            "price": 2,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          }
        ]
      },
      {
        "id": "beverages-4",
        "name": {
          "en": "Beverages",
          "es": "Bebidas",
          "zh-CN": "饮料",
          "vi": "Đồ uống",
          "tl": "Mga Inumin"
        },
        "items": [
          {
            "id": "fresh-brewed-coffee-1",
            "name": {
              "en": "Fresh Brewed Coffee",
              "es": "Café Recién Colado",
              "zh-CN": "现煮咖啡",
              "vi": "Cà phê mới pha",
              "tl": "Fresh Brewed Coffee"
            },
            "description": {
              "en": "Rich and bold house-blend coffee.",
              "es": "Café de la casa rico y con cuerpo.",
              "zh-CN": "浓郁醇厚的招牌拼配咖啡。",
              "vi": "Cà phê pha trộn đậm đà, thơm ngon.",
              "tl": "Mayaman at matapang na house-blend coffee."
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
            "id": "sweet-iced-tea-2",
            "name": {
              "en": "Sweet Iced Tea",
              "es": "Té Helado Dulce",
              "zh-CN": "甜冰茶",
              "vi": "Trà đá đường",
              "tl": "Sweet Iced Tea"
            },
            "description": {
              "en": "Classic southern-style sweet tea.",
              "es": "Té dulce clásico al estilo sureño.",
              "zh-CN": "经典南方风味甜茶。",
              "vi": "Trà ngọt truyền thống kiểu miền Nam.",
              "tl": "Klasikong southern-style sweet tea."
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
            "id": "orange-juice-3",
            "name": {
              "en": "Orange Juice",
              "es": "Jugo de Naranja",
              "zh-CN": "橙汁",
              "vi": "Nước cam",
              "tl": "Orange Juice"
            },
            "description": {
              "en": "Freshly squeezed 100% orange juice.",
              "es": "Jugo de naranja 100% recién exprimido.",
              "zh-CN": "鲜榨100%纯橙汁。",
              "vi": "Nước cam vắt nguyên chất 100%.",
              "tl": "Sariwang piga na 100% orange juice."
            },
            "price": 4,
            "dietaryTags": [
              "vegetarian",
              "vegan",
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "hot-chocolate-4",
            "name": {
              "en": "Hot Chocolate",
              "es": "Chocolate Caliente",
              "zh-CN": "热巧克力",
              "vi": "Sô-cô-la nóng",
              "tl": "Hot Chocolate"
            },
            "description": {
              "en": "Rich and creamy hot chocolate topped with whipped cream.",
              "es": "Chocolate caliente rico y cremoso cubierto con crema batida.",
              "zh-CN": "浓郁香滑的热巧克力，顶层配奶油。",
              "vi": "Sô-cô-la nóng béo ngậy phủ kem tươi.",
              "tl": "Mayaman at creamy hot chocolate na nilagyan ng whipped cream."
            },
            "price": 3.5,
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
    "id": "toups-south-new-orleans",
    "name": "Toups South",
    "city": "New Orleans",
    "state": "TX",
    "neighborhood": "Mid-City",
    "zip": "70119",
    "address": "1501 Canal St",
    "phone": "(504) 304-2147",
    "openingHours": {
      "mon": null,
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
      "sun": {
        "open": "10:00",
        "close": "14:00"
      }
    },
    "lastVerified": "2027-01-01",
    "sourceUrl": "https://www.toupstry.com",
    "isPlaceholder": false,
    "categories": [
      {
        "id": "small-plates-1",
        "name": {
          "en": "Small Plates",
          "es": "Platos Pequeños",
          "zh-CN": "小吃",
          "vi": "Món Nhỏ",
          "tl": "Maliit na Pinggan"
        },
        "items": [
          {
            "id": "pork-neck-bones-1",
            "name": {
              "en": "Pork Neck Bones",
              "es": "Huesos de Cuello de Cerdo",
              "zh-CN": "猪颈骨",
              "vi": "Xương Cổ Heo",
              "tl": "Buto ng Leeg ng Baboy"
            },
            "description": {
              "en": "Braised pork neck bones served with sweet and sour greens.",
              "es": "Huesos de cuello de cerdo estofados servidos con verduras agridulces.",
              "zh-CN": "红烧猪颈骨配酸甜绿叶菜。",
              "vi": "Xương cổ heo kho nhừ ăn kèm rau xanh chua ngọt.",
              "tl": "Pinakuluang buto ng leeg ng baboy na inihain na may matamis at maasim na gulay."
            },
            "price": 12,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "fois-gras-boudin-ball-2",
            "name": {
              "en": "Fois Gras Boudin Ball",
              "es": "Bola de Boudin de Foie Gras",
              "zh-CN": "鹅肝布丁球",
              "vi": "Bóng Boudin Gan Ngỗng",
              "tl": "Bola ng Boudin na Foie Gras"
            },
            "description": {
              "en": "Crispy boudin stuffed with foie gras, served with pepper jelly.",
              "es": "Boudin crujiente relleno de foie gras, servido con mermelada de pimienta.",
              "zh-CN": "填有鹅肝的酥脆布丁球，配胡椒果冻。",
              "vi": "Boudin giòn nhồi gan ngỗng, ăn kèm mứt hạt tiêu.",
              "tl": "Malutong na boudin na pinalamanan ng foie gras, inihain na may halaya ng paminta."
            },
            "price": 14,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "cracklins-3",
            "name": {
              "en": "Cracklins",
              "es": "Chicharrones",
              "zh-CN": "炸猪皮",
              "vi": "Da Heo Chiên Giòn",
              "tl": "Chicharon"
            },
            "description": {
              "en": "Freshly fried pork cracklins dusted with house seasoning.",
              "es": "Chicharrones de cerdo recién fritos espolvoreados con condimento de la casa.",
              "zh-CN": "新炸的炸猪皮，撒有秘制调料。",
              "vi": "Da heo chiên giòn rụm rắc gia vị nhà làm.",
              "tl": "Bagong pritong chicharon na nilagyan ng pampalasa ng bahay."
            },
            "price": 8,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "ceviche-4",
            "name": {
              "en": "Ceviche",
              "es": "Ceviche",
              "zh-CN": "酸橘汁腌鱼",
              "vi": "Gỏi Cá Sống",
              "tl": "Ceviche"
            },
            "description": {
              "en": "Gulf fish, citrus, avocado, cilantro, house hot sauce.",
              "es": "Pescado del golfo, cítricos, aguacate, cilantro, salsa picante de la casa.",
              "zh-CN": "湾区鲜鱼、柑橘、牛油果、香菜、秘制辣酱。",
              "vi": "Cá vùng vịnh, cam chanh, bơ, rau mùi, sốt cay nhà làm.",
              "tl": "Isda mula sa Golpo, sitrus, abukado, cilantro, sarsa ng bahay."
            },
            "price": 16,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "chicken-liver-mousse-5",
            "name": {
              "en": "Chicken Liver Mousse",
              "es": "Mousse de Hígado de Pollo",
              "zh-CN": "鸡肝慕斯",
              "vi": "Mousse Gan Gà",
              "tl": "Mousse ng Atay ng Manok"
            },
            "description": {
              "en": "Rich chicken liver mousse served with pickled red onions and toast.",
              "es": "Rico mousse de hígado de pollo servido con cebollas rojas encurtidas y tostadas.",
              "zh-CN": "浓郁的鸡肝慕斯，配腌红洋葱和吐司。",
              "vi": "Mousse gan gà béo ngậy ăn kèm hành tây đỏ ngâm và bánh mì nướng.",
              "tl": "Mayaman na mousse ng atay ng manok na inihain na may adobo na pulang sibuyas at tinapay."
            },
            "price": 13,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          }
        ]
      },
      {
        "id": "large-plates-2",
        "name": {
          "en": "Large Plates",
          "es": "Platos Principales",
          "zh-CN": "大菜",
          "vi": "Món Chính",
          "tl": "Malaking Pinggan"
        },
        "items": [
          {
            "id": "twin-cut-pork-chop-1",
            "name": {
              "en": "Twin Cut Pork Chop",
              "es": "Chuleta de Cerdo Doble",
              "zh-CN": "双切猪排",
              "vi": "Sườn Heo Cắt Đôi",
              "tl": "Dalawahang Hiwa ng Tenga ng Baboy"
            },
            "description": {
              "en": "Double cut pork chop served with braised greens and apple cider glaze.",
              "es": "Chuleta de cerdo de doble corte servida con verduras estofadas y glaseado de sidra de manzana.",
              "zh-CN": "双切猪排配炖绿叶菜和苹果酒糖霜。",
              "vi": "Sườn heo cắt đôi ăn kèm rau xanh kho và sốt táo.",
              "tl": "Double cut pork chop na inihain na may braised greens at apple cider glaze."
            },
            "price": 32,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "smoked-duck-breast-2",
            "name": {
              "en": "Smoked Duck Breast",
              "es": "Pechuga de Pato Ahumada",
              "zh-CN": "熏鸭胸",
              "vi": "Ức Vịt Xông Khói",
              "tl": "Pinausukang Dibdib ng Pato"
            },
            "description": {
              "en": "Smoked duck breast with sweet potato puree and cherry gastrique.",
              "es": "Pechuga de pato ahumada con puré de camote y gastrique de cereza.",
              "zh-CN": "熏鸭胸配红薯泥和樱桃酱。",
              "vi": "Ức vịt xông khói với khoai lang nghiền và sốt anh đào.",
              "tl": "Pinausukang dibdib ng pato na may purong kamote at cherry gastrique."
            },
            "price": 28,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "gulf-fish-meuniere-3",
            "name": {
              "en": "Gulf Fish Meuniere",
              "es": "Pescado del Golfo Meuniere",
              "zh-CN": "湾区 meuniere 鱼",
              "vi": "Cá Vịnh Sốt Meuniere",
              "tl": "Isda mula sa Golpo Meuniere"
            },
            "description": {
              "en": "Pan-seared Gulf fish with brown butter, lemon, and capers.",
              "es": "Pescado del golfo a la sartén con mantequilla tostada, limón y alcaparras.",
              "zh-CN": "煎海湾鱼配黄油、柠檬和酸豆。",
              "vi": "Cá vùng vịnh áp chảo với bơ nâu, chanh và nụ bạch hoa.",
              "tl": "Pritong isda mula sa Golpo na may brown butter, lemon, at capers."
            },
            "price": 30,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "confit-rabbit-4",
            "name": {
              "en": "Confit Rabbit",
              "es": "Conejo Confitado",
              "zh-CN": "油封兔肉",
              "vi": "Thịt Thỏ Confit",
              "tl": "Confit Rabbit"
            },
            "description": {
              "en": "Rabbit leg confit served over dirty rice with mustard cream.",
              "es": "Confit de pata de conejo servido sobre arroz sucio con crema de mostaza.",
              "zh-CN": "油封兔腿配杂碎饭和芥末奶油。",
              "vi": "Đùi thỏ confit ăn kèm cơm trộn lòng mề và sốt kem mù tạt.",
              "tl": "Paa ng kordero confit na inihain sa ibabaw ng maduming kanin na may mustard cream."
            },
            "price": 26,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "braised-beef-shank-5",
            "name": {
              "en": "Braised Beef Shank",
              "es": "Chamorro de Res Estofado",
              "zh-CN": "红烧牛腱",
              "vi": "Bắp Bò Kho",
              "tl": "Braised Beef Shank"
            },
            "description": {
              "en": "Slow-braised beef shank with root vegetables and horseradish mash.",
              "es": "Chamorro de res cocinado a fuego lento con verduras de raíz y puré de rábano picante.",
              "zh-CN": "慢炖牛腱配根茎类蔬菜和辣根土豆泥。",
              "vi": "Bắp bò hầm chậm với củ quả và khoai tây nghiền mù tạt.",
              "tl": "Mabagal na nilagang baka na may gulay sa ugat at horseradish mash."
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
        "id": "sides-3",
        "name": {
          "en": "Sides",
          "es": "Acompañamientos",
          "zh-CN": "配菜",
          "vi": "Món Phụ",
          "tl": "Mga Pihit"
        },
        "items": [
          {
            "id": "collard-greens-1",
            "name": {
              "en": "Collard Greens",
              "es": "Verduras Collard",
              "zh-CN": "羽衣甘蓝",
              "vi": "Rau Cải Xanh",
              "tl": "Collard Greens"
            },
            "description": {
              "en": "Slow-cooked collard greens with smoked ham hock.",
              "es": "Verduras collard cocinadas a fuego lento con codillo de jamón ahumado.",
              "zh-CN": "慢炖羽衣甘蓝配熏火腿肘。",
              "vi": "Rau cải xanh nấu chậm với giò heo xông khói.",
              "tl": "Mabagal na nilutong collard greens na may pinausukang ham hock."
            },
            "price": 8,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "mac-and-cheese-2",
            "name": {
              "en": "Mac and Cheese",
              "es": "Macarrones con Queso",
              "zh-CN": "芝士通心粉",
              "vi": "Mì Ý Phô Mai",
              "tl": "Mac and Cheese"
            },
            "description": {
              "en": "Baked three-cheese macaroni with a crispy breadcrumb topping.",
              "es": "Macarrones horneados con tres quesos y cubierta crujiente de pan rallado.",
              "zh-CN": "烤三芝士通心粉，配酥脆面包屑。",
              "vi": "Mì ống nướng ba loại phô mai với lớp vụn bánh mì giòn.",
              "tl": "Inihurnong tatlong-keso na macaroni na may malutong na breadcrumb topping."
            },
            "price": 9,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "cornbread-3",
            "name": {
              "en": "Cornbread",
              "es": "Pan de Maíz",
              "zh-CN": "玉米面包",
              "vi": "Bánh Mì Ngô",
              "tl": "Cornbread"
            },
            "description": {
              "en": "Cast-iron skillet cornbread served with cane syrup butter.",
              "es": "Pan de maíz en sartén de hierro fundido servido con mantequilla de jarabe de caña.",
              "zh-CN": "铁锅玉米面包配甘蔗糖浆黄油。",
              "vi": "Bánh mì ngô chảo gang ăn kèm bơ mật mía.",
              "tl": "Cast-iron skillet cornbread na inihain na may cane syrup butter."
            },
            "price": 7,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "crispy-okra-4",
            "name": {
              "en": "Crispy Okra",
              "es": "Okra Crujiente",
              "zh-CN": "香酥秋葵",
              "vi": "Đậu Bắp Chiên Giòn",
              "tl": "Malutong na Okra"
            },
            "description": {
              "en": "Cornmeal-crusted fried okra with house remoulade.",
              "es": "Okra frita con costra de harina de maíz y remoulade de la casa.",
              "zh-CN": "玉米面外壳炸秋葵配秘制蛋黄酱。",
              "vi": "Đậu bắp chiên lớp bột bắp ăn kèm sốt remoulade nhà làm.",
              "tl": "Cornmeal-crusted fried okra na may house remoulade."
            },
            "price": 8,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "dirty-rice-5",
            "name": {
              "en": "Dirty Rice",
              "es": "Arroz Sucio",
              "zh-CN": "杂碎饭",
              "vi": "Cơm Trộn Lòng Mề",
              "tl": "Dirty Rice"
            },
            "description": {
              "en": "Traditional Cajun rice dish cooked with giblets and spices.",
              "es": "Plato de arroz tradicional cajún cocinado con menudencias y especias.",
              "zh-CN": "用内脏和香料烹制的传统卡津饭。",
              "vi": "Món cơm truyền thống kiểu Cajun nấu với lòng mề và gia vị.",
              "tl": "Tradisyonal na putaheng kanin ng Cajun na niluto na may mga lamang-loob at pampalasa."
            },
            "price": 8,
            "dietaryTags": [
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
          "tl": "Mga Dessert"
        },
        "items": [
          {
            "id": "pecan-pie-1",
            "name": {
              "en": "Pecan Pie",
              "es": "Pastel de Pecanas",
              "zh-CN": "山核桃派",
              "vi": "Bánh Hồ Đào",
              "tl": "Pecan Pie"
            },
            "description": {
              "en": "Classic southern pecan pie served with vanilla bean ice cream.",
              "es": "Clásico pastel sureño de pecanas servido con helado de vainilla.",
              "zh-CN": "经典南方山核桃派配香草冰淇淋。",
              "vi": "Bánh hồ đào miền nam cổ điển ăn kèm kem vani.",
              "tl": "Klasikong southern pecan pie na inihain na may vanilla bean ice cream."
            },
            "price": 10,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "bourbon-bread-pudding-2",
            "name": {
              "en": "Bourbon Bread Pudding",
              "es": "Pudín de Pan al Bourbon",
              "zh-CN": "波本面包布丁",
              "vi": "Pudding Bánh Mì Rượu Bourbon",
              "tl": "Bourbon Bread Pudding"
            },
            "description": {
              "en": "Warm bread pudding drizzled with rich bourbon caramel sauce.",
              "es": "Pudín de pan tibio rociado con salsa de caramelo y bourbon.",
              "zh-CN": "温热的面包布丁，淋上浓郁的波本焦糖酱。",
              "vi": "Pudding bánh mì ấm rưới sốt caramel rượu bourbon đậm đà.",
              "tl": "Mainit na bread pudding na may masaganang bourbon caramel sauce."
            },
            "price": 11,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "beignets-3",
            "name": {
              "en": "Beignets",
              "es": "Beignets",
              "zh-CN": "法式甜甜圈",
              "vi": "Bánh Beignets",
              "tl": "Beignets"
            },
            "description": {
              "en": "Freshly fried beignets heavily dusted with powdered sugar.",
              "es": "Beignets recién fritos espolvoreados abundantemente con azúcar glass.",
              "zh-CN": "新炸的法式甜甜圈，撒满糖粉。",
              "vi": "Bánh beignets mới chiên phủ đầy đường bột.",
              "tl": "Bagong pritong beignets na may makapal na pulbos na asukal."
            },
            "price": 9,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "lemon-ice-box-pie-4",
            "name": {
              "en": "Lemon Ice Box Pie",
              "es": "Pay de Limón",
              "zh-CN": "柠檬冰盒派",
              "vi": "Bánh Chanh Lạnh",
              "tl": "Lemon Ice Box Pie"
            },
            "description": {
              "en": "Tart lemon curd in a graham cracker crust with whipped cream.",
              "es": "Curd de limón agrio en una costra de galleta graham con crema batida.",
              "zh-CN": "全麦饼干底配酸柠檬凝乳和鲜奶油。",
              "vi": "Nhân chanh chua ngọt trong lớp vỏ bánh quy graham với kem tươi.",
              "tl": "Tart lemon curd sa graham cracker crust na may whipped cream."
            },
            "price": 10,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "chocolate-pot-de-creme-5",
            "name": {
              "en": "Chocolate Pot de Creme",
              "es": "Pot de Creme de Chocolate",
              "zh-CN": "巧克力奶油杯",
              "vi": "Kem Sô-cô-la Pot de Creme",
              "tl": "Chocolate Pot de Creme"
            },
            "description": {
              "en": "Rich chocolate custard topped with sea salt and whipped cream.",
              "es": "Rico flan de chocolate cubierto con sal marina y crema batida.",
              "zh-CN": "浓郁的巧克力蛋奶冻，顶部配海盐和鲜奶油。",
              "vi": "Bánh flan sô-cô-la béo ngậy rắc muối biển và kem tươi.",
              "tl": "Mayaman na chocolate custard na may sea salt at whipped cream."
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
    "id": "california-pizza-kitchen-houston",
    "name": "California Pizza Kitchen",
    "city": "Houston",
    "state": "TX",
    "neighborhood": "Midtown",
    "zip": "77002",
    "address": "3401 Louisiana St",
    "phone": "(713) 528-0707",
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
    "sourceUrl": "https://www.cpk.com",
    "isPlaceholder": false,
    "categories": [
      {
        "id": "starters-1",
        "name": {
          "en": "Starters",
          "es": "Entradas",
          "zh-CN": "开胃菜",
          "vi": "Khai vị",
          "tl": "Mga Pampagana"
        },
        "items": [
          {
            "id": "crispy-mac-n-cheese-1",
            "name": {
              "en": "Crispy Mac 'N' Cheese",
              "es": "Macarrones con Queso Crujientes",
              "zh-CN": "脆皮通心粉配奶酪",
              "vi": "Mì ống phô mai giòn",
              "tl": "Malutong na Mac 'N' Cheese"
            },
            "description": {
              "en": "Panko crusted mac 'n' cheese with fresh ranch dip.",
              "es": "Macarrones con queso empanados en panko con salsa ranchera fresca.",
              "zh-CN": "面包糠烤通心粉配新鲜牧场蘸酱。",
              "vi": "Mì ống phô mai tẩm vụn bánh mì panko kèm sốt ranch tươi.",
              "tl": "Panko crusted mac 'n' cheese na may sariwang ranch dip."
            },
            "price": 11.29,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "white-corn-guacamole-chips-2",
            "name": {
              "en": "White Corn Guacamole + Chips",
              "es": "Guacamole de Maíz Blanco + Totopos",
              "zh-CN": "白玉米鳄梨酱加玉米片",
              "vi": "Guacamole bắp trắng + Bánh ngô giòn",
              "tl": "White Corn Guacamole + Chips"
            },
            "description": {
              "en": "Smashed avocados, white corn, black beans, cilantro, and warm tortilla chips.",
              "es": "Aguacates machacados, maíz blanco, frijoles negros, cilantro y totopos calientes.",
              "zh-CN": "捣碎的牛油果、白玉米、黑豆、香菜和温热的玉米片。",
              "vi": "Bơ nghiền, bắp trắng, đậu đen, rau mùi và bánh ngô giòn ấm.",
              "tl": "Dinurog na abokado, puting mais, itim na beans, cilantro, at mainit na tortilla chips."
            },
            "price": 10.99,
            "dietaryTags": [
              "vegan",
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "spicy-buffalo-cauliflower-3",
            "name": {
              "en": "Spicy Buffalo Cauliflower",
              "es": "Coliflor Picante Buffalo",
              "zh-CN": "香辣水牛城花椰菜",
              "vi": "Súp lơ sốt cay Buffalo",
              "tl": "Spicy Buffalo Cauliflower"
            },
            "description": {
              "en": "Crispy cauliflower florets tossed in housemade spicy Buffalo sauce with bleu cheese.",
              "es": "Ramilletes de coliflor crujientes bañados en salsa picante Buffalo casera con queso azul.",
              "zh-CN": "香脆花椰菜裹上自制香辣水牛城酱和蓝纹奶酪。",
              "vi": "Hoa súp lơ giòn xào với sốt cay Buffalo nhà làm kèm phô mai xanh.",
              "tl": "Malutong na cauliflower na may homemade spicy Buffalo sauce at bleu cheese."
            },
            "price": 11.79,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "lettuce-wraps-4",
            "name": {
              "en": "Lettuce Wraps",
              "es": "Envolturas de Lechuga",
              "zh-CN": "生菜包",
              "vi": "Gói xà lách",
              "tl": "Lettuce Wraps"
            },
            "description": {
              "en": "Wok-seared chicken, water chestnuts, and scallions in a savory ginger-soy sauce.",
              "es": "Pollo salteado al wok, castañas de agua y cebollines en una sabrosa salsa de jengibre y soja.",
              "zh-CN": "炒鸡肉、马蹄和葱花，佐以美味的姜酱油。",
              "vi": "Gà xào chảo, củ mã thầy và hành lá trong nước sốt gừng đậu nành đậm đà.",
              "tl": "Wok-seared na manok, water chestnuts, at scallions sa masarap na ginger-soy sauce."
            },
            "price": 13.99,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          }
        ]
      },
      {
        "id": "innovative-pizzas-2",
        "name": {
          "en": "Innovative Pizzas",
          "es": "Pizzas Innovadoras",
          "zh-CN": "创新比萨",
          "vi": "Pizza Sáng Tạo",
          "tl": "Mga Innovative Pizza"
        },
        "items": [
          {
            "id": "original-bbq-chicken-pizza-1",
            "name": {
              "en": "Original BBQ Chicken Pizza",
              "es": "Pizza Original de Pollo a la BBQ",
              "zh-CN": "原创烤鸡比萨",
              "vi": "Pizza Gà Nướng BBQ Nguyên Bản",
              "tl": "Original BBQ Chicken Pizza"
            },
            "description": {
              "en": "Our legendary BBQ sauce, smoked gouda, red onions, and fresh cilantro.",
              "es": "Nuestra legendaria salsa BBQ, gouda ahumado, cebolla morada y cilantro fresco.",
              "zh-CN": "我们传奇的烧烤酱、烟熏高达奶酪、红洋葱和新鲜香菜。",
              "vi": "Sốt BBQ huyền thoại của chúng tôi, phô mai gouda xông khói, hành tây đỏ và rau mùi tươi.",
              "tl": "Ang aming maalamat na BBQ sauce, smoked gouda, pulang sibuyas, at sariwang cilantro."
            },
            "price": 17.79,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "thai-chicken-pizza-2",
            "name": {
              "en": "Thai Chicken Pizza",
              "es": "Pizza de Pollo Tailandesa",
              "zh-CN": "泰式鸡肉比萨",
              "vi": "Pizza Gà Kiểu Thái",
              "tl": "Thai Chicken Pizza"
            },
            "description": {
              "en": "Grilled chicken, peanut sauce, bean sprouts, cilantro, peanuts, and mozzarella.",
              "es": "Pollo a la parrilla, salsa de cacahuate, brotes de soja, cilantro, cacahuates y mozzarella.",
              "zh-CN": "烤鸡肉、花生酱、豆芽、香菜、花生和马苏里拉奶酪。",
              "vi": "Gà nướng, sốt đậu phộng, giá đỗ, rau mùi, đậu phộng và phô mai mozzarella.",
              "tl": "Inihaw na manok, peanut sauce, bean sprouts, cilantro, mani, at mozzarella."
            },
            "price": 18.29,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "the-works-pizza-3",
            "name": {
              "en": "The Works Pizza",
              "es": "Pizza The Works",
              "zh-CN": "至尊比萨",
              "vi": "Pizza Thập Cẩm Đặc Biệt",
              "tl": "The Works Pizza"
            },
            "description": {
              "en": "Italian sausage, pepperoni, cremini mushrooms, onions, bell peppers, mozzarella, and housemade tomato sauce.",
              "es": "Salchicha italiana, pepperoni, champiñones cremini, cebolla, pimientos, mozzarella y salsa de tomate casera.",
              "zh-CN": "意大利香肠、意式辣香肠、克雷米尼蘑菇、洋葱、彩椒、马苏里拉奶酪和自制番茄酱。",
              "vi": "Xúc xích Ý, pepperoni, nấm mỡ cremini, hành tây, ớt chuông, phô mai mozzarella và sốt cà chua nhà làm.",
              "tl": "Italian sausage, pepperoni, cremini mushrooms, sibuyas, bell peppers, mozzarella, at homemade tomato sauce."
            },
            "price": 18.99,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "mushroom-margherita-4",
            "name": {
              "en": "Mushroom Margherita",
              "es": "Margarita de Champiñones",
              "zh-CN": "蘑菇玛格丽特",
              "vi": "Pizza Nấm Margherita",
              "tl": "Mushroom Margherita"
            },
            "description": {
              "en": "Cremini mushrooms, wild mushrooms, fresh mozzarella, parmesan, and wild arugula.",
              "es": "Champiñones cremini, champiñones silvestres, mozzarella fresca, parmesano y rúcula silvestre.",
              "zh-CN": "克雷米尼蘑菇、野生蘑菇、新鲜马苏里拉奶酪、帕尔马干酪和野生芝麻菜。",
              "vi": "Nấm cremini, nấm dại, phô mai mozzarella tươi, phô mai parmesan và rau arugula dại.",
              "tl": "Cremini mushrooms, wild mushrooms, sariwang mozzarella, parmesan, at wild arugula."
            },
            "price": 16.99,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "hawaiian-pizza-5",
            "name": {
              "en": "Hawaiian Pizza",
              "es": "Pizza Hawaiana",
              "zh-CN": "夏威夷比萨",
              "vi": "Pizza Hawaii",
              "tl": "Hawaiian Pizza"
            },
            "description": {
              "en": "Fresh pineapple, Canadian bacon, mozzarella, and housemade tomato sauce.",
              "es": "Piña fresca, tocino canadiense, mozzarella y salsa de tomate casera.",
              "zh-CN": "新鲜菠萝、加拿大培根、马苏里拉奶酪和自制番茄酱。",
              "vi": "Dứa tươi, thịt xông khói Canada, phô mai mozzarella và sốt cà chua nhà làm.",
              "tl": "Sariwang pinya, Canadian bacon, mozzarella, at homemade tomato sauce."
            },
            "price": 16.49,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "pepperoni-pizza-6",
            "name": {
              "en": "Pepperoni Pizza",
              "es": "Pizza de Pepperoni",
              "zh-CN": "意式辣香肠比萨",
              "vi": "Pizza Pepperoni",
              "tl": "Pepperoni Pizza"
            },
            "description": {
              "en": "Gourmet pepperoni, mozzarella, and housemade tomato sauce.",
              "es": "Pepperoni gourmet, mozzarella y salsa de tomate casera.",
              "zh-CN": "精选意式辣香肠、马苏里拉奶酪和自制番茄酱。",
              "vi": "Pepperoni thượng hạng, phô mai mozzarella và sốt cà chua nhà làm.",
              "tl": "Gourmet pepperoni, mozzarella, at homemade tomato sauce."
            },
            "price": 15.99,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          }
        ]
      },
      {
        "id": "salads-3",
        "name": {
          "en": "Salads",
          "es": "Ensaladas",
          "zh-CN": "沙拉",
          "vi": "Món Salad",
          "tl": "Mga Salad"
        },
        "items": [
          {
            "id": "original-bbq-chicken-salad-1",
            "name": {
              "en": "Original BBQ Chicken Salad",
              "es": "Ensalada Original de Pollo a la BBQ",
              "zh-CN": "原创烤鸡沙拉",
              "vi": "Salad Gà Nướng BBQ Nguyên Bản",
              "tl": "Original BBQ Chicken Salad"
            },
            "description": {
              "en": "Black beans, sweet corn, jicama, cilantro, crispy tortilla strips, and ranch dressing.",
              "es": "Frijoles negros, maíz dulce, jícama, cilantro, tiras de tortilla crujientes y aderezo ranch.",
              "zh-CN": "黑豆、甜玉米、豆薯、香菜、脆玉米饼条和牧场沙拉酱。",
              "vi": "Đậu đen, bắp ngọt, củ sắn, rau mùi, bánh ngô giòn và sốt trộn ranch.",
              "tl": "Black beans, matamis na mais, jicama, cilantro, malutong na tortilla strips, at ranch dressing."
            },
            "price": 15.99,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "thai-crunch-salad-2",
            "name": {
              "en": "Thai Crunch Salad",
              "es": "Ensalada Crujiente Tailandesa",
              "zh-CN": "泰式香脆沙拉",
              "vi": "Salad Giòn Kiểu Thái",
              "tl": "Thai Crunch Salad"
            },
            "description": {
              "en": "Crispy wontons, peanuts, cilantro, carrots, and peanut-ginger dressing.",
              "es": "Wantones crujientes, cacahuates, cilantro, zanahorias y aderezo de cacahuate y jengibre.",
              "zh-CN": "脆云吞皮、花生、香菜、胡萝卜和花生姜酱。",
              "vi": "Hoành thánh giòn, đậu phộng, rau mùi, cà rốt và sốt đậu phộng gừng.",
              "tl": "Malutong na wontons, mani, cilantro, carrots, at peanut-ginger dressing."
            },
            "price": 15.49,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "classic-caesar-salad-3",
            "name": {
              "en": "Classic Caesar Salad",
              "es": "Ensalada César Clásica",
              "zh-CN": "经典凯撒沙拉",
              "vi": "Salad Caesar Kinh Điển",
              "tl": "Classic Caesar Salad"
            },
            "description": {
              "en": "Crisp romaine lettuce, garlic croutons, and shaved parmesan cheese.",
              "es": "Lechuga romana crujiente, picatostes de ajo y queso parmesano rallado.",
              "zh-CN": "爽脆长叶莴苣、大蒜面包丁和帕尔马干酪碎。",
              "vi": "Rau xà lách romaine giòn, bánh mì nướng tỏi và phô mai parmesan bào.",
              "tl": "Malutong na romaine lettuce, garlic croutons, at gadgad na parmesan cheese."
            },
            "price": 11.99,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "california-cobb-salad-4",
            "name": {
              "en": "California Cobb Salad",
              "es": "Ensalada California Cobb",
              "zh-CN": "加州科布沙拉",
              "vi": "Salad California Cobb",
              "tl": "California Cobb Salad"
            },
            "description": {
              "en": "Applewood smoked bacon, avocado, chicken, tomatoes, eggs, and bleu cheese.",
              "es": "Tocino ahumado Applewood, aguacate, pollo, tomates, huevos y queso azul.",
              "zh-CN": "苹果木熏培根、牛油果、鸡肉、西红柿、鸡蛋和蓝纹奶酪。",
              "vi": "Thịt xông khói gỗ táo, bơ, gà, cà chua, trứng và phô mai xanh.",
              "tl": "Applewood smoked bacon, abokado, manok, kamatis, itlog, at bleu cheese."
            },
            "price": 17.29,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          }
        ]
      },
      {
        "id": "pastas-4",
        "name": {
          "en": "Pastas",
          "es": "Pastas",
          "zh-CN": "意大利面",
          "vi": "Mì Ý",
          "tl": "Mga Pasta"
        },
        "items": [
          {
            "id": "garlic-cream-fettuccine-1",
            "name": {
              "en": "Garlic Cream Fettuccine",
              "es": "Fettuccine a la Crema de Ajo",
              "zh-CN": "大蒜奶油宽面",
              "vi": "Mì Fettuccine Sốt Kem Tỏi",
              "tl": "Garlic Cream Fettuccine"
            },
            "description": {
              "en": "Rich garlic parmesan cream sauce with fresh parsley.",
              "es": "Rica salsa de crema de ajo y parmesano con perejil fresco.",
              "zh-CN": "浓郁的大蒜帕尔马奶油酱配新鲜欧芹。",
              "vi": "Sốt kem tỏi parmesan đậm đà với rau mùi tây tươi.",
              "tl": "Mayamang garlic parmesan cream sauce na may sariwang parsley."
            },
            "price": 16.29,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "bolognese-spaghetti-2",
            "name": {
              "en": "Bolognese Spaghetti",
              "es": "Espagueti a la Boloñesa",
              "zh-CN": "肉酱意大利面",
              "vi": "Mì Ý Sốt Thịt Bằm Bolognese",
              "tl": "Bolognese Spaghetti"
            },
            "description": {
              "en": "Slow-cooked beef and pork ragu with herbs and shaved parmesan.",
              "es": "Ragu de res y cerdo cocinado a fuego lento con hierbas y parmesano rallado.",
              "zh-CN": "慢炖牛肉猪肉肉酱配香草和帕尔马干酪碎。",
              "vi": "Thịt bò và thịt heo nấu chậm với các loại thảo mộc và phô mai parmesan bào.",
              "tl": "Slow-cooked na baka at baboy ragu na may mga damo at gadgad na parmesan."
            },
            "price": 18.49,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "kung-pao-spaghetti-3",
            "name": {
              "en": "Kung Pao Spaghetti",
              "es": "Espagueti Kung Pao",
              "zh-CN": "宫保意面",
              "vi": "Mì Ý Kung Pao",
              "tl": "Kung Pao Spaghetti"
            },
            "description": {
              "en": "Spicy sweet ginger-garlic sauce, peanuts, green onions, and hot chili peppers.",
              "es": "Salsa picante y dulce de jengibre y ajo, cacahuates, cebollines y chiles picantes.",
              "zh-CN": "香辣甜姜蒜酱、花生、葱和红辣椒。",
              "vi": "Sốt gừng tỏi ngọt cay, đậu phộng, hành lá và ớt cay.",
              "tl": "Spicy sweet ginger-garlic sauce, mani, berdeng sibuyas, at maanghang na sili."
            },
            "price": 17.49,
            "dietaryTags": [
              "vegetarian"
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
          "vi": "Món Tráng Miệng",
          "tl": "Mga Dessert"
        },
        "items": [
          {
            "id": "salted-caramel-pudding-cake-1",
            "name": {
              "en": "Salted Caramel Pudding Cake",
              "es": "Pastel de Pudín de Caramelo Salado",
              "zh-CN": "海盐焦糖布丁蛋糕",
              "vi": "Bánh Pudding Caramel Muối",
              "tl": "Salted Caramel Pudding Cake"
            },
            "description": {
              "en": "Warm chocolate cake with a molten caramel center, served with vanilla ice cream.",
              "es": "Pastel de chocolate caliente con centro de caramelo fundido, servido con helado de vainilla.",
              "zh-CN": "温热巧克力蛋糕配流心焦糖夹心，附带香草冰淇淋。",
              "vi": "Bánh sô-cô-la ấm với nhân caramel tan chảy, ăn kèm kem vani.",
              "tl": "Mainit na tsokolateng cake na may molten caramel center, kasama ang vanilla ice cream."
            },
            "price": 9.99,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "key-lime-pie-2",
            "name": {
              "en": "Key Lime Pie",
              "es": "Pay de Limón",
              "zh-CN": "青柠派",
              "vi": "Bánh Chanh Key Lime",
              "tl": "Key Lime Pie"
            },
            "description": {
              "en": "Traditional tart key lime pie with a graham cracker crust and whipped cream.",
              "es": "Tarta tradicional de limón agrio con base de galleta graham y crema batida.",
              "zh-CN": "传统酸青柠派配全麦饼干底和鲜奶油。",
              "vi": "Bánh chanh key lime truyền thống chua ngọt với lớp vỏ bánh quy graham và kem tươi.",
              "tl": "Tradisyonal na tart key lime pie na may graham cracker crust at whipped cream."
            },
            "price": 9.49,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "butter-cake-3",
            "name": {
              "en": "Butter Cake",
              "es": "Pastel de Mantequilla",
              "zh-CN": "黄油蛋糕",
              "vi": "Bánh Bơ",
              "tl": "Butter Cake"
            },
            "description": {
              "en": "Ultra-rich, warm butter cake topped with vanilla Häagen-Dazs ice cream and fresh raspberries.",
              "es": "Pastel de mantequilla tibio y ultrarrico cubierto con helado de vainilla Häagen-Dazs y frambuesas frescas.",
              "zh-CN": "超浓郁温热黄油蛋糕，配哈根达斯香草冰淇淋和新鲜树莓。",
              "vi": "Bánh bơ ấm cực kỳ đậm đà phủ kem vani Häagen-Dazs và quả mâm xôi tươi.",
              "tl": "Napakayamang, mainit na butter cake na may vanilla Häagen-Dazs ice cream at sariwang raspberries."
            },
            "price": 10.49,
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
    "id": "disco-green-houston",
    "name": "Disco Green",
    "city": "Houston",
    "state": "TX",
    "neighborhood": "Midtown",
    "zip": "77002",
    "address": "301 Tuam St",
    "phone": "(713) 555-0199",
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
        "open": "11:00",
        "close": "22:00"
      },
      "sun": {
        "open": "11:00",
        "close": "20:00"
      }
    },
    "lastVerified": "2027-01-01",
    "sourceUrl": "https://www.discogreenhouston.com",
    "isPlaceholder": false,
    "categories": [
      {
        "id": "bowls-1",
        "name": {
          "en": "Bowls",
          "es": "Tazones",
          "zh-CN": "碗装主食",
          "vi": "Tô",
          "tl": "Mga Bowl"
        },
        "items": [
          {
            "id": "the-boogie-green-bowl-1",
            "name": {
              "en": "The Boogie Green Bowl",
              "es": "El Tazón Boogie Green",
              "zh-CN": "布吉绿碗",
              "vi": "Tô Boogie Green",
              "tl": "Ang Boogie Green Bowl"
            },
            "description": {
              "en": "Kale, spinach, quinoa, avocado, cucumber, edamame, and green goddess dressing.",
              "es": "Rizal, espinaca, quinua, aguacate, pepino, edamame y aderezo de diosa verde.",
              "zh-CN": "羽衣甘蓝、菠菜、藜麦、牛油果、黄瓜、毛豆和青女神酱。",
              "vi": "Cải xoăn, rau chân vịt, diêm mạch, bơ, dưa leo, đậu nành Nhật và sốt green goddess.",
              "tl": "Kale, spinach, quinoa, avocado, pipino, edamame, at green goddess dressing."
            },
            "price": 13.5,
            "dietaryTags": [
              "vegan",
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "disco-crunch-bowl-2",
            "name": {
              "en": "Disco Crunch Bowl",
              "es": "Tazón Disco Crunch",
              "zh-CN": "迪斯科脆脆碗",
              "vi": "Tô Disco Crunch",
              "tl": "Disco Crunch Bowl"
            },
            "description": {
              "en": "Mixed greens, brown rice, purple cabbage, carrots, crushed peanuts, crispy wontons, and sesame ginger dressing.",
              "es": "Verdes mixtos, arroz integral, repollo morado, zanahorias, cacahuetes triturados, wontons crujientes y aderezo de jengibre y sésamo.",
              "zh-CN": "混合生菜、糙米、紫甘蓝、胡萝卜、碎花生、脆云吞和芝麻生姜酱。",
              "vi": "Rau trộn, gạo lứt, bắp cải tím, cà rốt, đậu phộng giã nhỏ, hoành thánh giòn và sốt gừng mè.",
              "tl": "Halo-halong gulay, brown rice, pulang repolyo, karot, dinurog na mani, malutong na wonton, at sesame ginger dressing."
            },
            "price": 14,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "hustle-harvest-bowl-3",
            "name": {
              "en": "Hustle Harvest Bowl",
              "es": "Tazón Hustle Harvest",
              "zh-CN": "哈斯尔丰收碗",
              "vi": "Tô Hustle Harvest",
              "tl": "Hustle Harvest Bowl"
            },
            "description": {
              "en": "Arugula, wild rice, roasted sweet potatoes, roasted chickpeas, dried cranberries, and balsamic maple vinaigrette.",
              "es": "Arúgula, arroz silvestre, boniatos asados, garbanzos asados, arándanos secos y vinagreta de arce balsámico.",
              "zh-CN": "芝麻菜、野米、烤红薯、烤鹰嘴豆、干蔓越莓和香醋枫糖油醋汁。",
              "vi": "Rau arugula, gạo hoang, khoai lang nướng, đậu gà nướng, nam việt quất khô và sốt giấm phong balsamic.",
              "tl": "Arugula, wild rice, inihaw na kamote, inihaw na chickpeas, tuyong cranberries, at balsamic maple vinaigrette."
            },
            "price": 14.5,
            "dietaryTags": [
              "vegan",
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "studio-54-salmon-bowl-4",
            "name": {
              "en": "Studio 54 Salmon Bowl",
              "es": "Tazón de Salmón Studio 54",
              "zh-CN": "54工作室三文鱼碗",
              "vi": "Tô Cá hồi Studio 54",
              "tl": "Studio 54 Salmon Bowl"
            },
            "description": {
              "en": "Grilled wild-caught salmon, quinoa, baby spinach, roasted broccoli, avocado, and lemon tahini dressing.",
              "es": "Salmón salvaje a la parrilla, quinua, espinacas baby, brócoli asado, aguacate y aderezo de tahini y limón.",
              "zh-CN": "烤野生三文鱼、藜麦、小菠菜、烤西兰花、牛油果和柠檬芝麻酱。",
              "vi": "Cá hồi hoang dã nướng, diêm mạch, rau chân vịt non, bông cải xanh nướng, bơ và sốt tahini chanh.",
              "tl": "Inihaw na wild-caught salmon, quinoa, baby spinach, inihaw na brokuli, avocado, at lemon tahini dressing."
            },
            "price": 17.5,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "funky-chicken-bowl-5",
            "name": {
              "en": "Funky Chicken Bowl",
              "es": "Tazón de Pollo Funky",
              "zh-CN": "朋克鸡肉碗",
              "vi": "Tô Gà Funky",
              "tl": "Funky Chicken Bowl"
            },
            "description": {
              "en": "Herb-grilled chicken breast, brown rice, black beans, corn salsa, pico de gallo, and cilantro lime crema.",
              "es": "Pechuga de pollo a la parrilla con hierbas, arroz integral, frijoles negros, salsa de maíz, pico de gallo y crema de cilantro y lima.",
              "zh-CN": "香草烤鸡胸肉、糙米、黑豆、玉米沙萨、鲜番茄辣酱和香菜青柠酸奶油。",
              "vi": "Ức gà nướng thảo mộc, gạo lứt, đậu đen, salsa bắp, pico de gallo và kem chanh ngò.",
              "tl": "Herb-grilled chicken breast, brown rice, itim na beans, corn salsa, pico de gallo, at cilantro lime crema."
            },
            "price": 15,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "super-tofu-bowl-6",
            "name": {
              "en": "Super Tofu Bowl",
              "es": "Tazón Súper Tofu",
              "zh-CN": "超级豆腐碗",
              "vi": "Tô Đậu phụ Siêu cấp",
              "tl": "Super Tofu Bowl"
            },
            "description": {
              "en": "Crispy organic tofu, sesame noodles, shredded carrots, snap peas, scallions, and spicy peanut dressing.",
              "es": "Tofu orgánico crujiente, fideos de sésamo, zanahorias ralladas, guisantes tirabeques, cebollines y aderezo de cacahuete picante.",
              "zh-CN": "香脆有机豆腐、芝麻面条、胡萝卜丝、荷兰豆、葱花和香辣花生酱。",
              "vi": "Đậu hũ hữu cơ giòn, mì mè, cà rốt bào, đậu Hà Lan ngọt, hành lá và sốt đậu phộng cay.",
              "tl": "Malutong na organic tofu, sesame noodles, ginkadkad na karot, snap peas, sibuyas na mura, at maanghang na peanut dressing."
            },
            "price": 13,
            "dietaryTags": [
              "vegan"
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
          "vi": "Salad",
          "tl": "Mga Ensalada"
        },
        "items": [
          {
            "id": "electric-caesar-1",
            "name": {
              "en": "Electric Caesar",
              "es": "César Eléctrico",
              "zh-CN": "电音凯撒",
              "vi": "Caesar Điện",
              "tl": "Electric Caesar"
            },
            "description": {
              "en": "Romaine lettuce, shaved parmesan, garlic herb croutons, and vegan caesar dressing.",
              "es": "Lechuga romana, parmesano rallado, picatostes de ajo y hierbas, y aderezo césar vegano.",
              "zh-CN": "罗马生菜、帕玛森干酪碎、大蒜香草面包丁和纯素凯撒酱。",
              "vi": "Xà lách romaine, phô mai parmesan bào, bánh mì nướng tỏi thảo mộc và sốt caesar thuần chay.",
              "tl": "Romaine lettuce, ginadgad na parmesan, garlic herb croutons, at vegan caesar dressing."
            },
            "price": 11.5,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "groovy-greek-salad-2",
            "name": {
              "en": "Groovy Greek Salad",
              "es": "Ensalada Griega Groovy",
              "zh-CN": "时髦希腊沙拉",
              "vi": "Salad Hy Lạp Groovy",
              "tl": "Groovy Greek Salad"
            },
            "description": {
              "en": "Mixed greens, cherry tomatoes, cucumbers, kalamata olives, red onion, crumbled feta cheese, and oregano vinaigrette.",
              "es": "Verdes mixtos, tomates cherry, pepinos, aceitunas kalamata, cebolla morada, queso feta desmenuzado y vinagreta de orégano.",
              "zh-CN": "混合生菜、圣女果、黄瓜、卡拉马塔橄榄、红洋葱、羊乳酪碎和牛至油醋汁。",
              "vi": "Rau trộn, cà chua bi, dưa leo, ô liu kalamata, hành tây đỏ, phô mai feta bóp vụn và sốt giấm kinh giới.",
              "tl": "Halo-halong gulay, cherry tomatoes, pipino, kalamata olives, pulang sibuyas, ginmorong feta cheese, at oregano vinaigrette."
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
            "id": "rainbow-disco-salad-3",
            "name": {
              "en": "Rainbow Disco Salad",
              "es": "Ensalada Rainbow Disco",
              "zh-CN": "彩虹迪斯科沙拉",
              "vi": "Salad Cầu vồng Disco",
              "tl": "Rainbow Disco Salad"
            },
            "description": {
              "en": "Baby spinach, red cabbage, yellow bell peppers, shredded carrots, blueberries, sunflower seeds, and citrus poppyseed dressing.",
              "es": "Espinacas baby, repollo rojo, pimientos amarillos, zanahorias ralladas, arándanos azules, semillas de girasol y aderezo de amapola y cítricos.",
              "zh-CN": "小菠菜、紫甘蓝、黄彩椒、胡萝卜丝、蓝莓、葵花籽和柑橘罂粟籽酱。",
              "vi": "Rau chân vịt non, bắp cải đỏ, ớt chuông vàng, cà rốt bào, việt quất, hạt hướng dương và sốt hạt anh túc cam chanh.",
              "tl": "Baby spinach, pulang repolyo, dilaw na kampanilya, ginkadkad na karot, blueberries, sunflower seeds, at citrus poppyseed dressing."
            },
            "price": 12.5,
            "dietaryTags": [
              "vegan",
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "southwest-strobe-salad-4",
            "name": {
              "en": "Southwest Strobe Salad",
              "es": "Ensalada Suroeste Strobe",
              "zh-CN": "西南闪光沙拉",
              "vi": "Salad Tây Nam Strobe",
              "tl": "Southwest Strobe Salad"
            },
            "description": {
              "en": "Romaine, black beans, charred corn, avocado, crispy tortilla strips, and chipotle lime ranch.",
              "es": "Lechuga romana, frijoles negros, maíz tatemado, aguacate, tiras de tortilla crujientes y aderezo ranch de chipotle y lima.",
              "zh-CN": "罗马生菜、黑豆、焦香玉米、牛油果、脆玉米饼条和墨西哥奇波雷莱姆牧场酱。",
              "vi": "Xà lách romaine, đậu đen, bắp nướng xém, bơ, bánh ngô giòn và sốt ranch chanh chipotle.",
              "tl": "Romaine, itim na beans, inihaw na mais, avocado, malutong na tortilla strips, at chipotle lime ranch."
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
            "id": "protein-powerhouse-salad-5",
            "name": {
              "en": "Protein Powerhouse Salad",
              "es": "Ensalada Protein Powerhouse",
              "zh-CN": "高蛋白能量沙拉",
              "vi": "Salad Sức mạnh Protein",
              "tl": "Protein Powerhouse Salad"
            },
            "description": {
              "en": "Grilled chicken, hard-boiled egg, bacon bits, avocado, cherry tomatoes, and blue cheese dressing over mixed greens.",
              "es": "Pollo a la parrilla, huevo duro, troocitos de tocino, aguacate, tomates cherry y aderezo de queso azul sobre verdes mixtos.",
              "zh-CN": "烤鸡肉、水煮蛋、培根碎、牛油果、圣女果和混合生菜上的蓝纹乳酪酱。",
              "vi": "Gà nướng, trứng luộc, vụn thịt xông khói, bơ, cà chua bi và sốt phô mai xanh trên nền rau trộn.",
              "tl": "Inihaw na manok, nilagang itlog, bacon bits, avocado, cherry tomatoes, at blue cheese dressing sa ibabaw ng halo-halong gulay."
            },
            "price": 15.5,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "mediterranean-glow-salad-6",
            "name": {
              "en": "Mediterranean Glow Salad",
              "es": "Ensalada Mediterranean Glow",
              "zh-CN": "地中海光芒沙拉",
              "vi": "Salad Ánh sáng Địa Trung Hải",
              "tl": "Mediterranean Glow Salad"
            },
            "description": {
              "en": "Falafel, mixed greens, hummus scoop, cucumber, cherry tomatoes, pickled turnips, and tahini drizzle.",
              "es": "Falafel, verdes mixtos, porción de hummus, pepino, tomates cherry, nabos encurtidos y chorrito de tahini.",
              "zh-CN": "法拉费炸丸子、混合生菜、鹰嘴豆泥、黄瓜、圣女果、腌芜菁和芝麻酱淋汁。",
              "vi": "Falafel, rau trộn, sốt hummus, dưa leo, cà chua bi, củ cải ngâm và sốt tahini.",
              "tl": "Falafel, halo-halong gulay, sandok ng hummus, pipino, cherry tomatoes, atsarang turnips, at tahini drizzle."
            },
            "price": 13.5,
            "dietaryTags": [
              "vegan",
              "halal"
            ],
            "imageUrl": null,
            "imageAlt": null
          }
        ]
      },
      {
        "id": "wraps-3",
        "name": {
          "en": "Wraps",
          "es": "Wraps",
          "zh-CN": "卷饼",
          "vi": "Cuốn",
          "tl": "Mga Wrap"
        },
        "items": [
          {
            "id": "green-light-chicken-wrap-1",
            "name": {
              "en": "Green Light Chicken Wrap",
              "es": "Wrap de Pollo Green Light",
              "zh-CN": "绿灯鸡肉卷",
              "vi": "Cuốn Gà Green Light",
              "tl": "Green Light Chicken Wrap"
            },
            "description": {
              "en": "Grilled chicken, avocado, spinach, tomato, and basil pesto in a spinach tortilla.",
              "es": "Pollo a la parrilla, aguacate, espinacas, tomate y pesto de albahaca en una tortilla de espinacas.",
              "zh-CN": "烤鸡肉、牛油果、菠菜、西红柿和罗勒青酱，包在菠菜薄饼中。",
              "vi": "Gà nướng, bơ, rau chân vịt, cà chua và sốt pesto húng quế trong bánh tortilla rau chân vịt.",
              "tl": "Inihaw na manok, avocado, spinach, kamatis, at basil pesto sa isang spinach tortilla."
            },
            "price": 12.5,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "retro-falafel-wrap-2",
            "name": {
              "en": "Retro Falafel Wrap",
              "es": "Wrap de Falafel Retro",
              "zh-CN": "复古法拉费卷",
              "vi": "Cuốn Falafel Cổ điển",
              "tl": "Retro Falafel Wrap"
            },
            "description": {
              "en": "Crispy falafel, hummus, cucumber, shredded lettuce, and tahini in a whole wheat wrap.",
              "es": "Falafel crujiente, hummus, pepino, lechuga picada y tahini en una tortilla integral.",
              "zh-CN": "香脆法拉费、鹰嘴豆泥、黄瓜、生菜丝和芝麻酱，包在全麦卷饼中。",
              "vi": "Falafel giòn, hummus, dưa leo, xà lách bào và tahini trong bánh cuốn mì nguyên cám.",
              "tl": "Malutong na falafel, hummus, pipino, ginkadkad na lettuce, at tahini sa whole wheat wrap."
            },
            "price": 11.5,
            "dietaryTags": [
              "vegan",
              "halal"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "electric-turkey-club-wrap-3",
            "name": {
              "en": "Electric Turkey Club Wrap",
              "es": "Wrap Club de Pavo Eléctrico",
              "zh-CN": "电音火鸡俱乐部卷",
              "vi": "Cuốn Gà Tây Club Điện",
              "tl": "Electric Turkey Club Wrap"
            },
            "description": {
              "en": "Sliced turkey breast, bacon, avocado, mixed greens, tomato, and light garlic aioli in a tomato tortilla.",
              "es": "Pechuga de pavo en rebanadas, tocino, aguacate, verdes mixtos, tomate y alioli de ajo ligero en una tortilla de tomate.",
              "zh-CN": "切片火鸡胸肉、培根、牛油果、混合生菜、西红柿和清淡大蒜蛋黄酱，包在番茄薄饼中。",
              "vi": "Ức gà tây thái lát, thịt xông khói, bơ, rau trộn, cà chua và sốt tỏi aioli nhẹ trong bánh tortilla cà chua.",
              "tl": "Hiniwang turkey breast, bacon, avocado, halo-halong gulay, kamatis, at light garlic aioli sa tomato tortilla."
            },
            "price": 13,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "disco-veggie-wrap-4",
            "name": {
              "en": "Disco Veggie Wrap",
              "es": "Wrap Vegetariano Disco",
              "zh-CN": "迪斯科素食卷",
              "vi": "Cuốn Rau củ Disco",
              "tl": "Disco Veggie Wrap"
            },
            "description": {
              "en": "Hummus, roasted bell peppers, zucchini, yellow squash, spinach, feta cheese, and balsamic glaze in a spinach wrap.",
              "es": "Hummus, pimientos asados, calabacín, calabaza amarilla, espinacas, queso feta y glaseado balsámico en una tortilla de espinacas.",
              "zh-CN": "鹰嘴豆泥、烤彩椒、西葫芦、黄南瓜、菠菜、羊乳酪和香醋酱，包在菠菜卷饼中。",
              "vi": "Hummus, ớt chuông nướng, bí ngòi, bí vàng, rau chân vịt, phô mai feta và sốt balsamic trong bánh cuốn rau chân vịt.",
              "tl": "Hummus, inihaw na kampanilya, zucchini, dilaw na kalabasa, spinach, feta cheese, at balsamic glaze sa spinach wrap."
            },
            "price": 11,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          }
        ]
      },
      {
        "id": "smoothies-juices-4",
        "name": {
          "en": "Smoothies & Juices",
          "es": "Batidos y Jugos",
          "zh-CN": "冰沙与鲜榨果汁",
          "vi": "Sinh tố & Nước ép",
          "tl": "Mga Smoothie at Juice"
        },
        "items": [
          {
            "id": "stayin-alive-green-smoothie-1",
            "name": {
              "en": "Stayin' Alive Green Smoothie",
              "es": "Batido Verde Stayin' Alive",
              "zh-CN": "生生不息绿冰沙",
              "vi": "Sinh tố Xanh Stayin' Alive",
              "tl": "Stayin' Alive Green Smoothie"
            },
            "description": {
              "en": "Kale, spinach, green apple, banana, pineapple, and coconut water.",
              "es": "Rizal, espinaca, manzana verde, plátano, piña y agua de coco.",
              "zh-CN": "羽衣甘蓝、菠菜、青苹果、香蕉、菠萝和椰子水。",
              "vi": "Cải xoăn, rau chân vịt, táo xanh, chuối, dứa và nước dừa.",
              "tl": "Kale, spinach, berdeng mansanas, saging, pinya, at tubig ng niyog."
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
            "id": "electric-lemonade-juice-2",
            "name": {
              "en": "Electric Lemonade Juice",
              "es": "Jugo Limonada Eléctrica",
              "zh-CN": "电音柠檬汁",
              "vi": "Nước ép Chanh Điện",
              "tl": "Electric Lemonade Juice"
            },
            "description": {
              "en": "Lemon, ginger, green apple, cucumber, and mint cold-pressed juice.",
              "es": "Jugo prensado en frío de limón, jengibre, manzana verde, pepino y menta.",
              "zh-CN": "柠檬、生姜、青苹果、黄瓜和薄荷冷压果汁。",
              "vi": "Nước ép lạnh chanh, gừng, táo xanh, dưa leo và bạc hà.",
              "tl": "Cold-pressed juice na may lemon, luya, berdeng mansanas, pipino, at mint."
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
            "id": "funky-berry-protein-shake-3",
            "name": {
              "en": "Funky Berry Protein Shake",
              "es": "Batido de Proteína Funky Berry",
              "zh-CN": "朋克浆果蛋白奶昔",
              "vi": "Sữa lắc Protein Funky Berry",
              "tl": "Funky Berry Protein Shake"
            },
            "description": {
              "en": "Mixed berries, plant-based vanilla protein, almond milk, almond butter, and chia seeds.",
              "es": "Bayas mixtas, proteína vegetal de vainilla, leche de almendras, mantequilla de almendras y semillas de chía.",
              "zh-CN": "混合浆果、植物香草蛋白粉、杏仁奶、杏仁酱和奇亚籽。",
              "vi": "Quả mọng hỗn hợp, bột protein thực vật vị vani, sữa hạnh nhân, bơ hạnh nhân và hạt chia.",
              "tl": "Halo-halong berries, plant-based vanilla protein, gatas ng almond, almond butter, at chia seeds."
            },
            "price": 9.5,
            "dietaryTags": [
              "vegan",
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "tropical-disco-sunrise-4",
            "name": {
              "en": "Tropical Disco Sunrise",
              "es": "Amanecer Disco Tropical",
              "zh-CN": "热带迪斯科日出",
              "vi": "Bình minh Disco Nhiệt đới",
              "tl": "Tropical Disco Sunrise"
            },
            "description": {
              "en": "Mango, pineapple, orange juice, turmeric, and coconut milk.",
              "es": "Mango, piña, jugo de naranja, cúrcuma y leche de coco.",
              "zh-CN": "芒果、菠萝、橙汁、姜黄和椰奶。",
              "vi": "Xoài, dứa, nước cam, nghệ và nước cốt dừa.",
              "tl": "Mangga, pinya, juice ng orange, luyang-dilaw, at gata ng niyog."
            },
            "price": 8.5,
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
    "id": "tacos-a-go-go-houston",
    "name": "Tacos A Go Go",
    "city": "Houston",
    "state": "TX",
    "neighborhood": "Midtown",
    "zip": "77002",
    "address": "2904 Travis St",
    "phone": "(713) 529-8226",
    "openingHours": {
      "mon": {
        "open": "07:00",
        "close": "22:00"
      },
      "tue": {
        "open": "07:00",
        "close": "22:00"
      },
      "wed": {
        "open": "07:00",
        "close": "22:00"
      },
      "thu": {
        "open": "07:00",
        "close": "22:00"
      },
      "fri": {
        "open": "07:00",
        "close": "03:00"
      },
      "sat": {
        "open": "08:00",
        "close": "03:00"
      },
      "sun": {
        "open": "08:00",
        "close": "22:00"
      }
    },
    "lastVerified": "2027-01-01",
    "sourceUrl": "https://tacosagogo.com/",
    "isPlaceholder": false,
    "categories": [
      {
        "id": "breakfast-tacos-1",
        "name": {
          "en": "Breakfast Tacos",
          "es": "Tacos de Desayuno",
          "zh-CN": "早餐塔可",
          "vi": "Taco Bữa Sáng",
          "tl": "Almusal na Tacos"
        },
        "items": [
          {
            "id": "potato-egg-taco-1",
            "name": {
              "en": "Potato & Egg Taco",
              "es": "Taco de Papa y Huevo",
              "zh-CN": "土豆鸡蛋塔可",
              "vi": "Taco Khoai Tây & Trứng",
              "tl": "Taco ng Patatas at Itlog"
            },
            "description": {
              "en": "Fresh eggs and crispy potatoes in a warm tortilla.",
              "es": "Huevos frescos y papas crujientes en una tortilla caliente.",
              "zh-CN": "新鲜鸡蛋和脆土豆，用热玉米饼包裹。",
              "vi": "Trứng tươi và khoai tây giòn trong một chiếc bánh ngô ấm.",
              "tl": "Sariwang itlog at malutong na patatas sa isang mainit na tortilla."
            },
            "price": 3.25,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "bacon-egg-taco-2",
            "name": {
              "en": "Bacon & Egg Taco",
              "es": "Taco de Tocino y Huevo",
              "zh-CN": "培根鸡蛋塔可",
              "vi": "Taco Thịt Xông Khói & Trứng",
              "tl": "Taco ng Bacon at Itlog"
            },
            "description": {
              "en": "Crispy bacon and fresh eggs.",
              "es": "Tocino crujiente y huevos frescos.",
              "zh-CN": "脆皮培根和新鲜鸡蛋。",
              "vi": "Thịt xông khói giòn và trứng tươi.",
              "tl": "Malutong na bacon at sariwang itlog."
            },
            "price": 3.5,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "chorizo-egg-taco-3",
            "name": {
              "en": "Chorizo & Egg Taco",
              "es": "Taco de Chorizo y Huevo",
              "zh-CN": "辣香肠鸡蛋塔可",
              "vi": "Taco Xúc Xích Cay & Trứng",
              "tl": "Taco ng Chorizo at Itlog"
            },
            "description": {
              "en": "Spicy Mexican chorizo with fresh eggs.",
              "es": "Chorizo mexicano picante con huevos frescos.",
              "zh-CN": "香辣墨西哥香肠配新鲜鸡蛋。",
              "vi": "Xúc xích cay Mexico với trứng tươi.",
              "tl": "Maanghang na Mexican chorizo na may sariwang itlog."
            },
            "price": 3.5,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "bean-cheese-taco-4",
            "name": {
              "en": "Bean & Cheese Taco",
              "es": "Taco de Frijol y Queso",
              "zh-CN": "豆类奶酪塔可",
              "vi": "Taco Đậu & Phô Mai",
              "tl": "Taco ng Beans at Keso"
            },
            "description": {
              "en": "Refried beans and melted cheese.",
              "es": "Frijoles refritos y queso derretido.",
              "zh-CN": "炸豆泥和融化的奶酪。",
              "vi": "Đậu nghiền chiên và phô mai tan chảy.",
              "tl": "Piniritong beans at tinunaw na keso."
            },
            "price": 3.25,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "migas-taco-5",
            "name": {
              "en": "Migas Taco",
              "es": "Taco de Migas",
              "zh-CN": "米加斯塔可",
              "vi": "Taco Migas",
              "tl": "Taco ng Migas"
            },
            "description": {
              "en": "Eggs scrambled with tortilla strips, cheese, and pico de gallo.",
              "es": "Huevos revueltos con tiritas de tortilla, queso y pico de gallo.",
              "zh-CN": "炒鸡蛋配玉米饼条、奶酪和鲜Salsa酱。",
              "vi": "Trứng khuấy với dải bánh ngô, phô mai và pico de gallo.",
              "tl": "Itlog na hinaluan ng piraso ng tortilla, keso, at pico de gallo."
            },
            "price": 3.75,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "steak-egg-taco-6",
            "name": {
              "en": "Steak & Egg Taco",
              "es": "Taco de Bistec y Huevo",
              "zh-CN": "牛排鸡蛋塔可",
              "vi": "Taco Bít Tết & Trứng",
              "tl": "Taco ng Steak at Itlog"
            },
            "description": {
              "en": "Tender steak and fresh eggs.",
              "es": "Bistec tierno y huevos frescos.",
              "zh-CN": "嫩牛排和新鲜鸡蛋。",
              "vi": "Thịt bò mềm và trứng tươi.",
              "tl": "Malambot na steak at sariwang itlog."
            },
            "price": 4.25,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          }
        ]
      },
      {
        "id": "tacos-2",
        "name": {
          "en": "Tacos",
          "es": "Tacos",
          "zh-CN": "塔可",
          "vi": "Taco",
          "tl": "Mga Taco"
        },
        "items": [
          {
            "id": "barbacoa-taco-1",
            "name": {
              "en": "Barbacoa Taco",
              "es": "Taco de Barbacoa",
              "zh-CN": "慢烤牛肉塔可",
              "vi": "Taco Thịt Bò Hầm",
              "tl": "Taco ng Barbacoa"
            },
            "description": {
              "en": "Slow-cooked tender barbacoa with onions and cilantro.",
              "es": "Barbacoa tierna cocinada a fuego lento con cebolla y cilantro.",
              "zh-CN": "慢炖软嫩牛肉，配洋葱和香菜。",
              "vi": "Thịt bò hầm mềm nhừ với hành tây và rau mùi.",
              "tl": "Mabagal na niluto at malambot na barbacoa na may sibuyas at cilantro."
            },
            "price": 4.5,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "carnitas-taco-2",
            "name": {
              "en": "Carnitas Taco",
              "es": "Taco de Carnitas",
              "zh-CN": "手撕猪肉塔可",
              "vi": "Taco Thịt Heo Quay",
              "tl": "Taco ng Carnitas"
            },
            "description": {
              "en": "Slow-roasted pork with cilantro and onions.",
              "es": "Cerdo asado a fuego lento con cilantro y cebolla.",
              "zh-CN": "慢烤猪肉配香菜和洋葱。",
              "vi": "Thịt heo quay chậm với rau mùi và hành tây.",
              "tl": "Mabagal na inihaw na baboy na may cilantro at sibuyas."
            },
            "price": 4.25,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "al-pastor-taco-3",
            "name": {
              "en": "Al Pastor Taco",
              "es": "Taco al Pastor",
              "zh-CN": "牧场风味猪肉塔可",
              "vi": "Taco Thịt Heo Al Pastor",
              "tl": "Taco ng Al Pastor"
            },
            "description": {
              "en": "Marinated pork with pineapple, onions, and cilantro.",
              "es": "Cerdo marinado con piña, cebolla y cilantro.",
              "zh-CN": "腌制猪肉配菠萝、洋葱和香菜。",
              "vi": "Thịt heo ướp với dứa, hành tây và rau mùi.",
              "tl": "Minarinate na baboy na may pinya, sibuyas, at cilantro."
            },
            "price": 4.25,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "pollo-asado-taco-4",
            "name": {
              "en": "Pollo Asado Taco",
              "es": "Taco de Pollo Asado",
              "zh-CN": "烤鸡肉塔可",
              "vi": "Taco Gà Nướng",
              "tl": "Taco ng Pollo Asado"
            },
            "description": {
              "en": "Grilled chicken with fresh cilantro and onions.",
              "es": "Pollo a la parrilla con cilantro fresco y cebolla.",
              "zh-CN": "烤鸡肉配新鲜香菜和洋葱。",
              "vi": "Gà nướng với rau mùi tươi và hành tây.",
              "tl": "Inihaw na manok na may sariwang cilantro at sibuyas."
            },
            "price": 4.25,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "carne-asada-taco-5",
            "name": {
              "en": "Carne Asada Taco",
              "es": "Taco de Carne Asada",
              "zh-CN": "烤牛肉塔可",
              "vi": "Taco Thịt Bò Nướng",
              "tl": "Taco ng Carne Asada"
            },
            "description": {
              "en": "Grilled steak with onions and cilantro.",
              "es": "Bistec a la parrilla con cebolla y cilantro.",
              "zh-CN": "烤牛排配洋葱和香菜。",
              "vi": "Thịt bò nướng với hành tây và rau mùi.",
              "tl": "Inihaw na steak na may sibuyas at cilantro."
            },
            "price": 4.75,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "baja-fish-taco-6",
            "name": {
              "en": "Baja Fish Taco",
              "es": "Taco de Pescado Baja",
              "zh-CN": "下加利福尼亚鱼肉塔可",
              "vi": "Taco Cá Kiểu Baja",
              "tl": "Taco ng Baja Fish"
            },
            "description": {
              "en": "Crispy fish with cabbage slaw and chipotle mayo.",
              "es": "Pescado crujiente con ensalada de repollo y mayonesa de chipotle.",
              "zh-CN": "脆皮鱼配卷心菜沙拉和辣味蛋黄酱。",
              "vi": "Cá giòn với bắp cải thái nhỏ và sốt mayonnaise chipotle.",
              "tl": "Malutong na isda na may repolyo at chipotle mayo."
            },
            "price": 4.95,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "mushroom-poblano-taco-7",
            "name": {
              "en": "Mushroom & Poblano Taco",
              "es": "Taco de Hongos y Poblano",
              "zh-CN": "蘑菇波布拉诺辣椒塔可",
              "vi": "Taco Nấm & Ớt Poblano",
              "tl": "Taco ng Mushroom at Poblano"
            },
            "description": {
              "en": "Sautéed mushrooms and roasted poblano peppers.",
              "es": "Hongos salteados y chiles poblanos asados.",
              "zh-CN": "炒蘑菇和烤波布拉诺辣椒。",
              "vi": "Nấm xào và ớt poblano nướng.",
              "tl": "Ginisa na kabute at inihaw na poblano peppers."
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
            "id": "crispy-avocado-taco-8",
            "name": {
              "en": "Crispy Avocado Taco",
              "es": "Taco de Aguacate Crujiente",
              "zh-CN": "香脆牛油果塔可",
              "vi": "Taco Bơ Chiên Giòn",
              "tl": "Taco ng Crispy Avocado"
            },
            "description": {
              "en": "Fried avocado slices with chipotle sauce and cabbage.",
              "es": "Rodajas de aguacate frito con salsa de chipotle y repollo.",
              "zh-CN": "炸牛油果片配辣酱和卷心菜。",
              "vi": "Miếng bơ chiên giòn với sốt chipotle và bắp cải.",
              "tl": "Prinitong avocado na may chipotle sauce at repolyo."
            },
            "price": 4.5,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          }
        ]
      },
      {
        "id": "sides-drinks-3",
        "name": {
          "en": "Sides & Drinks",
          "es": "Acompañamientos y Bebidas",
          "zh-CN": "小吃与饮料",
          "vi": "Món Phụ & Đồ Uống",
          "tl": "Mga Paborito at Inumin"
        },
        "items": [
          {
            "id": "chips-salsa-1",
            "name": {
              "en": "Chips & Salsa",
              "es": "Totopos y Salsa",
              "zh-CN": "玉米片配萨尔萨酱",
              "vi": "Bánh Ngô Chiên & Sốt Salsa",
              "tl": "Chips at Salsa"
            },
            "description": {
              "en": "Freshly fried tortilla chips served with house-made salsa.",
              "es": "Totopos recién fritos servidos con salsa casera.",
              "zh-CN": "新鲜炸制的玉米片，配自制萨尔萨酱。",
              "vi": "Bánh ngô chiên giòn tươi được phục vụ với sốt salsa tự làm.",
              "tl": "Sariwang pritong tortilla chips na may kasamang gawang-bahay na salsa."
            },
            "price": 3.99,
            "dietaryTags": [
              "vegetarian",
              "vegan",
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "chips-queso-2",
            "name": {
              "en": "Chips & Queso",
              "es": "Totopos y Queso",
              "zh-CN": "玉米片配热奶酪酱",
              "vi": "Bánh Ngô Chiên & Sốt Phô Mai",
              "tl": "Chips at Queso"
            },
            "description": {
              "en": "Warm, melted cheese dip served with crispy tortilla chips.",
              "es": "Dip de queso caliente y derretido servido con totopos crujientes.",
              "zh-CN": "热腾腾的融化奶酪蘸酱，配脆玉米片。",
              "vi": "Sốt phô mai ấm, tan chảy được phục vụ với bánh ngô chiên giòn.",
              "tl": "Mainit at tunaw na keso na may kasamang malutong na tortilla chips."
            },
            "price": 5.99,
            "dietaryTags": [
              "vegetarian",
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "guacamole-chips-3",
            "name": {
              "en": "Guacamole & Chips",
              "es": "Guacamole y Totopos",
              "zh-CN": "鳄梨酱配玉米片",
              "vi": "Bơ Nghiền & Bánh Ngô Chiên",
              "tl": "Guacamole at Chips"
            },
            "description": {
              "en": "Freshly mashed avocados, lime, and cilantro with chips.",
              "es": "Aguacates recién machacados, limón y cilantro con totopos.",
              "zh-CN": "新鲜捣碎的牛油果、青柠和香菜，配玉米片。",
              "vi": "Bơ nghiền tươi, chanh và rau mùi với bánh ngô chiên.",
              "tl": "Sariwang ginisang avocado, kalamansi, at cilantro na may chips."
            },
            "price": 6.99,
            "dietaryTags": [
              "vegetarian",
              "vegan",
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "mexican-coke-4",
            "name": {
              "en": "Mexican Coke",
              "es": "Coca-Cola Mexicana",
              "zh-CN": "墨西哥可乐",
              "vi": "Coca Mexico",
              "tl": "Mexican Coke"
            },
            "description": {
              "en": "Classic Coca-Cola made with real cane sugar in a glass bottle.",
              "es": "Coca-Cola clásica hecha con azúcar de caña real en botella de vidrio.",
              "zh-CN": "采用真蔗糖制作的经典玻璃瓶装可口可乐。",
              "vi": "Coca-Cola cổ điển làm từ đường mía thật trong chai thủy tinh.",
              "tl": "Klasikong Coca-Cola na gawa sa totoong tubo sa bote ng salamin."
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
            "id": "horchata-5",
            "name": {
              "en": "Horchata",
              "es": "Horchata",
              "zh-CN": "肉桂大米饮",
              "vi": "Nước Horchata",
              "tl": "Horchata"
            },
            "description": {
              "en": "Traditional sweet rice milk flavored with cinnamon.",
              "es": "Bebida tradicional dulce de arroz aromatizada con canela.",
              "zh-CN": "传统甜米浆，带有肉桂风味。",
              "vi": "Sữa gạo ngọt truyền thống hương vị quế.",
              "tl": "Tradisyonal at matamis na gatas ng bigas na may lasang kanela."
            },
            "price": 3.5,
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
    "id": "jinya-ramen-bar-houston",
    "name": "Jinya Ramen Bar",
    "city": "Houston",
    "state": "TX",
    "neighborhood": "Midtown",
    "zip": "77002",
    "address": "3201 Louisiana St",
    "phone": "(713) 533-9288",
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
    "sourceUrl": "https://www.jinyaramenbar.com/locations/houston-tx-midtown/",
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
            "id": "brussels-sprouts-1",
            "name": {
              "en": "Brussels Sprouts",
              "es": "Coles de Bruselas",
              "zh-CN": "抱子甘蓝",
              "vi": "Cải mầm Brussels",
              "tl": "Brussels Sprouts"
            },
            "description": {
              "en": "Crispy Brussels sprouts with truffle oil.",
              "es": "Coles de Bruselas crujientes con aceite de trufa.",
              "zh-CN": "脆皮抱子甘蓝配松露油。",
              "vi": "Cải mầm Brussels giòn với dầu nấm truffle.",
              "tl": "Malutong na Brussels sprouts na may truffle oil."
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
            "id": "edamame-2",
            "name": {
              "en": "Edamame",
              "es": "Edamame",
              "zh-CN": "毛豆",
              "vi": "Đậu nành Nhật",
              "tl": "Edamame"
            },
            "description": {
              "en": "Boiled young soybeans with sea salt.",
              "es": "Soja tierna hervida con sal marina.",
              "zh-CN": "水煮嫩大豆配海盐。",
              "vi": "Đậu nành non luộc với muối biển.",
              "tl": "Pinakuluang batang soybeans na may asin sa dagat."
            },
            "price": 6,
            "dietaryTags": [
              "vegan",
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "jinya-bun-3",
            "name": {
              "en": "Jinya Bun",
              "es": "Panecillo Jinya",
              "zh-CN": "Jinya 刈包",
              "vi": "Bánh bao Jinya",
              "tl": "Jinya Bun"
            },
            "description": {
              "en": "Steamed bun stuffed with tender chashu pork.",
              "es": "Panecillo al vapor relleno de tierno cerdo chashu.",
              "zh-CN": "夹有嫩叉烧肉的蒸包。",
              "vi": "Bánh bao hấp nhân thịt heo chashu mềm.",
              "tl": "Pasingaw na tinapay na pinalamanan ng malambot na chashu pork."
            },
            "price": 7.5,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "crispy-chicken-4",
            "name": {
              "en": "Crispy Chicken",
              "es": "Pollo Crujiente",
              "zh-CN": "脆皮鸡",
              "vi": "Gà Giòn",
              "tl": "Malutong na Manok"
            },
            "description": {
              "en": "Juicy fried chicken thighs with original ponzu sauce.",
              "es": "Muslos de pollo frito jugosos con salsa ponzu original.",
              "zh-CN": "多汁炸鸡腿配原味酸橘汁酱。",
              "vi": "Đùi gà chiên mọng nước với sốt ponzu nguyên bản.",
              "tl": "Makatas na pritong hita ng manok na may orihinal na ponzu sauce."
            },
            "price": 9.5,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "takoyaki-5",
            "name": {
              "en": "Takoyaki",
              "es": "Takoyaki",
              "zh-CN": "章鱼烧",
              "vi": "Bánh bạch tuộc Takoyaki",
              "tl": "Takoyaki"
            },
            "description": {
              "en": "Octopus balls drizzled with mayonnaise and takoyaki sauce.",
              "es": "Bolas de pulpo rociadas con mayonesa y salsa takoyaki.",
              "zh-CN": "章鱼小丸子，淋上美乃滋和章鱼烧酱。",
              "vi": "Bánh bạch tuộc phủ sốt mayonnaise và sốt takoyaki.",
              "tl": "Mga bola ng pugita na may mayonnaise at takoyaki sauce."
            },
            "price": 8.5,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "pork-gyoza-6",
            "name": {
              "en": "Pork Gyoza",
              "es": "Gyoza de Cerdo",
              "zh-CN": "猪肉煎饺",
              "vi": "Há cảo thịt heo",
              "tl": "Pork Gyoza"
            },
            "description": {
              "en": "Handmade pork potstickers.",
              "es": "Empanadillas de cerdo hechas a mano.",
              "zh-CN": "手工猪肉锅贴。",
              "vi": "Há cảo chiên giòn thủ công nhân thịt heo.",
              "tl": "Gawang-kamay na pork potstickers."
            },
            "price": 8.5,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "salmon-poke-tacos-7",
            "name": {
              "en": "Salmon Poke Tacos",
              "es": "Tacos de Poke de Salmón",
              "zh-CN": "三文鱼波奇塔可",
              "vi": "Tacos Poke Cá Hồi",
              "tl": "Salmon Poke Tacos"
            },
            "description": {
              "en": "Crispy wonton taco shell filled with spicy salmon poke.",
              "es": "Cáscara de taco de wonton crujiente rellena de poke de salmón picante.",
              "zh-CN": "脆皮馄饨塔可饼壳，填满香辣三文鱼波奇。",
              "vi": "Vỏ bánh taco hoành thánh giòn nhân poke cá hồi cay.",
              "tl": "Malutong na wonton taco shell na puno ng maanghang na salmon poke."
            },
            "price": 9,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "caramelized-cauliflower-8",
            "name": {
              "en": "Caramelized Cauliflower",
              "es": "Coliflor Caramelizada",
              "zh-CN": "焦糖花椰菜",
              "vi": "Súp lơ caramel",
              "tl": "Caramelized Cauliflower"
            },
            "description": {
              "en": "Crispy cauliflower with sweet and spicy sauce.",
              "es": "Coliflor crujiente con salsa agridulce y picante.",
              "zh-CN": "脆皮花椰菜配甜辣酱。",
              "vi": "Súp lơ giòn với sốt ngọt và cay.",
              "tl": "Malutong na cauliflower na may matamis at maanghang na sarsa."
            },
            "price": 8,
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
        "id": "ramen-2",
        "name": {
          "en": "Ramen",
          "es": "Ramen",
          "zh-CN": "拉面",
          "vi": "Mì Ramen",
          "tl": "Ramen"
        },
        "items": [
          {
            "id": "jinya-tonkotsu-black-1",
            "name": {
              "en": "Jinya Tonkotsu Black",
              "es": "Jinya Tonkotsu Negro",
              "zh-CN": "Jinya 黑豚骨拉面",
              "vi": "Mì Tonkotsu Đen Jinya",
              "tl": "Jinya Tonkotsu Black"
            },
            "description": {
              "en": "Pork broth, chashu, egg, wood ear mushroom, and fried onion.",
              "es": "Caldo de cerdo, chashu, huevo, hongo oreja de madera y cebolla frita.",
              "zh-CN": "猪骨汤、叉烧、鸡蛋、木耳和炸洋葱。",
              "vi": "Nước dùng xương heo, chashu, trứng, nấm mèo và hành phi.",
              "tl": "Sabaw ng baboy, chashu, itlog, wood ear mushroom, at pritong sibuyas."
            },
            "price": 16.5,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "spicy-chicken-ramen-2",
            "name": {
              "en": "Spicy Chicken Ramen",
              "es": "Ramen de Pollo Picante",
              "zh-CN": "香辣鸡肉拉面",
              "vi": "Mì Gà Cay Ramen",
              "tl": "Spicy Chicken Ramen"
            },
            "description": {
              "en": "Chicken broth, chicken chashu, spinach, spicy sauce.",
              "es": "Caldo de pollo, chashu de pollo, espinacas, salsa picante.",
              "zh-CN": "鸡肉汤、鸡叉烧、菠菜、辣酱。",
              "vi": "Nước dùng gà, chashu gà, rau chân vịt, sốt cay.",
              "tl": "Sabaw ng manok, chicken chashu, spinach, maanghang na sarsa."
            },
            "price": 15.5,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "spicy-creamy-vegan-ramen-3",
            "name": {
              "en": "Spicy Creamy Vegan Ramen",
              "es": "Ramen Vegano Cremoso Picante",
              "zh-CN": "香辣浓郁素食拉面",
              "vi": "Mì Ramen Chay Kem Cay",
              "tl": "Spicy Creamy Vegan Ramen"
            },
            "description": {
              "en": "Vegetable broth, tofu, spinach, broccoli, garlic oil.",
              "es": "Caldo de verduras, tofu, espinacas, brócoli, aceite de ajo.",
              "zh-CN": "蔬菜汤、豆腐、菠菜、西兰花、蒜油。",
              "vi": "Nước dùng rau củ, đậu hũ, rau chân vịt, bông cải xanh, dầu tỏi.",
              "tl": "Sabaw ng gulay, tofu, spinach, broccoli, garlic oil."
            },
            "price": 16,
            "dietaryTags": [
              "vegetarian",
              "vegan",
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "chicken-paitan-4",
            "name": {
              "en": "Chicken Paitan",
              "es": "Paitan de Pollo",
              "zh-CN": "浓汤鸡白汤拉面",
              "vi": "Mì Gà Paitan",
              "tl": "Chicken Paitan"
            },
            "description": {
              "en": "Thick chicken broth, chicken chashu, green onion, seasoned egg.",
              "es": "Caldo de pollo espeso, chashu de pollo, cebollino, huevo sazonado.",
              "zh-CN": "浓鸡汤、鸡叉烧、葱花、调味蛋。",
              "vi": "Nước dùng gà đặc, chashu gà, hành lá, trứng ngâm tương.",
              "tl": "Makapal na sabaw ng manok, chicken chashu, berdeng sibuyas, itlog."
            },
            "price": 15.5,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "slurp-up-pork-5",
            "name": {
              "en": "Slurp Up Pork",
              "es": "Slurp Up Cerdo",
              "zh-CN": "吸面猪肉拉面",
              "vi": "Mì Heo Slurp Up",
              "tl": "Slurp Up Pork"
            },
            "description": {
              "en": "Extra chashu pork, pork broth, seasoned egg, green onion.",
              "es": "Cerdo chashu extra, caldo de cerdo, huevo sazonado, cebollino.",
              "zh-CN": "额外叉烧肉、猪骨汤、调味蛋、葱花。",
              "vi": "Thịt heo chashu thêm, nước dùng xương heo, trứng ngâm tương, hành lá.",
              "tl": "Dagdag na chashu pork, sabaw ng baboy, itlog, berdeng sibuyas."
            },
            "price": 17.5,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "tokyo-chicken-ramen-6",
            "name": {
              "en": "Tokyo Chicken Ramen",
              "es": "Ramen de Pollo Tokyo",
              "zh-CN": "东京鸡肉拉面",
              "vi": "Mì Gà Tokyo",
              "tl": "Tokyo Chicken Ramen"
            },
            "description": {
              "en": "Clear chicken broth, bamboo shoots, green onion, fish cake.",
              "es": "Caldo de pollo claro, brotes de bambú, cebollino, pastel de pescado.",
              "zh-CN": "清鸡汤、笋尖、葱花、鱼饼。",
              "vi": "Nước dùng gà trong, măng, hành lá, chả cá.",
              "tl": "Malinaw na sabaw ng manok, bamboo shoots, berdeng sibuyas, fish cake."
            },
            "price": 14.5,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "spicy-tonkotsu-7",
            "name": {
              "en": "Spicy Tonkotsu",
              "es": "Tonkotsu Picante",
              "zh-CN": "香辣豚骨拉面",
              "vi": "Mì Tonkotsu Cay",
              "tl": "Spicy Tonkotsu"
            },
            "description": {
              "en": "Pork broth with spicy chili paste, chashu, bean sprouts.",
              "es": "Caldo de cerdo con pasta de chile picante, chashu, brotes de soja.",
              "zh-CN": "猪骨汤配香辣辣椒酱、叉烧、豆芽。",
              "vi": "Nước dùng xương heo với sốt ớt cay, chashu, giá đỗ.",
              "tl": "Sabaw ng baboy na may maanghang na chili paste, chashu, bean sprouts."
            },
            "price": 16.5,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "jinya-glow-in-the-dark-ramen-8",
            "name": {
              "en": "Jinya 'Glow in the Dark' Ramen",
              "es": "Ramen Jinya 'Brilla en la Oscuridad'",
              "zh-CN": "Jinya 特色招牌拉面",
              "vi": "Mì Ramen Đặc Biệt Jinya",
              "tl": "Jinya Special Ramen"
            },
            "description": {
              "en": "Rich pork broth with premium toppings and extra garlic.",
              "es": "Caldo de cerdo rico con ingredientes premium y ajo extra.",
              "zh-CN": "浓郁猪骨汤配顶级配料和额外大蒜。",
              "vi": "Nước dùng xương heo đậm đà với topping cao cấp và tỏi thêm.",
              "tl": "Mayaman na sabaw ng baboy na may premium toppings at dagdag na bawang."
            },
            "price": 18,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          }
        ]
      },
      {
        "id": "rice-bowls-3",
        "name": {
          "en": "Rice Bowls",
          "es": "Tazones de Arroz",
          "zh-CN": "盖饭",
          "vi": "Cơm Tô",
          "tl": "Rice Bowls"
        },
        "items": [
          {
            "id": "tokyo-curry-rice-1",
            "name": {
              "en": "Tokyo Curry Rice",
              "es": "Arroz con Curry de Tokio",
              "zh-CN": "东京咖喱饭",
              "vi": "Cơm Cà Ri Tokyo",
              "tl": "Tokyo Curry Rice"
            },
            "description": {
              "en": "Japanese curry over rice with pickled ginger.",
              "es": "Curry japonés sobre arroz con jengibre encurtido.",
              "zh-CN": "日式咖喱饭配腌生姜。",
              "vi": "Cơm cà ri kiểu Nhật với gừng muối chua.",
              "tl": "Japanese curry sa ibabaw ng kanin na may pickled ginger."
            },
            "price": 12,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "chashu-rice-bowl-2",
            "name": {
              "en": "Chashu Rice Bowl",
              "es": "Tazón de Arroz con Chashu",
              "zh-CN": "叉烧饭",
              "vi": "Cơm Chashu",
              "tl": "Chashu Rice Bowl"
            },
            "description": {
              "en": "Diced chashu pork, green onion, and seasoned egg over rice.",
              "es": "Cerdo chashu en dados, cebollino y huevo sazonado sobre arroz.",
              "zh-CN": "骰子叉烧肉、葱花和调味蛋盖在米饭上。",
              "vi": "Thịt heo chashu cắt hạt lựu, hành lá và trứng ngâm tương trên cơm.",
              "tl": "Hiniwang chashu pork, berdeng sibuyas, at itlog sa ibabaw ng kanin."
            },
            "price": 9.5,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "salmon-poke-bowl-3",
            "name": {
              "en": "Salmon Poke Bowl",
              "es": "Tazón de Poke de Salmón",
              "zh-CN": "三文鱼波奇饭",
              "vi": "Cơm Poke Cá Hồi",
              "tl": "Salmon Poke Bowl"
            },
            "description": {
              "en": "Fresh salmon, avocado, cucumber, and poke sauce over rice.",
              "es": "Salmón fresco, aguacate, pepino y salsa poke sobre arroz.",
              "zh-CN": "新鲜三文鱼、牛油果、黄瓜和波奇酱盖在米饭上。",
              "vi": "Cá hồi tươi, bơ, dưa chuột và sốt poke trên cơm.",
              "tl": "Sariwang salmon, avocado, pipino, at poke sauce sa ibabaw ng kanin."
            },
            "price": 14.5,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "chicken-teriyaki-bowl-4",
            "name": {
              "en": "Chicken Teriyaki Bowl",
              "es": "Tazón de Pollo Teriyaki",
              "zh-CN": "照烧鸡肉饭",
              "vi": "Cơm Gà Teriyaki",
              "tl": "Chicken Teriyaki Bowl"
            },
            "description": {
              "en": "Grilled chicken with teriyaki sauce over steamed rice.",
              "es": "Pollo a la parrilla con salsa teriyaki sobre arroz al vapor.",
              "zh-CN": "烤鸡配照烧汁盖在蒸米饭上。",
              "vi": "Gà nướng với sốt teriyaki trên cơm hấp.",
              "tl": "Inihaw na manok na may teriyaki sauce sa ibabaw ng kanin."
            },
            "price": 13,
            "dietaryTags": [],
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
            "id": "mochi-ice-cream-1",
            "name": {
              "en": "Mochi Ice Cream",
              "es": "Helado de Mochi",
              "zh-CN": "麻薯冰淇淋",
              "vi": "Kem Mochi",
              "tl": "Mochi Ice Cream"
            },
            "description": {
              "en": "Japanese rice cake filled with ice cream.",
              "es": "Pastel de arroz japonés relleno de helado.",
              "zh-CN": "包裹冰淇淋的日式年糕。",
              "vi": "Bánh gạo Nhật nhân kem lạnh.",
              "tl": "Japanese rice cake na may palamig na ice cream."
            },
            "price": 6,
            "dietaryTags": [
              "vegetarian",
              "gluten-free"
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
              "en": "Silky Japanese style pudding with caramel sauce.",
              "es": "Pudín sedoso al estilo japonés con salsa de caramelo.",
              "zh-CN": "丝滑日式布丁配焦糖酱。",
              "vi": "Bánh pudding mịn kiểu Nhật với sốt caramel.",
              "tl": "Malambot na Japanese-style pudding na may caramel sauce."
            },
            "price": 7,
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
    "id": "damian-s-cucina-italiana-houston",
    "name": "Damian's Cucina Italiana",
    "city": "Houston",
    "state": "TX",
    "neighborhood": "Midtown",
    "zip": "77002",
    "address": "3011 Smith St",
    "phone": "(713) 522-0439",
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
    "sourceUrl": "https://www.damianscucinaitaliana.com/",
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
              "vi": "Thịt bò sống thái mỏng",
              "tl": "Carpaccio ng Baka"
            },
            "description": {
              "en": "Thinly sliced raw tenderloin with capers, arugula, and parmesan cheese.",
              "es": "Lomo crudo en finas rodajas con alcaparras, arúgula y queso parmesano.",
              "zh-CN": "切片生里脊配酸豆、芝麻菜和帕玛森干酪。",
              "vi": "Thịt thăn bò thái mỏng với nụ bạch hoa, rau arugula và phô mai parmesan.",
              "tl": "Manipis na hiwa ng hilaw na tenderloin na may capers, arugula, at kesong parmesan."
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
              "en": "Lightly battered and fried squid served with marinara sauce.",
              "es": "Calamar ligeramente empanizado y frito servido con salsa marinara.",
              "zh-CN": "裹上薄面糊炸至金黄的鱿鱼，配玛丽娜拉酱。",
              "vi": "Mực tẩm bột nhẹ và chiên giòn ăn kèm sốt marinara.",
              "tl": "Magaan na tinadtad at piniritong pusit na inihain na may marinara sauce."
            },
            "price": 17,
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
              "vi": "Bánh mì nướng kiểu Ý",
              "tl": "Bruschetta"
            },
            "description": {
              "en": "Grilled rustic bread rubbed with garlic and topped with fresh tomatoes, basil, and olive oil.",
              "es": "Pan rústico a la parrilla frotado con ajo y cubierto con tomates frescos, albahaca y aceite de oliva.",
              "zh-CN": "烤乡村面包抹上大蒜，配以新鲜西红柿、罗勒和橄榄油。",
              "vi": "Bánh mì nướng kiểu mộc mạc thoa tỏi và phủ cà chua tươi, húng quế, dầu ô liu.",
              "tl": "Inihaw na tinapay na may bawang at nilagyan ng sariwang kamatis, basil, at langis ng oliba."
            },
            "price": 12,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "mozzarella-caprese-4",
            "name": {
              "en": "Mozzarella Caprese",
              "es": "Mozzarella Caprese",
              "zh-CN": "卡普雷塞沙拉",
              "vi": "Salad phô mai mozzarella",
              "tl": "Caprese Salad"
            },
            "description": {
              "en": "Fresh mozzarella, sliced tomatoes, and sweet basil, seasoned with salt and olive oil.",
              "es": "Mozzarella fresca, rodajas de tomate y albahaca dulce, sazonadas con sal y aceite de oliva.",
              "zh-CN": "新鲜马苏里拉奶酪、西红柿片和甜罗勒，以盐和橄榄油调味。",
              "vi": "Phô mai mozzarella tươi, cà chua thái lát và húng quế ngọt, nêm muối và dầu ô liu.",
              "tl": "Sariwang mozzarella, hiwa ng kamatis, at matamis na basil, na may asin at langis ng oliba."
            },
            "price": 15,
            "dietaryTags": [
              "vegetarian",
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "arancini-5",
            "name": {
              "en": "Arancini",
              "es": "Arancini",
              "zh-CN": "意式炸饭团",
              "vi": "Cơm nắm chiên kiểu Ý",
              "tl": "Arancini"
            },
            "description": {
              "en": "Crispy fried risotto balls stuffed with mozzarella and meat ragu.",
              "es": "Bolitas de risotto fritas y crujientes rellenas de mozzarella y ragú de carne.",
              "zh-CN": "香脆的炸意式饭团，内馅为马苏里拉奶酪和肉酱。",
              "vi": "Cơm risotto chiên giòn nhân phô mai mozzarella và sốt thịt băm.",
              "tl": "Malutong na pritong risotto balls na pinalamanan ng mozzarella at meat ragu."
            },
            "price": 14,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          }
        ]
      },
      {
        "id": "salads-and-soups-2",
        "name": {
          "en": "Salads and Soups",
          "es": "Ensaladas y Sopas",
          "zh-CN": "沙拉和汤",
          "vi": "Salad và Súp",
          "tl": "Mga Salad at Sabaw"
        },
        "items": [
          {
            "id": "caesar-salad-1",
            "name": {
              "en": "Caesar Salad",
              "es": "Ensalada César",
              "zh-CN": "凯撒沙拉",
              "vi": "Salad Caesar",
              "tl": "Caesar Salad"
            },
            "description": {
              "en": "Romaine lettuce tossed with traditional Caesar dressing, croutons, and parmesan.",
              "es": "Lechuga romana mezclada con aderezo César tradicional, picatostes y parmesano.",
              "zh-CN": "罗马生菜拌传统凯撒酱、面包丁和帕玛森干酪。",
              "vi": "Rau xà lách romaine trộn với sốt Caesar truyền thống, bánh mì nướng giòn và phô mai parmesan.",
              "tl": "Romaine lettuce na hinaluan ng tradisyonal na Caesar dressing, croutons, at parmesan."
            },
            "price": 13,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "house-green-salad-2",
            "name": {
              "en": "House Green Salad",
              "es": "Ensalada Verde de la Casa",
              "zh-CN": "招牌绿沙拉",
              "vi": "Salad Xanh Đặc Biệt",
              "tl": "House Green Salad"
            },
            "description": {
              "en": "Mixed greens, cherry tomatoes, cucumbers, and house vinaigrette.",
              "es": "Verduras mixtas, tomates cherry, pepinos y vinagreta de la casa.",
              "zh-CN": "混合生菜、圣女果、黄瓜配自制油醋汁。",
              "vi": "Rau xanh trộn, cà chua bi, dưa chuột và sốt giấm dầu của nhà hàng.",
              "tl": "Pinaghalong gulay, cherry tomatoes, pipino, at house vinaigrette."
            },
            "price": 10,
            "dietaryTags": [
              "vegetarian",
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "minestrone-soup-3",
            "name": {
              "en": "Minestrone Soup",
              "es": "Sopa Minestrone",
              "zh-CN": "意式蔬菜汤",
              "vi": "Súp Minestrone",
              "tl": "Minestrone Soup"
            },
            "description": {
              "en": "Traditional Italian vegetable soup with beans and pasta.",
              "es": "Sopa de verduras tradicional italiana con frijoles y pasta.",
              "zh-CN": "传统意式蔬菜汤，含豆类和意面。",
              "vi": "Súp rau củ truyền thống kiểu Ý với đậu và mì.",
              "tl": "Tradisyonal na Italian vegetable soup na may beans at pasta."
            },
            "price": 9,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "lobster-bisque-4",
            "name": {
              "en": "Lobster Bisque",
              "es": "Bisque de Langosta",
              "zh-CN": "龙虾浓汤",
              "vi": "Súp kem hummer",
              "tl": "Lobster Bisque"
            },
            "description": {
              "en": "Rich and creamy soup made with lobster stock and a touch of sherry.",
              "es": "Sopa rica y cremosa elaborada con caldo de langosta y un toque de jerez.",
              "zh-CN": "浓郁香滑的龙虾浓汤，带有一丝雪莉酒香。",
              "vi": "Súp đậm đà béo ngậy nấu từ nước dùng tôm hùm và một chút rượu sherry.",
              "tl": "Mayaman at creamy na sabaw na gawa sa lobster stock at may konting sherry."
            },
            "price": 16,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          }
        ]
      },
      {
        "id": "pasta-and-entrees-3",
        "name": {
          "en": "Pasta and Entrees",
          "es": "Pasta y Platos Principales",
          "zh-CN": "意面和主菜",
          "vi": "Mì Ý và Món Chính",
          "tl": "Pasta at Pangunahing Pagkain"
        },
        "items": [
          {
            "id": "fettuccine-alfredo-1",
            "name": {
              "en": "Fettuccine Alfredo",
              "es": "Fettuccine Alfredo",
              "zh-CN": "奶油宽面",
              "vi": "Mì Fettuccine sốt kem",
              "tl": "Fettuccine Alfredo"
            },
            "description": {
              "en": "Fettuccine pasta tossed in a rich butter and parmesan cheese cream sauce.",
              "es": "Pasta fettuccine mezclada en una rica salsa cremosa de mantequilla y queso parmesano.",
              "zh-CN": "宽面条拌入浓郁的黄油和帕玛森奶酪奶油酱。",
              "vi": "Mì fettuccine trộn trong sốt kem bơ và phô mai parmesan đậm đà.",
              "tl": "Fettuccine pasta na hinaluan ng mayamang butter at parmesan cheese cream sauce."
            },
            "price": 22,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "spaghetti-bolognese-2",
            "name": {
              "en": "Spaghetti Bolognese",
              "es": "Espagueti a la Boloñesa",
              "zh-CN": "肉酱意面",
              "vi": "Mì Ý sốt bò băm",
              "tl": "Spaghetti Bolognese"
            },
            "description": {
              "en": "Classic spaghetti served with Damian's slow-cooked meat ragu.",
              "es": "Espagueti clásico servido con el ragú de carne cocinado a fuego lento de Damian.",
              "zh-CN": "经典意面配Damian慢炖肉酱。",
              "vi": "Mì spaghetti cổ điển ăn kèm sốt thịt bò hầm chậm kiểu Damian.",
              "tl": "Klasikong spaghetti na inihain kasama ang mabagal na nilutong meat ragu ni Damian."
            },
            "price": 24,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "lasagna-al-forno-3",
            "name": {
              "en": "Lasagna al Forno",
              "es": "Lasaña al Horno",
              "zh-CN": "焗千层面",
              "vi": "Mì lasagna đút lò",
              "tl": "Baked Lasagna"
            },
            "description": {
              "en": "Baked layered pasta with meat sauce, ricotta, mozzarella, and parmesan cheese.",
              "es": "Pasta en capas horneada con salsa de carne, ricotta, mozzarella y queso parmesano.",
              "zh-CN": "烘焙层叠千层面，配肉酱、里科塔奶酪、马苏里拉奶酪和帕玛森干酪。",
              "vi": "Mì lá đút lò nhiều lớp với sốt thịt, phô mai ricotta, mozzarella và parmesan.",
              "tl": "Inihurnong layered pasta na may meat sauce, ricotta, mozzarella, at parmesan cheese."
            },
            "price": 25,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "chicken-parmigiana-4",
            "name": {
              "en": "Chicken Parmigiana",
              "es": "Pollo a la Parmigiana",
              "zh-CN": "帕尔马鸡排",
              "vi": "Gà sốt phô mai Parmigiana",
              "tl": "Chicken Parmigiana"
            },
            "description": {
              "en": "Breaded chicken breast baked with marinara sauce and melted mozzarella, served with spaghetti.",
              "es": "Pechuga de pollo empanizada horneada con salsa marinara y mozzarella derretida, servida con espagueti.",
              "zh-CN": "面包屑裹鸡胸肉烤制，配玛丽娜拉酱和融化的马苏里拉奶酪，附带意面。",
              "vi": "Ức gà tẩm bột nướng với sốt marinara và phô mai mozzarella chảy, ăn kèm mì spaghetti.",
              "tl": "Tinapay na dibdib ng manok na inihurno na may marinara sauce at tinunaw na mozzarella, inihain na may spaghetti."
            },
            "price": 28,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "veal-marsala-5",
            "name": {
              "en": "Veal Marsala",
              "es": "Ternera al Marsala",
              "zh-CN": "玛莎拉小牛肉",
              "vi": "Thịt bê sốt rượu Marsala",
              "tl": "Veal Marsala"
            },
            "description": {
              "en": "Sautéed veal scaloppine with mushrooms in a sweet Marsala wine sauce.",
              "es": "Escalopes de ternera salteados con champiñones en una dulce salsa de vino Marsala.",
              "zh-CN": "炒小牛肉薄片配蘑菇和香甜的玛莎拉红酒酱。",
              "vi": "Thịt bê xào nấm trong sốt rượu vang ngọt Marsala.",
              "tl": "Ginisa na veal scaloppine na may mga kabute sa matamis na Marsala wine sauce."
            },
            "price": 32,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "penne-alla-vodka-6",
            "name": {
              "en": "Penne alla Vodka",
              "es": "Penne a la Vodka",
              "zh-CN": "伏特加笔管面",
              "vi": "Mì Penne sốt Vodka",
              "tl": "Penne alla Vodka"
            },
            "description": {
              "en": "Penne pasta in a creamy tomato vodka sauce with a hint of red pepper flakes.",
              "es": "Pasta penne en una cremosa salsa de tomate y vodka con un toque de hojuelas de chile rojo.",
              "zh-CN": "笔管面配浓郁番茄伏特加酱及少许红椒碎。",
              "vi": "Mì penne trong sốt cà chua vodka béo ngậy với chút ớt đỏ khô.",
              "tl": "Penne pasta sa isang creamy tomato vodka sauce na may kaunting red pepper flakes."
            },
            "price": 23,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "osso-buco-7",
            "name": {
              "en": "Osso Buco",
              "es": "Osso Buco",
              "zh-CN": "意式炖牛膝",
              "vi": "Thịt cẳng bò hầm Osso Buco",
              "tl": "Osso Buco"
            },
            "description": {
              "en": "Braised veal shanks cooked with vegetables, white wine, and broth, garnished with gremolata.",
              "es": "Chamorro de ternera estofado cocinado con verduras, vino blanco y caldo, adornado con gremolata.",
              "zh-CN": "红烧牛膝配蔬菜、白葡萄酒和肉汤，缀以柠檬香草碎。",
              "vi": "Thịt cẳng bê om với rau củ, rượu vang trắng và nước dùng, trang trí với gremolata.",
              "tl": "Nilagang veal shanks na niluto na may mga gulay, puting alak, at sabaw, na nilagyan ng gremolata."
            },
            "price": 42,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "linguine-frutti-di-mare-8",
            "name": {
              "en": "Linguine Frutti di Mare",
              "es": "Linguine Frutti di Mare",
              "zh-CN": "海鲜细面",
              "vi": "Mì Linguine hải sản",
              "tl": "Linguine Frutti di Mare"
            },
            "description": {
              "en": "Linguine tossed with shrimp, mussels, clams, and calamari in a garlic white wine or marinara sauce.",
              "es": "Linguine mezclado con camarones, mejillones, almejas y calamares en una salsa de ajo, vino blanco o marinara.",
              "zh-CN": "细面拌虾、贻贝、蛤蜊和鱿鱼，配大蒜白葡萄酒或玛丽娜拉酱。",
              "vi": "Mì linguine trộn tôm, vẹm, nghêu và mực trong sốt tỏi rượu vang trắng hoặc marinara.",
              "tl": "Linguine na hinaluan ng hipon, tahong, clams, at pusit sa garlic white wine o marinara sauce."
            },
            "price": 36,
            "dietaryTags": [],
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
          "vi": "Món tráng miệng",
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
              "en": "Classic Italian dessert made of ladyfingers dipped in coffee, layered with whipped mascarpone.",
              "es": "Postre clásico italiano hecho de bizcochos de soletilla mojados en café, en capas con mascarpone batido.",
              "zh-CN": "经典意式甜点，由浸入咖啡的手指饼干与打发的马斯卡彭奶酪层层叠加而成。",
              "vi": "Món tráng miệng kinh điển của Ý gồm bánh sampa nhúng cà phê, xen kẽ lớp phô mai mascarpone đánh bông.",
              "tl": "Klasikong Italian dessert na gawa sa ladyfingers na ibinabad sa kape, na may whipped mascarpone."
            },
            "price": 10,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "cannoli-2",
            "name": {
              "en": "Cannoli",
              "es": "Cannoli",
              "zh-CN": "意式奶酪卷",
              "vi": "Bánh Cannoli",
              "tl": "Cannoli"
            },
            "description": {
              "en": "Crispy pastry shell filled with a sweet, creamy ricotta filling and chocolate chips.",
              "es": "Cáscara de hojaldre crujiente rellena de un relleno dulce y cremoso de ricotta y chispas de chocolate.",
              "zh-CN": "香脆的酥皮卷，内馅为香甜浓郁的里科塔奶酪和巧克力豆。",
              "vi": "Vỏ bánh giòn nhân phô mai ricotta kem ngọt và vụn sô-cô-la.",
              "tl": "Malutong na pastry shell na puno ng matamis at creamy na ricotta filling at chocolate chips."
            },
            "price": 9,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "panna-cotta-3",
            "name": {
              "en": "Panna Cotta",
              "es": "Panna Cotta",
              "zh-CN": "意式奶冻",
              "vi": "Panna Cotta",
              "tl": "Panna Cotta"
            },
            "description": {
              "en": "Silky cooked cream dessert served with a mixed berry compote.",
              "es": "Postre sedoso de crema cocida servido con compota de frutos rojos mixtos.",
              "zh-CN": "丝滑的煮奶油甜点，配以混合浆果酱。",
              "vi": "Món kem nấu mịn màng ăn kèm sốt mứt quả mọng hỗn hợp.",
              "tl": "Malambot na cooked cream dessert na inihain na may mixed berry compote."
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
            "id": "spumoni-4",
            "name": {
              "en": "Spumoni",
              "es": "Spumoni",
              "zh-CN": "斯普莫尼冰淇淋",
              "vi": "Kem Spumoni",
              "tl": "Spumoni"
            },
            "description": {
              "en": "Traditional Italian molded ice cream consisting of layers containing candied fruit and nuts.",
              "es": "Helado moldeado tradicional italiano que consta de capas que contienen fruta confitada y nueces.",
              "zh-CN": "传统意式模具冰淇淋，包含蜜饯水果和坚果的多层风味。",
              "vi": "Kem định hình truyền thống kiểu Ý gồm các lớp chứa trái cây ướp đường và các loại hạt.",
              "tl": "Tradisyonal na molded ice cream ng Italya na binubuo ng mga patong na may candied fruit at nuts."
            },
            "price": 8,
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
    "id": "glazed-the-doughnut-cafe-houston",
    "name": "Glazed The Doughnut Cafe",
    "city": "Houston",
    "state": "TX",
    "neighborhood": "Greater Uptown",
    "zip": "77090",
    "address": "1333 Fm 1960 Rd W",
    "phone": "(281) 580-8800",
    "openingHours": {
      "mon": {
        "open": "05:00",
        "close": "13:00"
      },
      "tue": {
        "open": "05:00",
        "close": "13:00"
      },
      "wed": {
        "open": "05:00",
        "close": "13:00"
      },
      "thu": {
        "open": "05:00",
        "close": "13:00"
      },
      "fri": {
        "open": "05:00",
        "close": "13:00"
      },
      "sat": {
        "open": "05:00",
        "close": "13:00"
      },
      "sun": {
        "open": "05:00",
        "close": "13:00"
      }
    },
    "lastVerified": "2027-01-01",
    "sourceUrl": "https://www.facebook.com/GlazedTheDoughnutCafe/",
    "isPlaceholder": false,
    "categories": [
      {
        "id": "doughnuts-1",
        "name": {
          "en": "Doughnuts",
          "es": "Donas",
          "zh-CN": "甜甜圈",
          "vi": "Bánh Donut",
          "tl": "Donut"
        },
        "items": [
          {
            "id": "glazed-doughnut-1",
            "name": {
              "en": "Glazed Doughnut",
              "es": "Dona Glaseada",
              "zh-CN": "糖霜甜甜圈",
              "vi": "Bánh Donut Men Đường",
              "tl": "Glazed Donut"
            },
            "description": {
              "en": "Classic light and fluffy yeast doughnut with sweet glaze.",
              "es": "Dona de levadura clásica, ligera y esponjosa con glaseado dulce.",
              "zh-CN": "经典轻盈松软的酵母甜甜圈，配以甜糖霜。",
              "vi": "Bánh donut men truyền thống nhẹ và xốp với lớp men ngọt.",
              "tl": "Klasikong magaan at malambot na lebadura na donut na may matamis na glaze."
            },
            "price": 1.25,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "chocolate-glazed-doughnut-2",
            "name": {
              "en": "Chocolate Glazed Doughnut",
              "es": "Dona Glaseada de Chocolate",
              "zh-CN": "巧克力糖霜甜甜圈",
              "vi": "Bánh Donut Men Socola",
              "tl": "Chocolate Glazed Donut"
            },
            "description": {
              "en": "Yeast doughnut covered in rich chocolate glaze.",
              "es": "Dona de levadura cubiertas con rico glaseado de chocolate.",
              "zh-CN": "裹着浓郁巧克力糖霜的酵母甜甜圈。",
              "vi": "Bánh donut men phủ lớp men socola đậm đà.",
              "tl": "Lebadura na donut na natatakpan ng masaganang chocolate glaze."
            },
            "price": 1.4,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "cake-doughnut-3",
            "name": {
              "en": "Cake Doughnut",
              "es": "Dona de Pastel",
              "zh-CN": "蛋糕甜甜圈",
              "vi": "Bánh Donut Bơ Sữa",
              "tl": "Cake Donut"
            },
            "description": {
              "en": "Dense and moist traditional cake style doughnut.",
              "es": "Dona estilo pastel tradicional, densa y húmeda.",
              "zh-CN": "浓郁湿润的传统蛋糕式甜甜圈。",
              "vi": "Bánh donut phong cách bánh ngọt truyền thống đậm đà và ẩm.",
              "tl": "Siksik at mamasa-masang tradisyonal na cake style na donut."
            },
            "price": 1.35,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "blueberry-cake-doughnut-4",
            "name": {
              "en": "Blueberry Cake Doughnut",
              "es": "Dona de Pastel de Arándanos",
              "zh-CN": "蓝莓蛋糕甜甜圈",
              "vi": "Bánh Donut Bánh Ngọt Việt Quất",
              "tl": "Blueberry Cake Donut"
            },
            "description": {
              "en": "Cake doughnut packed with sweet blueberry flavor.",
              "es": "Dona de pastel repleta de dulce sabor a arándanos.",
              "zh-CN": "充满甜美蓝莓风味的蛋糕甜甜圈。",
              "vi": "Bánh donut hương vị việt quất ngọt ngào.",
              "tl": "Cake donut na puno ng matamis na lasa ng blueberry."
            },
            "price": 1.45,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "apple-fritter-5",
            "name": {
              "en": "Apple Fritter",
              "es": "Fritura de Manzana",
              "zh-CN": "苹果 fritter",
              "vi": "Bánh Táo Chiên",
              "tl": "Apple Fritter"
            },
            "description": {
              "en": "Loaded with apple chunks and cinnamon, fried to perfection.",
              "es": "Cargado con trozos de manzana y canela, frito a la perfección.",
              "zh-CN": "富含苹果块和肉桂，完美炸制。",
              "vi": "Đầy ắp những miếng táo và quế, chiên giòn hoàn hảo.",
              "tl": "Puno ng mga hiwa ng mansanas at cinnamon, pinirito nang perpekto."
            },
            "price": 2.5,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "cinnamon-roll-6",
            "name": {
              "en": "Cinnamon Roll",
              "es": "Rollo de Canela",
              "zh-CN": "肉桂卷",
              "vi": "Bánh Cuộn Quế",
              "tl": "Cinnamon Roll"
            },
            "description": {
              "en": "Swirled with cinnamon and topped with sweet glaze.",
              "es": "Remolino de canela cubierto con glaseado dulce.",
              "zh-CN": "带有肉桂漩涡并淋上甜糖霜。",
              "vi": "Cuộn quế phủ lớp men ngọt ngào.",
              "tl": "Hinaluan ng cinnamon at nilagyan ng matamis na glaze."
            },
            "price": 2.5,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "maple-bacon-doughnut-7",
            "name": {
              "en": "Maple Bacon Doughnut",
              "es": "Dona de Maple con Tocino",
              "zh-CN": "枫糖培根甜甜圈",
              "vi": "Bánh Donut Sốt Phong Thịt Xông Khói",
              "tl": "Maple Bacon Donut"
            },
            "description": {
              "en": "Topped with sweet maple glaze and savory crispy bacon bits.",
              "es": "Cubierto con dulce glaseado de arce y trocitos de tocino crujiente salado.",
              "zh-CN": "顶部覆有甜美的枫糖霜和咸香酥脆的培根碎。",
              "vi": "Phủ lớp men phong ngọt ngào và thịt xông khói giòn mặn.",
              "tl": "Nilagyan ng matamis na maple glaze at malutong na bacon bits."
            },
            "price": 2.75,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "red-velvet-doughnut-8",
            "name": {
              "en": "Red Velvet Doughnut",
              "es": "Dona Red Velvet",
              "zh-CN": "红丝绒甜甜圈",
              "vi": "Bánh Donut Red Velvet",
              "tl": "Red Velvet Donut"
            },
            "description": {
              "en": "Red velvet cake doughnut with a light glaze or cream cheese drizzle.",
              "es": "Dona de pastel red velvet con un ligero glaseado o un toque de queso crema.",
              "zh-CN": "红丝绒蛋糕甜甜圈，配以清淡糖霜或奶油奶酪细雨。",
              "vi": "Bánh donut red velvet với lớp men nhẹ hoặc kem phô mai.",
              "tl": "Red velvet cake donut na may magaang glaze o cream cheese."
            },
            "price": 2.25,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "twist-doughnut-9",
            "name": {
              "en": "Twist Doughnut",
              "es": "Dona Trenzada",
              "zh-CN": "麻花甜甜圈",
              "vi": "Bánh Donut Xoắn",
              "tl": "Twist Donut"
            },
            "description": {
              "en": "Braided yeast doughnut with a sweet glaze.",
              "es": "Dona de levadura trenzada con glaseado dulce.",
              "zh-CN": "编织酵母甜甜圈，带有甜糖霜。",
              "vi": "Bánh donut men bện với lớp men ngọt.",
              "tl": "Naka-braid na lebadura na donut na may matamis na glaze."
            },
            "price": 1.5,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "jelly-filled-doughnut-10",
            "name": {
              "en": "Jelly Filled Doughnut",
              "es": "Dona Rellena de Jalea",
              "zh-CN": "果酱夹心甜甜圈",
              "vi": "Bánh Donut Nhân Mứt",
              "tl": "Jelly Filled Donut"
            },
            "description": {
              "en": "Fluffy yeast doughnut filled with sweet fruit jelly.",
              "es": "Dona de levadura esponjosa rellena de dulce jalea de frutas.",
              "zh-CN": "松软的酵母甜甜圈，内含香甜水果果酱。",
              "vi": "Bánh donut men xốp nhân mứt trái cây ngọt.",
              "tl": "Malambot na lebadura na donut na puno ng matamis na fruit jelly."
            },
            "price": 1.75,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          }
        ]
      },
      {
        "id": "kolaches-breakfast-2",
        "name": {
          "en": "Kolaches & Breakfast",
          "es": "Kolaches y Desayuno",
          "zh-CN": "科拉奇肉卷与早餐",
          "vi": "Bánh Kolaches & Bữa Sáng",
          "tl": "Kolaches at Almusal"
        },
        "items": [
          {
            "id": "jalape-o-cheese-sausage-kolache-1",
            "name": {
              "en": "Jalapeño Cheese Sausage Kolache",
              "es": "Kolache de Salchicha con Jalapeño y Queso",
              "zh-CN": "墨西哥辣椒起司香肠科拉奇",
              "vi": "Bánh Kolache Xúc Xích Phô Mai Ớt Jalapeño",
              "tl": "Jalapeño Cheese Sausage Kolache"
            },
            "description": {
              "en": "Soft pastry wrapped around a savory sausage, jalapeño, and melted cheese.",
              "es": "Suave masa envuelta alrededor de una salchicha sabrosa, jalapeño y queso derretido.",
              "zh-CN": "软面包包裹着美味的香肠、墨西哥辣椒和融化的起司。",
              "vi": "Lớp vỏ bánh mềm bọc quanh xúc xích mặn, ớt jalapeño và phô mai tan chảy.",
              "tl": "Malambot na tinapay na nakabalot sa masarap na sausage, jalapeño, at tunaw na keso."
            },
            "price": 3.25,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "regular-sausage-and-cheese-kolache-2",
            "name": {
              "en": "Regular Sausage and Cheese Kolache",
              "es": "Kolache Regular de Salchicha y Queso",
              "zh-CN": "经典起司香肠科拉奇",
              "vi": "Bánh Kolache Xúc Xích Phô Mai Thường",
              "tl": "Regular Sausage and Cheese Kolache"
            },
            "description": {
              "en": "Classic breakfast pastry with sausage and cheddar cheese.",
              "es": "Pastel de desayuno clásico con salchicha y queso cheddar.",
              "zh-CN": "经典早餐糕点，配有香肠和切达起司。",
              "vi": "Bánh mì bữa sáng cổ điển với xúc xích và phô mai cheddar.",
              "tl": "Klasikong pastry sa almusal na may sausage at cheddar cheese."
            },
            "price": 3,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "ham-and-cheese-croissant-3",
            "name": {
              "en": "Ham and Cheese Croissant",
              "es": "Croissant de Jamón y Queso",
              "zh-CN": "火腿起司可颂",
              "vi": "Bánh Sừng Bò Giăm Bông Phô Mai",
              "tl": "Ham and Cheese Croissant"
            },
            "description": {
              "en": "Flaky, buttery croissant filled with savory ham and melted cheese.",
              "es": "Croissant hojaldrado y mantecoso relleno de jamón sabroso y queso derretido.",
              "zh-CN": "酥脆香浓的牛角面包，内含美味火腿和融化起司。",
              "vi": "Bánh sừng bò xốp, bơ nhân giăm bông mặn và phô mai tan chảy.",
              "tl": "Flaky, buttery croissant na puno ng masarap na ham at tunaw na keso."
            },
            "price": 3.95,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "bacon-egg-and-cheese-croissant-4",
            "name": {
              "en": "Bacon Egg and Cheese Croissant",
              "es": "Croissant de Tocino, Huevo y Queso",
              "zh-CN": "培根鸡蛋起司可颂",
              "vi": "Bánh Sừng Bò Thịt Xông Khói Trứng Phô Mai",
              "tl": "Bacon Egg and Cheese Croissant"
            },
            "description": {
              "en": "Freshly baked croissant layered with bacon, egg, and cheese.",
              "es": "Croissant recién horneado con capas de tocino, huevo y queso.",
              "zh-CN": "新鲜出炉的可颂，夹有培根、鸡蛋和起司。",
              "vi": "Bánh sừng bò mới nướng kẹp thịt xông khói, trứng và phô mai.",
              "tl": "Bagong hurno na croissant na may patong ng bacon, itlog, at keso."
            },
            "price": 4.5,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          }
        ]
      },
      {
        "id": "beverages-3",
        "name": {
          "en": "Beverages",
          "es": "Bebidas",
          "zh-CN": "饮料",
          "vi": "Đồ Uống",
          "tl": "Inumin"
        },
        "items": [
          {
            "id": "iced-coffee-1",
            "name": {
              "en": "Iced Coffee",
              "es": "Café Helado",
              "zh-CN": "冰咖啡",
              "vi": "Cà Phê Sữa Đá",
              "tl": "Iced Coffee"
            },
            "description": {
              "en": "Rich brewed coffee served chilled over ice with milk or flavor options.",
              "es": "Café rico servido frío sobre hielo con leche o opciones de sabor.",
              "zh-CN": "浓郁的冰咖啡，加入牛奶或风味糖浆。",
              "vi": "Cà phê đậm đà phục vụ lạnh với đá và sữa hoặc tùy chọn hương vị.",
              "tl": "Mayaman na brewed coffee na inihain nang malamig na may yelo, gatas, o pampalasa."
            },
            "price": 3.5,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "hot-coffee-2",
            "name": {
              "en": "Hot Coffee",
              "es": "Café Caliente",
              "zh-CN": "热咖啡",
              "vi": "Cà Phê Nóng",
              "tl": "Hot Coffee"
            },
            "description": {
              "en": "Freshly brewed house blend hot coffee.",
              "es": "Café caliente recién hecho de la casa.",
              "zh-CN": "现煮的自制调配热咖啡。",
              "vi": "Cà phê nóng pha mới theo công thức của quán.",
              "tl": "Bagong timpla na hot coffee."
            },
            "price": 2,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "milk-3",
            "name": {
              "en": "Milk",
              "es": "Leche",
              "zh-CN": "牛奶",
              "vi": "Sữa Tươi",
              "tl": "Gatas"
            },
            "description": {
              "en": "Cold, fresh whole milk.",
              "es": "Leche entera fría y fresca.",
              "zh-CN": "冰凉新鲜的全脂牛奶。",
              "vi": "Sữa tươi nguyên chất lạnh.",
              "tl": "Malamig at sariwang whole milk."
            },
            "price": 2.25,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "orange-juice-4",
            "name": {
              "en": "Orange Juice",
              "es": "Jugo de Naranja",
              "zh-CN": "橙汁",
              "vi": "Nước Cam",
              "tl": "Orange Juice"
            },
            "description": {
              "en": "Refreshing bottled orange juice.",
              "es": "Jugo de naranja embotellado y refrescante.",
              "zh-CN": "清爽的瓶装橙汁。",
              "vi": "Nước cam đóng chai giải khát.",
              "tl": "Naka-bote at nakakapanibagong orange juice."
            },
            "price": 2.75,
            "dietaryTags": [
              "vegan",
              "vegetarian",
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "cappuccino-5",
            "name": {
              "en": "Cappuccino",
              "es": "Capuchino",
              "zh-CN": "卡布奇诺",
              "vi": "Cà Phê Cappuccino",
              "tl": "Cappuccino"
            },
            "description": {
              "en": "Espresso with steamed milk and a thick layer of foam.",
              "es": "Espresso con leche vaporizada y una capa espesa de espuma.",
              "zh-CN": "意式浓缩咖啡配蒸奶和厚厚的奶泡。",
              "vi": "Cà phê espresso với sữa hấp và lớp bọt dày.",
              "tl": "Espresso na may steamed milk at makapal na foam."
            },
            "price": 4,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "hot-tea-6",
            "name": {
              "en": "Hot Tea",
              "es": "Té Caliente",
              "zh-CN": "热茶",
              "vi": "Trà Nóng",
              "tl": "Hot Tea"
            },
            "description": {
              "en": "Selection of premium hot teas.",
              "es": "Selección de tés calientes premium.",
              "zh-CN": "精选优质热茶。",
              "vi": "Các loại trà nóng cao cấp.",
              "tl": "Pagpipilian ng mga premium na hot tea."
            },
            "price": 2,
            "dietaryTags": [
              "vegan",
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
    "id": "cuba-libre-restaurant-rum-bar-houston",
    "name": "Cuba Libre Restaurant & Rum Bar",
    "city": "Houston",
    "state": "TX",
    "neighborhood": "Downtown",
    "zip": "77002",
    "address": "800 Bagby St",
    "phone": "(713) 316-2700",
    "openingHours": {
      "mon": {
        "open": "11:30",
        "close": "22:00"
      },
      "tue": {
        "open": "11:30",
        "close": "22:00"
      },
      "wed": {
        "open": "11:30",
        "close": "22:00"
      },
      "thu": {
        "open": "11:30",
        "close": "23:00"
      },
      "fri": {
        "open": "11:30",
        "close": "00:00"
      },
      "sat": {
        "open": "11:00",
        "close": "00:00"
      },
      "sun": {
        "open": "11:00",
        "close": "21:00"
      }
    },
    "lastVerified": "2027-01-01",
    "sourceUrl": "https://www.cubalibrerestaurant.com/en/houston/",
    "isPlaceholder": false,
    "categories": [
      {
        "id": "tapas-and-appetizers-1",
        "name": {
          "en": "Tapas and Appetizers",
          "es": "Tapas y Entradas",
          "zh-CN": "小吃与开胃菜",
          "vi": "Món khai vị và Tapas",
          "tl": "Tapas at Pampagana"
        },
        "items": [
          {
            "id": "guacamole-tradicional-1",
            "name": {
              "en": "Guacamole Tradicional",
              "es": "Guacamole Tradicional",
              "zh-CN": "传统鳄梨酱",
              "vi": "Guacamole Truyền Thống",
              "tl": "Tradisyunal na Guacamole"
            },
            "description": {
              "en": "Smashed avocado, charred jalapeño, lime, cilantro, plantain chips.",
              "es": "Aguacate machacado, jalapeño tatemado, lima, cilantro, chips de plátano.",
              "zh-CN": "捣碎的牛油果，烤墨西哥辣椒，青柠，香菜，大蕉脆片。",
              "vi": "Bơ nghiền, ớt jalapeño nướng, chanh, rau mùi, bánh chuối chiên giòn.",
              "tl": "Dinurog na abukado, inihaw na sili, dayap, cilantro, chips ng saging."
            },
            "price": 16.5,
            "dietaryTags": [
              "vegan",
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "empanadas-de-ropa-vieja-2",
            "name": {
              "en": "Empanadas de Ropa Vieja",
              "es": "Empanadas de Ropa Vieja",
              "zh-CN": "古巴牛肉馅饼",
              "vi": "Bánh Xếp Ropa Vieja",
              "tl": "Empanadas ng Ropa Vieja"
            },
            "description": {
              "en": "Handcrafted crispy pastry filled with shredded beef brisket, peppers, onions, and ají amarillo crema.",
              "es": "Pastel crujiente artesanal relleno de falda de res desmenuzada, pimientos, cebollas y crema de ají amarillo.",
              "zh-CN": "手工制作的酥皮点心，内馅为手撕牛胸肉、彩椒、洋葱和黄辣椒酱。",
              "vi": "Bánh ngọt giòn thủ công nhân thịt bò xé, ớt chuông, hành tây và sốt kem ají amarillo.",
              "tl": "Gawang-kamay na malutong na pastel na puno ng hiniwang brisket ng baka, paminta, sibuyas, at ají amarillo crema."
            },
            "price": 17.5,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "pineapple-guacamole-3",
            "name": {
              "en": "Pineapple Guacamole",
              "es": "Guacamole con Piña",
              "zh-CN": "菠萝鳄梨酱",
              "vi": "Guacamole Dứa",
              "tl": "Guacamole na may Pinya"
            },
            "description": {
              "en": "Fresh avocado, roasted sweet pineapple, jalapeño, cilantro, lime, plantain chips.",
              "es": "Aguacate fresco, piña dulce asada, jalapeño, cilantro, lima, chips de plátano.",
              "zh-CN": "新鲜牛油果，烤甜菠萝，墨西哥辣椒，香菜，青柠，大蕉脆片。",
              "vi": "Bơ tươi, dứa ngọt nướng, ớt jalapeño, rau mùi, chanh, bánh chuối chiên giòn.",
              "tl": "Sariwang abukado, inihaw na matamis na pinya, sili, cilantro, dayap, chips ng saging."
            },
            "price": 17,
            "dietaryTags": [
              "vegan",
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "cuban-black-bean-soup-4",
            "name": {
              "en": "Cuban Black Bean Soup",
              "es": "Sopa de Frijoles Negros Cubanos",
              "zh-CN": "古巴黑豆汤",
              "vi": "Súp Đậu Đen Cuba",
              "tl": "Sabaw ng Itim na Bato ng Cuba"
            },
            "description": {
              "en": "Traditional black bean soup with olive oil sofrito, white rice, and raw onions.",
              "es": "Sopa tradicional de frijoles negros con sofrito de aceite de oliva, arroz blanco y cebollas crudas.",
              "zh-CN": "传统黑豆汤配橄榄油炒蔬菜底料、白米饭和生洋葱。",
              "vi": "Súp đậu đen truyền thống với xốt sofrito dầu ô liu, cơm trắng và hành tây sống.",
              "tl": "Tradisyunal na sabaw ng itim na sitaw na may sofrito ng langis ng oliba, puting kanin, at hilaw na sibuyas."
            },
            "price": 10.5,
            "dietaryTags": [
              "vegan",
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "malanga-fritters-5",
            "name": {
              "en": "Malanga Fritters",
              "es": "Frituras de Malanga",
              "zh-CN": "芋头丸",
              "vi": "Bánh Khoai Môn Chiên",
              "tl": "Prinitong Malanga"
            },
            "description": {
              "en": "Crispy root vegetable fritters with garlic-cilantro mojo.",
              "es": "Frituras crujientes de vegetales de raíz con mojo de ajo y cilantro.",
              "zh-CN": "香脆根茎蔬菜丸配大蒜香菜酱。",
              "vi": "Bánh củ chiên giòn với xốt mojo tỏi rau mùi.",
              "tl": "Malutong na prinitong gulay na may mojo ng bawang at cilantro."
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
            "id": "calamari-frito-6",
            "name": {
              "en": "Calamari Frito",
              "es": "Calamari Frito",
              "zh-CN": "炸鱿鱼",
              "vi": "Mực Chiên Giòn",
              "tl": "Prinitong Pusit"
            },
            "description": {
              "en": "Crispy fried calamari, pickled jalapeños, sweet chili mojo.",
              "es": "Calamari frito crujiente, jalapeños encurtidos, mojo de ají dulce.",
              "zh-CN": "香酥炸鱿鱼，腌墨西哥辣椒，甜辣酱。",
              "vi": "Mực chiên giòn, ớt jalapeño ngâm chua, sốt mojo ớt ngọt.",
              "tl": "Malutong na prinitong pusit, naka-pickled na sili, matamis na chili mojo."
            },
            "price": 18.5,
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
          "vi": "Món Chính",
          "tl": "Mga Pangunahing Ulam"
        },
        "items": [
          {
            "id": "ropa-vieja-1",
            "name": {
              "en": "Ropa Vieja",
              "es": "Ropa Vieja",
              "zh-CN": "古巴撕裂牛肉",
              "vi": "Thịt Bò Xé Ropa Vieja",
              "tl": "Ropa Vieja"
            },
            "description": {
              "en": "Traditional shredded beef brisket simmered with tomatoes, bell peppers, onions, garlic, white rice, and black beans.",
              "es": "Falda de res desmenuzada tradicional cocinada a fuego lento con tomates, pimientos, cebollas, ajo, arroz blanco y frijoles negros.",
              "zh-CN": "传统手撕牛胸肉，用西红柿、彩椒、洋葱、大蒜慢炖，配白米饭和黑豆。",
              "vi": "Thịt bò xé truyền thống hầm với cà chua, ớt chuông, hành tây, tỏi, cơm trắng và đậu đen.",
              "tl": "Tradisyunal na hiniwang brisket ng baka na nilaga sa mga kamatis, kampanilya, sibuyas, bawang, puting kanin, at itim na sitaw."
            },
            "price": 29.5,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "lech-n-asado-2",
            "name": {
              "en": "Lechón Asado",
              "es": "Lechón Asado",
              "zh-CN": "烤乳猪",
              "vi": "Heo Quay",
              "tl": "Inihaw na Baboy"
            },
            "description": {
              "en": "Slow-roasted pulled pork, garlic-citrus mojo, moro rice, maduros.",
              "es": "Cerdo desmenuzado asado lentamente, mojo de ajo y cítricos, arroz moro, maduros.",
              "zh-CN": "慢烤手撕猪肉，大蒜柑橘酱，黑豆饭，甜芭蕉。",
              "vi": "Thịt heo xé quay chậm, sốt mojo tỏi cam quýt, cơm đậu đen moro, chuối chín chiên.",
              "tl": "Mabagal na inihaw na hiniwang baboy, garlic-citrus mojo, kanin na moro, maduros."
            },
            "price": 28,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "camarones-al-ajillo-3",
            "name": {
              "en": "Camarones al Ajillo",
              "es": "Camarones al Ajillo",
              "zh-CN": "蒜香大虾",
              "vi": "Tôm Sốt Tỏi",
              "tl": "Hipon sa Bawang"
            },
            "description": {
              "en": "Sautéed jumbo shrimp, garlic, white wine, tomato-chili broth, Cuban garlic bread, white rice.",
              "es": "Camarones jumbo salteados, ajo, vino blanco, caldo de tomate y chile, pan con ajo cubano, arroz blanco.",
              "zh-CN": "炒大虾，大蒜，白葡萄酒，番茄辣椒汤底，古巴蒜香面包，白米饭。",
              "vi": "Tôm lớn xào, tỏi, rượu vang trắng, nước dùng cà chua ớt, bánh mì tỏi Cuba, cơm trắng.",
              "tl": "Ginisang malalaking hipon, bawang, puting alak, sabaw ng kamatis at sili, tinapay na may bawang ng Cuba, puting kanin."
            },
            "price": 31,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "arroz-con-pollo-4",
            "name": {
              "en": "Arroz con Pollo",
              "es": "Arroz con Pollo",
              "zh-CN": "古巴鸡肉饭",
              "vi": "Cơm Gà Cuba",
              "tl": "Arroz con Pollo"
            },
            "description": {
              "en": "Saffron-infused yellow rice, boneless chicken, sweet peppers, peas, beer-citrus pan jus.",
              "es": "Arroz amarillo con azafrán, pollo deshuesado, pimientos dulces, guisantes, jugo de sartén de cerveza y cítricos.",
              "zh-CN": "藏红花黄米饭，去骨鸡肉，甜椒，青豆，啤酒柑橘原汁。",
              "vi": "Cơm vàng nghệ tây, thịt gà không xương, ớt ngọt, đậu Hà Lan, nước sốt bia cam quýt.",
              "tl": "Saffron-infused yellow rice, boneless chicken, sweet peppers, peas, beer-citrus pan jus."
            },
            "price": 27.5,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "vaca-frita-5",
            "name": {
              "en": "Vaca Frita",
              "es": "Vaca Frita",
              "zh-CN": "香煎脆牛肉",
              "vi": "Thịt Bò Chiên Giòn Vaca Frita",
              "tl": "Vaca Frita"
            },
            "description": {
              "en": "Crispy shredded flank steak, garlic-lime mojo, onions, moro rice, black beans.",
              "es": "Bistec de falda desmenuzado y crujiente, mojo de ajo y lima, cebollas, arroz moro, frijoles negros.",
              "zh-CN": "香脆手撕侧腹牛排，大蒜青柠酱，洋葱，黑豆饭，黑豆。",
              "vi": "Thịt bò thăn xé chiên giòn, sốt mojo tỏi chanh, hành tây, cơm đậu đen moro, đậu đen.",
              "tl": "Malutong na hiniwang steak, garlic-lime mojo, sibuyas, moro rice, itim na sitaw."
            },
            "price": 30,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "churrasco-6",
            "name": {
              "en": "Churrasco",
              "es": "Churrasco",
              "zh-CN": "烤裙带牛排",
              "vi": "Bít Tết Churrasco",
              "tl": "Churrasco Steak"
            },
            "description": {
              "en": "Grilled skirt steak, traditional chimichurri, maduros, yuca fries.",
              "es": "Bistec de arrachera a la parrilla, chimichurri tradicional, maduros, papas de yuca.",
              "zh-CN": "烤裙边牛排，传统阿根廷青酱，甜芭蕉，木薯条。",
              "vi": "Bít Tết phần thịt yếm nướng, xốt chimichurri truyền thống, chuối chín, khoai mì chiên.",
              "tl": "Inihaw na skirt steak, tradisyunal na chimichurri, maduros, fries na yuca."
            },
            "price": 38,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          }
        ]
      },
      {
        "id": "sandwiches-and-burgers-3",
        "name": {
          "en": "Sandwiches and Burgers",
          "es": "Sándwiches y Hamburguesas",
          "zh-CN": "三明治与汉堡",
          "vi": "Bánh Mì và Hamburger",
          "tl": "Mga Sandwich at Burger"
        },
        "items": [
          {
            "id": "cubano-sandwich-1",
            "name": {
              "en": "Cubano Sandwich",
              "es": "Sándwich Cubano",
              "zh-CN": "古巴三明治",
              "vi": "Bánh Mì Cubano",
              "tl": "Sandwich na Cubano"
            },
            "description": {
              "en": "Traditional Cuban sandwich with roasted pork, glazed ham, Swiss cheese, mustard, and pickles on pressed Cuban bread.",
              "es": "Sándwich cubano tradicional con cerdo asado, jamón glaseado, queso suizo, mostaza y pepinillos en pan cubano prensado.",
              "zh-CN": "传统古巴三明治，配烤猪肉、蜜汁火腿、瑞士奶酪、芥末和酸黄瓜，夹在压制古巴面包中。",
              "vi": "Bánh mì Cuba truyền thống với thịt heo quay, giăm bông, phô mai Thụy Sĩ, mù tạt và dưa chuột muối kẹp trong bánh mì Cuba ép.",
              "tl": "Tradisyunal na sandwich na Cubano na may inihaw na baboy, ham, kesong Swiss, mustasa, at atsara sa pinindot na tinapay ng Cuba."
            },
            "price": 18.5,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "media-noche-sandwich-2",
            "name": {
              "en": "Media Noche Sandwich",
              "es": "Sándwich Media Noche",
              "zh-CN": "午夜三明治",
              "vi": "Bánh Mì Media Noche",
              "tl": "Sandwich na Media Noche"
            },
            "description": {
              "en": "Roasted pork, glazed ham, Swiss cheese, pickles, and mustard on a sweet, soft egg dough roll.",
              "es": "Cerdo asado, jamón glaseado, queso suizo, pepinillos y mostaza en un panecillo dulce y suave de huevo.",
              "zh-CN": "烤猪肉、蜜汁火腿、瑞士奶酪、酸黄瓜和芥末，夹在香甜松软的鸡蛋面包卷中。",
              "vi": "Thịt heo quay, giăm bông, phô mai Thụy Sĩ, dưa chuột muối và mù tạt trong bánh mì trứng ngọt và mềm.",
              "tl": "Inihaw na baboy, glazed ham, kesong Swiss, atsara, at mustasa sa matamis at malambot na tinapay."
            },
            "price": 18,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "cuban-burger-3",
            "name": {
              "en": "Cuban Burger",
              "es": "Hamburguesa Cubana",
              "zh-CN": "古巴汉堡",
              "vi": "Hamburger Cuba",
              "tl": "Burger ng Cuba"
            },
            "description": {
              "en": "All-beef patty, roasted pork, shoestring potatoes, melted Swiss cheese, special sauce on a toasted brioche bun.",
              "es": "Carne de res, cerdo asado, papas hilo, queso suizo fundido, salsa especial en pan brioche tostado.",
              "zh-CN": "纯牛肉饼，烤猪肉，细薯条，融化的瑞士奶酪，特制酱汁，配烤奶油蛋卷面包。",
              "vi": "Thịt bò xay, thịt heo quay, khoai tây chiên sợi, phô mai Thụy Sĩ tan chảy, sốt đặc biệt trên bánh mì brioche nướng.",
              "tl": "Patty ng baka, inihaw na baboy, patatas na hibla, tunaw na kesong Swiss, espesyal na sarsa sa toasted brioche bun."
            },
            "price": 19.5,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          }
        ]
      },
      {
        "id": "sides-4",
        "name": {
          "en": "Sides",
          "es": "Acompañamientos",
          "zh-CN": "配菜",
          "vi": "Món Phụ",
          "tl": "Mga Tagiliran"
        },
        "items": [
          {
            "id": "maduros-1",
            "name": {
              "en": "Maduros",
              "es": "Maduros",
              "zh-CN": "炸甜大蕉",
              "vi": "Chuối Chín Chiên",
              "tl": "Maduros"
            },
            "description": {
              "en": "Sweet fried ripe plantains.",
              "es": "Plátanos maduros fritos dulces.",
              "zh-CN": "香甜炸熟大蕉。",
              "vi": "Chuối chín ngọt chiên giòn.",
              "tl": "Matamis na pritong hinog na saging."
            },
            "price": 7,
            "dietaryTags": [
              "vegan",
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "yuca-frita-2",
            "name": {
              "en": "Yuca Frita",
              "es": "Yuca Frita",
              "zh-CN": "炸木薯条",
              "vi": "Khoai Mì Chiên",
              "tl": "Prinitong Yuca"
            },
            "description": {
              "en": "Crispy yuca root fries with cilantro-garlic dipping sauce.",
              "es": "Papas de yuca crujientes con salsa para dipear de cilantro y ajo.",
              "zh-CN": "香脆木薯根薯条，配香菜大蒜沾酱。",
              "vi": "Khoai mì chiên giòn với xốt chấm rau mùi và tỏi.",
              "tl": "Malutong na yuca fries na may cilantro-garlic dipping sauce."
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
            "id": "tostones-3",
            "name": {
              "en": "Tostones",
              "es": "Tostones",
              "zh-CN": "两度炸生大蕉饼",
              "vi": "Bánh Chuối Xanh Chiên Giòn",
              "tl": "Tostones"
            },
            "description": {
              "en": "Twice-fried green plantains with mojo de ajo.",
              "es": "Plátanos verdes fritos dos veces con mojo de ajo.",
              "zh-CN": "二次油炸生大蕉片，配大蒜酱。",
              "vi": "Chuối xanh chiên hai lần với xốt mojo tỏi.",
              "tl": "Dalawang beses na prinitong berdeng saging na may mojo de ajo."
            },
            "price": 7.5,
            "dietaryTags": [
              "vegan",
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "moro-rice-and-black-beans-4",
            "name": {
              "en": "Moro Rice and Black Beans",
              "es": "Arroz Moro y Frijoles Negros",
              "zh-CN": "莫罗饭与黑豆",
              "vi": "Cơm Moro và Đậu Đen",
              "tl": "Kanin na Moro at Itim na Sitaw"
            },
            "description": {
              "en": "Traditional Cuban rice cooked with black beans and seasoned broth.",
              "es": "Arroz cubano tradicional cocinado con frijoles negros y caldo sazonado.",
              "zh-CN": "传统古巴米饭，用黑豆和调味高汤烹制。",
              "vi": "Cơm Cuba truyền thống nấu với đậu đen và nước dùng nêm gia vị.",
              "tl": "Tradisyunal na kanin ng Cuba na niluto na may itim na sitaw at tinimplang sabaw."
            },
            "price": 6.5,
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
            "id": "traditional-cuban-flan-1",
            "name": {
              "en": "Traditional Cuban Flan",
              "es": "Flan Cubano Tradicional",
              "zh-CN": "传统古巴焦糖布丁",
              "vi": "Bánh Flan Cuba Truyền Thống",
              "tl": "Tradisyunal na Flan ng Cuba"
            },
            "description": {
              "en": "Silky vanilla custard, dark caramel, whipped cream.",
              "es": "Crema volteada de vainilla sedosa, caramelo oscuro, crema batida.",
              "zh-CN": "丝滑香草蛋奶冻，黑焦糖，鲜奶油。",
              "vi": "Bánh flan vani mềm mịn, caramel đen, kem tươi.",
              "tl": "Malambot na vanilla custard, madilim na karamelo, whipped cream."
            },
            "price": 10,
            "dietaryTags": [
              "vegetarian",
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "tres-leches-cake-2",
            "name": {
              "en": "Tres Leches Cake",
              "es": "Pastel de Tres Leches",
              "zh-CN": "三奶蛋糕",
              "vi": "Bánh Tres Leches",
              "tl": "Tres Leches Cake"
            },
            "description": {
              "en": "Sponge cake soaked in three sweet milks, meringue, fresh berries.",
              "es": "Bizcocho empapado en tres leches dulces, merengue, bayas frescas.",
              "zh-CN": "浸泡在三种甜牛奶中的海绵蛋糕，蛋白霜，新鲜浆果。",
              "vi": "Bánh bông lan ngấm trong ba loại sữa ngọt, lớp kem meringue, quả mọng tươi.",
              "tl": "Sponge cake na ibinabad sa tatlong matamis na gatas, meringue, sariwang berries."
            },
            "price": 11.5,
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
    "id": "bagel-shop-houston",
    "name": "Bagel Shop",
    "city": "Houston",
    "state": "TX",
    "neighborhood": "Midtown",
    "zip": "77002",
    "address": "3100 Louisiana St",
    "phone": "(713) 522-9922",
    "openingHours": {
      "mon": {
        "open": "07:00",
        "close": "14:00"
      },
      "tue": {
        "open": "07:00",
        "close": "14:00"
      },
      "wed": {
        "open": "07:00",
        "close": "14:00"
      },
      "thu": {
        "open": "07:00",
        "close": "14:00"
      },
      "fri": {
        "open": "07:00",
        "close": "14:00"
      },
      "sat": {
        "open": "07:00",
        "close": "14:00"
      },
      "sun": {
        "open": "07:00",
        "close": "14:00"
      }
    },
    "lastVerified": "2027-01-01",
    "sourceUrl": "https://www.kraftsmenbaking.com",
    "isPlaceholder": false,
    "categories": [
      {
        "id": "bagels-bread-1",
        "name": {
          "en": "Bagels & Bread",
          "es": "Bagels y Pan",
          "zh-CN": "贝果与面包",
          "vi": "Bánh mì vòng & Bánh mì",
          "tl": "Mga Bagel at Tinapay"
        },
        "items": [
          {
            "id": "plain-bagel-1",
            "name": {
              "en": "Plain Bagel",
              "es": "Bagel Simple",
              "zh-CN": "原味贝果",
              "vi": "Bánh mì vòng truyền thống",
              "tl": "Simpleng Bagel"
            },
            "description": {
              "en": "Freshly baked traditional plain bagel.",
              "es": "Bagel simple tradicional recién horneado.",
              "zh-CN": "新鲜出炉的传统原味贝果。",
              "vi": "Bánh mì vòng truyền thống mới nướng.",
              "tl": "Sariwang lutong tradisyonal na simpleng bagel."
            },
            "price": 1.75,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "everything-bagel-2",
            "name": {
              "en": "Everything Bagel",
              "es": "Bagel Everything",
              "zh-CN": "全味贝果",
              "vi": "Bánh mì vòng thập cẩm",
              "tl": "Everything Bagel"
            },
            "description": {
              "en": "Bagel topped with poppy seeds, sesame seeds, garlic, onion, and salt.",
              "es": "Bagel cubierto con semillas de amapola, sésamo, ajo, cebolla y sal.",
              "zh-CN": "撒有罂粟籽、芝麻、大蒜、洋葱和盐的贝果。",
              "vi": "Bánh mì vòng rắc hạt anh túc, mè, tỏi, hành và muối.",
              "tl": "Bagel na nilagyan ng poppy seeds, sesame seeds, bawang, sibuyas, at asin."
            },
            "price": 1.75,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "sesame-bagel-3",
            "name": {
              "en": "Sesame Bagel",
              "es": "Bagel de Sésamo",
              "zh-CN": "芝麻贝果",
              "vi": "Bánh mì vòng mè",
              "tl": "Sesame Bagel"
            },
            "description": {
              "en": "Bagel topped with toasted sesame seeds.",
              "es": "Bagel cubierto con semillas de sésamo tostadas.",
              "zh-CN": "撒有烤芝麻的贝果。",
              "vi": "Bánh mì vòng rắc hạt mè nướng.",
              "tl": "Bagel na nilagyan ng inihaw na sesame seeds."
            },
            "price": 1.75,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "poppy-seed-bagel-4",
            "name": {
              "en": "Poppy Seed Bagel",
              "es": "Bagel de Amapola",
              "zh-CN": "罂粟籽贝果",
              "vi": "Bánh mì vòng hạt anh túc",
              "tl": "Poppy Seed Bagel"
            },
            "description": {
              "en": "Bagel topped with poppy seeds.",
              "es": "Bagel cubierto con semillas de amapola.",
              "zh-CN": "撒有罂粟籽的贝果。",
              "vi": "Bánh mì vòng rắc hạt anh túc.",
              "tl": "Bagel na nilagyan ng poppy seeds."
            },
            "price": 1.75,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "cinnamon-raisin-bagel-5",
            "name": {
              "en": "Cinnamon Raisin Bagel",
              "es": "Bagel de Canela y Pasas",
              "zh-CN": "肉桂葡萄干贝果",
              "vi": "Bánh mì vòng quế nho",
              "tl": "Cinnamon Raisin Bagel"
            },
            "description": {
              "en": "Sweet bagel with cinnamon and raisins.",
              "es": "Bagel dulce con canela y pasas.",
              "zh-CN": "带有肉桂和葡萄干的甜贝果。",
              "vi": "Bánh mì vòng ngọt với quế và nho khô.",
              "tl": "Matamis na bagel na may cinnamon at pasas."
            },
            "price": 1.75,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "jalape-o-cheddar-bagel-6",
            "name": {
              "en": "Jalapeño Cheddar Bagel",
              "es": "Bagel de Jalapeño y Cheddar",
              "zh-CN": "墨西哥辣椒切达干酪贝果",
              "vi": "Bánh mì vòng ớt Jalapeño phô mai Cheddar",
              "tl": "Jalapeño Cheddar Bagel"
            },
            "description": {
              "en": "Spicy jalapeños baked with rich cheddar cheese.",
              "es": "Jalapeños picantes horneados con queso cheddar rico.",
              "zh-CN": "香辣墨西哥辣椒烤香浓切达干酪。",
              "vi": "Ớt jalapeño cay nướng cùng phô mai cheddar đậm đà.",
              "tl": "Maanghang na jalapeños na niluto na may masaganang kesong cheddar."
            },
            "price": 2,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "asiago-cheese-bagel-7",
            "name": {
              "en": "Asiago Cheese Bagel",
              "es": "Bagel de Queso Asiago",
              "zh-CN": "阿夏戈奶酪贝果",
              "vi": "Bánh mì vòng phô mai Asiago",
              "tl": "Asiago Cheese Bagel"
            },
            "description": {
              "en": "Bagel topped with melted Asiago cheese.",
              "es": "Bagel cubierto con queso Asiago derretido.",
              "zh-CN": "表面覆有融化阿夏戈奶酪的贝果。",
              "vi": "Bánh mì vòng phủ phô mai Asiago tan chảy.",
              "tl": "Bagel na nilagyan ng tunaw na kesong Asiago."
            },
            "price": 2,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "blueberry-bagel-8",
            "name": {
              "en": "Blueberry Bagel",
              "es": "Bagel de Arándanos",
              "zh-CN": "蓝莓贝果",
              "vi": "Bánh mì vòng việt quất",
              "tl": "Blueberry Bagel"
            },
            "description": {
              "en": "Sweet bagel baked with real blueberries.",
              "es": "Bagel dulce horneado con arándanos reales.",
              "zh-CN": "用真蓝莓烤制的甜贝果。",
              "vi": "Bánh mì vòng ngọt nướng với việt quất thật.",
              "tl": "Matamis na bagel na niluto na may tunay na blueberries."
            },
            "price": 1.75,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "chocolate-chip-bagel-9",
            "name": {
              "en": "Chocolate Chip Bagel",
              "es": "Bagel con Chispas de Chocolate",
              "zh-CN": "巧克力豆贝果",
              "vi": "Bánh mì vòng sô cô la chip",
              "tl": "Chocolate Chip Bagel"
            },
            "description": {
              "en": "Bagel loaded with sweet chocolate chips.",
              "es": "Bagel cargado de dulces chispas de chocolate.",
              "zh-CN": "满含甜巧克力豆的贝果。",
              "vi": "Bánh mì vòng tràn ngập sô cô la chip ngọt ngào.",
              "tl": "Bagel na puno ng matamis na chocolate chips."
            },
            "price": 1.75,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "multigrain-bagel-10",
            "name": {
              "en": "Multigrain Bagel",
              "es": "Bagel Multigrano",
              "zh-CN": "多谷物贝果",
              "vi": "Bánh mì vòng đa ngũ cốc",
              "tl": "Multigrain Bagel"
            },
            "description": {
              "en": "Healthy bagel made with a blend of grains and seeds.",
              "es": "Bagel saludable hecho con una mezcla de granos y semillas.",
              "zh-CN": "由多种谷物和种子混合制成的健康贝果。",
              "vi": "Bánh mì vòng tốt cho sức khỏe làm từ hỗn hợp các loại ngũ cốc và hạt.",
              "tl": "Malusog na bagel na gawa sa pinagsamang butil at mga buto."
            },
            "price": 1.75,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          }
        ]
      },
      {
        "id": "spreads-cream-cheese-2",
        "name": {
          "en": "Spreads & Cream Cheese",
          "es": "Untables y Queso Crema",
          "zh-CN": "抹酱与奶油奶酪",
          "vi": "Sốt phết & Phô mai kem",
          "tl": "Mga Pahid at Cream Cheese"
        },
        "items": [
          {
            "id": "plain-cream-cheese-1",
            "name": {
              "en": "Plain Cream Cheese",
              "es": "Queso Crema Simple",
              "zh-CN": "原味奶油奶酪",
              "vi": "Phô mai kem truyền thống",
              "tl": "Simpleng Cream Cheese"
            },
            "description": {
              "en": "Classic whipped cream cheese.",
              "es": "Queso crema batido clásico.",
              "zh-CN": "经典打发奶油奶酪。",
              "vi": "Phô mai kem đánh bông cổ điển.",
              "tl": "Klasikong whipped cream cheese."
            },
            "price": 3,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "scallion-cream-cheese-2",
            "name": {
              "en": "Scallion Cream Cheese",
              "es": "Queso Crema con Cebollín",
              "zh-CN": "香葱奶油奶酪",
              "vi": "Phô mai kem hành lá",
              "tl": "Scallion Cream Cheese"
            },
            "description": {
              "en": "Cream cheese blended with fresh green onions.",
              "es": "Queso crema mezclado con cebollas verdes frescas.",
              "zh-CN": "混合了新鲜青葱的奶油奶酪。",
              "vi": "Phô mai kem trộn với hành lá tươi.",
              "tl": "Cream cheese na hinaluan ng sariwang berdeng sibuyas."
            },
            "price": 3.5,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "veggie-cream-cheese-3",
            "name": {
              "en": "Veggie Cream Cheese",
              "es": "Queso Crema con Verduras",
              "zh-CN": "蔬菜奶油奶酪",
              "vi": "Phô mai kem rau củ",
              "tl": "Veggie Cream Cheese"
            },
            "description": {
              "en": "Cream cheese mixed with diced garden vegetables.",
              "es": "Queso crema mezclado con verduras de huerto picadas.",
              "zh-CN": "混合了切碎的田园蔬菜的奶油奶酪。",
              "vi": "Phô mai kem trộn với rau củ cắt hạt lựu.",
              "tl": "Cream cheese na hinaluan ng mga tinadtad na gulay sa hardin."
            },
            "price": 3.5,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "strawberry-cream-cheese-4",
            "name": {
              "en": "Strawberry Cream Cheese",
              "es": "Queso Crema de Fresa",
              "zh-CN": "草莓奶油奶酪",
              "vi": "Phô mai kem dâu tây",
              "tl": "Strawberry Cream Cheese"
            },
            "description": {
              "en": "Sweet cream cheese infused with strawberries.",
              "es": "Queso crema dulce infundido con fresas.",
              "zh-CN": "融入草莓的甜奶油奶酪。",
              "vi": "Phô mai kem ngọt pha hương dâu tây.",
              "tl": "Matamis na cream cheese na hinaluan ng mga strawberry."
            },
            "price": 3.5,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "chive-lox-cream-cheese-5",
            "name": {
              "en": "Chive & Lox Cream Cheese",
              "es": "Queso Crema con Cebollín y Salmón",
              "zh-CN": "细香葱三文鱼奶油奶酪",
              "vi": "Phô mai kem hẹ & cá hồi hun khói",
              "tl": "Chive & Lox Cream Cheese"
            },
            "description": {
              "en": "Rich cream cheese with bits of lox and chives.",
              "es": "Queso crema rico con trozos de salmón y cebollino.",
              "zh-CN": "带有三文鱼碎和细香葱的浓郁奶油奶酪。",
              "vi": "Phô mai kem đậm đà với các miếng cá hồi hun khói và hẹ.",
              "tl": "Mayamang cream cheese na may mga piraso ng lox at chives."
            },
            "price": 4.5,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "butter-6",
            "name": {
              "en": "Butter",
              "es": "Mantequilla",
              "zh-CN": "黄油",
              "vi": "Bơ",
              "tl": "Butter"
            },
            "description": {
              "en": "Pure whipped butter.",
              "es": "Mantequilla batida pura.",
              "zh-CN": "纯打发黄油。",
              "vi": "Bơ đánh bông nguyên chất.",
              "tl": "Purong whipped butter."
            },
            "price": 2,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "nutella-spread-7",
            "name": {
              "en": "Nutella Spread",
              "es": "Crema de Avellanas Nutella",
              "zh-CN": "能多益榛果可可酱",
              "vi": "Sốt phết Nutella",
              "tl": "Nutella Spread"
            },
            "description": {
              "en": "Rich hazelnut chocolate spread.",
              "es": "Rica crema de chocolate con avellanas.",
              "zh-CN": "香浓榛子巧克力酱。",
              "vi": "Sốt sô cô la hạt phỉ đậm đà.",
              "tl": "Mayamang hazelnut chocolate spread."
            },
            "price": 3.5,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "peanut-butter-8",
            "name": {
              "en": "Peanut Butter",
              "es": "Mantequilla de Maní",
              "zh-CN": "花生酱",
              "vi": "Bơ đậu phộng",
              "tl": "Peanut Butter"
            },
            "description": {
              "en": "Creamy peanut butter.",
              "es": "Mantequilla de maní cremosa.",
              "zh-CN": "香滑花生酱。",
              "vi": "Bơ đậu phộng mịn.",
              "tl": "Creamy peanut butter."
            },
            "price": 3,
            "dietaryTags": [
              "vegetarian",
              "vegan"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "hummus-9",
            "name": {
              "en": "Hummus",
              "es": "Hummus",
              "zh-CN": "鹰嘴豆泥",
              "vi": "Sốt đậu gà Hummus",
              "tl": "Hummus"
            },
            "description": {
              "en": "Savory Mediterranean chickpea dip.",
              "es": "Sabroso dip mediterráneo de garbanzos.",
              "zh-CN": "美味的地中海鹰嘴豆酱。",
              "vi": "Món sốt đậu gà Địa Trung Hải mặn mà.",
              "tl": "Malinamnam na Mediterranean chickpea dip."
            },
            "price": 3.5,
            "dietaryTags": [
              "vegetarian",
              "vegan"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "avocado-spread-10",
            "name": {
              "en": "Avocado Spread",
              "es": "Crema de Aguacate",
              "zh-CN": "牛油果酱",
              "vi": "Sốt bơ",
              "tl": "Avocado Spread"
            },
            "description": {
              "en": "Freshly mashed avocado with salt and lime.",
              "es": "Aguacate machacado fresco con sal y limón.",
              "zh-CN": "鲜捣牛油果配盐和青柠汁。",
              "vi": "Bơ nghiền tươi với muối và chanh.",
              "tl": "Sariwang minogpog na abukado na may asin at kalamansi."
            },
            "price": 4,
            "dietaryTags": [
              "vegetarian",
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
    "id": "siphon-coffee-houston",
    "name": "Siphon Coffee",
    "city": "Houston",
    "state": "TX",
    "neighborhood": "Montrose",
    "zip": "77006",
    "address": "701 W Alabama St",
    "phone": "(713) 528-5282",
    "openingHours": {
      "mon": {
        "open": "07:00",
        "close": "18:00"
      },
      "tue": {
        "open": "07:00",
        "close": "18:00"
      },
      "wed": {
        "open": "07:00",
        "close": "18:00"
      },
      "thu": {
        "open": "07:00",
        "close": "18:00"
      },
      "fri": {
        "open": "07:00",
        "close": "18:00"
      },
      "sat": {
        "open": "08:00",
        "close": "18:00"
      },
      "sun": {
        "open": "08:00",
        "close": "18:00"
      }
    },
    "lastVerified": "2027-01-01",
    "sourceUrl": "https://siphoncoffee.com",
    "isPlaceholder": false,
    "categories": [
      {
        "id": "coffee-1",
        "name": {
          "en": "Coffee",
          "es": "Café",
          "zh-CN": "咖啡",
          "vi": "Cà phê",
          "tl": "Kape"
        },
        "items": [
          {
            "id": "siphon-brew-1",
            "name": {
              "en": "Siphon Brew",
              "es": "Café Sifón",
              "zh-CN": "虹吸咖啡",
              "vi": "Cà phê Siphon",
              "tl": "Siphon Brew"
            },
            "description": {
              "en": "Single origin coffee brewed using halogen siphon method for a clean, nuanced cup.",
              "es": "Café de origen único preparado con el método de sifón halógeno para una taza limpia y matizada.",
              "zh-CN": "使用卤素虹吸法冲泡的单品咖啡，口感纯净细腻。",
              "vi": "Cà phê đơn nguồn được pha bằng phương pháp siphon halogen mang lại hương vị tinh tế, trong trẻo.",
              "tl": "Single origin na kape na niluto gamit ang halogen siphon method para sa malinis at malinamnam na tasa."
            },
            "price": 6.5,
            "dietaryTags": [
              "vegan",
              "vegetarian",
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "espresso-2",
            "name": {
              "en": "Espresso",
              "es": "Espresso",
              "zh-CN": "浓缩咖啡",
              "vi": "Cà phê Espresso",
              "tl": "Espresso"
            },
            "description": {
              "en": "A rich and bold double shot of our house espresso.",
              "es": "Un doble trago rico y audaz de nuestro espresso de la casa.",
              "zh-CN": "浓郁醇厚的自制双份浓缩咖啡。",
              "vi": "Một shot đôi espresso đậm đà của quán.",
              "tl": "Isang mayaman at matapang na double shot ng aming house espresso."
            },
            "price": 3.25,
            "dietaryTags": [
              "vegan",
              "vegetarian",
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "cappuccino-3",
            "name": {
              "en": "Cappuccino",
              "es": "Capuchino",
              "zh-CN": "卡布奇诺",
              "vi": "Cappuccino",
              "tl": "Cappuccino"
            },
            "description": {
              "en": "Equal parts espresso, steamed milk, and thick milk foam.",
              "es": "Partes iguales de espresso, leche al vapor y espuma de leche espesa.",
              "zh-CN": "等比例的浓缩咖啡、蒸奶和厚实的奶泡。",
              "vi": "Tỷ lệ bằng nhau giữa espresso, sữa tươi đánh nóng và bọt sữa dày.",
              "tl": "Magkatumbas na bahagi ng espresso, steamed milk, at makapal na milk foam."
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
            "id": "latte-4",
            "name": {
              "en": "Latte",
              "es": "Café Latte",
              "zh-CN": "拿铁",
              "vi": "Cà phê Latte",
              "tl": "Latte"
            },
            "description": {
              "en": "Espresso with microfoam poured over, smooth and creamy.",
              "es": "Espresso con microespuma vertida encima, suave y cremoso.",
              "zh-CN": "浓缩咖啡加上细腻的奶泡，口感顺滑细腻。",
              "vi": "Espresso kết hợp với lớp bọt sữa mịn màng, mượt mà và béo ngậy.",
              "tl": "Espresso na may ibinuhos na microfoam, makinis at creamy."
            },
            "price": 5,
            "dietaryTags": [
              "vegetarian",
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "mocha-5",
            "name": {
              "en": "Mocha",
              "es": "Moca",
              "zh-CN": "摩卡",
              "vi": "Cà phê Mocha",
              "tl": "Mocha"
            },
            "description": {
              "en": "Espresso combined with rich chocolate and steamed milk.",
              "es": "Espresso combinado con chocolate rico y leche al vapor.",
              "zh-CN": "浓缩咖啡与香浓巧克力及蒸奶的完美结合。",
              "vi": "Espresso kết hợp với sô cô la đậm đà và sữa tươi đánh nóng.",
              "tl": "Espresso na pinagsama sa masaganang tsokolate at steamed milk."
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
            "id": "americano-6",
            "name": {
              "en": "Americano",
              "es": "Americano",
              "zh-CN": "美式咖啡",
              "vi": "Cà phê Americano",
              "tl": "Americano"
            },
            "description": {
              "en": "Espresso shots topped with hot water for a rich cup.",
              "es": "Tragos de espresso cubiertos con agua caliente para una taza rica.",
              "zh-CN": "浓缩咖啡加热水，口感丰富。",
              "vi": "Các shot espresso được hòa cùng nước nóng tạo nên hương vị đậm đà.",
              "tl": "Espresso shots na nilagyan ng mainit na tubig para sa isang mayamang tasa."
            },
            "price": 3.75,
            "dietaryTags": [
              "vegan",
              "vegetarian",
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "cold-brew-7",
            "name": {
              "en": "Cold Brew",
              "es": "Café Cold Brew",
              "zh-CN": "冷萃咖啡",
              "vi": "Cà phê Cold Brew",
              "tl": "Cold Brew"
            },
            "description": {
              "en": "Slow-steeped cold brew coffee served over ice.",
              "es": "Café cold brew infusionado lentamente y servido con hielo.",
              "zh-CN": "慢速浸泡的冷萃咖啡，冰爽可口。",
              "vi": "Cà phê ủ lạnh ngâm chậm được phục vụ với đá.",
              "tl": "Mabagal na ibinabad na cold brew coffee na inihain sa ibabaw ng yelo."
            },
            "price": 4.75,
            "dietaryTags": [
              "vegan",
              "vegetarian",
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "cortado-8",
            "name": {
              "en": "Cortado",
              "es": "Cortado",
              "zh-CN": "科塔多咖啡",
              "vi": "Cà phê Cortado",
              "tl": "Cortado"
            },
            "description": {
              "en": "Equal parts espresso and warm milk to cut the acidity.",
              "es": "Partes iguales de espresso y leche tibia para reducir la acidez.",
              "zh-CN": "等比例的浓缩咖啡和温牛奶，以平衡酸度。",
              "vi": "Tỷ lệ bằng nhau giữa espresso và sữa ấm để giảm độ chua.",
              "tl": "Magkatumbas na bahagi ng espresso at maligamgam na gatas upang mabawasan ang asim."
            },
            "price": 4.25,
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
        "id": "tea-other-drinks-2",
        "name": {
          "en": "Tea & Other Drinks",
          "es": "Té y Otras Bebidas",
          "zh-CN": "茶与其它饮品",
          "vi": "Trà và Đồ uống khác",
          "tl": "Tsaa at Iba pang Inumin"
        },
        "items": [
          {
            "id": "matcha-latte-1",
            "name": {
              "en": "Matcha Latte",
              "es": "Latte de Matcha",
              "zh-CN": "抹茶拿铁",
              "vi": "Matcha Latte",
              "tl": "Matcha Latte"
            },
            "description": {
              "en": "Ceremonial grade Japanese matcha blended with steamed milk.",
              "es": "Matcha japonés de grado ceremonial mezclado con leche al vapor.",
              "zh-CN": "日本仪式级抹茶与蒸奶混合。",
              "vi": "Matcha Nhật Bản cấp độ trà đạo hòa quyện với sữa tươi đánh nóng.",
              "tl": "Ceremonial grade Japanese matcha na hinaluan ng steamed milk."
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
            "id": "chai-latte-2",
            "name": {
              "en": "Chai Latte",
              "es": "Latte de Chai",
              "zh-CN": "印度香料茶拿铁",
              "vi": "Chai Latte",
              "tl": "Chai Latte"
            },
            "description": {
              "en": "Spiced black tea concentrate combined with steamed milk.",
              "es": "Concentrado de té negro especiado combinado con leche al vapor.",
              "zh-CN": "香料红茶浓缩液与蒸奶结合。",
              "vi": "Trà đen tẩm gia vị cô đặc kết hợp với sữa tươi đánh nóng.",
              "tl": "Spiced black tea concentrate na pinagsama sa steamed milk."
            },
            "price": 5.25,
            "dietaryTags": [
              "vegetarian",
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "loose-leaf-hot-tea-3",
            "name": {
              "en": "Loose Leaf Hot Tea",
              "es": "Té Caliente en Hojas",
              "zh-CN": "散叶热茶",
              "vi": "Trà nóng lá rời",
              "tl": "Mainit na Tsaang Dahon"
            },
            "description": {
              "en": "Selection of premium loose leaf teas steeped to perfection.",
              "es": "Selección de tés de hojas sueltas premium infusionados a la perfección.",
              "zh-CN": "精选优质散叶茶，完美冲泡。",
              "vi": "Lựa chọn các loại trà lá rời cao cấp được pha hoàn hảo.",
              "tl": "Pagpipilian ng mga premium loose leaf tea na ibinabad nang perpekto."
            },
            "price": 4,
            "dietaryTags": [
              "vegan",
              "vegetarian",
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "hot-chocolate-4",
            "name": {
              "en": "Hot Chocolate",
              "es": "Chocolate Caliente",
              "zh-CN": "热巧克力",
              "vi": "Sô cô la nóng",
              "tl": "Hot Chocolate"
            },
            "description": {
              "en": "Rich, house-made chocolate blended with steamed milk.",
              "es": "Chocolate rico hecho en casa mezclado con leche al vapor.",
              "zh-CN": "浓郁的自制巧克力与蒸奶混合。",
              "vi": "Sô cô la tự làm đậm đà hòa quyện với sữa tươi đánh nóng.",
              "tl": "Mayaman, gawa sa bahay na tsokolate na hinaluan ng steamed milk."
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
            "id": "iced-tea-5",
            "name": {
              "en": "Iced Tea",
              "es": "Té Helado",
              "zh-CN": "冰茶",
              "vi": "Trà đá",
              "tl": "Iced Tea"
            },
            "description": {
              "en": "Freshly brewed iced tea served chilled over ice.",
              "es": "Té helado recién preparado servido frío con hielo.",
              "zh-CN": "新鲜冲泡的冰茶，冰镇爽口。",
              "vi": "Trà đá mới pha được phục vụ lạnh với đá.",
              "tl": "Sariwang luto na iced tea na inihain nang malamig na may yelo."
            },
            "price": 3.5,
            "dietaryTags": [
              "vegan",
              "vegetarian",
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          }
        ]
      },
      {
        "id": "food-pastries-3",
        "name": {
          "en": "Food & Pastries",
          "es": "Comida y Repostería",
          "zh-CN": "食品与糕点",
          "vi": "Đồ ăn và Bánh ngọt",
          "tl": "Pagkain at Pastries"
        },
        "items": [
          {
            "id": "avocado-toast-1",
            "name": {
              "en": "Avocado Toast",
              "es": "Tostada de Aguacate",
              "zh-CN": "牛油果吐司",
              "vi": "Bánh mì bơ",
              "tl": "Avocado Toast"
            },
            "description": {
              "en": "Mashed avocado, cherry tomatoes, and microgreens on artisan sourdough.",
              "es": "Aguacate machacado, tomates cherry y microgreens en masa madre artesanal.",
              "zh-CN": "牛油果泥、圣女果和小青菜铺在手工酸面包上。",
              "vi": "Bơ nghiền, cà chua bi và rau mầm trên bánh mì sourdough thủ công.",
              "tl": "Minasang avocado, cherry tomatoes, and microgreens sa artisan sourdough."
            },
            "price": 9.5,
            "dietaryTags": [
              "vegan",
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "breakfast-tacos-2",
            "name": {
              "en": "Breakfast Tacos",
              "es": "Tacos de Desayuno",
              "zh-CN": "早餐玉米饼",
              "vi": "Tacos ăn sáng",
              "tl": "Breakfast Tacos"
            },
            "description": {
              "en": "Two flour tortillas filled with scrambled eggs, cheese, and choice of bacon or potatoes.",
              "es": "Dos tortillas de harina rellenas de huevos revueltos, queso y opción de tocino o papas.",
              "zh-CN": "两张面粉饼，填入炒蛋、奶酪以及培根或土豆。",
              "vi": "Hai bánh tortilla bột mì nhân trứng bác, phô mai và thịt xông khói hoặc khoai tây.",
              "tl": "Dalawang flour tortillas na may lamang scrambled eggs, keso, at piniling bacon o patatas."
            },
            "price": 7.5,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "bacon-egg-and-cheese-croissant-3",
            "name": {
              "en": "Bacon, Egg, and Cheese Croissant",
              "es": "Croissant de Tocino, Huevo y Queso",
              "zh-CN": "培根鸡蛋芝士可颂",
              "vi": "Bánh sừng bò thịt xông khói, trứng và phô mai",
              "tl": "Bacon, Egg, and Cheese Croissant"
            },
            "description": {
              "en": "Flaky butter croissant layered with crisp bacon, fried egg, and cheddar cheese.",
              "es": "Croissant de mantequilla hojaldrado con capas de tocino crujiente, huevo frito y queso cheddar.",
              "zh-CN": "酥脆黄油可颂，夹有香脆培根、煎蛋和切达奶酪。",
              "vi": "Bánh sừng bò bơ xốp nhiều lớp với thịt xông khói giòn, trứng ốp la và phô mai cheddar.",
              "tl": "Malutong na butter croissant na may patong-patong na malutong na bacon, pritong itlog, at cheddar cheese."
            },
            "price": 8,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "turkey-and-swiss-panini-4",
            "name": {
              "en": "Turkey and Swiss Panini",
              "es": "Panini de Pavo y Queso Suizo",
              "zh-CN": "火鸡瑞士奶酪帕尼尼",
              "vi": "Panini Gà tây và Phô mai Thụy Sĩ",
              "tl": "Turkey and Swiss Panini"
            },
            "description": {
              "en": "Sliced smoked turkey, Swiss cheese, and pesto pressed on ciabatta bread.",
              "es": "Pavo ahumado en rodajas, queso suizo y pesto prensados en pan ciabatta.",
              "zh-CN": "烟熏火鸡片、瑞士奶酪和青酱压制在恰巴塔面包上。",
              "vi": "Għ tây xông khói thái lát, phô mai Thụy Sĩ và sốt pesto kẹp nướng trên bánh mì ciabatta.",
              "tl": "Hiniwang smoked turkey, Swiss cheese, at pesto na piniga sa ciabatta bread."
            },
            "price": 10.5,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "caprese-panini-5",
            "name": {
              "en": "Caprese Panini",
              "es": "Panini Caprese",
              "zh-CN": "卡普雷塞帕尼尼",
              "vi": "Panini Caprese",
              "tl": "Caprese Panini"
            },
            "description": {
              "en": "Fresh mozzarella, tomatoes, basil, and balsamic glaze pressed on artisan bread.",
              "es": "Mozzarella fresca, tomates, albahaca y glaseado balsámico prensados en pan artesanal.",
              "zh-CN": "新鲜马苏里拉奶酪、番茄、罗勒和意大利黑醋汁压制在手工面包上。",
              "vi": "Phô mai mozzarella tươi, cà chua, húng quế và sốt balsamico kẹp nướng trên bánh mì thủ công.",
              "tl": "Sariwang mozzarella, mga kamatis, basil, at balsamic glaze na piniga sa artisan bread."
            },
            "price": 9.5,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "almond-croissant-6",
            "name": {
              "en": "Almond Croissant",
              "es": "Croissant de Almendras",
              "zh-CN": "杏仁可颂",
              "vi": "Bánh sừng bò hạnh nhân",
              "tl": "Almond Croissant"
            },
            "description": {
              "en": "Buttery croissant filled with sweet almond paste and topped with sliced almonds.",
              "es": "Croissant de mantequilla relleno de pasta de almendras dulce y cubierto con almendras en laminas.",
              "zh-CN": "黄油可颂内填香甜杏仁酱，表面撒有杏仁片。",
              "vi": "Bánh sừng bò bơ nhân kem hạnh nhân ngọt và rắc hạnh nhân lát lên trên.",
              "tl": "Buttery croissant na may lamang matamis na almond paste at hinaluan ng hiniwang almonds."
            },
            "price": 4.5,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "blueberry-muffin-7",
            "name": {
              "en": "Blueberry Muffin",
              "es": "Muffin de Arándanos",
              "zh-CN": "蓝莓松饼",
              "vi": "Bánh muffin việt quất",
              "tl": "Blueberry Muffin"
            },
            "description": {
              "en": "Baked daily with fresh blueberries and a crunchy sugar crumb top.",
              "es": "Horneado diariamente con arándanos frescos y una cubierta crujiente de azúcar.",
              "zh-CN": "每日新鲜烘焙，内含新鲜蓝莓和酥脆糖碎顶。",
              "vi": "Nướng mới mỗi ngày với quả việt quất tươi và lớp vụn đường giòn rụm bên trên.",
              "tl": "Inihurnong sariwa araw-araw na may mga sariwang blueberries at malutong na sugar crumb top."
            },
            "price": 3.75,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "chocolate-chip-cookie-8",
            "name": {
              "en": "Chocolate Chip Cookie",
              "es": "Galleta con Chispas de Chocolate",
              "zh-CN": "巧克力豆曲奇",
              "vi": "Bánh quy sô cô la chip",
              "tl": "Chocolate Chip Cookie"
            },
            "description": {
              "en": "Warm, chewy cookie loaded with premium semi-sweet chocolate chunks.",
              "es": "Galleta tibia y masticable cargada con trozos de chocolate semidulce premium.",
              "zh-CN": "温暖、软糯的曲奇，含有优质半甜巧克力块。",
              "vi": "Bánh quy ấm, dẻo thơm với nhiều miếng sô cô la đen cao cấp.",
              "tl": "Mainit, chewy cookie na puno ng premium semi-sweet chocolate chunks."
            },
            "price": 3,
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
