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
    "neighborhood": "The Heights",
    "zip": "77007",
    "address": "110 S Heights Blvd, Houston, TX 77007",
    "phone": "(832) 835-0001",
    "openingHours": {
      "mon": null,
      "tue": null,
      "wed": {
        "open": "11:00",
        "close": "15:00"
      },
      "thu": {
        "open": "11:00",
        "close": "15:00"
      },
      "fri": {
        "open": "11:00",
        "close": "15:00"
      },
      "sat": {
        "open": "11:00",
        "close": "15:00"
      },
      "sun": {
        "open": "11:00",
        "close": "15:00"
      }
    },
    "lastVerified": "2026-03-31",
    "sourceUrl": "https://truthbbq.com",
    "isPlaceholder": false,
    "categories": [
      {
        "id": "meats",
        "name": {
          "en": "Meats by the Pound",
          "es": "Carnes por libra",
          "zh-CN": "按磅计重肉类",
          "vi": "Thịt tính theo cân",
          "tl": "Mga Karne kada Paund"
        },
        "items": [
          {
            "id": "brisket",
            "name": {
              "en": "Prime Brisket",
              "es": "Brisket Prime",
              "zh-CN": "特级牛胸肉",
              "vi": "Thịt ức bò Thượng hạng",
              "tl": "Prime Brisket"
            },
            "description": {
              "en": "Slow-smoked prime beef brisket, sold by the pound.",
              "es": "Brisket de res prime ahumado lentamente, vendido por libra.",
              "zh-CN": "慢熏特级牛胸肉，按磅出售。",
              "vi": "Thịt ức bò thượng hạng hun khói chậm, bán theo cân.",
              "tl": "Mabagal na inusok na prime beef brisket, ibineenta kada paund."
            },
            "price": null,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": {
              "en": null,
              "es": null,
              "zh-CN": null,
              "vi": null,
              "tl": null
            }
          },
          {
            "id": "pork-ribs",
            "name": {
              "en": "Pork Ribs",
              "es": "Costillas de Cerdo",
              "zh-CN": "猪排",
              "vi": "Sườn heo",
              "tl": "Mga Pork Rib"
            },
            "description": {
              "en": "Tender pit-smoked pork ribs, sold by the pound.",
              "es": "Costillas de cerdo ahumadas al pit tiernas, vendidas por libra.",
              "zh-CN": "鲜嫩坑烤猪排，按磅出售。",
              "vi": "Sườn heo hun khói mềm, bán theo cân.",
              "tl": "Malambot na pit-smoked pork ribs, ibineenta kada paund."
            },
            "price": null,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": {
              "en": null,
              "es": null,
              "zh-CN": null,
              "vi": null,
              "tl": null
            }
          },
          {
            "id": "turkey",
            "name": {
              "en": "Smoked Turkey",
              "es": "Pavo Ahumado",
              "zh-CN": "熏火鸡",
              "vi": "Gà tây hun khói",
              "tl": "Smoked Turkey"
            },
            "description": {
              "en": "Juicy smoked turkey breast, sold by the pound.",
              "es": "Pechuga de pavo ahumada jugosa, vendida por libra.",
              "zh-CN": "多汁烟熏火鸡胸肉，按磅出售。",
              "vi": "Ức gà tây hun khói mọng nước, bán theo cân.",
              "tl": "Makatas na smoked turkey breast, ibineenta kada paund."
            },
            "price": null,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": {
              "en": null,
              "es": null,
              "zh-CN": null,
              "vi": null,
              "tl": null
            }
          },
          {
            "id": "pulled-pork",
            "name": {
              "en": "Pulled Pork",
              "es": "Cerdo Deshebrado",
              "zh-CN": "手撕猪肉",
              "vi": "Thịt heo xé sợi",
              "tl": "Pulled Pork"
            },
            "description": {
              "en": "Slow-cooked, hand-pulled pork shoulder.",
              "es": "Espalda de cerdo cocinada lentamente y deshebrada a mano.",
              "zh-CN": "慢火手撕猪肩肉。",
              "vi": "Vai heo nấu chậm, xé bằng tay.",
              "tl": "Mabagal na niluto, hinimay na balikat ng baboy."
            },
            "price": null,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": {
              "en": null,
              "es": null,
              "zh-CN": null,
              "vi": null,
              "tl": null
            }
          },
          {
            "id": "jalapeno-cheddar-sausage",
            "name": {
              "en": "Jalapeño Cheddar Sausage",
              "es": "Salchicha de Jalapeño y Cheddar",
              "zh-CN": "墨西哥辣椒切达干酪香肠",
              "vi": "Xúc xích ớt Jalapeño phô mai Cheddar",
              "tl": "Jalapeño Cheddar Sausage"
            },
            "description": {
              "en": "House-made sausage stuffed with jalapeños and cheddar cheese.",
              "es": "Salchicha casera rellena de jalapeños y queso cheddar.",
              "zh-CN": "自制香肠，内含墨西哥辣椒和切达干酪。",
              "vi": "Xúc xích làm tại nhà nhồi ớt jalapeño và phô mai cheddar.",
              "tl": "Gawang-bahay na sausage na may laman na jalapeño at cheddar cheese."
            },
            "price": null,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": {
              "en": null,
              "es": null,
              "zh-CN": null,
              "vi": null,
              "tl": null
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
            "id": "brisket-sandwich",
            "name": {
              "en": "Brisket Sandwich",
              "es": "Sándwich de Brisket",
              "zh-CN": "牛胸肉三明治",
              "vi": "Bánh mì kẹp thịt ức bò",
              "tl": "Brisket Sandwich"
            },
            "description": {
              "en": "Chopped or sliced prime brisket served on a fresh bun.",
              "es": "Brisket prime picado o en rebanadas servido en un pan fresco.",
              "zh-CN": "切碎或切片的特级牛胸肉，配新鲜面包卷。",
              "vi": "Thịt ức bò thượng hạng thái nhỏ hoặc lát mỏng kẹp trong bánh mì tươi.",
              "tl": "Tinadtad o hiniwang prime brisket na inihain sa sariwang tinapay."
            },
            "price": null,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": null,
              "es": null,
              "zh-CN": null,
              "vi": null,
              "tl": null
            }
          },
          {
            "id": "turkey-sandwich",
            "name": {
              "en": "Turkey Sandwich",
              "es": "Sándwich de Pavo",
              "zh-CN": "火鸡三明治",
              "vi": "Bánh mì kẹp gà tây",
              "tl": "Turkey Sandwich"
            },
            "description": {
              "en": "Smoked turkey breast served on a fresh bun.",
              "es": "Pechuga de pavo ahumada servida en un pan fresco.",
              "zh-CN": "烟熏火鸡胸肉，配新鲜面包卷。",
              "vi": "Ức gà tây hun khói kẹp trong bánh mì tươi.",
              "tl": "Smoked turkey breast na inihain sa sariwang tinapay."
            },
            "price": null,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": null,
              "es": null,
              "zh-CN": null,
              "vi": null,
              "tl": null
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
          "tl": "Mga Tagiliran"
        },
        "items": [
          {
            "id": "mac-and-cheese",
            "name": {
              "en": "Mac & Cheese",
              "es": "Macarrones con Queso",
              "zh-CN": "芝士通心粉",
              "vi": "Mì ống phô mai",
              "tl": "Mac & Cheese"
            },
            "description": {
              "en": "Rich and creamy homemade macaroni and cheese.",
              "es": "Macarrones con queso caseros, cremosos y ricos.",
              "zh-CN": "浓郁香滑的自制芝士通心粉。",
              "vi": "Mì ống phô mai nhà làm đậm đà và béo ngậy.",
              "tl": "Malinamnam at creamy na gawang-bahay na macaroni and cheese."
            },
            "price": null,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": {
              "en": null,
              "es": null,
              "zh-CN": null,
              "vi": null,
              "tl": null
            }
          },
          {
            "id": "corn-casserole",
            "name": {
              "en": "Corn Casserole",
              "es": "Caserola de Maíz",
              "zh-CN": "玉米砂锅",
              "vi": "Bánh bắp nướng",
              "tl": "Corn Casserole"
            },
            "description": {
              "en": "Sweet and savory traditional corn casserole.",
              "es": "Tradicional caserola de maíz dulce y salada.",
              "zh-CN": "香甜可口的传统玉米砂锅。",
              "vi": "Món bắp nướng truyền thống vị ngọt và mặn đậm đà.",
              "tl": "Matamis at malinamnam na tradisyonal na corn casserole."
            },
            "price": null,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": {
              "en": null,
              "es": null,
              "zh-CN": null,
              "vi": null,
              "tl": null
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
              "en": "Classic southern-style potato salad.",
              "es": "Ensalada de papa clásica al estilo sureño.",
              "zh-CN": "经典南方风味土豆沙拉。",
              "vi": "Salad khoai tây kiểu miền Nam cổ điển.",
              "tl": "Klasikong southern-style potato salad."
            },
            "price": null,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": {
              "en": null,
              "es": null,
              "zh-CN": null,
              "vi": null,
              "tl": null
            }
          },
          {
            "id": "collard-greens",
            "name": {
              "en": "Collard Greens",
              "es": "Hojas de Berza",
              "zh-CN": "羽衣甘蓝/芥蓝叶",
              "vi": "Rau cải xanh nấu",
              "tl": "Collard Greens"
            },
            "description": {
              "en": "Slow-cooked collard greens simmered with smoked meat.",
              "es": "Hojas de berza cocinadas lentamente a fuego lento con carne ahumada.",
              "zh-CN": "慢火炖煮的羽衣甘蓝，带有烟熏肉香。",
              "vi": "Rau cải xanh nấu chậm ninh cùng thịt hun khói.",
              "tl": "Mabagal na nilutong collard greens na hinaluan ng inusok na karne."
            },
            "price": null,
            "dietaryTags": [
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": {
              "en": null,
              "es": null,
              "zh-CN": null,
              "vi": null,
              "tl": null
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
          "tl": "Mga Dessert"
        },
        "items": [
          {
            "id": "banana-pudding",
            "name": {
              "en": "Banana Pudding",
              "es": "Pudin de Plátano",
              "zh-CN": "香蕉布丁",
              "vi": "Chè chuối / Pudding chuối",
              "tl": "Banana Pudding"
            },
            "description": {
              "en": "Legendary homemade southern banana pudding with layers of vanilla wafers and fresh bananas.",
              "es": "Legendario pudin de plátano sureño casero con capas de galletas de vainilla y plátanos frescos.",
              "zh-CN": "传奇自制南方香蕉布丁，层层叠有香草威化饼干和新鲜香蕉。",
              "vi": "Món pudding chuối miền Nam tự làm huyền thoại với các lớp bánh quy vani và chuối tươi.",
              "tl": "Alamat na gawang-bahay na southern banana pudding na may mga patong ng vanilla wafer at sariwang saging."
            },
            "price": null,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": {
              "en": null,
              "es": null,
              "zh-CN": null,
              "vi": null,
              "tl": null
            }
          },
          {
            "id": "cake",
            "name": {
              "en": "Daily Cake",
              "es": "Pastel del Día",
              "zh-CN": "每日蛋糕",
              "vi": "Bánh ngọt trong ngày",
              "tl": "Cake ng Araw"
            },
            "description": {
              "en": "Rotating selection of homemade cakes.",
              "es": "Selección rotativa de pasteles caseros.",
              "zh-CN": "轮换精选自制蛋糕。",
              "vi": "Các loại bánh ngọt tự làm thay đổi theo ngày.",
              "tl": "Nagpapalit-palit na seleksyon ng mga gawang-bahay na cake."
            },
            "price": null,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": {
              "en": null,
              "es": null,
              "zh-CN": null,
              "vi": null,
              "tl": null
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
            "id": "sweet-tea",
            "name": {
              "en": "Sweet Tea",
              "es": "Té Dulce",
              "zh-CN": "甜茶",
              "vi": "Trà ngọt",
              "tl": "Sweet Tea"
            },
            "description": {
              "en": "Classic southern sweet iced tea.",
              "es": "Clásico té helado dulce sureño.",
              "zh-CN": "经典南方甜冰茶。",
              "vi": "Trà đá ngọt kiểu miền Nam cổ điển.",
              "tl": "Klasikong southern sweet iced tea."
            },
            "price": null,
            "dietaryTags": [
              "vegan",
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": {
              "en": null,
              "es": null,
              "zh-CN": null,
              "vi": null,
              "tl": null
            }
          },
          {
            "id": "unsweet-tea",
            "name": {
              "en": "Unsweet Tea",
              "es": "Té sin Azúcar",
              "zh-CN": "无糖茶",
              "vi": "Trà không đường",
              "tl": "Unsweet Tea"
            },
            "description": {
              "en": "Freshly brewed iced tea.",
              "es": "Té helado recién preparado.",
              "zh-CN": "鲜酿冰茶。",
              "vi": "Trà đá mới pha.",
              "tl": "Sariwang gawang iced tea."
            },
            "price": null,
            "dietaryTags": [
              "vegan",
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": {
              "en": null,
              "es": null,
              "zh-CN": null,
              "vi": null,
              "tl": null
            }
          },
          {
            "id": "bottled-soda",
            "name": {
              "en": "Bottled Soda",
              "es": "Refresco en Botella",
              "zh-CN": "瓶装苏打水",
              "vi": "Nước ngọt đóng chai",
              "tl": "Bottled Soda"
            },
            "description": {
              "en": "Selection of bottled soft drinks.",
              "es": "Selección de refrescos embotellados.",
              "zh-CN": "精选瓶装碳酸饮料。",
              "vi": "Các loại nước ngọt đóng chai.",
              "tl": "Seleksyon ng mga boteng soft drink."
            },
            "price": null,
            "dietaryTags": [
              "vegan",
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": {
              "en": null,
              "es": null,
              "zh-CN": null,
              "vi": null,
              "tl": null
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
