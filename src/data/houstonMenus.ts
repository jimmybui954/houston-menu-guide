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
    "lastVerified": "2027-01-01T13:39:48.718Z",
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
    ],
    "cuisine": "Sichuan",
    "hours": "Mon-Sun 11:00 AM - 9:30 PM",
    "items": [
      {
        "name": "Red Oil Dumplings (Pork)",
        "category": "Appetizers/Starters",
        "price": 8.5,
        "description": "Boiled pork dumplings served in a spicy and sweet red oil chili sauce.",
        "dietary": []
      },
      {
        "name": "Sliced Beef and Ox Tongue in Chili Sauce",
        "category": "Appetizers/Starters",
        "price": 12.5,
        "description": "Cold sliced beef and ox tongue tossed in a fiery chili oil and Sichuan pepper sauce.",
        "dietary": [
          "spicy"
        ]
      },
      {
        "name": "Mala Chicken",
        "category": "Appetizers/Starters",
        "price": 10.5,
        "description": "Chilled chicken in a numbingly spicy chili sauce with peanuts.",
        "dietary": [
          "spicy",
          "contains nuts"
        ]
      },
      {
        "name": "Garlic White Pork",
        "category": "Appetizers/Starters",
        "price": 11,
        "description": "Thinly sliced boiled pork belly served with a sweet garlic and chili soy reduction.",
        "dietary": []
      },
      {
        "name": "Edamame",
        "category": "Appetizers/Starters",
        "price": 6,
        "description": "Steamed soybeans lightly salted.",
        "dietary": [
          "vegetarian",
          "vegan"
        ]
      },
      {
        "name": "Hot and Sour Soup",
        "category": "Soups/Salads",
        "price": 4.5,
        "description": "Traditional soup with bamboo shoots, mushrooms, and tofu in a spicy and sour broth.",
        "dietary": [
          "spicy"
        ]
      },
      {
        "name": "Tomato Egg Drop Soup",
        "category": "Soups/Salads",
        "price": 4.5,
        "description": "Light soup with fresh tomatoes and whisked eggs.",
        "dietary": [
          "vegetarian"
        ]
      },
      {
        "name": "Watercress with Pork Soup",
        "category": "Soups/Salads",
        "price": 12,
        "description": "Fresh watercress simmered in a clear broth with pork slices.",
        "dietary": []
      },
      {
        "name": "Boiled Fish in Sichuan Chili Oil (Fiery Fish)",
        "category": "Main Entrees/Specialties",
        "price": 24,
        "description": "Tender fish fillets boiled in a rich, spicy broth topped with hot chili peppers and Sichuan peppercorns.",
        "dietary": [
          "spicy"
        ]
      },
      {
        "name": "Tea Smoked Duck",
        "category": "Main Entrees/Specialties",
        "price": 22,
        "description": "Duck marinated with spices, tea leaves, and camphor wood, then smoked and fried.",
        "dietary": []
      },
      {
        "name": "Mapo Tofu",
        "category": "Main Entrees/Specialties",
        "price": 15,
        "description": "Classic Sichuan tofu dish with minced pork, fermented bean paste, and lots of ground Sichuan peppercorn.",
        "dietary": [
          "spicy"
        ]
      },
      {
        "name": "House Special Dry Pot (Chicken)",
        "category": "Main Entrees/Specialties",
        "price": 20,
        "description": "Wok-fried chicken with lotus root, cauliflower, celery, and dried chili peppers in a dry pot.",
        "dietary": [
          "spicy"
        ]
      },
      {
        "name": "House Special Dry Pot (Beef)",
        "category": "Main Entrees/Specialties",
        "price": 22,
        "description": "Wok-fried beef with lotus root, cauliflower, celery, and dried chili peppers in a dry pot.",
        "dietary": [
          "spicy"
        ]
      },
      {
        "name": "House Special Dry Pot (Shrimp)",
        "category": "Main Entrees/Specialties",
        "price": 24,
        "description": "Wok-fried shrimp with lotus root, cauliflower, celery, and dried chili peppers in a dry pot.",
        "dietary": [
          "spicy"
        ]
      },
      {
        "name": "Chongqing Chicken Tender",
        "category": "Main Entrees/Specialties",
        "price": 21,
        "description": "Crispy chicken pieces buried under a mountain of dried red chili peppers and Sichuan peppercorns.",
        "dietary": [
          "spicy"
        ]
      },
      {
        "name": "Double Cooked Pork",
        "category": "Main Entrees/Specialties",
        "price": 17,
        "description": "Boiled and then pan-fried pork belly slices with leeks and fermented black bean paste.",
        "dietary": []
      },
      {
        "name": "Garlic Green Beans",
        "category": "Sides/Add-ons/Sauces",
        "price": 13,
        "description": "Wok-blistered green beans stir-fried with garlic and preserved vegetables.",
        "dietary": [
          "vegetarian"
        ]
      },
      {
        "name": "Sichuan Cabbage",
        "category": "Sides/Add-ons/Sauces",
        "price": 12,
        "description": "Wok-fried cabbage with dried chilis and vinegar.",
        "dietary": [
          "spicy",
          "vegetarian"
        ]
      },
      {
        "name": "Steamed White Rice",
        "category": "Sides/Add-ons/Sauces",
        "price": 2,
        "description": "Bowl of fluffy steamed white rice.",
        "dietary": [
          "vegetarian",
          "vegan"
        ]
      },
      {
        "name": "Chili Oil (Side)",
        "category": "Sides/Add-ons/Sauces",
        "price": 1.5,
        "description": "Side portion of house-made Sichuan chili oil.",
        "dietary": [
          "spicy",
          "vegetarian"
        ]
      },
      {
        "name": "Ice Jelly Dessert",
        "category": "Desserts",
        "price": 5,
        "description": "Traditional Bing Fen clear jelly served with brown sugar syrup, crushed peanuts, and raisins.",
        "dietary": [
          "contains nuts",
          "vegetarian"
        ]
      },
      {
        "name": "Black Sesame Tang Yuan",
        "category": "Desserts",
        "price": 6,
        "description": "Glutinous rice balls filled with sweet black sesame paste in a warm soup.",
        "dietary": [
          "vegetarian"
        ]
      },
      {
        "name": "Coca-Cola",
        "category": "Beverages",
        "price": 2.5,
        "description": "Classic fountain soda.",
        "dietary": []
      },
      {
        "name": "Diet Coke",
        "category": "Beverages",
        "price": 2.5,
        "description": "Diet cola.",
        "dietary": []
      },
      {
        "name": "Sprite",
        "category": "Beverages",
        "price": 2.5,
        "description": "Lemon-lime soda.",
        "dietary": []
      },
      {
        "name": "Hot Tea (Pot)",
        "category": "Beverages",
        "price": 3,
        "description": "Choice of Jasmine, Oolong, or Green tea.",
        "dietary": [
          "vegetarian",
          "vegan"
        ]
      },
      {
        "name": "Iced Sweet Tea",
        "category": "Beverages",
        "price": 3,
        "description": "Freshly brewed iced black tea sweetened.",
        "dietary": []
      },
      {
        "name": "Herbal Tea",
        "category": "Beverages",
        "price": 3.5,
        "description": "Traditional cooling Chinese herbal tea.",
        "dietary": [
          "vegetarian",
          "vegan"
        ]
      },
      {
        "name": "Soy Milk",
        "category": "Beverages",
        "price": 3,
        "description": "Sweetened homemade Asian soy milk.",
        "dietary": [
          "vegetarian",
          "vegan"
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
    "lastVerified": "2027-01-01T13:40:03.674Z",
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
    ],
    "cuisine": "Vietnamese",
    "hours": null,
    "items": [
      {
        "name": "Gỏi Cuốn Tôm Thịt",
        "category": "Appetizers/Starters",
        "price": 6.5,
        "description": "Shrimp and pork spring rolls",
        "dietary": [
          "Gluten-Free"
        ]
      },
      {
        "name": "Gỏi Cuốn Gà",
        "category": "Appetizers/Starters",
        "price": 6.5,
        "description": "Chicken spring rolls",
        "dietary": [
          "Gluten-Free"
        ]
      },
      {
        "name": "Chả Giò",
        "category": "Appetizers/Starters",
        "price": 6.5,
        "description": "Vietnamese fried egg rolls",
        "dietary": []
      },
      {
        "name": "Cánh Gà Chiên Nước Mắm",
        "category": "Appetizers/Starters",
        "price": 10.5,
        "description": "Fried chicken wings tossed in fish sauce",
        "dietary": []
      },
      {
        "name": "Bánh Xèo",
        "category": "Appetizers/Starters",
        "price": 12.5,
        "description": "Vietnamese crispy sizzling crepes with shrimp and pork",
        "dietary": []
      },
      {
        "name": "Gỏi Gà",
        "category": "Soups/Salads",
        "price": 11.5,
        "description": "Shredded chicken salad",
        "dietary": [
          "Gluten-Free"
        ]
      },
      {
        "name": "Gỏi Bò",
        "category": "Soups/Salads",
        "price": 12.5,
        "description": "Beef salad",
        "dietary": [
          "Gluten-Free"
        ]
      },
      {
        "name": "Phở Tái",
        "category": "Main Entrees/Specialties",
        "price": 11,
        "description": "Noodle soup with eye-round steak",
        "dietary": [
          "Gluten-Free"
        ]
      },
      {
        "name": "Phở Chín",
        "category": "Main Entrees/Specialties",
        "price": 11,
        "description": "Noodle soup with well-done brisket",
        "dietary": [
          "Gluten-Free"
        ]
      },
      {
        "name": "Phở Bò Viên",
        "category": "Main Entrees/Specialties",
        "price": 11,
        "description": "Noodle soup with beef meatballs",
        "dietary": [
          "Gluten-Free"
        ]
      },
      {
        "name": "Phở Đặc Biệt",
        "category": "Main Entrees/Specialties",
        "price": 12.5,
        "description": "House special combination noodle soup",
        "dietary": [
          "Gluten-Free"
        ]
      },
      {
        "name": "Phở Gà",
        "category": "Main Entrees/Specialties",
        "price": 11,
        "description": "Chicken noodle soup",
        "dietary": [
          "Gluten-Free"
        ]
      },
      {
        "name": "Bún Bò Huế",
        "category": "Main Entrees/Specialties",
        "price": 12.5,
        "description": "Hue style spicy beef noodle soup",
        "dietary": [
          "Spicy"
        ]
      },
      {
        "name": "Bánh Mì Chào",
        "category": "Tacos/Burgers/Sandwiches/Pizza/Pasta",
        "price": 11.5,
        "description": "Sizzling skillet combo with beef, eggs, and pate served with a baguette",
        "dietary": []
      },
      {
        "name": "Cơm Tấm Sườn Bì Chả",
        "category": "Main Entrees/Specialties",
        "price": 12.5,
        "description": "Broken rice with grilled pork chop, shredded pork skin, and steamed egg meatloaf",
        "dietary": []
      },
      {
        "name": "Cơm Bò Lắc",
        "category": "Main Entrees/Specialties",
        "price": 14.5,
        "description": "Shaking beef served with fried rice or steamed rice",
        "dietary": []
      },
      {
        "name": "Bún Thịt Nướng Chả Giò",
        "category": "Main Entrees/Specialties",
        "price": 11.5,
        "description": "Vermicelli noodles with grilled pork and egg rolls",
        "dietary": []
      },
      {
        "name": "Extra Noodle",
        "category": "Sides/Add-ons/Sauces",
        "price": 2.5,
        "description": "Side of pho noodles",
        "dietary": [
          "Vegetarian",
          "Gluten-Free"
        ]
      },
      {
        "name": "Extra Meat",
        "category": "Sides/Add-ons/Sauces",
        "price": 4,
        "description": "Side of choice of meat",
        "dietary": []
      },
      {
        "name": "Extra Egg",
        "category": "Sides/Add-ons/Sauces",
        "price": 1.5,
        "description": "Fried or poached egg",
        "dietary": [
          "Vegetarian"
        ]
      },
      {
        "name": "Side Rice",
        "category": "Sides/Add-ons/Sauces",
        "price": 2.5,
        "description": "Side of steamed or broken rice",
        "dietary": [
          "Vegetarian",
          "Gluten-Free"
        ]
      },
      {
        "name": "Chè Ba Màu",
        "category": "Desserts",
        "price": 5.5,
        "description": "Three-color dessert with mung bean, red bean, and pandan jelly with coconut milk",
        "dietary": [
          "Vegetarian",
          "Gluten-Free"
        ]
      },
      {
        "name": "Flan",
        "category": "Desserts",
        "price": 4.5,
        "description": "Vietnamese caramel custard",
        "dietary": [
          "Vegetarian"
        ]
      },
      {
        "name": "Cà Phê Sữa Đua",
        "category": "Beverages",
        "price": 5,
        "description": "Vietnamese iced coffee with condensed milk",
        "dietary": [
          "Vegetarian"
        ]
      },
      {
        "name": "Cà Phê Đen Đá",
        "category": "Beverages",
        "price": 4.5,
        "description": "Vietnamese black iced coffee",
        "dietary": [
          "Vegetarian"
        ]
      },
      {
        "name": "Trà Đá",
        "category": "Beverages",
        "price": 1.5,
        "description": "Iced tea",
        "dietary": [
          "Vegetarian"
        ]
      },
      {
        "name": "Nước Chanh",
        "category": "Beverages",
        "price": 4.5,
        "description": "Fresh lemonade",
        "dietary": [
          "Vegetarian",
          "Gluten-Free"
        ]
      },
      {
        "name": "Soda Chanh",
        "category": "Beverages",
        "price": 5,
        "description": "Lime soda",
        "dietary": [
          "Vegetarian",
          "Gluten-Free"
        ]
      },
      {
        "name": "Sữa Sâm Bổ Lượng",
        "category": "Beverages",
        "price": 5.5,
        "description": "Herbal sweet drink with assorted roots and nuts",
        "dietary": [
          "Vegetarian"
        ]
      },
      {
        "name": "Sinh Tố Bơ",
        "category": "Beverages",
        "price": 6,
        "description": "Avocado smoothie",
        "dietary": [
          "Vegetarian",
          "Gluten-Free"
        ]
      },
      {
        "name": "Sinh Tố Xoài",
        "category": "Beverages",
        "price": 6,
        "description": "Mango smoothie",
        "dietary": [
          "Vegetarian",
          "Gluten-Free"
        ]
      },
      {
        "name": "Soft Drinks",
        "category": "Beverages",
        "price": 2.5,
        "description": "Coke, Diet Coke, Sprite",
        "dietary": [
          "Vegetarian",
          "Gluten-Free"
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
    "lastVerified": "2027-01-01T13:40:14.250Z",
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
    ],
    "cuisine": "Authentic Mexican",
    "hours": {
      "Monday": "11:00 AM - 10:00 PM",
      "Tuesday": "11:00 AM - 10:00 PM",
      "Wednesday": "11:00 AM - 10:00 PM",
      "Thursday": "11:00 AM - 10:00 PM",
      "Friday": "11:00 AM - 11:00 PM",
      "Saturday": "10:00 AM - 11:00 PM",
      "Sunday": "10:00 AM - 9:00 PM"
    },
    "items": [
      {
        "name": "Guacamole",
        "category": "Appetizers/Starters",
        "price": 14,
        "description": "Traditional guacamole with serrano chile, cilantro, onion, and fresh lime. Served with corn tortilla chips.",
        "dietary": [
          "Vegetarian",
          "Vegan",
          "Gluten-Free"
        ]
      },
      {
        "name": "Queso Fundido",
        "category": "Appetizers/Starters",
        "price": 15,
        "description": "Melted chihuahua cheese, rajas of poblano chiles, mushrooms, and warm corn tortillas.",
        "dietary": [
          "Vegetarian",
          "Gluten-Free"
        ]
      },
      {
        "name": "Ceviche",
        "category": "Appetizers/Starters",
        "price": 18,
        "description": "Fresh catch of the day cured in lime juice, tomato, onion, cilantro, serrano, and avocado.",
        "dietary": [
          "Gluten-Free"
        ]
      },
      {
        "name": "Sopes de Pato",
        "category": "Appetizers/Starters",
        "price": 16,
        "description": "Masa sopes topped with confit duck, black bean puree, queso fresco, and crema.",
        "dietary": []
      },
      {
        "name": "Salpicón de Venado",
        "category": "Appetizers/Starters",
        "price": 17,
        "description": "Shredded venison with avocado, onions, cilantro, and radishes in a light vinaigrette.",
        "dietary": [
          "Gluten-Free"
        ]
      },
      {
        "name": "Sopa de Tortilla",
        "category": "Soups/Salads",
        "price": 11,
        "description": "Crispy corn tortilla strips in a rich tomato-chile pasilla broth with avocado, fresh cheese, and crema.",
        "dietary": [
          "Vegetarian"
        ]
      },
      {
        "name": "Ensalada de la Casa",
        "category": "Soups/Salads",
        "price": 12,
        "description": "Mixed greens, jicama, oranges, queso fresco, pepitas, and hibiscus vinaigrette.",
        "dietary": [
          "Vegetarian",
          "Gluten-Free"
        ]
      },
      {
        "name": "Ensalada de Nopales",
        "category": "Soups/Salads",
        "price": 13,
        "description": "Cactus paddle salad with tomatoes, onions, cilantro, queso fresco, and oregano dressing.",
        "dietary": [
          "Vegetarian",
          "Gluten-Free"
        ]
      },
      {
        "name": "Lechón al Horno",
        "category": "Main Entrees/Specialties",
        "price": 32,
        "description": "Slow-roasted suckling pig, black bean puree, plantains, pickled red onions, and habanero salsa.",
        "dietary": [
          "Gluten-Free"
        ]
      },
      {
        "name": "Pescado a la Veracruzana",
        "category": "Main Entrees/Specialties",
        "price": 34,
        "description": "Fresh fish of the day with tomato, capers, olives, güerito chiles, herbs, and white rice.",
        "dietary": [
          "Gluten-Free"
        ]
      },
      {
        "name": "Mole Poblano",
        "category": "Main Entrees/Specialties",
        "price": 28,
        "description": "Chicken breast served with traditional complex mole poblano sauce made from chiles, spices, and chocolate. Served with rice and tortillas.",
        "dietary": []
      },
      {
        "name": "Costillas de Res",
        "category": "Main Entrees/Specialties",
        "price": 36,
        "description": "Braised beef short ribs in adobo sauce, served with roasted vegetables and potato puree.",
        "dietary": [
          "Gluten-Free"
        ]
      },
      {
        "name": "Camarones al Ajillo",
        "category": "Main Entrees/Specialties",
        "price": 30,
        "description": "Jumbo shrimp sautéed with garlic, guajillo chile, white wine, and butter. Served with rice.",
        "dietary": [
          "Gluten-Free"
        ]
      },
      {
        "name": "Tacos de Barbacoa",
        "category": "Tacos/Burgers/Sandwiches/Pizza/Pasta",
        "price": 18,
        "description": "Slow-cooked goat tacos in corn tortillas with onions, cilantro, and salsa borracha.",
        "dietary": [
          "Gluten-Free"
        ]
      },
      {
        "name": "Tacos al Pastor",
        "category": "Tacos/Burgers/Sandwiches/Pizza/Pasta",
        "price": 17,
        "description": "Spit-roasted pork tacos with pineapple, onions, cilantro, and salsa verde.",
        "dietary": [
          "Gluten-Free"
        ]
      },
      {
        "name": "Tortahorta de Milanesa",
        "category": "Tacos/Burgers/Sandwiches/Pizza/Pasta",
        "price": 16,
        "description": "Mexican torta with breaded chicken cutlet, beans, avocado, tomato, jalapeño, and panela cheese.",
        "dietary": []
      },
      {
        "name": "Arroz Blanco",
        "category": "Sides/Add-ons/Sauces",
        "price": 6,
        "description": "Traditional Mexican white rice.",
        "dietary": [
          "Vegetarian",
          "Gluten-Free"
        ]
      },
      {
        "name": "Frijoles Negros",
        "category": "Sides/Add-ons/Sauces",
        "price": 6,
        "description": "Black beans topped with queso fresco.",
        "dietary": [
          "Vegetarian",
          "Gluten-Free"
        ]
      },
      {
        "name": "Plátanos Maduros",
        "category": "Sides/Add-ons/Sauces",
        "price": 7,
        "description": "Sweet fried plantains with crema and queso fresco.",
        "dietary": [
          "Vegetarian",
          "Gluten-Free"
        ]
      },
      {
        "name": "Salsa Habanera",
        "category": "Sides/Add-ons/Sauces",
        "price": 3,
        "description": "Spicy house-made habanero salsa.",
        "dietary": [
          "Vegetarian",
          "Vegan",
          "Gluten-Free"
        ]
      },
      {
        "name": "Kids Quesadilla",
        "category": "Kids/Lunch Specials",
        "price": 9,
        "description": "Flour tortilla with melted cheese. Served with rice.",
        "dietary": [
          "Vegetarian"
        ]
      },
      {
        "name": "Kids Pollo Asado",
        "category": "Kids/Lunch Specials",
        "price": 10,
        "description": "Grilled chicken breast served with white rice.",
        "dietary": [
          "Gluten-Free"
        ]
      },
      {
        "name": "Flan de la Casa",
        "category": "Desserts",
        "price": 10,
        "description": "Traditional Mexican caramel custard.",
        "dietary": [
          "Vegetarian",
          "Gluten-Free"
        ]
      },
      {
        "name": "Churros Rellenos",
        "category": "Desserts",
        "price": 11,
        "description": "Fried dough pastries filled with cajeta, served with chocolate dipping sauce.",
        "dietary": [
          "Vegetarian"
        ]
      },
      {
        "name": "Pastel de Tres Leches",
        "category": "Desserts",
        "price": 12,
        "description": "Sponge cake soaked in three kinds of sweet milk with meringue topping.",
        "dietary": [
          "Vegetarian"
        ]
      },
      {
        "name": "Mexican Coke",
        "category": "Beverages",
        "price": 5,
        "description": "Made with real cane sugar in a glass bottle.",
        "dietary": [
          "Vegetarian",
          "Vegan",
          "Gluten-Free"
        ]
      },
      {
        "name": "Jarritos Mandarina",
        "category": "Beverages",
        "price": 4.5,
        "description": "Mexican mandarin soda.",
        "dietary": [
          "Vegetarian",
          "Vegan",
          "Gluten-Free"
        ]
      },
      {
        "name": "Agua Fresca de Horchata",
        "category": "Beverages",
        "price": 5,
        "description": "Traditional rice milk drink flavored with cinnamon and vanilla.",
        "dietary": [
          "Vegetarian",
          "Gluten-Free"
        ]
      },
      {
        "name": "Agua Fresca de Jamaica",
        "category": "Beverages",
        "price": 5,
        "description": "Refreshing hibiscus iced tea.",
        "dietary": [
          "Vegetarian",
          "Vegan",
          "Gluten-Free"
        ]
      },
      {
        "name": "Café de Olla",
        "category": "Beverages",
        "price": 4.5,
        "description": "Traditional Mexican spiced coffee brewed with cinnamon and piloncillo.",
        "dietary": [
          "Vegetarian",
          "Vegan",
          "Gluten-Free"
        ]
      },
      {
        "name": "Café Espresso",
        "category": "Beverages",
        "price": 4,
        "description": "Single shot of espresso.",
        "dietary": [
          "Vegetarian",
          "Vegan",
          "Gluten-Free"
        ]
      },
      {
        "name": "Jugo de Naranja",
        "category": "Beverages",
        "price": 6,
        "description": "Freshly squeezed orange juice.",
        "dietary": [
          "Vegetarian",
          "Vegan",
          "Gluten-Free"
        ]
      },
      {
        "name": "Licuado de Fresa",
        "category": "Beverages",
        "price": 7,
        "description": "Mexican strawberry smoothie made with milk.",
        "dietary": [
          "Vegetarian",
          "Gluten-Free"
        ]
      },
      {
        "name": "Mocktail Virgin Margarita",
        "category": "Beverages",
        "price": 8,
        "description": "Fresh lime juice, agave, and orange juice with a salted rim.",
        "dietary": [
          "Vegetarian",
          "Vegan",
          "Gluten-Free"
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
    "lastVerified": "2027-01-01T13:40:22.640Z",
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
    ],
    "cuisine": "Barbecue",
    "hours": "Wednesday - Sunday: 11:00 AM - Sold Out",
    "items": [
      {
        "name": "Prime Brisket",
        "category": "Main Entrees/Specialties",
        "price": 36,
        "description": "Pound price. Central Texas style slow-smoked prime beef brisket.",
        "dietary": [
          "Gluten-Free"
        ]
      },
      {
        "name": "Pork Ribs",
        "category": "Main Entrees/Specialties",
        "price": 28,
        "description": "Pound price. Tender pork spare ribs with a savory rub.",
        "dietary": [
          "Gluten-Free"
        ]
      },
      {
        "name": "Turkey Breast",
        "category": "Main Entrees/Specialties",
        "price": 26,
        "description": "Pound price. Smoked turkey breast, incredibly juicy.",
        "dietary": [
          "Gluten-Free"
        ]
      },
      {
        "name": "Pulled Pork",
        "category": "Main Entrees/Specialties",
        "price": 24,
        "description": "Pound price. Slow-smoked pork shoulder pulled and tossed in light jus.",
        "dietary": [
          "Gluten-Free"
        ]
      },
      {
        "name": "Pork Belly",
        "category": "Main Entrees/Specialties",
        "price": 30,
        "description": "Pound price. Rich and decadent smoked pork belly.",
        "dietary": [
          "Gluten-Free"
        ]
      },
      {
        "name": "House Made Sausage",
        "category": "Main Entrees/Specialties",
        "price": 6.5,
        "description": "Price per link. Traditionally made house sausage.",
        "dietary": [
          "Gluten-Free"
        ]
      },
      {
        "name": "Jalapeno Cheddar Sausage",
        "category": "Main Entrees/Specialties",
        "price": 7,
        "description": "Price per link. House-made sausage stuffed with jalapenos and cheddar cheese.",
        "dietary": [
          "Gluten-Free"
        ]
      },
      {
        "name": "Beef Rib",
        "category": "Main Entrees/Specialties",
        "price": null,
        "description": "Market price per pound. Massive, tender dinosaur beef ribs.",
        "dietary": [
          "Gluten-Free"
        ]
      },
      {
        "name": "The Truth Burger",
        "category": "Tacos/Burgers/Sandwiches/Pizza/Pasta",
        "price": 14.5,
        "description": "Double patty smash burger with American cheese, pickles, onions, and special sauce.",
        "dietary": []
      },
      {
        "name": "Brisket Sandwich",
        "category": "Tacos/Burgers/Sandwiches/Pizza/Pasta",
        "price": 18,
        "description": "Chopped or sliced prime brisket served on a brioche bun with pickles and onions.",
        "dietary": []
      },
      {
        "name": "Turkey Sandwich",
        "category": "Tacos/Burgers/Sandwiches/Pizza/Pasta",
        "price": 15,
        "description": "Smoked turkey breast served on a bun with pickles and onions.",
        "dietary": []
      },
      {
        "name": "Pulled Pork Sandwich",
        "category": "Tacos/Burgers/Sandwiches/Pizza/Pasta",
        "price": 14,
        "description": "Slow-smoked pulled pork served on a bun with pickles and onions.",
        "dietary": []
      },
      {
        "name": "Mac and Cheese",
        "category": "Sides/Add-ons/Sauces",
        "price": 5.5,
        "description": "Rich, creamy multi-cheese macaroni.",
        "dietary": [
          "Vegetarian"
        ]
      },
      {
        "name": "Corn Casserole",
        "category": "Sides/Add-ons/Sauces",
        "price": 5.5,
        "description": "Sweet and savory baked corn casserole.",
        "dietary": [
          "Vegetarian"
        ]
      },
      {
        "name": "Potato Salad",
        "category": "Sides/Add-ons/Sauces",
        "price": 5.5,
        "description": "Classic southern style potato salad.",
        "dietary": [
          "Vegetarian"
        ]
      },
      {
        "name": "Collard Greens",
        "category": "Sides/Add-ons/Sauces",
        "price": 5.5,
        "description": "Slow-cooked collard greens with smoked meat.",
        "dietary": []
      },
      {
        "name": "Pinto Beans",
        "category": "Sides/Add-ons/Sauces",
        "price": 5.5,
        "description": "Traditional savory pinto beans.",
        "dietary": [
          "Vegetarian"
        ]
      },
      {
        "name": "Slaw",
        "category": "Sides/Add-ons/Sauces",
        "price": 5.5,
        "description": "Crisp and tangy house coleslaw.",
        "dietary": [
          "Vegetarian",
          "Gluten-Free"
        ]
      },
      {
        "name": "Tater Tots",
        "category": "Sides/Add-ons/Sauces",
        "price": 5.5,
        "description": "Crispy golden fried tater tots.",
        "dietary": [
          "Vegetarian"
        ]
      },
      {
        "name": "Banana Pudding",
        "category": "Desserts",
        "price": 6.5,
        "description": "Famous house-made layered banana pudding with vanilla wafers and whipped cream.",
        "dietary": [
          "Vegetarian"
        ]
      },
      {
        "name": "Chocolate Cake",
        "category": "Desserts",
        "price": 7,
        "description": "Rich, decadent multi-layer chocolate cake.",
        "dietary": [
          "Vegetarian"
        ]
      },
      {
        "name": "Pie of the Day",
        "category": "Desserts",
        "price": 6.5,
        "description": "Rotating homemade pie selection (e.g., Chess, Pecan).",
        "dietary": [
          "Vegetarian"
        ]
      },
      {
        "name": "Sweet Tea",
        "category": "Beverages",
        "price": 3,
        "description": "Southern style freshly brewed sweet iced tea.",
        "dietary": [
          "Vegan",
          "Gluten-Free"
        ]
      },
      {
        "name": "Unsweet Tea",
        "category": "Beverages",
        "price": 3,
        "description": "Freshly brewed iced tea without sugar.",
        "dietary": [
          "Vegan",
          "Gluten-Free"
        ]
      },
      {
        "name": "Mexican Coke",
        "category": "Beverages",
        "price": 4,
        "description": "Made with real cane sugar in a glass bottle.",
        "dietary": [
          "Vegan",
          "Gluten-Free"
        ]
      },
      {
        "name": "Diet Coke",
        "category": "Beverages",
        "price": 3,
        "description": "Can soda.",
        "dietary": [
          "Vegan",
          "Gluten-Free"
        ]
      },
      {
        "name": "Sprite",
        "category": "Beverages",
        "price": 3,
        "description": "Can soda.",
        "dietary": [
          "Vegan",
          "Gluten-Free"
        ]
      },
      {
        "name": "Bottled Water",
        "category": "Beverages",
        "price": 2.5,
        "description": "Purified bottled water.",
        "dietary": [
          "Vegan",
          "Gluten-Free"
        ]
      },
      {
        "name": "Local Craft Beer",
        "category": "Beverages",
        "price": 7,
        "description": "Selection of rotating local craft beers on tap or in cans.",
        "dietary": []
      },
      {
        "name": "House Wine",
        "category": "Beverages",
        "price": 9,
        "description": "Glass of red or white house wine.",
        "dietary": []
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
    "lastVerified": "2027-01-01T13:40:40.028Z",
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
    ],
    "cuisine": "Pakistani / Indian / Halal",
    "hours": "Mon-Sun: 11:00 AM - 10:30 PM",
    "items": [
      {
        "name": "Chicken Samosa (2 Pcs)",
        "category": "Appetizers/Starters",
        "price": 3.99,
        "description": "Crispy fried pastry filled with spiced minced chicken.",
        "dietary": [
          "Halal"
        ]
      },
      {
        "name": "Beef Samosa (2 Pcs)",
        "category": "Appetizers/Starters",
        "price": 3.99,
        "description": "Crispy fried pastry filled with spiced minced beef.",
        "dietary": [
          "Halal"
        ]
      },
      {
        "name": "Vegetable Samosa (2 Pcs)",
        "category": "Appetizers/Starters",
        "price": 3.49,
        "description": "Crispy fried pastry filled with spiced potatoes and peas.",
        "dietary": [
          "Vegetarian",
          "Halal"
        ]
      },
      {
        "name": "Samosa Chaat",
        "category": "Appetizers/Starters",
        "price": 6.99,
        "description": "Samosa topped with chickpeas, yogurt, tamarind chutney, and spices.",
        "dietary": [
          "Vegetarian",
          "Halal"
        ]
      },
      {
        "name": "Chicken 65",
        "category": "Appetizers/Starters",
        "price": 10.99,
        "description": "Spicy, deep-fried chicken dish originating from South India.",
        "dietary": [
          "Halal",
          "Spicy"
        ]
      },
      {
        "name": "Aga's Special Mixed Grill",
        "category": "Main Entrees/Specialties",
        "price": 24.99,
        "description": "An assortment of chicken tikka, seekh kabab, boti kabab, and lamb chops.",
        "dietary": [
          "Halal"
        ]
      },
      {
        "name": "Chicken Boti Kabab",
        "category": "Main Entrees/Specialties",
        "price": 14.99,
        "description": "Boneless chicken chunks marinated in yogurt and spices, grilled in a clay oven.",
        "dietary": [
          "Halal"
        ]
      },
      {
        "name": "Beef Seekh Kabab",
        "category": "Main Entrees/Specialties",
        "price": 12.99,
        "description": "Minced beef mixed with herbs and spices, skewered and grilled.",
        "dietary": [
          "Halal"
        ]
      },
      {
        "name": "Chicken Karahi",
        "category": "Main Entrees/Specialties",
        "price": 16.99,
        "description": "Traditional wok-cooked chicken with tomatoes, ginger, garlic, and fresh spices.",
        "dietary": [
          "Halal"
        ]
      },
      {
        "name": "Goat Karahi",
        "category": "Main Entrees/Specialties",
        "price": 18.99,
        "description": "Tender pieces of goat cooked in a traditional wok with robust spices.",
        "dietary": [
          "Halal"
        ]
      },
      {
        "name": "Chicken Biryani",
        "category": "Main Entrees/Specialties",
        "price": 13.99,
        "description": "Fragrant basmati rice cooked with spiced chicken and aromatic herbs.",
        "dietary": [
          "Halal"
        ]
      },
      {
        "name": "Goat Biryani",
        "category": "Main Entrees/Specialties",
        "price": 15.99,
        "description": "Layered basmati rice and tender goat meat cooked with traditional biryani spices.",
        "dietary": [
          "Halal"
        ]
      },
      {
        "name": "Haleem",
        "category": "Main Entrees/Specialties",
        "price": 12.99,
        "description": "Slow-cooked stew of wheat, barley, lentils, and shredded beef.",
        "dietary": [
          "Halal"
        ]
      },
      {
        "name": "Nihari",
        "category": "Main Entrees/Specialties",
        "price": 13.99,
        "description": "Slow-cooked beef shank stew garnished with ginger, cilantro, and lemon.",
        "dietary": [
          "Halal"
        ]
      },
      {
        "name": "Palak Paneer",
        "category": "Main Entrees/Specialties",
        "price": 11.99,
        "description": "Cottage cheese cubes cooked in a smooth, creamy spinach gravy.",
        "dietary": [
          "Vegetarian",
          "Halal"
        ]
      },
      {
        "name": "Daal Makhani",
        "category": "Main Entrees/Specialties",
        "price": 10.99,
        "description": "Whole black lentils simmered with butter, cream, and mild spices.",
        "dietary": [
          "Vegetarian",
          "Halal"
        ]
      },
      {
        "name": "Hot and Sour Chicken Soup",
        "category": "Soups/Salads",
        "price": 5.99,
        "description": "Spicy and tangy soup with chicken, mushrooms, and bamboo shoots.",
        "dietary": [
          "Halal",
          "Spicy"
        ]
      },
      {
        "name": "Lentil Soup (Daal)",
        "category": "Soups/Salads",
        "price": 4.99,
        "description": "Comforting yellow lentil soup tempered with garlic and cumin.",
        "dietary": [
          "Vegetarian",
          "Halal"
        ]
      },
      {
        "name": "House Green Salad",
        "category": "Soups/Salads",
        "price": 4.99,
        "description": "Fresh lettuce, tomatoes, cucumbers, and onions with house dressing.",
        "dietary": [
          "Vegetarian",
          "Vegan"
        ]
      },
      {
        "name": "Plain Naan",
        "category": "Sides/Add-ons/Sauces",
        "price": 1.99,
        "description": "Traditional leavened flatbread baked in a tandoor.",
        "dietary": [
          "Vegetarian"
        ]
      },
      {
        "name": "Garlic Naan",
        "category": "Sides/Add-ons/Sauces",
        "price": 2.99,
        "description": "Tandoor-baked flatbread topped with minced garlic and cilantro.",
        "dietary": [
          "Vegetarian"
        ]
      },
      {
        "name": "Butter Naan",
        "category": "Sides/Add-ons/Sauces",
        "price": 2.49,
        "description": "Leavened flatbread brushed with melted butter.",
        "dietary": [
          "Vegetarian"
        ]
      },
      {
        "name": "Tandoori Roti",
        "category": "Sides/Add-ons/Sauces",
        "price": 1.99,
        "description": "Whole wheat flatbread baked in the clay oven.",
        "dietary": [
          "Vegetarian",
          "Vegan"
        ]
      },
      {
        "name": "Basmati Rice",
        "category": "Sides/Add-ons/Sauces",
        "price": 3.99,
        "description": "Steamed long-grain aromatic basmati rice.",
        "dietary": [
          "Vegetarian",
          "Vegan"
        ]
      },
      {
        "name": "Raita",
        "category": "Sides/Add-ons/Sauces",
        "price": 1.99,
        "description": "Whip yogurt spiced with cumin and grated cucumber.",
        "dietary": [
          "Vegetarian"
        ]
      },
      {
        "name": "Kids Chicken Nuggets & Fries",
        "category": "Kids/Lunch Specials",
        "price": 6.99,
        "description": "Crispy chicken nuggets served with French fries.",
        "dietary": [
          "Halal"
        ]
      },
      {
        "name": "Kids Grilled Chicken & Rice",
        "category": "Kids/Lunch Specials",
        "price": 6.99,
        "description": "Mild grilled chicken chunks served with plain basmati rice.",
        "dietary": [
          "Halal"
        ]
      },
      {
        "name": "Lunch Special - Chicken Karahi",
        "category": "Kids/Lunch Specials",
        "price": 9.99,
        "description": "Individual portion of chicken karahi served with naan and rice.",
        "dietary": [
          "Halal"
        ]
      },
      {
        "name": "Gulab Jamun (2 Pcs)",
        "category": "Desserts",
        "price": 3.99,
        "description": "Deep-fried milk solid balls soaked in rose-scented sugar syrup.",
        "dietary": [
          "Vegetarian"
        ]
      },
      {
        "name": "Kheer",
        "category": "Desserts",
        "price": 3.99,
        "description": "Traditional South Asian rice pudding flavored with cardamom and nuts.",
        "dietary": [
          "Vegetarian"
        ]
      },
      {
        "name": "Ras Malai (2 Pcs)",
        "category": "Desserts",
        "price": 4.99,
        "description": "Soft cottage cheese patties immersed in chilled sweetened creamy milk.",
        "dietary": [
          "Vegetarian"
        ]
      },
      {
        "name": "Kulfi",
        "category": "Desserts",
        "price": 3.99,
        "description": "Traditional dense and creamy South Asian ice cream.",
        "dietary": [
          "Vegetarian"
        ]
      },
      {
        "name": "Coca-Cola",
        "category": "Beverages",
        "price": 2.49,
        "description": "Classic fountain soda.",
        "dietary": [
          "Vegetarian",
          "Vegan"
        ]
      },
      {
        "name": "Sprite",
        "category": "Beverages",
        "price": 2.49,
        "description": "Lemon-lime fountain soda.",
        "dietary": [
          "Vegetarian",
          "Vegan"
        ]
      },
      {
        "name": "Diet Coke",
        "category": "Beverages",
        "price": 2.49,
        "description": "Diet cola fountain drink.",
        "dietary": [
          "Vegetarian",
          "Vegan"
        ]
      },
      {
        "name": "Bottled Water",
        "category": "Beverages",
        "price": 1.99,
        "description": "Purified bottled water.",
        "dietary": [
          "Vegetarian",
          "Vegan"
        ]
      },
      {
        "name": "Mango Lassi",
        "category": "Beverages",
        "price": 4.49,
        "description": "Refreshing yogurt-based drink blended with sweet mango pulp.",
        "dietary": [
          "Vegetarian"
        ]
      },
      {
        "name": "Sweet Lassi",
        "category": "Beverages",
        "price": 3.99,
        "description": "Traditional sweet yogurt drink.",
        "dietary": [
          "Vegetarian"
        ]
      },
      {
        "name": "Salted Lassi",
        "category": "Beverages",
        "price": 3.99,
        "description": "Traditional savory yogurt drink with roasted cumin.",
        "dietary": [
          "Vegetarian"
        ]
      },
      {
        "name": "Pakistani Chai (Desi Tea)",
        "category": "Beverages",
        "price": 2.99,
        "description": "Hot milk tea brewed with black tea leaves and cardamom.",
        "dietary": [
          "Vegetarian"
        ]
      },
      {
        "name": "Green Tea",
        "category": "Beverages",
        "price": 2.49,
        "description": "Hot brewed green tea.",
        "dietary": [
          "Vegetarian",
          "Vegan"
        ]
      },
      {
        "name": "Fresh Lime Soda",
        "category": "Beverages",
        "price": 3.99,
        "description": "Refreshing drink made with fresh lime juice, club soda, and spices.",
        "dietary": [
          "Vegetarian",
          "Vegan"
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
    "lastVerified": "2027-01-01T13:40:49.000Z",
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
    ],
    "cuisine": "Southern / Soul Food / Breakfast",
    "hours": "Wednesday - Friday: 7:00 AM - 2:00 PM, Saturday - Sunday: 8:00 AM - 2:00 PM, Monday - Tuesday: Closed",
    "items": [
      {
        "name": "Wings & Waffle",
        "category": "Main Entrees/Specialties",
        "price": 16.5,
        "description": "Six chicken wings served with a golden Belgian waffle.",
        "dietary": null
      },
      {
        "name": "Katfish & Waffle",
        "category": "Main Entrees/Specialties",
        "price": 17.5,
        "description": "Fried catfish served with a golden Belgian waffle.",
        "dietary": null
      },
      {
        "name": "Wings & Grits",
        "category": "Main Entrees/Specialties",
        "price": 15.5,
        "description": "Six chicken wings served with a bowl of cheesy grits.",
        "dietary": null
      },
      {
        "name": "Katfish & Grits",
        "category": "Main Entrees/Specialties",
        "price": 16.5,
        "description": "Fried catfish served with a bowl of cheesy grits.",
        "dietary": null
      },
      {
        "name": "Big Breakfast",
        "category": "Main Entrees/Specialties",
        "price": 14.5,
        "description": "Two eggs, choice of bacon, pork sausage, or turkey sausage, potatoes, and biscuit or toast.",
        "dietary": null
      },
      {
        "name": "Wings (6 pc) & Toast",
        "category": "Main Entrees/Specialties",
        "price": 13.5,
        "description": "Six chicken wings served with toast.",
        "dietary": null
      },
      {
        "name": "Katfish & Toast",
        "category": "Main Entrees/Specialties",
        "price": 14.5,
        "description": "Fried catfish served with toast.",
        "dietary": null
      },
      {
        "name": "French Toast",
        "category": "Main Entrees/Specialties",
        "price": 9.5,
        "description": "Thick-cut Texas toast dipped in batter and grilled golden brown.",
        "dietary": [
          "Vegetarian"
        ]
      },
      {
        "name": "The Waffle",
        "category": "Main Entrees/Specialties",
        "price": 8.5,
        "description": "Traditional homemade golden Belgian waffle.",
        "dietary": [
          "Vegetarian"
        ]
      },
      {
        "name": "Grits Bowl",
        "category": "Main Entrees/Specialties",
        "price": 6.5,
        "description": "Bowl of southern-style grits.",
        "dietary": [
          "Vegetarian"
        ]
      },
      {
        "name": "Egg & Cheese Biscuit",
        "category": "Tacos/Burgers/Sandwiches/Pizza/Pasta",
        "price": 5.5,
        "description": "Freshly baked biscuit with egg and cheese.",
        "dietary": [
          "Vegetarian"
        ]
      },
      {
        "name": "Meat, Egg & Cheese Biscuit",
        "category": "Tacos/Burgers/Sandwiches/Pizza/Pasta",
        "price": 7,
        "description": "Freshly baked biscuit with choice of meat, egg, and cheese.",
        "dietary": null
      },
      {
        "name": "Bacon (Side)",
        "category": "Sides/Add-ons/Sauces",
        "price": 4,
        "description": "Crispy strips of bacon.",
        "dietary": null
      },
      {
        "name": "Sausage (Side)",
        "category": "Sides/Add-ons/Sauces",
        "price": 4,
        "description": "Choice of pork or turkey sausage.",
        "dietary": null
      },
      {
        "name": "Eggs (Side)",
        "category": "Sides/Add-ons/Sauces",
        "price": 3.5,
        "description": "Eggs cooked to order.",
        "dietary": [
          "Vegetarian"
        ]
      },
      {
        "name": "Potatoes (Side)",
        "category": "Sides/Add-ons/Sauces",
        "price": 3.5,
        "description": "Seasoned breakfast potatoes.",
        "dietary": [
          "Vegetarian"
        ]
      },
      {
        "name": "Biscuit",
        "category": "Sides/Add-ons/Sauces",
        "price": 2.5,
        "description": "Freshly baked homemade biscuit.",
        "dietary": [
          "Vegetarian"
        ]
      },
      {
        "name": "Toast",
        "category": "Sides/Add-ons/Sauces",
        "price": 2,
        "description": "Slice of toast.",
        "dietary": [
          "Vegetarian"
        ]
      },
      {
        "name": "Coffee",
        "category": "Beverages",
        "price": 3,
        "description": "Freshly brewed hot coffee.",
        "dietary": [
          "Vegan",
          "Vegetarian"
        ]
      },
      {
        "name": "Iced Tea",
        "category": "Beverages",
        "price": 3,
        "description": "Freshly brewed southern sweet or unsweet tea.",
        "dietary": [
          "Vegan",
          "Vegetarian"
        ]
      },
      {
        "name": "Orange Juice",
        "category": "Beverages",
        "price": 4,
        "description": "Chilled orange juice.",
        "dietary": [
          "Vegan",
          "Vegetarian"
        ]
      },
      {
        "name": "Soft Drinks",
        "category": "Beverages",
        "price": 3,
        "description": "Selection of fountain sodas.",
        "dietary": [
          "Vegan",
          "Vegetarian"
        ]
      },
      {
        "name": "Bottled Water",
        "category": "Beverages",
        "price": 2.5,
        "description": "Purified bottled water.",
        "dietary": [
          "Vegan",
          "Vegetarian"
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
    "lastVerified": "2027-01-01T13:40:58.956Z",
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
    ],
    "cuisine": "Vietnamese-Cajun",
    "hours": {
      "Monday": "11:00 AM - 10:00 PM",
      "Tuesday": "11:00 AM - 10:00 PM",
      "Wednesday": "11:00 AM - 10:00 PM",
      "Thursday": "11:00 AM - 10:00 PM",
      "Friday": "11:00 AM - 11:00 PM",
      "Saturday": "11:00 AM - 11:00 PM",
      "Sunday": "11:00 AM - 10:00 PM"
    },
    "items": [
      {
        "name": "Boiled Crawfish",
        "category": "Main Entrees/Specialties",
        "price": null,
        "description": "Fresh crawfish boiled in our signature Viet-Cajun spices, garlic butter, and lemon pepper.",
        "dietary": [
          "Spicy",
          "Gluten-Free"
        ]
      },
      {
        "name": "Boiled Shrimp",
        "category": "Main Entrees/Specialties",
        "price": null,
        "description": "Juicy shrimp boiled with Cajun spices and tossed in garlic butter.",
        "dietary": [
          "Spicy",
          "Gluten-Free"
        ]
      },
      {
        "name": "Boiled Crabs",
        "category": "Main Entrees/Specialties",
        "price": null,
        "description": "Fresh blue crabs cooked in garlic butter and signature spices.",
        "dietary": [
          "Spicy",
          "Gluten-Free"
        ]
      },
      {
        "name": "Garlic Butter Noodles",
        "category": "Main Entrees/Specialties",
        "price": null,
        "description": "Signature house-made egg noodles tossed in rich garlic butter and parmesan cheese.",
        "dietary": [
          "Vegetarian"
        ]
      },
      {
        "name": "Salt & Pepper Calamari",
        "category": "Appetizers/Starters",
        "price": null,
        "description": "Crispy fried calamari tossed with jalapeños, bell peppers, and onions.",
        "dietary": [
          "Spicy"
        ]
      },
      {
        "name": "Salt & Pepper Blue Crabs",
        "category": "Main Entrees/Specialties",
        "price": null,
        "description": "Wok-tossed blue crabs with salt, pepper, garlic, and jalapeños.",
        "dietary": [
          "Spicy"
        ]
      },
      {
        "name": "Fried Catfish",
        "category": "Main Entrees/Specialties",
        "price": null,
        "description": "Crispy cornmeal-crusted catfish fillets served with tartar sauce.",
        "dietary": []
      },
      {
        "name": "Fried Shrimp Basket",
        "category": "Main Entrees/Specialties",
        "price": null,
        "description": "Golden brown fried shrimp served with french fries.",
        "dietary": []
      },
      {
        "name": "Vietnamese Beef Salad (Bo Tai Chanh)",
        "category": "Soups/Salads",
        "price": null,
        "description": "Sliced beef tenderloin cured in lime juice, mixed with onions, herbs, and crushed peanuts.",
        "dietary": [
          "Contains Nuts"
        ]
      },
      {
        "name": "Papaya Salad with Shrimp",
        "category": "Soups/Salads",
        "price": null,
        "description": "Shredded green papaya, shrimp, herbs, and sweet-tangy fish sauce dressing.",
        "dietary": []
      },
      {
        "name": "French Fries",
        "category": "Sides/Add-ons/Sauces",
        "price": null,
        "description": "Classic crispy french fries.",
        "dietary": [
          "Vegetarian"
        ]
      },
      {
        "name": "Sweet Potato Fries",
        "category": "Sides/Add-ons/Sauces",
        "price": null,
        "description": "Crispy sweet potato fries served with a side of dipping sauce.",
        "dietary": [
          "Vegetarian"
        ]
      },
      {
        "name": "Corn on the Cob",
        "category": "Sides/Add-ons/Sauces",
        "price": null,
        "description": "Sweet corn boiled in spicy Cajun broth and brushed with garlic butter.",
        "dietary": [
          "Vegetarian",
          "Spicy"
        ]
      },
      {
        "name": "Cajun Potatoes",
        "category": "Sides/Add-ons/Sauces",
        "price": null,
        "description": "Red potatoes boiled in spiced Cajun broth.",
        "dietary": [
          "Vegetarian",
          "Spicy"
        ]
      },
      {
        "name": "Steamed Rice",
        "category": "Sides/Add-ons/Sauces",
        "price": null,
        "description": "Fluffy steamed jasmine rice.",
        "dietary": [
          "Vegan",
          "Gluten-Free"
        ]
      },
      {
        "name": "Extra Garlic Butter Sauce",
        "category": "Sides/Add-ons/Sauces",
        "price": null,
        "description": "House signature garlic butter sauce.",
        "dietary": [
          "Vegetarian"
        ]
      },
      {
        "name": "Vietnamese Iced Coffee (Ca Phe Sua Da)",
        "category": "Beverages",
        "price": null,
        "description": "Strong dark roast coffee dripped over sweetened condensed milk and ice.",
        "dietary": [
          "Contains Dairy"
        ]
      },
      {
        "name": "Hot Jasmine Tea",
        "category": "Beverages",
        "price": null,
        "description": "Fragrant steeped hot jasmine tea.",
        "dietary": [
          "Vegan",
          "Gluten-Free"
        ]
      },
      {
        "name": "Fresh Lemonade (Da Chanh)",
        "category": "Beverages",
        "price": null,
        "description": "Freshly squeezed sweet and tart Vietnamese lemonade over ice.",
        "dietary": [
          "Vegan",
          "Gluten-Free"
        ]
      },
      {
        "name": "Salted Lemonade (Chanh Muoi)",
        "category": "Beverages",
        "price": null,
        "description": "Traditional preserved salted lime drink.",
        "dietary": [
          "Vegan",
          "Gluten-Free"
        ]
      },
      {
        "name": "Thai Iced Tea",
        "category": "Beverages",
        "price": null,
        "description": "Sweet brewed Thai tea topped with half-and-half.",
        "dietary": [
          "Contains Dairy"
        ]
      },
      {
        "name": "Coca-Cola",
        "category": "Beverages",
        "price": null,
        "description": "Classic fountain soda.",
        "dietary": [
          "Vegan"
        ]
      },
      {
        "name": "Diet Coke",
        "category": "Beverages",
        "price": null,
        "description": "Diet cola fountain soda.",
        "dietary": [
          "Vegan"
        ]
      },
      {
        "name": "Sprite",
        "category": "Beverages",
        "price": null,
        "description": "Lemon-lime fountain soda.",
        "dietary": [
          "Vegan"
        ]
      },
      {
        "name": "Bottled Water",
        "category": "Beverages",
        "price": null,
        "description": "Purified bottled water.",
        "dietary": [
          "Vegan",
          "Gluten-Free"
        ]
      },
      {
        "name": "Flan",
        "category": "Desserts",
        "price": null,
        "description": "Traditional Vietnamese caramel custard baked with coffee and condensed milk.",
        "dietary": [
          "Vegetarian",
          "Contains Dairy"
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
    "lastVerified": "2027-01-01T13:41:07.843Z",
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
    ],
    "cuisine": "Taiwanese / Chinese Noodle House",
    "hours": "Mon-Sun 11:00 AM - 9:00 PM",
    "items": [
      {
        "name": "Beef Noodle Soup",
        "category": "Soups/Salads",
        "price": 11.95,
        "description": "Signature braised beef shank with hand-pulled noodles in a rich beef broth.",
        "dietary": []
      },
      {
        "name": "Beef Tendon Noodle Soup",
        "category": "Soups/Salads",
        "price": 12.95,
        "description": "Soft braised beef tendon with noodles in signature broth.",
        "dietary": []
      },
      {
        "name": "Beef and Tendon Noodle Soup",
        "category": "Soups/Salads",
        "price": 13.95,
        "description": "Combination of braised beef and tendon with noodles.",
        "dietary": []
      },
      {
        "name": "Taiwanese Meatball Noodle Soup",
        "category": "Soups/Salads",
        "price": 10.5,
        "description": "Traditional meatballs served in a clear savory broth with noodles.",
        "dietary": []
      },
      {
        "name": "Pork Chop Noodle Soup",
        "category": "Soups/Salads",
        "price": 11.5,
        "description": "Crispy fried pork chop served over noodle soup or with soup on the side.",
        "dietary": []
      },
      {
        "name": "Chicken Cutlet Noodle Soup",
        "category": "Soups/Salads",
        "price": 11.5,
        "description": "Golden fried chicken cutlet served with noodles in soup.",
        "dietary": []
      },
      {
        "name": "Zhajiang Mian",
        "category": "Main Entrees/Specialties",
        "price": 10.5,
        "description": "Hand-pulled noodles topped with minced pork and fermented soybean paste.",
        "dietary": []
      },
      {
        "name": "Scallion Oil Noodle",
        "category": "Main Entrees/Specialties",
        "price": 8.95,
        "description": "Simple yet flavorful noodles tossed in aromatic scallion oil and soy sauce.",
        "dietary": [
          "Vegetarian"
        ]
      },
      {
        "name": "Pan-Fried Dumplings (8 pcs)",
        "category": "Appetizers/Starters",
        "price": 9.5,
        "description": "Potstickers stuffed with seasoned pork and vegetables, pan-fried to a crisp golden brown.",
        "dietary": []
      },
      {
        "name": "Steamed Dumplings (8 pcs)",
        "category": "Appetizers/Starters",
        "price": 9.5,
        "description": "Classic steamed dumplings filled with pork and vegetables.",
        "dietary": []
      },
      {
        "name": "Beef Roll",
        "category": "Appetizers/Starters",
        "price": 9.95,
        "description": "Sliced beef shank, sweet bean sauce, and green onions wrapped in a flaky scallion pancake.",
        "dietary": []
      },
      {
        "name": "Scallion Pancake",
        "category": "Appetizers/Starters",
        "price": 5.5,
        "description": "Layered, pan-fried flatbread infused with fresh green onions.",
        "dietary": [
          "Vegetarian"
        ]
      },
      {
        "name": "Spicy Wontons",
        "category": "Appetizers/Starters",
        "price": 8.5,
        "description": "Pork wontons drenched in a spicy and tangy chili oil sauce.",
        "dietary": [
          "Spicy"
        ]
      },
      {
        "name": "Cucumber Salad",
        "category": "Appetizers/Starters",
        "price": 5.95,
        "description": "Crushed fresh cucumbers tossed in garlic and vinegar dressing.",
        "dietary": [
          "Vegetarian",
          "Gluten-Free"
        ]
      },
      {
        "name": "Pig Ear Salad",
        "category": "Appetizers/Starters",
        "price": 7.95,
        "description": "Thinly sliced pig ears served cold in a savory chili sauce.",
        "dietary": []
      },
      {
        "name": "Braised Pork Rice",
        "category": "Main Entrees/Specialties",
        "price": 8.95,
        "description": "Slow-cooked minced pork belly in savory soy sauce served over steamed rice.",
        "dietary": []
      },
      {
        "name": "Pork Chop over Rice",
        "category": "Main Entrees/Specialties",
        "price": 11.5,
        "description": "Crispy fried pork chop served over steamed rice with pickled vegetables.",
        "dietary": []
      },
      {
        "name": "Chicken Cutlet over Rice",
        "category": "Main Entrees/Specialties",
        "price": 11.5,
        "description": "Crispy chicken cutlet served over steamed rice.",
        "dietary": []
      },
      {
        "name": "Beef Fried Rice",
        "category": "Main Entrees/Specialties",
        "price": 11.95,
        "description": "Wok-fried rice with beef, eggs, and green onions.",
        "dietary": []
      },
      {
        "name": "Shrimp Fried Rice",
        "category": "Main Entrees/Specialties",
        "price": 12.95,
        "description": "Wok-fried rice with shrimp, eggs, and scallions.",
        "dietary": []
      },
      {
        "name": "House Special Fried Rice",
        "category": "Main Entrees/Specialties",
        "price": 12.95,
        "description": "Combination fried rice with chicken, beef, and shrimp.",
        "dietary": []
      },
      {
        "name": "Vegetable Fried Rice",
        "category": "Main Entrees/Specialties",
        "price": 10.5,
        "description": "Wok-fried rice with mixed vegetables and eggs.",
        "dietary": [
          "Vegetarian"
        ]
      },
      {
        "name": "Extra Noodles",
        "category": "Sides/Add-ons/Sauces",
        "price": 3,
        "description": "An additional portion of hand-pulled noodles.",
        "dietary": [
          "Vegetarian"
        ]
      },
      {
        "name": "Steamed Rice",
        "category": "Sides/Add-ons/Sauces",
        "price": 2,
        "description": "Bowl of plain steamed white rice.",
        "dietary": [
          "Vegetarian",
          "Gluten-Free"
        ]
      },
      {
        "name": "Chili Oil (Jar)",
        "category": "Sides/Add-ons/Sauces",
        "price": 6.95,
        "description": "House-made signature spicy chili oil.",
        "dietary": [
          "Spicy",
          "Vegetarian"
        ]
      },
      {
        "name": "Taiwanese Bubble Tea",
        "category": "Beverages",
        "price": 4.5,
        "description": "Classic milk tea with chewy tapioca pearls.",
        "dietary": []
      },
      {
        "name": "Black Milk Tea",
        "category": "Beverages",
        "price": 4.25,
        "description": "Traditional black tea with milk.",
        "dietary": []
      },
      {
        "name": "Green Milk Tea",
        "category": "Beverages",
        "price": 4.25,
        "description": "Jasmine green tea with milk.",
        "dietary": []
      },
      {
        "name": "Thai Iced Tea",
        "category": "Beverages",
        "price": 4.5,
        "description": "Sweet and creamy traditional Thai iced tea.",
        "dietary": []
      },
      {
        "name": "Hot Tea (Pot)",
        "category": "Beverages",
        "price": 3,
        "description": "Choice of Jasmine or Oolong hot tea.",
        "dietary": [
          "Vegetarian",
          "Gluten-Free"
        ]
      },
      {
        "name": "Soy Milk (Sweet)",
        "category": "Beverages",
        "price": 3,
        "description": "Freshly prepared sweet soybean milk.",
        "dietary": [
          "Vegetarian"
        ]
      },
      {
        "name": "Soy Milk (Unsweetened)",
        "category": "Beverages",
        "price": 3,
        "description": "Freshly prepared traditional unsweetened soybean milk.",
        "dietary": [
          "Vegetarian"
        ]
      },
      {
        "name": "Coke",
        "category": "Beverages",
        "price": 2,
        "description": "Can of Coca-Cola.",
        "dietary": []
      },
      {
        "name": "Diet Coke",
        "category": "Beverages",
        "price": 2,
        "description": "Can of Diet Coke.",
        "dietary": []
      },
      {
        "name": "Sprite",
        "category": "Beverages",
        "price": 2,
        "description": "Can of Sprite.",
        "dietary": []
      },
      {
        "name": "Bottled Water",
        "category": "Beverages",
        "price": 1.5,
        "description": "Purified bottled water.",
        "dietary": [
          "Vegetarian",
          "Gluten-Free"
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
  },
  {
    "id": "fu-fu-cafe-houston",
    "name": "Fu Fu Cafe",
    "city": "Houston",
    "state": "TX",
    "neighborhood": "Chinatown / Bellaire",
    "zip": "77036",
    "address": "9889 Bellaire Blvd #M-105, Houston, TX 77036",
    "phone": "(713) 988-8181",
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
    "sourceUrl": "https://www.fufucafehouston.com",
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
            "id": "scallion-pancake",
            "name": {
              "en": "Scallion Pancake",
              "es": "Panqueque de cebollino",
              "zh-CN": "葱油饼",
              "vi": "Bánh hành",
              "tl": "Scallion Pancake"
            },
            "description": {
              "en": "Pan-fried flaky flatbread layered with fresh chopped scallions.",
              "es": "Pan plano crujiente sarteneado con cebollino fresco.",
              "zh-CN": "酥脆葱油饼，层层酥香，撒满鲜葱。",
              "vi": "Bánh kếp hành chiên giòn thơm ngon.",
              "tl": "Prinitong flatbread na may sariwang sibuyas."
            },
            "price": 6.5,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": {
              "en": "Flaky scallion pancake",
              "es": "Panqueque de cebollino crujiente",
              "zh-CN": "葱油饼",
              "vi": "Bánh hành giòn",
              "tl": "Scallion pancake"
            }
          },
          {
            "id": "pork-potstickers",
            "name": {
              "en": "Pork Potstickers (6 pcs)",
              "es": "Empanadillas de cerdo (6 pzas)",
              "zh-CN": "锅贴 (6只)",
              "vi": "Há cảo chiên giòn (6 cái)",
              "tl": "Pork Potstickers (6 pcs)"
            },
            "description": {
              "en": "Pan-fried dumplings filled with seasoned ground pork and cabbage.",
              "es": "Empanadillas fritas rellenas de cerdo sazonado y repollo.",
              "zh-CN": "煎饺，内陷为调味猪肉和白菜。",
              "vi": "Há cảo áp chảo nhân thịt heo và bắp cải.",
              "tl": "Prinitong dumpling na may giniling na baboy at repolyo."
            },
            "price": 8.5,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "Pan-fried pork potstickers",
              "es": "Empanadillas de cerdo fritas",
              "zh-CN": "锅贴",
              "vi": "Há cảo áp chảo",
              "tl": "Pork potstickers"
            }
          },
          {
            "id": "soup-dumplings",
            "name": {
              "en": "Shanghai Soup Dumplings (Xiao Long Bao)",
              "es": "Sopa de dumplings de Shanghai (Xiao Long Bao)",
              "zh-CN": "上海小笼包",
              "vi": "Bánh bao súp Thượng Hải (Xiao Long Bao)",
              "tl": "Shanghai Soup Dumplings (Xiao Long Bao)"
            },
            "description": {
              "en": "Steamed pork dumplings filled with savory warm broth.",
              "es": "Dumplings de cerdo al vapor rellenos de caldo tibio y sabroso.",
              "zh-CN": "鲜肉小笼包，皮薄汁多。",
              "vi": "Bánh bao hấp nhân thịt heo và nước dùng đậm đà.",
              "tl": "Steamed pork dumpling na may masarap na sabaw."
            },
            "price": 9.5,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "Xiao Long Bao soup dumplings",
              "es": "Dumplings Xiao Long Bao",
              "zh-CN": "小笼包",
              "vi": "Bánh bao súp Xiao Long Bao",
              "tl": "Xiao Long Bao soup dumplings"
            }
          },
          {
            "id": "spicy-wontons-in-red-oil",
            "name": {
              "en": "Spicy Wontons in Red Oil",
              "es": "Wontons picantes en aceite rojo",
              "zh-CN": "红油抄手",
              "vi": "Hoành thánh cay sốt dầu ớt",
              "tl": "Spicy Wontons sa Pulang Langis"
            },
            "description": {
              "en": "Pork wontons bathed in a spicy, savory chili oil sauce.",
              "es": "Wontons de cerdo bañados en una salsa picante de aceite de chile.",
              "zh-CN": "猪肉抄手泡在香辣红油酱汁中。",
              "vi": "Hoành thánh nhân thịt heo trong sốt dầu ớt cay thơm.",
              "tl": "Wontons ng baboy sa maanghang na pulang langis."
            },
            "price": 9,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "Wontons in red oil",
              "es": "Wontons en aceite rojo",
              "zh-CN": "红油抄手",
              "vi": "Hoành thánh sốt dầu ớt",
              "tl": "Wontons sa pulang langis"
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
          "vi": "Súp",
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
              "en": "Traditional spicy and tangy soup with tofu, bamboo shoots, and wood ear mushrooms.",
              "es": "Sopa tradicional picante y acidita con tofu, brotes de bambú y hongos oreja de madera.",
              "zh-CN": "传统酸辣汤，配豆腐、竹笋和木耳。",
              "vi": "Súp chua cay truyền thống với đậu hũ, măng và nấm mèo.",
              "tl": "Tradisyonal na maanghang at maasim na sabaw na may tofu, bamboo shoots, at wood ear mushrooms."
            },
            "price": 4.5,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": {
              "en": "Hot and sour soup bowl",
              "es": "Tazón de sopa agripicante",
              "zh-CN": "酸辣汤",
              "vi": "Tô súp chua cay",
              "tl": "Hot and sour soup bowl"
            }
          },
          {
            "id": "wonton-soup",
            "name": {
              "en": "Wonton Soup",
              "es": "Sopa de wonton",
              "zh-CN": "云吞汤",
              "vi": "Súp hoành thánh",
              "tl": "Wonton Soup"
            },
            "description": {
              "en": "Pork wontons served in a clear, comforting chicken broth with scallions.",
              "es": "Wontons de cerdo servidos en un caldo de pollo claro y reconfortante con cebollino.",
              "zh-CN": "鲜肉云吞配清鸡汤和葱花。",
              "vi": "Hoành thánh nhân thịt heo trong nước dùng gà thanh nhẹ với hành lá.",
              "tl": "Wontons ng baboy sa malinaw na sabaw ng manok na may sibuyas."
            },
            "price": 5,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "Wonton soup bowl",
              "es": "Tazón de sopa de wonton",
              "zh-CN": "云吞汤",
              "vi": "Tô súp hoành thánh",
              "tl": "Wonton soup bowl"
            }
          },
          {
            "id": "corn-and-chicken-soup",
            "name": {
              "en": "Creamy Corn and Chicken Soup",
              "es": "Sopa cremosa de maíz y pollo",
              "zh-CN": "鸡茸玉米汤",
              "vi": "Súp ngô gà",
              "tl": "Creamy Corn and Chicken Soup"
            },
            "description": {
              "en": "Smooth and comforting soup with sweet corn kernels and tender shredded chicken egg drop style.",
              "es": "Sopa suave y reconfortante con granos de maíz dulce y pollo tierno desmenuzado al estilo de huevo batido.",
              "zh-CN": "浓郁香甜的鸡茸玉米羹。",
              "vi": "Súp ngô ngọt kem với thịt gà xé mềm.",
              "tl": "Malambot na sabaw ng mais at manok."
            },
            "price": 5.5,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "Corn and chicken soup",
              "es": "Sopa de maíz y pollo",
              "zh-CN": "鸡茸玉米汤",
              "vi": "Súp ngô gà",
              "tl": "Corn and chicken soup"
            }
          }
        ]
      },
      {
        "id": "noodles-and-rice",
        "name": {
          "en": "Noodles & Rice",
          "es": "Fideos y Arroz",
          "zh-CN": "面饭类",
          "vi": "Mì và Cơm",
          "tl": "Noodles at Kanin"
        },
        "items": [
          {
            "id": "taiwanese-beef-noodle-soup",
            "name": {
              "en": "Taiwanese Beef Noodle Soup",
              "es": "Sopa de fideos con carne de res al estilo taiwanés",
              "zh-CN": "台湾牛肉面",
              "vi": "Mì bò kiểu Đài Loan",
              "tl": "Taiwanese Beef Noodle Soup"
            },
            "description": {
              "en": "Slow-braised tender beef shank served over wheat noodles in a rich, aromatic beef broth.",
              "es": "Ternera estofada lentamente servida sobre fideos de trigo en un caldo de res rico y aromático.",
              "zh-CN": "慢炖牛腱肉，配劲道小麦面条和浓郁牛肉原汤。",
              "vi": "Thịt bắp bò hầm mềm trên nền mì tươi trong nước dùng bò thơm đậm đà.",
              "tl": "Beef shank na niluto nang mabagal kasama ang noodles sa malinamnam na sabaw ng baka."
            },
            "price": 13.5,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "Taiwanese beef noodle soup",
              "es": "Sopa de fideos con carne de res taiwanesa",
              "zh-CN": "台湾牛肉面",
              "vi": "Mì bò Đài Loan",
              "tl": "Taiwanese beef noodle soup"
            }
          },
          {
            "id": "house-special-fried-rice",
            "name": {
              "en": "House Special Fried Rice",
              "es": "Arroz frito especial de la casa",
              "zh-CN": "招牌炒饭",
              "vi": "Cơm chiên đặc biệt",
              "tl": "House Special Fried Rice"
            },
            "description": {
              "en": "Wok-fried rice tossed with chicken, shrimp, beef, eggs, and mixed vegetables.",
              "es": "Arroz salteado al wok con pollo, camarones, carne de res, huevos y verduras mixtas.",
              "zh-CN": "招牌什锦炒饭，含鸡肉、虾仁、牛肉、鸡蛋和什锦蔬菜。",
              "vi": "Cơm chiên chảo với gà, tôm, bò, trứng và rau củ.",
              "tl": "Kaning pinirito sa wok na may manok, hipon, baka, itlog, at gulay."
            },
            "price": 12.5,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "House special fried rice",
              "es": "Arroz frito especial",
              "zh-CN": "招牌炒饭",
              "vi": "Cơm chiên đặc biệt",
              "tl": "House special fried rice"
            }
          },
          {
            "id": "shrimp-chow-mein",
            "name": {
              "en": "Shrimp Chow Mein",
              "es": "Chow Mein de camarones",
              "zh-CN": "虾仁炒面",
              "vi": "Mì xào tôm",
              "tl": "Shrimp Chow Mein"
            },
            "description": {
              "en": "Stir-fried egg noodles tossed with plump shrimp, bean sprouts, and scallions in savory soy sauce.",
              "es": "Fideos de huevo salteados con camarones, brotes de soya y cebollino en salsa de soya.",
              "zh-CN": "鲜虾炒面，配豆芽和葱花。",
              "vi": "Mì trứng xào tôm, giá đỗ và hành lá trong sốt đậu nành đậm đà.",
              "tl": "Iginisang egg noodles na may hipon, bean sprouts, at sibuyas."
            },
            "price": 14,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "Shrimp chow mein noodles",
              "es": "Fideos chow mein de camarones",
              "zh-CN": "虾仁炒面",
              "vi": "Mì xào tôm",
              "tl": "Shrimp chow mein noodles"
            }
          },
          {
            "id": "pork-chop-fried-rice",
            "name": {
              "en": "Taiwanese Pork Chop Fried Rice",
              "es": "Arroz frito con chuleta de cerdo al estilo taiwanés",
              "zh-CN": "排骨蛋炒饭",
              "vi": "Cơm chiên sườn heo",
              "tl": "Taiwanese Pork Chop Fried Rice"
            },
            "description": {
              "en": "Savory egg fried rice served with a crispy, golden-brown seasoned pork chop on top.",
              "es": "Arroz frito con huevo servido con una chuleta de cerdo crujiente dorada y sazonada.",
              "zh-CN": "经典蛋炒饭搭配香酥炸排骨。",
              "vi": "Cơm chiên trứng thơm ngon ăn kèm sườn heo chiên giòn.",
              "tl": "Egg fried rice na may kasamang malutong at masarap na pork chop."
            },
            "price": 13.9,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "Pork chop fried rice",
              "es": "Arroz frito con chuleta de cerdo",
              "zh-CN": "排骨蛋炒饭",
              "vi": "Cơm chiên sườn heo",
              "tl": "Pork chop fried rice"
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
            "id": "general-tsos-chicken",
            "name": {
              "en": "General Tso's Chicken",
              "es": "Pollo General Tso",
              "zh-CN": "左宗鸡",
              "vi": "Gà sốt General Tso",
              "tl": "General Tso's Chicken"
            },
            "description": {
              "en": "Crispy chicken chunks glazed in a sweet, tangy, and slightly spicy sauce.",
              "es": "Trozos de pollo crujientes glaseados en una salsa dulce, acidita y ligeramente picante.",
              "zh-CN": "酥脆鸡块，裹上酸甜微辣的酱汁。",
              "vi": "Gà chiên giòn sốt chua ngọt hơi cay.",
              "tl": "Malutong na manok sa matamis, medyo maasim at maanghang na sarsa."
            },
            "price": 15.5,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "General Tso's chicken",
              "es": "Pollo General Tso",
              "zh-CN": "左宗鸡",
              "vi": "Gà General Tso",
              "tl": "General Tso's chicken"
            }
          },
          {
            "id": "beef-with-broccoli",
            "name": {
              "en": "Beef with Broccoli",
              "es": "Carne de res con brócoli",
              "zh-CN": "芥蓝牛肉",
              "vi": "Bò xào bông cải",
              "tl": "Beef with Broccoli"
            },
            "description": {
              "en": "Tender beef slices stir-fried with fresh broccoli florets in a rich brown garlic sauce.",
              "es": "Rebanadas tiernas de carne de res salteadas con floretes de brócoli fresco en una rica salsa de ajo marrón.",
              "zh-CN": "鲜嫩牛肉与新鲜芥蓝翻炒，配浓郁蒜香酱汁。",
              "vi": "Thịt bò thái lát mềm xào với bông cải xanh tươi trong sốt tỏi đậm đà.",
              "tl": "Malambot na baka na iginisa sa sariwang broccoli at garlic sauce."
            },
            "price": 16,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "Beef with broccoli",
              "es": "Carne de res con brócoli",
              "zh-CN": "芥蓝牛肉",
              "vi": "Bò xào bông cải",
              "tl": "Beef with broccoli"
            }
          },
          {
            "id": "mapo-tofu",
            "name": {
              "en": "Mapo Tofu",
              "es": "Mapo Tofu",
              "zh-CN": "麻婆豆腐",
              "vi": "Đậu hũ Mapo",
              "tl": "Mapo Tofu"
            },
            "description": {
              "en": "Soft tofu cubes and minced pork simmered in a spicy Sichuan peppercorn and bean paste sauce.",
              "es": "Cubos de tofu suave y cerdo picado cocinados a fuego lento en una salsa picante de pimienta de Sichuan y pasta de frijol.",
              "zh-CN": "软豆腐丁与猪肉末，用川味豆瓣酱和花椒慢火炖煮。",
              "vi": "Đậu hũ non và thịt heo băm hầm trong sốt tiêu Tứ Xuyên cay tê.",
              "tl": "Malambot na tofu at giniling na baboy sa maanghang na sarsa."
            },
            "price": 14,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "Mapo tofu dish",
              "es": "Plato de Mapo Tofu",
              "zh-CN": "麻婆豆腐",
              "vi": "Món đậu hũ Mapo",
              "tl": "Mapo tofu dish"
            }
          },
          {
            "id": "sweet-and-sour-pork",
            "name": {
              "en": "Sweet and Sour Pork",
              "es": "Cerdo agridulce",
              "zh-CN": "糖醋里脊",
              "vi": "Thịt heo chua ngọt",
              "tl": "Sweet and Sour Pork"
            },
            "description": {
              "en": "Crispy pork pieces tossed with bell peppers, onions, and pineapple in a classic sweet and sour glaze.",
              "es": "Trozos de cerdo crujientes con pimientos, cebollas y piña en un clásico glaseado agridulce.",
              "zh-CN": "外酥里嫩的炸猪肉，配彩椒、洋葱和菠萝，裹上酸甜糖醋汁。",
              "vi": "Thịt heo chiên giòn xào với ớt chuông, hành tây và dứa trong sốt chua ngọt.",
              "tl": "Malutong na baboy na may bell peppers, sibuyas, at pinya sa sweet and sour glaze."
            },
            "price": 15,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "Sweet and sour pork",
              "es": "Cerdo agridulce",
              "zh-CN": "糖醋里脊",
              "vi": "Thịt heo chua ngọt",
              "tl": "Sweet and sour pork"
            }
          },
          {
            "id": "kung-pao-chicken",
            "name": {
              "en": "Kung Pao Chicken",
              "es": "Pollo Kung Pao",
              "zh-CN": "宫保鸡丁",
              "vi": "Gà Kung Pao",
              "tl": "Kung Pao Chicken"
            },
            "description": {
              "en": "Diced chicken stir-fried with peanuts, vegetables, and chili peppers in a savory, spicy sauce.",
              "es": "Pollo en cubos salteado con cacahuates, verduras y chiles en una salsa sabrosa y picante.",
              "zh-CN": "鸡丁与花生、时蔬、干辣椒大火快炒，酱香麻辣。",
              "vi": "Thịt gà cắt hạt lựu xào với đậu phộng, rau củ và ớt trong sốt cay thơm.",
              "tl": "Manok na iginisa sa mani, gulay, at sili sa maanghang na sarsa."
            },
            "price": 15,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "Kung Pao chicken with peanuts",
              "es": "Pollo Kung Pao con cacahuates",
              "zh-CN": "宫保鸡丁",
              "vi": "Gà Kung Pao đậu phộng",
              "tl": "Kung Pao chicken"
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
            "id": "garlic-bok-choy",
            "name": {
              "en": "Sauteed Garlic Bok Choy",
              "es": "Bok Choy salteado al ajo",
              "zh-CN": "蒜蓉小白菜",
              "vi": "Cải thìa xào tỏi",
              "tl": "Garlic Bok Choy"
            },
            "description": {
              "en": "Fresh tender baby bok choy wok-tossed with aromatic minced garlic.",
              "es": "Bok Choy tierno salteado al wok con ajo picado aromático.",
              "zh-CN": "鲜嫩小白菜大火快炒，配浓郁蒜香。",
              "vi": "Cải thìa non xào tỏi thơm.",
              "tl": "Sariwang baby bok choy na iginisa sa bawang."
            },
            "price": 12,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": {
              "en": "Garlic bok choy",
              "es": "Bok choy al ajo",
              "zh-CN": "蒜蓉小白菜",
              "vi": "Cải thìa xào tỏi",
              "tl": "Garlic bok choy"
            }
          },
          {
            "id": "dry-fried-green-beans",
            "name": {
              "en": "Dry Fried Green Beans",
              "es": "Judías verdes fritas en seco",
              "zh-CN": "干煸四季豆",
              "vi": "Đậu cô ve xào khô",
              "tl": "Dry Fried Green Beans"
            },
            "description": {
              "en": "Crisp green beans blistered in a wok with garlic and preserved mustard greens.",
              "es": "Judías verdes crujientes salteadas en wok con ajo y verduras de mostaza preservadas.",
              "zh-CN": "四季豆干煸至起皱，配大蒜和芽菜爆炒。",
              "vi": "Đậu cô ve xào khô với tỏi và cải muối.",
              "tl": "Malutong na green beans na iginisa sa bawang at mustasa."
            },
            "price": 13.5,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": {
              "en": "Dry fried green beans",
              "es": "Judías verdes fritas en seco",
              "zh-CN": "干煸四季豆",
              "vi": "Đậu cô ve xào khô",
              "tl": "Dry fried green beans"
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
            "id": "sesame-tang-yuan",
            "name": {
              "en": "Sweet Sesame Soup with Glutinous Rice Balls",
              "es": "Sopa dulce de sésamo con bolitas de arroz glutinoso",
              "zh-CN": "芝麻汤圆",
              "vi": "Chè trôi nước mè đen",
              "tl": "Sesame Tang Yuan"
            },
            "description": {
              "en": "Warm, comforting sweet black sesame soup served with soft glutinous rice balls filled with sweet sesame paste.",
              "es": "Sopa dulce y reconfortante de sésamo negro caliente servida con bolitas de arroz glutinoso rellenas de pasta dulce de sésamo.",
              "zh-CN": "香滑温热的黑芝麻糊，配流心黑芝麻汤圆。",
              "vi": "Chè mè đen ấm ngọt với bánh trôi nước nhân mè đen.",
              "tl": "Mainit na matamis na sesame soup na may glutinous rice balls."
            },
            "price": 6.5,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": {
              "en": "Sesame soup with rice balls",
              "es": "Sopa de sésamo con bolitas de arroz",
              "zh-CN": "芝麻汤圆",
              "vi": "Chè mè đen",
              "tl": "Sesame soup with rice balls"
            }
          },
          {
            "id": "mango-sago-pudding",
            "name": {
              "en": "Mango Pomelo Sago",
              "es": "Sago de mango y pomelo",
              "zh-CN": "杨枝甘露",
              "vi": "Chè xoài bưởi trân châu",
              "tl": "Mango Pomelo Sago"
            },
            "description": {
              "en": "Refreshing sweet dessert soup made with fresh mango puree, sago pearls, coconut milk, and pomelo pulp.",
              "es": "Refrescante sopa postre dulce hecha con puré de mango fresco, perlas de sago, leche de coco y pulpa de pomelo.",
              "zh-CN": "经典港式甜品，浓郁芒椰果香，配西米和红柚粒。",
              "vi": "Món chè giải khát thanh mát với xoài tươi, bột báng, nước cốt dừa và tép bưởi.",
              "tl": "Nakakapreskong matamis na panghimagas na gawa sa mangga, sago, coconut milk, at pomelo."
            },
            "price": 7,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": {
              "en": "Mango pomelo sago dessert",
              "es": "Postre sago de mango y pomelo",
              "zh-CN": "杨枝甘露",
              "vi": "Chè xoài bưởi",
              "tl": "Mango pomelo sago dessert"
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
            "id": "bubble-milk-tea",
            "name": {
              "en": "Classic Bubble Milk Tea",
              "es": "Té con leche y perlas clásico",
              "zh-CN": "经典珍珠奶茶",
              "vi": "Trà sữa trân châu truyền thống",
              "tl": "Classic Bubble Milk Tea"
            },
            "description": {
              "en": "Traditional black milk tea served over chewy tapioca pearls.",
              "es": "Té con leche negro tradicional servido sobre perlas de tapioca masticables.",
              "zh-CN": "香浓经典黑奶茶，配Q弹珍珠。",
              "vi": "Trà sữa đen truyền thống với trân châu dai giòn.",
              "tl": "Tradisyonal na milk tea na may tapioca pearls."
            },
            "price": 5.5,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": {
              "en": "Bubble milk tea with pearls",
              "es": "Té con leche y perlas",
              "zh-CN": "珍珠奶茶",
              "vi": "Trà sữa trân châu",
              "tl": "Bubble milk tea"
            }
          },
          {
            "id": "soy-milk",
            "name": {
              "en": "Fresh Soy Milk (Hot or Iced)",
              "es": "Leche de soya fresca (Caliente o helada)",
              "zh-CN": "鲜豆浆 (冷/热)",
              "vi": "Sữa đậu nành tươi (Nóng hoặc đá)",
              "tl": "Fresh Soy Milk (Hot or Iced)"
            },
            "description": {
              "en": "Rich and naturally sweet freshly prepared soy milk.",
              "es": "Leche de soya recién preparada, rica y naturalmente dulce.",
              "zh-CN": "香浓现磨鲜豆浆，可选冷饮或热饮。",
              "vi": "Sữa đậu nành tươi nguyên chất thơm ngon bổ dưỡng.",
              "tl": "Masustansya at sariwang soy milk."
            },
            "price": 3.5,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": {
              "en": "Fresh soy milk",
              "es": "Leche de soya fresca",
              "zh-CN": "鲜豆浆",
              "vi": "Sữa đậu nành tươi",
              "tl": "Fresh soy milk"
            }
          },
          {
            "id": "iced-lemon-tea",
            "name": {
              "en": "Hong Kong Style Iced Lemon Tea",
              "es": "Té helado con limón al estilo Hong Kong",
              "zh-CN": "港式冻柠檬茶",
              "vi": "Trà chanh đá kiểu Hồng Kông",
              "tl": "Hong Kong Style Iced Lemon Tea"
            },
            "description": {
              "en": "Refreshing black tea infused with fresh sliced lemon over ice.",
              "es": "Refrescante té negro infusionado con rodajas de limón fresco sobre hielo.",
              "zh-CN": "经典港式冻柠茶，酸甜清爽。",
              "vi": "Trà đen pha với những lát chanh tươi thanh mát.",
              "tl": "Nakakapreskong black tea na may sariwang hiwa ng lemon."
            },
            "price": 4.5,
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
  },
  {
    "id": "one-dragon-restaurant-houston",
    "name": "One Dragon Restaurant",
    "city": "Houston",
    "state": "TX",
    "neighborhood": "Chinatown / Bellaire",
    "zip": "77036",
    "address": "9310 Bellaire Blvd, Houston, TX 77036",
    "phone": "(713) 988-8808",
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
    "sourceUrl": "https://onedragonrestaurant.com",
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
            "id": "shanghai-steamed-soup-dumplings",
            "name": {
              "en": "Shanghai Steamed Soup Dumplings (Xiao Long Bao)",
              "es": "Dumplings de sopa al vapor de Shanghai (Xiao Long Bao)",
              "zh-CN": "小笼包",
              "vi": "Bánh bao súp Thượng Hải (Xiao Long Bao)",
              "tl": "Shanghai Steamed Soup Dumplings (Xiao Long Bao)"
            },
            "description": {
              "en": "Delicate steamed pork dumplings filled with hot savory soup.",
              "es": "Delicados dumplings de cerdo al vapor rellenos de sopa caliente y sabrosa.",
              "zh-CN": "皮薄馅大、汤汁鲜美的传统小笼包。",
              "vi": "Bánh bao nhân thịt heo hấp tinh tế đầy nước súp đậm đà.",
              "tl": "Masasarap na steamed pork dumplings na may mainit at malinamnam na sabaw."
            },
            "price": 8.95,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "Shanghai steamed soup dumplings",
              "es": "Dumplings de sopa al vapor de Shanghai",
              "zh-CN": "小笼包",
              "vi": "Bánh bao súp Thượng Hải",
              "tl": "Shanghai steamed soup dumplings"
            }
          },
          {
            "id": "pan-fried-pork-buns",
            "name": {
              "en": "Pan-Fried Pork Buns (Sheng Jian Bao)",
              "es": "Panecillos de cerdo fritos en sartén (Sheng Jian Bao)",
              "zh-CN": "生煎包",
              "vi": "Bánh bao chiên áp chảo (Sheng Jian Bao)",
              "tl": "Pan-Fried Pork Buns (Sheng Jian Bao)"
            },
            "description": {
              "en": "Crispy-bottomed pork buns topped with sesame seeds and green onions.",
              "es": "Panecillos de cerdo con base crujiente cubiertos con semillas de sésamo y cebollino.",
              "zh-CN": "底脆皮香的生煎包，撒有芝麻和葱花。",
              "vi": "Bánh bao nhân thịt đế giòn rắc mè và hành lá.",
              "tl": "Pork buns na malutong ang ilalim at nilagyan ng sesame seeds at sibuyas."
            },
            "price": 9.25,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "Pan-fried pork buns",
              "es": "Panecillos de cerdo fritos en sartén",
              "zh-CN": "生煎包",
              "vi": "Bánh bao chiên áp chảo",
              "tl": "Pan-fried pork buns"
            }
          },
          {
            "id": "scallion-pancake",
            "name": {
              "en": "Scallion Pancake",
              "es": "Panqueque de cebollino",
              "zh-CN": "葱油饼",
              "vi": "Bánh kếp hành lá",
              "tl": "Scallion Pancake"
            },
            "description": {
              "en": "Flaky, layered flatbread baked and pan-fried with fresh minced scallions.",
              "es": "Pan plano en capas horneado y frito en sartén con cebollino fresco picado.",
              "zh-CN": "外酥里嫩、层次分明的传统葱油饼。",
              "vi": "Bánh kếp mỏng nhiều lớp giòn rụm với hành lá tươi.",
              "tl": "Malutong at patong-patong na flatbread na may sariwang sibuyas."
            },
            "price": 6.5,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": {
              "en": "Flaky scallion pancake",
              "es": "Panqueque de cebollino",
              "zh-CN": "葱油饼",
              "vi": "Bánh kếp hành lá",
              "tl": "Scallion pancake"
            }
          },
          {
            "id": "shanghai-steamed-pork-dumplings",
            "name": {
              "en": "Shanghai Steamed Pork Dumplings (Wontons)",
              "es": "Dumplings de cerdo al vapor de Shanghai",
              "zh-CN": "上海鲜肉蒸饺",
              "vi": "Hoành thánh hấp thịt heo Thượng Hải",
              "tl": "Shanghai Steamed Pork Dumplings"
            },
            "description": {
              "en": "Classic steamed dumplings wrapped around seasoned ground pork.",
              "es": "Dumplings clásicos al vapor rellenos de carne de cerdo sazonada.",
              "zh-CN": "经典鲜肉蒸饺，皮薄馅香。",
              "vi": "Hoành thánh hấp truyền thống nhân thịt heo xay tẩm gia vị.",
              "tl": "Klasikong steamed dumplings na may timplang giniling na baboy."
            },
            "price": 8.5,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "Steamed pork dumplings",
              "es": "Dumplings de cerdo al vapor",
              "zh-CN": "鲜肉蒸饺",
              "vi": "Hoành thánh hấp thịt heo",
              "tl": "Steamed pork dumplings"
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
          "vi": "Súp",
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
              "en": "Traditional thick broth flavored with bamboo shoots, tofu, wood ear mushrooms, and vinegar.",
              "es": "Caldo espeso tradicional aromatizado con brotes de bambú, tofu, hongos oreja de madera y vinagre.",
              "zh-CN": "传统酸辣汤，配竹笋、豆腐、木耳和醋。",
              "vi": "Súp sánh truyền thống nấu với măng, đậu hũ, nấm mèo và giấm.",
              "tl": "Tradisyonal na malapot na sabaw na may bamboo shoots, tofu, wood ear mushrooms, at suka."
            },
            "price": 5.95,
            "dietaryTags": [],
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
            "id": "wonton-soup",
            "name": {
              "en": "Wonton Soup",
              "es": "Sopa de wonton",
              "zh-CN": "馄饨汤",
              "vi": "Súp hoành thánh",
              "tl": "Wonton Soup"
            },
            "description": {
              "en": "Pork wontons served in a clear, savory chicken broth with scallions.",
              "es": "Wontons de cerdo servidos en un caldo de pollo claro y sabroso con cebollino.",
              "zh-CN": "鲜肉馄饨配清鸡汤和葱花。",
              "vi": "Hoành thánh nhân thịt heo trong nước dùng gà trong thanh đậm đà.",
              "tl": "Pork wontons sa malinaw at malinamnam na sabaw ng manok na may sibuyas."
            },
            "price": 6.5,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "Wonton soup",
              "es": "Sopa de wonton",
              "zh-CN": "馄饨汤",
              "vi": "Súp hoành thánh",
              "tl": "Wonton soup"
            }
          }
        ]
      },
      {
        "id": "noodles-and-rice",
        "name": {
          "en": "Noodles & Rice",
          "es": "Fideos y Arroz",
          "zh-CN": "面食与饭类",
          "vi": "Mì và Cơm",
          "tl": "Noodles at Kanin"
        },
        "items": [
          {
            "id": "shanghai-fried-noodles",
            "name": {
              "en": "Shanghai Fried Noodles",
              "es": "Fideos fritos de Shanghai",
              "zh-CN": "上海炒面",
              "vi": "Mì xào Thượng Hải",
              "tl": "Shanghai Fried Noodles"
            },
            "description": {
              "en": "Thick wheat noodles stir-fried with pork, cabbage, and onions in a savory soy sauce.",
              "es": "Fideos de trigo gruesos salteados con cerdo, repollo y cebolla en una salsa de soja sabrosa.",
              "zh-CN": "粗面条与猪肉、包菜、洋葱大火翻炒。",
              "vi": "Mì sợi dày xào với thịt heo, bắp cải và hành tây trong sốt đậu nành đậm đà.",
              "tl": "Makapal na wheat noodles na iginisa sa baboy, repolyo, at sibuyas sa masarap na toyo."
            },
            "price": 12.95,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "Shanghai fried noodles",
              "es": "Fideos fritos de Shanghai",
              "zh-CN": "上海炒面",
              "vi": "Mì xào Thượng Hải",
              "tl": "Shanghai fried noodles"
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
              "en": "Wheat noodles served in a rich sesame paste and chili oil sauce with minced pork.",
              "es": "Fideos de trigo servidos en una rica salsa de sésamo y aceite de chile con cerdo picado.",
              "zh-CN": "小麦面条，配浓郁芝麻酱、红油和猪肉末。",
              "vi": "Mì tươi trong sốt mè và dầu ớt đậm đà với thịt heo băm.",
              "tl": "Wheat noodles sa malapot na sesameng sarsa at pulang langis na may giniling na baboy."
            },
            "price": 9.95,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "Dan dan noodles",
              "es": "Fideos Dan Dan",
              "zh-CN": "担担面",
              "vi": "Mì Dan Dan",
              "tl": "Dan dan noodles"
            }
          },
          {
            "id": "house-special-fried-rice",
            "name": {
              "en": "House Special Fried Rice",
              "es": "Arroz frito especial de la casa",
              "zh-CN": "招牌炒饭",
              "vi": "Cơm chiên đặc biệt",
              "tl": "House Special Fried Rice"
            },
            "description": {
              "en": "Wok-fried rice tossed with shrimp, chicken, pork, egg, and mixed vegetables.",
              "es": "Arroz frito al wok con camarones, pollo, cerdo, huevo y verduras mixtas.",
              "zh-CN": "招牌什锦炒饭，配虾仁、鸡肉、猪肉、鸡蛋和蔬菜。",
              "vi": "Cơm chiên chảo với tôm, gà, thịt heo, trứng và rau củ.",
              "tl": "Wok-fried rice na may hipon, manok, baboy, itlog, at mga gulay."
            },
            "price": 13.95,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "House special fried rice",
              "es": "Arroz frito especial de la casa",
              "zh-CN": "招牌炒饭",
              "vi": "Cơm chiên đặc biệt",
              "tl": "House special fried rice"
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
            "id": "taiwanese-beef-noodle-soup",
            "name": {
              "en": "Taiwanese Beef Noodle Soup",
              "es": "Sopa de fideos con carne al estilo taiwanés",
              "zh-CN": "台式牛肉面",
              "vi": "Mì bò kho Đài Loan",
              "tl": "Taiwanese Beef Noodle Soup"
            },
            "description": {
              "en": "Tender braised beef shank and thick noodles in a rich, aromatic spiced beef broth.",
              "es": "Zanquete de res estofado tierno y fideos gruesos en un caldo de res rico y aromático especiado.",
              "zh-CN": "浓郁香醇的牛肉汤底，配软烂牛腱肉和厚面条。",
              "vi": "Thịt bắp bò hầm mềm và mì sợi dày trong nước dùng bò đậm đà thơm gia vị.",
              "tl": "Malambot na baka at makapal na noodles sa malinamnam at maanghang na sabaw."
            },
            "price": 14.95,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "Taiwanese beef noodle soup",
              "es": "Sopa de fideos con carne al estilo taiwanés",
              "zh-CN": "台式牛肉面",
              "vi": "Mì bò kho Đài Loan",
              "tl": "Taiwanese beef noodle soup"
            }
          },
          {
            "id": "shanghai-style-smoked-fish",
            "name": {
              "en": "Shanghai Style Smoked Fish",
              "es": "Pescado ahumado al estilo Shanghai",
              "zh-CN": "上海熏鱼",
              "vi": "Cá xông khói kiểu Thượng Hải",
              "tl": "Shanghai Style Smoked Fish"
            },
            "description": {
              "en": "Crispy marinated fish fillets served cold with a sweet and savory soy glaze.",
              "es": "Filetes de pescado marinados crujientes servidos fríos con un glaseado de soja dulce y sabroso.",
              "zh-CN": "外酥里嫩、甜咸适口的上海特色熏鱼。",
              "vi": "Phi lê cá tẩm ướp giòn phục vụ lạnh với sốt đậu nành ngọt mặn.",
              "tl": "Malutong na fish fillets na may matamis at masarap na soy glaze."
            },
            "price": 15.95,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "Shanghai style smoked fish",
              "es": "Pescado ahumado al estilo Shanghai",
              "zh-CN": "上海熏鱼",
              "vi": "Cá xông khói kiểu Thượng Hải",
              "tl": "Shanghai style smoked fish"
            }
          },
          {
            "id": "lion-head-meatballs",
            "name": {
              "en": "Lion's Head Meatballs",
              "es": "Albóndigas Cabeza de León",
              "zh-CN": "狮子头",
              "vi": "Thịt viên đầu sư tử",
              "tl": "Lion's Head Meatballs"
            },
            "description": {
              "en": "Giant, tender pork meatballs braised with Napa cabbage in a clear, savory broth.",
              "es": "Albóndigas de cerdo gigantes y tiernas estofadas con repollo Napa en un caldo claro y sabroso.",
              "zh-CN": "鲜嫩多汁的砂锅狮子头，配白菜炖煮。",
              "vi": "Thịt viên heo lớn mềm hầm với bắp cải thảo trong nước dùng thanh.",
              "tl": "Malalaki at malalambot na pork meatballs na nilaga kasama ang Napa cabbage."
            },
            "price": 16.95,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "Lion's head meatballs",
              "es": "Albóndigas Cabeza de León",
              "zh-CN": "狮子头",
              "vi": "Thịt viên đầu sư tử",
              "tl": "Lion's head meatballs"
            }
          },
          {
            "id": "stewed-pork-belly",
            "name": {
              "en": "Stewed Pork Belly (Dongpo Pork)",
              "es": "Panza de cerdo estofada (Cerdo Dongpo)",
              "zh-CN": "东坡肉",
              "vi": "Thịt ba chỉ kho (Thịt kho Đông Pha)",
              "tl": "Stewed Pork Belly (Dongpo Pork)"
            },
            "description": {
              "en": "Melt-in-your-mouth pork belly slow-braised in a rich soy, ginger, and rice wine sauce.",
              "es": "Panza de cerdo que se deshace en la boca, estofada a fuego lento en una rica salsa de soja, jengibre y vino de arroz.",
              "zh-CN": "经典东坡肉，肥而不腻、入口即化。",
              "vi": "Thịt ba chỉ hầm nhừ trong nước sốt đậu nành, gừng và rượu gạo.",
              "tl": "Malambot na pork belly na niluto sa sarsa ng toyo, luya, at rice wine."
            },
            "price": 18.95,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "Stewed pork belly",
              "es": "Panza de cerdo estofada",
              "zh-CN": "东坡肉",
              "vi": "Thịt ba chỉ kho",
              "tl": "Stewed pork belly"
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
            "id": "stir-fried-pea-shoots",
            "name": {
              "en": "Stir-Fried Pea Shoots",
              "es": "Brotes de guisantes salteados",
              "zh-CN": "清炒豆苗",
              "vi": "Ngọn đậu Hà Lan xào",
              "tl": "Stir-Fried Pea Shoots"
            },
            "description": {
              "en": "Tender young pea shoots quickly wok-tossed with garlic and oil.",
              "es": "Brotes tiernos de guisantes salteados rápidamente al wok con ajo y aceite.",
              "zh-CN": "大火快炒的鲜嫩蒜香豆苗。",
              "vi": "Ngọn đậu Hà Lan non xào nhanh với tỏi và dầu ăn.",
              "tl": "Malambot na pea shoots na iginisa sa bawang at langis."
            },
            "price": 15.95,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": {
              "en": "Stir-fried pea shoots",
              "es": "Brotes de guisantes salteados",
              "zh-CN": "清炒豆苗",
              "vi": "Ngọn đậu Hà Lan xào",
              "tl": "Stir-fried pea shoots"
            }
          },
          {
            "id": "sauteed-chinese-broccoli",
            "name": {
              "en": "Sautéed Chinese Broccoli with Garlic",
              "es": "Brócoli chino salteado con ajo",
              "zh-CN": "蒜蓉芥蓝",
              "vi": "Bông cải xanh Trung Quốc xào tỏi",
              "tl": "Sauteed Chinese Broccoli"
            },
            "description": {
              "en": "Fresh Chinese broccoli stems and leaves crisp-cooked with aromatic garlic.",
              "es": "Tallos y hojas de brócoli chino frescos cocinados de manera crujiente con ajo aromático.",
              "zh-CN": "爽脆清香的蒜蓉炒芥蓝。",
              "vi": "Cọng và lá cải làn xào giòn với tỏi thơm.",
              "tl": "Sariwang Chinese broccoli na iginisa sa mabangong bawang."
            },
            "price": 13.95,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": {
              "en": "Sauteed Chinese broccoli",
              "es": "Brócoli chino salteado",
              "zh-CN": "蒜蓉芥蓝",
              "vi": "Bông cải xanh xào tỏi",
              "tl": "Sauteed Chinese broccoli"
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
            "id": "sweet-rice-ball-soup",
            "name": {
              "en": "Sweet Rice Ball Soup (Tang Yuan)",
              "es": "Sopa de bolitas de arroz dulce (Tang Yuan)",
              "zh-CN": "酒酿汤圆",
              "vi": "Chè trôi nước",
              "tl": "Sweet Rice Ball Soup (Tang Yuan)"
            },
            "description": {
              "en": "Glutinous rice balls filled with sweet black sesame paste served in a fermented rice wine broth.",
              "es": "Bolitas de arroz glutinoso rellenas de pasta dulce de sésamo negro servidas en un caldo de vino de arroz fermentado.",
              "zh-CN": "酒酿小汤圆，软糯香甜，带有淡淡酒香。",
              "vi": "Bánh trôi nếp nhân mè đen trong nước dùng rượu nếp ngọt.",
              "tl": "Glutinous rice balls na may matamis na black sesame paste sa sabaw ng rice wine."
            },
            "price": 6.95,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": {
              "en": "Sweet rice ball soup",
              "es": "Sopa de bolitas de arroz dulce",
              "zh-CN": "酒酿汤圆",
              "vi": "Chè trôi nước",
              "tl": "Sweet rice ball soup"
            }
          },
          {
            "id": "red-bean-soup",
            "name": {
              "en": "Red Bean Soup",
              "es": "Sopa de frijol rojo",
              "zh-CN": "红豆沙",
              "vi": "Chè đậu đỏ",
              "tl": "Red Bean Soup"
            },
            "description": {
              "en": "Warm, comforting sweet soup made from slow-cooked mashed red beans.",
              "es": "Sopa dulce cálida y reconfortante hecha de frijoles rojos triturados cocinados a fuego lento.",
              "zh-CN": "香甜顺滑的传统红豆沙甜汤。",
              "vi": "Món chè đậu đỏ ngọt ngào, ấm áp nấu nhừ.",
              "tl": "Mainit at nakakaaliw na matamis na sabaw mula sa pulang beans."
            },
            "price": 5.95,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": {
              "en": "Red bean soup",
              "es": "Sopa de frijol rojo",
              "zh-CN": "红豆沙",
              "vi": "Chè đậu đỏ",
              "tl": "Red bean soup"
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
              "en": "Fresh Soy Milk (Warm or Cold)",
              "es": "Leche de soja fresca (Tibias o Frías)",
              "zh-CN": "鲜豆浆 (冷/热)",
              "vi": "Sữa đậu nành tươi (Nóng hoặc Lạnh)",
              "tl": "Fresh Soy Milk"
            },
            "description": {
              "en": "House-made fresh soy milk, available sweet or plain.",
              "es": "Leche de soja fresca hecha en casa, disponible dulce o natural.",
              "zh-CN": "自制新鲜豆浆，可选甜味或原味。",
              "vi": "Sữa đậu nành tươi làm tại nhà, có vị ngọt hoặc nguyên chất.",
              "tl": "Gawa-sa-bahay na sariwang soy milk, matamis o plain."
            },
            "price": 3.25,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": {
              "en": "Fresh soy milk",
              "es": "Leche de soja fresca",
              "zh-CN": "鲜豆浆",
              "vi": "Sữa đậu nành tươi",
              "tl": "Fresh soy milk"
            }
          },
          {
            "id": "iced-bubble-tea",
            "name": {
              "en": "Iced Bubble Tea",
              "es": "Té de burbujas helado",
              "zh-CN": "珍珠奶茶",
              "vi": "Trà sữa trân châu đá",
              "tl": "Iced Bubble Tea"
            },
            "description": {
              "en": "Classic milk tea served with chewy tapioca pearls over ice.",
              "es": "Té con leche clásico servido con perlas de tapioca masticables sobre hielo.",
              "zh-CN": "经典珍珠奶茶，Q弹珍珠，冰凉解渴。",
              "vi": "Trà sữa truyền thống với trân châu dai dai dùng lạnh.",
              "tl": "Klasikong milk tea na may tapioca pearls at yelo."
            },
            "price": 4.95,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": {
              "en": "Iced bubble tea",
              "es": "Té de burbujas helado",
              "zh-CN": "珍珠奶茶",
              "vi": "Trà sữa trân châu",
              "tl": "Iced bubble tea"
            }
          }
        ]
      }
    ]
  },
  {
    "id": "shabu-square-bellaire",
    "name": "Shabu Square",
    "city": "Houston",
    "state": "TX",
    "neighborhood": "Chinatown / Bellaire",
    "zip": "77036",
    "address": "9188 Bellaire Blvd #E, Houston, TX 77036",
    "phone": "(713) 988-8889",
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
        "close": "22:00"
      },
      "fri": {
        "open": "11:30",
        "close": "23:00"
      },
      "sat": {
        "open": "11:30",
        "close": "23:00"
      },
      "sun": {
        "open": "11:30",
        "close": "22:00"
      }
    },
    "lastVerified": "2027-01-01",
    "sourceUrl": "https://www.shabusquare.com",
    "isPlaceholder": false,
    "categories": [
      {
        "id": "soup-bases",
        "name": {
          "en": "Soup Bases",
          "es": "Bases de sopa",
          "zh-CN": "汤底",
          "vi": "Nước lẩu",
          "tl": "Sabaw ng Pundasyon"
        },
        "items": [
          {
            "id": "house-original-broth",
            "name": {
              "en": "House Original Broth",
              "es": "Caldo original de la casa",
              "zh-CN": "招牌原味汤底",
              "vi": "Nước dùng đặc biệt nhà hàng",
              "tl": "Orihinal na Sabaw ng Bahay"
            },
            "description": {
              "en": "A light and savory pork bone broth simmered for hours with house herbs.",
              "es": "Un caldo de hueso de cerdo ligero y sabroso cocinado a fuego lento durante horas con hierbas de la casa.",
              "zh-CN": "浓郁鲜美的秘制大骨熬制原味汤底。",
              "vi": "Nước dùng xương heo thanh ngọt ninh nhiều giờ với thảo mộc.",
              "tl": "Magaan at masarap na sabaw ng buto ng baboy na nilaga nang ilang oras na may mga halamang-gamot."
            },
            "price": 4.99,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "House original broth pot",
              "es": "Olla de caldo original de la casa",
              "zh-CN": "招牌原味汤底",
              "vi": "Nồi nước dùng đặc biệt",
              "tl": "Palayok ng orihinal na sabaw"
            }
          },
          {
            "id": "spicy-miso-broth",
            "name": {
              "en": "Spicy Miso Broth",
              "es": "Caldo de miso picante",
              "zh-CN": "香辣味噌汤底",
              "vi": "Nước lẩu miso cay",
              "tl": "Maanghang na Sabaw ng Miso"
            },
            "description": {
              "en": "Rich fermented soybean paste broth enhanced with chili oil and Japanese spices.",
              "es": "Rico caldo de pasta de soya fermentada mejorado con aceite de chile y especias japonesas.",
              "zh-CN": "香浓的味噌酱配上特制辣椒油与日式香料。",
              "vi": "Nước lẩu đậu nành lên men đậm đà kết hợp dầu ớt và gia vị Nhật Bản.",
              "tl": "Mayaman na fermented soybean paste na sabaw na pinalakas ng langis ng sili at mga pampalasa."
            },
            "price": 5.99,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "Spicy miso soup base",
              "es": "Base de sopa de miso picante",
              "zh-CN": "香辣味噌汤底",
              "vi": "Nước lẩu miso cay",
              "tl": "Maanghang na sabaw ng miso"
            }
          },
          {
            "id": "herbal-mushroom-broth",
            "name": {
              "en": "Herbal Mushroom Broth",
              "es": "Caldo de champiñones a las hierbas",
              "zh-CN": "菌菇养生汤底",
              "vi": "Nước lẩu nấm thảo mộc",
              "tl": "Herbal na Sabaw ng Mushroom"
            },
            "description": {
              "en": "Vegetarian mushroom broth infused with goji berries, red dates, and Asian roots.",
              "es": "Caldo vegetariano de champiñones infundido con bayas de goji, dátiles rojos y raíces asiáticas.",
              "zh-CN": "精选多种菌菇与枸杞、红枣熬制的养生汤底。",
              "vi": "Nước lẩu chay từ nấm kết hợp kỷ tử, táo đỏ và thảo mộc.",
              "tl": "Vegetarianong sabaw ng mushroom na may goji berries, pulang petsa, at mga halamang-ugat."
            },
            "price": 5.99,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": {
              "en": "Herbal mushroom broth pot",
              "es": "Olla de caldo de champiñones a las hierbas",
              "zh-CN": "菌菇养生汤底",
              "vi": "Nồi nước lẩu nấm thảo mộc",
              "tl": "Palayok ng herbal na sabaw ng mushroom"
            }
          },
          {
            "id": "sichuan-spicy-mala-broth",
            "name": {
              "en": "Sichuan Spicy Mala Broth",
              "es": "Caldo Mala picante de Sichuan",
              "zh-CN": "四川麻辣汤底",
              "vi": "Nước lẩu tê cay Tứ Xuyên",
              "tl": "Sichuan Spicy Mala Broth"
            },
            "description": {
              "en": "Numbing and spicy broth loaded with Sichuan peppercorns, dried chilies, and beef tallow.",
              "es": "Caldo adormecedor y picante cargado con pimienta de Sichuan, chiles secos y sebo de res.",
              "zh-CN": "麻辣过瘾，内含四川花椒、干辣椒与牛油。",
              "vi": "Nước lẩu tê cay đậm đà với tiêu Tứ Xuyên, ớt khô và mỡ bò.",
              "tl": "Namamanhid at maanghang na sabaw na puno ng Sichuan peppercorns, tuyong sili, at taba ng baka."
            },
            "price": 6.99,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "Sichuan spicy mala broth",
              "es": "Caldo Mala picante de Sichuan",
              "zh-CN": "四川麻辣汤底",
              "vi": "Nước lẩu tê cay Tứ Xuyên",
              "tl": "Sichuan spicy mala broth"
            }
          }
        ]
      },
      {
        "id": "meat-combos",
        "name": {
          "en": "Meat Combos",
          "es": "Combos de carne",
          "zh-CN": "肉类套餐",
          "vi": "Combo thịt",
          "tl": "Mga Combo ng Karne"
        },
        "items": [
          {
            "id": "prime-beef-combo",
            "name": {
              "en": "Prime Beef Combo",
              "es": "Combo de carne de res Prime",
              "zh-CN": "极品肥牛套餐",
              "vi": "Combo thịt bò thượng hạng",
              "tl": "Prime Beef Combo"
            },
            "description": {
              "en": "Selection of thinly sliced prime ribeye, chuck eye, and short plate beef.",
              "es": "Selección de chuletón, aguja y falda de res cortados en finas rodajas.",
              "zh-CN": "精选极品眼肉、上脑及肥牛片。",
              "vi": "Tuyển tập thịt nạc vai, thăn ngoại và ba chỉ bò thái mỏng.",
              "tl": "Piniling manipis na hiwa ng prime ribeye, chuck eye, at short plate beef."
            },
            "price": 24.99,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "Prime beef combo platter",
              "es": "Plato de combo de carne de res Prime",
              "zh-CN": "极品肥牛套餐",
              "vi": "Đĩa combo thịt bò thượng hạng",
              "tl": "Prime beef combo platter"
            }
          },
          {
            "id": "kurobuta-pork-belly-combo",
            "name": {
              "en": "Kurobuta Pork Belly Combo",
              "es": "Combo de panza de cerdo Kurobuta",
              "zh-CN": "黑毛猪五花套餐",
              "vi": "Combo thịt ba chỉ heo Kurobuta",
              "tl": "Kurobuta Pork Belly Combo"
            },
            "description": {
              "en": "Premium Berkshire pork belly slices known for rich marbling and tender texture.",
              "es": "Rebanadas de panza de cerdo Berkshire premium conocidas por su rico marmoleo y textura tierna.",
              "zh-CN": "优质伯克希尔黑猪五花肉片，肥瘦相间，肉质鲜嫩。",
              "vi": "Thịt ba chỉ heo Berkshire thượng hạng với các vân mỡ đều và mềm mại.",
              "tl": "Premium Berkshire pork belly na kilala sa mayamang marbling at malambot na tekstura."
            },
            "price": 22.99,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "Kurobuta pork belly slices",
              "es": "Rebanadas de panza de cerdo Kurobuta",
              "zh-CN": "黑毛猪五花套餐",
              "vi": "Thịt ba chỉ heo Kurobuta",
              "tl": "Kurobuta pork belly slices"
            }
          },
          {
            "id": "seafood-and-meat-combo",
            "name": {
              "en": "Seafood & Meat Combo",
              "es": "Combo de mariscos y carne",
              "zh-CN": "海鲜肉类双拼套餐",
              "vi": "Combo hải sản và thịt",
              "tl": "Seafood & Meat Combo"
            },
            "description": {
              "en": "A balanced mix of sliced angus beef, lamb, shrimp, and fish fillets.",
              "es": "Una mezcla equilibrada de carne de res angus en rodajas, cordero, camarones y filetes de pescado.",
              "zh-CN": "安格斯肥牛、羊肉卷与鲜虾、鱼片的完美搭配。",
              "vi": "Sự kết hợp cân đối giữa thịt bò angus, thịt cừu, tôm và phi lê cá.",
              "tl": "Balanseng halo ng hiniwang angus beef, tupa, hipon, at hiwa ng isda."
            },
            "price": 28.99,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "Seafood and meat combo spread",
              "es": "Surtido de combo de mariscos y carne",
              "zh-CN": "海鲜肉类双拼套餐",
              "vi": "Set combo hải sản và thịt",
              "tl": "Seafood and meat combo spread"
            }
          },
          {
            "id": "lamb-shoulder-combo",
            "name": {
              "en": "Sliced Lamb Shoulder Combo",
              "es": "Combo de hombro de cordero en rodajas",
              "zh-CN": "精选羊肩肉套餐",
              "vi": "Combo vai cừu thái mỏng",
              "tl": "Sliced Lamb Shoulder Combo"
            },
            "description": {
              "en": "Tender New Zealand lamb shoulder rolls sliced thin for quick hot pot cooking.",
              "es": "Rollitos tiernos de hombro de cordero de Nueva Zelanda cortados finos para cocinar rápido en olla caliente.",
              "zh-CN": "新西兰进口精选羊肩肉卷，切片极薄，涮煮即熟。",
              "vi": "Cuộn vai cừu New Zealand mềm thái mỏng lý tưởng cho lẩu.",
              "tl": "Malambot na New Zealand lamb shoulder rolls na manipis ang hiwa para sa mabilis na pagluluto sa hot pot."
            },
            "price": 23.99,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "Sliced lamb shoulder rolls",
              "es": "Rollitos de hombro de cordero en rodajas",
              "zh-CN": "精选羊肩肉套餐",
              "vi": "Vai cừu thái mỏng",
              "tl": "Sliced lamb shoulder rolls"
            }
          }
        ]
      },
      {
        "id": "a-la-carte-meats",
        "name": {
          "en": "A La Carte Meats",
          "es": "Carnes a la carta",
          "zh-CN": "单点肉类",
          "vi": "Thịt gọi món",
          "tl": "Mga Karne sa A La Carte"
        },
        "items": [
          {
            "id": "wagyu-beef-slice",
            "name": {
              "en": "American Wagyu Beef Slice",
              "es": "Rodaja de carne de res Wagyu americana",
              "zh-CN": "美式和牛片",
              "vi": "Thịt bò Wagyu Mỹ thái lát",
              "tl": "American Wagyu Beef Slice"
            },
            "description": {
              "en": "Extremely marbled, melt-in-your-mouth American Wagyu beef slices.",
              "es": "Rodajas de carne de res Wagyu americana extremadamente marmoleadas que se deshacen en la boca.",
              "zh-CN": "极高雪花纹理的美式和牛，入口即化。",
              "vi": "Thịt bò Wagyu Mỹ vân mỡ tuyệt đẹp, tan chảy trong miệng.",
              "tl": "Napakaganda ng marbling, natutunaw sa bibig na American Wagyu beef slices."
            },
            "price": 16.99,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "American Wagyu beef slices",
              "es": "Rodajas de carne de res Wagyu americana",
              "zh-CN": "美式和牛片",
              "vi": "Thịt bò Wagyu Mỹ",
              "tl": "American Wagyu beef slices"
            }
          },
          {
            "id": "angus-short-plate",
            "name": {
              "en": "Angus Short Plate",
              "es": "Falda de res Angus",
              "zh-CN": "安格斯肥牛",
              "vi": "Ba chỉ bò Angus",
              "tl": "Angus Short Plate"
            },
            "description": {
              "en": "Juicy beef short plate slices with optimal fat-to-meat ratio.",
              "es": "Jugosas rodajas de falda de res con una proporción óptima de grasa y carne.",
              "zh-CN": "肥瘦均匀的安格斯优选肥牛片。",
              "vi": "Thịt ba chỉ bò Angus mọng nước với tỷ lệ mỡ và nạc hoàn hảo.",
              "tl": "Makatas na hiwa ng short plate ng baka na may tamang proporsyon ng taba at karne."
            },
            "price": 10.99,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "Angus short plate beef",
              "es": "Falda de res Angus",
              "zh-CN": "安格斯肥牛",
              "vi": "Ba chỉ bò Angus",
              "tl": "Angus short plate beef"
            }
          },
          {
            "id": "chicken-breast-slice",
            "name": {
              "en": "Sliced Chicken Breast",
              "es": "Pechuga de pollo en rodajas",
              "zh-CN": "鲜切鸡胸肉片",
              "vi": "Ức gà thái lát",
              "tl": "Hiniwang Dibdib ng Manok"
            },
            "description": {
              "en": "Lean and tender chicken breast fillets ready for hot pot.",
              "es": "Filetes de pechuga de pollo magros y tiernos listos para olla caliente.",
              "zh-CN": "鲜嫩低脂的鸡胸肉切片。",
              "vi": "Phi lê ức gà nạc và mềm thích hợp cho món lẩu.",
              "tl": "Payat at malambot na fillet ng dibdib ng manok na handa na para sa hot pot."
            },
            "price": 8.99,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "Sliced chicken breast",
              "es": "Pechuga de pollo en rodajas",
              "zh-CN": "鲜切鸡胸肉片",
              "vi": "Ức gà thái lát",
              "tl": "Hiniwang dibdib ng manok"
            }
          },
          {
            "id": "spicy-beef",
            "name": {
              "en": "House Marinated Spicy Beef",
              "es": "Carne de res picante marinada de la casa",
              "zh-CN": "秘制香辣牛肉",
              "vi": "Thịt bò ướp cay đặc biệt",
              "tl": "House Marinated Spicy Beef"
            },
            "description": {
              "en": "Tender beef slices coated in a bold chili and Sichuan pepper marinade.",
              "es": "Tiernas rodajas de carne de res cubiertas con un audaz adobo de chile y pimienta de Sichuan.",
              "zh-CN": "裹满辣椒与花椒香料的秘制麻辣牛肉片。",
              "vi": "Thịt bò mềm tẩm ướp sốt ớt và tiêu Tứ Xuyên đậm đà.",
              "tl": "Malambot na hiwa ng baka na may timpla ng sili at Sichuan pepper."
            },
            "price": 11.99,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "Spicy marinated beef",
              "es": "Carne de res picante marinada",
              "zh-CN": "秘制香辣牛肉",
              "vi": "Thịt bò ướp cay",
              "tl": "Spicy marinated beef"
            }
          }
        ]
      },
      {
        "id": "seafood",
        "name": {
          "en": "Seafood",
          "es": "Mariscos",
          "zh-CN": "海鲜类",
          "vi": "Hải sản",
          "tl": "Mga Seafood"
        },
        "items": [
          {
            "id": "shrimp-paste",
            "name": {
              "en": "Handmade Shrimp Paste",
              "es": "Pasta de camarones hecha a mano",
              "zh-CN": "手打鲜虾滑",
              "vi": "Chả tôm thủ công",
              "tl": "Handmade Shrimp Paste"
            },
            "description": {
              "en": "Pure minced shrimp paste whipped to bouncy perfection, served in a bamboo tube.",
              "es": "Pura pasta de camarones picados batida a la perfección elástica, servida en un tubo de bambú.",
              "zh-CN": "纯手工摔打而成的Q弹鲜虾滑，竹筒装盘。",
              "vi": "Chả tôm băm nhuyễn đánh bông dai ngon, phục vụ trong ống tre.",
              "tl": "Purong giniling na hipon na pinalambot at ginawang paste, isiniwalat sa kawayan."
            },
            "price": 9.99,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "Handmade shrimp paste in bamboo",
              "es": "Pasta de camarones hecha a mano en bambú",
              "zh-CN": "手打鲜虾滑",
              "vi": "Chả tôm thủ công ống tre",
              "tl": "Handmade shrimp paste sa kawayan"
            }
          },
          {
            "id": "whole-white-shrimp",
            "name": {
              "en": "Whole White Shrimp",
              "es": "Camarón blanco entero",
              "zh-CN": "鲜白虾",
              "vi": "Tôm thẻ nguyên con",
              "tl": "Buong White Shrimp"
            },
            "description": {
              "en": "Fresh shell-on white shrimp cleaned and ready for the hot pot.",
              "es": "Camarón blanco fresco con cáscara, limpio y listo para la olla caliente.",
              "zh-CN": "新鲜去须洗净的白虾。",
              "vi": "Tôm thẻ tươi nguyên vỏ đã làm sạch sẵn sàng cho nồi lẩu.",
              "tl": "Sariwang puting hipon na may balat pa, nilinis at handa na para sa hot pot."
            },
            "price": 9.99,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "Fresh white shrimp",
              "es": "Camarón blanco fresco",
              "zh-CN": "鲜白虾",
              "vi": "Tôm thẻ tươi",
              "tl": "Sariwang puting hipon"
            }
          },
          {
            "id": "basa-fish-fillet",
            "name": {
              "en": "Basa Fish Fillet",
              "es": "Filete de pescado Basa",
              "zh-CN": "巴沙鱼片",
              "vi": "Phi lê cá Basa",
              "tl": "Basa Fish Fillet"
            },
            "description": {
              "en": "Boneless and skinless soft fish fillets that absorb soup flavors wonderfully.",
              "es": "Filetes de pescado suave sin espinas ni piel que absorben maravillosamente los sabores de la sopa.",
              "zh-CN": "无骨无刺的鲜嫩巴沙鱼片，吸饱汤汁风味。",
              "vi": "Phi lê cá mềm không xương da, thấm đẫm hương vị nước lẩu.",
              "tl": "Walang tinik at balat na malambot na hiwa ng isda na sumisipsip sa lasa ng sabaw."
            },
            "price": 8.99,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "Basa fish fillets",
              "es": "Filetes de pescado Basa",
              "zh-CN": "巴沙鱼片",
              "vi": "Phi lê cá Basa",
              "tl": "Basa fish fillets"
            }
          },
          {
            "id": "squid-slices",
            "name": {
              "en": "Fresh Squid Slices",
              "es": "Rodajas de calamar fresco",
              "zh-CN": "鲜鱿鱼卷",
              "vi": "Mực tươi thái lát",
              "tl": "Sariwang Hiwa ng Pusit"
            },
            "description": {
              "en": "Scored fresh squid pieces that curl up nicely when boiled.",
              "es": "Trozo de calamar fresco con cortes que se enrollan muy bien al hervir.",
              "zh-CN": "改刀切花的鲜鱿鱼卷，烫熟后卷曲爽脆。",
              "vi": "Miếng mực tươi khía hoa cuộn tròn đẹp mắt khi nhúng lẩu.",
              "tl": "Hiniwang sariwang pusit na may mga guhit na lumalagong maganda kapag pinakuluan."
            },
            "price": 9.99,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "Fresh squid slices",
              "es": "Rodajas de calamar fresco",
              "zh-CN": "鲜鱿鱼卷",
              "vi": "Mực tươi",
              "tl": "Sariwang hiwa ng pusit"
            }
          }
        ]
      },
      {
        "id": "vegetables-and-mushrooms",
        "name": {
          "en": "Vegetables & Mushrooms",
          "es": "Verduras y champiñones",
          "zh-CN": "蔬菜菌菇类",
          "vi": "Rau củ và nấm",
          "tl": "Mga Gulay at Mushrooms"
        },
        "items": [
          {
            "id": "assorted-mushroom-basket",
            "name": {
              "en": "Assorted Mushroom Basket",
              "es": "Canasta surtida de champiñones",
              "zh-CN": "菌菇拼盘",
              "vi": "Giỏ nấm tổng hợp",
              "tl": "Assorted Mushroom Basket"
            },
            "description": {
              "en": "A healthy combination of king oyster, enoki, shiitake, and shimeji mushrooms.",
              "es": "Una combinación saludable de champiñones ostra rey, enoki, shiitake y shimeji.",
              "zh-CN": "包含杏鲍菇、金针菇、香菇与蟹味菇的健康菌菇拼盘。",
              "vi": "Sự kết hợp lành mạnh gồm nấm đùi gà, nấm kim châm, nấm đông cô và nấm hải sản.",
              "tl": "Malusog na kombinasyon ng king oyster, enoki, shiitake, at shimeji mushrooms."
            },
            "price": 10.99,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": {
              "en": "Assorted mushroom basket",
              "es": "Canasta surtida de champiñones",
              "zh-CN": "菌菇拼盘",
              "vi": "Giỏ nấm tổng hợp",
              "tl": "Assorted mushroom basket"
            }
          },
          {
            "id": "napa-cabbage",
            "name": {
              "en": "Napa Cabbage",
              "es": "Repollo Napa",
              "zh-CN": "大白菜",
              "vi": "Cải thảo",
              "tl": "Napa Cabbage"
            },
            "description": {
              "en": "Fresh, sweet Chinese cabbage leaves that melt in hot pot broth.",
              "es": "Hojas de repollo chino frescas y dulces que se deshacen en el caldo de la olla caliente.",
              "zh-CN": "清甜多汁的大白菜叶，久煮软烂入味。",
              "vi": "Lá cải thảo tươi ngọt mềm tan trong nước lẩu.",
              "tl": "Sariwa at matamis na dahon ng Chinese cabbage na lumalambot sa sabaw ng hot pot."
            },
            "price": 5.99,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": {
              "en": "Fresh Napa cabbage",
              "es": "Repollo Napa fresco",
              "zh-CN": "大白菜",
              "vi": "Cải thảo tươi",
              "tl": "Sariwang napa cabbage"
            }
          },
          {
            "id": "baby-bok-choy",
            "name": {
              "en": "Baby Bok Choy",
              "es": "Baby Bok Choy",
              "zh-CN": "小白菜",
              "vi": "Cải chip nhỏ",
              "tl": "Baby Bok Choy"
            },
            "description": {
              "en": "Crisp and tender miniature green cabbage heads.",
              "es": "Cabezas de repollo verde miniatura crujientes y tiernas.",
              "zh-CN": "鲜嫩翠绿的小白菜。",
              "vi": "Cải chip non tươi giòn.",
              "tl": "Malutong at malambot na maliliit na berdeng repolyo."
            },
            "price": 6.49,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": {
              "en": "Baby bok choy",
              "es": "Baby Bok Choy",
              "zh-CN": "小白菜",
              "vi": "Cải chip",
              "tl": "Baby bok choy"
            }
          },
          {
            "id": "lotus-root-slices",
            "name": {
              "en": "Lotus Root Slices",
              "es": "Rodajas de raíz de loto",
              "zh-CN": "莲藕片",
              "vi": "Củ sen thái lát",
              "tl": "Hiniwang Lotus Root"
            },
            "description": {
              "en": "Crunchy sliced lotus root providing a wonderful texture.",
              "es": "Raíz de loto en rodajas crujientes que aporta una textura maravillosa.",
              "zh-CN": "爽脆清甜的莲藕片。",
              "vi": "Củ sen cắt lát giòn sần sật tạo kết cấu thú vị.",
              "tl": "Malutong na hiniwang lotus root na nagbibigay ng magandang tekstura."
            },
            "price": 6.99,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": {
              "en": "Lotus root slices",
              "es": "Rodajas de raíz de loto",
              "zh-CN": "莲藕片",
              "vi": "Củ sen thái lát",
              "tl": "Hiniwang lotus root"
            }
          }
        ]
      },
      {
        "id": "tofu-and-sides",
        "name": {
          "en": "Tofu & Sides",
          "es": "Tofu y acompañamientos",
          "zh-CN": "豆制品与小吃",
          "vi": "Đậu hũ và món ăn kèm",
          "tl": "Tofu at Mga Side"
        },
        "items": [
          {
            "id": "fuzhu-bean-curd-skin",
            "name": {
              "en": "Fried Bean Curd Skin (Fuzhu)",
              "es": "Piel de tofu frita (Fuzhu)",
              "zh-CN": "响铃卷 / 炸腐竹",
              "vi": "Váng đậu chiên giòn",
              "tl": "Pinritong Balat ng Tofu (Fuzhu)"
            },
            "description": {
              "en": "Crispy bean curd rolls that soak up soup broth like a sponge in seconds.",
              "es": "Rollitos crujientes de piel de tofu que absorben el caldo de la sopa como una esponja en segundos.",
              "zh-CN": "吸汤神器，3秒即化的炸腐竹卷。",
              "vi": "Váng đậu chiên giòn hút nước lẩu cực nhanh và ngon miệng.",
              "tl": "Malutong na roll ng balat ng tofu na sumisipsip sa sabaw tulad ng espongha sa ilang segundo."
            },
            "price": 6.99,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": {
              "en": "Fried bean curd skin rolls",
              "es": "Rollitos de piel de tofu frita",
              "zh-CN": "响铃卷",
              "vi": "Váng đậu chiên giòn",
              "tl": "Pinritong balat ng tofu rolls"
            }
          },
          {
            "id": "frozen-tofu",
            "name": {
              "en": "Frozen Tofu",
              "es": "Tofu congelado",
              "zh-CN": "冻豆腐",
              "vi": "Đậu hũ đông lạnh",
              "tl": "Frozen Tofu"
            },
            "description": {
              "en": "Porous spongy frozen tofu blocks designed to trap savory broth inside.",
              "es": "Bloques de tofu congelado esponjosos y porosos diseñados para atrapar el sabroso caldo en su interior.",
              "zh-CN": "蜂窝状孔洞的冻豆腐，煮透后爆汁。",
              "vi": "Đậu hũ đông lạnh xốp giúp giữ trọn nước dùng đậm đà bên trong.",
              "tl": "Spongy na bloke ng frozen tofu na dinisenyo upang makuha ang malinamnam na sabaw sa loob."
            },
            "price": 5.99,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": {
              "en": "Frozen tofu cubes",
              "es": "Cubos de tofu congelado",
              "zh-CN": "冻豆腐",
              "vi": "Đậu hũ đông lạnh",
              "tl": "Frozen tofu cubes"
            }
          },
          {
            "id": "instant-ramen",
            "name": {
              "en": "Instant Ramen Noodles",
              "es": "Fideos Ramen instantáneos",
              "zh-CN": "公仔面 / 方便面",
              "vi": "Mì gói ăn liền",
              "tl": "Instant Ramen Noodles"
            },
            "description": {
              "en": "Classic wavy hot pot noodles that cook quickly and taste great.",
              "es": "Fideos clásicos ondulados para olla caliente que se cocinan rápido y saben delicioso.",
              "zh-CN": "火锅绝配的Q弹公仔面。",
              "vi": "Mì gói lẩu xoăn kinh điển nấu nhanh và ngon.",
              "tl": "Klasikong kulot na hot pot noodles na mabilis maluto at masarap."
            },
            "price": 3.99,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": {
              "en": "Instant ramen noodles block",
              "es": "Bloque de fideos ramen instantáneos",
              "zh-CN": "公仔面",
              "vi": "Vắt mì gói",
              "tl": "Instant ramen noodles block"
            }
          },
          {
            "id": "udong-noodles",
            "name": {
              "en": "Udon Noodles",
              "es": "Fideos Udon",
              "zh-CN": "乌冬面",
              "vi": "Mì Udon",
              "tl": "Udon Noodles"
            },
            "description": {
              "en": "Thick, chewy Japanese wheat noodles.",
              "es": "Fideos de trigo japoneses gruesos y masticables.",
              "zh-CN": "粗滑筋道的日式乌冬面。",
              "vi": "Sợi mì lúa mì Nhật Bản dày và dai.",
              "tl": "Makapal, chewy na Japanese wheat noodles."
            },
            "price": 4.99,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": {
              "en": "Udon noodles",
              "es": "Fideos Udon",
              "zh-CN": "乌冬面",
              "vi": "Mì Udon",
              "tl": "Udon noodles"
            }
          }
        ]
      },
      {
        "id": "sauce-bar",
        "name": {
          "en": "Sauce Bar Access",
          "es": "Acceso a la barra de salsas",
          "zh-CN": "自助小料台",
          "vi": "Quầy sốt tự chọn",
          "tl": "Sauce Bar Access"
        },
        "items": [
          {
            "id": "unlimited-sauce-bar",
            "name": {
              "en": "Unlimited DIY Sauce Bar",
              "es": "Barra de salsas DIY ilimitada",
              "zh-CN": "自助酱料台",
              "vi": "Quầy sốt tự làm không giới hạn",
              "tl": "Unlimited DIY Sauce Bar"
            },
            "description": {
              "en": "Access to over 20 condiments including sesame paste, garlic, cilantro, soy sauce, chili oil, and crushed peanuts.",
              "es": "Acceso a más de 20 condimentos que incluyen pasta de sésamo, ajo, cilantro, salsa de soya, aceite de chile y maní triturado.",
              "zh-CN": "包含麻酱、蒜泥、香菜、生抽、辣椒油与碎花生等20余种自助调料。",
              "vi": "Hơn 20 loại gia vị bao gồm sốt mè, tỏi, ngò rí, nước tương, dầu ớt và đậu phộng giã.",
              "tl": "Access sa mahigit 20 condiments kabilang ang sesameng sarsa, bawang, cilantro, toyo, langis ng sili, at dinikdik na mani."
            },
            "price": 3.5,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": {
              "en": "DIY sauce bar station",
              "es": "Estación de barra de salsas DIY",
              "zh-CN": "自助酱料台",
              "vi": "Khu vực quầy sốt tự chọn",
              "tl": "DIY sauce bar station"
            }
          }
        ]
      },
      {
        "id": "beverages",
        "name": {
          "en": "Beverages",
          "es": "Bebidas",
          "zh-CN": "饮品类",
          "vi": "Đồ uống",
          "tl": "Mga Inumin"
        },
        "items": [
          {
            "id": "herbal-tea-drink",
            "name": {
              "en": "Wang Lao Ji Herbal Tea",
              "es": "Té de hierbas Wang Lao Ji",
              "zh-CN": "王老吉凉茶",
              "vi": "Trà thảo mộc Vương Lão Cát",
              "tl": "Wang Lao Ji Herbal Tea"
            },
            "description": {
              "en": "Sweet and cooling herbal tea can, perfect for countering hot pot heat.",
              "es": "Lata de té de hierbas dulce y refrescante, perfecta para contrarrestar el calor de la olla caliente.",
              "zh-CN": "解辣降火必备的王老吉凉茶罐装。",
              "vi": "Lon trà thảo mộc ngọt mát, hoàn hảo để giải nhiệt lẩu cay.",
              "tl": "Matamis at malamig na can ng herbal tea, perpekto para labanan ang init ng hot pot."
            },
            "price": 2.99,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": {
              "en": "Wang Lao Ji herbal tea can",
              "es": "Lata de té de hierbas Wang Lao Ji",
              "zh-CN": "王老吉凉茶",
              "vi": "Lon trà Vương Lão Cát",
              "tl": "Wang Lao Ji herbal tea can"
            }
          },
          {
            "id": "japanese-plum-soda",
            "name": {
              "en": "Japanese Plum Soda (Umeshu Flavored)",
              "es": "Refresco japonés de ciruela",
              "zh-CN": "日式梅子汽水",
              "vi": "Soda mận Nhật Bản",
              "tl": "Japanese Plum Soda"
            },
            "description": {
              "en": "Refreshing carbonated soda with sweet and tangy Japanese plum flavor.",
              "es": "Refresco carbonatado refrescante con un dulce y ácido sabor a ciruela japonesa.",
              "zh-CN": "酸甜清爽的日式青梅味汽水。",
              "vi": "Nước ngọt có ga sảng khoái với hương vị mận Nhật Bản chua ngọt.",
              "tl": "Nakakapreskong carbonated soda na may matamis at maasim na lasa ng Japanese plum."
            },
            "price": 3.49,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": {
              "en": "Japanese plum soda bottle",
              "es": "Botella de refresco japonés de ciruela",
              "zh-CN": "日式梅子汽水",
              "vi": "Chai soda mận Nhật",
              "tl": "Japanese plum soda bottle"
            }
          },
          {
            "id": "iced-soy-milk",
            "name": {
              "en": "Sweet Iced Soy Milk",
              "es": "Leche de soya fría dulce",
              "zh-CN": "冰甜豆浆",
              "vi": "Sữa đậu nành đá ngọt",
              "tl": "Sweet Iced Soy Milk"
            },
            "description": {
              "en": "Traditional refreshing sweetened soy milk served chilled.",
              "es": "Leche de soya endulzada y refrescante tradicional servida fría.",
              "zh-CN": "香浓冰凉的传统甜豆浆。",
              "vi": "Sữa đậu nành ngọt truyền thống phục vụ lạnh.",
              "tl": "Tradisyonal at nakakapreskong pinatamis na gatas ng toyo na isinilbi nang malamig."
            },
            "price": 3.25,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": {
              "en": "Glass of iced soy milk",
              "es": "Vaso de leche de soya fría",
              "zh-CN": "冰豆浆",
              "vi": "Ly sữa đậu nành đá",
              "tl": "Baso ng iced soy milk"
            }
          }
        ]
      }
    ]
  },
  {
    "id": "tiger-den-houston",
    "name": "Tiger Den",
    "city": "Houston",
    "state": "TX",
    "neighborhood": "Chinatown / Bellaire",
    "zip": "77036",
    "address": "9889 Bellaire Blvd #D230, Houston, TX 77036",
    "phone": "(281) 501-3852",
    "openingHours": {
      "mon": {
        "open": "17:30",
        "close": "23:00"
      },
      "tue": {
        "open": "17:30",
        "close": "23:00"
      },
      "wed": {
        "open": "17:30",
        "close": "23:00"
      },
      "thu": {
        "open": "17:30",
        "close": "23:00"
      },
      "fri": {
        "open": "17:30",
        "close": "00:00"
      },
      "sat": {
        "open": "17:30",
        "close": "00:00"
      },
      "sun": {
        "open": "17:30",
        "close": "23:00"
      }
    },
    "lastVerified": "2027-01-01",
    "sourceUrl": "https://www.tigerdenbar.com",
    "isPlaceholder": false,
    "categories": [
      {
        "id": "appetizers",
        "name": {
          "en": "Appetizers",
          "es": "Entradas",
          "zh-CN": "小吃",
          "vi": "Khai vị",
          "tl": "Pampagana"
        },
        "items": [
          {
            "id": "edamame",
            "name": {
              "en": "Edamame",
              "es": "Edamame",
              "zh-CN": "毛豆",
              "vi": "Đậu nành Nhật",
              "tl": "Edamame"
            },
            "description": {
              "en": "Steamed young soybeans sprinkled with sea salt.",
              "es": "Soja tierna al vapor espolvoreada con sal marina.",
              "zh-CN": "蒸青豆，撒上海盐。",
              "vi": "Đậu nành non hấp rắc muối biển.",
              "tl": "Pinasok na murang soybeans na may asin."
            },
            "price": 5,
            "dietaryTags": [
              "vegetarian",
              "vegan"
            ],
            "imageUrl": null,
            "imageAlt": {
              "en": "Steamed edamame",
              "es": "Edamame al vapor",
              "zh-CN": "毛豆",
              "vi": "Đậu nành hấp",
              "tl": "Pinasok na edamame"
            }
          },
          {
            "id": "pork-gyoza",
            "name": {
              "en": "Pork Gyoza",
              "es": "Gyoza de cerdo",
              "zh-CN": "猪肉日式煎饺",
              "vi": "Há cảo chiên thịt heo",
              "tl": "Pork Gyoza"
            },
            "description": {
              "en": "Pan-fried Japanese dumplings stuffed with seasoned minced pork and vegetables.",
              "es": "Empanadas japonesas a la plancha rellenas de cerdo picado sazonado y verduras.",
              "zh-CN": "日式煎饺，内馅为调味猪肉和蔬菜。",
              "vi": "Há cảo chiên áp chảo nhân thịt heo và rau củ.",
              "tl": "Pinritong Japanese dumplings na may giniling na baboy at mga gulay."
            },
            "price": 7.5,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "Pan-fried pork gyoza",
              "es": "Gyoza de cerdo a la plancha",
              "zh-CN": "猪肉日式煎饺",
              "vi": "Há cảo chiên thịt heo",
              "tl": "Pork gyoza"
            }
          },
          {
            "id": "karaage",
            "name": {
              "en": "Chicken Karaage",
              "es": "Pollo Karaage",
              "zh-CN": "日式炸鸡",
              "vi": "Gà rán Karaage",
              "tl": "Chicken Karaage"
            },
            "description": {
              "en": "Japanese style crispy fried chicken bites served with a side of house dipping sauce.",
              "es": "Bocados de pollo frito crujiente al estilo japonés servidos con salsa para untar de la casa.",
              "zh-CN": "日式炸鸡块，配特制酱汁。",
              "vi": "Gà rán giòn kiểu Nhật ăn kèm sốt chấm.",
              "tl": "Japanese-style malutong na pinritong manok na may sawsawan."
            },
            "price": 9,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "Japanese chicken karaage",
              "es": "Pollo Karaage japonés",
              "zh-CN": "日式炸鸡",
              "vi": "Gà rán Karaage",
              "tl": "Chicken karaage"
            }
          },
          {
            "id": "takoyaki",
            "name": {
              "en": "Takoyaki",
              "es": "Takoyaki",
              "zh-CN": "章鱼烧",
              "vi": "Bánh bạch tuộc Takoyaki",
              "tl": "Takoyaki"
            },
            "description": {
              "en": "Ball-shaped Japanese snacks filled with minced octopus, topped with bonito flakes and sauces.",
              "es": "Bocadillos japoneses en forma de bola rellenos de pulpo picado, cubiertos con hojuelas de bonito y salsas.",
              "zh-CN": "章鱼小丸子，上面撒有木鱼花和酱汁。",
              "vi": "Bánh bạch tuộc nướng rắc cá bào và sốt.",
              "tl": "Bilog na Japanese snack na may laman na pugita, may bonito flakes at sarsa."
            },
            "price": 8,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "Takoyaki with bonito flakes",
              "es": "Takoyaki con hojuelas de bonito",
              "zh-CN": "章鱼烧",
              "vi": "Bánh bạch tuộc Takoyaki",
              "tl": "Takoyaki"
            }
          },
          {
            "id": "pork-buns",
            "name": {
              "en": "Pork Belly Buns",
              "es": "Panecillos de panza de cerdo",
              "zh-CN": "刈包",
              "vi": "Bánh Bao thịt heo",
              "tl": "Pork Belly Buns"
            },
            "description": {
              "en": "Steamed buns filled with braised pork belly, pickled mustard greens, cucumber, and crushed peanuts.",
              "es": "Panecillos al vapor rellenos de panza de cerdo estofada, mostaza encurtida, pepino y maní triturado.",
              "zh-CN": "割包，内夹红烧肉、酸菜、黄瓜和碎花生。",
              "vi": "Bánh bao kẹp thịt heo kho, dưa cải muối, dưa leo và đậu phộng nghiền.",
              "tl": "Binisteng buns na may braised pork belly, atsara, pipino, at durog na mani."
            },
            "price": 9.5,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "Steamed pork belly buns",
              "es": "Panecillos de panza de cerdo al vapor",
              "zh-CN": "刈包",
              "vi": "Bánh bao thịt heo",
              "tl": "Pork belly buns"
            }
          }
        ]
      },
      {
        "id": "ramen",
        "name": {
          "en": "Ramen",
          "es": "Ramen",
          "zh-CN": "拉面",
          "vi": "Mì Ramen",
          "tl": "Ramen"
        },
        "items": [
          {
            "id": "tonkotsu-ramen",
            "name": {
              "en": "Tiger Tonkotsu Ramen",
              "es": "Ramen Tonkotsu Tiger",
              "zh-CN": "招牌豚骨拉面",
              "vi": "Mì Ramen Tonkotsu",
              "tl": "Tiger Tonkotsu Ramen"
            },
            "description": {
              "en": "Rich pork bone broth simmered for hours, served with chashu, soft-boiled egg, bamboo shoots, and black garlic oil.",
              "es": "Caldo rico de huesos de cerdo cocinado a fuego lento durante horas, servido con chashu, huevo pasado por agua, brotes de bambú y aceite de ajo negro.",
              "zh-CN": "浓郁猪骨汤底熬煮数小时，配叉烧、溏心蛋、笋干和黑蒜油。",
              "vi": "Nước dùng xương heo đậm đà hầm nhiều giờ, ăn kèm thịt xá xíu, trứng lòng đào, măng và dầu tỏi đen.",
              "tl": "Mayaman at pinakuluang sabaw ng buto ng baboy, may kasamang chashu, itlog, bamboo shoots, at black garlic oil."
            },
            "price": 14.5,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "Tonkotsu ramen bowl",
              "es": "Tazón de ramen tonkotsu",
              "zh-CN": "豚骨拉面",
              "vi": "Tô mì Ramen Tonkotsu",
              "tl": "Tonkotsu ramen"
            }
          },
          {
            "id": "spicy-miso-ramen",
            "name": {
              "en": "Spicy Miso Ramen",
              "es": "Ramen de Miso Picante",
              "zh-CN": "辣味噌拉面",
              "vi": "Mì Ramen Miso Cay",
              "tl": "Spicy Miso Ramen"
            },
            "description": {
              "en": "Pork and chicken broth blended with spicy miso paste, minced pork, corn, chashu, and chili oil.",
              "es": "Caldo de cerdo y pollo mezclado con pasta de miso picante, cerdo picado, maíz, chashu y aceite de chile.",
              "zh-CN": "猪鸡高汤调配辣味噌酱，配猪肉末、玉米、叉烧和辣椒油。",
              "vi": "Nước dùng gà và heo pha sốt miso cay, thịt heo băm, bắp ngọt, xá xíu và dầu ớt.",
              "tl": "Sabaw ng baboy at manok na hinaluan ng maanghang na miso paste, giniling na baboy, mais, chashu, at sili."
            },
            "price": 15,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "Spicy miso ramen",
              "es": "Ramen de miso picante",
              "zh-CN": "辣味噌拉面",
              "vi": "Mì Ramen Miso cay",
              "tl": "Spicy miso ramen"
            }
          },
          {
            "id": "black-garlic-ramen",
            "name": {
              "en": "Black Garlic Tonkotsu Ramen",
              "es": "Ramen Tonkotsu con Ajo Negro",
              "zh-CN": "黑蒜油豚骨拉面",
              "vi": "Mì Ramen Tonkotsu Tỏi Đen",
              "tl": "Black Garlic Tonkotsu Ramen"
            },
            "description": {
              "en": "Classic tonkotsu broth elevated with aromatic homemade roasted black garlic oil.",
              "es": "Caldo tonkotsu clásico realzado con aceite de ajo negro tostado casero.",
              "zh-CN": "经典豚骨高汤配秘制黑蒜油。",
              "vi": "Nước dùng tonkotsu kinh điển kết hợp dầu tỏi đen rang thơm lừng.",
              "tl": "Klasikong tonkotsu broth na may kasamang homemade roasted black garlic oil."
            },
            "price": 15.5,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "Black garlic tonkotsu ramen",
              "es": "Ramen tonkotsu de ajo negro",
              "zh-CN": "黑蒜油豚骨拉面",
              "vi": "Mì Ramen Tonkotsu tỏi đen",
              "tl": "Black garlic tonkotsu ramen"
            }
          },
          {
            "id": "shoyu-ramen",
            "name": {
              "en": "Tokyo Shoyu Ramen",
              "es": "Ramen Shoyu de Tokio",
              "zh-CN": "东京酱油拉面",
              "vi": "Mì Ramen Shoyu Tokyo",
              "tl": "Tokyo Shoyu Ramen"
            },
            "description": {
              "en": "Clear chicken and dashi broth flavored with soy sauce, served with chashu, menma, and nori.",
              "es": "Caldo claro de pollo y dashi sazonado con salsa de soja, servido con chashu, menma y nori.",
              "zh-CN": "清鸡汤与日式高汤加入酱油调味，配叉烧、笋干和海苔。",
              "vi": "Nước dùng gà và dashi trong vị nước tương, ăn kèm xá xíu, măng và rong biển.",
              "tl": "Malinaw na sabaw ng manok at dashi na may toyo, may kasamang chashu, menma, at nori."
            },
            "price": 14,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "Tokyo shoyu ramen",
              "es": "Ramen shoyu de Tokio",
              "zh-CN": "东京酱油拉面",
              "vi": "Mì Ramen Shoyu",
              "tl": "Tokyo shoyu ramen"
            }
          }
        ]
      },
      {
        "id": "rice-bowls",
        "name": {
          "en": "Rice Bowls & Plates",
          "es": "Platos de Arroz",
          "zh-CN": "盖饭类",
          "vi": "Cơm tô",
          "tl": "Mga Rice Bowl"
        },
        "items": [
          {
            "id": "chashu-don",
            "name": {
              "en": "Chashu Don",
              "es": "Chashu Don",
              "zh-CN": "叉烧饭",
              "vi": "Cơm xá xíu",
              "tl": "Chashu Don"
            },
            "description": {
              "en": "Diced braised pork belly chashu over steamed rice, drizzled with sweet tare sauce and green onions.",
              "es": "Panza de cerdo estofada chashu en cubitos sobre arroz al vapor, rociada con salsa tare dulce y cebollino.",
              "zh-CN": "米饭上铺满秘制叉烧丁，淋上甜酱油和葱花。",
              "vi": "Cơm trắng phủ thịt xá xíu cắt hạt lựu, rưới sốt tare ngọt và hành lá.",
              "tl": "Hiniwang braised pork belly sa ibabaw ng kanin na may sweet tare sauce at sibuyas."
            },
            "price": 11,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "Chashu rice bowl",
              "es": "Tazón de arroz con chashu",
              "zh-CN": "叉烧饭",
              "vi": "Cơm xá xíu",
              "tl": "Chashu don"
            }
          },
          {
            "id": "chicken-katsu-curry",
            "name": {
              "en": "Chicken Katsu Curry",
              "es": "Curry con Pollo Katsu",
              "zh-CN": "日式咖喱鸡排饭",
              "vi": "Cơm cà ri gà rán katsu",
              "tl": "Chicken Katsu Curry"
            },
            "description": {
              "en": "Crispy breaded chicken cutlet served with savory Japanese curry sauce and steamed white rice.",
              "es": "Milanesa de pollo empanizada crujiente servida con salsa de curry japonesa y arroz blanco al vapor.",
              "zh-CN": "香酥鸡排配日式浓郁咖喱酱和白米饭。",
              "vi": "Gà cốt lết chiên giòn ăn kèm sốt cà ri Nhật Bản và cơm trắng.",
              "tl": "Malutong na breaded chicken cutlet na may Japanese curry sauce at kanin."
            },
            "price": 13.5,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "Chicken katsu curry plate",
              "es": "Plato de curry con pollo katsu",
              "zh-CN": "日式咖喱鸡排饭",
              "vi": "Cơm cà ri gà katsu",
              "tl": "Chicken katsu curry"
            }
          }
        ]
      },
      {
        "id": "sides",
        "name": {
          "en": "Sides & Extras",
          "es": "Acompañamientos",
          "zh-CN": "配菜",
          "vi": "Món phụ",
          "tl": "Mga Extra"
        },
        "items": [
          {
            "id": "steamed-rice",
            "name": {
              "en": "Steamed White Rice",
              "es": "Arroz blanco al vapor",
              "zh-CN": "白米饭",
              "vi": "Cơm trắng",
              "tl": "Kanin"
            },
            "description": {
              "en": "Bowl of fluffy steamed white rice.",
              "es": "Tazón de arroz blanco esponjoso al vapor.",
              "zh-CN": "一碗松软白米饭。",
              "vi": "Một chén cơm trắng dẻo.",
              "tl": "Isang mangkok ng kanin."
            },
            "price": 2.5,
            "dietaryTags": [
              "vegetarian",
              "vegan"
            ],
            "imageUrl": null,
            "imageAlt": {
              "en": "Steamed white rice bowl",
              "es": "Tazón de arroz blanco al vapor",
              "zh-CN": "白米饭",
              "vi": "Chén cơm trắng",
              "tl": "Kanin"
            }
          },
          {
            "id": "extra-egg",
            "name": {
              "en": "Ajitsuke Tamago (Seasoned Egg)",
              "es": "Huevo sazonado",
              "zh-CN": "溏心蛋",
              "vi": "Trứng lòng đào",
              "tl": "Seasoned Egg"
            },
            "description": {
              "en": "Soft-boiled egg marinated in sweet soy sauce.",
              "es": "Huevo pasado por agua marinado en salsa de soja dulce.",
              "zh-CN": "日式酱油溏心蛋。",
              "vi": "Trứng lòng đào ngâm tương.",
              "tl": "Itlog na niluto sa soy sauce."
            },
            "price": 2,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "Seasoned ramen egg",
              "es": "Huevo sazonado para ramen",
              "zh-CN": "溏心蛋",
              "vi": "Trứng lòng đào",
              "tl": "Seasoned egg"
            }
          },
          {
            "id": "extra-chashu",
            "name": {
              "en": "Extra Chashu (2 pcs)",
              "es": "Chashu Extra (2 pzas)",
              "zh-CN": "加叉烧 (2片)",
              "vi": "Thêm xá xíu (2 miếng)",
              "tl": "Extra Chashu (2 pcs)"
            },
            "description": {
              "en": "Two extra slices of tender braised pork belly.",
              "es": "Dos rebanadas adicionales de panza de cerdo estofada tierna.",
              "zh-CN": "两片秘制叉烧。",
              "vi": "Thêm 2 miếng thịt xá xíu mềm.",
              "tl": "Dalawang hiwa ng braised pork belly."
            },
            "price": 3.5,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "Extra chashu slices",
              "es": "Rebanadas extra de chashu",
              "zh-CN": "加叉烧",
              "vi": "Thêm xá xíu",
              "tl": "Extra chashu"
            }
          }
        ]
      },
      {
        "id": "drinks",
        "name": {
          "en": "Beverages",
          "es": "Bebidas",
          "zh-CN": "饮品",
          "vi": "Đồ uống",
          "tl": "Inumin"
        },
        "items": [
          {
            "id": "japanese-soda",
            "name": {
              "en": "Ramune (Japanese Soda)",
              "es": "Ramune (Soda Japonesa)",
              "zh-CN": "弹珠汽水",
              "vi": "Nước ngọt Nhật Bản Ramune",
              "tl": "Ramune Japanese Soda"
            },
            "description": {
              "en": "Traditional Japanese carbonated soft drink with a marble seal (original flavor).",
              "es": "Bebida gaseosa japonesa tradicional con sello de canica (sabor original).",
              "zh-CN": "传统日式弹珠汽水（原味）。",
              "vi": "Nước ngọt có gas truyền thống Nhật Bản vị nguyên bản.",
              "tl": "Tradisyonal na Japanese soda na may marble seal."
            },
            "price": 3.5,
            "dietaryTags": [
              "vegetarian",
              "vegan"
            ],
            "imageUrl": null,
            "imageAlt": {
              "en": "Ramune Japanese soda",
              "es": "Soda japonesa Ramune",
              "zh-CN": "弹珠汽水",
              "vi": "Nước ngọt Ramune",
              "tl": "Ramune soda"
            }
          },
          {
            "id": "green-tea",
            "name": {
              "en": "Hot Green Tea",
              "es": "Té Verde Caliente",
              "zh-CN": "热绿茶",
              "vi": "Trà xanh nóng",
              "tl": "Hot Green Tea"
            },
            "description": {
              "en": "Freshly brewed fragrant Japanese green tea (free refill).",
              "es": "Té verde japonés aromático recién preparado (recarga gratis).",
              "zh-CN": "现煮日式香浓绿茶（可续杯）。",
              "vi": "Trà xanh Nhật Bản thơm ngon pha mới (miễn phí châm thêm).",
              "tl": "Sariwang gawang Japanese green tea."
            },
            "price": 2,
            "dietaryTags": [
              "vegetarian",
              "vegan"
            ],
            "imageUrl": null,
            "imageAlt": {
              "en": "Hot green tea cup",
              "es": "Taza de té verde caliente",
              "zh-CN": "热绿茶",
              "vi": "Ly trà xanh nóng",
              "tl": "Hot green tea"
            }
          },
          {
            "id": "iced-tea",
            "name": {
              "en": "Japanese Iced Green Tea",
              "es": "Té Verde Helado Japonés",
              "zh-CN": "日式冰绿茶",
              "vi": "Trà xanh đá Nhật Bản",
              "tl": "Iced Green Tea"
            },
            "description": {
              "en": "Refreshing unsweetened chilled Japanese green tea.",
              "es": "Té verde japonés frío y refrescante sin azúcar.",
              "zh-CN": "清爽无糖日式冰绿茶。",
              "vi": "Trà xanh Nhật Bản lạnh sảng khoái không đường.",
              "tl": "Malamig na unsweetened Japanese green tea."
            },
            "price": 3,
            "dietaryTags": [
              "vegetarian",
              "vegan"
            ],
            "imageUrl": null,
            "imageAlt": {
              "en": "Iced green tea glass",
              "es": "Vaso de té verde helado",
              "zh-CN": "日式冰绿茶",
              "vi": "Ly trà xanh đá",
              "tl": "Iced green tea"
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
            "id": "matcha-ice-cream",
            "name": {
              "en": "Matcha Green Tea Ice Cream",
              "es": "Helado de Té Verde Matcha",
              "zh-CN": "抹茶冰淇淋",
              "vi": "Kem trà xanh Matcha",
              "tl": "Matcha Ice Cream"
            },
            "description": {
              "en": "Rich and creamy Japanese green tea ice cream.",
              "es": "Helado de té verde japonés rico y cremoso.",
              "zh-CN": "浓郁香滑的抹茶冰淇淋。",
              "vi": "Kem trà xanh Nhật Bản đậm đà béo ngậy.",
              "tl": "Mayaman at creamy na Japanese green tea ice cream."
            },
            "price": 4.5,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": {
              "en": "Matcha green tea ice cream scoop",
              "es": "Bola de helado de té verde matcha",
              "zh-CN": "抹茶冰淇淋",
              "vi": "Kem matcha",
              "tl": "Matcha ice cream"
            }
          }
        ]
      }
    ]
  },
  {
    "id": "ocean-palace-restaurant-houston",
    "name": "Ocean Palace Restaurant",
    "city": "Houston",
    "state": "TX",
    "neighborhood": "Chinatown / Bellaire",
    "zip": "77072",
    "address": "11215 Bellaire Blvd, Houston, TX 77072",
    "phone": "(281) 988-8898",
    "openingHours": {
      "mon": {
        "open": "10:00",
        "close": "21:30"
      },
      "tue": {
        "open": "10:00",
        "close": "21:30"
      },
      "wed": {
        "open": "10:00",
        "close": "21:30"
      },
      "thu": {
        "open": "10:00",
        "close": "21:30"
      },
      "fri": {
        "open": "10:00",
        "close": "22:00"
      },
      "sat": {
        "open": "10:00",
        "close": "22:00"
      },
      "sun": {
        "open": "10:00",
        "close": "21:30"
      }
    },
    "lastVerified": "2027-01-01T13:26:52.972Z",
    "sourceUrl": "https://www.oceanpalacehouston.com",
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
            "id": "barbecue-pork",
            "name": {
              "en": "Barbecue Pork",
              "es": "Cerdo a la barbacoa",
              "zh-CN": "蜜汁叉烧",
              "vi": "Thịt xá xíu",
              "tl": "Barbecue Pork"
            },
            "description": {
              "en": "Traditional Cantonese style honey-glazed roasted barbecue pork.",
              "es": "Cerdo asado a la barbacoa glaseado con miel al estilo cantonés tradicional.",
              "zh-CN": "传统广式蜜汁叉烧。",
              "vi": "Thịt heo quay mật ong kiểu Quảng Đông truyền thống.",
              "tl": "Tradisyonal na Cantonese-style honey-glazed roasted barbecue pork."
            },
            "price": 14.95,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "Barbecue pork slices",
              "es": "Rebanadas de cerdo a la barbacoa",
              "zh-CN": "蜜汁叉烧",
              "vi": "Thịt xá xíu",
              "tl": "Barbecue pork slices"
            }
          },
          {
            "id": "roast-duck",
            "name": {
              "en": "Roast Duck (Half)",
              "es": "Pato asado (Mitad)",
              "zh-CN": "烧鸭 (半只)",
              "vi": "Vịt quay (Nửa con)",
              "tl": "Roast Duck (Kalahati)"
            },
            "description": {
              "en": "Crispy skin roast duck seasoned with traditional Chinese spices.",
              "es": "Pato asado de piel crujiente sazonado con especias chinas tradicionales.",
              "zh-CN": "皮脆肉嫩的传统烧鸭。",
              "vi": "Vịt quay da giòn tẩm gia vị Trung Hoa truyền thống.",
              "tl": "Malutong ang balat na roast duck na may tradisyonal na pampalasang Tsino."
            },
            "price": 18.95,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "Roast duck",
              "es": "Pato asado",
              "zh-CN": "烧鸭",
              "vi": "Vịt quay",
              "tl": "Roast duck"
            }
          },
          {
            "id": "crispy-fried-squid",
            "name": {
              "en": "Crispy Fried Squid with Spicy Salt",
              "es": "Calamar frito crujiente con sal picante",
              "zh-CN": "椒盐鲜鱿",
              "vi": "Mực chiên giòn muối ớt",
              "tl": "Crispy Fried Squid na may Maanghang na Asin"
            },
            "description": {
              "en": "Tender squid fried with a crispy batter, tossed with jalapeños, garlic, and spicy salt.",
              "es": "Calamar tierno frito con un rebozado crujiente, mezclado con jalapeños, ajo y sal picante.",
              "zh-CN": "香酥鲜鱿，配辣椒、大蒜和椒盐。",
              "vi": "Mực tươi chiên giòn tẩm ớt, tỏi và muối tiêu.",
              "tl": "Malambot na pusit na pinirito sa malutong na batter, hinaluan ng jalapeños, bawang, at maanghang na asin."
            },
            "price": 16.95,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "Crispy fried squid",
              "es": "Calamar frito crujiente",
              "zh-CN": "椒盐鲜鱿",
              "vi": "Mực chiên giòn",
              "tl": "Crispy fried squid"
            }
          },
          {
            "id": "potstickers",
            "name": {
              "en": "Pan-Fried Pork Dumplings (Potstickers)",
              "es": "Dumplings de cerdo fritos a la sartén",
              "zh-CN": "锅贴",
              "vi": "Bánh xếp chiên áp chảo",
              "tl": "Pan-Fried Pork Dumplings"
            },
            "description": {
              "en": "Pan-fried dumplings stuffed with seasoned pork and vegetables.",
              "es": "Dumplings fritos a la sartén rellenos de cerdo sazonado y verduras.",
              "zh-CN": "煎至金黄的猪肉白菜锅贴。",
              "vi": "Bánh xếp chiên áp chảo nhân thịt heo và rau củ.",
              "tl": "Dumplings na pinirito sa kawali na pinalamanan ng may timplang baboy at mga gulay."
            },
            "price": 8.95,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "Pan-fried pork dumplings",
              "es": "Dumplings de cerdo fritos a la sartén",
              "zh-CN": "锅贴",
              "vi": "Bánh xếp chiên áp chảo",
              "tl": "Pan-fried pork dumplings"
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
          "vi": "Súp",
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
              "en": "Classic soup with bamboo shoots, wood ear mushrooms, tofu, egg drop, and spicy vinegar broth.",
              "es": "Sopa clásica con brotes de bambú, champiñones oreja de madera, tofu, huevo batido y caldo de vinagre picante.",
              "zh-CN": "经典酸辣汤，配竹笋、木耳、豆腐和蛋花。",
              "vi": "Súp truyền thống với măng, nấm mèo, đậu hũ, trứng và nước dùng giấm ớt.",
              "tl": "Klasikong sabaw na may bamboo shoots, wood ear mushrooms, tofu, itlog, at maanghang na suka."
            },
            "price": 12.95,
            "dietaryTags": [],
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
            "id": "wonton-soup",
            "name": {
              "en": "Wonton Soup",
              "es": "Sopa de wonton",
              "zh-CN": "云吞汤",
              "vi": "Súp hoành thánh",
              "tl": "Wonton Soup"
            },
            "description": {
              "en": "Pork and shrimp wontons served in a clear savory chicken broth with green onions.",
              "es": "Wontons de cerdo y camarones servidos en un caldo de pollo claro y sabroso con cebollino.",
              "zh-CN": "鲜虾猪肉云吞清汤。",
              "vi": "Hoành thánh tôm thịt trong nước dùng gà thanh ngọt với hành lá.",
              "tl": "Wontons ng baboy at hipon sa malinaw na sabaw ng manok na may berdeng sibuyas."
            },
            "price": 12.95,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "Wonton soup",
              "es": "Sopa de wonton",
              "zh-CN": "云吞汤",
              "vi": "Súp hoành thánh",
              "tl": "Wonton soup"
            }
          },
          {
            "id": "seafood-tofu-soup",
            "name": {
              "en": "Seafood Tofu Soup",
              "es": "Sopa de mariscos con tofu",
              "zh-CN": "海鲜豆腐汤",
              "vi": "Súp hải sản đậu hũ",
              "tl": "Seafood Tofu Soup"
            },
            "description": {
              "en": "Rich broth loaded with shrimp, squid, scallops, soft tofu, and vegetables.",
              "es": "Caldo rico cargado de camarones, calamares, vieiras, tofu blando y verduras.",
              "zh-CN": "鲜虾、鱿鱼、干贝、嫩豆腐煮制的海鲜汤。",
              "vi": "Nước dùng đậm đà với tôm, mực, sò điệp, đậu hũ non và rau củ.",
              "tl": "Masaganang sabaw na may hipon, pusit, scallops, malambot na tofu, at mga gulay."
            },
            "price": 15.95,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "Seafood tofu soup",
              "es": "Sopa de mariscos con tofu",
              "zh-CN": "海鲜豆腐汤",
              "vi": "Súp hải sản đậu hũ",
              "tl": "Seafood tofu soup"
            }
          }
        ]
      },
      {
        "id": "live-seafood",
        "name": {
          "en": "Live Seafood Specials",
          "es": "Especialidades de mariscos vivos",
          "zh-CN": "生猛海鲜",
          "vi": "Hải sản sống đặc biệt",
          "tl": "Mga Sariwang Seafood"
        },
        "items": [
          {
            "id": "ginger-scallion-lobster",
            "name": {
              "en": "Live Lobster with Ginger and Scallion",
              "es": "Langosta viva con jengibre y cebollino",
              "zh-CN": "姜葱生龙虾",
              "vi": "Tôm hùm xào gừng hành",
              "tl": "Live Lobster na may Luya at Sibuyas"
            },
            "description": {
              "en": "Fresh live lobster wok-fried with aromatic fresh ginger, scallions, and savory garlic sauce.",
              "es": "Langosta viva fresca salteada al wok con jengibre fresco aromático, cebollinos y sabrosa salsa de ajo.",
              "zh-CN": "生猛龙虾大火快炒，配鲜姜、葱花和浓郁酱汁。",
              "vi": "Tôm hùm sống xào với gừng tươi thơm, hành lá và sốt tỏi đậm đà.",
              "tl": "Sariwang live lobster na iginisa sa luya, sibuyas, at masasarap na pampalasa."
            },
            "price": 45,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "Ginger scallion lobster",
              "es": "Langosta con jengibre y cebollino",
              "zh-CN": "姜葱龙虾",
              "vi": "Tôm hùm gừng hành",
              "tl": "Ginger scallion lobster"
            }
          },
          {
            "id": "salt-pepper-dungeness-crab",
            "name": {
              "en": "Dungeness Crab with Spicy Salt",
              "es": "Cangrejo Dungeness con sal picante",
              "zh-CN": "椒盐温哥华蟹",
              "vi": "Cua biển rang muối",
              "tl": "Dungeness Crab na may Maanghang na Asin"
            },
            "description": {
              "en": "Fresh Dungeness crab deep-fried and wok-tossed with chili peppers, garlic, and seasoned salt.",
              "es": "Cangrejo Dungeness fresco frito y salteado al wok con chiles, ajo y sal sazonada.",
              "zh-CN": "鲜美温哥华蟹油炸后与辣椒、大蒜及椒盐翻炒。",
              "vi": "Cua tươi chiên giòn xào với ớt, tỏi và muối tiêu.",
              "tl": "Sariwang Dungeness crab na pinirito at iginisa sa sili, bawang, at timplang asin."
            },
            "price": 48,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "Salt and pepper crab",
              "es": "Cangrejo con sal y pimienta",
              "zh-CN": "椒盐蟹",
              "vi": "Cua rang muối tiêu",
              "tl": "Salt and pepper crab"
            }
          },
          {
            "id": "steamed-whole-fish",
            "name": {
              "en": "Steamed Whole Fish with Soy Sauce",
              "es": "Pescado entero al vapor con salsa de soya",
              "zh-CN": "清蒸游水全鱼",
              "vi": "Cá sống hấp xì dầu",
              "tl": "Steamed Whole Fish na may Soy Sauce"
            },
            "description": {
              "en": "Fresh live fish steamed to perfection, topped with fresh cilantro, shredded scallions, and hot seasoned soy sauce.",
              "es": "Pescado vivo fresco cocinado al vapor a la perfección, cubierto con cilantro fresco, cebollinos cortados y salsa de soya caliente.",
              "zh-CN": "生猛游水全鱼清蒸，淋上特制蒸鱼豉油及热油葱丝。",
              "vi": "Cá sống hấp hoàn hảo, rắc ngò tươi, hành lá thái sợi và rưới xì dầu nóng.",
              "tl": "Sariwang isda na pumanhik sa singaw, nilagyan ng cilantro, sibuyas, at mainit na soy sauce."
            },
            "price": 38,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "Steamed whole fish",
              "es": "Pescado entero al vapor",
              "zh-CN": "清蒸全鱼",
              "vi": "Cá hấp nguyên con",
              "tl": "Steamed whole fish"
            }
          }
        ]
      },
      {
        "id": "poultry-and-beef",
        "name": {
          "en": "Poultry & Beef",
          "es": "Aves y Carne de Res",
          "zh-CN": "家禽及牛肉类",
          "vi": "Thịt gà và thịt bò",
          "tl": "Manok at Baka"
        },
        "items": [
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
              "en": "Diced chicken wok-fried with peanuts, chili peppers, zucchini, and carrots in a savory spicy sauce.",
              "es": "Pollo en trocitos salteado al wok con cacahuates, chiles, calabacita y zanahorias en una salsa picante.",
              "zh-CN": "鸡丁与花生、辣椒、西葫芦大火快炒，香辣惹味。",
              "vi": "Gà cắt hạt lựu xào với đậu phộng, ớt khô, bí ngòi và cà rốt trong sốt cay đậm đà.",
              "tl": "Manok na iginisa sa mani, sili, zucchini, at carrots sa maanghang na sarsa."
            },
            "price": 16.95,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "Kung pao chicken",
              "es": "Pollo Kung Pao",
              "zh-CN": "宫保鸡丁",
              "vi": "Gà Kung Pao",
              "tl": "Kung pao chicken"
            }
          },
          {
            "id": "general-tsos-chicken",
            "name": {
              "en": "General Tso's Chicken",
              "es": "Pollo del General Tso",
              "zh-CN": "左宗鸡",
              "vi": "Gà sốt General Tso",
              "tl": "General Tso's Chicken"
            },
            "description": {
              "en": "Crispy battered chicken chunks tossed in a sweet, tangy, and slightly spicy brown sauce.",
              "es": "Trocitos de pollo rebozados y crujientes en una salsa marrón agridulce y ligeramente picante.",
              "zh-CN": "外脆内嫩的甜辣酥炸鸡块。",
              "vi": "Gà chiên giòn áo sốt nâu chua ngọt và hơi cay.",
              "tl": "Malutong na manok na hinaluan ng matamis at medyo maanghang na sarsa."
            },
            "price": 16.95,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "General Tso's chicken",
              "es": "Pollo del General Tso",
              "zh-CN": "左宗鸡",
              "vi": "Gà General Tso",
              "tl": "General Tso's chicken"
            }
          },
          {
            "id": "beef-with-broccoli",
            "name": {
              "en": "Beef with Broccoli",
              "es": "Carne de res con brócoli",
              "zh-CN": "西兰花牛肉",
              "vi": "Bò xào bông cải xanh",
              "tl": "Beef with Broccoli"
            },
            "description": {
              "en": "Tender beef slices stir-fried with fresh crisp broccoli florets in a rich brown garlic sauce.",
              "es": "Rebanadas de carne de res tierna salteadas con floretes de brócoli fresco y crujiente en una rica salsa de ajo.",
              "zh-CN": "鲜嫩牛肉与爽脆西兰花大火爆炒。",
              "vi": "Thịt bò mềm xào với bông cải xanh tươi giòn trong sốt tỏi đậm đà.",
              "tl": "Malambot na hiwa ng baka na iginisa sa sariwang brokuli sa masarap na sarsa ng bawang."
            },
            "price": 17.95,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "Beef with broccoli",
              "es": "Carne de res con brócoli",
              "zh-CN": "西兰花牛肉",
              "vi": "Bò xào bông cải",
              "tl": "Beef with broccoli"
            }
          },
          {
            "id": "mongolian-beef",
            "name": {
              "en": "Mongolian Beef",
              "es": "Carne de res estilo mongol",
              "zh-CN": "蒙古牛肉",
              "vi": "Bò xào kiểu Mông Cổ",
              "tl": "Mongolian Beef"
            },
            "description": {
              "en": "Tender sliced beef wok-tossed with scallions and onions in a sweet, savory soy-based glaze.",
              "es": "Carne de res tierna en rebanadas salteada al wok con cebollinos y cebollas en un glaseado dulce y sabroso a base de soya.",
              "zh-CN": "葱爆蒙古牛肉，酱香浓郁。",
              "vi": "Thịt bò thái lát xào với hành lá và hành tây trong sốt xì dầu ngọt đậm.",
              "tl": "Malambot na hiwa ng baka na iginisa sa sibuyas sa matamis at masarap na soy glaze."
            },
            "price": 18.95,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "Mongolian beef",
              "es": "Carne de res estilo mongol",
              "zh-CN": "蒙古牛肉",
              "vi": "Bò Mông Cổ",
              "tl": "Mongolian beef"
            }
          }
        ]
      },
      {
        "id": "pork-and-seafood-entrees",
        "name": {
          "en": "Pork and Seafood Entrees",
          "es": "Platos principales de cerdo y mariscos",
          "zh-CN": "猪肉及海鲜主菜",
          "vi": "Món heo và hải sản chính",
          "tl": "Pork at Seafood Entrees"
        },
        "items": [
          {
            "id": "sweet-and-sour-pork",
            "name": {
              "en": "Sweet and Sour Pork",
              "es": "Cerdo agridulce",
              "zh-CN": "咕噜肉",
              "vi": "Thịt heo xào chua ngọt",
              "tl": "Sweet and Sour Pork"
            },
            "description": {
              "en": "Crispy pork chunks tossed with bell peppers, onions, pineapple chunks in a classic sweet and sour sauce.",
              "es": "Trocitos de cerdo crujientes mezclados con pimientos, cebollas y trozos de piña en una salsa agridulce clásica.",
              "zh-CN": "传统广式甜酸咕噜肉，配彩椒、洋葱和菠萝。",
              "vi": "Thịt heo chiên giòn xào với ớt chuông, hành tây, thơm trong sốt chua ngọt kinh điển.",
              "tl": "Malutong na baboy na hinaluan ng bell peppers, sibuyas, pinya sa klasikong sweet and sour sauce."
            },
            "price": 16.95,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "Sweet and sour pork",
              "es": "Cerdo agridulce",
              "zh-CN": "咕噜肉",
              "vi": "Thịt heo chua ngọt",
              "tl": "Sweet and sour pork"
            }
          },
          {
            "id": "salt-pepper-pork-chop",
            "name": {
              "en": "Pork Chop with Spicy Salt",
              "es": "Chuleta de cerdo con sal picante",
              "zh-CN": "椒盐排骨",
              "vi": "Sườn cốt lết rang muối",
              "tl": "Pork Chop na may Maanghang na Asin"
            },
            "description": {
              "en": "Bone-in pork chop pieces deep-fried and wok-tossed with chopped garlic, hot peppers, and spicy salt.",
              "es": "Trocitos de chuleta de cerdo con hueso fritos y salteados al wok con ajo picado, chiles picantes y sal picante.",
              "zh-CN": "香酥椒盐排骨块，蒜香浓郁。",
              "vi": "Sườn heo cắt miếng chiên giòn xào tỏi ớt và muối tiêu.",
              "tl": "Hiwa ng pork chop na pinirito at iginisa sa tinadtad na bawang, sili, at maanghang na asin."
            },
            "price": 17.95,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "Salt and pepper pork chop",
              "es": "Chuleta de cerdo con sal y pimienta",
              "zh-CN": "椒盐排骨",
              "vi": "Sườn rang muối tiêu",
              "tl": "Salt and pepper pork chop"
            }
          },
          {
            "id": "shrimp-with-lobster-sauce",
            "name": {
              "en": "Shrimp with Lobster Sauce",
              "es": "Camarones en salsa de langosta",
              "zh-CN": "虾龙糊",
              "vi": "Tôm sốt gạch cua",
              "tl": "Shrimp with Lobster Sauce"
            },
            "description": {
              "en": "Juicy shrimp simmered in a savory egg-drop and minced pork garlic broth (lobster sauce).",
              "es": "Camarones jugosos cocinados a fuego lento en un sabroso caldo de huevo batido, cerdo picado y ajo (salsa de langosta).",
              "zh-CN": "鲜虾与肉末、鸡蛋煮制的浓郁龙虾汁。",
              "vi": "Tôm tươi nấu trong nước sốt trứng và thịt heo băm đậm đà.",
              "tl": "Makatas na hipon na niluto sa masarap na sabaw ng itlog, giniling na baboy, at bawang."
            },
            "price": 18.95,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "Shrimp with lobster sauce",
              "es": "Camarones en salsa de langosta",
              "zh-CN": "虾龙糊",
              "vi": "Tôm sốt tôm hùm",
              "tl": "Shrimp with lobster sauce"
            }
          }
        ]
      },
      {
        "id": "vegetables-and-tofu",
        "name": {
          "en": "Vegetables and Tofu",
          "es": "Verduras y Tofu",
          "zh-CN": "蔬菜及豆腐类",
          "vi": "Rau củ và đậu hũ",
          "tl": "Mga Gulay at Tofu"
        },
        "items": [
          {
            "id": "mapo-tofu",
            "name": {
              "en": "Mapo Tofu (with Pork)",
              "es": "Mapo Tofu (con cerdo)",
              "zh-CN": "麻婆豆腐",
              "vi": "Đậu hũ Mapo",
              "tl": "Mapo Tofu"
            },
            "description": {
              "en": "Soft tofu cubes and minced pork cooked in a spicy, numbing chili and Sichuan peppercorn sauce.",
              "es": "Cubos de tofu blando y cerdo picado cocinados en una salsa picante y adormecedora de chile y pimienta de Sichuan.",
              "zh-CN": "经典麻婆豆腐，香辣软滑。",
              "vi": "Đậu hũ non và thịt heo băm nấu trong sốt ớt tiêu Tứ Xuyên cay tê.",
              "tl": "Malambot na tofu at giniling na baboy sa maanghang na sarsa ng Sichuan."
            },
            "price": 14.95,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "Mapo tofu",
              "es": "Mapo tofu",
              "zh-CN": "麻婆豆腐",
              "vi": "Đậu hũ Mapo",
              "tl": "Mapo tofu"
            }
          },
          {
            "id": "chinese-broccoli-garlic",
            "name": {
              "en": "Chinese Broccoli with Garlic Sauce",
              "es": "Brócoli chino con salsa de ajo",
              "zh-CN": "蒜蓉芥兰",
              "vi": "Cải làn xào tỏi",
              "tl": "Chinese Broccoli na may Sarsa ng Bawang"
            },
            "description": {
              "en": "Fresh crisp Chinese broccoli (Gai Lan) wok-fried with aromatic minced garlic.",
              "es": "Brócoli chino fresco y crujiente (Gai Lan) salteado al wok con ajo picado aromático.",
              "zh-CN": "爽脆芥兰大火快炒，蒜香浓郁。",
              "vi": "Cải làn tươi giòn xào với tỏi băm thơm lừng.",
              "tl": "Sariwang Chinese broccoli (Gai Lan) na iginisa sa tinadtad na bawang."
            },
            "price": 15.95,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": {
              "en": "Chinese broccoli with garlic",
              "es": "Brócoli chino con ajo",
              "zh-CN": "蒜蓉芥兰",
              "vi": "Cải làn xào tỏi",
              "tl": "Chinese broccoli with garlic"
            }
          },
          {
            "id": "sautéed-string-beans",
            "name": {
              "en": "Sautéed String Beans with Garlic",
              "es": "Judías verdes salteadas con ajo",
              "zh-CN": "蒜蓉四季豆",
              "vi": "Đậu cô ve xào tỏi",
              "tl": "Sautéed String Beans na may Bawang"
            },
            "description": {
              "en": "Fresh green string beans blistered in a hot wok and stir-fried with garlic and preserved vegetables.",
              "es": "Judías verdes frescas salteadas en wok caliente con ajo y verduras preservadas.",
              "zh-CN": "大火煸炒四季豆，配蒜香与芽菜。",
              "vi": "Đậu cô ve tươi xào trong chảo nóng với tỏi và rau muối.",
              "tl": "Sariwang string beans na iginisa sa mainit na wok na may bawang."
            },
            "price": 15.95,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": {
              "en": "Sautéed string beans",
              "es": "Judías verdes salteadas",
              "zh-CN": "四季豆",
              "vi": "Đậu cô ve xào",
              "tl": "Sautéed string beans"
            }
          }
        ]
      },
      {
        "id": "rice-and-noodles",
        "name": {
          "en": "Rice and Noodles",
          "es": "Arroz y Fideos",
          "zh-CN": "饭面类",
          "vi": "Cơm và mì",
          "tl": "Kanin at Noodles"
        },
        "items": [
          {
            "id": "house-fried-rice",
            "name": {
              "en": "House Special Fried Rice",
              "es": "Arroz frito especial de la casa",
              "zh-CN": "招牌炒饭",
              "vi": "Cơm chiên đặc biệt",
              "tl": "House Special Fried Rice"
            },
            "description": {
              "en": "Classic wok-fried rice with chicken, BBQ pork, shrimp, egg, peas, carrots, and green onions.",
              "es": "Arroz clásico frito al wok con pollo, cerdo BBQ, camarones, huevo, chícharos, zanahorias y cebollinos.",
              "zh-CN": "招牌什锦炒饭，配鸡肉、叉烧、虾仁和鸡蛋。",
              "vi": "Cơm chiên truyền thống với gà, thịt xá xíu, tôm, trứng, đậu hà lan và hành lá.",
              "tl": "Klasikong fried rice na may manok, BBQ pork, hipon, itlog, peas, carrots, at berdeng sibuyas."
            },
            "price": 15.95,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "House special fried rice",
              "es": "Arroz frito especial de la casa",
              "zh-CN": "招牌炒饭",
              "vi": "Cơm chiên đặc biệt",
              "tl": "House special fried rice"
            }
          },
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
              "en": "Light style fried rice with shrimp, BBQ pork, eggs, and green peas without soy sauce.",
              "es": "Arroz frito al estilo ligero con camarones, cerdo BBQ, huevos y chícharos sin salsa de soya.",
              "zh-CN": "扬州咸鲜炒饭，配虾仁、叉烧和鸡蛋。",
              "vi": "Cơm chiên kiểu nhẹ nhàng với tôm, thịt xá xíu, trứng và đậu hà lan không dùng xì dầu.",
              "tl": "Magaan na uri ng fried rice na may hipon, BBQ pork, itlog, at green peas nang walang soy sauce."
            },
            "price": 16.95,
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
            "id": "chow-mein",
            "name": {
              "en": "House Special Chow Mein",
              "es": "Chow Mein especial de la casa",
              "zh-CN": "招牌炒面",
              "vi": "Mì xào giòn đặc biệt",
              "tl": "House Special Chow Mein"
            },
            "description": {
              "en": "Stir-fried egg noodles with chicken, pork, shrimp, and mixed vegetables in a savory brown sauce.",
              "es": "Fideos de huevo salteados con pollo, cerdo, camarones y verduras mixtas en una sabrosa salsa marrón.",
              "zh-CN": "经典什锦炒面，配鸡肉、猪肉、虾仁和时蔬。",
              "vi": "Mì trứng xào với gà, thịt heo, tôm và rau củ trong sốt nâu đậm đà.",
              "tl": "Piniritong egg noodles na may manok, baboy, hipon, at halo-halong gulay sa masasarap na sarsa."
            },
            "price": 16.95,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "House special chow mein",
              "es": "Chow Mein especial de la casa",
              "zh-CN": "招牌炒面",
              "vi": "Mì xào đặc biệt",
              "tl": "House special chow mein"
            }
          },
          {
            "id": "beef-chow-fun",
            "name": {
              "en": "Beef Chow Fun with Rice Noodles",
              "es": "Chow Fun de res con fideos de arroz",
              "zh-CN": "干炒牛河",
              "vi": "Hủ tiếu xào bò",
              "tl": "Beef Chow Fun na may Rice Noodles"
            },
            "description": {
              "en": "Wide flat rice noodles wok-fried with tender beef slices, onions, and bean sprouts with a rich smoky wok aroma.",
              "es": "Fideos de arroz planos y anchos salteados al wok con rebanadas de carne de res tierna, cebollas y brotes de soya con un rico aroma ahumado.",
              "zh-CN": "干炒牛河，宽河粉与牛肉大火翻炒，锅气十足。",
              "vi": "Bánh phở rộng xào với thịt bò mềm, hành tây và giá đỗ thơm mùi khói chảo.",
              "tl": "Malalapad na rice noodles na iginisa sa malambot na hiwa ng baka, sibuyas, at bean sprouts."
            },
            "price": 17.95,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "Beef chow fun",
              "es": "Chow Fun de res",
              "zh-CN": "干炒牛河",
              "vi": "Hủ tiếu xào bò",
              "tl": "Beef chow fun"
            }
          }
        ]
      },
      {
        "id": "dim-sum",
        "name": {
          "en": "Dim Sum Specialties",
          "es": "Especialidades de Dim Sum",
          "zh-CN": "精选点心",
          "vi": "Dim Sum đặc sắc",
          "tl": "Dim Sum Specialties"
        },
        "items": [
          {
            "id": "har-gow",
            "name": {
              "en": "Shrimp Dumplings (Har Gow)",
              "es": "Dumplings de camarones (Har Gow)",
              "zh-CN": "晶莹鲜虾饺",
              "vi": "Há cảo tôm",
              "tl": "Shrimp Dumplings (Har Gow)"
            },
            "description": {
              "en": "Steamed translucent dumplings filled with juicy seasoned whole shrimp.",
              "es": "Dumplings translúcidos al vapor rellenos de camarones enteros sazonados y jugosos.",
              "zh-CN": "传统广式水晶鲜虾饺，皮薄馅大。",
              "vi": "Há cảo hấp vỏ trong suốt nhân tôm tươi nguyên con mọng nước.",
              "tl": "Pinasingaw na malinaw na dumpling na puno ng makatas at may timplang hipon."
            },
            "price": 6.5,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "Har gow shrimp dumplings",
              "es": "Dumplings de camarones Har Gow",
              "zh-CN": "虾饺",
              "vi": "Há cảo tôm",
              "tl": "Har gow shrimp dumplings"
            }
          },
          {
            "id": "siu-mai",
            "name": {
              "en": "Pork and Shrimp Dumplings (Siu Mai)",
              "es": "Dumplings de cerdo y camarones (Siu Mai)",
              "zh-CN": " 鲜美蒸烧卖",
              "vi": "Xíu mại",
              "tl": "Pork and Shrimp Dumplings (Siu Mai)"
            },
            "description": {
              "en": "Open-faced steamed pork and shrimp dumplings topped with fish roe.",
              "es": "Dumplings de cerdo y camarones al vapor abiertos coronados con huevas de pescado.",
              "zh-CN": "传统香菇猪肉虾仁烧卖。",
              "vi": "Xíu mại hấp nhân thịt heo và tôm băm phủ trứng cá.",
              "tl": "Bukas na pinasingaw na dumpling ng baboy at hipon na may fish roe sa ibabaw."
            },
            "price": 6.5,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "Siu mai dumplings",
              "es": "Dumplings Siu Mai",
              "zh-CN": "烧卖",
              "vi": "Xíu mại",
              "tl": "Siu mai dumplings"
            }
          },
          {
            "id": "baked-bbq-pork-bun",
            "name": {
              "en": "Baked BBQ Pork Buns",
              "es": "Panecillos horneados de cerdo BBQ",
              "zh-CN": "酥皮叉烧包",
              "vi": "Bánh bao nướng xá xíu",
              "tl": "Baked BBQ Pork Buns"
            },
            "description": {
              "en": "Sweet-crusted baked buns filled with savory roasted barbecue pork.",
              "es": "Panecillos horneados con costra dulce rellenos de cerdo asado a la barbacoa.",
              "zh-CN": "招牌酥皮焗叉烧包，外酥里甜。",
              "vi": "Bánh bao nướng lớp vỏ giòn ngọt nhân thịt xá xíu đậm đà.",
              "tl": "Matamis ang ibabaw na baked buns na pinalamanan ng masarap na roasted barbecue pork."
            },
            "price": 6.95,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "Baked BBQ pork buns",
              "es": "Panecillos de cerdo BBQ horneados",
              "zh-CN": "酥皮叉烧包",
              "vi": "Bánh bao nướng xá xíu",
              "tl": "Baked BBQ pork buns"
            }
          },
          {
            "id": "egg-tarts",
            "name": {
              "en": "Baked Egg Tarts",
              "es": "Tartas de huevo horneadas",
              "zh-CN": "港式蛋挞",
              "vi": "Bánh tart trứng",
              "tl": "Baked Egg Tarts"
            },
            "description": {
              "en": "Flaky puff pastry shells filled with smooth, sweet baked egg custard.",
              "es": "Conchas de hojaldre crujiente rellenas de crema de huevo horneada dulce y suave.",
              "zh-CN": "传统港式酥皮蛋挞，香甜嫩滑。",
              "vi": "Bánh tart lớp vỏ ngàn lớp giòn rụm nhân flan trứng ngọt ngào.",
              "tl": "Flaky puff pastry shells na pinalamanan ng malambot at matamis na egg custard."
            },
            "price": 6.5,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": {
              "en": "Baked egg tarts",
              "es": "Tartas de huevo horneadas",
              "zh-CN": "蛋挞",
              "vi": "Bánh tart trứng",
              "tl": "Baked egg tarts"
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
            "id": "hong-kong-style-milk-tea",
            "name": {
              "en": "Hong Kong Style Milk Tea",
              "es": "Té con leche al estilo Hong Kong",
              "zh-CN": "港式奶茶",
              "vi": "Trà sữa kiểu Hồng Kong",
              "tl": "Hong Kong Style Milk Tea"
            },
            "description": {
              "en": "Rich black tea blended with creamy evaporated milk in traditional Hong Kong style.",
              "es": "Té negro rico mezclado con leche evaporada cremosa al estilo tradicional de Hong Kong.",
              "zh-CN": "香浓幼滑的传统港式丝袜奶茶。",
              "vi": "Trà đen đậm đà pha với sữa đặc béo ngậy kiểu Hồng Kong truyền thống.",
              "tl": "Mayamang black tea na hinaluan ng creamy evaporated milk sa estilong Hong Kong."
            },
            "price": 4.5,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": {
              "en": "Hong Kong style milk tea",
              "es": "Té con leche estilo Hong Kong",
              "zh-CN": "港式奶茶",
              "vi": "Trà sữa Hồng Kong",
              "tl": "Hong Kong style milk tea"
            }
          },
          {
            "id": "thai-iced-tea",
            "name": {
              "en": "Thai Iced Tea",
              "es": "Té helado tailandés",
              "zh-CN": "泰式冰茶",
              "vi": "Trà sữa Thái",
              "tl": "Thai Iced Tea"
            },
            "description": {
              "en": "Sweet, spiced Thai tea topped with rich half-and-half over crushed ice.",
              "es": "Té tailandés dulce y especiado cubierto con crema ligera sobre hielo triturado.",
              "zh-CN": "香甜冰爽的泰式奶茶。",
              "vi": "Trà Thái thơm ngọt phủ sữa béo trên đá lạnh.",
              "tl": "Matamis at may lasang Thai tea na may gatas sa ibabaw ng yelo."
            },
            "price": 4.95,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": {
              "en": "Thai iced tea",
              "es": "Té helado tailandés",
              "zh-CN": "泰式冰茶",
              "vi": "Trà Thái đá",
              "tl": "Thai iced tea"
            }
          },
          {
            "id": "fresh-young-coconut",
            "name": {
              "en": "Fresh Young Coconut Juice",
              "es": "Jugo fresco de coco tierno",
              "zh-CN": "新鲜椰子水",
              "vi": "Nước dừa tươi",
              "tl": "Fresh Young Coconut Juice"
            },
            "description": {
              "en": "Chilled whole fresh young coconut served with sweet coconut water and tender meat.",
              "es": "Coco tierno fresco entero y refrigerado servido con agua de coco dulce y pulpa tierna.",
              "zh-CN": "清甜解暑的新鲜原只椰子水。",
              "vi": "Dừa tươi ướp lạnh với nước dừa ngọt mát và cùi dừa mềm.",
              "tl": "Malamig na sariwang buko na may matamis na tubig ng niyog at malambot na laman."
            },
            "price": 6.95,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": {
              "en": "Fresh young coconut",
              "es": "Coco tierno fresco",
              "zh-CN": "新鲜椰子",
              "vi": "Dừa tươi",
              "tl": "Fresh young coconut"
            }
          }
        ]
      }
    ],
    "cuisine": "Dim Sum & Chinese",
    "hours": "Monday - Sunday: 9:00 AM - 10:00 PM",
    "items": [
      {
        "name": "Pork Siu Mai",
        "category": "Appetizers",
        "price": 5.5,
        "description": "Steamed pork and shrimp dumplings wrapped in wonton skin.",
        "dietary": []
      },
      {
        "name": "Shrimp Har Gow",
        "category": "Appetizers",
        "price": 5.95,
        "description": "Steamed translucent rice flour dumplings filled with succulent shrimp.",
        "dietary": [
          "Gluten-Free"
        ]
      },
      {
        "name": "Baked BBQ Pork Buns",
        "category": "Appetizers",
        "price": 5.75,
        "description": "Sweet baked buns filled with honey-glazed barbecued pork.",
        "dietary": []
      },
      {
        "name": "Steamed BBQ Pork Buns",
        "category": "Appetizers",
        "price": 5.25,
        "description": "Fluffy steamed buns stuffed with savory sweet BBQ pork.",
        "dietary": []
      },
      {
        "name": "Pan-Fried Turnip Cake",
        "category": "Appetizers",
        "price": 5.25,
        "description": "Savory radish cakes pan-fried to a golden crisp.",
        "dietary": [
          "Vegetarian"
        ]
      },
      {
        "name": "Egg Tart",
        "category": "Desserts",
        "price": 4.95,
        "description": "Flaky puff pastry crust filled with sweet, silky egg custard.",
        "dietary": [
          "Vegetarian"
        ]
      },
      {
        "name": "Mango Pudding",
        "category": "Desserts",
        "price": 5.5,
        "description": "Rich and creamy mango-flavored pudding served with evaporated milk.",
        "dietary": [
          "Vegetarian"
        ]
      },
      {
        "name": "Sesame Balls with Red Bean Paste",
        "category": "Desserts",
        "price": 5.25,
        "description": "Chewy fried glutinous rice balls coated in sesame seeds and filled with sweet red bean paste.",
        "dietary": [
          "Vegetarian"
        ]
      },
      {
        "name": "Hot and Sour Soup",
        "category": "Soups/Salads",
        "price": 12.95,
        "description": "Traditional soup with tofu, bamboo shoots, wood ear mushrooms, and egg ribbons in a spicy broth.",
        "dietary": [
          "Spicy"
        ]
      },
      {
        "name": "Wonton Soup",
        "category": "Soups/Salads",
        "price": 13.5,
        "description": "Clear broth with shrimp and pork filled wontons and fresh leafy greens.",
        "dietary": []
      },
      {
        "name": "Seafood and Tofu Soup",
        "category": "Soups/Salads",
        "price": 16.95,
        "description": "Silken tofu, shrimp, scallops, and crab meat simmered in a rich broth.",
        "dietary": []
      },
      {
        "name": "Peking Duck",
        "category": "Main Entrees",
        "price": 48,
        "description": "Crispy roasted duck served with thin pancakes, scallions, and sweet hoisin sauce.",
        "dietary": []
      },
      {
        "name": "Honey Walnut Shrimp",
        "category": "Main Entrees",
        "price": 22.95,
        "description": "Crispy fried shrimp tossed in a creamy sweet sauce and topped with glazed walnuts.",
        "dietary": []
      },
      {
        "name": "Salt and Pepper Pork Chops",
        "category": "Main Entrees",
        "price": 18.95,
        "description": "Tender pork chop chunks wok-fried with garlic, jalapenos, and white pepper.",
        "dietary": [
          "Spicy"
        ]
      },
      {
        "name": "Beef with Broccoli",
        "category": "Main Entrees",
        "price": 17.95,
        "description": "Tender sliced beef stir-fried with fresh broccoli florets in a savory brown sauce.",
        "dietary": []
      },
      {
        "name": "Mapo Tofu",
        "category": "Main Entrees",
        "price": 15.95,
        "description": "Soft tofu cubes and minced pork braised in a spicy and numbing chili-bean sauce.",
        "dietary": [
          "Spicy"
        ]
      },
      {
        "name": "Stir-Fried Chinese Broccoli with Garlic",
        "category": "Main Entrees",
        "price": 16.5,
        "description": "Fresh Chinese broccoli (Gai Lan) flash-fried with aromatic minced garlic.",
        "dietary": [
          "Vegetarian",
          "Vegan"
        ]
      },
      {
        "name": "Yang Zhou Fried Rice",
        "category": "Main Entrees",
        "price": 15.95,
        "description": "Classic Cantonese fried rice with shrimp, BBQ pork, eggs, and scallions.",
        "dietary": []
      },
      {
        "name": "Seafood Chow Mein",
        "category": "Main Entrees",
        "price": 18.95,
        "description": "Crispy pan-fried noodles topped with shrimp, squid, scallops, and vegetables in a savory gravy.",
        "dietary": []
      },
      {
        "name": "Steamed Whole Fish with Ginger and Scallion",
        "category": "Main Entrees",
        "price": null,
        "description": "Fresh whole fish steamed with ginger, scallions, and seasoned soy sauce. Market Price.",
        "dietary": []
      },
      {
        "name": "Jasmine Rice",
        "category": "Sides/Extras",
        "price": 2.5,
        "description": "Steamed fluffy jasmine white rice.",
        "dietary": [
          "Vegetarian",
          "Vegan",
          "Gluten-Free"
        ]
      },
      {
        "name": "Crispy Noodles",
        "category": "Sides/Extras",
        "price": 3,
        "description": "Fried crunchy noodles served as a side or topping.",
        "dietary": [
          "Vegetarian"
        ]
      },
      {
        "name": "Hot Tea (Pot)",
        "category": "Beverages",
        "price": 3,
        "description": "Choice of Jasmine, Oolong, or Chrysanthemum tea.",
        "dietary": [
          "Vegetarian",
          "Vegan",
          "Gluten-Free"
        ]
      },
      {
        "name": "Soft Drinks",
        "category": "Beverages",
        "price": 2.75,
        "description": "Choice of Coca-Cola, Diet Coke, Sprite, or Dr Pepper.",
        "dietary": [
          "Vegetarian",
          "Vegan",
          "Gluten-Free"
        ]
      },
      {
        "name": "Vietnamese Iced Coffee",
        "category": "Beverages",
        "price": 4.5,
        "description": "Strong dark roast coffee dripped over sweetened condensed milk and ice.",
        "dietary": [
          "Vegetarian"
        ]
      },
      {
        "name": "Fresh Young Coconut Juice",
        "category": "Beverages",
        "price": 5.5,
        "description": "Chilled juice served directly from a fresh young coconut.",
        "dietary": [
          "Vegetarian",
          "Vegan",
          "Gluten-Free"
        ]
      }
    ]
  },
  {
    "id": "trendy-dumpling-bellaire",
    "name": "Trendy Dumpling",
    "city": "Houston",
    "state": "TX",
    "neighborhood": "Chinatown / Bellaire",
    "zip": "77036",
    "address": "9630 Bellaire Blvd Suite A1, Houston, TX 77036",
    "phone": "(713) 988-8888",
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
    "lastVerified": "2027-01-01",
    "sourceUrl": "https://www.trendydumplingtx.ukanordermanager.com",
    "isPlaceholder": false,
    "categories": [
      {
        "id": "appetizers",
        "name": {
          "en": "Appetizers",
          "es": "Entradas",
          "zh-CN": "前菜",
          "vi": "Khai vị",
          "tl": "Pampagana"
        },
        "items": [
          {
            "id": "cucumber-salad-with-garlic",
            "name": {
              "en": "Cucumber Salad with Garlic",
              "es": "Ensalada de pepino con ajo",
              "zh-CN": "蒜泥黄瓜",
              "vi": "Gỏi dưa leo tỏi",
              "tl": "Ensaladang Pipino na may Bawang"
            },
            "description": {
              "en": "Crisp smashed cucumbers tossed in a savory garlic and vinegar dressing.",
              "es": "Pepinos machacados crujientes mezclados con un sabroso aderezo de ajo y vinagre.",
              "zh-CN": "拍黄瓜，配蒜泥和香醋。",
              "vi": "Dưa leo đập giòn trộn sốt tỏi giấm.",
              "tl": "Malutong na dinurog na pipino na hinaluan ng masarap na bawang at suka."
            },
            "price": 6.95,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": {
              "en": "Cucumber Salad with Garlic",
              "es": "Ensalada de pepino con ajo",
              "zh-CN": "蒜泥黄瓜",
              "vi": "Gỏi dưa leo tỏi",
              "tl": "Ensaladang Pipino na may Bawang"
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
              "en": "Traditional cold dish featuring tender beef and ox tongue in a spicy chili oil dressing.",
              "es": "Plato frío tradicional con carne de res tierna y lengua de buey en un aderezo de aceite de chile picante.",
              "zh-CN": "传统冷盘，鲜嫩牛肉和牛舌拌入香辣红油。",
              "vi": "Món khai vị lạnh truyền thống gồm thịt bò và lưỡi bò mềm trong sốt dầu ớt cay.",
              "tl": "Tradisyonal na malamig na putahe ng malambot na baka at dila sa maanghang na sarsang sili."
            },
            "price": 12.95,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "Sliced Beef and Ox Tongue in Chili Sauce",
              "es": "Carne de res y lengua de buey en salsa de chile",
              "zh-CN": "夫妻肺片",
              "vi": "Thịt bò và lưỡi bò thái lát sốt ớt",
              "tl": "Hiniwang Baka at Dila ng Baka sa Sising Sili"
            }
          },
          {
            "id": "spicy-wontons-in-red-oil",
            "name": {
              "en": "Spicy Wontons in Red Oil",
              "es": "Wontons picantes en aceite rojo",
              "zh-CN": "红油抄手",
              "vi": "Hoành thánh cay sốt dầu ớt",
              "tl": "Maanghang na Wonton sa Pulang Langis"
            },
            "description": {
              "en": "Pork wontons served in a signature spicy and savory red oil sauce.",
              "es": "Wontons de cerdo servidos en una salsa picante y sabrosa de aceite rojo.",
              "zh-CN": "猪肉抄手，配招牌红油酱汁。",
              "vi": "Hoành thánh nhân thịt heo trong sốt dầu ớt cay đặc trưng.",
              "tl": "Wonton ng baboy sa espesyal na maanghang na pulang langis."
            },
            "price": 8.95,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "Spicy Wontons in Red Oil",
              "es": "Wontons picantes en aceite rojo",
              "zh-CN": "红油抄手",
              "vi": "Hoành thánh cay sốt dầu ớt",
              "tl": "Maanghang na Wonton sa Pulang Langis"
            }
          }
        ]
      },
      {
        "id": "dumplings-and-buns",
        "name": {
          "en": "Dumplings & Buns",
          "es": "Dumplings y panes",
          "zh-CN": "饺子与包子",
          "vi": "Há cảo và Bánh bao",
          "tl": "Mga Dumpling at Buns"
        },
        "items": [
          {
            "id": "soup-dumplings-xiaolongbao",
            "name": {
              "en": "Soup Dumplings (Xiao Long Bao)",
              "es": "Dumplings de sopa (Xiao Long Bao)",
              "zh-CN": "小笼包",
              "vi": "Bánh bao súp (Xiao Long Bao)",
              "tl": "Soup Dumplings (Xiao Long Bao)"
            },
            "description": {
              "en": "Steamed pork soup dumplings filled with rich, savory broth.",
              "es": "Dumplings de sopa de cerdo al vapor rellenos de un caldo rico y sabroso.",
              "zh-CN": "鲜肉小笼包，汤汁浓郁。",
              "vi": "Bánh bao súp thịt heo hấp với nước dùng đậm đà.",
              "tl": "Pinausukan na soup dumplings ng baboy na may masarap na sabaw."
            },
            "price": 9.95,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "Soup Dumplings (Xiao Long Bao)",
              "es": "Dumplings de sopa (Xiao Long Bao)",
              "zh-CN": "小笼包",
              "vi": "Bánh bao súp (Xiao Long Bao)",
              "tl": "Soup Dumplings (Xiao Long Bao)"
            }
          },
          {
            "id": "pan-fried-pork-buns",
            "name": {
              "en": "Pan-Fried Pork Buns (Sheng Jian Bao)",
              "es": "Panecillos de cerdo fritos a la sartén (Sheng Jian Bao)",
              "zh-CN": "生煎包",
              "vi": "Bánh bao chiên giòn (Sheng Jian Bao)",
              "tl": "Pan-Fried Pork Buns (Sheng Jian Bao)"
            },
            "description": {
              "en": "Crispy-bottomed buns filled with seasoned pork and soup.",
              "es": "Panecillos con base crujiente rellenos de cerdo sazonado y sopa.",
              "zh-CN": "底脆皮香的生煎包，内含肉馅与汤汁。",
              "vi": "Bánh bao đáy giòn nhân thịt heo và súp.",
              "tl": "Buns na may malutong na ilalim at may lamang may lasang baboy at sabaw."
            },
            "price": 10.95,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "Pan-Fried Pork Buns (Sheng Jian Bao)",
              "es": "Panecillos de cerdo fritos a la sartén (Sheng Jian Bao)",
              "zh-CN": "生煎包",
              "vi": "Bánh bao chiên giòn (Sheng Jian Bao)",
              "tl": "Pan-Fried Pork Buns (Sheng Jian Bao)"
            }
          },
          {
            "id": "pork-and-cabbage-dumplings-steamed",
            "name": {
              "en": "Pork and Cabbage Dumplings (Steamed)",
              "es": "Dumplings de cerdo y repollo (al vapor)",
              "zh-CN": "猪肉白菜水饺（蒸）",
              "vi": "Há cảo thịt heo bắp cải (Hấp)",
              "tl": "Dumpling ng Baboy at Repolyo (Pinausukan)"
            },
            "description": {
              "en": "Classic steamed dumplings stuffed with ground pork and fresh cabbage.",
              "es": "Clásicos dumplings al vapor rellenos de cerdo molido y repollo fresco.",
              "zh-CN": "经典猪肉白菜水饺。",
              "vi": "Há cảo hấp truyền thống nhân thịt heo và bắp cải tươi.",
              "tl": "Klasikong pinausukang dumpling na may giniling na baboy at sariwang repolyo."
            },
            "price": 10.5,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "Pork and Cabbage Dumplings",
              "es": "Dumplings de cerdo y repollo",
              "zh-CN": "猪肉白菜水饺",
              "vi": "Há cảo thịt heo bắp cải",
              "tl": "Dumpling ng Baboy at Repolyo"
            }
          },
          {
            "id": "pork-and-chive-dumplings-pan-fried",
            "name": {
              "en": "Pork and Chive Dumplings (Pan-Fried)",
              "es": "Dumplings de cerdo y cebollino (fritos a la sartén)",
              "zh-CN": "猪肉韭菜锅贴",
              "vi": "Há cảo thịt heo hẹ (Chiên áp chảo)",
              "tl": "Dumpling ng Baboy at Chive (Pinirito sa Kawali)"
            },
            "description": {
              "en": "Pan-fried dumplings with a golden crisp bottom, filled with pork and Chinese chives.",
              "es": "Dumplings fritos a la sartén con una base dorada y crujiente, rellenos de cerdo y cebollino chino.",
              "zh-CN": "香煎猪肉韭菜锅贴。",
              "vi": "Há cảo chiên áp chảo đáy vàng giòn, nhân thịt heo và hẹ.",
              "tl": "Piniritong dumpling na may ginintuang malutong na ilalim, may laman na baboy at chives."
            },
            "price": 11.5,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "Pork and Chive Dumplings (Pan-Fried)",
              "es": "Dumplings de cerdo y cebollino (fritos a la sartén)",
              "zh-CN": "猪肉韭菜锅贴",
              "vi": "Há cảo thịt heo hẹ chiên áp chảo",
              "tl": "Dumpling ng Baboy at Chive (Pinirito sa Kawali)"
            }
          }
        ]
      },
      {
        "id": "noodles-and-rice",
        "name": {
          "en": "Noodles & Rice",
          "es": "Fideos y arroz",
          "zh-CN": "面条与米饭",
          "vi": "Mì và Cơm",
          "tl": "Noodles at Kanin"
        },
        "items": [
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
              "en": "Wheat noodles in a rich sesame and chili oil sauce with minced pork.",
              "es": "Fideos de trigo en una rica salsa de sésamo y aceite de chile con cerdo picado.",
              "zh-CN": "面条配浓郁芝麻酱、红油和肉末。",
              "vi": "Mì trong sốt mè và dầu ớt đậm đà với thịt heo băm.",
              "tl": "Noodles ng trigo sa malapot na sesameng sarsa at pulang langis na may giniling na baboy."
            },
            "price": 9.95,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "Dan Dan Noodles",
              "es": "Fideos Dan Dan",
              "zh-CN": "担担面",
              "vi": "Mì Dan Dan",
              "tl": "Noodles na Dan Dan"
            }
          },
          {
            "id": "beef-noodle-soup",
            "name": {
              "en": "Taiwanese Beef Noodle Soup",
              "es": "Sopa de fideos con carne de res al estilo taiwanés",
              "zh-CN": "台湾牛肉面",
              "vi": "Mì bò đài loan",
              "tl": "Taiwanese Beef Noodle Soup"
            },
            "description": {
              "en": "Slow-braised beef shank served in a hearty, aromatic beef broth with wheat noodles.",
              "es": "Ternera estofada a fuego lento servida en un caldo de res aromático y abundante con fideos de trigo.",
              "zh-CN": "慢炖牛腱肉，配香浓牛肉汤与小麦面条。",
              "vi": "Thịt bắp bò hầm nhừ trong nước dùng bò đậm đà, thơm ngon với mì tươi.",
              "tl": "Mabagal na nilagang litid ng baka sa masarap at mabangong sabaw ng baka na may noodles."
            },
            "price": 13.95,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "Taiwanese Beef Noodle Soup",
              "es": "Sopa de fideos con carne de res al estilo taiwanés",
              "zh-CN": "台湾牛肉面",
              "vi": "Mì bò đài loan",
              "tl": "Taiwanese Beef Noodle Soup"
            }
          },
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
              "en": "Classic fried rice with shrimp, Chinese BBQ pork, eggs, and mixed vegetables.",
              "es": "Arroz frito clásico con camarones, cerdo BBQ chino, huevos y verduras mixtas.",
              "zh-CN": "经典扬州炒饭，含虾仁、叉烧、鸡蛋和蔬菜。",
              "vi": "Cơm chiên truyền thống với tôm, xá xíu, trứng và rau củ.",
              "tl": "Klasikong fried rice na may hipon, Chinese BBQ pork, itlog, at sari-saring gulay."
            },
            "price": 12.95,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "Yangzhou Fried Rice",
              "es": "Arroz frito Yangzhou",
              "zh-CN": "扬州炒饭",
              "vi": "Cơm chiên Dương Châu",
              "tl": "Yangzhou Fried Rice"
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
            "id": "mapo-tofu",
            "name": {
              "en": "Mapo Tofu",
              "es": "Mapo Tofu",
              "zh-CN": "麻婆豆腐",
              "vi": "Đậu hũ Mapo",
              "tl": "Mapo Tofu"
            },
            "description": {
              "en": "Soft tofu and minced pork cooked in a spicy, numbing Sichuan peppercorn sauce.",
              "es": "Tofu tierno y cerdo picado cocinados en una salsa picante y adormecedora de pimienta de Sichuan.",
              "zh-CN": "豆腐和猪肉末，配麻辣鲜香的豆瓣酱汁。",
              "vi": "Đậu hũ mềm và thịt heo băm nấu trong sốt tiêu Tứ Xuyên cay tê.",
              "tl": "Malambot na tofu at giniling na baboy sa maanghang at namamanhid na sarsa."
            },
            "price": 14.95,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "Mapo Tofu",
              "es": "Mapo Tofu",
              "zh-CN": "麻婆豆腐",
              "vi": "Đậu hũ Mapo",
              "tl": "Mapo Tofu"
            }
          },
          {
            "id": "kung-pao-chicken",
            "name": {
              "en": "Kung Pao Chicken",
              "es": "Pollo Kung Pao",
              "zh-CN": "宫保鸡丁",
              "vi": "Gà Kung Pao",
              "tl": "Kung Pao Chicken"
            },
            "description": {
              "en": "Diced chicken stir-fried with peanuts, vegetables, and dried chili peppers in a savory sauce.",
              "es": "Pollo en trocitos salteado con cacahuetes, verduras y chiles secos en una salsa sabrosa.",
              "zh-CN": "宫保鸡丁，配花生、蔬菜和干辣椒。",
              "vi": "Gà cắt hạt lựu xào đậu phộng, rau củ và ớt khô.",
              "tl": "Manok na ginayat at iginisa sa mani, mga gulay, at tuyong sili."
            },
            "price": 15.95,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "Kung Pao Chicken",
              "es": "Pollo Kung Pao",
              "zh-CN": "宫保鸡丁",
              "vi": "Gà Kung Pao",
              "tl": "Kung Pao Chicken"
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
              "en": "Boiled pork belly slices stir-fried with leeks, fermented black beans, and chili paste.",
              "es": "Rebanadas de panza de cerdo hervidas salteadas con puerros, frijoles negros fermentados y pasta de chile.",
              "zh-CN": "五花肉煮熟后与蒜苗、豆豉和辣椒酱翻炒。",
              "vi": "Thịt ba chỉ luộc chín xào với tỏi tây, đậu đen lên men và sốt ớt.",
              "tl": "Hiwa ng tiyan ng baboy na pinakuluan at iginisa sa sibuyas, itim na beans, at sili."
            },
            "price": 16.95,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "Twice Cooked Pork",
              "es": "Cerdo cocinado dos veces",
              "zh-CN": "回锅肉",
              "vi": "Thịt heo xào hai lần lửa",
              "tl": "Dalawang Beses Nilutong Baboy"
            }
          },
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
              "en": "Tender fish fillets simmered in a fiery chili and Sichuan peppercorn broth.",
              "es": "Filetes de pescado tierno cocidos a fuego lento en un caldo ardiente de chile y pimienta de Sichuan.",
              "zh-CN": "鲜嫩鱼片煮入火辣的辣椒和花椒高汤中。",
              "vi": "Phi lê cá mềm nấu trong nước dùng ớt và tiêu Tứ Xuyên cay nồng.",
              "tl": "Malambot na hiwa ng isda na niluto sa maanghang na sabaw ng sili at Sichuan pepper."
            },
            "price": 22.95,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "Water Boiled Fish",
              "es": "Pescado hervido en agua",
              "zh-CN": "水煮鱼",
              "vi": "Cá nấu nước sôi",
              "tl": "Pinakuluang Isda"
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
              "en": "Crisp green beans blistered in a wok with garlic and preserved mustard greens.",
              "es": "Judías verdes crujientes salteadas en wok con ajo y verduras de mostaza preservadas.",
              "zh-CN": "四季豆干煸至起皱，配大蒜与芽菜。",
              "vi": "Đậu cô ve xào khô trong chảo với tỏi và cải muối.",
              "tl": "Malutong na string beans na iginisa sa bawang at mustasa."
            },
            "price": 13.95,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": {
              "en": "Dry Fried String Beans",
              "es": "Judías verdes fritas en seco",
              "zh-CN": "干煸四季豆",
              "vi": "Đậu đũa xào khô",
              "tl": "Tuyong Pinritong String Beans"
            }
          },
          {
            "id": "sichuan-style-cabbage",
            "name": {
              "en": "Sichuan Style Cabbage",
              "es": "Repollo al estilo Sichuan",
              "zh-CN": "手撕包菜",
              "vi": "Bắp cải xào kiểu Tứ Xuyên",
              "tl": "Repolyo sa Estilong Sichuan"
            },
            "description": {
              "en": "Wok-charred cabbage tossed with dried chili peppers and vinegar.",
              "es": "Repollo salteado al wok con chiles secos y vinagre.",
              "zh-CN": "大火翻炒包菜，配干辣椒和醋。",
              "vi": "Bắp cải xào lửa lớn với ớt khô và giấm.",
              "tl": "Repolyong inihaw sa wok na hinaluan ng tuyong sili at suka."
            },
            "price": 12.95,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": {
              "en": "Sichuan Style Cabbage",
              "es": "Repollo al estilo Sichuan",
              "zh-CN": "手撕包菜",
              "vi": "Bắp cải xào kiểu Tứ Xuyên",
              "tl": "Repolyo sa Estilong Sichuan"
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
              "en": "Crispy fried glutinous rice cakes drizzled with sweet brown sugar syrup.",
              "es": "Pasteles de arroz glutinoso fritos y crujientes rociados con dulce jarabe de azúcar morena.",
              "zh-CN": "外酥内糯的糍粑，淋上香甜红糖浆。",
              "vi": "Bánh nếp chiên giòn rưới nước sốt đường nâu ngọt ngào.",
              "tl": "Malutong na pinritong kakanin na may matamis na brown sugar syrup."
            },
            "price": 7.95,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": {
              "en": "Rice Cake with Brown Sugar Syrup",
              "es": "Pastel de arroz con jarabe de azúcar morena",
              "zh-CN": "红糖糍粑",
              "vi": "Bánh nếp chiên sốt đường nâu",
              "tl": "Kakanin na may Brown Sugar Syrup"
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
              "en": "Traditional sweet cooling herbal tea.",
              "es": "Té de hierbas dulce y refrescante tradicional.",
              "zh-CN": "传统清凉甜凉茶。",
              "vi": "Trà thảo mộc ngọt mát truyền thống.",
              "tl": "Tradisyonal at matamis na malamig na herbal tea."
            },
            "price": 3,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": {
              "en": "Herbal Tea",
              "es": "Té de hierbas",
              "zh-CN": "凉茶",
              "vi": "Trà thảo mộc",
              "tl": "Herbal Tea"
            }
          }
        ]
      }
    ]
  },
  {
    "id": "spicy-boyz-bellaire",
    "name": "Spicy Boyz",
    "city": "Houston",
    "state": "TX",
    "neighborhood": "Chinatown / Bellaire",
    "zip": "77036",
    "address": "9188 Bellaire Blvd Suite E, Houston, TX 77036",
    "phone": "(832) 831-6188",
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
    "sourceUrl": "https://www.spicyboyzhtx.com",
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
            "id": "crispy-spring-rolls",
            "name": {
              "en": "Crispy Spring Rolls",
              "es": "Rollitos de primavera crujientes",
              "zh-CN": "脆皮春卷",
              "vi": "Chả giò giòn",
              "tl": "Malutong na Spring Rolls"
            },
            "description": {
              "en": "Crispy fried rolls stuffed with mixed vegetables and served with a sweet chili dipping sauce.",
              "es": "Rollitos fritos crujientes rellenos de verduras mixtas y servidos con salsa dulce de chile.",
              "zh-CN": "酥脆炸春卷，内陷什锦蔬菜，配甜辣沾酱。",
              "vi": "Chả giò chiên giòn nhân rau củ thập cẩm, ăn kèm sốt chấm ngọt cay.",
              "tl": "Malutong na pinritong rolls na may halong gulay at may kasamang matamis na sili."
            },
            "price": 6.95,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": {
              "en": "Crispy vegetable spring rolls",
              "es": "Rollitos de primavera de verduras crujientes",
              "zh-CN": "脆皮春卷",
              "vi": "Chả giò rau củ giòn",
              "tl": "Malutong na vegetable spring rolls"
            }
          },
          {
            "id": "spicy-garlic-edamame",
            "name": {
              "en": "Spicy Garlic Edamame",
              "es": "Edamame picante con ajo",
              "zh-CN": "香辣蒜香毛豆",
              "vi": "Đậu nành Nhật xào tỏi ớt",
              "tl": "Maanghang na Edamame na may Bawang"
            },
            "description": {
              "en": "Steamed young soybeans tossed in a zesty, spicy garlic chilli glaze.",
              "es": "Soja tierna al vapor salteada en un glaseado picante de ajo y chile.",
              "zh-CN": "蒸嫩毛豆，裹上特制香辣蒜蓉酱。",
              "vi": "Đậu nành non hấp xào sốt tỏi ớt cay thơm.",
              "tl": "Insteamed na batang soybeans na hinaluan ng maanghang at bawang na glaze."
            },
            "price": 7.5,
            "dietaryTags": [
              "vegetarian",
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": {
              "en": "Spicy garlic edamame pods",
              "es": "Vainas de edamame picantes con ajo",
              "zh-CN": "香辣蒜香毛豆",
              "vi": "Đậu nành Nhật tỏi ớt",
              "tl": "Maanghang na edamame"
            }
          },
          {
            "id": "pork-potstickers",
            "name": {
              "en": "Pork Potstickers",
              "es": "Empanadillas de cerdo a la plancha",
              "zh-CN": "猪肉锅贴",
              "vi": "Há cảo chiên áp chảo nhân thịt heo",
              "tl": "Pork Potstickers"
            },
            "description": {
              "en": "Pan-seared dumplings filled with seasoned pork and vegetables, served with a savory soy vinegar dip.",
              "es": "Dumplings a la plancha rellenos de cerdo sazonado y verduras, servidos con salsa de soja y vinagre.",
              "zh-CN": "煎饺，内馅猪肉蔬菜，配特色酱油醋碟。",
              "vi": "Há cảo áp chảo nhân thịt heo và rau củ, ăn kèm sốt giấm đậu nành.",
              "tl": "Pan-seared dumplings na puno ng tinimplang baboy at mga gulay."
            },
            "price": 8.95,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "Pan-seared pork dumplings",
              "es": "Dumplings de cerdo a la plancha",
              "zh-CN": "猪肉锅贴",
              "vi": "Há cảo chiên áp chảo",
              "tl": "Pan-seared pork dumplings"
            }
          }
        ]
      },
      {
        "id": "wings-and-tenders",
        "name": {
          "en": "Wings & Tenders",
          "es": "Alitas y Tiras de Pollo",
          "zh-CN": "鸡翅与鸡柳",
          "vi": "Cánh gà & Gà phi lê",
          "tl": "Wings at Tenders"
        },
        "items": [
          {
            "id": "spicy-boyz-signature-wings",
            "name": {
              "en": "Spicy Boyz Signature Wings (6 pcs)",
              "es": "Alitas emblemáticas Spicy Boyz (6 pzas)",
              "zh-CN": "招牌香辣鸡翅（6只）",
              "vi": "Cánh gà đặc biệt Spicy Boyz (6 cái)",
              "tl": "Spicy Boyz Signature Wings (6 pcs)"
            },
            "description": {
              "en": "Extra crispy jumbo chicken wings tossed in our signature hot house spice blend.",
              "es": "Alitas de pollo gigantes extra crujientes con nuestra mezcla de especias picantes de la casa.",
              "zh-CN": "超脆大号鸡翅，裹上本店招牌火辣香料混合粉。",
              "vi": "Cánh gà lớn siêu giòn trộn hỗn hợp gia vị cay đặc trưng.",
              "tl": "Malutong na jumbo chicken wings na may aming signature spice blend."
            },
            "price": 11.95,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "Crispy signature chicken wings",
              "es": "Alitas de pollo emblemáticas crujientes",
              "zh-CN": "招牌香辣鸡翅",
              "vi": "Cánh gà chiên giòn đặc biệt",
              "tl": "Crispy signature chicken wings"
            }
          },
          {
            "id": "nashville-hot-chicken-tenders",
            "name": {
              "en": "Nashville Hot Chicken Tenders (4 pcs)",
              "es": "Tiras de pollo picante estilo Nashville (4 pzas)",
              "zh-CN": "纳什维尔热辣鸡柳（4块）",
              "vi": "Gà phi lê cay kiểu Nashville (4 miếng)",
              "tl": "Nashville Hot Chicken Tenders (4 pcs)"
            },
            "description": {
              "en": "Hand-breaded tender chicken strips dipped in fiery Nashville hot oil, served with pickles.",
              "es": "Tiras de pollo empanadas a mano sumergidas en aceite picante estilo Nashville, servidas con pepinillos.",
              "zh-CN": "手工裹粉鸡柳，浸入火辣的纳什维尔红油，配酸黄瓜。",
              "vi": "Ức gà phi lê tẩm bột thủ công nhúng dầu cay kiểu Nashville, ăn kèm dưa chuột muối.",
              "tl": "Hand-breaded chicken tenders na may Nashville hot oil at may kasamang pickles."
            },
            "price": 12.95,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "Nashville hot chicken tenders",
              "es": "Tiras de pollo picante estilo Nashville",
              "zh-CN": "纳什维尔热辣鸡柳",
              "vi": "Gà phi lê cay Nashville",
              "tl": "Nashville hot chicken tenders"
            }
          },
          {
            "id": "garlic-parmesan-wings",
            "name": {
              "en": "Garlic Parmesan Wings (6 pcs)",
              "es": "Alitas de ajo y parmesano (6 pzas)",
              "zh-CN": "蒜香帕玛森芝士鸡翅（6只）",
              "vi": "Cánh gà sốt bơ tỏi phô mai Parmesan (6 cái)",
              "tl": "Garlic Parmesan Wings (6 pcs)"
            },
            "description": {
              "en": "Crispy wings tossed in a rich garlic butter and freshly grated parmesan cheese sauce.",
              "es": "Alitas crujientes mezcladas en una rica mantequilla de ajo y queso parmesano rallado fresco.",
              "zh-CN": "酥脆鸡翅拌入浓郁大蒜黄油与新鲜现擦帕玛森奶酪酱。",
              "vi": "Cánh gà giòn xóc bơ tỏi đậm đà và phô mai Parmesan bào tươi.",
              "tl": "Malutong na wings na may garlic butter at sariwang grated parmesan cheese."
            },
            "price": 12.5,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "Garlic parmesan chicken wings",
              "es": "Alitas de pollo con ajo y parmesano",
              "zh-CN": "蒜香帕玛森芝士鸡翅",
              "vi": "Cánh gà phô mai tỏi",
              "tl": "Garlic parmesan chicken wings"
            }
          },
          {
            "id": "lemon-pepper-tenders",
            "name": {
              "en": "Lemon Pepper Tenders (4 pcs)",
              "es": "Tiras de pollo con pimienta y limón (4 pzas)",
              "zh-CN": "柠檬黑胡椒鸡柳（4块）",
              "vi": "Gà phi lê vị chanh tiêu (4 miếng)",
              "tl": "Lemon Pepper Tenders (4 pcs)"
            },
            "description": {
              "en": "Crispy chicken tenders coated in a zesty, buttery lemon pepper seasoning.",
              "es": "Tiras de pollo crujientes cubiertas con un condimento de pimienta y limón mantecoso y picante.",
              "zh-CN": "香酥鸡柳，裹上浓郁牛油与酸香柠檬黑胡椒调料。",
              "vi": "Gà phi lê giòn tẩm gia vị tiêu chanh bơ thơm lừng.",
              "tl": "Malutong na chicken tenders na may lemon pepper seasoning."
            },
            "price": 13.25,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "Lemon pepper chicken tenders",
              "es": "Tiras de pollo con pimienta y limón",
              "zh-CN": "柠檬黑胡椒鸡柳",
              "vi": "Gà phi lê chanh tiêu",
              "tl": "Lemon pepper chicken tenders"
            }
          }
        ]
      },
      {
        "id": "sandwiches-and-burgers",
        "name": {
          "en": "Sandwiches & Burgers",
          "es": "Sándwiches y Hamburguesas",
          "zh-CN": "三明治与汉堡",
          "vi": "Sandwich & Hamburger",
          "tl": "Sandwiches at Burgers"
        },
        "items": [
          {
            "id": "spicy-boyz-hot-chicken-sandwich",
            "name": {
              "en": "Spicy Boyz Hot Chicken Sandwich",
              "es": "Sándwich de pollo picante Spicy Boyz",
              "zh-CN": "Spicy Boyz招牌热辣鸡肉汉堡",
              "vi": "Sandwich gà cay Spicy Boyz",
              "tl": "Spicy Boyz Hot Chicken Sandwich"
            },
            "description": {
              "en": "Fried chicken breast coated in house hot spice, topped with coleslaw and pickles on a brioche bun.",
              "es": "Pechuga de pollo frita cubierta con especia picante de la casa, ensalada de repollo y pepinillos en pan brioche.",
              "zh-CN": "炸鸡胸肉裹秘制辣粉，搭配卷心菜沙拉与酸黄瓜，夹在布里欧修面包中。",
              "vi": "Ức gà chiên tẩm gia vị cay đặc biệt, phủ bắp cải trộn và dưa chuột muối trong bánh mì brioche.",
              "tl": "Pinritong dibdib ng manok na may coleslaw at pickles sa brioche bun."
            },
            "price": 13.95,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "Spicy fried chicken sandwich",
              "es": "Sándwich de pollo frito picante",
              "zh-CN": "招牌热辣鸡肉汉堡",
              "vi": "Sandwich gà chiên cay",
              "tl": "Spicy fried chicken sandwich"
            }
          },
          {
            "id": "classic-smash-burger",
            "name": {
              "en": "Classic Smash Burger (Single)",
              "es": "Hamburguesa Smash Clásica (Sencilla)",
              "zh-CN": "经典压制牛肉汉堡（单层）",
              "vi": "Burger thịt bò ép cổ điển (Đơn)",
              "tl": "Classic Smash Burger (Single)"
            },
            "description": {
              "en": "Smashed beef patty with melted American cheese, caramelized onions, and special sauce on a toasted bun.",
              "es": "Carne de res aplastada con queso americano fundido, cebollas caramelizadas y salsa especial en pan tostado.",
              "zh-CN": "压制牛肉饼配融化美式奶酪、焦糖洋葱及秘制酱料，夹于烤面包中。",
              "vi": "Thịt bò ép áp chảo với phô mai Mỹ chảy, hành tây caramel và sốt đặc biệt trên bánh mì nướng.",
              "tl": "Smashed beef patty na may American cheese, caramelized onions, at special sauce."
            },
            "price": 10.95,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "Classic smash burger with cheese",
              "es": "Hamburguesa smash clásica con queso",
              "zh-CN": "经典压制牛肉汉堡",
              "vi": "Burger bò ép phô mai",
              "tl": "Classic smash burger with cheese"
            }
          },
          {
            "id": "double-smash-burger",
            "name": {
              "en": "Double Smash Burger",
              "es": "Hamburguesa Smash Doble",
              "zh-CN": "双层压制牛肉汉堡",
              "vi": "Burger thịt bò ép đôi",
              "tl": "Double Smash Burger"
            },
            "description": {
              "en": "Two smashed beef patties, double American cheese, pickles, onions, and house sauce.",
              "es": "Dos carnes de res aplastadas, doble queso americano, pepinillos, cebollas y salsa de la casa.",
              "zh-CN": "双层压制牛肉饼，双倍美式奶酪、酸黄瓜、洋葱及秘制酱料。",
              "vi": "Hai lớp thịt bò ép, gấp đôi phô mai Mỹ, dưa chuột muối, hành tây và sốt nhà làm.",
              "tl": "Dalawang smashed beef patties, double American cheese, pickles, at house sauce."
            },
            "price": 13.95,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "Double patty smash burger",
              "es": "Hamburguesa smash de doble carne",
              "zh-CN": "双层压制牛肉汉堡",
              "vi": "Burger bò ép đôi",
              "tl": "Double patty smash burger"
            }
          }
        ]
      },
      {
        "id": "rice-and-noodles",
        "name": {
          "en": "Rice & Noodles",
          "es": "Arroz y Fideos",
          "zh-CN": "米饭与面食",
          "vi": "Cơm & Mì",
          "tl": "Kanin at Noodles"
        },
        "items": [
          {
            "id": "spicy-garlic-noodles",
            "name": {
              "en": "Spicy Garlic Noodles",
              "es": "Fideos picantes con ajo",
              "zh-CN": "香辣蒜香面",
              "vi": "Mì tỏi ớt cay",
              "tl": "Maanghang na Garlic Noodles"
            },
            "description": {
              "en": "Tossed wheat noodles in a savory, spicy garlic and chili oil sauce with scallions.",
              "es": "Fideos de trigo mezclados en una salsa sabrosa y picante de ajo y aceite de chile con cebollino.",
              "zh-CN": "小麦面条拌入香辣大蒜辣椒油酱汁，撒上葱花。",
              "vi": "Mì trộn sốt tỏi ớt cay thơm đặc trưng với hành lá.",
              "tl": "Wheat noodles sa masarap at maanghang na garlic at chili oil sauce."
            },
            "price": 9.95,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": {
              "en": "Spicy garlic noodles",
              "es": "Fideos picantes con ajo",
              "zh-CN": "香辣蒜香面",
              "vi": "Mì tỏi ớt cay",
              "tl": "Spicy garlic noodles"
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
              "en": "Wok-fried jasmine rice with tender chicken pieces, eggs, carrots, peas, and green onions.",
              "es": "Arroz jazmín salteado al wok con trozos de pollo tierno, huevos, zanahorias, guisantes y cebollas verdes.",
              "zh-CN": "茉莉香米大火翻炒鸡肉丁、鸡蛋、胡萝卜、豌豆与葱花。",
              "vi": "Cơm hoa nhài chiên chảo với thịt gà mềm, trứng, cà rốt, đậu Hà Lan và hành lá.",
              "tl": "Wok-fried jasmine rice na may malambot na manok, itlog, carrots, at peas."
            },
            "price": 12.95,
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
              "en": "Classic wok-tossed fried rice with succulent shrimp, eggs, and mixed vegetables.",
              "es": "Arroz frito clásico salteado al wok con camarones jugosos, huevos y verduras mixtas.",
              "zh-CN": "经典大火炒饭，配多汁虾仁、鸡蛋和什锦蔬菜。",
              "vi": "Cơm chiên tôm truyền thống với tôm tươi, trứng và rau củ.",
              "tl": "Klasikong fried rice na may hipon, itlog, at mga gulay."
            },
            "price": 14.95,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "Shrimp fried rice",
              "es": "Arroz frito con camarones",
              "zh-CN": "虾仁炒饭",
              "vi": "Cơm chiên tôm",
              "tl": "Shrimp fried rice"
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
          "tl": "Mga Paboritong Side"
        },
        "items": [
          {
            "id": "seasoned-french-fries",
            "name": {
              "en": "Seasoned French Fries",
              "es": "Papas fritas sazonadas",
              "zh-CN": "调味炸薯条",
              "vi": "Khoai tây chiên tẩm gia vị",
              "tl": "Seasoned French Fries"
            },
            "description": {
              "en": "Crispy golden french fries dusted with our signature house spice blend.",
              "es": "Papas fritas doradas y crujientes espolvoreadas con nuestra mezcla de especias de la casa.",
              "zh-CN": "金黄酥脆薯条，撒上本店招牌秘制香料粉。",
              "vi": "Khoai tây chiên vàng giòn rắc hỗn hợp gia vị đặc biệt.",
              "tl": "Gintong malutong na french fries na may house spice blend."
            },
            "price": 4.95,
            "dietaryTags": [
              "vegetarian",
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": {
              "en": "Seasoned french fries",
              "es": "Papas fritas sazonadas",
              "zh-CN": "调味炸薯条",
              "vi": "Khoai tây chiên tẩm gia vị",
              "tl": "Seasoned french fries"
            }
          },
          {
            "id": "cajun-fries",
            "name": {
              "en": "Cajun Fries",
              "es": "Papas fritas estilo Cajun",
              "zh-CN": "卡真风味薯条",
              "vi": "Khoai tây chiên kiểu Cajun",
              "tl": "Cajun Fries"
            },
            "description": {
              "en": "Crispy fries tossed in a bold, savory Cajun seasoning.",
              "es": "Papas fritas crujientes con un condimento Cajun audaz y sabroso.",
              "zh-CN": "酥脆薯条，裹上浓郁惹味的卡真调味料。",
              "vi": "Khoai tây chiên giòn xóc gia vị Cajun đậm đà.",
              "tl": "Malutong na fries na may Cajun seasoning."
            },
            "price": 5.5,
            "dietaryTags": [
              "vegetarian",
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": {
              "en": "Cajun seasoned fries",
              "es": "Papas fritas sazonadas estilo Cajun",
              "zh-CN": "卡真风味薯条",
              "vi": "Khoai tây chiên Cajun",
              "tl": "Cajun seasoned fries"
            }
          },
          {
            "id": "coleslaw",
            "name": {
              "en": "Coleslaw",
              "es": "Ensalada de repollo (Coleslaw)",
              "zh-CN": "凉拌卷心菜沙拉",
              "vi": "Bắp cải trộn",
              "tl": "Coleslaw"
            },
            "description": {
              "en": "Freshly shredded cabbage and carrots in a creamy, tangy house dressing.",
              "es": "Repollo y zanahorias rallados frescos en un aderezo cremoso y acidito de la casa.",
              "zh-CN": "新鲜手切卷心菜与胡萝卜丝，配秘制奶香酸甜酱汁。",
              "vi": "Bắp cải và cà rốt bào tươi trộn sốt kem chua ngọt đặc trưng.",
              "tl": "Sariwang ginayat na repolyo at carrots sa creamy at tangy dressing."
            },
            "price": 3.95,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": {
              "en": "Fresh coleslaw side",
              "es": "Acompañamiento de ensalada de repollo fresca",
              "zh-CN": "凉拌卷心菜沙拉",
              "vi": "Bắp cải trộn",
              "tl": "Fresh coleslaw side"
            }
          },
          {
            "id": "steamed-jasmine-rice",
            "name": {
              "en": "Steamed Jasmine Rice",
              "es": "Arroz jazmín al vapor",
              "zh-CN": "蒸茉莉香米饭",
              "vi": "Cơm trắng hoa nhài",
              "tl": "Steamed Jasmine Rice"
            },
            "description": {
              "en": "Fluffy, aromatic steamed jasmine rice.",
              "es": "Arroz jazmín al vapor esponjoso y aromático.",
              "zh-CN": "松软芳香的蒸茉莉香米饭。",
              "vi": "Cơm trắng hoa nhài thơm dẻo.",
              "tl": "Malambot at mabangong steamed jasmine rice."
            },
            "price": 2.5,
            "dietaryTags": [
              "vegetarian",
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": {
              "en": "Bowl of steamed jasmine rice",
              "es": "Tazón de arroz jazmín al vapor",
              "zh-CN": "蒸茉莉香米饭",
              "vi": "Chén cơm trắng hoa nhài",
              "tl": "Bowl of steamed jasmine rice"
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
            "id": "churros-with-chocolate-sauce",
            "name": {
              "en": "Churros with Chocolate Sauce",
              "es": "Churros con salsa de chocolate",
              "zh-CN": "西班牙油条配巧克力酱",
              "vi": "Bánh churros sốt sô cô la",
              "tl": "Churros na may Chocolate Sauce"
            },
            "description": {
              "en": "Crispy fried dough pastries dusted with cinnamon sugar, served with warm chocolate dipping sauce.",
              "es": "Pasteles de masa frita crujientes espolvoreados con azúcar y canela, servidos con salsa de chocolate tibia.",
              "zh-CN": "酥脆炸面团糕点，撒上肉桂糖粉，配温热巧克力沾酱。",
              "vi": "Bánh bột chiên giòn rắc đường quế, ăn kèm sốt sô cô la ấm.",
              "tl": "Malutong na pinritong pastries na may cinnamon sugar at warm chocolate dip."
            },
            "price": 6.95,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": {
              "en": "Churros with chocolate sauce",
              "es": "Churros con salsa de chocolate",
              "zh-CN": "西班牙油条配巧克力酱",
              "vi": "Bánh churros sô cô la",
              "tl": "Churros with chocolate sauce"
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
            "id": "thai-iced-tea",
            "name": {
              "en": "Thai Iced Tea",
              "es": "Té helado tailandés",
              "zh-CN": "泰式冰奶茶",
              "vi": "Trà sữa thái đá",
              "tl": "Thai Iced Tea"
            },
            "description": {
              "en": "Sweet and creamy brewed Thai black tea topped with evaporated milk.",
              "es": "Té negro tailandés infundido, dulce y cremoso, cubierto con leche evaporada.",
              "zh-CN": "香甜浓郁的泰式红茶，顶部淋上淡奶。",
              "vi": "Trà đen Thái pha ngọt ngậy, phủ sữa đặc hoặc sữa bay hơi.",
              "tl": "Matamis at creamy na Thai black tea na may gatas sa ibabaw."
            },
            "price": 4.5,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": {
              "en": "Glass of Thai iced tea",
              "es": "Vaso de té helado tailandés",
              "zh-CN": "泰式冰奶茶",
              "vi": "Ly trà sữa thái đá",
              "tl": "Glass of Thai iced tea"
            }
          },
          {
            "id": "vietnamese-iced-coffee",
            "name": {
              "en": "Vietnamese Iced Coffee",
              "es": "Café helado vietnamita",
              "zh-CN": "越南冰咖啡",
              "vi": "Cà phê sữa đá",
              "tl": "Vietnamese Iced Coffee"
            },
            "description": {
              "en": "Strong dark roast coffee dripped over sweetened condensed milk and served over ice.",
              "es": "Café de tueste oscuro fuerte goteado sobre leche condensada azucarada y servido con hielo.",
              "zh-CN": "浓郁深烘焙咖啡滴漏在甜炼乳上，加冰块饮用。",
              "vi": "Cà phê rang đậm pha phin nhỏ giọt với sữa đặc có đường, dùng với đá.",
              "tl": "Matapang na dark roast coffee na may condensed milk at yelo."
            },
            "price": 4.95,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": {
              "en": "Vietnamese iced coffee with condensed milk",
              "es": "Café helado vietnamita con leche condensada",
              "zh-CN": "越南冰咖啡",
              "vi": "Cà phê sữa đá",
              "tl": "Vietnamese iced coffee with condensed milk"
            }
          },
          {
            "id": "bottled-water",
            "name": {
              "en": "Bottled Water",
              "es": "Agua embotellada",
              "zh-CN": "瓶装水",
              "vi": "Nước suối đóng chai",
              "tl": "Bottled Water"
            },
            "description": {
              "en": "Purified bottled drinking water.",
              "es": "Agua potable embotellada purificada.",
              "zh-CN": "纯净瓶装饮用水。",
              "vi": "Nước suối tinh khiết đóng chai.",
              "tl": "Purified bottled water."
            },
            "price": 2,
            "dietaryTags": [
              "vegetarian",
              "gluten-free"
            ],
            "imageUrl": null,
            "imageAlt": {
              "en": "Bottled water",
              "es": "Agua embotellada",
              "zh-CN": "瓶装水",
              "vi": "Nước đóng chai",
              "tl": "Bottled water"
            }
          }
        ]
      }
    ]
  },
  {
    "id": "banh-mi-tau-bay-houston",
    "name": "Banh Mi Tau Bay",
    "city": "Houston",
    "state": "TX",
    "neighborhood": "Chinatown / Bellaire",
    "zip": "77072",
    "address": "11360 Bellaire Blvd #820, Houston, TX 77072",
    "phone": "(281) 988-8888",
    "openingHours": {
      "mon": {
        "open": "08:00",
        "close": "18:00"
      },
      "tue": {
        "open": "08:00",
        "close": "18:00"
      },
      "wed": {
        "open": "08:00",
        "close": "18:00"
      },
      "thu": {
        "open": "08:00",
        "close": "18:00"
      },
      "fri": {
        "open": "08:00",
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
    "sourceUrl": "https://www.facebook.com/pages/Banh-Mi-Tau-Bay/111535492211520",
    "isPlaceholder": false,
    "categories": [
      {
        "id": "banh-mi",
        "name": {
          "en": "Banh Mi (Vietnamese Sandwiches)",
          "es": "Banh Mi (Sándwiches vietnamitas)",
          "zh-CN": "越南法式三明治",
          "vi": "Bánh Mì",
          "tl": "Banh Mi (Vietnamese Sandwiches)"
        },
        "items": [
          {
            "id": "banh-mi-dac-biet",
            "name": {
              "en": "Special Combination Banh Mi",
              "es": "Banh Mi Especial Combinado",
              "zh-CN": "招牌特制越南三明治",
              "vi": "Bánh Mì Đặc Biệt",
              "tl": "Special Combination Banh Mi"
            },
            "description": {
              "en": "Vietnamese baguette filled with assorted cold cuts, pate, mayonnaise, pickled daikon and carrot, cucumbers, and cilantro.",
              "es": "Baguette vietnamita rellena de embutidos surtidos, paté, mayonesa, nabo y zanahoria encurtidos, pepinos y cilantro.",
              "zh-CN": "越南法式长包，内含各种冷切肉、肝酱、蛋黄酱、腌萝卜丝、胡萝卜丝、黄瓜和香菜。",
              "vi": "Bánh mì kẹp thịt nguội, chả lụa, patê, sốt mayonnaise, đồ chua, dưa leo và ngò rí.",
              "tl": "Vietnamese baguette na may iba't ibang cold cuts, pate, mayonnaise, atsara, pipino, at cilantro."
            },
            "price": 5,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "Special combination banh mi sandwich",
              "es": "Sándwich banh mi especial combinado",
              "zh-CN": "招牌特制越南三明治",
              "vi": "Bánh mì đặc biệt",
              "tl": "Special combination banh mi sandwich"
            }
          },
          {
            "id": "banh-mi-thit-nuong",
            "name": {
              "en": "Grilled Pork Banh Mi",
              "es": "Banh Mi de Cerdo Asado",
              "zh-CN": "烤猪肉越南三明治",
              "vi": "Bánh Mì Thịt Nướng",
              "tl": "Grilled Pork Banh Mi"
            },
            "description": {
              "en": "Baguette filled with marinated grilled pork, fresh herbs, pickled vegetables, and savory sauce.",
              "es": "Baguette rellena de cerdo asado marinado, hierbas frescas, verduras encurtidas y salsa sabrosa.",
              "zh-CN": "法式长包配腌制烤猪肉、新鲜香草、腌菜和特色酱汁。",
              "vi": "Bánh mì kẹp thịt nướng sả, rau thơm, đồ chua và nước sốt.",
              "tl": "Baguette na may inihaw na baboy, sariwang damo, atsara, at masasarap na sarsa."
            },
            "price": 5,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "Grilled pork banh mi sandwich",
              "es": "Sándwich banh mi de cerdo asado",
              "zh-CN": "烤猪肉越南三明治",
              "vi": "Bánh mì thịt nướng",
              "tl": "Grilled pork banh mi sandwich"
            }
          },
          {
            "id": "banh-mi-ga-nuong",
            "name": {
              "en": "Grilled Chicken Banh Mi",
              "es": "Banh Mi de Pollo Asado",
              "zh-CN": "烤鸡肉越南三明治",
              "vi": "Bánh Mì Gà Nướng",
              "tl": "Grilled Chicken Banh Mi"
            },
            "description": {
              "en": "Savory grilled chicken breast pieces in a crispy crust baguette with fresh herbs and pickled vegetables.",
              "es": "Trozos de pechuga de pollo asada sabrosa en una baguette crujiente con hierbas frescas y verduras encurtidas.",
              "zh-CN": "香烤鸡胸肉配酥脆法式长包、新鲜香草和腌菜。",
              "vi": "Bánh mì kẹp gà nướng thơm ngon, rau thơm và đồ chua.",
              "tl": "Malinamnam na inihaw na manok sa malutong na baguette na may mga sariwang damo at atsara."
            },
            "price": 5,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "Grilled chicken banh mi sandwich",
              "es": "Sándwich banh mi de pollo asado",
              "zh-CN": "烤鸡肉越南三明治",
              "vi": "Bánh mì gà nướng",
              "tl": "Grilled chicken banh mi sandwich"
            }
          },
          {
            "id": "banh-mi-cha-lua",
            "name": {
              "en": "Pork Roll Banh Mi",
              "es": "Banh Mi de Rollo de Cerdo (Cha Lua)",
              "zh-CN": "扎肉越南三明治",
              "vi": "Bánh Mì Chả Lụa",
              "tl": "Pork Roll Banh Mi"
            },
            "description": {
              "en": "Traditional Vietnamese pork roll slices stuffed in a crispy baguette with house mayo and fresh vegetables.",
              "es": "Rebanadas de rollo de cerdo vietnamita tradicional en una baguette crujiente con mayonesa casera y verduras frescas.",
              "zh-CN": "传统越南扎肉片，夹在酥脆法式长包中，配自制蛋黄酱和新鲜蔬菜。",
              "vi": "Bánh mì kẹp chả lụa truyền thống với bơ mayonnaise nhà làm và rau tươi.",
              "tl": "Tradisyonal na hiwa ng Vietnamese pork roll sa malutong na baguette na may mayonesa at sariwang gulay."
            },
            "price": 5,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "Pork roll banh mi sandwich",
              "es": "Sándwich banh mi de rollo de cerdo",
              "zh-CN": "扎肉越南三明治",
              "vi": "Bánh mì chả lụa",
              "tl": "Pork roll banh mi sandwich"
            }
          },
          {
            "id": "banh-mi-xiu-mai",
            "name": {
              "en": "Meatball Banh Mi",
              "es": "Banh Mi de Albóndigas",
              "zh-CN": "肉丸越南三明治",
              "vi": "Bánh Mì Xíu Mại",
              "tl": "Meatball Banh Mi"
            },
            "description": {
              "en": "Pork meatballs simmered in a rich tomato-based sauce, served inside a warm crispy baguette.",
              "es": "Albóndigas de cerdo cocinadas a fuego lento en una rica salsa a base de tomate, servidas dentro de una baguette crujiente.",
              "zh-CN": "猪肉丸炖入浓郁番茄酱汁中，夹在温热酥脆的法式长包内。",
              "vi": "Xíu mại sốt cà chua đậm đà kẹp trong bánh mì nóng giòn.",
              "tl": "Meatballs ng baboy sa masaganang sarsa ng kamatis, nakapaloob sa mainit at malutong na baguette."
            },
            "price": 5,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "Meatball banh mi sandwich",
              "es": "Sándwich banh mi de albóndigas",
              "zh-CN": "肉丸越南三明治",
              "vi": "Bánh mì xíu mại",
              "tl": "Meatball banh mi sandwich"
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
          "vi": "Đồ Uống",
          "tl": "Mga Inumin"
        },
        "items": [
          {
            "id": "vietnamese-iced-coffee",
            "name": {
              "en": "Vietnamese Iced Coffee (Ca Phe Sua Da)",
              "es": "Café helado vietnamita",
              "zh-CN": "越南冰滴炼乳咖啡",
              "vi": "Cà Phê Sữa Đá",
              "tl": "Vietnamese Iced Coffee"
            },
            "description": {
              "en": "Strong dark roast coffee brewed with a drip filter, combined with sweetened condensed milk and served over ice.",
              "es": "Café oscuro fuerte preparado con filtro de goteo, combinado con leche condensada azucarada y servido con hielo.",
              "zh-CN": "浓郁深焙滴漏咖啡，搭配香甜炼乳，冰爽可口。",
              "vi": "Cà phê phin đậm đà kết hợp với sữa đặc có đường, phục vụ với đá lạnh.",
              "tl": "Malakas na dark roast coffee na hinaluan ng condensed milk at yelo."
            },
            "price": 4,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": {
              "en": "Vietnamese iced coffee with condensed milk",
              "es": "Café helado vietnamita con leche condensada",
              "zh-CN": "越南冰炼乳咖啡",
              "vi": "Cà phê sữa đá",
              "tl": "Vietnamese iced coffee"
            }
          },
          {
            "id": "vietnamese-hot-coffee",
            "name": {
              "en": "Vietnamese Hot Coffee (Ca Phe Sua Nong)",
              "es": "Café caliente vietnamita",
              "zh-CN": "越南热炼乳咖啡",
              "vi": "Cà Phê Sữa Nóng",
              "tl": "Vietnamese Hot Coffee"
            },
            "description": {
              "en": "Traditional dark drip coffee mixed with sweet condensed milk served warm.",
              "es": "Café tradicional de goteo oscuro mezclado con leche condensada dulce servido caliente.",
              "zh-CN": "传统深焙滴漏咖啡混合香甜炼乳，温热饮用。",
              "vi": "Cà phê phin truyền thống pha sữa đặc dùng nóng.",
              "tl": "Tradisyonal na hot drip coffee na may condensed milk."
            },
            "price": 4,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": {
              "en": "Vietnamese hot coffee with condensed milk",
              "es": "Café caliente vietnamita con leche condensada",
              "zh-CN": "越南热炼乳咖啡",
              "vi": "Cà phê sữa nóng",
              "tl": "Vietnamese hot coffee"
            }
          },
          {
            "id": "soy-bean-milk",
            "name": {
              "en": "Soy Bean Milk (Sua Dau Nanh)",
              "es": "Leche de soya",
              "zh-CN": "豆浆",
              "vi": "Sữa Đậu Nành",
              "tl": "Soy Bean Milk"
            },
            "description": {
              "en": "Freshly prepared sweet soy milk beverage.",
              "es": "Bebida de leche de soya dulce recién preparada.",
              "zh-CN": "新鲜现制的香甜豆浆饮料。",
              "vi": "Sữa đậu nành nguyên chất thơm ngon.",
              "tl": "Sariwang gawa na matamis na soy milk."
            },
            "price": 2.5,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": {
              "en": "Fresh soy bean milk",
              "es": "Leche de soya fresca",
              "zh-CN": "新鲜豆浆",
              "vi": "Sữa đậu nành",
              "tl": "Fresh soy bean milk"
            }
          },
          {
            "id": "pennywort-drink",
            "name": {
              "en": "Pennywort Drink (Nuoc Rau Ma)",
              "es": "Bebida de centella asiática",
              "zh-CN": "积雪草汁",
              "vi": "Nước Rau Má",
              "tl": "Pennywort Drink"
            },
            "description": {
              "en": "Refreshing herbal pennywort juice, known for its cooling properties.",
              "es": "Refrescante jugo de centella asiática, conocido por sus propiedades refrescantes.",
              "zh-CN": "清爽的草本积雪草汁，具有清热解暑功效。",
              "vi": "Nước rau má tươi mát, thanh nhiệt giải độc.",
              "tl": "Naka-refresh na herbal pennywort juice."
            },
            "price": 3.5,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": {
              "en": "Refreshing pennywort drink",
              "es": "Bebida refrescante de centella asiática",
              "zh-CN": "清爽积雪草汁",
              "vi": "Nước rau má",
              "tl": "Pennywort drink"
            }
          }
        ]
      }
    ]
  },
  {
    "id": "sinh-sinh-restaurant-houston",
    "name": "Sinh Sinh Restaurant",
    "city": "Houston",
    "state": "TX",
    "neighborhood": "Chinatown / Bellaire",
    "zip": "77036",
    "address": "9788 Bellaire Blvd, Houston, TX 77036",
    "phone": "(713) 271-5688",
    "openingHours": {
      "mon": {
        "open": "10:00",
        "close": "22:00"
      },
      "tue": {
        "open": "10:00",
        "close": "22:00"
      },
      "wed": {
        "open": "10:00",
        "close": "22:00"
      },
      "thu": {
        "open": "10:00",
        "close": "22:00"
      },
      "fri": {
        "open": "10:00",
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
    "sourceUrl": "https://www.facebook.com/pages/Sinh-Sinh-Restaurant/115714398457315",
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
              "es": "Rollo Primavera de Cerdo",
              "zh-CN": "猪肉春卷",
              "vi": "Chả giò",
              "tl": "Lumpiang Shanghai"
            },
            "description": {
              "en": "Crispy fried spring rolls stuffed with seasoned pork and vegetables.",
              "es": "Rollitos primavera fritos y crujientes rellenos de cerdo sazonado y verduras.",
              "zh-CN": "香酥猪肉蔬菜春卷。",
              "vi": "Chả giò chiên giòn nhân thịt heo và rau củ.",
              "tl": "Malutong na lumpiang prito na may palamnan ng baboy at mga gulay."
            },
            "price": 6.5,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "Crispy pork spring rolls",
              "es": "Rollo primavera de cerdo crujientes",
              "zh-CN": "香酥春卷",
              "vi": "Chả giò giòn",
              "tl": "Malutong na lumpiang baboy"
            }
          },
          {
            "id": "steamed-dumplings",
            "name": {
              "en": "Steamed Pork Dumplings",
              "es": "Dumplings de Cerdo al Vapor",
              "zh-CN": "蒸猪肉饺",
              "vi": "Há cảo / Bánh xếp hấp",
              "tl": "Steamed Pork Dumplings"
            },
            "description": {
              "en": "Delicate steamed dumplings filled with pork and savory broth.",
              "es": "Delicados dumplings al vapor rellenos de cerdo y caldo sabroso.",
              "zh-CN": "鲜美多汁的蒸猪肉饺。",
              "vi": "Bánh xếp hấp nhân thịt heo thơm ngon.",
              "tl": "Masasarap na steamed dumplings na may palamnan ng baboy."
            },
            "price": 7.95,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "Steamed pork dumplings",
              "es": "Dumplings de cerdo al vapor",
              "zh-CN": "蒸猪肉饺",
              "vi": "Bánh xếp hấp",
              "tl": "Steamed pork dumplings"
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
              "es": "Sopa Agripicante",
              "zh-CN": "酸辣汤",
              "vi": "Súp chua cay",
              "tl": "Hot and Sour Soup"
            },
            "description": {
              "en": "Traditional soup with mushrooms, bamboo shoots, tofu, and a spicy-tangy broth.",
              "es": "Sopa tradicional con champiñones, brotes de bambú, tofu y un caldo picante y acidito.",
              "zh-CN": "传统酸辣汤，配有蘑菇、笋尖和豆腐。",
              "vi": "Súp truyền thống với nấm, măng, đậu hũ trong nước dùng chua cay.",
              "tl": "Tradisyonal na sabaw na may kabute, bamboo shoots, tofu, at maanghang-asim na sabaw."
            },
            "price": 4.5,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": {
              "en": "Hot and sour soup bowl",
              "es": "Tazón de sopa agripicante",
              "zh-CN": "酸辣汤",
              "vi": "Tô súp chua cay",
              "tl": "Hot and sour soup bowl"
            }
          },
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
              "en": "Clear broth filled with delicate pork wontons and fresh scallions.",
              "es": "Caldo claro relleno de delicados wontons de cerdo y cebollino fresco.",
              "zh-CN": "清汤云吞，撒有新鲜葱花。",
              "vi": "Nước dùng thanh trong với hoành thánh nhân thịt heo và hành lá tươi.",
              "tl": "Malinaw na sabaw na may pino at masarap na pork wontons at sariwang sibuyas."
            },
            "price": 4.95,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "Wonton soup with pork dumplings",
              "es": "Sopa wonton con dumplings de cerdo",
              "zh-CN": "云吞汤",
              "vi": "Súp hoành thánh",
              "tl": "Wonton soup"
            }
          }
        ]
      },
      {
        "id": "seafood",
        "name": {
          "en": "Seafood Specialties",
          "es": "Especialidades de Mariscos",
          "zh-CN": "海鲜类",
          "vi": "Món hải sản đặc biệt",
          "tl": "Mga Espesyal na Seafood"
        },
        "items": [
          {
            "id": "salt-and-pepper-calamari",
            "name": {
              "en": "Salt and Pepper Calamari",
              "es": "Calamar a la Sal y Pimienta",
              "zh-CN": "椒盐鱿鱼",
              "vi": "Mực rang muối",
              "tl": "Salt and Pepper Calamari"
            },
            "description": {
              "en": "Crispy fried squid tossed with jalapeños, garlic, and cracked black pepper.",
              "es": "Calamar frito crujiente salteado con chiles jalapeños, ajo y pimienta negra triturada.",
              "zh-CN": "香酥鲜鱿，配以墨西哥辣椒、大蒜和黑胡椒。",
              "vi": "Mực chiên giòn xào với ớt jalapeño, tỏi và tiêu đen đập dập.",
              "tl": "Malutong na pusit na hinaluan ng jalapeños, bawang, at durog na itim na paminta."
            },
            "price": 18.95,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "Crispy salt and pepper calamari",
              "es": "Calamar a la sal y pimienta crujiente",
              "zh-CN": "椒盐鱿鱼",
              "vi": "Mực rang muối giòn",
              "tl": "Salt and pepper calamari"
            }
          },
          {
            "id": "ginger-and-scallion-lobster",
            "name": {
              "en": "Ginger and Scallion Lobster",
              "es": "Langosta al Jengibre y Cebollino",
              "zh-CN": "姜葱龙虾",
              "vi": "Tôm hùm xào gừng hành",
              "tl": "Ginger and Scallion Lobster"
            },
            "description": {
              "en": "Fresh lobster wok-fried with aromatic ginger, scallions, and a savory brown sauce.",
              "es": "Langosta fresca salteada al wok con jengibre aromático, cebollino y una sabrosa salsa marrón.",
              "zh-CN": "鲜活龙虾大火快炒，配以香葱、生姜与秘制酱汁。",
              "vi": "Tôm hùm tươi xào với gừng thơm, hành lá và sốt nâu đậm đà.",
              "tl": "Sariwang lobster na iginisa sa mabangong luya, sibuyas, at malinamnam na brown sauce."
            },
            "price": 38.95,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "Lobster with ginger and scallions",
              "es": "Langosta con jengibre y cebollino",
              "zh-CN": "姜葱龙虾",
              "vi": "Tôm hùm gừng hành",
              "tl": "Ginger and scallion lobster"
            }
          },
          {
            "id": "steamed-whole-fish",
            "name": {
              "en": "Steamed Whole Fish with Soy Sauce",
              "es": "Pescado Entero al Vapor con Salsa de Soja",
              "zh-CN": "清蒸整鱼",
              "vi": "Cá hấp xì dầu",
              "tl": "Steamed Whole Fish with Soy Sauce"
            },
            "description": {
              "en": "Fresh whole fish steamed to perfection, topped with ginger, scallions, and hot seasoned soy sauce.",
              "es": "Pescado entero fresco cocinado al vapor a la perfección, cubierto con jengibre, cebollino y salsa de soja caliente sazonada.",
              "zh-CN": "新鲜整鱼清蒸，淋上秘制豉油、生姜与葱丝。",
              "vi": "Cá tươi nguyên con hấp chín tới, phủ gừng, hành lá và xì dầu nóng.",
              "tl": "Sariwang buong isda na pinalambot sa steam, nilagyan ng luya, sibuyas, at mainit na toyo."
            },
            "price": 32.95,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "Steamed whole fish",
              "es": "Pescado entero al vapor",
              "zh-CN": "清蒸整鱼",
              "vi": "Cá hấp nguyên con",
              "tl": "Steamed whole fish"
            }
          }
        ]
      },
      {
        "id": "poultry",
        "name": {
          "en": "Poultry",
          "es": "Aves",
          "zh-CN": "家禽类",
          "vi": "Món gà và vịt",
          "tl": "Manok at Iba Pa"
        },
        "items": [
          {
            "id": "kung-pao-chicken",
            "name": {
              "en": "Kung Pao Chicken",
              "es": "Pollo Kung Pao",
              "zh-CN": "宫保鸡丁",
              "vi": "Gà Kung Pao",
              "tl": "Kung Pao Chicken"
            },
            "description": {
              "en": "Diced chicken wok-tossed with peanuts, vegetables, and dried chili peppers in a spicy sauce.",
              "es": "Pollo en trozos salteado al wok con cacahuetes, verduras y chiles secos en una salsa picante.",
              "zh-CN": "鸡丁与花生、蔬菜及干辣椒大火爆炒，香辣惹味。",
              "vi": "Gà cắt hạt lựu xào với đậu phộng, rau củ và ớt khô trong sốt cay.",
              "tl": "Manok na iginisa kasama ang mani, mga gulay, at tuyong sili sa maanghang na sarsa."
            },
            "price": 14.95,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "Kung pao chicken with peanuts",
              "es": "Pollo kung pao con cacahuetes",
              "zh-CN": "宫保鸡丁",
              "vi": "Gà kung pao đậu phộng",
              "tl": "Kung pao chicken"
            }
          },
          {
            "id": "general-tsos-chicken",
            "name": {
              "en": "General Tso's Chicken",
              "es": "Pollo del General Tso",
              "zh-CN": "左宗鸡",
              "vi": "Gà General Tso",
              "tl": "General Tso's Chicken"
            },
            "description": {
              "en": "Crispy chunks of chicken glazed in a sweet, tangy, and slightly spicy sauce.",
              "es": "Trozos de pollo crujientes glaseados en una salsa dulce, acidita y ligeramente picante.",
              "zh-CN": "外酥里嫩的鸡块，裹上甜酸微辣的酱汁。",
              "vi": "Gà chiên giòn phủ sốt ngọt, chua và hơi cay.",
              "tl": "Malutong na piraso ng manok na may matamis at medyo maanghang na sarsa."
            },
            "price": 15.5,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "General Tso's chicken",
              "es": "Pollo del General Tso",
              "zh-CN": "左宗鸡",
              "vi": "Gà General Tso",
              "tl": "General Tso's chicken"
            }
          },
          {
            "id": "roast-duck",
            "name": {
              "en": "Hong Kong Style Roast Duck",
              "es": "Pato Asado al Estilo Hong Kong",
              "zh-CN": "港式烧鸭",
              "vi": "Vịt quay kiểu Hồng Kông",
              "tl": "Hong Kong Style Roast Duck"
            },
            "description": {
              "en": "Juicy roasted duck with a crispy, fragrant skin, served with plum sauce.",
              "es": "Pato asado jugoso con piel crujiente y aromática, servido con salsa de ciruela.",
              "zh-CN": "皮脆肉嫩的港式烧鸭，配梅子酱。",
              "vi": "Vịt quay mọng nước với lớp da giòn thơm, ăn kèm sốt mận.",
              "tl": "Makatas na inihaw na itik na may malutong na balat, hinahain kasama ang plum sauce."
            },
            "price": 17.95,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "Roast duck slices",
              "es": "Rebanadas de pato asado",
              "zh-CN": "烧鸭",
              "vi": "Vịt quay",
              "tl": "Roast duck slices"
            }
          }
        ]
      },
      {
        "id": "beef-and-pork",
        "name": {
          "en": "Beef and Pork",
          "es": "Carne de Res y Cerdo",
          "zh-CN": "牛猪肉类",
          "vi": "Món bò và heo",
          "tl": "Baka at Baboy"
        },
        "items": [
          {
            "id": "beef-with-broccoli",
            "name": {
              "en": "Beef with Broccoli",
              "es": "Carne de Res con Brócoli",
              "zh-CN": "芥兰牛肉",
              "vi": "Bò xào bông cải xanh",
              "tl": "Beef with Broccoli"
            },
            "description": {
              "en": "Tender beef slices stir-fried with fresh broccoli florets in a savory brown garlic sauce.",
              "es": "Trozos tiernos de carne de res salteados con floretes de brócoli fresco en una sabrosa salsa de ajo.",
              "zh-CN": "鲜嫩牛肉与新鲜西兰花大火爆炒，配浓郁蒜香酱汁。",
              "vi": "Thịt bò mềm xào với bông cải xanh tươi trong sốt tỏi đậm đà.",
              "tl": "Malambot na hiwa ng baka na iginisa kasama ang sariwang broccoli sa masarap na sarsa ng bawang."
            },
            "price": 15.5,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "Beef stir-fried with broccoli",
              "es": "Carne de res salteada con brócoli",
              "zh-CN": "芥兰牛肉",
              "vi": "Thịt bò xào bông cải xanh",
              "tl": "Beef with broccoli"
            }
          },
          {
            "id": "mongolian-beef",
            "name": {
              "en": "Mongolian Beef",
              "es": "Carne de Res Mongol",
              "zh-CN": "蒙古牛肉",
              "vi": "Bò xào phong cách Mông Cổ",
              "tl": "Mongolian Beef"
            },
            "description": {
              "en": "Stir-fried beef with scallions and onions in a sweet, savory brown glaze over crispy rice noodles.",
              "es": "Carne de res salteada con cebollino y cebollas en un glaseado marrón dulce y sabroso sobre fideos de arroz crujientes.",
              "zh-CN": "葱爆蒙古牛肉，铺在香脆米粉上。",
              "vi": "Thịt bò xào hành lá và hành tây trong sốt nâu ngọt đậm đà trên nền mì gạo giòn.",
              "tl": "Iginisang baka na may sibuyas sa matamis na brown sauce sa ibabaw ng malutong na noodles."
            },
            "price": 16.5,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "Mongolian beef with scallions",
              "es": "Carne de res mongol con cebollino",
              "zh-CN": "蒙古牛肉",
              "vi": "Bò Mông Cổ hành lá",
              "tl": "Mongolian beef"
            }
          },
          {
            "id": "sweet-and-sour-pork",
            "name": {
              "en": "Sweet and Sour Pork",
              "es": "Cerdo Agridulce",
              "zh-CN": "咕噜肉",
              "vi": "Thịt heo xào chua ngọt",
              "tl": "Sweet and Sour Pork"
            },
            "description": {
              "en": "Crispy battered pork tossed with bell peppers, onions, pineapple, and a sweet and sour glaze.",
              "es": "Cerdo empanizado crujiente salteado con pimientos, cebollas, piña y un glaseado agridulce.",
              "zh-CN": "外酥里嫩的古老肉，配彩椒、洋葱和菠萝。",
              "vi": "Thịt heo tẩm bột chiên giòn xào với ớt chuông, hành tây, dứa và sốt chua ngọt.",
              "tl": "Pinritong baboy na may bell peppers, sibuyas, pinya, at matamis at maasim na sarsa."
            },
            "price": 14.5,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "Sweet and sour pork chunks",
              "es": "Trozos de cerdo agridulce",
              "zh-CN": "咕噜肉",
              "vi": "Thịt heo chua ngọt",
              "tl": "Sweet and sour pork"
            }
          }
        ]
      },
      {
        "id": "noodles-and-rice",
        "name": {
          "en": "Noodles and Rice",
          "es": "Fideos y Arroz",
          "zh-CN": "面饭类",
          "vi": "Mì và cơm chiên",
          "tl": "Noodles at Kanin"
        },
        "items": [
          {
            "id": "house-special-fried-rice",
            "name": {
              "en": "House Special Fried Rice",
              "es": "Arroz Frito Especial de la Casa",
              "zh-CN": "招牌炒饭",
              "vi": "Cơm chiên đặc biệt",
              "tl": "House Special Fried Rice"
            },
            "description": {
              "en": "Wok-fried rice tossed with chicken, beef, shrimp, eggs, and mixed vegetables.",
              "es": "Arroz frito al wok con pollo, carne de res, camarones, huevos y verduras mixtas.",
              "zh-CN": "经典招牌炒饭，配鸡肉、牛肉、虾仁、鸡蛋和杂菜。",
              "vi": "Cơm chiên chảo với thịt gà, thịt bò, tôm, trứng và rau củ.",
              "tl": "Kanin na iginisa sa wok na may manok, baka, hipon, itlog, at mga gulay."
            },
            "price": 13.95,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "House special fried rice",
              "es": "Arroz frito especial de la casa",
              "zh-CN": "招牌炒饭",
              "vi": "Cơm chiên đặc biệt",
              "tl": "House special fried rice"
            }
          },
          {
            "id": "chow-mein",
            "name": {
              "en": "House Special Chow Mein",
              "es": "Chow Mein Especial de la Casa",
              "zh-CN": "招牌炒面",
              "vi": "Mì xào giòn đặc biệt",
              "tl": "House Special Chow Mein"
            },
            "description": {
              "en": "Stir-fried egg noodles with assorted meats and crisp fresh vegetables in a light savory sauce.",
              "es": "Fideos de huevo salteados con carnes surtidas y verduras frescas crujientes en una salsa ligera y sabrosa.",
              "zh-CN": "广式杂锦炒面，配鲜美肉类和爽脆蔬菜。",
              "vi": "Mì trứng xào với các loại thịt và rau củ tươi trong sốt thơm.",
              "tl": "Iginisang egg noodles na may iba't ibang uri ng karne at sariwang gulay."
            },
            "price": 14.5,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "Chow mein noodles with meat and vegetables",
              "es": "Fideos chow mein con carne y verduras",
              "zh-CN": "炒面",
              "vi": "Mì xào rau củ thịt",
              "tl": "Chow mein noodles"
            }
          },
          {
            "id": "singapore-rice-noodles",
            "name": {
              "en": "Singapore Rice Noodles",
              "es": "Fideos de Arroz al Estilo Singapur",
              "zh-CN": "星洲炒米粉",
              "vi": "Mì gạo xào Singapore",
              "tl": "Singapore Rice Noodles"
            },
            "description": {
              "en": "Thin rice vermicelli stir-fried with curry powder, barbecued pork, shrimp, peppers, and onions.",
              "es": "Fideos finos de arroz salteados con curry en polvo, cerdo asado, camarones, pimientos y cebollas.",
              "zh-CN": "极细米粉配咖喱粉、叉烧、虾仁和彩椒翻炒，香气四溢。",
              "vi": "Bún gạo xào bột cà ri với xá xíu, tôm, ớt chuông và hành tây.",
              "tl": "Manipis na rice vermicelli na iginisa sa curry powder, pritong baboy, hipon, at sili."
            },
            "price": 14.95,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "Singapore style rice noodles",
              "es": "Fideos de arroz al estilo Singapur",
              "zh-CN": "星洲炒米粉",
              "vi": "Mì gạo xào Singapore",
              "tl": "Singapore rice noodles"
            }
          }
        ]
      },
      {
        "id": "vegetables-tofu",
        "name": {
          "en": "Vegetables and Tofu",
          "es": "Verduras y Tofu",
          "zh-CN": "素菜豆腐类",
          "vi": "Rau củ và đậu hũ",
          "tl": "Mga Gulay at Tofu"
        },
        "items": [
          {
            "id": "mapo-tofu",
            "name": {
              "en": "Mapo Tofu (with Pork)",
              "es": "Mapo Tofu (con Cerdo)",
              "zh-CN": "麻婆豆腐",
              "vi": "Đậu hũ Mapo",
              "tl": "Mapo Tofu"
            },
            "description": {
              "en": "Soft tofu cubes and minced pork simmered in a spicy Sichuan chili and fermented bean sauce.",
              "es": "Cubos de tofu suave y cerdo picado cocinados a fuego lento en una salsa picante de chile y frijol fermentado.",
              "zh-CN": "麻辣鲜香的经典麻婆豆腐，配猪肉末。",
              "vi": "Đậu hũ non và thịt băm nấu trong sốt ớt Tứ Xuyên và đậu tương lên men.",
              "tl": "Malambot na tofu at giniling na baboy sa maanghang na sarsa ng Sichuan."
            },
            "price": 13.95,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "Mapo tofu in spicy sauce",
              "es": "Mapo tofu en salsa picante",
              "zh-CN": "麻婆豆腐",
              "vi": "Đậu hũ Mapo cay",
              "tl": "Mapo tofu"
            }
          },
          {
            "id": "chinese-broccoli-with-garlic",
            "name": {
              "en": "Chinese Broccoli with Garlic Sauce",
              "es": "Brócoli Chino con Salsa de Ajo",
              "zh-CN": "蒜蓉炒芥兰",
              "vi": "Cải làn xào tỏi",
              "tl": "Chinese Broccoli with Garlic Sauce"
            },
            "description": {
              "en": "Fresh Chinese broccoli (Gai Lan) quick-fried with aromatic garlic.",
              "es": "Brócoli chino fresco (Gai Lan) salteado rápidamente con ajo aromático.",
              "zh-CN": "爽脆芥兰大火清炒，蒜香浓郁。",
              "vi": "Cải làn tươi xào nhanh với tỏi thơm.",
              "tl": "Sariwang Chinese broccoli na iginisa sa mabangong bawang."
            },
            "price": 12.95,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": {
              "en": "Chinese broccoli with garlic",
              "es": "Brócoli chino con ajo",
              "zh-CN": "蒜蓉芥兰",
              "vi": "Cải làn xào tỏi",
              "tl": "Chinese broccoli"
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
            "id": "mango-pudding",
            "name": {
              "en": "Mango Pudding",
              "es": "Pudín de Mango",
              "zh-CN": "芒果布丁",
              "vi": "Pudding xoài",
              "tl": "Mango Pudding"
            },
            "description": {
              "en": "Smooth and creamy sweet mango pudding served chilled.",
              "es": "Pudín de mango dulce, suave y cremoso servido frío.",
              "zh-CN": "香滑清凉的芒果布丁。",
              "vi": "Pudding xoài ngọt ngào, mịn màng và mát lạnh.",
              "tl": "Malambot at malinamnam na mango pudding na malamig."
            },
            "price": 4.5,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": {
              "en": "Mango pudding dessert",
              "es": "Postre de pudín de mango",
              "zh-CN": "芒果布丁",
              "vi": "Pudding xoài",
              "tl": "Mango pudding dessert"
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
            "id": "boba-milk-tea",
            "name": {
              "en": "Boba Milk Tea",
              "es": "Té con Leche y Boba",
              "zh-CN": "珍珠奶茶",
              "vi": "Trà sữa trân châu",
              "tl": "Boba Milk Tea"
            },
            "description": {
              "en": "Classic black milk tea served with chewy tapioca pearls.",
              "es": "Té con leche negro clásico servido con perlas de tapioca masticables.",
              "zh-CN": "经典珍珠奶茶，Q弹珍珠。",
              "vi": "Trà sữa truyền thống kèm trân châu dai giòn.",
              "tl": "Klasikong milk tea na may kasamang malambot na tapioca pearls."
            },
            "price": 5.25,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": {
              "en": "Boba milk tea with tapioca pearls",
              "es": "Té con leche boba con perlas de tapioca",
              "zh-CN": "珍珠奶茶",
              "vi": "Trà sữa trân châu",
              "tl": "Boba milk tea"
            }
          },
          {
            "id": "hot-chinese-tea",
            "name": {
              "en": "Hot Chinese Tea",
              "es": "Té Chino Caliente",
              "zh-CN": "热茶",
              "vi": "Trà nóng Trung Hoa",
              "tl": "Hot Chinese Tea"
            },
            "description": {
              "en": "Pot of soothing traditional jasmine or oolong tea.",
              "es": "Tetera de relajante té tradicional de jazmín u oolong.",
              "zh-CN": "一壶温润解腻的茉莉花茶或乌龙茶。",
              "vi": "Bình trà hoa nhài hoặc ô long truyền thống ấm áp.",
              "tl": "Isang pitsa ng nakakarelaks na jasmine o oolong tea."
            },
            "price": 2.5,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": {
              "en": "Pot of hot Chinese tea",
              "es": "Tetera de té chino caliente",
              "zh-CN": "热茶",
              "vi": "Trà nóng",
              "tl": "Hot Chinese tea"
            }
          }
        ]
      }
    ]
  },
  {
    "id": "six-ping-bakery-houston",
    "name": "Six Ping Bakery",
    "city": "Houston",
    "state": "TX",
    "neighborhood": "Chinatown / Bellaire",
    "zip": "77036",
    "address": "9889 Bellaire Blvd #C305, Houston, TX 77036",
    "phone": "(713) 271-8822",
    "openingHours": {
      "mon": {
        "open": "09:30",
        "close": "20:00"
      },
      "tue": {
        "open": "09:30",
        "close": "20:00"
      },
      "wed": {
        "open": "09:30",
        "close": "20:00"
      },
      "thu": {
        "open": "09:30",
        "close": "20:00"
      },
      "fri": {
        "open": "09:30",
        "close": "20:30"
      },
      "sat": {
        "open": "09:30",
        "close": "20:30"
      },
      "sun": {
        "open": "09:30",
        "close": "20:00"
      }
    },
    "lastVerified": "2027-01-01",
    "sourceUrl": "https://www.sixpingbakery.com",
    "isPlaceholder": false,
    "categories": [
      {
        "id": "bakery-and-pastries",
        "name": {
          "en": "Bakery & Pastries",
          "es": "Panadería y Pasteles",
          "zh-CN": "烘焙糕点",
          "vi": "Bánh mì và Bánh ngọt",
          "tl": "Panaderya at Pastries"
        },
        "items": [
          {
            "id": "egg-tart",
            "name": {
              "en": "Egg Tart",
              "es": "Tarta de huevo",
              "zh-CN": "葡式蛋挞",
              "vi": "Bánh tart trứng",
              "tl": "Egg Tart"
            },
            "description": {
              "en": "Flaky puff pastry crust filled with a smooth, sweet egg custard.",
              "es": "Costra de hojaldre crujiente rellena de una crema de huevo suave y dulce.",
              "zh-CN": "酥脆的酥皮外壳，内填香甜嫩滑的蛋浆。",
              "vi": "Vỏ bánh ngàn lớp giòn xốp nhân kem trứng thơm ngọt.",
              "tl": "Malutong na pastry crust na may palaman na malambot at matamis na egg custard."
            },
            "price": 2.25,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": {
              "en": "Traditional egg tart with flaky crust",
              "es": "Tarta de huevo tradicional con costra de hojaldre",
              "zh-CN": "葡式蛋挞",
              "vi": "Bánh tart trứng truyền thống",
              "tl": "Tradisyonal na egg tart"
            }
          },
          {
            "id": "taro-bread",
            "name": {
              "en": "Taro Bread",
              "es": "Pan de taro",
              "zh-CN": "香芋面包",
              "vi": "Bánh mì khoai môn",
              "tl": "Taro Bread"
            },
            "description": {
              "en": "Soft sweet bread filled with a creamy, sweet taro paste.",
              "es": "Pan dulce y suave relleno de una pasta cremosa y dulce de taro.",
              "zh-CN": "松软甜面包，内含香甜绵密的芋泥馅。",
              "vi": "Bánh mì mềm ngọt nhân khoai môn mịn màng, thơm béo.",
              "tl": "Malambot na matamis na tinapay na may palaman na creamy taro paste."
            },
            "price": 3,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": {
              "en": "Soft bread filled with sweet taro paste",
              "es": "Pan suave relleno de pasta dulce de taro",
              "zh-CN": "香芋面包",
              "vi": "Bánh mì nhân khoai môn",
              "tl": "Tinapay na may palaman na taro"
            }
          },
          {
            "id": "pork-sung-bun",
            "name": {
              "en": "Pork Sung Bun (Floss Bun)",
              "es": "Pan con hebras de cerdo",
              "zh-CN": "肉松面包",
              "vi": "Bánh mì chà bông",
              "tl": "Pork Sung Bun"
            },
            "description": {
              "en": "Soft baked bun topped with mayonnaise and savory dried pork floss.",
              "es": "Pan suave horneado cubierto con mayonesa y sabrosas hebras de cerdo seco.",
              "zh-CN": "松软的面包，表面涂有美乃滋并铺满香咸肉松。",
              "vi": "Bánh mì mềm phủ sốt mayonnaise và chà bông heo mặn ngọt.",
              "tl": "Malambot na tinapay na nilagyan ng mayonnaise at tuyong pork floss."
            },
            "price": 3.25,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "Soft bun with pork floss and mayo",
              "es": "Pan suave con hebras de cerdo y mayonesa",
              "zh-CN": "肉松面包",
              "vi": "Bánh mì chà bông sốt mayonnaise",
              "tl": "Tinapay na may pork floss at mayo"
            }
          },
          {
            "id": "red-bean-bun",
            "name": {
              "en": "Red Bean Bun",
              "es": "Pan de frijol rojo",
              "zh-CN": "红豆面包",
              "vi": "Bánh mì đậu đỏ",
              "tl": "Red Bean Bun"
            },
            "description": {
              "en": "Classic Asian bakery bun filled with sweet red bean paste.",
              "es": "Clásico pan de panadería asiática relleno de pasta dulce de frijol rojo.",
              "zh-CN": "经典亚洲面包，内填香甜红豆沙馅。",
              "vi": "Bánh mì phong cách châu Á nhân đậu đỏ ngọt ngào.",
              "tl": "Klasikong Asian bakery bun na may palaman na matamis na red bean paste."
            },
            "price": 2.75,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": {
              "en": "Sweet red bean paste bun",
              "es": "Pan relleno de pasta de frijol rojo dulce",
              "zh-CN": "红豆面包",
              "vi": "Bánh mì nhân đậu đỏ",
              "tl": "Tinapay na may palaman na red bean"
            }
          },
          {
            "id": "pineapple-bun",
            "name": {
              "en": "Pineapple Bun (Bolo Bao)",
              "es": "Pan de piña",
              "zh-CN": "菠萝包",
              "vi": "Bánh dứa",
              "tl": "Pineapple Bun"
            },
            "description": {
              "en": "Sweet bun with a crunchy, cookie-like crust on top (contains no pineapple).",
              "es": "Pan dulce con una costra crujiente similar a una galleta encima (no contiene piña).",
              "zh-CN": "传统港式甜面包，顶部有香脆的酥皮（不含菠萝）。",
              "vi": "Bánh ngọt với lớp vỏ giòn rụm bên trên (không chứa dứa).",
              "tl": "Matamis na tinapay na may malutong na crust sa ibabaw (walang laman na pinya)."
            },
            "price": 2.75,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": {
              "en": "Pineapple bun with crunchy topping",
              "es": "Pan de piña con cubierta crujiente",
              "zh-CN": "菠萝包",
              "vi": "Bánh dứa vỏ giòn",
              "tl": "Pineapple bun na may malutong na topping"
            }
          },
          {
            "id": "cocktail-bun",
            "name": {
              "en": "Coconut Cocktail Bun",
              "es": "Pan de coco",
              "zh-CN": "鸡尾包",
              "vi": "Bánh mì dừa",
              "tl": "Coconut Cocktail Bun"
            },
            "description": {
              "en": "Soft sweet bread filled with a fragrant shredded coconut and butter filling.",
              "es": "Pan dulce y suave relleno de una fragante mezcla de coco rallado y mantequilla.",
              "zh-CN": "松软甜面包，内含香浓椰丝和黄油馅料。",
              "vi": "Bánh mì mềm ngọt nhân dừa nạo và bơ thơm lừng.",
              "tl": "Malambot na matamis na tinapay na may mabangong palaman na ginayat na niyog at mantikilya."
            },
            "price": 2.75,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": {
              "en": "Sweet bun with shredded coconut filling",
              "es": "Pan dulce con relleno de coco rallado",
              "zh-CN": "鸡尾包",
              "vi": "Bánh mì nhân dừa",
              "tl": "Tinapay na may palaman na niyog"
            }
          }
        ]
      },
      {
        "id": "cakes-and-rolls",
        "name": {
          "en": "Cakes & Swiss Rolls",
          "es": "Pasteles y Rollos",
          "zh-CN": "蛋糕与瑞士卷",
          "vi": "Bánh kem và Bánh cuộn",
          "tl": "Mga Cake at Swiss Roll"
        },
        "items": [
          {
            "id": "matcha-swiss-roll",
            "name": {
              "en": "Matcha Swiss Roll",
              "es": "Rollo suizo de matcha",
              "zh-CN": "抹茶瑞士卷",
              "vi": "Bánh cuộn vị trà xanh matcha",
              "tl": "Matcha Swiss Roll"
            },
            "description": {
              "en": "Light sponge cake rolled with a creamy, bittersweet green tea filling.",
              "es": "Bizcocho ligero enrollado con un relleno cremoso y agridulce de té verde.",
              "zh-CN": "轻盈海绵蛋糕，卷入香浓微苦的抹茶奶油馅。",
              "vi": "Bánh bông lan mềm mịn cuộn kem trà xanh đậm đà, thơm mát.",
              "tl": "Magaan na sponge cake na may creamy at matcha filling."
            },
            "price": 4.5,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": {
              "en": "Matcha green tea swiss roll slice",
              "es": "Rebanada de rollo suizo de té verde matcha",
              "zh-CN": "抹茶瑞士卷切片",
              "vi": "Khoanh bánh cuộn matcha",
              "tl": "Matcha swiss roll slice"
            }
          },
          {
            "id": "mango-cake-slice",
            "name": {
              "en": "Mango Cake Slice",
              "es": "Rebanada de pastel de mango",
              "zh-CN": "芒果蛋糕切块",
              "vi": "Bánh kem xoài cắt lát",
              "tl": "Mango Cake Slice"
            },
            "description": {
              "en": "Light sponge cake layered with fresh whipped cream and sweet mango chunks.",
              "es": "Bizcocho ligero en capas con crema batida fresca y trozos de mango dulce.",
              "zh-CN": "轻盈海绵蛋糕，夹着新鲜鲜奶油和香甜芒果块。",
              "vi": "Bánh bông lan xen kẽ kem tươi và những miếng xoài tươi ngọt ngào.",
              "tl": "Magaan na sponge cake na may sariwang whipped cream at mga hiwa ng mangga."
            },
            "price": 5.25,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": {
              "en": "Mango cake slice with fresh cream",
              "es": "Rebanada de pastel de mango con crema fresca",
              "zh-CN": "芒果蛋糕切块",
              "vi": "Bánh kem xoài",
              "tl": "Mango cake slice"
            }
          },
          {
            "id": "taro-cake-slice",
            "name": {
              "en": "Taro Cake Slice",
              "es": "Rebanada de pastel de taro",
              "zh-CN": "香芋蛋糕切块",
              "vi": "Bánh kem khoai môn cắt lát",
              "tl": "Taro Cake Slice"
            },
            "description": {
              "en": "Fluffy sponge cake layered with smooth taro flavored cream.",
              "es": "Bizcocho esponjoso en capas con crema suave sabor a taro.",
              "zh-CN": "松软海绵蛋糕，夹着香滑芋头风味奶油。",
              "vi": "Bánh bông lan xốp mềm với lớp kem hương khoai môn mịn màng.",
              "tl": "Fluffy sponge cake na may taro flavored cream."
            },
            "price": 5,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": {
              "en": "Taro cake slice",
              "es": "Rebanada de pastel de taro",
              "zh-CN": "香芋蛋糕切块",
              "vi": "Bánh kem khoai môn",
              "tl": "Taro cake slice"
            }
          }
        ]
      },
      {
        "id": "beverages",
        "name": {
          "en": "Beverages & Tea",
          "es": "Bebidas y Té",
          "zh-CN": "饮品与茶",
          "vi": "Đồ uống và Trà",
          "tl": "Inumin at Tsaa"
        },
        "items": [
          {
            "id": "boba-milk-tea",
            "name": {
              "en": "Classic Boba Milk Tea",
              "es": "Té con leche clásico con perlas de tapioca",
              "zh-CN": "经典珍珠奶茶",
              "vi": "Trà sữa trân châu truyền thống",
              "tl": "Classic Boba Milk Tea"
            },
            "description": {
              "en": "Traditional black milk tea served with chewy tapioca pearls.",
              "es": "Té con leche negro tradicional servido con perlas de tapioca masticables.",
              "zh-CN": "传统黑茶奶茶，配Q弹珍珠。",
              "vi": "Trà sữa đen truyền thống phục vụ kèm trân châu dai giòn.",
              "tl": "Tradisyonal na black milk tea na may kasamang chewy tapioca pearls."
            },
            "price": 4.75,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": {
              "en": "Classic boba milk tea with tapioca pearls",
              "es": "Té con leche con perlas de tapioca",
              "zh-CN": "经典珍珠奶茶",
              "vi": "Trà sữa trân châu",
              "tl": "Classic boba milk tea"
            }
          },
          {
            "id": "taro-milk-tea",
            "name": {
              "en": "Taro Milk Tea",
              "es": "Té con leche de taro",
              "zh-CN": "香芋奶茶",
              "vi": "Trà sữa khoai môn",
              "tl": "Taro Milk Tea"
            },
            "description": {
              "en": "Sweet and creamy milk tea flavored with rich taro.",
              "es": "Té con leche dulce y cremoso con sabor a taro rico.",
              "zh-CN": "香甜浓郁的香芋风味奶茶。",
              "vi": "Trà sữa ngọt ngào và béo ngậy hương vị khoai môn đậm đà.",
              "tl": "Matamis at creamy milk tea na may lasa ng taro."
            },
            "price": 4.75,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": {
              "en": "Taro milk tea beverage",
              "es": "Bebida de té con leche de taro",
              "zh-CN": "香芋奶茶",
              "vi": "Trà sữa khoai môn",
              "tl": "Taro milk tea"
            }
          },
          {
            "id": "jasmine-green-tea",
            "name": {
              "en": "Jasmine Green Tea",
              "es": "Té verde de jazmín",
              "zh-CN": "茉莉绿茶",
              "vi": "Trà xanh lài",
              "tl": "Jasmine Green Tea"
            },
            "description": {
              "en": "Fragrant brewed jasmine green tea, served iced or hot.",
              "es": "Fragante té verde de jazmín infusionado, servido helado o caliente.",
              "zh-CN": "芬芳的茉莉花绿茶，可选冰饮或热饮。",
              "vi": "Trà xanh hoa lài thơm ngát, phục vụ lạnh hoặc nóng.",
              "tl": "Mabangong jasmine green tea, pwedeng malamig o mainit."
            },
            "price": 3.75,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": {
              "en": "Refreshing jasmine green tea",
              "es": "Refrescante té verde de jazmín",
              "zh-CN": "茉莉绿茶",
              "vi": "Trà xanh lài thanh mát",
              "tl": "Jasmine green tea"
            }
          }
        ]
      }
    ]
  },
  {
    "id": "cafe-101-bellaire",
    "name": "Cafe 101",
    "city": "Houston",
    "state": "TX",
    "neighborhood": "Chinatown / Bellaire",
    "zip": "77036",
    "address": "9889 Bellaire Blvd #D238, Houston, TX 77036",
    "phone": "(713) 988-1888",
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
    "sourceUrl": "https://www.cafe101houston.com",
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
            "id": "popcorn-chicken",
            "name": {
              "en": "Popcorn Chicken",
              "es": "Pollo Popcorn",
              "zh-CN": "盐酥鸡",
              "vi": "Gà popcorn",
              "tl": "Popcorn Chicken"
            },
            "description": {
              "en": "Crispy bite-sized fried chicken seasoned with Taiwanese salt and pepper.",
              "es": "Pollo frito crujiente en trozos pequeños sazonado con sal y pimienta taiwanesa.",
              "zh-CN": "酥脆盐酥鸡，带有独特的台湾椒盐风味。",
              "vi": "Gà rán giòn vừa ăn tẩm gia vị muối tiêu kiểu Đài Loan.",
              "tl": "Malutong na piraso ng manok na may asin at paminta."
            },
            "price": 8.5,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "Crispy popcorn chicken",
              "es": "Pollo popcorn crujiente",
              "zh-CN": "盐酥鸡",
              "vi": "Gà popcorn giòn",
              "tl": "Malutong na popcorn chicken"
            }
          },
          {
            "id": "fried-calamari",
            "name": {
              "en": "Fried Calamari",
              "es": "Calamares Fritos",
              "zh-CN": "炸鱿鱼",
              "vi": "Mực chiên giòn",
              "tl": "Pinritong Pusit"
            },
            "description": {
              "en": "Lightly battered and crispy fried squid rings served with dipping sauce.",
              "es": "Anillos de calamar fritos ligeramente rebozados y crujientes servidos con salsa para untar.",
              "zh-CN": "外酥里嫩的炸鱿鱼圈，配蘸酱。",
              "vi": "Mực chiên giòn lớp bột nhẹ ăn kèm sốt chấm.",
              "tl": "Maninipis na balot at malutong na pritong pusit na may sarsa."
            },
            "price": 9.5,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "Crispy fried calamari rings",
              "es": "Anillos de calamar fritos crujientes",
              "zh-CN": "炸鱿鱼",
              "vi": "Mực chiên giòn",
              "tl": "Malutong na pusit"
            }
          },
          {
            "id": "takoyaki",
            "name": {
              "en": "Takoyaki",
              "es": "Takoyaki",
              "zh-CN": "章鱼烧",
              "vi": "Bánh bạch tuộc Takoyaki",
              "tl": "Takoyaki"
            },
            "description": {
              "en": "Japanese octopus-filled dough balls topped with savory sauce, mayo, and bonito flakes.",
              "es": "Bollitos de masa japoneses rellenos de pulpo cubiertos con salsa sabrosa, mayonesa y copos de bonito.",
              "zh-CN": "日式章鱼小丸子，撒有美乃滋、照烧酱和木鱼花。",
              "vi": "Bánh bạch tuộc kiểu Nhật rưới sốt, mayonnaise và cá bào.",
              "tl": "Japanese octopus balls na may sarsa, mayo, at bonito flakes."
            },
            "price": 7.5,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "Takoyaki octopus balls with bonito flakes",
              "es": "Takoyaki con copos de bonito",
              "zh-CN": "章鱼烧",
              "vi": "Takoyaki cá bào",
              "tl": "Takoyaki"
            }
          },
          {
            "id": "french-fries-with-plum-powder",
            "name": {
              "en": "Plum Fries",
              "es": "Papas fritas con polvo de ciruela",
              "zh-CN": "梅子地瓜条 / 梅子薯条",
              "vi": "Khoai tây chiên bột xí muội",
              "tl": "Plum Fries"
            },
            "description": {
              "en": "Crispy french fries dusted with sweet and tangy Taiwanese plum powder.",
              "es": "Papas fritas crujientes espolvoreadas con polvo de ciruela taiwanesa dulce y acidita.",
              "zh-CN": "香脆薯条撒上甜酸可口的梅子粉。",
              "vi": "Khoai tây chiên giòn rắc bột xí muội chua ngọt đặc trưng.",
              "tl": "Malutong na french fries na may matamis at maasim na plum powder."
            },
            "price": 6.5,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": {
              "en": "Fries with plum powder",
              "es": "Papas fritas con polvo de ciruela",
              "zh-CN": "梅子薯条",
              "vi": "Khoai tây bột xí muội",
              "tl": "Fries na may plum powder"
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
          "tl": "Noodle Soups"
        },
        "items": [
          {
            "id": "beef-noodle-soup",
            "name": {
              "en": "Taiwanese Beef Noodle Soup",
              "es": "Sopa de fideos con carne de res al estilo taiwanés",
              "zh-CN": "台式牛肉面",
              "vi": "Mì bò Đài Loan",
              "tl": "Taiwanese Beef Noodle Soup"
            },
            "description": {
              "en": "Slow-braised beef shank, wheat noodles, and bok choy in a rich, savory beef broth.",
              "es": "Chamorro de res cocinado a fuego lento, fideos de trigo y bok choy en un caldo de res rico y sabroso.",
              "zh-CN": "慢炖牛腱肉、小麦面条和青菜，搭配浓郁鲜美的牛肉汤底。",
              "vi": "Thịt bắp bò hầm nhừ, mì tươi và cải ngọt trong nước dùng bò đậm đà.",
              "tl": "Mabagal na nilagang baka, wheat noodles, at bok choy sa masarap na sabaw ng baka."
            },
            "price": 13.5,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "Taiwanese beef noodle soup",
              "es": "Sopa de fideos con carne de res",
              "zh-CN": "台式牛肉面",
              "vi": "Mì bò Đài Loan",
              "tl": "Taiwanese beef noodle soup"
            }
          },
          {
            "id": "house-special-noodle-soup",
            "name": {
              "en": "House Special Noodle Soup",
              "es": "Sopa de fideos especial de la casa",
              "zh-CN": "招牌什锦面",
              "vi": "Mì đặc biệt của quán",
              "tl": "House Special Noodle Soup"
            },
            "description": {
              "en": "Combination noodle soup featuring shrimp, pork, fish balls, and seasonal vegetables.",
              "es": "Sopa de fideos combinada con camarones, cerdo, albóndigas de pescado y verduras de temporada.",
              "zh-CN": "什锦面，含鲜虾、猪肉、鱼丸和时令蔬菜。",
              "vi": "Mì thập cẩm gồm tôm, thịt heo, cá viên và rau theo mùa.",
              "tl": "Special noodle soup na may hipon, baboy, fish balls, at gulay."
            },
            "price": 14,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "House special combination noodle soup",
              "es": "Sopa de fideos especial de la casa",
              "zh-CN": "招牌什锦面",
              "vi": "Mì thập cẩm đặc biệt",
              "tl": "House special noodle soup"
            }
          }
        ]
      },
      {
        "id": "rice-and-entrees",
        "name": {
          "en": "Rice & Entrees",
          "es": "Arroz y Platos Principales",
          "zh-CN": "饭类与主菜",
          "vi": "Cơm và Món chính",
          "tl": "Kanin at Mga Putahe"
        },
        "items": [
          {
            "id": "taiwanese-pork-chop-rice",
            "name": {
              "en": "Taiwanese Pork Chop Rice",
              "es": "Arroz con chuleta de cerdo al estilo taiwanés",
              "zh-CN": "台式排骨饭",
              "vi": "Cơm sườn heo Đài Loan",
              "tl": "Taiwanese Pork Chop Rice"
            },
            "description": {
              "en": "Crispy seasoned fried pork chop served over steamed rice with pickled vegetables and braised minced pork sauce.",
              "es": "Chuleta de cerdo frita y crujiente servida sobre arroz al vapor con verduras encurtidas y salsa de cerdo picado.",
              "zh-CN": "酥脆排骨饭，搭配白米饭、酸菜和卤肉汁。",
              "vi": "Sườn heo chiên giòn ăn kèm cơm trắng, dưa chua và sốt thịt băm.",
              "tl": "Malutong na pritong pork chop sa ibabaw ng kanin na may pickled vegetables at giniling na baboy."
            },
            "price": 13,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "Taiwanese pork chop with rice",
              "es": "Chuleta de cerdo taiwanesa con arroz",
              "zh-CN": "台式排骨饭",
              "vi": "Cơm sườn heo Đài Loan",
              "tl": "Taiwanese pork chop rice"
            }
          },
          {
            "id": "three-cup-chicken",
            "name": {
              "en": "Three Cup Chicken",
              "es": "Pollo a las Tres Copas",
              "zh-CN": "三杯鸡",
              "vi": "Gà ba chén",
              "tl": "Three Cup Chicken"
            },
            "description": {
              "en": "Classic Taiwanese dish cooked with equal parts rice wine, sesame oil, and soy sauce, fragrant with fresh basil and garlic.",
              "es": "Plato clásico taiwanés cocinado con partes iguales de vino de arroz, aceite de sésamo y salsa de soja, aromático con albahaca fresca y ajo.",
              "zh-CN": "经典台式三杯鸡，采用米酒、麻油和酱油，伴随新鲜罗勒与大蒜爆香。",
              "vi": "Món gà truyền thống Đài Loan nấu với rượu gạo, dầu mè, nước tương, thơm mùi húng quế và tỏi.",
              "tl": "Klasikong putahe na niluto sa wine, sesame oil, soy sauce, at basil."
            },
            "price": 16.5,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "Three cup chicken with basil",
              "es": "Pollo a las tres copas con albahaca",
              "zh-CN": "三杯鸡",
              "vi": "Gà ba chén lá quế",
              "tl": "Three cup chicken"
            }
          },
          {
            "id": "seafood-fried-rice",
            "name": {
              "en": "Seafood Fried Rice",
              "es": "Arroz Frito con Mariscos",
              "zh-CN": "海鲜炒饭",
              "vi": "Cơm chiên hải sản",
              "tl": "Seafood Fried Rice"
            },
            "description": {
              "en": "Wok-tossed fried rice with shrimp, squid, egg, and green onions.",
              "es": "Arroz frito salteado al wok con camarones, calamar, huevo y cebollino.",
              "zh-CN": "大火翻炒的海鲜炒饭，含虾仁、鱿鱼、鸡蛋和葱花。",
              "vi": "Cơm chiên chảo với tôm, mực, trứng và hành lá.",
              "tl": "Iginisang kanin na may hipon, pusit, itlog, at sibuyas."
            },
            "price": 13.5,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "Seafood fried rice",
              "es": "Arroz frito con mariscos",
              "zh-CN": "海鲜炒饭",
              "vi": "Cơm chiên hải sản",
              "tl": "Seafood fried rice"
            }
          }
        ]
      },
      {
        "id": "hot-pots",
        "name": {
          "en": "Hot Pots",
          "es": "Ollas Calientes",
          "zh-CN": "小火锅类",
          "vi": "Lẩu",
          "tl": "Hot Pots"
        },
        "items": [
          {
            "id": "stinky-tofu-hot-pot",
            "name": {
              "en": "Taiwanese Stinky Tofu Hot Pot",
              "es": "Olla caliente de tofu apestoso taiwanés",
              "zh-CN": "台式臭臭锅",
              "vi": "Lẩu đậu hũ thối Đài Loan",
              "tl": "Stinky Tofu Hot Pot"
            },
            "description": {
              "en": "Famous hot pot featuring fermented stinky tofu, pork slices, napa cabbage, mushrooms, and meatballs in a flavorful broth.",
              "es": "Famosa olla caliente con tofu apestoso fermentado, rebanadas de cerdo, repollo napa, champiñones y albóndigas en un caldo sabroso.",
              "zh-CN": "著名台式臭臭锅，含发酵臭豆腐、猪肉片、大白菜、蘑菇和丸子。",
              "vi": "Lẩu Đài Loan nổi tiếng với đậu hũ thối lên men, thịt heo, cải thảo, nấm và viên thả lẩu.",
              "tl": "Sikat na hot pot na may stinky tofu, baboy, repolyo, kabute, at meatballs."
            },
            "price": 18.5,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "Taiwanese stinky tofu hot pot",
              "es": "Olla caliente de tofu apestoso",
              "zh-CN": "台式臭臭锅",
              "vi": "Lẩu đậu hũ thối",
              "tl": "Stinky tofu hot pot"
            }
          },
          {
            "id": "seafood-tofu-hot-pot",
            "name": {
              "en": "Seafood Tofu Hot Pot",
              "es": "Olla caliente de tofu con mariscos",
              "zh-CN": "海鲜豆腐煲",
              "vi": "Lẩu đậu hũ hải sản",
              "tl": "Seafood Tofu Hot Pot"
            },
            "description": {
              "en": "Fried tofu simmered with shrimp, fish fillets, squid, and vegetables in a clay pot.",
              "es": "Tofu frito cocinado a fuego lento con camarones, filetes de pescado, calamar y verduras en una cazuela de barro.",
              "zh-CN": "砂锅豆腐，配鲜虾、鱼片、鱿鱼和各类蔬菜。",
              "vi": "Đậu hũ chiên hầm cùng tôm, phi lê cá, mực và rau củ trong nồi đất.",
              "tl": "Pinritong tofu na niluto kasama ang hipon, isda, pusit, at gulay sa clay pot."
            },
            "price": 17.5,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": {
              "en": "Seafood tofu hot pot in clay pot",
              "es": "Olla caliente de tofu con mariscos",
              "zh-CN": "海鲜豆腐煲",
              "vi": "Lẩu đậu hũ hải sản nồi đất",
              "tl": "Seafood tofu hot pot"
            }
          }
        ]
      },
      {
        "id": "boba-tea-and-drinks",
        "name": {
          "en": "Boba Tea & Drinks",
          "es": "Té de Boba y Bebidas",
          "zh-CN": "珍珠奶茶与饮品",
          "vi": "Trà sữa trân châu và thức uống",
          "tl": "Boba Tea at Inumin"
        },
        "items": [
          {
            "id": "classic-boba-milk-tea",
            "name": {
              "en": "Classic Boba Milk Tea",
              "es": "Té con leche y boba clásico",
              "zh-CN": "经典珍珠奶茶",
              "vi": "Trà sữa trân châu truyền thống",
              "tl": "Classic Boba Milk Tea"
            },
            "description": {
              "en": "Traditional black milk tea served with chewy tapioca pearls.",
              "es": "Té con leche negro tradicional servido con perlas de tapioca masticables.",
              "zh-CN": "传统黑奶茶，配Q弹珍珠。",
              "vi": "Trà sữa truyền thống kết hợp trân châu dai mềm.",
              "tl": "Tradisyonal na milk tea na may chewy tapioca pearls."
            },
            "price": 5.25,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": {
              "en": "Classic boba milk tea",
              "es": "Té con leche y boba clásico",
              "zh-CN": "经典珍珠奶茶",
              "vi": "Trà sữa trân châu",
              "tl": "Classic boba milk tea"
            }
          },
          {
            "id": "taro-milk-tea",
            "name": {
              "en": "Taro Milk Tea",
              "es": "Té con leche de taro",
              "zh-CN": "香芋奶茶",
              "vi": "Trà sữa khoai môn",
              "tl": "Taro Milk Tea"
            },
            "description": {
              "en": "Creamy and sweet milk tea flavored with rich taro root.",
              "es": "Té con leche cremoso y dulce con sabor a raíz de taro.",
              "zh-CN": "香甜浓郁的香芋风味奶茶。",
              "vi": "Trà sữa vị khoai môn thơm béo.",
              "tl": "Creamy at matamis na milk tea na may lasang taro."
            },
            "price": 5.5,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": {
              "en": "Taro milk tea",
              "es": "Té con leche de taro",
              "zh-CN": "香芋奶茶",
              "vi": "Trà sữa khoai môn",
              "tl": "Taro milk tea"
            }
          },
          {
            "id": "mango-green-tea",
            "name": {
              "en": "Mango Green Tea",
              "es": "Té verde con mango",
              "zh-CN": "芒果绿茶",
              "vi": "Trà xanh xoài",
              "tl": "Mango Green Tea"
            },
            "description": {
              "en": "Refreshing jasmine green tea infused with sweet tropical mango flavor.",
              "es": "Refrescante té verde de jazmín infundido con dulce sabor a mango tropical.",
              "zh-CN": "清新茉莉绿茶，融入香甜芒果风味。",
              "vi": "Trà xanh hoa nhài thanh mát hòa quyện vị xoài nhiệt đới.",
              "tl": "Nakakapreskong jasmine green tea na may matamis na mangga."
            },
            "price": 5.25,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": {
              "en": "Mango green tea",
              "es": "Té verde con mango",
              "zh-CN": "芒果绿茶",
              "vi": "Trà xanh xoài",
              "tl": "Mango green tea"
            }
          },
          {
            "id": "matcha-milk-tea",
            "name": {
              "en": "Matcha Milk Tea",
              "es": "Té con leche de matcha",
              "zh-CN": "抹茶奶茶",
              "vi": "Trà sữa matcha",
              "tl": "Matcha Milk Tea"
            },
            "description": {
              "en": "Earthy Japanese green tea matcha blended with creamy milk.",
              "es": "Matcha de té verde japonés terroso mezclado con leche cremosa.",
              "zh-CN": "浓郁日式抹茶与香滑牛奶的完美结合。",
              "vi": "Trà xanh matcha Nhật Bản hòa quyện cùng sữa tươi béo ngậy.",
              "tl": "Japanese matcha green tea na hinaluan ng creamy milk."
            },
            "price": 5.75,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": {
              "en": "Matcha milk tea",
              "es": "Té con leche de matcha",
              "zh-CN": "抹茶奶茶",
              "vi": "Trà sữa matcha",
              "tl": "Matcha milk tea"
            }
          }
        ]
      },
      {
        "id": "desserts",
        "name": {
          "en": "Desserts",
          "es": "Postres",
          "zh-CN": "甜品",
          "vi": "Tráng miệng",
          "tl": "Mga Matatamis"
        },
        "items": [
          {
            "id": "shaved-snow-ice-mango",
            "name": {
              "en": "Mango Shaved Snow Ice",
              "es": "Hielo raspado de nieve con mango",
              "zh-CN": "芒果雪花冰",
              "vi": "Bingsu tuyết xoài",
              "tl": "Mango Shaved Snow Ice"
            },
            "description": {
              "en": "Fluffy, ribbon-like shaved snow flavored with mango, topped with fresh mango chunks and condensed milk.",
              "es": "Nieve raspada esponjosa en forma de cinta con sabor a mango, cubierta con trozos de mango fresco y leche condensada.",
              "zh-CN": "绵密细腻的芒果雪花冰，铺满新鲜芒果丁与炼乳。",
              "vi": "Tuyết đá bào mềm mịn vị xoài, phủ xoài tươi và sữa đặc.",
              "tl": "Fluffy shaved ice na may lasang mangga, sariwang mangga, at condensed milk."
            },
            "price": 9.5,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": {
              "en": "Mango shaved snow ice dessert",
              "es": "Postre de hielo raspado de mango",
              "zh-CN": "芒果雪花冰",
              "vi": "Tráng miệng tuyết xoài",
              "tl": "Mango shaved snow ice dessert"
            }
          },
          {
            "id": "matcha-red-bean-shaved-ice",
            "name": {
              "en": "Matcha Red Bean Shaved Snow Ice",
              "es": "Hielo raspado de nieve con matcha y frijol rojo",
              "zh-CN": "抹茶红豆雪花冰",
              "vi": "Bingsu tuyết matcha đậu đỏ",
              "tl": "Matcha Red Bean Shaved Snow Ice"
            },
            "description": {
              "en": "Matcha-flavored snow ice layered with sweet red beans and a drizzle of condensed milk.",
              "es": "Nieve raspada sabor matcha con capas de frijoles rojos dulces y un toque de leche condensada.",
              "zh-CN": "抹茶风味雪花冰，搭配香甜红豆与炼乳。",
              "vi": "Tuyết đá bào matcha kết hợp đậu đỏ ngọt ngào và sữa đặc.",
              "tl": "Matcha snow ice na may sweet red beans at condensed milk."
            },
            "price": 9.75,
            "dietaryTags": [
              "vegetarian"
            ],
            "imageUrl": null,
            "imageAlt": {
              "en": "Matcha red bean shaved snow ice",
              "es": "Hielo raspado de matcha con frijol rojo",
              "zh-CN": "抹茶红豆雪花冰",
              "vi": "Bingsu matcha đậu đỏ",
              "tl": "Matcha red bean shaved ice"
            }
          }
        ]
      }
    ]
  },
  {
    "0": "M",
    "1": "a",
    "2": "l",
    "3": "a",
    "4": " ",
    "5": "S",
    "6": "i",
    "7": "c",
    "8": "h",
    "9": "u",
    "10": "a",
    "11": "n",
    "12": " ",
    "13": "B",
    "14": "i",
    "15": "s",
    "16": "t",
    "17": "r",
    "18": "o",
    "19": ",",
    "20": " ",
    "21": "9",
    "22": "3",
    "23": "4",
    "24": "8",
    "25": " ",
    "26": "B",
    "27": "e",
    "28": "l",
    "29": "l",
    "30": "a",
    "31": "i",
    "32": "r",
    "33": "e",
    "34": " ",
    "35": "B",
    "36": "l",
    "37": "v",
    "38": "d",
    "39": ",",
    "40": " ",
    "41": "H",
    "42": "o",
    "43": "u",
    "44": "s",
    "45": "t",
    "46": "o",
    "47": "n",
    "48": ",",
    "49": " ",
    "50": "T",
    "51": "X",
    "52": " ",
    "53": "7",
    "54": "7",
    "55": "0",
    "56": "3",
    "57": "6",
    "name": "undefined",
    "city": "Austin",
    "state": "Texas",
    "address": "123 Unknown St, Austin, TX 78701",
    "cuisine": "American",
    "hours": "Mon-Sun: 11:00 AM - 10:00 PM",
    "items": [
      {
        "name": "Loaded Queso Blanco",
        "category": "Appetizers",
        "price": 9.99,
        "description": "Warm white queso topped with seasoned ground beef, pico de gallo, and jalapeños, served with tortilla chips.",
        "dietary": [
          "Gluten-Free"
        ]
      },
      {
        "name": "Texas Toast Garlic Bread",
        "category": "Appetizers",
        "price": 5.99,
        "description": "Thick-cut Texas toast brushed with garlic butter and herbs, toasted to perfection and topped with melted mozzarella.",
        "dietary": [
          "Vegetarian"
        ]
      },
      {
        "name": "Crispy Calamari",
        "category": "Appetizers",
        "price": 12.49,
        "description": "Lightly battered and fried calamari rings served with a tangy lemon-garlic aioli and marinara sauce.",
        "dietary": []
      },
      {
        "name": "Southwest Chicken Eggrolls",
        "category": "Appetizers",
        "price": 10.99,
        "description": "Crispy eggroll wrappers filled with smoked chicken, black beans, corn, Monterey Jack cheese, and red peppers, served with avocado ranch.",
        "dietary": []
      },
      {
        "name": "Tortilla Soup",
        "category": "Soups/Salads",
        "price": 6.99,
        "description": "Hearty chicken broth loaded with shredded chicken, tomatoes, onions, cilantro, and spices, topped with crispy tortilla strips and avocado.",
        "dietary": [
          "Gluten-Free"
        ]
      },
      {
        "name": "Classic Caesar Salad",
        "category": "Soups/Salads",
        "price": 8.99,
        "description": "Crisp romaine lettuce tossed in creamy Caesar dressing, parmesan cheese, and garlic butter croutons.",
        "dietary": [
          "Vegetarian"
        ]
      },
      {
        "name": "Lone Star Cobb Salad",
        "category": "Soups/Salads",
        "price": 13.99,
        "description": "Mixed greens topped with grilled chicken, bacon, hard-boiled eggs, avocado, tomatoes, blue cheese crumbles, and choice of dressing.",
        "dietary": [
          "Gluten-Free"
        ]
      },
      {
        "name": "Tomato Basil Bisque",
        "category": "Soups/Salads",
        "price": 5.99,
        "description": "Creamy roasted tomato soup infused with fresh basil and garlic, served with a side of crostini.",
        "dietary": [
          "Vegetarian"
        ]
      },
      {
        "name": "Smoked Beef Brisket Plate",
        "category": "Main Entrees",
        "price": 22.99,
        "description": "Slow-smoked Texas beef brisket served with house-made BBQ sauce, potato salad, and jalapeño cornbread.",
        "dietary": [
          "Gluten-Free"
        ]
      },
      {
        "name": "Chicken Fried Steak",
        "category": "Main Entrees",
        "price": 18.49,
        "description": "Hand-battered cube steak fried golden brown and smothered in rich country cream gravy, served with mashed potatoes and green beans.",
        "dietary": []
      },
      {
        "name": "Grilled Atlantic Salmon",
        "category": "Main Entrees",
        "price": 20.99,
        "description": "Fresh salmon fillet seasoned and grilled, topped with a lemon-dill butter sauce, served with wild rice and asparagus.",
        "dietary": [
          "Gluten-Free"
        ]
      },
      {
        "name": "Ribeye Steak",
        "category": "Main Entrees",
        "price": 28.99,
        "description": "12oz USDA Choice ribeye cooked to order with herb garlic butter, served with loaded baked potato and roasted vegetables.",
        "dietary": [
          "Gluten-Free"
        ]
      },
      {
        "name": "Street Tacos",
        "category": "Tacos/Burgers/Sandwiches/Pizza/Pasta",
        "price": 12.99,
        "description": "Three corn tortillas filled with grilled carne asada, cilantro, onions, and queso fresco, served with salsa verde and lime.",
        "dietary": [
          "Gluten-Free"
        ]
      },
      {
        "name": "The Undefined Cheeseburger",
        "category": "Tacos/Burgers/Sandwiches/Pizza/Pasta",
        "price": 14.49,
        "description": "Half-pound Angus beef patty with cheddar cheese, lettuce, tomato, pickles, onions, and special sauce on a toasted brioche bun.",
        "dietary": []
      },
      {
        "name": "BBQ Pulled Pork Sandwich",
        "category": "Tacos/Burgers/Sandwiches/Pizza/Pasta",
        "price": 13.49,
        "description": "Slow-cooked pulled pork tossed in smoky BBQ sauce, topped with crunchy coleslaw on a brioche bun.",
        "dietary": []
      },
      {
        "name": "Margherita Pizza",
        "category": "Tacos/Burgers/Sandwiches/Pizza/Pasta",
        "price": 15.99,
        "description": "Hand-tossed pizza crust topped with San Marzano tomato sauce, fresh mozzarella, sliced tomatoes, and fresh basil.",
        "dietary": [
          "Vegetarian"
        ]
      },
      {
        "name": "Chicken Alfredo Pasta",
        "category": "Tacos/Burgers/Sandwiches/Pizza/Pasta",
        "price": 16.99,
        "description": "Fettuccine pasta tossed in a rich, creamy parmesan garlic alfredo sauce, topped with grilled chicken breast and parsley.",
        "dietary": []
      },
      {
        "name": "French Fries",
        "category": "Sides/Extras",
        "price": 4.49,
        "description": "Crispy golden french fries seasoned with sea salt.",
        "dietary": [
          "Vegan",
          "Gluten-Free"
        ]
      },
      {
        "name": "Macaroni and Cheese",
        "category": "Sides/Extras",
        "price": 5.49,
        "description": "Cavatappi pasta tossed in a rich, creamy three-cheese sauce and baked with a breadcrumb crust.",
        "dietary": [
          "Vegetarian"
        ]
      },
      {
        "name": "Loaded Baked Potato",
        "category": "Sides/Extras",
        "price": 4.99,
        "description": "Baked potato loaded with butter, sour cream, cheddar cheese, bacon bits, and chives.",
        "dietary": [
          "Gluten-Free"
        ]
      },
      {
        "name": "Steamed Asparagus",
        "category": "Sides/Extras",
        "price": 4.99,
        "description": "Fresh asparagus spears lightly steamed and seasoned with olive oil, salt, and pepper.",
        "dietary": [
          "Vegan",
          "Gluten-Free"
        ]
      },
      {
        "name": "Kids Chicken Tenders",
        "category": "Kids/Lunch Specials",
        "price": 6.99,
        "description": "Two crispy chicken tenders served with french fries and honey mustard.",
        "dietary": []
      },
      {
        "name": "Kids Cheeseburger",
        "category": "Kids/Lunch Specials",
        "price": 6.99,
        "description": "Single-patty cheeseburger with American cheese, served with french fries.",
        "dietary": []
      },
      {
        "name": "Kids Mac & Cheese",
        "category": "Kids/Lunch Specials",
        "price": 5.99,
        "description": "Classic creamy macaroni and cheese served with a side of fruit.",
        "dietary": [
          "Vegetarian"
        ]
      },
      {
        "name": "Lunch BLT Special",
        "category": "Kids/Lunch Specials",
        "price": 9.99,
        "description": "Crisp bacon, lettuce, and fresh tomatoes on toasted white bread, served with a cup of soup.",
        "dietary": []
      },
      {
        "name": "Texas Pecan Pie",
        "category": "Desserts",
        "price": 7.99,
        "description": "Traditional Southern pecan pie with a flaky crust, served warm with a scoop of vanilla bean ice cream.",
        "dietary": [
          "Vegetarian"
        ]
      },
      {
        "name": "New York Cheesecake",
        "category": "Desserts",
        "price": 8.49,
        "description": "Rich and creamy classic New York style cheesecake topped with strawberry compote.",
        "dietary": [
          "Vegetarian"
        ]
      },
      {
        "name": "Chocolate Lava Cake",
        "category": "Desserts",
        "price": 8.99,
        "description": "Warm chocolate cake with a molten chocolate center, served with whipped cream and chocolate drizzle.",
        "dietary": [
          "Vegetarian"
        ]
      },
      {
        "name": "Sweet Tea",
        "category": "Beverages",
        "price": 2.99,
        "description": "Freshly brewed Southern-style sweet iced tea.",
        "dietary": [
          "Vegan",
          "Gluten-Free"
        ]
      },
      {
        "name": "Unsweetened Iced Tea",
        "category": "Beverages",
        "price": 2.99,
        "description": "Freshly brewed black tea served over ice with a lemon wedge.",
        "dietary": [
          "Vegan",
          "Gluten-Free"
        ]
      },
      {
        "name": "Coca-Cola",
        "category": "Beverages",
        "price": 2.99,
        "description": "Classic fountain soda.",
        "dietary": [
          "Vegan",
          "Gluten-Free"
        ]
      },
      {
        "name": "Diet Coke",
        "category": "Beverages",
        "price": 2.99,
        "description": "Diet fountain soda.",
        "dietary": [
          "Vegan",
          "Gluten-Free"
        ]
      },
      {
        "name": "Dr Pepper",
        "category": "Beverages",
        "price": 2.99,
        "description": "Original Texas blend fountain soda.",
        "dietary": [
          "Vegan",
          "Gluten-Free"
        ]
      },
      {
        "name": "Sprite",
        "category": "Beverages",
        "price": 2.99,
        "description": "Lemon-lime fountain soda.",
        "dietary": [
          "Vegan",
          "Gluten-Free"
        ]
      },
      {
        "name": "Lemonade",
        "category": "Beverages",
        "price": 3.49,
        "description": "House-made classic tart and sweet lemonade.",
        "dietary": [
          "Vegan",
          "Gluten-Free"
        ]
      },
      {
        "name": "Bottled Sparkling Water",
        "category": "Beverages",
        "price": 3.99,
        "description": "Refreshing sparkling mineral water.",
        "dietary": [
          "Vegan",
          "Gluten-Free"
        ]
      },
      {
        "name": "Draft Craft Beer (IPA)",
        "category": "Beverages",
        "price": 6.5,
        "description": "Local Texas India Pale Ale on draft.",
        "dietary": [
          "Vegan"
        ]
      },
      {
        "name": "House Red Wine",
        "category": "Beverages",
        "price": 8,
        "description": "Glass of robust Cabernet Sauvignon.",
        "dietary": [
          "Vegan"
        ]
      },
      {
        "name": "House White Wine",
        "category": "Beverages",
        "price": 8,
        "description": "Glass of crisp Chardonnay.",
        "dietary": [
          "Vegan"
        ]
      },
      {
        "name": "Classic Margarita",
        "category": "Beverages",
        "price": 9.5,
        "description": "Tequila, triple sec, and fresh lime juice served on the rocks with a salted rim.",
        "dietary": [
          "Vegan",
          "Gluten-Free"
        ]
      }
    ],
    "id": "undefined-austin",
    "lastVerified": "2027-01-01T13:27:04.625Z"
  },
  {
    "0": "P",
    "1": "h",
    "2": "o",
    "3": " ",
    "4": "B",
    "5": "i",
    "6": "n",
    "7": "h",
    "8": " ",
    "9": "B",
    "10": "y",
    "11": " ",
    "12": "N",
    "13": "i",
    "14": "g",
    "15": "h",
    "16": "t",
    "17": ",",
    "18": " ",
    "19": "1",
    "20": "2",
    "21": "1",
    "22": "4",
    "23": "8",
    "24": " ",
    "25": "B",
    "26": "e",
    "27": "l",
    "28": "l",
    "29": "a",
    "30": "i",
    "31": "r",
    "32": "e",
    "33": " ",
    "34": "B",
    "35": "l",
    "36": "v",
    "37": "d",
    "38": ",",
    "39": " ",
    "40": "H",
    "41": "o",
    "42": "u",
    "43": "s",
    "44": "t",
    "45": "o",
    "46": "n",
    "47": ",",
    "48": " ",
    "49": "T",
    "50": "X",
    "51": " ",
    "52": "7",
    "53": "7",
    "54": "0",
    "55": "7",
    "56": "2",
    "name": "Undefined Restaurant",
    "city": "Austin",
    "state": "Texas",
    "address": "123 Unknown Way, Austin, TX 78701",
    "cuisine": "American Contemporary",
    "hours": "Mon-Sun: 11:00 AM - 10:00 PM",
    "items": [
      {
        "name": "Crispy Calamari",
        "category": "Appetizers",
        "price": 14,
        "description": "Lightly breaded and fried calamari served with house-made marinara and lemon garlic aioli.",
        "dietary": []
      },
      {
        "name": "Spinach Artichoke Dip",
        "category": "Appetizers",
        "price": 12,
        "description": "Creamy blend of spinach, artichokes, and melted cheeses, served with warm tortilla chips.",
        "dietary": [
          "Vegetarian"
        ]
      },
      {
        "name": "Loaded Texas Nachos",
        "category": "Appetizers",
        "price": 15,
        "description": "Tortilla chips layered with queso, black beans, jalapenos, pico de gallo, sour cream, and smoked brisket.",
        "dietary": []
      },
      {
        "name": "Tomato Basil Soup",
        "category": "Soups/Salads",
        "price": 7,
        "description": "Classic creamy tomato soup topped with fresh basil chiffonade and garlic croutons.",
        "dietary": [
          "Vegetarian"
        ]
      },
      {
        "name": "Tortilla Soup",
        "category": "Soups/Salads",
        "price": 8,
        "description": "Rich chicken broth with shredded chicken, tortilla strips, avocado, cheese, and cilantro.",
        "dietary": []
      },
      {
        "name": "Caesar Salad",
        "category": "Soups/Salads",
        "price": 11,
        "description": "Crisp romaine lettuce tossed in creamy Caesar dressing, parmesan cheese, and garlic croutons.",
        "dietary": [
          "Vegetarian"
        ]
      },
      {
        "name": "House Green Salad",
        "category": "Soups/Salads",
        "price": 9,
        "description": "Mixed greens, cherry tomatoes, cucumbers, carrots, and balsamic vinaigrette.",
        "dietary": [
          "Vegan",
          "Gluten-Free"
        ]
      },
      {
        "name": "Grilled Ribeye Steak",
        "category": "Main Entrees",
        "price": 34,
        "description": "14oz prime ribeye cooked to order, served with garlic mashed potatoes and seasonal vegetables.",
        "dietary": [
          "Gluten-Free"
        ]
      },
      {
        "name": "Pan-Seared Salmon",
        "category": "Main Entrees",
        "price": 26,
        "description": "Fresh Atlantic salmon fillet with lemon herb butter, wild rice, and asparagus.",
        "dietary": [
          "Gluten-Free"
        ]
      },
      {
        "name": "Chicken Fried Steak",
        "category": "Main Entrees",
        "price": 20,
        "description": "Hand-battered beef cutlet deep-fried and smothered in country gravy, served with fries and Texas toast.",
        "dietary": []
      },
      {
        "name": "Street Tacos",
        "category": "Tacos/Burgers/Sandwiches/Pizza/Pasta",
        "price": 14,
        "description": "Three corn tortillas filled with grilled carne asada, cilantro, onions, and salsa verde.",
        "dietary": [
          "Gluten-Free"
        ]
      },
      {
        "name": "Classic Cheeseburger",
        "category": "Tacos/Burgers/Sandwiches/Pizza/Pasta",
        "price": 15,
        "description": "Half-pound Angus beef patty, cheddar cheese, lettuce, tomato, onion, and pickles on a brioche bun.",
        "dietary": []
      },
      {
        "name": "BBQ Pulled Pork Sandwich",
        "category": "Tacos/Burgers/Sandwiches/Pizza/Pasta",
        "price": 14,
        "description": "Slow-smoked pulled pork tossed in tangy BBQ sauce, topped with coleslaw on a toasted bun.",
        "dietary": []
      },
      {
        "name": "Margherita Pizza",
        "category": "Tacos/Burgers/Sandwiches/Pizza/Pasta",
        "price": 16,
        "description": "Hand-tossed dough with San Marzano tomato sauce, fresh mozzarella, and basil leaves.",
        "dietary": [
          "Vegetarian"
        ]
      },
      {
        "name": "Fettuccine Alfredo",
        "category": "Tacos/Burgers/Sandwiches/Pizza/Pasta",
        "price": 18,
        "description": "Fettuccine pasta tossed in a rich, creamy garlic parmesan sauce.",
        "dietary": [
          "Vegetarian"
        ]
      },
      {
        "name": "French Fries",
        "category": "Sides/Extras",
        "price": 5,
        "description": "Crispy golden french fries seasoned with sea salt.",
        "dietary": [
          "Vegan",
          "Gluten-Free"
        ]
      },
      {
        "name": "Mac and Cheese",
        "category": "Sides/Extras",
        "price": 6,
        "description": "Cavatappi pasta in a rich, four-cheese blend with a toasted breadcrumb topping.",
        "dietary": [
          "Vegetarian"
        ]
      },
      {
        "name": "Seasonal Vegetables",
        "category": "Sides/Extras",
        "price": 5,
        "description": "Steamed broccoli, zucchini, and carrots tossed in olive oil and herbs.",
        "dietary": [
          "Vegan",
          "Gluten-Free"
        ]
      },
      {
        "name": "Side Salad",
        "category": "Sides/Extras",
        "price": 5,
        "description": "Small mixed greens salad with choice of dressing.",
        "dietary": [
          "Vegan",
          "Gluten-Free"
        ]
      },
      {
        "name": "Kids Chicken Tenders",
        "category": "Kids/Lunch Specials",
        "price": 8,
        "description": "Two crispy chicken tenders served with french fries and honey mustard.",
        "dietary": []
      },
      {
        "name": "Kids Cheeseburger",
        "category": "Kids/Lunch Specials",
        "price": 8,
        "description": "Smaller beef patty with cheese, served with french fries.",
        "dietary": []
      },
      {
        "name": "Kids Mac & Cheese",
        "category": "Kids/Lunch Specials",
        "price": 7,
        "description": "Classic macaroni pasta in creamy cheddar cheese sauce.",
        "dietary": [
          "Vegetarian"
        ]
      },
      {
        "name": "Lunch Burger Special",
        "category": "Kids/Lunch Specials",
        "price": 12,
        "description": "Quarter-pound burger with fries and a soft drink, served Mon-Fri 11am-3pm.",
        "dietary": []
      },
      {
        "name": "New York Cheesecake",
        "category": "Desserts",
        "price": 8,
        "description": "Classic creamy cheesecake with a graham cracker crust and strawberry drizzle.",
        "dietary": [
          "Vegetarian"
        ]
      },
      {
        "name": "Chocolate Lava Cake",
        "category": "Desserts",
        "price": 9,
        "description": "Warm chocolate cake with a molten center, served with vanilla bean ice cream.",
        "dietary": [
          "Vegetarian"
        ]
      },
      {
        "name": "Texas Pecan Pie",
        "category": "Desserts",
        "price": 8,
        "description": "Traditional southern pecan pie served warm with whipped cream.",
        "dietary": [
          "Vegetarian"
        ]
      },
      {
        "name": "Coca-Cola",
        "category": "Beverages",
        "price": 3,
        "description": "Fountain drink, free refills.",
        "dietary": [
          "Vegan",
          "Gluten-Free"
        ]
      },
      {
        "name": "Diet Coke",
        "category": "Beverages",
        "price": 3,
        "description": "Fountain drink, free refills.",
        "dietary": [
          "Vegan",
          "Gluten-Free"
        ]
      },
      {
        "name": "Sprite",
        "category": "Beverages",
        "price": 3,
        "description": "Fountain drink, free refills.",
        "dietary": [
          "Vegan",
          "Gluten-Free"
        ]
      },
      {
        "name": "Dr Pepper",
        "category": "Beverages",
        "price": 3,
        "description": "Classic Texas favorite fountain drink, free refills.",
        "dietary": [
          "Vegan",
          "Gluten-Free"
        ]
      },
      {
        "name": "Iced Tea",
        "category": "Beverages",
        "price": 3,
        "description": "Freshly brewed sweet or unsweetened iced tea.",
        "dietary": [
          "Vegan",
          "Gluten-Free"
        ]
      },
      {
        "name": "Lemonade",
        "category": "Beverages",
        "price": 3.5,
        "description": "House-made classic lemonade.",
        "dietary": [
          "Vegan",
          "Gluten-Free"
        ]
      },
      {
        "name": "Coffee",
        "category": "Beverages",
        "price": 3,
        "description": "Freshly brewed drip coffee.",
        "dietary": [
          "Vegan",
          "Gluten-Free"
        ]
      },
      {
        "name": "Draft Craft Beer",
        "category": "Beverages",
        "price": 6.5,
        "description": "Selection of local Texas craft beers on tap. Ask server for current options.",
        "dietary": [
          "Vegan"
        ]
      },
      {
        "name": "House Red Wine",
        "category": "Beverages",
        "price": 9,
        "description": "Glass of cabernet sauvignon.",
        "dietary": [
          "Vegan",
          "Gluten-Free"
        ]
      },
      {
        "name": "House White Wine",
        "category": "Beverages",
        "price": 9,
        "description": "Glass of chardonnay.",
        "dietary": [
          "Vegan",
          "Gluten-Free"
        ]
      }
    ],
    "id": "undefined-restaurant-austin",
    "lastVerified": "2027-01-01T13:27:14.034Z"
  },
  {
    "0": "H",
    "1": "u",
    "2": "g",
    "3": "o",
    "4": "'",
    "5": "s",
    "6": ",",
    "7": " ",
    "8": "1",
    "9": "6",
    "10": "0",
    "11": "0",
    "12": " ",
    "13": "W",
    "14": "e",
    "15": "s",
    "16": "t",
    "17": "h",
    "18": "e",
    "19": "i",
    "20": "m",
    "21": "e",
    "22": "r",
    "23": " ",
    "24": "R",
    "25": "d",
    "26": ",",
    "27": " ",
    "28": "H",
    "29": "o",
    "30": "u",
    "31": "s",
    "32": "t",
    "33": "o",
    "34": "n",
    "35": ",",
    "36": " ",
    "37": "T",
    "38": "X",
    "39": " ",
    "40": "7",
    "41": "7",
    "42": "0",
    "43": "0",
    "44": "6",
    "name": "undefined",
    "city": "Austin",
    "state": "Texas",
    "address": "123 Unknown St, Austin, TX 78701",
    "cuisine": "American",
    "hours": "Mon-Sun: 11:00 AM - 10:00 PM",
    "items": [
      {
        "name": "Crispy Calamari",
        "category": "Appetizers",
        "price": 12.99,
        "description": "Lightly breaded and fried calamari served with house-made marinara and lemon wedge.",
        "dietary": [
          "Seafood"
        ]
      },
      {
        "name": "Spinach Artichoke Dip",
        "category": "Appetizers",
        "price": 10.99,
        "description": "Creamy blend of spinach, artichokes, and melted cheeses served with warm tortilla chips.",
        "dietary": [
          "Vegetarian",
          "Gluten-Free"
        ]
      },
      {
        "name": "Loaded Potato Skins",
        "category": "Appetizers",
        "price": 9.99,
        "description": "Crispy potato skins loaded with cheddar cheese, bacon bits, and green onions, served with sour cream.",
        "dietary": [
          "Gluten-Free"
        ]
      },
      {
        "name": "Tomato Basil Soup",
        "category": "Soups/Salads",
        "price": 6.99,
        "description": "Rich and creamy tomato soup infused with fresh basil and topped with garlic croutons.",
        "dietary": [
          "Vegetarian"
        ]
      },
      {
        "name": "Classic Caesar Salad",
        "category": "Soups/Salads",
        "price": 9.99,
        "description": "Crisp romaine lettuce tossed in creamy Caesar dressing, parmesan cheese, and garlic croutons.",
        "dietary": [
          "Vegetarian"
        ]
      },
      {
        "name": "Grilled Chicken Cobb Salad",
        "category": "Soups/Salads",
        "price": 14.99,
        "description": "Mixed greens topped with grilled chicken, avocado, bacon, hard-boiled egg, tomatoes, and blue cheese crumbles.",
        "dietary": [
          "Gluten-Free"
        ]
      },
      {
        "name": "Filet Mignon",
        "category": "Main Entrees",
        "price": 32.99,
        "description": "8oz tender center-cut filet mignon served with garlic mashed potatoes and grilled asparagus.",
        "dietary": [
          "Gluten-Free"
        ]
      },
      {
        "name": "Pan-Seared Atlantic Salmon",
        "category": "Main Entrees",
        "price": 24.99,
        "description": "Fresh salmon fillet pan-seared with lemon-herb butter, served with wild rice and seasonal vegetables.",
        "dietary": [
          "Gluten-Free",
          "Seafood"
        ]
      },
      {
        "name": "Chicken Parmesan",
        "category": "Main Entrees",
        "price": 19.99,
        "description": "Breaded chicken breast topped with marinara sauce and melted mozzarella, served over spaghetti.",
        "dietary": []
      },
      {
        "name": "Street Tacos",
        "category": "Tacos/Burgers/Sandwiches/Pizza/Pasta",
        "price": 13.99,
        "description": "Three corn tortillas filled with grilled steak, onions, cilantro, and salsa verde, served with rice and beans.",
        "dietary": [
          "Gluten-Free"
        ]
      },
      {
        "name": "The Undefined Burger",
        "category": "Tacos/Burgers/Sandwiches/Pizza/Pasta",
        "price": 15.49,
        "description": "Half-pound Angus beef patty with cheddar cheese, bacon, lettuce, tomato, and special sauce on a brioche bun.",
        "dietary": []
      },
      {
        "name": "Classic Club Sandwich",
        "category": "Tacos/Burgers/Sandwiches/Pizza/Pasta",
        "price": 12.49,
        "description": "Triple-decker sandwich with roasted turkey, ham, bacon, lettuce, tomato, and mayo on toasted sourdough.",
        "dietary": []
      },
      {
        "name": "Margherita Pizza",
        "category": "Tacos/Burgers/Sandwiches/Pizza/Pasta",
        "price": 14.99,
        "description": "Hand-tossed pizza crust topped with fresh mozzarella, sliced tomatoes, and basil leaves.",
        "dietary": [
          "Vegetarian"
        ]
      },
      {
        "name": "Fettuccine Alfredo",
        "category": "Tacos/Burgers/Sandwiches/Pizza/Pasta",
        "price": 16.99,
        "description": "Fettuccine pasta tossed in a rich, creamy garlic parmesan sauce.",
        "dietary": [
          "Vegetarian"
        ]
      },
      {
        "name": "French Fries",
        "category": "Sides/Extras",
        "price": 4.99,
        "description": "Crispy golden french fries seasoned with sea salt.",
        "dietary": [
          "Vegan",
          "Gluten-Free"
        ]
      },
      {
        "name": "Garlic Mashed Potatoes",
        "category": "Sides/Extras",
        "price": 5.49,
        "description": "Smooth and creamy mashed potatoes whipped with roasted garlic.",
        "dietary": [
          "Vegetarian",
          "Gluten-Free"
        ]
      },
      {
        "name": "Seasonal Vegetables",
        "category": "Sides/Extras",
        "price": 4.99,
        "description": "A mix of freshly steamed seasonal vegetables tossed in olive oil.",
        "dietary": [
          "Vegan",
          "Gluten-Free"
        ]
      },
      {
        "name": "Kids Chicken Tenders",
        "category": "Kids/Lunch Specials",
        "price": 7.99,
        "description": "Two crispy chicken tenders served with french fries and honey mustard.",
        "dietary": []
      },
      {
        "name": "Kids Grilled Cheese",
        "category": "Kids/Lunch Specials",
        "price": 6.99,
        "description": "Classic American cheese melted between toasted white bread, served with fruit.",
        "dietary": [
          "Vegetarian"
        ]
      },
      {
        "name": "Lunch Burger Special",
        "category": "Kids/Lunch Specials",
        "price": 10.99,
        "description": "Quarter-pound burger with cheese and fries, served Monday through Friday from 11 AM to 3 PM.",
        "dietary": []
      },
      {
        "name": "New York Cheesecake",
        "category": "Desserts",
        "price": 7.99,
        "description": "Rich and creamy classic New York style cheesecake topped with strawberry coulis.",
        "dietary": [
          "Vegetarian"
        ]
      },
      {
        "name": "Chocolate Lava Cake",
        "category": "Desserts",
        "price": 8.49,
        "description": "Warm chocolate cake with a molten chocolate center, served with vanilla bean ice cream.",
        "dietary": [
          "Vegetarian"
        ]
      },
      {
        "name": "Coca-Cola",
        "category": "Beverages",
        "price": 2.99,
        "description": "Classic fountain soda.",
        "dietary": [
          "Vegan",
          "Gluten-Free"
        ]
      },
      {
        "name": "Diet Coke",
        "category": "Beverages",
        "price": 2.99,
        "description": "Diet fountain soda.",
        "dietary": [
          "Vegan",
          "Gluten-Free"
        ]
      },
      {
        "name": "Sprite",
        "category": "Beverages",
        "price": 2.99,
        "description": "Lemon-lime fountain soda.",
        "dietary": [
          "Vegan",
          "Gluten-Free"
        ]
      },
      {
        "name": "Iced Tea",
        "category": "Beverages",
        "price": 2.99,
        "description": "Freshly brewed unsweetened or sweet iced tea.",
        "dietary": [
          "Vegan",
          "Gluten-Free"
        ]
      },
      {
        "name": "House Coffee",
        "category": "Beverages",
        "price": 2.49,
        "description": "Freshly brewed regular or decaf coffee.",
        "dietary": [
          "Vegan",
          "Gluten-Free"
        ]
      },
      {
        "name": "Draft Craft Beer",
        "category": "Beverages",
        "price": 6.5,
        "description": "Selection of local rotating craft beers on draft.",
        "dietary": [
          "Vegan"
        ]
      },
      {
        "name": "House Red Wine",
        "category": "Beverages",
        "price": 8,
        "description": "Glass of our featured house red wine.",
        "dietary": [
          "Vegan"
        ]
      },
      {
        "name": "House White Wine",
        "category": "Beverages",
        "price": 8,
        "description": "Glass of our featured house white wine.",
        "dietary": [
          "Vegan"
        ]
      }
    ],
    "id": "undefined-austin",
    "lastVerified": "2027-01-01T13:27:31.327Z"
  },
  {
    "0": "T",
    "1": "r",
    "2": "u",
    "3": "t",
    "4": "h",
    "5": " ",
    "6": "B",
    "7": "B",
    "8": "Q",
    "9": ",",
    "10": " ",
    "11": "1",
    "12": "1",
    "13": "0",
    "14": " ",
    "15": "S",
    "16": " ",
    "17": "H",
    "18": "e",
    "19": "i",
    "20": "g",
    "21": "h",
    "22": "t",
    "23": "s",
    "24": " ",
    "25": "B",
    "26": "l",
    "27": "v",
    "28": "d",
    "29": ",",
    "30": " ",
    "31": "H",
    "32": "o",
    "33": "u",
    "34": "s",
    "35": "t",
    "36": "o",
    "37": "n",
    "38": ",",
    "39": " ",
    "40": "T",
    "41": "X",
    "42": " ",
    "43": "7",
    "44": "7",
    "45": "0",
    "46": "0",
    "47": "7",
    "name": "undefined",
    "city": "Austin",
    "state": "Texas",
    "address": "123 Unknown St",
    "cuisine": "American",
    "hours": "Mon-Sun: 11:00 AM - 10:00 PM",
    "items": [
      {
        "name": "Loaded Queso & Chips",
        "category": "Appetizers",
        "price": 8.99,
        "description": "Warm house-made queso topped with pico de gallo, guacamole, and cilantro. Served with tortilla chips.",
        "dietary": [
          "Vegetarian",
          "Gluten-Free"
        ]
      },
      {
        "name": "Crispy Calamari",
        "category": "Appetizers",
        "price": 11.49,
        "description": "Lightly battered and fried calamari served with spicy marinara and lemon wedges.",
        "dietary": []
      },
      {
        "name": "Southwest Eggrolls",
        "category": "Appetizers",
        "price": 9.99,
        "description": "Crispy eggrolls filled with chicken, black beans, corn, jack cheese, red peppers, and spinach. Served with avocado ranch.",
        "dietary": []
      },
      {
        "name": "Classic Tomato Basil Soup",
        "category": "Soups/Salads",
        "price": 5.99,
        "description": "Creamy vine-ripened tomato soup infused with fresh basil and topped with garlic croutons.",
        "dietary": [
          "Vegetarian"
        ]
      },
      {
        "name": "Tortilla Soup",
        "category": "Soups/Salads",
        "price": 6.49,
        "description": "Traditional chicken broth with shredded chicken, tortilla strips, melted cheese, and avocado slices.",
        "dietary": [
          "Gluten-Free"
        ]
      },
      {
        "name": "Caesar Salad",
        "category": "Soups/Salads",
        "price": 8.99,
        "description": "Crisp romaine lettuce tossed in creamy Caesar dressing, parmesan cheese, and garlic herb croutons.",
        "dietary": [
          "Vegetarian"
        ]
      },
      {
        "name": "Grilled Chicken Cobb Salad",
        "category": "Soups/Salads",
        "price": 12.99,
        "description": "Mixed greens topped with grilled chicken, bacon, hard-boiled eggs, tomatoes, blue cheese crumbles, and avocado.",
        "dietary": [
          "Gluten-Free"
        ]
      },
      {
        "name": "Texas Ribeye Steak",
        "category": "Main Entrees",
        "price": 28.99,
        "description": "14 oz hand-cut ribeye grilled to perfection, served with garlic mashed potatoes and grilled asparagus.",
        "dietary": [
          "Gluten-Free"
        ]
      },
      {
        "name": "Pan-Seared Salmon",
        "category": "Main Entrees",
        "price": 22.49,
        "description": "Fresh Atlantic salmon fillet with lemon butter herb sauce, served with wild rice and seasonal vegetables.",
        "dietary": [
          "Gluten-Free"
        ]
      },
      {
        "name": "Chicken Fried Steak",
        "category": "Main Entrees",
        "price": 16.99,
        "description": "Hand-breaded beef cutlet deep-fried and smothered in country gravy, served with thick-cut fries and Texas toast.",
        "dietary": []
      },
      {
        "name": "BBQ Pork Ribs",
        "category": "Main Entrees",
        "price": 24.99,
        "description": "Slow-cooked fall-off-the-bone pork ribs glazed with house-made smoky barbecue sauce. Served with coleslaw and baked beans.",
        "dietary": []
      },
      {
        "name": "Street Tacos (3x)",
        "category": "Tacos/Burgers/Sandwiches/Pizza/Pasta",
        "price": 11.99,
        "description": "Corn tortillas filled with marinated carne asada, onions, cilantro, and cotija cheese. Served with lime and salsa.",
        "dietary": [
          "Gluten-Free"
        ]
      },
      {
        "name": "The Undefined Burger",
        "category": "Tacos/Burgers/Sandwiches/Pizza/Pasta",
        "price": 13.49,
        "description": "Half-pound Angus beef patty with cheddar cheese, applewood smoked bacon, lettuce, tomato, and special sauce on a brioche bun.",
        "dietary": []
      },
      {
        "name": "Crispy Chicken Club Sandwich",
        "category": "Tacos/Burgers/Sandwiches/Pizza/Pasta",
        "price": 12.49,
        "description": "Fried chicken breast, bacon, Swiss cheese, lettuce, tomato, and honey mustard on toasted sourdough.",
        "dietary": []
      },
      {
        "name": "Margherita Pizza",
        "category": "Tacos/Burgers/Sandwiches/Pizza/Pasta",
        "price": 14.99,
        "description": "Hand-tossed dough with San Marzano tomato sauce, fresh mozzarella, basil, and extra virgin olive oil.",
        "dietary": [
          "Vegetarian"
        ]
      },
      {
        "name": "Creamy Fettuccine Alfredo",
        "category": "Tacos/Burgers/Sandwiches/Pizza/Pasta",
        "price": 15.99,
        "description": "Fettuccine pasta tossed in a rich, creamy garlic parmesan sauce. Add grilled chicken or shrimp for an extra charge.",
        "dietary": [
          "Vegetarian"
        ]
      },
      {
        "name": "French Fries",
        "category": "Sides/Extras",
        "price": 4.49,
        "description": "Crispy golden french fries seasoned with sea salt.",
        "dietary": [
          "Vegetarian",
          "Vegan",
          "Gluten-Free"
        ]
      },
      {
        "name": "Garlic Mashed Potatoes",
        "category": "Sides/Extras",
        "price": 4.99,
        "description": "Smooth mashed potatoes infused with roasted garlic and butter.",
        "dietary": [
          "Vegetarian",
          "Gluten-Free"
        ]
      },
      {
        "name": "Mac and Cheese",
        "category": "Sides/Extras",
        "price": 5.49,
        "description": "Cavatappi pasta in a creamy, four-cheese blend with a breadcrumb crust.",
        "dietary": [
          "Vegetarian"
        ]
      },
      {
        "name": "Grilled Asparagus",
        "category": "Sides/Extras",
        "price": 5.29,
        "description": "Fresh asparagus spears grilled with olive oil, salt, and pepper.",
        "dietary": [
          "Vegetarian",
          "Vegan",
          "Gluten-Free"
        ]
      },
      {
        "name": "Kids Cheeseburger",
        "category": "Kids/Lunch Specials",
        "price": 6.99,
        "description": "Single beef patty with American cheese on a plain bun. Served with fries.",
        "dietary": []
      },
      {
        "name": "Kids Chicken Tenders",
        "category": "Kids/Lunch Specials",
        "price": 6.99,
        "description": "Two crispy chicken tenders served with ranch dressing and fries.",
        "dietary": []
      },
      {
        "name": "Kids Macaroni & Cheese",
        "category": "Kids/Lunch Specials",
        "price": 5.99,
        "description": "Classic creamy macaroni and cheese with no sides included.",
        "dietary": [
          "Vegetarian"
        ]
      },
      {
        "name": "Lunch Burger Combo",
        "category": "Kids/Lunch Specials",
        "price": 9.99,
        "description": "Smaller portion burger served with fries and a soft drink. Available Monday-Friday 11am-3pm.",
        "dietary": []
      },
      {
        "name": "New York Cheesecake",
        "category": "Desserts",
        "price": 7.49,
        "description": "Rich and creamy classic cheesecake with a graham cracker crust, topped with strawberry drizzle.",
        "dietary": [
          "Vegetarian"
        ]
      },
      {
        "name": "Chocolate Lava Cake",
        "category": "Desserts",
        "price": 8.49,
        "description": "Warm chocolate cake with a molten chocolate center, served with a scoop of vanilla bean ice cream.",
        "dietary": [
          "Vegetarian"
        ]
      },
      {
        "name": "Texas Pecan Pie",
        "category": "Desserts",
        "price": 7.99,
        "description": "Traditional sweet pecan pie served warm with whipped cream.",
        "dietary": [
          "Vegetarian"
        ]
      },
      {
        "name": "Coca-Cola",
        "category": "Beverages",
        "price": 2.99,
        "description": "Classic fountain soda.",
        "dietary": [
          "Vegan",
          "Gluten-Free"
        ]
      },
      {
        "name": "Diet Coke",
        "category": "Beverages",
        "price": 2.99,
        "description": "Diet fountain soda.",
        "dietary": [
          "Vegan",
          "Gluten-Free"
        ]
      },
      {
        "name": "Sprite",
        "category": "Beverages",
        "price": 2.99,
        "description": "Lemon-lime fountain soda.",
        "dietary": [
          "Vegan",
          "Gluten-Free"
        ]
      },
      {
        "name": "Dr Pepper",
        "category": "Beverages",
        "price": 2.99,
        "description": "The classic Texas favorite.",
        "dietary": [
          "Vegan",
          "Gluten-Free"
        ]
      },
      {
        "name": "Sweet Iced Tea",
        "category": "Beverages",
        "price": 2.99,
        "description": "Freshly brewed southern-style sweet tea.",
        "dietary": [
          "Vegan",
          "Gluten-Free"
        ]
      },
      {
        "name": "Unsweet Iced Tea",
        "category": "Beverages",
        "price": 2.99,
        "description": "Freshly brewed black tea served over ice.",
        "dietary": [
          "Vegan",
          "Gluten-Free"
        ]
      },
      {
        "name": "Lemonade",
        "category": "Beverages",
        "price": 3.49,
        "description": "House-made fresh squeezed lemonade.",
        "dietary": [
          "Vegan",
          "Gluten-Free"
        ]
      },
      {
        "name": "Draft Craft Beer",
        "category": "Beverages",
        "price": 6,
        "description": "Ask your server for our current rotational local craft beer selections.",
        "dietary": [
          "Vegan"
        ]
      },
      {
        "name": "House Red Wine",
        "category": "Beverages",
        "price": 8.5,
        "description": "Glass of Cabernet Sauvignon.",
        "dietary": [
          "Vegan"
        ]
      },
      {
        "name": "House White Wine",
        "category": "Beverages",
        "price": 8.5,
        "description": "Glass of Chardonnay.",
        "dietary": [
          "Vegan"
        ]
      }
    ],
    "id": "undefined-austin",
    "lastVerified": "2027-01-01T13:27:42.314Z"
  },
  {
    "0": "A",
    "1": "g",
    "2": "a",
    "3": "'",
    "4": "s",
    "5": " ",
    "6": "R",
    "7": "e",
    "8": "s",
    "9": "t",
    "10": "a",
    "11": "u",
    "12": "r",
    "13": "a",
    "14": "n",
    "15": "t",
    "16": " ",
    "17": "&",
    "18": " ",
    "19": "C",
    "20": "a",
    "21": "t",
    "22": "e",
    "23": "r",
    "24": "i",
    "25": "n",
    "26": "g",
    "27": ",",
    "28": " ",
    "29": "1",
    "30": "1",
    "31": "8",
    "32": "4",
    "33": "2",
    "34": " ",
    "35": "W",
    "36": "i",
    "37": "l",
    "38": "c",
    "39": "r",
    "40": "e",
    "41": "s",
    "42": "t",
    "43": " ",
    "44": "D",
    "45": "r",
    "46": ",",
    "47": " ",
    "48": "H",
    "49": "o",
    "50": "u",
    "51": "s",
    "52": "t",
    "53": "o",
    "54": "n",
    "55": ",",
    "56": " ",
    "57": "T",
    "58": "X",
    "59": " ",
    "60": "7",
    "61": "7",
    "62": "0",
    "63": "3",
    "64": "1",
    "name": "Undefined",
    "city": "Austin",
    "state": "Texas",
    "address": "123 Unknown St",
    "cuisine": "American",
    "hours": "Mon-Sun: 11:00 AM - 10:00 PM",
    "items": [
      {
        "name": "Mystery Queso",
        "category": "Appetizers",
        "price": 8.99,
        "description": "Blended melted cheeses with a secret kick, served with warm tortilla chips.",
        "dietary": [
          "Vegetarian"
        ]
      },
      {
        "name": "Null Fries",
        "category": "Appetizers",
        "price": 6.5,
        "description": "Crispy french fries tossed in sea salt and zero-flavor seasoning.",
        "dietary": [
          "Vegan",
          "Gluten-Free"
        ]
      },
      {
        "name": "Void Salad",
        "category": "Soups/Salads",
        "price": 9.99,
        "description": "Mixed greens, emptiness, black olives, and house vinaigrette.",
        "dietary": [
          "Vegan",
          "Gluten-Free"
        ]
      },
      {
        "name": "Boolean Tomato Soup",
        "category": "Soups/Salads",
        "price": 5.99,
        "description": "Creamy tomato soup that is either delicious or not. True or false.",
        "dietary": [
          "Vegetarian"
        ]
      },
      {
        "name": "Placeholder Ribeye",
        "category": "Main Entrees",
        "price": 28.99,
        "description": "12oz prime cut steak grilled to your liking with garlic butter.",
        "dietary": [
          "Gluten-Free"
        ]
      },
      {
        "name": "Syntax Error Salmon",
        "category": "Main Entrees",
        "price": 22.5,
        "description": "Pan-seared Atlantic salmon served over a bed of broken asparagus.",
        "dietary": [
          "Gluten-Free"
        ]
      },
      {
        "name": "The 404 Burger",
        "category": "Tacos/Burgers/Sandwiches/Pizza/Pasta",
        "price": 14.5,
        "description": "Beef patty that cannot be found, topped with cheddar, lettuce, and tomato.",
        "dietary": []
      },
      {
        "name": "Infinite Loop Tacos",
        "category": "Tacos/Burgers/Sandwiches/Pizza/Pasta",
        "price": 12.99,
        "description": "Three street tacos filled with repeating layers of barbacoa and cilantro.",
        "dietary": []
      },
      {
        "name": "Stack Overflow Sandwich",
        "category": "Tacos/Burgers/Sandwiches/Pizza/Pasta",
        "price": 13.5,
        "description": "Overstuffed turkey, bacon, avocado, and mayo between three slices of toast.",
        "dietary": []
      },
      {
        "name": "Infinite Pasta",
        "category": "Tacos/Burgers/Sandwiches/Pizza/Pasta",
        "price": 15,
        "description": "Fettuccine Alfredo that keeps refilling until you stop eating.",
        "dietary": [
          "Vegetarian"
        ]
      },
      {
        "name": "Null Pointer Pizza",
        "category": "Tacos/Burgers/Sandwiches/Pizza/Pasta",
        "price": 16,
        "description": "Thin crust pizza with cheese, pepperoni, and a center pointing to nowhere.",
        "dietary": []
      },
      {
        "name": "Extra RAM",
        "category": "Sides/Extras",
        "price": 4.5,
        "description": "Crispy onion rings to boost your system performance.",
        "dietary": [
          "Vegetarian"
        ]
      },
      {
        "name": "Cached Rice",
        "category": "Sides/Extras",
        "price": 3.5,
        "description": "Quickly accessible steamed jasmine rice.",
        "dietary": [
          "Vegan",
          "Gluten-Free"
        ]
      },
      {
        "name": "Junior Variable Tenders",
        "category": "Kids/Lunch Specials",
        "price": 7.99,
        "description": "Three chicken tenders served with a small side of fries.",
        "dietary": []
      },
      {
        "name": "Mini Null Mac & Cheese",
        "category": "Kids/Lunch Specials",
        "price": 6.99,
        "description": "Classic macaroni covered in melted yellow cheese.",
        "dietary": [
          "Vegetarian"
        ]
      },
      {
        "name": "NaN Cake",
        "category": "Desserts",
        "price": 8,
        "description": "Chocolate lava cake that is Not a Number, but definitely delicious.",
        "dietary": [
          "Vegetarian"
        ]
      },
      {
        "name": "Default Cheesecake",
        "category": "Desserts",
        "price": 7.5,
        "description": "New York style cheesecake with a strawberry drizzle fallback.",
        "dietary": [
          "Vegetarian"
        ]
      },
      {
        "name": "Binary Soda",
        "category": "Beverages",
        "price": 3,
        "description": "Your choice of cola, diet cola, or clear soda (1s and 0s).",
        "dietary": [
          "Vegan",
          "Gluten-Free"
        ]
      },
      {
        "name": "Local IPA (Unfiltered)",
        "category": "Beverages",
        "price": 6.5,
        "description": "Draft India Pale Ale straight from the Texas source code.",
        "dietary": [
          "Vegan"
        ]
      },
      {
        "name": "Undefined Tap Water",
        "category": "Beverages",
        "price": 0,
        "description": "Filtered ice water from the municipal system.",
        "dietary": [
          "Vegan",
          "Gluten-Free"
        ]
      }
    ],
    "id": "undefined-austin",
    "lastVerified": "2027-01-01T13:27:52.359Z"
  },
  {
    "0": "T",
    "1": "h",
    "2": "e",
    "3": " ",
    "4": "B",
    "5": "r",
    "6": "e",
    "7": "a",
    "8": "k",
    "9": "f",
    "10": "a",
    "11": "s",
    "12": "t",
    "13": " ",
    "14": "K",
    "15": "l",
    "16": "u",
    "17": "b",
    "18": ",",
    "19": " ",
    "20": "3",
    "21": "7",
    "22": "1",
    "23": "1",
    "24": " ",
    "25": "T",
    "26": "r",
    "27": "a",
    "28": "v",
    "29": "i",
    "30": "s",
    "31": " ",
    "32": "S",
    "33": "t",
    "34": ",",
    "35": " ",
    "36": "H",
    "37": "o",
    "38": "u",
    "39": "s",
    "40": "t",
    "41": "o",
    "42": "n",
    "43": ",",
    "44": " ",
    "45": "T",
    "46": "X",
    "47": " ",
    "48": "7",
    "49": "7",
    "50": "0",
    "51": "0",
    "52": "2",
    "name": "Undefined",
    "city": "Austin",
    "state": "Texas",
    "address": "123 Unknown St",
    "cuisine": "American Contemporary",
    "hours": "Mon-Sun: 11:00 AM - 10:00 PM",
    "items": [
      {
        "name": "Mystery Queso & Chips",
        "category": "Appetizers",
        "price": 8.99,
        "description": "Warm blend of melted unknown cheeses served with house-made tortilla chips.",
        "dietary": [
          "Vegetarian",
          "Gluten-Free"
        ]
      },
      {
        "name": "Void Wings",
        "category": "Appetizers",
        "price": 12.99,
        "description": "Crispy chicken wings tossed in our signature black garlic hot sauce.",
        "dietary": []
      },
      {
        "name": "Null Salad",
        "category": "Soups/Salads",
        "price": 9.49,
        "description": "Mixed greens, cherry tomatoes, cucumbers, and croutons with a blank slate vinaigrette.",
        "dietary": [
          "Vegan",
          "Vegetarian"
        ]
      },
      {
        "name": "Invisible Onion Soup",
        "category": "Soups/Salads",
        "price": 7.99,
        "description": "Caramelized onions in a rich vegetable broth topped with melted swiss cheese and a crostini.",
        "dietary": [
          "Vegetarian"
        ]
      },
      {
        "name": "Blank Canvas Ribeye",
        "category": "Main Entrees",
        "price": 32.99,
        "description": "12oz prime cut ribeye grilled to perfection, served with mashed potatoes and seasonal vegetables.",
        "dietary": [
          "Gluten-Free"
        ]
      },
      {
        "name": "Anonymous Catch of the Day",
        "category": "Main Entrees",
        "price": 26.99,
        "description": "Fresh daily fish selection pan-seared and served over a bed of lemon herb risotto.",
        "dietary": [
          "Gluten-Free"
        ]
      },
      {
        "name": "The Unnamed Taco",
        "category": "Tacos/Burgers/Sandwiches/Pizza/Pasta",
        "price": 4.99,
        "description": "Corn tortilla filled with braised beef, cilantro, onions, and secret salsa.",
        "dietary": [
          "Gluten-Free"
        ]
      },
      {
        "name": "Syntax Error Burger",
        "category": "Tacos/Burgers/Sandwiches/Pizza/Pasta",
        "price": 14.99,
        "description": "Double beef patty, cheddar cheese, bacon, lettuce, tomato, and special sauce on a brioche bun.",
        "dietary": []
      },
      {
        "name": "Abstract Art Sandwich",
        "category": "Tacos/Burgers/Sandwiches/Pizza/Pasta",
        "price": 12.49,
        "description": "Grilled chicken breast, avocado, Swiss cheese, and chipotle mayo on sourdough.",
        "dietary": []
      },
      {
        "name": "Glitched Margherita Pizza",
        "category": "Tacos/Burgers/Sandwiches/Pizza/Pasta",
        "price": 15.99,
        "description": "Wood-fired crust topped with tomato sauce, fresh mozzarella, and basil leaves.",
        "dietary": [
          "Vegetarian"
        ]
      },
      {
        "name": "Infinite Loop Pasta",
        "category": "Tacos/Burgers/Sandwiches/Pizza/Pasta",
        "price": 16.99,
        "description": "Fettuccine pasta tossed in a rich, creamy homemade alfredo sauce.",
        "dietary": [
          "Vegetarian"
        ]
      },
      {
        "name": "Undefined Fries",
        "category": "Sides/Extras",
        "price": 4.99,
        "description": "Hand-cut french fries seasoned with sea salt and black pepper.",
        "dietary": [
          "Vegan",
          "Vegetarian",
          "Gluten-Free"
        ]
      },
      {
        "name": "Blank Rice",
        "category": "Sides/Extras",
        "price": 3.99,
        "description": "Fluffy steamed white rice with herbs.",
        "dietary": [
          "Vegan",
          "Vegetarian",
          "Gluten-Free"
        ]
      },
      {
        "name": "Junior Void Burger",
        "category": "Kids/Lunch Specials",
        "price": 6.99,
        "description": "Single patty burger with cheese and fries, served with a kid's drink.",
        "dietary": []
      },
      {
        "name": "Mini Mac & Cheese",
        "category": "Kids/Lunch Specials",
        "price": 5.99,
        "description": "Classic macaroni pasta in a creamy melted cheddar sauce.",
        "dietary": [
          "Vegetarian"
        ]
      },
      {
        "name": "Error 404 Cake Not Found",
        "category": "Desserts",
        "price": 8.49,
        "description": "Decadent multi-layer chocolate fudge cake.",
        "dietary": [
          "Vegetarian"
        ]
      },
      {
        "name": "Eraser Key Lime Pie",
        "category": "Desserts",
        "price": 7.99,
        "description": "Tart and sweet key lime pie with a graham cracker crust and whipped cream.",
        "dietary": [
          "Vegetarian"
        ]
      },
      {
        "name": "Tap Water",
        "category": "Beverages",
        "price": 0,
        "description": "Freshly filtered local tap water.",
        "dietary": [
          "Vegan",
          "Vegetarian",
          "Gluten-Free"
        ]
      },
      {
        "name": "Cola",
        "category": "Beverages",
        "price": 2.99,
        "description": "Classic fountain soda.",
        "dietary": [
          "Vegan",
          "Vegetarian",
          "Gluten-Free"
        ]
      },
      {
        "name": "Diet Cola",
        "category": "Beverages",
        "price": 2.99,
        "description": "Zero sugar fountain cola.",
        "dietary": [
          "Vegan",
          "Vegetarian",
          "Gluten-Free"
        ]
      },
      {
        "name": "Iced Tea",
        "category": "Beverages",
        "price": 3.49,
        "description": "Freshly brewed sweetened or unsweetened iced tea.",
        "dietary": [
          "Vegan",
          "Vegetarian",
          "Gluten-Free"
        ]
      },
      {
        "name": "Mystery Craft Beer",
        "category": "Beverages",
        "price": 6,
        "description": "Rotating local craft beer can chosen at random.",
        "dietary": []
      }
    ],
    "id": "undefined-austin",
    "lastVerified": "2027-01-01T13:28:03.454Z"
  },
  {
    "0": "C",
    "1": "r",
    "2": "a",
    "3": "w",
    "4": "f",
    "5": "i",
    "6": "s",
    "7": "h",
    "8": " ",
    "9": "&",
    "10": " ",
    "11": "N",
    "12": "o",
    "13": "o",
    "14": "d",
    "15": "l",
    "16": "e",
    "17": "s",
    "18": ",",
    "19": " ",
    "20": "1",
    "21": "1",
    "22": "3",
    "23": "6",
    "24": "0",
    "25": " ",
    "26": "B",
    "27": "e",
    "28": "l",
    "29": "l",
    "30": "a",
    "31": "i",
    "32": "r",
    "33": "e",
    "34": " ",
    "35": "B",
    "36": "l",
    "37": "v",
    "38": "d",
    "39": " ",
    "40": "#",
    "41": "9",
    "42": "9",
    "43": "0",
    "44": ",",
    "45": " ",
    "46": "H",
    "47": "o",
    "48": "u",
    "49": "s",
    "50": "t",
    "51": "o",
    "52": "n",
    "53": ",",
    "54": " ",
    "55": "T",
    "56": "X",
    "57": " ",
    "58": "7",
    "59": "7",
    "60": "0",
    "61": "7",
    "62": "2",
    "name": "Undefined",
    "city": "Austin",
    "state": "Texas",
    "address": "123 Unknown St, Austin, TX 78701",
    "cuisine": "American Contemporary",
    "hours": "Mon-Sun: 11:00 AM - 10:00 PM",
    "items": [
      {
        "name": "Crispy Calamari",
        "category": "Appetizers",
        "price": 14,
        "description": "Lightly battered calamari served with lemon-garlic aioli and marinara sauce.",
        "dietary": []
      },
      {
        "name": "Spinach Artichoke Dip",
        "category": "Appetizers",
        "price": 12,
        "description": "Creamy blend of spinach, artichoke hearts, and melted cheeses, served with warm tortilla chips.",
        "dietary": [
          "Vegetarian",
          "Gluten-Free"
        ]
      },
      {
        "name": "Loaded Potato Skins",
        "category": "Appetizers",
        "price": 11,
        "description": "Crispy potato skins topped with cheddar cheese, bacon bits, green onions, and sour cream.",
        "dietary": [
          "Gluten-Free"
        ]
      },
      {
        "name": "Tomato Basil Soup",
        "category": "Soups/Salads",
        "price": 7,
        "description": "Classic creamy tomato soup infused with fresh basil and served with croutons.",
        "dietary": [
          "Vegetarian"
        ]
      },
      {
        "name": "Tortilla Soup",
        "category": "Soups/Salads",
        "price": 8,
        "description": "Spicy chicken broth with shredded chicken, avocado, corn, tortilla strips, and Monterey Jack cheese.",
        "dietary": [
          "Gluten-Free"
        ]
      },
      {
        "name": "Caesar Salad",
        "category": "Soups/Salads",
        "price": 10,
        "description": "Crisp romaine lettuce tossed in house-made Caesar dressing, parmesan cheese, and garlic croutons.",
        "dietary": [
          "Vegetarian"
        ]
      },
      {
        "name": "House Green Salad",
        "category": "Soups/Salads",
        "price": 9,
        "description": "Mixed field greens, cherry tomatoes, cucumbers, carrots, and balsamic vinaigrette.",
        "dietary": [
          "Vegan",
          "Gluten-Free"
        ]
      },
      {
        "name": "Grilled Ribeye Steak",
        "category": "Main Entrees",
        "price": 34,
        "description": "14oz prime ribeye served with garlic mashed potatoes and roasted seasonal vegetables.",
        "dietary": [
          "Gluten-Free"
        ]
      },
      {
        "name": "Pan-Seared Salmon",
        "category": "Main Entrees",
        "price": 26,
        "description": "Fresh Atlantic salmon fillet with lemon-dill butter, served with wild rice pilaf and asparagus.",
        "dietary": [
          "Gluten-Free"
        ]
      },
      {
        "name": "Chicken Fried Steak",
        "category": "Main Entrees",
        "price": 19,
        "description": "Hand-battered beef cutlet deep-fried to golden perfection, smothered in country cream gravy, with mashed potatoes.",
        "dietary": []
      },
      {
        "name": "Vegetable Stir Fry",
        "category": "Main Entrees",
        "price": 16,
        "description": "Broccoli, bell peppers, snap peas, carrots, and mushrooms sautéed in a savory ginger-soy glaze over jasmine rice.",
        "dietary": [
          "Vegan",
          "Gluten-Free"
        ]
      },
      {
        "name": "Street Tacos",
        "category": "Tacos/Burgers/Sandwiches/Pizza/Pasta",
        "price": 13,
        "description": "Three corn tortillas filled with grilled carne asada, cilantro, onions, and salsa verde.",
        "dietary": [
          "Gluten-Free"
        ]
      },
      {
        "name": "Classic Cheeseburger",
        "category": "Tacos/Burgers/Sandwiches/Pizza/Pasta",
        "price": 15,
        "description": "Half-pound Angus beef patty, cheddar cheese, lettuce, tomato, red onion, and pickles on a brioche bun.",
        "dietary": []
      },
      {
        "name": "Turkey Club Sandwich",
        "category": "Tacos/Burgers/Sandwiches/Pizza/Pasta",
        "price": 14,
        "description": "Sliced roasted turkey, bacon, lettuce, tomato, and mayonnaise stacked on toasted sourdough bread.",
        "dietary": []
      },
      {
        "name": "Margherita Pizza",
        "category": "Tacos/Burgers/Sandwiches/Pizza/Pasta",
        "price": 16,
        "description": "Hand-tossed crust topped with San Marzano tomato sauce, fresh mozzarella, and basil leaves.",
        "dietary": [
          "Vegetarian"
        ]
      },
      {
        "name": "Fettuccine Alfredo",
        "category": "Tacos/Burgers/Sandwiches/Pizza/Pasta",
        "price": 17,
        "description": "Fettuccine pasta tossed in a rich, creamy garlic parmesan sauce.",
        "dietary": [
          "Vegetarian"
        ]
      },
      {
        "name": "French Fries",
        "category": "Sides/Extras",
        "price": 5,
        "description": "Crispy golden french fries seasoned with sea salt.",
        "dietary": [
          "Vegan",
          "Gluten-Free"
        ]
      },
      {
        "name": "Onion Rings",
        "category": "Sides/Extras",
        "price": 6,
        "description": "Thick-cut onion rings battered and fried until crispy.",
        "dietary": [
          "Vegetarian"
        ]
      },
      {
        "name": "Garlic Mashed Potatoes",
        "category": "Sides/Extras",
        "price": 5,
        "description": "Smooth potatoes whipped with roasted garlic and butter.",
        "dietary": [
          "Vegetarian",
          "Gluten-Free"
        ]
      },
      {
        "name": "Seasonal Vegetables",
        "category": "Sides/Extras",
        "price": 6,
        "description": "A medley of freshly steamed seasonal vegetables.",
        "dietary": [
          "Vegan",
          "Gluten-Free"
        ]
      },
      {
        "name": "Kids Chicken Tenders",
        "category": "Kids/Lunch Specials",
        "price": 8,
        "description": "Two crispy breaded chicken tenders served with french fries and honey mustard.",
        "dietary": []
      },
      {
        "name": "Kids Cheeseburger",
        "category": "Kids/Lunch Specials",
        "price": 8,
        "description": "Mini beef patty with American cheese on a plain bun, served with fries.",
        "dietary": []
      },
      {
        "name": "Kids Mac & Cheese",
        "category": "Kids/Lunch Specials",
        "price": 7,
        "description": "Classic macaroni pasta in a creamy cheddar cheese sauce.",
        "dietary": [
          "Vegetarian"
        ]
      },
      {
        "name": "Lunch Burger Combo",
        "category": "Kids/Lunch Specials",
        "price": 12,
        "description": "Quarter-pound burger with fries and a soft drink, available Monday-Friday 11am-3pm.",
        "dietary": []
      },
      {
        "name": "New York Cheesecake",
        "category": "Desserts",
        "price": 8,
        "description": "Rich and creamy classic cheesecake with a graham cracker crust and strawberry drizzle.",
        "dietary": [
          "Vegetarian"
        ]
      },
      {
        "name": "Chocolate Lava Cake",
        "category": "Desserts",
        "price": 9,
        "description": "Warm chocolate cake with a molten chocolate center, served with vanilla bean ice cream.",
        "dietary": [
          "Vegetarian"
        ]
      },
      {
        "name": "Key Lime Pie",
        "category": "Desserts",
        "price": 7.5,
        "description": "Tart and sweet key lime pie in a graham cracker crust, topped with whipped cream.",
        "dietary": [
          "Vegetarian"
        ]
      },
      {
        "name": "Coca-Cola",
        "category": "Beverages",
        "price": 3,
        "description": "Classic fountain soda.",
        "dietary": [
          "Vegan",
          "Gluten-Free"
        ]
      },
      {
        "name": "Diet Coke",
        "category": "Beverages",
        "price": 3,
        "description": "Zero calorie classic fountain soda.",
        "dietary": [
          "Vegan",
          "Gluten-Free"
        ]
      },
      {
        "name": "Sprite",
        "category": "Beverages",
        "price": 3,
        "description": "Lemon-lime flavored fountain soda.",
        "dietary": [
          "Vegan",
          "Gluten-Free"
        ]
      },
      {
        "name": "Iced Tea",
        "category": "Beverages",
        "price": 3,
        "description": "Freshly brewed unsweetened black iced tea.",
        "dietary": [
          "Vegan",
          "Gluten-Free"
        ]
      },
      {
        "name": "Sweet Tea",
        "category": "Beverages",
        "price": 3,
        "description": "Southern-style freshly brewed sweet tea.",
        "dietary": [
          "Vegan",
          "Gluten-Free"
        ]
      },
      {
        "name": "Lemonade",
        "category": "Beverages",
        "price": 3.5,
        "description": "House-made refreshing lemonade.",
        "dietary": [
          "Vegan",
          "Gluten-Free"
        ]
      },
      {
        "name": "House Coffee",
        "category": "Beverages",
        "price": 3,
        "description": "Freshly brewed regular or decaf coffee.",
        "dietary": [
          "Vegan",
          "Gluten-Free"
        ]
      },
      {
        "name": "Draft Craft Beer",
        "category": "Beverages",
        "price": 6,
        "description": "Selection of rotating local Texas craft beers on tap.",
        "dietary": [
          "Vegan",
          "Gluten-Free"
        ]
      },
      {
        "name": "House Red Wine",
        "category": "Beverages",
        "price": 8,
        "description": "Glass of Cabernet Sauvignon.",
        "dietary": [
          "Vegan",
          "Gluten-Free"
        ]
      },
      {
        "name": "House White Wine",
        "category": "Beverages",
        "price": 8,
        "description": "Glass of Chardonnay.",
        "dietary": [
          "Vegan",
          "Gluten-Free"
        ]
      }
    ],
    "id": "undefined-austin",
    "lastVerified": "2027-01-01T13:28:12.741Z"
  },
  {
    "0": "S",
    "1": "a",
    "2": "n",
    "3": " ",
    "4": "D",
    "5": "o",
    "6": "n",
    "7": "g",
    "8": " ",
    "9": "N",
    "10": "o",
    "11": "o",
    "12": "d",
    "13": "l",
    "14": "e",
    "15": " ",
    "16": "H",
    "17": "o",
    "18": "u",
    "19": "s",
    "20": "e",
    "21": ",",
    "22": " ",
    "23": "9",
    "24": "8",
    "25": "8",
    "26": "9",
    "27": " ",
    "28": "B",
    "29": "e",
    "30": "l",
    "31": "l",
    "32": "a",
    "33": "i",
    "34": "r",
    "35": "e",
    "36": " ",
    "37": "B",
    "38": "l",
    "39": "v",
    "40": "d",
    "41": " ",
    "42": "#",
    "43": "2",
    "44": "3",
    "45": "2",
    "46": ",",
    "47": " ",
    "48": "H",
    "49": "o",
    "50": "u",
    "51": "s",
    "52": "t",
    "53": "o",
    "54": "n",
    "55": ",",
    "56": " ",
    "57": "T",
    "58": "X",
    "59": " ",
    "60": "7",
    "61": "7",
    "62": "0",
    "63": "3",
    "64": "6",
    "name": "undefined",
    "city": "Austin",
    "state": "Texas",
    "address": "123 Unknown St",
    "cuisine": "American",
    "hours": "Mon-Sun: 11:00 AM - 10:00 PM",
    "items": [
      {
        "name": "Queso & Chips",
        "category": "Appetizers",
        "price": 8.99,
        "description": "Warm melted cheese blend served with house-made tortilla chips.",
        "dietary": [
          "Vegetarian",
          "Gluten-Free"
        ]
      },
      {
        "name": "Loaded Potato Skins",
        "category": "Appetizers",
        "price": 10.49,
        "description": "Crispy potato skins loaded with cheddar, bacon, green onions, and sour cream.",
        "dietary": [
          "Gluten-Free"
        ]
      },
      {
        "name": "Spinach Artichoke Dip",
        "category": "Appetizers",
        "price": 9.99,
        "description": "Creamy spinach and artichoke dip served with warm pita bread and tortilla chips.",
        "dietary": [
          "Vegetarian"
        ]
      },
      {
        "name": "Chicken Tortilla Soup",
        "category": "Soups/Salads",
        "price": 6.99,
        "description": "Traditional savory broth with shredded chicken, tortilla strips, avocado, and cheese.",
        "dietary": [
          "Gluten-Free"
        ]
      },
      {
        "name": "House Salad",
        "category": "Soups/Salads",
        "price": 7.49,
        "description": "Mixed greens, cherry tomatoes, cucumbers, croutons, and choice of dressing.",
        "dietary": [
          "Vegetarian"
        ]
      },
      {
        "name": "Caesar Salad",
        "category": "Soups/Salads",
        "price": 8.99,
        "description": "Crisp romaine lettuce, parmesan cheese, garlic croutons, and Caesar dressing.",
        "dietary": [
          "Vegetarian"
        ]
      },
      {
        "name": "Grilled Ribeye Steak",
        "category": "Main Entrees",
        "price": 28.99,
        "description": "12oz prime cut ribeye grilled to perfection, served with garlic mashed potatoes and seasonal vegetables.",
        "dietary": [
          "Gluten-Free"
        ]
      },
      {
        "name": "Pan-Seared Salmon",
        "category": "Main Entrees",
        "price": 22.99,
        "description": "Fresh Atlantic salmon fillet with lemon-dill butter, served with wild rice and asparagus.",
        "dietary": [
          "Gluten-Free"
        ]
      },
      {
        "name": "Chicken Fried Steak",
        "category": "Main Entrees",
        "price": 17.99,
        "description": "Classic Texas-style breaded beef cutlet topped with rich country gravy, served with fries.",
        "dietary": []
      },
      {
        "name": "Street Tacos",
        "category": "Tacos/Burgers/Sandwiches/Pizza/Pasta",
        "price": 12.99,
        "description": "Three corn tortilla tacos with grilled carne asada, cilantro, onions, and salsa verde.",
        "dietary": [
          "Gluten-Free"
        ]
      },
      {
        "name": "Classic Cheeseburger",
        "category": "Tacos/Burgers/Sandwiches/Pizza/Pasta",
        "price": 13.49,
        "description": "Angus beef patty, cheddar cheese, lettuce, tomato, onion, and pickles on a brioche bun.",
        "dietary": []
      },
      {
        "name": "Turkey Club Sandwich",
        "category": "Tacos/Burgers/Sandwiches/Pizza/Pasta",
        "price": 11.99,
        "description": "Sliced roasted turkey, bacon, lettuce, tomato, and mayo on toasted sourdough.",
        "dietary": []
      },
      {
        "name": "Margherita Pizza",
        "category": "Tacos/Burgers/Sandwiches/Pizza/Pasta",
        "price": 14.99,
        "description": "Traditional crust topped with fresh mozzarella, tomatoes, and basil.",
        "dietary": [
          "Vegetarian"
        ]
      },
      {
        "name": "Fettuccine Alfredo",
        "category": "Tacos/Burgers/Sandwiches/Pizza/Pasta",
        "price": 15.99,
        "description": "Fettuccine pasta tossed in a rich, creamy parmesan garlic sauce.",
        "dietary": [
          "Vegetarian"
        ]
      },
      {
        "name": "French Fries",
        "category": "Sides/Extras",
        "price": 4.49,
        "description": "Crispy golden french fries seasoned with sea salt.",
        "dietary": [
          "Vegan",
          "Gluten-Free"
        ]
      },
      {
        "name": "Steamed Broccoli",
        "category": "Sides/Extras",
        "price": 4.99,
        "description": "Fresh steamed broccoli florets with a touch of butter.",
        "dietary": [
          "Vegetarian",
          "Gluten-Free"
        ]
      },
      {
        "name": "Macaroni and Cheese",
        "category": "Sides/Extras",
        "price": 5.49,
        "description": "Cavatappi pasta in a rich, gooey three-cheese sauce.",
        "dietary": [
          "Vegetarian"
        ]
      },
      {
        "name": "Kids Chicken Tenders",
        "category": "Kids/Lunch Specials",
        "price": 6.99,
        "description": "Two crispy chicken tenders served with french fries and honey mustard.",
        "dietary": []
      },
      {
        "name": "Kids Cheeseburger",
        "category": "Kids/Lunch Specials",
        "price": 6.99,
        "description": "Mini beef patty with American cheese on a plain bun, served with fries.",
        "dietary": []
      },
      {
        "name": "Lunch Burger Combo",
        "category": "Kids/Lunch Specials",
        "price": 9.99,
        "description": "Smaller portion burger served with a side of fries and a soft drink.",
        "dietary": []
      },
      {
        "name": "Texas Pecan Pie",
        "category": "Desserts",
        "price": 7.99,
        "description": "Traditional sweet pecan pie served warm with a scoop of vanilla ice cream.",
        "dietary": [
          "Vegetarian"
        ]
      },
      {
        "name": "New York Cheesecake",
        "category": "Desserts",
        "price": 8.49,
        "description": "Rich and creamy classic cheesecake with a strawberry drizzle.",
        "dietary": [
          "Vegetarian"
        ]
      },
      {
        "name": "Chocolate Lava Cake",
        "category": "Desserts",
        "price": 8.99,
        "description": "Warm chocolate cake with a molten fudge center, served with vanilla bean ice cream.",
        "dietary": [
          "Vegetarian"
        ]
      },
      {
        "name": "Sweet Tea",
        "category": "Beverages",
        "price": 3.29,
        "description": "Freshly brewed southern-style sweet tea.",
        "dietary": [
          "Vegan",
          "Gluten-Free"
        ]
      },
      {
        "name": "Unsweetened Iced Tea",
        "category": "Beverages",
        "price": 3.29,
        "description": "Freshly brewed iced black tea.",
        "dietary": [
          "Vegan",
          "Gluten-Free"
        ]
      },
      {
        "name": "Coca-Cola",
        "category": "Beverages",
        "price": 2.99,
        "description": "Classic fountain soda.",
        "dietary": [
          "Vegan",
          "Gluten-Free"
        ]
      },
      {
        "name": "Diet Coke",
        "category": "Beverages",
        "price": 2.99,
        "description": "Zero calorie fountain soda.",
        "dietary": [
          "Vegan",
          "Gluten-Free"
        ]
      },
      {
        "name": "Sprite",
        "category": "Beverages",
        "price": 2.99,
        "description": "Lemon-lime fountain soda.",
        "dietary": [
          "Vegan",
          "Gluten-Free"
        ]
      },
      {
        "name": "Draft Craft Beer",
        "category": "Beverages",
        "price": 6.5,
        "description": "Selection of rotating local Texas craft beers on tap.",
        "dietary": [
          "Vegan"
        ]
      },
      {
        "name": "House Margarita",
        "category": "Beverages",
        "price": 8.5,
        "description": "Classic lime margarita with tequila, triple sec, and fresh lime juice.",
        "dietary": [
          "Vegan",
          "Gluten-Free"
        ]
      }
    ],
    "id": "undefined-austin",
    "lastVerified": "2027-01-01T13:28:21.242Z"
  },
  {
    "0": "T",
    "1": "a",
    "2": "n",
    "3": " ",
    "4": "T",
    "5": "a",
    "6": "n",
    "7": " ",
    "8": "R",
    "9": "e",
    "10": "s",
    "11": "t",
    "12": "a",
    "13": "u",
    "14": "r",
    "15": "a",
    "16": "n",
    "17": "t",
    "18": ",",
    "19": " ",
    "20": "6",
    "21": "8",
    "22": "1",
    "23": "6",
    "24": " ",
    "25": "R",
    "26": "a",
    "27": "n",
    "28": "c",
    "29": "h",
    "30": "e",
    "31": "s",
    "32": "t",
    "33": "e",
    "34": "r",
    "35": " ",
    "36": "D",
    "37": "r",
    "38": ",",
    "39": " ",
    "40": "H",
    "41": "o",
    "42": "u",
    "43": "s",
    "44": "t",
    "45": "o",
    "46": "n",
    "47": ",",
    "48": " ",
    "49": "T",
    "50": "X",
    "51": " ",
    "52": "7",
    "53": "7",
    "54": "0",
    "55": "3",
    "56": "6",
    "name": "Undefined",
    "city": "Austin",
    "state": "Texas",
    "address": "123 Unknown St",
    "cuisine": "American Contemporary",
    "hours": "Mon-Sun: 11:00 AM - 10:00 PM",
    "items": [
      {
        "name": "Mystery Queso & Chips",
        "category": "Appetizers",
        "price": 8.99,
        "description": "Warm blend of melted cheeses served with house-made tortilla chips.",
        "dietary": [
          "Vegetarian",
          "Gluten-Free"
        ]
      },
      {
        "name": "Crispy Calamari",
        "category": "Appetizers",
        "price": 12.5,
        "description": "Lightly battered squid rings served with spicy marinara and lemon wedge.",
        "dietary": []
      },
      {
        "name": "Loaded Potato Skins",
        "category": "Appetizers",
        "price": 9.75,
        "description": "Crispy potato skins filled with cheddar, bacon bits, and green onions. Served with sour cream.",
        "dietary": []
      },
      {
        "name": "Undefined House Salad",
        "category": "Soups/Salads",
        "price": 7.99,
        "description": "Mixed greens, cherry tomatoes, cucumbers, red onions, and croutons with house vinaigrette.",
        "dietary": [
          "Vegan",
          "Vegetarian"
        ]
      },
      {
        "name": "Classic Caesar Salad",
        "category": "Soups/Salads",
        "price": 8.5,
        "description": "Romaine lettuce tossed in creamy Caesar dressing with parmesan and garlic croutons.",
        "dietary": [
          "Vegetarian"
        ]
      },
      {
        "name": "Tortilla Soup",
        "category": "Soups/Salads",
        "price": 6.99,
        "description": "Traditional chicken broth with shredded chicken, tortilla strips, avocado, and cotija cheese.",
        "dietary": [
          "Gluten-Free"
        ]
      },
      {
        "name": "Grilled Ribeye Steak",
        "category": "Main Entrees",
        "price": 28.99,
        "description": "12oz prime cut ribeye served with garlic mashed potatoes and seasonal vegetables.",
        "dietary": [
          "Gluten-Free"
        ]
      },
      {
        "name": "Pan-Seared Salmon",
        "category": "Main Entrees",
        "price": 22,
        "description": "Fresh Atlantic salmon fillet with lemon-dill butter sauce, served with wild rice.",
        "dietary": [
          "Gluten-Free"
        ]
      },
      {
        "name": "Chicken Fried Steak",
        "category": "Main Entrees",
        "price": 17.5,
        "description": "Classic Texas-style breaded beef cutlet topped with rich country cream gravy and mashed potatoes.",
        "dietary": []
      },
      {
        "name": "Texas Street Tacos",
        "category": "Tacos/Burgers/Sandwiches/Pizza/Pasta",
        "price": 13.99,
        "description": "Three corn tortillas filled with slow-cooked brisket, cilantro, onions, and salsa verde.",
        "dietary": [
          "Gluten-Free"
        ]
      },
      {
        "name": "The Undefined Burger",
        "category": "Tacos/Burgers/Sandwiches/Pizza/Pasta",
        "price": 14.5,
        "description": "Half-pound Angus beef patty, cheddar cheese, bacon, lettuce, tomato, and special sauce on a brioche bun.",
        "dietary": []
      },
      {
        "name": "Classic Club Sandwich",
        "category": "Tacos/Burgers/Sandwiches/Pizza/Pasta",
        "price": 12.99,
        "description": "Sliced turkey, ham, bacon, lettuce, tomato, and mayo stacked on toasted sourdough bread.",
        "dietary": []
      },
      {
        "name": "Margherita Pizza",
        "category": "Tacos/Burgers/Sandwiches/Pizza/Pasta",
        "price": 15,
        "description": "Hand-tossed crust with san marzano tomato sauce, fresh mozzarella, and basil leaves.",
        "dietary": [
          "Vegetarian"
        ]
      },
      {
        "name": "Fettuccine Alfredo",
        "category": "Tacos/Burgers/Sandwiches/Pizza/Pasta",
        "price": 16,
        "description": "Fettuccine pasta tossed in a rich, creamy garlic parmesan sauce.",
        "dietary": [
          "Vegetarian"
        ]
      },
      {
        "name": "French Fries",
        "category": "Sides/Extras",
        "price": 4.5,
        "description": "Crispy golden shoestring fries seasoned with sea salt.",
        "dietary": [
          "Vegan",
          "Vegetarian",
          "Gluten-Free"
        ]
      },
      {
        "name": "Garlic Mashed Potatoes",
        "category": "Sides/Extras",
        "price": 4.99,
        "description": "Creamy mashed potatoes infused with roasted garlic.",
        "dietary": [
          "Vegetarian",
          "Gluten-Free"
        ]
      },
      {
        "name": "Seasonal Vegetables",
        "category": "Sides/Extras",
        "price": 4.99,
        "description": "A mix of freshly sautéed seasonal vegetables.",
        "dietary": [
          "Vegan",
          "Vegetarian",
          "Gluten-Free"
        ]
      },
      {
        "name": "Kids Chicken Tenders",
        "category": "Kids/Lunch Specials",
        "price": 7.5,
        "description": "Crispy chicken tenders served with french fries and honey mustard.",
        "dietary": []
      },
      {
        "name": "Kids Mac & Cheese",
        "category": "Kids/Lunch Specials",
        "price": 6.99,
        "description": "Classic elbow macaroni in a creamy cheddar cheese sauce.",
        "dietary": [
          "Vegetarian"
        ]
      },
      {
        "name": "Lunch Burger Combo",
        "category": "Kids/Lunch Specials",
        "price": 10.99,
        "description": "Smaller portion burger with fries and a soft drink, available Mon-Fri 11am-3pm.",
        "dietary": []
      },
      {
        "name": "Texas Pecan Pie",
        "category": "Desserts",
        "price": 8,
        "description": "Traditional southern pecan pie served warm with a scoop of vanilla ice cream.",
        "dietary": [
          "Vegetarian"
        ]
      },
      {
        "name": "Chocolate Lava Cake",
        "category": "Desserts",
        "price": 8.5,
        "description": "Rich chocolate cake with a molten chocolate center, served with whipped cream.",
        "dietary": [
          "Vegetarian"
        ]
      },
      {
        "name": "Draft Soda",
        "category": "Beverages",
        "price": 3.25,
        "description": "Choice of Coke, Diet Coke, Sprite, Dr. Pepper, or Root Beer.",
        "dietary": [
          "Vegan",
          "Vegetarian",
          "Gluten-Free"
        ]
      },
      {
        "name": "Iced Tea",
        "category": "Beverages",
        "price": 3,
        "description": "Freshly brewed sweet or unsweetened iced tea.",
        "dietary": [
          "Vegan",
          "Vegetarian",
          "Gluten-Free"
        ]
      },
      {
        "name": "Craft Local IPA",
        "category": "Beverages",
        "price": 6.5,
        "description": "Rotating selection of Texas local craft India Pale Ale on draft.",
        "dietary": [
          "Vegan",
          "Vegetarian"
        ]
      },
      {
        "name": "House Margarita",
        "category": "Beverages",
        "price": 9,
        "description": "Tequila, triple sec, fresh lime juice, served on the rocks with a salted rim.",
        "dietary": [
          "Vegan",
          "Vegetarian",
          "Gluten-Free"
        ]
      }
    ],
    "id": "undefined-austin",
    "lastVerified": "2027-01-01T13:28:31.422Z"
  },
  {
    "0": "M",
    "1": "e",
    "2": "i",
    "3": "n",
    "4": ",",
    "5": " ",
    "6": "9",
    "7": "6",
    "8": "3",
    "9": "0",
    "10": " ",
    "11": "B",
    "12": "e",
    "13": "l",
    "14": "l",
    "15": "a",
    "16": "i",
    "17": "r",
    "18": "e",
    "19": " ",
    "20": "B",
    "21": "l",
    "22": "v",
    "23": "d",
    "24": " ",
    "25": "#",
    "26": "A",
    "27": "B",
    "28": "1",
    "29": "1",
    "30": "5",
    "31": ",",
    "32": " ",
    "33": "H",
    "34": "o",
    "35": "u",
    "36": "s",
    "37": "t",
    "38": "o",
    "39": "n",
    "40": ",",
    "41": " ",
    "42": "T",
    "43": "X",
    "44": " ",
    "45": "7",
    "46": "7",
    "47": "0",
    "48": "3",
    "49": "6",
    "name": "undefined",
    "city": "Austin",
    "state": "Texas",
    "address": "123 Unknown St",
    "cuisine": "American",
    "hours": "Mon-Sun: 11:00 AM - 10:00 PM",
    "items": [
      {
        "name": "Queso & Chips",
        "category": "Appetizers",
        "price": 8.99,
        "description": "Warm melted cheese blend served with house-made tortilla chips.",
        "dietary": [
          "Vegetarian",
          "Gluten-Free"
        ]
      },
      {
        "name": "Loaded Potato Skins",
        "category": "Appetizers",
        "price": 10.49,
        "description": "Crispy potato skins loaded with cheddar, bacon, green onions, and sour cream.",
        "dietary": [
          "Gluten-Free"
        ]
      },
      {
        "name": "Chicken Tortilla Soup",
        "category": "Soups/Salads",
        "price": 6.99,
        "description": "Traditional savory broth with pulled chicken, avocado, tortilla strips, and Monterey Jack cheese.",
        "dietary": [
          "Gluten-Free"
        ]
      },
      {
        "name": "Caesar Salad",
        "category": "Soups/Salads",
        "price": 9.29,
        "description": "Crisp romaine lettuce tossed in creamy Caesar dressing with parmesan and garlic croutons.",
        "dietary": [
          "Vegetarian"
        ]
      },
      {
        "name": "Texas Ribeye Steak",
        "category": "Main Entrees",
        "price": 28.99,
        "description": "12oz prime cut ribeye grilled to perfection, served with garlic mashed potatoes and seasonal vegetables.",
        "dietary": [
          "Gluten-Free"
        ]
      },
      {
        "name": "Grilled Salmon",
        "category": "Main Entrees",
        "price": 22.49,
        "description": "Fresh Atlantic salmon fillet with lemon herb butter, served with wild rice pilaf.",
        "dietary": [
          "Gluten-Free"
        ]
      },
      {
        "name": "Street Tacos",
        "category": "Tacos/Burgers/Sandwiches/Pizza/Pasta",
        "price": 12.99,
        "description": "Three corn tortillas with marinated carne asada, cilantro, onions, and salsa verde.",
        "dietary": [
          "Gluten-Free"
        ]
      },
      {
        "name": "Classic Cheeseburger",
        "category": "Tacos/Burgers/Sandwiches/Pizza/Pasta",
        "price": 13.5,
        "description": "Beef patty with American cheese, lettuce, tomato, pickles, and house sauce on a brioche bun.",
        "dietary": []
      },
      {
        "name": "Turkey Club Sandwich",
        "category": "Tacos/Burgers/Sandwiches/Pizza/Pasta",
        "price": 11.99,
        "description": "Sliced roasted turkey, bacon, lettuce, tomato, and mayo on toasted sourdough bread.",
        "dietary": []
      },
      {
        "name": "Margherita Pizza",
        "category": "Tacos/Burgers/Sandwiches/Pizza/Pasta",
        "price": 14.99,
        "description": "Hand-tossed crust topped with fresh mozzarella, tomatoes, and basil.",
        "dietary": [
          "Vegetarian"
        ]
      },
      {
        "name": "Fettuccine Alfredo",
        "category": "Tacos/Burgers/Sandwiches/Pizza/Pasta",
        "price": 15.99,
        "description": "Fettuccine pasta tossed in a rich, creamy parmesan garlic sauce.",
        "dietary": [
          "Vegetarian"
        ]
      },
      {
        "name": "French Fries",
        "category": "Sides/Extras",
        "price": 3.99,
        "description": "Crispy golden french fries seasoned with sea salt.",
        "dietary": [
          "Vegan",
          "Vegetarian",
          "Gluten-Free"
        ]
      },
      {
        "name": "Steamed Broccoli",
        "category": "Sides/Extras",
        "price": 4.29,
        "description": "Fresh broccoli florets steamed tender.",
        "dietary": [
          "Vegan",
          "Vegetarian",
          "Gluten-Free"
        ]
      },
      {
        "name": "Kids Chicken Tenders",
        "category": "Kids/Lunch Specials",
        "price": 6.99,
        "description": "Two crispy chicken tenders served with french fries and honey mustard.",
        "dietary": []
      },
      {
        "name": "Kids Mac & Cheese",
        "category": "Kids/Lunch Specials",
        "price": 5.99,
        "description": "Classic macaroni pasta in a creamy cheddar cheese sauce.",
        "dietary": [
          "Vegetarian"
        ]
      },
      {
        "name": "Lunch Burger Combo",
        "category": "Kids/Lunch Specials",
        "price": 9.99,
        "description": "Smaller portion burger served with fries and a soft drink.",
        "dietary": []
      },
      {
        "name": "Texas Pecan Pie",
        "category": "Desserts",
        "price": 7.5,
        "description": "Traditional rich pecan pie served warm with a scoop of vanilla ice cream.",
        "dietary": [
          "Vegetarian"
        ]
      },
      {
        "name": "New York Cheesecake",
        "category": "Desserts",
        "price": 7.99,
        "description": "Creamy cheesecake with a graham cracker crust and strawberry topping.",
        "dietary": [
          "Vegetarian"
        ]
      },
      {
        "name": "Sweet Iced Tea",
        "category": "Beverages",
        "price": 2.99,
        "description": "Freshly brewed southern style sweet tea.",
        "dietary": [
          "Vegan",
          "Vegetarian",
          "Gluten-Free"
        ]
      },
      {
        "name": "Coca-Cola",
        "category": "Beverages",
        "price": 2.79,
        "description": "Classic fountain soda.",
        "dietary": [
          "Vegan",
          "Vegetarian",
          "Gluten-Free"
        ]
      },
      {
        "name": "Draft Craft Beer",
        "category": "Beverages",
        "price": 6,
        "description": "Local Texas rotating craft beer on tap.",
        "dietary": [
          "Vegan",
          "Vegetarian"
        ]
      },
      {
        "name": "House Margarita",
        "category": "Beverages",
        "price": 8.5,
        "description": "Classic tequila margarita with fresh lime juice and triple sec.",
        "dietary": [
          "Vegan",
          "Vegetarian",
          "Gluten-Free"
        ]
      }
    ],
    "id": "undefined-austin",
    "lastVerified": "2027-01-01T13:28:39.206Z"
  },
  {
    "0": "F",
    "1": "u",
    "2": " ",
    "3": "F",
    "4": "u",
    "5": " ",
    "6": "C",
    "7": "a",
    "8": "f",
    "9": "e",
    "10": ",",
    "11": " ",
    "12": "9",
    "13": "8",
    "14": "8",
    "15": "9",
    "16": " ",
    "17": "B",
    "18": "e",
    "19": "l",
    "20": "l",
    "21": "a",
    "22": "i",
    "23": "r",
    "24": "e",
    "25": " ",
    "26": "B",
    "27": "l",
    "28": "v",
    "29": "d",
    "30": " ",
    "31": "#",
    "32": "M",
    "33": "-",
    "34": "1",
    "35": "0",
    "36": "5",
    "37": ",",
    "38": " ",
    "39": "H",
    "40": "o",
    "41": "u",
    "42": "s",
    "43": "t",
    "44": "o",
    "45": "n",
    "46": ",",
    "47": " ",
    "48": "T",
    "49": "X",
    "50": " ",
    "51": "7",
    "52": "7",
    "53": "0",
    "54": "3",
    "55": "6",
    "name": "undefined",
    "city": "Austin",
    "state": "Texas",
    "address": "123 Unknown St",
    "cuisine": "American",
    "hours": "Mon-Sun: 11:00 AM - 10:00 PM",
    "items": [
      {
        "name": "Loaded Queso",
        "category": "Appetizers",
        "price": 8.99,
        "description": "Warm melted cheese blend topped with seasoned ground beef, pico de gallo, and fresh cilantro, served with tortilla chips.",
        "dietary": [
          "Gluten-Free"
        ]
      },
      {
        "name": "Crispy Calamari",
        "category": "Appetizers",
        "price": 10.99,
        "description": "Lightly battered and fried squid served with a zesty marinara sauce and lemon wedges.",
        "dietary": []
      },
      {
        "name": "Spinach Artichoke Dip",
        "category": "Appetizers",
        "price": 9.49,
        "description": "Creamy blend of spinach, artichokes, and melted cheeses, served hot with toasted pita triangles.",
        "dietary": [
          "Vegetarian"
        ]
      },
      {
        "name": "Southwest Tortilla Soup",
        "category": "Soups/Salads",
        "price": 6.49,
        "description": "Rich chicken broth with shredded chicken, roasted corn, black beans, tomatoes, topped with crispy tortilla strips and avocado.",
        "dietary": [
          "Gluten-Free"
        ]
      },
      {
        "name": "Classic Caesar Salad",
        "category": "Soups/Salads",
        "price": 7.99,
        "description": "Crisp romaine lettuce tossed in creamy Caesar dressing, parmesan cheese, and garlic croutons.",
        "dietary": [
          "Vegetarian"
        ]
      },
      {
        "name": "Grilled Chicken Cobb Salad",
        "category": "Soups/Salads",
        "price": 12.99,
        "description": "Mixed greens topped with grilled chicken breast, hard-boiled eggs, bacon, avocado, tomatoes, and bleu cheese crumbles.",
        "dietary": [
          "Gluten-Free"
        ]
      },
      {
        "name": "Texas Ribeye Steak",
        "category": "Main Entrees",
        "price": 28.99,
        "description": "12oz hand-cut ribeye grilled to perfection, served with garlic mashed potatoes and grilled asparagus.",
        "dietary": [
          "Gluten-Free"
        ]
      },
      {
        "name": "Pan-Seared Salmon",
        "category": "Main Entrees",
        "price": 21.99,
        "description": "Fresh Atlantic salmon fillet served over a bed of lemon herb quinoa and roasted seasonal vegetables.",
        "dietary": [
          "Gluten-Free"
        ]
      },
      {
        "name": "Chicken Fried Steak",
        "category": "Main Entrees",
        "price": 16.99,
        "description": "Traditional Texas-style hand-breaded beef cutlet fried golden brown and smothered in rich country gravy, served with fries.",
        "dietary": []
      },
      {
        "name": "Street Tacos",
        "category": "Tacos/Burgers/Sandwiches/Pizza/Pasta",
        "price": 11.99,
        "description": "Three corn tortillas filled with slow-cooked barbacoa, onions, cilantro, and cotija cheese, served with salsa verde.",
        "dietary": [
          "Gluten-Free"
        ]
      },
      {
        "name": "The Undefined Burger",
        "category": "Tacos/Burgers/Sandwiches/Pizza/Pasta",
        "price": 13.49,
        "description": "Half-pound Angus beef patty, cheddar cheese, applewood smoked bacon, lettuce, tomato, and special sauce on a brioche bun.",
        "dietary": []
      },
      {
        "name": "Classic Club Sandwich",
        "category": "Tacos/Burgers/Sandwiches/Pizza/Pasta",
        "price": 10.99,
        "description": "Sliced turkey, ham, bacon, cheddar, Swiss, lettuce, tomato, and mayo stacked on toasted sourdough bread.",
        "dietary": []
      },
      {
        "name": "Margherita Pizza",
        "category": "Tacos/Burgers/Sandwiches/Pizza/Pasta",
        "price": 14.99,
        "description": "Hand-tossed crust topped with San Marzano tomato sauce, fresh mozzarella, basil, and a drizzle of olive oil.",
        "dietary": [
          "Vegetarian"
        ]
      },
      {
        "name": "Fettuccine Alfredo",
        "category": "Tacos/Burgers/Sandwiches/Pizza/Pasta",
        "price": 15.99,
        "description": "Fettuccine pasta tossed in a rich, creamy garlic parmesan sauce.",
        "dietary": [
          "Vegetarian"
        ]
      },
      {
        "name": "French Fries",
        "category": "Sides/Extras",
        "price": 3.99,
        "description": "Crispy golden french fries seasoned with sea salt.",
        "dietary": [
          "Vegan",
          "Vegetarian",
          "Gluten-Free"
        ]
      },
      {
        "name": "Sweet Potato Fries",
        "category": "Sides/Extras",
        "price": 4.49,
        "description": "Crispy sweet potato fries served with chipotle ranch.",
        "dietary": [
          "Vegetarian",
          "Gluten-Free"
        ]
      },
      {
        "name": "Mac and Cheese",
        "category": "Sides/Extras",
        "price": 4.99,
        "description": "Cavatappi pasta in a creamy four-cheese blend with a breadcrumb crust.",
        "dietary": [
          "Vegetarian"
        ]
      },
      {
        "name": "Steamed Broccoli",
        "category": "Sides/Extras",
        "price": 3.49,
        "description": "Fresh broccoli florets steamed and lightly seasoned.",
        "dietary": [
          "Vegan",
          "Vegetarian",
          "Gluten-Free"
        ]
      },
      {
        "name": "Kids Chicken Tenders",
        "category": "Kids/Lunch Specials",
        "price": 6.99,
        "description": "Two crispy chicken tenders served with french fries and honey mustard.",
        "dietary": []
      },
      {
        "name": "Kids Cheeseburger",
        "category": "Kids/Lunch Specials",
        "price": 6.99,
        "description": "Small beef patty with American cheese on a plain bun, served with fries.",
        "dietary": []
      },
      {
        "name": "Kids Mac & Cheese",
        "category": "Kids/Lunch Specials",
        "price": 5.99,
        "description": "Classic macaroni pasta in a mild cheddar sauce.",
        "dietary": [
          "Vegetarian"
        ]
      },
      {
        "name": "Lunch Burger Combo",
        "category": "Kids/Lunch Specials",
        "price": 9.99,
        "description": "Smaller portion burger served with fries and a soft drink (available 11am-3pm).",
        "dietary": []
      },
      {
        "name": "New York Cheesecake",
        "category": "Desserts",
        "price": 6.99,
        "description": "Rich and creamy classic cheesecake with a graham cracker crust and strawberry drizzle.",
        "dietary": [
          "Vegetarian"
        ]
      },
      {
        "name": "Chocolate Lava Cake",
        "category": "Desserts",
        "price": 7.49,
        "description": "Warm chocolate cake with a molten chocolate center, served with vanilla bean ice cream.",
        "dietary": [
          "Vegetarian"
        ]
      },
      {
        "name": "Key Lime Pie",
        "category": "Desserts",
        "price": 6.49,
        "description": "Tart and sweet key lime filling in a crust, topped with whipped cream.",
        "dietary": [
          "Vegetarian"
        ]
      },
      {
        "name": "Coca-Cola",
        "category": "Beverages",
        "price": 2.99,
        "description": "Classic fountain soda.",
        "dietary": [
          "Vegan",
          "Vegetarian",
          "Gluten-Free"
        ]
      },
      {
        "name": "Diet Coke",
        "category": "Beverages",
        "price": 2.99,
        "description": "Diet cola fountain drink.",
        "dietary": [
          "Vegan",
          "Vegetarian",
          "Gluten-Free"
        ]
      },
      {
        "name": "Sprite",
        "category": "Beverages",
        "price": 2.99,
        "description": "Lemon-lime fountain soda.",
        "dietary": [
          "Vegan",
          "Vegetarian",
          "Gluten-Free"
        ]
      },
      {
        "name": "Iced Tea",
        "category": "Beverages",
        "price": 2.79,
        "description": "Freshly brewed sweet or unsweetened iced tea.",
        "dietary": [
          "Vegan",
          "Vegetarian",
          "Gluten-Free"
        ]
      },
      {
        "name": "Craft Draft Beer",
        "category": "Beverages",
        "price": 5.99,
        "description": "Rotating selection of local Texas craft beers on tap.",
        "dietary": [
          "Vegan",
          "Vegetarian"
        ]
      },
      {
        "name": "House Red Wine",
        "category": "Beverages",
        "price": 7.5,
        "description": "Glass of cabernet sauvignon.",
        "dietary": [
          "Vegan",
          "Vegetarian",
          "Gluten-Free"
        ]
      },
      {
        "name": "House White Wine",
        "category": "Beverages",
        "price": 7.5,
        "description": "Glass of chardonnay.",
        "dietary": [
          "Vegan",
          "Vegetarian",
          "Gluten-Free"
        ]
      }
    ],
    "id": "undefined-austin",
    "lastVerified": "2027-01-01T13:28:48.332Z"
  },
  {
    "0": "O",
    "1": "n",
    "2": "e",
    "3": " ",
    "4": "D",
    "5": "r",
    "6": "a",
    "7": "g",
    "8": "o",
    "9": "n",
    "10": " ",
    "11": "R",
    "12": "e",
    "13": "s",
    "14": "t",
    "15": "a",
    "16": "u",
    "17": "r",
    "18": "a",
    "19": "n",
    "20": "t",
    "21": ",",
    "22": " ",
    "23": "9",
    "24": "3",
    "25": "1",
    "26": "0",
    "27": " ",
    "28": "B",
    "29": "e",
    "30": "l",
    "31": "l",
    "32": "a",
    "33": "i",
    "34": "r",
    "35": "e",
    "36": " ",
    "37": "B",
    "38": "l",
    "39": "v",
    "40": "d",
    "41": ",",
    "42": " ",
    "43": "H",
    "44": "o",
    "45": "u",
    "46": "s",
    "47": "t",
    "48": "o",
    "49": "n",
    "50": ",",
    "51": " ",
    "52": "T",
    "53": "X",
    "54": " ",
    "55": "7",
    "56": "7",
    "57": "0",
    "58": "3",
    "59": "6",
    "name": "undefined",
    "city": "Austin",
    "state": "Texas",
    "address": "123 Unknown St",
    "cuisine": "American",
    "hours": "Mon-Sun: 11:00 AM - 10:00 PM",
    "items": [
      {
        "name": "Chips and Queso",
        "category": "Appetizers",
        "price": 7.99,
        "description": "Warm house-made tortilla chips served with creamy green chile queso.",
        "dietary": [
          "Vegetarian",
          "Gluten-Free"
        ]
      },
      {
        "name": "Loaded Potato Skins",
        "category": "Appetizers",
        "price": 9.49,
        "description": "Crispy potato skins stuffed with cheddar cheese, bacon bits, and green onions. Served with sour cream.",
        "dietary": [
          "Gluten-Free"
        ]
      },
      {
        "name": "Spinach Artichoke Dip",
        "category": "Appetizers",
        "price": 8.99,
        "description": "A rich blend of spinach, artichokes, and melted cheeses, served with warm pita triangles and tortilla chips.",
        "dietary": [
          "Vegetarian"
        ]
      },
      {
        "name": "Texas Tortilla Soup",
        "category": "Soups/Salads",
        "price": 6.49,
        "description": "Traditional chicken broth with shredded chicken, tomatoes, onions, cilantro, tortilla strips, and avocado.",
        "dietary": [
          "Gluten-Free"
        ]
      },
      {
        "name": "Creamy Tomato Basil Soup",
        "category": "Soups/Salads",
        "price": 5.99,
        "description": "Velvety tomato soup infused with fresh basil and garlic, topped with croutons.",
        "dietary": [
          "Vegetarian"
        ]
      },
      {
        "name": "Classic Caesar Salad",
        "category": "Soups/Salads",
        "price": 9.99,
        "description": "Crisp romaine lettuce tossed in Caesar dressing, topped with parmesan cheese and garlic croutons.",
        "dietary": [
          "Vegetarian"
        ]
      },
      {
        "name": "Grilled Chicken Cobb Salad",
        "category": "Soups/Salads",
        "price": 12.99,
        "description": "Mixed greens topped with grilled chicken, avocado, bacon, hard-boiled egg, tomatoes, and blue cheese crumbles.",
        "dietary": [
          "Gluten-Free"
        ]
      },
      {
        "name": "Chicken Fried Steak",
        "category": "Main Entrees",
        "price": 16.99,
        "description": "Hand-breaded beef cutlet fried golden brown, smothered in rich country gravy. Served with mashed potatoes and green beans.",
        "dietary": []
      },
      {
        "name": "Grilled Ribeye Steak",
        "category": "Main Entrees",
        "price": 24.99,
        "description": "12oz USDA Choice ribeye grilled to perfection, served with loaded baked potato and asparagus.",
        "dietary": [
          "Gluten-Free"
        ]
      },
      {
        "name": "Pan-Seared Salmon",
        "category": "Main Entrees",
        "price": 18.99,
        "description": "Fresh Atlantic salmon fillet with lemon-dill butter sauce, served with wild rice pilaf and broccoli.",
        "dietary": [
          "Gluten-Free"
        ]
      },
      {
        "name": "BBQ Pork Ribs",
        "category": "Main Entrees",
        "price": 21.99,
        "description": "Slow-cooked baby back ribs glazed in smoky house BBQ sauce. Served with french fries and coleslaw.",
        "dietary": [
          "Gluten-Free"
        ]
      },
      {
        "name": "Street Tacos",
        "category": "Tacos/Burgers/Sandwiches/Pizza/Pasta",
        "price": 11.99,
        "description": "Three corn tortillas filled with grilled steak, onions, cilantro, and cotija cheese. Served with salsa and lime.",
        "dietary": [
          "Gluten-Free"
        ]
      },
      {
        "name": "The Undefined Burger",
        "category": "Tacos/Burgers/Sandwiches/Pizza/Pasta",
        "price": 13.49,
        "description": "Half-pound beef patty with cheddar cheese, bacon, lettuce, tomato, pickles, and special sauce on a brioche bun.",
        "dietary": []
      },
      {
        "name": "Crispy Chicken Club Sandwich",
        "category": "Tacos/Burgers/Sandwiches/Pizza/Pasta",
        "price": 12.49,
        "description": "Fried chicken breast, bacon, Swiss cheese, lettuce, tomato, and honey mustard on toasted sourdough.",
        "dietary": []
      },
      {
        "name": "Margherita Pizza",
        "category": "Tacos/Burgers/Sandwiches/Pizza/Pasta",
        "price": 14.99,
        "description": "Thin crust pizza topped with San Marzano tomato sauce, fresh mozzarella, basil, and extra virgin olive oil.",
        "dietary": [
          "Vegetarian"
        ]
      },
      {
        "name": "Fettuccine Alfredo",
        "category": "Tacos/Burgers/Sandwiches/Pizza/Pasta",
        "price": 13.99,
        "description": "Fettuccine pasta tossed in a rich, creamy garlic parmesan sauce. Add grilled chicken for an extra charge.",
        "dietary": [
          "Vegetarian"
        ]
      },
      {
        "name": "French Fries",
        "category": "Sides/Extras",
        "price": 3.99,
        "description": "Crispy golden french fries seasoned with sea salt.",
        "dietary": [
          "Vegan",
          "Vegetarian",
          "Gluten-Free"
        ]
      },
      {
        "name": "Mashed Potatoes",
        "category": "Sides/Extras",
        "price": 3.99,
        "description": "Creamy whipped potatoes with butter and cream.",
        "dietary": [
          "Vegetarian",
          "Gluten-Free"
        ]
      },
      {
        "name": "Macaroni and Cheese",
        "category": "Sides/Extras",
        "price": 4.99,
        "description": "Tender elbow macaroni in a velvety cheddar cheese sauce.",
        "dietary": [
          "Vegetarian"
        ]
      },
      {
        "name": "Steamed Broccoli",
        "category": "Sides/Extras",
        "price": 3.49,
        "description": "Fresh broccoli florets steamed tender-crisp.",
        "dietary": [
          "Vegan",
          "Vegetarian",
          "Gluten-Free"
        ]
      },
      {
        "name": "Kids Cheeseburger",
        "category": "Kids/Lunch Specials",
        "price": 6.99,
        "description": "Single patty burger with American cheese, served with french fries.",
        "dietary": []
      },
      {
        "name": "Kids Chicken Tenders",
        "category": "Kids/Lunch Specials",
        "price": 6.99,
        "description": "Two crispy chicken tenders served with french fries and honey mustard.",
        "dietary": []
      },
      {
        "name": "Kids Mac & Cheese",
        "category": "Kids/Lunch Specials",
        "price": 5.99,
        "description": "Classic macaroni and cheese with a side of fruit.",
        "dietary": [
          "Vegetarian"
        ]
      },
      {
        "name": "Lunch Burger Combo",
        "category": "Kids/Lunch Specials",
        "price": 9.99,
        "description": "Smaller portion burger served with french fries and a soft drink. Available 11am - 3pm.",
        "dietary": []
      },
      {
        "name": "Texas Pecan Pie",
        "category": "Desserts",
        "price": 7.49,
        "description": "Traditional southern pecan pie served warm with a scoop of vanilla bean ice cream.",
        "dietary": [
          "Vegetarian"
        ]
      },
      {
        "name": "New York Cheesecake",
        "category": "Desserts",
        "price": 7.99,
        "description": "Rich and creamy cheesecake with a graham cracker crust and strawberry drizzle.",
        "dietary": [
          "Vegetarian"
        ]
      },
      {
        "name": "Chocolate Lava Cake",
        "category": "Desserts",
        "price": 8.49,
        "description": "Warm chocolate cake with a molten chocolate center, served with whipped cream.",
        "dietary": [
          "Vegetarian"
        ]
      },
      {
        "name": "Sweet Tea",
        "category": "All Beverages",
        "price": 2.99,
        "description": "Freshly brewed southern-style sweet iced tea.",
        "dietary": [
          "Vegan",
          "Vegetarian",
          "Gluten-Free"
        ]
      },
      {
        "name": "Unsweet Iced Tea",
        "category": "All Beverages",
        "price": 2.99,
        "description": "Freshly brewed unsweetened black tea.",
        "dietary": [
          "Vegan",
          "Vegetarian",
          "Gluten-Free"
        ]
      },
      {
        "name": "Coca-Cola",
        "category": "All Beverages",
        "price": 2.99,
        "description": "Classic fountain soda.",
        "dietary": [
          "Vegan",
          "Vegetarian",
          "Gluten-Free"
        ]
      },
      {
        "name": "Diet Coke",
        "category": "All Beverages",
        "price": 2.99,
        "description": "Diet cola fountain drink.",
        "dietary": [
          "Vegan",
          "Vegetarian",
          "Gluten-Free"
        ]
      },
      {
        "name": "Sprite",
        "category": "All Beverages",
        "price": 2.99,
        "description": "Lemon-lime fountain soda.",
        "dietary": [
          "Vegan",
          "Vegetarian",
          "Gluten-Free"
        ]
      },
      {
        "name": "Bottled Water",
        "category": "All Beverages",
        "price": 2.49,
        "description": "Purified bottled spring water.",
        "dietary": [
          "Vegan",
          "Vegetarian",
          "Gluten-Free"
        ]
      },
      {
        "name": "Draft Craft Beer",
        "category": "All Beverages",
        "price": 6,
        "description": "Ask your server for our rotating selection of local Texas craft beers on tap.",
        "dietary": [
          "Vegan",
          "Vegetarian"
        ]
      },
      {
        "name": "House Red Wine",
        "category": "All Beverages",
        "price": 8,
        "description": "Glass of our featured house Cabernet Sauvignon.",
        "dietary": [
          "Vegan",
          "Vegetarian"
        ]
      },
      {
        "name": "House White Wine",
        "category": "All Beverages",
        "price": 8,
        "description": "Glass of our featured house Chardonnay.",
        "dietary": [
          "Vegan",
          "Vegetarian"
        ]
      }
    ],
    "id": "undefined-austin",
    "lastVerified": "2027-01-01T13:29:01.651Z"
  },
  {
    "0": "S",
    "1": "h",
    "2": "a",
    "3": "b",
    "4": "u",
    "5": " ",
    "6": "S",
    "7": "q",
    "8": "u",
    "9": "a",
    "10": "r",
    "11": "e",
    "12": ",",
    "13": " ",
    "14": "9",
    "15": "1",
    "16": "8",
    "17": "8",
    "18": " ",
    "19": "B",
    "20": "e",
    "21": "l",
    "22": "l",
    "23": "a",
    "24": "i",
    "25": "r",
    "26": "e",
    "27": " ",
    "28": "B",
    "29": "l",
    "30": "v",
    "31": "d",
    "32": " ",
    "33": "#",
    "34": "E",
    "35": ",",
    "36": " ",
    "37": "H",
    "38": "o",
    "39": "u",
    "40": "s",
    "41": "t",
    "42": "o",
    "43": "n",
    "44": ",",
    "45": " ",
    "46": "T",
    "47": "X",
    "48": " ",
    "49": "7",
    "50": "7",
    "51": "0",
    "52": "3",
    "53": "6",
    "name": "Undefined",
    "city": "Austin",
    "state": "Texas",
    "address": "123 Unknown St, Austin, TX 78701",
    "cuisine": "American / Modern",
    "hours": "Mon-Sun: 11:00 AM - 10:00 PM",
    "items": [
      {
        "name": "Crispy Calamari",
        "category": "Appetizers",
        "price": 14.99,
        "description": "Lightly breaded and fried calamari served with house-made marinara and lemon aioli.",
        "dietary": [
          "Seafood"
        ]
      },
      {
        "name": "Loaded Queso Blanco",
        "category": "Appetizers",
        "price": 10.99,
        "description": "Warm white queso topped with chorizo, pico de gallo, and cilantro, served with tortilla chips.",
        "dietary": [
          "Gluten-Free"
        ]
      },
      {
        "name": "Truffle Fries",
        "category": "Appetizers",
        "price": 8.99,
        "description": "Hand-cut french fries tossed in truffle oil, parmesan cheese, and fresh parsley.",
        "dietary": [
          "Vegetarian",
          "Gluten-Free"
        ]
      },
      {
        "name": "Spinach Artichoke Dip",
        "category": "Appetizers",
        "price": 11.99,
        "description": "Creamy blend of spinach, artichokes, and melted cheeses, served with warm pita bread.",
        "dietary": [
          "Vegetarian"
        ]
      },
      {
        "name": "Tomato Basil Soup",
        "category": "Soups/Salads",
        "price": 6.99,
        "description": "Classic creamy tomato soup infused with fresh basil and topped with garlic croutons.",
        "dietary": [
          "Vegetarian"
        ]
      },
      {
        "name": "Tortilla Soup",
        "category": "Soups/Salads",
        "price": 7.99,
        "description": "Rich chicken broth with shredded chicken, avocado, cheese, and crispy tortilla strips.",
        "dietary": [
          "Gluten-Free"
        ]
      },
      {
        "name": "Caesar Salad",
        "category": "Soups/Salads",
        "price": 9.99,
        "description": "Crisp romaine lettuce tossed in creamy Caesar dressing, parmesan, and garlic croutons.",
        "dietary": [
          "Vegetarian"
        ]
      },
      {
        "name": "Harvest Cobb Salad",
        "category": "Soups/Salads",
        "price": 13.99,
        "description": "Mixed greens, grilled chicken, bacon, avocado, boiled egg, tomatoes, and blue cheese crumbles.",
        "dietary": [
          "Gluten-Free"
        ]
      },
      {
        "name": "Grilled Ribeye Steak",
        "category": "Main Entrees",
        "price": 32.99,
        "description": "14oz prime ribeye served with garlic mashed potatoes and grilled asparagus.",
        "dietary": [
          "Gluten-Free"
        ]
      },
      {
        "name": "Pan-Seared Salmon",
        "category": "Main Entrees",
        "price": 24.99,
        "description": "Fresh Atlantic salmon fillet with a lemon-herb butter sauce, served with wild rice and seasonal vegetables.",
        "dietary": [
          "Gluten-Free",
          "Seafood"
        ]
      },
      {
        "name": "Chicken Fried Steak",
        "category": "Main Entrees",
        "price": 18.99,
        "description": "Texas-sized hand-battered steak topped with country gravy, served with mashed potatoes and green beans.",
        "dietary": []
      },
      {
        "name": "Shrimp Scampi",
        "category": "Main Entrees",
        "price": 21.99,
        "description": "Sautéed shrimp tossed in a garlic, white wine, and butter sauce over linguine pasta.",
        "dietary": [
          "Seafood"
        ]
      },
      {
        "name": "Street Tacos",
        "category": "Tacos/Burgers/Sandwiches/Pizza/Pasta",
        "price": 14.99,
        "description": "Three corn tortilla tacos with grilled carne asada, onions, cilantro, and salsa verde.",
        "dietary": [
          "Gluten-Free"
        ]
      },
      {
        "name": "The Undefined Burger",
        "category": "Tacos/Burgers/Sandwiches/Pizza/Pasta",
        "price": 15.99,
        "description": "Half-pound Angus beef patty, cheddar cheese, bacon, crispy onion strings, and BBQ sauce on a brioche bun.",
        "dietary": []
      },
      {
        "name": "Classic Club Sandwich",
        "category": "Tacos/Burgers/Sandwiches/Pizza/Pasta",
        "price": 13.99,
        "description": "Sliced turkey, ham, bacon, lettuce, tomato, and mayo on toasted sourdough bread.",
        "dietary": []
      },
      {
        "name": "Margherita Pizza",
        "category": "Tacos/Burgers/Sandwiches/Pizza/Pasta",
        "price": 16.99,
        "description": "Hand-tossed crust topped with fresh mozzarella, sliced tomatoes, and basil leaves.",
        "dietary": [
          "Vegetarian"
        ]
      },
      {
        "name": "Fettuccine Alfredo",
        "category": "Tacos/Burgers/Sandwiches/Pizza/Pasta",
        "price": 17.99,
        "description": "Fettuccine pasta tossed in a rich, creamy homemade parmesan garlic sauce.",
        "dietary": [
          "Vegetarian"
        ]
      },
      {
        "name": "Garlic Mashed Potatoes",
        "category": "Sides/Extras",
        "price": 4.99,
        "description": "Creamy potatoes whipped with roasted garlic and butter.",
        "dietary": [
          "Vegetarian",
          "Gluten-Free"
        ]
      },
      {
        "name": "Grilled Asparagus",
        "category": "Sides/Extras",
        "price": 5.99,
        "description": "Fresh asparagus spears grilled with olive oil, salt, and pepper.",
        "dietary": [
          "Vegan",
          "Gluten-Free"
        ]
      },
      {
        "name": "Macaroni and Cheese",
        "category": "Sides/Extras",
        "price": 6.99,
        "description": "Cavatappi pasta in a rich, four-cheese blend with a breadcrumb crust.",
        "dietary": [
          "Vegetarian"
        ]
      },
      {
        "name": "Side House Salad",
        "category": "Sides/Extras",
        "price": 4.99,
        "description": "Mixed greens, cherry tomatoes, cucumbers, and croutons with choice of dressing.",
        "dietary": [
          "Vegetarian"
        ]
      },
      {
        "name": "Kids Chicken Tenders",
        "category": "Kids/Lunch Specials",
        "price": 7.99,
        "description": "Two crispy chicken tenders served with french fries and honey mustard.",
        "dietary": []
      },
      {
        "name": "Kids Cheeseburger",
        "category": "Kids/Lunch Specials",
        "price": 7.99,
        "description": "Small beef patty with American cheese on a bun, served with french fries.",
        "dietary": []
      },
      {
        "name": "Kids Mac & Cheese",
        "category": "Kids/Lunch Specials",
        "price": 6.99,
        "description": "Classic macaroni pasta in a creamy cheddar cheese sauce.",
        "dietary": [
          "Vegetarian"
        ]
      },
      {
        "name": "Lunch Half Sandwich & Soup Combo",
        "category": "Kids/Lunch Specials",
        "price": 10.99,
        "description": "Choice of half club sandwich paired with a cup of tomato basil or tortilla soup.",
        "dietary": []
      },
      {
        "name": "New York Cheesecake",
        "category": "Desserts",
        "price": 8.99,
        "description": "Classic creamy cheesecake with a graham cracker crust and strawberry drizzle.",
        "dietary": [
          "Vegetarian"
        ]
      },
      {
        "name": "Chocolate Lava Cake",
        "category": "Desserts",
        "price": 9.99,
        "description": "Warm chocolate cake with a molten chocolate center, served with vanilla bean ice cream.",
        "dietary": [
          "Vegetarian"
        ]
      },
      {
        "name": "Key Lime Pie",
        "category": "Desserts",
        "price": 7.99,
        "description": "Tart and sweet key lime pie in a graham cracker crust topped with whipped cream.",
        "dietary": [
          "Vegetarian"
        ]
      },
      {
        "name": "Coca-Cola",
        "category": "Beverages",
        "price": 3.49,
        "description": "Classic fountain soda.",
        "dietary": [
          "Vegan",
          "Gluten-Free"
        ]
      },
      {
        "name": "Diet Coke",
        "category": "Beverages",
        "price": 3.49,
        "description": "Diet fountain soda.",
        "dietary": [
          "Vegan",
          "Gluten-Free"
        ]
      },
      {
        "name": "Sprite",
        "category": "Beverages",
        "price": 3.49,
        "description": "Lemon-lime fountain soda.",
        "dietary": [
          "Vegan",
          "Gluten-Free"
        ]
      },
      {
        "name": "Iced Tea",
        "category": "Beverages",
        "price": 3.29,
        "description": "Freshly brewed sweet or unsweetened black tea.",
        "dietary": [
          "Vegan",
          "Gluten-Free"
        ]
      },
      {
        "name": "Craft Lemonade",
        "category": "Beverages",
        "price": 3.99,
        "description": "House-made lemonade with fresh squeezed lemons.",
        "dietary": [
          "Vegan",
          "Gluten-Free"
        ]
      },
      {
        "name": "Local IPA Draft",
        "category": "Beverages",
        "price": 6.99,
        "description": "Rotating local Texas IPA on draft.",
        "dietary": [
          "Vegan"
        ]
      },
      {
        "name": "House Cabernet Sauvignon",
        "category": "Beverages",
        "price": 8.99,
        "description": "Glass of robust red wine with dark fruit notes.",
        "dietary": [
          "Vegan",
          "Gluten-Free"
        ]
      }
    ],
    "id": "undefined-austin",
    "lastVerified": "2027-01-01T13:29:13.594Z"
  },
  {
    "0": "T",
    "1": "i",
    "2": "g",
    "3": "e",
    "4": "r",
    "5": " ",
    "6": "D",
    "7": "e",
    "8": "n",
    "9": ",",
    "10": " ",
    "11": "9",
    "12": "8",
    "13": "8",
    "14": "9",
    "15": " ",
    "16": "B",
    "17": "e",
    "18": "l",
    "19": "l",
    "20": "a",
    "21": "i",
    "22": "r",
    "23": "e",
    "24": " ",
    "25": "B",
    "26": "l",
    "27": "v",
    "28": "d",
    "29": " ",
    "30": "#",
    "31": "D",
    "32": "2",
    "33": "3",
    "34": "0",
    "35": ",",
    "36": " ",
    "37": "H",
    "38": "o",
    "39": "u",
    "40": "s",
    "41": "t",
    "42": "o",
    "43": "n",
    "44": ",",
    "45": " ",
    "46": "T",
    "47": "X",
    "48": " ",
    "49": "7",
    "50": "7",
    "51": "0",
    "52": "3",
    "53": "6",
    "name": "Undefined",
    "city": "Austin",
    "state": "Texas",
    "address": "123 Unknown St, Austin, TX 78701",
    "cuisine": "American Contemporary",
    "hours": "Mon-Sun: 11:00 AM - 10:00 PM",
    "items": [
      {
        "name": "Crispy Calamari",
        "category": "Appetizers",
        "price": 14,
        "description": "Lightly breaded and fried squid served with marinara and lemon aioli.",
        "dietary": []
      },
      {
        "name": "Spinach Artichoke Dip",
        "category": "Appetizers",
        "price": 12,
        "description": "Creamy blend of spinach, artichoke hearts, and melted cheeses served with warm tortilla chips.",
        "dietary": [
          "Vegetarian"
        ]
      },
      {
        "name": "Loaded Potato Skins",
        "category": "Appetizers",
        "price": 11,
        "description": "Crispy potato skins filled with cheddar cheese, bacon bits, and green onions, served with sour cream.",
        "dietary": []
      },
      {
        "name": "Tomato Basil Soup",
        "category": "Soups/Salads",
        "price": 7,
        "description": "Rich and creamy tomato soup infused with fresh basil and garlic.",
        "dietary": [
          "Vegetarian",
          "Gluten-Free"
        ]
      },
      {
        "name": "Classic Caesar Salad",
        "category": "Soups/Salads",
        "price": 10,
        "description": "Crisp romaine lettuce tossed in Caesar dressing, topped with parmesan cheese and garlic croutons.",
        "dietary": [
          "Vegetarian"
        ]
      },
      {
        "name": "House Green Salad",
        "category": "Soups/Salads",
        "price": 8,
        "description": "Mixed field greens, cherry tomatoes, cucumbers, and red onion with your choice of dressing.",
        "dietary": [
          "Vegan",
          "Gluten-Free"
        ]
      },
      {
        "name": "Grilled Ribeye Steak",
        "category": "Main Entrees",
        "price": 32,
        "description": "12oz prime ribeye grilled to perfection, served with garlic mashed potatoes and seasonal vegetables.",
        "dietary": [
          "Gluten-Free"
        ]
      },
      {
        "name": "Pan-Seared Salmon",
        "category": "Main Entrees",
        "price": 26,
        "description": "Fresh Atlantic salmon fillet served with lemon-herb butter, wild rice, and asparagus.",
        "dietary": [
          "Gluten-Free"
        ]
      },
      {
        "name": "Chicken Parmesan",
        "category": "Main Entrees",
        "price": 22,
        "description": "Breaded chicken breast topped with marinara sauce and melted mozzarella, served over spaghetti.",
        "dietary": []
      },
      {
        "name": "Street Tacos",
        "category": "Tacos/Burgers/Sandwiches/Pizza/Pasta",
        "price": 15,
        "description": "Three corn tortilla tacos with grilled carne asada, cilantro, onions, and salsa verde.",
        "dietary": [
          "Gluten-Free"
        ]
      },
      {
        "name": "Classic Cheeseburger",
        "category": "Tacos/Burgers/Sandwiches/Pizza/Pasta",
        "price": 16,
        "description": "Half-pound beef patty with cheddar cheese, lettuce, tomato, onion, and pickles on a brioche bun.",
        "dietary": []
      },
      {
        "name": "Turkey Club Sandwich",
        "category": "Tacos/Burgers/Sandwiches/Pizza/Pasta",
        "price": 14,
        "description": "Sliced turkey breast, bacon, lettuce, tomato, and mayo stacked on toasted sourdough.",
        "dietary": []
      },
      {
        "name": "Margherita Pizza",
        "category": "Tacos/Burgers/Sandwiches/Pizza/Pasta",
        "price": 17,
        "description": "Hand-tossed crust topped with fresh mozzarella, sliced tomatoes, and basil leaves.",
        "dietary": [
          "Vegetarian"
        ]
      },
      {
        "name": "Fettuccine Alfredo",
        "category": "Tacos/Burgers/Sandwiches/Pizza/Pasta",
        "price": 18,
        "description": "Fettuccine pasta tossed in a rich, creamy parmesan cheese sauce.",
        "dietary": [
          "Vegetarian"
        ]
      },
      {
        "name": "French Fries",
        "category": "Sides/Extras",
        "price": 5,
        "description": "Crispy golden french fries seasoned with sea salt.",
        "dietary": [
          "Vegan",
          "Gluten-Free"
        ]
      },
      {
        "name": "Garlic Mashed Potatoes",
        "category": "Sides/Extras",
        "price": 6,
        "description": "Creamy mashed potatoes infused with roasted garlic.",
        "dietary": [
          "Vegetarian",
          "Gluten-Free"
        ]
      },
      {
        "name": "Seasonal Vegetables",
        "category": "Sides/Extras",
        "price": 6,
        "description": "A medley of fresh seasonal vegetables lightly steamed and seasoned.",
        "dietary": [
          "Vegan",
          "Gluten-Free"
        ]
      },
      {
        "name": "Kids Chicken Tenders",
        "category": "Kids/Lunch Specials",
        "price": 8,
        "description": "Two crispy chicken tenders served with french fries and honey mustard.",
        "dietary": []
      },
      {
        "name": "Kids Mac & Cheese",
        "category": "Kids/Lunch Specials",
        "price": 7,
        "description": "Classic macaroni pasta in a creamy cheddar cheese sauce.",
        "dietary": [
          "Vegetarian"
        ]
      },
      {
        "name": "Lunch Burger Special",
        "category": "Kids/Lunch Specials",
        "price": 11,
        "description": "Quarter-pound burger with cheese and fries, available during lunch hours only.",
        "dietary": []
      },
      {
        "name": "New York Cheesecake",
        "category": "Desserts",
        "price": 8,
        "description": "Rich and creamy cheesecake with a graham cracker crust and strawberry drizzle.",
        "dietary": [
          "Vegetarian"
        ]
      },
      {
        "name": "Chocolate Lava Cake",
        "category": "Desserts",
        "price": 9,
        "description": "Warm chocolate cake with a molten chocolate center, served with vanilla ice cream.",
        "dietary": [
          "Vegetarian"
        ]
      },
      {
        "name": "Coca-Cola",
        "category": "Beverages",
        "price": 3,
        "description": "Classic fountain soda.",
        "dietary": [
          "Vegan",
          "Gluten-Free"
        ]
      },
      {
        "name": "Iced Tea",
        "category": "Beverages",
        "price": 3,
        "description": "Freshly brewed iced tea, sweetened or unsweetened.",
        "dietary": [
          "Vegan",
          "Gluten-Free"
        ]
      },
      {
        "name": "Craft IPA",
        "category": "Beverages",
        "price": 7,
        "description": "Local India Pale Ale on draft.",
        "dietary": [
          "Vegan"
        ]
      },
      {
        "name": "House Red Wine",
        "category": "Beverages",
        "price": 9,
        "description": "Glass of our featured house cabernet sauvignon.",
        "dietary": [
          "Vegan",
          "Gluten-Free"
        ]
      }
    ],
    "id": "undefined-austin",
    "lastVerified": "2027-01-01T13:29:22.014Z"
  },
  {
    "name": "Franklin Barbecue",
    "city": "Austin",
    "address": "900 E 11th St, Austin, TX 78702",
    "cuisine": "Barbecue",
    "state": "TX",
    "hours": "Tuesday - Sunday: 11:00 AM until sold out",
    "items": [
      {
        "name": "Espresso Barbecue Sauce",
        "category": "Sides/Add-ons/Sauces",
        "price": 8,
        "description": "Bottle of signature Franklin BBQ espresso sauce.",
        "dietary": [
          "Gluten-Free",
          "Vegetarian"
        ]
      },
      {
        "name": "Warm Honey Barbecue Sauce",
        "category": "Sides/Add-ons/Sauces",
        "price": 8,
        "description": "Bottle of signature Franklin BBQ warm honey sauce.",
        "dietary": [
          "Gluten-Free",
          "Vegetarian"
        ]
      },
      {
        "name": "Original Barbecue Sauce",
        "category": "Sides/Add-ons/Sauces",
        "price": 8,
        "description": "Bottle of signature Franklin BBQ original sauce.",
        "dietary": [
          "Gluten-Free",
          "Vegetarian"
        ]
      },
      {
        "name": "Sweet Texas Barbecue Sauce",
        "category": "Sides/Add-ons/Sauces",
        "price": 8,
        "description": "Bottle of signature Franklin BBQ sweet texas sauce.",
        "dietary": [
          "Gluten-Free",
          "Vegetarian"
        ]
      },
      {
        "name": "Sweet Iced Tea",
        "category": "Beverages",
        "price": 2.75,
        "description": "Freshly brewed southern sweet tea.",
        "dietary": [
          "Gluten-Free",
          "Vegan"
        ]
      },
      {
        "name": "Unsweet Iced Tea",
        "category": "Beverages",
        "price": 2.75,
        "description": "Freshly brewed unsweetened iced tea.",
        "dietary": [
          "Gluten-Free",
          "Vegan"
        ]
      },
      {
        "name": "Soda",
        "category": "Beverages",
        "price": 2.75,
        "description": "Assorted fountain and canned sodas.",
        "dietary": [
          "Gluten-Free",
          "Vegan"
        ]
      },
      {
        "name": "Bottled Water",
        "category": "Beverages",
        "price": 2,
        "description": "Purified bottled water.",
        "dietary": [
          "Gluten-Free",
          "Vegan"
        ]
      },
      {
        "name": "Lone Star Beer",
        "category": "Beverages",
        "price": 4.5,
        "description": "Classic Texas national beer.",
        "dietary": [
          "Contains Alcohol"
        ]
      },
      {
        "name": "Shiner Bock",
        "category": "Beverages",
        "price": 5,
        "description": "Traditional Texas dark bock beer.",
        "dietary": [
          "Contains Alcohol"
        ]
      }
    ],
    "id": "franklin-barbecue-austin",
    "lastVerified": "2027-01-01T13:41:14.089Z"
  },
  {
    "name": "Loro",
    "city": "Austin",
    "address": "2115 S Lamar Blvd, Austin, TX 78704",
    "cuisine": "Asian-Smokehouse",
    "state": "TX",
    "hours": "Sun-Thu: 11:30 AM - 10:00 PM, Fri-Sat: 11:30 AM - 11:00 PM",
    "items": [
      {
        "name": "Sweet Corn Fritters",
        "category": "Appetizers/Starters",
        "price": 12,
        "description": "Sriracha mayonnaise, cilantro",
        "dietary": "Vegetarian"
      },
      {
        "name": "Crispy Onion Rings",
        "category": "Appetizers/Starters",
        "price": 10.5,
        "description": "Spicy shishito herb aioli",
        "dietary": "Vegetarian"
      },
      {
        "name": "Wonton Chips and Dip",
        "category": "Appetizers/Starters",
        "price": 9,
        "description": "Smoked onion dip, sweet chili",
        "dietary": "Vegetarian"
      },
      {
        "name": "Karaage Fried Chicken",
        "category": "Appetizers/Starters",
        "price": 14,
        "description": "Chili-garlic honey, sesame",
        "dietary": ""
      },
      {
        "name": "Smoked Salmon Dip",
        "category": "Appetizers/Starters",
        "price": 13.5,
        "description": "House-smoked salmon, dill, furikake, wonton chips",
        "dietary": ""
      },
      {
        "name": "Crunchy Cabbage Salad",
        "category": "Soups/Salads",
        "price": 13,
        "description": "Napa cabbage, cashews, sesame seeds, crispy wontons, ginger-soy dressing",
        "dietary": "Vegan"
      },
      {
        "name": "Thai Green Curry Salad",
        "category": "Soups/Salads",
        "price": 14,
        "description": "Arugula, herbs, cucumbers, peanuts, green curry vinaigrette",
        "dietary": "Vegetarian"
      },
      {
        "name": "Oak Grilled Salmon",
        "category": "Main Entrees/Specialties",
        "price": 24,
        "description": "Sato glaze, cucumber relish, herbs",
        "dietary": "Gluten-Free"
      },
      {
        "name": "Smoked Prime Rib",
        "category": "Main Entrees/Specialties",
        "price": 28,
        "description": "Asian chimichurri, horseradish cream",
        "dietary": "Gluten-Free"
      },
      {
        "name": "Char Siu Pork Ribs",
        "category": "Main Entrees/Specialties",
        "price": 20,
        "description": "Spicy hoisin glaze, crushed peanuts, cilantro",
        "dietary": "Nuts"
      },
      {
        "name": "Brisket with Chili-Gastrique",
        "category": "Main Entrees/Specialties",
        "price": 23,
        "description": "Tamarind-glazed brisket, chili-gastrique, Thai herbs",
        "dietary": ""
      },
      {
        "name": "Coconut-Curry Chicken",
        "category": "Main Entrees/Specialties",
        "price": 19,
        "description": "Smoked chicken, red coconut curry, lemongrass, jasmine rice",
        "dietary": "Gluten-Free"
      },
      {
        "name": "Loro Cheeseburger",
        "category": "Tacos/Burgers/Sandwiches/Pizza/Pasta",
        "price": 17,
        "description": "Red onion-brisket jam, muenster cheese, lettuce, miso-thousand island, sesame bun",
        "dietary": ""
      },
      {
        "name": "Crispy Pork Belly Sandwich",
        "category": "Tacos/Burgers/Sandwiches/Pizza/Pasta",
        "price": 16,
        "description": "Hoisin, cucumber, pickled red onion, herbs, brioche bun",
        "dietary": ""
      },
      {
        "name": "Jasmine Rice",
        "category": "Sides/Add-ons/Sauces",
        "price": 4,
        "description": "Steamed jasmine rice",
        "dietary": "Vegan"
      },
      {
        "name": "Sichuan Green Beans",
        "category": "Sides/Add-ons/Sauces",
        "price": 9,
        "description": "Garlic, ginger, preserved mustard greens",
        "dietary": "Vegetarian"
      },
      {
        "name": "Cilantro-Lime Rice",
        "category": "Sides/Add-ons/Sauces",
        "price": 5,
        "description": "Fresh lime and cilantro mixed with jasmine rice",
        "dietary": "Vegan"
      },
      {
        "name": "Side Sriracha Mayo",
        "category": "Sides/Add-ons/Sauces",
        "price": 1,
        "description": "House-made sriracha mayonnaise",
        "dietary": "Vegetarian"
      },
      {
        "name": "Side Asian Chimichurri",
        "category": "Sides/Add-ons/Sauces",
        "price": 1.5,
        "description": "Herbs, ginger, garlic, vinegar",
        "dietary": "Vegan"
      },
      {
        "name": "Kids Chicken Tenders",
        "category": "Kids/Lunch Specials",
        "price": 8.5,
        "description": "Crispy chicken tenders served with fries",
        "dietary": ""
      },
      {
        "name": "Kids Cheeseburger",
        "category": "Kids/Lunch Specials",
        "price": 9,
        "description": "Beef patty, cheese, bun, served with fries",
        "dietary": ""
      },
      {
        "name": "Coconut Leche Cake",
        "category": "Desserts",
        "price": 10,
        "description": "Coconut cream, toasted coconut flakes",
        "dietary": "Vegetarian"
      },
      {
        "name": "Chocolate Toffee",
        "category": "Desserts",
        "price": 10,
        "description": "Dark chocolate, smoked salt, toffee pieces",
        "dietary": "Vegetarian"
      },
      {
        "name": "Mexican Coke",
        "category": "Beverages",
        "price": 4.5,
        "description": "Made with real cane sugar",
        "dietary": ""
      },
      {
        "name": "Diet Coke",
        "category": "Beverages",
        "price": 3.5,
        "description": "Classic fountain diet cola",
        "dietary": ""
      },
      {
        "name": "Sprite",
        "category": "Beverages",
        "price": 3.5,
        "description": "Lemon-lime soda",
        "dietary": ""
      },
      {
        "name": "Iced Jasmine Green Tea",
        "category": "Beverages",
        "price": 4,
        "description": "Freshly brewed iced jasmine green tea",
        "dietary": ""
      },
      {
        "name": "Sweet Tea",
        "category": "Beverages",
        "price": 4,
        "description": "Southern-style sweet iced tea",
        "dietary": ""
      },
      {
        "name": "Vietnamese Iced Coffee",
        "category": "Beverages",
        "price": 5.5,
        "description": "Dark roast coffee with sweetened condensed milk",
        "dietary": ""
      },
      {
        "name": "Topo Chico",
        "category": "Beverages",
        "price": 4,
        "description": "Mineral water",
        "dietary": ""
      },
      {
        "name": "Ginger Lemonade Mocktail",
        "category": "Beverages",
        "price": 6.5,
        "description": "Fresh ginger, lemon juice, simple syrup, soda water",
        "dietary": "Mocktail"
      }
    ],
    "id": "loro-austin",
    "lastVerified": "2027-01-01T13:41:25.031Z"
  },
  {
    "name": "Uchi Austin",
    "city": "Austin",
    "address": "801 S Lamar Blvd, Austin, TX 78704",
    "cuisine": "Japanese / Contemporary Sushi",
    "state": "TX",
    "hours": {
      "monday": "4:30 PM - 10:00 PM",
      "tuesday": "4:30 PM - 10:00 PM",
      "wednesday": "4:30 PM - 10:00 PM",
      "thursday": "4:30 PM - 10:00 PM",
      "friday": "4:30 PM - 11:00 PM",
      "saturday": "4:30 PM - 11:00 PM",
      "sunday": "4:30 PM - 10:00 PM"
    },
    "items": [
      {
        "name": "maguro sashimi",
        "category": "Appetizers/Starters",
        "price": 22,
        "description": "bigeye tuna, preserved lemon, olive oil, smoked salt",
        "dietary": [
          "gluten-free",
          "dairy-free"
        ]
      },
      {
        "name": "hamachi niji",
        "category": "Appetizers/Starters",
        "price": 24,
        "description": "yellowtail, watermelon radish, thai basil, ponzu",
        "dietary": [
          "gluten-free",
          "dairy-free"
        ]
      },
      {
        "name": "koaji",
        "category": "Appetizers/Starters",
        "price": 21,
        "description": "baby horse mackerel, pickled shallot, shiso, ginger",
        "dietary": [
          "gluten-free",
          "dairy-free"
        ]
      },
      {
        "name": "hotate sashimi",
        "category": "Appetizers/Starters",
        "price": 23,
        "description": "hokkaido scallop, yuzu kosho, white soy, cilantro",
        "dietary": [
          "dairy-free"
        ]
      },
      {
        "name": "shag",
        "category": "Appetizers/Starters",
        "price": 22,
        "description": "salmon, avocado, shari, crispy shallot, asian pear",
        "dietary": [
          "dairy-free"
        ]
      },
      {
        "name": "uni",
        "category": "Appetizers/Starters",
        "price": 28,
        "description": "santa barbara sea urchin, quail egg, osetra caviar, dashi",
        "dietary": [
          "gluten-free"
        ]
      },
      {
        "name": "machiko",
        "category": "Appetizers/Starters",
        "price": 20,
        "description": "salmon, yuzu, shallot, sunchoke",
        "dietary": [
          "gluten-free",
          "dairy-free"
        ]
      },
      {
        "name": "ebi fry",
        "category": "Appetizers/Starters",
        "price": 19,
        "description": "panko-crusted tiger prawn, avocado, yuzu mayonnaise",
        "dietary": []
      },
      {
        "name": "machi cure",
        "category": "Appetizers/Starters",
        "price": 23,
        "description": "smoked yellowtail, yuzu, shallot, garlic, thai chile",
        "dietary": [
          "gluten-free",
          "dairy-free"
        ]
      },
      {
        "name": "hirame oshinori",
        "category": "Appetizers/Starters",
        "price": 21,
        "description": "flounder, pickled kohlrabi, shiso, dashi gelée",
        "dietary": [
          "gluten-free",
          "dairy-free"
        ]
      },
      {
        "name": "sensu",
        "category": "Appetizers/Starters",
        "price": 25,
        "description": "king salmon, compressed apple, serrano, lime, smoked salt",
        "dietary": [
          "gluten-free",
          "dairy-free"
        ]
      },
      {
        "name": "oysters on the half shell",
        "category": "Appetizers/Starters",
        "price": 24,
        "description": "daily selection, cucumber mignonette, tosazu",
        "dietary": [
          "gluten-free",
          "dairy-free"
        ]
      },
      {
        "name": "sunomono",
        "category": "Soups/Salads",
        "price": 12,
        "description": "cucumber salad, kyuri, wakame, sesame, tosazu",
        "dietary": [
          "vegetarian",
          "vegan",
          "gluten-free",
          "dairy-free"
        ]
      },
      {
        "name": "miso soup",
        "category": "Soups/Salads",
        "price": 9,
        "description": "red miso, tofu, wakame, scallion",
        "dietary": [
          "vegetarian",
          "vegan",
          "gluten-free",
          "dairy-free"
        ]
      },
      {
        "name": "gyu sunomono",
        "category": "Soups/Salads",
        "price": 16,
        "description": "wagyu beef, cucumber, daikon, sesame, mustard vinaigrette",
        "dietary": [
          "gluten-free",
          "dairy-free"
        ]
      },
      {
        "name": "take",
        "category": "Main Entrees/Specialties",
        "price": 95,
        "description": "chef's tasting of 10 nigiri pieces",
        "dietary": [
          "gluten-free"
        ]
      },
      {
        "name": "matsu",
        "category": "Main Entrees/Specialties",
        "price": 150,
        "description": "chef's premier multi-course omakase experience",
        "dietary": []
      },
      {
        "name": "wagyu hot stone",
        "category": "Main Entrees/Specialties",
        "price": 68,
        "description": "a5 japanese wagyu, cooked tableside on hot stone, sweet soy, smoked salt",
        "dietary": [
          "gluten-free",
          "dairy-free"
        ]
      },
      {
        "name": "karai o-toro",
        "category": "Main Entrees/Specialties",
        "price": 34,
        "description": "fatty tuna, spicy garlic, chili oil, scallion",
        "dietary": [
          "gluten-free",
          "dairy-free"
        ]
      },
      {
        "name": "foie gras",
        "category": "Main Entrees/Specialties",
        "price": 30,
        "description": "torched duck liver nigiri, strawberry, kinako, togarashi",
        "dietary": []
      },
      {
        "name": "pork belly",
        "category": "Main Entrees/Specialties",
        "price": 24,
        "description": "crispy pork belly, steamed bun, hoisin, pickled cucumber",
        "dietary": []
      },
      {
        "name": "bruleeed maguro",
        "category": "Main Entrees/Specialties",
        "price": 26,
        "description": "bigeye tuna, lardo, smoked salt, chive",
        "dietary": [
          "gluten-free"
        ]
      },
      {
        "name": "maguro roll",
        "category": "Tacos/Burgers/Sandwiches/Pizza/Pasta",
        "price": 19,
        "description": "bigeye tuna, avocado, chili, toasted nori",
        "dietary": [
          "gluten-free",
          "dairy-free"
        ]
      },
      {
        "name": "hamachi roll",
        "category": "Tacos/Burgers/Sandwiches/Pizza/Pasta",
        "price": 18,
        "description": "yellowtail, scallion, avocado, asparagus",
        "dietary": [
          "gluten-free",
          "dairy-free"
        ]
      },
      {
        "name": "hotate roll",
        "category": "Tacos/Burgers/Sandwiches/Pizza/Pasta",
        "price": 20,
        "description": "scallop, cucumber, yuzu kosho, spicy mayonnaise",
        "dietary": [
          "gluten-free"
        ]
      },
      {
        "name": "avocado roll",
        "category": "Tacos/Burgers/Sandwiches/Pizza/Pasta",
        "price": 14,
        "description": "avocado, sesame, cucumber, shiso",
        "dietary": [
          "vegetarian",
          "vegan",
          "gluten-free",
          "dairy-free"
        ]
      },
      {
        "name": "snake river farms wagyu maki",
        "category": "Tacos/Burgers/Sandwiches/Pizza/Pasta",
        "price": 25,
        "description": "wagyu beef, tempura crunch, avocado, sweet soy",
        "dietary": []
      },
      {
        "name": "edamame",
        "category": "Sides/Add-ons/Sauces",
        "price": 9,
        "description": "steamed soybeans, Maldon sea salt",
        "dietary": [
          "vegetarian",
          "vegan",
          "gluten-free",
          "dairy-free"
        ]
      },
      {
        "name": "spicy edamame",
        "category": "Sides/Add-ons/Sauces",
        "price": 10,
        "description": "steamed soybeans, chili garlic oil, sea salt",
        "dietary": [
          "vegetarian",
          "vegan",
          "gluten-free",
          "dairy-free"
        ]
      },
      {
        "name": "shishito peppers",
        "category": "Sides/Add-ons/Sauces",
        "price": 13,
        "description": "blistered shishito peppers, lemon, bonito flakes, sea salt",
        "dietary": [
          "gluten-free",
          "dairy-free"
        ]
      },
      {
        "name": "Brussels sprouts",
        "category": "Sides/Add-ons/Sauces",
        "price": 14,
        "description": "crispy brussels sprouts, fish sauce vinaigrette, cashews, mint",
        "dietary": [
          "gluten-free",
          "dairy-free"
        ]
      },
      {
        "name": "truffle unagi sauce",
        "category": "Sides/Add-ons/Sauces",
        "price": 4,
        "description": "house-made sweet eel sauce infused with black truffle",
        "dietary": [
          "vegetarian",
          "vegan",
          "gluten-free",
          "dairy-free"
        ]
      },
      {
        "name": "wasabi root",
        "category": "Sides/Add-ons/Sauces",
        "price": 8,
        "description": "freshly grated fresh wasabi root",
        "dietary": [
          "vegetarian",
          "vegan",
          "gluten-free",
          "dairy-free"
        ]
      },
      {
        "name": "bento box lunch special",
        "category": "Kids/Lunch Specials",
        "price": 32,
        "description": "chef's selection of sashimi, tempura, yakitori, rice",
        "dietary": []
      },
      {
        "name": "chirashi lunch",
        "category": "Kids/Lunch Specials",
        "price": 28,
        "description": "assorted sashimi over seasoned sushi rice",
        "dietary": [
          "gluten-free",
          "dairy-free"
        ]
      },
      {
        "name": "kids tamago and maki set",
        "category": "Kids/Lunch Specials",
        "price": 15,
        "description": "sweet egg omelet nigiri, cucumber roll, avocado roll, edamame",
        "dietary": [
          "vegetarian"
        ]
      },
      {
        "name": "fried milk",
        "category": "Desserts",
        "price": 15,
        "description": "chocolate, toasted malt, banana ice cream",
        "dietary": [
          "vegetarian"
        ]
      },
      {
        "name": "miso caramel tart",
        "category": "Desserts",
        "price": 14,
        "description": "brown butter crust, miso caramel, whipped cream",
        "dietary": [
          "vegetarian"
        ]
      },
      {
        "name": "coconut tapioca",
        "category": "Desserts",
        "price": 13,
        "description": "coconut milk, mango, passion fruit, lime granita",
        "dietary": [
          "vegetarian",
          "vegan",
          "gluten-free",
          "dairy-free"
        ]
      },
      {
        "name": "matcha cheesecake",
        "category": "Desserts",
        "price": 14,
        "description": "green tea cheesecake, graham crust, white chocolate sorbet",
        "dietary": [
          "vegetarian"
        ]
      },
      {
        "name": "coca-cola",
        "category": "Beverages",
        "price": 5,
        "description": "classic mexican coke in glass bottle",
        "dietary": [
          "vegetarian",
          "vegan",
          "gluten-free",
          "dairy-free"
        ]
      },
      {
        "name": "diet coke",
        "category": "Beverages",
        "price": 5,
        "description": "can",
        "dietary": [
          "vegetarian",
          "vegan",
          "gluten-free",
          "dairy-free"
        ]
      },
      {
        "name": "sprite",
        "category": "Beverages",
        "price": 5,
        "description": "can",
        "dietary": [
          "vegetarian",
          "vegan",
          "gluten-free",
          "dairy-free"
        ]
      },
      {
        "name": "ginger ale",
        "category": "Beverages",
        "price": 5,
        "description": "fentimans ginger ale",
        "dietary": [
          "vegetarian",
          "vegan",
          "gluten-free",
          "dairy-free"
        ]
      },
      {
        "name": "iced green tea",
        "category": "Beverages",
        "price": 6,
        "description": "house-brewed japanese green tea, unsweetened",
        "dietary": [
          "vegetarian",
          "vegan",
          "gluten-free",
          "dairy-free"
        ]
      },
      {
        "name": "hot sencha tea",
        "category": "Beverages",
        "price": 7,
        "description": "traditional steamed green tea pot",
        "dietary": [
          "vegetarian",
          "vegan",
          "gluten-free",
          "dairy-free"
        ]
      },
      {
        "name": "hot hojicha tea",
        "category": "Beverages",
        "price": 7,
        "description": "roasted japanese green tea pot",
        "dietary": [
          "vegetarian",
          "vegan",
          "gluten-free",
          "dairy-free"
        ]
      },
      {
        "name": "iced black tea",
        "category": "Beverages",
        "price": 5,
        "description": "freshly brewed black tea",
        "dietary": [
          "vegetarian",
          "vegan",
          "gluten-free",
          "dairy-free"
        ]
      },
      {
        "name": "espresso",
        "category": "Beverages",
        "price": 5,
        "description": "single shot espresso",
        "dietary": [
          "vegetarian",
          "vegan",
          "gluten-free",
          "dairy-free"
        ]
      },
      {
        "name": "cappuccino",
        "category": "Beverages",
        "price": 7,
        "description": "espresso with steamed milk and foam",
        "dietary": [
          "vegetarian"
        ]
      },
      {
        "name": "latte",
        "category": "Beverages",
        "price": 7,
        "description": "espresso with steamed milk",
        "dietary": [
          "vegetarian"
        ]
      },
      {
        "name": "yuzu lemonade",
        "category": "Beverages",
        "price": 8,
        "description": "fresh yuzu juice, cane sugar, sparkling water",
        "dietary": [
          "vegetarian",
          "vegan",
          "gluten-free",
          "dairy-free"
        ]
      },
      {
        "name": "matcha smoothie",
        "category": "Beverages",
        "price": 10,
        "description": "ceremonial grade matcha, coconut milk, banana, honey",
        "dietary": [
          "vegetarian",
          "gluten-free"
        ]
      },
      {
        "name": "tokyo mule (mocktail)",
        "category": "Beverages",
        "price": 12,
        "description": "house ginger beer, lime, shiso, sparkling water",
        "dietary": [
          "vegetarian",
          "vegan",
          "gluten-free",
          "dairy-free"
        ]
      },
      {
        "name": "sakura fizz (mocktail)",
        "category": "Beverages",
        "price": 12,
        "description": "cherry blossom syrup, yuzu, club soda, mint",
        "dietary": [
          "vegetarian",
          "vegan",
          "gluten-free",
          "dairy-free"
        ]
      }
    ],
    "id": "uchi-austin-austin",
    "lastVerified": "2027-01-01T13:41:38.432Z"
  },
  {
    "name": "Perla's",
    "city": "Austin",
    "address": "1400 S Congress Ave, Austin, TX 78704",
    "cuisine": "Seafood / Oyster Bar",
    "state": "TX",
    "hours": {
      "monday": "11:00 AM - 10:00 PM",
      "tuesday": "11:00 AM - 10:00 PM",
      "wednesday": "11:00 AM - 10:00 PM",
      "thursday": "11:00 AM - 10:00 PM",
      "friday": "11:00 AM - 11:00 PM",
      "saturday": "10:00 AM - 11:00 PM",
      "sunday": "10:00 AM - 10:00 PM"
    },
    "items": [
      {
        "name": "Oysters on the Half Shell",
        "category": "Appetizers/Starters",
        "price": 24,
        "description": "Daily selection of fresh oysters served with mignonette, cocktail sauce, and lemon (per dozen / market price varies, standard half dozen listed)",
        "dietary": [
          "Gluten-Free",
          "Pescatarian"
        ]
      },
      {
        "name": "Gulf Coast Cocktail",
        "category": "Appetizers/Starters",
        "price": 19,
        "description": "Jumbo gulf shrimp, lump crab, avocado, cocktail sauce",
        "dietary": [
          "Gluten-Free",
          "Pescatarian"
        ]
      },
      {
        "name": "Yellowfin Tuna Crudo",
        "category": "Appetizers/Starters",
        "price": 21,
        "description": "Blood orange, Calabrian chili, fennel pollen, crispy capers",
        "dietary": [
          "Gluten-Free",
          "Pescatarian"
        ]
      },
      {
        "name": "Crispy Calamari",
        "category": "Appetizers/Starters",
        "price": 18,
        "description": "Lemon aioli, pickled peppers, parsley",
        "dietary": [
          "Pescatarian"
        ]
      },
      {
        "name": "New England Clam Chowder",
        "category": "Soups/Salads",
        "price": 14,
        "description": "Traditional creamy chowder with littleneck clams, potatoes, and bacon",
        "dietary": []
      },
      {
        "name": "Perla's Little Gem Salad",
        "category": "Soups/Salads",
        "price": 15,
        "description": "Radishes, fine herbs, creamy garlic dressing, breadcrumbs",
        "dietary": [
          "Vegetarian"
        ]
      },
      {
        "name": "Local Heirloom Tomato Salad",
        "category": "Soups/Salads",
        "price": 17,
        "description": "Burrata, basil pesto, aged balsamic, extra virgin olive oil",
        "dietary": [
          "Vegetarian",
          "Gluten-Free"
        ]
      },
      {
        "name": "Texas Redfish on the Half Shell",
        "category": "Main Entrees/Specialties",
        "price": 42,
        "description": "Wood-grilled over oak, jumbo lump crab, lemon-garlic butter",
        "dietary": [
          "Gluten-Free",
          "Pescatarian"
        ]
      },
      {
        "name": "Whole Grilled Fish",
        "category": "Main Entrees/Specialties",
        "price": 54,
        "description": "Daily catch, charred lemon, herbs, olive oil",
        "dietary": [
          "Gluten-Free",
          "Pescatarian"
        ]
      },
      {
        "name": "Pan-Seared Sea Scallops",
        "category": "Main Entrees/Specialties",
        "price": 46,
        "description": "Sweet corn risotto, chanterelle mushrooms, tarragon",
        "dietary": [
          "Gluten-Free",
          "Pescatarian"
        ]
      },
      {
        "name": "Lobster Roll",
        "category": "Tacos/Burgers/Sandwiches/Pizza/Pasta",
        "price": 38,
        "description": "Maine lobster, split-top bun, mayonnaise, celery, house potato chips",
        "dietary": [
          "Pescatarian"
        ]
      },
      {
        "name": "Perla's Burger",
        "category": "Tacos/Burgers/Sandwiches/Pizza/Pasta",
        "price": 22,
        "description": "Double patty, American cheese, special sauce, shredded lettuce, pickle, fries",
        "dietary": []
      },
      {
        "name": "Crispy Fish Sandwich",
        "category": "Tacos/Burgers/Sandwiches/Pizza/Pasta",
        "price": 21,
        "description": "Local catch, tartar sauce, coleslaw, brioche bun, fries",
        "dietary": [
          "Pescatarian"
        ]
      },
      {
        "name": "French Fries",
        "category": "Sides/Add-ons/Sauces",
        "price": 9,
        "description": "Hand-cut daily, sea salt, herbs",
        "dietary": [
          "Vegetarian",
          "Gluten-Free"
        ]
      },
      {
        "name": "Charred Broccolini",
        "category": "Sides/Add-ons/Sauces",
        "price": 11,
        "description": "Garlic, chili flakes, lemon",
        "dietary": [
          "Vegan",
          "Gluten-Free"
        ]
      },
      {
        "name": "Mac & Cheese",
        "category": "Sides/Add-ons/Sauces",
        "price": 12,
        "description": "Cavatappi pasta, aged cheddar sauce, breadcrumbs",
        "dietary": [
          "Vegetarian"
        ]
      },
      {
        "name": "Kids Grilled Cheese",
        "category": "Kids/Lunch Specials",
        "price": 10,
        "description": "Sourdough bread, American cheese, served with fries",
        "dietary": [
          "Vegetarian"
        ]
      },
      {
        "name": "Kids Cheeseburger",
        "category": "Kids/Lunch Specials",
        "price": 12,
        "description": "Single patty, American cheese, served with fries",
        "dietary": []
      },
      {
        "name": "Kids Fried Fish Strips",
        "category": "Kids/Lunch Specials",
        "price": 12,
        "description": "Fresh fish strips, tartar sauce, served with fries",
        "dietary": [
          "Pescatarian"
        ]
      },
      {
        "name": "Key Lime Pie",
        "category": "Desserts",
        "price": 12,
        "description": "Graham cracker crust, fresh whipped cream, lime zest",
        "dietary": [
          "Vegetarian"
        ]
      },
      {
        "name": "Chocolate Pot de Crème",
        "category": "Desserts",
        "price": 13,
        "description": "Dark chocolate custard, sea salt, chantilly cream",
        "dietary": [
          "Vegetarian",
          "Gluten-Free"
        ]
      },
      {
        "name": "Mexican Coke",
        "category": "Beverages",
        "price": 5,
        "description": "Made with real cane sugar",
        "dietary": [
          "Vegan",
          "Gluten-Free"
        ]
      },
      {
        "name": "Diet Coke",
        "category": "Beverages",
        "price": 4,
        "description": "Classic fountain diet cola",
        "dietary": [
          "Vegan",
          "Gluten-Free"
        ]
      },
      {
        "name": "Sprite",
        "category": "Beverages",
        "price": 4,
        "description": "Lemon-lime soda",
        "dietary": [
          "Vegan",
          "Gluten-Free"
        ]
      },
      {
        "name": "Iced Tea",
        "category": "Beverages",
        "price": 4.5,
        "description": "Freshly brewed house black iced tea",
        "dietary": [
          "Vegan",
          "Gluten-Free"
        ]
      },
      {
        "name": "Perla's Lemonade",
        "category": "Beverages",
        "price": 5,
        "description": "Freshly squeezed lemons and cane sugar",
        "dietary": [
          "Vegan",
          "Gluten-Free"
        ]
      },
      {
        "name": "Stumptown Coffee",
        "category": "Beverages",
        "price": 4,
        "description": "Drip coffee, regularly brewed",
        "dietary": [
          "Vegan",
          "Gluten-Free"
        ]
      },
      {
        "name": "Espresso",
        "category": "Beverages",
        "price": 4.5,
        "description": "Double shot espresso",
        "dietary": [
          "Vegan",
          "Gluten-Free"
        ]
      },
      {
        "name": "Cappuccino",
        "category": "Beverages",
        "price": 5.5,
        "description": "Espresso with steamed milk and foam",
        "dietary": [
          "Vegetarian",
          "Gluten-Free"
        ]
      },
      {
        "name": "San Pellegrino Sparkling Water",
        "category": "Beverages",
        "price": 8,
        "description": "Large bottle of Italian sparkling mineral water",
        "dietary": [
          "Vegan",
          "Gluten-Free"
        ]
      },
      {
        "name": "Acqua Panna Still Water",
        "category": "Beverages",
        "price": 8,
        "description": "Large bottle of Italian still natural mineral water",
        "dietary": [
          "Vegan",
          "Gluten-Free"
        ]
      },
      {
        "name": "Cucumber Mint Cooler (Mocktail)",
        "category": "Beverages",
        "price": 9,
        "description": "Fresh cucumber, mint, lime, club soda",
        "dietary": [
          "Vegan",
          "Gluten-Free"
        ]
      },
      {
        "name": "Grapefruit Ginger Fizz (Mocktail)",
        "category": "Beverages",
        "price": 9,
        "description": "Fresh grapefruit juice, house ginger syrup, sparkling water",
        "dietary": [
          "Vegan",
          "Gluten-Free"
        ]
      }
    ],
    "id": "perla-s-austin",
    "lastVerified": "2027-01-01T13:41:47.911Z"
  },
  {
    "name": "Guero's Taco Bar",
    "city": "Austin",
    "address": "1412 S Congress Ave, Austin, TX 78704",
    "cuisine": "Mexican",
    "state": "TX",
    "hours": "Mon-Sun: 8:00 AM - 10:00 PM",
    "items": [
      {
        "name": "Guacamole",
        "category": "Appetizers/Starters",
        "price": 9.25,
        "description": "Fresh avocados, tomatoes, onions, cilantro, and lime juice.",
        "dietary": [
          "Vegetarian",
          "Gluten-Free"
        ]
      },
      {
        "name": "Chile Con Queso",
        "category": "Appetizers/Starters",
        "price": 8.5,
        "description": "Melted American cheese blended with onions, tomatoes, and chiles.",
        "dietary": [
          "Vegetarian",
          "Gluten-Free"
        ]
      },
      {
        "name": "Botana Tray",
        "category": "Appetizers/Starters",
        "price": 14.75,
        "description": "A sampler of cheese quesadillas, taquitos, chicken fajita nachos, guacamole, and sour cream.",
        "dietary": []
      },
      {
        "name": "Nachos Tradicionales",
        "category": "Appetizers/Starters",
        "price": 10.5,
        "description": "Tortilla chips topped with refried beans, melted cheese, jalapeños, guacamole, and sour cream.",
        "dietary": [
          "Vegetarian"
        ]
      },
      {
        "name": "Ensalada de la Casa",
        "category": "Soups/Salads",
        "price": 8.75,
        "description": "Mixed greens, tomatoes, avocado, cheese, and tortilla strips with house vinaigrette.",
        "dietary": [
          "Vegetarian"
        ]
      },
      {
        "name": "Taco Salad",
        "category": "Soups/Salads",
        "price": 11.25,
        "description": "Crispy flour tortilla bowl filled with lettuce, refried beans, cheese, tomatoes, guacamole, sour cream, and choice of ground beef or shredded chicken.",
        "dietary": []
      },
      {
        "name": "Tortilla Soup",
        "category": "Soups/Salads",
        "price": 7.5,
        "description": "Traditional chicken broth with shredded chicken, avocado, cheese, and crispy tortilla strips.",
        "dietary": [
          "Gluten-Free"
        ]
      },
      {
        "name": "Carne Asada",
        "category": "Main Entrees/Specialties",
        "price": 19.5,
        "description": "Grilled skirt steak served with rice, refried beans, guacamole, and pico de gallo.",
        "dietary": [
          "Gluten-Free"
        ]
      },
      {
        "name": "Pollo en Mole",
        "category": "Main Entrees/Specialties",
        "price": 15.25,
        "description": "Chicken breast covered in rich, traditional mole sauce, served with Mexican rice and beans.",
        "dietary": []
      },
      {
        "name": "Pork Carnitas",
        "category": "Main Entrees/Specialties",
        "price": 16,
        "description": "Slow-roasted pork chunks served with guacamole, pico de gallo, jalapeños, rice, and beans.",
        "dietary": [
          "Gluten-Free"
        ]
      },
      {
        "name": "Cheese Enchiladas",
        "category": "Main Entrees/Specialties",
        "price": 12.5,
        "description": "Three corn tortillas rolled with cheddar cheese, topped with chili con carne and melted cheese, served with rice and beans.",
        "dietary": [
          "Vegetarian"
        ]
      },
      {
        "name": "Taco al Pastor",
        "category": "Tacos/Burgers/Sandwiches/Pizza/Pasta",
        "price": 4.25,
        "description": "Marinated pork with pineapple, cilantro, and onions on a corn tortilla.",
        "dietary": [
          "Gluten-Free"
        ]
      },
      {
        "name": "Puffy Taco Plate",
        "category": "Tacos/Burgers/Sandwiches/Pizza/Pasta",
        "price": 13.5,
        "description": "Two crispy puffy tortillas filled with seasoned ground beef, lettuce, tomatoes, and cheese, served with rice and beans.",
        "dietary": []
      },
      {
        "name": "Guero's Cheeseburger",
        "category": "Tacos/Burgers/Sandwiches/Pizza/Pasta",
        "price": 12,
        "description": "All-beef patty with American cheese, lettuce, tomato, onions, and pickles on a brioche bun, served with fries.",
        "dietary": []
      },
      {
        "name": "Fish Taco",
        "category": "Tacos/Burgers/Sandwiches/Pizza/Pasta",
        "price": 4.75,
        "description": "Grilled or fried fish with cabbage slaw, chipotle mayo, and pico de gallo on a flour tortilla.",
        "dietary": []
      },
      {
        "name": "Mexican Rice",
        "category": "Sides/Add-ons/Sauces",
        "price": 3.25,
        "description": "Traditional red Spanish rice.",
        "dietary": [
          "Vegetarian",
          "Gluten-Free"
        ]
      },
      {
        "name": "Refried Beans",
        "category": "Sides/Add-ons/Sauces",
        "price": 3.25,
        "description": "Pinto beans mashed and seasoned.",
        "dietary": [
          "Vegetarian",
          "Gluten-Free"
        ]
      },
      {
        "name": "Pico de Gallo",
        "category": "Sides/Add-ons/Sauces",
        "price": 2,
        "description": "Fresh diced tomatoes, onions, cilantro, and jalapeños.",
        "dietary": [
          "Vegetarian",
          "Gluten-Free"
        ]
      },
      {
        "name": "Sour Cream",
        "category": "Sides/Add-ons/Sauces",
        "price": 1.5,
        "description": "Cool and creamy sour cream.",
        "dietary": [
          "Vegetarian",
          "Gluten-Free"
        ]
      },
      {
        "name": "Kid's Cheese Quesadilla",
        "category": "Kids/Lunch Specials",
        "price": 6.5,
        "description": "Flour tortilla with melted cheese, served with rice or beans.",
        "dietary": [
          "Vegetarian"
        ]
      },
      {
        "name": "Kid's Taco Plate",
        "category": "Kids/Lunch Specials",
        "price": 6.75,
        "description": "One taco with ground beef or chicken, lettuce, and cheese, served with rice and beans.",
        "dietary": []
      },
      {
        "name": "Lunch Fajita Special",
        "category": "Kids/Lunch Specials",
        "price": 11.5,
        "description": "Smaller portion of chicken or beef fajitas with rice, beans, and tortillas.",
        "dietary": []
      },
      {
        "name": "Flan",
        "category": "Desserts",
        "price": 6.5,
        "description": "Traditional Mexican vanilla custard with caramel sauce.",
        "dietary": [
          "Vegetarian",
          "Gluten-Free"
        ]
      },
      {
        "name": "Sopapillas",
        "category": "Desserts",
        "price": 5.75,
        "description": "Puff pastry dusted with cinnamon sugar, served with honey.",
        "dietary": [
          "Vegetarian"
        ]
      },
      {
        "name": "Mexican Coke",
        "category": "Beverages",
        "price": 3.75,
        "description": "Made with real cane sugar in a glass bottle.",
        "dietary": [
          "Vegetarian",
          "Gluten-Free"
        ]
      },
      {
        "name": "Jarritos",
        "category": "Beverages",
        "price": 3.5,
        "description": "Mexican soda, assorted fruit flavors.",
        "dietary": [
          "Vegetarian",
          "Gluten-Free"
        ]
      },
      {
        "name": "Horchata",
        "category": "Beverages",
        "price": 3.5,
        "description": "Traditional sweet rice milk flavored with cinnamon.",
        "dietary": [
          "Vegetarian"
        ]
      },
      {
        "name": "Jamaica",
        "category": "Beverages",
        "price": 3.5,
        "description": "Sweet iced hibiscus tea.",
        "dietary": [
          "Vegetarian",
          "Gluten-Free"
        ]
      },
      {
        "name": "Iced Tea",
        "category": "Beverages",
        "price": 3,
        "description": "Freshly brewed iced tea, sweet or unsweet.",
        "dietary": [
          "Vegetarian",
          "Gluten-Free"
        ]
      },
      {
        "name": "Mexican Coffee",
        "category": "Beverages",
        "price": 3.5,
        "description": "Spiced coffee with cinnamon and piloncillo.",
        "dietary": [
          "Vegetarian",
          "Gluten-Free"
        ]
      },
      {
        "name": "Agua de Limón",
        "category": "Beverages",
        "price": 3.5,
        "description": "Freshly squeezed limeade.",
        "dietary": [
          "Vegetarian",
          "Gluten-Free"
        ]
      },
      {
        "name": "Virgin Margarita",
        "category": "Beverages",
        "price": 5.5,
        "description": "Non-alcoholic lime margarita mocktail.",
        "dietary": [
          "Vegetarian",
          "Gluten-Free"
        ]
      }
    ],
    "id": "guero-s-taco-bar-austin",
    "lastVerified": "2027-01-01T13:41:57.523Z"
  },
  {
    "name": "Matt's Famous El Rancho",
    "city": "Austin",
    "address": "2613 S Lamar Blvd, Austin, TX 78704",
    "cuisine": "Tex-Mex",
    "state": "TX",
    "hours": "Sun-Thu 11:00 AM - 9:30 PM, Fri-Sat 11:00 AM - 10:00 PM",
    "items": [
      {
        "name": "Bob Armstrong Dip",
        "category": "Appetizers/Starters",
        "price": 12.95,
        "description": "Con queso with taco meat and guacamole, served with warm tortilla chips.",
        "dietary": [
          "Gluten-Free"
        ]
      },
      {
        "name": "Guacamole",
        "category": "Appetizers/Starters",
        "price": 10.95,
        "description": "Fresh avocados, tomatoes, onions, and spices.",
        "dietary": [
          "Vegetarian",
          "Gluten-Free",
          "Vegan"
        ]
      },
      {
        "name": "Chile Con Queso",
        "category": "Appetizers/Starters",
        "price": 9.95,
        "description": "Melted blended cheeses with tomatoes, onions, and peppers.",
        "dietary": [
          "Vegetarian",
          "Gluten-Free"
        ]
      },
      {
        "name": "Compuesto Dip",
        "category": "Appetizers/Starters",
        "price": 11.95,
        "description": "Queso topped with guacamole and sour cream.",
        "dietary": [
          "Vegetarian",
          "Gluten-Free"
        ]
      },
      {
        "name": "Nachos al Carbon",
        "category": "Appetizers/Starters",
        "price": 14.95,
        "description": "Tortilla chips topped with beans, melted cheese, and grilled fajita beef or chicken, served with guacamole and jalapeños.",
        "dietary": [
          "Gluten-Free"
        ]
      },
      {
        "name": "Stuffed Jalapeños",
        "category": "Appetizers/Starters",
        "price": 11.95,
        "description": "Battered jalapeños stuffed with cheese, deep-fried to perfection.",
        "dietary": [
          "Vegetarian"
        ]
      },
      {
        "name": "Tortilla Soup",
        "category": "Soups/Salads",
        "price": 8.95,
        "description": "Traditional chicken broth with shredded chicken, avocado, cheese, and crispy tortilla strips.",
        "dietary": [
          "Gluten-Free"
        ]
      },
      {
        "name": "Caldo de Res",
        "category": "Soups/Salads",
        "price": 12.95,
        "description": "Traditional beef and vegetable soup served with rice and warm tortillas.",
        "dietary": []
      },
      {
        "name": "Taco Salad",
        "category": "Soups/Salads",
        "price": 13.95,
        "description": "Large crisp tortilla bowl filled with mixed greens, beans, cheese, tomatoes, guacamole, sour cream, and choice of ground beef or shredded chicken.",
        "dietary": []
      },
      {
        "name": "Fajita Salad",
        "category": "Soups/Salads",
        "price": 15.95,
        "description": "Mixed greens topped with grilled fajita beef or chicken, tomatoes, cheese, avocado, and bell peppers.",
        "dietary": [
          "Gluten-Free"
        ]
      },
      {
        "name": "Matt's Famous El Rancho Special",
        "category": "Main Entrees/Specialties",
        "price": 17.95,
        "description": "Two cheese enchiladas, one crispy beef taco, guacamole, rice, and beans.",
        "dietary": []
      },
      {
        "name": "Pechuga de Pollo",
        "category": "Main Entrees/Specialties",
        "price": 18.95,
        "description": "Grilled chicken breast topped with con queso, served with rice, beans, and guacamole.",
        "dietary": [
          "Gluten-Free"
        ]
      },
      {
        "name": "Carne Asada",
        "category": "Main Entrees/Specialties",
        "price": 22.95,
        "description": "Marinated grilled skirt steak served with rice, beans, guacamole, and warm tortillas.",
        "dietary": []
      },
      {
        "name": "Fajitas al Carbon (Beef)",
        "category": "Main Entrees/Specialties",
        "price": 23.95,
        "description": "Sizzling skillet of grilled beef fajitas with onions and bell peppers, served with rice, beans, guacamole, pico de gallo, and tortillas.",
        "dietary": []
      },
      {
        "name": "Fajitas al Carbon (Chicken)",
        "category": "Main Entrees/Specialties",
        "price": 21.95,
        "description": "Sizzling skillet of grilled chicken fajitas with onions and bell peppers, served with rice, beans, guacamole, pico de gallo, and tortillas.",
        "dietary": []
      },
      {
        "name": "Fajitas al Carbon (Combo)",
        "category": "Main Entrees/Specialties",
        "price": 24.95,
        "description": "Sizzling skillet of grilled beef and chicken fajitas with onions and bell peppers, served with rice, beans, guacamole, pico de gallo, and tortillas.",
        "dietary": []
      },
      {
        "name": "Chile Relleno",
        "category": "Main Entrees/Specialties",
        "price": 15.95,
        "description": "Poblano pepper stuffed with cheese or beef, battered, fried, and topped with ranchero sauce.",
        "dietary": []
      },
      {
        "name": "Tacos al Carbon",
        "category": "Tacos/Burgers/Sandwiches/Pizza/Pasta",
        "price": 16.95,
        "description": "Two flour tortillas filled with grilled fajita beef or chicken, served with rice, beans, and pico de gallo.",
        "dietary": []
      },
      {
        "name": "Crispy Tacos",
        "category": "Tacos/Burgers/Sandwiches/Pizza/Pasta",
        "price": 13.95,
        "description": "Three crispy corn tortillas filled with ground beef or shredded chicken, lettuce, tomatoes, and cheese.",
        "dietary": [
          "Gluten-Free"
        ]
      },
      {
        "name": "Soft Tacos",
        "category": "Tacos/Burgers/Sandwiches/Pizza/Pasta",
        "price": 13.95,
        "description": "Three soft flour or corn tortillas filled with seasoned beef or chicken, lettuce, tomatoes, and cheese.",
        "dietary": []
      },
      {
        "name": "El Rancho Burger",
        "category": "Tacos/Burgers/Sandwiches/Pizza/Pasta",
        "price": 14.95,
        "description": "Grilled beef patty with melted cheese, bacon, avocado, lettuce, tomato, and onion on a toasted bun, served with fries.",
        "dietary": []
      },
      {
        "name": "Mexican Rice",
        "category": "Sides/Add-ons/Sauces",
        "price": 3.95,
        "description": "Traditional seasoned red Mexican rice.",
        "dietary": [
          "Vegetarian",
          "Gluten-Free",
          "Vegan"
        ]
      },
      {
        "name": "Refried Beans",
        "category": "Sides/Add-ons/Sauces",
        "price": 3.95,
        "description": "Traditional refried pinto beans topped with cheese.",
        "dietary": [
          "Vegetarian",
          "Gluten-Free"
        ]
      },
      {
        "name": "Pico de Gallo",
        "category": "Sides/Add-ons/Sauces",
        "price": 2.5,
        "description": "Diced tomatoes, onions, cilantro, and jalapeños.",
        "dietary": [
          "Vegetarian",
          "Gluten-Free",
          "Vegan"
        ]
      },
      {
        "name": "Sour Cream",
        "category": "Sides/Add-ons/Sauces",
        "price": 2,
        "description": "Fresh sour cream portion.",
        "dietary": [
          "Vegetarian",
          "Gluten-Free"
        ]
      },
      {
        "name": "Jalapeños",
        "category": "Sides/Add-ons/Sauces",
        "price": 1.5,
        "description": "Fresh or pickled jalapeños.",
        "dietary": [
          "Vegetarian",
          "Gluten-Free",
          "Vegan"
        ]
      },
      {
        "name": "Kid's Cheese Enchilada",
        "category": "Kids/Lunch Specials",
        "price": 7.95,
        "description": "One cheese enchilada served with rice and beans.",
        "dietary": [
          "Vegetarian",
          "Gluten-Free"
        ]
      },
      {
        "name": "Kid's Taco Plate",
        "category": "Kids/Lunch Specials",
        "price": 7.95,
        "description": "One crispy or soft taco with beef or chicken, served with rice and beans.",
        "dietary": []
      },
      {
        "name": "Kid's Chicken Tenders",
        "category": "Kids/Lunch Specials",
        "price": 8.95,
        "description": "Crispy chicken tenders served with french fries.",
        "dietary": []
      },
      {
        "name": "Lunch Fajitas",
        "category": "Kids/Lunch Specials",
        "price": 13.95,
        "description": "Smaller portion of beef or chicken fajitas served with rice, beans, and tortillas.",
        "dietary": []
      },
      {
        "name": "Flan",
        "category": "Desserts",
        "price": 6.95,
        "description": "Traditional Mexican vanilla custard with caramel sauce.",
        "dietary": [
          "Vegetarian",
          "Gluten-Free"
        ]
      },
      {
        "name": "Sopapillas",
        "category": "Desserts",
        "price": 6.5,
        "description": "Puff pastries dusted with cinnamon sugar, served with honey.",
        "dietary": [
          "Vegetarian"
        ]
      },
      {
        "name": "Tres Leches Cake",
        "category": "Desserts",
        "price": 7.95,
        "description": "Sponge cake soaked in three sweet milks, topped with whipped cream.",
        "dietary": [
          "Vegetarian"
        ]
      },
      {
        "name": "Mexican Coke",
        "category": "Beverages",
        "price": 4,
        "description": "Made with real cane sugar in a glass bottle.",
        "dietary": [
          "Vegan",
          "Gluten-Free"
        ]
      },
      {
        "name": "Diet Coke",
        "category": "Beverages",
        "price": 3.5,
        "description": "Classic fountain diet cola.",
        "dietary": [
          "Vegan",
          "Gluten-Free"
        ]
      },
      {
        "name": "Sprite",
        "category": "Beverages",
        "price": 3.5,
        "description": "Lemon-lime fountain soda.",
        "dietary": [
          "Vegan",
          "Gluten-Free"
        ]
      },
      {
        "name": "Dr Pepper",
        "category": "Beverages",
        "price": 3.5,
        "description": "Classic Texas favorite fountain drink.",
        "dietary": [
          "Vegan",
          "Gluten-Free"
        ]
      },
      {
        "name": "Iced Tea",
        "category": "Beverages",
        "price": 3.5,
        "description": "Freshly brewed iced tea (sweet or unsweet).",
        "dietary": [
          "Vegan",
          "Gluten-Free"
        ]
      },
      {
        "name": "Coffee",
        "category": "Beverages",
        "price": 3,
        "description": "Freshly brewed regular or decaf coffee.",
        "dietary": [
          "Vegan",
          "Gluten-Free"
        ]
      },
      {
        "name": "Orange Juice",
        "category": "Beverages",
        "price": 4.5,
        "description": "Fresh squeezed orange juice.",
        "dietary": [
          "Vegan",
          "Gluten-Free"
        ]
      },
      {
        "name": "Lemonade",
        "category": "Beverages",
        "price": 3.75,
        "description": "Freshly squeezed homemade lemonade.",
        "dietary": [
          "Vegan",
          "Gluten-Free"
        ]
      },
      {
        "name": "Horchata",
        "category": "Beverages",
        "price": 4.25,
        "description": "Traditional sweet rice milk drink with a hint of cinnamon.",
        "dietary": [
          "Vegetarian",
          "Gluten-Free"
        ]
      },
      {
        "name": "Shirley Temple",
        "category": "Beverages",
        "price": 4,
        "description": "Ginger ale with a splash of grenadine and a maraschino cherry.",
        "dietary": [
          "Vegan",
          "Gluten-Free"
        ]
      }
    ],
    "id": "matt-s-famous-el-rancho-austin",
    "lastVerified": "2027-01-01T13:42:08.107Z"
  },
  {
    "name": "Home Slice Pizza",
    "city": "Austin",
    "address": "1415 S Congress Ave, Austin, TX 78704",
    "cuisine": "New York Style Pizza",
    "state": "TX",
    "hours": "Sun-Thu 11:00 AM - 11:00 PM, Fri-Sat 11:00 AM - 12:00 AM",
    "items": [
      {
        "name": "Garlic Knots",
        "category": "Appetizers/Starters",
        "price": 4.5,
        "description": "Fresh dough tied into knots, baked, and brushed with garlic butter and herbs. Served with marinara.",
        "dietary": [
          "Vegetarian"
        ]
      },
      {
        "name": "House Salad",
        "category": "Soups/Salads",
        "price": 7.5,
        "description": "Mixed greens, tomatoes, cucumbers, red onions, pepperoncini, and black olives with house vinaigrette.",
        "dietary": [
          "Vegan",
          "Gluten-Free"
        ]
      },
      {
        "name": "Antipasto Salad",
        "category": "Soups/Salads",
        "price": 11.5,
        "description": "Mixed greens, Italian meats, cheeses, artichoke hearts, roasted red peppers, tomatoes, and pepperoncini.",
        "dietary": [
          "Gluten-Free"
        ]
      },
      {
        "name": "Greek Salad",
        "category": "Soups/Salads",
        "price": 9.5,
        "description": "Romaine lettuce, kalamata olives, feta cheese, cucumbers, tomatoes, and red onions with Greek dressing.",
        "dietary": [
          "Vegetarian",
          "Gluten-Free"
        ]
      },
      {
        "name": "Cheese Pizza (Slice)",
        "category": "Main Entrees/Specialties",
        "price": 4.25,
        "description": "Classic New York style cheese pizza by the slice.",
        "dietary": [
          "Vegetarian"
        ]
      },
      {
        "name": "Pepperoni Pizza (Slice)",
        "category": "Main Entrees/Specialties",
        "price": 4.75,
        "description": "Classic New York style pepperoni pizza by the slice.",
        "dietary": []
      },
      {
        "name": "Special Slice of the Day",
        "category": "Main Entrees/Specialties",
        "price": 5.25,
        "description": "Ask about our daily rotating specialty slice.",
        "dietary": []
      },
      {
        "name": "Large Cheese Pizza (18\")",
        "category": "Main Entrees/Specialties",
        "price": 23,
        "description": "Classic 18\" New York style whole pie with mozzarella and tomato sauce.",
        "dietary": [
          "Vegetarian"
        ]
      },
      {
        "name": "Large Margherita Pizza (18\")",
        "category": "Main Entrees/Specialties",
        "price": 28,
        "description": "Fresh mozzarella, basil, olive oil, and tomato sauce.",
        "dietary": [
          "Vegetarian"
        ]
      },
      {
        "name": "The House Special Pizza (18\")",
        "category": "Main Entrees/Specialties",
        "price": 34,
        "description": "Pepperoni, sausage, mushrooms, red onions, green peppers, black olives, extra cheese.",
        "dietary": []
      },
      {
        "name": "Meat Supreme Pizza (18\")",
        "category": "Main Entrees/Specialties",
        "price": 34,
        "description": "Pepperoni, sausage, meatballs, ham, bacon.",
        "dietary": []
      },
      {
        "name": "Eggplant Sub",
        "category": "Tacos/Burgers/Sandwiches/Pizza/Pasta",
        "price": 11.5,
        "description": "Breaded eggplant, marinara sauce, and melted mozzarella on a fresh Italian sub roll.",
        "dietary": [
          "Vegetarian"
        ]
      },
      {
        "name": "Meatball Sub",
        "category": "Tacos/Burgers/Sandwiches/Pizza/Pasta",
        "price": 12,
        "description": "Homemade meatballs, marinara sauce, and melted mozzarella on a fresh Italian sub roll.",
        "dietary": []
      },
      {
        "name": "Italian Sub",
        "category": "Tacos/Burgers/Sandwiches/Pizza/Pasta",
        "price": 12,
        "description": "Ham, salami, pepperoni, provolone, lettuce, tomatoes, onions, and house vinaigrette.",
        "dietary": []
      },
      {
        "name": "Side of Marinara",
        "category": "Sides/Add-ons/Sauces",
        "price": 1,
        "description": "House-made tomato marinara sauce.",
        "dietary": [
          "Vegan",
          "Gluten-Free"
        ]
      },
      {
        "name": "Side of Ranch",
        "category": "Sides/Add-ons/Sauces",
        "price": 1,
        "description": "House-made buttermilk ranch dressing.",
        "dietary": [
          "Vegetarian",
          "Gluten-Free"
        ]
      },
      {
        "name": "Extra Topping (Slice)",
        "category": "Sides/Add-ons/Sauces",
        "price": 0.75,
        "description": "Add an extra topping to your slice.",
        "dietary": []
      },
      {
        "name": "Cannoli",
        "category": "Desserts",
        "price": 5.5,
        "description": "Crispy pastry shell filled with sweet ricotta cream and chocolate chips.",
        "dietary": [
          "Vegetarian"
        ]
      },
      {
        "name": "Tiramisu",
        "category": "Desserts",
        "price": 6.5,
        "description": "Ladyfingers dipped in espresso, layered with a whipped mixture of eggs, sugar, and mascarpone cheese, flavored with cocoa.",
        "dietary": [
          "Vegetarian"
        ]
      },
      {
        "name": "Zeppoles",
        "category": "Desserts",
        "price": 6,
        "description": "Italian fried dough puffs dusted with powdered sugar.",
        "dietary": [
          "Vegetarian"
        ]
      },
      {
        "name": "Fountain Soda",
        "category": "Beverages",
        "price": 3,
        "description": "Choice of Coke, Diet Coke, Sprite, Dr Pepper, Root Beer.",
        "dietary": [
          "Vegan",
          "Gluten-Free"
        ]
      },
      {
        "name": "Iced Tea",
        "category": "Beverages",
        "price": 3,
        "description": "Freshly brewed sweet or unsweetened iced tea.",
        "dietary": [
          "Vegan",
          "Gluten-Free"
        ]
      },
      {
        "name": "San Pellegrino",
        "category": "Beverages",
        "price": 3.5,
        "description": "Sparkling Italian mineral water.",
        "dietary": [
          "Vegan",
          "Gluten-Free"
        ]
      },
      {
        "name": "Bottled Water",
        "category": "Beverages",
        "price": 2.5,
        "description": "Purified bottled water.",
        "dietary": [
          "Vegan",
          "Gluten-Free"
        ]
      }
    ],
    "id": "home-slice-pizza-austin",
    "lastVerified": "2027-01-01T13:42:16.654Z"
  },
  {
    "name": "Jo's Coffee",
    "city": "Austin",
    "address": "1300 S Congress Ave",
    "cuisine": "Coffee Shop / Cafe / Tex-Mex",
    "state": "TX",
    "hours": "Mon-Sun 7:00 AM - 8:00 PM",
    "items": [
      {
        "name": "Turbo",
        "category": "Coffee & Espresso",
        "price": 5.5,
        "description": "Jo's signature cold brew with chocolate, hazelnut, and cream.",
        "dietary": [
          "vegetarian"
        ]
      },
      {
        "name": "Iced Turbo",
        "category": "Coffee & Espresso",
        "price": 5.5,
        "description": "Jo's signature iced cold brew with chocolate, hazelnut, and cream.",
        "dietary": [
          "vegetarian"
        ]
      },
      {
        "name": "Belgian Bomber",
        "category": "Coffee & Espresso",
        "price": 5.5,
        "description": "Cold brew with sweet condensed milk.",
        "dietary": [
          "vegetarian"
        ]
      },
      {
        "name": "Drip Coffee",
        "category": "Coffee & Espresso",
        "price": 3.25,
        "description": "Freshly brewed house roast.",
        "dietary": [
          "vegan",
          "vegetarian"
        ]
      },
      {
        "name": "Cold Brew",
        "category": "Coffee & Espresso",
        "price": 4.5,
        "description": "Slow-steeped cold brew coffee.",
        "dietary": [
          "vegan",
          "vegetarian"
        ]
      },
      {
        "name": "Latte",
        "category": "Coffee & Espresso",
        "price": 4.75,
        "description": "Espresso with steamed milk.",
        "dietary": [
          "vegetarian"
        ]
      },
      {
        "name": "Cappuccino",
        "category": "Coffee & Espresso",
        "price": 4.5,
        "description": "Espresso with equal parts steamed milk and foam.",
        "dietary": [
          "vegetarian"
        ]
      },
      {
        "name": "Mocha",
        "category": "Coffee & Espresso",
        "price": 5.25,
        "description": "Espresso, chocolate, and steamed milk.",
        "dietary": [
          "vegetarian"
        ]
      },
      {
        "name": "Americano",
        "category": "Coffee & Espresso",
        "price": 3.75,
        "description": "Espresso with hot water.",
        "dietary": [
          "vegan",
          "vegetarian"
        ]
      },
      {
        "name": "Espresso",
        "category": "Coffee & Espresso",
        "price": 3,
        "description": "Double shot of espresso.",
        "dietary": [
          "vegan",
          "vegetarian"
        ]
      },
      {
        "name": "Chai Latte",
        "category": "Tea & Other Drinks",
        "price": 4.75,
        "description": "Spiced black tea with steamed milk.",
        "dietary": [
          "vegetarian"
        ]
      },
      {
        "name": "Matcha Latte",
        "category": "Tea & Other Drinks",
        "price": 5.25,
        "description": "Ceremonial grade matcha with steamed milk.",
        "dietary": [
          "vegetarian"
        ]
      },
      {
        "name": "Hot Chocolate",
        "category": "Tea & Other Drinks",
        "price": 4.25,
        "description": "Rich chocolate with steamed milk.",
        "dietary": [
          "vegetarian"
        ]
      },
      {
        "name": "Hot Tea",
        "category": "Tea & Other Drinks",
        "price": 3.5,
        "description": "Selection of assorted hot teas.",
        "dietary": [
          "vegan",
          "vegetarian"
        ]
      },
      {
        "name": "Iced Tea",
        "category": "Tea & Other Drinks",
        "price": 3.5,
        "description": "Freshly brewed sweet or unsweet iced tea.",
        "dietary": [
          "vegan",
          "vegetarian"
        ]
      },
      {
        "name": "Fresh OJ",
        "category": "Juices & Smoothies",
        "price": 5,
        "description": "Freshly squeezed orange juice.",
        "dietary": [
          "vegan",
          "vegetarian"
        ]
      },
      {
        "name": "Green Smoothie",
        "category": "Juices & Smoothies",
        "price": 7.5,
        "description": "Spinach, kale, banana, mango, and apple juice.",
        "dietary": [
          "vegan",
          "vegetarian"
        ]
      },
      {
        "name": "Berry Smoothie",
        "category": "Juices & Smoothies",
        "price": 7.5,
        "description": "Mixed berries, banana, yogurt, and honey.",
        "dietary": [
          "vegetarian"
        ]
      },
      {
        "name": "The South Congress Taco",
        "category": "Breakfast Tacos",
        "price": 4.5,
        "description": "Eggs, bacon, potato, and cheese in a flour tortilla.",
        "dietary": []
      },
      {
        "name": "The Working Class Hero",
        "category": "Breakfast Tacos",
        "price": 4.25,
        "description": "Eggs, chorizo, refried beans, and cheese.",
        "dietary": []
      },
      {
        "name": "The Standard",
        "category": "Breakfast Tacos",
        "price": 3.75,
        "description": "Eggs, bacon, and cheese.",
        "dietary": []
      },
      {
        "name": "The Veggie Taco",
        "category": "Breakfast Tacos",
        "price": 4,
        "description": "Eggs, black beans, avocado, pico de gallo, and cheese.",
        "dietary": [
          "vegetarian"
        ]
      },
      {
        "name": "Potato, Egg & Cheese Taco",
        "category": "Breakfast Tacos",
        "price": 3.75,
        "description": "Potatoes, scrambled eggs, and cheddar cheese.",
        "dietary": [
          "vegetarian"
        ]
      },
      {
        "name": "Jo's Classic Burger",
        "category": "Lunch & Mains",
        "price": 13.5,
        "description": "All-beef patty, cheddar, lettuce, tomato, onion, pickles, and special sauce on a brioche bun.",
        "dietary": []
      },
      {
        "name": "Avocado Toast",
        "category": "Lunch & Mains",
        "price": 9.5,
        "description": "Smashed avocado, cherry tomatoes, radish, microgreens, and a drizzle of olive oil on artisan sourdough.",
        "dietary": [
          "vegan",
          "vegetarian"
        ]
      },
      {
        "name": "Breakfast Biscuit",
        "category": "Lunch & Mains",
        "price": 7.5,
        "description": "Flaky house-made biscuit with egg, cheddar, and choice of bacon or sausage.",
        "dietary": []
      },
      {
        "name": "BLT",
        "category": "Lunch & Mains",
        "price": 10.5,
        "description": "Crisp bacon, vine-ripened tomatoes, lettuce, and mayo on toasted sourdough.",
        "dietary": []
      },
      {
        "name": "Breakfast Torta",
        "category": "Lunch & Mains",
        "price": 11,
        "description": "Chorizo, scrambled eggs, avocado, refried beans, and queso fresco on a bolillo roll.",
        "dietary": []
      },
      {
        "name": "Side of Bacon",
        "category": "Sides",
        "price": 4,
        "description": "Crispy thick-cut bacon.",
        "dietary": []
      },
      {
        "name": "Side of Potatoes",
        "category": "Sides",
        "price": 3.5,
        "description": "Crispy breakfast potatoes.",
        "dietary": [
          "vegan",
          "vegetarian"
        ]
      },
      {
        "name": "Fresh Fruit Cup",
        "category": "Sides",
        "price": 4.5,
        "description": "Selection of seasonal fresh fruit.",
        "dietary": [
          "vegan",
          "vegetarian"
        ]
      },
      {
        "name": "Breakfast Taco (Kids)",
        "category": "Kids Menu",
        "price": 3,
        "description": "Egg and cheese taco in a flour tortilla.",
        "dietary": [
          "vegetarian"
        ]
      },
      {
        "name": "Grilled Cheese",
        "category": "Kids Menu",
        "price": 6.5,
        "description": "Cheddar cheese melted on toasted white bread.",
        "dietary": [
          "vegetarian"
        ]
      },
      {
        "name": "Chocolate Chip Cookie",
        "category": "Bakery & Desserts",
        "price": 3.5,
        "description": "House-baked large chocolate chip cookie.",
        "dietary": [
          "vegetarian"
        ]
      },
      {
        "name": "Blueberry Muffin",
        "category": "Bakery & Desserts",
        "price": 4,
        "description": "Freshly baked blueberry muffin with streusel topping.",
        "dietary": [
          "vegetarian"
        ]
      },
      {
        "name": "Vegan Banana Bread",
        "category": "Bakery & Desserts",
        "price": 4.25,
        "description": "Moist, house-baked vegan banana bread slice.",
        "dietary": [
          "vegan",
          "vegetarian"
        ]
      },
      {
        "name": "Cinnamon Roll",
        "category": "Bakery & Desserts",
        "price": 4.5,
        "description": "Large cinnamon roll with cream cheese frosting.",
        "dietary": [
          "vegetarian"
        ]
      }
    ],
    "id": "jo-s-coffee-austin",
    "lastVerified": "2027-01-01T13:51:09.080Z"
  },
  {
    "name": "Hopdoddy Burger Bar",
    "city": "Austin",
    "address": "1400 S Congress Ave, Austin, TX 78704",
    "cuisine": "Burgers & American",
    "state": "TX",
    "hours": "Sun-Thu: 11:00 AM - 10:00 PM, Fri-Sat: 11:00 AM - 11:00 PM",
    "items": [
      {
        "name": "The Classic Burger",
        "category": "Burgers",
        "description": "Certified Angus Beef, white cheddar, red leaf lettuce, tomato, onion, secret sauce, house bun.",
        "price": 10.5,
        "dietary": []
      },
      {
        "name": "Director's Cut",
        "category": "Burgers",
        "description": "Two beef patties, white cheddar, truffle aioli, arugula, caramelized onions, beefsteak tomato, house bun.",
        "price": 13.95,
        "dietary": []
      },
      {
        "name": "Magic Shroom",
        "category": "Burgers",
        "description": "Certified Angus Beef, goat cheese, field mushrooms, mayo, truffled herb aioli, house bun.",
        "price": 12.5,
        "dietary": []
      },
      {
        "name": "Good Night/Good Cause",
        "category": "Burgers",
        "description": "Certified Angus Beef, cheddar, caramelized onions, jalapeños, hickory barbecue sauce, Sassy Sauce, house bun.",
        "price": 12.75,
        "dietary": []
      },
      {
        "name": "Terlingua",
        "category": "Burgers",
        "description": "Certified Angus Beef, Applewood smoked bacon, cheddar, house chili, Fritos, red onion, mustard, mayo, house bun.",
        "price": 13.25,
        "dietary": []
      },
      {
        "name": "Primetime",
        "category": "Burgers",
        "description": "Bison, brie, arugula, caramelized onions, beefsteak tomato, truffle aioli, beef bacon jam, house bun.",
        "price": 15.5,
        "dietary": []
      },
      {
        "name": "El Diablo",
        "category": "Burgers",
        "description": "Certified Angus Beef, pepper jack cheese, habanero and jalapeño salsa, caramelized onions, chipotle mayo, red leaf lettuce, tomato, house bun.",
        "price": 12.5,
        "dietary": []
      },
      {
        "name": "Aries",
        "category": "Burgers",
        "description": "Lamb patty, goat cheese, arugula, pickled red onions, romesco, house bun.",
        "price": 14,
        "dietary": []
      },
      {
        "name": "Thunderbird",
        "category": "Burgers",
        "description": "Ground turkey, apple-smoked bacon, pepper jack cheese, avocado, pico de gallo, chipotle mayo, green leaf lettuce, house bun.",
        "price": 12.25,
        "dietary": []
      },
      {
        "name": "La Bodega",
        "category": "Burgers",
        "description": "Bison patty, pepper jack, avocado, black bean corn salsa, tortilla strips, chipotle mayo, cilantro, house bun.",
        "price": 14.5,
        "dietary": []
      },
      {
        "name": "The Impossible Burger",
        "category": "Burgers",
        "description": "Plant-based patty, cheddar cheese, lettuce, tomato, onion, secret sauce, house bun.",
        "price": 14.25,
        "dietary": [
          "Vegetarian"
        ]
      },
      {
        "name": "Dolly Llama",
        "category": "Burgers",
        "description": "Black bean and corn patty, goat cheese, roasted poblano pepper, avocado, arugula, chipotle mayo, house bun.",
        "price": 11.5,
        "dietary": [
          "Vegetarian"
        ]
      },
      {
        "name": "The Nashville Hot Chicken",
        "category": "Chicken & Fish Sandwiches",
        "description": "Crispy chicken breast, Nashville hot oil, slaw, pickled green tomatoes, white onion, ranch.",
        "price": 12.95,
        "dietary": []
      },
      {
        "name": "The Hippie Chick",
        "category": "Chicken & Fish Sandwiches",
        "description": "Grilled chicken breast, avocado, goat cheese, sprouts, cucumber, green goddess dressing, house bun.",
        "price": 12.5,
        "dietary": []
      },
      {
        "name": "Buffalo Chicken Sandwich",
        "category": "Chicken & Fish Sandwiches",
        "description": "Crispy chicken breast, buffalo sauce, blue cheese crumbles, lettuce, tomato, ranch.",
        "price": 12.75,
        "dietary": []
      },
      {
        "name": "The Cod Father",
        "category": "Chicken & Fish Sandwiches",
        "description": "Beer-battered cod, tartar sauce, American cheese, lettuce, tomato, house bun.",
        "price": 13.5,
        "dietary": []
      },
      {
        "name": "House Fries",
        "category": "Sides",
        "description": "Hand-cut Kennebec potatoes, seasoned with sea salt.",
        "price": 4.5,
        "dietary": [
          "Vegetarian",
          "Vegan"
        ]
      },
      {
        "name": "Sweet Potato Fries",
        "category": "Sides",
        "description": "Crispy sweet potato fries served with chipotle honey mustard.",
        "price": 5.5,
        "dietary": [
          "Vegetarian"
        ]
      },
      {
        "name": "Truffle Fries",
        "category": "Sides",
        "description": "Hand-cut fries tossed in truffle oil, parmesan cheese, and parsley.",
        "price": 6.75,
        "dietary": [
          "Vegetarian"
        ]
      },
      {
        "name": "Green Chili Queso Fries",
        "category": "Sides",
        "description": "House fries topped with green chili queso, chorizo, and cilantro.",
        "price": 8.5,
        "dietary": []
      },
      {
        "name": "Brussels Sprouts",
        "category": "Sides",
        "description": "Charred Brussels sprouts with parmesan and balsamic glaze.",
        "price": 6.5,
        "dietary": [
          "Vegetarian"
        ]
      },
      {
        "name": "Side Salad",
        "category": "Sides",
        "description": "Mixed greens, tomatoes, cucumbers, carrots, choice of dressing.",
        "price": 5,
        "dietary": [
          "Vegetarian"
        ]
      },
      {
        "name": "Southern Salad",
        "category": "Salads",
        "description": "Fried chicken, mixed greens, avocado, tomatoes, bacon, hard-boiled egg, cheddar, honey mustard dressing.",
        "price": 13.5,
        "dietary": []
      },
      {
        "name": "The Cobb Salad",
        "category": "Salads",
        "description": "Grilled chicken, romaine, bacon, avocado, blue cheese, tomatoes, hard-boiled egg, buttermilk ranch.",
        "price": 13.25,
        "dietary": []
      },
      {
        "name": "Green Goddess Salad",
        "category": "Salads",
        "description": "Mixed greens, cucumbers, sprouts, avocado, sunflower seeds, green goddess dressing.",
        "price": 11,
        "dietary": [
          "Vegetarian"
        ]
      },
      {
        "name": "Nutella & Chocolate Shake",
        "category": "Shakes & Desserts",
        "description": "Nutella, chocolate ice cream, whipped cream.",
        "price": 7.5,
        "dietary": [
          "Vegetarian"
        ]
      },
      {
        "name": "Salted Caramel Shake",
        "category": "Shakes & Desserts",
        "description": "Salted caramel, vanilla ice cream, sea salt, whipped cream.",
        "price": 7.5,
        "dietary": [
          "Vegetarian"
        ]
      },
      {
        "name": "Oreo & Chocolate Shake",
        "category": "Shakes & Desserts",
        "description": "Oreo cookies, chocolate ice cream, whipped cream.",
        "price": 7.5,
        "dietary": [
          "Vegetarian"
        ]
      },
      {
        "name": "Red Velvet Cake Shake",
        "category": "Shakes & Desserts",
        "description": "Red velvet cake, cream cheese icing, vanilla ice cream.",
        "price": 7.95,
        "dietary": [
          "Vegetarian"
        ]
      },
      {
        "name": "Prickly Pear Margarita",
        "category": "Drinks & Cocktails",
        "description": "Tequila, prickly pear, fresh lime juice, agave.",
        "price": 10.5,
        "dietary": []
      },
      {
        "name": "Texas Mule",
        "category": "Drinks & Cocktails",
        "description": "Tito's Handmade Vodka, ginger beer, fresh lime juice.",
        "price": 10,
        "dietary": []
      },
      {
        "name": "Hopdoddy House Margarita",
        "category": "Drinks & Cocktails",
        "description": "Silver tequila, triple sec, fresh lime, orange juice.",
        "price": 9.5,
        "dietary": []
      },
      {
        "name": "Local Craft Beer (Draft)",
        "category": "Drinks & Cocktails",
        "description": "Rotating selection of Austin local craft beers.",
        "price": 7,
        "dietary": []
      },
      {
        "name": "House-Made Lemonade",
        "category": "Beverages",
        "description": "Freshly squeezed lemons and cane sugar.",
        "price": 3.75,
        "dietary": [
          "Vegetarian",
          "Vegan"
        ]
      },
      {
        "name": "Prickly Pear Lemonade",
        "category": "Beverages",
        "description": "House lemonade infused with prickly pear.",
        "price": 4.25,
        "dietary": [
          "Vegetarian",
          "Vegan"
        ]
      },
      {
        "name": "Iced Tea",
        "category": "Beverages",
        "description": "Freshly brewed organic black iced tea.",
        "price": 3.5,
        "dietary": [
          "Vegetarian",
          "Vegan"
        ]
      },
      {
        "name": "Mexican Coke",
        "category": "Beverages",
        "description": "Made with real cane sugar in a glass bottle.",
        "price": 4,
        "dietary": []
      },
      {
        "name": "Root Beer (Draft)",
        "category": "Beverages",
        "description": "House-brewed craft root beer.",
        "price": 4.25,
        "dietary": [
          "Vegetarian",
          "Vegan"
        ]
      },
      {
        "name": "Kids Cheeseburger",
        "category": "Kids Menu",
        "description": "Small beef patty, American cheese, house bun, served with small fries.",
        "price": 7.5,
        "dietary": []
      },
      {
        "name": "Kids Chicken Tenders",
        "category": "Kids Menu",
        "description": "Crispy chicken tenders with ranch or honey mustard, served with small fries.",
        "price": 7.5,
        "dietary": []
      },
      {
        "name": "Kids Grilled Cheese",
        "category": "Kids Menu",
        "description": "American cheese on toasted house bun, served with small fries.",
        "price": 6.5,
        "dietary": [
          "Vegetarian"
        ]
      }
    ],
    "id": "hopdoddy-burger-bar-austin",
    "lastVerified": "2027-01-01T13:51:19.462Z"
  },
  {
    "name": "Torchy's Tacos",
    "city": "Austin",
    "address": "2805 S Lamar Blvd, Austin, TX 78704",
    "cuisine": "Mexican Street Food / Tacos",
    "state": "TX",
    "hours": "Sun-Thu: 10:00 AM - 10:00 PM, Fri-Sat: 10:00 AM - 11:00 PM",
    "items": [
      {
        "name": "Green Chile Queso & Chips",
        "category": "Appetizers / Starters",
        "price": 6.5,
        "description": "Green chile queso topped with guacamole, cotija cheese, cilantro, and diablo sauce, served with house-made tortilla chips.",
        "dietary": [
          "Vegetarian",
          "Gluten-Free"
        ]
      },
      {
        "name": "Mexican Street Corn",
        "category": "Appetizers / Starters",
        "price": 4.5,
        "description": "Roasted corn topped with cotija cheese, cilantro, cayenne pepper, and a squeeze of lime.",
        "dietary": [
          "Vegetarian",
          "Gluten-Free"
        ]
      },
      {
        "name": "Guacamole & Chips",
        "category": "Appetizers / Starters",
        "price": 5.95,
        "description": "Freshly smashed avocados, onions, cilantro, and lime juice, served with house-made tortilla chips.",
        "dietary": [
          "Vegan",
          "Vegetarian",
          "Gluten-Free"
        ]
      },
      {
        "name": "Chips & Salsa",
        "category": "Appetizers / Starters",
        "price": 3.5,
        "description": "House-made tortilla chips served with fresh tomato salsa.",
        "dietary": [
          "Vegan",
          "Vegetarian",
          "Gluten-Free"
        ]
      },
      {
        "name": "Grande Burrito",
        "category": "Main Entrees / House Specialties",
        "price": 10.95,
        "description": "Choice of beef, chicken, or pork with refried beans, rice, cheese, and sour cream wrapped in a large flour tortilla. Covered with green chile queso or house-made salsa.",
        "dietary": []
      },
      {
        "name": "Green Chile Queso Bowl",
        "category": "Main Entrees / House Specialties",
        "price": 8.5,
        "description": "A larger portion of our signature green chile queso topped with seasoned ground beef, guacamole, cotija cheese, and cilantro, served with chips.",
        "dietary": [
          "Gluten-Free"
        ]
      },
      {
        "name": "Green Chili Salad",
        "category": "Soups/Salads",
        "price": 9.5,
        "description": "Chopped romaine, roasted corn, black beans, pico de gallo, cheese, and avocado with grilled chicken and roasted vinaigrette.",
        "dietary": [
          "Gluten-Free"
        ]
      },
      {
        "name": "House Salad",
        "category": "Soups/Salads",
        "price": 7.5,
        "description": "Mixed greens, tomatoes, cucumbers, carrots, cheese, and house vinaigrette.",
        "dietary": [
          "Vegetarian",
          "Gluten-Free"
        ]
      },
      {
        "name": "The Trailer Park",
        "category": "Tacos",
        "price": 5.75,
        "description": "Fried chicken tender, green chiles, lettuce, pico de gallo, and cheddar jack cheese with poblano sauce on a flour tortilla. (Get it 'Trashy' - remove lettuce and add queso)",
        "dietary": []
      },
      {
        "name": "Mr. Pink",
        "category": "Tacos",
        "price": 5.95,
        "description": "Blackened shrimp, pickled onions, cotija cheese, cilantro, and avocado with lime crema on a corn tortilla.",
        "dietary": [
          "Gluten-Free"
        ]
      },
      {
        "name": "Crossroads",
        "category": "Tacos",
        "price": 6.25,
        "description": "Smoked beef brisket, grilled onions, jalapeños, cilantro, cotija cheese, and poblano sauce on a corn tortilla with a fresh avocado slice.",
        "dietary": [
          "Gluten-Free"
        ]
      },
      {
        "name": "Brushfire",
        "category": "Tacos",
        "price": 5.75,
        "description": "Jamaican jerk chicken, grilled jalapeños, mango, sour cream, and cilantro on a flour tortilla with diablo sauce.",
        "dietary": []
      },
      {
        "name": "Fried Avocado",
        "category": "Tacos",
        "price": 5.5,
        "description": "Fried avocado slices, refried beans, pico de gallo, lettuce, and cheese with poblano sauce on a flour tortilla.",
        "dietary": [
          "Vegetarian"
        ]
      },
      {
        "name": "Green Chile Pork",
        "category": "Tacos",
        "price": 5.5,
        "description": "Pork carnitas, green chile sauce, cotija cheese, cilantro, and onions on a corn tortilla.",
        "dietary": [
          "Gluten-Free"
        ]
      },
      {
        "name": "Democrat",
        "category": "Tacos",
        "price": 5.95,
        "description": "Barbacoa beef, avocado, cotija cheese, cilantro, onions, and a wedge of lime with tomatillo sauce on a corn tortilla.",
        "dietary": [
          "Gluten-Free"
        ]
      },
      {
        "name": "Republican",
        "category": "Tacos",
        "price": 5.75,
        "description": "Jalapeño sausage, pico de gallo, cheddar jack cheese, and poblano sauce on a flour tortilla.",
        "dietary": []
      },
      {
        "name": "Independent",
        "category": "Tacos",
        "price": 5.75,
        "description": "Hand-battered and fried portobello mushroom strips, black bean refritos, roasted corn, cotija cheese, and cilantro with ancho aioli on a flour tortilla.",
        "dietary": [
          "Vegetarian"
        ]
      },
      {
        "name": "Tipster",
        "category": "Tacos",
        "price": 6.25,
        "description": "Marinated and grilled flank steak, caramelized onions, roasted corn, cotija cheese, cilantro, and chimichurri sauce on a flour tortilla.",
        "dietary": []
      },
      {
        "name": "Baja Shrimp",
        "category": "Tacos",
        "price": 5.95,
        "description": "Fried shrimp, cabbage slaw, pico de gallo, and cilantro with chipotle aioli on a corn tortilla.",
        "dietary": []
      },
      {
        "name": "Monk Special (Breakfast Taco)",
        "category": "Tacos",
        "price": 4.5,
        "description": "Scrambled eggs, bacon, green chiles, and cheddar jack cheese on a flour tortilla.",
        "dietary": []
      },
      {
        "name": "The Wrangler (Breakfast Taco)",
        "category": "Tacos",
        "price": 4.95,
        "description": "Scrambled eggs, potatoes, smoked beef brisket, jack cheese, and poblano sauce on a flour tortilla.",
        "dietary": []
      },
      {
        "name": "Rice",
        "category": "Sides/Add-ons",
        "price": 2.5,
        "description": "Mexican-style seasoned rice.",
        "dietary": [
          "Vegan",
          "Vegetarian",
          "Gluten-Free"
        ]
      },
      {
        "name": "Refried Beans",
        "category": "Sides/Add-ons",
        "price": 2.5,
        "description": "Traditional refried beans topped with cotija cheese.",
        "dietary": [
          "Vegetarian",
          "Gluten-Free"
        ]
      },
      {
        "name": "Black Beans",
        "category": "Sides/Add-ons",
        "price": 2.5,
        "description": "Whole black beans with spices and herbs.",
        "dietary": [
          "Vegan",
          "Vegetarian",
          "Gluten-Free"
        ]
      },
      {
        "name": "Side of Queso",
        "category": "Sides/Add-ons",
        "price": 3.75,
        "description": "Small side of green chile queso.",
        "dietary": [
          "Vegetarian",
          "Gluten-Free"
        ]
      },
      {
        "name": "Side of Guacamole",
        "category": "Sides/Add-ons",
        "price": 3.5,
        "description": "Small side of fresh guacamole.",
        "dietary": [
          "Vegan",
          "Vegetarian",
          "Gluten-Free"
        ]
      },
      {
        "name": "Kid's Taco (Chicken & Cheese)",
        "category": "Kids/Lunch Specials",
        "price": 4.5,
        "description": "Grilled chicken and cheese in a flour tortilla, served with a side of rice or beans.",
        "dietary": []
      },
      {
        "name": "Kid's Taco (Beef & Cheese)",
        "category": "Kids/Lunch Specials",
        "price": 4.5,
        "description": "Ground beef and cheese in a flour tortilla, served with a side of rice or beans.",
        "dietary": []
      },
      {
        "name": "Kid's Quesadilla",
        "category": "Kids/Lunch Specials",
        "price": 4.5,
        "description": "Simple cheese quesadilla served with rice or beans.",
        "dietary": [
          "Vegetarian"
        ]
      },
      {
        "name": "Lil' Choco Taco",
        "category": "Desserts",
        "price": 3.95,
        "description": "Classic chocolate-dipped ice cream taco.",
        "dietary": [
          "Vegetarian"
        ]
      },
      {
        "name": "Churros",
        "category": "Desserts",
        "price": 4.95,
        "description": "Freshly fried churros dusted in cinnamon sugar, served with dulce de leche.",
        "dietary": [
          "Vegetarian"
        ]
      },
      {
        "name": "Fresh Brewed Iced Tea",
        "category": "Beverages",
        "price": 2.75,
        "description": "Sweet or unsweetened freshly brewed iced tea.",
        "dietary": [
          "Vegan",
          "Vegetarian",
          "Gluten-Free"
        ]
      },
      {
        "name": "Agua Fresca",
        "category": "Beverages",
        "price": 3.25,
        "description": "Rotating house-made fresh fruit water.",
        "dietary": [
          "Vegan",
          "Vegetarian",
          "Gluten-Free"
        ]
      },
      {
        "name": "Mexican Coke",
        "category": "Beverages",
        "price": 3.5,
        "description": "Made with real cane sugar in a glass bottle.",
        "dietary": [
          "Vegan",
          "Vegetarian",
          "Gluten-Free"
        ]
      },
      {
        "name": "Fountain Drinks",
        "category": "Beverages",
        "price": 2.75,
        "description": "Choice of Coca-Cola, Diet Coke, Sprite, Dr Pepper, or Lemonade.",
        "dietary": [
          "Vegan",
          "Vegetarian",
          "Gluten-Free"
        ]
      },
      {
        "name": "Topo Chico",
        "category": "Beverages",
        "price": 3.25,
        "description": "Mineral water from Monterrey, Mexico.",
        "dietary": [
          "Vegan",
          "Vegetarian",
          "Gluten-Free"
        ]
      },
      {
        "name": "Draft Beer (Local Selection)",
        "category": "Beverages",
        "price": 6,
        "description": "Selection of local Austin craft beers on tap.",
        "dietary": [
          "Vegan",
          "Vegetarian"
        ]
      },
      {
        "name": "House Margarita",
        "category": "Beverages",
        "price": 7.5,
        "description": "Fresh lime juice and 100% agave tequila on the rocks or frozen.",
        "dietary": [
          "Vegan",
          "Vegetarian",
          "Gluten-Free"
        ]
      },
      {
        "name": "Grande Torchy's Margarita",
        "category": "Beverages",
        "price": 9.5,
        "description": "Upgraded pour of our house margarita with a float of Cointreau.",
        "dietary": [
          "Vegan",
          "Vegetarian",
          "Gluten-Free"
        ]
      }
    ],
    "id": "torchy-s-tacos-austin",
    "lastVerified": "2027-01-01T13:51:30.201Z"
  },
  {
    "name": "Terry Black's Barbecue",
    "city": "Austin",
    "address": "1003 Barton Springs Rd, Austin, TX 78704",
    "cuisine": "Barbecue",
    "state": "TX",
    "hours": "Sun-Thu: 10:30am - 9:00pm, Fri-Sat: 10:30am - 9:30pm",
    "items": [
      {
        "name": "Prime Brisket",
        "category": "Meats",
        "price": null,
        "description": "Slow-smoked prime beef brisket sold by the pound.",
        "dietary": [
          "gluten-free",
          "meat"
        ]
      },
      {
        "name": "Turkey",
        "category": "Meats",
        "price": null,
        "description": "Smoked turkey breast sold by the pound.",
        "dietary": [
          "gluten-free",
          "meat"
        ]
      },
      {
        "name": "Beef Rib",
        "category": "Meats",
        "price": null,
        "description": "Giant bone-in beef spare ribs sold by weight.",
        "dietary": [
          "gluten-free",
          "meat"
        ]
      },
      {
        "name": "Pork Ribs",
        "category": "Meats",
        "price": null,
        "description": "St. Louis style pork spareribs sold by the pound.",
        "dietary": [
          "gluten-free",
          "meat"
        ]
      },
      {
        "name": "Original Sausage",
        "category": "Meats",
        "price": null,
        "description": "House-made traditional beef and pork sausage links.",
        "dietary": [
          "gluten-free",
          "meat"
        ]
      },
      {
        "name": "Jalapeño Cheese Sausage",
        "category": "Meats",
        "price": null,
        "description": "House-made sausage packed with jalapeños and cheddar cheese.",
        "dietary": [
          "gluten-free",
          "meat"
        ]
      },
      {
        "name": "Pork Chop",
        "category": "Meats",
        "price": null,
        "description": "Thick-cut smoked pork chop.",
        "dietary": [
          "gluten-free",
          "meat"
        ]
      },
      {
        "name": "Pulled Pork",
        "category": "Meats",
        "price": null,
        "description": "Slow-smoked pulled pork shoulder sold by the pound.",
        "dietary": [
          "gluten-free",
          "meat"
        ]
      },
      {
        "name": "Chopped Beef Sandwich",
        "category": "Sandwiches",
        "price": null,
        "description": "Tender chopped brisket served on a bun.",
        "dietary": [
          "meat"
        ]
      },
      {
        "name": "Turkey Sandwich",
        "category": "Sandwiches",
        "price": null,
        "description": "Sliced smoked turkey served on a bun.",
        "dietary": [
          "meat"
        ]
      },
      {
        "name": "Pork Sandwich",
        "category": "Sandwiches",
        "price": null,
        "description": "Pulled pork served on a bun.",
        "dietary": [
          "meat"
        ]
      },
      {
        "name": "Pinto Beans",
        "category": "Sides",
        "price": null,
        "description": "Traditional savory pinto beans.",
        "dietary": [
          "gluten-free",
          "vegetarian"
        ]
      },
      {
        "name": "Potato Salad",
        "category": "Sides",
        "price": null,
        "description": "Classic southern style potato salad.",
        "dietary": [
          "gluten-free",
          "vegetarian"
        ]
      },
      {
        "name": "Cream Corn",
        "category": "Sides",
        "price": null,
        "description": "Rich and creamy sweet corn.",
        "dietary": [
          "gluten-free",
          "vegetarian"
        ]
      },
      {
        "name": "Macaroni & Cheese",
        "category": "Sides",
        "price": null,
        "description": "Cavatappi pasta in a rich, cheesy cream sauce.",
        "dietary": [
          "vegetarian"
        ]
      },
      {
        "name": "Green Bean Casserole",
        "category": "Sides",
        "price": null,
        "description": "Classic green bean casserole with crispy toppings.",
        "dietary": [
          "vegetarian"
        ]
      },
      {
        "name": "Cole Slaw",
        "category": "Sides",
        "price": null,
        "description": "Crisp and refreshing traditional cole slaw.",
        "dietary": [
          "gluten-free",
          "vegetarian"
        ]
      },
      {
        "name": "Peach Cobbler",
        "category": "Desserts",
        "price": null,
        "description": "Warm southern peach cobbler with a flaky crust.",
        "dietary": [
          "vegetarian"
        ]
      },
      {
        "name": "Banana Pudding",
        "category": "Desserts",
        "price": null,
        "description": "Classic layered banana pudding with vanilla wafers.",
        "dietary": [
          "vegetarian"
        ]
      },
      {
        "name": "Pecan Pie",
        "category": "Desserts",
        "price": null,
        "description": "Traditional sweet pecan pie slice.",
        "dietary": [
          "vegetarian"
        ]
      },
      {
        "name": "Iced Tea",
        "category": "Beverages",
        "price": null,
        "description": "Freshly brewed sweet or unsweet iced tea.",
        "dietary": [
          "vegan",
          "gluten-free"
        ]
      },
      {
        "name": "Soft Drinks",
        "category": "Beverages",
        "price": null,
        "description": "Assorted fountain sodas.",
        "dietary": [
          "vegan",
          "gluten-free"
        ]
      },
      {
        "name": "Bottled Water",
        "category": "Beverages",
        "price": null,
        "description": "Purified bottled water.",
        "dietary": [
          "vegan",
          "gluten-free"
        ]
      },
      {
        "name": "Local Craft Beer",
        "category": "Beverages",
        "price": null,
        "description": "Selection of rotating local craft beers on tap or in cans.",
        "dietary": [
          "vegan"
        ]
      },
      {
        "name": "House Wine",
        "category": "Beverages",
        "price": null,
        "description": "Selection of red and white wines.",
        "dietary": [
          "vegan"
        ]
      }
    ],
    "id": "terry-black-s-barbecue-austin",
    "lastVerified": "2027-01-01T13:51:37.642Z"
  },
  {
    "name": "Chuy's",
    "city": "Austin",
    "address": "1728 Barton Springs Rd, Austin, TX 78704",
    "cuisine": "Tex-Mex",
    "state": "TX",
    "hours": "Sun - Thu: 11:00 AM - 10:00 PM, Fri - Sat: 11:00 AM - 10:30 PM",
    "items": [
      {
        "name": "Chuy's Famous Queso",
        "category": "Appetizers",
        "price": 6.99,
        "description": "Custom-made cheese sauce with green chiles, onions, and tomatoes. Served with fresh tostada chips.",
        "dietary": [
          "vegetarian",
          "gluten-free"
        ]
      },
      {
        "name": "Guacamole",
        "category": "Appetizers",
        "price": 7.5,
        "description": "Made fresh daily with Hass avocados, onions, tomatoes, and jalapeños.",
        "dietary": [
          "vegetarian",
          "vegan",
          "gluten-free"
        ]
      },
      {
        "name": "Nachos",
        "category": "Appetizers",
        "price": 8.99,
        "description": "Freshly baked corn tortilla chips topped with refried beans, cheddar and Monterey Jack cheese, and jalapeños.",
        "dietary": [
          "vegetarian",
          "gluten-free"
        ]
      },
      {
        "name": "Special Nachos",
        "category": "Appetizers",
        "price": 10.99,
        "description": "Our classic nachos topped with your choice of seasoned ground beef, shredded chicken, or refried beans, served with guacamole and sour cream.",
        "dietary": [
          "gluten-free"
        ]
      },
      {
        "name": "Chick-a-Boom Quesadillas",
        "category": "Appetizers",
        "price": 9.99,
        "description": "Flour tortillas filled with roasted chicken, cheese, green chiles, onions, and cilantro. Served with sour cream and pico de gallo.",
        "dietary": []
      },
      {
        "name": "Tortilla Soup",
        "category": "Soups & Salads",
        "price": 6.5,
        "description": "Rich chicken broth with hand-diced chicken, fresh avocado, Monterey Jack cheese, and crispy tortilla strips.",
        "dietary": [
          "gluten-free"
        ]
      },
      {
        "name": "Green Chile Chowder",
        "category": "Soups & Salads",
        "price": 6.5,
        "description": "Creamy chowder loaded with green chiles, corn, potatoes, and spices.",
        "dietary": [
          "vegetarian"
        ]
      },
      {
        "name": "Taco Salad",
        "category": "Soups & Salads",
        "price": 11.5,
        "description": "A crisp tortilla bowl filled with mixed lettuce, tomatoes, cheese, guacamole, sour cream, and your choice of ground beef, shredded chicken, or spicy pork.",
        "dietary": []
      },
      {
        "name": "Mexi-Cobb Salad",
        "category": "Soups & Salads",
        "price": 12.25,
        "description": "Mixed greens layered with fajita chicken, avocado, bacon, cheese, tomatoes, and black olives.",
        "dietary": [
          "gluten-free"
        ]
      },
      {
        "name": "Burrito",
        "category": "Main Entrees",
        "price": 12.99,
        "description": "A massive flour tortilla stuffed with your choice of roasted chicken, ground beef, or refried beans and cheese, topped with your choice of any of our signature sauces.",
        "dietary": []
      },
      {
        "name": "The Big As Yo' Face Burrito",
        "category": "Main Entrees",
        "price": 14.5,
        "description": "Stuffed with refried beans, cheese, and your choice of roasted chicken, ground beef, or carne asada, completely smothered in your favorite sauce.",
        "dietary": []
      },
      {
        "name": "Chuy's Chimichanga",
        "category": "Main Entrees",
        "price": 13.99,
        "description": "Flour tortilla filled with roasted chicken and cheese, deep-fried to a golden brown and topped with your favorite sauce.",
        "dietary": []
      },
      {
        "name": "Chile Relleno",
        "category": "Main Entrees",
        "price": 12.5,
        "description": "Fresh Anaheim pepper stuffed with cheese (or roasted chicken/ground beef), battered, fried, and topped with ranchero sauce.",
        "dietary": [
          "vegetarian"
        ]
      },
      {
        "name": "Elvis Green Chile Fried Chicken",
        "category": "House Specialties",
        "price": 15.99,
        "description": "Tender chicken breast breaded and fried, stuffed with cheese, and smothered in our signature Green Chile sauce.",
        "dietary": []
      },
      {
        "name": "Baja Tacos",
        "category": "House Specialties",
        "price": 13.99,
        "description": "Fried fish or shrimp in flour tortillas with cabbage, creamy jalapeño sauce, and pico de gallo.",
        "dietary": []
      },
      {
        "name": "Tacos Al Carbon",
        "category": "House Specialties",
        "price": 14.99,
        "description": "Corn or flour tortillas filled with grilled fajita beef or chicken, served with grilled onions, peppers, and con queso.",
        "dietary": []
      },
      {
        "name": "Crispy Tacos",
        "category": "House Specialties",
        "price": 11.5,
        "description": "Three crispy corn tortillas filled with ground beef, lettuce, tomatoes, and cheese.",
        "dietary": [
          "gluten-free"
        ]
      },
      {
        "name": "Soft Tacos",
        "category": "House Specialties",
        "price": 11.99,
        "description": "Three soft flour tortillas filled with shredded chicken or ground beef, lettuce, tomatoes, and cheese.",
        "dietary": []
      },
      {
        "name": "Chicken Fajitas",
        "category": "House Specialties",
        "price": 16.99,
        "description": "Marinated grilled chicken sizzling with onions and bell peppers. Served with fresh flour tortillas, cheese, guacamole, and sour cream.",
        "dietary": []
      },
      {
        "name": "Beef Fajitas",
        "category": "House Specialties",
        "price": 18.99,
        "description": "Marinated grilled skirt steak sizzling with onions and bell peppers. Served with fresh flour tortillas, cheese, guacamole, and sour cream.",
        "dietary": []
      },
      {
        "name": "Combo Fajitas",
        "category": "House Specialties",
        "price": 17.99,
        "description": "Combination of chicken and beef fajitas.",
        "dietary": []
      },
      {
        "name": "Cheese Enchiladas",
        "category": "Enchiladas",
        "price": 11.25,
        "description": "Corn tortillas stuffed with cheese and topped with Tex-Mex sauce.",
        "dietary": [
          "vegetarian",
          "gluten-free"
        ]
      },
      {
        "name": "Chicken Enchiladas",
        "category": "Enchiladas",
        "price": 11.99,
        "description": "Corn tortillas stuffed with roasted chicken and topped with Tomatillo sauce.",
        "dietary": [
          "gluten-free"
        ]
      },
      {
        "name": "Beef Enchiladas",
        "category": "Enchiladas",
        "price": 12.5,
        "description": "Corn tortillas stuffed with seasoned ground beef and topped with Ranchero sauce.",
        "dietary": [
          "gluten-free"
        ]
      },
      {
        "name": "Boom-Boom Enchiladas",
        "category": "Enchiladas",
        "price": 13.5,
        "description": "Three corn tortillas filled with roasted chicken, cheese, and smothered in our famous Boom-Boom sauce (cheese sauce with green chiles, tomatillos, cilantro, and scallions).",
        "dietary": [
          "gluten-free"
        ]
      },
      {
        "name": "Mexican Rice",
        "category": "Sides",
        "price": 2.99,
        "description": "Traditional seasoned red Mexican rice.",
        "dietary": [
          "vegetarian",
          "vegan",
          "gluten-free"
        ]
      },
      {
        "name": "Refried Beans",
        "category": "Sides",
        "price": 2.99,
        "description": "Traditional refried pinto beans topped with cheese.",
        "dietary": [
          "vegetarian",
          "gluten-free"
        ]
      },
      {
        "name": "Charro Beans",
        "category": "Sides",
        "price": 2.99,
        "description": "Whole pinto beans in a savory broth with bacon, onions, and cilantro.",
        "dietary": [
          "gluten-free"
        ]
      },
      {
        "name": "Sweet Corn Cake",
        "category": "Sides",
        "price": 3.5,
        "description": "Freshly baked sweet corn cake with a hint of vanilla.",
        "dietary": [
          "vegetarian"
        ]
      },
      {
        "name": "French Fries",
        "category": "Sides",
        "price": 3.25,
        "description": "Crispy golden french fries.",
        "dietary": [
          "vegetarian",
          "vegan"
        ]
      },
      {
        "name": "Pico de Gallo",
        "category": "Add-ons",
        "price": 1.5,
        "description": "Fresh diced tomatoes, onions, cilantro, and jalapeños.",
        "dietary": [
          "vegetarian",
          "vegan",
          "gluten-free"
        ]
      },
      {
        "name": "Sour Cream",
        "category": "Add-ons",
        "price": 1.25,
        "description": "Cool and creamy sour cream.",
        "dietary": [
          "vegetarian",
          "gluten-free"
        ]
      },
      {
        "name": "Jalapeños",
        "category": "Add-ons",
        "price": 0.99,
        "description": "Fresh or pickled sliced jalapeños.",
        "dietary": [
          "vegetarian",
          "vegan",
          "gluten-free"
        ]
      },
      {
        "name": "Kid's Burrito",
        "category": "Kids Menu",
        "price": 6.5,
        "description": "Small burrito with beans and cheese, or chicken and cheese.",
        "dietary": []
      },
      {
        "name": "Kid's Enchilada",
        "category": "Kids Menu",
        "price": 6.5,
        "description": "Cheese enchilada served with rice and beans.",
        "dietary": [
          "vegetarian"
        ]
      },
      {
        "name": "Kid's Tacos",
        "category": "Kids Menu",
        "price": 6.5,
        "description": "Two crispy or soft tacos with ground beef or chicken, lettuce, tomatoes, and cheese.",
        "dietary": []
      },
      {
        "name": "Kid's Cheeseburger",
        "category": "Kids Menu",
        "price": 6.99,
        "description": "Classic kid-sized cheeseburger served with french fries.",
        "dietary": []
      },
      {
        "name": "Kid's Chicken Tenders",
        "category": "Kids Menu",
        "price": 6.99,
        "description": "Crispy chicken tenders served with french fries.",
        "dietary": []
      },
      {
        "name": "Tres Leches Cake",
        "category": "Desserts",
        "price": 7.5,
        "description": "Traditional sponge cake soaked in three sweet milks, topped with whipped cream and fresh strawberries.",
        "dietary": [
          "vegetarian"
        ]
      },
      {
        "name": "Churros",
        "category": "Desserts",
        "price": 6.99,
        "description": "Fried dough pastries dusted with cinnamon sugar, served with chocolate and cajeta dipping sauces.",
        "dietary": [
          "vegetarian"
        ]
      },
      {
        "name": "Coca-Cola",
        "category": "Beverages",
        "price": 3.25,
        "description": "Classic fountain soda.",
        "dietary": [
          "vegetarian",
          "vegan",
          "gluten-free"
        ]
      },
      {
        "name": "Diet Coke",
        "category": "Beverages",
        "price": 3.25,
        "description": "Diet cola fountain drink.",
        "dietary": [
          "vegetarian",
          "vegan",
          "gluten-free"
        ]
      },
      {
        "name": "Sprite",
        "category": "Beverages",
        "price": 3.25,
        "description": "Lemon-lime fountain soda.",
        "dietary": [
          "vegetarian",
          "vegan",
          "gluten-free"
        ]
      },
      {
        "name": "Dr Pepper",
        "category": "Beverages",
        "price": 3.25,
        "description": "Classic Texas soft drink.",
        "dietary": [
          "vegetarian",
          "vegan",
          "gluten-free"
        ]
      },
      {
        "name": "Iced Tea",
        "category": "Beverages",
        "price": 3.25,
        "description": "Freshly brewed sweet or unsweetened iced tea.",
        "dietary": [
          "vegetarian",
          "vegan",
          "gluten-free"
        ]
      },
      {
        "name": "Lemonade",
        "category": "Beverages",
        "price": 3.5,
        "description": "Classic tart and sweet lemonade.",
        "dietary": [
          "vegetarian",
          "vegan",
          "gluten-free"
        ]
      },
      {
        "name": "Coffee",
        "category": "Beverages",
        "price": 2.99,
        "description": "Freshly brewed regular or decaf coffee.",
        "dietary": [
          "vegetarian",
          "vegan",
          "gluten-free"
        ]
      },
      {
        "name": "Mexican Coke (Bottle)",
        "category": "Beverages",
        "price": 4,
        "description": "Made with real cane sugar in a glass bottle.",
        "dietary": [
          "vegetarian",
          "vegan",
          "gluten-free"
        ]
      },
      {
        "name": "Topo Chico",
        "category": "Beverages",
        "price": 3.75,
        "description": "Famous sparkling mineral water from Monterrey, Mexico.",
        "dietary": [
          "vegetarian",
          "vegan",
          "gluten-free"
        ]
      }
    ],
    "id": "chuy-s-austin",
    "lastVerified": "2027-01-01T13:51:51.586Z"
  },
  {
    "name": "Odd Duck",
    "city": "Austin",
    "address": "1201 S Lamar Blvd, Austin, TX 78704",
    "cuisine": "New American / Farm-to-Table",
    "state": "TX",
    "hours": "Mon-Sun 5:00 PM - 10:00 PM",
    "items": [
      {
        "name": "Crisp Pork Belly",
        "category": "Small Plates",
        "price": 18,
        "description": "With kimchi, duck egg, and peanut",
        "dietary": [
          "gluten-free"
        ]
      },
      {
        "name": "Wood Grilled Quail",
        "category": "Small Plates",
        "price": 20,
        "description": "Served with jalapeno cheddar grits and charred peach",
        "dietary": [
          "gluten-free"
        ]
      },
      {
        "name": "Beef Tartare",
        "category": "Small Plates",
        "price": 19,
        "description": "With cured egg yolk, mustard, and house-made crackers",
        "dietary": []
      },
      {
        "name": "Roasted Beets",
        "category": "Small Plates",
        "price": 15,
        "description": "Goat cheese mousse, pistachio dukkah, and citrus",
        "dietary": [
          "vegetarian",
          "gluten-free"
        ]
      },
      {
        "name": "Tx Wagyu Burger",
        "category": "Mains",
        "price": 24,
        "description": "With bone marrow mustard, gruyere, and fries",
        "dietary": []
      },
      {
        "name": "Whole Wood Grilled Fish",
        "category": "Mains",
        "price": 42,
        "description": "With salsa verde, charred lemon, and herbs",
        "dietary": [
          "gluten-free"
        ]
      },
      {
        "name": "Duck Breast",
        "category": "Mains",
        "price": 36,
        "description": "Parsnip puree, glazed cherries, and duck jus",
        "dietary": [
          "gluten-free"
        ]
      },
      {
        "name": "Sourdough Focaccia",
        "category": "Sides",
        "price": 8,
        "description": "Served with cultured butter and sea salt",
        "dietary": [
          "vegetarian"
        ]
      },
      {
        "name": "Shoestring Fries",
        "category": "Sides",
        "price": 9,
        "description": "With garlic aioli",
        "dietary": [
          "vegetarian",
          "gluten-free"
        ]
      },
      {
        "name": "Wood Fired Broccolini",
        "category": "Sides",
        "price": 11,
        "description": "Lemon, chili flake, and parmesan",
        "dietary": [
          "vegetarian",
          "gluten-free"
        ]
      },
      {
        "name": "Sorghum Pecan Pie",
        "category": "Desserts",
        "price": 12,
        "description": "With vanilla bean ice cream",
        "dietary": [
          "vegetarian"
        ]
      },
      {
        "name": "Chocolate Pot de Creme",
        "category": "Desserts",
        "price": 13,
        "description": "Smoked salt, olive oil, and graham crumb",
        "dietary": [
          "vegetarian"
        ]
      },
      {
        "name": "Old Fashioned",
        "category": "Cocktails",
        "price": 15,
        "description": "Texas whiskey, demerara, bitters, and orange",
        "dietary": []
      },
      {
        "name": "The Odd Duck",
        "category": "Cocktails",
        "price": 16,
        "description": "Gin, cucumber, lime, ginger, and mint",
        "dietary": []
      },
      {
        "name": "House Lemonade",
        "category": "Non-Alcoholic",
        "price": 5,
        "description": "Fresh squeezed lemons and cane sugar",
        "dietary": [
          "vegan",
          "gluten-free"
        ]
      },
      {
        "name": "Mexican Coke",
        "category": "Non-Alcoholic",
        "price": 4.5,
        "description": "Made with real cane sugar",
        "dietary": [
          "vegan",
          "gluten-free"
        ]
      },
      {
        "name": "Iced Tea",
        "category": "Non-Alcoholic",
        "price": 4,
        "description": "Unsweetened black tea",
        "dietary": [
          "vegan",
          "gluten-free"
        ]
      }
    ],
    "id": "odd-duck-austin",
    "lastVerified": "2027-01-01T13:51:58.740Z"
  },
  {
    "name": "Salvation Pizza",
    "city": "Austin",
    "address": "1624 Rainey St",
    "cuisine": "Pizza",
    "state": "TX",
    "hours": "Mon-Sun 11:00 AM - 10:00 PM",
    "items": [
      {
        "name": "Garlic Knots",
        "category": "Appetizers",
        "price": 6.5,
        "description": "Freshly baked dough tied in knots, brushed with garlic butter and herbs, served with marinara.",
        "dietary": [
          "vegetarian"
        ]
      },
      {
        "name": "Meatballs",
        "category": "Appetizers",
        "price": 9.5,
        "description": "All-beef meatballs baked in marinara sauce with melted mozzarella and parmesan.",
        "dietary": []
      },
      {
        "name": "Spinach Artichoke Dip",
        "category": "Appetizers",
        "price": 10.5,
        "description": "Creamy blend of spinach, artichoke hearts, and cheeses, served with warm pizza crust.",
        "dietary": [
          "vegetarian"
        ]
      },
      {
        "name": "House Salad",
        "category": "Salads",
        "price": 8,
        "description": "Mixed greens, tomatoes, cucumbers, red onions, and croutons with house vinaigrette.",
        "dietary": [
          "vegan",
          "vegetarian"
        ]
      },
      {
        "name": "Caesar Salad",
        "category": "Salads",
        "price": 9,
        "description": "Crisp romaine lettuce, shaved parmesan, croutons, and Caesar dressing.",
        "dietary": [
          "vegetarian"
        ]
      },
      {
        "name": "Greek Salad",
        "category": "Salads",
        "price": 10,
        "description": "Romaine, feta cheese, Kalamata olives, cucumbers, tomatoes, and red onions with Greek dressing.",
        "dietary": [
          "vegetarian"
        ]
      },
      {
        "name": "Cheese Pizza (Small 12\")",
        "category": "Pizzas",
        "price": 14,
        "description": "Classic thin crust with tomato sauce and mozzarella cheese.",
        "dietary": [
          "vegetarian"
        ]
      },
      {
        "name": "Cheese Pizza (Large 16\")",
        "category": "Pizzas",
        "price": 19,
        "description": "Classic thin crust with tomato sauce and mozzarella cheese.",
        "dietary": [
          "vegetarian"
        ]
      },
      {
        "name": "The Oakley (Small 12\")",
        "category": "Pizzas",
        "price": 18,
        "description": "Pepperoni, jalapeño, and cream cheese.",
        "dietary": []
      },
      {
        "name": "The Oakley (Large 16\")",
        "category": "Pizzas",
        "price": 25,
        "description": "Pepperoni, jalapeño, and cream cheese.",
        "dietary": []
      },
      {
        "name": "White Pie (Small 12\")",
        "category": "Pizzas",
        "price": 16,
        "description": "Mozzarella, ricotta, garlic, and olive oil base.",
        "dietary": [
          "vegetarian"
        ]
      },
      {
        "name": "White Pie (Large 16\")",
        "category": "Pizzas",
        "price": 22,
        "description": "Mozzarella, ricotta, garlic, and olive oil base.",
        "dietary": [
          "vegetarian"
        ]
      },
      {
        "name": "Meat Supreme (Small 12\")",
        "category": "Pizzas",
        "price": 20,
        "description": "Pepperoni, sausage, ham, and bacon.",
        "dietary": []
      },
      {
        "name": "Meat Supreme (Large 16\")",
        "category": "Pizzas",
        "price": 28,
        "description": "Pepperoni, sausage, ham, and bacon.",
        "dietary": []
      },
      {
        "name": "Veggie Delight (Small 12\")",
        "category": "Pizzas",
        "price": 18,
        "description": "Mushrooms, onions, bell peppers, black olives, and tomatoes.",
        "dietary": [
          "vegetarian"
        ]
      },
      {
        "name": "Veggie Delight (Large 16\")",
        "category": "Pizzas",
        "price": 26,
        "description": "Mushrooms, onions, bell peppers, black olives, and tomatoes.",
        "dietary": [
          "vegetarian"
        ]
      },
      {
        "name": "Meatball Sub",
        "category": "Sandwiches",
        "price": 12,
        "description": "Meatballs, marinara, and melted mozzarella on a hoagie roll.",
        "dietary": []
      },
      {
        "name": "Italian Sub",
        "category": "Sandwiches",
        "price": 12.5,
        "description": "Ham, salami, pepperoni, provolone, lettuce, tomato, onion, and Italian dressing.",
        "dietary": []
      },
      {
        "name": "Chicken Parmesan Sub",
        "category": "Sandwiches",
        "price": 13,
        "description": "Breaded chicken cutlet, marinara sauce, and melted mozzarella on a hoagie roll.",
        "dietary": []
      },
      {
        "name": "Tiramisu",
        "category": "Desserts",
        "price": 8,
        "description": "Ladyfingers soaked in espresso, layered with mascarpone cream and cocoa powder.",
        "dietary": [
          "vegetarian"
        ]
      },
      {
        "name": "Cannoli",
        "category": "Desserts",
        "price": 6,
        "description": "Crispy pastry shell filled with sweet ricotta cream and chocolate chips.",
        "dietary": [
          "vegetarian"
        ]
      },
      {
        "name": "Nutella Pizza",
        "category": "Desserts",
        "price": 10,
        "description": "Warm pizza crust spread with Nutella and powdered sugar.",
        "dietary": [
          "vegetarian"
        ]
      },
      {
        "name": "Coke",
        "category": "Beverages",
        "price": 3,
        "description": "Fountain drink",
        "dietary": [
          "vegan",
          "vegetarian"
        ]
      },
      {
        "name": "Diet Coke",
        "category": "Beverages",
        "price": 3,
        "description": "Fountain drink",
        "dietary": [
          "vegan",
          "vegetarian"
        ]
      },
      {
        "name": "Sprite",
        "category": "Beverages",
        "price": 3,
        "description": "Fountain drink",
        "dietary": [
          "vegan",
          "vegetarian"
        ]
      },
      {
        "name": "Iced Tea",
        "category": "Beverages",
        "price": 3,
        "description": "Freshly brewed unsweetened iced tea.",
        "dietary": [
          "vegan",
          "vegetarian"
        ]
      },
      {
        "name": "Local Craft Beer",
        "category": "Beverages",
        "price": 7,
        "description": "Rotating selection of Austin local beers.",
        "dietary": [
          "vegan",
          "vegetarian"
        ]
      },
      {
        "name": "House Red Wine",
        "category": "Beverages",
        "price": 9,
        "description": "Glass of house red wine.",
        "dietary": [
          "vegan",
          "vegetarian"
        ]
      },
      {
        "name": "House White Wine",
        "category": "Beverages",
        "price": 9,
        "description": "Glass of house white wine.",
        "dietary": [
          "vegan",
          "vegetarian"
        ]
      }
    ],
    "id": "salvation-pizza-austin",
    "lastVerified": "2027-01-01T13:52:07.188Z"
  }
];

export function getRestaurantById(id: string): RestaurantMenu | undefined {
  return houstonMenus.find((restaurant) => restaurant.id === id);
}
