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
  },
  {
    "id": "nobu-houston-houston",
    "name": "Nobu Houston",
    "city": "Houston",
    "state": "TX",
    "neighborhood": "Galleria / Uptown",
    "zip": "77056",
    "address": "5115 Westheimer Rd",
    "phone": "(832) 987-2599",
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
      "sun": {
        "open": "17:00",
        "close": "21:30"
      }
    },
    "lastVerified": "2027-01-01",
    "sourceUrl": "https://www.noburestaurants.com/houston/",
    "isPlaceholder": false,
    "categories": [
      {
        "id": "cold-dishes-1",
        "name": {
          "en": "Cold Dishes",
          "es": "Platos Fríos",
          "zh-CN": "冷盘",
          "vi": "Món Lạnh",
          "tl": "Malamig na Pagkain"
        },
        "items": [
          {
            "id": "yellowtail-sashimi-with-jalape-o-1",
            "name": {
              "en": "Yellowtail Sashimi with Jalapeño",
              "es": "Sashimi de Medregal con Jalapeño",
              "zh-CN": "油甘鱼刺身配墨西哥辣椒",
              "vi": "Sashimi Cá Vàng với Ớt Jalapeño",
              "tl": "Yellowtail Sashimi na may Jalapeño"
            },
            "description": {
              "en": "Thinly sliced yellowtail with yuzu soy sauce and sliced jalapeño peppers.",
              "es": "Medregal en rodajas finas con salsa de soya y yuzu, y chiles jalapeños en rodajas.",
              "zh-CN": "切片油甘鱼配柚子酱油和切片墨西哥辣椒。",
              "vi": "Cá vàng thái mỏng với nước tương yuzu và ớt jalapeño thái lát.",
              "tl": "Manipis na hiwa ng yellowtail na may yuzu soy sauce at hiniwang jalapeño peppers."
            },
            "price": 28,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "tiradito-2",
            "name": {
              "en": "Tiradito",
              "es": "Tiradito",
              "zh-CN": "秘鲁生鱼片",
              "vi": "Tiradito",
              "tl": "Tiradito"
            },
            "description": {
              "en": "Nobu style Peruvian raw fish dish with chili, cilantro, and yuzu lemon.",
              "es": "Pescado crudo peruano estilo Nobu con chile, cilantro y limón yuzu.",
              "zh-CN": "Nobu风格秘鲁生鱼片，配辣椒、香菜和柚子柠檬。",
              "vi": "Món cá sống phong cách Peru kiểu Nobu với ớt, rau mùi và chanh yuzu.",
              "tl": "Estilong Nobu na hilaw na isdang Peruvian na may sili, cilantro, at yuzu lemon."
            },
            "price": 26,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "new-style-sashimi-3",
            "name": {
              "en": "New Style Sashimi",
              "es": "Sashimi al Estilo Nuevo",
              "zh-CN": "新式生鱼片",
              "vi": "Sashimi Kiểu Mới",
              "tl": "Bagong Estilong Sashimi"
            },
            "description": {
              "en": "Choice of salmon, white fish, or scallop lightly seared with hot sesame and olive oils.",
              "es": "Elección de salmón, pescado blanco o callo de hacha ligeramente sellado con aceites calientes de sésamo y oliva.",
              "zh-CN": "可选三文鱼、白鱼或扇贝，用热芝麻油和橄榄油轻煎。",
              "vi": "Tùy chọn cá hồi, cá trắng hoặc sò điệp áp chảo nhẹ với dầu mè và dầu ô liu nóng.",
              "tl": "Pagpipilian ng salmon, puting isda, o scallop na bahagyang sinunog sa mainit na sesame at olive oils."
            },
            "price": 29,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "oysters-with-nobu-sauces-4",
            "name": {
              "en": "Oysters with Nobu Sauces",
              "es": "Ostras con Salsas Nobu",
              "zh-CN": "生蚝配Nobu酱汁",
              "vi": "Hàu với Xốt Nobu",
              "tl": "Mga Talaba na may Nobu Sauces"
            },
            "description": {
              "en": "Fresh oysters served with three signature Nobu dressings.",
              "es": "Ostras frescas servidas con tres aderezos exclusivos de Nobu.",
              "zh-CN": "新鲜生蚝搭配三种招牌Nobu酱汁。",
              "vi": "Hàu tươi phục vụ với ba loại nước sốt đặc trưng của Nobu.",
              "tl": "Sariwang talaba na inihain na may tatlong signature Nobu dressings."
            },
            "price": 24,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "tuna-tataki-with-ponzu-5",
            "name": {
              "en": "Tuna Tataki with Ponzu",
              "es": "Atún Tataki con Ponzu",
              "zh-CN": "金枪鱼 Tataki 配柑橘酱",
              "vi": "Cá Ngừ Tataki với Xốt Ponzu",
              "tl": "Tuna Tataki na may Ponzu"
            },
            "description": {
              "en": "Seared rare bigeye tuna served with grated daikon and ponzu sauce.",
              "es": "Atún ojo grande sellado poco hecho servido con rábano daikon rallado y salsa ponzu.",
              "zh-CN": "微煎大眼金枪鱼，配萝卜泥和柑橘酱油。",
              "vi": "Cá ngừ đại dương áp chảo chín tái ăn kèm củ cải trắng mài và xốt ponzu.",
              "tl": "Sinunog na rare bigeye tuna na inihain na may gingad na daikon at ponzu sauce."
            },
            "price": 27,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          }
        ]
      },
      {
        "id": "hot-dishes-2",
        "name": {
          "en": "Hot Dishes",
          "es": "Platos Calientes",
          "zh-CN": "热菜",
          "vi": "Món Nóng",
          "tl": "Mainit na Pagkain"
        },
        "items": [
          {
            "id": "black-cod-with-miso-1",
            "name": {
              "en": "Black Cod with Miso",
              "es": "Bacalao Negro con Miso",
              "zh-CN": "味噌黑鳕鱼",
              "vi": "Cá Tuyết Đen với Miso",
              "tl": "Black Cod na may Miso"
            },
            "description": {
              "en": "Signature sweet miso marinated black cod broiled to perfection.",
              "es": "Bacalao negro marinado en miso dulce exclusivo, asado a la perfección.",
              "zh-CN": "招牌甜味噌腌制黑鳕鱼，烤至完美。",
              "vi": "Cá tuyết đen ướp sốt miso ngọt đặc trưng nướng chín hoàn hảo.",
              "tl": "Signature sweet miso marinated black cod na inihaw sa perpektong paraan."
            },
            "price": 42,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "rock-shrimp-tempura-with-creamy-spicy-sauce-2",
            "name": {
              "en": "Rock Shrimp Tempura with Creamy Spicy Sauce",
              "es": "Tempura de Camarón Roca con Salsa Picante Cremosa",
              "zh-CN": "岩石虾天妇罗配奶油辣酱",
              "vi": "Tôm Chiên Tempura với Xốt Cay Béo",
              "tl": "Rock Shrimp Tempura na may Creamy Spicy Sauce"
            },
            "description": {
              "en": "Crispy rock shrimp tossed in creamy spicy sauce with a hint of chives.",
              "es": "Camarones roca crujientes mezclados en salsa picante cremosa con un toque de cebollino.",
              "zh-CN": "酥脆岩石虾裹上奶油辣酱，带有淡淡的细香葱味。",
              "vi": "Tôm giòn trộn với xốt cay béo ngậy kèm chút hành lá.",
              "tl": "Malutong na rock shrimp na hinaluan ng creamy spicy sauce na may pahiwatig ng chives."
            },
            "price": 32,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "squid-pasta-with-light-garlic-sauce-3",
            "name": {
              "en": "Squid Pasta with Light Garlic Sauce",
              "es": "Pasta de Calamar con Salsa Ligera de Ajo",
              "zh-CN": "鱿鱼面配清淡大蒜酱",
              "vi": "Mì Ống Mực với Xốt Tỏi Nhẹ",
              "tl": "Squid Pasta na may Light Garlic Sauce"
            },
            "description": {
              "en": "Sliced squid tossed with garlic, light soy sauce, and seasonal vegetables over fine noodles.",
              "es": "Calamar en rodajas mezclado con ajo, salsa de soya ligera y verduras de temporada sobre fideos finos.",
              "zh-CN": "切片鱿鱼与大蒜、清淡酱油和时令蔬菜一起翻炒，搭配细面条。",
              "vi": "Mực thái lát trộn với tỏi, nước tương nhạt và rau theo mùa trên mì sợi nhỏ.",
              "tl": "Hiniwang pusit na hinaluan ng bawang, light soy sauce, at mga gulay sa ibabaw ng pinong noodles."
            },
            "price": 28,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "chilean-sea-bass-with-spicy-miso-4",
            "name": {
              "en": "Chilean Sea Bass with Spicy Miso",
              "es": "Robalo Chileno con Miso Picante",
              "zh-CN": "智利海鲈鱼配辣味噌",
              "vi": "Cá Vược Chi-lê với Miso Cay",
              "tl": "Chilean Sea Bass na may Spicy Miso"
            },
            "description": {
              "en": "Oven roasted Chilean sea bass glazed with a robust spicy miso sauce.",
              "es": "Robalo chileno asado al horno glaseado con una salsa de miso picante y robusta.",
              "zh-CN": "烤智利海鲈鱼，刷上浓郁的辣味噌酱。",
              "vi": "Cá vược Chi-lê nướng lò phủ xốt miso cay đậm đà.",
              "tl": "Oven roasted Chilean sea bass na nilagyan ng malakas na spicy miso sauce."
            },
            "price": 48,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "japanese-wagyu-beef-ribeye-5",
            "name": {
              "en": "Japanese Wagyu Beef Ribeye",
              "es": "Ribeye de Res Wagyu Japonesa",
              "zh-CN": "日本和牛肋眼",
              "vi": "Thịt Bò Wagyu Nhật Bản Phần Ribeye",
              "tl": "Japanese Wagyu Beef Ribeye"
            },
            "description": {
              "en": "A5 graded Japanese Wagyu beef grilled on a hot stone with dipping sauces.",
              "es": "Res Wagyu japonesa grado A5 asada a la parrilla sobre piedra caliente con salsas para dippear.",
              "zh-CN": "A5级日本和牛在热石上烤制，配蘸酱。",
              "vi": "Thịt bò Wagyu Nhật Bản hạng A5 nướng trên đá nóng với các loại xốt chấm.",
              "tl": "A5 graded Japanese Wagyu beef na inihaw sa mainit na bato na may dipping sauces."
            },
            "price": 145,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          }
        ]
      },
      {
        "id": "sushi-sashimi-by-the-piece-3",
        "name": {
          "en": "Sushi & Sashimi (By the Piece)",
          "es": "Sushi y Sashimi (Por Pieza)",
          "zh-CN": "寿司与刺身（按块）",
          "vi": "Sushi & Sashimi (Tính Theo Miếng)",
          "tl": "Sushi at Sashimi (Bawat Piraso)"
        },
        "items": [
          {
            "id": "toro-fatty-tuna-1",
            "name": {
              "en": "Toro (Fatty Tuna)",
              "es": "Toro (Atún Graso)",
              "zh-CN": "大拖罗（肥金枪鱼）",
              "vi": "Toro (Cá Ngừ Béo)",
              "tl": "Toro (Matabang Tuna)"
            },
            "description": {
              "en": "Rich, melt-in-your-mouth fatty tuna nigiri or sashimi.",
              "es": "Nigiri o sashimi de atún graso rico que se deshace en la boca.",
              "zh-CN": "口感丰富的入口即化肥金枪鱼寿司或刺身。",
              "vi": "Nigiri hoặc sashimi cá ngừ béo ngậy, tan trong miệng.",
              "tl": "Mayaman, natutunaw sa bibig na matabang tuna nigiri o sashimi."
            },
            "price": 18,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "maguro-lean-tuna-2",
            "name": {
              "en": "Maguro (Lean Tuna)",
              "es": "Maguro (Atún Magro)",
              "zh-CN": "红金枪鱼",
              "vi": "Maguro (Cá Ngừ)",
              "tl": "Maguro (Tuna)"
            },
            "description": {
              "en": "Fresh premium lean tuna nigiri or sashimi.",
              "es": "Nigiri o sashimi de atún magro prémium fresco.",
              "zh-CN": "新鲜优质红金枪鱼寿司或刺身。",
              "vi": "Nigiri hoặc sashimi cá ngừ tươi cao cấp.",
              "tl": "Sariwang premium lean tuna nigiri o sashimi."
            },
            "price": 12,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "salmon-3",
            "name": {
              "en": "Salmon",
              "es": "Salmón",
              "zh-CN": "三文鱼",
              "vi": "Cá Hồi",
              "tl": "Salmon"
            },
            "description": {
              "en": "Fresh Atlantic salmon nigiri or sashimi.",
              "es": "Nigiri o sashimi de salmón del Atlántico fresco.",
              "zh-CN": "新鲜大西洋三文鱼寿司或刺身。",
              "vi": "Nigiri hoặc sashimi cá hồi Đại Tây Dương tươi.",
              "tl": "Sariwang Atlantic salmon nigiri o sashimi."
            },
            "price": 11,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "yellowtail-4",
            "name": {
              "en": "Yellowtail",
              "es": "Medregal",
              "zh-CN": "油甘鱼",
              "vi": "Cá Vàng",
              "tl": "Yellowtail"
            },
            "description": {
              "en": "Fresh yellowtail Hamachi nigiri or sashimi.",
              "es": "Nigiri o sashimi de medregal Hamachi fresco.",
              "zh-CN": "新鲜油甘鱼Hamachi寿司或刺身。",
              "vi": "Nigiri hoặc sashimi cá vàng Hamachi tươi.",
              "tl": "Sariwang yellowtail Hamachi nigiri o sashimi."
            },
            "price": 12,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "unagi-freshwater-eel-5",
            "name": {
              "en": "Unagi (Freshwater Eel)",
              "es": "Unagi (Anguila de Agua Dulce)",
              "zh-CN": "鳗鱼",
              "vi": "Unagi (Lươn Nước Ngọt)",
              "tl": "Unagi (Freshwater Eel)"
            },
            "description": {
              "en": "Grilled freshwater eel with sweet unagi glaze.",
              "es": "Anguila de agua dulce a la parrilla con glaseado dulce de unagi.",
              "zh-CN": "烤淡水鳗鱼配甜酱油。",
              "vi": "Lươn nước ngọt nướng với xốt unagi ngọt.",
              "tl": "Inihaw na freshwater eel na may matamis na unagi glaze."
            },
            "price": 13,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          }
        ]
      },
      {
        "id": "vegetables-sides-4",
        "name": {
          "en": "Vegetables & Sides",
          "es": "Verduras y Acompañamientos",
          "zh-CN": "蔬菜与配菜",
          "vi": "Rau & Món Phụ",
          "tl": "Mga Gulay at Sidings"
        },
        "items": [
          {
            "id": "shishito-peppers-1",
            "name": {
              "en": "Shishito Peppers",
              "es": "Chiles Shishito",
              "zh-CN": "虎皮青椒",
              "vi": "Ớt Shishito",
              "tl": "Shishito Peppers"
            },
            "description": {
              "en": "Blistered Japanese shishito peppers with sea salt and bonito flakes.",
              "es": "Chiles shishito japoneses ampollados con sal marina y hojuelas de bonito.",
              "zh-CN": "起泡的日本狮子唐辣椒配海盐和木鱼花。",
              "vi": "Ớt shishito Nhật Bản phồng rộp với muối biển và vảy cá bào.",
              "tl": "Blistered Japanese shishito peppers na may sea salt at bonito flakes."
            },
            "price": 15,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "asparagus-with-spicy-garlic-sauce-2",
            "name": {
              "en": "Asparagus with Spicy Garlic Sauce",
              "es": "Espárragos con Salsa Picante de Ajo",
              "zh-CN": "芦笋配辣蒜酱",
              "vi": "Măng Tây với Xốt Tỏi Cay",
              "tl": "Asparagus na may Spicy Garlic Sauce"
            },
            "description": {
              "en": "Fresh grilled asparagus spears tossed in a robust spicy garlic sauce.",
              "es": "Brotes de espárragos frescos a la parrilla mezclados en una salsa picante de ajo robusta.",
              "zh-CN": "新鲜烤芦笋尖，拌入浓郁的辣大蒜酱。",
              "vi": "Măng tây tươi nướng trộn trong xốt tỏi cay đậm đà.",
              "tl": "Sariwang inihaw na asparagus spears na hinaluan ng malakas na spicy garlic sauce."
            },
            "price": 16,
            "dietaryTags": [
              "vegetarian",
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "spinach-salad-with-dry-miso-3",
            "name": {
              "en": "Spinach Salad with Dry Miso",
              "es": "Ensalada de Espinacas con Miso Seco",
              "zh-CN": "菠菜沙拉配干味噌",
              "vi": "Xà Lách Rau Bina với Miso Khô",
              "tl": "Spinach Salad na may Dry Miso"
            },
            "description": {
              "en": "Baby spinach with truffle oil, dry miso, parmesan cheese, and yuzu dressing.",
              "es": "Espinacas baby con aceite de trufa, miso seco, queso parmesano y aderezo de yuzu.",
              "zh-CN": "小菠菜配松露油、干味噌、帕玛森芝士和柚子酱汁。",
              "vi": "Rau bina non với dầu nấm truffle, miso khô, phô mai parmesan và xốt yuzu.",
              "tl": "Baby spinach na may truffle oil, dry miso, parmesan cheese, at yuzu dressing."
            },
            "price": 19,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "mushroom-tobanyaki-4",
            "name": {
              "en": "Mushroom Tobanyaki",
              "es": "Tobanyaki de Hongos",
              "zh-CN": "什锦菌菇陶板烧",
              "vi": "Nấm Tobanyaki",
              "tl": "Mushroom Tobanyaki"
            },
            "description": {
              "en": "Assorted wild mushrooms roasted in a ceramic skillet with garlic soy sauce.",
              "es": "Hongos silvestres surtidos asados en una sartén de cerámica con salsa de soya y ajo.",
              "zh-CN": "各种野生菌菇在陶瓷平底锅中用大蒜酱油烤制。",
              "vi": "Nấm hoang dã các loại nướng trong chảo gốm với xốt tỏi.",
              "tl": "Iba't ibang wild mushrooms na inihaw sa ceramic skillet na may garlic soy sauce."
            },
            "price": 20,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "steamed-edamame-5",
            "name": {
              "en": "Steamed Edamame",
              "es": "Edamame al Vapor",
              "zh-CN": "蒸毛豆",
              "vi": "Đậu Edamame Hấp",
              "tl": "Steamed Edamame"
            },
            "description": {
              "en": "Steamed young soybeans sprinkled with sea salt.",
              "es": "Sojas jóvenes al vapor espolvoreadas con sal marina.",
              "zh-CN": "蒸嫩毛豆，撒上海盐。",
              "vi": "Đậu nành non hấp rắc muối biển.",
              "tl": "Steamed young soybeans na sinabuyan ng sea salt."
            },
            "price": 9,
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
    "id": "catch-houston-houston",
    "name": "Catch Houston",
    "city": "Houston",
    "state": "TX",
    "neighborhood": "Galleria / Uptown",
    "zip": "77056",
    "address": "5015 Westheimer Rd",
    "phone": "(713) 343-5970",
    "openingHours": {
      "mon": {
        "open": "17:00",
        "close": "00:00"
      },
      "tue": {
        "open": "17:00",
        "close": "00:00"
      },
      "wed": {
        "open": "17:00",
        "close": "00:00"
      },
      "thu": {
        "open": "17:00",
        "close": "00:00"
      },
      "fri": {
        "open": "17:00",
        "close": "01:00"
      },
      "sat": {
        "open": "17:00",
        "close": "01:00"
      },
      "sun": {
        "open": "17:00",
        "close": "00:00"
      }
    },
    "lastVerified": "2027-01-01",
    "sourceUrl": "https://catchrestaurants.com/location/catch-houston/",
    "isPlaceholder": false,
    "categories": [
      {
        "id": "cold-bar-sushi-1",
        "name": {
          "en": "Cold Bar & Sushi",
          "es": "Barra Fría y Sushi",
          "zh-CN": "冷吧与寿司",
          "vi": "Quầy Lạnh & Sushi",
          "tl": "Cold Bar & Sushi"
        },
        "items": [
          {
            "id": "crispy-rice-1",
            "name": {
              "en": "Crispy Rice",
              "es": "Arroz Crujiente",
              "zh-CN": "脆皮饭",
              "vi": "Cơm Giòn",
              "tl": "Malutong na Kanin"
            },
            "description": {
              "en": "Spicy tuna, truffle, soy glaze",
              "es": "Atún picante, trufa, glaseado de soya",
              "zh-CN": "香辣金枪鱼，松露，酱油釉",
              "vi": "Cá ngừ cay, nấm truffle, sốt đậu nành",
              "tl": "Maanghang na tuna, truffle, soy glaze"
            },
            "price": 26,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "catch-roll-2",
            "name": {
              "en": "Catch Roll",
              "es": "Rolllo Catch",
              "zh-CN": "Catch 卷",
              "vi": "Cuộn Catch",
              "tl": "Catch Roll"
            },
            "description": {
              "en": "Crab, salmon, miso-honey",
              "es": "Cangrejo, salmón, miso-miel",
              "zh-CN": "蟹肉，三文鱼，味噌蜂蜜",
              "vi": "Cua, cá hồi, miso-mật ong",
              "tl": "Alimango, salmon, miso-honey"
            },
            "price": 24,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "truked-king-salmon-tartare-3",
            "name": {
              "en": "Truked King Salmon Tartare",
              "es": "Tartar de Salmón Rey",
              "zh-CN": "帝王三文鱼鞑靼",
              "vi": "Tartar Cá Hồi Vua",
              "tl": "King Salmon Tartare"
            },
            "description": {
              "en": "Avocado, taro chips, sweet ponzu",
              "es": "Aguacate, chips de taro, ponzu dulce",
              "zh-CN": "牛油果，芋头片，甜ポン酢",
              "vi": "Bơ, khoai môn chiên, sốt ponzu ngọt",
              "tl": "Abukado, taro chips, sweet ponzu"
            },
            "price": 28,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "hamachi-crudo-4",
            "name": {
              "en": "Hamachi Crudo",
              "es": "Crudo de Hamachi",
              "zh-CN": "油甘鱼刺身",
              "vi": "Hamachi Crudo",
              "tl": "Hamachi Crudo"
            },
            "description": {
              "en": "Yuzu soy, garlic oil, black truffle",
              "es": "Soya de yuzu, aceite de ajo, trufa negra",
              "zh-CN": "柚子酱油，蒜油，黑松露",
              "vi": "Sốt yuzu đậu nành, dầu tỏi, nấm truffle đen",
              "tl": "Yuzu soy, langis ng bawang, itim na truffle"
            },
            "price": 27,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "lobster-roll-5",
            "name": {
              "en": "Lobster Roll",
              "es": "Rollo de Langosta",
              "zh-CN": "龙虾卷",
              "vi": "Cuộn Tôm Hùm",
              "tl": "Lobster Roll"
            },
            "description": {
              "en": "Spicy lobster, cucumber, caviar",
              "es": "Langosta picante, pepino, caviar",
              "zh-CN": "香辣龙虾，黄瓜，鱼子酱",
              "vi": "Tôm hùm cay, dưa chuột, trứng cá muối",
              "tl": "Maanghang na lobster, pipino, caviar"
            },
            "price": 32,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          }
        ]
      },
      {
        "id": "appetizers-entrees-2",
        "name": {
          "en": "Appetizers & Entrees",
          "es": "Entradas y Platos Principales",
          "zh-CN": "开胃菜与主菜",
          "vi": "Khai Vị & Món Chính",
          "tl": "Pampagana at Pangunahing Pinggan"
        },
        "items": [
          {
            "id": "wagyu-beef-carpaccio-1",
            "name": {
              "en": "Wagyu Beef Carpaccio",
              "es": "Carpaccio de Res Wagyu",
              "zh-CN": "和牛生肉片",
              "vi": "Bò Wagyu Carpaccio",
              "tl": "Wagyu Beef Carpaccio"
            },
            "description": {
              "en": "Caper emulsion, compressed mushroom, sunchoke",
              "es": "Emulsión de alcaparras, hongo comprimido, alcachofa de Jerusalén",
              "zh-CN": "酸豆乳化液，压缩蘑菇，洋姜",
              "vi": "Sốt nụ bạch hoa, nấm nén, củ Atiso Jerusalem",
              "tl": "Caper emulsion, compressed mushroom, sunchoke"
            },
            "price": 29,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "miso-black-cod-2",
            "name": {
              "en": "Miso Black Cod",
              "es": "Bacalao Negro al Miso",
              "zh-CN": "味噌黑鳕鱼",
              "vi": "Cá Tuyết Đen Miso",
              "tl": "Miso Black Cod"
            },
            "description": {
              "en": "Hajikami, sweet miso glaze",
              "es": "Hajikami, glaseado de miso dulce",
              "zh-CN": "姜芽，甜味噌釉",
              "vi": "Gừng non, sốt miso ngọt",
              "tl": "Hajikami, sweet miso glaze"
            },
            "price": 48,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "a5-japanese-wagyu-3",
            "name": {
              "en": "A5 Japanese Wagyu",
              "es": "Wagyu Japonés A5",
              "zh-CN": "A5日本和牛",
              "vi": "Bò Wagyu Nhật A5",
              "tl": "A5 Japanese Wagyu"
            },
            "description": {
              "en": "Ishiyaki hot stone, yuzu kosho",
              "es": "Piedra caliente Ishiyaki, yuzu kosho",
              "zh-CN": "石烧热石，柚子胡椒",
              "vi": "Đá nóng Ishiyaki, sốt yuzu kosho",
              "tl": "Ishiyaki hot stone, yuzu kosho"
            },
            "price": 125,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "whole-crispy-snapper-4",
            "name": {
              "en": "Whole Crispy Snapper",
              "es": "Pargo Crujiente Entero",
              "zh-CN": "全条香脆红鲷鱼",
              "vi": "Cá Hồng Chiên Giòn Nguyên Con",
              "tl": "Buong Malutong na Snapper"
            },
            "description": {
              "en": "Sweet chili glaze, scallion, cilantro",
              "es": "Glaseado de chile dulce, cebollino, cilantro",
              "zh-CN": "甜辣酱，小葱，香菜",
              "vi": "Sốt ớt ngọt, hành lá, rau mùi",
              "tl": "Sweet chili glaze, scallion, cilantro"
            },
            "price": 68,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "filet-mignon-5",
            "name": {
              "en": "Filet Mignon",
              "es": "Filete Mignon",
              "zh-CN": "菲力牛排",
              "vi": "Bò Filet Mignon",
              "tl": "Filet Mignon"
            },
            "description": {
              "en": "8oz, truffle butter, red wine jus",
              "es": "8 oz, mantequilla de trufa, jugo de vino tinto",
              "zh-CN": "8盎司，松露黄油，红酒汁",
              "vi": "8oz, bơ truffle, sốt rượu vang đỏ",
              "tl": "8oz, truffle butter, red wine jus"
            },
            "price": 58,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "chilean-sea-bass-6",
            "name": {
              "en": "Chilean Sea Bass",
              "es": "Lubina Chilena",
              "zh-CN": "智利海鲈鱼",
              "vi": "Cá Vược Chile",
              "tl": "Chilean Sea Bass"
            },
            "description": {
              "en": "Wok-fried, mushroom dashi, maitake",
              "es": "Salteado al wok, dashi de champiñón, maitake",
              "zh-CN": "炒锅快炒，蘑菇高汤，舞茸",
              "vi": "Xào wok, nước dùng nấm dashi, nấm maitake",
              "tl": "Wok-fried, mushroom dashi, maitake"
            },
            "price": 54,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "jump-lump-crab-cake-7",
            "name": {
              "en": "Jump Lump Crab Cake",
              "es": "Pastel de Cangrejo",
              "zh-CN": "大块蟹饼",
              "vi": "Bánh Cua",
              "tl": "Crab Cake"
            },
            "description": {
              "en": "Mustard aioli, micro greens",
              "es": "Aioli de mostaza, microgreens",
              "zh-CN": "芥末蛋黄酱，微型蔬菜",
              "vi": "Sốt aioli mù tạt, rau mầm",
              "tl": "Mustard aioli, micro greens"
            },
            "price": 28,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "tuna-tartare-8",
            "name": {
              "en": "Tuna Tartare",
              "es": "Tartar de Atún",
              "zh-CN": "金枪鱼鞑靼",
              "vi": "Tartar Cá Ngừ",
              "tl": "Tuna Tartare"
            },
            "description": {
              "en": "Caviar, quail egg, taro chips",
              "es": "Caviar, huevo de codorniz, chips de taro",
              "zh-CN": "鱼子酱，鹌鹑蛋，芋头片",
              "vi": "Trứng cá muối, trứng cút, khoai môn chiên",
              "tl": "Caviar, itlog ng pugo, taro chips"
            },
            "price": 30,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "lobster-mac-cheese-9",
            "name": {
              "en": "Lobster Mac & Cheese",
              "es": "Macarrones con Queso y Langosta",
              "zh-CN": "龙虾芝士通心粉",
              "vi": "Mì Mac & Cheese Tôm Hùm",
              "tl": "Lobster Mac & Cheese"
            },
            "description": {
              "en": "Cavatappi pasta, white cheddar, butter poached lobster",
              "es": "Pasta cavatappi, cheddar blanco, langosta escalfada en mantequilla",
              "zh-CN": "螺丝粉，白切达干酪，黄油水煮龙虾",
              "vi": "Mì cavatappi, phô mai cheddar trắng, tôm hùm luộc bơ",
              "tl": "Cavatappi pasta, white cheddar, butter poached lobster"
            },
            "price": 34,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "crispy-brussels-sprouts-10",
            "name": {
              "en": "Crispy Brussels Sprouts",
              "es": "Coles de Bruselas Crujientes",
              "zh-CN": "香脆抱子甘蓝",
              "vi": "Cải Brussels Chiên Giòn",
              "tl": "Crispy Brussels Sprouts"
            },
            "description": {
              "en": "Chinese sausage, chili-lime caramel",
              "es": "Salchicha china, caramelo de chile y lima",
              "zh-CN": "中式香肠，辣椒青柠焦糖",
              "vi": "Lạp xưởng Trung Quốc, caramel ớt chanh",
              "tl": "Chinese sausage, chili-lime caramel"
            },
            "price": 18,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "truffle-fries-11",
            "name": {
              "en": "Truffle Fries",
              "es": "Papas Fritas con Trufa",
              "zh-CN": "松露薯条",
              "vi": "Khoai Tây Chiên Truffle",
              "tl": "Truffle Fries"
            },
            "description": {
              "en": "Parmesan, herbs, black truffle aioli",
              "es": "Parmesano, hierbas, aioli de trufa negra",
              "zh-CN": "帕玛森干酪，香草，黑松露蛋黄酱",
              "vi": "Phô mai parmesan, thảo mộc, sốt aioli nấm truffle đen",
              "tl": "Parmesan, herbs, black truffle aioli"
            },
            "price": 16,
            "dietaryTags": [
              "vegetarian",
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "spicy-rigatoni-12",
            "name": {
              "en": "Spicy Rigatoni",
              "es": "Rigatoni Picante",
              "zh-CN": "香辣通心粉",
              "vi": "Mì Rigatoni Cay",
              "tl": "Spicy Rigatoni"
            },
            "description": {
              "en": "Calabrian chili, vodka sauce, parmesan",
              "es": "Chile de Calabria, salsa de vodka, parmesano",
              "zh-CN": "卡拉布里亚辣椒，伏特加酱，帕玛森干酪",
              "vi": "Ớt Calabria, sốt vodka, phô mai parmesan",
              "tl": "Calabrian chili, vodka sauce, parmesan"
            },
            "price": 32,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "roasted-cauliflower-13",
            "name": {
              "en": "Roasted Cauliflower",
              "es": "Coliflor Asada",
              "zh-CN": "烤花椰菜",
              "vi": "Súp Lơ Nướng",
              "tl": "Inihaw na Cauliflower"
            },
            "description": {
              "en": "Tahini, pomegranate, pine nuts",
              "es": "Tahini, granada, piñones",
              "zh-CN": "芝麻酱，石榴，松子",
              "vi": "Sốt tahini, hạt lựu, hạt thông",
              "tl": "Tahini, granada, pine nuts"
            },
            "price": 19,
            "dietaryTags": [
              "vegetarian",
              "vegan",
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "grilled-asparagus-14",
            "name": {
              "en": "Grilled Asparagus",
              "es": "Espárragos a la Parrilla",
              "zh-CN": "烤芦笋",
              "vi": "Măng Tây Nướng",
              "tl": "Inihaw na Asparagus"
            },
            "description": {
              "en": "Lemon, olive oil, sea salt",
              "es": "Limón, aceite de oliva, sal marina",
              "zh-CN": "柠檬，橄榄油，海盐",
              "vi": "Chanh, dầu ô liu, muối biển",
              "tl": "Lemon, olive oil, sea salt"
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
            "id": "mushroom-rice-15",
            "name": {
              "en": "Mushroom Rice",
              "es": "Arroz con Hongos",
              "zh-CN": "蘑菇饭",
              "vi": "Cơm Nấm",
              "tl": "Mushroom Rice"
            },
            "description": {
              "en": "Wild mushrooms, crispy shallots, scallions",
              "es": "Hongos silvestres, chalotes crujientes, cebollinos",
              "zh-CN": "野生蘑菇，香脆红葱头，小葱",
              "vi": "Nấm hoang dã, hành phi giòn, hành lá",
              "tl": "Wild mushrooms, malutong na shallots, scallions"
            },
            "price": 18,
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
    "id": "the-capital-grille-houston",
    "name": "The Capital Grille",
    "city": "Houston",
    "state": "TX",
    "neighborhood": "Galleria / Uptown",
    "zip": "77056",
    "address": "5365 Westheimer Rd",
    "phone": "(713) 623-4602",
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
    "sourceUrl": "https://www.thecapitalgrille.com/locations/tx/houston/houston/5365-westheimer-rd",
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
            "id": "prosciutto-wrapped-mozzarella-1",
            "name": {
              "en": "Prosciutto Wrapped Mozzarella",
              "es": "Mozzarella envuelta en jamón serrano",
              "zh-CN": "意式火腿卷马苏里拉奶酪",
              "vi": "Phô mai Mozzarella cuốn thịt xông khói Prosciutto",
              "tl": "Prosciutto na Binalot sa Mozzarella"
            },
            "description": {
              "en": "Vine-ripened tomatoes, 15-year aged balsamic.",
              "es": "Tomates madurados en vid, balsámico añejado de 15 años.",
              "zh-CN": "藤熟番茄，15年陈年黑醋。",
              "vi": "Cà chua chín cây, giấm balsamic ủ 15 năm.",
              "tl": "Mga kamatis na hinog sa puno, 15-taong gulang na balsamic."
            },
            "price": 20,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "stuffed-mushrooms-2",
            "name": {
              "en": "Stuffed Mushrooms",
              "es": "Champiñones rellenos",
              "zh-CN": "酿蘑菇",
              "vi": "Nấm nhồi",
              "tl": "Pinalamanan na Kabute"
            },
            "description": {
              "en": "With crab meat.",
              "es": "Con carne de cangrejo.",
              "zh-CN": "配蟹肉。",
              "vi": "Với thịt cua.",
              "tl": "May karne ng alimango."
            },
            "price": 23,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "pan-fried-calamari-3",
            "name": {
              "en": "Pan-Fried Calamari",
              "es": "Calamares fritos",
              "zh-CN": "香煎鱿鱼",
              "vi": "Mực chiên giòn",
              "tl": "Pinirito na Pusit"
            },
            "description": {
              "en": "With hot cherry peppers.",
              "es": "Con chiles picantes de cereza.",
              "zh-CN": "配辣樱桃椒。",
              "vi": "Với ớt anh đào cay.",
              "tl": "May maanghang na cherry peppers."
            },
            "price": 24,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "jumbo-lump-crab-cake-4",
            "name": {
              "en": "Jumbo Lump Crab Cake",
              "es": "Pastel de cangrejo jumbo",
              "zh-CN": "大块蟹饼",
              "vi": "Bánh cua cục lớn",
              "tl": "Malaking Crab Cake"
            },
            "description": {
              "en": "With citrus-mustard sauce.",
              "es": "Con salsa de cítricos y mostaza.",
              "zh-CN": "配柑橘芥末酱。",
              "vi": "Với sốt cam quýt-mù tạt.",
              "tl": "May sarsa na sitrus-mustasa."
            },
            "price": 26,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "grand-plateau-for-two-5",
            "name": {
              "en": "Grand Plateau (For Two)",
              "es": "Gran meseta (Para dos)",
              "zh-CN": "豪华海鲜拼盘（两人份）",
              "vi": "Khay hải sản lớn (Cho hai người)",
              "tl": "Grand Plateau (Para sa Dalawa)"
            },
            "description": {
              "en": "Maine lobster, jumbo lump crab, shrimp, and oysters.",
              "es": "Langosta de Maine, cangrejo jumbo, camarones y ostras.",
              "zh-CN": "缅因龙虾、大块蟹肉、鲜虾和生蚝。",
              "vi": "Tôm hùm Maine, cua cục lớn, tôm, và hàu.",
              "tl": "Maine lobster, malaking alimango, hipon, at talaba."
            },
            "price": 125,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "sliced-filet-mignon-with-mushrooms-6",
            "name": {
              "en": "Sliced Filet Mignon with Mushrooms",
              "es": "Filete Mignon en rodajas con champiñones",
              "zh-CN": "菲力牛排片配蘑菇",
              "vi": "Thịt thăn bò cắt lát với nấm",
              "tl": "Hiniwang Filet Mignon na may mga Kabute"
            },
            "description": {
              "en": "Dry-aged steak slices with wild mushrooms.",
              "es": "Rodajas de bistec curado en seco con champiñones silvestres.",
              "zh-CN": "干式熟成牛排片配野生蘑菇。",
              "vi": "Thịt bò khô với nấm dại.",
              "tl": "Dry-aged steak slices na may wild mushrooms."
            },
            "price": 26,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          }
        ]
      },
      {
        "id": "soups-salads-2",
        "name": {
          "en": "Soups & Salads",
          "es": "Sopas y Ensaladas",
          "zh-CN": "汤与沙拉",
          "vi": "Súp & Salad",
          "tl": "Mga Sabaw at Ensalada"
        },
        "items": [
          {
            "id": "classic-caesar-salad-1",
            "name": {
              "en": "Classic Caesar Salad",
              "es": "Ensalada César clásica",
              "zh-CN": "经典凯撒沙拉",
              "vi": "Salad Caesar cổ điển",
              "tl": "Klasikong Caesar Salad"
            },
            "description": {
              "en": "Crisp romaine, shaved parmesan, garlic croutons.",
              "es": "Lechuga romana crujiente, parmesano rallado, picatostes de ajo.",
              "zh-CN": "爽脆长叶莴苣，帕玛森干酪碎，大蒜面包丁。",
              "vi": "Xà lách romaine giòn, phô mai parmesan bào, bánh mì nướng tỏi.",
              "tl": "Malutong na romaine, gadgad na parmesan, garlic croutons."
            },
            "price": 16,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "field-greens-salad-2",
            "name": {
              "en": "Field Greens Salad",
              "es": "Ensalada de hojas verdes",
              "zh-CN": "田园蔬菜沙拉",
              "vi": "Salad rau xanh",
              "tl": "Ensalada ng mga Berdeng Dahon"
            },
            "description": {
              "en": "Cucumbers, tomatoes, house vinaigrette.",
              "es": "Pepinos, tomates, vinagreta de la casa.",
              "zh-CN": "黄瓜，番茄，秘制油醋汁。",
              "vi": "Dưa chuột, cà chua, sốt giấm nhà làm.",
              "tl": "Mga pipino, kamatis, house vinaigrette."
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
            "id": "bacon-and-blue-cheese-wedge-3",
            "name": {
              "en": "Bacon and Blue Cheese Wedge",
              "es": "Cuña de tocino y queso azul",
              "zh-CN": "培根蓝奶酪生菜块",
              "vi": "Rau xà lách wedges thịt xông khói và phô mai xanh",
              "tl": "Bacon at Blue Cheese Wedge"
            },
            "description": {
              "en": "Smoky bacon, tomatoes, creamy blue cheese dressing.",
              "es": "Tocino ahumado, tomates, aderezo cremoso de queso azul.",
              "zh-CN": "烟熏培根，番茄，奶油蓝奶酪酱。",
              "vi": "Thịt xông khói hun khói, cà chua, sốt phô mai xanh béo ngậy.",
              "tl": "Mausok na bacon, mga kamatis, creamy blue cheese dressing."
            },
            "price": 17,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "lobster-bisque-4",
            "name": {
              "en": "Lobster Bisque",
              "es": "Bisque de langosta",
              "zh-CN": "龙虾浓汤",
              "vi": "Súp kem tôm hùm",
              "tl": "Lobster Bisque"
            },
            "description": {
              "en": "Rich lobster broth with a touch of sherry.",
              "es": "Rico caldo de langosta con un toque de jerez.",
              "zh-CN": "浓郁龙虾高汤，带有一丝雪利酒香。",
              "vi": "Nước dùng tôm hùm đậm đà với một chút rượu sherry.",
              "tl": "Mayamang sabaw ng lobster na may kaunting sherry."
            },
            "price": 18,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          }
        ]
      },
      {
        "id": "steaks-chops-3",
        "name": {
          "en": "Steaks & Chops",
          "es": "Carnes y Chuletas",
          "zh-CN": "牛排与排类",
          "vi": "Bít tết & Sườn",
          "tl": "Mga Steak at Torta"
        },
        "items": [
          {
            "id": "dry-aged-bone-in-new-york-strip-1",
            "name": {
              "en": "Dry Aged Bone-In New York Strip",
              "es": "Nueva York con hueso envejecida en seco",
              "zh-CN": "干式熟成带骨纽约客牛排",
              "vi": "Thịt thăn ngoại có xương khô",
              "tl": "Dry Aged Bone-In New York Strip"
            },
            "description": {
              "en": "18 oz dry-aged for rich flavor.",
              "es": "18 oz añejado en seco para un sabor intenso.",
              "zh-CN": "18盎司干式熟成，风味浓郁。",
              "vi": "18 oz ủ khô cho hương vị đậm đà.",
              "tl": "18 oz dry-aged para sa masaganang lasa."
            },
            "price": 68,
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
              "vi": "Thịt thăn nội",
              "tl": "Filet Mignon"
            },
            "description": {
              "en": "10 oz center cut, incredibly tender.",
              "es": "Corte central de 10 oz, increíblemente tierno.",
              "zh-CN": "10盎司中心切片，极其鲜嫩。",
              "vi": "10 oz cắt ở giữa, cực kỳ mềm.",
              "tl": "10 oz center cut, napakalambot."
            },
            "price": 62,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "dry-aged-delmonico-3",
            "name": {
              "en": "Dry Aged Delmonico",
              "es": "Delmonico envejecido en seco",
              "zh-CN": "干式熟成德尔莫尼科牛排",
              "vi": "Bít tết Delmonico ủ khô",
              "tl": "Dry Aged Delmonico"
            },
            "description": {
              "en": "14 oz ribeye, exceptionally well-marbled.",
              "es": "Ribeye de 14 oz, excepcionalmente veteado.",
              "zh-CN": "14盎司肋眼，大理石纹理极佳。",
              "vi": "14 oz thăn lưng, vân mỡ cực kỳ tuyệt vời.",
              "tl": "14 oz ribeye, napakaganda ng pagka-marbled."
            },
            "price": 69,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "bone-in-ribeye-4",
            "name": {
              "en": "Bone-In Ribeye",
              "es": "Ribeye con hueso",
              "zh-CN": "带骨肋眼牛排",
              "vi": "Thăn lưng có xương",
              "tl": "Bone-In Ribeye"
            },
            "description": {
              "en": "22 oz deeply flavorful.",
              "es": "22 oz profundamente sabroso.",
              "zh-CN": "22盎司，风味醇厚。",
              "vi": "22 oz đậm đà hương vị.",
              "tl": "22 oz malinamnam."
            },
            "price": 75,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "porterhouse-for-two-5",
            "name": {
              "en": "Porterhouse for Two",
              "es": "Porterhouse para dos",
              "zh-CN": "双人红厚壳牛排",
              "vi": "Bít tết Porterhouse cho hai người",
              "tl": "Porterhouse para sa Dalawa"
            },
            "description": {
              "en": "40 oz dry-aged, sliced for sharing.",
              "es": "40 oz envejecido en seco, cortado para compartir.",
              "zh-CN": "40盎司干式熟成，分切共享。",
              "vi": "40 oz ủ khô, cắt lát để chia sẻ.",
              "tl": "40 oz dry-aged, hiniwa para ibahagi."
            },
            "price": 138,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "double-r-ranch-ribeye-6",
            "name": {
              "en": "Double R Ranch Ribeye",
              "es": "Ribeye Double R Ranch",
              "zh-CN": "Double R 牧场肋眼牛排",
              "vi": "Thăn lưng bò Double R Ranch",
              "tl": "Double R Ranch Ribeye"
            },
            "description": {
              "en": "16 oz grain-fed prime beef.",
              "es": "Res de primera criada con grano de 16 oz.",
              "zh-CN": "16盎司谷饲特级牛肉。",
              "vi": "16 oz thịt bò thượng hạng nuôi bằng ngũ cốc.",
              "tl": "16 oz grain-fed prime beef."
            },
            "price": 72,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          }
        ]
      },
      {
        "id": "seafood-specialties-4",
        "name": {
          "en": "Seafood & Specialties",
          "es": "Mariscos y Especialidades",
          "zh-CN": "海鲜与特色菜",
          "vi": "Hải sản & Món đặc biệt",
          "tl": "Mga Seafood at Espesyalidad"
        },
        "items": [
          {
            "id": "seared-chilean-sea-bass-1",
            "name": {
              "en": "Seared Chilean Sea Bass",
              "es": "Lubina chilena sellada",
              "zh-CN": "香煎智利海鲈鱼",
              "vi": "Cá mú Chile áp chảo",
              "tl": "Seared Chilean Sea Bass"
            },
            "description": {
              "en": "With mushroom broth and basil oil.",
              "es": "Con caldo de champiñones y aceite de albahaca.",
              "zh-CN": "配蘑菇高汤和罗勒油。",
              "vi": "Với nước dùng nấm và dầu húng quế.",
              "tl": "May sabaw ng kabute at langis ng basil."
            },
            "price": 58,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "pan-seared-salmon-2",
            "name": {
              "en": "Pan-Seared Salmon",
              "es": "Salmón sellado a la sartén",
              "zh-CN": "香煎三文鱼",
              "vi": "Cá hồi áp chảo",
              "tl": "Pan-Seared Salmon"
            },
            "description": {
              "en": "With citrus-peanut glaze.",
              "es": "Con glaseado de cítricos y cacahuete.",
              "zh-CN": "配柑橘花生酱汁。",
              "vi": "Với sốt cam quýt-đậu phộng.",
              "tl": "May sarsa na sitrus-mani."
            },
            "price": 49,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "north-atlantic-swordfish-3",
            "name": {
              "en": "North Atlantic Swordfish",
              "es": "Pez espada del Atlántico Norte",
              "zh-CN": "北大西洋剑鱼",
              "vi": "Cá kiếm Bắc Đại Tây Dương",
              "tl": "North Atlantic Swordfish"
            },
            "description": {
              "en": "With lemon-herb butter.",
              "es": "Con mantequilla de limón y hierbas.",
              "zh-CN": "配柠檬香草黄油。",
              "vi": "Với bơ chanh thảo mộc.",
              "tl": "May mantikilya na lemon-herb."
            },
            "price": 52,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "lobster-tail-4",
            "name": {
              "en": "Lobster Tail",
              "es": "Cola de langosta",
              "zh-CN": "龙虾尾",
              "vi": "Đuôi tôm hùm",
              "tl": "Lobster Tail"
            },
            "description": {
              "en": "Single cold-water tail, broiled.",
              "es": "Cola única de agua fría, asada.",
              "zh-CN": "单只冷水龙虾尾，烤制。",
              "vi": "Một đuôi tôm hùm nước lạnh đơn, nướng.",
              "tl": "Isang malamig na tubig na lobster tail, inihaw."
            },
            "price": 45,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          }
        ]
      },
      {
        "id": "accompaniments-5",
        "name": {
          "en": "Accompaniments",
          "es": "Acompañamientos",
          "zh-CN": "配菜",
          "vi": "Món ăn kèm",
          "tl": "Mga Palamuti"
        },
        "items": [
          {
            "id": "sam-s-potatoes-1",
            "name": {
              "en": "Sam's Potatoes",
              "es": "Papas de Sam",
              "zh-CN": "萨姆土豆",
              "vi": "Khoai tây kiểu Sam",
              "tl": "Mga Patatas ni Sam"
            },
            "description": {
              "en": "Scalloped potatoes with onions and bacon.",
              "es": "Papas gratinadas con cebolla y tocino.",
              "zh-CN": "烤土豆片配洋葱和培根。",
              "vi": "Khoai tây đút lò với hành tây và thịt xông khói.",
              "tl": "Scalloped potatoes na may mga sibuyas at bacon."
            },
            "price": 16,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "truffled-mac-n-cheese-2",
            "name": {
              "en": "Truffled Mac 'n' Cheese",
              "es": "Macarrones con queso y trufa",
              "zh-CN": "松露通心粉配奶酪",
              "vi": "Mì ống phô mai nấm truffle",
              "tl": "Truffled Mac 'n' Cheese"
            },
            "description": {
              "en": "Cavatappi pasta, a blend of cheeses, truffle essence.",
              "es": "Pasta cavatappi, mezcla de quesos, esencia de trufa.",
              "zh-CN": "螺丝通心粉，混合奶酪，黑松露精华。",
              "vi": "Mì ống cavatappi, hỗn hợp phô mai, hương vị truffle.",
              "tl": "Cavatappi pasta, halo-halong keso, truffle essence."
            },
            "price": 18,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "jumbo-asparagus-3",
            "name": {
              "en": "Jumbo Asparagus",
              "es": "Espárragos jumbo",
              "zh-CN": "大芦笋",
              "vi": "Măng tây lớn",
              "tl": "Jumbo Asparagus"
            },
            "description": {
              "en": "Steamed with hollandaise sauce.",
              "es": "Al vapor con salsa holandesa.",
              "zh-CN": "清蒸配荷兰酱。",
              "vi": "Hấp với sốt hollandaise.",
              "tl": "Pinasingawan na may hollandaise sauce."
            },
            "price": 16,
            "dietaryTags": [
              "vegetarian",
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "saut-ed-wild-mushrooms-4",
            "name": {
              "en": "Sautéed Wild Mushrooms",
              "es": "Champiñones silvestres salteados",
              "zh-CN": "炒野生蘑菇",
              "vi": "Nấm dại xào",
              "tl": "Sautéed Wild Mushrooms"
            },
            "description": {
              "en": "With garlic and herbs.",
              "es": "Con ajo y hierbas.",
              "zh-CN": "配大蒜和香草。",
              "vi": "Với tỏi và thảo mộc.",
              "tl": "May bawang at mga herbs."
            },
            "price": 17,
            "dietaryTags": [
              "vegetarian",
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "creamed-spinach-5",
            "name": {
              "en": "Creamed Spinach",
              "es": "Espinacas a la crema",
              "zh-CN": "奶油菠菜",
              "vi": "Rau chân vịt sốt kem",
              "tl": "Creamed Spinach"
            },
            "description": {
              "en": "Rich cream sauce, parmesan.",
              "es": "Salsa de crema rica, parmesano.",
              "zh-CN": "浓郁奶油酱，帕玛森干酪。",
              "vi": "Sốt kem đậm đà, phô mai parmesan.",
              "tl": "Mayamang cream sauce, parmesan."
            },
            "price": 15,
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
    "id": "fig-olive-houston",
    "name": "Fig & Olive",
    "city": "Houston",
    "state": "TX",
    "neighborhood": "Galleria / Uptown",
    "zip": "77056",
    "address": "5115 Westheimer Rd",
    "phone": "(713) 366-3195",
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
    "sourceUrl": "https://figandolive.com/",
    "isPlaceholder": false,
    "categories": [
      {
        "id": "crostini-1",
        "name": {
          "en": "Crostini",
          "es": "Crostini",
          "zh-CN": "烤面包片",
          "vi": "Bánh mì nướng",
          "tl": "Crostini"
        },
        "items": [
          {
            "id": "burrata-1",
            "name": {
              "en": "Burrata",
              "es": "Burrata",
              "zh-CN": "布拉塔奶酪",
              "vi": "Phô mai Burrata",
              "tl": "Burrata"
            },
            "description": {
              "en": "Blistered tomato, pesto, balsamic glaze on grilled ciabatta.",
              "es": "Tomate cherry, pesto, glaseado balsámico sobre chapata a la parrilla.",
              "zh-CN": "烤番茄，青酱，香脂醋釉，配烤恰巴达面包。",
              "vi": "Cà chua nướng, sốt pesto, giấm balsamic trên bánh mì ciabatta nướng.",
              "tl": "Inihaw na kamatis, pesto, balsamic glaze sa inihaw na ciabatta."
            },
            "price": 28,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "manchego-2",
            "name": {
              "en": "Manchego",
              "es": "Manchego",
              "zh-CN": "曼切戈奶酪",
              "vi": "Phô mai Manchego",
              "tl": "Manchego"
            },
            "description": {
              "en": "Fig jam, Marcona almond, honey.",
              "es": "Mermelada de higo, almendra Marcona, miel.",
              "zh-CN": "无花果酱，马尔科纳杏仁，蜂蜜。",
              "vi": "Mứt sung, hạnh nhân Marcona, mật ong.",
              "tl": "Jam ng igos, almendras ng Marcona, honey."
            },
            "price": 26,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "smoked-salmon-3",
            "name": {
              "en": "Smoked Salmon",
              "es": "Salmón Ahumado",
              "zh-CN": "熏三文鱼",
              "vi": "Cá hồi xông khói",
              "tl": "Smoked Salmon"
            },
            "description": {
              "en": "Crème fraîche, capers, dill, pink peppercorn.",
              "es": "Crème fraîche, alcaparras, eneldo, pimienta rosa.",
              "zh-CN": "法式酸奶油，酸豆，莳萝，粉红胡椒。",
              "vi": "Kem chua crème fraîche, nụ bạch hoa, thì lá, tiêu hồng.",
              "tl": "Crème fraîche, capers, dill, pink peppercorn."
            },
            "price": 28,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "prosciutto-4",
            "name": {
              "en": "Prosciutto",
              "es": "Jamón Serrano",
              "zh-CN": "意式生火腿",
              "vi": "Thịt nguội Prosciutto",
              "tl": "Prosciutto"
            },
            "description": {
              "en": "Ricotta, fig, walnut, honey.",
              "es": "Ricotta, higo, nuez, miel.",
              "zh-CN": "里科塔奶酪，无花果，核桃，蜂蜜。",
              "vi": "Phô mai ricotta, quả sung, óc chó, mật ong.",
              "tl": "Ricotta, igos, walnut, honey."
            },
            "price": 28,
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
            "id": "truffle-mushroom-flatbread-1",
            "name": {
              "en": "Truffle & Mushroom Flatbread",
              "es": "Pan Plano de Trufa y Champiñones",
              "zh-CN": "松露蘑菇薄饼",
              "vi": "Bánh dẹt nấm và nấm cục",
              "tl": "Truffle & Mushroom Flatbread"
            },
            "description": {
              "en": "Fontina, Taleggio, wild mushroom, crispy rosemary, truffle oil.",
              "es": "Fontina, Taleggio, setas silvestres, romero crujiente, aceite de trufa.",
              "zh-CN": "丰蒂纳奶酪，塔莱焦奶酪，野生蘑菇，脆迷迭香，松露油。",
              "vi": "Phô mai Fontina, Taleggio, nấm dại, hương thảo giòn, dầu nấm cục.",
              "tl": "Fontina, Taleggio, ligaw na kabute, malutong na rosemary, truffle oil."
            },
            "price": 26,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "octopus-a-la-plancha-2",
            "name": {
              "en": "Octopus a la Plancha",
              "es": "Pulpo a la Plancha",
              "zh-CN": "铁板章鱼",
              "vi": "Bạch tuộc áp chảo",
              "tl": "Octopus a la Plancha"
            },
            "description": {
              "en": "Smoked paprika, chorizo, fingerling potato, romesco.",
              "es": "Pimentón ahumado, chorizo, patata cambray, romesco.",
              "zh-CN": "烟熏红椒粉，西班牙香肠，指形小马铃薯，罗梅斯科酱。",
              "vi": "Ớt bột xông khói, xúc xích chorizo, khoai tây ngón tay, sốt romesco.",
              "tl": "Smoked paprika, chorizo, fingerling potato, romesco."
            },
            "price": 29,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "yellowfin-tuna-crudo-3",
            "name": {
              "en": "Yellowfin Tuna Crudo",
              "es": "Crudo de Atún Aleta Amarilla",
              "zh-CN": "黄鳍金枪鱼刺身",
              "vi": "Cá ngừ vây vàng sống",
              "tl": "Yellowfin Tuna Crudo"
            },
            "description": {
              "en": "Avocado, caper berry, pickled shallot, lemon oil.",
              "es": "Aguacate, alcaparrón, chalota en escabeche, aceite de limón.",
              "zh-CN": "牛油果，酸豆果，腌小红葱，柠檬油。",
              "vi": "Bơ, nụ bạch hoa ngâm, hành tím ngâm chua, dầu chanh.",
              "tl": "Avocado, caper berry, pickled shallot, lemon oil."
            },
            "price": 28,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "burrata-di-bufala-4",
            "name": {
              "en": "Burrata di Bufala",
              "es": "Burrata de Búfala",
              "zh-CN": "水牛布拉塔奶酪",
              "vi": "Phô mai Burrata trâu",
              "tl": "Burrata di Bufala"
            },
            "description": {
              "en": "Roasted red pepper, heirloom tomato, basil oil, grilled sourdough.",
              "es": "Pimiento rojo asado, tomate heirloom, aceite de albahaca, masa madre a la parrilla.",
              "zh-CN": "烤红椒，传家宝番茄，罗勒油，烤酸面包。",
              "vi": "Ớt đỏ nướng, cà chua di sản, dầu húng quế, bánh mì chua nướng.",
              "tl": "Inihaw na pulang sili, heirloom tomato, basil oil, inihaw na sourdough."
            },
            "price": 27,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "jumbo-lump-crab-cake-5",
            "name": {
              "en": "Jumbo Lump Crab Cake",
              "es": "Pastel de Cangrejo",
              "zh-CN": "特大蟹饼",
              "vi": "Bánh cua jumbo",
              "tl": "Jumbo Lump Crab Cake"
            },
            "description": {
              "en": "Meyer lemon emulsion, fennel salad, frisée.",
              "es": "Emulsión de limón Meyer, ensalada de hinojo, frisée.",
              "zh-CN": "迈耶柠檬乳化汁，茴香沙拉，苦苣。",
              "vi": "Sốt chanh Meyer, salad thì là tây, rau diếp xoăn.",
              "tl": "Meyer lemon emulsion, fennel salad, frisée."
            },
            "price": 31,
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
          "vi": "Salad",
          "tl": "Mga Salad"
        },
        "items": [
          {
            "id": "fig-olive-salad-1",
            "name": {
              "en": "Fig & Olive Salad",
              "es": "Ensalada Fig & Olive",
              "zh-CN": "无花果橄榄沙拉",
              "vi": "Salad Fig & Olive",
              "tl": "Fig & Olive Salad"
            },
            "description": {
              "en": "Mission fig, gorgonzola dolce, apple, walnut, arugula, shallot dressing.",
              "es": "Higo Mission, gorgonzola dolce, manzana, nuez, rúcula, aderezo de chalota.",
              "zh-CN": "米讯无花果，戈贡佐拉多尔切奶酪，苹果，核桃，芝麻菜，红葱头酱汁。",
              "vi": "Quả sung Mission, phô mai gorgonzola dolce, táo, óc chó, rau arugula, sốt hành tím.",
              "tl": "Mission fig, gorgonzola dolce, mansanas, walnut, arugula, shallot dressing."
            },
            "price": 24,
            "dietaryTags": [
              "vegetarian",
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "classic-caesar-salad-2",
            "name": {
              "en": "Classic Caesar Salad",
              "es": "Ensalada César Clásica",
              "zh-CN": "经典凯撒沙拉",
              "vi": "Salad Caesar cổ điển",
              "tl": "Classic Caesar Salad"
            },
            "description": {
              "en": "Romaine, garlic crouton, parmesan, creamy caesar dressing.",
              "es": "Lechuga romana, picatostes de ajo, parmesano, aderezo césar cremoso.",
              "zh-CN": "罗马生菜，大蒜面包丁，帕玛森奶酪，奶油凯撒酱。",
              "vi": "Rau xà lách romaine, bánh mì nướng tỏi, phô mai parmesan, sốt caesar kem.",
              "tl": "Romaine, garlic crouton, parmesan, creamy caesar dressing."
            },
            "price": 22,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "kale-quinoa-salad-3",
            "name": {
              "en": "Kale & Quinoa Salad",
              "es": "Ensalada de Col Rizada y Quinua",
              "zh-CN": "羽衣甘蓝藜麦沙拉",
              "vi": "Salad cải xoăn và diêm mạch",
              "tl": "Kale & Quinoa Salad"
            },
            "description": {
              "en": "Butternut squash, cranberry, pumpkin seed, lemon dressing.",
              "es": "Calabaza butternut, arándano rojo, semilla de calabaza, aderezo de limón.",
              "zh-CN": "冬南瓜，蔓越莓，南瓜子，柠檬酱汁。",
              "vi": "Bí hồ lô, nam việt quất, hạt bí ngô, sốt chanh.",
              "tl": "Butternut squash, cranberry, pumpkin seed, lemon dressing."
            },
            "price": 23,
            "dietaryTags": [
              "vegetarian",
              "gluten-free",
              "vegan"
            ],
            "imageUrl": null,
            "imageAlt": null
          }
        ]
      },
      {
        "id": "entr-es-4",
        "name": {
          "en": "Entrées",
          "es": "Platos Principales",
          "zh-CN": "主菜",
          "vi": "Món chính",
          "tl": "Pangunahing Pinggan"
        },
        "items": [
          {
            "id": "rigatoni-1",
            "name": {
              "en": "Rigatoni",
              "es": "Rigatoni",
              "zh-CN": "粗通心粉",
              "vi": "Mì ống Rigatoni",
              "tl": "Rigatoni"
            },
            "description": {
              "en": "Housemade ragu, veal, pork, beef, parmesan, rosemary.",
              "es": "Ragu casero, ternera, cerdo, res, parmesano, romero.",
              "zh-CN": "自制肉酱，小牛肉，猪肉，牛肉，帕玛森奶酪，迷迭香。",
              "vi": "Sốt thịt băm tự làm, thịt bê, thịt heo, thịt bò, phô mai parmesan, hương thảo.",
              "tl": "Housemade ragu, veal, pork, beef, parmesan, rosemary."
            },
            "price": 32,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "chilean-sea-bass-2",
            "name": {
              "en": "Chilean Sea Bass",
              "es": "Lubina Chilena",
              "zh-CN": "智利海鲈鱼",
              "vi": "Cá vược Chilê",
              "tl": "Chilean Sea Bass"
            },
            "description": {
              "en": "Sunchoke purée, baby leek, crispy sunchoke, bouillabaisse broth.",
              "es": "Puré de tupinambo, puerro tierno, tupinambo crujiente, caldo bullabesa.",
              "zh-CN": "洋姜泥，嫩大葱，香脆洋姜，马赛鱼汤。",
              "vi": "Khoai tây củ lùn nghiền, tỏi tây non, củ lùn giòn, nước dùng bouillabaisse.",
              "tl": "Sunchoke purée, baby leek, crispy sunchoke, bouillabaisse broth."
            },
            "price": 52,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "pidapallooza-rosemary-lamb-chops-3",
            "name": {
              "en": "Pidapallooza Rosemary Lamb Chops",
              "es": "Chuletas de Cordero al Romero",
              "zh-CN": "迷迭香羊排",
              "vi": "Sườn cừu hương thảo",
              "tl": "Rosemary Lamb Chops"
            },
            "description": {
              "en": "Polenta, cipollini onion, olive tapenade, lamb jus.",
              "es": "Polenta, cebolla cipollini, tapenade de aceitunas, jugo de cordero.",
              "zh-CN": "玉米糊，小洋葱，橄榄酱，羊肉原汁。",
              "vi": "Bột ngô polenta, hành cipollini, sốt ô liu, nước cốt cừu.",
              "tl": "Polenta, cipollini onion, olive tapenade, lamb jus."
            },
            "price": 54,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "free-range-chicken-4",
            "name": {
              "en": "Free-Range Chicken",
              "es": "Pollo de Corral",
              "zh-CN": "走地鸡",
              "vi": "Gà thả vườn",
              "tl": "Free-Range Chicken"
            },
            "description": {
              "en": "Herbes de Provence, fingerling potato, garlic confit, natural jus.",
              "es": "Hierbas de Provenza, patata cambray, confit de ajo, jugo natural.",
              "zh-CN": "普罗旺斯香草，指形小马铃薯，油封大蒜，天然肉汁。",
              "vi": "Thảo mộc Provence, khoai tây ngón tay, tỏi confit, nước cốt tự nhiên.",
              "tl": "Herbes de Provence, fingerling potato, garlic confit, natural jus."
            },
            "price": 38,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "pan-seared-salmon-5",
            "name": {
              "en": "Pan-Seared Salmon",
              "es": "Salmón a la Plancha",
              "zh-CN": "煎三文鱼",
              "vi": "Cá hồi áp chảo",
              "tl": "Pan-Seared Salmon"
            },
            "description": {
              "en": "Farro, butternut squash, swiss chard, pomegranate emulsion.",
              "es": "Farro, calabaza butternut, acelga suiza, emulsión de granada.",
              "zh-CN": "法罗小麦，冬南瓜，瑞士甜菜，石榴乳化汁。",
              "vi": "Lúa mì farro, bí hồ lô, cải Thụy Sĩ, sốt lựu.",
              "tl": "Farro, butternut squash, swiss chard, pomegranate emulsion."
            },
            "price": 39,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "prime-strip-steak-6",
            "name": {
              "en": "Prime Strip Steak",
              "es": "Bife de Chorizo Prime",
              "zh-CN": "特级西冷牛排",
              "vi": "Bít tết thăn lưng thượng hạng",
              "tl": "Prime Strip Steak"
            },
            "description": {
              "en": "Truffle herb butter, crispy potato wedges, watercress.",
              "es": "Mantequilla de hierbas y trufa, cuñas de patata crujientes, berro.",
              "zh-CN": "松露香草黄油，香脆土豆块，西洋菜。",
              "vi": "Bơ thảo mộc nấm cục, khoai tây múi cau giòn, cải xoong.",
              "tl": "Truffle herb butter, malutong na potato wedges, watercress."
            },
            "price": 58,
            "dietaryTags": [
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
            "id": "warm-chocolate-cake-1",
            "name": {
              "en": "Warm Chocolate Cake",
              "es": "Pastel de Chocolate Tibio",
              "zh-CN": "温巧克力蛋糕",
              "vi": "Bánh sô cô la ấm",
              "tl": "Warm Chocolate Cake"
            },
            "description": {
              "en": "Molten center, olive oil gelato, pistachio.",
              "es": "Centro fundido, helado de aceite de oliva, pistacho.",
              "zh-CN": "熔岩流心，橄榄油冰淇淋，开心果。",
              "vi": "Nhân tan chảy, kem dầu ô liu, hạt dẻ cười.",
              "tl": "Molten center, olive oil gelato, pistachio."
            },
            "price": 16,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "olive-oil-cake-2",
            "name": {
              "en": "Olive Oil Cake",
              "es": "Pastel de Aceite de Oliva",
              "zh-CN": "橄榄油蛋糕",
              "vi": "Bánh dầu ô liu",
              "tl": "Olive Oil Cake"
            },
            "description": {
              "en": "Citrus marmalade, mascarpone mousse, candied orange.",
              "es": "Mermelada de cítricos, mousse de mascarpone, naranja confitada.",
              "zh-CN": "柑橘果酱，马斯卡彭慕斯，糖渍橙皮。",
              "vi": "Mứt cam chanh, mousse mascarpone, cam kẹo.",
              "tl": "Citrus marmalade, mascarpone mousse, candied orange."
            },
            "price": 15,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "seasonal-sorbet-trio-3",
            "name": {
              "en": "Seasonal Sorbet Trio",
              "es": "Trío de Sorbetes de Temporada",
              "zh-CN": "季节雪芭三重奏",
              "vi": "Bộ ba kem trái cây theo mùa",
              "tl": "Seasonal Sorbet Trio"
            },
            "description": {
              "en": "Chef's selection of seasonal fruit sorbets with fresh berries.",
              "es": "Selección de sorbetes de fruta de temporada del chef con bayas frescas.",
              "zh-CN": "主厨精选时令水果雪芭配新鲜浆果。",
              "vi": "Kem trái cây theo mùa lựa chọn của đầu bếp kèm quả mọng tươi.",
              "tl": "Piling sorbet ng chef na may mga sariwang berries."
            },
            "price": 14,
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
    "id": "white-elephant-houston",
    "name": "White Elephant",
    "city": "Houston",
    "state": "TX",
    "neighborhood": "Galleria / Uptown",
    "zip": "77056",
    "address": "5015 Westheimer Rd",
    "phone": "(713) 622-9998",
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
        "close": "21:30"
      }
    },
    "lastVerified": "2027-01-01",
    "sourceUrl": "https://www.whiteelephanthouston.com",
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
            "id": "chicken-satay-1",
            "name": {
              "en": "Chicken Satay",
              "es": "Satay de Pollo",
              "zh-CN": "鸡肉沙爹",
              "vi": "Gà Satay",
              "tl": "Chicken Satay"
            },
            "description": {
              "en": "Grilled marinated chicken skewers served with peanut sauce and cucumber relish.",
              "es": "Brochetas de pollo marinadas y asadas servidas con salsa de cacahuate y aderezo de pepino.",
              "zh-CN": "烤腌鸡肉串，配花生酱和黄瓜沙拉。",
              "vi": "Xiên gà ướp nướng ăn kèm sốt đậu phộng và dưa leo ngâm.",
              "tl": "Inihaw na marinadong chicken skewers na inihain na may peanut sauce at cucumber relish."
            },
            "price": 10.95,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "crispy-spring-rolls-2",
            "name": {
              "en": "Crispy Spring Rolls",
              "es": "Rollitos Primavera Crujientes",
              "zh-CN": "香酥春卷",
              "vi": "Chả Giò Giòn",
              "tl": "Crispy Spring Rolls"
            },
            "description": {
              "en": "Golden fried rolls stuffed with mixed vegetables and glass noodles, served with sweet chili sauce.",
              "es": "Rollitos fritos dorados rellenos de verduras mixtas y fideos de celofán, servidos con salsa dulce de chile.",
              "zh-CN": "金黄炸春卷，填满混合蔬菜和粉丝，配甜辣酱。",
              "vi": "Chả giò chiên giòn nhân rau củ thập cẩm và miến, ăn kèm sốt ớt ngọt.",
              "tl": "Gintong pritong rolls na pinalamanan ng halong gulay at glass noodles, inihain na may sweet chili sauce."
            },
            "price": 8.95,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "thai-dumplings-3",
            "name": {
              "en": "Thai Dumplings",
              "es": "Empanadas Tailandesas",
              "zh-CN": "泰式蒸饺",
              "vi": "Há Cảo Thái",
              "tl": "Thai Dumplings"
            },
            "description": {
              "en": "Steamed dumplings filled with minced pork and shrimp, served with sweet soy sauce.",
              "es": "Empanadas al vapor rellenas de cerdo picado y camarón, servidas con salsa de soya dulce.",
              "zh-CN": "蒸饺填满猪肉碎和虾，配甜酱油。",
              "vi": "Há cảo hấp nhân thịt heo băm và tôm, ăn kèm nước tương ngọt.",
              "tl": "Steamed dumplings na puno ng giniling na baboy at hipon, inihain na may sweet soy sauce."
            },
            "price": 9.95,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "curry-puffs-4",
            "name": {
              "en": "Curry Puffs",
              "es": "Empanadas de Curry",
              "zh-CN": "咖喱角",
              "vi": "Bánh Xếp Cà Ri",
              "tl": "Curry Puffs"
            },
            "description": {
              "en": "Puff pastry stuffed with chicken, potatoes, and onions spiced with yellow curry.",
              "es": "Hojaldre relleno de pollo, papas y cebollas condimentado con curry amarillo.",
              "zh-CN": "酥皮包着鸡肉、土豆和洋葱，用黄咖喱调味。",
              "vi": "Bánh phồng nướng nhân thịt gà, khoai tây và hành tây tẩm gia vị cà ri vàng.",
              "tl": "Puff pastry na pinalamanan ng manok, patatas, at sibuyas na may lasang yellow curry."
            },
            "price": 9.95,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "golden-calamari-5",
            "name": {
              "en": "Golden Calamari",
              "es": "Calamares Dorados",
              "zh-CN": "黄金鱿鱼",
              "vi": "Mực Chiên Giòn",
              "tl": "Golden Calamari"
            },
            "description": {
              "en": "Lightly battered and fried squid rings served with sweet and sour chili sauce.",
              "es": "Aros de calamar ligeramente rebozados y fritos servidos con salsa de chile agridulce.",
              "zh-CN": "轻裹面糊炸鱿鱼圈，配酸甜辣酱。",
              "vi": "Mực khoanh tẩm bột nhẹ chiên giòn ăn kèm sốt ớt chua ngọt.",
              "tl": "Banayad na binaril at piniritong pusit rings na inihain na may sweet and sour chili sauce."
            },
            "price": 12.95,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          }
        ]
      },
      {
        "id": "soups-2",
        "name": {
          "en": "Soups",
          "es": "Sopas",
          "zh-CN": "汤类",
          "vi": "Súp",
          "tl": "Mga Sabaw"
        },
        "items": [
          {
            "id": "tom-kha-kai-1",
            "name": {
              "en": "Tom Kha Kai",
              "es": "Tom Kha Kai",
              "zh-CN": "椰汁鸡汤",
              "vi": "Súp Tom Kha Gà",
              "tl": "Tom Kha Kai"
            },
            "description": {
              "en": "Coconut milk soup with chicken, galangal, lemongrass, mushrooms, and kaffir lime leaves.",
              "es": "Sopa de leche de coco con pollo, galanga, limoncillo, champiñones y hojas de lima kaffir.",
              "zh-CN": "椰奶鸡肉汤，加高良姜、香茅、蘑菇和青柠叶。",
              "vi": "Súp nước cốt dừa với thịt gà, riềng, sả, nấm và lá chanh kaffir.",
              "tl": "Coconut milk soup na may manok, galangal, lemongrass, mushroom, at kaffir lime leaves."
            },
            "price": 7.95,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "tom-yum-goong-2",
            "name": {
              "en": "Tom Yum Goong",
              "es": "Tom Yum Goong",
              "zh-CN": "冬阴功汤（虾）",
              "vi": "Súp Tom Yum Tôm",
              "tl": "Tom Yum Goong"
            },
            "description": {
              "en": "Hot and sour soup with shrimp, lemongrass, galangal, mushrooms, and Thai chili paste.",
              "es": "Sopa picante y ácida con camarones, limoncillo, galanga, champiñones y pasta de chile tailandés.",
              "zh-CN": "酸辣汤加虾、香茅、高良姜、蘑菇和泰式辣椒酱。",
              "vi": "Súp chua cay với tôm, sả, riềng, nấm và sốt ớt Thái.",
              "tl": "Maanghang at maasim na sabaw na may hipon, lemongrass, galangal, mushroom, at Thai chili paste."
            },
            "price": 8.95,
            "dietaryTags": [
              "gluten-free"
            ],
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
          "vi": "Món Gỏi",
          "tl": "Mga Salad"
        },
        "items": [
          {
            "id": "papaya-salad-som-tum-1",
            "name": {
              "en": "Papaya Salad (Som Tum)",
              "es": "Ensalada de Papaya (Som Tum)",
              "zh-CN": "青木瓜沙拉 (Som Tum)",
              "vi": "Gỏi Đu Đủ (Som Tum)",
              "tl": "Papaya Salad (Som Tum)"
            },
            "description": {
              "en": "Shredded green papaya with tomatoes, green beans, peanuts, and spicy lime dressing.",
              "es": "Papaya verde rallada con tomates, judías verdes, cacahuates y aderezo picante de lima.",
              "zh-CN": "青木瓜丝配西红柿、四季豆、花生和辣青柠酱汁。",
              "vi": "Đu đủ xanh bào sợi với cà chua, đậu đũa, đậu phộng và sốt chanh ớt.",
              "tl": "Ginadgad na berdeng papaya na may kamatis, green beans, mani, at maanghang na lime dressing."
            },
            "price": 11.95,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "beef-salad-yum-nua-2",
            "name": {
              "en": "Beef Salad (Yum Nua)",
              "es": "Ensalada de Res (Yum Nua)",
              "zh-CN": "泰式牛肉沙拉 (Yum Nua)",
              "vi": "Gỏi Bò (Yum Nua)",
              "tl": "Beef Salad (Yum Nua)"
            },
            "description": {
              "en": "Grilled sliced beef tossed with cucumbers, onions, tomatoes, chili, and lime juice.",
              "es": "Carne de res asada en rodajas mezclada con pepinos, cebollas, tomates, chile y jugo de lima.",
              "zh-CN": "烤牛肉片拌黄瓜、洋葱、西红柿、辣椒和青柠汁。",
              "vi": "Thịt bò thái lát nướng trộn với dưa leo, hành tây, cà chua, ớt và nước cốt chanh.",
              "tl": "Inihaw na hiniwang baka na hinaluan ng pipino, sibuyas, kamatis, sili, at juice ng dayap."
            },
            "price": 14.95,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          }
        ]
      },
      {
        "id": "curries-4",
        "name": {
          "en": "Curries",
          "es": "Curries",
          "zh-CN": "咖喱类",
          "vi": "Cà Ri",
          "tl": "Mga Curry"
        },
        "items": [
          {
            "id": "green-curry-1",
            "name": {
              "en": "Green Curry",
              "es": "Curry Verde",
              "zh-CN": "绿咖喱",
              "vi": "Cà Ri Xanh",
              "tl": "Green Curry"
            },
            "description": {
              "en": "Green curry paste in coconut milk with bamboo shoots, bell peppers, Thai basil, and your choice of protein.",
              "es": "Pasta de curry verde en leche de coco con brotes de bambú, pimientos, albahaca tailandesa y tu elección de proteína.",
              "zh-CN": "绿咖喱酱加椰奶、竹笋、甜椒、泰国罗勒和您选择的蛋白质。",
              "vi": "Sốt cà ri xanh trong nước cốt dừa với măng, ớt chuông, húng quế Thái và loại đạm tùy chọn.",
              "tl": "Green curry paste sa coconut milk na may bamboo shoots, bell peppers, Thai basil, at iyong piniling protina."
            },
            "price": 15.95,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "red-curry-2",
            "name": {
              "en": "Red Curry",
              "es": "Curry Rojo",
              "zh-CN": "红咖喱",
              "vi": "Cà Ri Đỏ",
              "tl": "Red Curry"
            },
            "description": {
              "en": "Red curry paste in coconut milk with bamboo shoots, bell peppers, Thai basil, and your choice of protein.",
              "es": "Pasta de curry rojo en leche de coco con brotes de bambú, pimientos, albahaca tailandesa y tu elección de proteína.",
              "zh-CN": "红咖喱酱加椰奶、竹笋、甜椒、泰国罗勒和您选择的蛋白质。",
              "vi": "Sốt cà ri đỏ trong nước cốt dừa với măng, ớt chuông, húng quế Thái và loại đạm tùy chọn.",
              "tl": "Red curry paste sa coconut milk na may bamboo shoots, bell peppers, Thai basil, at iyong piniling protina."
            },
            "price": 15.95,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "massaman-curry-3",
            "name": {
              "en": "Massaman Curry",
              "es": "Curry Massaman",
              "zh-CN": "马沙文咖喱",
              "vi": "Cà Ri Massaman",
              "tl": "Massaman Curry"
            },
            "description": {
              "en": "Rich mild curry with potatoes, onions, peanuts, and tender chunks of beef.",
              "es": "Curry suave y rico con papas, cebollas, cacahuates y tiernos trozos de res.",
              "zh-CN": "浓郁温和的咖喱，加土豆、洋葱、花生和嫩牛肉块。",
              "vi": "Cà ri đậm đà vừa phải với khoai tây, hành tây, đậu phộng và thịt bò mềm.",
              "tl": "Mayaman at banayad na curry na may patatas, sibuyas, mani, at malambot na piraso ng baka."
            },
            "price": 16.95,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "panang-curry-4",
            "name": {
              "en": "Panang Curry",
              "es": "Curry Panang",
              "zh-CN": "帕能咖喱",
              "vi": "Cà Ri Panang",
              "tl": "Panang Curry"
            },
            "description": {
              "en": "Thick and aromatic sweet curry with bell peppers and kaffir lime leaves.",
              "es": "Curry dulce, espeso y aromático con pimientos y hojas de lima kaffir.",
              "zh-CN": "浓郁芳香的甜咖喱，加甜椒和青柠叶。",
              "vi": "Cà ri ngọt sệt và thơm với ớt chuông và lá chanh kaffir.",
              "tl": "Makapal at mabangong matamis na curry na may bell peppers at kaffir lime leaves."
            },
            "price": 15.95,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          }
        ]
      },
      {
        "id": "noodles-rice-5",
        "name": {
          "en": "Noodles & Rice",
          "es": "Fideos y Arroz",
          "zh-CN": "面条与米饭",
          "vi": "Mì & Cơm",
          "tl": "Mga Pansit at Kanin"
        },
        "items": [
          {
            "id": "pad-thai-1",
            "name": {
              "en": "Pad Thai",
              "es": "Pad Thai",
              "zh-CN": "泰式炒河粉",
              "vi": "Pad Thai",
              "tl": "Pad Thai"
            },
            "description": {
              "en": "Classic stir-fried thin rice noodles with eggs, bean sprouts, green onions, and crushed peanuts.",
              "es": "Clásicos fideos de arroz finos salteados con huevos, brotes de soya, cebollas verdes y cacahuates machacados.",
              "zh-CN": "经典炒细河粉，加鸡蛋、豆芽、青葱和碎花生。",
              "vi": "Mì gạo xào truyền thống với trứng, giá đỗ, hành lá và đậu phộng giã nhỏ.",
              "tl": "Klasikong pritong manipis na rice noodles na may itlog, tauge, berdeng sibuyas, at durog na mani."
            },
            "price": 14.95,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "pad-see-ew-2",
            "name": {
              "en": "Pad See Ew",
              "es": "Pad See Ew",
              "zh-CN": "泰式炒宽粉",
              "vi": "Pad See Ew",
              "tl": "Pad See Ew"
            },
            "description": {
              "en": "Wide rice noodles stir-fried with Chinese broccoli, eggs, and sweet black soy sauce.",
              "es": "Fideos de arroz anchos salteados con brócoli chino, huevos y salsa de soya negra dulce.",
              "zh-CN": "宽河粉炒中国芥蓝、鸡蛋和甜黑酱油。",
              "vi": "Mì gạo bản lớn xào với cải rổ Trung Hoa, trứng và nước tương đen ngọt.",
              "tl": "Malalapad na rice noodles na pinirito na may Chinese broccoli, itlog, at sweet black soy sauce."
            },
            "price": 14.95,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "drunken-noodles-pad-kee-mao-3",
            "name": {
              "en": "Drunken Noodles (Pad Kee Mao)",
              "es": "Fideos Borrachos (Pad Kee Mao)",
              "zh-CN": "醉面 (Pad Kee Mao)",
              "vi": "Mì Xào Cay (Pad Kee Mao)",
              "tl": "Drunken Noodles (Pad Kee Mao)"
            },
            "description": {
              "en": "Spicy stir-fried flat rice noodles with chili, garlic, bell peppers, tomatoes, and basil.",
              "es": "Fideos planos de arroz salteados picantes con chile, ajo, pimientos, tomates y albahaca.",
              "zh-CN": "香辣炒扁河粉，加辣椒、大蒜、甜椒、西红柿和罗勒。",
              "vi": "Mì gạo dẹt xào cay với ớt, tỏi, ớt chuông, cà chua và húng quế.",
              "tl": "Maanghang na pritong flat rice noodles na may sili, bawang, bell peppers, kamatis, at basil."
            },
            "price": 14.95,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "thai-fried-rice-4",
            "name": {
              "en": "Thai Fried Rice",
              "es": "Arroz Frito Tailandés",
              "zh-CN": "泰式炒饭",
              "vi": "Cơm Chiên Thái",
              "tl": "Thai Fried Rice"
            },
            "description": {
              "en": "Jasmine rice stir-fried with eggs, onions, tomatoes, and Chinese broccoli.",
              "es": "Arroz jazmín salteado con huevos, cebollas, tomates y brócoli chino.",
              "zh-CN": "茉莉香米炒鸡蛋、洋葱、西红柿和中国芥蓝。",
              "vi": "Cơm nhài chiên với trứng, hành tây, cà chua và cải rổ Trung Hoa.",
              "tl": "Jasmine rice na pinirito na may itlog, sibuyas, kamatis, at Chinese broccoli."
            },
            "price": 13.95,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          }
        ]
      },
      {
        "id": "chef-s-specials-6",
        "name": {
          "en": "Chef's Specials",
          "es": "Especialidades del Chef",
          "zh-CN": "主厨推荐",
          "vi": "Món Đặc Biệt Của Bếp Trưởng",
          "tl": "Mga Espesyal ng Chef"
        },
        "items": [
          {
            "id": "pad-prik-khing-1",
            "name": {
              "en": "Pad Prik Khing",
              "es": "Pad Prik Khing",
              "zh-CN": "干炒红咖喱豆角",
              "vi": "Pad Prik Khing",
              "tl": "Pad Prik Khing"
            },
            "description": {
              "en": "Crispy protein stir-fried in a spicy red curry paste with green beans and kaffir lime leaves.",
              "es": "Proteína crujiente salteada en pasta de curry rojo picante con judías verdes y hojas de lima kaffir.",
              "zh-CN": "香脆蛋白质用辣红咖喱酱翻炒，配四季豆和青柠叶。",
              "vi": "Thịt chiên giòn xào với sốt cà ri đỏ cay, đậu đũa và lá chanh kaffir.",
              "tl": "Malutong na protina na pinirito sa maanghang na red curry paste na may green beans at kaffir lime leaves."
            },
            "price": 16.95,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "cashew-nut-chicken-2",
            "name": {
              "en": "Cashew Nut Chicken",
              "es": "Pollo con Anacardos",
              "zh-CN": "腰果鸡丁",
              "vi": "Gà Xào Hạt Điều",
              "tl": "Cashew Nut Chicken"
            },
            "description": {
              "en": "Sautéed chicken with cashew nuts, onions, bell peppers, carrots, and sweet chili paste.",
              "es": "Pollo salteado con anacardos, cebollas, pimientos, zanahorias y pasta de chile dulce.",
              "zh-CN": "炒鸡肉配腰果、洋葱、甜椒、胡萝卜和甜辣椒酱。",
              "vi": "Thịt gà xào hạt điều, hành tây, ớt chuông, cà rốt và sốt ớt ngọt.",
              "tl": "Ginisang manok na may cashew nuts, sibuyas, bell peppers, carrots, at sweet chili paste."
            },
            "price": 15.95,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "basil-duck-3",
            "name": {
              "en": "Basil Duck",
              "es": "Pato a la Albahaca",
              "zh-CN": "罗勒鸭",
              "vi": "Vịt Xào Húng Quế",
              "tl": "Basil Duck"
            },
            "description": {
              "en": "Crispy roasted duck slices stir-fried with bell peppers, onions, garlic, and crispy basil leaves.",
              "es": "Rodajas de pato asado crujiente salteadas con pimientos, cebollas, ajo y hojas de albahaca crujientes.",
              "zh-CN": "香酥烤鸭片炒甜椒、洋葱、大蒜和酥脆罗勒叶。",
              "vi": "Thịt vịt quay giòn xào với ớt chuông, hành tây, tỏi và lá húng quế giòn.",
              "tl": "Malutong na hiniwang inihaw na bibe na pinirito na may bell peppers, sibuyas, bawang, at malutong na basil leaves."
            },
            "price": 22.95,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "garlic-pepper-pork-4",
            "name": {
              "en": "Garlic Pepper Pork",
              "es": "Cerdo al Ajo y Pimienta",
              "zh-CN": "蒜香胡椒猪肉",
              "vi": "Thịt Heo Xào Tỏi Tiêu",
              "tl": "Garlic Pepper Pork"
            },
            "description": {
              "en": "Marinated tender pork stir-fried with garlic, black pepper, and cilantro, served with steamed broccoli.",
              "es": "Cerdo tierno marinado salteado con ajo, pimienta negra y cilantro, servido con brócoli al vapor.",
              "zh-CN": "腌制嫩猪肉炒大蒜、黑胡椒和香菜，配蒸西兰花。",
              "vi": "Thịt heo mềm ướp xào tỏi, tiêu đen và ngò rí, ăn kèm bông cải xanh hấp.",
              "tl": "Minarinated na malambot na baboy na pinirito na may bawang, itim na paminta, at cilantro, inihain na may steamed broccoli."
            },
            "price": 15.95,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          }
        ]
      }
    ]
  },
  {
    "id": "del-frisco-s-double-eagle-steakhouse-houston",
    "name": "Del Frisco's Double Eagle Steakhouse",
    "city": "Houston",
    "state": "TX",
    "neighborhood": "Galleria / Uptown",
    "zip": "77056",
    "address": "5061 Westheimer Rd",
    "phone": "(713) 355-2600",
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
        "open": "16:00",
        "close": "23:00"
      },
      "sun": {
        "open": "15:00",
        "close": "21:00"
      }
    },
    "lastVerified": "2027-01-01",
    "sourceUrl": "https://www.delfriscos.com/locations/houston-texas/",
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
            "id": "colossal-crab-cake-1",
            "name": {
              "en": "Colossal Crab Cake",
              "es": "Pastel de Jaiba Colosal",
              "zh-CN": "巨型蟹饼",
              "vi": "Bánh cua lớn",
              "tl": "Malaking Keyk na Alimango"
            },
            "description": {
              "en": "Cajun lobster sauce",
              "es": "Salsa de langosta cajún",
              "zh-CN": "卡津龙虾酱",
              "vi": "Xốt tôm hùm kiểu Cajun",
              "tl": "Sarsa ng ulang na may istilong Cajun"
            },
            "price": 28,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "thick-cut-applewood-smoked-bacon-2",
            "name": {
              "en": "Thick-Cut Applewood Smoked Bacon",
              "es": "Tocino Ahumado de Madera de Manzano Cortado Grueso",
              "zh-CN": "厚切苹果木熏培根",
              "vi": "Thịt xông khói cắt dày gỗ táo",
              "tl": "Makapal na Bacon na Inusukan sa Kahoy ng Mansanas"
            },
            "description": {
              "en": "Spicy Dr Pepper glaze, creamy-style-peppercorn gravy",
              "es": "Glaseado picante de Dr Pepper, salsa cremosa de pimienta",
              "zh-CN": "香辣胡椒博士可乐釉，奶油黑胡椒汁",
              "vi": "Xốt cay Dr Pepper, xốt tiêu kem",
              "tl": "Maanghang na glaze ng Dr Pepper, creamy peppercorn gravy"
            },
            "price": 23,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "ahi-tuna-tartare-3",
            "name": {
              "en": "Ahi Tuna Tartare",
              "es": "Tartar de Atún Ahi",
              "zh-CN": "黄鳍金枪鱼塔塔",
              "vi": "Gỏi cá ngừ đại dương",
              "tl": "Tartare ng Ahi Tuna"
            },
            "description": {
              "en": "Avocado, Sriracha aioli, crispy wontons",
              "es": "Aguacate, alioli de Sriracha, wontons crujientes",
              "zh-CN": "牛油果，是拉差蛋黄酱，脆云吞",
              "vi": "Bơ, xốt mayonnaise Sriracha, hoành thánh giòn",
              "tl": "Abokado, sriracha aioli, malutong na wontons"
            },
            "price": 26,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "jumbo-shrimp-cocktail-4",
            "name": {
              "en": "Jumbo Shrimp Cocktail",
              "es": "Cóctel de Camarones Gigantes",
              "zh-CN": "大虾鸡尾酒",
              "vi": "Tôm luộc cocktail",
              "tl": "Cocktail na Hipon"
            },
            "description": {
              "en": "House-made cocktail sauce, atomic horseradish",
              "es": "Salsa de cóctel de la casa, rábano picante atómico",
              "zh-CN": "自制鸡尾酒酱，极辣山葵",
              "vi": "Xốt cocktail nhà làm, cải ngựa cay nồng",
              "tl": "Gawang-bahay na cocktail sauce, atomic horseradish"
            },
            "price": 27,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "chilled-seafood-tower-5",
            "name": {
              "en": "Chilled Seafood Tower",
              "es": "Torre de Mariscos Fríos",
              "zh-CN": "冰镇海鲜塔",
              "vi": "Tháp hải sản lạnh",
              "tl": "Malamig na Tore ng Seafood"
            },
            "description": {
              "en": "Maine lobster, king crab, jumbo shrimp, oysters, colossal crab meat",
              "es": "Langosta de Maine, centolla, camarones gigantes, ostras, carne de jaiba colosal",
              "zh-CN": "缅因龙虾，帝王蟹，大虾，生蚝，巨型蟹肉",
              "vi": "Tôm hùm Maine, cua hoàng đế, tôm lớn, hàu, thịt cua lớn",
              "tl": "Maine lobster, king crab, hipon, talaba, alimango"
            },
            "price": 145,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          }
        ]
      },
      {
        "id": "steaks-chops-2",
        "name": {
          "en": "Steaks & Chops",
          "es": "Carnes y Chuletas",
          "zh-CN": "牛排与排骨",
          "vi": "Bít tết & Sườn",
          "tl": "Mga Steaks at Chops"
        },
        "items": [
          {
            "id": "prime-filet-mignon-8-oz-1",
            "name": {
              "en": "Prime Filet Mignon, 8 oz",
              "es": "Filete Mignon Prime, 8 oz",
              "zh-CN": "优质菲力牛排 8盎司",
              "vi": "Thịt thăn nội bò Prime 8 oz",
              "tl": "Prime Filet Mignon, 8 oz"
            },
            "description": {
              "en": "Tender and lean center-cut",
              "es": "Corte central tierno y magro",
              "zh-CN": "鲜嫩精瘦的中心切块",
              "vi": "Phần cắt trung tâm mềm và nạc",
              "tl": "Malambot at payat na center-cut"
            },
            "price": 59,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "prime-filet-mignon-12-oz-2",
            "name": {
              "en": "Prime Filet Mignon, 12 oz",
              "es": "Filete Mignon Prime, 12 oz",
              "zh-CN": "优质菲力牛排 12盎司",
              "vi": "Thịt thăn nội bò Prime 12 oz",
              "tl": "Prime Filet Mignon, 12 oz"
            },
            "description": {
              "en": "Tender and lean center-cut",
              "es": "Corte central tierno y magro",
              "zh-CN": "鲜嫩精瘦的中心切块",
              "vi": "Phần cắt trung tâm mềm và nạc",
              "tl": "Malambot at payat na center-cut"
            },
            "price": 69,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "prime-ribeye-16-oz-3",
            "name": {
              "en": "Prime Ribeye, 16 oz",
              "es": "Ribeye Prime, 16 oz",
              "zh-CN": "优质肋眼牛排 16盎司",
              "vi": "Bít tết sườn bò Prime 16 oz",
              "tl": "Prime Ribeye, 16 oz"
            },
            "description": {
              "en": "Rich, flavorful, heavy marbling",
              "es": "Rico, sabroso, con abundante marmoleo",
              "zh-CN": "浓郁，美味，大理石纹理丰富",
              "vi": "Đậm đà, thơm ngon, nhiều vân mỡ",
              "tl": "Mayaman, masarap, maraming taba"
            },
            "price": 74,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "prime-bone-in-ribeye-22-oz-4",
            "name": {
              "en": "Prime Bone-In Ribeye, 22 oz",
              "es": "Ribeye Prime con Hueso, 22 oz",
              "zh-CN": "优质带骨肋眼牛排 22盎司",
              "vi": "Bít tết sườn bò có xương Prime 22 oz",
              "tl": "Prime Bone-In Ribeye, 22 oz"
            },
            "description": {
              "en": "Extraordinary flavor from the bone",
              "es": "Sabor extraordinario aportado por el hueso",
              "zh-CN": "骨头带来的非凡风味",
              "vi": "Hương vị đặc biệt từ xương",
              "tl": "Pambihirang lasa mula sa buto"
            },
            "price": 89,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "prime-new-york-strip-16-oz-5",
            "name": {
              "en": "Prime New York Strip, 16 oz",
              "es": "New York Strip Prime, 16 oz",
              "zh-CN": "优质纽约客牛排 16盎司",
              "vi": "Bít tết New York Prime 16 oz",
              "tl": "Prime New York Strip, 16 oz"
            },
            "description": {
              "en": "Classic, robust beef flavor",
              "es": "Sabor a carne clásico y robusto",
              "zh-CN": "经典浓郁的牛肉风味",
              "vi": "Hương vị thịt bò cổ điển, đậm đà",
              "tl": "Klasiko at malinamnam na lasa ng karne"
            },
            "price": 76,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "prime-porterhouse-32-oz-6",
            "name": {
              "en": "Prime Porterhouse, 32 oz",
              "es": "Porterhouse Prime, 32 oz",
              "zh-CN": "优质红屋牛排 32盎司",
              "vi": "Bít tết Porterhouse Prime 32 oz",
              "tl": "Prime Porterhouse, 32 oz"
            },
            "description": {
              "en": "The best of both worlds: filet and strip",
              "es": "Lo mejor de ambos mundos: filete y strip",
              "zh-CN": "兼得菲力和纽约客的双重美味",
              "vi": "Sự kết hợp hoàn hảo giữa thăn nội và thăn ngoại",
              "tl": "Ang pinakamahusay sa parehong mundo: filet at strip"
            },
            "price": 135,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "tomahawk-ribeye-32-oz-7",
            "name": {
              "en": "Tomahawk Ribeye, 32 oz",
              "es": "Tomahawk Ribeye, 32 oz",
              "zh-CN": "战斧肋眼牛排 32盎司",
              "vi": "Bít tết Tomahawk 32 oz",
              "tl": "Tomahawk Ribeye, 32 oz"
            },
            "description": {
              "en": "A dramatic long-bone ribeye",
              "es": "Un impresionante ribeye con hueso largo",
              "zh-CN": "极具视觉冲击的长骨肋眼牛排",
              "vi": "Miếng bít tết sườn cọng dài ấn tượng",
              "tl": "Isang dramatikong long-bone ribeye"
            },
            "price": 155,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "double-eagle-delmonico-8",
            "name": {
              "en": "Double Eagle Delmonico",
              "es": "Double Eagle Delmonico",
              "zh-CN": "双鹰达尔莫尼科牛排",
              "vi": "Bít tết Double Eagle Delmonico",
              "tl": "Double Eagle Delmonico"
            },
            "description": {
              "en": "Spiced-rubbed, cascading with maitre d' butter",
              "es": "Frotado con especias, bañado en mantequilla de maitre d'",
              "zh-CN": "香料腌制，浇筑主厨黄油",
              "vi": "Ướp gia vị, phủ bơ trứ danh",
              "tl": "May pampasarap na pampalasa, binuhusan ng maitre d' butter"
            },
            "price": 82,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          }
        ]
      },
      {
        "id": "entr-es-seafood-3",
        "name": {
          "en": "Entrées & Seafood",
          "es": "Platos Principales y Mariscos",
          "zh-CN": "主菜与海鲜",
          "vi": "Món chính & Hải sản",
          "tl": "Mga Pangunahing Ulam at Seafood"
        },
        "items": [
          {
            "id": "pan-roasted-chilean-sea-bass-1",
            "name": {
              "en": "Pan-Roasted Chilean Sea Bass",
              "es": "Lubina Chilena Rostizada a la Sartén",
              "zh-CN": "煎智利海鲈鱼",
              "vi": "Cá tuyết Chile áp chảo",
              "tl": "Pan-Roasted Chilean Sea Bass"
            },
            "description": {
              "en": "Sweet ginger-soy glaze, wild mushrooms, asparagus",
              "es": "Glaseado dulce de jengibre y soja, hongos silvestres, espárragos",
              "zh-CN": "甜姜酱油釉，野生菌，芦笋",
              "vi": "Xốt gừng đậu nành ngọt, nấm hoang dã, măng tây",
              "tl": "Matamis na ginger-soy glaze, wild mushrooms, asparagus"
            },
            "price": 62,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "king-salmon-2",
            "name": {
              "en": "King Salmon",
              "es": "Salmón Real",
              "zh-CN": "帝王三文鱼",
              "vi": "Cá hồi King",
              "tl": "King Salmon"
            },
            "description": {
              "en": "Tomato-olive relish, balsamic glaze",
              "es": "Aderezo de tomate y aceituna, glaseado balsámico",
              "zh-CN": "番茄橄榄碎，黑醋汁",
              "vi": "Sốt cà chua ô liu, giấm balsamic",
              "tl": "Tomato-olive relish, balsamic glaze"
            },
            "price": 52,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "maine-lobster-tail-3",
            "name": {
              "en": "Maine Lobster Tail",
              "es": "Cola de Langosta de Maine",
              "zh-CN": "缅因龙虾尾",
              "vi": "Đuôi tôm hùm Maine",
              "tl": "Maine Lobster Tail"
            },
            "description": {
              "en": "Drawn butter, lemon",
              "es": "Mantequilla clarificada, limón",
              "zh-CN": "澄清黄油，柠檬",
              "vi": "Bơ đun chảy, chanh",
              "tl": "Drawn butter, lemon"
            },
            "price": 75,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "roasted-prime-rib-4",
            "name": {
              "en": "Roasted Prime Rib",
              "es": "Costillar de Res Asado",
              "zh-CN": "烤优质牛排",
              "vi": "Thịt bò nướng lò",
              "tl": "Roasted Prime Rib"
            },
            "description": {
              "en": "Slow-roasted with au jus and creamy horseradish",
              "es": "Asado a fuego lento con au jus y rábano picante cremoso",
              "zh-CN": "慢烤配原汁和奶油辣根",
              "vi": "Nướng chậm kèm nước sốt thịt bò và cải ngựa kem",
              "tl": "Mabagal na niluto na may au jus at creamy horseradish"
            },
            "price": 68,
            "dietaryTags": [
              "gluten-free"
            ],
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
          "vi": "Món phụ",
          "tl": "Mga Palamuti"
        },
        "items": [
          {
            "id": "del-frisco-s-potatoes-1",
            "name": {
              "en": "Del Frisco's Potatoes",
              "es": "Papas Del Frisco's",
              "zh-CN": "德尔弗里斯科土豆",
              "vi": "Khoai tây Del Frisco's",
              "tl": "Mga Patatas ng Del Frisco's"
            },
            "description": {
              "en": "Jalapeño-cheddar mac and cheese, hash brown style",
              "es": "Mac and cheese con jalapeño y cheddar, estilo hash brown",
              "zh-CN": "墨西哥辣椒切达干酪通心粉，薯饼风格",
              "vi": "Mì ống phô mai jalapeño-cheddar, kiểu bánh khoai tây bào",
              "tl": "Jalapeño-cheddar mac and cheese, istilong hash brown"
            },
            "price": 20,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "ch-teau-potatoes-2",
            "name": {
              "en": "Château Potatoes",
              "es": "Papas Château",
              "zh-CN": "城堡土豆",
              "vi": "Khoai tây Château",
              "tl": "Château Potatoes"
            },
            "description": {
              "en": "Crispy golden exterior, tender inside",
              "es": "Exterior dorado y crujiente, tierno por dentro",
              "zh-CN": "外酥里嫩的金黄色土豆",
              "vi": "Vỏ ngoài giòn vàng, bên trong mềm",
              "tl": "Malutong sa labas, malambot sa loob"
            },
            "price": 17,
            "dietaryTags": [
              "vegetarian",
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "lobster-mac-and-cheese-3",
            "name": {
              "en": "Lobster Mac and Cheese",
              "es": "Mac and Cheese con Langosta",
              "zh-CN": "龙虾芝士通心粉",
              "vi": "Mì ống phô mai tôm hùm",
              "tl": "Lobster Mac and Cheese"
            },
            "description": {
              "en": "Rich cheddar sauce, tender lobster meat, truffle crumb",
              "es": "Salsa de cheddar rica, tierna carne de langosta, migas de trufa",
              "zh-CN": "浓郁切达干酪酱，嫩滑龙虾肉，松露碎",
              "vi": "Xốt phô mai cheddar đậm đà, thịt tôm hùm mềm, vụn nấm truffle",
              "tl": "Mayamang cheddar sauce, malambot na lobster, truffle crumb"
            },
            "price": 32,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "steamed-asparagus-4",
            "name": {
              "en": "Steamed Asparagus",
              "es": "Espárragos al Vapor",
              "zh-CN": "清蒸芦笋",
              "vi": "Măng tây hấp",
              "tl": "Steamed Asparagus"
            },
            "description": {
              "en": "Hollandaise sauce",
              "es": "Salsa holandesa",
              "zh-CN": "荷兰酱",
              "vi": "Xốt trứng đánh bơ",
              "tl": "Hollandaise sauce"
            },
            "price": 18,
            "dietaryTags": [
              "vegetarian",
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "creamed-spinach-5",
            "name": {
              "en": "Creamed Spinach",
              "es": "Espinacas a la Crema",
              "zh-CN": "奶油菠菜",
              "vi": "Rau chân vịt sốt kem",
              "tl": "Creamed Spinach"
            },
            "description": {
              "en": "Rich cream sauce, parmesan cheese",
              "es": "Salsa de crema rica, queso parmesano",
              "zh-CN": "浓郁奶油酱，帕玛森干酪",
              "vi": "Xốt kem đậm đà, phô mai parmesan",
              "tl": "Mayamang cream sauce, kesong parmesan"
            },
            "price": 17,
            "dietaryTags": [
              "vegetarian",
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "truffle-parmesan-fries-6",
            "name": {
              "en": "Truffle Parmesan Fries",
              "es": "Papas Fritas con Trufa y Parmesano",
              "zh-CN": "松露帕玛森薯条",
              "vi": "Khoai tây chiên phô mai parmesan nấm truffle",
              "tl": "Truffle Parmesan Fries"
            },
            "description": {
              "en": "Truffle oil, grated parmesan, parsley",
              "es": "Aceite de trufa, parmesano rallado, perejil",
              "zh-CN": "松露油，帕玛森干酪碎，欧芹",
              "vi": "Dầu truffle, phô mai parmesan bào, rau mùi tây",
              "tl": "Truffle oil, ginikdik na parmesan, parsley"
            },
            "price": 18,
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
    "id": "mastro-s-steakhouse-houston",
    "name": "Mastro's Steakhouse",
    "city": "Houston",
    "state": "TX",
    "neighborhood": "Galleria / Uptown",
    "zip": "77056",
    "address": "1651 Post Oak Blvd",
    "phone": "(713) 993-2500",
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
      "sun": {
        "open": "17:00",
        "close": "22:00"
      }
    },
    "lastVerified": "2027-01-01",
    "sourceUrl": "https://www.mastrosrestaurants.com/locations/tx/houston/",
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
            "id": "jumbo-shrimp-cocktail-1",
            "name": {
              "en": "Jumbo Shrimp Cocktail",
              "es": "Cóctel de Camarones Gigantes",
              "zh-CN": "巨型虾鸡尾酒",
              "vi": "Cocktail Tôm Lớn",
              "tl": "Jumbo Shrimp Cocktail"
            },
            "description": {
              "en": "Served with house-made cocktail sauce.",
              "es": "Servido con salsa de cóctel casera.",
              "zh-CN": "配自制鸡尾酒酱。",
              "vi": "Phục vụ với sốt cocktail nhà làm.",
              "tl": "Inihain kasama ang gawang-bahay na cocktail sauce."
            },
            "price": 32,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "sliced-tomatoes-onions-2",
            "name": {
              "en": "Sliced Tomatoes & Onions",
              "es": "Tomates y Cebollas en Rodajas",
              "zh-CN": "切片番茄和洋葱",
              "vi": "Cà chua và hành tây cắt lát",
              "tl": "Hiwa-hiwang Kamatis at Sibuyas"
            },
            "description": {
              "en": "Fresh tomatoes and sweet onions with dressing.",
              "es": "Tomates frescos y cebollas dulces con aderezo.",
              "zh-CN": "新鲜西红柿和甜洋葱配酱汁。",
              "vi": "Cà chua tươi và hành tây ngọt với nước sốt.",
              "tl": "Sariwang kamatis at matamis na sibuyas na may dressing."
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
            "id": "fresh-oysters-on-the-half-shell-3",
            "name": {
              "en": "Fresh Oysters on the Half Shell",
              "es": "Ostras Frescas en su Concha",
              "zh-CN": "鲜半壳生蚝",
              "vi": "Hàu tươi nửa vỏ",
              "tl": "Sariwang Talaba sa Kalahating Shell"
            },
            "description": {
              "en": "Half dozen fresh oysters served with mignonette.",
              "es": "Media docena de ostras frescas servidas con mignonette.",
              "zh-CN": "半打新鲜生蚝配酸葱酱。",
              "vi": "Nửa tá hàu tươi phục vụ với sốt mignonette.",
              "tl": "Kalahating dosenang sariwang talaba na inihain na may mignonette."
            },
            "price": 28,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "caviar-service-4",
            "name": {
              "en": "Caviar Service",
              "es": "Servicio de Caviar",
              "zh-CN": "鱼子酱服务",
              "vi": "Phục vụ trứng cá muối",
              "tl": "Serbisyo ng Caviar"
            },
            "description": {
              "en": "Imperial Osetra caviar served with traditional accompaniments.",
              "es": "Caviar Imperial Osetra servido con acompañamientos tradicionales.",
              "zh-CN": "皇家奥斯采拉鱼子酱配传统辅料。",
              "vi": "Trứng cá muối Imperial Osetra phục vụ kèm các món truyền thống.",
              "tl": "Imperial Osetra caviar na inihain na may tradisyonal na kasamang pagkain."
            },
            "price": 250,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "crab-cake-5",
            "name": {
              "en": "Crab Cake",
              "es": "Pastel de Cangrejo",
              "zh-CN": "蟹饼",
              "vi": "Bánh cua",
              "tl": "Crab Cake"
            },
            "description": {
              "en": "Jumbo lump crab cake with warm butter.",
              "es": "Pastel de cangrejo grumoso gigante con mantequilla tibia.",
              "zh-CN": "巨型大块蟹饼配热黄油。",
              "vi": "Bánh cua cục lớn với bơ ấm.",
              "tl": "Jumbo lump crab cake na may mainit na mantikilya."
            },
            "price": 31,
            "dietaryTags": [],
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
          "tl": "Mga Salad"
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
              "en": "Crisp romaine, parmesan cheese, garlic croutons.",
              "es": "Lechuga romana crujiente, queso parmesano, picatostes de ajo.",
              "zh-CN": "脆生菜，帕玛森芝士，蒜香面包丁。",
              "vi": "Xà lách romaine giòn, phô mai parmesan, bánh mì nướng tỏi.",
              "tl": "Malutong na romaine, kesong parmesan, garlic croutons."
            },
            "price": 20,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "mastro-s-house-salad-2",
            "name": {
              "en": "Mastro's House Salad",
              "es": "Ensalada de la Casa Mastro's",
              "zh-CN": "Mastro's招牌沙拉",
              "vi": "Salad đặc biệt Mastro's",
              "tl": "Mastro's House Salad"
            },
            "description": {
              "en": "Mixed greens, tomatoes, gorgonzola cheese, walnuts.",
              "es": "Verduras mixtas, tomates, queso gorgonzola, nueces.",
              "zh-CN": "混合生菜，番茄，戈贡佐拉干酪，核桃。",
              "vi": "Rau trộn, cà chua, phô mai gorgonzola, quả óc chó.",
              "tl": "Pinaghalong gulay, kamatis, kesong gorgonzola, walnuts."
            },
            "price": 21,
            "dietaryTags": [
              "vegetarian",
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "iceberg-wedge-salad-3",
            "name": {
              "en": "Iceberg Wedge Salad",
              "es": "Ensalada Wedge de Lechuga Iceberg",
              "zh-CN": "冰山生菜角沙拉",
              "vi": "Salad xà lách iceberg",
              "tl": "Iceberg Wedge Salad"
            },
            "description": {
              "en": "Iceberg lettuce, bacon, bleu cheese dressing.",
              "es": "Lechuga iceberg, tocino, aderezo de queso azul.",
              "zh-CN": "冰山生菜，培根，蓝奶酪酱。",
              "vi": "Xà lách iceberg, thịt xông khói, sốt phô mai xanh.",
              "tl": "Iceberg lettuce, bacon, bleu cheese dressing."
            },
            "price": 22,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          }
        ]
      },
      {
        "id": "steaks-chops-3",
        "name": {
          "en": "Steaks & Chops",
          "es": "Carnes y Chuletas",
          "zh-CN": "牛排与排骨",
          "vi": "Bít tết & Sườn",
          "tl": "Mga Steak at Chop"
        },
        "items": [
          {
            "id": "bone-in-ribeye-1",
            "name": {
              "en": "Bone-In Ribeye",
              "es": "Chuletón con Hueso",
              "zh-CN": "带骨肋眼牛排",
              "vi": "Sườn bò có xương",
              "tl": "Bone-In Ribeye"
            },
            "description": {
              "en": "18 oz USDA Prime bone-in ribeye, broiled to perfection.",
              "es": "18 oz de chuletón USDA Prime con hueso, asado a la perfección.",
              "zh-CN": "18盎司USDA特级带骨肋眼，完美烤制。",
              "vi": "18 oz sườn bò USDA Prime có xương, nướng hoàn hảo.",
              "tl": "18 oz USDA Prime bone-in ribeye, inihaw nang perpekto."
            },
            "price": 79,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "new-york-strip-2",
            "name": {
              "en": "New York Strip",
              "es": "Filete New York",
              "zh-CN": "纽约客牛排",
              "vi": "Thịt thăn New York",
              "tl": "New York Strip"
            },
            "description": {
              "en": "16 oz USDA Prime New York strip steak.",
              "es": "16 oz de filete New York USDA Prime.",
              "zh-CN": "16盎司USDA特级纽约客牛排。",
              "vi": "16 oz thịt thăn New York USDA Prime.",
              "tl": "16 oz USDA Prime New York strip steak."
            },
            "price": 76,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "filet-mignon-3",
            "name": {
              "en": "Filet Mignon",
              "es": "Filete Mignon",
              "zh-CN": "菲力牛排",
              "vi": "Thịt thăn nội",
              "tl": "Filet Mignon"
            },
            "description": {
              "en": "8 oz tender center-cut filet mignon.",
              "es": "8 oz de tierno filete mignon de corte central.",
              "zh-CN": "8盎司鲜嫩中心切菲力牛排。",
              "vi": "8 oz thịt thăn nội cắt giữa mềm.",
              "tl": "8 oz malambot na center-cut filet mignon."
            },
            "price": 68,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "porterhouse-for-two-4",
            "name": {
              "en": "Porterhouse for Two",
              "es": "Porterhouse para Dos",
              "zh-CN": "双人红房牛排",
              "vi": "Bít tết Porterhouse cho hai người",
              "tl": "Porterhouse para sa Dalawa"
            },
            "description": {
              "en": "32 oz USDA Prime porterhouse steak.",
              "es": "32 oz de filete porterhouse USDA Prime.",
              "zh-CN": "32盎司USDA特级红房牛排。",
              "vi": "32 oz bít tết porterhouse USDA Prime.",
              "tl": "32 oz USDA Prime porterhouse steak."
            },
            "price": 155,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "double-cut-lamb-chops-5",
            "name": {
              "en": "Double Cut Lamb Chops",
              "es": "Chuletas de Cordero de Doble Corte",
              "zh-CN": "双切羊排",
              "vi": "Sườn cừu cắt đôi",
              "tl": "Double Cut Lamb Chops"
            },
            "description": {
              "en": "Juicy and tender double cut domestic lamb chops.",
              "es": "Jugosas y tiernas chuletas de cordero nacional de doble corte.",
              "zh-CN": "多汁鲜嫩的国产双切羊排。",
              "vi": "Sườn cừu nội địa cắt đôi mọng nước và mềm.",
              "tl": "Makatas at malambot na double cut domestic lamb chops."
            },
            "price": 84,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          }
        ]
      },
      {
        "id": "seafood-4",
        "name": {
          "en": "Seafood",
          "es": "Mariscos",
          "zh-CN": "海鲜",
          "vi": "Hải sản",
          "tl": "Mga Seafood"
        },
        "items": [
          {
            "id": "chilean-sea-bass-1",
            "name": {
              "en": "Chilean Sea Bass",
              "es": "Lubina Chilena",
              "zh-CN": "智利海鲈鱼",
              "vi": "Cá vược Chile",
              "tl": "Chilean Sea Bass"
            },
            "description": {
              "en": "Pan-roasted Chilean sea bass with ginger glaze.",
              "es": "Lubina chilena asada a la sartén con glaseado de jengibre.",
              "zh-CN": "香煎智利海鲈鱼配生姜糖衣。",
              "vi": "Cá vược Chile áp chảo với sốt gừng.",
              "tl": "Pan-roasted Chilean sea bass na may ginger glaze."
            },
            "price": 62,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "twin-cold-water-lobster-tails-2",
            "name": {
              "en": "Twin Cold Water Lobster Tails",
              "es": "Colas de Langosta de Agua Fría",
              "zh-CN": "双冷水龙虾尾",
              "vi": "Đuôi tôm hùm nước lạnh đôi",
              "tl": "Twin Cold Water Lobster Tails"
            },
            "description": {
              "en": "Broiled cold water lobster tails served with drawn butter.",
              "es": "Colas de langosta de agua fría asadas servidas con mantequilla derretida.",
              "zh-CN": "烤冷水龙虾尾配融化黄油。",
              "vi": "Đuôi tôm hùm nước lạnh nướng phục vụ với bơ đun chảy.",
              "tl": "Inihaw na cold water lobster tails na inihain na may tinunaw na mantikilya."
            },
            "price": 85,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "fresh-atlantic-salmon-3",
            "name": {
              "en": "Fresh Atlantic Salmon",
              "es": "Salmón Atlántico Fresco",
              "zh-CN": "新鲜大西洋三文鱼",
              "vi": "Cá hồi Đại Tây Dương tươi",
              "tl": "Sariwang Atlantic Salmon"
            },
            "description": {
              "en": "Pan-seared Atlantic salmon with chef's seasoning.",
              "es": "Salmón atlántico sellado a la sartén con sazón del chef.",
              "zh-CN": "香煎大西洋三文鱼配主厨调料。",
              "vi": "Cá hồi Đại Tây Dương áp chảo với gia vị của đầu bếp.",
              "tl": "Pan-seared Atlantic salmon na may timpla ng chef."
            },
            "price": 52,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          }
        ]
      },
      {
        "id": "sides-5",
        "name": {
          "en": "Sides",
          "es": "Acompañamientos",
          "zh-CN": "配菜",
          "vi": "Món ăn kèm",
          "tl": "Mga Tagiliran"
        },
        "items": [
          {
            "id": "mashed-potatoes-1",
            "name": {
              "en": "Mashed Potatoes",
              "es": "Puré de Patatas",
              "zh-CN": "土豆泥",
              "vi": "Khoai tây nghiền",
              "tl": "Mashed Potatoes"
            },
            "description": {
              "en": "Creamy house-made mashed potatoes.",
              "es": "Puré de patatas cremoso casero.",
              "zh-CN": "奶油自制土豆泥。",
              "vi": "Khoai tây nghiền kem nhà làm.",
              "tl": "Creamy gawang-bahay na mashed potatoes."
            },
            "price": 17,
            "dietaryTags": [
              "vegetarian",
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "creamed-spinach-2",
            "name": {
              "en": "Creamed Spinach",
              "es": "Espinacas a la Crema",
              "zh-CN": "奶油菠菜",
              "vi": "Rau bina sốt kem",
              "tl": "Creamed Spinach"
            },
            "description": {
              "en": "Rich creamed spinach with garlic and parmesan.",
              "es": "Espinacas a la crema ricas con ajo y parmesano.",
              "zh-CN": "浓郁奶油菠菜配大蒜和帕玛森芝士。",
              "vi": "Rau bina sốt kem đậm đà với tỏi và parmesan.",
              "tl": "Mayaman na creamed spinach na may bawang at parmesan."
            },
            "price": 18,
            "dietaryTags": [
              "vegetarian",
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "lobster-mashed-potatoes-3",
            "name": {
              "en": "Lobster Mashed Potatoes",
              "es": "Puré de Patatas con Langosta",
              "zh-CN": "龙虾土豆泥",
              "vi": "Khoai tây nghiền tôm hùm",
              "tl": "Lobster Mashed Potatoes"
            },
            "description": {
              "en": "Signature mashed potatoes loaded with fresh lobster meat.",
              "es": "Puré de patatas emblemático cargado de carne fresca de langosta.",
              "zh-CN": "招牌土豆泥加入新鲜龙虾肉。",
              "vi": "Khoai tây nghiền đặc trưng tràn ngập thịt tôm hùm tươi.",
              "tl": "Signature mashed potatoes na puno ng sariwang lobster meat."
            },
            "price": 32,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "grilled-asparagus-4",
            "name": {
              "en": "Grilled Asparagus",
              "es": "Espárragos a la Parrilla",
              "zh-CN": "烤芦笋",
              "vi": "Măng tây nướng",
              "tl": "Inihaw na Asparagus"
            },
            "description": {
              "en": "Fresh asparagus grilled with olive oil and sea salt.",
              "es": "Espárragos frescos a la parrilla con aceite de oliva y sal marina.",
              "zh-CN": "新鲜芦笋配橄榄油和海盐烤制。",
              "vi": "Măng tây tươi nướng với dầu ô liu và muối biển.",
              "tl": "Sariwang asparagus na inihaw sa mantika ng olibo at asin sa dagat."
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
            "id": "macaroni-cheese-5",
            "name": {
              "en": "Macaroni & Cheese",
              "es": "Macarrones con Queso",
              "zh-CN": "芝士通心粉",
              "vi": "Mì ống phô mai",
              "tl": "Macaroni & Cheese"
            },
            "description": {
              "en": "Four-cheese blend baked macaroni.",
              "es": "Macarrones horneados con mezcla de cuatro quesos.",
              "zh-CN": "四重芝士烤通心粉。",
              "vi": "Mì ống nướng phô mai hỗn hợp bốn loại.",
              "tl": "Apat na kesong pinaghalo na inihurnong macaroni."
            },
            "price": 19,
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
    "id": "the-post-oak-hotel-cellars-houston",
    "name": "The Post Oak Hotel Cellars",
    "city": "Houston",
    "state": "TX",
    "neighborhood": "Galleria / Uptown",
    "zip": "77056",
    "address": "1600 W Loop S",
    "phone": "(713) 422-9660",
    "openingHours": {
      "mon": null,
      "tue": {
        "open": "12:00",
        "close": "20:00"
      },
      "wed": {
        "open": "12:00",
        "close": "20:00"
      },
      "thu": {
        "open": "12:00",
        "close": "20:00"
      },
      "fri": {
        "open": "12:00",
        "close": "21:00"
      },
      "sat": {
        "open": "12:00",
        "close": "21:00"
      },
      "sun": null
    },
    "lastVerified": "2027-01-01",
    "sourceUrl": "https://www.thepostoakhotel.com/dining/the-cellars",
    "isPlaceholder": false,
    "categories": [
      {
        "id": "champagne-sparkling-1",
        "name": {
          "en": "Champagne & Sparkling",
          "es": "Champán y Espumosos",
          "zh-CN": "香槟与起泡酒",
          "vi": "Champagne & Rượu sủi tăm",
          "tl": "Champagne at Sparkling"
        },
        "items": [
          {
            "id": "dom-p-rignon-brut-1",
            "name": {
              "en": "Dom Pérignon Brut",
              "es": "Dom Pérignon Brut",
              "zh-CN": "唐培里侬香槟王干型",
              "vi": "Dom Pérignon Brut",
              "tl": "Dom Pérignon Brut"
            },
            "description": {
              "en": "Vintage Champagne with notes of brioche, citrus, and mineral finish.",
              "es": "Champán añejo con notas de brioche, cítricos y final mineral.",
              "zh-CN": "年份香槟，带有奶油面包、柑橘和矿物风味的回味。",
              "vi": "Champagne niên vụ với hương bánh mì brioche, cam chanh và hậu vị khoáng chất.",
              "tl": "Vintage Champagne na may mga nota ng brioche, citrus, at mineral finish."
            },
            "price": 450,
            "dietaryTags": [
              "gluten-free",
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "krug-grande-cuv-e-2",
            "name": {
              "en": "Krug Grande Cuvée",
              "es": "Krug Grande Cuvée",
              "zh-CN": "库克陈酿香槟",
              "vi": "Krug Grande Cuvée",
              "tl": "Krug Grande Cuvée"
            },
            "description": {
              "en": "Complex blend offering aromas of toasted bread, hazelnuts, and honey.",
              "es": "Mezcla compleja que ofrece aromas de pan tostado, avellanas y miel.",
              "zh-CN": "复杂的调配酒，散发出烤面包、榛子和蜂蜜的香气。",
              "vi": "Hợp chất phức hợp mang hương thơm của bánh mì nướng, hạt phỉ và mật ong.",
              "tl": "Komplikadong timpla na nag-aalok ng mga aroma ng toasted bread, hazelnuts, at honey."
            },
            "price": 550,
            "dietaryTags": [
              "gluten-free",
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "armand-de-brignac-gold-3",
            "name": {
              "en": "Armand de Brignac Gold",
              "es": "Armand de Brignac Gold",
              "zh-CN": "黑桃A黄金香槟",
              "vi": "Armand de Brignac Gold",
              "tl": "Armand de Brignac Gold"
            },
            "description": {
              "en": "Opulent and creamy with bright fruit character and a long, silky finish.",
              "es": "Opulento y cremoso con carácter frutal brillante y un final largo y sedoso.",
              "zh-CN": "奢华而奶油般顺滑，具有明亮的果香和持久、丝滑的回味。",
              "vi": "Sang trọng và mềm mượt với hương trái cây tươi sáng và hậu vị dài, mượt mà.",
              "tl": "Marangya at creamy na may maliwanag na prutas na katangian at mahaba, makinis na tapos."
            },
            "price": 850,
            "dietaryTags": [
              "gluten-free",
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "ruinart-blanc-de-blancs-4",
            "name": {
              "en": "Ruinart Blanc de Blancs",
              "es": "Ruinart Blanc de Blancs",
              "zh-CN": "瑞纳白中白香槟",
              "vi": "Ruinart Blanc de Blancs",
              "tl": "Ruinart Blanc de Blancs"
            },
            "description": {
              "en": "100% Chardonnay featuring intense aromas of white peach and fresh ginger.",
              "es": "100% Chardonnay con intensos aromas de melocotón blanco y jengibre fresco.",
              "zh-CN": "100%霞多丽，带有浓郁的白桃和新鲜生姜香气。",
              "vi": "100% Chardonnay với hương thơm đậm đà của đào trắng và gừng tươi.",
              "tl": "100% Chardonnay na nagtatampok ng matinding aroma ng puting peach at sariwang luya."
            },
            "price": 220,
            "dietaryTags": [
              "gluten-free",
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "perrier-jou-t-belle-epoque-5",
            "name": {
              "en": "Perrier-Jouët Belle Epoque",
              "es": "Perrier-Jouët Belle Epoque",
              "zh-CN": "美丽时光香槟",
              "vi": "Perrier-Jouët Belle Epoque",
              "tl": "Perrier-Jouët Belle Epoque"
            },
            "description": {
              "en": "Floral and elegant with notes of white flowers, pear, and grapefruit.",
              "es": "Floral y elegante con notas de flores blancas, pera y pomelo.",
              "zh-CN": "花香优雅，带有白花、梨和葡萄柚的香气。",
              "vi": "Hương hoa và thanh lịch với các nốt hoa trắng, lê và bưởi.",
              "tl": "Floral at elegante na may mga nota ng puting bulaklak, peras, at grapefruit."
            },
            "price": 490,
            "dietaryTags": [
              "gluten-free",
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          }
        ]
      },
      {
        "id": "white-wines-2",
        "name": {
          "en": "White Wines",
          "es": "Vinos Blancos",
          "zh-CN": "白葡萄酒",
          "vi": "Rượu vang trắng",
          "tl": "Puting Alak"
        },
        "items": [
          {
            "id": "louis-latour-corton-charlemagne-1",
            "name": {
              "en": "Louis Latour Corton-Charlemagne",
              "es": "Louis Latour Corton-Charlemagne",
              "zh-CN": "路易亚都科尔顿查理曼",
              "vi": "Louis Latour Corton-Charlemagne",
              "tl": "Louis Latour Corton-Charlemagne"
            },
            "description": {
              "en": "Grand Cru Burgundy with aromas of green almond, honey, and wet stone.",
              "es": "Borgoña Grand Cru con aromas de almendra verde, miel y piedra mojada.",
              "zh-CN": "特级勃艮第白葡萄酒，带有青杏仁、蜂蜜和湿石头香气。",
              "vi": "Vang Burgundy Grand Cru với hương hạnh nhân xanh, mật ong và đá ẩm.",
              "tl": "Grand Cru Burgundy na may mga aroma ng berdeng almond, pulot, at basang bato."
            },
            "price": 650,
            "dietaryTags": [
              "gluten-free",
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "kistler-vineyards-les-noisetiers-chardonnay-2",
            "name": {
              "en": "Kistler Vineyards Les Noisetiers Chardonnay",
              "es": "Kistler Vineyards Les Noisetiers Chardonnay",
              "zh-CN": "基斯特勒榛子园霞多丽",
              "vi": "Kistler Vineyards Les Noisetiers Chardonnay",
              "tl": "Kistler Vineyards Les Noisetiers Chardonnay"
            },
            "description": {
              "en": "Russian River Valley white featuring stone fruit, toasted nuts, and vibrant acidity.",
              "es": "Blanco del Valle del Río Ruso con fruta de hueso, frutos secos tostados y acidez vibrante.",
              "zh-CN": "俄罗斯河谷白葡萄酒，具有核果、烤坚果和活泼的酸度。",
              "vi": "Vang trắng thung lũng Russian River với trái cây hạch, hạt nướng và độ chua tươi tắn.",
              "tl": "Russian River Valley white na nagtatampok ng stone fruit, toasted nuts, at masiglang asido."
            },
            "price": 185,
            "dietaryTags": [
              "gluten-free",
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "cakebread-cellars-sauvignon-blanc-3",
            "name": {
              "en": "Cakebread Cellars Sauvignon Blanc",
              "es": "Cakebread Cellars Sauvignon Blanc",
              "zh-CN": "蛋糕面包酒庄长相思",
              "vi": "Cakebread Cellars Sauvignon Blanc",
              "tl": "Cakebread Cellars Sauvignon Blanc"
            },
            "description": {
              "en": "Napa Valley white boasting bright citrus, lemongrass, and crisp minerality.",
              "es": "Blanco del Valle de Napa con cítricos brillantes, limoncillo y mineralidad crujiente.",
              "zh-CN": "纳帕谷白葡萄酒，拥有明亮的柑橘、柠檬草和清爽的矿物质感。",
              "vi": "Vang trắng thung lũng Napa tự hào với cam chanh tươi, sả và vị khoáng giòn.",
              "tl": "Napa Valley white na ipinagmamalaki ang maliwanag na citrus, lemongrass, at malutong na minerality."
            },
            "price": 95,
            "dietaryTags": [
              "gluten-free",
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "domaine-vacheron-sancerre-blanc-4",
            "name": {
              "en": "Domaine Vacheron Sancerre Blanc",
              "es": "Domaine Vacheron Sancerre Blanc",
              "zh-CN": "瓦舍隆酒庄桑塞尔白",
              "vi": "Domaine Vacheron Sancerre Blanc",
              "tl": "Domaine Vacheron Sancerre Blanc"
            },
            "description": {
              "en": "Biodynamic Loire Valley Sauvignon Blanc with chalky minerality and citrus zest.",
              "es": "Sauvignon Blanc biodinámico del Valle del Loira con mineralidad calcárea y ralladura de cítricos.",
              "zh-CN": "生物动力卢瓦尔河谷长相思，具有白垩矿物质感和柑橘皮香气。",
              "vi": "Vang Sauvignon Blanc thung lũng Loire sinh học động với vị khoáng phấn và vỏ cam chanh.",
              "tl": "Biodynamic Loire Valley Sauvignon Blanc na may chalky minerality at citrus zest."
            },
            "price": 125,
            "dietaryTags": [
              "gluten-free",
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "dr-loosen-wehlener-sonnenuhr-riesling-sp-tlese-5",
            "name": {
              "en": "Dr. Loosen Wehlener Sonnenuhr Riesling Spätlese",
              "es": "Dr. Loosen Wehlener Sonnenuhr Riesling Spätlese",
              "zh-CN": "路森博士韦勒日晷雷司令晚收",
              "vi": "Dr. Loosen Wehlener Sonnenuhr Riesling Spätlese",
              "tl": "Dr. Loosen Wehlener Sonnenuhr Riesling Spätlese"
            },
            "description": {
              "en": "Off-dry German Riesling with intense peach, slate minerality, and perfect balance.",
              "es": "Riesling alemán semiseco con melocotón intenso, mineralidad de pizarra y perfecto equilibrio.",
              "zh-CN": "半干德国雷司令，浓郁的桃子味、板岩矿物质感和完美的平衡度。",
              "vi": "Vang Riesling Đức bán khô với hương đào đậm, vị khoáng phiến thạch và độ cân bằng hoàn hảo.",
              "tl": "Off-dry German Riesling na may matinding peach, slate minerality, at perpektong balanse."
            },
            "price": 110,
            "dietaryTags": [
              "gluten-free",
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          }
        ]
      },
      {
        "id": "red-wines-3",
        "name": {
          "en": "Red Wines",
          "es": "Vinos Tintos",
          "zh-CN": "红葡萄酒",
          "vi": "Rượu vang đỏ",
          "tl": "Pulang Alak"
        },
        "items": [
          {
            "id": "ch-teau-margaux-premier-grand-cru-class-1",
            "name": {
              "en": "Château Margaux Premier Grand Cru Classé",
              "es": "Château Margaux Premier Grand Cru Classé",
              "zh-CN": "玛歌酒庄列级庄首级",
              "vi": "Château Margaux Premier Grand Cru Classé",
              "tl": "Château Margaux Premier Grand Cru Classé"
            },
            "description": {
              "en": "Legendary Bordeaux red featuring notes of violet, black currant, and cedar.",
              "es": "Legendario tinto de Burdeos con notas de violeta, casis y cedro.",
              "zh-CN": "传奇波尔多红葡萄酒，带有紫罗兰、黑加仑和雪松的香气。",
              "vi": "Vang đỏ Bordeaux huyền thoại với các nốt hoa violet, lý chua đen và gỗ tuyết tùng.",
              "tl": "Alamat na Bordeaux red na may mga nota ng violet, black currant, at cedar."
            },
            "price": 1800,
            "dietaryTags": [
              "gluten-free",
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "opus-one-red-blend-2",
            "name": {
              "en": "Opus One Red Blend",
              "es": "Opus One Red Blend",
              "zh-CN": "作品一号红葡萄酒",
              "vi": "Opus One Red Blend",
              "tl": "Opus One Red Blend"
            },
            "description": {
              "en": "Napa Valley icon offering blackberry, cassis, espresso, and velvety tannins.",
              "es": "Icono del Valle de Napa que ofrece mora, casis, espresso y taninos aterciopelados.",
              "zh-CN": "纳帕谷标志性红酒，提供黑莓、黑加仑、浓缩咖啡和丝绒般的单宁。",
              "vi": "Biểu tượng thung lũng Napa mang hương mâm xôi đen, lý chua đen, espresso và tannin mượt như nhung.",
              "tl": "Napa Valley icon na nag-aalok ng blackberry, cassis, espresso, at makinis na tannins."
            },
            "price": 720,
            "dietaryTags": [
              "gluten-free",
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "caymus-vineyards-special-selection-cabernet-sauvignon-3",
            "name": {
              "en": "Caymus Vineyards Special Selection Cabernet Sauvignon",
              "es": "Caymus Vineyards Special Selection Cabernet Sauvignon",
              "zh-CN": "凯穆斯酒庄特选赤霞珠",
              "vi": "Caymus Vineyards Special Selection Cabernet Sauvignon",
              "tl": "Caymus Vineyards Special Selection Cabernet Sauvignon"
            },
            "description": {
              "en": "Rich and luscious Napa Cabernet with dark fruit, vanilla, and cocoa flavors.",
              "es": "Cabernet de Napa rico y suntuoso con sabores de frutos negros, vainilla y cacao.",
              "zh-CN": "浓郁诱人的纳帕赤霞珠，带有深色水果、香草和可可的风味。",
              "vi": "Vang Cabernet Napa đậm đà, quyến rũ với hương trái cây sẫm, vani và ca cao.",
              "tl": "Mayaman at masarap na Napa Cabernet na may madilim na prutas, banilya, at mga lasa ng kakaw."
            },
            "price": 390,
            "dietaryTags": [
              "gluten-free",
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "domaine-de-la-roman-e-conti-chezeaux-grand-cru-4",
            "name": {
              "en": "Domaine de la Romanée-Conti Échezeaux Grand Cru",
              "es": "Domaine de la Romanée-Conti Échezeaux Grand Cru",
              "zh-CN": "罗曼尼康帝伊瑟索特级园",
              "vi": "Domaine de la Romanée-Conti Échezeaux Grand Cru",
              "tl": "Domaine de la Romanée-Conti Échezeaux Grand Cru"
            },
            "description": {
              "en": "Exquisite Burgundy Pinot Noir with aromas of wild strawberry, spice, and earth.",
              "es": "Exquisito Pinot Noir de Borgoña con aromas de fresa silvestre, especias y tierra.",
              "zh-CN": "精致的勃艮第黑皮诺，带有野草莓、香料和泥土的香气。",
              "vi": "Vang Pinot Noir Burgundy tinh tế với hương dâu tây dại, gia vị và đất.",
              "tl": "Napakagandang Burgundy Pinot Noir na may mga aroma ng ligaw na strawberry, pampalasa, at lupa."
            },
            "price": 3500,
            "dietaryTags": [
              "gluten-free",
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "tenuta-san-guido-sassicaia-5",
            "name": {
              "en": "Tenuta San Guido Sassicaia",
              "es": "Tenuta San Guido Sassicaia",
              "zh-CN": "圣圭托酒庄西施佳雅",
              "vi": "Tenuta San Guido Sassicaia",
              "tl": "Tenuta San Guido Sassicaia"
            },
            "description": {
              "en": "Benchmark Super Tuscan with notes of dark berries, herbs, and Mediterranean brush.",
              "es": "Super Toscano de referencia con notas de bayas oscuras, hierbas y matorral mediterráneo.",
              "zh-CN": "标杆级超级托斯卡纳，带有深色浆果、草本和地中海灌木丛的香气。",
              "vi": "Vang Super Tuscan chuẩn mực với các nốt quả mọng sẫm, thảo mộc và cây bụi Địa Trung Hải.",
              "tl": "Benchmark Super Tuscan na may mga nota ng madilim na berries, damo, at Mediterranean brush."
            },
            "price": 480,
            "dietaryTags": [
              "gluten-free",
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "antinori-tignanello-6",
            "name": {
              "en": "Antinori Tignanello",
              "es": "Antinori Tignanello",
              "zh-CN": "安东尼世家天娜",
              "vi": "Antinori Tignanello",
              "tl": "Antinori Tignanello"
            },
            "description": {
              "en": "Iconic Tuscan red blending Sangiovese, Cabernet Sauvignon, and Cabernet Franc.",
              "es": "Icónico tinto toscano que mezcla Sangiovese, Cabernet Sauvignon y Cabernet Franc.",
              "zh-CN": "标志性的托斯卡纳红葡萄酒，由桑娇维赛、赤霞珠和品丽珠调配而成。",
              "vi": "Vang đỏ Tuscan biểu tượng pha trộn từ Sangiovese, Cabernet Sauvignon và Cabernet Franc.",
              "tl": "Iconic Tuscan red na pinaghahalo ang Sangiovese, Cabernet Sauvignon, at Cabernet Franc."
            },
            "price": 240,
            "dietaryTags": [
              "gluten-free",
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          }
        ]
      },
      {
        "id": "dessert-fortified-4",
        "name": {
          "en": "Dessert & Fortified",
          "es": "Postres y Licorosos",
          "zh-CN": "甜酒与加强酒",
          "vi": "Rượu tráng miệng & Rượu mạnh pha",
          "tl": "Pang-dessert at Fortified"
        },
        "items": [
          {
            "id": "ch-teau-d-yquem-sauternes-1",
            "name": {
              "en": "Château d'Yquem Sauternes",
              "es": "Château d'Yquem Sauternes",
              "zh-CN": "滴金酒庄苏玳甜白",
              "vi": "Château d'Yquem Sauternes",
              "tl": "Château d'Yquem Sauternes"
            },
            "description": {
              "en": "Legendary sweet wine with notes of apricot, honey, saffron, and citrus peel.",
              "es": "Legendario vino dulce con notas de albaricoque, miel, azafrán y piel de cítricos.",
              "zh-CN": "传奇甜白葡萄酒，带有杏子、蜂蜜、藏红花和柑橘皮的香气。",
              "vi": "Vang ngọt huyền thoại với hương mơ, mật ong, nghệ tây và vỏ cam chanh.",
              "tl": "Alamat na matamis na alak na may mga nota ng apricot, pulot, saffron, at balat ng citrus."
            },
            "price": 950,
            "dietaryTags": [
              "gluten-free",
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "taylor-fladgate-40-year-old-tawny-port-2",
            "name": {
              "en": "Taylor Fladgate 40 Year Old Tawny Port",
              "es": "Taylor Fladgate 40 Year Old Tawny Port",
              "zh-CN": "泰斗40年茶色波特酒",
              "vi": "Taylor Fladgate 40 Year Old Tawny Port",
              "tl": "Taylor Fladgate 40 Year Old Tawny Port"
            },
            "description": {
              "en": "Complex fortified wine with aromas of fig, walnut, butterscotch, and fine oak.",
              "es": "Complejo vino generoso con aromas de higo, nuez, caramelo de mantequilla y roble fino.",
              "zh-CN": "复杂的加强酒，带有无花果、核桃、奶油糖果和优质橡木的香气。",
              "vi": "Rượu mạnh pha phức hợp với hương quả vả, quả óc chó, kẹo bơ cứng và gỗ sồi mịn.",
              "tl": "Komplikadong fortified wine na may mga aroma ng igos, walnut, butterscotch, at pinong oak."
            },
            "price": 280,
            "dietaryTags": [
              "gluten-free",
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "royal-tokaji-6-puttonyos-asz-3",
            "name": {
              "en": "Royal Tokaji 6 Puttonyos Aszú",
              "es": "Royal Tokaji 6 Puttonyos Aszú",
              "zh-CN": "皇家托卡伊6篓阿苏甜白",
              "vi": "Royal Tokaji 6 Puttonyos Aszú",
              "tl": "Royal Tokaji 6 Puttonyos Aszú"
            },
            "description": {
              "en": "Hungarian masterpiece featuring luscious dried fruits, honey, and vibrant acidity.",
              "es": "Obra maestra húngara con frutos secos suculentos, miel y acidez vibrante.",
              "zh-CN": "匈牙利杰作，具有甘美的果脯、蜂蜜和充满活力的酸度。",
              "vi": "Kiệt tác Hungary với trái cây khô mọng nước, mật ong và độ chua tươi tắn.",
              "tl": "Hungarian masterpiece na nagtatampok ng masasarap na tuyong prutas, pulot, at masiglang asido."
            },
            "price": 220,
            "dietaryTags": [
              "gluten-free",
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "dow-s-1994-vintage-port-4",
            "name": {
              "en": "Dow's 1994 Vintage Port",
              "es": "Dow's 1994 Vintage Port",
              "zh-CN": "道氏1994年份波特酒",
              "vi": "Dow's 1994 Vintage Port",
              "tl": "Dow's 1994 Vintage Port"
            },
            "description": {
              "en": "Rich and structured vintage port with dark plum, pepper, and violet nuances.",
              "es": "Oporto añejo rico y estructurado con matices de ciruela negra, pimienta y violeta.",
              "zh-CN": "浓郁且结构分明的年份波特酒，带有黑李子、胡椒和紫罗兰的细微差别。",
              "vi": "Rượu port niên vụ đậm đà và có cấu trúc với sắc thái mận đen, tiêu và violet.",
              "tl": "Mayaman at structured na vintage port na may dark plum, paminta, at mga nuance ng violet."
            },
            "price": 310,
            "dietaryTags": [
              "gluten-free",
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
    "id": "bloom-bee-houston",
    "name": "Bloom & Bee",
    "city": "Houston",
    "state": "TX",
    "neighborhood": "Galleria / Uptown",
    "zip": "77056",
    "address": "1600 W Loop S",
    "phone": "(346) 227-5139",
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
    "sourceUrl": "https://www.hilton.com/en/hotels/houisch-the-post-oak-hotel/dining/bloom-and-bee/",
    "isPlaceholder": false,
    "categories": [
      {
        "id": "breakfast-morning-1",
        "name": {
          "en": "Breakfast & Morning",
          "es": "Desayuno y Mañana",
          "zh-CN": "早餐与早晨",
          "vi": "Bữa sáng & Buổi sáng",
          "tl": "Almusal at Umaga"
        },
        "items": [
          {
            "id": "two-eggs-any-style-1",
            "name": {
              "en": "Two Eggs Any Style",
              "es": "Dos Huevos al Gusto",
              "zh-CN": "自选做法的双蛋",
              "vi": "Hai Quả Trứng Tùy Chọn",
              "tl": "Dalawang Itlog Anumang Estilo"
            },
            "description": {
              "en": "Served with potatoes, choice of toast, and breakfast meat.",
              "es": "Servido con papas, elección de pan tostado y carne de desayuno.",
              "zh-CN": "配土豆、自选吐司和早餐肉。",
              "vi": "Phục vụ kèm khoai tây, bánh mì nướng tùy chọn và thịt ăn sáng.",
              "tl": "Hinahain kasama ang patatas, pagpipilian ng tinapay na toasted, at karne sa almusal."
            },
            "price": 24,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "avocado-toast-2",
            "name": {
              "en": "Avocado Toast",
              "es": "Tostada de Aguacate",
              "zh-CN": "牛油果吐司",
              "vi": "Bánh Mì Nướng Bơ",
              "tl": "Avocado Toast"
            },
            "description": {
              "en": "Smashed avocado, cherry tomatoes, pickled red onion, poached egg.",
              "es": "Aguacate machacado, tomates cherry, cebolla roja encurtida, huevo pochado.",
              "zh-CN": "捣碎牛油果、圣女果、腌红洋葱、水波蛋。",
              "vi": "Bơ nghiền, cà chua bi, hành đỏ ngâm chua, trứng chần.",
              "tl": "Dinurog na abukado, cherry tomatoes, adobo na pulang sibuyas, poached egg."
            },
            "price": 22,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "buttermilk-pancakes-3",
            "name": {
              "en": "Buttermilk Pancakes",
              "es": "Pancakes de Suero de Leche",
              "zh-CN": "酪乳煎饼",
              "vi": "Bánh Kếp Bơ Sữa",
              "tl": "Buttermilk Pancakes"
            },
            "description": {
              "en": "Served with fresh berries, maple syrup, and whipped butter.",
              "es": "Servido con bayas frescas, jarabe de arce y mantequilla batida.",
              "zh-CN": "配新鲜浆果、枫糖浆和打发黄油。",
              "vi": "Phục vụ kèm quả mọng tươi, si-rô phong và bơ đánh bông.",
              "tl": "Hinahain kasama ang mga sariwang berry, maple syrup, at pinalapot na mantikilya."
            },
            "price": 20,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "greek-yogurt-parfait-4",
            "name": {
              "en": "Greek Yogurt Parfait",
              "es": "Parfait de Yogur Griego",
              "zh-CN": "希腊酸奶芭菲",
              "vi": "Sữa Chua Hy Lạp Parfait",
              "tl": "Greek Yogurt Parfait"
            },
            "description": {
              "en": "House granola, mixed berries, local honey.",
              "es": "Granola casera, frutos rojos mixtos, miel local.",
              "zh-CN": "自制格兰诺拉麦片、混合浆果、本地蜂蜜。",
              "vi": "Ngũ cốc granola nhà làm, trái cây mọng hỗn hợp, mật ong địa phương.",
              "tl": "Gawang-bahay na granola, halo-halong berry, lokal na pulot."
            },
            "price": 16,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "steel-cut-oatmeal-5",
            "name": {
              "en": "Steel Cut Oatmeal",
              "es": "Avena Cortada al Acero",
              "zh-CN": "钢切燕麦粥",
              "vi": "Yến Mạch Cắt Thép",
              "tl": "Steel Cut Oatmeal"
            },
            "description": {
              "en": "Brown sugar, golden raisins, toasted pecans, fresh berries.",
              "es": "Azúcar morena, pasas doradas, nueces tostadas, bayas frescas.",
              "zh-CN": "红糖、金葡萄干、烤山核桃、新鲜浆果。",
              "vi": "Đường nâu, nho khô vàng, hồ đào rang, quả mọng tươi.",
              "tl": "Kayumangging asukal, ginintuang pasas, toasted pecans, mga sariwang berry."
            },
            "price": 15,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          }
        ]
      },
      {
        "id": "appetizers-starters-2",
        "name": {
          "en": "Appetizers & Starters",
          "es": "Entradas y Aperitivos",
          "zh-CN": "开胃菜与头盘",
          "vi": "Khai Vị & Món Mở Đầu",
          "tl": "Pampagana at Mga Panimula"
        },
        "items": [
          {
            "id": "truffle-fries-1",
            "name": {
              "en": "Truffle Fries",
              "es": "Papas Fritas con Trufa",
              "zh-CN": "松露薯条",
              "vi": "Khoai Tây Chiên Vị Nấm Truffle",
              "tl": "Truffle Fries"
            },
            "description": {
              "en": "Parmesan cheese, herbs, truffle aioli.",
              "es": "Queso parmesano, hierbas, alioli de trufa.",
              "zh-CN": "帕玛森干酪、香草、松露蒜泥蛋黄酱。",
              "vi": "Phô mai parmesan, thảo mộc, sốt aioli truffle.",
              "tl": "Kesong parmesan, mga damo, truffle aioli."
            },
            "price": 18,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "jumbo-lump-crab-cake-2",
            "name": {
              "en": "Jumbo Lump Crab Cake",
              "es": "Pastel de Cangrejo Jumbo",
              "zh-CN": "巨型蟹饼",
              "vi": "Bánh Cua Thịt Lớn",
              "tl": "Jumbo Lump Crab Cake"
            },
            "description": {
              "en": "Remoulade, micro greens, lemon.",
              "es": "Remoulade, microgreens, limón.",
              "zh-CN": "雷莫戴尔酱、微型蔬菜、柠檬。",
              "vi": "Sốt remoulade, rau mầm nhỏ, chanh.",
              "tl": "Remoulade, micro greens, lemon."
            },
            "price": 28,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "charcuterie-board-3",
            "name": {
              "en": "Charcuterie Board",
              "es": "Tabla de Embutidos",
              "zh-CN": "冷切肉拼盘",
              "vi": "Mâm Thịt Nguội",
              "tl": "Charcuterie Board"
            },
            "description": {
              "en": "Selection of artisanal cheeses, cured meats, accompaniments.",
              "es": "Selección de quesos artesanales, carnes curadas, acompañamientos.",
              "zh-CN": "精选手工奶酪、腌肉、配菜。",
              "vi": "Tuyển tập phô mai thủ công, thịt muối, các món ăn kèm.",
              "tl": "Pagpipilian ng mga kesong artisanal, cured meats, mga kasama."
            },
            "price": 34,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "burrata-salad-4",
            "name": {
              "en": "Burrata Salad",
              "es": "Ensalada de Burrata",
              "zh-CN": "布拉塔奶酪沙拉",
              "vi": "Salad Burrata",
              "tl": "Burrata Salad"
            },
            "description": {
              "en": "Heirloom tomatoes, basil pesto, balsamic reduction, grilled bread.",
              "es": "Tomates heirloom, pesto de albahaca, reducción de balsámico, pan tostado.",
              "zh-CN": "传家宝番茄、罗勒青酱、意大利黑醋汁、烤面包。",
              "vi": "Cà chua gia truyền, sốt pesto húng quế, giấm balsamic cô đặc, bánh mì nướng.",
              "tl": "Heirloom tomatoes, basil pesto, balsamic reduction, inihaw na tinapay."
            },
            "price": 22,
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
              "vi": "Súp Trong Ngày",
              "tl": "Sabaw ng Araw"
            },
            "description": {
              "en": "Chef's daily seasonal soup creation.",
              "es": "Creación de sopa de temporada del chef.",
              "zh-CN": "主厨每日精选时令汤品。",
              "vi": "Món súp theo mùa hàng ngày của bếp trưởng.",
              "tl": "Pang-araw-araw na sopas ng chef na ayon sa panahon."
            },
            "price": 14,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          }
        ]
      },
      {
        "id": "mains-entrees-3",
        "name": {
          "en": "Mains & Entrees",
          "es": "Platos Principales",
          "zh-CN": "主菜",
          "vi": "Món Chính",
          "tl": "Mga Pangunahing Pinggan"
        },
        "items": [
          {
            "id": "bloom-bee-burger-1",
            "name": {
              "en": "Bloom & Bee Burger",
              "es": "Hamburguesa Bloom & Bee",
              "zh-CN": "Bloom & Bee 汉堡",
              "vi": "Burger Bloom & Bee",
              "tl": "Bloom & Bee Burger"
            },
            "description": {
              "en": "Prime beef, white cheddar, bacon, lettuce, tomato, special sauce, fries.",
              "es": "Carne prime, cheddar blanco, tocino, lechuga, tomate, salsa especial, papas fritas.",
              "zh-CN": "特级牛肉、白切达干酪、培根、生菜、西红柿、特制酱汁、薯条。",
              "vi": "Thịt bò thượng hạng, phô mai cheddar trắng, thịt xông khói, xà lách, cà chua, sốt đặc biệt, khoai tây chiên.",
              "tl": "Prime beef, white cheddar, bacon, lettuce, tomato, espesyal na sawsawan, fries."
            },
            "price": 27,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "grilled-salmon-2",
            "name": {
              "en": "Grilled Salmon",
              "es": "Salmón a la Parrilla",
              "zh-CN": "烤三文鱼",
              "vi": "Cá Hồi Nướng",
              "tl": "Inihaw na Salmon"
            },
            "description": {
              "en": "Quinoa salad, asparagus, lemon herb emulsion.",
              "es": "Ensalada de quinua, espárragos, emulsión de hierbas y limón.",
              "zh-CN": "藜麦沙拉、芦笋、柠檬香草乳化汁。",
              "vi": "Salad diêm mạch, măng tây, sốt nhũ tương chanh thảo mộc.",
              "tl": "Quinoa salad, asparagus, lemon herb emulsion."
            },
            "price": 36,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "pan-seared-chicken-breast-3",
            "name": {
              "en": "Pan-Seared Chicken Breast",
              "es": "Pechuga de Pollo Sellada a la Sartén",
              "zh-CN": "煎鸡胸肉",
              "vi": "Ức Gà Áp Chảo",
              "tl": "Pan-Seared Chicken Breast"
            },
            "description": {
              "en": "Wild mushrooms, baby spinach, natural jus.",
              "es": "Hongos silvestres, espinacas tiernas, jugo natural.",
              "zh-CN": "野生蘑菇、小菠菜、天然肉汁。",
              "vi": "Nấm dại, rau chân vịt non, nước dùng tự nhiên.",
              "tl": "Wild mushrooms, baby spinach, natural jus."
            },
            "price": 32,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "filet-mignon-4",
            "name": {
              "en": "Filet Mignon",
              "es": "Filete Mignon",
              "zh-CN": "菲力牛排",
              "vi": "Bít Tết Filet Mignon",
              "tl": "Filet Mignon"
            },
            "description": {
              "en": "8oz prime cut, garlic mashed potatoes, broccolini, red wine reduction.",
              "es": "Corte prime de 8 oz, puré de papas con ajo, brócolini, reducción de vino tinto.",
              "zh-CN": "8盎司优质牛排、大蒜土豆泥、小西兰花、红酒汁。",
              "vi": "Cắt thượng hạng 8oz, khoai tây nghiền tỏi, bông cải xanh mini, sốt rượu vang đỏ.",
              "tl": "8oz prime cut, garlic mashed potatoes, broccolini, red wine reduction."
            },
            "price": 54,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "vegetable-risotto-5",
            "name": {
              "en": "Vegetable Risotto",
              "es": "Risotto de Verduras",
              "zh-CN": "蔬菜烩饭",
              "vi": "Cơm Risotto Rau Củ",
              "tl": "Vegetable Risotto"
            },
            "description": {
              "en": "Arborio rice, seasonal vegetables, parmesan, herbs.",
              "es": "Arroz arborio, verduras de temporada, parmesano, hierbas.",
              "zh-CN": "意大利 arborio 米、时令蔬菜、帕玛森干酪、香草。",
              "vi": "Gạo arborio, rau củ theo mùa, phô mai parmesan, thảo mộc.",
              "tl": "Arborio rice, mga gulay sa panahon, parmesan, mga damo."
            },
            "price": 26,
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
          "vi": "Tráng Miệng",
          "tl": "Mga Dessert"
        },
        "items": [
          {
            "id": "honey-bee-panna-cotta-1",
            "name": {
              "en": "Honey Bee Panna Cotta",
              "es": "Panna Cotta de Miel",
              "zh-CN": "蜂蜜意式奶冻",
              "vi": "Panna Cotta Mật Ong",
              "tl": "Honey Bee Panna Cotta"
            },
            "description": {
              "en": "Lavender honey, fresh berries, honeycomb brittle.",
              "es": "Miel de lavanda, bayas frescas, crujiente de panal.",
              "zh-CN": "薰衣草蜂蜜、新鲜浆果、蜂巢脆饼。",
              "vi": "Mật ong hoa oải hương, quả mọng tươi, kẹo ong giòn.",
              "tl": "Lavender honey, mga sariwang berry, honeycomb brittle."
            },
            "price": 15,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "chocolate-lava-cake-2",
            "name": {
              "en": "Chocolate Lava Cake",
              "es": "Pastel de Chocolate Lava",
              "zh-CN": "熔岩巧克力蛋糕",
              "vi": "Bánh Socola Chảy",
              "tl": "Chocolate Lava Cake"
            },
            "description": {
              "en": "Warm molten center, vanilla bean ice cream, raspberry coulis.",
              "es": "Centro fundido tibio, helado de vainilla en grano, coulis de frambuesa.",
              "zh-CN": "温热流心、香草豆冰淇淋、树莓果酱。",
              "vi": "Nhân tan chảy ấm, kem hạt vani, sốt mâm xôi.",
              "tl": "Mainit na natutunaw na gitna, vanilla bean ice cream, raspberry coulis."
            },
            "price": 16,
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
              "es": "Pay de Queso Estilo Nueva York",
              "zh-CN": "纽约芝士蛋糕",
              "vi": "Bánh Phô Mai Kiểu New York",
              "tl": "New York Cheesecake"
            },
            "description": {
              "en": "Graham cracker crust, strawberry compote, whipped cream.",
              "es": "Costra de galleta graham, compota de fresa, crema batida.",
              "zh-CN": "全麦饼干底、草莓果酱、鲜奶油。",
              "vi": "Đế bánh quy graham, mứt dâu tây, kem tươi.",
              "tl": "Graham cracker crust, strawberry compote, whipped cream."
            },
            "price": 14,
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
              "es": "Tarta de Frutas de Temporada",
              "zh-CN": "时令水果塔",
              "vi": "Bánh Tart Trái Cây Theo Mùa",
              "tl": "Seasonal Fruit Tart"
            },
            "description": {
              "en": "Pastry cream, butter crust, glazed fresh seasonal fruits.",
              "es": "Crema pastelera, costra de mantequilla, frutas frescas de temporada glaseadas.",
              "zh-CN": "蛋奶酥皮、牛油酥皮、糖霜新鲜时令水果。",
              "vi": "Kem trứng, đế bơ, trái cây tươi theo mùa phủ bóng.",
              "tl": "Pastry cream, mantikilya crust, glazes na sariwang prutas sa panahon."
            },
            "price": 14,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "artisanal-sorbet-trio-5",
            "name": {
              "en": "Artisanal Sorbet Trio",
              "es": "Trío de Sorbetes Artesanales",
              "zh-CN": "手工雪酪三重奏",
              "vi": "Kem Trái Cây Thủ Công Ba Vị",
              "tl": "Artisanal Sorbet Trio"
            },
            "description": {
              "en": "Chef's selection of refreshing house-made fruit sorbets.",
              "es": "Selección del chef de sorbetes de frutas caseros y refrescantes.",
              "zh-CN": "主厨精选清爽自制水果雪酪。",
              "vi": "Lựa chọn của bếp trưởng gồm các loại kem trái cây nhà làm tươi mát.",
              "tl": "Pinili ng chef na nakakapreskong gawang-bahay na fruit sorbets."
            },
            "price": 13,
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
    "id": "hearsay-galleria-houston",
    "name": "Hearsay Galleria",
    "city": "Houston",
    "state": "TX",
    "neighborhood": "Galleria / Uptown",
    "zip": "77056",
    "address": "5015 Westheimer Rd",
    "phone": "(346) 327-7583",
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
        "open": "10:00",
        "close": "23:00"
      },
      "sun": {
        "open": "10:00",
        "close": "22:00"
      }
    },
    "lastVerified": "2027-01-01",
    "sourceUrl": "https://www.hearsaytr.com/",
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
            "id": "truffle-fries-1",
            "name": {
              "en": "Truffle Fries",
              "es": "Papas Fritas con Trufa",
              "zh-CN": "松露薯条",
              "vi": "Khoai Tây Chiên Dầu Truffle",
              "tl": "Truffle Fries"
            },
            "description": {
              "en": "Parmesan, herbs, truffle oil, garlic aioli.",
              "es": "Parmesano, hierbas, aceite de trufa, alioli de ajo.",
              "zh-CN": "帕玛森干酪、香草、松露油、蒜香蛋黄酱。",
              "vi": "Phô mai Parmesan, rau thơm, dầu truffle, sốt aioli tỏi.",
              "tl": "Parmesan, mga halamang-gamot, truffle oil, garlic aioli."
            },
            "price": 14,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "crab-cakes-2",
            "name": {
              "en": "Crab Cakes",
              "es": "Pastelillos de Cangrejo",
              "zh-CN": "蟹饼",
              "vi": "Bánh Cua",
              "tl": "Crab Cakes"
            },
            "description": {
              "en": "Lump crab, remoulade, microgreens.",
              "es": "Cangrejo en trozos, salsa remoulade, microgreens.",
              "zh-CN": "大块蟹肉、塔塔酱、微型蔬菜。",
              "vi": "Thịt cua cục, sốt remoulade, rau mầm.",
              "tl": "Lump crab, remoulade, microgreens."
            },
            "price": 21,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "brussel-sprouts-3",
            "name": {
              "en": "Brussel Sprouts",
              "es": "Coles de Bruselas",
              "zh-CN": "抱子甘蓝",
              "vi": "Cải Brussels",
              "tl": "Brussel Sprouts"
            },
            "description": {
              "en": "Bacon jam, balsamic glaze, parmesan.",
              "es": "Mermelada de tocino, glaseado balsámico, parmesano.",
              "zh-CN": "培根酱、香醋糖衣、帕玛森干酪。",
              "vi": "Mứt thịt xông khói, sốt giấm balsamic, phô mai parmesan.",
              "tl": "Bacon jam, balsamic glaze, parmesan."
            },
            "price": 15,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "calamari-4",
            "name": {
              "en": "Calamari",
              "es": "Calamares",
              "zh-CN": "鱿鱼",
              "vi": "Mực chiên",
              "tl": "Calamari"
            },
            "description": {
              "en": "Lightly fried, sweet chili glaze, scallions.",
              "es": "Ligeramente frito, glaseado de chile dulce, cebollines.",
              "zh-CN": "轻炸、甜辣酱、葱花。",
              "vi": "Chiên giòn nhẹ, sốt ớt ngọt, hành lá.",
              "tl": "Lightly fried, sweet chili glaze, scallions."
            },
            "price": 18,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "spinach-artichoke-dip-5",
            "name": {
              "en": "Spinach Artichoke Dip",
              "es": "Dip de Espinacas y Alcachofas",
              "zh-CN": "菠菜洋蓟蘸酱",
              "vi": "Sốt Cải Bó Xôi Atisô",
              "tl": "Spinach Artichoke Dip"
            },
            "description": {
              "en": "Creamy cheeses, warm tortilla chips, salsa.",
              "es": "Quesos cremosos, totopos calientes, salsa.",
              "zh-CN": "奶油奶酪、热玉米片、莎莎酱。",
              "vi": "Phô mai kem, bánh kẹp ngô giòn, sốt salsa.",
              "tl": "Creamy cheeses, warm tortilla chips, salsa."
            },
            "price": 16,
            "dietaryTags": [
              "vegetarian"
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
          "vi": "Món Salad",
          "tl": "Mga Salad"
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
              "en": "Romaine, parmesan, croutons, classic Caesar dressing.",
              "es": "Lechuga romana, parmesano, picatostes, aderezo César clásico.",
              "zh-CN": "长叶莴苣、帕玛森干酪、面包丁、经典凯撒酱。",
              "vi": "Rau xà lách romaine, phô mai parmesan, bánh mì nướng giòn, sốt Caesar cổ điển.",
              "tl": "Romaine, parmesan, croutons, classic Caesar dressing."
            },
            "price": 13,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "beet-salad-2",
            "name": {
              "en": "Beet Salad",
              "es": "Ensalada de Remolacha",
              "zh-CN": "甜菜根沙拉",
              "vi": "Salad Củ Dền",
              "tl": "Beet Salad"
            },
            "description": {
              "en": "Roasted beets, mixed greens, goat cheese, candied pecans, vinaigrette.",
              "es": "Remolachas asadas, hojas verdes mixtas, queso de cabra, pacanas endulzadas, vinagreta.",
              "zh-CN": "烤甜菜根、混合蔬菜、山羊奶酪、糖霜山核桃、油醋汁。",
              "vi": "Củ dền nướng, rau xanh trộn, phô mai dê, hạt hồ đào ngào đường, sốt giấm.",
              "tl": "Roasted beets, mixed greens, goat cheese, candied pecans, vinaigrette."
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
            "id": "house-green-salad-3",
            "name": {
              "en": "House Green Salad",
              "es": "Ensalada Verde de la Casa",
              "zh-CN": "招牌绿色沙拉",
              "vi": "Salad Xanh Truyền Thống",
              "tl": "House Green Salad"
            },
            "description": {
              "en": "Mixed greens, cherry tomatoes, cucumbers, carrots, house dressing.",
              "es": "Hojas verdes mixtas, tomates cherry, pepinos, zanahorias, aderezo de la casa.",
              "zh-CN": "混合蔬菜、圣女果、黄瓜、胡萝卜、自制沙拉酱。",
              "vi": "Rau xanh trộn, cà chua bi, dưa chuột, cà rốt, sốt trộn của quán.",
              "tl": "Mixed greens, cherry tomatoes, cucumbers, carrots, house dressing."
            },
            "price": 11,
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
        "id": "entrees-3",
        "name": {
          "en": "Entrees",
          "es": "Platos Principales",
          "zh-CN": "主菜",
          "vi": "Món Chính",
          "tl": "Mga Pangunahing Ulam"
        },
        "items": [
          {
            "id": "hearsay-burger-1",
            "name": {
              "en": "Hearsay Burger",
              "es": "Hamburguesa Hearsay",
              "zh-CN": "Hearsay 汉堡",
              "vi": "Burger Hearsay",
              "tl": "Hearsay Burger"
            },
            "description": {
              "en": "Prime beef patty, bacon jam, white cheddar, lettuce, tomato, brioche bun, fries.",
              "es": "Carne de res prime, mermelada de tocino, cheddar blanco, lechuga, tomate, pan brioche, papas fritas.",
              "zh-CN": "优质牛肉饼、培根酱、白切达干酪、生菜、西红柿、奶油蛋卷面包、薯条。",
              "vi": "Thịt bò thượng hạng, mứt thịt xông khói, phô mai cheddar trắng, xà lách, cà chua, bánh mì brioche, khoai tây chiên.",
              "tl": "Prime beef patty, bacon jam, white cheddar, lettuce, tomato, brioche bun, fries."
            },
            "price": 20,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "filet-mignon-2",
            "name": {
              "en": "Filet Mignon",
              "es": "Filete Mignon",
              "zh-CN": "菲力牛排",
              "vi": "Bò Filet Mignon",
              "tl": "Filet Mignon"
            },
            "description": {
              "en": "8 oz center-cut tenderloin, garlic mashed potatoes, seasonal vegetables, red wine reduction.",
              "es": "Filete de 8 oz, puré de papas con ajo, verduras de temporada, reducción de vino tinto.",
              "zh-CN": "8盎司中心切块里脊、大蒜土豆泥、时令蔬菜、红酒浓缩汁。",
              "vi": "Thịt thăn bò 8 oz, khoai tây nghiền tỏi, rau củ theo mùa, sốt vang đỏ.",
              "tl": "8 oz center-cut tenderloin, garlic mashed potatoes, seasonal vegetables, red wine reduction."
            },
            "price": 48,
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
              "vi": "Cá Hồi Áp Chảo",
              "tl": "Pan-Seared Salmon"
            },
            "description": {
              "en": "Atlantic salmon, lemon butter sauce, asparagus, wild rice.",
              "es": "Salmón del Atlántico, salsa de mantequilla y limón, espárragos, arroz silvestre.",
              "zh-CN": "大西洋三文鱼、柠檬黄油酱、芦笋、野米。",
              "vi": "Cá hồi Đại Tây Dương, sốt bơ chanh, măng tây, cơm hoang dã.",
              "tl": "Atlantic salmon, lemon butter sauce, asparagus, wild rice."
            },
            "price": 32,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "chicken-parmesan-4",
            "name": {
              "en": "Chicken Parmesan",
              "es": "Pollo a la Parmesana",
              "zh-CN": "帕玛森鸡排",
              "vi": "Gà Phô Mai Parmesan",
              "tl": "Chicken Parmesan"
            },
            "description": {
              "en": "Crispy chicken breast, marinara, mozzarella, parmesan, linguine pasta.",
              "es": "Pechuga de pollo crujiente, marinara, mozzarella, parmesano, pasta linguine.",
              "zh-CN": "脆皮鸡胸肉、玛丽娜拉酱、马苏里拉奶酪、帕玛森干酪、扁面条。",
              "vi": "Ức gà chiên giòn, sốt marinara, phô mai mozzarella, parmesan, mì linguine.",
              "tl": "Crispy chicken breast, marinara, mozzarella, parmesan, linguine pasta."
            },
            "price": 26,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "short-ribs-5",
            "name": {
              "en": "Short Ribs",
              "es": "Costillas Cortas",
              "zh-CN": "牛小排",
              "vi": "Sườn bò ngắn",
              "tl": "Short Ribs"
            },
            "description": {
              "en": "Braised beef short ribs, creamy polenta, roasted carrots, natural jus.",
              "es": "Costillas de res braseadas, polenta cremosa, zanahorias asadas, jugo natural.",
              "zh-CN": "红烧牛小排、奶油玉米糕、烤胡萝卜、天然肉汁。",
              "vi": "Sườn bò om, cháo polenta kem, cà rốt nướng, nước dùng tự nhiên.",
              "tl": "Braised beef short ribs, creamy polenta, roasted carrots, natural jus."
            },
            "price": 36,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "shrimp-and-grits-6",
            "name": {
              "en": "Shrimp and Grits",
              "es": "Camarones con Grits",
              "zh-CN": "鲜虾玉米粥",
              "vi": "Tôm và Cháo Ngô Grits",
              "tl": "Shrimp and Grits"
            },
            "description": {
              "en": "Sautéed shrimp, stone-ground grits, chorizo, cajun cream sauce.",
              "es": "Camarones salteados, grits de molino de piedra, chorizo, salsa de crema cajún.",
              "zh-CN": "炒虾、石磨玉米粥、香肠、卡真奶油酱。",
              "vi": "Tôm xào, cháo ngô xay đá, xúc xích chorizo, sốt kem cajun.",
              "tl": "Sautéed shrimp, stone-ground grits, chorizo, cajun cream sauce."
            },
            "price": 28,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "truffle-mushroom-pasta-7",
            "name": {
              "en": "Truffle Mushroom Pasta",
              "es": "Pasta con Hongos y Trufa",
              "zh-CN": "松露蘑菇意面",
              "vi": "Mì Ống Nấm Sốt Truffle",
              "tl": "Truffle Mushroom Pasta"
            },
            "description": {
              "en": "Wild mushrooms, fettuccine, truffle cream sauce, parmesan.",
              "es": "Hongos silvestres, fettuccine, salsa de crema de trufa, parmesano.",
              "zh-CN": "野生蘑菇、宽面、松露奶油酱、帕玛森干酪。",
              "vi": "Nấm dại, mì fettuccine, sốt kem truffle, phô mai parmesan.",
              "tl": "Wild mushrooms, fettuccine, truffle cream sauce, parmesan."
            },
            "price": 24,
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
            "id": "chocolate-lava-cake-1",
            "name": {
              "en": "Chocolate Lava Cake",
              "es": "Pastel de Chocolate Lava",
              "zh-CN": "熔岩巧克力蛋糕",
              "vi": "Bánh Lava Socola",
              "tl": "Chocolate Lava Cake"
            },
            "description": {
              "en": "Warm chocolate cake with a molten center, vanilla bean ice cream.",
              "es": "Pastel de chocolate tibio con centro fundido, helado de vainilla.",
              "zh-CN": "温热熔心巧克力蛋糕、香草豆冰淇淋。",
              "vi": "Bánh socola ấm với nhân tan chảy, kem vani.",
              "tl": "Warm chocolate cake with a molten center, vanilla bean ice cream."
            },
            "price": 12,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "new-york-cheesecake-2",
            "name": {
              "en": "New York Cheesecake",
              "es": "Cheesecake estilo Nueva York",
              "zh-CN": "纽约芝士蛋糕",
              "vi": "Bánh Phô Mai Kiểu New York",
              "tl": "New York Cheesecake"
            },
            "description": {
              "en": "Classic creamy cheesecake, berry compote, whipped cream.",
              "es": "Cheesecake clásico cremoso, compota de bayas, crema batida.",
              "zh-CN": "经典浓郁芝士蛋糕、浆果果酱、鲜奶油。",
              "vi": "Bánh phô mai kem cổ điển, sốt mứt quả mọng, kem tươi.",
              "tl": "Classic creamy cheesecake, berry compote, whipped cream."
            },
            "price": 11,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "cr-me-br-l-e-3",
            "name": {
              "en": "Crème Brûlée",
              "es": "Crème Brûlée",
              "zh-CN": "焦糖布蕾",
              "vi": "Bánh Crème Brûlée",
              "tl": "Creme Brulee"
            },
            "description": {
              "en": "Rich vanilla custard with a crisp caramelized sugar crust.",
              "es": "Rica crema de vainilla con una costra crujiente de azúcar caramelizado.",
              "zh-CN": "浓郁香草蛋奶冻搭配脆焦糖外壳。",
              "vi": "Bánh flan vani đậm đà với lớp đường caramel giòn bên trên.",
              "tl": "Rich vanilla custard with a crisp caramelized sugar crust."
            },
            "price": 11,
            "dietaryTags": [
              "vegetarian",
              "gluten-free"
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
              "en": "Espresso-soaked ladyfingers, mascarpone cream, cocoa powder.",
              "es": "Bizcochos empapados en espresso, crema de mascarpone, cacao en polvo.",
              "zh-CN": "浸透浓缩咖啡的手指饼干、马斯卡彭奶油、可可粉。",
              "vi": "Bánh banh-bi nhúng cà phê espresso, kem mascarpone, bột cacao.",
              "tl": "Espresso-soaked ladyfingers, mascarpone cream, cocoa powder."
            },
            "price": 12,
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
    "id": "masraff-s-houston",
    "name": "Masraff's",
    "city": "Houston",
    "state": "TX",
    "neighborhood": "Galleria / Uptown",
    "zip": "77056",
    "address": "1025 Post Oak Blvd",
    "phone": "(713) 355-1975",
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
        "open": "17:00",
        "close": "23:00"
      },
      "sun": null
    },
    "lastVerified": "2027-01-01",
    "sourceUrl": "https://masraffs.com/",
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
              "es": "Pastel de jaiba",
              "zh-CN": "珍宝蟹饼",
              "vi": "Bánh cua jumbo",
              "tl": "Alimango Cake"
            },
            "description": {
              "en": "Pan-seared jumbo lump crab cake served with remoulade sauce.",
              "es": "Pastel de jaiba a la sartén servido con salsa remoulade.",
              "zh-CN": "煎珍宝蟹饼配雷莫兰酱。",
              "vi": "Bánh cua jumbo áp chảo ăn kèm sốt remoulade.",
              "tl": "Pan-seared jumbo lump crab cake na inihain na may remoulade sauce."
            },
            "price": 26,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "escargot-2",
            "name": {
              "en": "Escargot",
              "es": "Caracoles",
              "zh-CN": "法式蜗牛",
              "vi": "Ốc sên",
              "tl": "Escargot"
            },
            "description": {
              "en": "Traditional garlic herb butter and puff pastry.",
              "es": "Mantequilla tradicional de hierbas y ajo con hojaldre.",
              "zh-CN": "传统大蒜香草黄油配酥皮。",
              "vi": "Bơ tỏi thảo mộc truyền thống và bánh ngàn lớp.",
              "tl": "Tradisyonal na garlic herb butter at puff pastry."
            },
            "price": 20,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "oysters-on-the-half-shell-3",
            "name": {
              "en": "Oysters on the Half Shell",
              "es": "Ostras en su concha",
              "zh-CN": "半壳生蚝",
              "vi": "Hàu nửa vỏ",
              "tl": "Oysters sa Half Shell"
            },
            "description": {
              "en": "Served with mignonette and cocktail sauce.",
              "es": "Servido con salsa mignonette y cóctel.",
              "zh-CN": "配红酒醋葱酱和鸡尾酒酱。",
              "vi": "Phục vụ với sốt mignonette và sốt cocktail.",
              "tl": "Inihain na may mignonette at cocktail sauce."
            },
            "price": 24,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "beef-carpaccio-4",
            "name": {
              "en": "Beef Carpaccio",
              "es": "Carpaccio de res",
              "zh-CN": "生牛肉片",
              "vi": "Thịt bò Carpaccio",
              "tl": "Beef Carpaccio"
            },
            "description": {
              "en": "Thinly sliced raw beef, capers, arugula, parmesan, truffle oil.",
              "es": "Carne cruda cortada en finas láminas, alcaparras, rúcula, parmesano, aceite de trufa.",
              "zh-CN": "薄切生牛肉，酸豆，芝麻菜，帕玛森干酪，松露油。",
              "vi": "Thịt bò thái mỏng, nụ bạch hoa, rau arugula, phô mai parmesan, dầu nấm cục.",
              "tl": "Manipis na hiwa ng hilaw na baka, capers, arugula, parmesan, truffle oil."
            },
            "price": 22,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          }
        ]
      },
      {
        "id": "salads-soups-2",
        "name": {
          "en": "Salads & Soups",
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
              "en": "Romaine hearts, garlic croutons, shaved parmesan, house Caesar dressing.",
              "es": "Corazones de lechuga romana, picatostes de ajo, parmesano rallado, aderezo César de la casa.",
              "zh-CN": "长叶莴苣心，大蒜面包丁，帕玛森干酪碎，自制凯撒酱。",
              "vi": "Xà lách romaine, bánh mì nướng tỏi, phô mai parmesan bào, sốt caesar nhà làm.",
              "tl": "Romaine hearts, garlic croutons, shaved parmesan, house Caesar dressing."
            },
            "price": 14,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "masraff-s-house-salad-2",
            "name": {
              "en": "Masraff's House Salad",
              "es": "Ensalada de la casa Masraff's",
              "zh-CN": "Masraff特色沙拉",
              "vi": "Salad đặc biệt Masraff's",
              "tl": "Masraff's House Salad"
            },
            "description": {
              "en": "Mixed greens, cherry tomatoes, cucumbers, balsamic vinaigrette.",
              "es": "Verduras mixtas, tomates cherry, pepinos, vinagreta balsámica.",
              "zh-CN": "混合生菜，圣女果，黄瓜，香醋汁。",
              "vi": "Rau trộn, cà chua bi, dưa chuột, sốt giấm balsamic.",
              "tl": "Mixed greens, cherry tomatoes, cucumbers, balsamic vinaigrette."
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
            "id": "lobster-bisque-3",
            "name": {
              "en": "Lobster Bisque",
              "es": "Crema de langosta",
              "zh-CN": "龙虾浓汤",
              "vi": "Súp kem tôm hùm",
              "tl": "Lobster Bisque"
            },
            "description": {
              "en": "Rich and creamy lobster soup with a touch of sherry.",
              "es": "Sopa de langosta rica y cremosa con un toque de jerez.",
              "zh-CN": "浓郁的龙虾汤，带有一点雪莉酒香。",
              "vi": "Súp tôm hùm béo ngậy với chút rượu sherry.",
              "tl": "Mayaman at creamy na lobster soup na may konting sherry."
            },
            "price": 16,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "french-onion-soup-4",
            "name": {
              "en": "French Onion Soup",
              "es": "Sopa de cebolla francesa",
              "zh-CN": "法式洋葱汤",
              "vi": "Súp hành tây kiểu Pháp",
              "tl": "French Onion Soup"
            },
            "description": {
              "en": "Caramelized onions, rich beef broth, gruyère cheese crust.",
              "es": "Cebollas caramelizadas, caldo de res rico, costra de queso gruyère.",
              "zh-CN": "焦糖洋葱，浓郁牛肉汤，格鲁耶尔干酪外皮。",
              "vi": "Hành tây caramel, nước dùng bò đậm đà, lớp phô mai gruyère nướng.",
              "tl": "Caramelized onions, mayamang beef broth, gruyère cheese crust."
            },
            "price": 15,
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
          "tl": "Mga Pangunahing Ulam"
        },
        "items": [
          {
            "id": "filet-mignon-1",
            "name": {
              "en": "Filet Mignon",
              "es": "Filete Mignon",
              "zh-CN": "菲力牛排",
              "vi": "Thịt thăn nội bò",
              "tl": "Filet Mignon"
            },
            "description": {
              "en": "8oz center-cut filet with truffle potato puree and red wine reduction.",
              "es": "Filete de 8 oz con puré de papas a la trufa y reducción de vino tinto.",
              "zh-CN": "8盎司中切菲力配松露土豆泥和红酒汁。",
              "vi": "8oz thịt thăn bò cắt giữa với khoai tây nghiền nấm cục và sốt rượu vang đỏ.",
              "tl": "8oz center-cut filet na may truffle potato puree at red wine reduction."
            },
            "price": 58,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "ribeye-steak-2",
            "name": {
              "en": "Ribeye Steak",
              "es": "Bife de Chorizo / Ribeye",
              "zh-CN": "肋眼牛排",
              "vi": "Bít tết Ribeye",
              "tl": "Ribeye Steak"
            },
            "description": {
              "en": "16oz prime bone-in ribeye served with roasted garlic butter.",
              "es": "Ribeye con hueso de 16 oz servido con mantequilla de ajo asado.",
              "zh-CN": "16盎司优质带骨肋眼牛排配烤蒜黄油。",
              "vi": "16oz sườn bò ribeye cao cấp phục vụ với bơ tỏi nướng.",
              "tl": "16oz prime bone-in ribeye inihain na may roasted garlic butter."
            },
            "price": 68,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "pan-seared-chilean-sea-bass-3",
            "name": {
              "en": "Pan-Seared Chilean Sea Bass",
              "es": "Lubina chilena a la sartén",
              "zh-CN": "煎智利海鲈鱼",
              "vi": "Cá mú Chile áp chảo",
              "tl": "Pan-Seared Chilean Sea Bass"
            },
            "description": {
              "en": "Served with saffron risotto and lemongrass ginger broth.",
              "es": "Servido con risotto de azafrán y caldo de limoncillo y jengibre.",
              "zh-CN": "配藏红花意式饭和香茅姜汤。",
              "vi": "Phục vụ với cơm risotto nghệ tây và nước dùng gừng sả.",
              "tl": "Inihain na may saffron risotto at lemongrass ginger broth."
            },
            "price": 52,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "colorado-rack-of-lamb-4",
            "name": {
              "en": "Colorado Rack of Lamb",
              "es": "Costillar de cordero de Colorado",
              "zh-CN": "科罗拉多羊排",
              "vi": "Sườn cừu Colorado",
              "tl": "Colorado Rack of Lamb"
            },
            "description": {
              "en": "Herb-crusted rack of lamb with rosemary mint demi-glace.",
              "es": "Costillar de cordero con costra de hierbas y demiglace de romero y menta.",
              "zh-CN": "草本香脆羊排配迷迭香薄荷烧汁。",
              "vi": "Sườn cừu phủ thảo mộc với sốt demi-glace hương thảo bạc hà.",
              "tl": "Herb-crusted rack of lamb na may rosemary mint demi-glace."
            },
            "price": 62,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "duroc-pork-chop-5",
            "name": {
              "en": "Duroc Pork Chop",
              "es": "Chuleta de cerdo Duroc",
              "zh-CN": "杜洛克猪排",
              "vi": "Sườn heo Duroc",
              "tl": "Duroc Pork Chop"
            },
            "description": {
              "en": "Thick-cut pork chop with apple chutney and sweet potato mash.",
              "es": "Chuleta de cerdo de corte grueso con chutney de manzana y puré de camote.",
              "zh-CN": "厚切猪排配苹果酸辣酱和红薯泥。",
              "vi": "Sườn heo cắt dày với mứt táo và khoai lang nghiền.",
              "tl": "Makapal na hiwa ng pork chop na may apple chutney at sweet potato mash."
            },
            "price": 44,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "roasted-organic-chicken-6",
            "name": {
              "en": "Roasted Organic Chicken",
              "es": "Pollo orgánico asado",
              "zh-CN": "烤有机鸡",
              "vi": "Gà hữu cơ nướng",
              "tl": "Roasted Organic Chicken"
            },
            "description": {
              "en": "Free-range chicken breast, wild mushrooms, natural pan jus.",
              "es": "Pechuga de pollo de libre pastoreo, hongos silvestres, jugo natural.",
              "zh-CN": "散养鸡胸肉，野山菇，天然鸡汁。",
              "vi": "Ức gà thả rông, nấm rừng, nước sốt gà tự nhiên.",
              "tl": "Free-range chicken breast, wild mushrooms, natural pan jus."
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
        "id": "sides-4",
        "name": {
          "en": "Sides",
          "es": "Acompañamientos",
          "zh-CN": "配菜",
          "vi": "Món Ăn Kèm",
          "tl": "Mga Palamuti"
        },
        "items": [
          {
            "id": "truffle-fries-1",
            "name": {
              "en": "Truffle Fries",
              "es": "Papas fritas con trufa",
              "zh-CN": "松露薯条",
              "vi": "Khoai tây chiên nấm cục",
              "tl": "Truffle Fries"
            },
            "description": {
              "en": "Crispy fries tossed in truffle oil and parmesan cheese.",
              "es": "Papas fritas crujientes con aceite de trufa y queso parmesano.",
              "zh-CN": "香脆薯条拌松露油和帕玛森干酪。",
              "vi": "Khoai tây chiên giòn xóc dầu nấm cục và phô mai parmesan.",
              "tl": "Malutong na fries na may truffle oil at parmesan cheese."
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
            "id": "asparagus-2",
            "name": {
              "en": "Asparagus",
              "es": "Espárragos",
              "zh-CN": "芦笋",
              "vi": "Măng tây",
              "tl": "Asparagus"
            },
            "description": {
              "en": "Grilled jumbo asparagus with lemon and extra virgin olive oil.",
              "es": "Espárragos gigantes a la parrilla con limón y aceite de oliva virgen extra.",
              "zh-CN": "烤特大芦笋配柠檬和特级初榨橄榄油。",
              "vi": "Măng tây nướng với chanh và dầu ô liu nguyên chất.",
              "tl": "Inihaw na jumbo asparagus na may lemon at extra virgin olive oil."
            },
            "price": 14,
            "dietaryTags": [
              "vegetarian",
              "vegan",
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "lobster-mac-cheese-3",
            "name": {
              "en": "Lobster Mac & Cheese",
              "es": "Macarrones con queso y langosta",
              "zh-CN": "龙虾芝士通心粉",
              "vi": "Mì ống phô mai tôm hùm",
              "tl": "Lobster Mac & Cheese"
            },
            "description": {
              "en": "Cavatappi pasta, rich cheddar sauce, butter-poached lobster.",
              "es": "Pasta cavatappi, rica salsa de cheddar, langosta escalfada en mantequilla.",
              "zh-CN": "螺丝通心粉，浓郁切达干酪酱，黄油水煮龙虾。",
              "vi": "Mì ống cavatappi, sốt cheddar đậm đà, tôm hùmần bơ.",
              "tl": "Cavatappi pasta, mayamang cheddar sauce, butter-poached lobster."
            },
            "price": 22,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "creamed-spinach-4",
            "name": {
              "en": "Creamed Spinach",
              "es": "Espinacas a la crema",
              "zh-CN": "奶油菠菜",
              "vi": "Rau chân vịt sốt kem",
              "tl": "Creamed Spinach"
            },
            "description": {
              "en": "Fresh baby spinach, garlic cream sauce, parmesan crust.",
              "es": "Espinacas frescas, salsa de crema de ajo, costra de parmesano.",
              "zh-CN": "鲜嫩小菠菜，大蒜奶油酱，帕玛森干酪外皮。",
              "vi": "Rau chân vịt non tươi, sốt kem tỏi, lớp phô mai parmesan.",
              "tl": "Sariwang baby spinach, garlic cream sauce, parmesan crust."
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
            "id": "cr-me-br-l-e-1",
            "name": {
              "en": "Crème Brûlée",
              "es": "Crème Brûlée",
              "zh-CN": "焦糖布蕾",
              "vi": "Bánh trứng nướng kiểu Pháp",
              "tl": "Crème Brûlée"
            },
            "description": {
              "en": "Classic vanilla bean custard with caramelized sugar crust.",
              "es": "Clásico flan de vainilla con costra de azúcar caramelizada.",
              "zh-CN": "经典香草豆蛋奶冻配焦糖外皮。",
              "vi": "Bánh flan vani cổ điển với lớp đường caramel.",
              "tl": "Klasikong vanilla bean custard na may caramelized sugar crust."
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
            "id": "chocolate-lava-cake-2",
            "name": {
              "en": "Chocolate Lava Cake",
              "es": "Pastel de chocolate volcán",
              "zh-CN": "熔岩巧克力蛋糕",
              "vi": "Bánh chocolate dung nham",
              "tl": "Chocolate Lava Cake"
            },
            "description": {
              "en": "Warm chocolate cake with a molten center, served with vanilla ice cream.",
              "es": "Pastel tibio de chocolate con centro fundido, servido con helado de vainilla.",
              "zh-CN": "温热巧克力蛋糕配流心，附香草冰淇淋。",
              "vi": "Bánh chocolate ấm với nhân chảy, ăn kèm kem vani.",
              "tl": "Mainit na tsokolate cake na may natunaw na gitna, inihain na may vanilla ice cream."
            },
            "price": 15,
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
              "es": "Cheesecake estilo Nueva York",
              "zh-CN": "纽约芝士蛋糕",
              "vi": "Bánh phô mai kiểu New York",
              "tl": "New York Cheesecake"
            },
            "description": {
              "en": "Rich and creamy cheesecake with mixed berry compote.",
              "es": "Pastel de queso rico y cremoso con compota de frutos rojos.",
              "zh-CN": "浓郁绵密的芝士蛋糕配混合浆果酱。",
              "vi": "Bánh phô mai béo ngậy với mứt quả mọng hỗn hợp.",
              "tl": "Mayaman at creamy na cheesecake na may mixed berry compote."
            },
            "price": 13,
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
              "en": "Ladyfingers soaked in espresso, mascarpone cream, cocoa powder.",
              "es": "Bizcochos empapados en espresso, crema de mascarpone, cacao en polvo.",
              "zh-CN": "浸透浓缩咖啡的手指饼干，马斯卡彭奶油，可可粉。",
              "vi": "Bánh ladyfinger thấm cà phê espresso, kem mascarpone, bột cacao.",
              "tl": "Ladyfingers na ibinabad sa espresso, mascarpone cream, cocoa powder."
            },
            "price": 14,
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
    "id": "la-table-houston",
    "name": "La Table",
    "city": "Houston",
    "state": "TX",
    "neighborhood": "Galleria / Uptown",
    "zip": "77056",
    "address": "1800 Post Oak Blvd",
    "phone": "(713) 439-1000",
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
    "sourceUrl": "https://www.latablehouston.com/",
    "isPlaceholder": false,
    "categories": [
      {
        "id": "starters-1",
        "name": {
          "en": "Starters",
          "es": "Entradas",
          "zh-CN": "头盘",
          "vi": "Món khai vị",
          "tl": "Mga Pampagana"
        },
        "items": [
          {
            "id": "french-onion-soup-1",
            "name": {
              "en": "French Onion Soup",
              "es": "Sopa de Cebolla Francesa",
              "zh-CN": "法式洋葱汤",
              "vi": "Súp hành kiểu Pháp",
              "tl": "French Onion Soup"
            },
            "description": {
              "en": "Caramelized onions, beef broth, gruyère cheese, baguette.",
              "es": "Cebollas caramelizadas, caldo de res, queso gruyère, baguette.",
              "zh-CN": "焦糖洋葱，牛肉高汤，格鲁耶尔奶酪，法式长棍面包。",
              "vi": "Hành tây caramel, nước dùng bò, phô mai gruyère, bánh mì baguette.",
              "tl": "Caramelized onions, beef broth, gruyère cheese, baguette."
            },
            "price": 18,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "tuna-tartare-2",
            "name": {
              "en": "Tuna Tartare",
              "es": "Tartar de Atún",
              "zh-CN": "金枪鱼鞑靼",
              "vi": "Tartare cá ngừ",
              "tl": "Tuna Tartare"
            },
            "description": {
              "en": "Yellowfin tuna, avocado, soy-ginger dressing, wonton crisps.",
              "es": "Atún aleta amarilla, aguacate, aderezo de soya y jengibre, chips de wonton.",
              "zh-CN": "黄鳍金枪鱼，牛油果，酱油生姜酱，馄饨脆片。",
              "vi": "Cá ngừ vây vàng, bơ, sốt xì dầu gừng, bánh hoành thánh giòn.",
              "tl": "Yellowfin tuna, avocado, soy-ginger dressing, wonton crisps."
            },
            "price": 24,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "escargots-3",
            "name": {
              "en": "Escargots",
              "es": "Caracoles",
              "zh-CN": "法式焗蜗牛",
              "vi": "Ốc sên nướng bơ tỏi",
              "tl": "Escargots"
            },
            "description": {
              "en": "Burgundy snails, garlic herb butter, puff pastry.",
              "es": "Caracoles de Borgoña, mantequilla de hierbas y ajo, hojaldre.",
              "zh-CN": "勃艮第蜗牛，大蒜香草黄油，酥皮。",
              "vi": "Ốc sên Burgundy, bơ tỏi thảo mộc, bánh ngàn lớp.",
              "tl": "Burgundy snails, garlic herb butter, puff pastry."
            },
            "price": 22,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "beet-salad-4",
            "name": {
              "en": "Beet Salad",
              "es": "Ensalada de Remolacha",
              "zh-CN": "甜菜沙拉",
              "vi": "Salad củ dền",
              "tl": "Beet Salad"
            },
            "description": {
              "en": "Roasted beets, goat cheese, pistachios, citrus vinaigrette.",
              "es": "Remolachas asadas, queso de cabra, pistachos, vinagreta de cítricos.",
              "zh-CN": "烤甜菜，山羊奶酪，开心果，柑橘油醋汁。",
              "vi": "Củ dền nướng, phô mai dê, hạt dẻ cười, sốt chanh.",
              "tl": "Roasted beets, goat cheese, pistachios, citrus vinaigrette."
            },
            "price": 17,
            "dietaryTags": [
              "vegetarian",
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
              "en": "Romaine lettuce, parmesan, garlic croutons, house Caesar dressing.",
              "es": "Lechuga romana, parmesano, picatostes de ajo, aderezo César de la casa.",
              "zh-CN": "罗马生菜，帕马森干酪，大蒜面包丁，自制凯撒酱。",
              "vi": "Xà lách Romaine, phô mai parmesan, bánh mì nướng tỏi, sốt Caesar nhà làm.",
              "tl": "Romaine lettuce, parmesan, garlic croutons, house Caesar dressing."
            },
            "price": 16,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "steak-tartare-6",
            "name": {
              "en": "Steak Tartare",
              "es": "Tartar de Ternera",
              "zh-CN": "牛肉鞑靼",
              "vi": "Tartare thịt bò",
              "tl": "Steak Tartare"
            },
            "description": {
              "en": "Hand-cut beef tenderloin, capers, shallots, egg yolk, crostini.",
              "es": "Solomillo de res cortado a mano, alcaparras, chalotes, yema de huevo, crostini.",
              "zh-CN": "手切牛里脊，酸豆，红葱头，蛋黄，意式烤面包片。",
              "vi": "Thịt thăn bò cắt tay, nụ bạch hoa, hành hẹ, lòng đỏ trứng, bánh mì nướng.",
              "tl": "Hand-cut beef tenderloin, capers, shallots, egg yolk, crostini."
            },
            "price": 25,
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
          "tl": "Mga Pangunahing Pinggan"
        },
        "items": [
          {
            "id": "steak-frites-1",
            "name": {
              "en": "Steak Frites",
              "es": "Bistec con Patatas Fritas",
              "zh-CN": "牛排配薯条",
              "vi": "Bít tết khoai tây chiên",
              "tl": "Steak Frites"
            },
            "description": {
              "en": "Prime flat iron steak, french fries, herb butter or peppercorn sauce.",
              "es": "Bistec de corte plano Prime, papas fritas, mantequilla de hierbas o salsa de pimienta.",
              "zh-CN": "特级平铁牛排，法式薯条，香草黄油或黑椒汁。",
              "vi": "Thịt thăn vai bò thượng hạng, khoai tây chiên, bơ thảo mộc hoặc sốt tiêu.",
              "tl": "Prime flat iron steak, french fries, herb butter or peppercorn sauce."
            },
            "price": 38,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "branzino-2",
            "name": {
              "en": "Branzino",
              "es": "Lubina",
              "zh-CN": "地中海海鲈鱼",
              "vi": "Cáclạo biển Địa Trung Hải",
              "tl": "Branzino"
            },
            "description": {
              "en": "Pan-seared Mediterranean sea bass, fennel purée, lemon-capers emulsion.",
              "es": "Lubina mediterránea sellada a la sartén, puré de hinojo, emulsión de limón y alcaparras.",
              "zh-CN": "煎地中海海鲈鱼，茴香泥，柠檬酸豆乳化汁。",
              "vi": "Cá vược Địa Trung Hải áp chảo, sốt nhuyễn thì là, xốt chanh nụ bạch hoa.",
              "tl": "Pan-seared Mediterranean sea bass, fennel purée, lemon-capers emulsion."
            },
            "price": 44,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "roasted-chicken-3",
            "name": {
              "en": "Roasted Chicken",
              "es": "Pollo Asado",
              "zh-CN": "烤鸡",
              "vi": "Gà nướng",
              "tl": "Roasted Chicken"
            },
            "description": {
              "en": "Organic half chicken, potato mousseline, seasonal mushrooms, natural jus.",
              "es": "Medio pollo orgánico, puré de papas mousseline, champiñones de temporada, jugo natural.",
              "zh-CN": "有机半只鸡，土豆泥，时令蘑菇，天然鸡汁。",
              "vi": "Nửa con gà hữu cơ, khoai tây nghiền mịn, nấm theo mùa, nước sốt tự nhiên.",
              "tl": "Organic half chicken, potato mousseline, seasonal mushrooms, natural jus."
            },
            "price": 34,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "burger-la-table-4",
            "name": {
              "en": "Burger La Table",
              "es": "Hamburguesa La Table",
              "zh-CN": "La Table 招牌汉堡",
              "vi": "Burger La Table",
              "tl": "Burger La Table"
            },
            "description": {
              "en": "Wagyu beef patty, raclette cheese, caramelized onions, brioche bun, fries.",
              "es": "Carne de res Wagyu, queso raclette, cebollas caramelizadas, pan brioche, papas fritas.",
              "zh-CN": "和牛汉堡肉饼，拉克莱特奶酪，焦糖洋葱，布里欧修面包，薯条。",
              "vi": "Thịt bò Wagyu, phô mai raclette, hành tây caramel, bánh mì brioche, khoai tây chiên.",
              "tl": "Wagyu beef patty, raclette cheese, caramelized onions, brioche bun, fries."
            },
            "price": 28,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "dover-sole-meuni-re-5",
            "name": {
              "en": "Dover Sole Meunière",
              "es": "Lenguado de Dover Meunière",
              "zh-CN": "多佛龙舌鱼",
              "vi": "Cá bơn Dover sốt bơ chanh",
              "tl": "Dover Sole Meunière"
            },
            "description": {
              "en": "Pan-roasted whole Dover sole, brown butter, lemon, parsley, haricots verts.",
              "es": "Lenguado de Dover entero asado a la sartén, mantequilla noisette, limón, perejil, judías verdes.",
              "zh-CN": "煎整条多佛龙舌鱼，焦黄油，柠檬，欧芹，四季豆。",
              "vi": "Cá bơn Dover nguyên con áp chảo, bơ nâu, chanh, rau mùi tây, đậu cô ve.",
              "tl": "Pan-roasted whole Dover sole, brown butter, lemon, parsley, haricots verts."
            },
            "price": 68,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "filet-mignon-6",
            "name": {
              "en": "Filet Mignon",
              "es": "Filete Mignon",
              "zh-CN": "菲力牛排",
              "vi": "Thịt thăn bò phi lê",
              "tl": "Filet Mignon"
            },
            "description": {
              "en": "8oz center-cut tenderloin, potato gratin, bordelaise sauce.",
              "es": "Lomo de corte central de 8 oz, gratinado de papas, salsa bordalesa.",
              "zh-CN": "8盎司中心切牛里脊，土豆焗烤，波尔多红酒汁。",
              "vi": "Thịt thăn phi lê 8oz, khoai tây đút lò phủ phô mai, sốt bordelaise.",
              "tl": "8oz center-cut tenderloin, potato gratin, bordelaise sauce."
            },
            "price": 56,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "duck-confit-7",
            "name": {
              "en": "Duck Confit",
              "es": "Confit de Pato",
              "zh-CN": "油封鸭",
              "vi": "Vịt hầm dầu",
              "tl": "Duck Confit"
            },
            "description": {
              "en": "Crispy duck leg, lentils du Puy, braised baby carrots, orange reduction.",
              "es": "Muslo de pato crujiente, lentejas du Puy, zanahorias baby braseadas, reducción de naranja.",
              "zh-CN": "香酥鸭腿，普伊小扁豆，炖小胡萝卜，橙汁浓缩酱。",
              "vi": "Đùi vịt giòn, đậu lăng du Puy, cà rốt non om, sốt cam cô đặc.",
              "tl": "Crispy duck leg, lentils du Puy, braised baby carrots, orange reduction."
            },
            "price": 39,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "vegetable-risotto-8",
            "name": {
              "en": "Vegetable Risotto",
              "es": "Risotto de Verduras",
              "zh-CN": "蔬菜意式烩饭",
              "vi": "Cơm Ý sốt kem rau củ",
              "tl": "Vegetable Risotto"
            },
            "description": {
              "en": "Carnaroli rice, seasonal vegetables, parmesan, vegetable broth.",
              "es": "Arroz Carnaroli, verduras de temporada, parmesano, caldo de verduras.",
              "zh-CN": "卡纳罗利大米，时令蔬菜，帕马森干酪，蔬菜高汤。",
              "vi": "Gạo Carnaroli, rau củ theo mùa, phô mai parmesan, nước dùng rau củ.",
              "tl": "Carnaroli rice, seasonal vegetables, parmesan, vegetable broth."
            },
            "price": 29,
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
        "id": "sides-3",
        "name": {
          "en": "Sides",
          "es": "Acompañamientos",
          "zh-CN": "配菜",
          "vi": "Món ăn kèm",
          "tl": "Mga Palamuti"
        },
        "items": [
          {
            "id": "pomme-frites-1",
            "name": {
              "en": "Pomme Frites",
              "es": "Papas Fritas",
              "zh-CN": "法式薯条",
              "vi": "Khoai tây chiên",
              "tl": "Pomme Frites"
            },
            "description": {
              "en": "Crispy french fries, sea salt, fines herbes.",
              "es": "Papas fritas crujientes, sal marina, finas hierbas.",
              "zh-CN": "香脆法式薯条，海盐，细叶香草。",
              "vi": "Khoai tây chiên giòn, muối biển, thảo mộc tinh tế.",
              "tl": "Crispy french fries, sea salt, fines herbes."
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
            "id": "potato-gratin-2",
            "name": {
              "en": "Potato Gratin",
              "es": "Gratin de Papas",
              "zh-CN": "奶油焗土豆",
              "vi": "Khoai tây đút lò phô mai",
              "tl": "Potato Gratin"
            },
            "description": {
              "en": "Layered potatoes, cream, gruyère cheese, nutmeg.",
              "es": "Papas en capas, crema, queso gruyère, nuez moscada.",
              "zh-CN": "层叠土豆，奶油，格鲁耶尔奶酪，肉豆蔻。",
              "vi": "Khoai tây cắt lát xếp lớp, kem tươi, phô mai gruyère, hạt nhục đậu khấu.",
              "tl": "Layered potatoes, cream, gruyère cheese, nutmeg."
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
            "id": "haricots-verts-3",
            "name": {
              "en": "Haricots Verts",
              "es": "Judías Verdes",
              "zh-CN": "细长四季豆",
              "vi": "Đậu cô ve Pháp",
              "tl": "Haricots Verts"
            },
            "description": {
              "en": "Sautéed green beans, garlic, shallots, toasted almonds.",
              "es": "Judías verdes salteadas, ajo, chalotes, almendras tostadas.",
              "zh-CN": "炒四季豆，大蒜，红葱头，烤杏仁片。",
              "vi": "Đậu cô ve xào, tỏi, hành hẹ, hạnh nhân nướng.",
              "tl": "Sautéed green beans, garlic, shallots, toasted almonds."
            },
            "price": 11,
            "dietaryTags": [
              "vegetarian",
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "truffle-mac-cheese-4",
            "name": {
              "en": "Truffle Mac & Cheese",
              "es": "Macarrones con Queso y Trufa",
              "zh-CN": "松露通心粉配奶酪",
              "vi": "Mì ống phô mai nấm truffle",
              "tl": "Truffle Mac & Cheese"
            },
            "description": {
              "en": "Cavatappi pasta, white cheddar, black truffle paste, breadcrumbs.",
              "es": "Pasta cavatappi, cheddar blanco, pasta de trufa negra, pan molido.",
              "zh-CN": "螺旋形通心粉，白切达干酪，黑松露酱，面包屑。",
              "vi": "Mì ống cavatappi, phô mai cheddar trắng, sốt nấm truffle đen, vụn bánh mì.",
              "tl": "Cavatappi pasta, white cheddar, black truffle paste, breadcrumbs."
            },
            "price": 15,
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
          "vi": "Tráng miệng",
          "tl": "Mga Dessert"
        },
        "items": [
          {
            "id": "profiteroles-1",
            "name": {
              "en": "Profiteroles",
              "es": "Profiteroles",
              "zh-CN": "奶油泡芙",
              "vi": "Bánh su kem Profiteroles",
              "tl": "Profiteroles"
            },
            "description": {
              "en": "Choux pastry, vanilla ice cream, warm chocolate sauce.",
              "es": "Masa choux, helado de vainilla, salsa de chocolate caliente.",
              "zh-CN": "酥皮泡芙，香草冰淇淋，温热巧克力酱。",
              "vi": "Bánh su kem, kem vani, sốt sô cô la ấm.",
              "tl": "Choux pastry, vanilla ice cream, warm chocolate sauce."
            },
            "price": 14,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "cr-me-br-l-e-2",
            "name": {
              "en": "Crème Brûlée",
              "es": "Crème Brûlée",
              "zh-CN": "法式焦糖布丁",
              "vi": "Bánh flan nướng Crème Brûlée",
              "tl": "Crème Brûlée"
            },
            "description": {
              "en": "Classic vanilla bean custard, caramelized sugar crust.",
              "es": "Clásica crema de vainilla, costra de azúcar caramelizada.",
              "zh-CN": "经典香草豆蛋奶冻，焦糖脆皮。",
              "vi": "Bánh flan vani cổ điển, lớp đường caramel giòn.",
              "tl": "Classic vanilla bean custard, caramelized sugar crust."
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
            "id": "tarte-tatin-3",
            "name": {
              "en": "Tarte Tatin",
              "es": "Tarta Tatin",
              "zh-CN": "反转苹果塔",
              "vi": "Bánh táo ngược Tarte Tatin",
              "tl": "Tarte Tatin"
            },
            "description": {
              "en": "Caramelized upside-down apple tart, puff pastry, crème fraîche.",
              "es": "Tarta de manzana caramelizada al revés, hojaldre, crème fraîche.",
              "zh-CN": "焦糖反转苹果塔，酥皮，法式酸奶油。",
              "vi": "Bánh táo nướng ngược caramel, bánh ngàn lớp, kem chua.",
              "tl": "Caramelized upside-down apple tart, puff pastry, crème fraîche."
            },
            "price": 15,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "chocolate-souffl-4",
            "name": {
              "en": "Chocolate Soufflé",
              "es": "Suflé de Chocolate",
              "zh-CN": "巧克力舒芙蕾",
              "vi": "Bánh sô cô la nướng phồng Soufflé",
              "tl": "Chocolate Soufflé"
            },
            "description": {
              "en": "Warm dark chocolate soufflé, vanilla anglaise cream.",
              "es": "Suflé tibio de chocolate oscuro, crema inglesa de vainilla.",
              "zh-CN": "温热黑巧克力舒芙蕾，香草英式奶油酱。",
              "vi": "Bánh sô cô la đen nướng phồng ấm, sốt kem anglaise vani.",
              "tl": "Warm dark chocolate soufflé, vanilla anglaise cream."
            },
            "price": 16,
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
    "id": "caracol-houston",
    "name": "Caracol",
    "city": "Houston",
    "state": "TX",
    "neighborhood": "Galleria / Uptown",
    "zip": "77056",
    "address": "2200 Post Oak Blvd",
    "phone": "(713) 622-9996",
    "openingHours": {
      "mon": {
        "open": "11:30",
        "close": "21:00"
      },
      "tue": {
        "open": "11:30",
        "close": "21:00"
      },
      "wed": {
        "open": "11:30",
        "close": "21:00"
      },
      "thu": {
        "open": "11:30",
        "close": "21:00"
      },
      "fri": {
        "open": "11:30",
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
    "sourceUrl": "https://www.caracol.net/",
    "isPlaceholder": false,
    "categories": [
      {
        "id": "antojitos-1",
        "name": {
          "en": "Antojitos",
          "es": "Antojitos",
          "zh-CN": "墨西哥街头小吃",
          "vi": "Món ăn vặt",
          "tl": "Maliit na Pagkain"
        },
        "items": [
          {
            "id": "empanadas-de-camaron-1",
            "name": {
              "en": "Empanadas de Camaron",
              "es": "Empanadas de Camarón",
              "zh-CN": "虾馅饼",
              "vi": "Bánh xếp nhân tôm",
              "tl": "Empanadas na Hipon"
            },
            "description": {
              "en": "Shrimp, poblano peppers, cheese, crema, salsa verde",
              "es": "Camarón, chiles poblanos, queso, crema, salsa verde",
              "zh-CN": "虾，波布拉诺辣椒，奶酪，酸奶油，青酱",
              "vi": "Tôm, ớt poblano, phô mai, kem chua, sốt xanh",
              "tl": "Hipon, sili ng poblano, keso, crema, berdeng sarsa"
            },
            "price": 16,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "taquitos-de-pescado-2",
            "name": {
              "en": "Taquitos de Pescado",
              "es": "Taquitos de Pescado",
              "zh-CN": "小鱼塔可",
              "vi": "Bánh tráng cuốn cá nhỏ",
              "tl": "Maliliit na Tacos ng Isda"
            },
            "description": {
              "en": "Crispy fish tacos, cabbage, avocado mousse, chipotle mayonnaise",
              "es": "Tacos dorados de pescado, col, mousse de aguacate, mayonesa de chipotle",
              "zh-CN": "香脆鱼塔可，卷心菜，牛油果慕斯，奇波雷蛋黄酱",
              "vi": "Bánh taco cá chiên giòn, bắp cải, sốt bơ bơ, sốt mayonnaise chipotle",
              "tl": "Malutong na tacos ng isda, repolyyo, abukado mousse, chipotle mayonesa"
            },
            "price": 15,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "queso-fundido-3",
            "name": {
              "en": "Queso Fundido",
              "es": "Queso Fundido",
              "zh-CN": "熔岩奶酪",
              "vi": "Phô mai đun chảy",
              "tl": "Tunaw na Keso"
            },
            "description": {
              "en": "Oaxaca and chihuahua cheese, chorizo, warm corn tortillas",
              "es": "Queso Oaxaca y chihuahua, chorizo, tortillas de maíz calientes",
              "zh-CN": "瓦哈卡和吉娃娃奶酪，墨西哥香肠，热玉米饼",
              "vi": "Phô mai Oaxaca và chihuahua, xúc xích chorizo, bánh ngô nóng",
              "tl": "Keso ng Oaxaca at chihuahua, chorizo, mainit na tortiyas ng mais"
            },
            "price": 16,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "sopecitos-4",
            "name": {
              "en": "Sopecitos",
              "es": "Sopecitos",
              "zh-CN": "索佩小饼",
              "vi": "Bánh sopecitos",
              "tl": "Sopecitos"
            },
            "description": {
              "en": "Masa cakes, refried beans, beef short rib, cotija cheese, crema",
              "es": "Tortitas de masa, frijoles refritos, costilla de res, queso cotija, crema",
              "zh-CN": "玉米面饼，炸豆泥，牛小排，科蒂哈奶酪，酸奶油",
              "vi": "Bánh bột ngô, đậu chiên nghiền, sườn bò ngắn, phô mai cotija, kem chua",
              "tl": "Kakanin ng mais, pritong beans, baka short rib, keso ng cotija, crema"
            },
            "price": 17,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          }
        ]
      },
      {
        "id": "ostiones-2",
        "name": {
          "en": "Ostiones",
          "es": "Ostiones",
          "zh-CN": "生蚝",
          "vi": "Hàu",
          "tl": "Oysters"
        },
        "items": [
          {
            "id": "ostiones-asados-1",
            "name": {
              "en": "Ostiones Asados",
              "es": "Ostiones Asados",
              "zh-CN": "烤生蚝",
              "vi": "Hàu nướng",
              "tl": "Inihaw na Oysters"
            },
            "description": {
              "en": "Wood-fired oysters, chipotle butter, cotija cheese, cilantro",
              "es": "Ostiones a la leña, mantequilla de chipotle, queso cotija, cilantro",
              "zh-CN": "果木烤生蚝，奇波雷黄油，科蒂哈奶酪，香菜",
              "vi": "Hàu nướng củi, bơ chipotle, phô mai cotija, rau mùi",
              "tl": "Inihaw na oysters, chipotle mantikilya, keso ng cotija, cilantro"
            },
            "price": 24,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "oysters-on-the-half-shell-2",
            "name": {
              "en": "Oysters on the Half Shell",
              "es": "Ostiones en su Concha",
              "zh-CN": "半壳生蚝",
              "vi": "Hàu sống nguyên vỏ",
              "tl": "Mga Oysters sa Kalahating Shell"
            },
            "description": {
              "en": "Fresh Gulf oysters, cocktail sauce, mignonette, lime",
              "es": "Ostiones frescos del Golfo, salsa coctelera, mignonette, limón",
              "zh-CN": "新鲜墨西哥湾生蚝，鸡尾酒酱，红葱头醋汁，青柠",
              "vi": "Hàu Vịnh tươi, sốt cocktail, sốt hành tím giấm, chanh",
              "tl": "Sariwang Gulf oysters, sarsa ng cocktail, mignonette, dayap"
            },
            "price": 22,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          }
        ]
      },
      {
        "id": "platos-fuertes-3",
        "name": {
          "en": "Platos Fuertes",
          "es": "Platos Fuertes",
          "zh-CN": "主菜",
          "vi": "Món chính",
          "tl": "Pangunahing Pagkain"
        },
        "items": [
          {
            "id": "pescado-a-la-talla-1",
            "name": {
              "en": "Pescado a la Talla",
              "es": "Pescado a la Talla",
              "zh-CN": "塔亚风格烤鱼",
              "vi": "Cá nướng kiểu Talla",
              "tl": "Isda na ala Talla"
            },
            "description": {
              "en": "Wood-grilled catch of the day, two adobos, pickled red onion, warm tortillas",
              "es": "Pesca del día a la leña, dos adobos, cebolla morada encurtida, tortillas calientes",
              "zh-CN": "果木烤当日鲜鱼，双重腌料，腌红洋葱，热玉米饼",
              "vi": "Cá tươi trong ngày nướng củi, sốt adobo đôi, hành tây đỏ ngâm chua, bánh ngô nóng",
              "tl": "Inihaw na isda ng araw, dalawang adobos, atsarang pulang sibuyas, mainit na tortiyas"
            },
            "price": 42,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "lech-n-al-horno-2",
            "name": {
              "en": "Lechón al Horno",
              "es": "Lechón al Horno",
              "zh-CN": "烤乳猪",
              "vi": "Heo sữa quay",
              "tl": "Inihaw na Sucks na Baboy"
            },
            "description": {
              "en": "Suckling pig, black bean purée, plantains, habanero salsa",
              "es": "Lechón, puré de frijol negro, plátanos machos, salsa de habanero",
              "zh-CN": "乳猪，黑豆泥，大蕉，哈瓦那辣酱",
              "vi": "Heo sữa, sốt đậu đen nhuyễn, chuối sáp, sốt ớt habanero",
              "tl": "Inihaw na baboy, purong itim na beans, saging, habanero sarsa"
            },
            "price": 38,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "cordero-en-mole-3",
            "name": {
              "en": "Cordero en Mole",
              "es": "Cordero en Mole",
              "zh-CN": "羊肉配墨式酱",
              "vi": "Thịt cừu sốt Mole",
              "tl": "Tupa sa Mole"
            },
            "description": {
              "en": "Braised lamb shank, mole negro, sesame seeds, corn tortillas",
              "es": "Chamorro de cordero braseado, mole negro, ajonjolí, tortillas de maíz",
              "zh-CN": "红烧羊肘，黑莫莱酱，芝麻，玉米饼",
              "vi": "Thịt cừu hầm, sốt mole đen, mè, bánh ngô",
              "tl": "Nilagang binti ng tupa, mole negro, linga, tortiyas ng mais"
            },
            "price": 39,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "camarones-a-la-diabla-4",
            "name": {
              "en": "Camarones a la Diabla",
              "es": "Camarones a la Diabla",
              "zh-CN": "魔鬼大虾",
              "vi": "Tôm sốt cay Diabla",
              "tl": "Hipon a la Diabla"
            },
            "description": {
              "en": "Jumbo Gulf shrimp, spicy guajillo and arbol chile sauce, rice",
              "es": "Camarones jumbo del Golfo, salsa picante de chile guajillo y de árbol, arroz",
              "zh-CN": "墨西哥湾特大虾，香辣瓜希略和阿博尔辣椒酱，米饭",
              "vi": "Tôm Vịnh cỡ lớn, sốt ớt guajillo và ớt arbol cay, cơm",
              "tl": "Jumbo Gulf hipon, maanghang na guajillo at arbol sili sarsa, kanin"
            },
            "price": 34,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "costillas-de-res-5",
            "name": {
              "en": "Costillas de Res",
              "es": "Costillas de Res",
              "zh-CN": "红烧牛排骨",
              "vi": "Sườn bò hầm",
              "tl": "Mga Tagiliran ng Baka"
            },
            "description": {
              "en": "Braised beef short ribs, pipian verde, charred vegetables, tortillas",
              "es": "Costillas cortadas de res braseadas, pipián verde, verduras tatemadas, tortillas",
              "zh-CN": "红烧牛小排，青南瓜籽酱，焦香蔬菜，玉米饼",
              "vi": "Sườn bò ngắn hầm, sốt hạt bí xanh pipian, rau củ nướng xém, bánh ngô",
              "tl": "Nilagang baka short ribs, pipian verde, inihaw na gulay, tortiyas"
            },
            "price": 40,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "pollo-en-mole-poblano-6",
            "name": {
              "en": "Pollo en Mole Poblano",
              "es": "Pollo en Mole Poblano",
              "zh-CN": "波布拉诺莫莱鸡",
              "vi": "Gà sốt Mole Poblano",
              "tl": "Manok sa Mole Poblano"
            },
            "description": {
              "en": "Roasted chicken, traditional mole poblano, Mexican rice, sesame seeds",
              "es": "Pollo asado, mole poblano tradicional, arroz mexicano, ajonjolí",
              "zh-CN": "烤鸡，传统波布拉诺莫莱酱，墨西哥米饭，芝麻",
              "vi": "Gà nướng, sốt mole poblano truyền thống, cơm kiểu Mexico, mè",
              "tl": "Inihaw na manok, tradisyonal na mole poblano, kanin na Mehikano, linga"
            },
            "price": 29,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          }
        ]
      },
      {
        "id": "postres-4",
        "name": {
          "en": "Postres",
          "es": "Postres",
          "zh-CN": "甜点",
          "vi": "Món tráng miệng",
          "tl": "Panghimagas"
        },
        "items": [
          {
            "id": "tres-leches-1",
            "name": {
              "en": "Tres Leches",
              "es": "Tres Leches",
              "zh-CN": "三奶蛋糕",
              "vi": "Bánh ba loại sữa",
              "tl": "Tres Leches"
            },
            "description": {
              "en": "Sponge cake soaked in three milks, vanilla cream, seasonal fruit",
              "es": "Bizcocho empapado en tres leches, crema de vainilla, fruta de temporada",
              "zh-CN": "浸泡在三种牛奶中的海绵蛋糕，香草奶油，时令水果",
              "vi": "Bánh bông lan ngâm trong ba loại sữa, kem vani, trái cây theo mùa",
              "tl": "Sponge cake na ibinabad sa tatlong gatas, vanilla cream, prutas sa panahon"
            },
            "price": 12,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "flan-de-queso-2",
            "name": {
              "en": "Flan de Queso",
              "es": "Flan de Queso",
              "zh-CN": "奶酪焦糖布丁",
              "vi": "Bánh flan phô mai",
              "tl": "Flan ng Keso"
            },
            "description": {
              "en": "Mexican cream cheese flan, caramel, cajeta, berries",
              "es": "Flan de queso crema mexicano, caramelo, cajeta, frutos rojos",
              "zh-CN": "墨西哥奶油奶酪布丁，焦糖，山羊奶焦糖酱，浆果",
              "vi": "Bánh flan kem phô mai Mexico, caramel, sốt cajeta, quả mọng",
              "tl": "Mehikanong cream cheese flan, karamelo, cajeta, mga berry"
            },
            "price": 11,
            "dietaryTags": [
              "vegetarian",
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "churros-rellenos-3",
            "name": {
              "en": "Churros Rellenos",
              "es": "Churros Rellenos",
              "zh-CN": "夹心西班牙油条",
              "vi": "Bánh churros nhân kem",
              "tl": "Pinalamanan na Churros"
            },
            "description": {
              "en": "Crispy churros, cajeta filling, chocolate dipping sauce, cinnamon sugar",
              "es": "Churros crujientes, relleno de cajeta, salsa de chocolate para chopear, azúcar con canela",
              "zh-CN": "香脆西班牙油条，山羊奶焦糖夹心，巧克力蘸酱，肉桂糖",
              "vi": "Bánh churros giòn, nhân cajeta, sốt chocolate nhúng, đường quế",
              "tl": "Malutong na churros, palamon na cajeta, tsokolate sawsawan, kanela asukal"
            },
            "price": 11,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "pastel-de-chocolate-4",
            "name": {
              "en": "Pastel de Chocolate",
              "es": "Pastel de Chocolate",
              "zh-CN": "墨西哥巧克力蛋糕",
              "vi": "Bánh sô-cô-la",
              "tl": "Tsokolateng Keyk"
            },
            "description": {
              "en": "Oaxacan chocolate cake, spicy chocolate ganache, mezcal ice cream",
              "es": "Pastel de chocolate oaxaqueño, ganache de chocolate picante, helado de mezcal",
              "zh-CN": "瓦哈卡巧克力蛋糕，香辣巧克力甘纳许，梅斯卡尔冰淇淋",
              "vi": "Bánh sô-cô-la Oaxaca, ganache sô-cô-la cay, kem mezcal",
              "tl": "Oaxacan tsokolateng keyk, maanghang na tsokolateng ganache, mezcal na sorbetes"
            },
            "price": 13,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          }
        ]
      },
      {
        "id": "bebidas-5",
        "name": {
          "en": "Bebidas",
          "es": "Bebidas",
          "zh-CN": "饮料",
          "vi": "Đồ uống",
          "tl": "Inumin"
        },
        "items": [
          {
            "id": "caracol-margarita-1",
            "name": {
              "en": "Caracol Margarita",
              "es": "Margarita Caracol",
              "zh-CN": "海螺玛格丽特",
              "vi": "Cocktail Margarita Caracol",
              "tl": "Caracol Margarita"
            },
            "description": {
              "en": "Blanco tequila, orange liqueur, fresh lime, hibiscus salt rim",
              "es": "Tequila blanco, licor de naranja, limón fresco, borde de sal de jamaica",
              "zh-CN": "白龙舌兰酒，橙酒，鲜青柠汁，洛神花盐边",
              "vi": "Rượu tequila blanco, rượu mùi cam, chanh tươi, viền muối hoa bụp giấm",
              "tl": "Blanco tequila, orange liqueur, sariwang dayap, hibiscus asin sa gilid"
            },
            "price": 15,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "oaxaca-old-fashioned-2",
            "name": {
              "en": "Oaxaca Old Fashioned",
              "es": "Oaxaca Old Fashioned",
              "zh-CN": "瓦哈卡老式鸡尾酒",
              "vi": "Cocktail Oaxaca Old Fashioned",
              "tl": "Oaxaca Old Fashioned"
            },
            "description": {
              "en": "Reposado tequila, mezcal, agave nectar, angostura and orange bitters",
              "es": "Tequila reposado, mezcal, néctar de agave, amargos de angostura y naranja",
              "zh-CN": " reposado龙舌兰酒，梅斯卡尔酒，龙舌兰蜜，安格斯图拉和橙味苦精",
              "vi": "Rượu tequila reposado, rượu mezcal, mật cây thùa, rượu đắng angostura và cam",
              "tl": "Reposado tequila, mezcal, agave nectar, angostura at orange bitters"
            },
            "price": 16,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "agua-fresca-del-d-a-3",
            "name": {
              "en": "Agua Fresca del Día",
              "es": "Agua Fresca del Día",
              "zh-CN": "鲜果饮",
              "vi": "Nước trái cây tươi trong ngày",
              "tl": "Sariwang Tubig ng Araw"
            },
            "description": {
              "en": "Daily house-made fresh fruit water",
              "es": "Agua fresca de fruta natural hecha en casa del día",
              "zh-CN": "每日自制新鲜水果水",
              "vi": "Nước trái cây tươi tự làm hàng ngày tại nhà hàng",
              "tl": "Araw-araw na gawang-bahay na sariwang tubig ng prutas"
            },
            "price": 6,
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
              "zh-CN": "墨西哥可口可乐",
              "vi": "Coca-Cola Mexico",
              "tl": "Mehikanong Coke"
            },
            "description": {
              "en": "Made with real cane sugar in glass bottle",
              "es": "Elaborada con azúcar de caña real en botella de vidrio",
              "zh-CN": "采用真甘蔗糖制成的玻璃瓶装可乐",
              "vi": "Làm từ đường mía nguyên chất trong chai thủy tinh",
              "tl": "Ginawa gamit ang totoong tubo na asukal sa basong bote"
            },
            "price": 5,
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
    "id": "peli-peli-houston",
    "name": "Peli Peli",
    "city": "Houston",
    "state": "TX",
    "neighborhood": "Galleria / Uptown",
    "zip": "77056",
    "address": "5085 Westheimer Rd",
    "phone": "(713) 439-1235",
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
        "close": "21:00"
      }
    },
    "lastVerified": "2027-01-01",
    "sourceUrl": "https://www.pelipeli.com",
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
            "id": "bobotie-puff-pastry-1",
            "name": {
              "en": "Bobotie & Puff Pastry",
              "es": "Bobotie y Hojaldre",
              "zh-CN": "博博蒂牛肉酥",
              "vi": "Bánh Bobotie và Bánh Ngàn Lớp",
              "tl": "Bobotie at Puff Pastry"
            },
            "description": {
              "en": "Traditional South African spiced ground beef baked with an egg-based topping, served in puff pastry.",
              "es": "Carne picada especiada tradicional de Sudáfrica horneada con cobertura de huevo, servida en hojaldre.",
              "zh-CN": "传统南非香料碎牛肉烤制，配鸡蛋顶层，装在酥皮中。",
              "vi": "Thịt bò xay tẩm gia vị truyền thống Nam Phi nướng với lớp trên bằng trứng, phục vụ trong bánh ngàn lớp.",
              "tl": "Tradisyonal na South African spiced ground beef na niluto na may egg-based topping, inihain sa puff pastry."
            },
            "price": 14.5,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "peli-peli-prawns-2",
            "name": {
              "en": "Peli Peli Prawns",
              "es": "Langostinos Peli Peli",
              "zh-CN": "佩利佩利大虾",
              "vi": "Tôm Sú Peli Peli",
              "tl": "Peli Peli Prawns"
            },
            "description": {
              "en": "Jumbo prawns sautéed in our signature mild peli peli sauce.",
              "es": "Langostinos jumbo salteados en nuestra salsa suave peli peli característicą.",
              "zh-CN": "大虾用我们标志性的温和佩利佩利酱炒制。",
              "vi": "Tôm sú lớn xào với sốt peli peli nhẹ đặc trưng của chúng tôi.",
              "tl": "Jumbo prawns na ginisa sa aming signature mild peli peli sauce."
            },
            "price": 16,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "bacon-wrapped-stuffed-jalapenos-3",
            "name": {
              "en": "Bacon-Wrapped Stuffed Jalapenos",
              "es": "Jalapeños Rellenos Envueltos en Tocino",
              "zh-CN": "培根卷酿墨西哥辣椒",
              "vi": "Ớt Jalapeno Nhồi Quấn Bacon",
              "tl": "Bacon-Wrapped Stuffed Jalapenos"
            },
            "description": {
              "en": "Jalapeños stuffed with cream cheese and sweet chili chicken, wrapped in bacon.",
              "es": "Jalapeños rellenados con queso crema y pollo al chile dulce, envueltos en tocino.",
              "zh-CN": "墨西哥辣椒酿奶油乳酪和甜辣鸡肉，外包培根。",
              "vi": "Ớt Jalapeno nhồi phô mai kem và gà ớt ngọt, quấn thịt xông khói.",
              "tl": "Jalapenos na pinalamanan ng cream cheese at sweet chili chicken, binalot sa bacon."
            },
            "price": 13.5,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "south-african-sosaties-4",
            "name": {
              "en": "South African Sosaties",
              "es": "Sosaties Sudafricanos",
              "zh-CN": "南非烤肉串",
              "vi": "Xiên Thịt Nam Phi Sosaties",
              "tl": "South African Sosaties"
            },
            "description": {
              "en": "Curried chicken skewers marinated in apricot and sweet chili.",
              "es": "Brochetas de pollo al curry marinadas en albaricoque y chile dulce.",
              "zh-CN": "咖喱鸡肉串，用杏子和甜辣酱腌制。",
              "vi": "Xiên gà cari ướp mơ và ớt ngọt.",
              "tl": "Curried chicken skewers na mininate sa apricot at sweet chili."
            },
            "price": 12.5,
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
          "es": "Platos Principales",
          "zh-CN": "主菜",
          "vi": "Món Chính",
          "tl": "Mga Pangunahing Pinggan"
        },
        "items": [
          {
            "id": "espetada-1",
            "name": {
              "en": "Espetada",
              "es": "Espetada",
              "zh-CN": "悬挂烤肉串",
              "vi": "Thịt Xiên Treo Espetada",
              "tl": "Espetada"
            },
            "description": {
              "en": "Hanging skewer of seasoned tenderloin steak dripping with garlic herb butter.",
              "es": "Brocheta colgante de lomo de res sazonado goteando mantequilla de hierbas y ajo.",
              "zh-CN": "悬挂式调味牛里脊串，滴着蒜香草黄油。",
              "vi": "Xiên thịt thăn bò tẩm gia vị treo nhỏ giọt với bơ tỏi thảo mộc.",
              "tl": "Hanging skewer ng seasoned tenderloin steak na may kasamang garlic herb butter."
            },
            "price": 38,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "durban-chicken-curry-2",
            "name": {
              "en": "Durban Chicken Curry",
              "es": "Curry de Pollo Durban",
              "zh-CN": "德班咖喱鸡",
              "vi": "Cà Ri Gà Durban",
              "tl": "Durban Chicken Curry"
            },
            "description": {
              "en": "Traditional South African Indian curry served with yellow rice and sambals.",
              "es": "Curry indio tradicional sudafricano servido con arroz amarillo y sambals.",
              "zh-CN": "传统南非印度咖喱，配黄饭和参巴酱。",
              "vi": "Cà ri kiểu Ấn Độ truyền thống Nam Phi phục vụ với cơm vàng và sambals.",
              "tl": "Tradisyonal na South African Indian curry na inihain na may yellow rice at sambals."
            },
            "price": 24,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "boerewors-platter-3",
            "name": {
              "en": "Boerewors Platter",
              "es": "Plato de Boerewors",
              "zh-CN": "波尔香肠拼盘",
              "vi": "Đĩa Xúc Xích Boerewors",
              "tl": "Boerewors Platter"
            },
            "description": {
              "en": "Traditional South African spiral beef sausage served with chakalaka and pap.",
              "es": "Salchicha de res en espiral tradicional sudafricana servida con chakalaka y pap.",
              "zh-CN": "传统南非螺旋牛肉香肠，配查卡拉卡蔬菜和玉米粥。",
              "vi": "Xúc xích bò xoắn truyền thống Nam Phi phục vụ với chakalaka và pap.",
              "tl": "Tradisyonal na South African spiral beef sausage na inihain na may chakalaka at pap."
            },
            "price": 22,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "peli-peli-stuffed-chicken-4",
            "name": {
              "en": "Peli Peli Stuffed Chicken",
              "es": "Pollo Relleno Peli Peli",
              "zh-CN": "佩利佩利酿鸡胸",
              "vi": "Gà Nhồi Peli Peli",
              "tl": "Peli Peli Stuffed Chicken"
            },
            "description": {
              "en": "Chicken breast stuffed with spinach, feta cheese, and peppadews, topped with peli peli cream sauce.",
              "es": "Pechuga de pollo rellena de espinacas, queso feta y peppadews, cubierta con salsa de crema peli peli.",
              "zh-CN": "鸡胸肉酿菠菜、羊乳酪和甜椒，淋上佩利佩利奶油酱。",
              "vi": "Ức gà nhồi rau bina, phô mai feta và peppadews, phủ sốt kem peli peli.",
              "tl": "Chicken breast na pinalamanan ng spinach, feta cheese, at peppadews, nilagyan ng peli peli cream sauce."
            },
            "price": 26,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "braai-lamb-chops-5",
            "name": {
              "en": "Braai Lamb Chops",
              "es": "Chuletas de Cordero Braai",
              "zh-CN": "巴伊烤羊排",
              "vi": "Sườn Cừu Nướng Braai",
              "tl": "Braai Lamb Chops"
            },
            "description": {
              "en": "South African style grilled lamb chops marinated in traditional herbs and spices.",
              "es": "Chuletas de cordero a la parrilla al estilo sudafricano marinadas en hierbas y especias tradicionales.",
              "zh-CN": "南非风味烤羊排，用传统香草和香料腌制。",
              "vi": "Sườn cừu nướng phong cách Nam Phi ướp các loại thảo mộc và gia vị truyền thống.",
              "tl": "South African style grilled lamb chops na mininate sa traditional herbs at spices."
            },
            "price": 36,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "ostrich-filet-6",
            "name": {
              "en": "Ostrich Filet",
              "es": "Filete de Avestruz",
              "zh-CN": "鸵鸟肉排",
              "vi": "Phi Lê Đà Điểu",
              "tl": "Ostrich Filet"
            },
            "description": {
              "en": "Lean ostrich tenderloin grilled to perfection, served with a berry reduction.",
              "es": "Lomo tierno de avestruz magro asado a la perfección, servido con reducción de bayas.",
              "zh-CN": "精瘦鸵鸟里脊烤至完美，配莓果浓缩汁。",
              "vi": "Thịt thăn đà điểu nạc nướng hoàn hảo, phục vụ với sốt mọng.",
              "tl": "Lean ostrich tenderloin na iniihaw nang perpekto, inihain na may berry reduction."
            },
            "price": 42,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "pan-seared-kingklip-7",
            "name": {
              "en": "Pan-Seared Kingklip",
              "es": "Kingklip Sellado a la Sartén",
              "zh-CN": "煎金克里普鱼",
              "vi": "Cá Kingklip Áp Chảo",
              "tl": "Pan-Seared Kingklip"
            },
            "description": {
              "en": "Traditional South African deep-water white fish pan-seared with lemon butter sauce.",
              "es": "Pescado blanco tradicional de aguas profundas de Sudáfrica sellado a la sartén con salsa de mantequilla y limón.",
              "zh-CN": "传统南非深海白鱼煎至金黄，配柠檬黄油酱。",
              "vi": "Cá trắng nước sâu truyền thống Nam Phi áp chảo với sốt bơ chanh.",
              "tl": "Tradisyonal na South African deep-water white fish na pan-seared na may lemon butter sauce."
            },
            "price": 32,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "ribeye-steak-8",
            "name": {
              "en": "Ribeye Steak",
              "es": "Bife de Chorizo / Ribeye",
              "zh-CN": "肋眼牛排",
              "vi": "Bít Tết Ribeye",
              "tl": "Ribeye Steak"
            },
            "description": {
              "en": "14oz Certified Angus Beef ribeye grilled over an open flame.",
              "es": "Ribeye de res Certified Angus Beef de 14 oz a la parrilla a fuego abierto.",
              "zh-CN": "14盎司认证安格斯牛肉肋眼，明火烤制。",
              "vi": "Bít tết ribeye Thịt Bò Angus Chứng Nhận 14oz nướng trên lửa mở.",
              "tl": "14oz Certified Angus Beef ribeye na iniihaw sa bukas na apoy."
            },
            "price": 44,
            "dietaryTags": [
              "gluten-free"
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
          "vi": "Tráng Miệng",
          "tl": "Mga Dessert"
        },
        "items": [
          {
            "id": "malva-pudding-1",
            "name": {
              "en": "Malva Pudding",
              "es": "Pudín Malva",
              "zh-CN": "马尔瓦布丁",
              "vi": "Bánh Pudding Malva",
              "tl": "Malva Pudding"
            },
            "description": {
              "en": "Sweet spongy apricot pudding served warm with vanilla bean custard.",
              "es": "Dulce pudín esponjoso de albaricoque servido tibio con natilla de vainilla.",
              "zh-CN": "甜美松软的杏酱布丁，温热上桌，配香草豆蛋奶酱。",
              "vi": "Bánh pudding mơ xốp ngọt phục vụ ấm với kem vani.",
              "tl": "Matamis at malambot na apricot pudding na inihain nang mainit na may vanilla bean custard."
            },
            "price": 9.5,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "milktart-2",
            "name": {
              "en": "Milktart",
              "es": "Tarta de Leche",
              "zh-CN": "南非牛奶挞",
              "vi": "Bánh Tart Sữa",
              "tl": "Milktart"
            },
            "description": {
              "en": "Traditional South African sweet pastry crust filled with a creamy milk custard dusted with cinnamon.",
              "es": "Costra de hojaldre dulce tradicional sudafricana rellena de una natilla de leche cremosa espolvoreada con canela.",
              "zh-CN": "传统南非甜酥皮挞底，填满奶油牛奶蛋糊，撒上肉桂粉。",
              "vi": "Vỏ bánh ngọt truyền thống Nam Phi nhân kem sữa rắc bột quế.",
              "tl": "Tradisyonal na South African sweet pastry crust na puno ng creamy milk custard na may pulbos na cinnamon."
            },
            "price": 8.5,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "chocolate-volcano-3",
            "name": {
              "en": "Chocolate Volcano",
              "es": "Volcán de Chocolate",
              "zh-CN": "巧克力熔岩蛋糕",
              "vi": "Bánh Núi Lửa Sô Cô La",
              "tl": "Chocolate Volcano"
            },
            "description": {
              "en": "Warm chocolate cake with a molten chocolate center, served with vanilla ice cream.",
              "es": "Pastel de chocolate tibio con centro de chocolate fundido, servido con helado de vainilla.",
              "zh-CN": "温热巧克力蛋糕配流心巧克力中心，附带香草冰淇淋。",
              "vi": "Bánh sô cô la ấm với nhân sô cô la chảy, phục vụ kèm kem vani.",
              "tl": "Mainit na chocolate cake na may natunaw na chocolate center, inihain na may vanilla ice cream."
            },
            "price": 10,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "koeksisters-4",
            "name": {
              "en": "Koeksisters",
              "es": "Koeksisters",
              "zh-CN": "南非蜜糖麻花",
              "vi": "Bánh Koeksisters",
              "tl": "Koeksisters"
            },
            "description": {
              "en": "Traditional South African braided dough pastry infused with syrup and spices.",
              "es": "Pastelería de masa trenzada tradicional sudafricana infusionada con almíbar y especias.",
              "zh-CN": "传统南非辫子面团糕点，浸泡在糖浆和香料中。",
              "vi": "Bánh bột nhào bện truyền thống Nam Phi ngấm si rô và gia vị.",
              "tl": "Tradisyonal na South African braided dough pastry na may syrup at spices."
            },
            "price": 7.5,
            "dietaryTags": [
              "vegetarian"
            ],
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
            "id": "chakalaka-pap-1",
            "name": {
              "en": "Chakalaka & Pap",
              "es": "Chakalaka y Pap",
              "zh-CN": "查卡拉卡蔬菜配玉米粥",
              "vi": "Chakalaka và Pap",
              "tl": "Chakalaka at Pap"
            },
            "description": {
              "en": "Traditional spiced vegetable relish served with white corn maize meal.",
              "es": "Salsa de verduras especiada tradicional servida con harina de maíz blanco.",
              "zh-CN": "传统香料蔬菜什锦酱，配白玉米粉粥。",
              "vi": "Món rau củ trộn gia vị truyền thống phục vụ với bột ngô trắng.",
              "tl": "Tradisyonal na spiced vegetable relish na inihain na may white corn maize meal."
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
            "id": "sweet-potato-mash-2",
            "name": {
              "en": "Sweet Potato Mash",
              "es": "Puré de Boniato",
              "zh-CN": "红薯泥",
              "vi": "Khoai Lang Nghiền",
              "tl": "Sweet Potato Mash"
            },
            "description": {
              "en": "Creamy whipped sweet potatoes with a hint of cinnamon and brown sugar.",
              "es": "Camotes batidos cremosos con un toque de canela y azúcar morena.",
              "zh-CN": "绵密打发红薯泥，带有一丝肉桂和红糖味。",
              "vi": "Khoai lang đánh kem mịn với chút quế và đường nâu.",
              "tl": "Creamy whipped sweet potatoes na may kaunting cinnamon at brown sugar."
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
            "id": "peli-peli-fries-3",
            "name": {
              "en": "Peli Peli Fries",
              "es": "Papas Fritas Peli Peli",
              "zh-CN": "佩利佩利薯条",
              "vi": "Khoai Tây Chiên Peli Peli",
              "tl": "Peli Peli Fries"
            },
            "description": {
              "en": "Crispy french fries tossed in our signature peli peli seasoning.",
              "es": "Papas fritas crujientes sazonadas con nuestro condimento característico peli peli.",
              "zh-CN": "香脆薯条，裹上我们标志性的佩利佩利调味料。",
              "vi": "Khoai tây chiên giòn xóc với gia vị peli peli đặc trưng của chúng tôi.",
              "tl": "Malutong na french fries na hinaluan ng aming signature peli peli seasoning."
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
            "id": "garlic-bread-4",
            "name": {
              "en": "Garlic Bread",
              "es": "Pan de Ajo",
              "zh-CN": "大蒜面包",
              "vi": "Bánh Mì Tơ",
              "tl": "Garlic Bread"
            },
            "description": {
              "en": "Freshly baked bread brushed with rich garlic and herb butter.",
              "es": "Pan recién horneado untado con rica mantequilla de ajo y hierbas.",
              "zh-CN": "新鲜出炉的面包，刷上浓郁的蒜香草黄油。",
              "vi": "Bánh mì mới nướng phết bơ tỏi và thảo mộc đậm đà.",
              "tl": "Sariwang lutong tinapay na pinahiran ng masaganang garlic at herb butter."
            },
            "price": 5,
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
    "id": "truluck-s-ocean-s-finest-seafood-and-crab-houston",
    "name": "Truluck's Ocean's Finest Seafood and Crab",
    "city": "Houston",
    "state": "TX",
    "neighborhood": "Galleria / Uptown",
    "zip": "77056",
    "address": "5350 Westheimer Rd",
    "phone": "(713) 783-7270",
    "openingHours": {
      "mon": {
        "open": "16:30",
        "close": "21:00"
      },
      "tue": {
        "open": "16:30",
        "close": "21:00"
      },
      "wed": {
        "open": "16:30",
        "close": "21:00"
      },
      "thu": {
        "open": "16:30",
        "close": "21:00"
      },
      "fri": {
        "open": "16:30",
        "close": "22:00"
      },
      "sat": {
        "open": "16:30",
        "close": "22:00"
      },
      "sun": {
        "open": "16:00",
        "close": "21:00"
      }
    },
    "lastVerified": "2027-01-01",
    "sourceUrl": "https://trulucks.com/locations/houston-texas/",
    "isPlaceholder": false,
    "categories": [
      {
        "id": "first-course-1",
        "name": {
          "en": "First Course",
          "es": "Primer Plato",
          "zh-CN": "头盘",
          "vi": "Món Khai Vị",
          "tl": "Unang Kurso"
        },
        "items": [
          {
            "id": "prime-beef-meatballs-1",
            "name": {
              "en": "Prime Beef Meatballs",
              "es": "Albóndigas de Res Prime",
              "zh-CN": "优选牛肉丸",
              "vi": "Thịt Viên Bò Thượng Hạng",
              "tl": "Prime Beef Meatballs"
            },
            "description": {
              "en": "Sherry-mushroom cream sauce",
              "es": "Salsa de crema de jerez y champiñones",
              "zh-CN": "雪莉酒蘑菇奶油酱",
              "vi": "Sốt kem rượu sherry và nấm",
              "tl": "Sherry-mushroom cream sauce"
            },
            "price": 24,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "jumbo-lump-crab-cake-2",
            "name": {
              "en": "Jumbo Lump Crab Cake",
              "es": "Pastel de Jaiba Colosal",
              "zh-CN": "巨型珍宝蟹饼",
              "vi": "Bánh Cua Khổng Lồ",
              "tl": "Jumbo Lump Crab Cake"
            },
            "description": {
              "en": "Dilly mustard sauce, Cajun coleslaw",
              "es": "Salsa de mostaza con eneldo, ensalada de repollo Cajun",
              "zh-CN": "刁草芥末酱，卡津卷心菜沙拉",
              "vi": "Sốt mù tạt thì là, salad bắp cải Cajun",
              "tl": "Dilly mustard sauce, Cajun coleslaw"
            },
            "price": 31,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "prime-beef-tartare-3",
            "name": {
              "en": "Prime Beef Tartare",
              "es": "Tartar de Res Prime",
              "zh-CN": "优选牛肉塔塔",
              "vi": "Bò Tartare Thượng Hạng",
              "tl": "Prime Beef Tartare"
            },
            "description": {
              "en": "Hand-chopped filet mignon, quail egg, capers, toasted brioche",
              "es": "Filete mignon picado a mano, huevo de codorniz, alcaparras, brioche tostado",
              "zh-CN": "手工切碎菲力牛排，鹌鹑蛋，酸豆，烤布里欧修面包",
              "vi": "Thịt thăn bò băm thủ công, trứng cút, nụ bạch hoa, bánh brioche nướng",
              "tl": "Hand-chopped filet mignon, quail egg, capers, toasted brioche"
            },
            "price": 29,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "oysters-on-the-half-shell-4",
            "name": {
              "en": "Oysters on the Half Shell",
              "es": "Ostras en su Concha",
              "zh-CN": "半壳生蚝",
              "vi": "Hàu Sống Nửa Vỏ",
              "tl": "Oysters on the Half Shell"
            },
            "description": {
              "en": "Cocktail sauce, mignonette, fresh horseradish",
              "es": "Salsa cóctel, mignonette, rábano picante fresco",
              "zh-CN": "鸡尾酒酱，红葱头醋汁，新鲜辣根",
              "vi": "Sốt cocktail, sốt mignonette, cải ngựa tươi",
              "tl": "Cocktail sauce, mignonette, fresh horseradish"
            },
            "price": 26,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "ahi-tuna-tartare-5",
            "name": {
              "en": "Ahi Tuna Tartare",
              "es": "Tartar de Atún Ahi",
              "zh-CN": "阿希金枪鱼塔塔",
              "vi": "Cá Ngừ Ahi Tartare",
              "tl": "Ahi Tuna Tartare"
            },
            "description": {
              "en": "Avocado, ginger, sesame, wonton crisps",
              "es": "Aguacate, jengibre, sésamo, crujientes de wonton",
              "zh-CN": "牛油果，生姜，芝麻，馄饨脆片",
              "vi": "Bơ, gừng, mè, bánh hoành thánh chiên giòn",
              "tl": "Avocado, ginger, sesame, wonton crisps"
            },
            "price": 28,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "steamed-prince-edward-island-mussels-6",
            "name": {
              "en": "Steamed Prince Edward Island Mussels",
              "es": "Mejillones de la Isla del Príncipe Eduardo al Vapor",
              "zh-CN": "蒸爱德华王子岛青口贝",
              "vi": "Vẹm Đảo Prince Edward Hấp",
              "tl": "Steamed Prince Edward Island Mussels"
            },
            "description": {
              "en": "White wine, garlic, shallots, grilled bread",
              "es": "Vino blanco, ajo, chalotes, pan a la parrilla",
              "zh-CN": "白葡萄酒，大蒜，红葱头，烤面包",
              "vi": "Vang trắng, tỏi, hành tím, bánh mì nướng",
              "tl": "White wine, garlic, shallots, grilled bread"
            },
            "price": 23,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          }
        ]
      },
      {
        "id": "soup-salads-2",
        "name": {
          "en": "Soup & Salads",
          "es": "Sopa y Ensaladas",
          "zh-CN": "汤与沙拉",
          "vi": "Súp & Salad",
          "tl": "Sabaw at Mga Salad"
        },
        "items": [
          {
            "id": "south-african-lobster-bisque-1",
            "name": {
              "en": "South African Lobster Bisque",
              "es": "Bisque de Langosta de Sudáfrica",
              "zh-CN": "南非龙虾浓汤",
              "vi": "Súp Kem Tôm Hùm Nam Phi",
              "tl": "South African Lobster Bisque"
            },
            "description": {
              "en": "Rich lobster broth, cream, a splash of sherry",
              "es": "Caldo rico de langosta, crema, un toque de jerez",
              "zh-CN": "浓郁龙虾高汤，奶油，少许雪莉酒",
              "vi": "Nước dùng tôm hùm đậm đà, kem, chút rượu sherry",
              "tl": "Rich lobster broth, cream, a splash of sherry"
            },
            "price": 19,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "truluck-s-caesar-salad-2",
            "name": {
              "en": "Truluck's Caesar Salad",
              "es": "Ensalada César Truluck's",
              "zh-CN": "Truluck's凯撒沙拉",
              "vi": "Salad Caesar Truluck's",
              "tl": "Truluck's Caesar Salad"
            },
            "description": {
              "en": "Romaine hearts, parmesan, garlic croutons, house dressing",
              "es": "Corazones de lechuga romana, parmesano, picatostes de ajo, aderezo de la casa",
              "zh-CN": "罗马生菜心，帕玛森芝士，大蒜面包丁，自制酱汁",
              "vi": "Xà lách romaine, phô mai parmesan, bánh mì nướng tỏi, sốt đặc biệt",
              "tl": "Romaine hearts, parmesan, garlic croutons, house dressing"
            },
            "price": 16,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "classic-wedge-salad-3",
            "name": {
              "en": "Classic Wedge Salad",
              "es": "Ensalada Wedge Clásica",
              "zh-CN": "经典冰山生菜沙拉",
              "vi": "Salad Xà Lách Iceberg Cổ Điển",
              "tl": "Classic Wedge Salad"
            },
            "description": {
              "en": "Iceberg lettuce, bacon, tomatoes, blue cheese dressing",
              "es": "Lechuga iceberg, tocino, tomates, aderezo de queso azul",
              "zh-CN": "冰山生菜，培根，番茄，蓝纹奶酪酱",
              "vi": "Xà lách iceberg, thịt xông khói, cà chua, sốt phô mai xanh",
              "tl": "Iceberg lettuce, bacon, tomatoes, blue cheese dressing"
            },
            "price": 17,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "sonoma-greens-salad-4",
            "name": {
              "en": "Sonoma Greens Salad",
              "es": "Ensalada Sonoma Greens",
              "zh-CN": "索诺玛绿叶沙拉",
              "vi": "Salad Rau Xanh Sonoma",
              "tl": "Sonoma Greens Salad"
            },
            "description": {
              "en": "Local greens, spicy pecans, goat cheese, apples, champagne vinaigrette",
              "es": "Verdes locales, pacanas picantes, queso de cabra, manzanas, vinagreta de champaña",
              "zh-CN": "本地绿叶菜，香辣山核桃，山羊奶酪，苹果，香槟油醋汁",
              "vi": "Rau xanh địa phương, hồ đào cay, phô mai dê, táo, sốt giấm champagne",
              "tl": "Local greens, spicy pecans, goat cheese, apples, champagne vinaigrette"
            },
            "price": 16,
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
        "id": "fresh-catch-seafood-3",
        "name": {
          "en": "Fresh Catch & Seafood",
          "es": "Pesca Fresca y Mariscos",
          "zh-CN": "鲜鱼与海鲜",
          "vi": "Hải Sản Tươi Sống",
          "tl": "Sariwang Huli at Seafood"
        },
        "items": [
          {
            "id": "miso-glazed-chilean-sea-bass-1",
            "name": {
              "en": "Miso-Glazed Chilean Sea Bass",
              "es": "Lubina Chilena Glaseada con Miso",
              "zh-CN": "味噌智利海鲈鱼",
              "vi": "Cá Tuyển Chile Sốt Miso",
              "tl": "Miso-Glazed Chilean Sea Bass"
            },
            "description": {
              "en": "Emmer wheat, shiitake mushrooms, baby bok choy, broth",
              "es": "Trigo emmer, champiñones shiitake, baby bok choy, caldo",
              "zh-CN": "二粒小麦，香菇，小白菜，高汤",
              "vi": "Lúa mì emmer, nấm hương, cải chip non, nước dùng",
              "tl": "Emmer wheat, shiitake mushrooms, baby bok choy, broth"
            },
            "price": 62,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "pan-seared-salmon-2",
            "name": {
              "en": "Pan-Seared Salmon",
              "es": "Salmón Sellado a la Sartén",
              "zh-CN": "煎三文鱼",
              "vi": "Cá Hồi Áp Chảo",
              "tl": "Pan-Seared Salmon"
            },
            "description": {
              "en": "Sustainable salmon, seasonal preparation and accompaniment",
              "es": "Salmón sostenible, preparación y acompañamiento de temporada",
              "zh-CN": "可持续三文鱼，季节性烹制与配菜",
              "vi": "Cá hồi bền vững, cách chế biến và món ăn kèm theo mùa",
              "tl": "Sustainable salmon, seasonal preparation and accompaniment"
            },
            "price": 48,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "pan-seared-diver-scallops-3",
            "name": {
              "en": "Pan-Seared Diver Scallops",
              "es": "Vieiras de Buceo Selladas",
              "zh-CN": "煎潜水海扇贝",
              "vi": "Sò Điệp Áp Chảo",
              "tl": "Pan-Seared Diver Scallops"
            },
            "description": {
              "en": "Creamy parmesan risotto, sweet corn, truffle reduction",
              "es": "Risotto cremoso de parmesano, maíz dulce, reducción de trufa",
              "zh-CN": "奶油帕玛森意饭，甜玉米，松露浓缩汁",
              "vi": "Risotto phô mai parmesan kem, bắp ngọt, sốt truffle cô đặc",
              "tl": "Creamy parmesan risotto, sweet corn, truffle reduction"
            },
            "price": 54,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "south-african-lobster-tail-4",
            "name": {
              "en": "South African Lobster Tail",
              "es": "Cola de Langosta de Sudáfrica",
              "zh-CN": "南非龙虾尾",
              "vi": "Đuôi Tôm Hùm Nam Phi",
              "tl": "South African Lobster Tail"
            },
            "description": {
              "en": "Broiled, drawn butter, lemon",
              "es": "Asado, mantequilla derretida, limón",
              "zh-CN": "烤，溶化黄油，柠檬",
              "vi": "Nướng lò, bơ tan chảy, chanh",
              "tl": "Broiled, drawn butter, lemon"
            },
            "price": 85,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "jumbo-florida-stone-crab-claws-5",
            "name": {
              "en": "Jumbo Florida Stone Crab Claws",
              "es": "Pinzas de Cangrejo Moro Gigantes de Florida",
              "zh-CN": "佛罗里达巨型石蟹爪",
              "vi": "Càng Cua Đá Florida Khổng Lồ",
              "tl": "Jumbo Florida Stone Crab Claws"
            },
            "description": {
              "en": "Pre-cracked, mustard sauce, iced",
              "es": "Pre-agrietadas, salsa de mostaza, en hielo",
              "zh-CN": "已敲开，芥末酱，冰镇",
              "vi": "Đã đập vỏ sẵn, sốt mù tạt, ướp đá",
              "tl": "Pre-cracked, mustard sauce, iced"
            },
            "price": null,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          }
        ]
      },
      {
        "id": "steaks-chops-4",
        "name": {
          "en": "Steaks & Chops",
          "es": "Carnes y Chuletas",
          "zh-CN": "牛排与排类",
          "vi": "Bít Tết & Sườn Cừu",
          "tl": "Mga Steaks at Chops"
        },
        "items": [
          {
            "id": "prime-filet-mignon-8-oz-1",
            "name": {
              "en": "Prime Filet Mignon 8 oz",
              "es": "Filet Mignon Prime 8 oz",
              "zh-CN": "优选菲力牛排 8盎司",
              "vi": "Thịt Thăn Bò Thượng Hạng 8 oz",
              "tl": "Prime Filet Mignon 8 oz"
            },
            "description": {
              "en": "Center-cut, incredibly tender, broiled to perfection",
              "es": "Corte central, increíblemente tierno, asado a la perfección",
              "zh-CN": "中心切块，极其鲜嫩，完美烤制",
              "vi": "Cắt phần giữa, cực kỳ mềm, nướng hoàn hảo",
              "tl": "Center-cut, incredibly tender, broiled to perfection"
            },
            "price": 58,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "prime-bone-in-ribeye-18-oz-2",
            "name": {
              "en": "Prime Bone-In Ribeye 18 oz",
              "es": "Ribeye con Hueso Prime 18 oz",
              "zh-CN": "优选带骨肋眼牛排 18盎司",
              "vi": "Bít Tết Sườn Bò Thượng Hạng Có Xương 18 oz",
              "tl": "Prime Bone-In Ribeye 18 oz"
            },
            "description": {
              "en": "Rich, marbled, full-flavored",
              "es": "Rico, marmoleado, lleno de sabor",
              "zh-CN": "丰富油花，风味浓郁",
              "vi": "Đậm đà, nhiều vân mỡ, hương vị đậm đà",
              "tl": "Rich, marbled, full-flavored"
            },
            "price": 76,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "prime-new-york-strip-14-oz-3",
            "name": {
              "en": "Prime New York Strip 14 oz",
              "es": "New York Strip Prime 14 oz",
              "zh-CN": "优选纽约客牛排 14盎司",
              "vi": "Bít Tết New York Strip Thượng Hạng 14 oz",
              "tl": "Prime New York Strip 14 oz"
            },
            "description": {
              "en": "Firm texture, rich beef flavor",
              "es": "Textura firme, rico sabor a carne",
              "zh-CN": "肉质紧实，浓郁牛肉风味",
              "vi": "Kết cấu săn chắc, hương vị thịt bò đậm đà",
              "tl": "Firm texture, rich beef flavor"
            },
            "price": 68,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "american-wagyu-filet-6-oz-4",
            "name": {
              "en": "American Wagyu Filet 6 oz",
              "es": "Filete Wagyu Americano 6 oz",
              "zh-CN": "美国和牛菲力 6盎司",
              "vi": "Thịt Thăn Bò Wagyu Mỹ 6 oz",
              "tl": "American Wagyu Filet 6 oz"
            },
            "description": {
              "en": "Exceptional marbling and melt-in-your-mouth tenderness",
              "es": "Marmoleado excepcional y ternura que se deshace en la boca",
              "zh-CN": "卓越的油花分布，入口即化",
              "vi": "Vân mỡ tuyệt hảo và mềm tan trong miệng",
              "tl": "Exceptional marbling and melt-in-your-mouth tenderness"
            },
            "price": 89,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          }
        ]
      },
      {
        "id": "accompaniments-5",
        "name": {
          "en": "Accompaniments",
          "es": "Acompañamientos",
          "zh-CN": "配菜",
          "vi": "Món Ăn Kèm",
          "tl": "Mga Pampasagana"
        },
        "items": [
          {
            "id": "creamed-spinach-1",
            "name": {
              "en": "Creamed Spinach",
              "es": "Espinacas a la Crema",
              "zh-CN": "奶油菠菜",
              "vi": "Rau Bina Trộn Kem",
              "tl": "Creamed Spinach"
            },
            "description": {
              "en": "Béchamel, parmesan, garlic",
              "es": "Bechamel, parmesano, ajo",
              "zh-CN": "白酱，帕玛森芝士，大蒜",
              "vi": "Sốt béchamel, phô mai parmesan, tỏi",
              "tl": "Béchamel, parmesan, garlic"
            },
            "price": 15,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "au-gratin-potatoes-2",
            "name": {
              "en": "Au Gratin Potatoes",
              "es": "Papas Gratinadas",
              "zh-CN": "芝士焗土豆",
              "vi": "Khoai Tây Phô Mai Đút Lò",
              "tl": "Au Gratin Potatoes"
            },
            "description": {
              "en": "Gruyere, cheddar, cream, crispy shallots",
              "es": "Gruyère, cheddar, crema, chalotes crujientes",
              "zh-CN": "格鲁耶尔芝士，切达芝士，奶油，香脆红葱头",
              "vi": "Phô mai gruyere, cheddar, kem, hành tím chiên giòn",
              "tl": "Gruyere, cheddar, cream, crispy shallots"
            },
            "price": 16,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "truffled-mac-cheese-3",
            "name": {
              "en": "Truffled Mac & Cheese",
              "es": "Mac & Cheese con Trufa",
              "zh-CN": "松露芝士通心粉",
              "vi": "Mì Macaroni Phô Mai Truffle",
              "tl": "Truffled Mac & Cheese"
            },
            "description": {
              "en": "Cavatappi pasta, rich cheese sauce, black truffle",
              "es": "Pasta cavatappi, salsa de queso rica, trufa negra",
              "zh-CN": "螺旋通心粉，浓郁芝士酱，黑松露",
              "vi": "Mì cavatappi, sốt phô mai đậm đà, nấm truffle đen",
              "tl": "Cavatappi pasta, rich cheese sauce, black truffle"
            },
            "price": 18,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "roasted-brussels-sprouts-4",
            "name": {
              "en": "Roasted Brussels Sprouts",
              "es": "Coles de Bruselas Asadas",
              "zh-CN": "烤抱子甘蓝",
              "vi": "Bắp Cải Tí Hon Nướng",
              "tl": "Roasted Brussels Sprouts"
            },
            "description": {
              "en": "Bacon jam, aged parmesan",
              "es": "Mermelada de tocino, parmesano añejo",
              "zh-CN": "培根果酱，陈年帕玛森芝士",
              "vi": "Mứt thịt xông khói, phô mai parmesan ủ lâu năm",
              "tl": "Bacon jam, aged parmesan"
            },
            "price": 15,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "jumbo-asparagus-5",
            "name": {
              "en": "Jumbo Asparagus",
              "es": "Espárragos Gigantes",
              "zh-CN": "巨型芦笋",
              "vi": "Măng Tây Lớn",
              "tl": "Jumbo Asparagus"
            },
            "description": {
              "en": "Grilled or steamed, hollandaise or extra virgin olive oil",
              "es": "A la parrilla o al vapor, holandesa o aceite de oliva virgen extra",
              "zh-CN": "烤或蒸，荷兰酱或特级初榨橄榄油",
              "vi": "Nướng hoặc hấp, sốt hollandaise hoặc dầu ô liu nguyên chất",
              "tl": "Grilled or steamed, hollandaise or extra virgin olive oil"
            },
            "price": 15,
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
  }
];
