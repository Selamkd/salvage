
export type Listing = { id: number; title: string; category: string; size: string; condition: string; price: number; area: string; seller: string; swap: boolean; photo?: string }

const row = (id: number, title: string, category: string, size: string, condition: string, price: number, area: string, seller: string, swap = true): Listing =>
  ({ id, title, category, size, condition, price, area, seller, swap })

export const LISTINGS: Listing[] = [
  row(1, 'Wool coat', 'Women', 'L', 'Very good', 2200, 'Arada', 'Hana'),
  row(2, 'Habesha kemis', 'Women', 'M', 'Worn once', 3200, 'Yeka', 'Selam'),
  row(3, 'Denim jacket', 'Men', 'M', 'Good', 1200, 'Bole', 'Dawit'),
  row(4, 'Leather jacket', 'Men', 'L', 'Good', 2800, 'Yeka', 'Abel', false),
  row(5, 'White sneakers', 'Shoes', '42', 'Good', 1800, 'Kirkos', 'Meron'),
  row(6, 'Leather handbag', 'Bags', 'One size', 'Very good', 2500, 'Lideta', 'Sara', false),
]

export const birr = (n: number) => `Br ${n.toLocaleString()}`
