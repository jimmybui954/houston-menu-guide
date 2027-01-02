import grainBowl from "@/assets/food/grain-bowl.jpg.asset.json";

/**
 * Picks a food photo for a dish. A dish's own photo is used when it has a real one; otherwise the
 * dish name and its menu category are matched against keywords to a curated stock photo, so every
 * dish shows a picture without any change to the menu data.
 */

const PHOTO_IDS = {
  plate: "1504674900247-0877df9cc836",
  taco: "1565299585323-38d6b0865b47",
  burrito: "1626700051175-6818013e1d4f",
  quesadilla: "1618040996337-56904b7850b9",
  nachos: "1513456852971-30c0b8199d4d",
  burger: "1568901346375-23c9450c58cd",
  pizza: "1565299624946-b28f40a0ae38",
  dumpling: "1563245372-f21724e3856d",
  ramen: "1569718212165-3a8278d5f624",
  pho: "1582878826629-29b7ad1cdc43",
  friedRice: "1512058564366-18510be2db19",
  noodle: "1585032226651-759b368d7246",
  pasta: "1621996346565-e3dbc646d9a9",
  macAndCheese: "1543339494-b4cd4f7ba686",
  sushi: "1579871494447-9811cf80d66c",
  sandwich: "1528735602780-2552fd46c7af",
  wings: "1567620832903-9fc6debc209f",
  friedChicken: "1626082927389-6cd097cdc6ec",
  brisket: "1529193591184-b1d58069ecdd",
  ribs: "1544025162-d76694265947",
  grill: "1555939594-58d7cb561ad1",
  steak: "1600891964092-4316c288032e",
  curry: "1585937421612-70a008356fbe",
  fish: "1519708227418-c8fd9a32b7a2",
  seafood: "1565680018434-b513d5e5fd47",
  soup: "1547592166-23ac45744acd",
  eggs: "1525351484163-7529414344d8",
  pancakes: "1567620905732-2d1ec7ab7445",
  salad: "1540189549336-e6e99c3679fe",
  bowl: "1546069901-ba9599a7e63c",
  fries: "1573080496219-bb080dd4f877",
  bread: "1509440159596-0249088772ff",
  rice: "1516684732162-798a0062be99",
  vegetables: "1540420773420-3366772f4999",
  chicken: "1598103442097-8b74394b95c6",
  iceCream: "1563805042-7684c019e1cb",
  donut: "1551024601-bec78aea704b",
  cake: "1565958011703-44f9829ba187",
  boba: "1558857563-b371033873b8",
  coffee: "1509042239860-f550ce710b93",
  icedTea: "1556679343-c7306c1976bc",
  soda: "1581636625402-29b2a704ef13",
  beer: "1535958636474-b021ee887b13",
  wine: "1510812431401-41d2bd2722f3",
  cocktail: "1544145945-f90425340c7e",
  lemonade: "1621263764928-df1444c5e859",
  smoothie: "1505252585461-04db1eb84625",
  juice: "1600271886742-f049cd451bba",
} as const;

type PhotoKey = keyof typeof PHOTO_IDS;
type Group = "food" | "dessert" | "drink";

function photoUrl(key: PhotoKey): string {
  return `https://images.unsplash.com/photo-${PHOTO_IDS[key]}?auto=format&fit=crop&w=800&h=600&q=70`;
}

/** Served from the app's own storage, so it still loads if the stock photo host is unreachable. */
export const LOCAL_DISH_IMAGE_URL: string = grainBowl.url;

function rule(photo: PhotoKey, group: Group, words: string): { photo: PhotoKey; group: Group; pattern: RegExp } {
  return { photo, group, pattern: new RegExp(`\\b(?:${words})(?:s|es)?\\b`) };
}

/** Checked in order: the first rule whose keyword appears wins, so dish forms come before ingredients. */
const RULES = [
  rule("plate", "food", "egg roll|eggroll|spring roll|summer roll|lumpia"),
  rule("taco", "food", "taco|taquito|fajita|al pastor|carnitas|barbacoa|tostada"),
  rule("quesadilla", "food", "quesadilla"),
  rule("burrito", "food", "burrito|chimichanga|enchilada|tamale|wrap"),
  rule("nachos", "food", "nacho|queso|guacamole|salsa"),
  rule("burger", "food", "burger|cheeseburger|hamburger|slider|patty melt"),
  rule("pizza", "food", "pizza|calzone|margherita|pepperoni"),
  rule("dumpling", "food", "dumpling|wonton|potsticker|pot sticker|gyoza|bao|xiao long|dim sum|siu mai|shumai|momo"),
  rule("ramen", "food", "ramen|tonkotsu|tsukemen|udon"),
  rule("pho", "food", "pho|bun bo hue|hu tieu|noodle soup|wonton noodle"),
  rule("friedRice", "food", "fried rice|biryani|paella|jambalaya"),
  rule("noodle", "food", "noodle|lo mein|chow mein|chow fun|pad thai|vermicelli|dan dan|mein|japchae|yakisoba|bun"),
  rule("macAndCheese", "food", "mac|macaroni"),
  rule("pasta", "food", "pasta|spaghetti|fettuccine|penne|lasagna|ravioli|linguine|alfredo|gnocchi|rigatoni"),
  rule("sushi", "food", "sushi|sashimi|nigiri|maki|hand roll"),
  rule("sandwich", "food", "sandwich|banh mi|po boy|poboy|po'boy|blt|panini|hoagie|torta|grilled cheese|melt|club"),
  rule("wings", "food", "wing|tender|nugget"),
  rule("friedChicken", "food", "fried chicken|chicken fried|katsu|karaage|popcorn chicken"),
  rule("brisket", "food", "brisket|pulled pork|burnt end|smoked"),
  rule("steak", "food", "steak|ribeye|sirloin|filet|tenderloin|wagyu|prime rib|pork chop"),
  rule("ribs", "food", "rib|short rib"),
  rule("grill", "food", "bbq|barbecue|kebab|kabob|skewer|satay|sausage|tikka|tandoori|grilled"),
  rule("curry", "food", "curry|masala|korma|vindaloo|dal|daal|paneer|saag|nihari|karahi|haleem|butter chicken"),
  rule("soup", "food", "soup|bisque|chowder|stew|broth|congee|pozole|menudo|gumbo|hot pot|chili"),
  rule("fish", "food", "fish|salmon|tuna|cod|snapper|catfish|trout|halibut|bass|mahi|redfish|flounder"),
  rule("seafood", "food", "seafood|shrimp|prawn|crab|lobster|crawfish|oyster|scallop|clam|mussel|calamari|squid|octopus|ceviche"),
  rule("pancakes", "food", "pancake|waffle|french toast|crepe"),
  rule("salad", "food", "salad|slaw|caesar"),
  rule("bowl", "food", "bowl|poke"),
  rule("iceCream", "dessert", "ice cream|gelato|sundae|milkshake|shake|sorbet|float"),
  rule("donut", "dessert", "donut|doughnut|beignet|churro"),
  rule("cake", "dessert", "cake|cheesecake|brownie|cookie|flan|tres leches|pudding|tiramisu|cobbler|mousse|dessert|pastry|tart|custard|sopapilla|macaron|pie"),
  rule("boba", "drink", "boba|bubble tea|milk tea|tapioca"),
  rule("coffee", "drink", "coffee|latte|espresso|cappuccino|americano|mocha|cold brew|macchiato|cortado"),
  rule("icedTea", "drink", "tea|chai|matcha"),
  rule("soda", "drink", "soda|coke|cola|sprite|dr pepper|root beer|topo chico|fanta|soft drink|fountain drink|water"),
  rule("beer", "drink", "beer|lager|ipa|ale|pilsner|stout"),
  rule("wine", "drink", "wine|cabernet|chardonnay|pinot|merlot|sauvignon|prosecco|champagne|sangria|sake"),
  rule("cocktail", "drink", "cocktail|margarita|martini|mojito|old fashioned|paloma|negroni|punch|spritz|mule|whiskey|bourbon|tequila|mezcal|vodka|gin|rum|daiquiri"),
  rule("lemonade", "drink", "lemonade|limeade|agua fresca|horchata"),
  rule("smoothie", "drink", "smoothie"),
  rule("juice", "drink", "juice"),
  rule("eggs", "food", "egg|omelet|omelette|benedict|breakfast|migas|huevos|bacon|hash"),
  rule("fries", "food", "fries|fry|tots|onion ring|chips"),
  rule("chicken", "food", "chicken|duck|turkey"),
  rule("steak", "food", "beef|lamb"),
  rule("grill", "food", "pork|meat"),
  rule("bread", "food", "bread|biscuit|naan|tortilla|croissant|bagel|muffin|toast|baguette|cornbread|pretzel|roll"),
  rule("rice", "food", "rice"),
  rule("vegetables", "food", "vegetable|veggie|broccoli|green bean|bok choy|spinach|greens|cabbage|eggplant|mushroom|corn|okra|tofu|bean|potato|brussels|asparagus|cauliflower|kale"),
];

const DRINK_CATEGORY = /\b(?:beverage|drink|cocktail|tea|coffee|espresso|juice|smoothie|beer|wine|bar|bebida|alcoholic)s?\b/;
const DESSERT_CATEGORY = /\b(?:dessert|postre|sweet|shake|ice cream)s?\b/;

function normalize(text: string): string {
  return text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9']+/g, " ")
    .trim();
}

function matchPhoto(text: string, group: Group | null): PhotoKey | null {
  if (text === "") return null;
  for (const entry of RULES) {
    if (group !== null && entry.group !== group) continue;
    if (entry.pattern.test(text)) return entry.photo;
  }
  return null;
}

function categoryGroup(category: string): Group | null {
  if (DRINK_CATEGORY.test(category)) return "drink";
  if (DESSERT_CATEGORY.test(category)) return "dessert";
  return null;
}

/** True for a usable photo address; false for blank values and "/placeholder.svg"-style stand-ins. */
export function isRealImage(image: string | null | undefined): image is string {
  if (typeof image !== "string") return false;
  const value = image.trim();
  if (value === "" || /placeholder/i.test(value)) return false;
  return /^(?:https?:\/\/|\/)\S+$/i.test(value);
}

/** A photo that matches the menu category alone; used when a dish photo fails to load. */
export function getCategoryImageUrl(category?: string): string {
  const text = normalize(category ?? "");
  const group = categoryGroup(text);
  const photo = matchPhoto(text, group) ?? (group === "drink" ? "soda" : group === "dessert" ? "cake" : "plate");
  return photoUrl(photo);
}

/**
 * Returns `existingImage` when it is a real, non-placeholder image; otherwise a stock food photo
 * matched first to the dish name, then to its category.
 */
export function getDishImageUrl(
  itemName: string,
  category?: string,
  existingImage?: string | null,
): string {
  if (isRealImage(existingImage)) return existingImage.trim();
  const categoryText = normalize(category ?? "");
  // In a drinks or desserts section only drink or dessert photos fit ("Orange Chicken" vs "Orange Juice").
  const photo = matchPhoto(normalize(itemName), categoryGroup(categoryText));
  return photo ? photoUrl(photo) : getCategoryImageUrl(category);
}
