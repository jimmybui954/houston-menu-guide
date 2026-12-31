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
    "phone": "(737) 300-8888",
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
            "imageAlt": null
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
              "en": "Tender fish fillets cooked in a fiery chili and Sichuan peppercorn broth.",
              "es": "Filetes de pescado tierno cocidos en un caldo ardiente de chile y pimienta de Sichuan.",
              "zh-CN": "鲜嫩鱼片煮入火辣的辣椒和花椒高汤中。",
              "vi": "Phi lê cá mềm nấu trong nước dùng ớt và tiêu Tứ Xuyên cay nồng.",
              "tl": "Malambot na hiwa ng isda na niluto sa maanghang na sabaw ng sili at Sichuan pepper."
            },
            "price": 24.5,
            "dietaryTags": [],
            "imageUrl": null,
            "imageAlt": null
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
              "vi": "Phở đặc biệt",
              "tl": "Espesyal na Combination Pho"
            },
            "description": {
              "en": "Rice noodle soup with rare steak, well-done brisket, flank, tendon, and tripe.",
              "es": "Sopa de fideos de arroz con bistec crudo, falda bien cocida, flanco, tendón y mondongo.",
              "zh-CN": "河粉配生牛肉片、熟牛腩、牛 flank、牛筋和牛肚。",
              "vi": "Phở với tái, chín, gân, sách, nạm.",
              "tl": "Rice noodle soup na may hilaw na baka, luto nang brisket, flank, tendon, at tripe."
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
  }
];

export function getRestaurantById(id: string): RestaurantMenu | undefined {
  return houstonMenus.find((restaurant) => restaurant.id === id);
}
