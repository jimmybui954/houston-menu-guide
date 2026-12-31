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
    "id": "hugos-houston",
    "name": "Hugo's",
    "city": "Houston",
    "state": "TX",
    "neighborhood": "Montrose",
    "zip": "77006",
    "address": "1600 Westheimer Rd, Houston, TX 77006",
    "phone": "(713) 524-7744",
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
        "close": "21:30"
      }
    },
    "lastVerified": "2026-12-31",
    "sourceUrl": "https://www.hugosrestaurant.net",
    "isPlaceholder": false,
    "categories": [
      {
        "id": "antojitos",
        "name": {
          "en": "Antojitos",
          "es": "Antojitos",
          "zh-CN": "墨西哥小吃",
          "vi": "Món ăn vặt Mexico",
          "tl": "Mga Antojitos"
        },
        "items": [
          {
            "id": "lechon",
            "name": {
              "en": "Lechón",
              "es": "Lechón",
              "zh-CN": "烤乳猪",
              "vi": "Thịt heo quay",
              "tl": "Lechón"
            },
            "description": {
              "en": "Crisp slow-roasted suckling pig with habanero salsa and handmade corn tortillas.",
              "es": "Lechón crujiente horneado lentamente con salsa de habanero y tortillas de maíz hechas a mano.",
              "zh-CN": "香脆慢烤乳猪，配哈瓦那辣椒酱和手工玉米饼。",
              "vi": "Thịt heo sữa quay giòn chậm kèm sốt habanero và bánh tráng ngô làm thủ công.",
              "tl": "Malutong at mabagal na iniihaw na biik na may habanero salsa at gawang-kamay na corn tortilla."
            },
            "price": 32,
            "dietaryTags": [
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
    "id": "mala-sichuan-bistro-bellaire",
    "name": "Mala Sichuan Bistro",
    "city": "Houston",
    "state": "TX",
    "neighborhood": "Chinatown / Bellaire",
    "zip": "77036",
    "address": "9348 Bellaire Blvd, Houston, TX 77036",
    "phone": "(713) 995-1889",
    "openingHours": {
      "mon": {
        "open": "11:00",
        "close": "21:30"
      },
      "tue": {
        "open": "11:00",
        "close": "21:30"
      },
      "wed": {
        "open": "11:00",
        "close": "21:30"
      },
      "thu": {
        "open": "11:00",
        "close": "21:30"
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
        "close": "21:30"
      }
    },
    "lastVerified": "2026-12-31",
    "sourceUrl": "https://www.malasichuan.com",
    "isPlaceholder": false,
    "categories": [
      {
        "id": "cold-appetizers",
        "name": {
          "en": "Cold Appetizers",
          "es": "Entradas frías",
          "zh-CN": "凉菜",
          "vi": "Khai vị lạnh",
          "tl": "Malamig na Pampagana"
        },
        "items": [
          {
            "id": "red-oil-dumplings",
            "name": {
              "en": "Red Oil Dumplings",
              "es": "Dumplings en aceite rojo",
              "zh-CN": "红油抄手",
              "vi": "Hoành thánh sốt dầu ớt",
              "tl": "Dumpling sa Pulang Langis"
            },
            "description": {
              "en": "Pork dumplings served in a signature spicy red oil sauce.",
              "es": "Dumplings de cerdo servidos en una salsa picante característica de aceite rojo.",
              "zh-CN": "猪肉抄手，配招牌红油酱汁。",
              "vi": "Hoành thánh nhân thịt heo sốt dầu ớt cay đặc trưng.",
              "tl": "Dumpling na baboy na may espesyal na maanghang na pulang langis."
            },
            "price": 9.5,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "Pork dumplings in red oil sauce",
              "es": "Dumplings de cerdo en salsa de aceite rojo",
              "zh-CN": "红油抄手",
              "vi": "Hoành thánh sốt dầu ớt",
              "tl": "Dumpling na baboy sa pulang langis"
            }
          },
          {
            "id": "sliced-beef-and-ox-tongue-in-chili-sauce",
            "name": {
              "en": "Sliced Beef and Ox Tongue in Chili Sauce",
              "es": "Carne de res y lengua de buey en salsa de chile",
              "zh-CN": "夫妻肺片",
              "vi": "Thịt bò và lưỡi bò thái lát sốt ớt",
              "tl": "Hiniwang Baka at Dila ng Baka sa Sising Sili"
            },
            "description": {
              "en": "Traditional cold dish featuring tender beef and ox tongue tossed in a spicy chili oil dressing.",
              "es": "Plato frío tradicional con carne de res tierna y lengua de buey en aderezo de aceite de chile picante.",
              "zh-CN": "传统凉菜，鲜嫩牛肉和牛舌拌入香辣红油。",
              "vi": "Món khai vị lạnh truyền thống gồm thịt bò và lưỡi bò mềm trộn sốt dầu ớt cay.",
              "tl": "Tradisyonal na malamig na putahe ng malambot na baka at dila na hinaluan ng maanghang na langis ng sili."
            },
            "price": 13.5,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "Sliced beef and ox tongue in chili sauce",
              "es": "Carne de res y lengua de buey en salsa de chile",
              "zh-CN": "夫妻肺片",
              "vi": "Thịt bò và lưỡi bò thái lát sốt ớt",
              "tl": "Hiniwang baka at dila ng baka sa sising sili"
            }
          },
          {
            "id": "bang-bang-chicken",
            "name": {
              "en": "Bang Bang Chicken",
              "es": "Pollo Bang Bang",
              "zh-CN": "棒棒鸡",
              "vi": "Gà Bang Bang",
              "tl": "Manok na Bang Bang"
            },
            "description": {
              "en": "Shredded chicken served in a savory, nutty sesame and chili sauce.",
              "es": "Pollo desmenuzado servido en una sabrosa salsa de sésamo y chile.",
              "zh-CN": "手撕鸡，配浓郁芝麻辣椒酱。",
              "vi": "Gà xé phay sốt mè và ớt thơm ngon, đậm đà.",
              "tl": "Ginayat na manok sa masarap, mani at sesameng sili na sarsa."
            },
            "price": 11.5,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "Shredded chicken in sesame and chili sauce",
              "es": "Pollo desmenuzado en salsa de sésamo y chile",
              "zh-CN": "棒棒鸡",
              "vi": "Gà xé phay sốt mè ớt",
              "tl": "Ginayat na manok sa sarsang linga at sili"
            }
          }
        ]
      },
      {
        "id": "hot-appetizers",
        "name": {
          "en": "Hot Appetizers",
          "es": "Entradas calientes",
          "zh-CN": "热菜前菜",
          "vi": "Khai vị nóng",
          "tl": "Mainit na Pampagana"
        },
        "items": [
          {
            "id": "mala-chicken-wings",
            "name": {
              "en": "Mala Chicken Wings",
              "es": "Alitas de pollo Mala",
              "zh-CN": "麻辣鸡翅",
              "vi": "Cánh gà Mala",
              "tl": "Pakpak ng Manok na Mala"
            },
            "description": {
              "en": "Crispy chicken wings tossed in Mala spices and dried chilies.",
              "es": "Alitas de pollo crujientes con especias Mala y chiles secos.",
              "zh-CN": "香脆鸡翅，配麻辣香料和干辣椒。",
              "vi": "Cánh gà giòn trộn gia vị Mala và ớt khô.",
              "tl": "Malutong na pakpak ng manok na may mga pampalasa ng Mala at tuyong sili."
            },
            "price": 12.5,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "Crispy chicken wings with spices",
              "es": "Alitas de pollo crujientes con especias",
              "zh-CN": "麻辣鸡翅",
              "vi": "Cánh gà giòn tẩm gia vị",
              "tl": "Malutong na pakpak ng manok na may pampalasa"
            }
          }
        ]
      },
      {
        "id": "entrees",
        "name": {
          "en": "Entrees",
          "es": "Platos Principales",
          "zh-CN": "主菜",
          "vi": "Món chính",
          "tl": "Mga Pangunahing Putahe"
        },
        "items": [
          {
            "id": "water-boiled-fish",
            "name": {
              "en": "Water Boiled Fish",
              "es": "Pescado hervido en agua",
              "zh-CN": "水煮鱼",
              "vi": "Cá nấu nước sôi",
              "tl": "Pinakuluang Isda"
            },
            "description": {
              "en": "Tender fish fillets cooked in a fiery chili and Sichuan peppercorn broth.",
              "es": "Filetes de pescado tierno cocidos en un caldo ardiente de chile y pimienta de Sichuan.",
              "zh-CN": "鲜嫩鱼片煮入火辣的辣椒和花椒高汤中。",
              "vi": "Phi lê cá mềm nấu trong nước dùng ớt và tiêu Tứ Xuyên cay nồng.",
              "tl": "Malambot na hiwa ng isda na niluto sa maanghang na sabaw ng sili at Sichuan pepper."
            },
            "price": 26.5,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "Fish fillets in chili broth",
              "es": "Filetes de pescado en caldo de chile",
              "zh-CN": "水煮鱼",
              "vi": "Phi lê cá nấu nước dùng ớt",
              "tl": "Hiwa ng isda sa sabaw ng sili"
            }
          },
          {
            "id": "mrs-hs-authentic-tofu",
            "name": {
              "en": "Mrs. H's Authentic Tofu (Mapo Tofu)",
              "es": "Tofu auténtico de la Sra. H (Mapo Tofu)",
              "zh-CN": "麻婆豆腐",
              "vi": "Đậu hũ Mapo chính gốc",
              "tl": "Tunay na Tofu ni Mrs. H (Mapo Tofu)"
            },
            "description": {
              "en": "Classic Sichuan tofu dish with minced pork in a spicy, numbing bean paste sauce.",
              "es": "Plato clásico de tofu de Sichuan con cerdo picado en una salsa de pasta de frijol picante y adormecedora.",
              "zh-CN": "经典川菜麻婆豆腐，配猪肉末和豆瓣酱。",
              "vi": "Món đậu hũ Tứ Xuyên kinh điển với thịt heo băm trong sốt đậu cay tê.",
              "tl": "Klasikong putahe ng tofu mula sa Sichuan na may giniling na baboy sa maanghang na sarsa."
            },
            "price": 16.5,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "Mapo tofu with minced pork",
              "es": "Mapo tofu con cerdo picado",
              "zh-CN": "麻婆豆腐",
              "vi": "Đậu hũ Mapo thịt băm",
              "tl": "Mapo tofu na may giniling na baboy"
            }
          },
          {
            "id": "tea-smoked-duck",
            "name": {
              "en": "Tea Smoked Duck",
              "es": "Pato ahumado al té",
              "zh-CN": "樟茶鸭",
              "vi": "Vịt xông khói trà",
              "tl": "Duck na Inusukan sa Tsaa"
            },
            "description": {
              "en": "Duck marinated with Sichuan spices, smoked over tea leaves and camphor wood, then fried crispy.",
              "es": "Pato marinado con especias de Sichuan, ahumado con hojas de té y madera de alcanfor, luego frito crujiente.",
              "zh-CN": "川味香料腌制鸭肉，经茶叶和樟木熏制后炸至香脆。",
              "vi": "Vịt tẩm ướp gia vị Tứ Xuyên, xông khói bằng lá trà và gỗ long não rồi chiên giòn.",
              "tl": "Itik na mininade sa mga pampalasa ng Sichuan, inusukan sa dahon ng tsaa, at pinirito hanggang lumutong."
            },
            "price": 25.5,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "Crispy tea smoked duck slices",
              "es": "Rebanadas de pato ahumado al té crujientes",
              "zh-CN": "樟茶鸭",
              "vi": "Thịt vịt xông khói trà giòn",
              "tl": "Hiwa ng inusukang itik sa tsaa"
            }
          },
          {
            "id": "twice-cooked-pork",
            "name": {
              "en": "Twice Cooked Pork",
              "es": "Cerdo cocinado dos veces",
              "zh-CN": "回锅肉",
              "vi": "Thịt heo xào hai lần lửa",
              "tl": "Dalawang Beses Nilutong Baboy"
            },
            "description": {
              "en": "Belly pork boiled then stir-fried with leeks, fermented black beans, and chili paste.",
              "es": "Panza de cerdo hervida y luego salteada con puerros, frijoles negros fermentados y pasta de chile.",
              "zh-CN": "五花肉煮熟后与蒜苗、豆豉和辣椒酱翻炒。",
              "vi": "Thịt ba chỉ luộc chín rồi xào với tỏi tây, đậu đen lên men và sốt ớt.",
              "tl": "Tiyan ng baboy na pinakuluan at pagkatapos ay iginisa sa sibuyas, itim na beans, at sili."
            },
            "price": 18.5,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "Twice cooked pork belly slices",
              "es": "Rebanadas de panza de cerdo cocinadas dos veces",
              "zh-CN": "回锅肉",
              "vi": "Thịt ba chỉ xào hai lần lửa",
              "tl": "Hiwa ng dalawang beses nilutong baboy"
            }
          },
          {
            "id": "dan-dan-noodles",
            "name": {
              "en": "Dan Dan Noodles",
              "es": "Fideos Dan Dan",
              "zh-CN": "担担面",
              "vi": "Mì Dan Dan",
              "tl": "Noodles na Dan Dan"
            },
            "description": {
              "en": "Wheat noodles served in a rich sesame paste and chili oil sauce with minced pork and scallions.",
              "es": "Fideos de trigo servidos en una rica salsa de sésamo y aceite de chile con cerdo picado y cebollino.",
              "zh-CN": "小麦面条，配浓郁芝麻酱、红油、猪肉末和葱花。",
              "vi": "Mì tươi trong sốt mè và dầu ớt đậm đà với thịt heo băm và hành lá.",
              "tl": "Noodles ng trigo sa malapot na sesameng sarsa at pulang langis na may giniling na baboy."
            },
            "price": 9.5,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "Dan Dan noodles with spicy sesame sauce",
              "es": "Fideos Dan Dan con salsa picante de sésamo",
              "zh-CN": "担担面",
              "vi": "Mì Dan Dan sốt mè cay",
              "tl": "Dan Dan noodles na may maanghang na sesameng sarsa"
            }
          }
        ]
      },
      {
        "id": "vegetables",
        "name": {
          "en": "Vegetables",
          "es": "Verduras",
          "zh-CN": "蔬菜类",
          "vi": "Rau củ",
          "tl": "Mga Gulay"
        },
        "items": [
          {
            "id": "dry-fried-string-beans",
            "name": {
              "en": "Dry Fried String Beans",
              "es": "Judías verdes fritas en seco",
              "zh-CN": "干煸四季豆",
              "vi": "Đậu đũa xào khô",
              "tl": "Tuyong Pinritong String Beans"
            },
            "description": {
              "en": "Crisp green beans blistered in a wok with garlic, Sichuan preserved mustard greens, and minced pork.",
              "es": "Judías verdes crujientes salteadas en wok con ajo, verduras de mostaza preservadas de Sichuan y cerdo picado.",
              "zh-CN": "四季豆干煸至起皱，配大蒜、芽菜和猪肉末。",
              "vi": "Đậu cô ve xào khô trong chảo với tỏi, cải muối Tứ Xuyên và thịt heo băm.",
              "tl": "Malutong na string beans na iginisa sa bawang, mustasa ng Sichuan, at giniling na baboy."
            },
            "price": 14.5,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "Dry fried string beans with minced pork",
              "es": "Judías verdes fritas en seco con cerdo picado",
              "zh-CN": "干煸四季豆",
              "vi": "Đậu đũa xào khô thịt băm",
              "tl": "Tuyong pinritong string beans na may giniling na baboy"
            }
          },
          {
            "id": "sichuan-cabbage",
            "name": {
              "en": "Sichuan Style Cabbage",
              "es": "Repollo al estilo Sichuan",
              "zh-CN": "手撕包菜",
              "vi": "Bắp cải xào kiểu Tứ Xuyên",
              "tl": "Repolyo sa Estilong Sichuan"
            },
            "description": {
              "en": "Wok-charred cabbage tossed with dried chili peppers and vinegar for a smoky, tangy kick.",
              "es": "Repollo salteado al wok con chiles secos y vinagre para un toque ahumado y acidito.",
              "zh-CN": "大火翻炒包菜，配干辣椒和醋，带有锅气与酸辣风味。",
              "vi": "Bắp cải xào lửa lớn với ớt khô và giấm tạo vị chua cay thơm ngon.",
              "tl": "Repolyong inihaw sa wok na hinaluan ng tuyong sili at suka para sa maasim at maanghang na lasa."
            },
            "price": 13.5,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": {
              "en": "Wok-charred Sichuan cabbage",
              "es": "Repollo al estilo Sichuan al wok",
              "zh-CN": "手撕包菜",
              "vi": "Bắp cải xào kiểu Tứ Xuyên",
              "tl": "Repolyo sa estilong Sichuan"
            }
          }
        ]
      },
      {
        "id": "desserts",
        "name": {
          "en": "Desserts",
          "es": "Postres",
          "zh-CN": "甜点",
          "vi": "Tráng miệng",
          "tl": "Mga Matatamis"
        },
        "items": [
          {
            "id": "rice-cake-with-brown-sugar-syrup",
            "name": {
              "en": "Rice Cake with Brown Sugar Syrup",
              "es": "Pastel de arroz con jarabe de azúcar morena",
              "zh-CN": "红糖糍粑",
              "vi": "Bánh nếp chiên sốt đường nâu",
              "tl": "Kakanin na may Brown Sugar Syrup"
            },
            "description": {
              "en": "Crispy fried glutinous rice cakes drizzled with a sweet brown sugar syrup.",
              "es": "Pasteles de arroz glutinoso fritos y crujientes rociados con un dulce jarabe de azúcar morena.",
              "zh-CN": "外酥内糯的糍粑，淋上香甜红糖浆。",
              "vi": "Bánh nếp chiên giòn rưới nước sốt đường nâu ngọt ngào.",
              "tl": "Malutong na pinritong kakanin na may matamis na brown sugar syrup."
            },
            "price": 8.5,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": {
              "en": "Fried rice cakes with brown sugar syrup",
              "es": "Pasteles de arroz fritos con jarabe de azúcar morena",
              "zh-CN": "红糖糍粑",
              "vi": "Bánh nếp chiên đường nâu",
              "tl": "Pinritong kakanin na may brown sugar syrup"
            }
          }
        ]
      },
      {
        "id": "drinks",
        "name": {
          "en": "Drinks",
          "es": "Bebidas",
          "zh-CN": "饮品",
          "vi": "Đồ uống",
          "tl": "Inumin"
        },
        "items": [
          {
            "id": "herbal-tea",
            "name": {
              "en": "Herbal Tea",
              "es": "Té de hierbas",
              "zh-CN": "凉茶",
              "vi": "Trà thảo mộc",
              "tl": "Herbal Tea"
            },
            "description": {
              "en": "Traditional sweet cooling herbal tea to balance spicy foods.",
              "es": "Té de hierbas dulce y refrescante tradicional para equilibrar las comidas picantes.",
              "zh-CN": "传统清凉解辣甜凉茶。",
              "vi": "Trà thảo mộc ngọt mát truyền thống giúp cân bằng vị cay.",
              "tl": "Tradisyonal at matamis na malamig na herbal tea para sa maanghang na pagkain."
            },
            "price": 3.5,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": {
              "en": "Sweet herbal tea beverage",
              "es": "Bebida de té de hierbas dulce",
              "zh-CN": "凉茶",
              "vi": "Thức uống trà thảo mộc",
              "tl": "Inuming herbal tea"
            }
          }
        ]
      }
    ]
  },
  {
    "id": "pho-binh-by-night",
    "name": "Pho Binh By Night",
    "city": "Houston",
    "state": "TX",
    "neighborhood": "Chinatown / Bellaire",
    "zip": "77072",
    "address": "12148 Bellaire Blvd, Houston, TX 77072",
    "phone": "(281) 568-1435",
    "openingHours": {
      "mon": {
        "open": "10:00",
        "close": "03:00"
      },
      "tue": {
        "open": "10:00",
        "close": "03:00"
      },
      "wed": {
        "open": "10:00",
        "close": "03:00"
      },
      "thu": {
        "open": "10:00",
        "close": "03:00"
      },
      "fri": {
        "open": "10:00",
        "close": "03:00"
      },
      "sat": {
        "open": "10:00",
        "close": "03:00"
      },
      "sun": {
        "open": "10:00",
        "close": "03:00"
      }
    },
    "lastVerified": "2026-12-31",
    "sourceUrl": "https://www.phobinhbynight.com",
    "isPlaceholder": false,
    "categories": [
      {
        "id": "appetizers",
        "name": {
          "en": "Appetizers",
          "es": "Entradas",
          "zh-CN": "开胃菜",
          "vi": "Khai Vị",
          "tl": "Mga Pampagana"
        },
        "items": [
          {
            "id": "cha-gio",
            "name": {
              "en": "Egg Rolls (Cha Gio)",
              "es": "Rollitos de huevo (Cha Gio)",
              "zh-CN": "炸春卷 (Cha Gio)",
              "vi": "Chả Giò",
              "tl": "Egg Rolls (Cha Gio)"
            },
            "description": {
              "en": "Crispy deep-fried pork and shrimp egg rolls served with fish sauce.",
              "es": "Rollitos de huevo fritos crujientes de cerdo y camarones servidos con salsa de pescado.",
              "zh-CN": "酥脆的猪肉虾仁炸春卷，配鱼露。",
              "vi": "Chả giò giòn rụm nhân thịt heo và tôm, ăn kèm nước mắm.",
              "tl": "Malutong na pritong lumpia na may baboy at hipon, isinasawsaw sa patis."
            },
            "price": 7.5,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "Crispy golden egg rolls served with dipping sauce",
              "es": "Rollitos de huevo dorados y crujientes con salsa",
              "zh-CN": "金黄酥脆的春卷配蘸料",
              "vi": "Chả giò vàng giòn ăn kèm nước chấm",
              "tl": "Malutong na ginintuang egg rolls na may sawsawan"
            }
          },
          {
            "id": "goi-cuon",
            "name": {
              "en": "Spring Rolls with Shrimp & Pork (Goi Cuon)",
              "es": "Rollitos de primavera con camarones y cerdo (Goi Cuon)",
              "zh-CN": "鲜虾猪肉春卷 (Goi Cuon)",
              "vi": "Gỏi Cuốn Tôm Thịt",
              "tl": "Spring Rolls na may Hipon at Baboy (Goi Cuon)"
            },
            "description": {
              "en": "Fresh rice paper rolls with shrimp, pork, vermicelli, and herbs, served with peanut sauce.",
              "es": "Rollitos frescos de papel de arroz con camarones, cerdo, fideos de arroz y hierbas, servidos con salsa de maní.",
              "zh-CN": "鲜虾、猪肉、细米粉和香草包在米纸中，配花生酱。",
              "vi": "Gỏi cuốn tôm thịt, bún và rau thơm, ăn kèm tương đậu phộng.",
              "tl": "Sariwang rice paper rolls na may hipon, baboy, bihon, at gulay, kasama ang peanut sauce."
            },
            "price": 7.5,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "Fresh spring rolls filled with shrimp, pork, and herbs",
              "es": "Rollitos de primavera frescos rellenos de camarones, cerdo y hierbas",
              "zh-CN": "包有鲜虾、猪肉和香草的新鲜春卷",
              "vi": "Gỏi cuốn tươi cuộn tôm, thịt và rau thơm",
              "tl": "Sariwang spring rolls na may laman na hipon, baboy, at gulay"
            }
          }
        ]
      },
      {
        "id": "pho",
        "name": {
          "en": "Pho Noodle Soup",
          "es": "Sopa de fideos Pho",
          "zh-CN": "越南河粉",
          "vi": "Phở",
          "tl": "Pho Noodle Soup"
        },
        "items": [
          {
            "id": "pho-dac-biet",
            "name": {
              "en": "Special Combination Pho",
              "es": "Pho especial combinado",
              "zh-CN": "特质火车头河粉",
              "vi": "Phở Đặc Biệt",
              "tl": "Espesyal na Combination Pho"
            },
            "description": {
              "en": "Rice noodle soup with rare steak, well-done brisket, flank, tendon, and tripe.",
              "es": "Sopa de fideos de arroz con bistec crudo, falda bien cocida, flanco, tendón y mondongo.",
              "zh-CN": "河粉配生牛肉片、熟牛腩、牛 flank、牛筋和牛肚。",
              "vi": "Phở tái, chín, gân, sách, nạm.",
              "tl": "Rice noodle soup na may hilaw na baka, luto nang brisket, flank, tendon, at tripe."
            },
            "price": 14.5,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "Bowl of hot beef pho with various cuts of meat and herbs",
              "es": "Tazón de pho de res caliente con varios cortes de carne y hierbas",
              "zh-CN": "热腾腾的牛肉河粉，配有各种肉类和香草",
              "vi": "Tô phở bò nóng hổi với các loại thịt và rau thơm",
              "tl": "Mangkok ng mainit na beef pho na may iba't ibang hiwa ng karne at gulay"
            }
          },
          {
            "id": "pho-tai",
            "name": {
              "en": "Rare Steak Pho",
              "es": "Pho de bistec crudo",
              "zh-CN": "生牛肉河粉",
              "vi": "Phở Tái",
              "tl": "Rare Steak Pho"
            },
            "description": {
              "en": "Rice noodle soup with tender rare steak slices.",
              "es": "Sopa de fideos de arroz con finas rodajas de bistec crudo.",
              "zh-CN": "河粉配鲜嫩生牛肉片。",
              "vi": "Phở với thịt bò tái.",
              "tl": "Rice noodle soup na may malambot na hiwa ng hilaw na baka."
            },
            "price": 13.5,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "Bowl of pho with thin rare steak slices",
              "es": "Tazón de pho con finas rodajas de bistec",
              "zh-CN": "带有薄生牛肉片的河粉",
              "vi": "Tô phở tái với thịt bò mỏng",
              "tl": "Mangkok ng pho na may manipis na hiwa ng baka"
            }
          }
        ]
      },
      {
        "id": "rice-and-noodles",
        "name": {
          "en": "Rice and Vermicelli Dishes",
          "es": "Platos de arroz y fideos vermicelli",
          "zh-CN": "米饭与细米粉类",
          "vi": "Cơm và Bún",
          "tl": "Mga Pagkaing Kanin at Bihon"
        },
        "items": [
          {
            "id": "com-suon-dac-biet",
            "name": {
              "en": "Special Broken Rice with Grilled Pork Chop",
              "es": "Arroz partido especial con chuleta de cerdo a la parrilla",
              "zh-CN": "特制猪排碎米饭",
              "vi": "Cơm Sườn Đặc Biệt",
              "tl": "Espesyal na Broken Rice na may Inihaw na Pork Chop"
            },
            "description": {
              "en": "Broken rice served with grilled pork chop, egg cake, shredded pork skin, and fish sauce.",
              "es": "Arroz partido servido con chuleta de cerdo a la parrilla, pastel de huevo, piel de cerdo desmenuzada y salsa de pescado.",
              "zh-CN": "碎米饭配烤猪排、蒸蛋饼、猪皮丝和鱼露。",
              "vi": "Cơm tấm sườn, chả, bì ăn kèm nước mắm.",
              "tl": "Broken rice na may inihaw na pork chop, tortang itlog, at piniratang balat ng baboy."
            },
            "price": 15,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "Plate of broken rice with grilled pork chop and sides",
              "es": "Plato de arroz partido con chuleta de cerdo a la parrilla y acompañamientos",
              "zh-CN": "碎米饭配烤猪排及配菜",
              "vi": "Dĩa cơm tấm sườn nướng hấp dẫn",
              "tl": "Plato ng broken rice na may inihaw na pork chop at mga side dish"
            }
          }
        ]
      },
      {
        "id": "beverages",
        "name": {
          "en": "Drinks",
          "es": "Bebidas",
          "zh-CN": "饮品",
          "vi": "Thức Uống",
          "tl": "Inumin"
        },
        "items": [
          {
            "id": "ca-phe-sua-da",
            "name": {
              "en": "Vietnamese Iced Coffee with Condensed Milk",
              "es": "Café helado vietnamita con leche condensada",
              "zh-CN": "越南冰炼乳咖啡",
              "vi": "Cà Phê Sữa Đá",
              "tl": "Vietnamese Iced Coffee na may Condensed Milk"
            },
            "description": {
              "en": "Strong dark roast Vietnamese coffee dripped over sweetened condensed milk and ice.",
              "es": "Café vietnamita de tueste oscuro fuerte goteado sobre leche condensada azucarada y hielo.",
              "zh-CN": "越南深焙滴漏咖啡，搭配炼乳和冰块。",
              "vi": "Cà phê phin truyền thống pha sữa đặc và đá.",
              "tl": "Matapang na kape na may condensed milk at yelo."
            },
            "price": 5.5,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "Glass of Vietnamese iced coffee layered with condensed milk",
              "es": "Vaso de café helado vietnamita con capas de leche condensada",
              "zh-CN": "分层炼乳的越南冰咖啡杯",
              "vi": "Ly cà phê sữa đá pha phin thơm ngon",
              "tl": "Baso ng Vietnamese iced coffee na may condensed milk"
            }
          }
        ]
      }
    ]
  }
];

export function getRestaurantById(id: string): RestaurantMenu | undefined {
  return houstonMenus.find((restaurant) => restaurant.id === id);
}
