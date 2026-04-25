export interface Testimonial {
  id: number
  name: string
  arabicName: string
  role: string
  initials: string
  avatarColor: string
  rating: number
  text: string
  arabicText: string
  location: string
  date: string
  verified: boolean
}

export const testimonials: Testimonial[] = [
  {
    id: 1,
    name: 'Ahmed Al-Salem',
    arabicName: 'أحمد السالم',
    role: 'Food Enthusiast',
    initials: 'AS',
    avatarColor: 'from-amber-600 to-yellow-500',
    rating: 5,
    text: 'The best Mandhi I have ever tasted in my life. The chicken is incredibly tender, falls right off the bone, and the rice is perfectly spiced with saffron. Al-Rabeeh has become my entire family\'s absolute favorite restaurant. We visit every week without fail!',
    arabicText: 'أفضل مندي تذوقته في حياتي. الدجاج طري بشكل لا يصدق ويتساقط عن العظم، والأرز متبل بشكل مثالي بالزعفران. أصبح الربيح المطعم المفضل لعائلتي بأكملها.',
    location: 'Riyadh',
    date: '2 weeks ago',
    verified: true,
  },
  {
    id: 2,
    name: 'Fatima Al-Dosari',
    arabicName: 'فاطمة الدوسري',
    role: 'Regular Customer',
    initials: 'FD',
    avatarColor: 'from-rose-600 to-pink-500',
    rating: 5,
    text: 'Authentic taste, excellent service, and a beautiful ambiance. The Al-Fahm is my absolute favorite dish — the smoky charcoal flavor is unmatched anywhere in Jeddah. The staff are always warm and welcoming. Highly recommended to everyone!',
    arabicText: 'طعم أصيل، خدمة ممتازة، وأجواء رائعة. الفحم هو طبقي المفضل بالتأكيد — نكهة الفحم لا مثيل لها في جدة. الطاقم دائماً دافئ ومرحب.',
    location: 'Jeddah',
    date: '1 month ago',
    verified: true,
  },
  {
    id: 3,
    name: 'Mohammed bin Khalid',
    arabicName: 'محمد بن خالد',
    role: 'Food Blogger · 120K Followers',
    initials: 'MK',
    avatarColor: 'from-emerald-600 to-teal-500',
    rating: 5,
    text: 'As a professional food blogger who has reviewed hundreds of restaurants across Saudi Arabia, Al-Rabeeh Mandhi genuinely stands out. The quality, consistency, and attention to detail in every dish is remarkable. The Lamb Mandhi is a masterpiece — 10 out of 10.',
    arabicText: 'كمدوّن طعام محترف راجعت مئات المطاعم في المملكة، الربيح مندي يتميز فعلاً. الجودة والثبات والاهتمام بكل تفصيل في كل طبق أمر رائع. خروف مندي تحفة فنية.',
    location: 'Dammam',
    date: '3 weeks ago',
    verified: true,
  },
  {
    id: 4,
    name: 'Sara Al-Otaibi',
    arabicName: 'سارة العتيبي',
    role: 'Business Owner',
    initials: 'SO',
    avatarColor: 'from-violet-600 to-purple-500',
    rating: 5,
    text: 'I often host business lunches and client dinners, and Al-Rabeeh is my go-to choice every single time. The premium private dining experience and the exceptional quality of the food always impresses my guests. The Whole Lamb Mandhi for large groups is just extraordinary.',
    arabicText: 'كثيراً ما أستضيف غدايات عمل وعشاء مع العملاء، والربيح هو اختياري الأول دائماً. جودة الطعام وتجربة الضيافة تبهر ضيوفي في كل مرة.',
    location: 'Riyadh',
    date: '5 days ago',
    verified: true,
  },
  {
    id: 5,
    name: 'Khalid Al-Rashidi',
    arabicName: 'خالد الراشدي',
    role: 'Chef & Culinary Expert',
    initials: 'KR',
    avatarColor: 'from-orange-600 to-red-500',
    rating: 5,
    text: 'From a culinary professional\'s perspective, Al-Rabeeh Mandhi executes the traditional Mandhi technique with exceptional skill. The underground cooking method, spice ratios, and timing are all perfectly calibrated. This is authentic, masterful cooking that honors the heritage.',
    arabicText: 'من منظور طاهٍ محترف، ينفذ الربيح مندي أسلوب المندي التقليدي بمهارة استثنائية. طريقة الطهي التحتي ونسب التوابل والتوقيت مُعايَرة بشكل مثالي.',
    location: 'Jeddah',
    date: '2 months ago',
    verified: true,
  },
]
