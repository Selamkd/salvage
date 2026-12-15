
export type Listing = {
  id: number
  title: string
  price: number
  area: string
  category: 'Clothes' | 'Shoes' | 'Bags' | 'Accessories' | 'Kids' | 'Home'
  size?: string
  condition: 'New' | 'Like new' | 'Good' | 'Fair'
  swap: boolean
  wants?: string
}

export const LISTINGS: Listing[] = [
  { id: 1, title: 'Denim jacket', price: 1200, area: 'Bole', category: 'Clothes', size: 'M', condition: 'Like new', swap: true, wants: 'sneakers, size 42' },
  { id: 2, title: 'White sneakers', price: 1800, area: 'Kirkos', category: 'Shoes', size: '42', condition: 'Good', swap: true, wants: 'a jacket, size L' },
  { id: 3, title: 'Leather handbag', price: 2500, area: 'Yeka', category: 'Bags', condition: 'Like new', swap: false },
  { id: 4, title: 'Habesha kemis', price: 3200, area: 'Arada', category: 'Clothes', size: 'S', condition: 'New', swap: true, wants: 'another kemis, any size' },
  { id: 5, title: 'Vintage sunglasses', price: 600, area: 'Lideta', category: 'Accessories', condition: 'Good', swap: false },
  { id: 6, title: 'Wool coat', price: 2200, area: 'Bole', category: 'Clothes', size: 'L', condition: 'Good', swap: true, wants: 'a leather bag' },
  { id: 7, title: 'Kids rain boots', price: 450, area: 'Nifas Silk-Lafto', category: 'Kids', size: '28', condition: 'Like new', swap: true, wants: 'kids shoes, size 30' },
  { id: 8, title: 'Woven basket set', price: 900, area: 'Kolfe Keranio', category: 'Home', condition: 'New', swap: false },
]
