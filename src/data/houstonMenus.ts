/**
 * Houston, TX sample menus.
 *
 * Every entry here is a placeholder (`isPlaceholder: true`): the restaurants, addresses, phone
 * numbers, dishes and prices are invented samples that stand in until real, verified menus are
 * imported. To add real data, append `RestaurantMenu` objects with `isPlaceholder: false`, a
 * `lastVerified` date (YYYY-MM-DD) and a `sourceUrl`.
 */
import banhMi from "@/assets/food/banh-mi.jpg.asset.json";
import beefNoodleSoup from "@/assets/food/beef-noodle-soup.jpg.asset.json";
import brisketTacos from "@/assets/food/brisket-tacos.jpg.asset.json";
import grainBowl from "@/assets/food/grain-bowl.jpg.asset.json";

import type { LocalizedText } from "./translations";

export const DIETARY_TAGS = ["vegetarian", "vegan", "gluten-free", "halal"] as const;
export type DietaryTag = (typeof DIETARY_TAGS)[number];

export const DAY_KEYS = ["mon", "tue", "wed", "thu", "fri", "sat", "sun"] as const;
export type DayKey = (typeof DAY_KEYS)[number];

/** 24-hour "HH:MM" times. */
export interface DayHours {
  open: string;
  close: string;
}

/** `null` for a day means the restaurant is closed that day. */
export type OpeningHours = Record<DayKey, DayHours | null>;

export interface MenuItem {
  id: string;
  name: LocalizedText;
  description: LocalizedText;
  /** US dollars; `null` renders as "Price not listed". */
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
  /** `null` when hours have not been provided. */
  openingHours: OpeningHours | null;
  /** ISO date (YYYY-MM-DD), or `null` when the menu has not been verified yet. */
  lastVerified: string | null;
  sourceUrl: string | null;
  isPlaceholder: boolean;
  categories: MenuCategory[];
}

/** Compact helper for five-language text: English, Spanish, Chinese, Vietnamese, Tagalog. */
function L(en: string, es: string, zh: string, vi: string, tl: string): LocalizedText {
  return { en, es, "zh-CN": zh, vi, tl };
}

function item(
  id: string,
  name: LocalizedText,
  description: LocalizedText,
  price: number | null,
  dietaryTags: DietaryTag[],
  image?: { url: string; alt: LocalizedText },
): MenuItem {
  return {
    id,
    name,
    description,
    price,
    dietaryTags,
    imageUrl: image ? image.url : null,
    imageAlt: image ? image.alt : null,
  };
}

function hours(open: string, close: string): DayHours {
  return { open, close };
}

export const houstonMenus: RestaurantMenu[] = [
  {
    id: "golden-lantern-noodle-house",
    name: "Golden Lantern Noodle House",
    city: "Houston",
    state: "TX",
    neighborhood: "Chinatown / Bellaire",
    zip: "77036",
    address: "9100 Sample Bellaire Blvd, Houston, TX 77036",
    phone: "(713) 555-0136",
    openingHours: {
      mon: hours("11:00", "21:30"),
      tue: null,
      wed: hours("11:00", "21:30"),
      thu: hours("11:00", "21:30"),
      fri: hours("11:00", "22:30"),
      sat: hours("11:00", "22:30"),
      sun: hours("11:00", "21:30"),
    },
    lastVerified: null,
    sourceUrl: null,
    isPlaceholder: true,
    categories: [
      {
        id: "noodles",
        name: L("Noodles", "Fideos", "面食", "Mì", "Mga Pansit"),
        items: [
          item(
            "beef-noodle-soup",
            L(
              "Hand-Pulled Beef Noodle Soup",
              "Sopa de fideos estirados a mano con res",
              "手拉牛肉面",
              "Mì kéo tay bò hầm",
              "Hand-Pulled na Pansit na may Sabaw ng Baka",
            ),
            L(
              "Braised halal beef, hand-pulled wheat noodles, bok choy, and chili oil in a slow-simmered broth.",
              "Res halal estofada, fideos de trigo estirados a mano, bok choy y aceite de chile en un caldo cocido a fuego lento.",
              "清真红烧牛肉、手拉小麦面、小白菜和辣椒油，配慢炖高汤。",
              "Thịt bò halal hầm, mì lúa mì kéo tay, cải thìa và dầu ớt trong nước dùng ninh chậm.",
              "Nilagang halal na baka, hand-pulled na pansit na trigo, bok choy, at chili oil sa sabaw na matagal na pinakuluan.",
            ),
            13.95,
            ["halal"],
            {
              url: beefNoodleSoup.url,
              alt: L(
                "A dark green bowl of beef noodle soup topped with sliced beef, bok choy, scallions, and red chili oil.",
                "Un tazón verde oscuro de sopa de fideos con rebanadas de res, bok choy, cebollín y aceite de chile rojo.",
                "一只深绿色的碗里盛着牛肉面，上面有牛肉片、小白菜、葱花和红色辣椒油。",
                "Một tô màu xanh đậm đựng mì bò với thịt bò thái lát, cải thìa, hành lá và dầu ớt đỏ.",
                "Isang madilim na berdeng mangkok ng pansit na may sabaw, hiniwang baka, bok choy, dahon ng sibuyas, at pulang chili oil.",
              ),
            },
          ),
          item(
            "dan-dan-noodles",
            L("Dan Dan Noodles", "Fideos dan dan", "担担面", "Mì dan dan", "Dan Dan Noodles"),
            L(
              "Wheat noodles with spicy sesame sauce, minced pork, and preserved greens.",
              "Fideos de trigo con salsa picante de ajonjolí, cerdo molido y verduras en conserva.",
              "小麦面配麻辣芝麻酱、猪肉末和芽菜。",
              "Mì lúa mì với sốt mè cay, thịt heo băm và cải muối.",
              "Pansit na trigo na may maanghang na sesame sauce, giniling na baboy, at binurong gulay.",
            ),
            11.5,
            [],
          ),
          item(
            "vegetable-chow-fun",
            L(
              "Vegetable Chow Fun",
              "Chow fun de verduras",
              "素炒河粉",
              "Hủ tiếu xào rau củ",
              "Chow Fun na Gulay",
            ),
            L(
              "Wide rice noodles stir-fried with mushrooms, bean sprouts, and scallions.",
              "Fideos anchos de arroz salteados con champiñones, germinado de soya y cebollín.",
              "宽河粉与蘑菇、豆芽和葱段一起翻炒。",
              "Hủ tiếu bản to xào với nấm, giá đỗ và hành lá.",
              "Malapad na rice noodles na ginisa sa kabute, toge, at dahon ng sibuyas.",
            ),
            12.25,
            ["vegetarian", "vegan"],
          ),
        ],
      },
      {
        id: "dumplings",
        name: L("Dumplings", "Dumplings", "饺子", "Há cảo", "Mga Dumpling"),
        items: [
          item(
            "pork-chive-dumplings",
            L(
              "Pork and Chive Dumplings",
              "Dumplings de cerdo y cebollín chino",
              "猪肉韭菜水饺",
              "Há cảo thịt heo và hẹ",
              "Dumpling na Baboy at Kutsay",
            ),
            L(
              "Eight boiled dumplings served with black vinegar dipping sauce.",
              "Ocho dumplings hervidos, servidos con salsa de vinagre negro.",
              "八只水饺，配黑醋蘸料。",
              "Tám chiếc há cảo luộc, ăn kèm nước chấm giấm đen.",
              "Walong pinakuluang dumpling na may sawsawang itim na suka.",
            ),
            9.75,
            [],
          ),
          item(
            "mushroom-bok-choy-dumplings",
            L(
              "Mushroom and Bok Choy Dumplings",
              "Dumplings de champiñones y bok choy",
              "香菇青菜蒸饺",
              "Há cảo nấm và cải thìa",
              "Dumpling na Kabute at Bok Choy",
            ),
            L(
              "Eight steamed dumplings filled with shiitake, bok choy, and glass noodles.",
              "Ocho dumplings al vapor rellenos de shiitake, bok choy y fideos de cristal.",
              "八只蒸饺，馅料有香菇、小白菜和粉丝。",
              "Tám chiếc há cảo hấp nhân nấm đông cô, cải thìa và miến.",
              "Walong pinasingawang dumpling na may shiitake, bok choy, at sotanghon.",
            ),
            9.25,
            ["vegetarian", "vegan"],
          ),
        ],
      },
      {
        id: "sides",
        name: L("Sides", "Guarniciones", "小菜", "Món ăn kèm", "Mga Pandagdag"),
        items: [
          item(
            "garlic-cucumber",
            L(
              "Garlic Smashed Cucumber",
              "Pepino machacado con ajo",
              "蒜泥拍黄瓜",
              "Dưa leo đập tỏi",
              "Dinikdik na Pipino na may Bawang",
            ),
            L(
              "Chilled cucumber with garlic, rice vinegar, and sesame oil.",
              "Pepino frío con ajo, vinagre de arroz y aceite de ajonjolí.",
              "冰镇黄瓜，拌蒜泥、米醋和香油。",
              "Dưa leo ướp lạnh với tỏi, giấm gạo và dầu mè.",
              "Malamig na pipino na may bawang, sukang bigas, at sesame oil.",
            ),
            6.5,
            ["vegetarian", "vegan", "gluten-free"],
          ),
          item(
            "scallion-pancake",
            L(
              "Scallion Pancake",
              "Panqueque de cebollín",
              "葱油饼",
              "Bánh hành chiên",
              "Scallion Pancake",
            ),
            L(
              "Crisp, flaky flatbread layered with scallions.",
              "Pan plano crujiente y hojaldrado con capas de cebollín.",
              "外酥里嫩、层次分明的葱香煎饼。",
              "Bánh dẹt giòn, nhiều lớp, xen hành lá.",
              "Malutong at patong-patong na flatbread na may dahon ng sibuyas.",
            ),
            null,
            ["vegetarian"],
          ),
        ],
      },
    ],
  },
  {
    id: "montrose-garden-kitchen",
    name: "Montrose Garden Kitchen",
    city: "Houston",
    state: "TX",
    neighborhood: "Montrose",
    zip: "77006",
    address: "1400 Sample Westheimer Rd, Houston, TX 77006",
    phone: "(713) 555-0106",
    openingHours: {
      mon: null,
      tue: hours("10:00", "21:00"),
      wed: hours("10:00", "21:00"),
      thu: hours("10:00", "21:00"),
      fri: hours("10:00", "22:00"),
      sat: hours("09:00", "22:00"),
      sun: hours("09:00", "20:00"),
    },
    lastVerified: null,
    sourceUrl: null,
    isPlaceholder: true,
    categories: [
      {
        id: "bowls",
        name: L("Bowls", "Tazones", "谷物碗", "Món tô", "Mga Bowl"),
        items: [
          item(
            "sweet-potato-grain-bowl",
            L(
              "Roasted Sweet Potato Grain Bowl",
              "Tazón de granos con camote asado",
              "烤红薯谷物碗",
              "Tô ngũ cốc khoai lang nướng",
              "Grain Bowl na may Inihaw na Kamote",
            ),
            L(
              "Quinoa, roasted sweet potato, kale, avocado, and pickled red onion with lemon-tahini dressing.",
              "Quinoa, camote asado, col rizada, aguacate y cebolla morada encurtida con aderezo de limón y tahini.",
              "藜麦、烤红薯、羽衣甘蓝、牛油果和腌紫洋葱，配柠檬芝麻酱汁。",
              "Hạt diêm mạch, khoai lang nướng, cải xoăn, bơ và hành tím ngâm chua với sốt chanh tahini.",
              "Quinoa, inihaw na kamote, kale, abokado, at inatsarang pulang sibuyas na may lemon-tahini dressing.",
            ),
            14.5,
            ["vegetarian", "vegan", "gluten-free"],
            {
              url: grainBowl.url,
              alt: L(
                "A speckled stoneware bowl filled with quinoa, roasted sweet potato cubes, kale, sliced avocado, and pink pickled onion.",
                "Un tazón de cerámica moteada con quinoa, cubos de camote asado, col rizada, rebanadas de aguacate y cebolla encurtida rosada.",
                "一只带斑点的陶碗里盛着藜麦、烤红薯块、羽衣甘蓝、牛油果片和粉色腌洋葱。",
                "Một tô gốm lốm đốm đựng hạt diêm mạch, khoai lang nướng cắt khối, cải xoăn, bơ thái lát và hành ngâm màu hồng.",
                "Isang batik-batik na mangkok na may quinoa, inihaw na kamote, kale, hiniwang abokado, at kulay-rosas na inatsarang sibuyas.",
              ),
            },
          ),
          item(
            "chickpea-shawarma-bowl",
            L(
              "Chickpea Shawarma Bowl",
              "Tazón de shawarma de garbanzo",
              "鹰嘴豆沙威玛碗",
              "Tô đậu gà kiểu shawarma",
              "Chickpea Shawarma Bowl",
            ),
            L(
              "Spiced chickpeas, turmeric rice, cucumber-tomato salad, and garlic sauce.",
              "Garbanzos especiados, arroz con cúrcuma, ensalada de pepino y tomate, y salsa de ajo.",
              "香料鹰嘴豆、姜黄米饭、黄瓜番茄沙拉和蒜香酱。",
              "Đậu gà tẩm gia vị, cơm nghệ, salad dưa leo cà chua và sốt tỏi.",
              "Chickpeas na may pampalasa, kaning may luyang dilaw, ensaladang pipino at kamatis, at garlic sauce.",
            ),
            13.75,
            ["vegetarian", "vegan", "halal"],
          ),
        ],
      },
      {
        id: "plates",
        name: L("Plates", "Platos fuertes", "主菜", "Món chính", "Mga Ulam"),
        items: [
          item(
            "grilled-gulf-fish",
            L(
              "Grilled Gulf Fish",
              "Pescado del Golfo a la parrilla",
              "炭烤墨西哥湾鲜鱼",
              "Cá vùng Vịnh nướng",
              "Inihaw na Isda mula sa Gulf",
            ),
            L(
              "The day's Gulf catch with herb rice and charred lemon. Market price.",
              "La pesca del día del Golfo con arroz a las hierbas y limón asado. Precio de mercado.",
              "当日墨西哥湾鲜鱼，配香草米饭和炙烤柠檬。时价。",
              "Cá đánh bắt trong ngày từ vùng Vịnh, dùng với cơm thảo mộc và chanh nướng. Giá theo thời điểm.",
              "Huling isda ng araw mula sa Gulf na may herb rice at inihaw na lemon. Presyo ayon sa merkado.",
            ),
            null,
            ["gluten-free"],
          ),
          item(
            "mushroom-flatbread",
            L(
              "Wild Mushroom Flatbread",
              "Pan plano de hongos silvestres",
              "野菌薄饼",
              "Bánh mì dẹt nấm rừng",
              "Flatbread na may Ligaw na Kabute",
            ),
            L(
              "Roasted mushrooms, goat cheese, thyme, and arugula on grilled flatbread.",
              "Hongos asados, queso de cabra, tomillo y arúgula sobre pan plano a la parrilla.",
              "烤蘑菇、山羊奶酪、百里香和芝麻菜，铺在炭烤薄饼上。",
              "Nấm nướng, phô mai dê, cỏ xạ hương và rau arugula trên bánh mì dẹt nướng.",
              "Inihaw na kabute, kesong kambing, thyme, at arugula sa inihaw na flatbread.",
            ),
            12,
            ["vegetarian"],
          ),
        ],
      },
      {
        id: "drinks-sweets",
        name: L(
          "Drinks and Sweets",
          "Bebidas y postres",
          "饮品与甜点",
          "Đồ uống và món ngọt",
          "Mga Inumin at Panghimagas",
        ),
        items: [
          item(
            "hibiscus-agua-fresca",
            L(
              "Hibiscus Agua Fresca",
              "Agua fresca de jamaica",
              "洛神花冰饮",
              "Nước hoa atiso đỏ",
              "Hibiscus Agua Fresca",
            ),
            L(
              "Chilled hibiscus tea with lime and a little cane sugar.",
              "Té frío de jamaica con limón y un poco de azúcar de caña.",
              "冰镇洛神花茶，加青柠和少许蔗糖。",
              "Trà hoa atiso đỏ ướp lạnh với chanh và một chút đường mía.",
              "Malamig na hibiscus tea na may dayap at kaunting asukal na tubo.",
            ),
            4.5,
            ["vegetarian", "vegan", "gluten-free"],
          ),
          item(
            "olive-oil-citrus-cake",
            L(
              "Olive Oil Citrus Cake",
              "Pastel de aceite de oliva y cítricos",
              "橄榄油柑橘蛋糕",
              "Bánh dầu ô liu vị cam chanh",
              "Olive Oil Citrus Cake",
            ),
            L(
              "A slice of orange-scented cake with whipped cream.",
              "Una rebanada de pastel con aroma de naranja y crema batida.",
              "一块带橙香的蛋糕，配打发奶油。",
              "Một lát bánh thơm mùi cam, dùng kèm kem tươi đánh bông.",
              "Isang hiwa ng cake na may bango ng dalandan at whipped cream.",
            ),
            7,
            ["vegetarian"],
          ),
        ],
      },
    ],
  },
  {
    id: "heights-smoke-and-tortilla",
    name: "Heights Smoke & Tortilla",
    city: "Houston",
    state: "TX",
    neighborhood: "The Heights",
    zip: "77008",
    address: "700 Sample W 19th St, Houston, TX 77008",
    phone: "(713) 555-0108",
    openingHours: {
      mon: hours("11:00", "21:00"),
      tue: hours("11:00", "21:00"),
      wed: hours("11:00", "21:00"),
      thu: hours("11:00", "21:00"),
      fri: hours("11:00", "22:00"),
      sat: hours("11:00", "22:00"),
      sun: hours("11:00", "20:00"),
    },
    lastVerified: null,
    sourceUrl: null,
    isPlaceholder: true,
    categories: [
      {
        id: "tacos",
        name: L("Tacos", "Tacos", "塔可", "Taco", "Mga Taco"),
        items: [
          item(
            "smoked-brisket-tacos",
            L(
              "Smoked Brisket Tacos",
              "Tacos de brisket ahumado",
              "烟熏牛胸肉塔可",
              "Taco ức bò xông khói",
              "Taco na may Pinausukang Brisket",
            ),
            L(
              "Three corn tortillas with oak-smoked brisket, pickled onion, cilantro, and salsa verde.",
              "Tres tortillas de maíz con brisket ahumado con encino, cebolla encurtida, cilantro y salsa verde.",
              "三张玉米饼，配橡木烟熏牛胸肉、腌洋葱、香菜和青辣酱。",
              "Ba bánh tortilla ngô với ức bò xông khói gỗ sồi, hành ngâm chua, ngò và sốt salsa xanh.",
              "Tatlong corn tortilla na may brisket na pinausukan sa oak, inatsarang sibuyas, wansoy, at salsa verde.",
            ),
            12.95,
            ["gluten-free"],
            {
              url: brisketTacos.url,
              alt: L(
                "Three brisket tacos on a metal tray lined with paper, topped with pink pickled onion and green salsa, beside lime wedges.",
                "Tres tacos de brisket en una charola de metal con papel, con cebolla encurtida rosada y salsa verde, junto a gajos de limón.",
                "铺着纸的金属托盘上放着三个牛胸肉塔可，上面有粉色腌洋葱和青辣酱，旁边是青柠角。",
                "Ba chiếc taco ức bò trên khay kim loại lót giấy, phủ hành ngâm màu hồng và sốt xanh, bên cạnh là các miếng chanh.",
                "Tatlong brisket taco sa metal na tray na may papel, may kulay-rosas na inatsarang sibuyas at berdeng salsa, katabi ng mga hiwa ng dayap.",
              ),
            },
          ),
          item(
            "grilled-nopal-tacos",
            L(
              "Grilled Nopal Tacos",
              "Tacos de nopal asado",
              "炭烤仙人掌塔可",
              "Taco xương rồng nướng",
              "Taco na may Inihaw na Nopal",
            ),
            L(
              "Three corn tortillas with grilled cactus, black beans, and roasted tomato salsa.",
              "Tres tortillas de maíz con nopal asado, frijoles negros y salsa de tomate asado.",
              "三张玉米饼，配炭烤仙人掌、黑豆和烤番茄莎莎酱。",
              "Ba bánh tortilla ngô với xương rồng nướng, đậu đen và sốt cà chua nướng.",
              "Tatlong corn tortilla na may inihaw na cactus, itim na beans, at salsa na inihaw na kamatis.",
            ),
            10.5,
            ["vegetarian", "vegan", "gluten-free"],
          ),
        ],
      },
      {
        id: "plates",
        name: L("Plates", "Platos fuertes", "主菜", "Món chính", "Mga Ulam"),
        items: [
          item(
            "halal-smoked-chicken-plate",
            L(
              "Halal Smoked Chicken Plate",
              "Plato de pollo ahumado halal",
              "清真烟熏鸡肉套餐",
              "Phần gà xông khói halal",
              "Halal na Pinausukang Manok",
            ),
            L(
              "Half a smoked halal chicken with two sides and corn tortillas.",
              "Medio pollo halal ahumado con dos guarniciones y tortillas de maíz.",
              "半只清真烟熏鸡，配两份小菜和玉米饼。",
              "Nửa con gà halal xông khói, kèm hai món phụ và bánh tortilla ngô.",
              "Kalahating halal na pinausukang manok na may dalawang pandagdag at corn tortilla.",
            ),
            15.5,
            ["halal", "gluten-free"],
          ),
          item(
            "brisket-queso-mac",
            L(
              "Brisket Queso Mac",
              "Macarrones con queso y brisket",
              "牛胸肉奶酪通心粉",
              "Nui phô mai ức bò",
              "Brisket Queso Mac",
            ),
            L(
              "Macaroni in queso sauce topped with chopped smoked brisket.",
              "Macarrones en salsa de queso con brisket ahumado picado.",
              "奶酪酱通心粉，上面铺着切碎的烟熏牛胸肉。",
              "Nui trong sốt phô mai, phủ ức bò xông khói thái nhỏ.",
              "Macaroni sa queso sauce na may tinadtad na pinausukang brisket sa ibabaw.",
            ),
            null,
            [],
          ),
        ],
      },
      {
        id: "sides",
        name: L("Sides", "Guarniciones", "小菜", "Món ăn kèm", "Mga Pandagdag"),
        items: [
          item(
            "charro-beans",
            L("Charro Beans", "Frijoles charros", "牛仔炖豆", "Đậu hầm charro", "Charro Beans"),
            L(
              "Pinto beans simmered with smoked brisket, tomato, and jalapeño.",
              "Frijoles pintos cocidos con brisket ahumado, tomate y jalapeño.",
              "斑豆与烟熏牛胸肉、番茄和墨西哥辣椒一起慢炖。",
              "Đậu pinto ninh với ức bò xông khói, cà chua và ớt jalapeño.",
              "Pinto beans na pinakuluan kasama ng pinausukang brisket, kamatis, at jalapeño.",
            ),
            4.75,
            ["gluten-free"],
          ),
          item(
            "elote",
            L(
              "Elote Street Corn",
              "Elote callejero",
              "墨西哥街头烤玉米",
              "Bắp nướng kiểu Mexico",
              "Elote na Mais",
            ),
            L(
              "Grilled corn with crema, cotija cheese, chili, and lime.",
              "Elote asado con crema, queso cotija, chile y limón.",
              "烤玉米，配酸奶油、科蒂哈奶酪、辣椒粉和青柠。",
              "Bắp nướng với kem chua, phô mai cotija, ớt bột và chanh.",
              "Inihaw na mais na may crema, kesong cotija, sili, at dayap.",
            ),
            5.25,
            ["vegetarian", "gluten-free"],
          ),
        ],
      },
    ],
  },
  {
    id: "midtown-saigon-cafe",
    name: "Midtown Saigon Café",
    city: "Houston",
    state: "TX",
    neighborhood: "Midtown",
    zip: "77002",
    address: "2600 Sample Travis St, Houston, TX 77002",
    phone: "(713) 555-0102",
    openingHours: {
      mon: hours("07:00", "20:00"),
      tue: hours("07:00", "20:00"),
      wed: hours("07:00", "20:00"),
      thu: hours("07:00", "20:00"),
      fri: hours("07:00", "21:00"),
      sat: hours("08:00", "21:00"),
      sun: null,
    },
    lastVerified: null,
    sourceUrl: null,
    isPlaceholder: true,
    categories: [
      {
        id: "banh-mi",
        name: L("Bánh Mì", "Bánh mì", "越式法包", "Bánh mì", "Bánh Mì"),
        items: [
          item(
            "grilled-pork-banh-mi",
            L(
              "Grilled Pork Bánh Mì",
              "Bánh mì de cerdo a la parrilla",
              "烤猪肉越式法包",
              "Bánh mì thịt nướng",
              "Bánh Mì na may Inihaw na Baboy",
            ),
            L(
              "Crisp baguette with lemongrass grilled pork, pickled carrot and daikon, cucumber, cilantro, and jalapeño.",
              "Baguette crujiente con cerdo a la parrilla con hierba limón, zanahoria y daikon encurtidos, pepino, cilantro y jalapeño.",
              "酥脆法棍，夹香茅烤猪肉、腌胡萝卜和白萝卜、黄瓜、香菜和墨西哥辣椒。",
              "Bánh mì giòn kẹp thịt heo nướng sả, đồ chua cà rốt và củ cải, dưa leo, ngò và ớt jalapeño.",
              "Malutong na baguette na may baboy na inihaw sa tanglad, inatsarang karot at labanos, pipino, wansoy, at jalapeño.",
            ),
            8.95,
            [],
            {
              url: banhMi.url,
              alt: L(
                "A bánh mì sandwich on parchment paper, filled with grilled pork, pickled carrot and daikon, cucumber, cilantro, and jalapeño slices.",
                "Un sándwich bánh mì sobre papel encerado, relleno de cerdo a la parrilla, zanahoria y daikon encurtidos, pepino, cilantro y rodajas de jalapeño.",
                "油纸上放着一个越式法包，里面夹着烤猪肉、腌胡萝卜和白萝卜、黄瓜、香菜和墨西哥辣椒片。",
                "Một ổ bánh mì đặt trên giấy nến, kẹp thịt heo nướng, đồ chua cà rốt và củ cải, dưa leo, ngò và ớt jalapeño thái lát.",
                "Isang bánh mì sandwich sa parchment paper, may inihaw na baboy, inatsarang karot at labanos, pipino, wansoy, at mga hiwa ng jalapeño.",
              ),
            },
          ),
          item(
            "lemongrass-tofu-banh-mi",
            L(
              "Lemongrass Tofu Bánh Mì",
              "Bánh mì de tofu con hierba limón",
              "香茅豆腐越式法包",
              "Bánh mì đậu hũ sả",
              "Bánh Mì na may Tokwa at Tanglad",
            ),
            L(
              "Crisp baguette with lemongrass tofu, pickled vegetables, cucumber, and vegan mayo.",
              "Baguette crujiente con tofu a la hierba limón, verduras encurtidas, pepino y mayonesa vegana.",
              "酥脆法棍，夹香茅豆腐、腌菜、黄瓜和纯素蛋黄酱。",
              "Bánh mì giòn kẹp đậu hũ sả, đồ chua, dưa leo và sốt mayonnaise thuần chay.",
              "Malutong na baguette na may tokwang may tanglad, inatsarang gulay, pipino, at vegan mayo.",
            ),
            8.5,
            ["vegetarian", "vegan"],
          ),
        ],
      },
      {
        id: "pho-noodles",
        name: L("Phở and Noodles", "Phở y fideos", "河粉与米粉", "Phở và bún", "Phở at Pansit"),
        items: [
          item(
            "beef-pho",
            L("Beef Phở", "Phở de res", "牛肉河粉", "Phở bò", "Phở na Baka"),
            L(
              "Rice noodles in star anise beef broth with rare steak, brisket, basil, and lime.",
              "Fideos de arroz en caldo de res con anís estrella, con bistec término rojo, brisket, albahaca y limón.",
              "米粉配八角牛骨汤，加生牛肉片、牛腩、罗勒和青柠。",
              "Bánh phở trong nước dùng bò thơm hoa hồi, với thịt tái, gầu, húng quế và chanh.",
              "Rice noodles sa sabaw ng baka na may star anise, manipis na hiwa ng karne, brisket, balanoy, at dayap.",
            ),
            13.5,
            ["gluten-free"],
          ),
          item(
            "halal-chicken-vermicelli",
            L(
              "Halal Lemongrass Chicken Vermicelli Bowl",
              "Tazón de fideos de arroz con pollo halal a la hierba limón",
              "清真香茅鸡肉米粉碗",
              "Bún gà sả halal",
              "Vermicelli Bowl na may Halal na Manok at Tanglad",
            ),
            L(
              "Rice vermicelli with grilled halal chicken, lettuce, herbs, peanuts, and lime dressing.",
              "Fideos finos de arroz con pollo halal a la parrilla, lechuga, hierbas, cacahuates y aderezo de limón.",
              "米粉配炭烤清真鸡肉、生菜、香草、花生和青柠酱汁。",
              "Bún với gà halal nướng, xà lách, rau thơm, đậu phộng và nước sốt chanh.",
              "Bihon na may inihaw na halal na manok, letsugas, mga halamang-gamot, mani, at lime dressing.",
            ),
            12.75,
            ["halal", "gluten-free"],
          ),
        ],
      },
      {
        id: "drinks",
        name: L("Drinks", "Bebidas", "饮品", "Đồ uống", "Mga Inumin"),
        items: [
          item(
            "vietnamese-iced-coffee",
            L(
              "Vietnamese Iced Coffee",
              "Café helado vietnamita",
              "越南冰咖啡",
              "Cà phê sữa đá",
              "Vietnamese Iced Coffee",
            ),
            L(
              "Slow-dripped dark roast coffee over ice with sweetened condensed milk.",
              "Café de tueste oscuro filtrado lentamente, servido con hielo y leche condensada.",
              "慢滴深焙咖啡，加冰和炼乳。",
              "Cà phê rang đậm pha phin, dùng với đá và sữa đặc có đường.",
              "Dahan-dahang pinatulong dark roast na kape na may yelo at kondensada.",
            ),
            4.75,
            ["vegetarian", "gluten-free"],
          ),
          item(
            "sugarcane-juice",
            L(
              "Fresh Sugarcane Juice",
              "Jugo fresco de caña",
              "鲜榨甘蔗汁",
              "Nước mía tươi",
              "Sariwang Katas ng Tubo",
            ),
            L(
              "Pressed to order with a squeeze of kumquat.",
              "Exprimido al momento con un toque de kumquat.",
              "现点现榨，加少许金桔汁。",
              "Ép tại chỗ khi gọi món, thêm chút tắc.",
              "Pinipiga pagka-order na may kaunting katas ng kumquat.",
            ),
            null,
            ["vegetarian", "vegan", "gluten-free"],
          ),
        ],
      },
    ],
  },
];

export function getRestaurantById(id: string): RestaurantMenu | undefined {
  return houstonMenus.find((restaurant) => restaurant.id === id);
}
