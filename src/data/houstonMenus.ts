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
    "id": "miss-carousel-houston",
    "name": "Miss Carousel",
    "city": "Houston",
    "state": "TX",
    "neighborhood": "EaDo",
    "zip": "77003",
    "address": "2490 McKinney St",
    "phone": "(713) 374-5948",
    "openingHours": {
      "mon": null,
      "tue": {
        "open": "16:00",
        "close": "00:00"
      },
      "wed": {
        "open": "16:00",
        "close": "00:00"
      },
      "thu": {
        "open": "16:00",
        "close": "00:00"
      },
      "fri": {
        "open": "16:00",
        "close": "02:00"
      },
      "sat": {
        "open": "16:00",
        "close": "02:00"
      },
      "sun": {
        "open": "12:00",
        "close": "22:00"
      }
    },
    "lastVerified": "2027-01-01",
    "sourceUrl": "https://www.misscarouselhtx.com/",
    "isPlaceholder": false,
    "categories": [
      {
        "id": "cocktails-1",
        "name": {
          "en": "Cocktails",
          "es": "Cocteles",
          "zh-CN": "鸡尾酒",
          "vi": "Cocktail",
          "tl": "Mga Koktelyl"
        },
        "items": [
          {
            "id": "carousel-mule-1",
            "name": {
              "en": "Carousel Mule",
              "es": "Carousel Mule",
              "zh-CN": "旋转木马骡子",
              "vi": "Carousel Mule",
              "tl": "Carousel Mule"
            },
            "description": {
              "en": "Vodka, fresh lime juice, ginger beer.",
              "es": "Vodka, jugo de lima fresco, cerveza de jengibre.",
              "zh-CN": "伏特加，鲜青柠汁，姜汁啤酒。",
              "vi": "Vodka, nước cốt chanh tươi, bia gừng.",
              "tl": "Vodka, sariwang katas ng dayap, ginger beer."
            },
            "price": 12,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "eado-old-fashioned-2",
            "name": {
              "en": "EaDo Old Fashioned",
              "es": "EaDo Old Fashioned",
              "zh-CN": "东区老式鸡尾酒",
              "vi": "EaDo Old Fashioned",
              "tl": "EaDo Old Fashioned"
            },
            "description": {
              "en": "Bourbon, demerara syrup, angostura bitters, orange peel.",
              "es": "Bourbon, jarabe de demerara, amargo de angostura, cáscara de naranja.",
              "zh-CN": "波本威士忌，demerara糖浆，安格ostura苦精，橙皮。",
              "vi": "Bourbon, siro demerara, rượu đắng angostura, vỏ cam.",
              "tl": "Bourbon, demerara syrup, angostura bitters, balat ng kahel."
            },
            "price": 14,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "spicy-margarita-3",
            "name": {
              "en": "Spicy Margarita",
              "es": "Margarita Picante",
              "zh-CN": "辣玛格丽特",
              "vi": "Margarita Cay",
              "tl": "Maanghang na Margarita"
            },
            "description": {
              "en": "Tequila, triple sec, lime, agave, jalapeño.",
              "es": "Tequila, triple sec, lima, agave, jalapeño.",
              "zh-CN": "龙舌兰酒，君度橙酒，青柠，龙舌兰蜜，墨西哥胡椒。",
              "vi": "Rượu tequila, triple sec, chanh, agave, ớt jalapeño.",
              "tl": "Tequila, triple sec, dayap, agave, jalapeño."
            },
            "price": 13,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "french-75-4",
            "name": {
              "en": "French 75",
              "es": "French 75",
              "zh-CN": "法式75",
              "vi": "French 75",
              "tl": "French 75"
            },
            "description": {
              "en": "Gin, lemon juice, simple syrup, sparkling wine.",
              "es": "Ginebra, jugo de limón, jarabe simple, vino espumoso.",
              "zh-CN": "金酒，柠檬汁，简单糖浆，起泡酒。",
              "vi": "Gin, nước cốt chanh, siro đường, rượu vang sủi.",
              "tl": "Gin, katas ng lemon, simpleng syrup, sparkling wine."
            },
            "price": 13,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "negroni-5",
            "name": {
              "en": "Negroni",
              "es": "Negroni",
              "zh-CN": "尼格罗尼",
              "vi": "Negroni",
              "tl": "Negroni"
            },
            "description": {
              "en": "Gin, campari, sweet vermouth.",
              "es": "Ginebra, campari, vermut dulce.",
              "zh-CN": "金酒，金巴利，甜味美酒。",
              "vi": "Gin, campari, vermouth ngọt.",
              "tl": "Gin, campari, sweet vermouth."
            },
            "price": 13,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "paloma-6",
            "name": {
              "en": "Paloma",
              "es": "Paloma",
              "zh-CN": "帕洛玛",
              "vi": "Paloma",
              "tl": "Paloma"
            },
            "description": {
              "en": "Tequila, grapefruit soda, lime, salt rim.",
              "es": "Tequila, refresco de toronja, lima, borde de sal.",
              "zh-CN": "龙舌兰酒，葡萄柚苏打水，青柠，盐边。",
              "vi": "Rượu tequila, soda bưởi, chanh, viền muối.",
              "tl": "Tequila, soda ng suha, dayap, asin sa gilid."
            },
            "price": 12,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "aperol-spritz-7",
            "name": {
              "en": "Aperol Spritz",
              "es": "Aperol Spritz",
              "zh-CN": "阿佩罗Spritz",
              "vi": "Aperol Spritz",
              "tl": "Aperol Spritz"
            },
            "description": {
              "en": "Aperol, prosecco, club soda, orange slice.",
              "es": "Aperol, prosecco, agua con gas, rodaja de naranja.",
              "zh-CN": "阿佩罗，普罗塞克起泡酒，苏打水，橙片。",
              "vi": "Aperol, prosecco, soda, lát cam.",
              "tl": "Aperol, prosecco, club soda, hiwa ng kahel."
            },
            "price": 12,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "espresso-martini-8",
            "name": {
              "en": "Espresso Martini",
              "es": "Espresso Martini",
              "zh-CN": "浓缩咖啡马提尼",
              "vi": "Espresso Martini",
              "tl": "Espresso Martini"
            },
            "description": {
              "en": "Vodka, coffee liqueur, espresso, simple syrup.",
              "es": "Vodka, licor de café, espresso, jarabe simple.",
              "zh-CN": "伏特加，咖啡利口酒，浓缩咖啡，简单糖浆。",
              "vi": "Vodka, rượu mùi cà phê, espresso, siro đường.",
              "tl": "Vodka, coffee liqueur, espresso, simpleng syrup."
            },
            "price": 14,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "paper-plane-9",
            "name": {
              "en": "Paper Plane",
              "es": "Paper Plane",
              "zh-CN": "纸飞机",
              "vi": "Paper Plane",
              "tl": "Paper Plane"
            },
            "description": {
              "en": "Bourbon, aperol, amaro nonino, lemon juice.",
              "es": "Bourbon, aperol, amaro nonino, jugo de limón.",
              "zh-CN": "波本威士忌，阿佩罗，阿玛罗诺尼诺，柠檬汁。",
              "vi": "Bourbon, aperol, amaro nonino, nước cốt chanh.",
              "tl": "Bourbon, aperol, amaro nonino, katas ng lemon."
            },
            "price": 14,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "dark-and-stormy-10",
            "name": {
              "en": "Dark and Stormy",
              "es": "Dark and Stormy",
              "zh-CN": "黑暗风暴",
              "vi": "Dark and Stormy",
              "tl": "Dark and Stormy"
            },
            "description": {
              "en": "Dark rum, ginger beer, lime.",
              "es": "Ron oscuro, cerveza de jengibre, lima.",
              "zh-CN": "黑朗姆酒，姜汁啤酒，青柠。",
              "vi": "Rum đen, bia gừng, chanh.",
              "tl": "Dark rum, ginger beer, dayap."
            },
            "price": 12,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          }
        ]
      },
      {
        "id": "small-bites-2",
        "name": {
          "en": "Small Bites",
          "es": "Bocadillos",
          "zh-CN": "小吃",
          "vi": "Đồ ăn nhẹ",
          "tl": "Maliit na Pagkain"
        },
        "items": [
          {
            "id": "truffle-fries-1",
            "name": {
              "en": "Truffle Fries",
              "es": "Papas Fritas con Trufa",
              "zh-CN": "松露薯条",
              "vi": "Khoai tây chiên sốt nấm truffle",
              "tl": "Truffle Fries"
            },
            "description": {
              "en": "Crispy fries tossed in truffle oil, parmesan, herbs.",
              "es": "Papas fritas crujientes con aceite de trufa, parmesano, hierbas.",
              "zh-CN": "酥脆薯条拌松露油，帕玛森干酪，香草。",
              "vi": "Khoai tây chiên giòn trộn dầu nấm truffle, phô mai parmesan, thảo mộc.",
              "tl": "Malutong na fries na may truffle oil, parmesan, mga damo."
            },
            "price": 9,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "charcuterie-board-2",
            "name": {
              "en": "Charcuterie Board",
              "es": "Tabla de Embutidos",
              "zh-CN": "冷盘拼盘",
              "vi": "Mâm đồ nguội",
              "tl": "Charcuterie Board"
            },
            "description": {
              "en": "Selection of cured meats, artisan cheeses, crackers, accompaniments.",
              "es": "Selección de carnes curadas, quesos artesanales, galletas, acompañamientos.",
              "zh-CN": "精选腌肉，手工奶酪，苏打饼干，配菜。",
              "vi": "Tuyển tập thịt xông khói, phô mai thủ công, bánh quy, món ăn kèm.",
              "tl": "Pagpipilian ng mga cured meat, artisan cheese, crackers, mga palamuti."
            },
            "price": 22,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "hummus-plate-3",
            "name": {
              "en": "Hummus Plate",
              "es": "Plato de Hummus",
              "zh-CN": "鹰嘴豆泥盘",
              "vi": "Đĩa sốt đậu gà",
              "tl": "Hummus Plate"
            },
            "description": {
              "en": "Traditional hummus served with warm pita and fresh vegetables.",
              "es": "Hummus tradicional servido con pan pita tibio y verduras frescas.",
              "zh-CN": "传统鹰嘴豆泥配温热皮塔饼和新鲜蔬菜。",
              "vi": "Sốt đậu gà truyền thống phục vụ kèm bánh pita ấm và rau tươi.",
              "tl": "Tradisyonal na hummus na inihain na may mainit na pita at sariwang gulay."
            },
            "price": 10,
            "dietaryTags": [
              "vegetarian",
              "vegan"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "sliders-4",
            "name": {
              "en": "Sliders",
              "es": "Minihamburguesas",
              "zh-CN": "迷你汉堡",
              "vi": "Bánh mì kẹp thịt nhỏ",
              "tl": "Mga Slider"
            },
            "description": {
              "en": "Three beef sliders with cheddar cheese and caramelized onions.",
              "es": "Tres minihamburguesas de res con queso cheddar y cebollas caramelizadas.",
              "zh-CN": "三个牛肉迷你汉堡，配切达干酪和焦糖洋葱。",
              "vi": "Ba cái bánh mì kẹp thịt bò nhỏ với phô mai cheddar và hành tây caramel.",
              "tl": "Tatlong beef slider na may cheddar cheese at caramelized onions."
            },
            "price": 15,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "pretzel-bites-5",
            "name": {
              "en": "Pretzel Bites",
              "es": "Bocaditos de Pretzels",
              "zh-CN": "椒盐卷饼小吃",
              "vi": "Bánh quy xoắn nhỏ",
              "tl": "Pretzel Bites"
            },
            "description": {
              "en": "Soft pretzel bites served with warm beer cheese dip.",
              "es": "Bocaditos de pretzel suaves servidos con salsa tibia de queso y cerveza.",
              "zh-CN": "软椒盐卷饼小吃，配温热啤酒奶酪酱。",
              "vi": "Bánh quy xoắn mềm phục vụ kèm sốt phô mai bia ấm.",
              "tl": "Malambot na pretzel bites na inihain na may mainit na beer cheese dip."
            },
            "price": 11,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "caprese-skewers-6",
            "name": {
              "en": "Caprese Skewers",
              "es": "Brochetas Caprese",
              "zh-CN": "卡普雷塞串",
              "vi": "Xiên Caprese",
              "tl": "Caprese Skewers"
            },
            "description": {
              "en": "Cherry tomatoes, fresh mozzarella, basil, balsamic glaze.",
              "es": "Tomates cherry, mozzarella fresca, albahaca, reducción de balsámico.",
              "zh-CN": "圣女果，新鲜马苏里拉奶酪，罗勒，意大利香醋酱。",
              "vi": "Cà chua bi, phô mai mozzarella tươi, húng quế, sốt balsamic.",
              "tl": "Cherry tomatoes, sariwang mozzarella, basil, balsamic glaze."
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
            "id": "chicken-wings-7",
            "name": {
              "en": "Chicken Wings",
              "es": "Alitas de Pollo",
              "zh-CN": "鸡翅",
              "vi": "Cánh gà",
              "tl": "Mga Pakpak ng Manok"
            },
            "description": {
              "en": "Crispy wings tossed in house buffalo sauce with ranch.",
              "es": "Alitas crujientes con salsa búfalo de la casa y aderezo ranch.",
              "zh-CN": "香脆鸡翅拌招牌布法罗酱，配牧场沙拉酱。",
              "vi": "Cánh gà giòn trộn sốt buffalo nhà làm kèm sốt ranch.",
              "tl": "Malutong na pakpak na may house buffalo sauce at ranch."
            },
            "price": 15,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "spinach-artichoke-dip-8",
            "name": {
              "en": "Spinach Artichoke Dip",
              "es": "Dip de Espinacas y Alcachofas",
              "zh-CN": "菠菜洋蓟酱",
              "vi": "Sốt rau chân vịt atiso",
              "tl": "Spinach Artichoke Dip"
            },
            "description": {
              "en": "Creamy spinach and artichoke dip served with tortilla chips.",
              "es": "Dip cremoso de espinacas y alcachofas servido con totopos.",
              "zh-CN": "奶油菠菜洋蓟酱，配玉米片。",
              "vi": "Sốt rau chân vịt và atiso béo ngậy phục vụ kèm bánh ngô chiên giòn.",
              "tl": "Creamy spinach at artichoke dip na inihain na may tortilla chips."
            },
            "price": 13,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "flatbread-margherita-9",
            "name": {
              "en": "Flatbread Margherita",
              "es": "Pan Plano Margarita",
              "zh-CN": "玛格丽特薄饼",
              "vi": "Bánh dẹt Margherita",
              "tl": "Flatbread Margherita"
            },
            "description": {
              "en": "Tomato sauce, fresh mozzarella, basil on a crispy flatbread.",
              "es": "Salsa de tomate, mozzarella fresca, albahaca en pan plano crujiente.",
              "zh-CN": "番茄酱，新鲜马苏里拉奶酪，罗勒，酥脆薄饼底。",
              "vi": "Sốt cà chua, phô mai mozzarella tươi, húng quế trên bánh dẹt giòn.",
              "tl": "Tomato sauce, sariwang mozzarella, basil sa malutong na flatbread."
            },
            "price": 14,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "crispy-calamari-10",
            "name": {
              "en": "Crispy Calamari",
              "es": "Calamares Fritos",
              "zh-CN": "香酥鱿鱼",
              "vi": "Mực chiên giòn",
              "tl": "Crispy Calamari"
            },
            "description": {
              "en": "Lightly battered calamari served with marinara and lemon.",
              "es": "Calamares ligeramente empanizados servidos con marinara y limón.",
              "zh-CN": "裹薄糊鱿鱼，配玛丽娜拉酱和柠檬。",
              "vi": "Mực tẩm bột nhẹ phục vụ kèm sốt marinara và chanh.",
              "tl": "Magaan na may batter na calamari na inihain na may marinara at lemon."
            },
            "price": 16,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          }
        ]
      }
    ]
  },
  {
    "id": "little-woodrows-eado-houston",
    "name": "Little Woodrows EaDo",
    "city": "Houston",
    "state": "TX",
    "neighborhood": "EaDo",
    "zip": "77003",
    "address": "2019 Walker St",
    "phone": "(713) 455-1100",
    "openingHours": {
      "mon": {
        "open": "11:00",
        "close": "00:00"
      },
      "tue": {
        "open": "11:00",
        "close": "00:00"
      },
      "wed": {
        "open": "11:00",
        "close": "00:00"
      },
      "thu": {
        "open": "11:00",
        "close": "02:00"
      },
      "fri": {
        "open": "11:00",
        "close": "02:00"
      },
      "sat": {
        "open": "11:00",
        "close": "02:00"
      },
      "sun": {
        "open": "11:00",
        "close": "00:00"
      }
    },
    "lastVerified": "2027-01-01",
    "sourceUrl": "https://www.littlewoodrows.com/eado",
    "isPlaceholder": false,
    "categories": [
      {
        "id": "appetizers-starters-1",
        "name": {
          "en": "Appetizers & Starters",
          "es": "Entradas y Aperitivos",
          "zh-CN": "开胃菜",
          "vi": "Khai vị",
          "tl": "Pampagana"
        },
        "items": [
          {
            "id": "chips-queso-1",
            "name": {
              "en": "Chips & Queso",
              "es": "Totopos con Queso",
              "zh-CN": "薯片配奶酪",
              "vi": "Khoai tây chiên & Sốt phô mai",
              "tl": "Mga Chips at Queso"
            },
            "description": {
              "en": "Warm tortilla chips served with melted house queso.",
              "es": "Totopos calientes de maíz servidos con queso fundido de la casa.",
              "zh-CN": "温热的玉米片，配上自制融化奶酪。",
              "vi": "Khoai tây chiên giòn nóng hổi ăn kèm sốt phô mai đặc biệt.",
              "tl": "Mainit na tortilla chips na inihain na may tunaw na house queso."
            },
            "price": 8.5,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "chips-salsa-2",
            "name": {
              "en": "Chips & Salsa",
              "es": "Totopos con Salsa",
              "zh-CN": "薯片配莎莎酱",
              "vi": "Khoai tây chiên & Sốt salsa",
              "tl": "Mga Chips at Salsa"
            },
            "description": {
              "en": "Crispy tortilla chips served with fresh house salsa.",
              "es": "Totopos crujientes servidos con salsa fresca de la casa.",
              "zh-CN": "香脆玉米片，配新鲜自制莎莎酱。",
              "vi": "Khoai tây chiên giòn ăn kèm sốt salsa tươi.",
              "tl": "Malutong na tortilla chips na inihain na may sariwang house salsa."
            },
            "price": 6,
            "dietaryTags": [
              "vegetarian",
              "vegan"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "pretzels-beer-cheese-3",
            "name": {
              "en": "Pretzels & Beer Cheese",
              "es": "Pretzels con Queso de Cerveza",
              "zh-CN": "软面包干配啤酒奶酪",
              "vi": "Bánh Pretzel & Sốt phô mai bia",
              "tl": "Mga Pretzel at Beer Cheese"
            },
            "description": {
              "en": "Soft Bavarian pretzels served with warm beer cheese dip.",
              "es": "Pretzels suaves estilo bávaro servidos con dip tibio de queso a la cerveza.",
              "zh-CN": "巴伐利亚软面包卷，配温热啤酒奶酪酱。",
              "vi": "Bánh pretzel mềm kiểu Bavaria ăn kèm sốt phô mai bia ấm.",
              "tl": "Malambot na Bavarian pretzels na inihain na may mainit na beer cheese dip."
            },
            "price": 10,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "loaded-nachos-4",
            "name": {
              "en": "Loaded Nachos",
              "es": "Nachos Cargados",
              "zh-CN": "至尊玉米片",
              "vi": "Nachos Thập Cẩm",
              "tl": "Loaded Nachos"
            },
            "description": {
              "en": "Tortilla chips topped with queso, jalapeños, sour cream, and pico de gallo.",
              "es": "Totopos cubiertos con queso, jalapeños, crema agria y pico de gallo.",
              "zh-CN": "玉米片上铺满奶酪、墨西哥辣椒、酸奶油和皮科德加略酱。",
              "vi": "Khoai tây chiên phủ phô mai, ớt jalapeño, kem chua và sốt pico de gallo.",
              "tl": "Tortilla chips na nilagyan ng queso, jalapeños, sour cream, at pico de gallo."
            },
            "price": 12,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "mozzarella-sticks-5",
            "name": {
              "en": "Mozzarella Sticks",
              "es": "Dedos de Mozzarella",
              "zh-CN": "马苏里拉奶酪条",
              "vi": "Thanh phô mai Mozzarella",
              "tl": "Mozzarella Sticks"
            },
            "description": {
              "en": "Crispy breaded mozzarella served with marinara sauce.",
              "es": "Mozzarella empanizada y crujiente servida con salsa marinara.",
              "zh-CN": "香酥面包糠马苏里拉奶酪条，配玛丽娜拉酱。",
              "vi": "Thanh phô mai mozzarella chiên giòn ăn kèm sốt marinara.",
              "tl": "Malutong na breaded mozzarella na inihain na may marinara sauce."
            },
            "price": 9.5,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          }
        ]
      },
      {
        "id": "wings-tenders-2",
        "name": {
          "en": "Wings & Tenders",
          "es": "Alitas y Tiras de Pollo",
          "zh-CN": "鸡翅与鸡柳",
          "vi": "Cánh gà & Gà rán",
          "tl": "Mga Pakpak at Tenders"
        },
        "items": [
          {
            "id": "traditional-wings-6-pcs-1",
            "name": {
              "en": "Traditional Wings (6 pcs)",
              "es": "Alitas Tradicionales (6 pzas)",
              "zh-CN": "传统鸡翅 (6只)",
              "vi": "Cánh gà truyền thống (6 cái)",
              "tl": "Traditional Wings (6 pcs)"
            },
            "description": {
              "en": "Classic bone-in wings tossed in your choice of Buffalo, BBQ, or Mango Habanero.",
              "es": "Alitas clásicas con hueso bañadas en salsa Buffalo, BBQ o Mango Habanero.",
              "zh-CN": "经典带骨鸡翅，可选水牛城味、烧烤味或芒果哈瓦那辣椒味。",
              "vi": "Cánh gà truyền thống sốt Buffalo, BBQ hoặc Xoài Habanero.",
              "tl": "Klasikong bone-in wings na may pagpipiliang Buffalo, BBQ, o Mango Habanero."
            },
            "price": 11,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "traditional-wings-12-pcs-2",
            "name": {
              "en": "Traditional Wings (12 pcs)",
              "es": "Alitas Tradicionales (12 pzas)",
              "zh-CN": "传统鸡翅 (12只)",
              "vi": "Cánh gà truyền thống (12 cái)",
              "tl": "Traditional Wings (12 pcs)"
            },
            "description": {
              "en": "Classic bone-in wings tossed in your choice of Buffalo, BBQ, or Mango Habanero.",
              "es": "Alitas clásicas con hueso bañadas en salsa Buffalo, BBQ o Mango Habanero.",
              "zh-CN": "经典带骨鸡翅，可选水牛城味、烧烤味或芒果哈瓦那辣椒味。",
              "vi": "Cánh gà truyền thống sốt Buffalo, BBQ hoặc Xoài Habanero.",
              "tl": "Klasikong bone-in wings na may pagpipiliang Buffalo, BBQ, o Mango Habanero."
            },
            "price": 20,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "boneless-wings-3",
            "name": {
              "en": "Boneless Wings",
              "es": "Alitas Deshuesadas",
              "zh-CN": "无骨鸡翅",
              "vi": "Cánh gà không xương",
              "tl": "Boneless Wings"
            },
            "description": {
              "en": "All-white meat boneless wings tossed in your favorite sauce.",
              "es": "Alitas de pechuga de pollo sin hueso bañadas en tu salsa favorita.",
              "zh-CN": "纯鸡胸肉无骨鸡翅，搭配您喜爱的酱汁。",
              "vi": "Ức gà không xương tẩm sốt theo lựa chọn của bạn.",
              "tl": "Boneless white meat chicken wings na may paborito mong sauce."
            },
            "price": 12,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "chicken-tenders-fries-4",
            "name": {
              "en": "Chicken Tenders & Fries",
              "es": "Tiras de Pollo con Papas Fritas",
              "zh-CN": "炸鸡柳配薯条",
              "vi": "Gà rán không xương & Khoai tây chiên",
              "tl": "Chicken Tenders at Fries"
            },
            "description": {
              "en": "Crispy hand-breaded chicken tenders served with french fries and dipping sauce.",
              "es": "Tiras de pollo empanizadas crujientes servidas con papas fritas y salsa.",
              "zh-CN": "香酥手工裹粉鸡柳，配薯条和蘸酱。",
              "vi": "Gà rán tẩm bột giòn ăn kèm khoai tây chiên và sốt chấm.",
              "tl": "Malutong na hand-breaded chicken tenders na inihain na may french fries at dipping sauce."
            },
            "price": 13.5,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          }
        ]
      },
      {
        "id": "burgers-sandwiches-3",
        "name": {
          "en": "Burgers & Sandwiches",
          "es": "Hamburguesas y Sándwiches",
          "zh-CN": "汉堡与三明治",
          "vi": "Burger & Sandwich",
          "tl": "Mga Burger at Sandwich"
        },
        "items": [
          {
            "id": "woodrows-classic-burger-1",
            "name": {
              "en": "Woodrows Classic Burger",
              "es": "Hamburguesa Clásica Woodrows",
              "zh-CN": "伍德罗经典汉堡",
              "vi": "Burger cổ điển Woodrows",
              "tl": "Woodrows Classic Burger"
            },
            "description": {
              "en": "Beef patty with cheddar cheese, lettuce, tomato, onion, and pickles on a brioche bun.",
              "es": "Carne de res con queso cheddar, lechuga, tomate, cebolla y pepinillos en pan brioche.",
              "zh-CN": "牛肉饼配切达干酪、生菜、西红柿、洋葱和酸黄瓜，夹在布里欧修面包中。",
              "vi": "Thịt bò băm với phô mai cheddar, xà lách, cà chua, hành tây và dưa leo muối trên bánh mì brioche.",
              "tl": "Beef patty na may cheddar cheese, lettuce, kamatis, sibuyas, at pickles sa brioche bun."
            },
            "price": 14,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "bacon-cheeseburger-2",
            "name": {
              "en": "Bacon Cheeseburger",
              "es": "Hamburguesa con Tocino y Queso",
              "zh-CN": "培根芝士汉堡",
              "vi": "Burger phô mai thịt xông khói",
              "tl": "Bacon Cheeseburger"
            },
            "description": {
              "en": "Beef patty topped with crispy bacon, American cheese, and signature sauce.",
              "es": "Carne de res cubierta con tocino crujiente, queso americano y salsa de la casa.",
              "zh-CN": "牛肉饼铺上香脆培根、美式奶酪和招牌酱汁。",
              "vi": "Thịt bò phủ thịt xông khói giòn, phô mai Mỹ và sốt đặc trưng.",
              "tl": "Beef patty na nilagyan ng malutong na bacon, American cheese, at signature sauce."
            },
            "price": 15.5,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "crispy-chicken-sandwich-3",
            "name": {
              "en": "Crispy Chicken Sandwich",
              "es": "Sándwich de Pollo Crujiente",
              "zh-CN": "香脆鸡肉三明治",
              "vi": "Sandwich gà giòn",
              "tl": "Crispy Chicken Sandwich"
            },
            "description": {
              "en": "Fried chicken breast with lettuce, pickles, and spicy mayo on a toasted bun.",
              "es": "Pechuga de pollo frita con lechuga, pepinillos y mayonesa picante en pan tostado.",
              "zh-CN": "炸鸡胸肉配生菜、酸黄瓜和香辣蛋黄酱，夹在烤面包中。",
              "vi": "Ức gà chiên giòn với xà lách, dưa leo muối và sốt mayonnaise cay trên bánh mì nướng.",
              "tl": "Fried chicken breast na may lettuce, pickles, at spicy mayo sa toasted bun."
            },
            "price": 13.5,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "buffalo-chicken-wrap-4",
            "name": {
              "en": "Buffalo Chicken Wrap",
              "es": "Wrap de Pollo Buffalo",
              "zh-CN": "水牛城鸡肉卷",
              "vi": "Wrap gà sốt Buffalo",
              "tl": "Buffalo Chicken Wrap"
            },
            "description": {
              "en": "Crispy chicken tossed in buffalo sauce with lettuce, tomato, and ranch in a flour tortilla.",
              "es": "Pollo crujiente en salsa buffalo con lechuga, tomate y aderezo ranch en tortilla de harina.",
              "zh-CN": "香脆鸡肉裹水牛城辣酱，加生菜、西红柿和牧场酱，包在面粉饼中。",
              "vi": "Gà giòn sốt buffalo với xà lách, cà chua và sốt ranch trong bánh tortilla bột mì.",
              "tl": "Malutong na manok na may buffalo sauce kasama ang lettuce, kamatis, at ranch sa flour tortilla."
            },
            "price": 12.5,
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
          "vi": "Món ăn kèm",
          "tl": "Mga Paboritong Gilid"
        },
        "items": [
          {
            "id": "french-fries-1",
            "name": {
              "en": "French Fries",
              "es": "Papas Fritas",
              "zh-CN": "法式薯条",
              "vi": "Khoai tây chiên",
              "tl": "French Fries"
            },
            "description": {
              "en": "Golden, crispy french fries lightly seasoned with sea salt.",
              "es": "Papas fritas doradas y crujientes sazonadas con sal de mar.",
              "zh-CN": "金黄香脆的法式薯条，撒有海盐。",
              "vi": "Khoai tây chiên giòn rụm rắc muối biển.",
              "tl": "Ginintuan at malutong na french fries na may kaunting sea salt."
            },
            "price": 5,
            "dietaryTags": [
              "vegetarian",
              "vegan",
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "tater-tots-2",
            "name": {
              "en": "Tater Tots",
              "es": "Tater Tots (Croquetas de Papa)",
              "zh-CN": "薯球",
              "vi": "Khoai tây viên chiên",
              "tl": "Tater Tots"
            },
            "description": {
              "en": "Crispy barrel-shaped grated potato bites.",
              "es": "Bocaditos de papa rallada crujientes en forma de cilindro.",
              "zh-CN": "香脆的圆柱形碎土豆块。",
              "vi": "Khoai tây bào viên tròn chiên giòn.",
              "tl": "Malutong na grated potato bites."
            },
            "price": 5.5,
            "dietaryTags": [
              "vegetarian",
              "vegan"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "onion-rings-3",
            "name": {
              "en": "Onion Rings",
              "es": "Aros de Cebolla",
              "zh-CN": "洋葱圈",
              "vi": "Hành tây chiên giòn",
              "tl": "Onion Rings"
            },
            "description": {
              "en": "Battered thick-cut onion rings fried to perfection.",
              "es": "Aros de cebolla empanizados y cortados gruesos fritos a la perfección.",
              "zh-CN": "裹糊厚切洋葱圈，炸至金黄酥脆。",
              "vi": "Hành tây cắt dày tẩm bột chiên giòn.",
              "tl": "Battered thick-cut onion rings na prinito hanggang maging perpekto."
            },
            "price": 6.5,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          }
        ]
      },
      {
        "id": "tacos-handhelds-5",
        "name": {
          "en": "Tacos & Handhelds",
          "es": "Tacos y Antojitos",
          "zh-CN": "墨西哥卷饼与小食",
          "vi": "Tacos & Món cuốn",
          "tl": "Tacos at Iba pa"
        },
        "items": [
          {
            "id": "street-tacos-beef-1",
            "name": {
              "en": "Street Tacos (Beef)",
              "es": "Tacos Callejeros (Res)",
              "zh-CN": "街头牛肉卷饼",
              "vi": "Taco đường phố (Thịt bò)",
              "tl": "Street Tacos (Beef)"
            },
            "description": {
              "en": "Three corn tortilla tacos with seasoned beef, cilantro, onions, and salsa.",
              "es": "Tres tacos en tortilla de maíz con carne sazonada, cilantro, cebolla y salsa.",
              "zh-CN": "三个玉米饼卷调味牛肉，配香菜、洋葱和莎莎酱。",
              "vi": "Ba cái taco vỏ ngô với thịt bò tẩm gia vị, rau mùi, hành tây và sốt salsa.",
              "tl": "Tatlong corn tortilla tacos na may seasoned beef, cilantro, sibuyas, at salsa."
            },
            "price": 11,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "street-tacos-chicken-2",
            "name": {
              "en": "Street Tacos (Chicken)",
              "es": "Tacos Callejeros (Pollo)",
              "zh-CN": "街头鸡肉卷饼",
              "vi": "Taco đường phố (Gà)",
              "tl": "Street Tacos (Chicken)"
            },
            "description": {
              "en": "Three corn tortilla tacos with seasoned chicken, cilantro, onions, and salsa.",
              "es": "Tres tacos en tortilla de maíz con pollo sazonado, cilantro, cebolla y salsa.",
              "zh-CN": "三个玉米饼卷调味鸡肉，配香菜、洋葱和莎莎酱。",
              "vi": "Ba cái taco vỏ ngô với gà tẩm gia vị, rau mùi, hành tây và sốt salsa.",
              "tl": "Tatlong corn tortilla tacos na may seasoned chicken, cilantro, sibuyas, at salsa."
            },
            "price": 10.5,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          }
        ]
      },
      {
        "id": "desserts-6",
        "name": {
          "en": "Desserts",
          "es": "Postres",
          "zh-CN": "甜点",
          "vi": "Tráng miệng",
          "tl": "Mga Matatamis"
        },
        "items": [
          {
            "id": "churros-with-caramel-1",
            "name": {
              "en": "Churros with Caramel",
              "es": "Churros con Cajeta",
              "zh-CN": "吉事果配焦糖酱",
              "vi": "Bánh Churros kèm sốt caramel",
              "tl": "Churros na may Caramel"
            },
            "description": {
              "en": "Crispy fried dough pastries dusted with cinnamon sugar and served with caramel.",
              "es": "Pastelitos de masa frita crujiente espolvoreados con azúcar y canela, servidos con cajeta.",
              "zh-CN": "酥脆炸面团糕点，撒上肉桂糖，配焦糖酱。",
              "vi": "Bánh ngọt chiên giòn rắc đường quế ăn kèm sốt caramel.",
              "tl": "Crispy fried dough pastries dusted with cinnamon sugar and served with caramel."
            },
            "price": 7,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "chocolate-brownie-sundae-2",
            "name": {
              "en": "Chocolate Brownie Sundae",
              "es": "Sundae de Brownie de Chocolate",
              "zh-CN": "巧克力布朗尼圣代",
              "vi": "Kem Brownie sô-cô-la",
              "tl": "Chocolate Brownie Sundae"
            },
            "description": {
              "en": "Warm fudge brownie topped with vanilla ice cream and chocolate syrup.",
              "es": "Brownie de chocolate tibio cubierto con helado de vainilla y jarabe de chocolate.",
              "zh-CN": "温热浓郁巧克力布朗尼，上面配香草冰淇淋和巧克力糖浆。",
              "vi": "Bánh brownie sô-cô-la ấm ăn kèm kem vani và si-rô sô-cô-la.",
              "tl": "Mainit na fudge brownie na nilagyan ng vanilla ice cream at chocolate syrup."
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
    "id": "tout-suite-houston",
    "name": "Tout Suite",
    "city": "Houston",
    "state": "TX",
    "neighborhood": "EaDo",
    "zip": "77003",
    "address": "2001 Commerce St",
    "phone": "(713) 227-8500",
    "openingHours": {
      "mon": {
        "open": "08:00",
        "close": "16:00"
      },
      "tue": {
        "open": "08:00",
        "close": "16:00"
      },
      "wed": {
        "open": "08:00",
        "close": "16:00"
      },
      "thu": {
        "open": "08:00",
        "close": "16:00"
      },
      "fri": {
        "open": "08:00",
        "close": "16:00"
      },
      "sat": {
        "open": "08:00",
        "close": "16:00"
      },
      "sun": {
        "open": "08:00",
        "close": "16:00"
      }
    },
    "lastVerified": "2027-01-01",
    "sourceUrl": "https://www.toutsuitehtx.com",
    "isPlaceholder": false,
    "categories": [
      {
        "id": "breakfast-brunch-1",
        "name": {
          "en": "Breakfast & Brunch",
          "es": "Desayuno y Brunch",
          "zh-CN": "早餐与早午餐",
          "vi": "Bữa sáng & Brunch",
          "tl": "Almusal at Brunch"
        },
        "items": [
          {
            "id": "avocado-toast-1",
            "name": {
              "en": "Avocado Toast",
              "es": "Tostada de Aguacate",
              "zh-CN": "牛油果吐司",
              "vi": "Bánh mì nướng bơ",
              "tl": "Abokado Toast"
            },
            "description": {
              "en": "Sourdough bread, smashed avocado, cherry tomatoes, pickled red onions, microgreens.",
              "es": "Pan de masa madre, aguacate machacado, tomates cherry, cebollas moradas encurtidas, microgreens.",
              "zh-CN": "酸面包、捣碎的牛油果、圣女果、腌红洋葱、微型蔬菜。",
              "vi": "Bánh mì chua, bơ nghiền, cà chua bi, hành tây đỏ ngâm chua, rau mầm.",
              "tl": "Sourdough bread, smashed avocado, cherry tomatoes, pickled red onions, microgreens."
            },
            "price": 9.5,
            "dietaryTags": [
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
              "zh-CN": "早餐塔可",
              "vi": "Tacos Bữa Sáng",
              "tl": "Breakfast Tacos"
            },
            "description": {
              "en": "Scrambled eggs, cheddar cheese, potatoes, and choice of bacon or chorizo in flour tortillas.",
              "es": "Huevos revueltos, queso cheddar, papas y opción de tocino o chorizo en tortillas de harina.",
              "zh-CN": "炒鸡蛋、切达干酪、土豆，面粉饼里可选培根或香肠。",
              "vi": "Trứng bác, phô mai cheddar, khoai tây và tùy chọn thịt xông khói hoặc xúc xích trong bánh tortilla bột mì.",
              "tl": "Scrambled eggs, cheddar cheese, potatoes, and choice of bacon or chorizo in flour tortillas."
            },
            "price": 8.5,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "tout-suite-breakfast-plate-3",
            "name": {
              "en": "Tout Suite Breakfast Plate",
              "es": "Plato de Desayuno Tout Suite",
              "zh-CN": "Tout Suite 早餐拼盘",
              "vi": "Đĩa Bữa Sáng Tout Suite",
              "tl": "Tout Suite Breakfast Plate"
            },
            "description": {
              "en": "Two eggs any style, breakfast potatoes, toast, and choice of bacon or sausage.",
              "es": "Dos huevos al gusto, papas de desayuno, tostada y opción de tocino o salchicha.",
              "zh-CN": "双蛋任意做法、早餐土豆、吐司，可选培根或香肠。",
              "vi": "Hai quả trứng tùy chọn, khoai tây ăn sáng, bánh mì nướng và tùy chọn thịt xông khói hoặc xúc xích.",
              "tl": "Two eggs any style, breakfast potatoes, toast, and choice of bacon or sausage."
            },
            "price": 12,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "acai-bowl-4",
            "name": {
              "en": "Acai Bowl",
              "es": "Tazón de Asaí",
              "zh-CN": "巴西莓碗",
              "vi": "Tô Acai",
              "tl": "Acai Bowl"
            },
            "description": {
              "en": "Blended acai topped with granola, fresh seasonal fruit, coconut flakes, and honey drizzle.",
              "es": "Asai licuado cubierto con granola, fruta fresca de temporada, hojuelas de coco y miel.",
              "zh-CN": "混合巴西莓，配麦片、新鲜时令水果、椰子片和蜂蜜。",
              "vi": "Acai xay nhuyễn phủ granola, trái cây tươi theo mùa, dừa bào và mật ong.",
              "tl": "Blended acai topped with granola, fresh seasonal fruit, coconut flakes, and honey drizzle."
            },
            "price": 10.5,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "huevos-rancheros-5",
            "name": {
              "en": "Huevos Rancheros",
              "es": "Huevos Rancheros",
              "zh-CN": "农夫鸡蛋",
              "vi": "Huevos Rancheros",
              "tl": "Huevos Rancheros"
            },
            "description": {
              "en": "Crispy corn tortillas, fried eggs, ranchero sauce, black beans, cotija cheese, and cilantro.",
              "es": "Tortillas de maíz crujientes, huevos fritos, salsa ranchera, frijoles negros, queso cotija y cilantro.",
              "zh-CN": "脆玉米饼、煎蛋、农夫酱、黑豆、科蒂哈干酪和香菜。",
              "vi": "Bánh ngô chiên giòn, trứng ốp la, sốt ranchero, đậu đen, phô mai cotija và rau mùi.",
              "tl": "Crispy corn tortillas, fried eggs, ranchero sauce, black beans, cotija cheese, and cilantro."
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
        "id": "sandwiches-salads-2",
        "name": {
          "en": "Sandwiches & Salads",
          "es": "Sándwiches y Ensaladas",
          "zh-CN": "三明治与沙拉",
          "vi": "Bánh Mì & Salad",
          "tl": "Mga Sandwich at Salad"
        },
        "items": [
          {
            "id": "turkey-avocado-club-1",
            "name": {
              "en": "Turkey Avocado Club",
              "es": "Club de Pavo y Aguacate",
              "zh-CN": "火鸡牛油果俱乐部三明治",
              "vi": "Sandwich Gà Tây Bơ",
              "tl": "Turkey Avocado Club"
            },
            "description": {
              "en": "Sliced turkey, bacon, avocado, lettuce, tomato, and garlic aioli on toasted multigrain bread.",
              "es": "Pavo en rebanadas, tocino, aguacate, lechuga, tomate y alioli de ajo en pan multigrano tostado.",
              "zh-CN": "火鸡片、培根、牛油果、生菜、西红柿和大蒜蛋黄酱，配烤多谷物面包。",
              "vi": "Gà tây thái lát, thịt xông khói, bơ, xà lách, cà chua và sốt aioli tỏi trên bánh mì đa ngũ cốc nướng.",
              "tl": "Sliced turkey, bacon, avocado, lettuce, tomato, and garlic aioli on toasted multigrain bread."
            },
            "price": 13,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "grilled-chicken-pesto-panini-2",
            "name": {
              "en": "Grilled Chicken Pesto Panini",
              "es": "Panini de Pollo a la Parrilla con Pesto",
              "zh-CN": "烤鸡肉青酱帕尼尼",
              "vi": "Panini Gà Nướng Pesto",
              "tl": "Grilled Chicken Pesto Panini"
            },
            "description": {
              "en": "Grilled chicken breast, house-made basil pesto, provolone cheese, and tomato on ciabatta.",
              "es": "Pechuga de pollo a la parrilla, pesto de albahaca casero, queso provolone y tomate en pan ciabatta.",
              "zh-CN": "烤鸡胸肉、自制罗勒青酱、波伏洛干酪和西红柿，配恰巴塔面包。",
              "vi": "Ức gà nướng, sốt pesto húng quế tự làm, phô mai provolone và cà chua trên bánh mì ciabatta.",
              "tl": "Grilled chicken breast, house-made basil pesto, provolone cheese, and tomato on ciabatta."
            },
            "price": 12.5,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "blt-sandwich-3",
            "name": {
              "en": "BLT Sandwich",
              "es": "Sándwich BLT",
              "zh-CN": "培根生菜西红柿三明治",
              "vi": "Sandwich BLT",
              "tl": "BLT Sandwich"
            },
            "description": {
              "en": "Crispy thick-cut bacon, fresh romaine lettuce, juicy tomatoes, and mayonnaise on toasted sourdough.",
              "es": "Tocino grueso y crujiente, lechuga romana fresca, tomates jugosos y mayonesa en masa madre tostada.",
              "zh-CN": "厚切脆培根、新鲜罗马生菜、多汁西红柿和蛋黄酱，配烤酸面包。",
              "vi": "Thịt xông khói dày giòn, xà lách romaine tươi, cà chua mọng nước và sốt mayonnaise trên bánh mì chua nướng.",
              "tl": "Crispy thick-cut bacon, fresh romaine lettuce, juicy tomatoes, and mayonnaise on toasted sourdough."
            },
            "price": 11,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "caprese-salad-4",
            "name": {
              "en": "Caprese Salad",
              "es": "Ensalada Caprese",
              "zh-CN": "卡普雷塞沙拉",
              "vi": "Salad Caprese",
              "tl": "Caprese Salad"
            },
            "description": {
              "en": "Fresh mozzarella, ripe tomatoes, fresh basil, balsamic glaze, and extra virgin olive oil.",
              "es": "Mozzarella fresca, tomates maduros, albahaca fresca, glaseado balsámico y aceite de oliva virgen extra.",
              "zh-CN": "鲜马苏里拉奶酪、熟西红柿、新鲜罗勒、香脂醋釉和特级初榨橄榄油。",
              "vi": "Phô mai mozzarella tươi, cà chua chín, húng quế tươi, sốt balsamico và dầu ô liu nguyên chất.",
              "tl": "Fresh mozzarella, ripe tomatoes, fresh basil, balsamic glaze, and extra virgin olive oil."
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
            "id": "caesar-salad-5",
            "name": {
              "en": "Caesar Salad",
              "es": "Ensalada César",
              "zh-CN": "凯撒沙拉",
              "vi": "Salad Caesar",
              "tl": "Caesar Salad"
            },
            "description": {
              "en": "Crisp romaine lettuce, garlic croutons, shaved parmesan cheese, and creamy Caesar dressing.",
              "es": "Lechuga romana crujiente, picatostes de ajo, queso parmesano rallado y aderezo César cremoso.",
              "zh-CN": "香脆罗马生菜、大蒜面包丁、帕玛森干酪碎和奶油凯撒酱。",
              "vi": "Xà lách romaine giòn, bánh mì nướng tỏi, phô mai parmesan bào và sốt Caesar béo ngậy.",
              "tl": "Crisp romaine lettuce, garlic croutons, shaved parmesan cheese, and creamy Caesar dressing."
            },
            "price": 9.5,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          }
        ]
      },
      {
        "id": "bakery-desserts-3",
        "name": {
          "en": "Bakery & Desserts",
          "es": "Panadería y Postres",
          "zh-CN": "烘焙与甜点",
          "vi": "Bánh Ngọt & Tráng Miệng",
          "tl": "Panaderya at Mga Dessert"
        },
        "items": [
          {
            "id": "almond-croissant-1",
            "name": {
              "en": "Almond Croissant",
              "es": "Croissant de Almendras",
              "zh-CN": "杏仁可颂",
              "vi": "Bánh sừng bò hạnh nhân",
              "tl": "Almond Croissant"
            },
            "description": {
              "en": "Buttery, flaky croissant filled with rich almond cream and topped with sliced almonds.",
              "es": "Croissant de mantequilla y hojaldre relleno de rica crema de almendras y cubierto con almendras en rebanadas.",
              "zh-CN": "黄油起酥可颂，内含香浓杏仁奶油，表面撒有杏仁片。",
              "vi": "Bánh sừng bò bơ xốp nhân kem hạnh nhân béo ngậy và phủ hạnh nhân lát.",
              "tl": "Buttery, flaky croissant filled with rich almond cream and topped with sliced almonds."
            },
            "price": 4.5,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "chocolate-macaron-2",
            "name": {
              "en": "Chocolate Macaron",
              "es": "Macarrón de Chocolate",
              "zh-CN": "巧克力马卡龙",
              "vi": "Bánh Macaron Sô-cô-la",
              "tl": "Chocolate Macaron"
            },
            "description": {
              "en": "Delicate French almond meringue cookie with a rich dark chocolate ganache filling.",
              "es": "Delicada galleta de merengue de almendras francesa con un relleno de ganache de chocolate amargo.",
              "zh-CN": "Delicate French almond meringue cookie with a rich dark chocolate ganache filling.",
              "vi": "Bánh quy meringue hạnh nhân kiểu Pháp tinh tế với nhân ganache sô-cô-la đen đậm đà.",
              "tl": "Delicate French almond meringue cookie with a rich dark chocolate ganache filling."
            },
            "price": 2.75,
            "dietaryTags": [
              "vegetarian",
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "nutella-croissant-3",
            "name": {
              "en": "Nutella Croissant",
              "es": "Croissant de Nutella",
              "zh-CN": "能多益榛果巧克力可颂",
              "vi": "Bánh sừng bò Nutella",
              "tl": "Nutella Croissant"
            },
            "description": {
              "en": "Flaky, golden croissant generously filled with creamy Nutella hazelnut spread.",
              "es": "Croissant dorado y hojaldrado generosamente relleno de crema de avellanas Nutella.",
              "zh-CN": "金黄起酥可颂，填满浓郁的能多益榛果酱。",
              "vi": "Bánh sừng bò vàng óng, xốp giòn được nhồi đầy sốt hạt phỉ Nutella béo ngậy.",
              "tl": "Flaky, golden croissant generously filled with creamy Nutella hazelnut spread."
            },
            "price": 4.75,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "lemon-tart-4",
            "name": {
              "en": "Lemon Tart",
              "es": "Tarta de Limón",
              "zh-CN": "柠檬挞",
              "vi": "Bánh Tart Chanh",
              "tl": "Lemon Tart"
            },
            "description": {
              "en": "Crisp pastry crust filled with zesty, smooth lemon curd and topped with powdered sugar.",
              "es": "Costra de hojaldre crujiente rellena de cuajada de limón suave y sabrosa, espolvoreada con azúcar glass.",
              "zh-CN": "酥脆挞皮，填满浓郁清爽的柠檬凝乳，撒有糖粉。",
              "vi": "Vỏ bánh giòn rụm nhân kem chanh chua ngọt mượt mà, phủ đường bột.",
              "tl": "Crisp pastry crust filled with zesty, smooth lemon curd and topped with powdered sugar."
            },
            "price": 5.25,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "red-velvet-cupcake-5",
            "name": {
              "en": "Red Velvet Cupcake",
              "es": "Cupcake de Red Velvet",
              "zh-CN": "红丝绒纸杯蛋糕",
              "vi": "Bánh Cupcake Red Velvet",
              "tl": "Red Velvet Cupcake"
            },
            "description": {
              "en": "Classic red velvet cake topped with smooth cream cheese frosting and red cake crumbs.",
              "es": "Clásico pastel red velvet cubierto con glaseado suave de queso crema y migajas de pastel rojo.",
              "zh-CN": "经典红丝绒蛋糕，饰以丝滑奶油奶酪糖霜和红色蛋糕碎。",
              "vi": "Bánh red velvet cổ điển phủ kem phô mai mịn màng và vụn bánh màu đỏ.",
              "tl": "Classic red velvet cake topped with smooth cream cheese frosting and red cake crumbs."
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
        "id": "coffee-beverages-4",
        "name": {
          "en": "Coffee & Beverages",
          "es": "Café y Bebidas",
          "zh-CN": "咖啡与饮品",
          "vi": "Cà Phê & Đồ Uống",
          "tl": "Kape at Mga Inumin"
        },
        "items": [
          {
            "id": "caf-latte-1",
            "name": {
              "en": "Café Latte",
              "es": "Café Latte",
              "zh-CN": "拿铁咖啡",
              "vi": "Cà Phê Latte",
              "tl": "Café Latte"
            },
            "description": {
              "en": "Espresso with steamed milk and a light layer of microfoam.",
              "es": "Espresso con leche vaporizada y una ligera capa de microespuma.",
              "zh-CN": "意式浓缩咖啡配蒸奶和薄薄的奶泡。",
              "vi": "Cà phê espresso với sữa hấp và một lớp bọt sữa mỏng.",
              "tl": "Espresso with steamed milk and a light layer of microfoam."
            },
            "price": 4.5,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "cappuccino-2",
            "name": {
              "en": "Cappuccino",
              "es": "Capuchino",
              "zh-CN": "卡布奇诺",
              "vi": "Cà Phê Cappuccino",
              "tl": "Cappuccino"
            },
            "description": {
              "en": "Equal parts espresso, steamed milk, and thick, velvety foam.",
              "es": "Partes iguales de espresso, leche vaporizada y espuma espesa y aterciopelada.",
              "zh-CN": "等比例的意式浓缩咖啡、蒸奶和厚实的丝绒奶泡。",
              "vi": "Tỷ lệ bằng nhau giữa espresso, sữa hấp và bọt sữa dày dặn.",
              "tl": "Equal parts espresso, steamed milk, and thick, velvety foam."
            },
            "price": 4.25,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "matcha-green-tea-latte-3",
            "name": {
              "en": "Matcha Green Tea Latte",
              "es": "Latte de Té Verde Matcha",
              "zh-CN": "抹茶拿铁",
              "vi": "Latte Trà Xanh Matcha",
              "tl": "Matcha Green Tea Latte"
            },
            "description": {
              "en": "Ceremonial grade Japanese matcha green tea blended with lightly sweetened steamed milk.",
              "es": "Té verde matcha japonés de grado ceremonial mezclado con leche vaporizada ligeramente endulzada.",
              "zh-CN": "仪式级日本抹茶绿茶，与微甜蒸奶混合。",
              "vi": "Trà xanh matcha Nhật Bản loại thượng hạng pha với sữa hấp ngọt nhẹ.",
              "tl": "Ceremonial grade Japanese matcha green tea blended with lightly sweetened steamed milk."
            },
            "price": 5,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "cold-brew-coffee-4",
            "name": {
              "en": "Cold Brew Coffee",
              "es": "Café Cold Brew",
              "zh-CN": "冷萃咖啡",
              "vi": "Cà Phê Cold Brew",
              "tl": "Cold Brew Coffee"
            },
            "description": {
              "en": "Slow-steeped, ultra-smooth artisan cold brew coffee served over ice.",
              "es": "Café cold brew artesanal de extracción lenta y ultra suave servido con hielo.",
              "zh-CN": "慢速浸泡、极其顺滑的手工冷萃咖啡，加冰块供应。",
              "vi": "Cà phê cold brew thủ công ngâm chậm, cực kỳ mượt mà dùng kèm đá.",
              "tl": "Slow-steeped, ultra-smooth artisan cold brew coffee served over ice."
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
            "id": "chai-tea-latte-5",
            "name": {
              "en": "Chai Tea Latte",
              "es": "Chai Tea Latte",
              "zh-CN": "印度柴茶拿铁",
              "vi": "Trà sữa Chai",
              "tl": "Chai Tea Latte"
            },
            "description": {
              "en": "Spiced black tea concentrate blended with steamed milk and aromatic spices.",
              "es": "Concentrado de té negro especiado mezclado con leche vaporizada y especias aromáticas.",
              "zh-CN": "香浓红茶浓缩液与蒸奶及香料混合。",
              "vi": "Hỗn hợp trà đen đậm đà pha với sữa hấp và các loại gia vị thơm.",
              "tl": "Spiced black tea concentrate blended with steamed milk and aromatic spices."
            },
            "price": 4.75,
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
    "id": "kim-son-houston",
    "name": "Kim Son",
    "city": "Houston",
    "state": "TX",
    "neighborhood": "EaDo",
    "zip": "77003",
    "address": "2001 St Emanuel St",
    "phone": "(713) 222-6885",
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
    "sourceUrl": "https://www.kimson.com/",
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
              "es": "Rollos de Huevo (2)",
              "zh-CN": "蛋卷 (2)",
              "vi": "Chả Giò (2)",
              "tl": "Egg Rolls (2)"
            },
            "description": {
              "en": "Crispy fried rolls filled with pork and vegetables.",
              "es": "Rollos fritos crujientes rellenos de cerdo y verduras.",
              "zh-CN": "脆皮炸春卷，填有猪肉和蔬菜。",
              "vi": "Chả giò chiên giòn nhân thịt heo và rau củ.",
              "tl": "Malutong na pritong rolly na puno ng baboy at mga gulay."
            },
            "price": 3.95,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "spring-rolls-2-2",
            "name": {
              "en": "Spring Rolls (2)",
              "es": "Rollos Primavera (2)",
              "zh-CN": "春卷 (2)",
              "vi": "Gỏi Cuốn (2)",
              "tl": "Spring Rolls (2)"
            },
            "description": {
              "en": "Fresh rice paper rolls with shrimp, pork, and vermicelli.",
              "es": "Rollos frescos de papel de arroz con camarones, cerdo y fideos.",
              "zh-CN": "鲜虾、猪肉和粉丝米纸卷。",
              "vi": "Gỏi cuốn tôm thịt tươi với bún.",
              "tl": "Sariwang rice paper rolls na may hipon, baboy, at vermicelli."
            },
            "price": 4.5,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "fried-wontons-6-3",
            "name": {
              "en": "Fried Wontons (6)",
              "es": "Wantones Fritos (6)",
              "zh-CN": "炸云吞 (6)",
              "vi": "Hoành Thánh Chiên (6)",
              "tl": "Pritong Wonton (6)"
            },
            "description": {
              "en": "Crispy wontons stuffed with minced pork.",
              "es": "Wantones crujientes rellenos de cerdo picado.",
              "zh-CN": "脆皮云吞，填有碎猪肉。",
              "vi": "Hoành thánh chiên giòn nhân thịt heo băm.",
              "tl": "Malutong na wonton na puno ng giniling na baboy."
            },
            "price": 6.95,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "chicken-satay-4-4",
            "name": {
              "en": "Chicken Satay (4)",
              "es": "Satay de Pollo (4)",
              "zh-CN": "鸡肉沙爹 (4)",
              "vi": "Gà Satay (4)",
              "tl": "Chicken Satay (4)"
            },
            "description": {
              "en": "Grilled marinated chicken skewers served with peanut sauce.",
              "es": "Brochetas de pollo marinadas a la parrilla servidas con salsa de maní.",
              "zh-CN": "烤腌鸡肉串配花生酱。",
              "vi": "Gà xiên nướng ướp gia vị ăn kèm sốt đậu phộng.",
              "tl": "Inihaw na marinated na chicken skewers na isini-serve na may peanut sauce."
            },
            "price": 8.95,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "pot-stickers-6-5",
            "name": {
              "en": "Pot Stickers (6)",
              "es": "Empanadillas Japonesas (6)",
              "zh-CN": "锅贴 (6)",
              "vi": "Há Cảo Chiên (6)",
              "tl": "Pot Stickers (6)"
            },
            "description": {
              "en": "Pan-fried pork and vegetable dumplings.",
              "es": "Dumplings de cerdo y verduras fritos en sartén.",
              "zh-CN": "煎猪肉蔬菜饺子。",
              "vi": "Bánh xếp nhân thịt heo và rau củ áp chảo.",
              "tl": "Pan-fried pork at vegetable dumplings."
            },
            "price": 7.95,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "salt-pepper-calamari-6",
            "name": {
              "en": "Salt & Pepper Calamari",
              "es": "Calamar a la Pimienta",
              "zh-CN": "椒盐鲜鱿",
              "vi": "Mực Rang Muối",
              "tl": "Salt & Pepper Calamari"
            },
            "description": {
              "en": "Lightly battered calamari tossed with jalapeños and onions.",
              "es": "Calamar empanizado ligeramente salteado con jalapeños y cebollas.",
              "zh-CN": "裹上薄面糊的鱿鱼，配墨西哥辣椒和洋葱。",
              "vi": "Mực tẩm bột nhẹ xào với ớt jalapeno và hành tây.",
              "tl": "Magaan na battered na pusit na hinaluan ng jalapeños at sibuyas."
            },
            "price": 13.95,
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
          "vi": "Món Súp",
          "tl": "Mga Sabaw"
        },
        "items": [
          {
            "id": "wonton-soup-1",
            "name": {
              "en": "Wonton Soup",
              "es": "Sopa de Wantón",
              "zh-CN": "云吞汤",
              "vi": "Súp Hoành Thánh",
              "tl": "Wonton Soup"
            },
            "description": {
              "en": "Pork wontons with vegetables in clear chicken broth.",
              "es": "Wantones de cerdo con verduras en caldo de pollo claro.",
              "zh-CN": "猪肉云吞配蔬菜于清鸡汤中。",
              "vi": "Hoành thánh heo với rau củ trong nước dùng gà trong.",
              "tl": "Pork wonton na may mga gulay sa malinaw na sabaw ng manok."
            },
            "price": 4.95,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "hot-sour-soup-2",
            "name": {
              "en": "Hot & Sour Soup",
              "es": "Sopa Agripicante",
              "zh-CN": "酸辣汤",
              "vi": "Súp Chua Cay",
              "tl": "Hot & Sour Soup"
            },
            "description": {
              "en": "Spicy and tangy broth with tofu, bamboo shoots, and mushrooms.",
              "es": "Caldo picante y acidito con tofu, brotes de bambú y champiñones.",
              "zh-CN": "香辣浓汤，含豆腐、竹笋和蘑菇。",
              "vi": "Nước dùng chua cay với đậu hũ, măng và nấm.",
              "tl": "Maanghang at maasim na sabaw na may tokwa, bamboo shoots, at kabute."
            },
            "price": 4.95,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "seafood-crab-meat-soup-3",
            "name": {
              "en": "Seafood Crab Meat Soup",
              "es": "Sopa de Mariscos y Carne de Cangrejo",
              "zh-CN": "海鲜蟹肉羹",
              "vi": "Súp Cua Hải Sản",
              "tl": "Seafood Crab Meat Soup"
            },
            "description": {
              "en": "Thick comforting soup with real crab meat and seafood.",
              "es": "Sopa espesa y reconfortante con carne real de cangrejo y mariscos.",
              "zh-CN": "浓郁暖胃的汤，含有真蟹肉和海鲜。",
              "vi": "Súp sền sệt bổ dưỡng với thịt cua thật và hải sản.",
              "tl": "Malapot na sabaw na may tunay na laman ng alimasag at seafood."
            },
            "price": 6.95,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          }
        ]
      },
      {
        "id": "pho-noodle-soups-3",
        "name": {
          "en": "Pho & Noodle Soups",
          "es": "Sopas Pho y de Fideos",
          "zh-CN": "越南河粉及面汤",
          "vi": "Phở & Món Mì Nước",
          "tl": "Pho & Mga Noodles na Sabaw"
        },
        "items": [
          {
            "id": "pho-dac-biet-special-beef-pho-1",
            "name": {
              "en": "Pho Dac Biet (Special Beef Pho)",
              "es": "Pho Dac Biet (Pho de Res Especial)",
              "zh-CN": "招牌火车头河粉",
              "vi": "Phở Đặc Biệt",
              "tl": "Pho Dac Biet (Espesyal na Beef Pho)"
            },
            "description": {
              "en": "Rice noodle soup with sliced steak, brisket, tendon, and tripe.",
              "es": "Sopa de fideos de arroz con bistec en lonchas, falda, tendón y mondongo.",
              "zh-CN": "河粉配生牛肉片、胸肉、牛筋和牛肚。",
              "vi": "Phở bò tái, nạm, gân, sách.",
              "tl": "Rice noodle soup na may hiwa-hiwang karne ng baka, brisket, tendon, at tripe."
            },
            "price": 13.95,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "pho-chicken-pho-ga-2",
            "name": {
              "en": "Pho Chicken (Pho Ga)",
              "es": "Pho de Pollo (Pho Ga)",
              "zh-CN": "鸡肉河粉",
              "vi": "Phở Gà",
              "tl": "Pho Chicken (Pho Ga)"
            },
            "description": {
              "en": "Rice noodle soup with shredded chicken breast in clear broth.",
              "es": "Sopa de fideos de arroz con pechuga de pollo desmenuzada en caldo claro.",
              "zh-CN": "清鸡汤鸡丝河粉。",
              "vi": "Phở gà xé phay nước dùng trong.",
              "tl": "Rice noodle soup na may shredded chicken breast sa malinaw na sabaw."
            },
            "price": 12.95,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "mi-hoanh-thanh-wonton-egg-noodle-soup-3",
            "name": {
              "en": "Mi Hoanh Thanh (Wonton Egg Noodle Soup)",
              "es": "Mi Hoanh Thanh (Sopa de Fideos con Wantón)",
              "zh-CN": "云吞面",
              "vi": "Mì Hoành Thánh",
              "tl": "Mi Hoanh Thanh (Wonton Egg Noodle Soup)"
            },
            "description": {
              "en": "Egg noodles with pork wontons and barbecue pork.",
              "es": "Fideos de huevo con wantones de cerdo y cerdo asado a la barbacoa.",
              "zh-CN": "鸡蛋面配猪肉云吞和叉烧。",
              "vi": "Mì trứng với hoành thánh và xá xíu.",
              "tl": "Egg noodles na may pork wontons at barbecue pork."
            },
            "price": 13.5,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          }
        ]
      },
      {
        "id": "rice-vermicelli-4",
        "name": {
          "en": "Rice & Vermicelli",
          "es": "Arroz y Fideos de Vermicelli",
          "zh-CN": "米饭与细粉",
          "vi": "Cơm & Bún",
          "tl": "Kanin & Vermicelli"
        },
        "items": [
          {
            "id": "grilled-pork-vermicelli-bun-thit-nuong-1",
            "name": {
              "en": "Grilled Pork Vermicelli (Bun Thit Nuong)",
              "es": "Vermicelli con Cerdo Asado (Bun Thit Nuong)",
              "zh-CN": "烤猪肉细粉",
              "vi": "Bún Thịt Nướng",
              "tl": "Grilled Pork Vermicelli (Bun Thit Nuong)"
            },
            "description": {
              "en": "Vermicelli noodles topped with grilled pork, peanuts, and fish sauce.",
              "es": "Fideos vermicelli con cerdo a la parrilla, maní y salsa de pescado.",
              "zh-CN": "细粉配烤猪肉、花生和鱼露。",
              "vi": "Bún thịt nướng ăn kèm đậu phộng và nước mắm.",
              "tl": "Vermicelli noodles na nilagyan ng inihaw na baboy, mani, at fish sauce."
            },
            "price": 13.95,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "grilled-pork-chop-rice-plate-com-tam-suon-2",
            "name": {
              "en": "Grilled Pork Chop Rice Plate (Com Tam Suon)",
              "es": "Plato de Arroz con Chuleta de Cerdo Asada (Com Tam Suon)",
              "zh-CN": "碎米饭配烤猪排",
              "vi": "Cơm Tấm Sườn Nướng",
              "tl": "Grilled Pork Chop Rice Plate (Com Tam Suon)"
            },
            "description": {
              "en": "Broken rice served with a grilled marinated pork chop and pickled veggies.",
              "es": "Arroz partido servido con una chuleta de cerdo marinada a la parrilla y verduras en escabeche.",
              "zh-CN": "碎米饭配烤腌猪排和泡菜。",
              "vi": "Cơm tấm sườn nướng kèm đồ chua.",
              "tl": "Broken rice na isini-serve na may inihaw na marinated pork chop at atsara."
            },
            "price": 14.5,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "kim-son-special-fried-rice-3",
            "name": {
              "en": "Kim Son Special Fried Rice",
              "es": "Arroz Frito Especial Kim Son",
              "zh-CN": "金山招牌炒饭",
              "vi": "Cơm Chiên Kim Sơn",
              "tl": "Kim Son Special Fried Rice"
            },
            "description": {
              "en": "Wok-fried rice with chicken, beef, shrimp, and Chinese sausage.",
              "es": "Arroz frito al wok con pollo, res, camarones y salchicha china.",
              "zh-CN": "炒饭搭配鸡肉、牛肉、虾仁和中式香肠。",
              "vi": "Cơm chiên thập cẩm với gà, bò, tôm và lạp xưởng.",
              "tl": "Wok-fried rice na may manok, baka, hipon, at Chinese sausage."
            },
            "price": 15.95,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          }
        ]
      },
      {
        "id": "entrees-5",
        "name": {
          "en": "Entrees",
          "es": "Platos Principales",
          "zh-CN": "主菜",
          "vi": "Món Chính",
          "tl": "Mga Pangunahing Ulam"
        },
        "items": [
          {
            "id": "beef-with-broccoli-1",
            "name": {
              "en": "Beef with Broccoli",
              "es": "Res con Brócoli",
              "zh-CN": "西兰花牛肉",
              "vi": "Bò Xào Bông Cải",
              "tl": "Beef with Broccoli"
            },
            "description": {
              "en": "Stir-fried beef and fresh broccoli in a savory brown sauce.",
              "es": "Res salteada y brócoli fresco en una sabrosa salsa marrón.",
              "zh-CN": "炒牛肉和新鲜西兰花，配美味棕色酱汁。",
              "vi": "Bò xào bông cải xanh tươi với sốt nâu đậm đà.",
              "tl": "Stir-fried na baka at sariwang broccoli sa malinamnam na brown sauce."
            },
            "price": 16.95,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "general-tso-s-chicken-2",
            "name": {
              "en": "General Tso's Chicken",
              "es": "Pollo General Tso",
              "zh-CN": "左宗鸡",
              "vi": "Gà Tướng Tôn",
              "tl": "General Tso's Chicken"
            },
            "description": {
              "en": "Crispy chicken chunks in a sweet and slightly spicy tangy sauce.",
              "es": "Trozos de pollo crujientes en una salsa dulce y ligeramente picante.",
              "zh-CN": "脆皮鸡块，裹上甜辣微酸的酱汁。",
              "vi": "Gà chiên giòn sốt chua ngọt hơi cay.",
              "tl": "Malutong na piraso ng manok sa matamis at medyo maanghang na sarsa."
            },
            "price": 16.5,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "sweet-and-sour-pork-3",
            "name": {
              "en": "Sweet and Sour Pork",
              "es": "Cerdo Agridulce",
              "zh-CN": "甜酸肉",
              "vi": "Heo Xào Chua Ngọt",
              "tl": "Sweet and Sour Pork"
            },
            "description": {
              "en": "Battered pork with bell peppers, onions, and pineapple in sweet & sour sauce.",
              "es": "Cerdo empanizado con pimientos, cebollas y piña en salsa agridulce.",
              "zh-CN": "挂糊猪肉配青椒、洋葱和菠萝，佐以甜酸酱。",
              "vi": "Thịt heo tẩm bột chiên với ớt chuông, hành tây và thơm trong sốt chua ngọt.",
              "tl": "Battered pork na may bell peppers, sibuyas, at pinya sa sweet & sour sauce."
            },
            "price": 15.95,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "mongolian-beef-4",
            "name": {
              "en": "Mongolian Beef",
              "es": "Res Mongola",
              "zh-CN": "蒙古牛肉",
              "vi": "Bò Xào Mông Cổ",
              "tl": "Mongolian Beef"
            },
            "description": {
              "en": "Sliced beef stir-fried with scallions and onions in a rich savory glaze.",
              "es": "Res en lonchas salteada con cebollines y cebollas en un rico glaseado sabroso.",
              "zh-CN": "牛肉片与葱洋葱大火快炒，酱香浓郁。",
              "vi": "Thịt bò thái lát xào hành lá và hành tây trong sốt đậm đà.",
              "tl": "Hiwa-hiwang baka na stir-fried na may scallions at sibuyas sa malinamnam na glaze."
            },
            "price": 17.5,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "shrimp-with-lobster-sauce-5",
            "name": {
              "en": "Shrimp with Lobster Sauce",
              "es": "Camarones en Salsa de Langosta",
              "zh-CN": "龙虾汁虾仁",
              "vi": "Tôm Sốt Tôm Hùm",
              "tl": "Shrimp with Lobster Sauce"
            },
            "description": {
              "en": "Shrimp sautéed with minced pork, peas, carrots in egg garlic sauce.",
              "es": "Camarones salteados con cerdo picado, guisantes, zanahorias en salsa de huevo y ajo.",
              "zh-CN": "虾仁与碎猪肉、青豆、胡萝卜炒制，配蛋花蒜香汁。",
              "vi": "Tôm xào thịt heo băm, đậu Hà Lan, cà rốt trong sốt trứng tỏi.",
              "tl": "Hipon na iginisa na may giniling na baboy, gisantes, karot sa egg garlic sauce."
            },
            "price": 18.95,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "szechuan-tofu-6",
            "name": {
              "en": "Szechuan Tofu",
              "es": "Tofu Estilo Szechuan",
              "zh-CN": "四川豆腐",
              "vi": "Đậu Hũ Tứ Xuyên",
              "tl": "Szechuan Tofu"
            },
            "description": {
              "en": "Fried tofu cubes cooked in a spicy Szechuan chili bean sauce.",
              "es": "Cubos de tofu frito cocinados en una salsa picante de frijol y chile Szechuan.",
              "zh-CN": "炸豆腐块，用香辣四川豆瓣酱烹制。",
              "vi": "Đậu hũ chiên xào trong sốt ớt cay Tứ Xuyên.",
              "tl": "Pritong tokwa na niluto sa maanghang na Szechuan chili bean sauce."
            },
            "price": 14.5,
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
        "id": "beverages-6",
        "name": {
          "en": "Beverages",
          "es": "Bebidas",
          "zh-CN": "饮品",
          "vi": "Đồ Uống",
          "tl": "Mga Inumin"
        },
        "items": [
          {
            "id": "vietnamese-iced-coffee-ca-phe-sua-da-1",
            "name": {
              "en": "Vietnamese Iced Coffee (Ca Phe Sua Da)",
              "es": "Café Helado Vietnamita (Ca Phe Sua Da)",
              "zh-CN": "越南冰咖啡",
              "vi": "Cà Phê Sữa Đá",
              "tl": "Vietnamese Iced Coffee (Ca Phe Sua Da)"
            },
            "description": {
              "en": "Strong dark roast coffee dripped with sweetened condensed milk over ice.",
              "es": "Café oscuro de tueste fuerte goteado con leche condensada azucarada sobre hielo.",
              "zh-CN": "浓郁深焙滴漏咖啡加炼乳与冰块。",
              "vi": "Cà phê phin đậm đặc pha sữa đặc có đường và đá.",
              "tl": "Malakas na dark roast coffee na hinaluan ng condensed milk at yelo."
            },
            "price": 4.5,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "thai-iced-tea-2",
            "name": {
              "en": "Thai Iced Tea",
              "es": "Té Helado Tailandés",
              "zh-CN": "泰式冰茶",
              "vi": "Trà Thái Đỏ",
              "tl": "Thai Iced Tea"
            },
            "description": {
              "en": "Sweet brewed Thai tea topped with half-and-half.",
              "es": "Té tailandés dulce infusionado cubierto con crema ligera.",
              "zh-CN": "香甜泰式茶顶层加半均脂奶油。",
              "vi": "Trà Thái ngọt pha sẵn phủ kem sữa.",
              "tl": "Matamis na Thai tea na nilagyan ng half-and-half."
            },
            "price": 4.5,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "fresh-young-coconut-3",
            "name": {
              "en": "Fresh Young Coconut",
              "es": "Coco Joven Fresco",
              "zh-CN": "新鲜嫩椰子",
              "vi": "Dừa Tươi",
              "tl": "Sariwang Buko"
            },
            "description": {
              "en": "Whole chilled young coconut served with sweet coconut water.",
              "es": "Coco tierno y frío entero servido con agua de coco dulce.",
              "zh-CN": "整颗冰镇嫩椰子，含有甘甜椰子水。",
              "vi": "Dừa tươi nguyên trái ướp lạnh với nước dừa ngọt.",
              "tl": "Buong malamig na sariwang buko na may matamis na sabaw."
            },
            "price": 5.95,
            "dietaryTags": [
              "vegetarian",
              "vegan",
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "soft-drinks-4",
            "name": {
              "en": "Soft Drinks",
              "es": "Refrescos",
              "zh-CN": "软饮",
              "vi": "Nước Ngọt",
              "tl": "Mga Soft Drinks"
            },
            "description": {
              "en": "Choice of Coke, Diet Coke, Sprite, or Dr Pepper.",
              "es": "Elección de Coke, Diet Coke, Sprite o Dr Pepper.",
              "zh-CN": "可口可乐、健怡可乐、雪碧或博士茶可乐可选。",
              "vi": "Lựa chọn Coca, Diet Coke, Sprite hoặc Dr Pepper.",
              "tl": "Pagpipilian ng Coke, Diet Coke, Sprite, o Dr Pepper."
            },
            "price": 2.75,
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
    "id": "pitch-25-beer-park-houston",
    "name": "Pitch 25 Beer Park",
    "city": "Houston",
    "state": "TX",
    "neighborhood": "EaDo",
    "zip": "77003",
    "address": "2120 Walker St",
    "phone": "(713) 401-4311",
    "openingHours": {
      "mon": {
        "open": "11:00",
        "close": "00:00"
      },
      "tue": {
        "open": "11:00",
        "close": "00:00"
      },
      "wed": {
        "open": "11:00",
        "close": "00:00"
      },
      "thu": {
        "open": "11:00",
        "close": "00:00"
      },
      "fri": {
        "open": "11:00",
        "close": "02:00"
      },
      "sat": {
        "open": "11:00",
        "close": "02:00"
      },
      "sun": {
        "open": "11:00",
        "close": "00:00"
      }
    },
    "lastVerified": "2027-01-01",
    "sourceUrl": "https://pitch25.com/",
    "isPlaceholder": false,
    "categories": [
      {
        "id": "starters-1",
        "name": {
          "en": "Starters",
          "es": "Entradas",
          "zh-CN": "头盘",
          "vi": "Món khai vị",
          "tl": "Pampagana"
        },
        "items": [
          {
            "id": "pretzel-1",
            "name": {
              "en": "Pretzel",
              "es": "Pretzel",
              "zh-CN": "软面包圈",
              "vi": "Bánh mì xoắn",
              "tl": "Pretzel"
            },
            "description": {
              "en": "Giant Bavarian pretzel served with beer cheese and mustard.",
              "es": "Pretzel bávaro gigante servido con queso de cerveza y mostaza.",
              "zh-CN": "巨型巴伐利亚软面包圈，配啤酒奶酪和芥末。",
              "vi": "Bánh mì xoắn Bavaria khổng lồ ăn kèm phô mai bia và mù tạt.",
              "tl": "Higanteng Bavarian pretzel na inihain na may keso ng serbesa at mustasa."
            },
            "price": 12,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "loaded-fries-2",
            "name": {
              "en": "Loaded Fries",
              "es": "Papas Fritas Cargadas",
              "zh-CN": "招牌薯条",
              "vi": "Khoai tây chiên đặc biệt",
              "tl": "Loaded Fries"
            },
            "description": {
              "en": "Crispy fries topped with melted cheese, bacon, and green onions.",
              "es": "Papas fritas crujientes cubiertas con queso derretido, tocino y cebollas verdes.",
              "zh-CN": "香脆薯条配融化奶酪、培根和葱花。",
              "vi": "Khoai tây chiên giòn phủ phô mai chảy, thịt xông khói và hành lá.",
              "tl": "Malutong na fries na nilagyan ng tinunaw na keso, bacon, at berdeng sibuyas."
            },
            "price": 11,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "chicken-wings-3",
            "name": {
              "en": "Chicken Wings",
              "es": "Alitas de Pollo",
              "zh-CN": "炸鸡翅",
              "vi": "Cánh gà chiên",
              "tl": "Chicken Wings"
            },
            "description": {
              "en": "Crispy wings tossed in your choice of buffalo or BBQ sauce.",
              "es": "Alitas crujientes bañadas en tu elección de salsa búfalo o barbacoa.",
              "zh-CN": "香脆鸡翅，可选择水牛城辣酱或烧烤酱。",
              "vi": "Cánh gà giòn sốt bơ cay hoặc sốt BBQ tùy chọn.",
              "tl": "Malutong na pakpak na nilagyan ng iyong piniling buffalo o BBQ sauce."
            },
            "price": 15,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "queso-chips-4",
            "name": {
              "en": "Queso & Chips",
              "es": "Queso y Chips",
              "zh-CN": "奶酪酱配玉米片",
              "vi": "Queso và bánh ngô chiên giòn",
              "tl": "Queso & Chips"
            },
            "description": {
              "en": "Warm melted cheese dip served with house-made tortilla chips.",
              "es": "Salsa de queso fundido caliente servida con totopos caseros.",
              "zh-CN": "温热融化奶酪酱，配自制玉米片。",
              "vi": "Sốt phô mai nóng chảy ăn kèm bánh ngô chiên giòn tự làm.",
              "tl": "Mainit na tinunaw na keso na inihain na may gawang-bahay na tortilla chips."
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
        "id": "burgers-sandwiches-2",
        "name": {
          "en": "Burgers & Sandwiches",
          "es": "Hamburguesas y Sándwiches",
          "zh-CN": "汉堡与三明治",
          "vi": "Burger và Sandwich",
          "tl": "Burgers at Sandwiches"
        },
        "items": [
          {
            "id": "pitch-25-burger-1",
            "name": {
              "en": "Pitch 25 Burger",
              "es": "Hamburguesa Pitch 25",
              "zh-CN": "Pitch 25 汉堡",
              "vi": "Burger Pitch 25",
              "tl": "Pitch 25 Burger"
            },
            "description": {
              "en": "Double beef patty, American cheese, lettuce, tomato, and special sauce.",
              "es": "Doble carne de res, queso americano, lechuga, tomate y salsa especial.",
              "zh-CN": "双层牛肉饼，美国奶酪，生菜，西红柿和特制酱汁。",
              "vi": "Hai lớp thịt bò, phô mai Mỹ, xà lách, cà chua và sốt đặc biệt.",
              "tl": "Dobleng beef patty, American cheese, lettuce, kamatis, at espesyal na sarsa."
            },
            "price": 16,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "bacon-cheeseburger-2",
            "name": {
              "en": "Bacon Cheeseburger",
              "es": "Hamburguesa con Tocino y Queso",
              "zh-CN": "培根芝士汉堡",
              "vi": "Burger thịt xông khói phô mai",
              "tl": "Bacon Cheeseburger"
            },
            "description": {
              "en": "Beef patty topped with crispy bacon, cheddar, lettuce, and onions.",
              "es": "Carne de res cubierta con tocino crujiente, cheddar, lechuga y cebolla.",
              "zh-CN": "牛肉饼配香脆培根、切达奶酪、生菜和洋葱。",
              "vi": "Thịt bò phủ thịt xông khói giòn, phô mai cheddar, xà lách và hành tây.",
              "tl": "Beef patty na nilagyan ng malutong na bacon, cheddar, lettuce, at sibuyas."
            },
            "price": 17,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "crispy-chicken-sandwich-3",
            "name": {
              "en": "Crispy Chicken Sandwich",
              "es": "Sándwich de Pollo Crujiente",
              "zh-CN": "香酥鸡肉三明治",
              "vi": "Sandwich gà giòn",
              "tl": "Crispy Chicken Sandwich"
            },
            "description": {
              "en": "Fried chicken breast, pickles, slaw, and spicy mayo on a brioche bun.",
              "es": "Pechuga de pollo frita, pepinillos, ensalada de col y mayonesa picante en pan brioche.",
              "zh-CN": "炸鸡胸肉，酸黄瓜，卷心菜沙拉和香辣蛋黄酱，配奶油蛋卷面包。",
              "vi": "Ức gà chiên giòn, dưa chuột muối, salad bắp cải và sốt mayo cay trên bánh mì brioche.",
              "tl": "Fried chicken breast, pickles, slaw, at spicy mayo sa isang brioche bun."
            },
            "price": 15,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "smash-burger-4",
            "name": {
              "en": "Smash Burger",
              "es": "Hamburguesa Smash",
              "zh-CN": "压制汉堡",
              "vi": "Burger ép",
              "tl": "Smash Burger"
            },
            "description": {
              "en": "Single smashed patty with caramelized onions and American cheese.",
              "es": "Carne aplastada con cebollas caramelizadas y queso americano.",
              "zh-CN": "单层压制牛肉饼配焦糖洋葱和美国奶酪。",
              "vi": "Thịt bò ép đơn với hành tây caramel và phô mai Mỹ.",
              "tl": "Isang smashed patty na may caramelized onions at American cheese."
            },
            "price": 13,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          }
        ]
      },
      {
        "id": "pizzas-3",
        "name": {
          "en": "Pizzas",
          "es": "Pizzas",
          "zh-CN": "比萨",
          "vi": "Pizza",
          "tl": "Pizzas"
        },
        "items": [
          {
            "id": "cheese-pizza-1",
            "name": {
              "en": "Cheese Pizza",
              "es": "Pizza de Queso",
              "zh-CN": "奶酪比萨",
              "vi": "Pizza phô mai",
              "tl": "Cheese Pizza"
            },
            "description": {
              "en": "Classic tomato sauce and mozzarella cheese on a crispy crust.",
              "es": "Salsa de tomate clásica y queso mozzarella sobre una masa crujiente.",
              "zh-CN": "经典番茄酱和马苏里拉奶酪，香脆饼底。",
              "vi": "Sốt cà chua cổ điển và phô mai mozzarella trên lớp đế giòn.",
              "tl": "Klasikong tomato sauce at mozzarella cheese sa malutong na crust."
            },
            "price": 14,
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
              "zh-CN": "意式辣香肠比萨",
              "vi": "Pizza xúc xích Ý",
              "tl": "Pepperoni Pizza"
            },
            "description": {
              "en": "Loaded with sliced pepperoni and mozzarella over tomato sauce.",
              "es": "Repleta de rodajas de pepperoni y mozzarella sobre salsa de tomate.",
              "zh-CN": "铺满意式辣香肠片和马苏里拉奶酪，搭配番茄酱。",
              "vi": "Phủ đầy xúc xích Ý cắt lát và phô mai mozzarella trên nền sốt cà chua.",
              "tl": "Nilagyan ng hiniwang pepperoni at mozzarella sa ibabaw ng tomato sauce."
            },
            "price": 16,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "margherita-pizza-3",
            "name": {
              "en": "Margherita Pizza",
              "es": "Pizza Margarita",
              "zh-CN": "玛格丽特比萨",
              "vi": "Pizza Margherita",
              "tl": "Margherita Pizza"
            },
            "description": {
              "en": "Fresh mozzarella, tomatoes, and basil leaves.",
              "es": "Mozzarella fresca, tomates y hojas de albahaca.",
              "zh-CN": "新鲜马苏里拉奶酪、番茄和罗勒叶。",
              "vi": "Phô mai mozzarella tươi, cà chua và lá húng quế.",
              "tl": "Sariwang mozzarella, kamatis, at dahon ng basil."
            },
            "price": 15,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "meat-lovers-pizza-4",
            "name": {
              "en": "Meat Lovers Pizza",
              "es": "Pizza Carnívora",
              "zh-CN": "肉食者比萨",
              "vi": "Pizza thập cẩm thịt",
              "tl": "Meat Lovers Pizza"
            },
            "description": {
              "en": "Pepperoni, sausage, bacon, and ham with mozzarella.",
              "es": "Pepperoni, salchicha, tocino y jamón con mozzarella.",
              "zh-CN": "意式辣香肠、香肠、培根、火腿加马苏里拉奶酪。",
              "vi": "Xúc xích Ý, xúc xích tươi, thịt xông khói và giăm bông với phô mai mozzarella.",
              "tl": "Pepperoni, sausage, bacon, at ham na may mozzarella."
            },
            "price": 18,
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
          "vi": "Món ăn kèm",
          "tl": "Mga Pihit"
        },
        "items": [
          {
            "id": "french-fries-1",
            "name": {
              "en": "French Fries",
              "es": "Papas Fritas",
              "zh-CN": "薯条",
              "vi": "Khoai tây chiên",
              "tl": "French Fries"
            },
            "description": {
              "en": "Golden, crispy french fries salted to perfection.",
              "es": "Papas fritas doradas y crujientes con su punto perfecto de sal.",
              "zh-CN": "金黄酥脆的薯条，咸香可口。",
              "vi": "Khoai tây chiên vàng giòn vừa vặn.",
              "tl": "Ginintuan, malutong na french fries na may perpektong alat."
            },
            "price": 5,
            "dietaryTags": [
              "vegetarian",
              "vegan",
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "onion-rings-2",
            "name": {
              "en": "Onion Rings",
              "es": "Aros de Cebolla",
              "zh-CN": "洋葱圈",
              "vi": "Hành tây chiên giòn",
              "tl": "Onion Rings"
            },
            "description": {
              "en": "Crispy battered onion rings served with dipping sauce.",
              "es": "Aros de cebolla rebozados y crujientes servidos con salsa para dipear.",
              "zh-CN": "香脆面糊洋葱圈，配蘸酱。",
              "vi": "Hành tây tẩm bột chiên giòn ăn kèm sốt chấm.",
              "tl": "Malutong na battered onion rings na inihain na may dipping sauce."
            },
            "price": 7,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "side-salad-3",
            "name": {
              "en": "Side Salad",
              "es": "Ensalada Acompañamiento",
              "zh-CN": "小沙拉",
              "vi": "Salad nhỏ",
              "tl": "Side Salad"
            },
            "description": {
              "en": "Mixed greens, cherry tomatoes, cucumbers, and house dressing.",
              "es": "Verduras mixtas, tomates cherry, pepinos y aderezo de la casa.",
              "zh-CN": "混合生菜、圣女果、黄瓜和自制沙拉酱。",
              "vi": "Rau trộn, cà chua bi, dưa chuột và sốt trộn tự làm.",
              "tl": "Mixed greens, cherry tomatoes, cucumber, at house dressing."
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
            "id": "tater-tots-4",
            "name": {
              "en": "Tater Tots",
              "es": "Tater Tots",
              "zh-CN": "薯球",
              "vi": "Khoai tây nghiền viên chiên",
              "tl": "Tater Tots"
            },
            "description": {
              "en": "Crispy bite-sized grated potato cylinders.",
              "es": "Cilindros de papa rallada crujientes y dorados.",
              "zh-CN": "香脆的土豆球。",
              "vi": "Khoai tây bào viên tròn chiên giòn.",
              "tl": "Malutong at maliit na bilog na patatas."
            },
            "price": 6,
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
          "vi": "Tráng miệng",
          "tl": "Mga Matamis"
        },
        "items": [
          {
            "id": "churros-1",
            "name": {
              "en": "Churros",
              "es": "Churros",
              "zh-CN": "吉事果",
              "vi": "Bánh churros",
              "tl": "Churros"
            },
            "description": {
              "en": "Crispy fried dough dusted with cinnamon sugar and chocolate dip.",
              "es": "Masa frita crujiente espolvoreada con azúcar de canela y dip de chocolate.",
              "zh-CN": "香脆炸面团，撒上肉桂糖，配巧克力酱。",
              "vi": "Bột chiên giòn phủ đường quế và sốt chocolate.",
              "tl": "Malutong na pritong dough na may cinnamon sugar at chocolate dip."
            },
            "price": 8,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "chocolate-brownie-2",
            "name": {
              "en": "Chocolate Brownie",
              "es": "Brownie de Chocolate",
              "zh-CN": "巧克力布朗尼",
              "vi": "Bánh Brownie chocolate",
              "tl": "Chocolate Brownie"
            },
            "description": {
              "en": "Warm fudge brownie served with vanilla ice cream.",
              "es": "Brownie de chocolate caliente servido con helado de vainilla.",
              "zh-CN": "温热浓郁的巧克力布朗尼，配香草冰淇淋。",
              "vi": "Bánh brownie chocolate ấm ăn kèm kem vani.",
              "tl": "Mainit na fudge brownie na inihain na may vanilla ice cream."
            },
            "price": 9,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "cheesecake-3",
            "name": {
              "en": "Cheesecake",
              "es": "Pastel de Queso",
              "zh-CN": "芝士蛋糕",
              "vi": "Bánh phô mai",
              "tl": "Cheesecake"
            },
            "description": {
              "en": "New York style cheesecake with a strawberry drizzle.",
              "es": "Pastel de queso estilo Nueva York con salsa de fresa.",
              "zh-CN": "纽约风味芝士蛋糕，淋上草莓酱。",
              "vi": "Bánh phô mai kiểu New York với sốt dâu tây.",
              "tl": "New York style cheesecake na may strawberry drizzle."
            },
            "price": 8.5,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "ice-cream-sundae-4",
            "name": {
              "en": "Ice Cream Sundae",
              "es": "Copa de Helado",
              "zh-CN": "圣代冰淇淋",
              "vi": "Kem ly Sundae",
              "tl": "Ice Cream Sundae"
            },
            "description": {
              "en": "Vanilla ice cream topped with chocolate syrup, nuts, and a cherry.",
              "es": "Helado de vainilla cubierto con sirope de chocolate, nueces y una cereza.",
              "zh-CN": "香草冰淇淋配巧克力糖浆、坚果和樱桃。",
              "vi": "Kem vani phủ siro chocolate, các loại hạt và quả anh đào.",
              "tl": "Vanilla ice cream na nilagyan ng chocolate syrup, mani, at cherry."
            },
            "price": 7.5,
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
    "id": "chapman-kirby-houston",
    "name": "Chapman & Kirby",
    "city": "Houston",
    "state": "TX",
    "neighborhood": "EaDo",
    "zip": "77003",
    "address": "2118 Lamar St",
    "phone": "(713) 228-2582",
    "openingHours": {
      "mon": null,
      "tue": null,
      "wed": {
        "open": "16:00",
        "close": "00:00"
      },
      "thu": {
        "open": "16:00",
        "close": "00:00"
      },
      "fri": {
        "open": "16:00",
        "close": "02:00"
      },
      "sat": {
        "open": "11:00",
        "close": "02:00"
      },
      "sun": {
        "open": "11:00",
        "close": "18:00"
      }
    },
    "lastVerified": "2027-01-01",
    "sourceUrl": "https://www.chapmanandkirby.com",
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
            "id": "crispy-brussels-sprouts-1",
            "name": {
              "en": "Crispy Brussels Sprouts",
              "es": "Brote de Bruselas Crujientes",
              "zh-CN": "香脆抱子甘蓝",
              "vi": "Cải mầm Brussels Giòn",
              "tl": "Malutong na Brussels Sprouts"
            },
            "description": {
              "en": "Flash-fried Brussels sprouts tossed in a sweet chili glaze with bacon bits.",
              "es": "Brote de Bruselas fritos rápidamente con glaseado de chile dulce y trozos de tocino.",
              "zh-CN": "急火炸抱子甘蓝，裹上甜辣酱并配有培根碎。",
              "vi": "Cải mầm Brussels chiên giòn trộn sốt ớt ngọt với thịt xông khói.",
              "tl": "Pinirito at malutong na Brussels sprouts na may sweet chili glaze at bacon."
            },
            "price": 14,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "truffle-fries-2",
            "name": {
              "en": "Truffle Fries",
              "es": "Papas Fritas con Trufa",
              "zh-CN": "松露薯条",
              "vi": "Khoai tây chiên vị Truffle",
              "tl": "Truffle Fries"
            },
            "description": {
              "en": "Hand-cut fries tossed in truffle oil, parmesan cheese, and fresh herbs.",
              "es": "Papas fritas cortadas a mano con aceite de trufa, queso parmesano y hierbas frescas.",
              "zh-CN": "手工切薯条，拌入松露油、帕玛森干酪和新鲜草本。",
              "vi": "Khoai tây cắt tay xóc dầu truffle, phô mai parmesan và rau thơm tươi.",
              "tl": "Hiniwang patatas na may truffle oil, parmesan cheese, at sariwang damo."
            },
            "price": 12,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "wings-3",
            "name": {
              "en": "Wings",
              "es": "Alitas",
              "zh-CN": "鸡翅",
              "vi": "Cánh gà",
              "tl": "Mga Pakpak ng Manok"
            },
            "description": {
              "en": "Crispy chicken wings tossed in choice of buffalo, BBQ, or sweet chili sauce.",
              "es": "Alitas de pollo crujientes con salsa búfalo, barbacoa o chile dulce a elección.",
              "zh-CN": "香脆鸡翅，可选择水牛城酱、烧烤酱或甜辣酱。",
              "vi": "Cánh gà chiên giòn chọn sốt buffalo, BBQ hoặc ớt ngọt.",
              "tl": "Malutong na pakpak ng manok na may pagpipiliang buffalo, BBQ, o sweet chili sauce."
            },
            "price": 16,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "calamari-4",
            "name": {
              "en": "Calamari",
              "es": "Calamares",
              "zh-CN": "炸鱿鱼",
              "vi": "Mực chiên giòn",
              "tl": "Calamari"
            },
            "description": {
              "en": "Lightly battered and fried squid served with marinara and lemon aioli.",
              "es": "Calamar ligeramente empanizado y frito servido con marinara y alioli de limón.",
              "zh-CN": "裹上薄面糊炸至金黄的鱿鱼，配玛格丽特酱和柠檬蒜泥蛋黄酱。",
              "vi": "Mực tẩm bột nhẹ chiên giòn phục vụ kèm sốt marinara và sốt tỏi chanh.",
              "tl": "Banayad na binihisang pusit na pinirito na may marinara at lemon aioli."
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
              "es": "Dip de Espinaca y Alcachofa",
              "zh-CN": "菠菜洋蓟蘸酱",
              "vi": "Sốt nhúng Rau chân vịt Atisô",
              "tl": "Spinach Artichoke Dip"
            },
            "description": {
              "en": "Creamy blend of spinach, artichokes, and melted cheeses served with tortilla chips.",
              "es": "Mezcla cremosa de espinacas, alcachofas y quesos fundidos servida con totopos.",
              "zh-CN": "奶油菠菜、洋蓟和融化芝士的混合物，配玉米片。",
              "vi": "Hỗn hợp kem rau chân vịt, atisô và phô mai tan chảy dùng kèm bánh tortilla.",
              "tl": "Malinamnam na halo ng spinach, artichokes, at natunaw na keso na may tortilla chips."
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
        "id": "handhelds-mains-2",
        "name": {
          "en": "Handhelds & Mains",
          "es": "Platos Principales y Hamburguesas",
          "zh-CN": "主食与汉堡",
          "vi": "Món chính & Bánh mì kẹp",
          "tl": "Mga Pangunahing Pagkain"
        },
        "items": [
          {
            "id": "c-k-burger-1",
            "name": {
              "en": "C&K Burger",
              "es": "Hamburguesa C&K",
              "zh-CN": "C&K 招牌汉堡",
              "vi": "Burger C&K",
              "tl": "C&K Burger"
            },
            "description": {
              "en": "Double beef patty, cheddar cheese, bacon, lettuce, tomato, and special sauce on a brioche bun.",
              "es": "Doble carne de res, queso cheddar, tocino, lechuga, tomate y salsa especial en pan brioche.",
              "zh-CN": "双层牛肉饼、切达干酪、培根、生菜、番茄和特色酱汁，配布里欧修面包。",
              "vi": "Thịt bò hai lớp, phô mai cheddar, thịt xông khói, xà lách, cà chua và sốt đặc biệt trên bánh brioche.",
              "tl": "Dobleng beef patty, cheddar cheese, bacon, lettuce, tomato, at special sauce sa brioche bun."
            },
            "price": 19,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "fried-chicken-sandwich-2",
            "name": {
              "en": "Fried Chicken Sandwich",
              "es": "Sándwich de Pollo Frito",
              "zh-CN": "炸鸡三明治",
              "vi": "Bánh mì gà chiên",
              "tl": "Fried Chicken Sandwich"
            },
            "description": {
              "en": "Crispy chicken breast, spicy slaw, pickles, and honey mustard on a toasted bun.",
              "es": "Pechuga de pollo crujiente, ensalada picante, pepinillos y mostaza con miel en pan tostado.",
              "zh-CN": "香脆鸡胸肉、香辣卷心菜沙拉、酸黄瓜和蜂蜜芥末酱，配烤面包。",
              "vi": "Ức gà giòn, xà lách cay, dưa chuột muối và mù tạc mật ong trên bánh mì nướng.",
              "tl": "Malutong na dibdib ng manok, maanghang na slaw, pickles, at honey mustard sa toasted bun."
            },
            "price": 17,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "steak-frites-3",
            "name": {
              "en": "Steak Frites",
              "es": "Bistec con Papas Fritas",
              "zh-CN": "牛排薯条",
              "vi": "Bít tết khoai tây chiên",
              "tl": "Steak Frites"
            },
            "description": {
              "en": "Grilled flat iron steak served with garlic herb butter and hand-cut fries.",
              "es": "Bistec a la plancha servido con mantequilla de hierbas y ajo y papas fritas cortadas a mano.",
              "zh-CN": "烤铁板牛排，配大蒜香草黄油和手工切薯条。",
              "vi": "Bít tết nướng phục vụ kèm bơ tỏi thảo mộc và khoai tây chiên cắt tay.",
              "tl": "Inihaw na flat iron steak na may garlic herb butter at hand-cut fries."
            },
            "price": 28,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "shrimp-grits-4",
            "name": {
              "en": "Shrimp & Grits",
              "es": "Camarones con Gachas de Maíz",
              "zh-CN": "鲜虾玉米粥",
              "vi": "Tôm và cháo bắp",
              "tl": "Shrimp & Grits"
            },
            "description": {
              "en": "Sautéed Gulf shrimp, andouille sausage, and Creole sauce over creamy cheddar grits.",
              "es": "Camarones del Golfo salteados, salchicha andouille y salsa criolla sobre gachas de maíz cremosas.",
              "zh-CN": "炒海湾虾、安杜耶香肠和克里奥尔酱，配奶油切达玉米粥。",
              "vi": "Tôm vịnh xào, xúc xích andouille và sốt Creole trên cháo bắp phô mai cheddar kem.",
              "tl": "Sautéed Gulf shrimp, andouille sausage, at Creole sauce sa ibabaw ng creamy cheddar grits."
            },
            "price": 24,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "grilled-salmon-5",
            "name": {
              "en": "Grilled Salmon",
              "es": "Salmón a la Parrilla",
              "zh-CN": "烤三文鱼",
              "vi": "Cá hồi nướng",
              "tl": "Grilled Salmon"
            },
            "description": {
              "en": "Fresh Atlantic salmon served with seasonal vegetables and lemon butter sauce.",
              "es": "Salmón fresco del Atlántico servido con verduras de temporada y salsa de mantequilla y limón.",
              "zh-CN": "新鲜大西洋三文鱼，配时令蔬菜和柠檬黄油酱。",
              "vi": "Cá hồi Đại Tây Dương tươi phục vụ kèm rau củ theo mùa và sốt bơ chanh.",
              "tl": "Sariwang Atlantic salmon na may seasonal vegetables at lemon butter sauce."
            },
            "price": 26,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          }
        ]
      },
      {
        "id": "brunch-specialties-3",
        "name": {
          "en": "Brunch Specialties",
          "es": "Especialidades de Brunch",
          "zh-CN": "早午餐特色",
          "vi": "Đặc sản Brunch",
          "tl": "Mga Espesyal sa Brunch"
        },
        "items": [
          {
            "id": "chicken-waffles-1",
            "name": {
              "en": "Chicken & Waffles",
              "es": "Pollo y Gofres",
              "zh-CN": "炸鸡华夫饼",
              "vi": "Gà và Bánh kếp",
              "tl": "Chicken & Waffles"
            },
            "description": {
              "en": "Belgian waffle topped with crispy fried chicken tenders and warm maple syrup.",
              "es": "Gofre belga con tiras de pollo frito crujiente y jarabe de arce caliente.",
              "zh-CN": "比利时华夫饼配香脆炸鸡柳和温热枫糖浆。",
              "vi": "Bánh kếp Bỉ ăn kèm gà chiên giòn và siro phong ấm.",
              "tl": "Belgian waffle na may malutong na fried chicken tenders at mainit na maple syrup."
            },
            "price": 19,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "breakfast-tacos-2",
            "name": {
              "en": "Breakfast Tacos",
              "es": "Tacos de Desayuno",
              "zh-CN": "早餐塔可",
              "vi": "Tacos ăn sáng",
              "tl": "Breakfast Tacos"
            },
            "description": {
              "en": "Scrambled eggs, cheese, chorizo, and potato in corn tortillas with salsa.",
              "es": "Huevos revueltos, queso, chorizo y papa en tortillas de maíz con salsa.",
              "zh-CN": "炒鸡蛋、奶酪、辣肉肠和土豆，包在玉米饼中配莎莎酱。",
              "vi": "Trứng bác, phô mai, xúc xích chorizo và khoai tây trong bánh tráng bắp với sốt salsa.",
              "tl": "Scrambled eggs, keso, chorizo, at patatas sa corn tortillas na may salsa."
            },
            "price": 14,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "classic-breakfast-3",
            "name": {
              "en": "Classic Breakfast",
              "es": "Desayuno Clásico",
              "zh-CN": "经典早餐",
              "vi": "Bữa sáng cổ điển",
              "tl": "Classic Breakfast"
            },
            "description": {
              "en": "Two eggs any style, bacon or sausage, toast, and breakfast potatoes.",
              "es": "Dos huevos al gusto, tocino o salchicha, tostadas y papas de desayuno.",
              "zh-CN": "两个任意做法的鸡蛋、培根或香肠、吐司和早餐土豆。",
              "vi": "Hai quả trứng tùy chọn, thịt xông khói hoặc xúc xích, bánh mì nướng và khoai tây ăn sáng.",
              "tl": "Dalawang itlog ayon sa gusto, bacon o sausage, toast, at breakfast potatoes."
            },
            "price": 15,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "avocado-toast-4",
            "name": {
              "en": "Avocado Toast",
              "es": "Tostada de Aguacate",
              "zh-CN": "牛油果吐司",
              "vi": "Bánh mì nướng bơ",
              "tl": "Avocado Toast"
            },
            "description": {
              "en": "Smashed avocado, cherry tomatoes, and poached egg on multigrain toast.",
              "es": "Aguacate machacado, tomates cherry y huevo pochado en pan multigrano.",
              "zh-CN": "捣碎的牛油果、圣女果和水波蛋，配多谷物吐司。",
              "vi": "Bơ dầm, cà chua bi và trứng chần trên bánh mì nướng đa ngũ cốc.",
              "tl": "Durog na avocado, cherry tomatoes, at poached egg sa multigrain toast."
            },
            "price": 14,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "steak-eggs-5",
            "name": {
              "en": "Steak & Eggs",
              "es": "Bistec y Huevos",
              "zh-CN": "牛排配蛋",
              "vi": "Bít tết và Trứng",
              "tl": "Steak & Eggs"
            },
            "description": {
              "en": "Grilled sirloin steak with two eggs, breakfast potatoes, and chimichurri.",
              "es": "Bistec de sirloin a la parrilla con dos huevos, papas de desayuno y chimichurri.",
              "zh-CN": "烤西冷牛排配两个鸡蛋、早餐土豆和阿根廷青酱。",
              "vi": "Bít tết thăn nướng với hai quả trứng, khoai tây ăn sáng và sốt chimichurri.",
              "tl": "Inihaw na sirloin steak na may dalawang itlog, breakfast potatoes, at chimichurri."
            },
            "price": 25,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          }
        ]
      },
      {
        "id": "cocktails-drinks-4",
        "name": {
          "en": "Cocktails & Drinks",
          "es": "Cócteles y Bebidas",
          "zh-CN": "鸡尾酒与饮品",
          "vi": "Cocktail & Đồ uống",
          "tl": "Mga Cocktail at Inumin"
        },
        "items": [
          {
            "id": "kirby-old-fashioned-1",
            "name": {
              "en": "Kirby Old Fashioned",
              "es": "Kirby Old Fashioned",
              "zh-CN": "柯比古典鸡尾酒",
              "vi": "Kirby Old Fashioned",
              "tl": "Kirby Old Fashioned"
            },
            "description": {
              "en": "Bourbon, angostura bitters, demerara sugar, and an orange twist.",
              "es": "Bourbon, amargo de angostura, azúcar demerara y piel de naranja.",
              "zh-CN": "波本威士忌、安哥斯图拉苦精、得墨喇糖和橙皮装饰。",
              "vi": "Bourbon, rượu đắng angostura, đường demerara và vỏ cam.",
              "tl": "Bourbon, angostura bitters, demerara sugar, at orange twist."
            },
            "price": 16,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "eado-mule-2",
            "name": {
              "en": "EaDo Mule",
              "es": "EaDo Mule",
              "zh-CN": "东多区骡子鸡尾酒",
              "vi": "EaDo Mule",
              "tl": "EaDo Mule"
            },
            "description": {
              "en": "Vodka, fresh lime juice, ginger beer, and mint garnish.",
              "es": "Vodka, jugo de lima fresco, cerveza de jengibre y adorno de menta.",
              "zh-CN": "伏特加、新鲜青柠汁、姜汁啤酒和薄荷装饰。",
              "vi": "Vodka, nước cốt chanh tươi, bia gừng và bạc hà trang trí.",
              "tl": "Vodka, sariwang juice ng kalamansi, ginger beer, at mint garnish."
            },
            "price": 15,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "spicy-margarita-3",
            "name": {
              "en": "Spicy Margarita",
              "es": "Margarita Picante",
              "zh-CN": "辣玛格丽特",
              "vi": "Margarita Cay",
              "tl": "Spicy Margarita"
            },
            "description": {
              "en": "Tequila, triple sec, lime juice, jalapeño infusion, and agave nectar.",
              "es": "Tequila, triple sec, jugo de lima, infusión de jalapeño y néctar de agave.",
              "zh-CN": "龙舌兰酒、君度橙酒、青柠汁、墨西哥辣椒浸液和龙舌兰花蜜。",
              "vi": "Rượu tequila, triple sec, nước chanh, ngâm ớt jalapeño và mật cây thùa.",
              "tl": "Tequila, triple sec, lime juice, jalapeño infusion, at agave nectar."
            },
            "price": 15,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "chapman-spritz-4",
            "name": {
              "en": "Chapman Spritz",
              "es": "Chapman Spritz",
              "zh-CN": "查普曼汽酒",
              "vi": "Chapman Spritz",
              "tl": "Chapman Spritz"
            },
            "description": {
              "en": "Aperol, prosecco, club soda, and a fresh orange slice.",
              "es": "Aperol, prosecco, agua con gas y una rodaja de naranja fresca.",
              "zh-CN": "阿佩罗、普洛赛克起泡酒、苏打水和新鲜橙片。",
              "vi": "Aperol, prosecco, soda và một lát cam tươi.",
              "tl": "Aperol, prosecco, club soda, at sariwang hiwa ng orange."
            },
            "price": 14,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "espresso-martini-5",
            "name": {
              "en": "Espresso Martini",
              "es": "Espresso Martini",
              "zh-CN": "浓缩咖啡马提尼",
              "vi": "Espresso Martini",
              "tl": "Espresso Martini"
            },
            "description": {
              "en": "Vodka, coffee liqueur, fresh espresso, and simple syrup.",
              "es": "Vodka, licor de café, espresso fresco y jarabe simple.",
              "zh-CN": "伏特加、咖啡利口酒、新鲜浓缩咖啡和糖浆。",
              "vi": "Vodka, rượu mùi cà phê, espresso tươi và nước đường.",
              "tl": "Vodka, coffee liqueur, sariwang espresso, at simple syrup."
            },
            "price": 16,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          }
        ]
      }
    ]
  },
  {
    "id": "in-the-9th-ward-houston",
    "name": "In The 9th Ward",
    "city": "Houston",
    "state": "TX",
    "neighborhood": "EaDo",
    "zip": "77003",
    "address": "2104 Dallas St",
    "phone": "(713) 325-1808",
    "openingHours": {
      "mon": null,
      "tue": {
        "open": "16:00",
        "close": "22:00"
      },
      "wed": {
        "open": "16:00",
        "close": "22:00"
      },
      "thu": {
        "open": "16:00",
        "close": "22:00"
      },
      "fri": {
        "open": "16:00",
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
    "sourceUrl": "https://www.inthe9thward.com",
    "isPlaceholder": false,
    "categories": [
      {
        "id": "starters-1",
        "name": {
          "en": "Starters",
          "es": "Entradas",
          "zh-CN": "头盘",
          "vi": "Món khai vị",
          "tl": "Pampagana"
        },
        "items": [
          {
            "id": "crawfish-beignets-1",
            "name": {
              "en": "Crawfish Beignets",
              "es": "Beignets de Cangrejo de Río",
              "zh-CN": "小龙虾无花果贝涅饼",
              "vi": "Bánh Beignets Nhân Tôm Sông",
              "tl": "Crawfish Beignets"
            },
            "description": {
              "en": "Savory beignets filled with crawfish and served with remoulade sauce.",
              "es": "Beignets salados rellenos de cangrejo de río y servidos con salsa rémoulade.",
              "zh-CN": "填有小龙虾的咸味贝涅饼，配雷莫拉酱。",
              "vi": "Bánh beignets mặn nhân tôm sông và phục vụ kèm sốt remoulade.",
              "tl": "Mga masasarap na beignets na puno ng crawfish at isinasilbihan kasama ang remoulade sauce."
            },
            "price": 14,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "gator-bites-2",
            "name": {
              "en": "Gator Bites",
              "es": "Bocados de Caimán",
              "zh-CN": "短吻鳄肉块",
              "vi": "Thịt Cá Sấu Chiên Giòn",
              "tl": "Mga Subo ng Buwaya"
            },
            "description": {
              "en": "Crispy fried alligator tail served with cajun dipping sauce.",
              "es": "Cola de caimán frita crujiente servida con salsa para dipear estilo cajún.",
              "zh-CN": "香酥炸鳄鱼尾，配卡津蘸酱。",
              "vi": "Đuôi cá sấu chiên giòn phục vụ kèm nước chấm kiểu Cajun.",
              "tl": "Malutong na pritong buntot ng buwaya na isinasilbihan kasama ang cajun dipping sauce."
            },
            "price": 16,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "boudin-balls-3",
            "name": {
              "en": "Boudin Balls",
              "es": "Bolas de Boudin",
              "zh-CN": "布丁香肠丸",
              "vi": "Viên Boudin Chiên",
              "tl": "Boudin Balls"
            },
            "description": {
              "en": "House-made pork and rice sausage balls, breaded and fried golden brown.",
              "es": "Bolas de salchicha de cerdo y arroz hechas en casa, empanizadas y fritas hasta dorar.",
              "zh-CN": "自制猪肉和大米香肠丸，裹面包糠炸至金黄。",
              "vi": "Xúc xích thịt heo và gạo tự làm vo viên, tẩm bột chiên vàng giòn.",
              "tl": "Gawang-bahay na bola ng karneng baboy at kanin na sausage, tinapay at pinirito hanggang maging ginintuang kayumanggi."
            },
            "price": 12,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "fried-green-tomatoes-4",
            "name": {
              "en": "Fried Green Tomatoes",
              "es": "Tomates Verdes Fritos",
              "zh-CN": "炸绿西红柿",
              "vi": "Cà Chua Xanh Chiên Giòn",
              "tl": "Mga Pritong Berdeng Kamatis"
            },
            "description": {
              "en": "Cornmeal-crusted green tomatoes topped with crab meat and remoulade.",
              "es": "Tomates verdes con costra de harina de maíz cubiertos con carne de cangrejo y rémoulade.",
              "zh-CN": "玉米面外壳绿西红柿，顶部配蟹肉和雷莫拉酱。",
              "vi": "Cà chua xanh phủ bột bắp, bên trên phủ thịt cua và sốt remoulade.",
              "tl": "Mga berdeng kamatis na binalot sa cornmeal na nilagyan ng karne ng alimango at remoulade."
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
            "id": "shrimp-and-grits-1",
            "name": {
              "en": "Shrimp and Grits",
              "es": "Camarones con Grits",
              "zh-CN": "鲜虾玉米糊",
              "vi": "Tôm Sốt Kem Ăn Kèm Cháo Bắp",
              "tl": "Hipon at Grits"
            },
            "description": {
              "en": "Sautéed shrimp in a rich creole sauce served over creamy stone-ground grits.",
              "es": "Camarones salteados en una rica salsa criolla servidos sobre grits cremosos.",
              "zh-CN": "浓郁克里奥尔酱炒虾，配奶油石磨玉米糊。",
              "vi": "Tôm xào sốt creole đậm đà ăn kèm cháo bắp xay mịn.",
              "tl": "Ginisa na hipon sa mayamang creole sauce na isinasilbihan sa ibabaw ng creamy stone-ground grits."
            },
            "price": 22,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "chicken-and-sausage-gumbo-2",
            "name": {
              "en": "Chicken and Sausage Gumbo",
              "es": "Gumbo de Pollo y Salchicha",
              "zh-CN": "鸡肉香肠秋葵浓汤",
              "vi": "Súp Gumbo Thịt Gà và Xúc Xích",
              "tl": "Gumbo ng Manok at Sausage"
            },
            "description": {
              "en": "Traditional dark roux gumbo with chicken, andouille sausage, and rice.",
              "es": "Gumbo tradicional de roux oscuro con pollo, salchicha andouille y arroz.",
              "zh-CN": "传统深色面糊秋葵汤，配鸡肉、安道尔香肠和米饭。",
              "vi": "Súp gumbo truyền thống với nước sốt roux đậm màu, thịt gà, xúc xích andouille và cơm.",
              "tl": "Tradisyonal na dark roux gumbo na may manok, andouille sausage, at kanin."
            },
            "price": 18,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "seafood-etouffee-3",
            "name": {
              "en": "Seafood Etouffee",
              "es": "Etouffee de Mariscos",
              "zh-CN": "海鲜浓汤饭",
              "vi": "Món Hải Sản Sốt Etouffee",
              "tl": "Seafood Etouffee"
            },
            "description": {
              "en": "Shrimp and crawfish in a spiced blonde roux over white rice.",
              "es": "Camarones y cangrejo de río en un roux rubio especiado sobre arroz blanco.",
              "zh-CN": "香辣金色面糊虾和小龙虾，配白米饭。",
              "vi": "Tôm và tôm sông trong sốt roux vàng đậm gia vị ăn kèm cơm trắng.",
              "tl": "Hipon at crawfish sa spiced blonde roux sa ibabaw ng puting kanin."
            },
            "price": 21,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "catfish-platter-4",
            "name": {
              "en": "Catfish Platter",
              "es": "Plato de Bagre",
              "zh-CN": "鲶鱼拼盘",
              "vi": "Món Cá Trê Chiên Giòn",
              "tl": "Catfish Platter"
            },
            "description": {
              "en": "Cornmeal-crusted fried catfish served with french fries, hushpuppies, and slaw.",
              "es": "Bagre frito con costra de harina de maíz servido con papas fritas, hushpuppies y ensalada de repollo.",
              "zh-CN": "玉米面外壳炸鲶鱼，配炸薯条、玉米 hushpuppies 和凉拌卷心菜。",
              "vi": "Cá trê chiên giòn phủ bột bắp phục vụ kèm khoai tây chiên, bánh ngô hushpuppies và salad bắp cải.",
              "tl": "Cornmeal-crusted na pritong hito na isinasilbihan kasama ang french fries, hushpuppies, at slaw."
            },
            "price": 20,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "red-beans-and-rice-5",
            "name": {
              "en": "Red Beans and Rice",
              "es": "Frijoles Rojos con Arroz",
              "zh-CN": "红豆饭",
              "vi": "Đậu Đỏ Nấu Cơm",
              "tl": "Red Beans and Rice"
            },
            "description": {
              "en": "Slow-cooked red beans with smoked pork, served over rice with a side of cornbread.",
              "es": "Frijoles rojos cocinados a fuego lento con cerdo ahumado, servidos sobre arroz con pan de maíz.",
              "zh-CN": "慢炖红豆配烟熏猪肉，盖在米饭上，附玉米面包。",
              "vi": "Đậu đỏ nấu chậm với thịt heo hun khói, ăn kèm cơm và một phần bánh mì ngô.",
              "tl": "Mabagal na nilutong pulang beans na may smoked pork, isinasilbihan sa ibabaw ng kanin na may kasamang cornbread."
            },
            "price": 16,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "blackened-redfish-6",
            "name": {
              "en": "Blackened Redfish",
              "es": "Pescado Rojo Ennegrecido",
              "zh-CN": "黑椒红鱼",
              "vi": "Cá Rô Phi Đỏ Kiểu Blackened",
              "tl": "Blackened Redfish"
            },
            "description": {
              "en": "Cast-iron blackened redfish filet served with garlic butter and seasonal vegetables.",
              "es": "Filete de pescado rojo ennegrecido en sartén de hierro fundido servido con mantequilla de ajo y verduras de temporada.",
              "zh-CN": "生铁锅黑化红鱼片，配大蒜黄油和时令蔬菜。",
              "vi": "Phi lê cá đỏ nướng chảo gang kiểu blackened phục vụ kèm bơ tỏi và rau củ theo mùa.",
              "tl": "Cast-iron blackened redfish filet na isinasilbihan kasama ang garlic butter at mga gulay sa panahon."
            },
            "price": 25,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "po-boy-sandwich-shrimp-7",
            "name": {
              "en": "Po' Boy Sandwich (Shrimp)",
              "es": "Sándwich Po' Boy (Camarón)",
              "zh-CN": "朴男孩三明治（虾）",
              "vi": "Bánh Mì Po' Boy Nhân Tôm",
              "tl": "Po' Boy Sandwich (Hipon)"
            },
            "description": {
              "en": "Crispy fried shrimp on Leidenheimer French bread with lettuce, tomato, pickles, and mayo.",
              "es": "Camarones fritos crujientes en pan francés Leidenheimer con lechuga, tomate, pepinillos y mayonesa.",
              "zh-CN": "香酥炸虾配莱登海默法式面包，加生菜、西红柿、酸黄瓜和蛋黄酱。",
              "vi": "Tôm chiên giòn trên bánh mì Pháp Leidenheimer với xà lách, cà chua, dưa chuột muối và sốt mayonnaise.",
              "tl": "Malutong na pritong hipon sa Leidenheimer French bread na may litsugas, kamatis, pickles, at mayo."
            },
            "price": 17,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "po-boy-sandwich-catfish-8",
            "name": {
              "en": "Po' Boy Sandwich (Catfish)",
              "es": "Sándwich Po' Boy (Bagre)",
              "zh-CN": "朴男孩三明治（鲶鱼）",
              "vi": "Bánh Mì Po' Boy Nhân Cá Trê",
              "tl": "Po' Boy Sandwich (Hito)"
            },
            "description": {
              "en": "Fried catfish on Leidenheimer French bread with lettuce, tomato, pickles, and remoulade.",
              "es": "Bagre frito en pan francés Leidenheimer con lechuga, tomate, pepinillos y rémoulade.",
              "zh-CN": "炸鲶鱼配莱登海默法式面包，加生菜、西红柿、酸黄瓜和雷莫拉酱。",
              "vi": "Cá trê chiên trên bánh mì Pháp Leidenheimer với xà lách, cà chua, dưa chuột muối và sốt remoulade.",
              "tl": "Pritong hito sa Leidenheimer French bread na may litsugas, kamatis, pickles, at remoulade."
            },
            "price": 17,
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
          "vi": "Món Phụ",
          "tl": "Mga Tagiliran"
        },
        "items": [
          {
            "id": "hushpuppies-1",
            "name": {
              "en": "Hushpuppies",
              "es": "Hushpuppies",
              "zh-CN": "玉米 hushpuppies",
              "vi": "Bánh Ngô Chiên Hushpuppies",
              "tl": "Hushpuppies"
            },
            "description": {
              "en": "Deep-fried savory cornmeal batter balls.",
              "es": "Bolas de masa de harina de maíz saladas fritas.",
              "zh-CN": "深炸咸味玉米面团球。",
              "vi": "Bánh bột bắp chiên giòn mặn.",
              "tl": "Malalim na pritong masasarap na bola ng cornmeal batter."
            },
            "price": 6,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "collard-greens-2",
            "name": {
              "en": "Collard Greens",
              "es": "Hojas de Collard",
              "zh-CN": "羽衣甘蓝",
              "vi": "Rau Cải Xanh Nấu Nhừ",
              "tl": "Collard Greens"
            },
            "description": {
              "en": "Slow-cooked collard greens seasoned with smoked turkey.",
              "es": "Hojas de collard cocinadas a fuego lento sazonadas con pavo ahumado.",
              "zh-CN": "烟熏火鸡调味的慢炖羽衣甘蓝。",
              "vi": "Rau cải xanh nấu chậm được nêm gia vị với thịt gà tây hun khói.",
              "tl": "Mabagal na nilutong collard greens na may timpla ng smoked turkey."
            },
            "price": 7,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "macaroni-and-cheese-3",
            "name": {
              "en": "Macaroni and Cheese",
              "es": "Macarrones con Queso",
              "zh-CN": "芝士通心粉",
              "vi": "Mì Ống Phô Mai",
              "tl": "Macaroni and Cheese"
            },
            "description": {
              "en": "Baked creamy southern-style cheddar macaroni and cheese.",
              "es": "Macarrones con queso cheddar al estilo sureño horneados y cremosos.",
              "zh-CN": "烘焙奶油南方风味切达奶酪通心粉。",
              "vi": "Mì ống phô mai cheddar phong cách miền nam nướng kem béo ngậy.",
              "tl": "Inihurnong creamy southern-style cheddar macaroni at keso."
            },
            "price": 8,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "dirty-rice-4",
            "name": {
              "en": "Dirty Rice",
              "es": "Arroz Sucio",
              "zh-CN": "杂碎饭",
              "vi": "Cơm Trộn Thịt Băm Kiểu Cajun",
              "tl": "Dirty Rice"
            },
            "description": {
              "en": "Rice sautéed with minced meat, chicken livers, celery, onions, and bell peppers.",
              "es": "Arroz salteado con carne picada, hígados de pollo, apio, cebollas y pimientos.",
              "zh-CN": "炒饭配肉末、鸡肝、西芹、洋葱和甜椒。",
              "vi": "Cơm xào với thịt băm, gan gà, cần tây, hành tây và ớt chuông.",
              "tl": "Kanin na ginisa na may giniling na karne, atay ng manok, celery, sibuyas, at bell peppers."
            },
            "price": 6,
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
          "vi": "Tráng Miệng",
          "tl": "Mga Panghimagas"
        },
        "items": [
          {
            "id": "beignets-1",
            "name": {
              "en": "Beignets",
              "es": "Beignets",
              "zh-CN": "法式贝涅饼",
              "vi": "Bánh Beignets Phủ Đường Bột",
              "tl": "Beignets"
            },
            "description": {
              "en": "Classic New Orleans pastries dusted heavily with powdered sugar.",
              "es": "Clásicos pasteles de Nueva Orleans espolvoreados con abundante azúcar glass.",
              "zh-CN": "经典新奥尔良糕点，撒有大量糖粉。",
              "vi": "Bánh ngọt cổ điển New Orleans rắc rất nhiều đường bột.",
              "tl": "Mga klasikong pastry ng New Orleans na may mabigat na pulbos ng asukal."
            },
            "price": 8,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "pecan-pie-2",
            "name": {
              "en": "Pecan Pie",
              "es": "Pay de Pecana",
              "zh-CN": "碧根果派",
              "vi": "Bánh Pie Hạt Pecan",
              "tl": "Pecan Pie"
            },
            "description": {
              "en": "Rich southern pecan pie served warm with a scoop of vanilla ice cream.",
              "es": "Rico pay de pecanas sureño servido tibio con una bola de helado de vainilla.",
              "zh-CN": "浓郁南方碧根果派，温热上桌，配一勺香草冰淇淋。",
              "vi": "Bánh pie hạt pecan miền nam đậm đà phục vụ ấm với một viên kem vani.",
              "tl": "Mayamang southern pecan pie na isinasilbihan nang mainit na may kasamang isang scoop ng vanilla ice cream."
            },
            "price": 9,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "bread-pudding-3",
            "name": {
              "en": "Bread Pudding",
              "es": "Pudin de Pan",
              "zh-CN": "面包布丁",
              "vi": "Bánh Chè Bánh Mì Kiểu Mỹ",
              "tl": "Bread Pudding"
            },
            "description": {
              "en": "House-made bread pudding drizzled with a warm bourbon praline sauce.",
              "es": "Pudin de pan hecho en casa rociado con una salsa tibia de praliné al bourbon.",
              "zh-CN": "自制面包布丁，淋上温热波旁果仁糖浆。",
              "vi": "Bánh pudding bánh mì tự làm rưới sốt praline bourbon ấm.",
              "tl": "Gawang-bahay na bread pudding na nilagyan ng mainit na bourbon praline sauce."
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
        "id": "drinks-5",
        "name": {
          "en": "Drinks",
          "es": "Bebidas",
          "zh-CN": "饮品",
          "vi": "Đồ Uống",
          "tl": "Mga Inumin"
        },
        "items": [
          {
            "id": "hurricane-cocktail-1",
            "name": {
              "en": "Hurricane Cocktail",
              "es": "Cóctel Hurricane",
              "zh-CN": "飓风鸡尾酒",
              "vi": "Cocktail Hurricane",
              "tl": "Hurricane Cocktail"
            },
            "description": {
              "en": "Classic New Orleans rum cocktail with passion fruit, orange, and lime juices.",
              "es": "Clásico cóctel de ron de Nueva Orleans con jugos de maracuyá, naranja y lima.",
              "zh-CN": "经典新奥尔良朗姆酒鸡尾酒，含百香果、橙汁和青柠汁。",
              "vi": "Cocktail rum cổ điển New Orleans với nước chanh dây, cam và chanh.",
              "tl": "Klasikong New Orleans rum cocktail na may passion fruit, orange, at lime juices."
            },
            "price": 12,
            "dietaryTags": [
              "vegan"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "sazerac-2",
            "name": {
              "en": "Sazerac",
              "es": "Sazerac",
              "zh-CN": "萨泽拉克鸡尾酒",
              "vi": "Cocktail Sazerac",
              "tl": "Sazerac"
            },
            "description": {
              "en": "New Orleans' official cocktail made with rye whiskey, absinthe, Peychaud's bitters, and sugar.",
              "es": "El cóctel oficial de Nueva Orleans hecho con whisky de centeno, absenta, amargo Peychaud y azúcar.",
              "zh-CN": "新奥尔良官方鸡尾酒，由黑麦威士忌、苦艾酒、佩肖德苦精和糖制成。",
              "vi": "Cocktail chính thức của New Orleans làm từ rượu whisky lúa mạch đen, absinthe, bitters Peychaud và đường.",
              "tl": "Opisyal na cocktail ng New Orleans na gawa sa rye whiskey, absinthe, Peychaud's bitters, at asukal."
            },
            "price": 13,
            "dietaryTags": [
              "vegan"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "abita-amber-beer-3",
            "name": {
              "en": "Abita Amber Beer",
              "es": "Cerveza Abita Amber",
              "zh-CN": "阿比塔琥珀啤酒",
              "vi": "Bia Abita Amber",
              "tl": "Abita Amber Beer"
            },
            "description": {
              "en": "Louisiana's own classic Munich-style amber lager.",
              "es": "La clásica lager ámbar estilo Múnich propia de Luisiana.",
              "zh-CN": "路易斯安那州标志性的慕尼黑风格琥珀拉格啤酒。",
              "vi": "Bia lager màu hổ phách kiểu Munich cổ điển của bang Louisiana.",
              "tl": "Ang sariling klasikong Munich-style amber lager ng Louisiana."
            },
            "price": 6,
            "dietaryTags": [
              "vegan"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "sweet-tea-4",
            "name": {
              "en": "Sweet Tea",
              "es": "Té Dulce",
              "zh-CN": "甜茶",
              "vi": "Trà Ngọt",
              "tl": "Sweet Tea"
            },
            "description": {
              "en": "Traditional southern style freshly brewed sweet iced tea.",
              "es": "Té helado dulce tradicional recién preparado al estilo sureño.",
              "zh-CN": "传统南方风格鲜酿甜冰茶。",
              "vi": "Trà đá ngọt pha mới truyền thống theo phong cách miền nam.",
              "tl": "Tradisyonal na southern style na bagong gawang sweet iced tea."
            },
            "price": 3.5,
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
    "id": "8th-wonder-brewery-houston",
    "name": "8th Wonder Brewery",
    "city": "Houston",
    "state": "TX",
    "neighborhood": "EaDo",
    "zip": "77003",
    "address": "2206 Dallas St",
    "phone": "(713) 229-0868",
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
    "sourceUrl": "https://8thwonder.com",
    "isPlaceholder": false,
    "categories": [
      {
        "id": "draft-beers-1",
        "name": {
          "en": "Draft Beers",
          "es": "Cervezas de Barril",
          "zh-CN": "生啤酒",
          "vi": "Bia tươi",
          "tl": "Draft Beers"
        },
        "items": [
          {
            "id": "dome-faux-m-1",
            "name": {
              "en": "Dome Faux'm",
              "es": "Dome Faux'm",
              "zh-CN": "穹顶泡沫",
              "vi": "Dome Faux'm",
              "tl": "Dome Faux'm"
            },
            "description": {
              "en": "Cream Ale. A smooth, easy-drinking Houston classic.",
              "es": "Cream Ale. Un clásico de Houston suave y fácil de tomar.",
              "zh-CN": "奶油艾尔。一款顺滑易饮的休斯顿经典啤酒。",
              "vi": "Bia Cream Ale. Một loại bia cổ điển mượt mà, dễ uống của Houston.",
              "tl": "Cream Ale. Isang makinis at madaling inuming klasikong Houston."
            },
            "price": 7,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "intellectual-property-2",
            "name": {
              "en": "Intellectual Property",
              "es": "Intellectual Property",
              "zh-CN": "知识产权",
              "vi": "Intellectual Property",
              "tl": "Intellectual Property"
            },
            "description": {
              "en": "IPA loaded with hops for a bold citrus and pine flavor.",
              "es": "IPA cargada de lúpulo para un fuerte sabor a cítricos y pino.",
              "zh-CN": "富含啤酒花的IPA，带有浓郁的柑橘和松木风味。",
              "vi": "Bia IPA đậm đà hoa bia mang hương vị cam quýt và thông đậm đà.",
              "tl": "IPA na puno ng hops para sa matapang na lasa ng sitrus at pine."
            },
            "price": 7.5,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "rocket-fuel-3",
            "name": {
              "en": "Rocket Fuel",
              "es": "Rocket Fuel",
              "zh-CN": "火箭燃料",
              "vi": "Rocket Fuel",
              "tl": "Rocket Fuel"
            },
            "description": {
              "en": "Vietnamese Coffee Porter brewed with locally roasted coffee and lactose.",
              "es": "Porter de café vietnamita elaborada con café tostado localmente y lactosa.",
              "zh-CN": "越南咖啡波特啤酒，采用本地烘焙咖啡和乳糖酿造。",
              "vi": "Bia Porter Cà phê Việt Nam được ủ với cà phê rang địa phương và đường sữa.",
              "tl": "Vietnamese Coffee Porter na ginawa gamit ang lokal na inihaw na kape at lactose."
            },
            "price": 8,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "pantheon-4",
            "name": {
              "en": "Pantheon",
              "es": "Pantheon",
              "zh-CN": "万神殿",
              "vi": "Pantheon",
              "tl": "Pantheon"
            },
            "description": {
              "en": "Belgian-style White Ale brewed with orange peel and coriander.",
              "es": "White Ale de estilo belga elaborada con cáscara de naranja y cilantro.",
              "zh-CN": "比利时风格白啤，采用橙皮和香菜酿造。",
              "vi": "Bia trắng kiểu Bỉ được ủ với vỏ cam và rau mùi.",
              "tl": "Belgian-style White Ale na ginawa gamit ang balat ng orange at coriander."
            },
            "price": 7,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "haterade-5",
            "name": {
              "en": "Haterade",
              "es": "Haterade",
              "zh-CN": "Haterade",
              "vi": "Haterade",
              "tl": "Haterade"
            },
            "description": {
              "en": "Gose brewed with sea salt and lime. Tart and refreshing.",
              "es": "Gose elaborada con sal marina y lima. Ácida y refrescante.",
              "zh-CN": "加入海盐和酸橙的戈泽酸啤。酸甜清爽。",
              "vi": "Bia Gose nấu với muối biển và chanh. Chua và sảng khoái.",
              "tl": "Gose na ginawa gamit ang sea salt at lime. Maasim at nakakapresko."
            },
            "price": 7.5,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "alternate-universe-6",
            "name": {
              "en": "Alternate Universe",
              "es": "Alternate Universe",
              "zh-CN": "平行宇宙",
              "vi": "Alternate Universe",
              "tl": "Alternate Universe"
            },
            "description": {
              "en": "Altbier brewed with traditional German malts.",
              "es": "Altbier elaborada con maltas alemanas tradicionales.",
              "zh-CN": "采用传统德国麦芽酿造的阿尔特bier。",
              "vi": "Bia Altbier được ủ với mạch nha truyền thống của Đức.",
              "tl": "Altbier na ginawa gamit ang tradisyonal na malt ng Aleman."
            },
            "price": 7,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "we-pa-7",
            "name": {
              "en": "We PA",
              "es": "We PA",
              "zh-CN": "We PA",
              "vi": "We PA",
              "tl": "We PA"
            },
            "description": {
              "en": "Hazy IPA bursting with tropical fruit aromas.",
              "es": "Hazy IPA llena de aromas a frutas tropicales.",
              "zh-CN": "浑浊IPA，散发着热带水果的香气。",
              "vi": "Bia Hazy IPA tràn ngập hương thơm trái cây nhiệt đới.",
              "tl": "Hazy IPA na puno ng mga aroma ng tropikal na prutas."
            },
            "price": 7.5,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "knotts-berry-unleashed-8",
            "name": {
              "en": "Knotts Berry Unleashed",
              "es": "Knotts Berry Unleashed",
              "zh-CN": "诺茨浆果释放",
              "vi": "Knotts Berry Unleashed",
              "tl": "Knotts Berry Unleashed"
            },
            "description": {
              "en": "Berliner Weisse brewed with blackberries.",
              "es": "Berliner Weisse elaborada con moras.",
              "zh-CN": "加入黑莓的柏林小麦酸啤。",
              "vi": "Bia Berliner Weisse nấu với quả mâm xôi đen.",
              "tl": "Berliner Weisse na ginawa gamit ang mga blackberry."
            },
            "price": 7.5,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "coupled-up-9",
            "name": {
              "en": "Coupled Up",
              "es": "Coupled Up",
              "zh-CN": "双人组",
              "vi": "Coupled Up",
              "tl": "Coupled Up"
            },
            "description": {
              "en": "Collaboration brew with rich malt complexity and smooth finish.",
              "es": "Cerveza de colaboración con rica complejidad de malta y final suave.",
              "zh-CN": "合作款酿造，具有丰富的麦芽复杂性和顺滑的收尾。",
              "vi": "Bia hợp tác với độ phức tạp của mạch nha phong phú và hậu vị mượt mà.",
              "tl": "Kolaborasyong serbesa na may mayamang kumplikasyon ng malt at malambot na tapos."
            },
            "price": 8,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "texas-common-10",
            "name": {
              "en": "Texas Common",
              "es": "Texas Common",
              "zh-CN": "德克萨斯科芒",
              "vi": "Texas Common",
              "tl": "Texas Common"
            },
            "description": {
              "en": "California Common style brewed with a Texas twist.",
              "es": "Estilo California Common elaborado con un toque de Texas.",
              "zh-CN": "带有德州特色的加州科芒风格啤酒。",
              "vi": "Kiểu California Common được ủ theo phong cách Texas.",
              "tl": "Istilong California Common na may kakaibang timpla ng Texas."
            },
            "price": 7,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          }
        ]
      },
      {
        "id": "distillery-cocktails-2",
        "name": {
          "en": "Distillery & Cocktails",
          "es": "Destilería y Cocteles",
          "zh-CN": "蒸馏酒与鸡尾酒",
          "vi": "Chưng cất & Cocktail",
          "tl": "Distillery at Cocktails"
        },
        "items": [
          {
            "id": "houston-distillery-vodka-soda-1",
            "name": {
              "en": "Houston Distillery Vodka Soda",
              "es": "Vodka Soda de la Destilería de Houston",
              "zh-CN": "休斯顿蒸馏厂伏特加苏打",
              "vi": "Vodka Soda Nhà chưng cất Houston",
              "tl": "Houston Distillery Vodka Soda"
            },
            "description": {
              "en": "Craft vodka made in-house with sparkling water and a lime twist.",
              "es": "Vodka artesanal hecho en casa con agua con gas y una rodaja de lima.",
              "zh-CN": "店内自酿精酿伏特加，配苏打水和酸橙角。",
              "vi": "Vodka thủ công pha chế tại chỗ với nước có ga và lát chanh.",
              "tl": "Craft vodka na ginawa sa loob na may sparkling water at lime twist."
            },
            "price": 9,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "silver-secret-gin-tonic-2",
            "name": {
              "en": "Silver Secret Gin & Tonic",
              "es": "Gin & Tonic Silver Secret",
              "zh-CN": "银色秘密金汤力",
              "vi": "Silver Secret Gin & Tonic",
              "tl": "Silver Secret Gin & Tonic"
            },
            "description": {
              "en": "In-house gin paired with premium tonic water and citrus.",
              "es": "Gin de la casa combinado con agua tónica premium y cítricos.",
              "zh-CN": "店内自酿金酒，搭配优质汤力水和柑橘。",
              "vi": "Rượu gin nhà làm kết hợp với nước tonic cao cấp và cam quýt.",
              "tl": "Gin na gawa sa bahay na ipinares sa premium tonic water at citrus."
            },
            "price": 10,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "doc-holliday-bourbon-mule-3",
            "name": {
              "en": "Doc Holliday Bourbon Mule",
              "es": "Bourbon Mule Doc Holliday",
              "zh-CN": "霍iday医生波旁骡子",
              "vi": "Doc Holliday Bourbon Mule",
              "tl": "Doc Holliday Bourbon Mule"
            },
            "description": {
              "en": "Local bourbon with ginger beer and fresh lime juice.",
              "es": "Bourbon local con cerveza de jengibre y jugo de lima fresco.",
              "zh-CN": "本地波旁威士忌配姜汁啤酒和新鲜酸橙汁。",
              "vi": "Bourbon địa phương với bia gừng và nước cốt chanh tươi.",
              "tl": "Lokal na bourbon na may ginger beer at sariwang lime juice."
            },
            "price": 11,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "agave-8-tequila-sunrise-4",
            "name": {
              "en": "Agave 8 Tequila Sunrise",
              "es": "Tequila Sunrise Agave 8",
              "zh-CN": "龙舌兰8日出鸡尾酒",
              "vi": "Agave 8 Tequila Sunrise",
              "tl": "Agave 8 Tequila Sunrise"
            },
            "description": {
              "en": "In-house agave spirit, orange juice, and grenadine.",
              "es": "Licor de agave de la casa, jugo de naranja y granadina.",
              "zh-CN": "店内自酿龙舌兰烈酒、橙汁和石榴糖浆。",
              "vi": "Rượu agave nhà làm, nước cam và lựu.",
              "tl": "In-house agave spirit, orange juice, at grenadine."
            },
            "price": 10.5,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "rum-cola-5",
            "name": {
              "en": "Rum & Cola",
              "es": "Ron con Cola",
              "zh-CN": "朗姆可乐",
              "vi": "Rum & Cola",
              "tl": "Rum & Cola"
            },
            "description": {
              "en": "Distillery rum served with classic cola over ice.",
              "es": "Ron de la destilería servido con cola clásica sobre hielo.",
              "zh-CN": "蒸馏厂朗姆酒加经典可乐和冰块。",
              "vi": "Rượu rum nhà chưng cất phục vụ với cola cổ điển trên đá.",
              "tl": "Distillery rum na inihain na may klasikong cola at yelo."
            },
            "price": 9,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          }
        ]
      },
      {
        "id": "non-alcoholic-snacks-3",
        "name": {
          "en": "Non-Alcoholic & Snacks",
          "es": "Sin Alcohol y Aperitivos",
          "zh-CN": "无酒精与小吃",
          "vi": "Đồ uống không cồn & Đồ ăn nhẹ",
          "tl": "Non-Alcoholic at Mga Snak"
        },
        "items": [
          {
            "id": "topo-chico-1",
            "name": {
              "en": "Topo Chico",
              "es": "Topo Chico",
              "zh-CN": "托波奇科矿泉水",
              "vi": "Topo Chico",
              "tl": "Topo Chico"
            },
            "description": {
              "en": "Classic sparkling mineral water from Mexico.",
              "es": "Agua mineral con gas clásica de México.",
              "zh-CN": "来自墨西哥的经典气泡矿泉水。",
              "vi": "Nước khoáng có ga cổ điển từ Mexico.",
              "tl": "Klasikong sparkling mineral water mula sa Mexico."
            },
            "price": 3,
            "dietaryTags": [
              "vegan",
              "vegetarian",
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "craft-soda-2",
            "name": {
              "en": "Craft Soda",
              "es": "Refresco Artesanal",
              "zh-CN": "手工汽水",
              "vi": "Soda thủ công",
              "tl": "Craft Soda"
            },
            "description": {
              "en": "Rotating selection of craft sodas.",
              "es": "Selección rotativa de refrescos artesanales.",
              "zh-CN": "轮换供应的手工汽水系列。",
              "vi": "Lựa chọn các loại soda thủ công theo mùa.",
              "tl": "Nagpapalit-palit na seleksyon ng craft sodas."
            },
            "price": 3.5,
            "dietaryTags": [
              "vegan",
              "vegetarian",
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "basket-of-pretzels-beer-cheese-3",
            "name": {
              "en": "Basket of Pretzels & Beer Cheese",
              "es": "Canasta de Pretzels con Queso de Cerveza",
              "zh-CN": "蝴蝶结饼干配啤酒奶酪",
              "vi": "Giỏ bánh Pretzel & Phô mai bia",
              "tl": "Basket ng Pretzels at Beer Cheese"
            },
            "description": {
              "en": "Warm soft pretzels served with homemade beer cheese dip.",
              "es": "Pretzels suaves tibios servidos con salsa de queso de cerveza casera.",
              "zh-CN": "温热软饼干配自制啤酒奶酪蘸酱。",
              "vi": "Bánh pretzel mềm ấm phục vụ kèm sốt phô mai bia tự làm.",
              "tl": "Maligamgam na soft pretzels na inihain na may lutong-bahay na beer cheese dip."
            },
            "price": 9,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "salsa-chips-4",
            "name": {
              "en": "Salsa & Chips",
              "es": "Salsa y Chips",
              "zh-CN": "萨尔萨酱配玉米片",
              "vi": "Salsa & Khoai tây chiên",
              "tl": "Salsa at Chips"
            },
            "description": {
              "en": "Crisp tortilla chips served with fresh house salsa.",
              "es": "Totopos crujientes servidos con salsa casera fresca.",
              "zh-CN": "香脆玉米片配新鲜自制萨尔萨酱。",
              "vi": "Khoai tây chiên giòn phục vụ kèm sốt salsa tươi nhà làm.",
              "tl": "Malutong na tortilla chips na inihain na may sariwang house salsa."
            },
            "price": 6,
            "dietaryTags": [
              "vegan",
              "vegetarian",
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "peanuts-5",
            "name": {
              "en": "Peanuts",
              "es": "Maníes",
              "zh-CN": "花生",
              "vi": "Đậu phộng",
              "tl": "Mga Mani"
            },
            "description": {
              "en": "Roasted and salted bar peanuts.",
              "es": "Maníes de bar tostados y salados.",
              "zh-CN": "烤制加盐酒吧花生。",
              "vi": "Đậu phộng rang muối.",
              "tl": "Inihaw at may asin na bar peanuts."
            },
            "price": 3,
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
    "id": "huynh-restaurant-houston",
    "name": "Huynh Restaurant",
    "city": "Houston",
    "state": "TX",
    "neighborhood": "EaDo",
    "zip": "77003",
    "address": "912 St Emanuel St",
    "phone": "(713) 224-8964",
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
        "close": "21:30"
      },
      "sat": {
        "open": "11:00",
        "close": "21:30"
      },
      "sun": null
    },
    "lastVerified": "2027-01-01",
    "sourceUrl": "https://www.huynhrestauranthouston.com",
    "isPlaceholder": false,
    "categories": [
      {
        "id": "appetizers-1",
        "name": {
          "en": "Appetizers",
          "es": "Entradas",
          "zh-CN": "开胃菜",
          "vi": "Khai Vị",
          "tl": "Pampagana"
        },
        "items": [
          {
            "id": "egg-rolls-cha-gio-1",
            "name": {
              "en": "Egg Rolls (Cha Gio)",
              "es": "Rollitos de Huevo (Chả Giò)",
              "zh-CN": "炸春卷 (Chả Giò)",
              "vi": "Chả Giò",
              "tl": "Lumpiang Itlog (Chả Giò)"
            },
            "description": {
              "en": "Crispy fried rolls filled with pork, glass noodles, and vegetables.",
              "es": "Rollitos fritos crujientes rellenos de cerdo, fideos de celofán y verduras.",
              "zh-CN": "酥脆的炸春卷，内陷为猪肉、粉丝和蔬菜。",
              "vi": "Chả giò chiên giòn nhân thịt heo, miến và rau củ.",
              "tl": "Malutong na pritong roll na puno ng baboy, glass noodles, at mga gulay."
            },
            "price": 6.5,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "spring-rolls-goi-cuon-2",
            "name": {
              "en": "Spring Rolls (Goi Cuon)",
              "es": "Rollitos de Primavera (Gỏi Cuốn)",
              "zh-CN": "越南春卷 (Gỏi Cuốn)",
              "vi": "Gỏi Cuốn",
              "tl": "Fresh Spring Rolls (Gỏi Cuốn)"
            },
            "description": {
              "en": "Fresh rice paper rolls with shrimp, pork, vermicelli, and herbs.",
              "es": "Rollitos de papel de arroz fresco con camarones, cerdo, fideos vermicelli y hierbas.",
              "zh-CN": "新鲜米纸卷，内含鲜虾、猪肉、细米粉和香草。",
              "vi": "Gỏi cuốn tôm thịt tươi ngon kèm bún và rau thơm.",
              "tl": "Sariwang rice paper rolls na may hipon, baboy, vermicelli, at mga halamang gamot."
            },
            "price": 6.5,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "grilled-pork-spring-rolls-3",
            "name": {
              "en": "Grilled Pork Spring Rolls",
              "es": "Rollitos de Primavera de Cerdo Asado",
              "zh-CN": "烤猪肉春卷",
              "vi": "Gỏi Cuốn Thịt Nướng",
              "tl": "Grilled Pork Spring Rolls"
            },
            "description": {
              "en": "Fresh spring rolls filled with grilled marinated pork.",
              "es": "Rollitos de primavera frescos rellenados con cerdo marinado a la parrilla.",
              "zh-CN": "新鲜春卷，填满烤腌猪肉。",
              "vi": "Gỏi cuốn nhân thịt heo nướng.",
              "tl": "Sariwang spring rolls na may inihaw na baboy."
            },
            "price": 6.75,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "tofu-spring-rolls-4",
            "name": {
              "en": "Tofu Spring Rolls",
              "es": "Rollitos de Primavera de Tofú",
              "zh-CN": "豆腐春卷",
              "vi": "Gỏi Cuốn Tàu Hủ",
              "tl": "Tofu Spring Rolls"
            },
            "description": {
              "en": "Fresh spring rolls wrapped with seasoned tofu and vegetables.",
              "es": "Rollitos de primavera frescos envueltos con tofú sazonado y verduras.",
              "zh-CN": "新鲜春卷，包有调味豆腐和蔬菜。",
              "vi": "Gỏi cuốn chay nhân đậu hũ và rau củ.",
              "tl": "Sariwang spring rolls na may lasang tofu at mga gulay."
            },
            "price": 6.5,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "pan-fried-dumplings-5",
            "name": {
              "en": "Pan-Fried Dumplings",
              "es": "Empanadillas Fritas a la Sartén",
              "zh-CN": "煎饺",
              "vi": "Há Cảo Chiên Giòn",
              "tl": "Pan-Fried Dumplings"
            },
            "description": {
              "en": "Crispy pan-fried dumplings served with dipping sauce.",
              "es": "Empanadillas fritas crujientes servidas con salsa para sumergir.",
              "zh-CN": "酥脆的煎饺，配有蘸酱。",
              "vi": "Há cảo áp chảo giòn rụm ăn kèm nước chấm.",
              "tl": "Malutong na pan-fried dumplings na may sawsawan."
            },
            "price": 7.5,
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
          "zh-CN": "面汤",
          "vi": "Món Nước",
          "tl": "Sabaw na May Noodles"
        },
        "items": [
          {
            "id": "beef-noodle-soup-pho-bo-1",
            "name": {
              "en": "Beef Noodle Soup (Pho Bo)",
              "es": "Sopa de Fideos con Res (Phở Bò)",
              "zh-CN": "牛肉河粉 (Phở Bò)",
              "vi": "Phở Bò",
              "tl": "Beef Noodle Soup (Pho Bo)"
            },
            "description": {
              "en": "Traditional Vietnamese noodle soup with sliced beef in aromatic broth.",
              "es": "Sopa de fideos tradicional vietnamita con carne de res en caldo aromático.",
              "zh-CN": "传统越南面汤，香浓高汤配牛肉片。",
              "vi": "Phở bò truyền thống với thịt bò thái mỏng trong nước dùng đậm đà.",
              "tl": "Tradisyonal na Vietnamese noodle soup na may hiniwang baka sa mabangong sabaw."
            },
            "price": 13.5,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "chicken-noodle-soup-pho-ga-2",
            "name": {
              "en": "Chicken Noodle Soup (Pho Ga)",
              "es": "Sopa de Fideos con Pollo (Phở Gà)",
              "zh-CN": "鸡肉河粉 (Phở Gà)",
              "vi": "Phở Gà",
              "tl": "Chicken Noodle Soup (Pho Ga)"
            },
            "description": {
              "en": "Vietnamese noodle soup featuring tender shredded chicken breast.",
              "es": "Sopa de fideos vietnamita con pechuga de pollo desmenuzada tierna.",
              "zh-CN": "越南面汤，配鲜嫩鸡丝。",
              "vi": "Phở gà với thịt gà xé phay mềm.",
              "tl": "Vietnamese noodle soup na may malambot na manok."
            },
            "price": 13.5,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "hue-spicy-beef-noodle-soup-bun-bo-hue-3",
            "name": {
              "en": "Hue Spicy Beef Noodle Soup (Bun Bo Hue)",
              "es": "Sopa de Fideos Picantes de Res al Estilo Hue (Bún Bò Huế)",
              "zh-CN": "顺化辣牛肉面 (Bún Bò Huế)",
              "vi": "Bún Bò Huế",
              "tl": "Hue Spicy Beef Noodle Soup (Bun Bo Hue)"
            },
            "description": {
              "en": "Spicy central Vietnamese rice vermicelli soup with beef and pork shank.",
              "es": "Sopa picante de fideos de arroz del centro de Vietnam con res y jarrete de cerdo.",
              "zh-CN": "越南中部风味辣米粉汤，配牛肉和猪脚肉。",
              "vi": "Bún bò Huế cay nồng đậm đà vị miền Trung.",
              "tl": "Maanghang na central Vietnamese rice vermicelli soup na may baka at baboy."
            },
            "price": 14.5,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "duck-noodle-soup-mien-vit-hu-tieu-vit-4",
            "name": {
              "en": "Duck Noodle Soup (Mien Vit / Hu Tieu Vit)",
              "es": "Sopa de Fideos con Pato",
              "zh-CN": "鸭肉面/粉丝汤",
              "vi": "Mì / Miến Vịt",
              "tl": "Duck Noodle Soup"
            },
            "description": {
              "en": "Rich noodle soup served with tender braised duck.",
              "es": "Sopa de fideos rica servida con pato estofado tierno.",
              "zh-CN": "浓郁面汤，配入味软烂的炖鸭肉。",
              "vi": "Mì hoặc miến vịt thơm ngon đậm đà.",
              "tl": "Masustansyang noodle soup na may malambot na pato."
            },
            "price": 15,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "seafood-noodle-soup-hu-tieu-hai-san-5",
            "name": {
              "en": "Seafood Noodle Soup (Hu Tieu Hai San)",
              "es": "Sopa de Fideos con Mariscos",
              "zh-CN": "海鲜河粉/面汤",
              "vi": "Hủ Tiếu / Mì Hải Sản",
              "tl": "Seafood Noodle Soup"
            },
            "description": {
              "en": "Noodle soup loaded with shrimp, squid, and imitation crab.",
              "es": "Sopa de fideos cargada con camarones, calamar y surimi.",
              "zh-CN": "海鲜面汤，包含鲜虾、鱿鱼和蟹棒。",
              "vi": "Hủ tiếu hoặc mì hải sản tươi ngon đầy đặn.",
              "tl": "Noodle soup na may hipon, pusit, at crab meat."
            },
            "price": 14.5,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          }
        ]
      },
      {
        "id": "vermicelli-bowls-bun-3",
        "name": {
          "en": "Vermicelli Bowls (Bun)",
          "es": "Platos de Fideos Vermicelli (Bún)",
          "zh-CN": "捞面/米粉碗 (Bún)",
          "vi": "Bún",
          "tl": "Vermicelli Bowls (Bun)"
        },
        "items": [
          {
            "id": "grilled-pork-vermicelli-bun-cha-gio-thit-nuong-1",
            "name": {
              "en": "Grilled Pork Vermicelli (Bun Cha Gio Thit Nuong)",
              "es": "Vermicelli con Cerdo Asado y Rollito (Bún Chả Giò Thịt Nướng)",
              "zh-CN": "烤猪肉春卷米粉 (Bún Chả Giò Thịt Nướng)",
              "vi": "Bún Chả Giò Thịt Nướng",
              "tl": "Grilled Pork Vermicelli with Egg Roll"
            },
            "description": {
              "en": "Vermicelli noodles topped with grilled pork, egg roll, peanuts, and herbs.",
              "es": "Fideos vermicelli con cerdo a la parrilla, rollito de huevo, cacahuetes y hierbas.",
              "zh-CN": "米粉配烤猪肉、春卷、花生和香草。",
              "vi": "Bún chan nước mắm ăn kèm thịt heo nướng, chả giò, đậu phộng và rau thơm.",
              "tl": "Vermicelli noodles na may inihaw na baboy, egg roll, mani, at mga gulay."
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
              "es": "Vermicelli con Pollo Asado",
              "zh-CN": "烤鸡肉米粉",
              "vi": "Bún Gà Nướng",
              "tl": "Grilled Chicken Vermicelli"
            },
            "description": {
              "en": "Vermicelli noodles served with lemongrass grilled chicken and fresh herbs.",
              "es": "Fideos vermicelli servidos con pollo a la parrilla con hierba luisa y hierbas frescas.",
              "zh-CN": "米粉配香茅烤鸡肉和新鲜香草。",
              "vi": "Bún gà nướng sả thơm ngon thanh mát.",
              "tl": "Vermicelli noodles na may inihaw na manok at sariwang mga gulay."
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
              "es": "Vermicelli con Camarones Asados",
              "zh-CN": "烤虾米粉",
              "vi": "Bún Tôm Nướng",
              "tl": "Grilled Shrimp Vermicelli"
            },
            "description": {
              "en": "Rice vermicelli noodles topped with grilled marinated shrimp.",
              "es": "Fideos vermicelli de arroz con camarones marinados a la parrilla.",
              "zh-CN": "米粉配烤腌虾。",
              "vi": "Bún tôm nướng đậm vị ăn kèm rau sống.",
              "tl": "Rice vermicelli noodles na may inihaw na hipon."
            },
            "price": 14.5,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "tofu-vermicelli-bowl-4",
            "name": {
              "en": "Tofu Vermicelli Bowl",
              "es": "Bol de Vermicelli con Tofú",
              "zh-CN": "豆腐米粉碗",
              "vi": "Bún Tàu Hủ",
              "tl": "Tofu Vermicelli Bowl"
            },
            "description": {
              "en": "Rice vermicelli noodles with pan-fried tofu, vegetables, and vegetarian sauce.",
              "es": "Fideos vermicelli de arroz con tofú frito a la sartén, verduras y salsa vegetariana.",
              "zh-CN": "米粉配煎豆腐、蔬菜和素食酱汁。",
              "vi": "Bún chay đậu hũ thanh đạm.",
              "tl": "Rice vermicelli noodles na may pan-fried tofu, mga gulay, at vegetarian sauce."
            },
            "price": 12.5,
            "dietaryTags": [
              "vegetarian",
              "vegan"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "combination-vermicelli-house-special-5",
            "name": {
              "en": "Combination Vermicelli (House Special)",
              "es": "Vermicelli Combinado (Especial de la Casa)",
              "zh-CN": "招牌什锦米粉",
              "vi": "Bún Đặc Biệt Huynh",
              "tl": "Combination Vermicelli"
            },
            "description": {
              "en": "Vermicelli with grilled pork, chicken, shrimp, and an egg roll.",
              "es": "Vermicelli con cerdo, pollo, camarones a la parrilla y un rollito de huevo.",
              "zh-CN": "米粉配烤猪肉、鸡肉、虾和春卷。",
              "vi": "Bún đặc biệt gồm thịt nướng, gà nướng, tôm nướng và chả giò.",
              "tl": "Vermicelli na may inihaw na baboy, manok, hipon, at egg roll."
            },
            "price": 15.5,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          }
        ]
      },
      {
        "id": "rice-dishes-com-4",
        "name": {
          "en": "Rice Dishes (Com)",
          "es": "Platos de Arroz (Cơm)",
          "zh-CN": "米饭类 (Cơm)",
          "vi": "Cơm Đĩa",
          "tl": "Mga Pagkaing Kanin (Com)"
        },
        "items": [
          {
            "id": "broken-rice-with-grilled-pork-chop-com-tam-suon-nuong-1",
            "name": {
              "en": "Broken Rice with Grilled Pork Chop (Com Tam Suon Nuong)",
              "es": "Arroz Roto con Chuleta de Cerdo Asada (Cơm Tấm Sườn Nướng)",
              "zh-CN": "碎米饭配烤猪排 (Cơm Tấm Sườn Nướng)",
              "vi": "Cơm Tấm Sườn Nướng",
              "tl": "Broken Rice with Grilled Pork Chop"
            },
            "description": {
              "en": "Broken rice served with a savory grilled pork chop and fish sauce.",
              "es": "Arroz roto servido con una sabrosa chuleta de cerdo a la parrilla y salsa de pescado.",
              "zh-CN": "碎米饭配香烤猪排和鱼露。",
              "vi": "Cơm tấm sườn nướng đậm đà ăn kèm nước mắm.",
              "tl": "Broken rice na may inihaw na pork chop at fish sauce."
            },
            "price": 13.5,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "broken-rice-with-pork-chop-and-egg-2",
            "name": {
              "en": "Broken Rice with Pork Chop and Egg",
              "es": "Arroz Roto con Chuleta de Cerdo y Huevo",
              "zh-CN": "碎米饭配猪排煎蛋",
              "vi": "Cơm Tấm Sườn Trứng",
              "tl": "Broken Rice with Pork Chop and Egg"
            },
            "description": {
              "en": "Broken rice with grilled pork chop and a fried egg.",
              "es": "Arroz roto con chuleta de cerdo a la parrilla y un huevo frito.",
              "zh-CN": "碎米饭配烤猪排及煎蛋。",
              "vi": "Cơm tấm sườn ốp la.",
              "tl": "Broken rice na may pork chop at pritong itlog."
            },
            "price": 14.5,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "shaking-beef-luc-lac-3",
            "name": {
              "en": "Shaking Beef (Luc Lac)",
              "es": "Carne Salteada (Bò Lúc Lắc)",
              "zh-CN": "避风塘牛柳粒 (Bò Lúc Lắc)",
              "vi": "Bò Lúc Lắc",
              "tl": "Shaking Beef (Luc Lac)"
            },
            "description": {
              "en": "Wok-tossed tender beef cubes served over tomato rice or greens.",
              "es": "Cubos de carne de res tiernos salteados al wok servidos sobre arroz con tomate o verduras.",
              "zh-CN": "中式爆炒嫩牛肉粒，搭配番茄饭或生菜。",
              "vi": "Bò lúc lắc thơm lừng ăn kèm cơm đỏ.",
              "tl": "Wok-tossed tender beef cubes na may tomato rice."
            },
            "price": 16.5,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "lemongrass-chicken-rice-4",
            "name": {
              "en": "Lemongrass Chicken Rice",
              "es": "Arroz con Pollo a la Hierba Luisa",
              "zh-CN": "香茅鸡饭",
              "vi": "Cơm Gà Xào Sả Ớt",
              "tl": "Lemongrass Chicken Rice"
            },
            "description": {
              "en": "Sautéed chicken with lemongrass and chili served over steamed rice.",
              "es": "Pollo salteado con hierba luisa y chile servido sobre arroz al vapor.",
              "zh-CN": "香茅辣椒炒鸡肉，配白米饭。",
              "vi": "Cơm gà xào sả ớt cay thơm hấp dẫn.",
              "tl": "Sautéed na manok na may lemongrass at sili sa ibabaw ng kanin."
            },
            "price": 13.5,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "combination-fried-rice-5",
            "name": {
              "en": "Combination Fried Rice",
              "es": "Arroz Frito Combinado",
              "zh-CN": "招牌什锦炒饭",
              "vi": "Cơm Chiên Thập Cẩm",
              "tl": "Combination Fried Rice"
            },
            "description": {
              "en": "Fried rice wok-tossed with chicken, beef, shrimp, and mixed vegetables.",
              "es": "Arroz frito salteado al wok con pollo, res, camarones y verduras mixtas.",
              "zh-CN": "中式快炒什锦炒饭，内含鸡肉、牛肉、虾和什锦蔬菜。",
              "vi": "Cơm chiên thập cẩm gồm gà, bò, tôm và rau củ.",
              "tl": "Fried rice na may manok, baka, hipon, at mga gulay."
            },
            "price": 14.5,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          }
        ]
      }
    ]
  },
  {
    "id": "king-s-bierhaus-eado-houston",
    "name": "King's BierHaus EaDo",
    "city": "Houston",
    "state": "TX",
    "neighborhood": "EaDo",
    "zip": "77003",
    "address": "2048 Quay St",
    "phone": "(832) 538-0450",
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
    "sourceUrl": "https://www.kingsbierhaus.com/",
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
            "id": "giant-bavarian-pretzel-1",
            "name": {
              "en": "Giant Bavarian Pretzel",
              "es": "Pretzel Bávaro Gigante",
              "zh-CN": "巨型巴伐利亚软面包圈",
              "vi": "Bánh Pretzel Khổng Lồ Kiểu Bavaria",
              "tl": "Malaking Bavarian Pretzel"
            },
            "description": {
              "en": "Freshly baked giant Bavarian pretzel served with beer cheese and sweet mustard.",
              "es": "Pretzel bávaro gigante recién horneado servido con queso de cerveza y mostaza dulce.",
              "zh-CN": "新鲜出炉的巨型巴伐利亚软面包圈，配以啤酒奶酪和甜芥末。",
              "vi": "Bánh pretzel lớn kiểu Bavaria mới nướng ăn kèm phô mai bia và mù tạt ngọt.",
              "tl": "Sariwang lutong malaking Bavarian pretzel na inihain na may beer cheese at sweet mustard."
            },
            "price": 13.95,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "bavarian-potato-balls-2",
            "name": {
              "en": "Bavarian Potato Balls",
              "es": "Bolas de Papa Bávaras",
              "zh-CN": "巴伐利亚土豆球",
              "vi": "Bánh Khoai Tây Viên Kiểu Bavaria",
              "tl": "Bavarian Potato Balls"
            },
            "description": {
              "en": "Crispy fried potato balls stuffed with bacon and smoked gouda, served with a zesty dipping sauce.",
              "es": "Bolas de papa fritas crujientes rellenas de tocino y gouda ahumado, servidas con salsa picante.",
              "zh-CN": "香脆炸土豆球，填满培干和烟熏高达奶酪，配以风味沾酱。",
              "vi": "Khoai tây chiên giòn nhân thịt xông khói và phô mai gouda hun khói, dùng kèm nước chấm đậm đà.",
              "tl": "Malutong na pritong bola ng patatas na pinalamanan ng bacon at smoked gouda, na may kasamang sawsawan."
            },
            "price": 10.95,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "obatzda-cheese-dip-3",
            "name": {
              "en": "Obatzda Cheese Dip",
              "es": "Dip de Queso Obatzda",
              "zh-CN": "欧巴兹达奶酪沾酱",
              "vi": "Sốt Phô Mai Obatzda",
              "tl": "Obatzda Cheese Dip"
            },
            "description": {
              "en": "Traditional Bavarian soft cheese spread blended with butter, paprika, and onions, served with rye bread.",
              "es": "Untable tradicional de queso blando bávaro mezclado con mantequilla, pimentón y cebolla, servido con pan de centeno.",
              "zh-CN": "传统巴伐利亚软奶酪酱，混合黄油、红椒粉和洋葱，配黑麦面包。",
              "vi": "Phô mai mềm truyền thống kiểu Bavaria trộn bơ, ớt bột và hành tây, ăn kèm bánh mì đen.",
              "tl": "Tradisyonal na Bavarian soft cheese spread na hinaluan ng mantikilya, paprika, at sibuyas, inihain na may rye bread."
            },
            "price": 11.5,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "loaded-haus-fries-4",
            "name": {
              "en": "Loaded Haus Fries",
              "es": "Papas Fritas Cargadas de la Casa",
              "zh-CN": "特色招牌薯条",
              "vi": "Khoai Tây Chiên Đặc Biệt Của Quán",
              "tl": "Loaded Haus Fries"
            },
            "description": {
              "en": "Crispy fries topped with warm beer cheese, bacon bits, sour cream, and green onions.",
              "es": "Papas fritas crujientes cubiertas con queso de cerveza tibio, trocitos de tocino, crema agria y cebollitas.",
              "zh-CN": "香脆薯条上铺满温热的啤酒奶酪、培根碎、酸奶油和小葱。",
              "vi": "Khoai tây chiên giòn phủ phô mai bia ấm, vụn thịt xông khói, kem chua và hành lá.",
              "tl": "Malutong na fries na nilagyan ng mainit na beer cheese, bacon bits, sour cream, at berdeng sibuyas."
            },
            "price": 12.5,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          }
        ]
      },
      {
        "id": "wursts-sausages-2",
        "name": {
          "en": "Wursts & Sausages",
          "es": "Salchichas y Wursts",
          "zh-CN": "德国香肠",
          "vi": "Xúc Xích Đức",
          "tl": "Wursts at mga Isaw"
        },
        "items": [
          {
            "id": "classic-bratwurst-1",
            "name": {
              "en": "Classic Bratwurst",
              "es": "Bratwurst Clásica",
              "zh-CN": "经典德国烤肠",
              "vi": "Xúc Xích Bratwurst Truyền Thống",
              "tl": "Classic Bratwurst"
            },
            "description": {
              "en": "Traditional pork bratwurst served with sauerkraut, potato salad, and house mustard.",
              "es": "Bratwurst de cerdo tradicional servida con chucrut, ensalada de papa y mostaza de la casa.",
              "zh-CN": "传统猪肉香肠，配酸菜、土豆沙拉和自制芥末酱。",
              "vi": "Xúc xích heo truyền thống ăn kèm cải chua, salad khoai tây và mù tạt nhà làm.",
              "tl": "Tradisyonal na pork bratwurst na inihain na may sauerkraut, salad ng patatas, at house mustard."
            },
            "price": 14.95,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "jalape-o-cheddar-wurst-2",
            "name": {
              "en": "Jalapeño Cheddar Wurst",
              "es": "Wurst de Jalapeño y Cheddar",
              "zh-CN": "墨西哥辣椒切达干酪香肠",
              "vi": "Xúc Xích Phô Mai Cheddar Ớt Jalapeño",
              "tl": "Jalapeño Cheddar Wurst"
            },
            "description": {
              "en": "Spicy pork sausage packed with chunks of cheddar cheese and fresh jalapeños.",
              "es": "Salchicha de cerdo picante llena de trozos de queso cheddar y jalapeños frescos.",
              "zh-CN": "香辣猪肉香肠，内含大块切达干酪和新鲜墨西哥辣椒。",
              "vi": "Xúc xích heo cay nhồi đầy phô mai cheddar và ớt jalapeño tươi.",
              "tl": "Maanghang na pork sausage na may mga piraso ng cheddar cheese at fresh jalapeños."
            },
            "price": 15.5,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "currywurst-3",
            "name": {
              "en": "Currywurst",
              "es": "Currywurst",
              "zh-CN": "咖喱香肠",
              "vi": "Xúc Xích Sốt Curry",
              "tl": "Currywurst"
            },
            "description": {
              "en": "Sliced bratwurst smothered in a rich curry ketchup sauce, dusted with curry powder, served with fries.",
              "es": "Bratwurst en rodajas bañada en una rica salsa de kétchup al curry, espolvoreada con polvo de curry y servida con papas fritas.",
              "zh-CN": "切片香肠浸润在浓郁的咖喱番茄酱中，撒上咖喱粉，配薯条。",
              "vi": "Xúc xích cắt lát phủ sốt cà chua cari đậm đà, rắc bột cari, ăn kèm khoai tây chiên.",
              "tl": "Hiniwang bratwurst na nilagyan ng masaganang curry ketchup sauce, binudburan ng curry powder, inihain na may fries."
            },
            "price": 14.5,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "wild-boar-sausage-4",
            "name": {
              "en": "Wild Boar Sausage",
              "es": "Salchicha de Jabalí",
              "zh-CN": "野猪肉香肠",
              "vi": "Xúc Xích Heo Rừng",
              "tl": "Wild Boar Sausage"
            },
            "description": {
              "en": "Exotic wild boar sausage infused with cranberries and blueberries, served with sauerkraut.",
              "es": "Salchicha exótica de jabalí infundida con arándanos rojos y azules, servida con chucrut.",
              "zh-CN": "异国风味野猪肉香肠，融入蔓越莓和蓝莓，配酸菜。",
              "vi": "Xúc xích heo rừng độc đáo pha lẫn việt quất và nam việt quất, ăn kèm cải chua.",
              "tl": "Exotic wild boar sausage na hinaluan ng cranberries at blueberries, inihain na may sauerkraut."
            },
            "price": 16.95,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "vegan-bratwurst-5",
            "name": {
              "en": "Vegan Bratwurst",
              "es": "Bratwurst Vegana",
              "zh-CN": "纯素香肠",
              "vi": "Xúc Xích Thuần Chay",
              "tl": "Vegan Bratwurst"
            },
            "description": {
              "en": "Plant-based bratwurst served with sauerkraut, potato salad, and vegan mustard.",
              "es": "Bratwurst a base de plantas servida con chucrut, ensalada de papa y mostaza vegana.",
              "zh-CN": "植物基纯素香肠，配酸菜、土豆沙拉和纯素芥末酱。",
              "vi": "Xúc xích thực vật ăn kèm cải chua, salad khoai tây và mù tạt thuần chay.",
              "tl": "Plant-based bratwurst na inihain na may sauerkraut, potato salad, at vegan mustard."
            },
            "price": 15.5,
            "dietaryTags": [
              "vegan",
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          }
        ]
      },
      {
        "id": "haus-specialties-3",
        "name": {
          "en": "Haus Specialties",
          "es": "Especialidades de la Casa",
          "zh-CN": "招牌特色菜",
          "vi": "Món Đặc Sản Của Quán",
          "tl": "Mga Espesyal ng Haus"
        },
        "items": [
          {
            "id": "traditional-pork-schnitzel-1",
            "name": {
              "en": "Traditional Pork Schnitzel",
              "es": "Schnitzel de Cerdo Tradicional",
              "zh-CN": "传统炸猪排",
              "vi": "Sườn Heo Tẩm Bột Chiên Kiểu Truyền Thống",
              "tl": "Traditional Pork Schnitzel"
            },
            "description": {
              "en": "Pounded tender pork cutlet, breaded and golden fried, served with lemon and spaetzle.",
              "es": "Chuleta de cerdo tierna machacada, empanizada y frita dorada, servida con limón y spaetzle.",
              "zh-CN": "捶打嫩滑猪排，裹面包糠金黄炸制，配柠檬和鸡蛋面。",
              "vi": "Miếng thịt heo mềm đập dẹp, tẩm bột chiên vàng giòn, ăn kèm chanh và mì spaetzle.",
              "tl": "Pinalambot na pork cutlet, tinapay at pinirito hanggang maging ginintuan, inihain na may lemon at spaetzle."
            },
            "price": 21.95,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "j-ger-schnitzel-2",
            "name": {
              "en": "Jäger Schnitzel",
              "es": "Jäger Schnitzel",
              "zh-CN": "猎人风味炸猪排",
              "vi": "Sườn Chiên Sốt Nấm Kiểu Jäger",
              "tl": "Jäger Schnitzel"
            },
            "description": {
              "en": "Crispy pork schnitzel topped with a rich, savory wild mushroom cream gravy.",
              "es": "Schnitzel de cerdo crujiente cubierto con una salsa cremosa de hongos silvestres rica y sabrosa.",
              "zh-CN": "香脆炸猪排，浇上浓郁美味的野蘑菇奶油肉汁。",
              "vi": "Sườn heo chiên giòn phủ sốt kem nấm rừng đậm đà, thơm ngon.",
              "tl": "Malutong na pork schnitzel na nilagyan ng masarap at malinamnam na wild mushroom cream gravy."
            },
            "price": 23.95,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "giant-pork-shank-schweinshaxe-3",
            "name": {
              "en": "Giant Pork Shank (Schweinshaxe)",
              "es": "Chamorro de Cerdo Gigante (Schweinshaxe)",
              "zh-CN": "德式烤猪肘",
              "vi": "Giò Hòe Heo Nướng Kiểu Đức",
              "tl": "Giant Pork Shank (Schweinshaxe)"
            },
            "description": {
              "en": "Slow-roasted, crackling-skin pork shank served with sauerkraut, mashed potatoes, and gravy.",
              "es": "Chamorro de cerdo asado a fuego lento con piel crujiente, servido con chucrut, puré de papas y salsa.",
              "zh-CN": "慢火烤制、表皮酥脆的猪肘，配酸菜、土豆泥和肉汁。",
              "vi": "Giò heo nướng chậm với lớp da giòn rụm, ăn kèm cải chua, khoai tây nghiền và nước sốt.",
              "tl": "Slow-roasted, crackling-skin pork shank na inihain na may sauerkraut, mashed potatoes, at gravy."
            },
            "price": 32.95,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "haus-burger-4",
            "name": {
              "en": "Haus Burger",
              "es": "Hamburguesa de la Casa",
              "zh-CN": "特色招牌汉堡",
              "vi": "Burger Đặc Sản Của Quán",
              "tl": "Haus Burger"
            },
            "description": {
              "en": "Two smashed beef patties, smoked gouda, bacon, caramelized onions, and haus sauce on a brioche bun.",
              "es": "Dos patties de res aplastadas, gouda ahumado, tocino, cebollas caramelizadas y salsa de la casa en pan brioche.",
              "zh-CN": "两块压制牛肉饼、烟熏高达奶酪、培根、焦糖洋葱和自制酱汁，配布里欧修面包。",
              "vi": "Hai miếng thịt bò ép, phô mai gouda hun khói, thịt xông khói, hành tây caramel và sốt đặc biệt trên bánh brioche.",
              "tl": "Dalawang smashed beef patties, smoked gouda, bacon, caramelized onions, at haus sauce sa brioche bun."
            },
            "price": 16.95,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "chicken-schnitzel-sandwich-5",
            "name": {
              "en": "Chicken Schnitzel Sandwich",
              "es": "Sándwich de Schnitzel de Pollo",
              "zh-CN": "炸鸡排三明治",
              "vi": "Bánh Mì Sườn Gà Chiên Giòn",
              "tl": "Chicken Schnitzel Sandwich"
            },
            "description": {
              "en": "Crispy chicken breast cutlet with lettuce, tomato, pickles, and garlic aioli on a toasted bun.",
              "es": "Milanesa de pechuga de pollo crujiente con lechuga, tomate, pepinillos y alioli de ajo en pan tostado.",
              "zh-CN": "香脆鸡胸肉排，配生菜、番茄、酸黄瓜和蒜香蛋黄酱，夹在烤面包中。",
              "vi": "Ức gà tẩm bột chiên giòn với xà lách, cà chua, dưa chuột muối và sốt tỏi aioli trên bánh mì nướng.",
              "tl": "Malutong na chicken breast cutlet na may lettuce, tomato, pickles, at garlic aioli sa toasted bun."
            },
            "price": 15.95,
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
          "vi": "Món Ăn Kèm",
          "tl": "Mga Piling Pagkain"
        },
        "items": [
          {
            "id": "german-potato-salad-1",
            "name": {
              "en": "German Potato Salad",
              "es": "Ensalada de Papa Alemana",
              "zh-CN": "德式土豆沙拉",
              "vi": "Salad Khoai Tây Kiểu Đức",
              "tl": "German Potato Salad"
            },
            "description": {
              "en": "Warm potato salad tossed with bacon, onions, and a tangy vinegar dressing.",
              "es": "Ensalada de papa tibia mezclada con tocino, cebolla y un aderezo de vinagre picante.",
              "zh-CN": "温热土豆沙拉，拌入培根、洋葱和浓郁醋汁。",
              "vi": "Salad khoai tây ấm trộn với thịt xông khói, hành tây và nước sốt giấm chua ngọt.",
              "tl": "Mainit na potato salad na hinaluan ng bacon, sibuyas, at malinamnam na suka."
            },
            "price": 5.95,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "sauerkraut-2",
            "name": {
              "en": "Sauerkraut",
              "es": "Chucrut",
              "zh-CN": "酸菜",
              "vi": "Cải Chua",
              "tl": "Sauerkraut"
            },
            "description": {
              "en": "Traditional fermented tangy German cabbage.",
              "es": "Repollo alemán picante fermentado tradicional.",
              "zh-CN": "传统发酵酸味德国卷心菜。",
              "vi": "Bắp cải muối chua truyền thống kiểu Đức.",
              "tl": "Tradisyonal na fermented tangy German cabbage."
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
            "id": "spaetzle-with-cheese-k-sspatzen-3",
            "name": {
              "en": "Spaetzle with Cheese (Kässpatzen)",
              "es": "Spaetzle con Queso (Kässpatzen)",
              "zh-CN": "奶酪鸡蛋面",
              "vi": "Mì Trứng Spaetzle Phô Mai",
              "tl": "Spaetzle na may Keso (Kässpatzen)"
            },
            "description": {
              "en": "Bavarian egg noodles baked with melted mountain cheese and topped with crispy fried onions.",
              "es": "Fideos de huevo bávaros horneados con queso de montaña derretido y cubiertos con cebollas fritas crujientes.",
              "zh-CN": "巴伐利亚鸡蛋面，与融化的山地奶酪一起烤制，顶部放上香脆炸洋葱。",
              "vi": "Mì trứng kiểu Bavaria nướng với phô mai núi tan chảy và phủ hành tây chiên giòn.",
              "tl": "Bavarian egg noodles na inihurnong may tinunaw na mountain cheese at nilagyan ng malutong na pritong sibuyas."
            },
            "price": 7.95,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "red-cabbage-rotkohl-4",
            "name": {
              "en": "Red Cabbage (Rotkohl)",
              "es": "Repollo Morado (Rotkohl)",
              "zh-CN": "红甘蓝",
              "vi": "Bắp Cải Tím (Rotkohl)",
              "tl": "Pulang Repollo (Rotkohl)"
            },
            "description": {
              "en": "Sweet and sour braised red cabbage with apples and warm spices.",
              "es": "Repollo morado estofado agridulce con manzanas y especias cálidas.",
              "zh-CN": "酸甜焖红甘蓝，配苹果和温香料。",
              "vi": "Bắp cải tím kho chua ngọt với táo và các loại gia vị ấm.",
              "tl": "Matamis at maasim na nilagang pulang repollo na may mansanas at mainit na pampalasa."
            },
            "price": 5.5,
            "dietaryTags": [
              "vegetarian",
              "vegan",
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "brussels-sprouts-5",
            "name": {
              "en": "Brussels Sprouts",
              "es": "Coles de Bruselas",
              "zh-CN": "球芽甘蓝",
              "vi": "Bắp Cải Tí Hon",
              "tl": "Brussels Sprouts"
            },
            "description": {
              "en": "Charred Brussels sprouts tossed in a sweet mustard glaze with bacon bits.",
              "es": "Coles de Bruselas carbonizadas mezcladas en un glaseado de mostaza dulce con trocitos de tocino.",
              "zh-CN": "微焦球芽甘蓝，拌入甜芥末酱和培根碎。",
              "vi": "Bắp cải tí hon cháy cạnh trộn sốt mù tạt ngọt với vụn thịt xông khói.",
              "tl": "Mga nasunog na Brussels sprouts na hinaluan ng sweet mustard glaze na may bacon bits."
            },
            "price": 6.95,
            "dietaryTags": [],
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
          "tl": "Mga Matamis"
        },
        "items": [
          {
            "id": "apple-strudel-1",
            "name": {
              "en": "Apple Strudel",
              "es": "Strudel de Manzana",
              "zh-CN": "苹果卷",
              "vi": "Bánh Táo Cuộn Kiểu Á Xá",
              "tl": "Apple Strudel"
            },
            "description": {
              "en": "Warm flaky pastry filled with spiced apples and raisins, served with vanilla ice cream.",
              "es": "Pastel crujiente tibio relleno de manzanas especiadas y pasas, servido con helado de vainilla.",
              "zh-CN": "温热酥皮点心，填满香料苹果和葡萄干，配香草冰淇淋。",
              "vi": "Bánh xốp ấm nhân táo tẩm gia vị và nho khô, ăn kèm kem vani.",
              "tl": "Mainit at flaky pastry na puno ng may pampalasang mansanas at pasas, inihain na may vanilla ice cream."
            },
            "price": 8.95,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "black-forest-cake-2",
            "name": {
              "en": "Black Forest Cake",
              "es": "Tarta Selva Negra",
              "zh-CN": "黑森林蛋糕",
              "vi": "Bánh Gato Rừng Đen",
              "tl": "Black Forest Cake"
            },
            "description": {
              "en": "Traditional chocolate sponge cake layered with whipped cream, cherries, and Kirschwasser.",
              "es": "Pastel de bizcocho de chocolate tradicional con capas de crema batida, cerezas y Kirschwasser.",
              "zh-CN": "传统巧克力海绵蛋糕，夹层有鲜奶油、樱桃和樱桃烈酒。",
              "vi": "Bánh bông lan sô cô la truyền thống xen kẽ kem tươi, anh đào và rượu Kirschwasser.",
              "tl": "Tradisyonal na chocolate sponge cake na may whipped cream, cherries, at Kirschwasser."
            },
            "price": 9.5,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "bavarian-cream-pretzel-3",
            "name": {
              "en": "Bavarian Cream Pretzel",
              "es": "Pretzel de Crema Bávara",
              "zh-CN": "巴伐利亚奶油软面包圈",
              "vi": "Bánh Pretzel Kem Bavaria",
              "tl": "Bavarian Cream Pretzel"
            },
            "description": {
              "en": "Sweet pastry pretzel stuffed with Bavarian cream, dusted with cinnamon sugar and caramel drizzle.",
              "es": "Pretzel de repostería dulce relleno de crema bávara, espolvoreado con azúcar de canela y salsa de caramelo.",
              "zh-CN": "甜味软面包圈，填满巴伐利亚奶油，撒肉桂糖粉并淋上焦糖。",
              "vi": "Bánh pretzel ngọt nhân kem Bavaria, rắc đường quế và sốt caramel.",
              "tl": "Matamis na pastry pretzel na pinalamanan ng Bavarian cream, binudburan ng cinnamon sugar at may caramel drizzle."
            },
            "price": 9.95,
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
    "id": "hiway-80s-houston",
    "name": "HiWay 80s",
    "city": "Houston",
    "state": "TX",
    "neighborhood": "EaDo",
    "zip": "77003",
    "address": "1209 St Emanuel St",
    "phone": "(713) 222-8080",
    "openingHours": {
      "mon": null,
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
    "sourceUrl": "https://hiway80s.com",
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
            "id": "loaded-fries-1",
            "name": {
              "en": "Loaded Fries",
              "es": "Papas Fritas Cargadas",
              "zh-CN": "特制薯条",
              "vi": "Khoai tây chiên đặc biệt",
              "tl": "Loaded Fries"
            },
            "description": {
              "en": "Crispy fries topped with melted cheese, bacon bits, and green onions.",
              "es": "Papas fritas crujientes cubiertas con queso derretido, trozos de tocino y cebollitas de verdeo.",
              "zh-CN": "脆皮薯条配融化奶酪、培根碎和葱花。",
              "vi": "Khoai tây chiên giòn phủ phô mai tan chảy, thịt xông khói và hành lá.",
              "tl": "Malutong na fries na nilagyan ng tunaw na keso, bacon, at sibuyas."
            },
            "price": 9.99,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "mozzarella-sticks-2",
            "name": {
              "en": "Mozzarella Sticks",
              "es": "Bastones de Mozzarella",
              "zh-CN": "马苏里拉奶酪条",
              "vi": "Thanh phô mai Mozzarella",
              "tl": "Mozzarella Sticks"
            },
            "description": {
              "en": "Breaded mozzarella cheese fried until golden brown, served with marinara sauce.",
              "es": "Queso mozzarella empanizado y frito hasta dorar, servido con salsa marinara.",
              "zh-CN": "面包糠马苏里拉奶酪炸至金黄，配玛丽娜拉酱。",
              "vi": "Phô mai mozzarella tẩm bột chiên vàng giòn, ăn kèm sốt marinara.",
              "tl": "Pinirito at ginintuang mozzarella na keso, hinain na may marinara sauce."
            },
            "price": 8.99,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "chicken-wings-3",
            "name": {
              "en": "Chicken Wings",
              "es": "Alitas de Pollo",
              "zh-CN": "鸡翅",
              "vi": "Cánh gà",
              "tl": "Chicken Wings"
            },
            "description": {
              "en": "Crispy chicken wings tossed in your choice of Buffalo or BBQ sauce.",
              "es": "Alitas de pollo crujientes bañadas en salsa Búfalo o BBQ a elección.",
              "zh-CN": "香脆鸡翅，可选水牛城辣酱或烧烤酱。",
              "vi": "Cánh gà chiên giòn sốt cay Buffalo hoặc sốt BBQ.",
              "tl": "Malutong na chicken wings na may pagpipiliang Buffalo o BBQ sauce."
            },
            "price": 13.99,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "jalapeno-poppers-4",
            "name": {
              "en": "Jalapeno Poppers",
              "es": "Jalapeños Rellenos",
              "zh-CN": "墨西哥辣椒球",
              "vi": "Ớt Jalapeno nhồi phô mai",
              "tl": "Jalapeno Poppers"
            },
            "description": {
              "en": "Jalapeno peppers stuffed with cream cheese, breaded and deep-fried.",
              "es": "Chiles jalapeños rellenados con queso crema, empanizados y fritos.",
              "zh-CN": "塞满奶油奶酪的墨西哥辣椒，裹面包糠深炸。",
              "vi": "Ớt jalapeno nhồi phô mai kem, tẩm bột chiên giòn.",
              "tl": "Jalapeno peppers na may cream cheese, tinapay at pinirito."
            },
            "price": 8.5,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "onion-rings-5",
            "name": {
              "en": "Onion Rings",
              "es": "Aros de Cebolla",
              "zh-CN": "洋葱圈",
              "vi": "Vòng hành chiên",
              "tl": "Onion Rings"
            },
            "description": {
              "en": "Thick-cut onion rings battered and fried to crispy perfection.",
              "es": "Aros de cebolla de corte grueso rebozados y fritos a la perfección crujiente.",
              "zh-CN": "厚切洋葱圈裹面糊炸至酥脆完美。",
              "vi": "Vòng hành cắt dày tẩm bột chiên giòn.",
              "tl": "Makapal na hiwa ng onion rings na may batter at pinirito."
            },
            "price": 7.99,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          }
        ]
      },
      {
        "id": "burgers-sandwiches-2",
        "name": {
          "en": "Burgers & Sandwiches",
          "es": "Hamburguesas y Sándwiches",
          "zh-CN": "汉堡与三明治",
          "vi": "Burger & Sandwich",
          "tl": "Burgers at Sandwiches"
        },
        "items": [
          {
            "id": "classic-80s-burger-1",
            "name": {
              "en": "Classic 80s Burger",
              "es": "Hamburguesa Clásica de los 80s",
              "zh-CN": "80年代经典汉堡",
              "vi": "Burger Cổ Điển Thập Niên 80",
              "tl": "Classic 80s Burger"
            },
            "description": {
              "en": "Beef patty with lettuce, tomato, pickles, onions, and special retro sauce.",
              "es": "Medallón de carne con lechuga, tomate, pepinillos, cebolla y salsa especial retro.",
              "zh-CN": "牛肉饼配生菜、番茄、酸黄瓜、洋葱和特色复古酱汁。",
              "vi": "Thịt bò xay với xà lách, cà chua, dưa chuột muối, hành tây và sốt đặc biệt.",
              "tl": "Beef patty na may lettuce, kamatis, pickles, sibuyas, at espesyal na retro sauce."
            },
            "price": 14.99,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "bacon-cheeseburger-2",
            "name": {
              "en": "Bacon Cheeseburger",
              "es": "Hamburguesa con Tocino y Queso",
              "zh-CN": "培根芝士汉堡",
              "vi": "Burger Phô Mai Thịt Xông Khói",
              "tl": "Bacon Cheeseburger"
            },
            "description": {
              "en": "Juicy beef patty topped with crispy bacon, cheddar cheese, and BBQ sauce.",
              "es": "Jugosa hamburguesa de carne con tocino crujiente, queso cheddar y salsa BBQ.",
              "zh-CN": "多汁牛肉饼配香脆培根、切达奶酪和烧烤酱。",
              "vi": "Thịt bò mọng nước phủ thịt xông khói giòn, phô mai cheddar và sốt BBQ.",
              "tl": "Makatas na beef patty na may malutong na bacon, cheddar cheese, at BBQ sauce."
            },
            "price": 16.5,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "crispy-chicken-sandwich-3",
            "name": {
              "en": "Crispy Chicken Sandwich",
              "es": "Sándwich de Pollo Crujiente",
              "zh-CN": "香脆鸡肉三明治",
              "vi": "Sandwich Gà Giòn",
              "tl": "Crispy Chicken Sandwich"
            },
            "description": {
              "en": "Fried chicken breast with coleslaw, pickles, and spicy mayo on a brioche bun.",
              "es": "Pechuga de pollo frita con ensalada de col, pepinillos y mayonesa picante en pan brioche.",
              "zh-CN": "炸鸡胸肉配卷心菜沙拉、酸黄瓜和香辣蛋黄酱，夹在奶油蛋卷面包中。",
              "vi": "Ức gà chiên giòn với xà lách trộn, dưa chuột muối và sốt mayonnaise cay trên bánh mì brioche.",
              "tl": "Pinirito na dibdib ng manok na may coleslaw, pickles, at spicy mayo sa brioche bun."
            },
            "price": 13.99,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "veggie-burger-4",
            "name": {
              "en": "Veggie Burger",
              "es": "Hamburguesa Vegetariana",
              "zh-CN": "素食汉堡",
              "vi": "Burger Chay",
              "tl": "Veggie Burger"
            },
            "description": {
              "en": "Plant-based patty with lettuce, tomato, avocado, and vegan garlic aioli.",
              "es": "Medallón a base de plantas con lechuga, tomate, aguacate y alioli de ajo vegano.",
              "zh-CN": "植物肉饼配生菜、番茄、牛油果和纯素大蒜蛋黄酱。",
              "vi": "Miếng chả thực vật với xà lách, cà chua, bơ và sốt aioli tỏi thuần chay.",
              "tl": "Plant-based patty na may lettuce, kamatis, abukado, at vegan garlic aioli."
            },
            "price": 14.5,
            "dietaryTags": [
              "vegetarian",
              "vegan"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "mushroom-swiss-burger-5",
            "name": {
              "en": "Mushroom Swiss Burger",
              "es": "Hamburguesa con Champiñones y Queso Suizo",
              "zh-CN": "蘑菇瑞士芝士汉堡",
              "vi": "Burger Nấm Phô Mai Thụy Sĩ",
              "tl": "Mushroom Swiss Burger"
            },
            "description": {
              "en": "Beef patty topped with sautéed mushrooms and melted Swiss cheese.",
              "es": "Medallón de carne cubierto con champiñones salteados y queso suizo derretido.",
              "zh-CN": "牛肉饼配炒蘑菇和融化的瑞士奶酪。",
              "vi": "Thịt bò phủ nấm xào và phô mai Thụy Sĩ tan chảy.",
              "tl": "Beef patty na may sautéed mushrooms at tunaw na Swiss cheese."
            },
            "price": 15.99,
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
          "tl": "Mga Pangunahing Pinggan"
        },
        "items": [
          {
            "id": "chicken-tenders-basket-1",
            "name": {
              "en": "Chicken Tenders Basket",
              "es": "Canasta de Tiras de Pollo",
              "zh-CN": "鸡柳篮",
              "vi": "Giỏ Gà Phi Lê",
              "tl": "Chicken Tenders Basket"
            },
            "description": {
              "en": "Hand-breaded chicken tenders served with fries and honey mustard.",
              "es": "Tiras de pollo empanizadas a mano servidas con papas fritas y mostaza con miel.",
              "zh-CN": "手工裹粉鸡柳，配薯条和蜂蜜芥末酱。",
              "vi": "Gà phi lê tẩm bột thủ công ăn kèm khoai tây chiên và sốt mù tạt mật ong.",
              "tl": "Hand-breaded chicken tenders na hinain na may fries at honey mustard."
            },
            "price": 13.5,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "steak-frites-2",
            "name": {
              "en": "Steak Frites",
              "es": "Bife con Papas Fritas",
              "zh-CN": "牛排薯条",
              "vi": "Bít tết khoai tây chiên",
              "tl": "Steak Frites"
            },
            "description": {
              "en": "Grilled sirloin steak served with garlic butter and crispy French fries.",
              "es": "Bife de chorizo a la parrilla servido con mantequilla de ajo y papas fritas crujientes.",
              "zh-CN": "烤西冷牛排配大蒜黄油和香脆法式薯条。",
              "vi": "Bít tết thăn ngoại nướng ăn kèm bơ tỏi và khoai tây chiên giòn.",
              "tl": "Inihaw na sirloin steak na hinain na may garlic butter at malutong na French fries."
            },
            "price": 22.99,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "fish-and-chips-3",
            "name": {
              "en": "Fish and Chips",
              "es": "Pescado con Papas Fritas",
              "zh-CN": "炸鱼薯条",
              "vi": "Cá và Khoai Tây Chiên",
              "tl": "Fish and Chips"
            },
            "description": {
              "en": "Beer-battered cod fillet fried golden, served with fries, tartar sauce, and lemon.",
              "es": "Filete de bacalao rebozado en cerveza frito dorado, servido con papas fritas, salsa tártara y limón.",
              "zh-CN": "啤酒面糊鳕鱼柳炸至金黄，配薯条、塔塔酱和柠檬。",
              "vi": "Phi lê cá tuyết tẩm bột bia chiên vàng, ăn kèm khoai tây chiên, sốt tartar và chanh.",
              "tl": "Beer-battered cod fillet na pinirito hanggang maging gininto, hinain na may fries, tartar sauce, at lemon."
            },
            "price": 17.5,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "retro-mac-and-cheese-4",
            "name": {
              "en": "Retro Mac and Cheese",
              "es": "Macarrones con Queso Retro",
              "zh-CN": "复古芝士通心粉",
              "vi": "Mì Ý Phô Mai Cổ Điển",
              "tl": "Retro Mac and Cheese"
            },
            "description": {
              "en": "Creamy three-cheese blend tossed with elbow macaroni and baked with a breadcrumb crust.",
              "es": "Mezcla cremosa de tres quesos con macarrones y horneada con costra de pan rallado.",
              "zh-CN": "奶油三层芝士混合通心粉，表面烤有面包屑外壳。",
              "vi": "Sốt phô mai kem pha trộn ba loại phô mai với mì ống và nướng với lớp vỏ vụn bánh mì.",
              "tl": "Creamy tatlong keso na hinalo sa elbow macaroni at inihaw na may breadcrumb crust."
            },
            "price": 12.99,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "grilled-chicken-salad-5",
            "name": {
              "en": "Grilled Chicken Salad",
              "es": "Ensalada de Pollo a la Parrilla",
              "zh-CN": "烤鸡肉沙拉",
              "vi": "Salad Gà Nướng",
              "tl": "Grilled Chicken Salad"
            },
            "description": {
              "en": "Mixed greens, cherry tomatoes, cucumbers, red onions, and grilled chicken breast.",
              "es": "Verduras mixtas, tomates cherry, pepinos, cebolla morada y pechuga de pollo a la parrilla.",
              "zh-CN": "混合生菜、圣女果、黄瓜、红洋葱和烤鸡胸肉。",
              "vi": "Rau trộn, cà chua bi, dưa chuột, hành tây đỏ và ức gà nướng.",
              "tl": "Mixed greens, cherry tomatoes, pipino, pulang sibuyas, at inihaw na dibdib ng manok."
            },
            "price": 13.99,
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
            "id": "pac-man-milkshake-1",
            "name": {
              "en": "Pac-Man Milkshake",
              "es": "Malteada Pac-Man",
              "zh-CN": "吃豆人奶昔",
              "vi": "Sữa lắc Pac-Man",
              "tl": "Pac-Man Milkshake"
            },
            "description": {
              "en": "Classic vanilla milkshake topped with whipped cream, colorful sprinkles, and a cherry.",
              "es": "Malteada clásica de vainilla con crema batida, grageas de colores y una cereza.",
              "zh-CN": "经典香草奶昔，顶层有鲜奶油、彩色糖针和一颗樱桃。",
              "vi": "Sữa lắc vani cổ điển phủ kem tươi, kẹo rắc màu và một quả anh đào.",
              "tl": "Classic vanilla milkshake na may whipped cream, makukulay na sprinkles, at cherry."
            },
            "price": 6.99,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "neon-brownie-sundae-2",
            "name": {
              "en": "Neon Brownie Sundae",
              "es": "Sundae de Brownie Neón",
              "zh-CN": "霓虹布朗尼圣代",
              "vi": "Kem Sundae Brownie Neon",
              "tl": "Neon Brownie Sundae"
            },
            "description": {
              "en": "Warm chocolate fudge brownie served with vanilla ice cream and hot fudge.",
              "es": "Brownie tibio de chocolate fudge servido con helado de vainilla y fudge caliente.",
              "zh-CN": "温热的巧克力软糖布朗尼，配香草冰淇淋和热巧克力酱。",
              "vi": "Bánh brownie sô cô la ấm ăn kèm kem vani và sốt sô cô la nóng.",
              "tl": "Mainit na chocolate fudge brownie na hinain na may vanilla ice cream at hot fudge."
            },
            "price": 8.5,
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
              "es": "Cheesecake Estilo Nueva York",
              "zh-CN": "纽约芝士蛋糕",
              "vi": "Bánh Phô Mai kiểu New York",
              "tl": "New York Cheesecake"
            },
            "description": {
              "en": "Rich and creamy classic cheesecake with a graham cracker crust and strawberry drizzle.",
              "es": "Cheesecake clásico rico y cremoso con base de galleta graham y salsa de fresa.",
              "zh-CN": "浓郁绵密的经典芝士蛋糕，配全麦饼干底和草莓淋酱。",
              "vi": "Bánh phô mai cổ điển béo ngậy với lớp vỏ bánh quy graham và sốt dâu tây.",
              "tl": "Mayaman at creamy na classic cheesecake na may graham cracker crust at strawberry drizzle."
            },
            "price": 7.99,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "funnel-cake-fries-4",
            "name": {
              "en": "Funnel Cake Fries",
              "es": "Fritas de Pastel de Embudo",
              "zh-CN": "漏斗蛋糕条",
              "vi": "Bánh quẩy ngọt chiên",
              "tl": "Funnel Cake Fries"
            },
            "description": {
              "en": "Crispy funnel cake strips dusted with powdered sugar and served with chocolate dip.",
              "es": "Tiras crujientes de pastel de embudo espolvoreadas con azúcar glass y salsa de chocolate.",
              "zh-CN": "香脆漏斗蛋糕条，撒上糖粉并配巧克力蘸酱。",
              "vi": "Dải bánh quẩy ngọt giòn rắc đường bột và sốt sô cô la chấm.",
              "tl": "Malutong na funnel cake strips na may powdered sugar at chocolate dip."
            },
            "price": 7.5,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "root-beer-float-5",
            "name": {
              "en": "Root Beer Float",
              "es": "Flotante de Root Beer",
              "zh-CN": "沙士冰淇淋浮饮",
              "vi": "Nước ngọt Root Beer kết hợp kem",
              "tl": "Root Beer Float"
            },
            "description": {
              "en": "Classic root beer poured over two scoops of creamy vanilla ice cream.",
              "es": "Cerveza de raíz clásica vertida sobre dos bochas de helado cremoso de vainilla.",
              "zh-CN": "经典沙士汽水倒在两球浓郁的香草冰淇淋上。",
              "vi": "Nước ngọt root beer rót lên hai viên kem vani béo ngậy.",
              "tl": "Classic root beer na ibinuhos sa dalawang scoop ng creamy vanilla ice cream."
            },
            "price": 5.99,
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
    "id": "rodeo-goat-houston",
    "name": "Rodeo Goat",
    "city": "Houston",
    "state": "TX",
    "neighborhood": "EaDo",
    "zip": "77003",
    "address": "2106 Dallas St",
    "phone": "(281) 852-5267",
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
    "sourceUrl": "https://www.rodeogoat.com/houston/",
    "isPlaceholder": false,
    "categories": [
      {
        "id": "starters-1",
        "name": {
          "en": "Starters",
          "es": "Entradas",
          "zh-CN": "开胃菜",
          "vi": "Món khai vị",
          "tl": "Pampagana"
        },
        "items": [
          {
            "id": "chips-queso-1",
            "name": {
              "en": "Chips & Queso",
              "es": "Totopos y Queso",
              "zh-CN": "薯片与奶酪",
              "vi": "Khoai tây chiên & Sốt phô mai",
              "tl": "Chips at Queso"
            },
            "description": {
              "en": "House-made queso served with fresh tortilla chips.",
              "es": "Queso casero servido con totopos de maíz frescos.",
              "zh-CN": "自制奶酪酱，配新鲜玉米薯片。",
              "vi": "Sốt phô mai tự làm ăn kèm bánh ngô chiên giòn tươi.",
              "tl": "Gawang-bahay na queso na inihain na may sariwang tortilla chips."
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
            "id": "texas-truffle-fries-2",
            "name": {
              "en": "Texas Truffle Fries",
              "es": "Papas Fritas con Trufa de Texas",
              "zh-CN": "德州松露薯条",
              "vi": "Khoai tây chiên dầu nấm truffle Texas",
              "tl": "Texas Truffle Fries"
            },
            "description": {
              "en": "Tossed in truffle oil, parmesan, and parsley.",
              "es": "Mezcladas con aceite de trufa, queso parmesano y perejil.",
              "zh-CN": "拌入松露油、帕尔马干酪和欧芹。",
              "vi": "Trộn với dầu nấm truffle, phô mai parmesan và rau mùi tây.",
              "tl": "Hinaluan ng truffle oil, parmesan, at parsley."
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
            "id": "cheese-fries-3",
            "name": {
              "en": "Cheese Fries",
              "es": "Papas Fritas con Queso",
              "zh-CN": "奶酪薯条",
              "vi": "Khoai tây chiên sốt phô mai",
              "tl": "Cheese Fries"
            },
            "description": {
              "en": "Fries topped with melted cheese, bacon, and green onions.",
              "es": "Papas fritas cubiertas con queso fundido, tocino y cebollas verdes.",
              "zh-CN": "薯条上铺满融化的奶酪、培根和葱花。",
              "vi": "Khoai tây chiên phủ phô mai tan chảy, thịt xông khói và hành lá.",
              "tl": "Fries na nilagyan ng natunaw na keso, bacon, at berdeng sibuyas."
            },
            "price": 10,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "fried-pickles-4",
            "name": {
              "en": "Fried Pickles",
              "es": "Pepinillos Fritos",
              "zh-CN": "炸酸黄瓜",
              "vi": "Dưa chuột muối chiên giòn",
              "tl": "Fried Pickles"
            },
            "description": {
              "en": "Crispy battered dill pickle slices with house ranch.",
              "es": "Rodajas de pepinillos encurtidos rebozados y crujientes con aderezo ranchero de la casa.",
              "zh-CN": "香脆面糊炸酸黄瓜片，配自制牧场酱。",
              "vi": "Dưa chuột muối nhúng bột chiên giòn ăn kèm sốt ranch nhà làm.",
              "tl": "Malutong na battered dill pickle slices na may house ranch."
            },
            "price": 8,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          }
        ]
      },
      {
        "id": "burgers-2",
        "name": {
          "en": "Burgers",
          "es": "Hamburguesas",
          "zh-CN": "汉堡",
          "vi": "Bánh mì kurger",
          "tl": "Mga Burger"
        },
        "items": [
          {
            "id": "the-bodacious-1",
            "name": {
              "en": "The Bodacious",
              "es": "The Bodacious",
              "zh-CN": "极品汉堡 (The Bodacious)",
              "vi": "The Bodacious",
              "tl": "The Bodacious"
            },
            "description": {
              "en": "Caramelized onions, bacon, cheddar, and BBQ sauce.",
              "es": "Cebollas caramelizadas, tocino, queso cheddar y salsa barbacoa.",
              "zh-CN": "焦糖洋葱、培根、切达干酪和烧烤酱。",
              "vi": "Hành tây xào caramel, thịt xông khói, phô mai cheddar và sốt BBQ.",
              "tl": "Caramelized onions, bacon, cheddar, at BBQ sauce."
            },
            "price": 14.5,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "nanny-state-2",
            "name": {
              "en": "Nanny State",
              "es": "Nanny State",
              "zh-CN": "保姆州汉堡 (Nanny State)",
              "vi": "Nanny State",
              "tl": "Nanny State"
            },
            "description": {
              "en": "Goat cheese, bacon, and balsamic onion marmalade.",
              "es": "Queso de cabra, tocino y mermelada de cebolla balsámica.",
              "zh-CN": "山羊奶酪、培根和香脂洋葱果酱。",
              "vi": "Phô mai dê, thịt xông khói và mứt hành tây balsamic.",
              "tl": "Goat cheese, bacon, at balsamic onion marmalade."
            },
            "price": 15,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "terlingua-3",
            "name": {
              "en": "Terlingua",
              "es": "Terlingua",
              "zh-CN": "特林瓜汉堡 (Terlingua)",
              "vi": "Terlingua",
              "tl": "Terlingua"
            },
            "description": {
              "en": "Chorizo, cheddar, tortilla strips, green chiles, and house salsa.",
              "es": "Chorizo, queso cheddar, tiritas de tortilla, chiles verdes y salsa de la casa.",
              "zh-CN": "香肠、切达干酪、玉米饼条、绿辣椒和自制莎莎酱。",
              "vi": "Xúc xích chorizo, phô mai cheddar, sợi bánh ngô, ớt xanh và sốt salsa nhà làm.",
              "tl": "Chorizo, cheddar, tortilla strips, green chiles, at house salsa."
            },
            "price": 14.5,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "cinnamon-roll-burger-4",
            "name": {
              "en": "Cinnamon Roll Burger",
              "es": "Hamburguesa de Rol de Canela",
              "zh-CN": "肉桂卷汉堡",
              "vi": "Burger cuộn quế",
              "tl": "Cinnamon Roll Burger"
            },
            "description": {
              "en": "Burger patty served between a cinnamon roll with bacon and cheddar.",
              "es": "Carne de hamburguesa servida entre un rollo de canela con tocino y cheddar.",
              "zh-CN": "肉饼夹在肉桂卷中，配培根和切达干酪。",
              "vi": "Thịt burger kẹp giữa bánh cuộn quế với thịt xông khói và phô mai cheddar.",
              "tl": "Burger patty na inihain sa pagitan ng cinnamon roll na may bacon at cheddar."
            },
            "price": 16,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "cowboy-truffle-5",
            "name": {
              "en": "Cowboy Truffle",
              "es": "Cowboy Truffle",
              "zh-CN": "牛仔松露汉堡 (Cowboy Truffle)",
              "vi": "Cowboy Truffle",
              "tl": "Cowboy Truffle"
            },
            "description": {
              "en": "Bacon, mushrooms, gruyere, and truffle aioli.",
              "es": "Tocino, champiñones, queso gruyère y alioli de trufa.",
              "zh-CN": "培根、蘑菇、格鲁耶尔干酪和松露蛋黄酱。",
              "vi": "Thịt xông khói, nấm, phô mai gruyere và sốt aioli nấm truffle.",
              "tl": "Bacon, mushrooms, gruyere, at truffle aioli."
            },
            "price": 15.5,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "true-love-6",
            "name": {
              "en": "True Love",
              "es": "True Love",
              "zh-CN": "真爱汉堡 (True Love)",
              "vi": "True Love",
              "tl": "True Love"
            },
            "description": {
              "en": "Brie, roasted garlic, caramelized onions, and bacon.",
              "es": "Queso brie, ajo asado, cebollas caramelizadas y tocino.",
              "zh-CN": "布里干酪、烤大蒜、焦糖洋葱和培根。",
              "vi": "Phô mai brie, tỏi nướng, hành tây xào caramel và thịt xông khói.",
              "tl": "Brie, roasted garlic, caramelized onions, at bacon."
            },
            "price": 15,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "haam-7",
            "name": {
              "en": "HAAM",
              "es": "HAAM",
              "zh-CN": "HAAM汉堡",
              "vi": "HAAM",
              "tl": "HAAM"
            },
            "description": {
              "en": "Canadian bacon, cheddar, fried egg, and bacon jam.",
              "es": "Tocino canadiense, cheddar, huevo frito y mermelada de tocino.",
              "zh-CN": "加拿大培根、切达干酪、煎蛋和培根果酱。",
              "vi": "Thịt xông khói Canada, phô mai cheddar, trứng ốp la và mứt thịt xông khói.",
              "tl": "Canadian bacon, cheddar, pritong itlog, at bacon jam."
            },
            "price": 15,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "the-hangovers-8",
            "name": {
              "en": "The Hangovers",
              "es": "The Hangovers",
              "zh-CN": "宿醉汉堡 (The Hangovers)",
              "vi": "The Hangovers",
              "tl": "The Hangovers"
            },
            "description": {
              "en": "Pork belly, cheddar, fried egg, and spicy mayo.",
              "es": "Panceta de cerdo, cheddar, huevo frito y mayonesa picante.",
              "zh-CN": "五花肉、切达干酪、煎蛋和香辣蛋黄酱。",
              "vi": "Thịt ba chỉ heo, phô mai cheddar, trứng ốp la và sốt mayonnaise cay.",
              "tl": "Pork belly, cheddar, pritong itlog, at spicy mayo."
            },
            "price": 15.5,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "doppleganger-9",
            "name": {
              "en": "Doppleganger",
              "es": "Doppleganger",
              "zh-CN": "替身汉堡 (Doppleganger)",
              "vi": "Doppleganger",
              "tl": "Doppleganger"
            },
            "description": {
              "en": "Plant-based patty with lettuce, tomato, pickles, and red onion.",
              "es": "Carne a base de plantas con lechuga, tomate, pepinillos y cebolla morada.",
              "zh-CN": "植物肉饼，配生菜、番茄、酸黄瓜和红洋葱。",
              "vi": "Miếng thịt thực vật với xà lách, cà chua, dưa chuột muối và hành tím.",
              "tl": "Plant-based patty na may lettuce, tomato, pickles, at pulang sibuyas."
            },
            "price": 14.5,
            "dietaryTags": [
              "vegetarian",
              "vegan"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "morning-wood-10",
            "name": {
              "en": "Morning Wood",
              "es": "Morning Wood",
              "zh-CN": "晨木汉堡 (Morning Wood)",
              "vi": "Morning Wood",
              "tl": "Morning Wood"
            },
            "description": {
              "en": "Bacon, fried egg, hash brown, and cheddar.",
              "es": "Tocino, huevo frito, croqueta de papa y cheddar.",
              "zh-CN": "培根、煎蛋、薯饼和切达干酪。",
              "vi": "Thịt xông khói, trứng ốp la, bánh khoai tây chiên giòn và phô mai cheddar.",
              "tl": "Bacon, pritong itlog, hash brown, at cheddar."
            },
            "price": 15,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "kitchen-sink-11",
            "name": {
              "en": "Kitchen Sink",
              "es": "Kitchen Sink",
              "zh-CN": "大杂烩汉堡 (Kitchen Sink)",
              "vi": "Kitchen Sink",
              "tl": "Kitchen Sink"
            },
            "description": {
              "en": "Loaded burger with lettuce, tomato, bacon, cheese, and special sauce.",
              "es": "Hamburguesa cargada con lechuga, tomate, tocino, queso y salsa especial.",
              "zh-CN": "豪华汉堡，配生菜、番茄、培根、奶酪和特制酱汁。",
              "vi": "Burger đặc biệt với xà lách, cà chua, thịt xông khói, phô mai và sốt đặc biệt.",
              "tl": "Loaded burger na may lettuce, tomato, bacon, keso, at espesyal na sarsa."
            },
            "price": 16,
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
          "tl": "Mga Palamuti"
        },
        "items": [
          {
            "id": "house-french-fries-1",
            "name": {
              "en": "House French Fries",
              "es": "Papas Fritas de la Casa",
              "zh-CN": "自制炸薯条",
              "vi": "Khoai tây chiên nhà làm",
              "tl": "House French Fries"
            },
            "description": {
              "en": "Crispy seasoned french fries.",
              "es": "Papas fritas crujientes sazonadas.",
              "zh-CN": "香脆调味薯条。",
              "vi": "Khoai tây chiên giòn tẩm gia vị.",
              "tl": "Malutong na tinimplahang french fries."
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
            "id": "sweet-potato-fries-2",
            "name": {
              "en": "Sweet Potato Fries",
              "es": "Papas Dulces Fritas",
              "zh-CN": "红薯条",
              "vi": "Khoai lang chiên",
              "tl": "Sweet Potato Fries"
            },
            "description": {
              "en": "Crispy sweet potato fries served with chipotle mayo.",
              "es": "Papas dulces fritas crujientes servidas con mayonesa de chipotle.",
              "zh-CN": "香脆红薯条，配辣味蛋黄酱。",
              "vi": "Khoai lang chiên giòn ăn kèm sốt mayo chipotle.",
              "tl": "Malutong na sweet potato fries na inihain na may chipotle mayo."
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
            "id": "side-salad-3",
            "name": {
              "en": "Side Salad",
              "es": "Ensalada Acompañante",
              "zh-CN": "小沙拉",
              "vi": "Salad ăn kèm",
              "tl": "Side Salad"
            },
            "description": {
              "en": "Mixed greens, tomatoes, cucumbers, and choice of dressing.",
              "es": "Verduras mixtas, tomates, pepinos y aderezo a elección.",
              "zh-CN": "混合生菜、番茄、黄瓜和自选沙拉酱。",
              "vi": "Rau xanh trộn, cà chua, dưa chuột và sốt trộn tùy chọn.",
              "tl": "Mixed greens, tomatoes, cucumbers, at pagpipilian ng dressing."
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
            "id": "side-truffle-fries-4",
            "name": {
              "en": "Side Truffle Fries",
              "es": "Papas Fritas con Trufa Acompañantes",
              "zh-CN": "松露薯条配菜",
              "vi": "Khoai tây chiên dầu truffle ăn kèm",
              "tl": "Side Truffle Fries"
            },
            "description": {
              "en": "Smaller portion of our signature truffle fries.",
              "es": "Porción más pequeña de nuestras papas fritas con trufa exclusivas.",
              "zh-CN": "小份招牌松露薯条。",
              "vi": "Phần nhỏ khoai tây chiên dầu truffle đặc trưng của chúng tôi.",
              "tl": "Mas maliit na bahagi ng aming signature truffle fries."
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
      },
      {
        "id": "drinks-4",
        "name": {
          "en": "Drinks",
          "es": "Bebidas",
          "zh-CN": "饮品",
          "vi": "Đồ uống",
          "tl": "Mga Inumin"
        },
        "items": [
          {
            "id": "draft-soda-1",
            "name": {
              "en": "Draft Soda",
              "es": "Refresco de Grifo",
              "zh-CN": "现打汽水",
              "vi": "Nước ngọt vòi",
              "tl": "Draft Soda"
            },
            "description": {
              "en": "Choice of cola, diet cola, sprite, or root beer.",
              "es": "Elección de cola, cola dietética, sprite o cerveza de raíz.",
              "zh-CN": "可乐、健怡可乐、雪碧或沙士任选。",
              "vi": "Tùy chọn cola, cola ăn kiêng, sprite hoặc root beer.",
              "tl": "Pagpipilian ng cola, diet cola, sprite, o root beer."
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
            "id": "iced-tea-2",
            "name": {
              "en": "Iced Tea",
              "es": "Té Helado",
              "zh-CN": "冰茶",
              "vi": "Trà đá",
              "tl": "Iced Tea"
            },
            "description": {
              "en": "Freshly brewed iced tea, sweet or unsweetened.",
              "es": "Té helado recién hecho, dulce o sin azúcar.",
              "zh-CN": "新鲜现煮冰茶，甜或无糖可选。",
              "vi": "Trà đá mới pha, có đường hoặc không đường.",
              "tl": "Bagong timplang iced tea, matamis o walang asukal."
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
            "id": "lemonade-3",
            "name": {
              "en": "Lemonade",
              "es": "Limonada",
              "zh-CN": "柠檬水",
              "vi": "Nước chanh",
              "tl": "Lemonade"
            },
            "description": {
              "en": "House-made classic refreshing lemonade.",
              "es": "Limonada clásica refrescante hecha en casa.",
              "zh-CN": "自制经典清爽柠檬水。",
              "vi": "Nước chanh tươi mát cổ điển nhà làm.",
              "tl": "Gawang-bahay na klasikong nakakapreskong lemonade."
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
            "id": "bottled-water-4",
            "name": {
              "en": "Bottled Water",
              "es": "Agua Embotellada",
              "zh-CN": "瓶装水",
              "vi": "Nước suối đóng chai",
              "tl": "Bottled Water"
            },
            "description": {
              "en": "Purified bottled spring water.",
              "es": "Agua de manantial embotellada purificada.",
              "zh-CN": "纯净瓶装泉水。",
              "vi": "Nước suối đóng chai tinh khiết.",
              "tl": "Purified bottled spring water."
            },
            "price": 2.5,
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
    "id": "the-original-ninfa-s-on-navigation-houston",
    "name": "The Original Ninfa's on Navigation",
    "city": "Houston",
    "state": "TX",
    "neighborhood": "EaDo",
    "zip": "77003",
    "address": "2704 Navigation Blvd",
    "phone": "(713) 228-1175",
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
    "sourceUrl": "https://www.ninfas.com/",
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
            "id": "guacamole-1",
            "name": {
              "en": "Guacamole",
              "es": "Guacamole",
              "zh-CN": "鳄梨酱",
              "vi": "Bơ nghiền Guacamole",
              "tl": "Guacamole"
            },
            "description": {
              "en": "Fresh avocados, tomatoes, onions, cilantro, and fresh lime juice.",
              "es": "Aguacates frescos, tomates, cebollas, cilantro y jugo de limón fresco.",
              "zh-CN": "新鲜鳄梨、西红柿、洋葱、香菜和新鲜青柠汁。",
              "vi": "Bơ tươi, cà chua, hành tây, rau mùi và nước cốt chanh tươi.",
              "tl": "Sariwang abokado, kamatis, sibuyas, cilantro, at sariwang katas ng dayap."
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
            "id": "queso-con-todo-2",
            "name": {
              "en": "Queso Con Todo",
              "es": "Queso Con Todo",
              "zh-CN": "综合干酪酱",
              "vi": "Phô mai tan chảy đặc biệt",
              "tl": "Queso Con Todo"
            },
            "description": {
              "en": "Chile con queso with picadillo meat, guacamole, and sour cream.",
              "es": "Chile con queso con carne picadillo, guacamole y crema agria.",
              "zh-CN": "辣椒干酪配肉末、鳄梨酱和酸奶油。",
              "vi": "Ớt trộn phô mai kèm thịt băm, bơ nghiền và kem chua.",
              "tl": "Chile con queso na may picadillo na karne, guacamole, at sour cream."
            },
            "price": 15,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "nacho-papa-3",
            "name": {
              "en": "Nacho Papa",
              "es": "Nacho Papa",
              "zh-CN": "烤土豆片纳趣",
              "vi": "Khoai tây chiên Nacho",
              "tl": "Nacho Papa"
            },
            "description": {
              "en": "Potato skins filled with refried beans, cheese, and your choice of beef or chicken fajita.",
              "es": "Pieles de papa rellenas de frijoles refritos, queso y carne o pollo fajita a elegir.",
              "zh-CN": "土豆皮填入炸豆泥、干酪以及您选择的牛肉或鸡肉法士达。",
              "vi": "Vỏ khoai tây nhồi đậu chiên nghiền, phô mai và thịt bò hoặc gà fajita tùy chọn.",
              "tl": "Balat ng patatas na puno ng pinamaling beans, keso, at iyong pinili ng baka o manok na fajita."
            },
            "price": 16,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "botana-for-two-4",
            "name": {
              "en": "Botana For Two",
              "es": "Botana Para Dos",
              "zh-CN": "双人开胃拼盘",
              "vi": "Đĩa khai vị cho hai người",
              "tl": "Botana Para sa Dalawa"
            },
            "description": {
              "en": "A sampling of beef and chicken fajita quesadillas, flautas, and stuffed jalapeños.",
              "es": "Una muestra de quesadillas de fajita de res y pollo, flautas y jalapeños rellenos.",
              "zh-CN": "牛肉和鸡肉法士达quesadilla馅饼、卷炸玉米饼以及酿墨西哥辣椒的拼盘。",
              "vi": "Bánh quesadilla thịt bò và gà fajita, bánh cuộn chiên giòn và ớt jalapeño nhồi.",
              "tl": "Isang pagpipilian ng beef at chicken fajita quesadillas, flautas, at stuffed jalapeños."
            },
            "price": 22,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          }
        ]
      },
      {
        "id": "fajitas-2",
        "name": {
          "en": "Fajitas",
          "es": "Fajitas",
          "zh-CN": "法士达烤肉",
          "vi": "Fajitas",
          "tl": "Fajitas"
        },
        "items": [
          {
            "id": "ninfa-s-fajitas-for-1-1",
            "name": {
              "en": "Ninfa's Fajitas for 1",
              "es": "Fajitas de Ninfa's para 1",
              "zh-CN": "尼法单人法士达",
              "vi": "Fajitas Ninfa cho 1 người",
              "tl": "Ninfa's Fajitas para sa 1"
            },
            "description": {
              "en": "Grilled skirt steak cooked over mesquite wood, served with rice, beans, and handmade tortillas.",
              "es": "Arrachera a la parrilla cocinada sobre leña de mezquite, servida con arroz, frijoles y tortillas hechas a mano.",
              "zh-CN": "采用豆科灌木木炭烤制的裙边牛排，配以米饭、豆子和手工玉米饼。",
              "vi": "Thịt bò nướng trên củi mesquite, ăn kèm cơm, đậu và bánh tráng ngô làm thủ công.",
              "tl": "Inihaw na skirt steak na niluto sa kahoy na mesquite, inihain na may kanin, beans, at gawang-kamay na tortillas."
            },
            "price": 28,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "ninfa-s-fajitas-for-2-2",
            "name": {
              "en": "Ninfa's Fajitas for 2",
              "es": "Fajitas de Ninfa's para 2",
              "zh-CN": "尼法双人法士达",
              "vi": "Fajitas Ninfa cho 2 người",
              "tl": "Ninfa's Fajitas para sa 2"
            },
            "description": {
              "en": "Our legendary mesquite-grilled skirt steak for two, complete with all the traditional trimmings.",
              "es": "Nuestra legendaria arrachera a la parrilla de mezquite para dos, completa con todos los acompañamientos tradicionales.",
              "zh-CN": "我们传奇的豆科灌木木炭双人裙边牛排，配有所有传统配菜。",
              "vi": "Thịt bò nướng củi mesquite huyền thoại dành cho hai người, kèm theo đầy đủ các món ăn kèm truyền truyền thống.",
              "tl": "Ang aming maalamat na mesquite-grilled skirt steak para sa dalawa, kumpleto sa lahat ng tradisyunal na palamuti."
            },
            "price": 54,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "chicken-fajitas-for-1-3",
            "name": {
              "en": "Chicken Fajitas for 1",
              "es": "Fajitas de Pollo para 1",
              "zh-CN": "单人鸡肉法士达",
              "vi": "Fajitas Gà cho 1 người",
              "tl": "Chicken Fajitas para sa 1"
            },
            "description": {
              "en": "Mesquite-grilled chicken breast fajitas served with rice, beans, guacamole, and pico de gallo.",
              "es": "Fajitas de pechuga de pollo a la parrilla de mezquite servidas con arroz, frijoles, guacamole y pico de gallo.",
              "zh-CN": "豆科灌木木炭烤鸡胸肉法士达，配米饭、豆子、鳄梨酱和番茄莎莎酱。",
              "vi": "Ức gà nướng củi mesquite ăn kèm cơm, đậu, bơ nghiền và sốt pico de gallo.",
              "tl": "Inihaw na manok sa mesquite na fajitas na inihain na may kanin, beans, guacamole, at pico de gallo."
            },
            "price": 24,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "trio-fajitas-4",
            "name": {
              "en": "Trio Fajitas",
              "es": "Fajitas Trío",
              "zh-CN": "三拼法士达",
              "vi": "Fajitas Hợp Thể Ba Món",
              "tl": "Trio Fajitas"
            },
            "description": {
              "en": "A combination of beef fajitas, chicken fajitas, and bacon-wrapped shrimp.",
              "es": "Una combinación de fajitas de res, fajitas de pollo y camarones envueltos en tocino.",
              "zh-CN": "牛肉法士达、鸡肉法士达和培根裹虾的组合。",
              "vi": "Sự kết hợp giữa fajitas bò, fajitas gà và tôm quấn thịt xông khói.",
              "tl": "Isang kombinasyon ng beef fajitas, chicken fajitas, at bacon-wrapped shrimp."
            },
            "price": 34,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          }
        ]
      },
      {
        "id": "tacos-enchiladas-3",
        "name": {
          "en": "Tacos & Enchiladas",
          "es": "Tacos y Enchiladas",
          "zh-CN": "墨西哥卷饼与恩吉罗达",
          "vi": "Tacos và Enchiladas",
          "tl": "Tacos at Enchiladas"
        },
        "items": [
          {
            "id": "tacos-al-carbon-1",
            "name": {
              "en": "Tacos al Carbon",
              "es": "Tacos al Carbón",
              "zh-CN": "炭烤肉卷饼",
              "vi": "Tacos al Carbon",
              "tl": "Tacos al Carbon"
            },
            "description": {
              "en": "Three flour tortillas filled with grilled beef or chicken fajita, served with guacamole and pico de gallo.",
              "es": "Tres tortillas de harina rellenas de fajita de res o pollo a la parrilla, servidas con guacamole y pico de gallo.",
              "zh-CN": "三个面粉饼卷入炭烤牛肉或鸡肉法士达，配鳄梨酱和番茄莎莎酱。",
              "vi": "Ba chiếc bánh tortilla bột mì nhân thịt bò hoặc gà fajita nướng, ăn kèm bơ nghiền và sốt pico de gallo.",
              "tl": "Tatlong flour tortillas na puno ng inihaw na baka o manok na fajita, inihain na may guacamole at pico de gallo."
            },
            "price": 22,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "enchiladas-de-cheese-2",
            "name": {
              "en": "Enchiladas de Cheese",
              "es": "Enchiladas de Queso",
              "zh-CN": "干酪恩吉罗达",
              "vi": "Enchiladas Phô mai",
              "tl": "Enchiladas na Keso"
            },
            "description": {
              "en": "Three cheddar cheese enchiladas topped with chili gravy and melted cheese.",
              "es": "Tres enchiladas de queso cheddar cubiertas con salsa de chile y queso fundido.",
              "zh-CN": "三个切达干酪恩吉罗达，覆以辣椒肉汁和融化干酪。",
              "vi": "Ba bánh enchiladas phô mai cheddar phủ sốt ớt đậm đà và phô mai tan chảy.",
              "tl": "Tatlong cheddar cheese enchiladas na nilagyan ng chili gravy at tinunaw na keso."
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
            "id": "enchiladas-al-carbon-3",
            "name": {
              "en": "Enchiladas al Carbon",
              "es": "Enchiladas al Carbón",
              "zh-CN": "炭烤肉恩吉罗达",
              "vi": "Enchiladas al Carbon",
              "tl": "Enchiladas al Carbon"
            },
            "description": {
              "en": "Two beef or chicken fajita enchiladas covered in chile con queso.",
              "es": "Dos enchiladas de fajita de res o pollo cubiertas con chile con queso.",
              "zh-CN": "两个牛肉或鸡肉法士达恩吉罗达，淋上辣椒干酪酱。",
              "vi": "Hai bánh enchiladas fajita thịt bò hoặc gà phủ sốt ớt phô mai.",
              "tl": "Dalawang beef o chicken fajita enchiladas na natatakpan ng chile con queso."
            },
            "price": 19,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "tacos-telenovela-4",
            "name": {
              "en": "Tacos Telenovela",
              "es": "Tacos Telenovela",
              "zh-CN": "肥皂剧脆皮卷饼",
              "vi": "Tacos Telenovela",
              "tl": "Tacos Telenovela"
            },
            "description": {
              "en": "Crispy corn tortillas filled with picadillo beef, lettuce, tomatoes, and cheese.",
              "es": "Tortillas de maíz crujientes rellenas de carne picadillo, lechuga, tomates y queso.",
              "zh-CN": "脆皮玉米饼填入肉末牛肉、生菜、西红柿和干酪。",
              "vi": "Bánh tortilla ngô giòn nhồi thịt bò băm, xà lách, cà chua và phô mai.",
              "tl": "Malutong na corn tortillas na puno ng picadillo beef, lettuce, kamatis, at keso."
            },
            "price": 15,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          }
        ]
      },
      {
        "id": "specialties-4",
        "name": {
          "en": "Specialties",
          "es": "Especialidades",
          "zh-CN": "特色菜",
          "vi": "Món đặc sản",
          "tl": "Mga Espesyalidad"
        },
        "items": [
          {
            "id": "carnitas-de-puerco-1",
            "name": {
              "en": "Carnitas de Puerco",
              "es": "Carnitas de Puerco",
              "zh-CN": "墨西哥烤猪肉",
              "vi": "Thịt heo quay phong cách Mexico",
              "tl": "Carnitas ng Baboy"
            },
            "description": {
              "en": "Slow-roasted pork carnitas served with guacamole, pico de gallo, jalapenos, and warm tortillas.",
              "es": "Carnitas de puerco cocinadas a fuego lento servidas con guacamole, pico de gallo, jalapeños y tortillas calientes.",
              "zh-CN": "慢烤猪肉，配鳄梨酱、番茄莎莎酱、墨西哥辣椒和温热玉米饼。",
              "vi": "Thịt heo quay chậm ăn kèm bơ nghiền, sốt pico de gallo, ớt jalapeño và bánh tortilla ấm.",
              "tl": "Mabagal na inihaw na baboy carnitas na inihain na may guacamole, pico de gallo, jalapenos, at mainit na tortillas."
            },
            "price": 23,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "camarones-a-la-diabla-2",
            "name": {
              "en": "Camarones a la Diabla",
              "es": "Camarones a la Diabla",
              "zh-CN": "魔鬼辣大虾",
              "vi": "Tôm sốt cay a la Diabla",
              "tl": "Camarones a la Diabla"
            },
            "description": {
              "en": "Jumbo shrimp sautéed in a spicy red diablo sauce, served with Mexican rice and refried beans.",
              "es": "Camarones jumbo salteados en una salsa roja diablo picante, servidos con arroz mexicano y frijoles refritos.",
              "zh-CN": "大虾用香辣红色魔鬼酱炒制，配墨西哥米饭和炸豆泥。",
              "vi": "Tôm lớn xào với sốt đỏ diablo cay, ăn kèm cơm Mexico và đậu chiên nghiền.",
              "tl": "Jumbo shrimp na iginigisang sa maanghang na pulang diablo sauce, inihain na may Mexican rice at refried beans."
            },
            "price": 26,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "pollo-asado-3",
            "name": {
              "en": "Pollo Asado",
              "es": "Pollo Asado",
              "zh-CN": "烤鸡肉",
              "vi": "Gà nướng Pollo Asado",
              "tl": "Pollo Asado"
            },
            "description": {
              "en": "Grilled chicken breast topped with Monterey Jack cheese, poblano peppers, and mushrooms.",
              "es": "Pechuga de pollo a la parrilla cubierta con queso Monterey Jack, chiles poblanos y champiñones.",
              "zh-CN": "烤鸡胸肉上铺有蒙特利杰克干酪、波布拉诺辣椒和蘑菇。",
              "vi": "Ức gà nướng phủ phô mai Monterey Jack, ớt poblano và nấm.",
              "tl": "Inihaw na dibdib ng manok na nilagyan ng Monterey Jack cheese, poblano peppers, at kabute."
            },
            "price": 22,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "carne-asada-tampique-a-4",
            "name": {
              "en": "Carne Asada Tampiqueña",
              "es": "Carne Asada Tampiqueña",
              "zh-CN": "坦皮科风味烤牛排",
              "vi": "Bò nướng phong cách Tampico",
              "tl": "Carne Asada Tampiqueña"
            },
            "description": {
              "en": "Skirt steak served with a cheese enchilada, guacamole, rice, and beans.",
              "es": "Arrachera servida con una enchilada de queso, guacamole, arroz y frijoles.",
              "zh-CN": "裙边牛排配干酪恩吉罗达、鳄梨酱、米饭和豆子。",
              "vi": "Thịt bò nướng ăn kèm bánh enchilada phô mai, bơ nghiền, cơm và đậu.",
              "tl": "Skirt steak na inihain na may cheese enchilada, guacamole, kanin, at beans."
            },
            "price": 31,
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
            "id": "sopapillas-1",
            "name": {
              "en": "Sopapillas",
              "es": "Sopapillas",
              "zh-CN": "炸面团饼",
              "vi": "Bánh chiên phồng Sopapillas",
              "tl": "Sopapillas"
            },
            "description": {
              "en": "Light, fluffy pastries dusted with cinnamon sugar and served with honey.",
              "es": "Pastelitos ligeros y esponjosos espolvoreados con azúcar y canela, servidos con miel.",
              "zh-CN": "轻盈松软的酥饼，撒上肉桂糖并配以蜂蜜。",
              "vi": "Bánh ngọt nhẹ, xốp rắc đường quế và ăn kèm mật ong.",
              "tl": "Magaan, malambot na pastry na may pulbos na cinnamon sugar at inihain na may pulot."
            },
            "price": 8,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "flan-2",
            "name": {
              "en": "Flan",
              "es": "Flan",
              "zh-CN": "焦糖吉士布丁",
              "vi": "Bánh flan caramel",
              "tl": "Flan"
            },
            "description": {
              "en": "Traditional Mexican vanilla custard with a rich caramel sauce.",
              "es": "Crema volteada de vainilla tradicional mexicana con una rica salsa de caramelo.",
              "zh-CN": "传统墨西哥香草蛋奶冻配香浓焦糖酱。",
              "vi": "Bánh flan vani truyền thống của Mexico với sốt caramel đậm đà.",
              "tl": "Tradisyunal na Mexican vanilla custard na may masaganang caramel sauce."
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
            "id": "tres-leches-cake-3",
            "name": {
              "en": "Tres Leches Cake",
              "es": "Pastel Tres Leches",
              "zh-CN": "三奶蛋糕",
              "vi": "Bánh Tres Leches",
              "tl": "Tres Leches Cake"
            },
            "description": {
              "en": "Sponge cake soaked in three sweet milks, topped with whipped cream and fresh strawberries.",
              "es": "Bizcocho empapado en tres leches dulces, cubierto con crema batida y fresas frescas.",
              "zh-CN": "浸泡在三种甜奶中的海绵蛋糕，顶层配有鲜奶油和新鲜草莓。",
              "vi": "Bánh bông lan ngâm trong ba loại sữa ngọt, phủ kem tươi và dâu tây tươi.",
              "tl": "Sponge cake na ibinabad sa tatlong matamis na gatas, nilagyan ng whipped cream at sariwang strawberry."
            },
            "price": 10,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "churros-4",
            "name": {
              "en": "Churros",
              "es": "Churros",
              "zh-CN": "西班牙油条",
              "vi": "Bánh quẩy Tây Ban Nha Churros",
              "tl": "Churros"
            },
            "description": {
              "en": "Crispy fried dough sticks rolled in cinnamon sugar, served with warm chocolate dipping sauce.",
              "es": "Bastones de masa frita crujientes envueltos en azúcar con canela, servidos con salsa de chocolate caliente.",
              "zh-CN": "酥脆的炸面团条，裹上肉桂糖，配温热巧克力蘸酱。",
              "vi": "Thanh bột chiên giòn lăn qua đường quế, ăn kèm sốt sô cô la ấm.",
              "tl": "Malutong na pritong dough stick na pinahiran ng cinnamon sugar, inihain na may mainit na chocolate dipping sauce."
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
    "id": "navigation-boulevard-coffee-houston",
    "name": "Navigation Boulevard Coffee",
    "city": "Houston",
    "state": "TX",
    "neighborhood": "EaDo",
    "zip": "77003",
    "address": "2520 Navigation Blvd",
    "phone": "(713) 224-8484",
    "openingHours": {
      "mon": {
        "open": "07:00",
        "close": "15:00"
      },
      "tue": {
        "open": "07:00",
        "close": "15:00"
      },
      "wed": {
        "open": "07:00",
        "close": "15:00"
      },
      "thu": {
        "open": "07:00",
        "close": "15:00"
      },
      "fri": {
        "open": "07:00",
        "close": "15:00"
      },
      "sat": {
        "open": "08:00",
        "close": "16:00"
      },
      "sun": {
        "open": "08:00",
        "close": "16:00"
      }
    },
    "lastVerified": "2027-01-01",
    "sourceUrl": "https://www.navigationblvdcoffee.com",
    "isPlaceholder": false,
    "categories": [
      {
        "id": "coffee-espresso-1",
        "name": {
          "en": "Coffee & Espresso",
          "es": "Café y Espresso",
          "zh-CN": "咖啡与浓缩咖啡",
          "vi": "Cà phê & Espresso",
          "tl": "Kape at Espresso"
        },
        "items": [
          {
            "id": "drip-coffee-1",
            "name": {
              "en": "Drip Coffee",
              "es": "Café de Goteo",
              "zh-CN": "滴滤咖啡",
              "vi": "Cà phê phễu",
              "tl": "Drip Coffee"
            },
            "description": {
              "en": "Freshly brewed house blend drip coffee.",
              "es": "Café de la casa recién hecho.",
              "zh-CN": "新鲜冲泡的招牌拼配滴滤咖啡。",
              "vi": "Cà phê pha phin pha mới của quán.",
              "tl": "Sariwang brewed na house blend drip coffee."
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
            "id": "cappuccino-2",
            "name": {
              "en": "Cappuccino",
              "es": "Capuchino",
              "zh-CN": "卡布奇诺",
              "vi": "Cappuccino",
              "tl": "Cappuccino"
            },
            "description": {
              "en": "Equal parts espresso, steamed milk, and rich foam.",
              "es": "Partes iguales de espresso, leche vaporizada y espuma rica.",
              "zh-CN": "等份的浓缩咖啡、蒸奶和绵密奶泡。",
              "vi": "Tỷ lệ bằng nhau giữa espresso, sữa hấp và bọt sữa đậm đà.",
              "tl": "Magkatumbas na bahagi ng espresso, steamed milk, at rich foam."
            },
            "price": 4.5,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "caffe-latte-3",
            "name": {
              "en": "Caffe Latte",
              "es": "Café Latte",
              "zh-CN": "拿铁咖啡",
              "vi": "Cà phê sữa Latte",
              "tl": "Caffe Latte"
            },
            "description": {
              "en": "Espresso with microfoam and steamed milk.",
              "es": "Espresso con microespuma y leche vaporizada.",
              "zh-CN": "浓缩咖啡配绵密奶泡与蒸奶。",
              "vi": "Espresso với lớp bọt mịn và sữa hấp.",
              "tl": "Espresso na may microfoam at steamed milk."
            },
            "price": 5,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "americano-4",
            "name": {
              "en": "Americano",
              "es": "Americano",
              "zh-CN": "美式咖啡",
              "vi": "Cà phê Americano",
              "tl": "Americano"
            },
            "description": {
              "en": "Espresso diluted with hot water.",
              "es": "Espresso diluido con agua caliente.",
              "zh-CN": "浓缩咖啡加热水。",
              "vi": "Espresso pha loãng với nước nóng.",
              "tl": "Espresso na hinaluan ng mainit na tubig."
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
            "id": "mocha-5",
            "name": {
              "en": "Mocha",
              "es": "Moca",
              "zh-CN": "摩卡咖啡",
              "vi": "Cà phê Mocha",
              "tl": "Mocha"
            },
            "description": {
              "en": "Espresso, chocolate syrup, and steamed milk with whipped cream.",
              "es": "Espresso, jarabe de chocolate y leche vaporizada con crema batida.",
              "zh-CN": "浓缩咖啡、巧克力糖浆、蒸奶配鲜奶油。",
              "vi": "Espresso, sốt chocolate và sữa hấp với kem tươi.",
              "tl": "Espresso, chocolate syrup, at steamed milk na may whipped cream."
            },
            "price": 5.5,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "cortado-6",
            "name": {
              "en": "Cortado",
              "es": "Cortado",
              "zh-CN": "科塔多咖啡",
              "vi": "Cortado",
              "tl": "Cortado"
            },
            "description": {
              "en": "Equal parts espresso and warm milk to reduce acidity.",
              "es": "Partes iguales de espresso y leche tibia para reducir la acidez.",
              "zh-CN": "等份的浓缩咖啡和温奶，以减少酸度。",
              "vi": "Tỷ lệ bằng nhau giữa espresso và sữa ấm để giảm độ chua.",
              "tl": "Magkatumbas na bahagi ng espresso at maligamgam na gatas upang mabawasan ang asim."
            },
            "price": 4.25,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "espresso-7",
            "name": {
              "en": "Espresso",
              "es": "Espresso",
              "zh-CN": "浓缩咖啡",
              "vi": "Espresso",
              "tl": "Espresso"
            },
            "description": {
              "en": "A bold and rich double shot of espresso.",
              "es": "Un trago doble de espresso fuerte y rico.",
              "zh-CN": "浓郁醇厚的双份浓缩咖啡。",
              "vi": "Một shot đôi espresso đậm đà và thơm ngon.",
              "tl": "Isang matapang at masaganang double shot ng espresso."
            },
            "price": 3,
            "dietaryTags": [
              "vegan",
              "vegetarian",
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "cold-brew-8",
            "name": {
              "en": "Cold Brew",
              "es": "Café Cold Brew",
              "zh-CN": "冷萃咖啡",
              "vi": "Cà phê ủ lạnh",
              "tl": "Cold Brew"
            },
            "description": {
              "en": "Slow-steeped smooth cold brew coffee.",
              "es": "Café cold brew infusionado lentamente.",
              "zh-CN": "慢速萃取的顺滑冷萃咖啡。",
              "vi": "Cà phê ủ lạnh mượt mà được ngâm từ từ.",
              "tl": "Mabagal na ibinabad na malambot na cold brew coffee."
            },
            "price": 4.75,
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
        "id": "teas-specialty-drinks-2",
        "name": {
          "en": "Teas & Specialty Drinks",
          "es": "Tés y Bebidas Especiales",
          "zh-CN": "茶与特色饮品",
          "vi": "Trà & Đồ uống đặc biệt",
          "tl": "Mga Tsaa at Espesyal na Inumin"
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
              "en": "Ceremonial grade green tea matcha with steamed milk.",
              "es": "Matcha de té verde de grado ceremonial con leche vaporizada.",
              "zh-CN": "仪式级绿茶抹茶配蒸奶。",
              "vi": "Matcha trà xanh loại ngon với sữa hấp.",
              "tl": "Ceremonial grade green tea matcha na may steamed milk."
            },
            "price": 5.25,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "chai-latte-2",
            "name": {
              "en": "Chai Latte",
              "es": "Chai Latte",
              "zh-CN": "印度奶茶拿铁",
              "vi": "Chai Latte",
              "tl": "Chai Latte"
            },
            "description": {
              "en": "Spiced black tea concentrate blended with steamed milk.",
              "es": "Concentrado de té negro especiado mezclado con leche vaporizada.",
              "zh-CN": "香料红茶浓缩液混合蒸奶。",
              "vi": "Trà đen tẩm gia vị cô đặc pha với sữa hấp.",
              "tl": "Spiced black tea concentrate na hinaluan ng steamed milk."
            },
            "price": 5,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "hot-chocolate-3",
            "name": {
              "en": "Hot Chocolate",
              "es": "Chocolate Caliente",
              "zh-CN": "热巧克力",
              "vi": "Socola nóng",
              "tl": "Hot Chocolate"
            },
            "description": {
              "en": "Rich steamed milk with premium chocolate syrup.",
              "es": "Leche vaporizada rica con jarabe de chocolate premium.",
              "zh-CN": "香浓蒸奶配优质巧克力糖浆。",
              "vi": "Sữa hấp đậm đà với sốt chocolate cao cấp.",
              "tl": "Mayaman na steamed milk na may premium chocolate syrup."
            },
            "price": 4.5,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "loose-leaf-hot-tea-4",
            "name": {
              "en": "Loose Leaf Hot Tea",
              "es": "Té Caliente en Hojas",
              "zh-CN": "散叶热茶",
              "vi": "Trà nóng lá rời",
              "tl": "Loose Leaf Hot Tea"
            },
            "description": {
              "en": "Selection of organic black, green, or herbal teas.",
              "es": "Selección de tés orgánicos negros, verdes o herbales.",
              "zh-CN": "精选有机红茶、绿茶或草本茶。",
              "vi": "Lựa chọn các loại trà đen, trà xanh hoặc trà thảo mộc hữu cơ.",
              "tl": "Pagpipilian ng organic black, green, o herbal teas."
            },
            "price": 3.5,
            "dietaryTags": [
              "vegan",
              "vegetarian",
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "golden-milk-latte-5",
            "name": {
              "en": "Golden Milk Latte",
              "es": "Latte de Leche Dorada",
              "zh-CN": "黄金牛奶拿铁",
              "vi": "Sữa nghệ vàng Latte",
              "tl": "Golden Milk Latte"
            },
            "description": {
              "en": "Turmeric, ginger, cinnamon, and honey with steamed milk.",
              "es": "Cúrcuma, jengibre, canela y miel con leche vaporizada.",
              "zh-CN": "姜黄、生姜、肉桂和蜂蜜配蒸奶。",
              "vi": "Nghệ, gừng, quế và mật ong với sữa hấp.",
              "tl": "Turmeric, luya, cinnamon, at pulot na may steamed milk."
            },
            "price": 5.25,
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
        "id": "bakery-pastries-3",
        "name": {
          "en": "Bakery & Pastries",
          "es": "Panadería y Repostería",
          "zh-CN": "面包与糕点",
          "vi": "Bánh mỳ & Bánh ngọt",
          "tl": "Mga Tinapay at Pastries"
        },
        "items": [
          {
            "id": "butter-croissant-1",
            "name": {
              "en": "Butter Croissant",
              "es": "Cruasán de Mantequilla",
              "zh-CN": "黄油牛角面包",
              "vi": "Bánh sừng bò bơ",
              "tl": "Butter Croissant"
            },
            "description": {
              "en": "Flaky, buttery, freshly baked French-style croissant.",
              "es": "Cruasán de estilo francés hojaldrado, mantecoso y recién horneado.",
              "zh-CN": "层层酥脆、充满黄油香气的新鲜出炉法式牛角面包。",
              "vi": "Bánh sừng bò phong cách Pháp xốp, thơm bơ, mới nướng.",
              "tl": "Malutong at masustansyang butter croissant na bagong lutong."
            },
            "price": 3.75,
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
              "vi": "Bánh sừng bò nhân socola",
              "tl": "Chocolate Croissant"
            },
            "description": {
              "en": "Buttery croissant filled with rich dark chocolate.",
              "es": "Cruasán de mantequilla relleno de chocolate amargo rico.",
              "zh-CN": "黄油牛角面包内填浓郁黑巧克力。",
              "vi": "Bánh sừng bò bơ nhân socola đen đậm đà.",
              "tl": "Butter croissant na pinalamanan ng rich dark chocolate."
            },
            "price": 4.25,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "blueberry-muffin-3",
            "name": {
              "en": "Blueberry Muffin",
              "es": "Muffin de Arándanos",
              "zh-CN": "蓝莓玛芬蛋糕",
              "vi": "Bánh muffin việt quất",
              "tl": "Blueberry Muffin"
            },
            "description": {
              "en": "Moist muffin packed with fresh blueberries and a crumb topping.",
              "es": "Muffin húmedo repleto de arándanos frescos y cubierta crujiente.",
              "zh-CN": "湿润的玛芬蛋糕，含有丰富的新鲜蓝莓和酥粒顶层。",
              "vi": "Bánh muffin mềm ẩm chứa đầy việt quất tươi và lớp phủ giòn.",
              "tl": "Malambot na muffin na puno ng sariwang blueberries at crumb topping."
            },
            "price": 3.5,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "avocado-toast-4",
            "name": {
              "en": "Avocado Toast",
              "es": "Tostada de Aguacate",
              "zh-CN": "牛油果吐司",
              "vi": "Bánh mì nướng bơ",
              "tl": "Avocado Toast"
            },
            "description": {
              "en": "Smashed avocado, cherry tomatoes, and microgreens on sourdough.",
              "es": "Aguacate machacado, tomates cherry y microgreens en pan masa madre.",
              "zh-CN": "酸种面包上铺上压碎的牛油果、圣女果和微型蔬菜。",
              "vi": "Bơ nghiền, cà chua bi và rau mầm trên bánh mì chua sourdough.",
              "tl": "Dinurog na abokado, cherry tomatoes, at microgreens sa sourdough bread."
            },
            "price": 8.5,
            "dietaryTags": [
              "vegan",
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "breakfast-tacos-5",
            "name": {
              "en": "Breakfast Tacos",
              "es": "Tacos de Desayuno",
              "zh-CN": "早餐塔可",
              "vi": "Tacos ăn sáng",
              "tl": "Breakfast Tacos"
            },
            "description": {
              "en": "Two flour tortillas with scrambled eggs, cheese, and salsa.",
              "es": "Dos tortillas de harina con huevos revueltos, queso y salsa.",
              "zh-CN": "两张面粉饼卷炒蛋、奶酪和莎莎酱。",
              "vi": "Hai bánh tortilla bột mì với trứng bác, phô mai và sốt salsa.",
              "tl": "Dalawang flour tortillas na may scrambled eggs, keso, at salsa."
            },
            "price": 6.5,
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
              "vi": "Bánh cuộn quế",
              "tl": "Cinnamon Roll"
            },
            "description": {
              "en": "Warm pastry swirled with cinnamon and topped with cream cheese icing.",
              "es": "Pastel caliente enrollado con canela y cubierto con glaseado de queso crema.",
              "zh-CN": "温热的面点卷入肉桂，顶部覆有奶油奶酪糖霜。",
              "vi": "Bánh ngọt ấm cuộn quế và phủ kem phô mai.",
              "tl": "Mainit na pastry na may cinnamon at tinabunan ng cream cheese icing."
            },
            "price": 4.75,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "almond-scone-7",
            "name": {
              "en": "Almond Scone",
              "es": "Scone de Almendra",
              "zh-CN": "杏仁司康饼",
              "vi": "Bánh scone hạnh nhân",
              "tl": "Almond Scone"
            },
            "description": {
              "en": "Flaky scone baked with sliced almonds and a sweet glaze.",
              "es": "Scone hojaldrado horneado con almendras laminadas y un glaseado dulce.",
              "zh-CN": "烤制时加入切片杏仁和甜糖霜的酥脆司康。",
              "vi": "Bánh scone xốp nướng với hạnh nhân lát và lớp men ngọt.",
              "tl": "Malutong na scone na niluto na may sliced almonds at matamis na glaze."
            },
            "price": 4,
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
    "id": "villa-arcos-houston",
    "name": "Villa Arcos",
    "city": "Houston",
    "state": "TX",
    "neighborhood": "EaDo",
    "zip": "77003",
    "address": "3000 Navigation Blvd",
    "phone": "(713) 228-5777",
    "openingHours": {
      "mon": {
        "open": "06:00",
        "close": "14:00"
      },
      "tue": {
        "open": "06:00",
        "close": "14:00"
      },
      "wed": {
        "open": "06:00",
        "close": "14:00"
      },
      "thu": {
        "open": "06:00",
        "close": "14:00"
      },
      "fri": {
        "open": "06:00",
        "close": "14:00"
      },
      "sat": {
        "open": "06:00",
        "close": "14:00"
      },
      "sun": {
        "open": "06:00",
        "close": "14:00"
      }
    },
    "lastVerified": "2027-01-01",
    "sourceUrl": "https://www.facebook.com/VillaArcosHouston/",
    "isPlaceholder": false,
    "categories": [
      {
        "id": "tacos-1",
        "name": {
          "en": "Tacos",
          "es": "Tacos",
          "zh-CN": "塔可",
          "vi": "Bánh Tacos",
          "tl": "Tacos"
        },
        "items": [
          {
            "id": "super-taco-1",
            "name": {
              "en": "Super Taco",
              "es": "Súper Taco",
              "zh-CN": "超级塔可",
              "vi": "Super Taco",
              "tl": "Super Taco"
            },
            "description": {
              "en": "Famous handmade flour tortilla filled with beans, cheese, potatoes, eggs, and bacon or meat of choice.",
              "es": "Famosa tortilla de harina hecha a mano rellena de frijoles, queso, papas, huevos y tocino o carne a elegir.",
              "zh-CN": "著名的手工面粉玉米饼，里面填满豆子、奶酪、土豆、鸡蛋以及培根或自选肉类。",
              "vi": "Bánh ngô bột mì thủ công nổi tiếng nhân đậu, phô mai, khoai tây, trứng và thịt xông khói hoặc thịt tự chọn.",
              "tl": "Sikat na handmade flour tortilla na puno ng beans, keso, patatas, itlog, at bacon o karne na pinili."
            },
            "price": 5.5,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "bean-and-cheese-taco-2",
            "name": {
              "en": "Bean and Cheese Taco",
              "es": "Taco de Frijol y Queso",
              "zh-CN": "豆子奶酪塔可",
              "vi": "Taco Đậu và Phô Mai",
              "tl": "Taco na May Beans at Keso"
            },
            "description": {
              "en": "Refried beans and melted cheese in a handmade tortilla.",
              "es": "Frijoles refritos y queso derretido en una tortilla hecha a mano.",
              "zh-CN": "手工玉米饼里的炸豆泥和融化的奶酪。",
              "vi": "Đậu chiên nhừ và phô mai tan chảy trong bánh ngô thủ công.",
              "tl": "Pinritong beans at natunaw na keso sa handmade tortilla."
            },
            "price": 2.5,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "potato-and-egg-taco-3",
            "name": {
              "en": "Potato and Egg Taco",
              "es": "Taco de Papa con Huevo",
              "zh-CN": "土豆鸡蛋塔可",
              "vi": "Taco Khoai Tây Trứng",
              "tl": "Taco na May Patatas at Itlog"
            },
            "description": {
              "en": "Freshly cooked potatoes and scrambled eggs in a warm tortilla.",
              "es": "Papas recién cocidas y huevos revueltos en una tortilla tibia.",
              "zh-CN": "温热玉米饼里的新鲜土豆和炒鸡蛋。",
              "vi": "Khoai tây tươi nấu chín và trứng bác trong bánh ngô ấm.",
              "tl": "Sariwang lutong patatas at scrambled eggs sa maligamgam na tortilla."
            },
            "price": 3,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "bacon-and-egg-taco-4",
            "name": {
              "en": "Bacon and Egg Taco",
              "es": "Taco de Tocino con Huevo",
              "zh-CN": "培根鸡蛋塔可",
              "vi": "Taco Thịt Xông Khói Trứng",
              "tl": "Taco na May Bacon at Itlog"
            },
            "description": {
              "en": "Crispy bacon and scrambled eggs wrapped in a fresh tortilla.",
              "es": "Tocino crujiente y huevos revueltos envueltos en una tortilla fresca.",
              "zh-CN": "新鲜玉米饼里包裹着脆皮培根和炒鸡蛋。",
              "vi": "Thịt xông khói giòn và trứng bác bọc trong bánh ngô tươi.",
              "tl": "Malutong na bacon at scrambled eggs na nakabalot sa sariwang tortilla."
            },
            "price": 3.25,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "chorizo-and-egg-taco-5",
            "name": {
              "en": "Chorizo and Egg Taco",
              "es": "Taco de Chorizo con Huevo",
              "zh-CN": "墨西哥香肠鸡蛋塔可",
              "vi": "Taco Xúc Xích Chorizo Trứng",
              "tl": "Taco na May Chorizo at Itlog"
            },
            "description": {
              "en": "Spicy Mexican sausage mixed with scrambled eggs.",
              "es": "Salchicha mexicana picante mezclada con huevos revueltos.",
              "zh-CN": "辣味墨西哥香肠混合炒鸡蛋。",
              "vi": "Xúc xích cay Mexico trộn với trứng bác.",
              "tl": "Maanghang na Mexican sausage na hinaluan ng scrambled eggs."
            },
            "price": 3.25,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "machacado-and-egg-taco-6",
            "name": {
              "en": "Machacado and Egg Taco",
              "es": "Taco de Machacado con Huevo",
              "zh-CN": "干牛肉丝鸡蛋塔可",
              "vi": "Taco Thịt Bò Khô Trứng",
              "tl": "Taco na May Machacado at Itlog"
            },
            "description": {
              "en": "Dried shredded beef cooked with eggs, tomatoes, and onions.",
              "es": "Carne seca deshebrada cocinada con huevos, tomates y cebollas.",
              "zh-CN": "与鸡蛋、西红柿和洋葱一起烹制的干牛肉丝。",
              "vi": "Thịt bò khô xé nhỏ nấu với trứng, cà chua và hành tây.",
              "tl": "Pinatuyong shredded beef na niluto na may itlog, kamatis, at sibuyas."
            },
            "price": 4,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "fajita-taco-7",
            "name": {
              "en": "Fajita Taco",
              "es": "Taco de Fajita",
              "zh-CN": "法士打肉塔可",
              "vi": "Taco Thịt Bò Fajita",
              "tl": "Taco na May Fajita"
            },
            "description": {
              "en": "Grilled beef fajita meat in a handmade tortilla.",
              "es": "Carne de fajita de res a la parrilla en una tortilla hecha a mano.",
              "zh-CN": "手工玉米饼里的烤牛肉法士打肉。",
              "vi": "Thịt bò fajita nướng trong bánh ngô thủ công.",
              "tl": "Inihaw na beef fajita meat sa handmade tortilla."
            },
            "price": 4.5,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "carne-guisada-taco-8",
            "name": {
              "en": "Carne Guisada Taco",
              "es": "Taco de Carne Guisada",
              "zh-CN": "炖牛肉塔可",
              "vi": "Taco Thịt Bò Hầm",
              "tl": "Taco na May Carne Guisada"
            },
            "description": {
              "en": "Tender beef chunks simmered in a savory gravy.",
              "es": "Trocitos de res tiernos cocinados a fuego lento en una salsa sabrosa.",
              "zh-CN": "在浓郁肉汁中炖煮的嫩牛肉块。",
              "vi": "Những miếng thịt bò mềm hầm trong nước sốt đậm đà.",
              "tl": "Malambot na hiwa ng baka na nilaga sa masarap na sarsa."
            },
            "price": 4.5,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "barbacoa-taco-9",
            "name": {
              "en": "Barbacoa Taco",
              "es": "Taco de Barbacoa",
              "zh-CN": "慢烤羊肉/牛肉塔可",
              "vi": "Taco Thịt Nướng Barbacoa",
              "tl": "Taco na May Barbacoa"
            },
            "description": {
              "en": "Slow-cooked tender barbacoa with cilantro and onions.",
              "es": "Barbacoa tierna cocinada a fuego lento con cilantro y cebolla.",
              "zh-CN": "慢煮软嫩的巴尔巴科阿肉，配香菜和洋葱。",
              "vi": "Thịt barbacoa mềm nấu chậm với rau mùi và hành tây.",
              "tl": "Mabagal na nilutong malambot na barbacoa na may cilantro at sibuyas."
            },
            "price": 4.5,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "chicharron-taco-10",
            "name": {
              "en": "Chicharron Taco",
              "es": "Taco de Chicharrón",
              "zh-CN": "炸猪皮塔可",
              "vi": "Taco Da Heo Chiên Giòn",
              "tl": "Taco na May Chicharron"
            },
            "description": {
              "en": "Pork rinds simmered in salsa verde or roja.",
              "es": "Chicharrón de cerdo cocinado a fuego lento en salsa verde o roja.",
              "zh-CN": "在青酱或红酱中炖煮的炸猪皮。",
              "vi": "Da heo hầm trong sốt xanh hoặc sốt đỏ.",
              "tl": "Chicharrón ng baboy na nilaga sa berdeng o pulang sarsa."
            },
            "price": 3.75,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "nopales-and-egg-taco-11",
            "name": {
              "en": "Nopales and Egg Taco",
              "es": "Taco de Nopales con Huevo",
              "zh-CN": "仙人掌鸡蛋塔可",
              "vi": "Taco Xương Rồng Trứng",
              "tl": "Taco na May Nopales at Itlog"
            },
            "description": {
              "en": "Tender cactus pads cooked with scrambled eggs.",
              "es": "Palitos de nopal tiernos cocinados con huevos revueltos.",
              "zh-CN": "与炒鸡蛋一起烹制的嫩仙人掌片。",
              "vi": "Lát xương rồng non nấu với trứng bác.",
              "tl": "Malambot na dahon ng cactus na niluto na may scrambled eggs."
            },
            "price": 3.25,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "ham-and-egg-taco-12",
            "name": {
              "en": "Ham and Egg Taco",
              "es": "Taco de Jamón con Huevo",
              "zh-CN": "火腿鸡蛋塔可",
              "vi": "Taco Giăm Bông Trứng",
              "tl": "Taco na May Ham at Itlog"
            },
            "description": {
              "en": "Diced ham mixed with scrambled eggs.",
              "es": "Jamón en trocitos mezclado con huevos revueltos.",
              "zh-CN": "切丁火腿混合炒鸡蛋。",
              "vi": "Giăm bông cắt hạt lựu trộn với trứng bác.",
              "tl": "Hiniwang ham na hinaluan ng scrambled eggs."
            },
            "price": 3.25,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "bean-and-egg-taco-13",
            "name": {
              "en": "Bean and Egg Taco",
              "es": "Taco de Frijol con Huevo",
              "zh-CN": "豆子鸡蛋塔可",
              "vi": "Taco Đậu Trứng",
              "tl": "Taco na May Beans at Itlog"
            },
            "description": {
              "en": "Refried beans and scrambled eggs in a warm tortilla.",
              "es": "Frijoles refritos y huevos revueltos en una tortilla tibia.",
              "zh-CN": "温热玉米饼里的炸豆泥和炒鸡蛋。",
              "vi": "Đậu chiên nhừ và trứng bác trong bánh ngô ấm.",
              "tl": "Pinritong beans at scrambled eggs sa maligamgam na tortilla."
            },
            "price": 3,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "cheese-and-egg-taco-14",
            "name": {
              "en": "Cheese and Egg Taco",
              "es": "Taco de Queso con Huevo",
              "zh-CN": "奶酪鸡蛋塔可",
              "vi": "Taco Phô Mai Trứng",
              "tl": "Taco na May Keso at Itlog"
            },
            "description": {
              "en": "Melted cheese folded into fluffy scrambled eggs.",
              "es": "Queso derretido envuelto en huevos revueltos esponjosos.",
              "zh-CN": "融化的奶酪包裹在蓬松的炒鸡蛋中。",
              "vi": "Phô mai tan chảy hòa quyện trong trứng bác xốp mềm.",
              "tl": "Natunaw na keso na nakatiklop sa malambot na scrambled eggs."
            },
            "price": 3.25,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "picadillo-taco-15",
            "name": {
              "en": "Picadillo Taco",
              "es": "Taco de Picadillo",
              "zh-CN": "碎肉末塔可",
              "vi": "Taco Thịt Băm Picadillo",
              "tl": "Taco na May Picadillo"
            },
            "description": {
              "en": "Ground beef cooked with potatoes, carrots, and spices.",
              "es": "Carne molida cocinada con papas, zanahorias y especias.",
              "zh-CN": "与土豆、胡萝卜和香料一起烹制的碎牛肉。",
              "vi": "Thịt bò băm nấu với khoai tây, cà rốt và gia vị.",
              "tl": "Giniling na baka na niluto na may patatas, karot, at mga pampalasa."
            },
            "price": 3.75,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "ranchero-and-egg-taco-16",
            "name": {
              "en": "Ranchero and Egg Taco",
              "es": "Taco a la Mexicana con Huevo",
              "zh-CN": "墨西哥风味鸡蛋塔可",
              "vi": "Taco Trứng Kiểu Mexico",
              "tl": "Taco na May Ranchero at Itlog"
            },
            "description": {
              "en": "Eggs scrambled with tomatoes, onions, and jalapeños.",
              "es": "Huevos revueltos con tomates, cebollas y chiles jalapeños.",
              "zh-CN": "与西红柿、洋葱和墨西哥辣椒一起炒的鸡蛋。",
              "vi": "Trứng bác với cà chua, hành tây và ớt jalapeños.",
              "tl": "Itlog na hinaluan ng kamatis, sibuyas, at jalapeños."
            },
            "price": 3.25,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "pork-chop-taco-17",
            "name": {
              "en": "Pork Chop Taco",
              "es": "Taco de Chuleta de Puerco",
              "zh-CN": "猪排塔可",
              "vi": "Taco Sườn Heo",
              "tl": "Taco na May Pork Chop"
            },
            "description": {
              "en": "Savory chopped pork chop in a handmade tortilla.",
              "es": "Chuleta de cerdo picada y sabrosa en una tortilla hecha a mano.",
              "zh-CN": "手工玉米饼里美味的切碎猪排。",
              "vi": "Sườn heo cắt nhỏ đậm đà trong bánh ngô thủ công.",
              "tl": "Masarap na hiwa ng pork chop sa handmade tortilla."
            },
            "price": 4.5,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "wiener-and-egg-taco-18",
            "name": {
              "en": "Wiener and Egg Taco",
              "es": "Taco de Wiener con Huevo",
              "zh-CN": "热狗肠鸡蛋塔可",
              "vi": "Taco Xúc Xích Wiener Trứng",
              "tl": "Taco na May Hotdog at Itlog"
            },
            "description": {
              "en": "Sliced hot dogs cooked with scrambled eggs.",
              "es": "Salchichas en rodajas cocinadas con huevos revueltos.",
              "zh-CN": "切片热狗肠与炒鸡蛋一起烹制。",
              "vi": "Xúc xích cắt lát nấu với trứng bác.",
              "tl": "Hiniwang hotdog na niluto na may scrambled eggs."
            },
            "price": 3.25,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "tongue-taco-19",
            "name": {
              "en": "Tongue Taco",
              "es": "Taco de Lengua",
              "zh-CN": "牛舌塔可",
              "vi": "Taco Lưỡi Bò",
              "tl": "Taco na May Lengua"
            },
            "description": {
              "en": "Tender braised beef tongue in a warm tortilla.",
              "es": "Lengua de res tierna braseada en una tortilla tibia.",
              "zh-CN": "温热玉米饼里软嫩的炖牛舌。",
              "vi": "Lưỡi bò om mềm trong bánh ngô ấm.",
              "tl": "Malambot na nilagang dila ng baka sa maligamgam na tortilla."
            },
            "price": 4.75,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
          },
          {
            "id": "bean-and-rice-taco-20",
            "name": {
              "en": "Bean and Rice Taco",
              "es": "Taco de Frijol con Arroz",
              "zh-CN": "豆子米饭塔可",
              "vi": "Taco Đậu và Cơm",
              "tl": "Taco na May Beans at Kanin"
            },
            "description": {
              "en": "Refried beans and Mexican Spanish rice wrapped in a tortilla.",
              "es": "Frijoles refritos y arroz estilo mexicano envueltos en una tortilla.",
              "zh-CN": "包裹在玉米饼里的炸豆泥和墨西哥西班牙风味饭。",
              "vi": "Đậu chiên nhừ và cơm kiểu Mexico bọc trong bánh ngô.",
              "tl": "Pinritong beans at kanin na nakabalot sa tortilla."
            },
            "price": 2.75,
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
