export const featuredPhotos: Record<string, string> = {
  "Chicken Pan Fried Momo":"pan-momo", "Chicken Steamed Momo":"steamed-momo", "Chicken Lollipop":"lollipop", "Cold Coffee":"cold-coffee",
  "Chicken Biryani":"biryani", "Chicken Curry":"curry", "Paneer Butter Masala":"paneer",
  "Hakka Noodles":"noodles", "Pasta in White Sauce":"pasta",
  "Yellow Dal Tadka":"dal", "Mixed Vegetable Raita":"raita", "Green Salad":"salad",
  "Chilli Paneer":"chilli-paneer", "Chilli Chicken":"chilli-chicken", "Chocolate Ice Cream":"sundae", "Coffee":"cappuccino",
};

export function dishImage(name: string, category: string) {
  if (featuredPhotos[name]) return "/media/" + featuredPhotos[name] + ".webp";
  if (/^Extra\b/i.test(name)) return null;
  const text = name.toLowerCase();
  const styles: [RegExp, number][] = [
    [/bbq.*pizza/,4],[/chicken.*pizza/,3],[/corn.*pizza/,2],[/paneer.*pizza/,1],[/pizza/,0],
    [/momo/,30],[/cold drinks|masala soda/,25],[/lime soda/,26],[/blue lagoon/,27],[/mojito/,28],[/fish finger/,29],[/lollipop|drums of heaven/,31],[/nuggets/,32],[/cucumber salad/,33],[/omelette/,34],[/steamed rice|jeera rice/,35],[/mix veg|kadhai veg/,36],[/baby corn/,37],[/phirni/,38],[/brownie/,39],[/chicken manchurian/,40],[/\btea\b/,5],[/cold coffee/,7],[/coffee|hot chocolate/,6],[/lassi/,8],[/shake/,9],
    [/sandwich/,10],[/burger/,11],[/soup/,12],[/pakoda/,13],[/fries/,14],
    [/paneer.*tikka/,16],[/tikka|kabab|tandoori chicken/,15],[/roti|naan|kulcha|paratha/,19],
    [/biryani/,20],[/\bdal\b/,21],[/egg.*curry|egg masala/,22],[/fried rice/,23],[/ice cream/,24],
  ];
  const tile = styles.find(([pattern]) => pattern.test(text))?.[1];
  if (tile !== undefined) return "/media/dishes/" + tile + ".webp";
  if (category === "Pasta") return "/media/pasta.webp";
  if (category === "Salad & Raita") return "/media/" + (/raita/.test(text) ? "raita" : "salad") + ".webp";
  if (/noodles/.test(text)) return "/media/noodles.webp";
  if (category === "Indian Gravy · Non-Veg" && /chicken|murgh/.test(text)) return "/media/dishes/17.webp";
  if (category === "Indian Gravy · Veg" && /paneer/.test(text)) return "/media/dishes/18.webp";
  return null;
}


