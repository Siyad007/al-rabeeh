export interface MenuItem {
  id: number
  name: string
  arabicName: string
  price: string
  image: string
  description: string
  spiceLevel: 1 | 2 | 3
  popular: boolean
  tags: string[]
  calories?: string
}

export interface MenuCategory {
  id: string
  name: string
  arabicName: string
  icon: string
  description: string
  items: MenuItem[]
}

export const menuCategories: MenuCategory[] = [
  {
    id: 'chicken',
    name: 'Chicken Mandhi',
    arabicName: 'مندي الدجاج',
    icon: '🍗',
    description: 'Tender chicken slow-cooked with aromatic spices in the traditional underground oven',
    items: [
      {
        id: 1,
        name: 'Half Chicken Mandhi',
        arabicName: 'نصف دجاج مندي',
        price: '25 SAR',
        image: '/images/chicken-mandhi.png',
        description: 'Succulent half chicken marinated in our secret blend of 14 spices, slow-cooked over fragrant saffron rice',
        spiceLevel: 2,
        popular: true,
        tags: ['Signature', 'Best Seller'],
        calories: '680 kcal',
      },
      {
        id: 2,
        name: 'Full Chicken Mandhi',
        arabicName: 'دجاج مندي كامل',
        price: '45 SAR',
        image: '/images/chicken-mandhi.png',
        description: 'Whole chicken marinated for 24 hours in traditional Yemeni spices, perfect for sharing',
        spiceLevel: 2,
        popular: true,
        tags: ['Family Size', 'Sharing'],
        calories: '1240 kcal',
      },
      {
        id: 3,
        name: 'Chicken Kabsa',
        arabicName: 'كبسة دجاج',
        price: '28 SAR',
        image: '/images/chicken-mandhi.png',
        description: 'Classic Saudi kabsa with chicken and fragrant long-grain rice cooked in tomato-spice broth',
        spiceLevel: 2,
        popular: false,
        tags: ['Traditional'],
        calories: '720 kcal',
      },
    ],
  },
  {
    id: 'fahm',
    name: 'Al-Fahm (Charcoal)',
    arabicName: 'الفحم',
    icon: '🔥',
    description: 'Charcoal-grilled perfection — smoky, bold, and unforgettable',
    items: [
      {
        id: 4,
        name: 'Chicken Al-Fahm',
        arabicName: 'دجاج الفحم',
        price: '30 SAR',
        image: '/images/chicken-mandhi.png',
        description: 'Whole chicken grilled over live charcoal, charred to perfection with our house marinade and smoky flavour',
        spiceLevel: 3,
        popular: true,
        tags: ['Premium', 'Charcoal', 'Signature'],
        calories: '890 kcal',
      },
      {
        id: 5,
        name: 'Half Fahm',
        arabicName: 'نصف فحم',
        price: '18 SAR',
        image: '/images/chicken-mandhi.png',
        description: 'Half charcoal chicken, perfect for a satisfying solo meal with our signature sauces',
        spiceLevel: 2,
        popular: false,
        tags: ['Charcoal'],
        calories: '480 kcal',
      },
    ],
  },
  {
    id: 'lamb',
    name: 'Lamb & Goat',
    arabicName: 'لحم وغنم',
    icon: '🐐',
    description: 'Premium slow-cooked meat that melts in your mouth',
    items: [
      {
        id: 6,
        name: 'Lamb Mandhi',
        arabicName: 'مندي لحم',
        price: '65 SAR',
        image: '/images/lamb-mandhi.png',
        description: 'Premium lamb shank slow-cooked for 6 hours until it falls off the bone, served on a bed of spiced basmati rice',
        spiceLevel: 1,
        popular: true,
        tags: ['Elite', 'Must Try'],
        calories: '920 kcal',
      },
      {
        id: 7,
        name: 'Mutton Mandhi',
        arabicName: 'مندي غنم',
        price: '60 SAR',
        image: '/images/lamb-mandhi.png',
        description: 'Fresh local mutton cooked in the traditional pit with aromatic spices and saffron',
        spiceLevel: 1,
        popular: false,
        tags: ['Traditional'],
        calories: '880 kcal',
      },
    ],
  },
]
