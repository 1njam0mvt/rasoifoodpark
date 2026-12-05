export type MenuEntry = {
  name: string;
  price: number | null;
  description?: string;
  variants?: { name: string; price: number }[];
  vegetarian?: boolean;
};

export type MenuSection = {
  name: string;
  items: MenuEntry[];
};
