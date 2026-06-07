/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { MenuItem, Review } from './types';

export const CATEGORIES = [
  'Kothey Momos', // Signature category first!
  'Steam Momos',
  'Fried Momos',
  'Kurkure Momos',
  'Spring Roll',
  'Fries'
] as const;

export const MENU_ITEMS: MenuItem[] = [
  // --- KOTHEY MOMOS ---
  {
    id: 'kothey-veg',
    name: 'Vegetable Heritage Kothey Momo',
    description: 'Fresh local mountain greens, minced paneer, and wild ginger. Pan-fried on one side to golden crispness while remaining delightfully steamed on top.',
    price: 90,
    isSignature: true,
    isVegetarian: true,
    serving: '8 Pcs',
    spiciness: 1
  },
  {
    id: 'kothey-chicken',
    name: 'Classic Chicken Kothey Momo',
    description: 'Tender chicken thighs minced with garlic, onion, and secret Himalayan organic spice blend, pan-fried to perfection on one side for that legendary dual-texture.',
    price: 120,
    isSignature: true,
    isVegetarian: false,
    serving: '8 Pcs',
    spiciness: 1
  },
  {
    id: 'kothey-paneer',
    name: 'Saffron Paneer Kothey Momo',
    description: 'Cottage cheese marinated in saffron-infused warm spices and freshly crushed black cardamom, crisp-seared. Signature recipe.',
    price: 110,
    isSignature: true,
    isVegetarian: true,
    serving: '8 Pcs',
    spiciness: 1
  },

  // --- STEAM MOMOS ---
  {
    id: 'steam-veg',
    name: 'Himalayan Garden Steam Momo',
    description: 'Delicate handmade dough pockets stuffed with finely chopped winter cabbage, carrots, sweet corn, and garden herbs, served with our signature sesame-tomato chutney.',
    price: 60,
    isVegetarian: true,
    serving: '8 Pcs'
  },
  {
    id: 'steam-chicken',
    name: 'Kathmandu Spiced Chicken Steam Momo',
    description: 'Authentic Kathmandu-style steamed dumpling filled with aromatic spiced chicken, dripping with succulent broth. Served with dynamic yellow chili achar.',
    price: 90,
    isVegetarian: false,
    serving: '8 Pcs',
    spiciness: 2
  },
  {
    id: 'steam-paneer',
    name: 'Mountain Cheese & Spinach Steam Momo',
    description: 'Rich local yak-inspired cottage cheese mixed with wilted baby spinach and a touch of roasted hemp seed oil. Utterly warm and comforting.',
    price: 80,
    isVegetarian: true,
    serving: '8 Pcs'
  },

  // --- FRIED MOMOS ---
  {
    id: 'fried-veg',
    name: 'Crispy Veg Alpine Fried Momo',
    description: 'Our traditional vegetable garden momos deep-fried to a glorious dark-amber crunch. Served with fiery roasted red pepper salsa.',
    price: 70,
    isVegetarian: true,
    serving: '8 Pcs',
    spiciness: 2
  },
  {
    id: 'fried-chicken',
    name: 'Golden Spiced Chicken Fried Momo',
    description: 'Savoury spiced chicken dumpling deep-fried till flaky on the outside and wonderfully juicy inside. Perfect for sharing.',
    price: 100,
    isVegetarian: false,
    serving: '8 Pcs',
    spiciness: 2
  },
  {
    id: 'fried-paneer',
    name: 'Golden Spiced Paneer Fried Momo',
    description: 'Savoury spiced cottage cheese dumpling deep-fried till flaky on the outside and wonderfully juicy inside. Perfect for sharing.',
    price: 90,
    isVegetarian: false,
    serving: '8 Pcs',
    spiciness: 2
  },

  // --- KURKURE MOMOS ---
  {
    id: 'kurkure-chicken',
    name: 'Himalayan Crunch Kurkure Chicken Momo',
    description: 'Juicy chicken momos double-coated with our secret spiced cornflake batter, fried to an extreme, satisfying crunch. Garnished with Nepalese Chat Masala.',
    price: 120,
    isPopular: true,
    isVegetarian: false,
    serving: '8 Pcs',
    spiciness: 2
  },
  {
    id: 'kurkure-veg',
    name: 'Alpine Crunch Kurkure Vegetable Momo',
    description: 'Finely grated vegetable momos enveloped in a dramatic crunchy shell, seasoned with roasted cumin and dried wild peppers. Exceptional crunch.',
    price: 90,
    isVegetarian: true,
    serving: '8 Pcs',
    spiciness: 2
  },

  {
    id: 'kurkure-paneer',
    name: 'Alpine Crunch Kurkure Paneer Momo',
    description: 'Finely grated paneer momos enveloped in a dramatic crunchy shell, seasoned with roasted cumin and dried wild peppers. Exceptional crunch.',
    price: 110,
    isVegetarian: true,
    serving: '8 Pcs',
    spiciness: 2
  },

  // --- SPRING ROLL ---
  {
    id: 'spring-veg',
    name: 'Golden Himalayan Spring Roll',
    description: 'Shredded cabbage, carrots, organic bamboo shoots, and glass noodles sautéed in premium sesame oil, rolled in a paper-thin pastry and fried to light gold.',
    price: 70,
    isVegetarian: true,
    serving: '3 Rolls'
  },
  {
    id: 'spring-chicken',
    name: 'Kathmandu Street Chicken Spring Roll',
    description: 'Fingers of chicken breast stir-fried with scallions, green chili paste, and Schezwan garlic spice, wrapped in a crispy roll.',
    price: 100,
    isVegetarian: false,
    serving: '3 Rolls',
    spiciness: 2
  },

  {
    id: 'spring-paneer',
    name: 'Kathmandu Street Paneer Spring Roll',
    description: 'Fingers of paneer stir-fried with scallions, green chili paste, and Schezwan garlic spice, wrapped in a crispy roll.',
    price: 90,
    isVegetarian: true,
    serving: '3 Rolls',
    spiciness: 2
  },

  // --- FRIES ---
  {
    id: 'fries-plane',
    name: 'Nepalese Chili & Garlic Golden Fries',
    description: 'Hand-cut fresh potato fingers tossed in our homemade chili garlic oil, fresh green spring onion, and garnished with roasted Sichuan pepper salt.',
    price: 70,
    isVegetarian: true,
    serving: 'Platter',
    spiciness: 2
  },
  {
    id: 'fries-cheese',
    name: 'Himalayan Wild Thyme & Cheese Fries',
    description: 'Crisp rustic potatoes dusted with dried wild thyme (Jimbu), drizzled with melted warm local cheese sauce and roasted garlic bits.',
    price: 110,
    isVegetarian: true,
    serving: 'Platter'
  },

  {
    id: 'fries-periperi',
    name: 'Himalayan Wild Thyme & Cheese Fries',
    description: 'Crisp rustic potatoes dusted with dried wild thyme (Jimbu), drizzled with melted warm local cheese sauce and roasted garlic bits.',
    price: 90,
    isVegetarian: true,
    serving: 'Platter'
  },
];

export const REVIEWS: Review[] = [

  {
    id: 'rev-4',
    name: 'Ajit Ray',
    role: 'Food vlogger',
    comment: 'Hands down, best Momos! The vegetable heritage kothey momos are incredible. Paneer filling is spiced masterfully, not overly sweet. Heavy recommendation for anyone looking for the premium vintage diner experience.',
    rating: 5,
    avatar: 'https://i.ibb.co/Csp7vY9j/Whats-App-Image-2026-06-08-at-2-15-23-AM.jpg'
  },

  {
    id: 'rev-1',
    name: 'Anjali singh',
    role: 'Food Vlogger',
    comment: 'The Chicken Kothey Momos took me straight back to Kathmandu! One bite of that perfectly pan-seared crispy bottom and the explosion of spices made my heart skip a beat. Absolutely stunning visual decor and high-end service.',
    rating: 5,
    avatar: 'https://i.ibb.co/JjxYxhWC/Whats-App-Image-2026-06-08-at-1-19-22-AM.jpg'
  },
  {
    id: 'rev-2',
    name: 'Anisha Sharma',
    role: 'Traveler & Food Enthusiast',
    comment: 'Undoubtedly the most genuine, delicious momos in town. The Antique Cream and Maroon branding matches their premium food. The Kurkure momos are crunchy, and the wild ginger tea is incredibly heartwarming.',
    rating: 5,
    avatar: 'https://i.ibb.co/d0GB2TRN/Whats-App-Image-2026-06-08-at-1-19-23-AM.jpg'
  },
  {
    id: 'rev-3',
    name: 'Aman Chaudhary',
    role: 'Himalayan Culinary Society',
    comment: 'Authentic preparation with handmade, delicate wrapping. They use Jimbu wild thyme flavor in cheese fries which is very rare and traditional! Kothey Cart is truly an authentic slice of the Himalayas.',
    rating: 5,
    avatar: 'https://i.ibb.co/dwTDdBSk/Whats-App-Image-2026-06-08-at-1-25-00-AM.jpg'
  },
  {
    id: 'rev-5',
    name: 'Kashish Saiwach',
    role: 'Food vlogger',
    comment: 'Hands down, best Momos! The vegetable heritage kothey momos are incredible. Paneer filling is spiced masterfully, not overly sweet. Heavy recommendation for anyone looking for the premium vintage diner experience.',
    rating: 5,
    avatar: 'https://i.ibb.co/cSszTYs3/Whats-App-Image-2026-06-08-at-2-24-37-AM.jpg'
  }
];
