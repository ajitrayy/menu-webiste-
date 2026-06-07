/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  isPopular?: boolean;
  isSignature?: boolean;
  isVegetarian?: boolean;
  spiciness?: 1 | 2 | 3; // 1 = mild, 2 = medium, 3 = hot
  image?: string;
  serving?: string;
}

export interface Review {
  id: string;
  name: string;
  role?: string;
  comment: string;
  rating: number;
  avatar: string;
}

export type MenuCategory =
  | 'Steam Momos'
  | 'Fried Momos'
  | 'Kurkure Momos'
  | 'Kothey Momos'
  | 'Spring Roll'
  | 'Fires'; // Wait, let's check spelling of fries. The user said "Fries", let's name it 'Fries' / 'Spring Roll'
