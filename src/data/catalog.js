export const categories = [
  { id: 'fruits', name: 'Fruits', emoji: '🍊', tone: 'peach' },
  { id: 'vegetables', name: 'Vegetables', emoji: '🥑', tone: 'green' },
  { id: 'dairy', name: 'Dairy & Eggs', emoji: '🥛', tone: 'blue' },
  { id: 'snacks', name: 'Snacks', emoji: '🍿', tone: 'yellow' },
  { id: 'beverages', name: 'Beverages', emoji: '🧃', tone: 'pink' },
  { id: 'bakery', name: 'Bakery', emoji: '🥐', tone: 'cream' },
  { id: 'personal-care', name: 'Personal Care', emoji: '🧴', tone: 'lavender' },
  { id: 'household', name: 'Household', emoji: '🧼', tone: 'mint' },
];

export const products = [
  { id: 'bananas', name: 'Fresh Bananas', detail: '6 pcs · farm fresh', category: 'fruits', price: 42, originalPrice: 55, emoji: '🍌', image: 'photo-1571771894821-ce9b6c11b08e' },
  { id: 'apples', name: 'Red Apples', detail: '4 pcs · crisp & juicy', category: 'fruits', price: 129, originalPrice: 160, emoji: '🍎', image: 'photo-1560806887-1e4cd0b6cbd6' },
  { id: 'oranges', name: 'Nagpur Oranges', detail: '4 pcs · sweet', category: 'fruits', price: 79, originalPrice: 95, emoji: '🍊', image: 'photo-1547514701-42782101795e' },
  { id: 'strawberries', name: 'Fresh Strawberries', detail: '250 g · sweet & juicy', category: 'fruits', price: 99, originalPrice: 120, emoji: '🍓', image: 'photo-1464965911861-746a04b4bca6' },
  { id: 'avocado', name: 'Avocado', detail: '1 pc · ready to eat', category: 'fruits', price: 89, emoji: '🥑', image: 'photo-1523049673857-eb18f1d7b578' },
  { id: 'tomatoes', name: 'Local Tomatoes', detail: '500 g · hand-picked', category: 'vegetables', price: 28, originalPrice: 35, emoji: '🍅', image: 'photo-1546094096-0df4bcaaa337' },
  { id: 'potatoes', name: 'Potatoes', detail: '1 kg · everyday pick', category: 'vegetables', price: 34, emoji: '🥔', image: 'photo-1518977676601-b53f82aba655' },
  { id: 'onions', name: 'Red Onions', detail: '1 kg · pantry staple', category: 'vegetables', price: 39, emoji: '🧅', image: 'photo-1508747703725-719777637510' },
  { id: 'spinach', name: 'Baby Spinach', detail: '200 g · washed & ready', category: 'vegetables', price: 45, originalPrice: 55, emoji: '🥬', image: 'photo-1576045057995-568f588f82fb' },
  { id: 'carrots', name: 'Sweet Baby Carrots', detail: '500 g · crisp & local', category: 'vegetables', price: 42, emoji: '🥕', image: 'photo-1445282768818-728615cc910a' },
  { id: 'milk', name: 'Amul Taaza Milk', detail: '1 L · toned milk', category: 'dairy', price: 59, emoji: '🥛', image: 'photo-1563636619-e9143da7973b' },
  { id: 'curd', name: 'Mother Dairy Curd', detail: '400 g · creamy', category: 'dairy', price: 40, originalPrice: 45, emoji: '🥣', image: 'photo-1488477181946-6428a0291777' },
  { id: 'eggs', name: 'Farm Fresh Eggs', detail: '6 pcs · protein rich', category: 'dairy', price: 54, emoji: '🥚', image: 'photo-1518569656558-1f25e69d93d7' },
  { id: 'paneer', name: 'Fresh Paneer', detail: '200 g · soft & fresh', category: 'dairy', price: 89, originalPrice: 105, emoji: '🧀', image: 'photo-1631452180519-c014fe946bc7' },
  { id: 'yogurt', name: 'Greek Style Yogurt', detail: '150 g · thick & creamy', category: 'dairy', price: 75, originalPrice: 90, emoji: '🥣', image: 'photo-1488477181946-6428a0291777' },
  { id: 'chips', name: "Lay's Classic Chips", detail: '52 g · salted', category: 'snacks', price: 20, emoji: '🥔', image: 'photo-1566478989037-eec170784d0b' },
  { id: 'biscuits', name: 'Good Day Biscuits', detail: '120 g · butter cookies', category: 'snacks', price: 30, originalPrice: 35, emoji: '🍪', image: 'photo-1558961363-fa8fdf82db35' },
  { id: 'maggi', name: 'Maggi Masala Noodles', detail: 'Pack of 2 · 140 g', category: 'snacks', price: 28, emoji: '🍜', image: 'photo-1569718212165-3a8278d5f624' },
  { id: 'chocolate', name: 'Dark Chocolate Bites', detail: '80 g · 55% cocoa', category: 'snacks', price: 89, emoji: '🍫', image: 'photo-1511381939415-e44015466834' },
  { id: 'coke', name: 'Coca-Cola', detail: '750 ml · chilled', category: 'beverages', price: 40, originalPrice: 45, emoji: '🥤', image: 'photo-1554866585-cd94860890b7' },
  { id: 'juice', name: 'Real Orange Juice', detail: '1 L · no added colour', category: 'beverages', price: 110, emoji: '🧃', image: 'photo-1600271886742-f049cd451bba' },
  { id: 'water', name: 'Himalayan Water', detail: '1 L · mineral water', category: 'beverages', price: 40, emoji: '💧', image: 'photo-1523362628745-0c100150b504' },
  { id: 'coffee', name: 'Cold Brew Coffee', detail: '250 ml · smooth & bold', category: 'beverages', price: 99, emoji: '🧋', image: 'photo-1495474472287-4d71bcdd2085' },
  { id: 'bread', name: 'Harvest Brown Bread', detail: '400 g · whole wheat', category: 'bakery', price: 48, originalPrice: 55, emoji: '🍞', image: 'photo-1509440159596-0249088772ff' },
  { id: 'croissant', name: 'Butter Croissant', detail: '2 pcs · freshly baked', category: 'bakery', price: 75, emoji: '🥐', image: 'photo-1555507036-ab1f4038808a' },
  { id: 'atta', name: 'Aashirvaad Atta', detail: '1 kg · whole wheat', category: 'household', price: 68, emoji: '🌾', image: 'photo-1509440159596-0249088772ff' },
  { id: 'rice', name: 'Daily Basmati Rice', detail: '1 kg · extra long grain', category: 'household', price: 119, originalPrice: 140, emoji: '🍚', image: 'photo-1586201375761-83865001e31c' },
  { id: 'granola', name: 'Crunchy Honey Granola', detail: '300 g · oats & honey', category: 'household', price: 145, originalPrice: 165, emoji: '🥣', image: 'photo-1574323347407-f5e1ad6d020b' },
  { id: 'soap', name: 'Gentle Bath Soap', detail: 'Pack of 3 · nourishing', category: 'personal-care', price: 99, emoji: '🧼', image: 'photo-1600857544200-b2f666a9a2ec' },
  { id: 'tissue', name: 'Soft Facial Tissues', detail: '100 pulls · 2-ply', category: 'personal-care', price: 65, originalPrice: 75, emoji: '🧻', image: 'photo-1583947215259-38e31be8751f' },
];

export function productImageUrl(image) {
  return `https://images.unsplash.com/${image}?auto=format&fit=crop&w=640&q=80`;
}
