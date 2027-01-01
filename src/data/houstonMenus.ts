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
    "id": "pho-binh-by-night-houston",
    "name": "Pho Binh By Night",
    "city": "Houston",
    "state": "TX",
    "neighborhood": "Alief / Chinatown",
    "zip": "77072",
    "address": "12148 Bellaire Blvd, Houston, TX 77072",
    "phone": "(281) 530-7436",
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
    "sourceUrl": "https://www.phobinh.com",
    "isPlaceholder": false,
    "categories": [
      {
        "id": "appetizers",
        "name": {
          "en": "Appetizers",
          "es": "Entradas",
          "zh-CN": "开胃菜",
          "vi": "Khai vị",
          "tl": "Mga Pampagana"
        },
        "items": [
          {
            "id": "crispy-egg-rolls",
            "name": {
              "en": "Crispy Egg Rolls (Cha Gio)",
              "es": "Rollitos de Huevo Crujientes (Cha Gio)",
              "zh-CN": "香酥春卷 (Cha Gio)",
              "vi": "Chả Giò",
              "tl": "Crispy Egg Rolls (Cha Gio)"
            },
            "description": {
              "en": "Deep-fried pork and vegetable egg rolls served with fish sauce.",
              "es": "Rollitos de huevo fritos de cerdo y verduras servidos con salsa de pescado.",
              "zh-CN": "炸猪肉蔬菜春卷，配鱼露。",
              "vi": "Chả giò chiên giòn phục vụ kèm nước mắm.",
              "tl": "Pinirito at malutong na pork at vegetable egg rolls na hinahain na may kasamang fish sauce."
            },
            "price": 7.5,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": "Crispy golden fried egg rolls served with fresh herbs and dipping sauce"
          },
          {
            "id": "fresh-spring-rolls",
            "name": {
              "en": "Fresh Spring Rolls with Shrimp & Pork (Goi Cuon)",
              "es": "Rollitos de Primavera Frescos con Camarón y Cerdo (Goi Cuon)",
              "zh-CN": "鲜虾猪肉春卷 (Goi Cuon)",
              "vi": "Gỏi Cuốn Tôm Thịt",
              "tl": "Fresh Spring Rolls na may Hipon at Baboy (Goi Cuon)"
            },
            "description": {
              "en": "Rice paper wrapped with shrimp, sliced pork, vermicelli, and fresh herbs, served with peanut sauce.",
              "es": "Papel de arroz envuelto con camarón, cerdo en rodajas, fideos de arroz y hierbas frescas, servido con salsa de maní.",
              "zh-CN": "米纸包裹着鲜虾、切片猪肉、粉丝和新鲜香草，配花生酱。",
              "vi": "Bánh tráng cuốn tôm, thịt luộc, bún và rau thơm, ăn kèm tương đậu phộng.",
              "tl": "Rice paper na nakabalot sa hipon, hiwa-hiwang baboy, vermicelli, at sariwang gulay, hinahain na may peanut sauce."
            },
            "price": 7,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": "Fresh translucent spring rolls filled with shrimp, pork, and herbs, next to peanut dipping sauce"
          }
        ]
      },
      {
        "id": "pho-noodle-soup",
        "name": {
          "en": "Pho Noodle Soup",
          "es": "Sopa de Fideos Pho",
          "zh-CN": "越南河粉",
          "vi": "Phở",
          "tl": "Pho Noodle Soup"
        },
        "items": [
          {
            "id": "pho-dac-biet",
            "name": {
              "en": "Special Combination Pho (Pho Dac Biet)",
              "es": "Pho Especial Combinado (Pho Dac Biet)",
              "zh-CN": "招牌综合河粉 (Pho Dac Biet)",
              "vi": "Phở Đặc Biệt",
              "tl": "Special Combination Pho (Pho Dac Biet)"
            },
            "description": {
              "en": "Rice noodle soup with rare steak, well-done brisket, flank, tendon, tripe, and beef meatballs.",
              "es": "Sopa de fideos de arroz con bistec crudo, falda bien cocida, flanco, tendón, callo y albóndigas de res.",
              "zh-CN": "河粉配生牛肉眼、熟牛腩、牛 flank、牛筋、牛肚和牛肉丸。",
              "vi": "Phở bò tái, nạm, gân, sách, viên.",
              "tl": "Rice noodle soup na may hilaw na karne, brisket, flank, tendon, tripe, at beef meatballs."
            },
            "price": 14.5,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": "Hot bowl of Vietnamese pho soup with sliced beef, herbs, and rice noodles"
          },
          {
            "id": "pho-tai",
            "name": {
              "en": "Rare Steak Pho (Pho Tai)",
              "es": "Pho de Bistec Crudo (Pho Tai)",
              "zh-CN": "生牛肉河粉 (Pho Tai)",
              "vi": "Phở Tái",
              "tl": "Rare Steak Pho (Pho Tai)"
            },
            "description": {
              "en": "Traditional beef broth with rice noodles and tender slices of rare flank steak.",
              "es": "Caldo de res tradicional con fideos de arroz y tiernas rodajas de bistec crudo.",
              "zh-CN": "传统牛肉高汤配河粉和嫩生牛肉片。",
              "vi": "Phở bò tái truyền thống.",
              "tl": "Tradisyunal na sabaw ng baka na may rice noodles at manipis na hiwa ng hilaw na karne."
            },
            "price": 13.5,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": "Bowl of Pho Tai topped with sliced rare beef and green onions"
          }
        ]
      },
      {
        "id": "rice-and-vermicelli",
        "name": {
          "en": "Rice & Vermicelli Dishes",
          "es": "Platos de Arroz y Fideos Vermicelli",
          "zh-CN": "米饭与细米粉面类",
          "vi": "Cơm và Bún",
          "tl": "Mga Pagkaing Kanin at Vermicelli"
        },
        "items": [
          {
            "id": "com-tam-suon-nuong",
            "name": {
              "en": "Broken Rice with Grilled Pork Chop (Com Tam Suon Nuong)",
              "es": "Arroz Roto con Chuleta de Cerdo Asada (Com Tam Suon Nuong)",
              "zh-CN": "碎米饭配烤猪排 (Com Tam Suon Nuong)",
              "vi": "Cơm Tấm Sườn Nướng",
              "tl": "Broken Rice na may Grilled Pork Chop (Com Tam Suon Nuong)"
            },
            "description": {
              "en": "Vietnamese broken rice served with a savory grilled pork chop, pickled vegetables, and fish sauce.",
              "es": "Arroz roto vietnamita servido con una sabrosa chuleta de cerdo a la parrilla, verduras encurtidas y salsa de pescado.",
              "zh-CN": "越南碎米饭，配美味烤猪排、腌制蔬菜和鱼露。",
              "vi": "Cơm tấm sườn nướng thơm lừng ăn kèm đồ chua và nước mắm.",
              "tl": "Vietnamese broken rice na hinahain na may masarap na grilled pork chop, pickled vegetables, at fish sauce."
            },
            "price": 15,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": "Broken rice plate with a charred grilled pork chop and pickled vegetables"
          },
          {
            "id": "bun-thit-nuong-cha-gio",
            "name": {
              "en": "Vermicelli with Grilled Pork & Egg Rolls (Bun Thit Nuong Cha Gio)",
              "es": "Vermicelli con Cerdo Asado y Rollitos de Huevo (Bun Thit Nuong Cha Gio)",
              "zh-CN": "细米粉配烤猪肉与春卷 (Bun Thit Nuong Cha Gio)",
              "vi": "Bún Thịt Nướng Chả Giò",
              "tl": "Vermicelli na may Grilled Pork at Egg Rolls (Bun Thit Nuong Cha Gio)"
            },
            "description": {
              "en": "Vermicelli noodles topped with grilled pork, crispy egg rolls, peanuts, fresh herbs, and fish sauce.",
              "es": "Fideos vermicelli con cerdo asado, rollitos de huevo crujientes, maní, hierbas frescas y salsa de pescado.",
              "zh-CN": "粉丝配烤猪肉、香酥春卷、花生、新鲜香草和鱼露。",
              "vi": "Bún thịt nướng chả giò chan nước mắm chua ngọt.",
              "tl": "Vermicelli noodles na may grilled pork, crispy egg rolls, mani, sariwang gulay, at fish sauce."
            },
            "price": 14.5,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": "Bowl of vermicelli noodles with sliced grilled pork, egg rolls, and herbs"
          }
        ]
      },
      {
        "id": "beverages",
        "name": {
          "en": "Beverages",
          "es": "Bebidas",
          "zh-CN": "饮品",
          "vi": "Giải khát",
          "tl": "Mga Inumin"
        },
        "items": [
          {
            "id": "vietnamese-iced-coffee",
            "name": {
              "en": "Vietnamese Iced Coffee (Ca Phe Sua Da)",
              "es": "Café Helado Vietnamita (Ca Phe Sua Da)",
              "zh-CN": "越南冰咖啡 (Ca Phe Sua Da)",
              "vi": "Cà Phê Sữa Đá",
              "tl": "Vietnamese Iced Coffee (Ca Phe Sua Da)"
            },
            "description": {
              "en": "Strong dark roast coffee dripped with sweetened condensed milk over ice.",
              "es": "Café oscuro de tueste fuerte goteado con leche condensada azucarada sobre hielo.",
              "zh-CN": "浓郁深焙滴漏咖啡，加炼乳和冰块。",
              "vi": "Cà phê phin truyền thống pha sữa đặc có đường và đá.",
              "tl": "Matapang na kape na hinaluan ng condensed milk at yelo."
            },
            "price": 5.25,
            "dietaryTags": [
              "vegetarian",
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": "Glass of layered Vietnamese iced coffee with dark coffee and condensed milk"
          },
          {
            "id": "fresh-squeezed-lemonade",
            "name": {
              "en": "Fresh Squeezed Lemonade (Da Chanh)",
              "es": "Limonada Exprimida Fresca (Da Chanh)",
              "zh-CN": "鲜榨柠檬汁 (Da Chanh)",
              "vi": "Nước Chanh Tươi",
              "tl": "Fresh Squeezed Lemonade (Da Chanh)"
            },
            "description": {
              "en": "Refreshing sweet and sour fresh squeezed lemonade over ice.",
              "es": "Limonada fresca agridulce refrescante sobre hielo.",
              "zh-CN": "清爽酸甜的冰镇鲜榨柠檬汁。",
              "vi": "Nước chanh tươi vắt nguyên chất giải khát.",
              "tl": "Malamig at nakakarereshing sariwang katas ng limon na may yelo."
            },
            "price": 4.5,
            "dietaryTags": [
              "vegan",
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": "Glass of fresh squeezed lemonade garnished with a lemon slice"
          }
        ]
      }
    ]
  },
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
    "lastVerified": "2027-01-01",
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
            "id": "guacamole",
            "name": {
              "en": "Guacamole",
              "es": "Guacamole",
              "zh-CN": "牛油果酱",
              "vi": "Sốt bơ guacamole",
              "tl": "Guacamole"
            },
            "description": {
              "en": "Traditional guacamole prepared tableside or fresh to order with chicharrones and warm tortilla chips.",
              "es": "Guacamole tradicional preparado en la mesa o fresco al momento con chicharrones y totopos calientes.",
              "zh-CN": "传统牛油果酱，配有猪皮脆和温热的玉米片。",
              "vi": "Sốt bơ truyền thống phục vụ kèm tóp mỡ và bánh tráng ngô giòn ấm.",
              "tl": "Tradisyunal na guacamole na may mga chicharron at mainit na tortilla chips."
            },
            "price": 18,
            "dietaryTags": [
              "gluten-free",
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": {
              "en": "Guacamole with chicharrones and warm tortilla chips",
              "es": "Guacamole con chicharrones y totopos calientes",
              "zh-CN": "配有猪皮脆和温热玉米片的牛油果酱",
              "vi": "Sốt bơ guacamole kèm tóp mỡ và bánh tráng ngô ấm",
              "tl": "Guacamole na may mga chicharron at mainit na tortilla chips"
            }
          },
          {
            "id": "ceviche-de-pescado",
            "name": {
              "en": "Ceviche de Pescado",
              "es": "Ceviche de Pescado",
              "zh-CN": "青柠腌鱼",
              "vi": "Gỏi cá hồi/cá sống",
              "tl": "Ceviche de Pescado"
            },
            "description": {
              "en": "Fresh fish cured in lime juice with red onion, serrano chile, cilantro, and avocado.",
              "es": "Pescado fresco curado en jugo de limón con cebolla morada, chile serrano, cilantro y aguacate.",
              "zh-CN": "新鲜鱼肉用青柠汁腌制，配红洋葱、塞拉诺辣椒、香菜和牛油果。",
              "vi": "Cá tươi ướp nước chanh với hành tím, ớt serrano, ngò rí và bơ.",
              "tl": "Sariwang isda na binabad sa katas ng dayap na may pulang sibuyas, sili, cilantro, at abukado."
            },
            "price": 22,
            "dietaryTags": [
              "gluten-free",
              "seafood"
            ],
            "imageUrl": null,
            "imageAlt": {
              "en": "Ceviche de Pescado with lime, red onion, and avocado",
              "es": "Ceviche de Pescado con limón, cebolla morada y aguacate",
              "zh-CN": "青柠红洋葱牛油果腌鱼",
              "vi": "Gỏi cá Ceviche de Pescado với chanh, hành tím và bơ",
              "tl": "Ceviche de Pescado na may dayap, pulang sibuyas, at abukado"
            }
          },
          {
            "id": "oatmeal-tamal",
            "name": {
              "en": "Tamal de Elote",
              "es": "Tamal de Elote",
              "zh-CN": "玉米粉蒸肉",
              "vi": "Bánh tamal ngô",
              "tl": "Tamal de Elote"
            },
            "description": {
              "en": "Sweet corn tamal with crema fresca and fresh cheese.",
              "es": "Tamal de elote dulce con crema fresca y queso fresco.",
              "zh-CN": "甜玉米粉蒸肉，配新鲜奶油和鲜奶酪。",
              "vi": "Bánh tamal ngô ngọt với kem tươi và phô mai tươi.",
              "tl": "Matamis na corn tamal na may crema fresca at sariwang keso."
            },
            "price": 14,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": {
              "en": "Sweet corn tamal with crema fresca and fresh cheese",
              "es": "Tamal de elote dulce con crema fresca y queso fresco",
              "zh-CN": "配新鲜奶油和鲜奶酪的甜玉米粉蒸肉",
              "vi": "Bánh tamal ngô ngọt với kem tươi và phô mai tươi",
              "tl": "Matamis na corn tamal na may crema fresca at sariwang keso"
            }
          }
        ]
      },
      {
        "id": "platos-fuertes",
        "name": {
          "en": "Platos Fuertes",
          "es": "Platos Fuertes",
          "zh-CN": "主菜",
          "vi": "Món chính",
          "tl": "Mga Pangunahing Pinggan"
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
            "price": 34,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": {
              "en": "Crisp slow-roasted suckling pig with habanero salsa",
              "es": "Lechón crujiente horneado lentamente con salsa de habanero",
              "zh-CN": "香脆慢烤乳猪配哈瓦那辣椒酱",
              "vi": "Thịt heo sữa quay giòn chậm kèm sốt habanero",
              "tl": "Malutong at mabagal na iniihaw na biik na may habanero salsa"
            }
          },
          {
            "id": "pato-pibil",
            "name": {
              "en": "Pato Pibil",
              "es": "Pato Pibil",
              "zh-CN": "烤鸭",
              "vi": "Vịt Pibil",
              "tl": "Pato Pibil"
            },
            "description": {
              "en": "Slow-roasted duck wrapped in banana leaves, achiote, pickled red onion, black bean puree.",
              "es": "Pato horneado lentamente envuelto en hojas de plátano, achiote, cebolla morada en escabeche, puré de frijol negro.",
              "zh-CN": "香蕉叶慢烤鸭肉，配胭脂树红、腌红洋葱和黑豆泥。",
              "vi": "Vịt quay chậm gói lá chuối, xốt achiote, hành tím ngâm chua, sốt đậu đen nhuyễn.",
              "tl": "Mabagal na inihaw na pato na nakabalot sa dahon ng saging, achiote, atsarang pulang sibuyas, purong itim na sitaw."
            },
            "price": 36,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": {
              "en": "Slow-roasted duck wrapped in banana leaves with black bean puree",
              "es": "Pato horneado lentamente envuelto en hojas de plátano con puré de frijol negro",
              "zh-CN": "香蕉叶慢烤鸭配黑豆泥",
              "vi": "Vịt quay chậm gói lá chuối với sốt đậu đen nhuyễn",
              "tl": "Mabagal na inihaw na pato na nakabalot sa dahon ng saging na may purong itim na sitaw"
            }
          },
          {
            "id": "huachinango-a-la-veracruzana",
            "name": {
              "en": "Huachinango a la Veracruzana",
              "es": "Huachinango a la Veracruzana",
              "zh-CN": "韦拉克鲁斯风味红鱼",
              "vi": "Cá hồng sốt Veracruz",
              "tl": "Huachinango a la Veracruzana"
            },
            "description": {
              "en": "Pan-roasted Gulf red snapper with tomato, capers, olives, güero chiles, rice.",
              "es": "Huachinango del Golfo rostizado a la sartén con jitomate, alcaparras, aceitunas, chiles güeros, arroz.",
              "zh-CN": "煎海湾红鲷鱼，配番茄、酸豆、橄榄、绿辣椒和米饭。",
              "vi": "Cá hồng vịnh Mexico áp chảo với cà chua, nụ bạch hoa, ô liu, ớt güero, cơm.",
              "tl": "Pan-roasted Gulf red snapper na may kamatis, capers, olives, güero chiles, kanin."
            },
            "price": 38,
            "dietaryTags": [
              "gluten-free",
              "seafood"
            ],
            "imageUrl": null,
            "imageAlt": {
              "en": "Pan-roasted Gulf red snapper with tomatoes and capers",
              "es": "Huachinango del Golfo rostizado a la sartén con jitomate y alcaparras",
              "zh-CN": "煎海湾红鲷鱼配番茄和酸豆",
              "vi": "Cá hồng vịnh Mexico áp chảo với cà chua và nụ bạch hoa",
              "tl": "Pan-roasted Gulf red snapper na may kamatis at capers"
            }
          }
        ]
      },
      {
        "id": "postres",
        "name": {
          "en": "Postres",
          "es": "Postres",
          "zh-CN": "甜点",
          "vi": "Món tráng miệng",
          "tl": "Mga Dessert"
        },
        "items": [
          {
            "id": "pastel-de-tres-leches",
            "name": {
              "en": "Pastel de Tres Leches",
              "es": "Pastel de Tres Leches",
              "zh-CN": "三奶蛋糕",
              "vi": "Bánh ba loại sữa",
              "tl": "Pastel de Tres Leches"
            },
            "description": {
              "en": "Traditional three-milk sponge cake with fresh berries and cajeta.",
              "es": "Tradicional pastel de tres leches con bayas frescas y cajeta.",
              "zh-CN": "传统三奶海绵蛋糕，配新鲜浆果和焦糖酱。",
              "vi": "Bánh bông lan ba loại sữa truyền thống với dâu tươi và sốt kẹo sữa cajeta.",
              "tl": "Tradisyunal na tatlong-gatas na esponghang cake na may sariwang berry at cajeta."
            },
            "price": 12,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": {
              "en": "Traditional three-milk sponge cake with fresh berries",
              "es": "Tradicional pastel de tres leches con bayas frescas",
              "zh-CN": "配新鲜浆果的三奶海绵蛋糕",
              "vi": "Bánh bông lan ba loại sữa với dâu tươi",
              "tl": "Tradisyunal na tatlong-gatas na esponghang cake na may sariwang berry"
            }
          },
          {
            "id": "churros-rellenos",
            "name": {
              "en": "Churros Rellenos",
              "es": "Churros Rellenos",
              "zh-CN": "夹心吉事果",
              "vi": "Bánh churros nhân",
              "tl": "Churros Rellenos"
            },
            "description": {
              "en": "Crispy fried dough filled with cajeta, served with Mexican chocolate dipping sauce.",
              "es": "Masa frita crujiente rellena de cajeta, servida con salsa de chocolate mexicano.",
              "zh-CN": "酥脆炸面团填入焦糖，配墨西哥热巧克力蘸酱。",
              "vi": "Bánh rán giòn nhân kẹo sữa cajeta, phục vụ kèm sốt sô cô la Mexico.",
              "tl": "Malutong na pritong minasa na may laman na cajeta, na isinasawsaw sa mainit na tsokolateng Mehikano."
            },
            "price": 13,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": {
              "en": "Crispy fried dough filled with cajeta and chocolate sauce",
              "es": "Masa frita crujiente rellena de cajeta con salsa de chocolate",
              "zh-CN": "配焦糖和巧克力酱的酥脆夹心炸面团",
              "vi": "Bánh churros chiên giòn nhân cajeta kèm sốt sô cô la",
              "tl": "Malutong na pritong minasa na may laman na cajeta at tsokolateng sarsa"
            }
          }
        ]
      },
      {
        "id": "bebidas",
        "name": {
          "en": "Beverages",
          "es": "Bebidas",
          "zh-CN": "饮料",
          "vi": "Đồ uống",
          "tl": "Mga Inumin"
        },
        "items": [
          {
            "id": "margarita-tradicional",
            "name": {
              "en": "Hugo's Margarita",
              "es": "Margarita de Hugo",
              "zh-CN": "雨果招牌玛格丽特",
              "vi": "Margarita Hugo's",
              "tl": "Hugo's Margarita"
            },
            "description": {
              "en": "100% Agave tequila, fresh lime juice, orange liqueur, agave nectar.",
              "es": "Tequila 100% de agave, jugo de limón fresco, licor de naranja, néctar de agave.",
              "zh-CN": "100%龙舌兰酒，鲜青柠汁，橙味利口酒，龙舌兰花蜜。",
              "vi": "Rượu tequila 100% agave, nước cốt chanh tươi, rượu mùi cam, mật hoa agave.",
              "tl": "100% Agave tequila, sariwang katas ng dayap, orange liqueur, agave nectar."
            },
            "price": 16,
            "dietaryTags": [
              "gluten-free",
              "vegan",
              "alcohol"
            ],
            "imageUrl": null,
            "imageAlt": {
              "en": "Hugo's Margarita with 100% agave tequila and lime",
              "es": "Margarita de Hugo con tequila 100% de agave y limón",
              "zh-CN": "雨果招牌玛格丽特，含100%龙舌兰酒和青柠",
              "vi": "Margarita Hugo's với rượu tequila 100% agave và chanh",
              "tl": "Hugo's Margarita na may 100% agave tequila at dayap"
            }
          },
          {
            "id": "aguas-frescas",
            "name": {
              "en": "Agua Fresca of the Day",
              "es": "Agua Fresca del Día",
              "zh-CN": "每日鲜榨果汁",
              "vi": "Nước trái cây tươi trong ngày",
              "tl": "Agua Fresca ng Araw"
            },
            "description": {
              "en": "Refreshing house-made artisanal fresh fruit beverage.",
              "es": "Refrescante bebida artesanal de fruta fresca hecha en casa.",
              "zh-CN": "清爽的自制手工新鲜水果饮料。",
              "vi": "Đồ uống trái cây tươi làm thủ công nhà làm giải khát.",
              "tl": "Naka-refresh na gawang-bahay na sariwang prutas na inumin."
            },
            "price": 6,
            "dietaryTags": [
              "gluten-free",
              "vegan"
            ],
            "imageUrl": null,
            "imageAlt": {
              "en": "Refreshing house-made artisanal fresh fruit beverage",
              "es": "Refrescante bebida artesanal de fruta fresca hecha en casa",
              "zh-CN": "清爽的自制手工新鲜水果饮料",
              "vi": "Đồ uống trái cây tươi làm thủ công giải khát",
              "tl": "Naka-refresh na gawang-bahay na sariwang prutas na inumin"
            }
          }
        ]
      }
    ]
  },
  {
    "id": "truth-bbq-houston",
    "name": "Truth BBQ",
    "city": "Houston",
    "state": "TX",
    "neighborhood": "Greater Heights",
    "zip": "77007",
    "address": "110 S Heights Blvd, Houston, TX 77007",
    "phone": "(832) 835-0001",
    "openingHours": {
      "mon": {
        "open": "11:00",
        "close": "16:00"
      },
      "tue": {
        "open": "11:00",
        "close": "16:00"
      },
      "wed": {
        "open": "11:00",
        "close": "16:00"
      },
      "thu": {
        "open": "11:00",
        "close": "16:00"
      },
      "fri": {
        "open": "11:00",
        "close": "16:00"
      },
      "sat": {
        "open": "11:00",
        "close": "16:00"
      },
      "sun": {
        "open": "11:00",
        "close": "16:00"
      }
    },
    "lastVerified": "2027-01-01",
    "sourceUrl": "https://truthbbq.com",
    "isPlaceholder": false,
    "categories": [
      {
        "id": "meats-by-the-pound",
        "name": {
          "en": "Meats by the Pound",
          "es": "Carnes por libra",
          "zh-CN": "按磅计重肉类",
          "vi": "Thịt tính theo pound",
          "tl": "Karne Kada Pusta"
        },
        "items": [
          {
            "id": "prime-brisket",
            "name": {
              "en": "Prime Brisket",
              "es": "Brisket Prime",
              "zh-CN": "特级牛胸肉",
              "vi": "Thịt ức bò thượng hạng",
              "tl": "Prime Brisket"
            },
            "description": {
              "en": "Central Texas style slow-smoked prime beef brisket with salt and pepper crust.",
              "es": "Brisket de res prime ahumado lentamente al estilo del centro de Texas con costra de sal y pimienta.",
              "zh-CN": "德州中部风味慢熏特级牛胸肉，带有盐和黑胡椒外壳。",
              "vi": "Thịt ức bò thượng hạng xông khói chậm kiểu miền trung Texas với lớp vỏ muối tiêu.",
              "tl": "Central Texas style mabagal na inusukang prime beef brisket na may asin at paminta."
            },
            "price": 36,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": {
              "en": "Sliced prime smoked brisket",
              "es": "Brisket ahumado prime en rebanadas",
              "zh-CN": "切片特级牛胸肉",
              "vi": "Thịt ức bò xông khói thái lát",
              "tl": "Hiniwang prime smoked brisket"
            }
          },
          {
            "id": "pulled-pork",
            "name": {
              "en": "Pulled Pork",
              "es": "Cerdo Desmenuzado",
              "zh-CN": "手撕猪肉",
              "vi": "Thịt heo xé phay",
              "tl": "Pulled Pork"
            },
            "description": {
              "en": "Tender hickory-smoked pork shoulder, hand-pulled.",
              "es": "Hombro de cerdo tierno ahumado con nogal, desmenuzado a mano.",
              "zh-CN": "山核桃木慢熏嫩猪肩肉，手工撕碎。",
              "vi": "Vai heo xông khói gỗ hickory mềm, được xé bằng tay.",
              "tl": "Malambot na hickory-smoked na balikat ng baboy, ginayat sa kamay."
            },
            "price": 24,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": {
              "en": "Smoked pulled pork",
              "es": "Cerdo desmenuzado ahumado",
              "zh-CN": "熏制手撕猪肉",
              "vi": "Thịt heo xé xông khói",
              "tl": "Inusukang pulled pork"
            }
          },
          {
            "id": "pork-ribs",
            "name": {
              "en": "Pork Ribs",
              "es": "Costillas de Cerdo",
              "zh-CN": "猪排骨",
              "vi": "Sườn heo",
              "tl": "Pork Ribs"
            },
            "description": {
              "en": "St. Louis cut pork ribs rubbed with house spices and smoked to tender perfection.",
              "es": "Costillas de cerdo corte St. Louis frotadas con especias de la casa y ahumadas hasta quedar tiernas.",
              "zh-CN": "圣路易斯切法猪排，涂抹秘制香料熏至软嫩。",
              "vi": "Sườn heo cắt kiểu St. Louis ướp gia vị nhà làm và xông khói mềm thơm.",
              "tl": "St. Louis cut pork ribs na may pampalasa at inusuka hanggang lumambot."
            },
            "price": 28,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": {
              "en": "Smoked St. Louis pork ribs",
              "es": "Costillas de cerdo ahumadas estilo St. Louis",
              "zh-CN": "熏制圣路易斯排骨",
              "vi": "Sườn heo xông khói kiểu St. Louis",
              "tl": "Inusukang St. Louis pork ribs"
            }
          },
          {
            "id": "jalapeno-cheese-sausage",
            "name": {
              "en": "Jalapeño & Cheese Sausage",
              "es": "Salchicha de Jalapeño y Queso",
              "zh-CN": "墨西哥辣椒芝士香肠",
              "vi": "Xúc xích phô mai ớt Jalapeño",
              "tl": "Jalapeño & Cheese Sausage"
            },
            "description": {
              "en": "House-made coarse-ground sausage stuffed with fresh jalapeños and cheddar cheese.",
              "es": "Salchicha casera de molienda gruesa rellena de jalapeños frescos y queso cheddar.",
              "zh-CN": "自制粗磨香肠，内含新鲜墨西哥辣椒和切达干酪。",
              "vi": "Xúc xích xay thô nhà làm nhồi ớt jalapeño tươi và phô mai cheddar.",
              "tl": "Gawang-bahay na sausage na may sariwang jalapeño at kesong cheddar."
            },
            "price": 24,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": {
              "en": "Smoked jalapeño cheese sausage links",
              "es": "Enylaces de salchicha ahumada con jalapeño y queso",
              "zh-CN": "熏制墨西哥辣椒芝士香肠",
              "vi": "Xúc xích phô mai jalapeño xông khói",
              "tl": "Inusukang jalapeño cheese sausage"
            }
          },
          {
            "id": "turkey-breast",
            "name": {
              "en": "Turkey Breast",
              "es": "Pechuga de Pavo",
              "zh-CN": "火鸡胸肉",
              "vi": "Ức gà tây",
              "tl": "Turkey Breast"
            },
            "description": {
              "en": "Juicy, perfectly smoked turkey breast seasoned with black pepper and salt.",
              "es": "Pechuga de pavo jugosa y perfectamente ahumada sazonada con pimienta negra y sal.",
              "zh-CN": "多汁且熏制完美的火鸡胸肉，以黑胡椒和盐调味。",
              "vi": "Ức gà tây mọng nước, xông khói hoàn hảo tẩm ướp tiêu đen và muối.",
              "tl": "Makatas at inusukang dibdib ng turkey na may timplang itim na paminta at asin."
            },
            "price": 26,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": {
              "en": "Sliced smoked turkey breast",
              "es": "Pechuga de pavo ahumada en rebanadas",
              "zh-CN": "切片熏火鸡胸肉",
              "vi": "Ức gà tây xông khói thái lát",
              "tl": "Hiniwang inusukang turkey breast"
            }
          }
        ]
      },
      {
        "id": "sandwiches",
        "name": {
          "en": "Sandwiches",
          "es": "Sándwiches",
          "zh-CN": "三明治",
          "vi": "Bánh mì kẹp",
          "tl": "Mga Sandwich"
        },
        "items": [
          {
            "id": "the-truth-burger",
            "name": {
              "en": "The Truth Burger",
              "es": "La Hamburguesa Truth",
              "zh-CN": "真相汉堡",
              "vi": "Burger Truth",
              "tl": "The Truth Burger"
            },
            "description": {
              "en": "Smoked brisket patty topped with melted cheese, bacon, and house sauce on a toasted bun.",
              "es": "Hamburguesa de brisket ahumado cubierta con queso fundido, tocino y salsa de la casa en pan tostado.",
              "zh-CN": "熏制牛胸肉汉堡排，配融化芝士、培根和秘制酱汁，夹于烤面包中。",
              "vi": "Thịt burger ức bò xông khói phủ phô mai tan chảy, thịt xông khói và sốt nhà làm trên bánh mì nướng.",
              "tl": "Smoked brisket patty na may tinunaw na keso, bacon, at house sauce sa toasted bun."
            },
            "price": 16.5,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "Smoked brisket burger with cheese",
              "es": "Hamburguesa de brisket ahumado con queso",
              "zh-CN": "熏牛胸肉芝士汉堡",
              "vi": "Burger ức bò xông khói phô mai",
              "tl": "Smoked brisket burger na may keso"
            }
          },
          {
            "id": "chopped-beef-sandwich",
            "name": {
              "en": "Chopped Beef Sandwich",
              "es": "Sándwich de Carne Picada",
              "zh-CN": "碎牛肉三明治",
              "vi": "Bánh mì bò băm",
              "tl": "Chopped Beef Sandwich"
            },
            "description": {
              "en": "Chopped smoked brisket tossed in BBQ sauce served on a soft bun with pickles and onions.",
              "es": "Brisket ahumado picado mezclado en salsa BBQ servido en pan tierno con pepinillos y cebolla.",
              "zh-CN": "切碎的熏牛胸肉拌烧烤酱，配酸黄瓜和洋葱，夹在松软面包中。",
              "vi": "Thịt ức bò xông khói băm trộn sốt BBQ kẹp bánh mì mềm với dưa chuột muối và hành tây.",
              "tl": "Minadtong smoked brisket na hinaluan ng BBQ sauce sa malambot na tinapay na may pickles at sibuyas."
            },
            "price": 14.5,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "Chopped beef sandwich with pickles",
              "es": "Sándwich de carne picada con pepinillos",
              "zh-CN": "碎牛肉酸黄瓜三明治",
              "vi": "Bánh mì bò băm dưa chuột muối",
              "tl": "Chopped beef sandwich na may pickles"
            }
          }
        ]
      },
      {
        "id": "sides",
        "name": {
          "en": "Sides",
          "es": "Acompañamientos",
          "zh-CN": "配菜",
          "vi": "Món phụ",
          "tl": "Mga Palamuti"
        },
        "items": [
          {
            "id": "brisket-chili-baked-beans",
            "name": {
              "en": "Brisket Chili Baked Beans",
              "es": "Frijoles horneados con chile y brisket",
              "zh-CN": "牛胸肉辣味烤豆",
              "vi": "Đậu nướng thịt bò ớt",
              "tl": "Brisket Chili Baked Beans"
            },
            "description": {
              "en": "Rich baked beans slow-cooked with chunks of smoked brisket and savory chili spices.",
              "es": "Frijoles horneados ricos cocinados a fuego lento con trozos de brisket ahumado y especias de chile.",
              "zh-CN": "慢火熬煮的浓郁烤豆，加入大块熏牛胸肉和香辣调料。",
              "vi": "Đậu nướng đậm đà nấu chậm với từng miếng ức bò xông khói và gia vị ớt thơm ngon.",
              "tl": "Mayaman at minanang baked beans na niluto nang mabagal na may hiwa ng smoked brisket."
            },
            "price": 5.5,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "Baked beans with brisket chunks",
              "es": "Frijoles horneados con trozos de brisket",
              "zh-CN": "牛胸肉烤豆",
              "vi": "Đậu nướng thịt bò",
              "tl": "Baked beans na may brisket"
            }
          },
          {
            "id": "mac-and-cheese",
            "name": {
              "en": "Mac & Cheese",
              "es": "Macarrones con Queso",
              "zh-CN": "芝士通心粉",
              "vi": "Mì Ý sốt phô mai",
              "tl": "Mac & Cheese"
            },
            "description": {
              "en": "Creamy, multi-cheesy southern style macaroni pasta baked to bubbly perfection.",
              "es": "Pasta de macarrones cremosa al estilo sureño con múltiples quesos horneada a la perfección.",
              "zh-CN": "奶油浓郁、多重芝士的美式南方风味焗通心粉。",
              "vi": "Mì ống sốt phô mai béo ngậy kiểu miền Nam nướng thơm phức.",
              "tl": "Creamy at cheesy southern style macaroni pasta."
            },
            "price": 5.5,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": {
              "en": "Southern style cheesy macaroni",
              "es": "Macarrones con queso al estilo sureño",
              "zh-CN": "南方风味芝士通心粉",
              "vi": "Mì ống phô mai kiểu miền Nam",
              "tl": "Southern style cheesy macaroni"
            }
          },
          {
            "id": "potato-salad",
            "name": {
              "en": "Potato Salad",
              "es": "Ensalada de Papa",
              "zh-CN": "土豆沙拉",
              "vi": "Salad khoai tây",
              "tl": "Potato Salad"
            },
            "description": {
              "en": "Traditional creamy homestyle potato salad with mustard, eggs, and herbs.",
              "es": "Ensalada de papa casera tradicional y cremosa con mostaza, huevos y hierbas.",
              "zh-CN": "传统奶油家常土豆沙拉，配芥末、鸡蛋和香草。",
              "vi": "Salad khoai tây kiểu nhà làm truyền thống béo ngậy với mù tạt, trứng và rau thơm.",
              "tl": "Tradisyonal na creamy homestyle potato salad na may mustasa, itlog, at herbs."
            },
            "price": 5,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": {
              "en": "Homestyle creamy potato salad",
              "es": "Ensalada de papa cremosa casera",
              "zh-CN": "家常土豆沙拉",
              "vi": "Salad khoai tây béo ngậy",
              "tl": "Homestyle creamy potato salad"
            }
          },
          {
            "id": "collard-greens",
            "name": {
              "en": "Collard Greens",
              "es": "Hojas de Col Rizada",
              "zh-CN": "羽衣甘蓝叶",
              "vi": "Rau cải xanh nấu nhừ",
              "tl": "Collard Greens"
            },
            "description": {
              "en": "Slow-simmered collard greens seasoned with smoked pork and savory spices.",
              "es": "Hojas de col cocinadas a fuego lento sazonadas con cerdo ahumado y especias sabrosas.",
              "zh-CN": "慢火熬煮的羽衣甘蓝菜，用熏猪肉和美味香料调味。",
              "vi": "Rau cải xanh hầm chậm nêm gia vị thịt heo xông khói và gia vị thơm ngon.",
              "tl": "Mabagal na nilagang collard greens na tinimplahan ng inusukang baboy at pampalasa."
            },
            "price": 5,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "Slow cooked collard greens with pork",
              "es": "Hojas de col cocinadas a fuego lento con cerdo",
              "zh-CN": "猪肉炖羽衣甘蓝",
              "vi": "Rau cải xanh hầm thịt heo",
              "tl": "Nilagang collard greens na may baboy"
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
            "id": "banana-pudding",
            "name": {
              "en": "Famous Banana Pudding",
              "es": "Famoso Pudín de Banano",
              "zh-CN": "招牌香蕉布丁",
              "vi": "Chè chuối pudding nổi tiếng",
              "tl": "Famous Banana Pudding"
            },
            "description": {
              "en": "Rich and creamy southern banana pudding layered with fresh bananas and vanilla wafers.",
              "es": "Pudín de banano sureño rico y cremoso en capas con bananos frescos y galletas de vainilla.",
              "zh-CN": "浓郁绵密的南方风味香蕉布丁，层层叠有新鲜香蕉和香草威化饼干。",
              "vi": "Pudding chuối miền Nam béo ngậy xen kẽ chuối tươi và bánh quy vani.",
              "tl": "Mayaman at creamy southern banana pudding na may sariwang saging at vanilla wafers."
            },
            "price": 6.5,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": {
              "en": "Southern banana pudding with vanilla wafers",
              "es": "Pudín de banano sureño con galletas de vainilla",
              "zh-CN": "南方香蕉布丁",
              "vi": "Pudding chuối miền Nam",
              "tl": "Southern banana pudding"
            }
          },
          {
            "id": "bourbon-pecan-pie",
            "name": {
              "en": "Bourbon Pecan Pie",
              "es": "Pay de Pecanas con Bourbon",
              "zh-CN": "波本核桃派",
              "vi": "Bánh hồ đào rượu Bourbon",
              "tl": "Bourbon Pecan Pie"
            },
            "description": {
              "en": "Classic Texas pecan pie baked with a rich hint of Kentucky bourbon.",
              "es": "Clásico pay de pecanas de Texas horneado con un rico toque de bourbon de Kentucky.",
              "zh-CN": "经典德州核桃派，带有浓郁的肯塔基波本威士忌风味。",
              "vi": "Bánh hồ đào Texas cổ điển nướng với hương vị rượu Bourbon Kentucky đậm đà.",
              "tl": "Klasikong Texas pecan pie na may konting Kentucky bourbon."
            },
            "price": 7,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": {
              "en": "Slice of bourbon pecan pie",
              "es": "Rebanada de pay de pecanas con bourbon",
              "zh-CN": "波本核桃派切片",
              "vi": "Miếng bánh hồ đào bourbon",
              "tl": "Hiwa ng bourbon pecan pie"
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
            "id": "sweet-tea",
            "name": {
              "en": "Southern Sweet Tea",
              "es": "Té Dulce Sureño",
              "zh-CN": "南方甜茶",
              "vi": "Trà ngọt miền Nam",
              "tl": "Southern Sweet Tea"
            },
            "description": {
              "en": "Classic freshly brewed southern sweet iced tea.",
              "es": "Clásico té helado dulce sureño recién infusionado.",
              "zh-CN": "经典鲜酿南方甜冰茶。",
              "vi": "Trà đá ngọt miền Nam pha tươi truyền thống.",
              "tl": "Klasikong bagongtimpla na southern sweet iced tea."
            },
            "price": 3,
            "dietaryTags": [
              "vegetarian",
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": {
              "en": "Glass of sweet iced tea",
              "es": "Vaso de té helado dulce",
              "zh-CN": "冰甜茶",
              "vi": "Ly trà đá ngọt",
              "tl": "Baso ng sweet iced tea"
            }
          },
          {
            "id": "mexican-coke",
            "name": {
              "en": "Mexican Coke",
              "es": "Coca-Cola Mexicana",
              "zh-CN": "墨西哥可口可乐",
              "vi": "Coca-Cola Mexico",
              "tl": "Mexican Coke"
            },
            "description": {
              "en": "Classic glass bottle Coca-Cola made with real cane sugar.",
              "es": "Coca-Cola clásica en botella de vidrio hecha con azúcar de caña real.",
              "zh-CN": "采用纯蔗糖制作的经典玻璃瓶装可口可乐。",
              "vi": "Coca-Cola chai thủy tinh cổ điển làm từ đường mía nguyên chất.",
              "tl": "Klasikong glass bottle Coca-Cola na gawa sa purong asukal sa tubo."
            },
            "price": 4,
            "dietaryTags": [
              "vegetarian",
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": {
              "en": "Glass bottle of Mexican Coke",
              "es": "Botella de vidrio de Coca-Cola mexicana",
              "zh-CN": "墨西哥玻璃瓶可乐",
              "vi": "Chai thủy tinh Coca-Cola Mexico",
              "tl": "Glass bottle ng Mexican Coke"
            }
          }
        ]
      }
    ]
  },
  {
    "id": "agas-restaurant-and-catering-houston",
    "name": "Aga's Restaurant & Catering",
    "city": "Houston",
    "state": "TX",
    "neighborhood": "Southwest / Wilcrest",
    "zip": "77031",
    "address": "11842 Wilcrest Dr, Houston, TX 77031",
    "phone": "(832) 230-4920",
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
    "sourceUrl": "https://www.agasrestaurant.com",
    "isPlaceholder": false,
    "categories": [
      {
        "id": "appetizers",
        "name": {
          "en": "Appetizers",
          "es": "Entradas",
          "zh-CN": "开胃菜",
          "vi": "Khai vị",
          "tl": "Pampagana"
        },
        "items": [
          {
            "id": "chicken-65",
            "name": {
              "en": "Chicken 65",
              "es": "Pollo 65",
              "zh-CN": "65炸鸡",
              "vi": "Gà 65",
              "tl": "Manok 65"
            },
            "description": {
              "en": "Spicy, deep-fried chicken dish originating from South India, seasoned with curry leaves and chilies.",
              "es": "Plato de pollo picante frito originario del sur de la India, sazonado con hojas de curry y chiles.",
              "zh-CN": "源自南印度的香辣炸鸡，配咖喱叶和辣椒。",
              "vi": "Món gà rán cay đặc sản Nam Ấn, tẩm ướp lá cà ri và ớt.",
              "tl": "Maanghang at pinritong manok mula sa Timog Indya na may dahon ng curry at sili."
            },
            "price": 13.99,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "Spicy South Indian Chicken 65",
              "es": "Pollo 65 picante del sur de la India",
              "zh-CN": "南印度风味65炸鸡",
              "vi": "Gà 65 cay Nam Ấn",
              "tl": "Maanghang na Manok 65"
            }
          },
          {
            "id": "agas-special-fried-fish",
            "name": {
              "en": "Aga's Special Fried Fish",
              "es": "Pescado frito especial de Aga",
              "zh-CN": "Aga特色炸鱼",
              "vi": "Cá chiên đặc biệt Aga",
              "tl": "Espesyal na Pinritong Isda ng Aga"
            },
            "description": {
              "en": "Fresh fish fillets marinated in traditional Pakistani spices and deep-fried to perfection.",
              "es": "Filetes de pescado fresco marinados en especias tradicionales pakistaníes y fritos a la perfección.",
              "zh-CN": "新鲜鱼片以传统巴基斯坦香料腌制并炸至酥脆。",
              "vi": "Phi lê cá tươi tẩm ướp gia vị truyền thống Pakistan và chiên giòn.",
              "tl": "Sariwang isda na mininade sa tradisyonal na pampalasa ng Pakistan at pinirito."
            },
            "price": 16.99,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "Crispy fried fish fillets",
              "es": "Filetes de pescado frito crujientes",
              "zh-CN": "香酥炸鱼片",
              "vi": "Phi lê cá chiên giòn",
              "tl": "Malutong na pinritong isda"
            }
          },
          {
            "id": "seekh-kebab-appetizer",
            "name": {
              "en": "Seekh Kebab",
              "es": "Seekh Kebab",
              "zh-CN": "烤肉串",
              "vi": "Kebab thịt băm nướng",
              "tl": "Seekh Kebab"
            },
            "description": {
              "en": "Minced beef blended with special herbs and spices, skewered and cooked on charcoal.",
              "es": "Carne picada de res mezclada con hierbas y especias especiales, en brocheta y cocinada al carbón.",
              "zh-CN": "碎牛肉混合特制香草与香料，串在签上经炭火烤制。",
              "vi": "Thịt bò băm trộn gia vị thảo mộc đặc biệt, xiên que nướng than hoa.",
              "tl": "Giniling na baka na hinaluan ng mga espesyal na pampalasa, nakatusok sa tuhog at niluto sa uling."
            },
            "price": 11.99,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "Charcoal grilled seekh kebab",
              "es": "Seekh kebab asado al carbón",
              "zh-CN": "炭烤肉串",
              "vi": "Kebab nướng than hoa",
              "tl": "Seekh kebab na inihaw sa uling"
            }
          },
          {
            "id": "vegetable-samosa",
            "name": {
              "en": "Vegetable Samosa (2 pcs)",
              "es": "Samosa de verduras (2 pzas)",
              "zh-CN": "蔬菜咖喱角 (2个)",
              "vi": "Bánh samosa rau củ (2 cái)",
              "tl": "Vegetable Samosa (2 pcs)"
            },
            "description": {
              "en": "Crispy pastry triangles stuffed with spiced potatoes and peas.",
              "es": "Triángulos de masa crujientes rellenos de papas especiadas y guisantes.",
              "zh-CN": "香脆面皮三角形，内馅为香料土豆和青豆。",
              "vi": "Bánh pastry tam giác chiên giòn nhân khoai tây và đậu Hà Lan tẩm gia vị.",
              "tl": "Malutong na pastry na may lamas na patatas at gisantes."
            },
            "price": 4.99,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": {
              "en": "Crispy vegetable samosas",
              "es": "Samosas de verduras crujientes",
              "zh-CN": "香脆蔬菜咖喱角",
              "vi": "Bánh samosa rau củ chiên giòn",
              "tl": "Malutong na vegetable samosa"
            }
          }
        ]
      },
      {
        "id": "barbecue-grill",
        "name": {
          "en": "Barbecue & Grill",
          "es": "Barbacoa y Parrilla",
          "zh-CN": "烧烤与铁板",
          "vi": "Đồ nướng BBQ",
          "tl": "Inihaw at Barbecue"
        },
        "items": [
          {
            "id": "chicken-boti-kebab",
            "name": {
              "en": "Chicken Boti Kebab",
              "es": "Chicken Boti Kebab",
              "zh-CN": "鸡肉块烤串",
              "vi": "Gà nướng Boti Kebab",
              "tl": "Chicken Boti Kebab"
            },
            "description": {
              "en": "Boneless chicken chunks marinated in yogurt, herbs, and spices, grilled in a clay oven.",
              "es": "Trozos de pollo sin hueso marinados en yogur, hierbas y especias, asados en horno de barro.",
              "zh-CN": "去骨鸡块以酸奶、香草和香料腌制，在泥炉中烤制。",
              "vi": "Thịt gà không xương cắt khúc tẩm ướp sữa chua và gia vị, nướng lò đất.",
              "tl": "Walang butong manok na mininade sa yogurt, mga damo at pampalasa, at inihaw sa oven."
            },
            "price": 15.99,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "Grilled chicken boti kebab",
              "es": "Chicken boti kebab a la parrilla",
              "zh-CN": "烤鸡肉块",
              "vi": "Gà nướng boti kebab",
              "tl": "Inihaw na chicken boti kebab"
            }
          },
          {
            "id": "bihari-kebab",
            "name": {
              "en": "Bihari Kebab",
              "es": "Bihari Kebab",
              "zh-CN": "比哈尔烤肉",
              "vi": "Thịt bò nướng Bihari Kebab",
              "tl": "Bihari Kebab"
            },
            "description": {
              "en": "Tender strips of beef marinated with raw papaya and a special blend of spices.",
              "es": "Tiras tiernas de res marinadas con papaya verde y una mezcla especial de especias.",
              "zh-CN": "嫩牛肉条以生木瓜和特制香料混合腌制。",
              "vi": "Dải thịt bò mềm tẩm ướp đu đủ xanh và hỗn hợp gia vị đặc biệt.",
              "tl": "Malambot na hiwa ng baka na mininade sa hilaw na papaya at espesyal na timpla ng pampalasa."
            },
            "price": 17.99,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "Bihari beef kebab strips",
              "es": "Tiras de beef bihari kebab",
              "zh-CN": "比哈尔牛肉串",
              "vi": "Thịt bò nướng bihari",
              "tl": "Bihari beef kebab"
            }
          },
          {
            "id": "lamb-chops",
            "name": {
              "en": "Aga's Special Lamb Chops",
              "es": "Chuletas de cordero especiales de Aga",
              "zh-CN": "Aga特色羊排",
              "vi": "Sườn cừu đặc biệt Aga",
              "tl": "Espesyal na Tupa na Chops ng Aga"
            },
            "description": {
              "en": "Juicy lamb chops marinated in exotic spices and grilled over open flame.",
              "es": "Jugosas chuletas de cordero marinadas en especias exóticas y asadas a la llama abierta.",
              "zh-CN": "多汁羊排以异国香料腌制并在明火上烤制。",
              "vi": "Sườn cừu mọng nước tẩm ướp gia vị độc đáo và nướng lửa trực tiếp.",
              "tl": "Makatas na tupa na chops na mininade sa kakaibang pampalasa at inihaw sa apoy."
            },
            "price": 24.99,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "Grilled lamb chops",
              "es": "Chuletas de cordero a la parrilla",
              "zh-CN": "烤羊排",
              "vi": "Sườn cừu nướng",
              "tl": "Inihaw na tupa chops"
            }
          }
        ]
      },
      {
        "id": "pakistani-specialties",
        "name": {
          "en": "Pakistani Specialties & Karahi",
          "es": "Especialidades pakistaníes y Karahi",
          "zh-CN": "巴基斯坦特色与咖喱锅",
          "vi": "Đặc sản Pakistan & Karahi",
          "tl": "Espesyalidad ng Pakistan at Karahi"
        },
        "items": [
          {
            "id": "chicken-karahi",
            "name": {
              "en": "Chicken Karahi",
              "es": "Chicken Karahi",
              "zh-CN": "鸡肉Karahi锅",
              "vi": "Gà sốt Karahi",
              "tl": "Chicken Karahi"
            },
            "description": {
              "en": "Tender chicken cooked in a wok-like iron pot with fresh tomatoes, ginger, garlic, and green chilies.",
              "es": "Pollo tierno cocinado en una olla de hierro estilo wok con tomates frescos, jengibre, ajo y chiles verdes.",
              "zh-CN": "嫩鸡肉在铁锅中与鲜番茄、生姜、大蒜和青椒一起烹制。",
              "vi": "Thịt gà mềm nấu trong chảo sắt truyền thống với cà chua tươi, gừng, tỏi và ớt xanh.",
              "tl": "Malambot na manok na niluto sa karahi kasama ang sariwang kamatis, luya, bawang, at sili."
            },
            "price": 18.99,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "Chicken karahi in iron wok",
              "es": "Chicken karahi en wok de hierro",
              "zh-CN": "铁锅鸡肉Karahi",
              "vi": "Gà karahi chảo gang",
              "tl": "Chicken karahi"
            }
          },
          {
            "id": "goat-karahi",
            "name": {
              "en": "Goat Karahi",
              "es": "Goat Karahi",
              "zh-CN": "羊肉Karahi锅",
              "vi": "Thịt dê sốt Karahi",
              "tl": "Goat Karahi"
            },
            "description": {
              "en": "Bone-in goat meat simmered in a rich tomato and herb gravy inside a traditional karahi.",
              "es": "Carne de cabra con hueso cocinada a fuego lento en una salsa rica de tomate y hierbas dentro de un karahi tradicional.",
              "zh-CN": "带骨羊肉在传统Karahi锅中与浓郁番茄香草酱汁慢炖。",
              "vi": "Thịt dê có xương hầm trong nước sốt cà chua và thảo mộc đậm đà.",
              "tl": "Karne ng kambing na may buto na nilaga sa masaganang sarsa ng kamatis sa isang karahi."
            },
            "price": 20.99,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "Goat karahi dish",
              "es": "Plato de goat karahi",
              "zh-CN": "羊肉Karahi",
              "vi": "Thịt dê karahi",
              "tl": "Goat karahi"
            }
          },
          {
            "id": "nihari",
            "name": {
              "en": "Nihari",
              "es": "Nihari",
              "zh-CN": "传统炖牛肉 Nihari",
              "vi": "Món bò hầm Nihari",
              "tl": "Nihari"
            },
            "description": {
              "en": "Slow-cooked beef shank stew featuring a deeply flavorful, spicy broth garnished with ginger and cilantro.",
              "es": "Guiso de osobuco de res cocinado a fuego lento con un caldo muy sabroso y picante, adornado con jengibre y cilantro.",
              "zh-CN": "慢炖牛小排，汤汁浓郁香辣，撒有生姜和香菜。",
              "vi": "Món thịt bò hầm nhừ nhuyễn với nước dùng cay đậm đà, trang trí gừng và ngò rí.",
              "tl": "Mabagal na nilagang baka na may maanghang na sabaw na pinalamutian ng luya at cilantro."
            },
            "price": 16.99,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "Traditional Pakistani Nihari",
              "es": "Nihari tradicional pakistaní",
              "zh-CN": "传统巴基斯坦Nihari牛肉",
              "vi": "Nihari truyền thống Pakistan",
              "tl": "Tradisyonal na Nihari ng Pakistan"
            }
          },
          {
            "id": "haleem",
            "name": {
              "en": "Haleem",
              "es": "Haleem",
              "zh-CN": "炖肉麦粥 Haleem",
              "vi": "Cháo thịt hầm Haleem",
              "tl": "Haleem"
            },
            "description": {
              "en": "A thick, stew-like dish made of wheat, barley, lentils, and shredded beef, simmered for hours.",
              "es": "Un plato espeso tipo guiso hecho de trigo, cebada, lentejas y carne de res desmenuzada, cocinado a fuego lento durante horas.",
              "zh-CN": "由小麦、大麦、扁豆和手撕牛肉慢炖数小时而成的浓稠炖菜。",
              "vi": "Món súp đặc nấu từ lúa mì, lúa mạch, đậu lăng và thịt bò xé nhỏ ninh nhừ nhiều giờ.",
              "tl": "Isang malapot na putahe na gawa sa trigo, barley, lentils, at giniling na baka na niluto nang ilang oras."
            },
            "price": 15.99,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "Slow-cooked Haleem stew",
              "es": "Guiso Haleem cocinado a fuego lento",
              "zh-CN": "慢炖Haleem肉粥",
              "vi": "Món Haleem hầm nhừ",
              "tl": "Nilagang Haleem"
            }
          }
        ]
      },
      {
        "id": "biryani-and-rice",
        "name": {
          "en": "Biryani & Rice",
          "es": "Biryani y Arroz",
          "zh-CN": "印度香饭与米饭",
          "vi": "Cơm Biryani & Cơm",
          "tl": "Biryani at Kanin"
        },
        "items": [
          {
            "id": "agas-special-chicken-biryani",
            "name": {
              "en": "Aga's Special Chicken Biryani",
              "es": "Chicken Biryani especial de Aga",
              "zh-CN": "Aga特色鸡肉Biryani",
              "vi": "Cơm gà Biryani đặc biệt Aga",
              "tl": "Espesyal na Chicken Biryani ng Aga"
            },
            "description": {
              "en": "Fragrant basmati rice cooked with spiced chicken, saffron, herbs, and caramelized onions.",
              "es": "Arroz basmati aromático cocinado con pollo especiado, azafrán, hierbas y cebollas caramelizadas.",
              "zh-CN": "香米与香料鸡肉、藏红花、香草及焦糖洋葱一起焖煮的印度香饭。",
              "vi": "Cơm basmati thơm nấu cùng thịt gà tẩm gia vị, nghệ tây, thảo mộc và hành phi.",
              "tl": "Mabangong basmati rice na niluto kasama ang maanghang na manok, saffron, mga damo, at sibuyas."
            },
            "price": 15.99,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "Chicken biryani with basmati rice",
              "es": "Chicken biryani con arroz basmati",
              "zh-CN": "鸡肉印度香饭",
              "vi": "Cơm gà biryani",
              "tl": "Chicken biryani"
            }
          },
          {
            "id": "agas-special-goat-biryani",
            "name": {
              "en": "Aga's Special Goat Biryani",
              "es": "Goat Biryani especial de Aga",
              "zh-CN": "Aga特色羊肉Biryani",
              "vi": "Cơm dê Biryani đặc biệt Aga",
              "tl": "Espesyal na Goat Biryani ng Aga"
            },
            "description": {
              "en": "Tender pieces of bone-in goat layered with aromatic basmati rice and rich biryani spices.",
              "es": "Trozos tiernos de cabra con hueso en capas con arroz basmati aromático y ricas especias para biryani.",
              "zh-CN": "带骨嫩羊肉与香米及浓郁香料分层焖煮而成的羊肉饭。",
              "vi": "Thịt dê có xương mềm xếp lớp cùng cơm basmati thơm và gia vị biryani đậm đà.",
              "tl": "Malambot na karne ng kambing na hinaluan ng mabangong basmati rice at espesyal na pampalasa."
            },
            "price": 18.99,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "Goat biryani rice dish",
              "es": "Plato de arroz goat biryani",
              "zh-CN": "羊肉印度香饭",
              "vi": "Cơm dê biryani",
              "tl": "Goat biryani"
            }
          },
          {
            "id": "vegetable-biryani",
            "name": {
              "en": "Vegetable Biryani",
              "es": "Biryani de verduras",
              "zh-CN": "蔬菜印度香饭",
              "vi": "Cơm rau củ Biryani",
              "tl": "Vegetable Biryani"
            },
            "description": {
              "en": "Basmati rice cooked with mixed vegetables, herbs, and mild aromatic spices.",
              "es": "Arroz basmati cocinado con verduras mixtas, hierbas y especias aromáticas suaves.",
              "zh-CN": "香米与什锦蔬菜、香草及温和香料焖煮。",
              "vi": "Cơm basmati nấu cùng rau củ thập cẩm, thảo mộc và gia vị thơm nhẹ.",
              "tl": "Basmati rice na niluto kasama ang halo-halong gulay, mga damo, at banayad na pampalasa."
            },
            "price": 12.99,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": {
              "en": "Vegetable biryani",
              "es": "Biryani de verduras",
              "zh-CN": "蔬菜印度香饭",
              "vi": "Cơm rau củ biryani",
              "tl": "Vegetable biryani"
            }
          }
        ]
      },
      {
        "id": "indo-chinese",
        "name": {
          "en": "Indo-Chinese",
          "es": "Indochina",
          "zh-CN": "中印融合菜",
          "vi": "Món Ấn-Trung",
          "tl": "Indo-Chinese"
        },
        "items": [
          {
            "id": "hakka-noodles",
            "name": {
              "en": "Hakka Noodles (Chicken or Veg)",
              "es": "Fideos Hakka (Pollo o Vegetales)",
              "zh-CN": "客家炒面 (鸡肉或蔬菜)",
              "vi": "Mì xào kiểu Hakka (Gà hoặc Rau củ)",
              "tl": "Hakka Noodles (Manok o Gulay)"
            },
            "description": {
              "en": "Stir-fried noodles tossed with bell peppers, onions, soy sauce, and your choice of chicken or vegetables.",
              "es": "Fideos salteados con pimientos, cebollas, salsa de soja y tu elección de pollo o verduras.",
              "zh-CN": "面条与彩椒、洋葱、酱油及鸡肉或蔬菜大火翻炒。",
              "vi": "Mì xào với ớt chuông, hành tây, xì dầu và tùy chọn thịt gà hoặc rau củ.",
              "tl": "Iginisang noodles na may bell peppers, sibuyas, toyo, at manok o gulay."
            },
            "price": 13.99,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "Indo-Chinese Hakka noodles",
              "es": "Fideos Hakka indochinos",
              "zh-CN": "客家炒面",
              "vi": "Mì Hakka Indo-Trung",
              "tl": "Hakka noodles"
            }
          },
          {
            "id": "chili-chicken",
            "name": {
              "en": "Chili Chicken (Dry or Gravy)",
              "es": "Pollo al ají (Seco o en salsa)",
              "zh-CN": "辣椒炒鸡 (干炒或汤汁)",
              "vi": "Gà xào ớt Chili Chicken (Khô hoặc sốt)",
              "tl": "Chili Chicken (Tuyong o may Sarsa)"
            },
            "description": {
              "en": "Crispy chicken chunks tossed in a spicy, tangy Indo-Chinese chili sauce with bell peppers and onions.",
              "es": "Trozos de pollo crujientes en una salsa de chile indochina picante y acidita con pimientos y cebollas.",
              "zh-CN": "香脆鸡块与彩椒、洋葱在酸辣的中印风味辣椒酱中翻炒。",
              "vi": "Gà chiên giòn xào trong sốt ớt cay ngọt kiểu Ấn-Trung với ớt chuông và hành tây.",
              "tl": "Malutong na manok na hinaluan ng maanghang at maasim na Indo-Chinese chili sauce."
            },
            "price": 15.99,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "Indo-Chinese chili chicken",
              "es": "Pollo al ají indochino",
              "zh-CN": "中印风味辣椒鸡",
              "vi": "Gà xào ớt kiểu Indo-Trung",
              "tl": "Chili chicken"
            }
          },
          {
            "id": "manchurian-chicken-or-veg",
            "name": {
              "en": "Manchurian (Chicken or Cauliflower)",
              "es": "Manchurian (Pollo o Coliflor)",
              "zh-CN": "满洲风味 (鸡肉或花菜)",
              "vi": "Món Manchurian (Gà hoặc Súp lơ)",
              "tl": "Manchurian (Manok o Cauliflower)"
            },
            "description": {
              "en": "Deep-fried chicken or cauliflower balls cooked in a savory, garlicky, and slightly sweet Manchurian sauce.",
              "es": "Bolitas fritas de pollo o coliflor cocinadas en una salsa Manchurian sabrosa, con ajo y un toque dulce.",
              "zh-CN": "炸鸡球或炸菜花球在浓郁蒜香微甜的满洲酱汁中烹制。",
              "vi": "Viên gà hoặc súp lơ chiên giòn nấu trong nước sốt Manchurian đậm đà vị tỏi và hơi ngọt.",
              "tl": "Pinritong bola ng manok o cauliflower sa masarap at medyo matamis na Manchurian sauce."
            },
            "price": 14.99,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "Manchurian dish with sauce",
              "es": "Plato Manchurian con salsa",
              "zh-CN": "满洲风味菜肴",
              "vi": "Món Manchurian sốt đậm đà",
              "tl": "Manchurian dish"
            }
          }
        ]
      },
      {
        "id": "breads",
        "name": {
          "en": "Breads",
          "es": "Panes",
          "zh-CN": "饼类",
          "vi": "Bánh mì & Naan",
          "tl": "Mga Tinapay"
        },
        "items": [
          {
            "id": "plain-naan",
            "name": {
              "en": "Plain Naan",
              "es": "Naan sencillo",
              "zh-CN": "原味烤饼",
              "vi": "Bánh Naan truyền thống",
              "tl": "Plain Naan"
            },
            "description": {
              "en": "Traditional leavened flatbread baked in a tandoor oven.",
              "es": "Pan plano tradicional leudado horneado en un horno tandoor.",
              "zh-CN": "在泥炉中烤制的传统发酵扁面饼。",
              "vi": "Bánh mì dẹt truyền thống nướng trong lò tandoor.",
              "tl": "Tradisyonal na tinapay na niluto sa tandoor oven."
            },
            "price": 2.99,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": {
              "en": "Fresh tandoor baked plain naan",
              "es": "Naan sencillo recién horneado",
              "zh-CN": "新鲜烤制原味烤饼",
              "vi": "Bánh naan nướng lò tandoor tươi",
              "tl": "Plain naan"
            }
          },
          {
            "id": "garlic-naan",
            "name": {
              "en": "Garlic Naan",
              "es": "Naan de ajo",
              "zh-CN": "蒜香烤饼",
              "vi": "Bánh Naan tỏi",
              "tl": "Garlic Naan"
            },
            "description": {
              "en": "Tandoori flatbread topped with minced garlic and fresh cilantro.",
              "es": "Pan plano tandoori cubierto con ajo picado y cilantro fresco.",
              "zh-CN": "涂有蒜末和新鲜香菜的泥炉烤饼。",
              "vi": "Bánh naan phủ tỏi băm và ngò rí tươi.",
              "tl": "Tandoori flatbread na may tinadtad na bawang at sariwang cilantro."
            },
            "price": 3.99,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": {
              "en": "Garlic naan with cilantro",
              "es": "Naan de ajo con cilantro",
              "zh-CN": "蒜香香菜烤饼",
              "vi": "Bánh naan tỏi ngò rí",
              "tl": "Garlic naan"
            }
          },
          {
            "id": "tandoori-roti",
            "name": {
              "en": "Tandoori Roti",
              "es": "Tandoori Roti",
              "zh-CN": "全麦烤饼",
              "vi": "Bánh mì nguyên cám Tandoori Roti",
              "tl": "Tandoori Roti"
            },
            "description": {
              "en": "Whole wheat flatbread baked in a tandoor clay oven.",
              "es": "Pan plano de trigo integral horneado en un horno de barro tandoor.",
              "zh-CN": "在泥炉中烤制的全麦扁面饼。",
              "vi": "Bánh mì dẹt lúa mì nguyên cám nướng lò đất.",
              "tl": "Buong wheat flatbread na niluto sa clay oven."
            },
            "price": 2.49,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": {
              "en": "Whole wheat tandoori roti",
              "es": "Tandoori roti de trigo integral",
              "zh-CN": "全麦泥炉烤饼",
              "vi": "Bánh roti nguyên cám",
              "tl": "Tandoori roti"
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
            "id": "gulab-jamun",
            "name": {
              "en": "Gulab Jamun (2 pcs)",
              "es": "Gulab Jamun (2 pzas)",
              "zh-CN": "玫瑰奶球 (2个)",
              "vi": "Bánh ngọt Gulab Jamun (2 cái)",
              "tl": "Gulab Jamun (2 pcs)"
            },
            "description": {
              "en": "Deep-fried milk solid dumplings soaked in a warm, rose-scented sugar syrup.",
              "es": "Dumplings fritos de leche en polvo empapados en un jarabe de azúcar tibio con aroma a rosa.",
              "zh-CN": "油炸奶球，浸泡在温热带有玫瑰香味的糖浆中。",
              "vi": "Bánh sữa chiên ngâm trong nước đường ấm thơm hương hoa hồng.",
              "tl": "Pinritong bola ng gatas na nakababad sa maligamgam na syrup na may amoy rosas."
            },
            "price": 4.99,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": {
              "en": "Sweet gulab jamun in syrup",
              "es": "Gulab jamun dulce en almíbar",
              "zh-CN": "玫瑰奶球糖水",
              "vi": "Bánh gulab jamun ngọt ngào",
              "tl": "Gulab jamun"
            }
          },
          {
            "id": "kheer",
            "name": {
              "en": "Kheer (Rice Pudding)",
              "es": "Kheer (Arroz con leche)",
              "zh-CN": "印度米布丁 Kheer",
              "vi": "Chè gạo sữa Kheer",
              "tl": "Kheer (Rice Pudding)"
            },
            "description": {
              "en": "Traditional South Asian rice pudding made with milk, sugar, cardamom, and topped with nuts.",
              "es": "Pudín de arroz tradicional del sur de Asia hecho con leche, azúcar, cardamomo y cubierto con frutos secos.",
              "zh-CN": "传统南亚米布丁，由牛奶、糖、小豆蔻制成，撒有坚果。",
              "vi": "Món chè gạo sữa truyền thống Nam Á nấu từ sữa, đường, hạt bạch đậu khấu và rắc các loại hạt.",
              "tl": "Tradisyonal na rice pudding na gawa sa gatas, asukal, cardamom, at may mga mani sa ibabaw."
            },
            "price": 4.99,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": {
              "en": "Traditional kheer rice pudding",
              "es": "Pudín de arroz tradicional kheer",
              "zh-CN": "传统印度米布丁",
              "vi": "Chè kheer truyền thống",
              "tl": "Kheer rice pudding"
            }
          },
          {
            "id": "rasmalai",
            "name": {
              "en": "Rasmalai (2 pcs)",
              "es": "Rasmalai (2 pzas)",
              "zh-CN": "乳酪球甜品 Rasmalai (2个)",
              "vi": "Bánh phô mai sữa Rasmalai (2 cái)",
              "tl": "Rasmalai (2 pcs)"
            },
            "description": {
              "en": "Soft cheese patties immersed in chilled, sweetened, thickened milk flavored with cardamom and pistachios.",
              "es": "Pastelitos de queso tierno sumergidos en leche espesa, endulzada y fría, aromatizada con cardamomo y pistachos.",
              "zh-CN": "软乳酪饼浸泡在冰镇、加糖、加厚且带有小豆蔻和开心果风味的牛奶中。",
              "vi": "Miếng phô mai mềm ngâm trong sữa đặc có đường ướp lạnh, thơm mùi bạch đậu khấu và hạt dẻ cười.",
              "tl": "Malambot na cheese patties sa malamig, matamis, at pinalapot na gatas na may cardamom at pistachios."
            },
            "price": 5.99,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": {
              "en": "Rasmalai cheese dessert in milk",
              "es": "Postre de queso rasmalai en leche",
              "zh-CN": "Rasmalai乳酪甜品",
              "vi": "Món tráng miệng rasmalai",
              "tl": "Rasmalai dessert"
            }
          }
        ]
      },
      {
        "id": "beverages",
        "name": {
          "en": "Beverages",
          "es": "Bebidas",
          "zh-CN": "饮品",
          "vi": "Đồ uống",
          "tl": "Inumin"
        },
        "items": [
          {
            "id": "mango-lassi",
            "name": {
              "en": "Mango Lassi",
              "es": "Lassi de mango",
              "zh-CN": "芒果拉昔",
              "vi": "Sữa chua uống xoài Mango Lassi",
              "tl": "Mango Lassi"
            },
            "description": {
              "en": "Refreshing blended yogurt drink flavored with sweet mango pulp.",
              "es": "Bebida de yogur batida refrescante aromatizada con pulpa de mango dulce.",
              "zh-CN": "清爽的酸奶冰沙饮料，带有香甜芒果果泥风味。",
              "vi": "Thức uống sữa chua lắc thơm ngon hương vị xoài ngọt.",
              "tl": "Naka-refresh na inuming yogurt na may lasa ng matamis na mangga."
            },
            "price": 4.49,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": {
              "en": "Refreshing mango lassi",
              "es": "Lassi de mango refrescante",
              "zh-CN": "清爽芒果拉昔",
              "vi": "Mango lassi mát lạnh",
              "tl": "Mango lassi"
            }
          },
          {
            "id": "pakistani-chai",
            "name": {
              "en": "Pakistani Chai (Tea)",
              "es": "Chai pakistaní (Té)",
              "zh-CN": "巴基斯坦奶茶",
              "vi": "Trà sữa Pakistan (Chai)",
              "tl": "Pakistani Chai (Tsaaa)"
            },
            "description": {
              "en": "Strong spiced milk tea brewed with traditional loose tea leaves and cardamom.",
              "es": "Té con leche especiado fuerte preparado con hojas de té sueltas tradicionales y cardamomo.",
              "zh-CN": "用传统茶叶和小豆蔻冲泡的浓郁香料奶茶。",
              "vi": "Trà sữa đậm đà nấu cùng lá trà truyền thống và hạt bạch đậu khấu.",
              "tl": "Malakas at maanghang na milk tea na gawa sa tradisyonal na dahon ng tsaa at cardamom."
            },
            "price": 2.99,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": {
              "en": "Hot Pakistani spiced chai",
              "es": "Chai especiado pakistaní caliente",
              "zh-CN": "热巴基斯坦奶茶",
              "vi": "Trà sữa Pakistan nóng",
              "tl": "Mainit na Pakistani chai"
            }
          }
        ]
      }
    ]
  },
  {
    "id": "the-breakfast-klub-travis",
    "name": "The Breakfast Klub",
    "city": "Houston",
    "state": "TX",
    "neighborhood": "Midtown",
    "zip": "77002",
    "address": "3711 Travis St, Houston, TX 77002",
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
        "close": "14:00"
      },
      "sun": {
        "open": "08:00",
        "close": "14:00"
      }
    },
    "lastVerified": "2027-01-01",
    "sourceUrl": "https://thebreakfastklub.com",
    "isPlaceholder": false,
    "categories": [
      {
        "id": "famous-wings-and-waffles",
        "name": {
          "en": "Famous Wings & Waffles",
          "es": "Alitas y Gofres Famosos",
          "zh-CN": "招牌鸡翅华夫饼",
          "vi": "Cánh gà và Waffle nổi tiếng",
          "tl": "Sikat na Wings at Waffles"
        },
        "items": [
          {
            "id": "wings-and-waffle",
            "name": {
              "en": "Wings & Waffle",
              "es": "Alitas y Gofre",
              "zh-CN": "鸡翅华夫饼",
              "vi": "Cánh gà và Bánh Waffle",
              "tl": "Wings at Waffle"
            },
            "description": {
              "en": "One delicious homemade waffle paired with six wings, served with syrup and butter.",
              "es": "Un delicioso gofre casero acompañado de seis alitas, servido con jarabe y mantequilla.",
              "zh-CN": "一个自制华夫饼配六个鸡翅，附带糖浆和黄油。",
              "vi": "Một chiếc bánh waffle nhà làm ăn kèm sáu cánh gà, phục vụ kèm si-rô và bơ.",
              "tl": "Isang masarap na gawang-bahay na waffle na may kasamang anim na wings, kasama ang syrup at butter."
            },
            "price": 16.5,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "Wings and waffle combo",
              "es": "Combinación de alitas y gofre",
              "zh-CN": "鸡翅华夫饼套餐",
              "vi": "Combo cánh gà và waffle",
              "tl": "Combo ng wings at waffle"
            }
          },
          {
            "id": "catfish-and-waffle",
            "name": {
              "en": "Catfish & Waffle",
              "es": "Pescado Bagre y Gofre",
              "zh-CN": "鲶鱼华夫饼",
              "vi": "Cá da trơn và Waffle",
              "tl": "Catfish at Waffle"
            },
            "description": {
              "en": "Crispy fried catfish served with a golden homemade waffle.",
              "es": "Pescado bagre frito crujiente servido con un gofre casero dorado.",
              "zh-CN": "香酥炸鲶鱼配金黄自制华夫饼。",
              "vi": "Cá da trơn chiên giòn phục vụ kèm bánh waffle vàng ruộm.",
              "tl": "Malutong na pinritong catfish na may gintong gawang-bahay na waffle."
            },
            "price": 17.5,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "Catfish and waffle combo",
              "es": "Combinación de bagre y gofre",
              "zh-CN": "鲶鱼华夫饼套餐",
              "vi": "Combo cá da trơn và waffle",
              "tl": "Combo ng catfish at waffle"
            }
          }
        ]
      },
      {
        "id": "breakfast-specials",
        "name": {
          "en": "Breakfast Specials",
          "es": "Especiales de Desayuno",
          "zh-CN": "早餐特色",
          "vi": "Món đặc biệt buổi sáng",
          "tl": "Mga Espesyal sa Almusal"
        },
        "items": [
          {
            "id": "katfish-kasserole",
            "name": {
              "en": "Katfish Kasserole",
              "es": "Caserola de Bagre",
              "zh-CN": "鲶鱼砂锅",
              "vi": "Cá da trơn đút lò",
              "tl": "Katfish Kasserole"
            },
            "description": {
              "en": "Fried catfish fillet served over a bed of grits with cheese and eggs.",
              "es": "Filete de bagre frito servido sobre una cama de gachas de maíz (grits) con queso y huevos.",
              "zh-CN": "炸鲶鱼片铺在玉米粥上，配奶酪和鸡蛋。",
              "vi": "Phi lê cá da trơn chiên giòn đặt trên lớp cháo bắp (grits) kèm phô mai và trứng.",
              "tl": "Pinritong catfish fillet sa ibabaw ng grits na may keso at itlog."
            },
            "price": 15.5,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "Katfish kasserole with grits and cheese",
              "es": "Caserola de bagre con grits y queso",
              "zh-CN": "鲶鱼砂锅配玉米粥和奶酪",
              "vi": "Cá da trơn ăn kèm cháo bắp và phô mai",
              "tl": "Katfish kasserole na may grits at keso"
            }
          },
          {
            "id": "the-bodacious",
            "name": {
              "en": "The Bodacious",
              "es": "El Bodacious",
              "zh-CN": "豪华早餐大餐",
              "vi": "Suất Bodacious",
              "tl": "The Bodacious"
            },
            "description": {
              "en": "Two eggs, choice of bacon, sausage, or ham, plus grits and a biscuit or toast.",
              "es": "Dos huevos, opción de tocino, salchicha o jamón, además de grits y un bizcocho o tostada.",
              "zh-CN": "两个鸡蛋，可选培根、香肠或火腿，配玉米粥以及饼干或吐司。",
              "vi": "Hai quả trứng, tùy chọn thịt xông khói, xúc xích hoặc giăm bông, kèm cháo bắp và bánh quy hoặc bánh mì nướng.",
              "tl": "Dalawang itlog, pagpipilian ng bacon, sausage, o ham, kasama ang grits at biscuit o toast."
            },
            "price": 12.5,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "The Bodacious breakfast plate",
              "es": "Plato de desayuno Bodacious",
              "zh-CN": "豪华早餐盘",
              "vi": "Đĩa ăn sáng Bodacious",
              "tl": "Plato ng almusal na Bodacious"
            }
          },
          {
            "id": "grits-and-eggs",
            "name": {
              "en": "Grits and Eggs",
              "es": "Grits y Huevos",
              "zh-CN": "玉米粥配鸡蛋",
              "vi": "Cháo bắp và Trứng",
              "tl": "Grits at Itlog"
            },
            "description": {
              "en": "Classic southern style grits served with two eggs cooked to order.",
              "es": "Grits clásicos al estilo sureño servidos con dos huevos cocinados al gusto.",
              "zh-CN": "经典南方风味玉米粥，配两个自选做法的鸡蛋。",
              "vi": "Món cháo bắp kiểu miền Nam kinh điển phục vụ kèm hai quả trứng chế biến theo yêu cầu.",
              "tl": "Klasikong southern-style grits na may dalawang itlog."
            },
            "price": 8.5,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": {
              "en": "Grits and eggs",
              "es": "Grits y huevos",
              "zh-CN": "玉米粥配鸡蛋",
              "vi": "Cháo bắp và trứng",
              "tl": "Grits at itlog"
            }
          },
          {
            "id": "french-toast-special",
            "name": {
              "en": "French Toast Special",
              "es": "Especial de Tostadas Francesas",
              "zh-CN": "法式吐司特色",
              "vi": "Món bánh mì nướng Pháp đặc biệt",
              "tl": "Espesyal na French Toast"
            },
            "description": {
              "en": "Thick slices of bread dipped in batter, grilled golden brown, served with eggs and meat.",
              "es": "Rebanadas gruesas de pan sumergidas en mezcla, doradas a la parrilla, servidas con huevos y carne.",
              "zh-CN": "厚切面包片沾蛋液煎至金黄，配鸡蛋和肉类。",
              "vi": "Bánh mì dày nhúng trứng nướng vàng ruộm, phục vụ kèm trứng và thịt.",
              "tl": "Makapal na hiwa ng tinapay na may itlog, inihaw hanggang maging ginintuan, kasama ang itlog at karne."
            },
            "price": 13.5,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "French toast breakfast platter",
              "es": "Plato de desayuno de tostadas francesas",
              "zh-CN": "法式吐司早餐拼盘",
              "vi": "Mâm ăn sáng bánh mì nướng Pháp",
              "tl": "Plato ng almusal na French toast"
            }
          }
        ]
      },
      {
        "id": "lunch-favorites",
        "name": {
          "en": "Lunch Favorites",
          "es": "Favoritos de Almuerzo",
          "zh-CN": "午餐精选",
          "vi": "Món trưa yêu thích",
          "tl": "Mga Paborito sa Pananghalian"
        },
        "items": [
          {
            "id": "oxtails-and-grits",
            "name": {
              "en": "Oxtails & Grits",
              "es": "Rabo de Toro y Grits",
              "zh-CN": "牛尾配玉米粥",
              "vi": "Đuôi bò và Cháo bắp",
              "tl": "Oxtails at Grits"
            },
            "description": {
              "en": "Slow-cooked, tender oxtails served in a savory gravy over a bed of hot grits.",
              "es": "Rabos de toro tiernos cocinados a fuego lento servidos en una salsa sabrosa sobre una cama de grits calientes.",
              "zh-CN": "慢炖软烂牛尾，配浓郁肉汁和热腾腾的玉米粥。",
              "vi": "Đuôi bò hầm mềm trong nước sốt đậm đà đặt trên lớp cháo bắp nóng hổi.",
              "tl": "Malambot na oxtails na niluto nang mabagal na may masarap na gravy sa ibabaw ng mainit na grits."
            },
            "price": 19.5,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "Tender oxtails served over grits",
              "es": "Rabos de toro tiernos servidos sobre grits",
              "zh-CN": "玉米粥配牛尾",
              "vi": "Đuôi bò ăn kèm cháo bắp",
              "tl": "Oxtails sa ibabaw ng grits"
            }
          },
          {
            "id": "dirty-rice-and-pork-chop",
            "name": {
              "en": "Dirty Rice & Pork Chop",
              "es": "Arroz Sucio y Chuleta de Puerco",
              "zh-CN": "杂碎饭配猪排",
              "vi": "Cơm trộn lòng heo và Sườn heo",
              "tl": "Dirty Rice at Pork Chop"
            },
            "description": {
              "en": "Seasoned dirty rice served with a juicy, seasoned fried pork chop.",
              "es": "Arroz sazonado (dirty rice) servido con una jugosa chuleta de cerdo frita sazonada.",
              "zh-CN": "特色调味杂碎饭，配多汁美味的炸猪排。",
              "vi": "Cơm trộn tẩm gia vị phục vụ kèm sườn heo chiên giòn đậm đà.",
              "tl": "May lasang dirty rice na may kasamang masustansiya at makatas na pinritong pork chop."
            },
            "price": 15,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "Dirty rice and pork chop meal",
              "es": "Comida de arroz sucio y chuleta de puerco",
              "zh-CN": "杂碎饭配猪排餐",
              "vi": "Phần ăn cơm trộn và sườn heo",
              "tl": "Pagkaing dirty rice at pork chop"
            }
          },
          {
            "id": "shrimp-and-grits",
            "name": {
              "en": "Shrimp & Grits",
              "es": "Camarones y Grits",
              "zh-CN": "鲜虾配玉米粥",
              "vi": "Tôm và Cháo bắp",
              "tl": "Shrimp at Grits"
            },
            "description": {
              "en": "Sautéed shrimp seasoned to perfection, served over creamy southern grits.",
              "es": "Camarones salteados sazonados a la perfección, servidos sobre grits sureños cremosos.",
              "zh-CN": "完美调味的炒虾，铺在奶油南方玉米粥上。",
              "vi": "Tôm xào tẩm gia vị hoàn hảo, đặt trên lớp cháo bắp béo ngậy kiểu miền Nam.",
              "tl": "Ginisang hipon na may tamang timpla, sa ibabaw ng creamy southern grits."
            },
            "price": 16.5,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "Shrimp and creamy grits",
              "es": "Camarones y grits cremosos",
              "zh-CN": "鲜虾配奶油玉米粥",
              "vi": "Tôm và cháo bắp béo ngậy",
              "tl": "Hipon at creamy grits"
            }
          }
        ]
      },
      {
        "id": "sides",
        "name": {
          "en": "Sides",
          "es": "Acompañamientos",
          "zh-CN": "配菜",
          "vi": "Món ăn kèm",
          "tl": "Mga Paboritong Gilid (Sides)"
        },
        "items": [
          {
            "id": "side-grits",
            "name": {
              "en": "Grits",
              "es": "Grits",
              "zh-CN": "玉米粥",
              "vi": "Cháo bắp",
              "tl": "Grits"
            },
            "description": {
              "en": "Warm, creamy southern-style corn grits.",
              "es": "Gachas de maíz cálidas y cremosas al estilo sureño.",
              "zh-CN": "温暖绵密的南方风味玉米粥。",
              "vi": "Cháo bắp ấm, béo ngậy kiểu miền Nam.",
              "tl": "Mainit at creamy southern-style corn grits."
            },
            "price": 3.5,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": {
              "en": "Bowl of southern grits",
              "es": "Tazón de grits sureños",
              "zh-CN": "一碗南方玉米粥",
              "vi": "Tô cháo bắp miền Nam",
              "tl": "Isang mangkok ng southern grits"
            }
          },
          {
            "id": "side-bacon",
            "name": {
              "en": "Bacon",
              "es": "Tocino",
              "zh-CN": "培根",
              "vi": "Thịt xông khói",
              "tl": "Bacon"
            },
            "description": {
              "en": "Crispy strips of smoked bacon.",
              "es": "Tiras crujientes de tocino ahumado.",
              "zh-CN": "香脆烟熏培根片。",
              "vi": "Những dải thịt xông khói giòn rụm.",
              "tl": "Malutong na hiwa ng smoked bacon."
            },
            "price": 4,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "Crispy bacon strips",
              "es": "Tiras de tocino crujientes",
              "zh-CN": "香脆培根",
              "vi": "Thịt xông khói giòn",
              "tl": "Malutong na bacon"
            }
          },
          {
            "id": "side-eggs",
            "name": {
              "en": "Eggs (2)",
              "es": "Huevos (2)",
              "zh-CN": "鸡蛋 (2个)",
              "vi": "Trứng (2 quả)",
              "tl": "Itlog (2)"
            },
            "description": {
              "en": "Two eggs prepared to your liking.",
              "es": "Dos huevos preparados a tu gusto.",
              "zh-CN": "按您的喜好制作的两个鸡蛋。",
              "vi": "Hai quả trứng chế biến theo sở thích của bạn.",
              "tl": "Dalawang itlog ayon sa iyong gusto."
            },
            "price": 3,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": {
              "en": "Two fresh eggs",
              "es": "Dos huevos frescos",
              "zh-CN": "两个新鲜鸡蛋",
              "vi": "Hai quả trứng tươi",
              "tl": "Dalawang sariwang itlog"
            }
          },
          {
            "id": "side-home-fries",
            "name": {
              "en": "Home Fries",
              "es": "Papas Caseras",
              "zh-CN": "家常薯块",
              "vi": "Khoai tây chiên kiểu nhà làm",
              "tl": "Home Fries"
            },
            "description": {
              "en": "Diced potatoes seasoned and pan-fried until golden.",
              "es": "Papas en cubos sazonadas y fritas en sartén hasta que estén doradas.",
              "zh-CN": "切丁土豆加调料煎至金黄。",
              "vi": "Khoai tây thái hạt lựu tẩm gia vị chiên vàng.",
              "tl": "Hiniwang patatas na may pampalasa at pinirito hanggang maging ginintuan."
            },
            "price": 3.5,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": {
              "en": "Pan-fried home fries",
              "es": "Papas caseras fritas en sartén",
              "zh-CN": "煎薯块",
              "vi": "Khoai tây chiên",
              "tl": "Pinritong home fries"
            }
          },
          {
            "id": "side-biscuit",
            "name": {
              "en": "Homemade Biscuit",
              "es": "Galleta Casera",
              "zh-CN": "自制饼干面包",
              "vi": "Bánh quy bơ nhà làm",
              "tl": "Gawang-bahay na Biscuit"
            },
            "description": {
              "en": "Flaky, buttery southern biscuit freshly baked.",
              "es": "Galleta sureña hojaldrada y mantecosa recién horneada.",
              "zh-CN": "酥脆香浓的新鲜烘焙南方风味饼干。",
              "vi": "Bánh quy bơ xốp thơm mới nướng kiểu miền Nam.",
              "tl": "Malutong at may mantikilya na southern biscuit na bagong luto."
            },
            "price": 2.5,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": {
              "en": "Fresh buttery biscuit",
              "es": "Galleta de mantequilla fresca",
              "zh-CN": "新鲜黄油饼干",
              "vi": "Bánh quy bơ tươi",
              "tl": "Sariwang buttery biscuit"
            }
          }
        ]
      },
      {
        "id": "beverages",
        "name": {
          "en": "Beverages",
          "es": "Bebidas",
          "zh-CN": "饮料",
          "vi": "Đồ uống",
          "tl": "Mga Inumin"
        },
        "items": [
          {
            "id": "fresh-brewed-iced-tea",
            "name": {
              "en": "Fresh Brewed Iced Tea",
              "es": "Té Helado Recién Preparado",
              "zh-CN": "鲜酿冰茶",
              "vi": "Trà đá pha mới",
              "tl": "Bagong timplang Iced Tea"
            },
            "description": {
              "en": "Classic southern sweet or unsweetened iced tea brewed fresh daily.",
              "es": "Clásico té helado sureño dulce o sin azúcar preparado fresco todos los días.",
              "zh-CN": "经典南方甜冰茶或无糖冰茶，每日新鲜冲泡。",
              "vi": "Trà đá miền Nam kinh điển có đường hoặc không đường pha mới mỗi ngày.",
              "tl": "Klasikong southern sweet o unsweetened iced tea na bagong timpla araw-araw."
            },
            "price": 3,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": {
              "en": "Glass of fresh iced tea",
              "es": "Vaso de té helado fresco",
              "zh-CN": "一杯鲜酿冰茶",
              "vi": "Ly trà đá tươi",
              "tl": "Baso ng sariwang iced tea"
            }
          },
          {
            "id": "orange-juice",
            "name": {
              "en": "Fresh Orange Juice",
              "es": "Jugo de Naranja Fresco",
              "zh-CN": "鲜榨橙汁",
              "vi": "Nước cam vắt tươi",
              "tl": "Sariwang Katas ng Orange"
            },
            "description": {
              "en": "100% pure squeezed orange juice.",
              "es": "Jugo de naranja 100% puro exprimido.",
              "zh-CN": "100%纯鲜榨橙汁。",
              "vi": "Nước cam vắt nguyên chất 100%.",
              "tl": "100% purong katas ng orange."
            },
            "price": 4.5,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": {
              "en": "Glass of fresh orange juice",
              "es": "Vaso de jugo de naranja fresco",
              "zh-CN": "一杯鲜榨橙汁",
              "vi": "Ly nước cam tươi",
              "tl": "Baso ng sariwang orange juice"
            }
          },
          {
            "id": "coffee",
            "name": {
              "en": "Hot Coffee",
              "es": "Café Caliente",
              "zh-CN": "热咖啡",
              "vi": "Cà phê nóng",
              "tl": "Mainit na Kape"
            },
            "description": {
              "en": "Rich, freshly brewed house blend coffee.",
              "es": "Café de la casa rico y recién preparado.",
              "zh-CN": "香浓新鲜冲泡的招牌拼配咖啡。",
              "vi": "Cà phê pha mới đậm đà của quán.",
              "tl": "Mayaman at bagong timplang kape."
            },
            "price": 2.75,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": {
              "en": "Cup of hot coffee",
              "es": "Taza de café caliente",
              "zh-CN": "一杯热咖啡",
              "vi": "Tách cà phê nóng",
              "tl": "Tasa ng mainit na kape"
            }
          }
        ]
      }
    ]
  },
  {
    "id": "crawfish-and-noodles-houston",
    "name": "Crawfish & Noodles",
    "city": "Houston",
    "state": "TX",
    "neighborhood": "Chinatown / Bellaire",
    "zip": "77072",
    "address": "11360 Bellaire Blvd #990, Houston, TX 77072",
    "phone": "(281) 988-8408",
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
        "open": "12:00",
        "close": "23:00"
      },
      "sun": {
        "open": "12:00",
        "close": "22:00"
      }
    },
    "lastVerified": "2027-01-01",
    "sourceUrl": "https://www.crawfishandnoodles.com",
    "isPlaceholder": false,
    "categories": [
      {
        "id": "appetizers",
        "name": {
          "en": "Appetizers",
          "es": "Entradas",
          "zh-CN": "开胃菜",
          "vi": "Khai vị",
          "tl": "Pampagana"
        },
        "items": [
          {
            "id": "egg-rolls",
            "name": {
              "en": "Egg Rolls (Cha Gio)",
              "es": "Rollitos de huevo (Cha Gio)",
              "zh-CN": "炸春卷",
              "vi": "Chả Giò",
              "tl": "Egg Rolls"
            },
            "description": {
              "en": "Crispy fried spring rolls filled with pork, glass noodles, and vegetables.",
              "es": "Rollitos de primavera fritos y crujientes rellenos de cerdo, fideos de celofán y verduras.",
              "zh-CN": "香脆炸春卷，内陷猪肉、粉丝和蔬菜。",
              "vi": "Chả giò chiên giòn nhân thịt heo, miến và rau củ.",
              "tl": "Malutong na lumpiang prito na may lamang baboy, glass noodles, at mga gulay."
            },
            "price": 8.5,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "Crispy fried egg rolls",
              "es": "Rollitos de huevo fritos y crujientes",
              "zh-CN": "炸春卷",
              "vi": "Chả giò chiên giòn",
              "tl": "Malutong na egg rolls"
            }
          },
          {
            "id": "vietnamese-chicken-wings",
            "name": {
              "en": "Vietnamese Fish Sauce Chicken Wings",
              "es": "Alitas de pollo con salsa de pescado vietnamita",
              "zh-CN": "越南鱼露鸡翅",
              "vi": "Cánh Gà Chiên Nước Mắm",
              "tl": "Vietnamese Fish Sauce Chicken Wings"
            },
            "description": {
              "en": "Crispy chicken wings tossed in a savory, sweet garlic and fish sauce glaze.",
              "es": "Alitas de pollo crujientes salteadas en un glaseado sabroso y dulce de ajo y salsa de pescado.",
              "zh-CN": "香脆鸡翅，裹上咸甜大蒜鱼露酱汁。",
              "vi": "Cánh gà chiên giòn sốt nước mắm tỏi ớt đậm đà.",
              "tl": "Malutong na pakpak ng manok na may masarap na sawsawan ng bawang at patis."
            },
            "price": 14.5,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "Chicken wings in fish sauce glaze",
              "es": "Alitas de pollo en glaseado de salsa de pescado",
              "zh-CN": "越南鱼露鸡翅",
              "vi": "Cánh gà chiên nước mắm",
              "tl": "Chicken wings sa fish sauce"
            }
          },
          {
            "id": "salt-and-pepper-calamari",
            "name": {
              "en": "Salt and Pepper Calamari",
              "es": "Calamares con sal y pimienta",
              "zh-CN": "椒盐鲜鱿",
              "vi": "Mực Rang Muối",
              "tl": "Salt and Pepper Calamari"
            },
            "description": {
              "en": "Lightly battered and fried calamari tossed with jalapeños, onions, and salt and pepper spices.",
              "es": "Calamares ligeramente rebozados y fritos con jalapeños, cebollas y especias de sal y pimienta.",
              "zh-CN": "裹薄m衣炸鲜鱿鱼，配墨西哥辣椒、洋葱和椒盐。",
              "vi": "Mực tẩm bột nhẹ chiên giòn xào với ớt jalapeno, hành tây và gia vị muối tiêu.",
              "tl": "Pritong pusit na may jalapeños, sibuyas, at pampalasang asin at paminta."
            },
            "price": 16.5,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "Salt and pepper calamari rings",
              "es": "Aros de calamares con sal y pimienta",
              "zh-CN": "椒盐鲜鱿",
              "vi": "Mực rang muối",
              "tl": "Salt and pepper calamari"
            }
          }
        ]
      },
      {
        "id": "crawfish-and-seafood",
        "name": {
          "en": "Crawfish & Seafood",
          "es": "Cangrejos de río y Mariscos",
          "zh-CN": "小龙虾与海鲜",
          "vi": "Cua, Tôm & Hải Sản",
          "tl": "Crawfish at Seafood"
        },
        "items": [
          {
            "id": "crawfish-cajun-style",
            "name": {
              "en": "Crawfish (Cajun / Garlic Butter Style)",
              "es": "Cangrejos de río (Estilo Cajun / Mantequilla de ajo)",
              "zh-CN": "小龙虾 (Cajun / 蒜香黄油风味)",
              "vi": "Tôm Hùm Đất Xào Bơ Tỏi (Cajun)",
              "tl": "Crawfish (Cajun o Garlic Butter Style)"
            },
            "description": {
              "en": "Fresh crawfish boiled and tossed in signature garlic butter, Cajun spices, and lemongrass.",
              "es": "Cangrejos de río frescos hervidos y salteados con mantequilla de ajo característica, especias Cajun y limoncillo.",
              "zh-CN": "新鲜小龙虾煮熟后，拌入招牌蒜香黄油、Cajun香料和香茅。",
              "vi": "Tôm hùm đất tươi luộc chín và xào với bơ tỏi đặc trưng, gia vị Cajun và sả.",
              "tl": "Sariwang crawfish na pinakuluan at inihalo sa garlic butter, Cajun spices, at tanglad."
            },
            "price": 15,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "Crawfish in garlic butter and Cajun spices",
              "es": "Cangrejos de río en mantequilla de ajo y especias Cajun",
              "zh-CN": "蒜香黄油小龙虾",
              "vi": "Tôm hùm đất sốt bơ tỏi",
              "tl": "Crawfish sa garlic butter at Cajun spices"
            }
          },
          {
            "id": "salt-and-pepper-blue-crabs",
            "name": {
              "en": "Salt and Pepper Blue Crabs",
              "es": "Cangrejos azules con sal y pimienta",
              "zh-CN": "椒盐蓝蟹",
              "vi": "Cua Xanh Rang Muối",
              "tl": "Salt and Pepper Blue Crabs"
            },
            "description": {
              "en": "Whole blue crabs wok-fried with garlic, scallions, jalapeños, and salt and pepper seasoning.",
              "es": "Cangrejos azules enteros salteados al wok con ajo, cebollino, jalapeños y condimento de sal y pimienta.",
              "zh-CN": "原只蓝蟹大火爆炒，配大蒜、葱花、墨西哥辣椒和椒盐。",
              "vi": "Cua xanh nguyên con xào chảo với tỏi, hành lá, ớt jalapeno và gia vị muối tiêu.",
              "tl": "Buong blue crabs na inihaw sa wok na may bawang, sibuyas, jalapeños, at asin at paminta."
            },
            "price": 28,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "Salt and pepper blue crabs",
              "es": "Cangrejos azules con sal y pimienta",
              "zh-CN": "椒盐蓝蟹",
              "vi": "Cua xanh rang muối",
              "tl": "Salt and pepper blue crabs"
            }
          },
          {
            "id": "garlic-butter-shrimp",
            "name": {
              "en": "Garlic Butter Shrimp",
              "es": "Camarones a la mantequilla de ajo",
              "zh-CN": "蒜蓉黄油虾",
              "vi": "Tôm Xào Bơ Tỏi",
              "tl": "Garlic Butter Shrimp"
            },
            "description": {
              "en": "Juicy shrimp sautéed in a rich, aromatic garlic butter sauce with herbs.",
              "es": "Camarones jugosos salteados en una rica y aromática salsa de mantequilla de ajo con hierbas.",
              "zh-CN": "多汁大虾在浓郁芳香的蒜香黄油酱中翻炒，配香草。",
              "vi": "Tôm tươi xào trong nước sốt bơ tỏi thơm lừng đậm đà.",
              "tl": "Makatas na hipon na iginisa sa masarap at mabangong garlic butter sauce na may herbs."
            },
            "price": 19.5,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "Shrimp in garlic butter sauce",
              "es": "Camarones en salsa de mantequilla de ajo",
              "zh-CN": "蒜蓉黄油虾",
              "vi": "Tôm sốt bơ tỏi",
              "tl": "Hipon sa garlic butter sauce"
            }
          }
        ]
      },
      {
        "id": "noodles-and-rice",
        "name": {
          "en": "Noodles & Rice",
          "es": "Fideos y Arroz",
          "zh-CN": "面条与米饭",
          "vi": "Mì & Cơm",
          "tl": "Noodles at Kanin"
        },
        "items": [
          {
            "id": "garlic-noodles",
            "name": {
              "en": "Garlic Noodles",
              "es": "Fideos con ajo",
              "zh-CN": "蒜香面",
              "vi": "Mì Xào Tỏi",
              "tl": "Garlic Noodles"
            },
            "description": {
              "en": "Signature thick egg noodles tossed in a savory, buttery garlic sauce and parmesan cheese.",
              "es": "Fideos de huevo gruesos emblemáticos salteados en una salsa de ajo con mantequilla y queso parmesano.",
              "zh-CN": "招牌粗面条，配香浓黄油大蒜酱和帕玛森芝士。",
              "vi": "Mì trứng xào bơ tỏi đậm đà thơm béo ăn kèm phô mai parmesan.",
              "tl": "Makapal na egg noodles na may masarap na garlic butter sauce at kesong parmesan."
            },
            "price": 12,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": {
              "en": "Signature garlic noodles",
              "es": "Fideos con ajo emblemáticos",
              "zh-CN": "蒜香面",
              "vi": "Mì xào tỏi",
              "tl": "Garlic noodles"
            }
          },
          {
            "id": "shaking-beef-with-rice",
            "name": {
              "en": "Shaking Beef (Bo Luc Lac)",
              "es": "Carne salteada (Bo Luc Lac)",
              "zh-CN": "Luc Lac 晃动牛肉配米饭",
              "vi": "Bò Lúc Lắc",
              "tl": "Shaking Beef (Bo Luc Lac)"
            },
            "description": {
              "en": "Wok-seared tender cubed filet mignon tossed with garlic, onions, and bell peppers served over tomato rice.",
              "es": "Filete mignon tierno en cubos sellado al wok con ajo, cebollas y pimientos sobre arroz con tomate.",
              "zh-CN": "大火爆炒鲜嫩菲力牛排粒，配大蒜、洋葱和甜椒，铺在番茄饭上。",
              "vi": "Thịt bò phi lê cắt khối xào lăn với tỏi, hành tây, ớt chuông ăn kèm cơm đỏ vị cà chua.",
              "tl": "Malambot na hiwa ng filet mignon na iginisa sa wok na may bawang at sibuyas sa ibabaw ng kanin."
            },
            "price": 22.5,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "Shaking beef cubes with rice",
              "es": "Cubos de carne salteada con arroz",
              "zh-CN": "晃动牛肉配米饭",
              "vi": "Bò lúc lắc ăn kèm cơm",
              "tl": "Shaking beef na may kanin"
            }
          },
          {
            "id": "special-fried-rice",
            "name": {
              "en": "Special Fried Rice",
              "es": "Arroz frito especial",
              "zh-CN": "特色炒饭",
              "vi": "Cơm Chiên Đặc Biệt",
              "tl": "Special Fried Rice"
            },
            "description": {
              "en": "Wok-fried jasmine rice with shrimp, Chinese sausage, eggs, peas, and carrots.",
              "es": "Arroz jasmín frito al wok con camarones, embutido chino, huevos, guisantes y zanahorias.",
              "zh-CN": "茉莉香米大火翻炒，配鲜虾、广式腊肠、鸡蛋、青豆和胡萝卜。",
              "vi": "Cơm chiên chảo với tôm, lạp xưởng, trứng, đậu Hà Lan và cà rốt.",
              "tl": "Pinritong jasmine rice na may hipon, Chinese sausage, itlog, gisantes, at carrots."
            },
            "price": 15.5,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "Special fried rice with shrimp and sausage",
              "es": "Arroz frito especial con camarones y embutido",
              "zh-CN": "特色炒饭",
              "vi": "Cơm chiên đặc biệt",
              "tl": "Special fried rice"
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
            "id": "lemongrass-chili-tofu",
            "name": {
              "en": "Lemongrass Chili Tofu",
              "es": "Tofu con limoncillo y chile",
              "zh-CN": "香茅辣椒豆腐",
              "vi": "Đậu Hũ Xào Sả Ớt",
              "tl": "Lemongrass Chili Tofu"
            },
            "description": {
              "en": "Crispy tofu cubes stir-fried with aromatic lemongrass, garlic, and spicy chili peppers.",
              "es": "Cubos de tofu crujientes salteados con limoncillo aromático, ajo y chiles picantes.",
              "zh-CN": "香脆豆腐块与芳香香茅、大蒜和辣辣椒翻炒。",
              "vi": "Đậu hũ chiên giòn xào với sả thơm, tỏi và ớt cay.",
              "tl": "Malutong na tofu cubes na iginisa sa mabangong tanglad, bawang, at maanghang na sili."
            },
            "price": 13.5,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": {
              "en": "Lemongrass chili tofu cubes",
              "es": "Cubos de tofu con limoncillo y chile",
              "zh-CN": "香茅辣椒豆腐",
              "vi": "Đậu hũ xào sả ớt",
              "tl": "Lemongrass chili tofu"
            }
          },
          {
            "id": "caramelized-pork-belly",
            "name": {
              "en": "Caramelized Pork Belly (Thit Kho)",
              "es": "Panza de cerdo caramelizada (Thit Kho)",
              "zh-CN": "焦糖五花肉",
              "vi": "Thịt Kho Tộ",
              "tl": "Caramelized Pork Belly"
            },
            "description": {
              "en": "Slow-braised tender pork belly in a savory caramel sauce served in a traditional clay pot.",
              "es": "Panza de cerdo tierna cocida a fuego lento en una salsa de caramelo salada servida en una olla de barro tradicional.",
              "zh-CN": "慢火炖煮的嫩五花肉，配咸香焦糖酱汁，用传统砂锅盛装。",
              "vi": "Thịt ba chỉ kho nhừ trong nồi đất với nước hàng đậm đà hương vị truyền thống.",
              "tl": "Mabagal na nilagang malambot na tiyan ng baboy sa masarap na caramel sauce sa clay pot."
            },
            "price": 17.5,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "Caramelized pork belly in clay pot",
              "es": "Panza de cerdo caramelizada en olla de barro",
              "zh-CN": "砂锅五花肉",
              "vi": "Thịt kho tộ",
              "tl": "Caramelized pork belly"
            }
          }
        ]
      },
      {
        "id": "beverages",
        "name": {
          "en": "Beverages",
          "es": "Bebidas",
          "zh-CN": "饮品",
          "vi": "Đồ uống",
          "tl": "Inumin"
        },
        "items": [
          {
            "id": "vietnamese-iced-coffee",
            "name": {
              "en": "Vietnamese Iced Coffee (Ca Phe Sua Da)",
              "es": "Café helado vietnamita (Ca Phe Sua Da)",
              "zh-CN": "越南冰咖啡",
              "vi": "Cà Phê Sữa Đá",
              "tl": "Vietnamese Iced Coffee"
            },
            "description": {
              "en": "Strong drip dark roast coffee mixed with sweet condensed milk served over ice.",
              "es": "Café oscuro de goteo fuerte mezclado con leche condensada dulce servido con hielo.",
              "zh-CN": "浓郁滴滤深色烘焙咖啡，调入甜炼乳，加冰饮用。",
              "vi": "Cà phê phin đậm đặc pha với sữa đặc có đường dùng chung với đá.",
              "tl": "Matapang na kape na hinaluan ng condensada at yelo."
            },
            "price": 4.5,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": {
              "en": "Vietnamese iced coffee with condensed milk",
              "es": "Café helado vietnamita con leche condensada",
              "zh-CN": "越南冰咖啡",
              "vi": "Cà phê sữa đá",
              "tl": "Vietnamese iced coffee"
            }
          },
          {
            "id": "fresh-lemonade",
            "name": {
              "en": "Fresh Lemonade (Da Chanh)",
              "es": "Limonada fresca (Da Chanh)",
              "zh-CN": "鲜榨柠檬水",
              "vi": "Nước Chanh Tươi",
              "tl": "Sariwang Lemonade"
            },
            "description": {
              "en": "Refreshing freshly squeezed lemonade served over ice.",
              "es": "Limonada fresca recién exprimida servida con hielo.",
              "zh-CN": "清爽鲜榨柠檬水，加冰饮用。",
              "vi": "Nước chanh tươi vắt nguyên chất giải khát mát lạnh.",
              "tl": "Naka-refresh na sariwang piniga na lemonade na may yelo."
            },
            "price": 4,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": {
              "en": "Freshly squeezed lemonade",
              "es": "Limonada recién exprimida",
              "zh-CN": "鲜榨柠檬水",
              "vi": "Nước chanh tươi",
              "tl": "Fresh lemonade"
            }
          }
        ]
      }
    ]
  },
  {
    "id": "san-dong-noodle-house-houston",
    "name": "San Dong Noodle House",
    "city": "Houston",
    "state": "TX",
    "neighborhood": "Chinatown / Bellaire",
    "zip": "77036",
    "address": "9889 Bellaire Blvd #232, Houston, TX 77036",
    "phone": "(713) 988-8888",
    "openingHours": {
      "mon": {
        "open": "11:00",
        "close": "20:30"
      },
      "tue": {
        "open": "11:00",
        "close": "20:30"
      },
      "wed": {
        "open": "11:00",
        "close": "20:30"
      },
      "thu": {
        "open": "11:00",
        "close": "20:30"
      },
      "fri": {
        "open": "11:00",
        "close": "21:00"
      },
      "sat": {
        "open": "11:00",
        "close": "21:00"
      },
      "sun": {
        "open": "11:00",
        "close": "20:30"
      }
    },
    "lastVerified": "2027-01-01",
    "sourceUrl": "https://www.sandongnoodlehouse.com",
    "isPlaceholder": false,
    "categories": [
      {
        "id": "appetizers",
        "name": {
          "en": "Appetizers",
          "es": "Entradas",
          "zh-CN": "开胃菜",
          "vi": "Khai vị",
          "tl": "Pampagana"
        },
        "items": [
          {
            "id": "beef-roll",
            "name": {
              "en": "Beef Roll",
              "es": "Rollo de res",
              "zh-CN": "牛肉卷饼",
              "vi": "Bánh cuốn thịt bò",
              "tl": "Beef Roll"
            },
            "description": {
              "en": "Crispy scallion pancake wrapped with sliced beef, cilantro, and sweet bean sauce.",
              "es": "Panqueque crujiente de cebollín envuelto con carne de res en rodajas, cilantro y salsa dulce de frijol.",
              "zh-CN": "酥脆葱油饼包裹切片牛肉、香菜和甜面酱。",
              "vi": "Bánh kếp hành giòn cuốn thịt bò thái lát, rau mùi và sốt đậu ngọt.",
              "tl": "Malutong na scallion pancake na binalot ng hiniwang baka, cilantro, at sweet bean sauce."
            },
            "price": 9.5,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "Beef roll wrapped in scallion pancake",
              "es": "Rollo de res envuelto en panqueque de cebollín",
              "zh-CN": "牛肉卷饼",
              "vi": "Bánh cuốn thịt bò hành lá",
              "tl": "Beef roll sa scallion pancake"
            }
          },
          {
            "id": "scallion-pancake",
            "name": {
              "en": "Scallion Pancake",
              "es": "Panqueque de cebollín",
              "zh-CN": "葱油饼",
              "vi": "Bánh kếp hành",
              "tl": "Scallion Pancake"
            },
            "description": {
              "en": "Pan-fried flaky flatbread infused with fresh scallions.",
              "es": "Pan plano hojaldrado frito en sartén infusionado con cebollines frescos.",
              "zh-CN": "煎至酥脆的葱油饼。",
              "vi": "Bánh mì dẹt chiên giòn thơm mùi hành lá tươi.",
              "tl": "Piniritong flatbread na may sariwang scallions."
            },
            "price": 6,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": {
              "en": "Flaky scallion pancake",
              "es": "Panqueque de cebollín hojaldrado",
              "zh-CN": "葱油饼",
              "vi": "Bánh kếp hành",
              "tl": "Scallion pancake"
            }
          },
          {
            "id": "spicy-wontons",
            "name": {
              "en": "Spicy Wontons",
              "es": "Wantanes picantes",
              "zh-CN": "红油抄手",
              "vi": "Hoành thánh cay",
              "tl": "Maanghang na Wonton"
            },
            "description": {
              "en": "Pork wontons served in a savory, spicy chili oil and garlic sauce.",
              "es": "Wantanes de cerdo servidos en una sabrosa salsa picante de aceite de chile y ajo.",
              "zh-CN": "猪肉云吞，配香辣红油和大蒜酱汁。",
              "vi": "Hoành thánh nhân thịt heo trong sốt dầu ớt cay tỏi đậm đà.",
              "tl": "Wonton ng baboy sa masarap at maanghang na sarsa ng chili oil at bawang."
            },
            "price": 8.5,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "Pork wontons in spicy chili oil",
              "es": "Wantanes de cerdo en aceite de chile picante",
              "zh-CN": "红油抄手",
              "vi": "Hoành thánh sốt dầu ớt cay",
              "tl": "Wonton sa maanghang na chili oil"
            }
          },
          {
            "id": "cucumber-salad",
            "name": {
              "en": "Garlic Cucumber Salad",
              "es": "Ensalada de pepino con ajo",
              "zh-CN": "拍黄瓜",
              "vi": "Salad dưa chuột tỏi",
              "tl": "Salad ng Pipino at Bawang"
            },
            "description": {
              "en": "Crushed fresh cucumbers tossed in garlic, vinegar, and chili oil dressing.",
              "es": "Pepinos frescos machacados mezclados con aderezo de ajo, vinagre y aceite de chile.",
              "zh-CN": "拍碎的新鲜黄瓜，拌入大蒜、醋和红油。",
              "vi": "Dưa chuột tươi đập dập trộn với nước sốt tỏi, giấm và dầu ớt.",
              "tl": "Dinurog na sariwang pipino na may dressing ng bawang, suka, at chili oil."
            },
            "price": 6.5,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": {
              "en": "Garlic cucumber salad",
              "es": "Ensalada de pepino con ajo",
              "zh-CN": "拍黄瓜",
              "vi": "Salad dưa chuột tỏi",
              "tl": "Salad ng pipino"
            }
          }
        ]
      },
      {
        "id": "noodle-soups",
        "name": {
          "en": "Noodle Soups",
          "es": "Sopas de Fideos",
          "zh-CN": "汤面类",
          "vi": "Mì nước",
          "tl": "Noodle Soup"
        },
        "items": [
          {
            "id": "beef-noodle-soup",
            "name": {
              "en": "Taiwanese Beef Noodle Soup",
              "es": "Sopa de fideos con carne de res al estilo taiwanés",
              "zh-CN": "台湾牛肉面",
              "vi": "Mì bò kiểu Đài Loan",
              "tl": "Taiwanese Beef Noodle Soup"
            },
            "description": {
              "en": "Hand-pulled or handmade noodles in a rich, spiced beef broth with tender braised beef shank.",
              "es": "Fideos estirados a mano o hechos a mano en un rico caldo de res especiado con tierna espinilla de res estofada.",
              "zh-CN": "手工拉面或面条，配浓郁香料牛肉汤和软烂牛腱肉。",
              "vi": "Mì thủ công trong nước dùng bò đậm đà, thơm mùi gia vị với bắp bò hầm mềm.",
              "tl": "Handmade noodles sa masarap na sabaw ng baka na may malambot na braised beef shank."
            },
            "price": 13.5,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "Taiwanese beef noodle soup with braised shank",
              "es": "Sopa de fideos con carne de res y espinilla estofada",
              "zh-CN": "台湾牛肉面",
              "vi": "Mì bò bắp hầm",
              "tl": "Taiwanese beef noodle soup"
            }
          },
          {
            "id": "spicy-beef-noodle-soup",
            "name": {
              "en": "Spicy Beef Noodle Soup",
              "es": "Sopa picante de fideos con carne de res",
              "zh-CN": "川味牛肉面",
              "vi": "Mì bò cay",
              "tl": "Maanghang na Beef Noodle Soup"
            },
            "description": {
              "en": "Hearty beef noodle soup enhanced with fiery Sichuan chili oil and peppercorns.",
              "es": "Abundante sopa de fideos con carne de res mejorada con ardiente aceite de chile de Sichuan y pimienta.",
              "zh-CN": "浓郁牛肉面，加入四川麻辣红油和花椒。",
              "vi": "Mì bò đậm đà tăng thêm hương vị với dầu ớt Tứ Xuyên và tiêu cay nồng.",
              "tl": "Masaganang beef noodle soup na may maanghang na Sichuan chili oil at peppercorns."
            },
            "price": 14,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "Spicy beef noodle soup with chili oil",
              "es": "Sopa picante de fideos con carne de res y aceite de chile",
              "zh-CN": "川味牛肉面",
              "vi": "Mì bò cay dầu ớt",
              "tl": "Maanghang na beef noodle soup"
            }
          },
          {
            "id": "pork-chop-noodle-soup",
            "name": {
              "en": "Pork Chop Noodle Soup",
              "es": "Sopa de fideos con chuleta de cerdo",
              "zh-CN": "排骨汤面",
              "vi": "Mì sườn heo",
              "tl": "Pork Chop Noodle Soup"
            },
            "description": {
              "en": "Clear noodle soup served with a side of crispy, golden-brown marinated pork chop.",
              "es": "Sopa clara de fideos servida con una porción de chuleta de cerdo marinada crujiente y dorada.",
              "zh-CN": "清汤面，配炸至金黄酥脆的 marinated 猪排。",
              "vi": "Mì nước thanh nhẹ ăn kèm sườn heo chiên giòn tẩm ướp vàng óng.",
              "tl": "Malinaw na noodle soup na may kasamang malutong at ginintuang marinated pork chop."
            },
            "price": 13,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "Pork chop noodle soup",
              "es": "Sopa de fideos con chuleta de cerdo",
              "zh-CN": "排骨汤面",
              "vi": "Mì sườn heo chiên giòn",
              "tl": "Pork chop noodle soup"
            }
          },
          {
            "id": "chicken-noodle-soup",
            "name": {
              "en": "Braised Chicken Noodle Soup",
              "es": "Sopa de fideos con pollo estofado",
              "zh-CN": "香菇鸡汤面",
              "vi": "Mì gà hầm",
              "tl": "Chicken Noodle Soup"
            },
            "description": {
              "en": "Noodles in a comforting broth with tender braised chicken and mushrooms.",
              "es": "Fideos en un caldo reconfortante con pollo estofado tierno y champiñones.",
              "zh-CN": "温暖的汤面，配鲜嫩鸡肉块和蘑菇。",
              "vi": "Mì trong nước dùng thanh ấm với thịt gà hầm mềm và nấm.",
              "tl": "Noodles sa nakakaaliw na sabaw na may malambot na braised chicken at kabute."
            },
            "price": 12.5,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "Braised chicken noodle soup",
              "es": "Sopa de fideos con pollo estofado",
              "zh-CN": "香菇鸡汤面",
              "vi": "Mì gà hầm nấm",
              "tl": "Braised chicken noodle soup"
            }
          },
          {
            "id": "vegetable-tofu-noodle-soup",
            "name": {
              "en": "Vegetable & Tofu Noodle Soup",
              "es": "Sopa de fideos con verduras y tofu",
              "zh-CN": "素菜豆腐汤面",
              "vi": "Mì rau củ đậu hũ",
              "tl": "Vegetable & Tofu Noodle Soup"
            },
            "description": {
              "en": "Fresh seasonal vegetables and tofu served over noodles in a savory vegetable broth.",
              "es": "Verduras frescas de temporada y tofu servidos sobre fideos en un sabroso caldo de verduras.",
              "zh-CN": "新鲜时令蔬菜和豆腐，配面条和清香蔬菜汤。",
              "vi": "Rau củ tươi theo mùa và đậu hũ trên nền mì với nước dùng rau củ đậm đà.",
              "tl": "Mga sariwang gulay at tofu sa ibabaw ng noodles sa masarap na sabaw ng gulay."
            },
            "price": 11.5,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": {
              "en": "Vegetable and tofu noodle soup",
              "es": "Sopa de fideos con verduras y tofu",
              "zh-CN": "素菜豆腐汤面",
              "vi": "Mì rau củ đậu hũ",
              "tl": "Vegetable and tofu noodle soup"
            }
          }
        ]
      },
      {
        "id": "dry-noodles",
        "name": {
          "en": "Dry Noodles",
          "es": "Fideos Secos",
          "zh-CN": "干拌面类",
          "vi": "Mì khô",
          "tl": "Dry Noodles"
        },
        "items": [
          {
            "id": "zha-jiang-mian",
            "name": {
              "en": "Zha Jiang Mian (Minced Pork Noodles)",
              "es": "Zha Jiang Mian (Fideos con cerdo picado)",
              "zh-CN": "炸酱面",
              "vi": "Mì sốt tương thịt băm",
              "tl": "Zha Jiang Mian"
            },
            "description": {
              "en": "Chewy handmade noodles topped with savory stir-fried ground pork in fermented soybean paste and cucumber strips.",
              "es": "Fideos masticables hechos a mano cubiertos con sabroso cerdo molido salteado en pasta de soya fermentada y tiras de pepino.",
              "zh-CN": "手工Q面，盖上炒香的豆瓣酱肉末和黄瓜丝。",
              "vi": "Mì thủ công dai ngon phủ thịt heo băm xào sốt đậu nành lên men và dưa chuột thái sợi.",
              "tl": "Chewy handmade noodles na may masarap na iginisang giniling na baboy sa fermented soybean paste at pipino."
            },
            "price": 11.5,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "Zha Jiang Mian with minced pork",
              "es": "Zha Jiang Mian con cerdo picado",
              "zh-CN": "炸酱面",
              "vi": "Mì tương đen thịt băm",
              "tl": "Zha Jiang Mian"
            }
          },
          {
            "id": "dan-dan-noodles",
            "name": {
              "en": "Dan Dan Noodles",
              "es": "Fideos Dan Dan",
              "zh-CN": "担担面",
              "vi": "Mì Dan Dan",
              "tl": "Dan Dan Noodles"
            },
            "description": {
              "en": "Spicy noodles tossed in a sesame paste, peanut, and chili oil sauce with minced pork and scallions.",
              "es": "Fideos picantes mezclados en una salsa de pasta de sésamo, maní y aceite de chile con cerdo picado y cebollín.",
              "zh-CN": "麻辣面条，配芝麻酱、花生碎、红油和猪肉末。",
              "vi": "Mì cay trộn sốt mè, đậu phộng và dầu ớt cùng thịt heo băm và hành lá.",
              "tl": "Maanghang na noodles sa sesameng sarsa, mani, at chili oil na may giniling na baboy."
            },
            "price": 10.5,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "Dan Dan noodles with spicy sesame sauce",
              "es": "Fideos Dan Dan con salsa picante de sésamo",
              "zh-CN": "担担面",
              "vi": "Mì Dan Dan sốt mè cay",
              "tl": "Dan Dan noodles"
            }
          },
          {
            "id": "sesame-paste-noodles",
            "name": {
              "en": "Cold Sesame Noodles",
              "es": "Fideos fríos de sésamo",
              "zh-CN": "麻酱凉面",
              "vi": "Mì mè lạnh",
              "tl": "Cold Sesame Noodles"
            },
            "description": {
              "en": "Refreshing cold noodles coated in a rich, creamy sesame and peanut dressing.",
              "es": "Fideos fríos refrescantes cubiertos con un aderezo rico y cremoso de sésamo y maní.",
              "zh-CN": "爽口冷面，裹上浓郁的芝麻花生酱汁。",
              "vi": "Mì lạnh thanh mát áo lớp sốt mè đậu phộng béo ngậy.",
              "tl": "Nakahilong malamig na noodles sa mayaman at creamy na sesame at peanut dressing."
            },
            "price": 10,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": {
              "en": "Cold sesame noodles",
              "es": "Fideos fríos de sésamo",
              "zh-CN": "麻酱凉面",
              "vi": "Mì mè lạnh",
              "tl": "Cold sesame noodles"
            }
          }
        ]
      },
      {
        "id": "rice-and-main-dishes",
        "name": {
          "en": "Rice & Main Dishes",
          "es": "Arroz y Platos Principales",
          "zh-CN": "饭类与主菜",
          "vi": "Cơm và món chính",
          "tl": "Rice & Main Dishes"
        },
        "items": [
          {
            "id": "pork-chop-fried-rice",
            "name": {
              "en": "Pork Chop Fried Rice",
              "es": "Arroz frito con chuleta de cerdo",
              "zh-CN": "排骨蛋炒饭",
              "vi": "Cơm chiên sườn heo",
              "tl": "Pork Chop Fried Rice"
            },
            "description": {
              "en": "Wok-tossed egg fried rice served alongside a crispy marinated pork chop.",
              "es": "Arroz frito con huevo al wok servido junto a una chuleta de cerdo marinada y crujiente.",
              "zh-CN": "大火翻炒的蛋炒饭，配香脆炸猪排。",
              "vi": "Cơm chiên trứng thơm ngon ăn kèm sườn heo chiên giòn tẩm ướp.",
              "tl": "Wok-tossed egg fried rice na may kasamang malutong na marinated pork chop."
            },
            "price": 14.5,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "Pork chop fried rice",
              "es": "Arroz frito con chuleta de cerdo",
              "zh-CN": "排骨蛋炒饭",
              "vi": "Cơm chiên sườn heo",
              "tl": "Pork chop fried rice"
            }
          },
          {
            "id": "beef-fried-rice",
            "name": {
              "en": "Beef Fried Rice",
              "es": "Arroz frito con carne de res",
              "zh-CN": "牛肉炒饭",
              "vi": "Cơm chiên bò",
              "tl": "Beef Fried Rice"
            },
            "description": {
              "en": "Classic fried rice with tender beef pieces, eggs, green onions, and soy sauce.",
              "es": "Arroz frito clásico con tiernos trozos de carne de res, huevos, cebollines y salsa de soya.",
              "zh-CN": "经典炒饭，配嫩牛肉粒、鸡蛋、葱花和酱油。",
              "vi": "Cơm chiên truyền thống với thịt bò mềm, trứng, hành lá và nước tương.",
              "tl": "Klasikong fried rice na may malambot na baka, itlog, green onions, at soy sauce."
            },
            "price": 13,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "Beef fried rice",
              "es": "Arroz frito con carne de res",
              "zh-CN": "牛肉炒饭",
              "vi": "Cơm chiên bò",
              "tl": "Beef fried rice"
            }
          },
          {
            "id": "chicken-fried-rice",
            "name": {
              "en": "Chicken Fried Rice",
              "es": "Arroz frito con pollo",
              "zh-CN": "鸡肉炒饭",
              "vi": "Cơm chiên gà",
              "tl": "Chicken Fried Rice"
            },
            "description": {
              "en": "Wok-fried rice with diced chicken breast, eggs, peas, carrots, and scallions.",
              "es": "Arroz frito al wok con pechuga de pollo en cubitos, huevos, guisantes, zanahorias y cebollines.",
              "zh-CN": "大火翻炒鸡肉丁、鸡蛋、青豆、胡萝卜和葱花的炒饭。",
              "vi": "Cơm chiên với thịt gà cắt hạt lựu, trứng, đậu Hà Lan, cà rốt và hành lá.",
              "tl": "Wok-fried rice na may manok, itlog, gisantes, karot, at scallions."
            },
            "price": 12,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "Chicken fried rice",
              "es": "Arroz frito con pollo",
              "zh-CN": "鸡肉炒饭",
              "vi": "Cơm chiên gà",
              "tl": "Chicken fried rice"
            }
          },
          {
            "id": "shrimp-fried-rice",
            "name": {
              "en": "Shrimp Fried Rice",
              "es": "Arroz frito con camarones",
              "zh-CN": "虾仁炒饭",
              "vi": "Cơm chiên tôm",
              "tl": "Shrimp Fried Rice"
            },
            "description": {
              "en": "Flavorful fried rice tossed with plump shrimp, eggs, and green onions.",
              "es": "Arroz frito sabroso mezclado con camarones rechonchos, huevos y cebollines.",
              "zh-CN": "鲜美炒饭，配饱满虾仁、鸡蛋和葱花。",
              "vi": "Cơm chiên đậm đà trộn cùng tôm tươi, trứng và hành lá.",
              "tl": "Masarap na fried rice na may hipon, itlog, at green onions."
            },
            "price": 14,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "Shrimp fried rice",
              "es": "Arroz frito con camarones",
              "zh-CN": "虾仁炒饭",
              "vi": "Cơm chiên tôm",
              "tl": "Shrimp fried rice"
            }
          },
          {
            "id": "braised-beef-rice-bowl",
            "name": {
              "en": "Braised Beef Rice Bowl",
              "es": "Tazón de arroz con res estofada",
              "zh-CN": "红烧牛肉饭",
              "vi": "Cơm bò hầm",
              "tl": "Braised Beef Rice Bowl"
            },
            "description": {
              "en": "Slow-braised tender beef shank served over steamed white rice with seasonal greens.",
              "es": "Espinilla de res tierna cocinada a fuego lento servida sobre arroz blanco al vapor con verduras de temporada.",
              "zh-CN": "慢炖软烂牛腱肉，盖在白米饭上，配时令青菜。",
              "vi": "Thịt bắp bò hầm mềm ăn kèm cơm trắng và rau xanh theo mùa.",
              "tl": "Mabagal na nilutong baka sa ibabaw ng kanin na may mga gulay."
            },
            "price": 12.5,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "Braised beef over rice bowl",
              "es": "Tazón de arroz con res estofada",
              "zh-CN": "红烧牛肉饭",
              "vi": "Cơm bò hầm",
              "tl": "Braised beef rice bowl"
            }
          }
        ]
      },
      {
        "id": "sides",
        "name": {
          "en": "Sides & Extras",
          "es": "Acompañamientos y Extras",
          "zh-CN": "side 小菜/加料",
          "vi": "Món phụ",
          "tl": "Mga Tagiliran"
        },
        "items": [
          {
            "id": "steamed-rice",
            "name": {
              "en": "Steamed White Rice",
              "es": "Arroz blanco al vapor",
              "zh-CN": "白饭",
              "vi": "Cơm trắng",
              "tl": "Steamed White Rice"
            },
            "description": {
              "en": "Fluffy steamed jasmine white rice.",
              "es": "Arroz blanco jazmín al vapor.",
              "zh-CN": "香软白米饭。",
              "vi": "Cơm trắng dẻo thơm.",
              "tl": "Malambot na steamed white rice."
            },
            "price": 2,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": {
              "en": "Steamed white rice bowl",
              "es": "Tazón de arroz blanco al vapor",
              "zh-CN": "白饭",
              "vi": "Chén cơm trắng",
              "tl": "Steamed white rice bowl"
            }
          },
          {
            "id": "fried-egg",
            "name": {
              "en": "Fried Egg",
              "es": "Huevo frito",
              "zh-CN": "荷包蛋",
              "vi": "Trứng ốp la",
              "tl": "Fried Egg"
            },
            "description": {
              "en": "Single sunny-side up or well-done fried egg.",
              "es": "Un huevo frito con la yema blanda o bien cocido.",
              "zh-CN": "单个荷包蛋。",
              "vi": "Một trứng chiên ốp la.",
              "tl": "Isang fried egg."
            },
            "price": 2,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": {
              "en": "Fried egg",
              "es": "Huevo frito",
              "zh-CN": "荷包蛋",
              "vi": "Trứng chiên",
              "tl": "Fried egg"
            }
          }
        ]
      },
      {
        "id": "beverages",
        "name": {
          "en": "Beverages",
          "es": "Bebidas",
          "zh-CN": "饮品",
          "vi": "Đồ uống",
          "tl": "Inumin"
        },
        "items": [
          {
            "id": "soy-milk",
            "name": {
              "en": "Sweet Soy Milk",
              "es": "Leche de soya dulce",
              "zh-CN": "甜豆浆",
              "vi": "Sữa đậu nành ngọt",
              "tl": "Sweet Soy Milk"
            },
            "description": {
              "en": "Traditional freshly prepared sweet soybean milk.",
              "es": "Leche de soya dulce tradicional preparada fresco.",
              "zh-CN": "传统现磨甜豆浆。",
              "vi": "Sữa đậu nành tươi ngọt truyền thống.",
              "tl": "Tradisyonal at sariwang matamis na soy milk."
            },
            "price": 3,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": {
              "en": "Sweet soy milk drink",
              "es": "Bebida de leche de soya dulce",
              "zh-CN": "甜豆浆",
              "vi": "Sữa đậu nành",
              "tl": "Sweet soy milk"
            }
          },
          {
            "id": "taiwanese-bubble-tea",
            "name": {
              "en": "Classic Milk Tea with Boba",
              "es": "Té con leche clásico con boba",
              "zh-CN": "珍珠奶茶",
              "vi": "Trà sữa trân châu truyền thống",
              "tl": "Classic Milk Tea with Boba"
            },
            "description": {
              "en": "Black milk tea served with chewy tapioca pearls.",
              "es": "Té con leche negro servido con perlas de tapioca masticables.",
              "zh-CN": "经典奶茶，配Q弹珍珠。",
              "vi": "Trà sữa đen truyền thống với trân châu dai dai.",
              "tl": "Black milk tea na may chewy tapioca pearls."
            },
            "price": 4.5,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": {
              "en": "Classic milk tea with boba pearls",
              "es": "Té con leche clásico con perlas de boba",
              "zh-CN": "珍珠奶茶",
              "vi": "Trà sữa trân châu",
              "tl": "Classic milk tea with boba"
            }
          },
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
              "en": "Traditional cooling herbal tea.",
              "es": "Té de hierbas refrescante tradicional.",
              "zh-CN": "传统清凉解暑凉茶。",
              "vi": "Trà thảo mộc thanh nhiệt truyền thống.",
              "tl": "Tradisyonal at malamig na herbal tea."
            },
            "price": 3,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": {
              "en": "Traditional herbal tea",
              "es": "Té de hierbas tradicional",
              "zh-CN": "凉茶",
              "vi": "Trà thảo mộc",
              "tl": "Herbal tea"
            }
          },
          {
            "id": "soft-drinks",
            "name": {
              "en": "Assorted Canned Sodas",
              "es": "Refrescos en lata surtidos",
              "zh-CN": "罐装汽水",
              "vi": "Nước ngọt đóng lon",
              "tl": "Assorted Canned Sodas"
            },
            "description": {
              "en": "Choice of Coke, Diet Coke, Sprite, or Dr. Pepper.",
              "es": "Elección de Coke, Diet Coke, Sprite o Dr. Pepper.",
              "zh-CN": "可口可乐、健怡可乐、雪碧或博士椒可选。",
              "vi": "Tùy chọn Coca, Diet Coke, Sprite hoặc Dr. Pepper.",
              "tl": "Pagpipilian ng Coke, Diet Coke, Sprite, o Dr. Pepper."
            },
            "price": 2,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": {
              "en": "Canned sodas",
              "es": "Refrescos en lata",
              "zh-CN": "罐装汽水",
              "vi": "Nước ngọt lon",
              "tl": "Canned sodas"
            }
          }
        ]
      }
    ]
  },
  {
    "id": "tan-tan-restaurant-houston",
    "name": "Tan Tan Restaurant",
    "city": "Houston",
    "state": "TX",
    "neighborhood": "Chinatown",
    "zip": "77036",
    "address": "6816 Ranchester Dr, Houston, TX 77036",
    "phone": "(713) 781-1388",
    "openingHours": {
      "mon": {
        "open": "10:00",
        "close": "21:00"
      },
      "tue": {
        "open": "10:00",
        "close": "21:00"
      },
      "wed": {
        "open": "10:00",
        "close": "21:00"
      },
      "thu": {
        "open": "10:00",
        "close": "21:00"
      },
      "fri": {
        "open": "10:00",
        "close": "21:30"
      },
      "sat": {
        "open": "10:00",
        "close": "21:30"
      },
      "sun": {
        "open": "10:00",
        "close": "21:00"
      }
    },
    "lastVerified": "2027-01-01",
    "sourceUrl": "https://www.tantanrestaurant.com",
    "isPlaceholder": false,
    "categories": [
      {
        "id": "appetizers",
        "name": {
          "en": "Appetizers",
          "es": "Entradas",
          "zh-CN": "开胃菜",
          "vi": "Khai vị",
          "tl": "Pampagana"
        },
        "items": [
          {
            "id": "pork-spring-rolls",
            "name": {
              "en": "Pork Spring Rolls",
              "es": "Rollitos Primavera de Cerdo",
              "zh-CN": "猪肉春卷",
              "vi": "Chả giò heo",
              "tl": "Lumpiang Shanghai"
            },
            "description": {
              "en": "Crispy fried spring rolls filled with seasoned pork and vegetables.",
              "es": "Rollitos primavera fritos y crujientes rellenos de cerdo sazonado y verduras.",
              "zh-CN": "香酥炸春卷，内陷猪肉与蔬菜。",
              "vi": "Chả giò chiên giòn nhân thịt heo và rau củ.",
              "tl": "Malutong na pinritong lumpia na puno ng giniling na baboy at mga gulay."
            },
            "price": 6.5,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "Crispy pork spring rolls",
              "es": "Rollitos primavera de cerdo crujientes",
              "zh-CN": "炸春卷",
              "vi": "Chả giò heo",
              "tl": "Malutong na lumpiang baboy"
            }
          },
          {
            "id": "shrimp-dumplings-steamed",
            "name": {
              "en": "Steamed Shrimp Dumplings",
              "es": "Dumplings de Camarón al Vapor",
              "zh-CN": "蒸虾饺",
              "vi": "Há cảo tôm hấp",
              "tl": "Pinsteamed na Dumpling na Hipon"
            },
            "description": {
              "en": "Delicate translucent wrappers filled with succulent whole shrimp.",
              "es": "Delicadas envolturas traslúcidas rellenas de camarones enteros suculentos.",
              "zh-CN": "晶莹剔透的外皮包裹着鲜嫩虾仁。",
              "vi": "Lớp vỏ mỏng trong suốt nhân tôm tươi ngon.",
              "tl": "Manipis na balat na may lamang masarap na buong hipon."
            },
            "price": 7.25,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "Steamed shrimp dumplings",
              "es": "Dumplings de camarón al vapor",
              "zh-CN": "蒸虾饺",
              "vi": "Há cảo tôm",
              "tl": "Steamed shrimp dumplings"
            }
          }
        ]
      },
      {
        "id": "soups",
        "name": {
          "en": "Soups",
          "es": "Sopas",
          "zh-CN": "汤类",
          "vi": "Món súp",
          "tl": "Mga Sabaw"
        },
        "items": [
          {
            "id": "wonton-soup",
            "name": {
              "en": "Wonton Soup",
              "es": "Sopa Wonton",
              "zh-CN": "云吞汤",
              "vi": "Súp hoành thánh",
              "tl": "Wonton Soup"
            },
            "description": {
              "en": "Pork-filled wontons in a clear, savory chicken broth with scallions.",
              "es": "Wontons rellenos de cerdo en un caldo de pollo claro y sabroso con cebollino.",
              "zh-CN": "猪肉云吞配清鸡汤与葱花。",
              "vi": "Hoành thánh nhân thịt heo trong nước dùng gà trong thanh.",
              "tl": "Wontons na may laman na baboy sa malinaw na sabaw ng manok na may sibuyas."
            },
            "price": 8,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "Wonton soup with pork dumplings",
              "es": "Sopa wonton con dumplings de cerdo",
              "zh-CN": "云吞汤",
              "vi": "Súp hoành thánh",
              "tl": "Wonton soup"
            }
          },
          {
            "id": "hot-and-sour-soup",
            "name": {
              "en": "Hot and Sour Soup",
              "es": "Sopa Agripicante",
              "zh-CN": "酸辣汤",
              "vi": "Súp chua cay",
              "tl": "Hot and Sour Soup"
            },
            "description": {
              "en": "Traditional spicy and tangy soup with bamboo shoots, tofu, and mushrooms.",
              "es": "Sopa tradicional picante y acidita con brotes de bambú, tofu y hongos.",
              "zh-CN": "传统酸辣汤，配竹笋、豆腐与木耳。",
              "vi": "Súp cay chua truyền thống với măng, đậu hũ và nấm.",
              "tl": "Tradisyonaly maanghang at maasim na sabaw na may bamboo shoots, tofu, at kabute."
            },
            "price": 8.5,
            "dietaryTags": [
              "spicy"
            ],
            "imageUrl": null,
            "imageAlt": {
              "en": "Hot and sour soup",
              "es": "Sopa agripicante",
              "zh-CN": "酸辣汤",
              "vi": "Súp chua cay",
              "tl": "Hot and sour soup"
            }
          }
        ]
      },
      {
        "id": "noodle-soups",
        "name": {
          "en": "Noodle Soups",
          "es": "Sopas de Fideos",
          "zh-CN": "面汤类",
          "vi": "Mì nước",
          "tl": "Noodle Soups"
        },
        "items": [
          {
            "id": "tan-tan-special-noodle-soup",
            "name": {
              "en": "Tan Tan Special Noodle Soup",
              "es": "Sopa de Fideos Especial Tan Tan",
              "zh-CN": "檀岛招牌面",
              "vi": "Mì đặc biệt Tan Tan",
              "tl": "Tan Tan Special Noodle Soup"
            },
            "description": {
              "en": "Signature egg noodles with sliced pork, shrimp, squid, and vegetables in a rich broth.",
              "es": "Fideos de huevo emblemáticos con cerdo rebanado, camarones, calamar y verduras en un caldo rico.",
              "zh-CN": "招牌鸡蛋面，配猪肉片、虾仁、鱿鱼与时蔬。",
              "vi": "Mì trứng đặc trưng với thịt heo thái lát, tôm, mực và rau củ trong nước dùng đậm đà.",
              "tl": "Espesyal na egg noodles na may hiwa ng baboy, hipon, pusit, at mga gulay."
            },
            "price": 13.5,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "Tan Tan special noodle soup",
              "es": "Sopa de fideos especial Tan Tan",
              "zh-CN": "招牌面",
              "vi": "Mì đặc biệt Tan Tan",
              "tl": "Tan Tan special noodle soup"
            }
          },
          {
            "id": "beef-stew-noodle-soup",
            "name": {
              "en": "Beef Stew Noodle Soup",
              "es": "Sopa de Fideos con Guiso de Res",
              "zh-CN": "牛肉面",
              "vi": "Mì bò kho",
              "tl": "Beef Stew Noodle Soup"
            },
            "description": {
              "en": "Tender braised beef chunks and noodles in a deeply savory, spiced beef broth.",
              "es": "Trozos de res estofados tiernos y fideos en un caldo de res especiado y profundamente sabroso.",
              "zh-CN": "软烂红烧牛肉块与面条，配浓郁香料牛骨汤。",
              "vi": "Thịt bò hầm mềm và mì trong nước dùng bò đậm đà gia vị.",
              "tl": "Malambot na baka at noodles sa masarap at pampalasang sabaw ng baka."
            },
            "price": 12.95,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "Beef stew noodle soup",
              "es": "Sopa de fideos con guiso de res",
              "zh-CN": "牛肉面",
              "vi": "Mì bò kho",
              "tl": "Beef stew noodle soup"
            }
          }
        ]
      },
      {
        "id": "rice-and-congee",
        "name": {
          "en": "Rice and Congee",
          "es": "Arroz y Congee",
          "zh-CN": "饭与粥类",
          "vi": "Cơm và Cháo",
          "tl": "Kanin at Lugaw"
        },
        "items": [
          {
            "id": "yangchow-fried-rice",
            "name": {
              "en": "Yangchow Fried Rice",
              "es": "Arroz Frito Yangchow",
              "zh-CN": "扬州炒饭",
              "vi": "Cơm chiên Dương Châu",
              "tl": "Yangchow Fried Rice"
            },
            "description": {
              "en": "Classic fried rice wok-tossed with shrimp, Chinese BBQ pork, eggs, and green peas.",
              "es": "Arroz frito clásico salteado al wok con camarones, cerdo BBQ chino, huevos y guisantes.",
              "zh-CN": "经典扬州炒饭，配虾仁、叉烧、鸡蛋与青豆。",
              "vi": "Cơm chiên truyền thống với tôm, xá xíu, trứng và đậu Hà Lan.",
              "tl": "Klasikong fried rice na may hipon, Chinese BBQ pork, itlog, at green peas."
            },
            "price": 12.5,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "Yangchow fried rice",
              "es": "Arroz frito Yangchow",
              "zh-CN": "扬州炒饭",
              "vi": "Cơm chiên Dương Châu",
              "tl": "Yangchow fried rice"
            }
          },
          {
            "id": "pork-and-preserved-egg-congee",
            "name": {
              "en": "Pork and Preserved Egg Congee",
              "es": "Congee de Cerdo y Huevo Milenario",
              "zh-CN": "皮蛋瘦肉粥",
              "vi": "Cháo thịt bằm trứng bắc thảo",
              "tl": "Pork and Preserved Egg Congee"
            },
            "description": {
              "en": "Smooth rice porridge simmered with shredded pork and cured century eggs.",
              "es": "Gachas de arroz suaves cocinadas a fuego lento con cerdo desmenuzado y huevos milenarios curados.",
              "zh-CN": "绵滑白粥，配瘦肉丝与皮蛋。",
              "vi": "Cháo trắng nấu nhừ với thịt heo xé và trứng bắc thảo.",
              "tl": "Malambot na lugaw na niluto na may ginayat na baboy at century eggs."
            },
            "price": 8.5,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "Pork and preserved egg congee",
              "es": "Congee de cerdo y huevo milenario",
              "zh-CN": "皮蛋瘦肉粥",
              "vi": "Cháo thịt bằm trứng bắc thảo",
              "tl": "Pork and preserved egg congee"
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
            "id": "salt-and-pepper-pork-chops",
            "name": {
              "en": "Salt and Pepper Pork Chops",
              "es": "Chuletas de Cerdo con Sal y Pimienta",
              "zh-CN": "椒盐排骨",
              "vi": "Sườn heo muối tiêu",
              "tl": "Salt and Pepper Pork Chops"
            },
            "description": {
              "en": "Crispy fried pork chop chunks tossed with jalapeños, onions, garlic, and coarse salt.",
              "es": "Trozos de chuleta de cerdo fritos y crujientes salteados con jalapeños, cebollas, ajo y sal gruesa.",
              "zh-CN": "外酥里嫩排骨块，配青椒、洋葱、大蒜与椒盐。",
              "vi": "Sườn heo chiên giòn trộn ớt jalapeño, hành tây, tỏi và muối tiêu.",
              "tl": "Malutong na pinritong piraso ng baboy na may jalapeños, sibuyas, bawang, at asin."
            },
            "price": 15.95,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "Salt and pepper pork chops",
              "es": "Chuletas de cerdo con sal y pimienta",
              "zh-CN": "椒盐排骨",
              "vi": "Sườn heo muối tiêu",
              "tl": "Salt and pepper pork chops"
            }
          },
          {
            "id": "beef-with-broccoli",
            "name": {
              "en": "Beef with Broccoli",
              "es": "Res con Brócoli",
              "zh-CN": "西兰花牛肉",
              "vi": "Bò xào bông cải xanh",
              "tl": "Beef with Broccoli"
            },
            "description": {
              "en": "Tender beef slices stir-fried with fresh broccoli florets in a savory brown sauce.",
              "es": "Rebanadas de res tiernas salteadas con floretes de brócoli fresco en una sabrosa salsa marrón.",
              "zh-CN": "嫩牛肉片与新鲜西兰花大火翻炒，配浓郁酱汁。",
              "vi": "Thịt bò mềm xào với bông cải xanh tươi trong sốt nâu đậm đà.",
              "tl": "Malambot na hiwa ng baka na iginisa sa sariwang brokuli sa masarap na brown sauce."
            },
            "price": 14.5,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "Beef with broccoli",
              "es": "Res con brócoli",
              "zh-CN": "西兰花牛肉",
              "vi": "Bò xào bông cải xanh",
              "tl": "Beef with broccoli"
            }
          },
          {
            "id": "kung-pao-chicken",
            "name": {
              "en": "Kung Pao Chicken",
              "es": "Pollo Kung Pao",
              "zh-CN": "宫保鸡丁",
              "vi": "Gà xào Kung Pao",
              "tl": "Kung Pao Chicken"
            },
            "description": {
              "en": "Diced chicken wok-tossed with peanuts, chili peppers, and vegetables in a spicy sauce.",
              "es": "Pollo en trocitos salteado al wok con cacahuetes, chiles y verduras en una salsa picante.",
              "zh-CN": "鸡丁与花生、辣椒和蔬菜大火翻炒，配香辣酱汁。",
              "vi": "Thịt gà cắt hạt lựu xào với đậu phộng, ớt khô và rau củ trong sốt cay.",
              "tl": "Manok na iginisa sa mani, sili, at mga gulay sa maanghang na sarsa."
            },
            "price": 14,
            "dietaryTags": [
              "spicy"
            ],
            "imageUrl": null,
            "imageAlt": {
              "en": "Kung pao chicken with peanuts",
              "es": "Pollo kung pao con cacahuetes",
              "zh-CN": "宫保鸡丁",
              "vi": "Gà xào Kung Pao",
              "tl": "Kung pao chicken"
            }
          }
        ]
      },
      {
        "id": "beverages",
        "name": {
          "en": "Beverages",
          "es": "Bebidas",
          "zh-CN": "饮品",
          "vi": "Đồ uống",
          "tl": "Inumin"
        },
        "items": [
          {
            "id": "vietnamese-iced-coffee",
            "name": {
              "en": "Vietnamese Iced Coffee",
              "es": "Café Helado Vietnamita",
              "zh-CN": "越南冰咖啡",
              "vi": "Cà phê sữa đá",
              "tl": "Vietnamese Iced Coffee"
            },
            "description": {
              "en": "Strong drip coffee mixed with sweet condensed milk over ice.",
              "es": "Café fuerte filtrado mezclado con leche condensada dulce sobre hielo.",
              "zh-CN": "浓缩滴漏咖啡配炼乳与冰块。",
              "vi": "Cà phê phin đậm đà pha với sữa đặc có đường và đá.",
              "tl": "Matapang na kape na hinaluan ng condensed milk at yelo."
            },
            "price": 4.5,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": {
              "en": "Vietnamese iced coffee",
              "es": "Café helado vietnamita",
              "zh-CN": "越南冰咖啡",
              "vi": "Cà phê sữa đá",
              "tl": "Vietnamese iced coffee"
            }
          },
          {
            "id": "soybean-milk",
            "name": {
              "en": "Fresh Soybean Milk",
              "es": "Leche de Soya Fresca",
              "zh-CN": "鲜豆浆",
              "vi": "Sữa đậu nành",
              "tl": "Sariwang Gatas ng Soya"
            },
            "description": {
              "en": "Sweet and comforting freshly prepared soybean milk.",
              "es": "Leche de soya fresca preparada, dulce y reconfortante.",
              "zh-CN": "香甜滋润的现磨鲜豆浆。",
              "vi": "Sữa đậu nành tươi ngon, ngọt dịu.",
              "tl": "Matamis at masarap na sariwang gatas ng soya."
            },
            "price": 3,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": {
              "en": "Fresh soybean milk",
              "es": "Leche de soya fresca",
              "zh-CN": "鲜豆浆",
              "vi": "Sữa đậu nành",
              "tl": "Sariwang gatas ng soya"
            }
          }
        ]
      }
    ]
  },
  {
    "id": "mein-houston",
    "name": "Mein",
    "city": "Houston",
    "state": "TX",
    "neighborhood": "Chinatown / Bellaire",
    "zip": "77036",
    "address": "9630 Bellaire Blvd #AB115, Houston, TX 77036",
    "phone": "(713) 271-9988",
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
    "sourceUrl": "https://www.meinrestaurant.com",
    "isPlaceholder": false,
    "categories": [
      {
        "id": "appetizers",
        "name": {
          "en": "Appetizers",
          "es": "Entradas",
          "zh-CN": "开胃菜",
          "vi": "Khai vị",
          "tl": "Mga Pampagana"
        },
        "items": [
          {
            "id": "crispy-garlic-chicken-wings",
            "name": {
              "en": "Crispy Garlic Chicken Wings",
              "es": "Alitas de pollo crujientes al ajo",
              "zh-CN": "蒜香鸡翅",
              "vi": "Cánh gà chiên tỏi giòn",
              "tl": "Malutong na Pakpak ng Manok na may Bawang"
            },
            "description": {
              "en": "Crispy fried chicken wings tossed with fried garlic and scallions.",
              "es": "Alitas de pollo fritas crujientes con ajo frito y cebollino.",
              "zh-CN": "香酥蒜香鸡翅，撒上炸蒜酥和葱花。",
              "vi": "Cánh gà chiên giòn trộn tỏi phi và hành lá.",
              "tl": "Malutong na pinritong pakpak ng manok na may pritong bawang at sibuyas."
            },
            "price": 11.95,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "Crispy garlic chicken wings",
              "es": "Alitas de pollo crujientes al ajo",
              "zh-CN": "蒜香鸡翅",
              "vi": "Cánh gà chiên tỏi",
              "tl": "Crispy garlic chicken wings"
            }
          },
          {
            "id": "salt-and-pepper-calamari",
            "name": {
              "en": "Salt and Pepper Calamari",
              "es": "Calamar a la sal y pimienta",
              "zh-CN": "椒盐鲜鱿",
              "vi": "Mực rang muối tiêu",
              "tl": "Salt and Pepper Calamari"
            },
            "description": {
              "en": "Lightly battered calamari tossed with jalapeños, bell peppers, and five-spice salt.",
              "es": "Calamar ligeramente empanizado salteado con chiles jalapeños, pimientos y sal de cinco especias.",
              "zh-CN": "脆皮鲜鱿，配墨西哥辣椒、彩椒和五香椒盐。",
              "vi": "Mực tẩm bột nhẹ xào với ớt jalapeño, ớt chuông và muối ngũ vị.",
              "tl": "Calamares na may banayad na batter at hinaluan ng jalapeños, bell peppers, at five-spice salt."
            },
            "price": 13.95,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "Salt and pepper calamari",
              "es": "Calamar a la sal y pimienta",
              "zh-CN": "椒盐鲜鱿",
              "vi": "Mực rang muối tiêu",
              "tl": "Salt and pepper calamari"
            }
          },
          {
            "id": "shanghai-pork-dumplings",
            "name": {
              "en": "Shanghai Pork Dumplings (Xiao Long Bao)",
              "es": "Dumplings de cerdo de Shanghai (Xiao Long Bao)",
              "zh-CN": "上海小笼包",
              "vi": "Há cảo súp heo Thượng Hải",
              "tl": "Shanghai Pork Dumplings (Xiao Long Bao)"
            },
            "description": {
              "en": "Steamed soup dumplings filled with savory pork broth and minced pork.",
              "es": "Dumplings de sopa al vapor rellenos de sabroso caldo de cerdo y carne de cerdo picada.",
              "zh-CN": "传统手工小笼包，内含浓郁鲜美猪肉汤汁。",
              "vi": "Há cảo súp hấp nhân thịt heo và nước dùng đậm đà.",
              "tl": "Steamed soup dumplings na puno ng malinamnam na sabaw ng baboy at giniling na baboy."
            },
            "price": 9.95,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "Shanghai pork soup dumplings",
              "es": "Dumplings de sopa de cerdo de Shanghai",
              "zh-CN": "上海小笼包",
              "vi": "Há cảo súp heo Thượng Hải",
              "tl": "Shanghai pork soup dumplings"
            }
          }
        ]
      },
      {
        "id": "soups",
        "name": {
          "en": "Soups",
          "es": "Sopas",
          "zh-CN": "汤类",
          "vi": "Món súp",
          "tl": "Mga Sabaw"
        },
        "items": [
          {
            "id": "hot-and-sour-soup",
            "name": {
              "en": "Hot and Sour Soup",
              "es": "Sopa agripicante",
              "zh-CN": "酸辣汤",
              "vi": "Súp chua cay",
              "tl": "Hot and Sour Soup"
            },
            "description": {
              "en": "Classic tangy and spicy broth with tofu, bamboo shoots, wood ear mushrooms, and egg.",
              "es": "Caldo clásico acidito y picante con tofu, brotes de bambú, hongos oreja de madera y huevo.",
              "zh-CN": "经典酸辣汤，配豆腐、竹笋、木耳和蛋花。",
              "vi": "Món súp chua cay kinh điển với đậu hũ, măng, nấm mèo và trứng.",
              "tl": "Klasikong maasim at maanghang na sabaw na may tofu, bamboo shoots, wood ear mushrooms, at itlog."
            },
            "price": 6.95,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": {
              "en": "Hot and sour soup",
              "es": "Sopa agripicante",
              "zh-CN": "酸辣汤",
              "vi": "Súp chua cay",
              "tl": "Hot and sour soup"
            }
          },
          {
            "id": "cilantro-and-century-egg-soup-with-pork",
            "name": {
              "en": "Cilantro and Century Egg Soup with Pork",
              "es": "Sopa de cilantro y huevo centenario con cerdo",
              "zh-CN": "香菜皮蛋瘦肉汤",
              "vi": "Súp ngò rí trứng bắc thảo thịt heo",
              "tl": "Cilantro and Century Egg Soup with Pork"
            },
            "description": {
              "en": "Comforting broth simmered with lean pork slices, century egg wedges, and fresh cilantro.",
              "es": "Caldo reconfortante cocinado a fuego lento con rodajas de cerdo magro, trozos de huevo centenario y cilantro fresco.",
              "zh-CN": "温润滋补汤品，含瘦肉片、皮蛋和新鲜香菜。",
              "vi": "Món súp ấm cúng nấu với thịt heo nạc, trứng bắc thảo và ngò rí tươi.",
              "tl": "Nakakaginhawang sabaw na nilaga na may manipis na baboy, century egg, at sariwang cilantro."
            },
            "price": 12.95,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "Cilantro and century egg soup with pork",
              "es": "Sopa de cilantro y huevo centenario con cerdo",
              "zh-CN": "香菜皮蛋瘦肉汤",
              "vi": "Súp ngò rí trứng bắc thảo thịt heo",
              "tl": "Cilantro and century egg soup with pork"
            }
          }
        ]
      },
      {
        "id": "noodle-soups",
        "name": {
          "en": "Noodle Soups",
          "es": "Sopas de fideos",
          "zh-CN": "汤面类",
          "vi": "Mì nước",
          "tl": "Mga Noodle Soup"
        },
        "items": [
          {
            "id": "beef-stew-noodle-soup",
            "name": {
              "en": "Beef Stew Noodle Soup",
              "es": "Sopa de fideos con estofado de res",
              "zh-CN": "川味牛肉面 / 萝卜牛腩面",
              "vi": "Mì bò kho",
              "tl": "Beef Stew Noodle Soup"
            },
            "description": {
              "en": "Slow-braised tender beef shank and brisket served over house-made noodles in a rich beef broth.",
              "es": "Chamorro y falda de res tiernos cocinados a fuego lento servidos sobre fideos caseros en un rico caldo de res.",
              "zh-CN": "秘制浓汤牛腩面，配慢炖入味的牛腱与牛腩，手工面条。",
              "vi": "Thịt bắp bò và gân bò hầm mềm ăn kèm mì tươi trong nước dùng bò đậm đà.",
              "tl": "Mabagal na nilagang baka na inihain sa ibabaw ng gawang-bahay na noodles sa mayaman na sabaw ng baka."
            },
            "price": 14.95,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "Beef stew noodle soup",
              "es": "Sopa de fideos con estofado de res",
              "zh-CN": "牛腩面",
              "vi": "Mì bò kho",
              "tl": "Beef stew noodle soup"
            }
          },
          {
            "id": "hong-kong-style-wonton-noodle-soup",
            "name": {
              "en": "Hong Kong Style Wonton Noodle Soup",
              "es": "Sopa de fideos con wonton al estilo Hong Kong",
              "zh-CN": "港式鲜虾云吞面",
              "vi": "Mì hoành thánh tôm kiểu Hồng Kông",
              "tl": "Hong Kong Style Wonton Noodle Soup"
            },
            "description": {
              "en": "Shrimp and pork wontons served with thin egg noodles in a clear, umami-rich chicken and dried flounder broth.",
              "es": "Wontons de camarón y cerdo servidos con fideos delgados de huevo en un caldo claro y umami de pollo y lenguado seco.",
              "zh-CN": "港式鲜虾云吞面，配弹牙幼面和浓郁大地鱼鸡清汤。",
              "vi": "Hoành thánh tôm thịt ăn kèm mì trứng mỏng trong nước dùng gà và cá bơn khô trong veo, đậm đà.",
              "tl": "Wonton ng hipon at baboy na inihain kasama ang manipis na egg noodles sa malinaw na sabaw."
            },
            "price": 13.95,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "Hong Kong style wonton noodle soup",
              "es": "Sopa de fideos con wonton al estilo Hong Kong",
              "zh-CN": "港式鲜虾云吞面",
              "vi": "Mì hoành thánh tôm kiểu Hồng Kông",
              "tl": "Hong Kong style wonton noodle soup"
            }
          }
        ]
      },
      {
        "id": "dry-noodles-and-congee",
        "name": {
          "en": "Dry Noodles & Congee",
          "es": "Fideos secos y Congee",
          "zh-CN": "捞面与粥品",
          "vi": "Mì khô và cháo",
          "tl": "Dry Noodles at Congee"
        },
        "items": [
          {
            "id": "mein-special-dry-noodles",
            "name": {
              "en": "Mein Special Dry Noodles",
              "es": "Fideos secos especiales Mein",
              "zh-CN": "招牌美恩捞面",
              "vi": "Mì khô đặc biệt Mein",
              "tl": "Mein Special Dry Noodles"
            },
            "description": {
              "en": "Egg noodles tossed in a special house soy-scallion oil sauce, served with roasted pork and greens.",
              "es": "Fideos de huevo salteados en una salsa especial de aceite de cebollino y soya de la casa, servidos con cerdo asado y verduras.",
              "zh-CN": "秘制葱油酱汁捞面，配叉烧肉与时令蔬菜。",
              "vi": "Mì trứng trộn sốt dầu hành xì dầu đặc biệt, ăn kèm thịt xá xíu và rau xanh.",
              "tl": "Egg noodles na hinaluan ng espesyal na soy-scallion oil sauce, kasama ang inihaw na baboy at gulay."
            },
            "price": 13.5,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "Mein special dry noodles",
              "es": "Fideos secos especiales Mein",
              "zh-CN": "招牌美恩捞面",
              "vi": "Mì khô đặc biệt Mein",
              "tl": "Mein special dry noodles"
            }
          },
          {
            "id": "pork-and-preserved-egg-congee",
            "name": {
              "en": "Pork and Preserved Egg Congee",
              "es": "Congee de cerdo y huevo centenario",
              "zh-CN": "皮蛋瘦肉粥",
              "vi": "Cháo thịt băm trứng bắc thảo",
              "tl": "Pork and Preserved Egg Congee"
            },
            "description": {
              "en": "Smooth, slow-cooked rice porridge with shredded lean pork and century egg pieces.",
              "es": "Gachas de arroz suaves y cocinadas a fuego lento con cerdo magro desmenuzado y trozos de huevo centenario.",
              "zh-CN": "传统绵滑皮蛋瘦肉粥，香浓暖胃。",
              "vi": "Cháo gạo nấu nhừ mịn màng với thịt heo nạc xé sợi và trứng bắc thảo.",
              "tl": "Malambot na sinangag o lugaw na niluto nang mabagal na may ginayat na payat na baboy at century egg."
            },
            "price": 9.95,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "Pork and preserved egg congee",
              "es": "Congee de cerdo y huevo centenario",
              "zh-CN": "皮蛋瘦肉粥",
              "vi": "Cháo thịt băm trứng bắc thảo",
              "tl": "Pork and preserved egg congee"
            }
          }
        ]
      },
      {
        "id": "rice-and-entrees",
        "name": {
          "en": "Rice & Entrees",
          "es": "Arroz y platos principales",
          "zh-CN": "饭类与小炒",
          "vi": "Cơm và món chính",
          "tl": "Kanin at Mga Pangunahing Putahe"
        },
        "items": [
          {
            "id": "yangzhou-fried-rice",
            "name": {
              "en": "Yangzhou Fried Rice",
              "es": "Arroz frito Yangzhou",
              "zh-CN": "扬州炒饭",
              "vi": "Cơm chiên Dương Châu",
              "tl": "Yangzhou Fried Rice"
            },
            "description": {
              "en": "Classic wok-fried rice with shrimp, Chinese BBQ pork, eggs, green peas, and carrots.",
              "es": "Arroz clásico frito al wok con camarones, cerdo BBQ chino, huevos, guisantes y zanahorias.",
              "zh-CN": "经典扬州炒饭，配鲜虾、叉烧肉、鸡蛋、青豆和胡萝卜。",
              "vi": "Cơm chiên chảo gang truyền thống với tôm, xá xíu, trứng, đậu Hà Lan và cà rốt.",
              "tl": "Klasikong wok-fried rice na may hipon, Chinese BBQ pork, itlog, green peas, at carrots."
            },
            "price": 15.95,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "Yangzhou fried rice",
              "es": "Arroz frito Yangzhou",
              "zh-CN": "扬州炒饭",
              "vi": "Cơm chiên Dương Châu",
              "tl": "Yangzhou fried rice"
            }
          },
          {
            "id": "beef-chow-fun",
            "name": {
              "en": "Beef Chow Fun",
              "es": "Fideos de arroz salteados con res (Chow Fun)",
              "zh-CN": "干炒牛河",
              "vi": "Hủ tiếu xào bò",
              "tl": "Beef Chow Fun"
            },
            "description": {
              "en": "Wide flat rice noodles wok-seared with tender beef slices, bean sprouts, and onions in savory soy sauce.",
              "es": "Fideos de arroz planos y anchos salteados al wok con tiernas rodajas de res, brotes de soya y cebollas en salsa de soya.",
              "zh-CN": "广式干炒牛河，配大片软嫩牛肉、芽菜和洋葱，锅气十足。",
              "vi": "Hủ tiếu dẹt xào chảo với thịt bò mềm, giá đỗ và hành tây trong nước tương thơm ngon.",
              "tl": "Malapad na flat rice noodles na inihaw sa wok na may malambot na hiwa ng baka, bean sprouts, at sibuyas."
            },
            "price": 16.95,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "Beef chow fun",
              "es": "Fideos de arroz salteados con res",
              "zh-CN": "干炒牛河",
              "vi": "Hủ tiếu xào bò",
              "tl": "Beef chow fun"
            }
          },
          {
            "id": "mapo-tofu-with-rice",
            "name": {
              "en": "Mapo Tofu with Rice",
              "es": "Mapo Tofu con arroz",
              "zh-CN": "麻婆豆腐饭",
              "vi": "Đậu hũ Mapo ăn kèm cơm",
              "tl": "Mapo Tofu na may Kanin"
            },
            "description": {
              "en": "Silken tofu and minced pork cooked in a spicy, numbing Sichuan chili bean sauce, served over steamed rice.",
              "es": "Tofu sedoso y cerdo picado cocinados en una salsa picante y adormecedora de frijol de chile de Sichuan, servidos sobre arroz al vapor.",
              "zh-CN": "麻辣鲜香的麻婆豆腐，配软糯白米饭。",
              "vi": "Đậu hũ non và thịt heo băm nấu trong sốt đậu cay tê Tứ Xuyên, ăn kèm cơm trắng.",
              "tl": "Silken tofu at giniling na baboy na niluto sa maanghang at namamanhid na sarsa, inihain sa kanin."
            },
            "price": 14.5,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "Mapo tofu with rice",
              "es": "Mapo Tofu con arroz",
              "zh-CN": "麻婆豆腐饭",
              "vi": "Đậu hũ Mapo ăn kèm cơm",
              "tl": "Mapo tofu with rice"
            }
          }
        ]
      },
      {
        "id": "vegetables-and-sides",
        "name": {
          "en": "Vegetables & Sides",
          "es": "Verduras y guarniciones",
          "zh-CN": "时蔬小菜",
          "vi": "Rau củ và món phụ",
          "tl": "Mga Gulay at Sidings"
        },
        "items": [
          {
            "id": "garlic-chinese-broccoli",
            "name": {
              "en": "Garlic Chinese Broccoli (Gai Lan)",
              "es": "Brócoli chino al ajo (Gai Lan)",
              "zh-CN": "蒜蓉炒芥蓝",
              "vi": "Cải làn xào tỏi",
              "tl": "Garlic Chinese Broccoli (Gai Lan)"
            },
            "description": {
              "en": "Fresh Chinese broccoli wok-tossed with fragrant garlic and light savory sauce.",
              "es": "Brócoli chino fresco salteado al wok con ajo fragante y salsa ligera y sabrosa.",
              "zh-CN": "清炒蒜蓉芥蓝，爽脆清甜。",
              "vi": "Cải làn tươi xào chảo với tỏi thơm và nước sốt thanh nhẹ.",
              "tl": "Sariwang Chinese broccoli na iginisa sa mabangong bawang at magaan na malinamnam na sarsa."
            },
            "price": 12.95,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": {
              "en": "Garlic Chinese broccoli",
              "es": "Brócoli chino al ajo",
              "zh-CN": "蒜蓉炒芥蓝",
              "vi": "Cải làn xào tỏi",
              "tl": "Garlic Chinese broccoli"
            }
          },
          {
            "id": "steamed-white-rice",
            "name": {
              "en": "Steamed White Rice",
              "es": "Arroz blanco al vapor",
              "zh-CN": "白米饭",
              "vi": "Cơm trắng",
              "tl": "Steamed White Rice"
            },
            "description": {
              "en": "Fluffy steamed jasmine white rice.",
              "es": "Arroz blanco jazmín al vapor.",
              "zh-CN": "香软白米饭。",
              "vi": "Cơm trắng gạo là nhài mềm dẻo.",
              "tl": "Malambot na steamed jasmine white rice."
            },
            "price": 2.5,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": {
              "en": "Steamed white rice",
              "es": "Arroz blanco al vapor",
              "zh-CN": "白米饭",
              "vi": "Cơm trắng",
              "tl": "Steamed white rice"
            }
          }
        ]
      },
      {
        "id": "beverages",
        "name": {
          "en": "Beverages",
          "es": "Bebidas",
          "zh-CN": "饮品",
          "vi": "Đồ uống",
          "tl": "Mga Inumin"
        },
        "items": [
          {
            "id": "hong-kong-style-milk-tea",
            "name": {
              "en": "Hong Kong Style Milk Tea",
              "es": "Té con leche al estilo Hong Kong",
              "zh-CN": "港式奶茶",
              "vi": "Trà sữa kiểu Hồng Kông",
              "tl": "Hong Kong Style Milk Tea"
            },
            "description": {
              "en": "Smooth and rich black tea blended with evaporated milk.",
              "es": "Té negro suave y rico mezclado con leche evaporada.",
              "zh-CN": "丝滑香浓的港式经典奶茶。",
              "vi": "Trà đen đậm đà pha cùng sữa đặc thơm ngon, béo ngậy.",
              "tl": "Malambot at mayamang black tea na hinaluan ng evaporated milk."
            },
            "price": 4.5,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": {
              "en": "Hong Kong style milk tea",
              "es": "Té con leche al estilo Hong Kong",
              "zh-CN": "港式奶茶",
              "vi": "Trà sữa kiểu Hồng Kông",
              "tl": "Hong Kong style milk tea"
            }
          },
          {
            "id": "iced-lemon-tea",
            "name": {
              "en": "Iced Lemon Tea",
              "es": "Té helado con limón",
              "zh-CN": "冻柠檬茶",
              "vi": "Trà chanh đá",
              "tl": "Iced Lemon Tea"
            },
            "description": {
              "en": "Refreshing black tea served cold with fresh lemon slices.",
              "es": "Té negro refrescante servido frío con rodajas de limón fresco.",
              "zh-CN": "清爽冰冻柠檬红茶，解腻开胃。",
              "vi": "Trà đen giải khát phục vụ lạnh với những lát chanh tươi.",
              "tl": "Naka-refresh na black tea na malamig na inihain na may sariwang hiwa ng lemon."
            },
            "price": 4.25,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": {
              "en": "Iced lemon tea",
              "es": "Té helado con limón",
              "zh-CN": "冻柠檬茶",
              "vi": "Trà chanh đá",
              "tl": "Iced lemon tea"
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
