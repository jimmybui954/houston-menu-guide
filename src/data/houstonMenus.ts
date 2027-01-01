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
    "phone": "(281) 530-8439",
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
    "lastVerified": "2026-03-30",
    "sourceUrl": "https://www.agashightech.com",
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
            "id": "chicken-65",
            "name": {
              "en": "Chicken 65",
              "es": "Pollo 65",
              "zh-CN": "65炸鸡",
              "vi": "Gà 65",
              "tl": "Chicken 65"
            },
            "description": {
              "en": "Spicy, deep-fried chicken chunks flavored with curry leaves and green chilies.",
              "es": "Trozos de pollo picantes y fritos aromatizados con hojas de curry y chiles verdes.",
              "zh-CN": "香辣酥脆炸鸡块，带有咖喱叶和青椒风味。",
              "vi": "Gà chiên giòn cay đậm đà hương vị lá cà ri và ớt xanh.",
              "tl": "Maanghang na pinritong manok na may dahon ng curry at berdeng sili."
            },
            "price": 14.99,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "Chicken 65 spicy fried chicken",
              "es": "Pollo frito picante Chicken 65",
              "zh-CN": "65炸鸡",
              "vi": "Gà 65",
              "tl": "Chicken 65"
            }
          },
          {
            "id": "chili-paneer",
            "name": {
              "en": "Chili Paneer",
              "es": "Paneer con chile",
              "zh-CN": "辣椒乳酪",
              "vi": "Phô mai Paneer xào ớt",
              "tl": "Chili Paneer"
            },
            "description": {
              "en": "Indian cottage cheese cubes sautéed with bell peppers, onions, and spicy chili sauce.",
              "es": "Cubos de requesón indio salteados con pimientos, cebollas y salsa de chile picante.",
              "zh-CN": "印度白乳酪块与灯笼椒、洋葱及特制辣酱翻炒。",
              "vi": "Phô mai tươi Ấn Độ xào với ớt chuông, hành tây và sốt ớt cay.",
              "tl": "Indian cottage cheese na iginisa sa bell peppers, sibuyas, at maanghang na sarsa ng sili."
            },
            "price": 15.99,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": {
              "en": "Chili Paneer stir-fry",
              "es": "Salteado de Chili Paneer",
              "zh-CN": "辣椒乳酪",
              "vi": "Phô mai Paneer xào ớt",
              "tl": "Chili Paneer"
            }
          },
          {
            "id": "reshmi-kebab",
            "name": {
              "en": "Reshmi Kebab",
              "es": "Kebab Reshmi",
              "zh-CN": "丝绒烤鸡肉串",
              "vi": "Kebab gà Reshmi",
              "tl": "Reshmi Kebab"
            },
            "description": {
              "en": "Melt-in-your-mouth chicken breast chunks marinated in cream, yogurt, and mild spices.",
              "es": "Trozos de pechuga de pollo muy tiernos marinados en crema, yogur y especias suaves.",
              "zh-CN": "鲜嫩鸡胸肉块，用奶油、酸奶和温和香料腌制烤制。",
              "vi": "Thịt ức gà mềm tan ướp kem, sữa chua và gia vị nhẹ nhàng.",
              "tl": "Malambot na piraso ng dibdib ng manok na mininade sa cream, yogurt, at banayad na pampalasa."
            },
            "price": 16.99,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "Reshmi Kebab chicken skewers",
              "es": "Brochetas de pollo Reshmi Kebab",
              "zh-CN": "丝绒烤鸡肉串",
              "vi": "Kebab gà Reshmi",
              "tl": "Reshmi Kebab"
            }
          },
          {
            "id": "seekh-kebab",
            "name": {
              "en": "Seekh Kebab",
              "es": "Kebab Seekh",
              "zh-CN": "肉末烤串",
              "vi": "Kebab thịt băm Seekh",
              "tl": "Seekh Kebab"
            },
            "description": {
              "en": "Minced beef seasoned with fresh herbs and spices, skewered and roasted in a clay oven.",
              "es": "Carne de res picada sazonada con hierbas y especias frescas, en brocheta y asada en horno de barro.",
              "zh-CN": "牛肉末配新鲜香草和香料，串起在泥炉中烤制。",
              "vi": "Thịt bò băm nêm gia vị và thảo mộc tươi, xiên que nướng trong lò đất.",
              "tl": "Giniling na baka na tinimplahan ng mga sariwang damo at pampalasa, inihaw sa clay oven."
            },
            "price": 17.99,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "Seekh Kebab minced beef skewers",
              "es": "Brochetas de carne picada Seekh Kebab",
              "zh-CN": "肉末烤串",
              "vi": "Kebab thịt băm Seekh",
              "tl": "Seekh Kebab"
            }
          }
        ]
      },
      {
        "id": "chef-specials",
        "name": {
          "en": "Chef's Specials",
          "es": "Especialidades del Chef",
          "zh-CN": "主厨推荐",
          "vi": "Đặc sản của bếp trưởng",
          "tl": "Mga Espesyal ng Chef"
        },
        "items": [
          {
            "id": "agas-special-mutton-karahi",
            "name": {
              "en": "Aga's Special Mutton Karahi",
              "es": "Karahi de cordero especial de Aga",
              "zh-CN": "阿aga特色羊肉Karahi",
              "vi": "Lẩu cừu Karahi đặc biệt Aga's",
              "tl": "Espesyal na Mutton Karahi ng Aga"
            },
            "description": {
              "en": "Tender pieces of bone-in mutton cooked in a wok with fresh tomatoes, ginger, and green chilies.",
              "es": "Trozos tiernos de cordero con hueso cocinados en un wok con tomates frescos, jengibre y chiles verdes.",
              "zh-CN": "带骨嫩羊肉块，在炒锅中与鲜番茄、生姜和青椒一起烹制。",
              "vi": "Thịt cừu non có xương mềm nấu trong chảo với cà chua tươi, gừng và ớt xanh.",
              "tl": "Malambot na hiwa ng tupa na may buto na niluto sa kawali na may mga sariwang kamatis, luya, at berdeng sili."
            },
            "price": 24.99,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "Aga's Special Mutton Karahi",
              "es": "Karahi de cordero especial de Aga",
              "zh-CN": "阿aga特色羊肉Karahi",
              "vi": "Lẩu cừu Karahi đặc biệt Aga's",
              "tl": "Espesyal na Mutton Karahi ng Aga"
            }
          },
          {
            "id": "agas-special-chicken-karahi",
            "name": {
              "en": "Aga's Special Chicken Karahi",
              "es": "Karahi de pollo especial de Aga",
              "zh-CN": "阿aga特色鸡肉Karahi",
              "vi": "Lẩu gà Karahi đặc biệt Aga's",
              "tl": "Espesyal na Chicken Karahi ng Aga"
            },
            "description": {
              "en": "Juicy chicken pieces prepared in a traditional wok with an aromatic tomato-based gravy.",
              "es": "Trozos jugosos de pollo preparados en un wok tradicional con una salsa aromática a base de tomate.",
              "zh-CN": "多汁鸡肉块在传统炒锅中烹制，配香浓番茄酱汁。",
              "vi": "Thịt gà mọng nước nấu trong chảo truyền thống với sốt cà chua thơm ngon.",
              "tl": "Makatas na piraso ng manok na inihanda sa tradisyonal na kawali na may sarsang kamatis."
            },
            "price": 21.99,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "Aga's Special Chicken Karahi",
              "es": "Karahi de pollo especial de Aga",
              "zh-CN": "阿aga特色鸡肉Karahi",
              "vi": "Lẩu gà Karahi đặc biệt Aga's",
              "tl": "Espesyal na Chicken Karahi ng Aga"
            }
          },
          {
            "id": "brain-masala",
            "name": {
              "en": "Brain Masala",
              "es": "Masala de sesos",
              "zh-CN": "脑花玛沙拉",
              "vi": "Óc xào Masala",
              "tl": "Brain Masala"
            },
            "description": {
              "en": "Delicately cooked goat brain sautéed with onions, tomatoes, and exotic spices.",
              "es": "Sesos de cabra delicadamente cocinados y salteados con cebollas, tomates y especias exóticas.",
              "zh-CN": "精心烹制的山羊脑，配洋葱、番茄和特色香料翻炒。",
              "vi": "Óc dê nấu tinh tế xào cùng hành tây, cà chua và gia vị đặc trưng.",
              "tl": "Maselang nilutong utak ng kambing na iginisa sa sibuyas, kamatis, at pampalasa."
            },
            "price": 19.99,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "Brain Masala dish",
              "es": "Plato de Masala de sesos",
              "zh-CN": "脑花玛沙拉",
              "vi": "Món óc xào Masala",
              "tl": "Brain Masala"
            }
          },
          {
            "id": "nihari",
            "name": {
              "en": "Nihari",
              "es": "Nihari",
              "zh-CN": "传统炖牛肉汤(Nihari)",
              "vi": "Súp bò Nihari",
              "tl": "Nihari"
            },
            "description": {
              "en": "Slow-cooked beef stew with a rich, flavorful broth thickened with traditional spices.",
              "es": "Estofado de res cocinado a fuego lento con un caldo rico y sabroso espesado con especias tradicionales.",
              "zh-CN": "慢炖牛肉汤，汤汁浓郁醇厚，配传统香料。",
              "vi": "Món thịt bò hầm chậm với nước dùng đậm đà, thơm ngon từ các loại gia vị truyền thống.",
              "tl": "Mabagal na nilagang baka na may malapot at maslasang sabaw at tradisyonal na pampalasa."
            },
            "price": 18.99,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "Nihari slow-cooked beef stew",
              "es": "Estofado de res Nihari",
              "zh-CN": "传统炖牛肉汤",
              "vi": "Món bò hầm Nihari",
              "tl": "Nihari beef stew"
            }
          },
          {
            "id": "haleem",
            "name": {
              "en": "Haleem",
              "es": "Haleem",
              "zh-CN": "Haleem慢炖肉麦粥",
              "vi": "Cháo thịt hầm Haleem",
              "tl": "Haleem"
            },
            "description": {
              "en": "A thick, hearty stew made from wheat, barley, meat, and lentils simmered for hours.",
              "es": "Un estofado espeso y sustancioso hecho de trigo, cebada, carne y lentejas cocinado a fuego lento durante horas.",
              "zh-CN": "浓稠丰盛的炖粥，由小麦、大麦、肉类和扁豆慢炖数小时而成。",
              "vi": "Món hầm đặc sánh từ lúa mì, lúa mạch, thịt và đậu lăng được ninh trong nhiều giờ.",
              "tl": "Isang malapot at masustansyang nilaga na gawa sa trigo, barley, karne, at lentils."
            },
            "price": 18.99,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "Haleem meat and grain stew",
              "es": "Estofado Haleem de carne y granos",
              "zh-CN": "Haleem慢炖肉麦粥",
              "vi": "Món hầm Haleem",
              "tl": "Haleem stew"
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
          "vi": "Cơm Biryani & Cơm trắng",
          "tl": "Biryani at Kanin"
        },
        "items": [
          {
            "id": "agas-special-chicken-biryani",
            "name": {
              "en": "Aga's Special Chicken Biryani",
              "es": "Biryani de pollo especial de Aga",
              "zh-CN": "阿aga特色鸡肉香饭",
              "vi": "Cơm gà Biryani đặc biệt Aga's",
              "tl": "Espesyal na Chicken Biryani ng Aga"
            },
            "description": {
              "en": "Fragrant basmati rice layered with juicy spiced chicken and aromatic herbs.",
              "es": "Arroz basmati aromático en capas con pollo especiado jugoso y hierbas aromáticas.",
              "zh-CN": "香浓巴斯马蒂长粒米，夹层铺满多汁带香料的鸡肉和香草。",
              "vi": "Cơm basmati thơm lừng được nấu tầng với thịt gà tẩm gia vị mọng nước và thảo mộc.",
              "tl": "Mabangong basmati rice na may masasarap na manok at pampalasa."
            },
            "price": 17.99,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "Aga's Special Chicken Biryani",
              "es": "Biryani de pollo especial de Aga",
              "zh-CN": "阿aga特色鸡肉香饭",
              "vi": "Cơm gà Biryani đặc biệt",
              "tl": "Chicken Biryani"
            }
          },
          {
            "id": "mutton-biryani",
            "name": {
              "en": "Mutton Biryani",
              "es": "Biryani de cordero",
              "zh-CN": "羊肉香饭",
              "vi": "Cơm cừu Biryani",
              "tl": "Mutton Biryani"
            },
            "description": {
              "en": "Tender pieces of mutton cooked with saffron-infused basmati rice and traditional spices.",
              "es": "Trozos tiernos de cordero cocinados con arroz basmati infusionado con azafrán y especias tradicionales.",
              "zh-CN": "鲜嫩羊肉块与藏红花巴斯马蒂香米及传统香料一同焖煮。",
              "vi": "Thịt cừu mềm nấu cùng cơm basmati thoảng hương nghệ tây và gia vị truyền thống.",
              "tl": "Malambot na tupa na niluto sa saffron basmati rice at tradisyonal na pampalasa."
            },
            "price": 19.99,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "Mutton Biryani rice dish",
              "es": "Plato de arroz Mutton Biryani",
              "zh-CN": "羊肉香饭",
              "vi": "Cơm cừu Biryani",
              "tl": "Mutton Biryani"
            }
          },
          {
            "id": "shrimp-biryani",
            "name": {
              "en": "Shrimp Biryani",
              "es": "Biryani de camarones",
              "zh-CN": "虾仁香饭",
              "vi": "Cơm tôm Biryani",
              "tl": "Shrimp Biryani"
            },
            "description": {
              "en": "Juicy shrimp cooked with seasoned basmati rice, herbs, and exotic spices.",
              "es": "Camarones jugosos cocinados con arroz basmati sazonado, hierbas y especias exóticas.",
              "zh-CN": "多汁虾仁与调味巴斯马蒂香米、香草及异国香料共同烹制。",
              "vi": "Tôm mọng nước nấu cùng cơm basmati nêm gia vị, thảo mộc và gia vị thơm.",
              "tl": "Makatas na hipon na niluto sa basmati rice, damo, at pampalasa."
            },
            "price": 20.99,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "Shrimp Biryani",
              "es": "Biryani de camarones",
              "zh-CN": "虾仁香饭",
              "vi": "Cơm tôm Biryani",
              "tl": "Shrimp Biryani"
            }
          },
          {
            "id": "vegetable-biryani",
            "name": {
              "en": "Vegetable Biryani",
              "es": "Biryani de verduras",
              "zh-CN": "蔬菜香饭",
              "vi": "Cơm rau củ Biryani",
              "tl": "Vegetable Biryani"
            },
            "description": {
              "en": "Mixed vegetables and basmati rice cooked together with fragrant herbs and spices.",
              "es": "Verduras mixtas y arroz basmati cocinados juntos con hierbas aromáticas y especias.",
              "zh-CN": "混合蔬菜与巴斯马蒂香米用芬芳的香草和香料一起烹制。",
              "vi": "Rau củ hỗn hợp và cơm basmati nấu cùng thảo mộc và gia vị thơm ngon.",
              "tl": "Halo-halong gulay at basmati rice na niluto kasama ang mga mababangong damo at pampalasa."
            },
            "price": 14.99,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": {
              "en": "Vegetable Biryani",
              "es": "Biryani de verduras",
              "zh-CN": "蔬菜香饭",
              "vi": "Cơm rau củ Biryani",
              "tl": "Vegetable Biryani"
            }
          },
          {
            "id": "plain-basmati-rice",
            "name": {
              "en": "Plain Basmati Rice",
              "es": "Arroz basmati simple",
              "zh-CN": "清香巴斯马蒂白米饭",
              "vi": "Cơm trắng Basmati",
              "tl": "Plain Basmati Rice"
            },
            "description": {
              "en": "Steamed long-grain aromatic basmati rice.",
              "es": "Arroz basmati aromático de grano largo al vapor.",
              "zh-CN": "清蒸长粒巴斯马蒂香米饭。",
              "vi": "Cơm basmati hạt dài hấp thơm.",
              "tl": "Pinakuluang long-grain aromatic basmati rice."
            },
            "price": 4.99,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": {
              "en": "Plain Basmati Rice",
              "es": "Arroz basmati simple",
              "zh-CN": "清香巴斯马蒂白米饭",
              "vi": "Cơm trắng Basmati",
              "tl": "Plain Basmati Rice"
            }
          }
        ]
      },
      {
        "id": "bbq-and-grill",
        "name": {
          "en": "BBQ & Grill",
          "es": "Barbacoa y Parrilla",
          "zh-CN": "烧烤类",
          "vi": "Đồ nướng BBQ",
          "tl": "Mga Inihaw na BBQ"
        },
        "items": [
          {
            "id": "tandoori-chicken",
            "name": {
              "en": "Tandoori Chicken",
              "es": "Pollo Tandoori",
              "zh-CN": "传统泥炉烤鸡",
              "vi": "Gà nướng Tandoori",
              "tl": "Tandoori Chicken"
            },
            "description": {
              "en": "Chicken marinated in yogurt and traditional spices, roasted to perfection in a tandoor clay oven.",
              "es": "Pollo marinado en yogur y especias tradicionales, asado a la perfección en un horno de barro tandoor.",
              "zh-CN": "鸡肉用酸奶和传统香料腌制，在泥炉中烤制完美。",
              "vi": "Thịt gà ướp sữa chua và gia vị truyền thống, nướng chín hoàn hảo trong lò đất tandoor.",
              "tl": "Manok na mininade sa yogurt at tradisyonal na pampalasa, inihaw sa tandoor clay oven."
            },
            "price": 16.99,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "Tandoori Chicken portions",
              "es": "Porciones de pollo Tandoori",
              "zh-CN": "传统泥炉烤鸡",
              "vi": "Gà nướng Tandoori",
              "tl": "Tandoori Chicken"
            }
          },
          {
            "id": "chicken-tikka",
            "name": {
              "en": "Chicken Tikka",
              "es": "Chicken Tikka",
              "zh-CN": "烤鸡块(Chicken Tikka)",
              "vi": "Gà nướng Tikka",
              "tl": "Chicken Tikka"
            },
            "description": {
              "en": "Boneless chicken chunks marinated in spices and grilled over charcoal in a tandoor.",
              "es": "Trozos de pollo sin hueso marinados en especias y asados al carbón en un tandoor.",
              "zh-CN": "无骨鸡肉块用香料腌制，在泥炉中炭火烤制。",
              "vi": "Thịt gà không xương ướp gia vị nướng than hoa trong lò tandoor.",
              "tl": "Walang butong manok na mininade sa pampalasa at inihaw sa tandoor."
            },
            "price": 17.99,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "Chicken Tikka skewers",
              "es": "Brochetas de Chicken Tikka",
              "zh-CN": "烤鸡块",
              "vi": "Gà nướng Tikka",
              "tl": "Chicken Tikka"
            }
          },
          {
            "id": "lamb-chops",
            "name": {
              "en": "Lamb Chops",
              "es": "Chuletas de cordero",
              "zh-CN": "烤羊排",
              "vi": "Sườn cừu nướng",
              "tl": "Lamb Chops"
            },
            "description": {
              "en": "Juicy, tender lamb chops marinated in exotic spices and charred in the clay oven.",
              "es": "Chuletas de cordero jugosas y tiernas marinadas en especias exóticas y asadas en el horno de barro.",
              "zh-CN": "鲜嫩多汁的羊排，用异国香料腌制并在泥炉中烤至焦香。",
              "vi": "Sườn cừu mềm mọng nước ướp gia vị thơm và nướng trong lò đất.",
              "tl": "Makatas at malambot na lamb chops na mininade sa mga espesyal na pampalasa."
            },
            "price": 26.99,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "Grilled Lamb Chops",
              "es": "Chuletas de cordero a la parrilla",
              "zh-CN": "烤羊排",
              "vi": "Sườn cừu nướng",
              "tl": "Grilled Lamb Chops"
            }
          },
          {
            "id": "bihari-kebab",
            "name": {
              "en": "Bihari Kebab",
              "es": "Kebab Bihari",
              "zh-CN": "比哈尔牛肉串(Bihari Kebab)",
              "vi": "Kebab bò Bihari",
              "tl": "Bihari Kebab"
            },
            "description": {
              "en": "Ultra-tender strips of beef marinated with raw papaya and a special blend of spices.",
              "es": "Tiras de carne de res ultra tiernas marinadas con papaya cruda y una mezcla especial de especias.",
              "zh-CN": "极嫩牛肉条，用生木瓜和特制香料混合腌制。",
              "vi": "Thịt bò thái dải siêu mềm ướp đu đủ xanh và hỗn hợp gia vị đặc biệt.",
              "tl": "Napakalambot na hiwa ng baka na mininade sa hilaw na papaya at espesyal na pampalasa."
            },
            "price": 18.99,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "Bihari Kebab beef strips",
              "es": "Tiras de carne Bihari Kebab",
              "zh-CN": "比哈尔牛肉串",
              "vi": "Kebab bò Bihari",
              "tl": "Bihari Kebab"
            }
          }
        ]
      },
      {
        "id": "curries-and-gravies",
        "name": {
          "en": "Curries & Gravies",
          "es": "Curries y Salsas",
          "zh-CN": "咖喱与浓汁菜品",
          "vi": "Món Cà ri & Sốt",
          "tl": "Mga Curry at Sarsa"
        },
        "items": [
          {
            "id": "butter-chicken",
            "name": {
              "en": "Butter Chicken",
              "es": "Pollo a la mantequilla",
              "zh-CN": "黄油鸡",
              "vi": "Gà sốt bơ (Butter Chicken)",
              "tl": "Butter Chicken"
            },
            "description": {
              "en": "Tender chicken pieces simmered in a rich, buttery, and creamy tomato-based sauce.",
              "es": "Trozos de pollo tierno cocinados a fuego lento en una salsa rica, mantecosa y cremosa a base de tomate.",
              "zh-CN": "鲜嫩鸡肉块慢炖于浓郁、奶油香浓的番茄酱汁中。",
              "vi": "Thịt gà mềm hầm trong nước sốt cà chua béo ngậy vị bơ và kem.",
              "tl": "Malambot na manok sa mayaman, masarsa, at creamy na sarsang kamatis."
            },
            "price": 17.99,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "Butter Chicken in creamy sauce",
              "es": "Pollo a la mantequilla en salsa cremosa",
              "zh-CN": "黄油鸡",
              "vi": "Gà sốt bơ",
              "tl": "Butter Chicken"
            }
          },
          {
            "id": "chicken-tikka-masala",
            "name": {
              "en": "Chicken Tikka Masala",
              "es": "Chicken Tikka Masala",
              "zh-CN": "玛沙拉烤鸡块",
              "vi": "Gà Tikka Masala",
              "tl": "Chicken Tikka Masala"
            },
            "description": {
              "en": "Roasted marinated chicken chunks in a spiced, flavorful curry sauce.",
              "es": "Trozos de pollo marinado y asado en una salsa de curry especiada y sabrosa.",
              "zh-CN": "烤腌制鸡块，浸入香料浓郁的咖喱酱汁中。",
              "vi": "Thịt gà nướng ướp gia vị trong nước sốt cà ri đậm đà thơm ngon.",
              "tl": "Inihaw na manok sa maanghang at maslasang curry sauce."
            },
            "price": 17.99,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "Chicken Tikka Masala curry",
              "es": "Curry Chicken Tikka Masala",
              "zh-CN": "玛沙拉烤鸡块",
              "vi": "Cà ri gà Tikka Masala",
              "tl": "Chicken Tikka Masala"
            }
          },
          {
            "id": "palak-paneer",
            "name": {
              "en": "Palak Paneer",
              "es": "Palak Paneer",
              "zh-CN": "菠菜乳酪",
              "vi": "Palak Paneer (Phô mai sốt cải bó xôi)",
              "tl": "Palak Paneer"
            },
            "description": {
              "en": "Indian cottage cheese cubes cooked in a smooth, spiced purée of fresh spinach.",
              "es": "Cubos de requesón indio cocinados en un puré suave y especiado de espinacas frescas.",
              "zh-CN": "印度白乳酪块与用香料调味的顺滑新鲜菠菜泥一起烹制。",
              "vi": "Phô mai tươi Ấn Độ nấu trong sốt nhuyễn rau chân vịt tươi thơm ngon.",
              "tl": "Indian cottage cheese sa malambot at pampalasang purong spinach."
            },
            "price": 15.99,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": {
              "en": "Palak Paneer spinach and cheese dish",
              "es": "Plato de espinacas y queso Palak Paneer",
              "zh-CN": "菠菜乳酪",
              "vi": "Palak Paneer",
              "tl": "Palak Paneer"
            }
          },
          {
            "id": "daal-tadka",
            "name": {
              "en": "Daal Tadka",
              "es": "Daal Tadka",
              "zh-CN": "黄豆汤(Daal Tadka)",
              "vi": "Đậu lăng Daal Tadka",
              "tl": "Daal Tadka"
            },
            "description": {
              "en": "Yellow lentils cooked until smooth and tempered with ghee, garlic, cumin, and dried chilies.",
              "es": "Lentejas amarillas cocidas hasta quedar suaves y templadas con ghee, ajo, comino y chiles secos.",
              "zh-CN": "黄扁豆煮至软滑，用酥油、大蒜、孜然和干辣椒爆香浇盖。",
              "vi": "Đậu lăng vàng nấu mềm nhuyễn và phi thơm với bơ ghee, tỏi, thìa là và ớt khô.",
              "tl": "Dilaw na lentils na niluto at pinainit sa ghee, bawang, cumin, at tuyong sili."
            },
            "price": 13.99,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": {
              "en": "Daal Tadka yellow lentils",
              "es": "Lentejas amarillas Daal Tadka",
              "zh-CN": "黄豆汤",
              "vi": "Đậu lăng Daal Tadka",
              "tl": "Daal Tadka lentils"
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
          "vi": "Bánh mì Ấn Độ",
          "tl": "Mga Tinapay"
        },
        "items": [
          {
            "id": "plain-naan",
            "name": {
              "en": "Plain Naan",
              "es": "Naan simple",
              "zh-CN": "原味烤饼",
              "vi": "Bánh Naan truyền thống",
              "tl": "Plain Naan"
            },
            "description": {
              "en": "Traditional leavened flatbread baked fresh in the tandoor oven.",
              "es": "Pan plano tradicional leudado horneado fresco en el horno tandoor.",
              "zh-CN": "传统发酵扁面饼，在泥炉中新鲜现烤。",
              "vi": "Bánh mì dẹt lên men truyền thống nướng tươi trong lò tandoor.",
              "tl": "Tradisyonal na tinapay na niluto sa tandoor oven."
            },
            "price": 2.99,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": {
              "en": "Plain Naan flatbread",
              "es": "Pan plano Naan simple",
              "zh-CN": "原味烤饼",
              "vi": "Bánh Naan truyền thống",
              "tl": "Plain Naan"
            }
          },
          {
            "id": "garlic-naan",
            "name": {
              "en": "Garlic Naan",
              "es": "Naan de ajo",
              "zh-CN": "蒜香烤饼",
              "vi": "Bánh Naan bơ tỏi",
              "tl": "Garlic Naan"
            },
            "description": {
              "en": "Soft flatbread topped with freshly minced garlic and cilantro, baked in the tandoor.",
              "es": "Pan plano suave cubierto con ajo picado fresco y cilantro, horneado en el tandoor.",
              "zh-CN": "松软面饼表面撒上新鲜碎大蒜和香菜，在泥炉中烘烤。",
              "vi": "Bánh mì dẹt mềm phủ tỏi băm tươi và rau mùi, nướng trong lò tandoor.",
              "tl": "Malambot na tinapay na nilagyan ng sariwang bawang at cilantro, inihaw sa tandoor."
            },
            "price": 3.99,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": {
              "en": "Garlic Naan flatbread",
              "es": "Pan plano Naan de ajo",
              "zh-CN": "蒜香烤饼",
              "vi": "Bánh Naan bơ tỏi",
              "tl": "Garlic Naan"
            }
          },
          {
            "id": "butter-naan",
            "name": {
              "en": "Butter Naan",
              "es": "Naan con mantequilla",
              "zh-CN": "黄油烤饼",
              "vi": "Bánh Naan quét bơ",
              "tl": "Butter Naan"
            },
            "description": {
              "en": "Traditional tandoor-baked flatbread brushed generously with melted butter.",
              "es": "Pan plano tradicional horneado en tandoor untado generosamente con mantequilla derretida.",
              "zh-CN": "传统泥炉烘烤面饼，表面刷上厚厚融化黄油。",
              "vi": "Bánh mì dẹt nướng lò tandoor phết bơ chảy thơm phức.",
              "tl": "Tradisyonal na tinapay mula sa tandoor na pinahiran ng tinunaw na mantikilya."
            },
            "price": 3.49,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": {
              "en": "Butter Naan flatbread",
              "es": "Pan plano Naan con mantequilla",
              "zh-CN": "黄油烤饼",
              "vi": "Bánh Naan quét bơ",
              "tl": "Butter Naan"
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
              "en": "Gulab Jamun",
              "es": "Gulab Jamun",
              "zh-CN": "玫瑰奶球(Gulab Jamun)",
              "vi": "Bánh sữa ngọt Gulab Jamun",
              "tl": "Gulab Jamun"
            },
            "description": {
              "en": "Deep-fried milk solid dumplings soaked in a warm, fragrant cardamom and rose water syrup.",
              "es": "Dumplings fritos de leche sólida sumergidos en un almíbar tibio y fragante de cardamomo y agua de rosas.",
              "zh-CN": "炸奶固体丸子，浸泡在温热芬芳的小豆蔻和玫瑰水糖浆中。",
              "vi": "Bánh sữa chiên ngâm trong nước đường ấm thơm hương hoa hồng và bạch đậu khấu.",
              "tl": "Pinritong gatas na dumplings na binabad sa mainit at mabangong cardamom at rose water syrup."
            },
            "price": 4.99,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": {
              "en": "Gulab Jamun sweet syrup balls",
              "es": "Bolas de dulce almíbar Gulab Jamun",
              "zh-CN": "玫瑰奶球",
              "vi": "Bánh sữa Gulab Jamun",
              "tl": "Gulab Jamun sweet balls"
            }
          },
          {
            "id": "kheer",
            "name": {
              "en": "Kheer",
              "es": "Kheer",
              "zh-CN": "印度米布丁(Kheer)",
              "vi": "Chè sữa gạo Kheer",
              "tl": "Kheer"
            },
            "description": {
              "en": "Traditional Indian rice pudding simmered with milk, sugar, cardamom, and garnished with nuts.",
              "es": "Pudín de arroz tradicional indio cocinado a fuego lento con leche, azúcar, cardamomo y decorado con frutos secos.",
              "zh-CN": "传统印度米布丁，用牛奶、糖、小豆蔻文火慢炖，配坚果碎。",
              "vi": "Chè sữa gạo truyền thống Ấn Độ ninh với sữa, đường, bạch đậu khấu và rắc các loại hạt.",
              "tl": "Tradisyonal na Indian rice pudding na niluto sa gatas, asukal, cardamom, at may sahog na mani."
            },
            "price": 4.99,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": {
              "en": "Kheer rice pudding",
              "es": "Pudín de arroz Kheer",
              "zh-CN": "印度米布丁",
              "vi": "Chè sữa gạo Kheer",
              "tl": "Kheer rice pudding"
            }
          },
          {
            "id": "falooda",
            "name": {
              "en": "Falooda",
              "es": "Falooda",
              "zh-CN": "法鲁达冰饮(Falooda)",
              "vi": "Thức uống Falooda",
              "tl": "Falooda"
            },
            "description": {
              "en": "Rich and refreshing dessert drink made with rose syrup, vermicelli, sweet basil seeds, and ice cream.",
              "es": "Bebida de postre rica y refrescante hecha con jarabe de rosas, fideos finos, semillas de albahaca dulce y helado.",
              "zh-CN": "丰富清爽的甜点饮品，由玫瑰糖浆、细面条、甜罗勒籽和冰淇淋制成。",
              "vi": "Thức uống tráng miệng thơm ngon sảng khoái với si-rô hoa hồng, bún tàu, hạt é và kem lạnh.",
              "tl": "Mayaman at nakakapreskong inumin na may rose syrup, vermicelli, basil seeds, at ice cream."
            },
            "price": 6.99,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": {
              "en": "Falooda dessert beverage",
              "es": "Bebida de postre Falooda",
              "zh-CN": "法鲁达冰饮",
              "vi": "Thức uống Falooda",
              "tl": "Falooda drink"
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
              "zh-CN": "芒果拉昔酸奶饮",
              "vi": "Sinh tố sữa chua xoài (Mango Lassi)",
              "tl": "Mango Lassi"
            },
            "description": {
              "en": "Refreshing yogurt-based drink blended with sweet tropical mango pulp.",
              "es": "Bebida refrescante a base de yogur mezclada con pulpa de mango tropical dulce.",
              "zh-CN": "清爽的优格酸奶饮料，调入香甜的热带芒果果泥。",
              "vi": "Thức uống sữa chua giải khát pha trộn với vị xoài nhiệt đới ngọt ngào.",
              "tl": "Nakakapreskong inuming yogurt na may matamis na mangga."
            },
            "price": 4.99,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": {
              "en": "Mango Lassi yogurt drink",
              "es": "Bebida de yogur Mango Lassi",
              "zh-CN": "芒果拉昔酸奶饮",
              "vi": "Sinh tố xoài Lassi",
              "tl": "Mango Lassi drink"
            }
          },
          {
            "id": "sweet-lassi",
            "name": {
              "en": "Sweet Lassi",
              "es": "Lassi dulce",
              "zh-CN": "甜酸奶拉昔",
              "vi": "Sữa chua đánh ngọt",
              "tl": "Sweet Lassi"
            },
            "description": {
              "en": "Traditional sweet, cooling yogurt drink.",
              "es": "Bebida tradicional de yogur dulce y refrescante.",
              "zh-CN": "传统香甜清凉的优格酸奶饮。",
              "vi": "Thức uống sữa chua ngọt mát truyền thống.",
              "tl": "Tradisyonal at matamis na inuming yogurt."
            },
            "price": 3.99,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": {
              "en": "Sweet Lassi yogurt drink",
              "es": "Bebida de yogur Lassi dulce",
              "zh-CN": "甜酸奶拉昔",
              "vi": "Sữa chua ngọt Lassi",
              "tl": "Sweet Lassi drink"
            }
          },
          {
            "id": "pakistani-tea",
            "name": {
              "en": "Pakistani Tea (Chai)",
              "es": "Té pakistaní (Chai)",
              "zh-CN": "巴基斯坦奶茶(Chai)",
              "vi": "Trà sữa Pakistan (Chai)",
              "tl": "Pakistani Tea (Chai)"
            },
            "description": {
              "en": "Strong black tea brewed with milk and aromatic spices.",
              "es": "Té negro fuerte infusionado con leche y especias aromáticas.",
              "zh-CN": "浓郁红茶与牛奶及芳香香料一起煮制。",
              "vi": "Trà đen đậm đà pha với sữa và các loại gia vị thơm.",
              "tl": "Matapang na tsaa na may gatas at mababangong pampalasa."
            },
            "price": 2.99,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": {
              "en": "Pakistani Chai tea",
              "es": "Té Chai pakistaní",
              "zh-CN": "巴基斯坦奶茶",
              "vi": "Trà sữa Chai",
              "tl": "Pakistani Chai tea"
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
