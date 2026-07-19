export type Locale = "en" | "ar";
export type Product = {slug:string;name:Record<Locale,string>;category:string;type:string;destination:string;price:number;colors:string[];sizes:string[];badge:string;image:string;description:Record<Locale,string>};
export const products: Product[] = [
  {
    "slug": "kuwait-swim-short",
    "name": {
      "en": "The Kuwait Swim Short",
      "ar": "شورت سباحة الكويت"
    },
    "category": "men",
    "type": "swim-short",
    "destination": "Kuwait",
    "price": 35,
    "colors": [
      "Mediterranean Blue",
      "Sand"
    ],
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "badge": "Postcard No. 01",
    "image": "/images/products/kuwait.svg",
    "description": {
      "en": "A tailored quick-dry swim short inspired by bright Gulf mornings.",
      "ar": "شورت سباحة سريع الجفاف بقصة أنيقة مستوحاة من صباحات الخليج المشرقة."
    }
  },
  {
    "slug": "ibiza-swim-short",
    "name": {
      "en": "The Ibiza Swim Short",
      "ar": "شورت سباحة إيبيزا"
    },
    "category": "men",
    "type": "swim-short",
    "destination": "Ibiza",
    "price": 37,
    "colors": [
      "Faded Red",
      "Ivory"
    ],
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "badge": "New Arrival",
    "image": "/images/products/ibiza.svg",
    "description": {
      "en": "Made for long lunches, late swims and linen shirts.",
      "ar": "صُمم للغداء الطويل والسباحة المتأخرة وقمصان الكتان."
    }
  },
  {
    "slug": "portofino-swim-short",
    "name": {
      "en": "The Portofino Swim Short",
      "ar": "شورت سباحة بورتوفينو"
    },
    "category": "men",
    "type": "swim-short",
    "destination": "Portofino",
    "price": 39,
    "colors": [
      "Olive",
      "Cream"
    ],
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "badge": "Postcard No. 03",
    "image": "/images/products/portofino.svg",
    "description": {
      "en": "A refined marina-ready short with an easy elastic waist.",
      "ar": "شورت أنيق للمراسي بخصر مطاطي مريح."
    }
  },
  {
    "slug": "amalfi-swim-short",
    "name": {
      "en": "The Amalfi Swim Short",
      "ar": "شورت سباحة أمالفي"
    },
    "category": "men",
    "type": "swim-short",
    "destination": "Amalfi",
    "price": 38,
    "colors": [
      "Cobalt",
      "Terracotta"
    ],
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "badge": "Postcard No. 04",
    "image": "/images/products/amalfi.svg",
    "description": {
      "en": "Sun-faded color and a clean, compact vacation fit.",
      "ar": "ألوان باهتة بالشمس وقصة صيفية نظيفة ومريحة."
    }
  },
  {
    "slug": "capri-resort-short",
    "name": {
      "en": "The Capri Resort Short",
      "ar": "شورت كابري الصيفي"
    },
    "category": "women",
    "type": "resort-short",
    "destination": "Capri",
    "price": 32,
    "colors": [
      "Ivory",
      "Sea Glass"
    ],
    "sizes": [
      "XS",
      "S",
      "M",
      "L"
    ],
    "badge": "New Arrival",
    "image": "/images/products/capri-short.svg",
    "description": {
      "en": "A polished resort short with a curved side slit.",
      "ar": "شورت صيفي أنيق بفتحة جانبية منحنية."
    }
  },
  {
    "slug": "bodrum-resort-short",
    "name": {
      "en": "The Bodrum Resort Short",
      "ar": "شورت بودروم الصيفي"
    },
    "category": "women",
    "type": "resort-short",
    "destination": "Bodrum",
    "price": 33,
    "colors": [
      "Espresso",
      "Sand"
    ],
    "sizes": [
      "XS",
      "S",
      "M",
      "L"
    ],
    "badge": "Postcard No. 06",
    "image": "/images/products/bodrum-short.svg",
    "description": {
      "en": "Lightweight, sculpted and designed for hotel-to-beach days.",
      "ar": "خفيف ومحدد القصة لأيام تبدأ من الفندق وتنتهي على البحر."
    }
  },
  {
    "slug": "mykonos-resort-short",
    "name": {
      "en": "The Mykonos Resort Short",
      "ar": "شورت ميكونوس الصيفي"
    },
    "category": "women",
    "type": "resort-short",
    "destination": "Mykonos",
    "price": 34,
    "colors": [
      "Blue Tile",
      "Ivory"
    ],
    "sizes": [
      "XS",
      "S",
      "M",
      "L"
    ],
    "badge": "Postcard No. 07",
    "image": "/images/products/mykonos-short.svg",
    "description": {
      "en": "A clean resort silhouette with subtle destination print.",
      "ar": "قصة صيفية نظيفة بطبعة وجهة هادئة."
    }
  },
  {
    "slug": "st-tropez-resort-short",
    "name": {
      "en": "The Saint-Tropez Resort Short",
      "ar": "شورت سان تروبيه الصيفي"
    },
    "category": "women",
    "type": "resort-short",
    "destination": "Saint-Tropez",
    "price": 34,
    "colors": [
      "Faded Red",
      "Cream"
    ],
    "sizes": [
      "XS",
      "S",
      "M",
      "L"
    ],
    "badge": "Postcard No. 08",
    "image": "/images/products/sttropez-short.svg",
    "description": {
      "en": "A neat warm-weather short for cabanas and coast roads.",
      "ar": "شورت صيفي مرتب للكابانا والطرق الساحلية."
    }
  },
  {
    "slug": "amalfi-one-piece",
    "name": {
      "en": "The Amalfi One-Piece",
      "ar": "مايوه أمالفي قطعة واحدة"
    },
    "category": "women",
    "type": "one-piece",
    "destination": "Amalfi",
    "price": 48,
    "colors": [
      "Terracotta",
      "Ivory"
    ],
    "sizes": [
      "XS",
      "S",
      "M",
      "L"
    ],
    "badge": "New Arrival",
    "image": "/images/products/amalfi-one.svg",
    "description": {
      "en": "An asymmetric one-piece with restrained destination artwork.",
      "ar": "مايوه غير متماثل بطبعة وجهة هادئة ومدروسة."
    }
  },
  {
    "slug": "ibiza-one-piece",
    "name": {
      "en": "The Ibiza One-Piece",
      "ar": "مايوه إيبيزا قطعة واحدة"
    },
    "category": "women",
    "type": "one-piece",
    "destination": "Ibiza",
    "price": 49,
    "colors": [
      "Espresso",
      "Faded Red"
    ],
    "sizes": [
      "XS",
      "S",
      "M",
      "L"
    ],
    "badge": "Postcard No. 10",
    "image": "/images/products/ibiza-one.svg",
    "description": {
      "en": "A modern asymmetric suit with an old-hotel mood.",
      "ar": "مايوه غير متماثل بروح فنادق البحر القديمة."
    }
  },
  {
    "slug": "portofino-one-piece",
    "name": {
      "en": "The Portofino One-Piece",
      "ar": "مايوه بورتوفينو قطعة واحدة"
    },
    "category": "women",
    "type": "one-piece",
    "destination": "Portofino",
    "price": 50,
    "colors": [
      "Olive",
      "Sea Glass"
    ],
    "sizes": [
      "XS",
      "S",
      "M",
      "L"
    ],
    "badge": "Postcard No. 11",
    "image": "/images/products/portofino-one.svg",
    "description": {
      "en": "A refined one-piece inspired by quiet marina mornings.",
      "ar": "مايوه أنيق مستوحى من صباحات المرسى الهادئة."
    }
  },
  {
    "slug": "kuwait-one-piece",
    "name": {
      "en": "The Kuwait One-Piece",
      "ar": "مايوه الكويت قطعة واحدة"
    },
    "category": "women",
    "type": "one-piece",
    "destination": "Kuwait",
    "price": 48,
    "colors": [
      "Mediterranean Blue",
      "Sand"
    ],
    "sizes": [
      "XS",
      "S",
      "M",
      "L"
    ],
    "badge": "Postcard No. 12",
    "image": "/images/products/kuwait-one.svg",
    "description": {
      "en": "A confident clean-lined suit designed under the Gulf sun.",
      "ar": "مايوه بخطوط واثقة ونظيفة صُمم تحت شمس الخليج."
    }
  },
  {
    "slug": "grand-hotel-tote",
    "name": {
      "en": "The Grand Hotel Tote",
      "ar": "حقيبة الفندق الكبيرة"
    },
    "category": "accessories",
    "type": "tote",
    "destination": "Kuwait",
    "price": 29,
    "colors": [
      "Natural Canvas"
    ],
    "sizes": [
      "One Size"
    ],
    "badge": "Holiday Essential",
    "image": "/images/products/large-tote.svg",
    "description": {
      "en": "A roomy canvas tote for towels, books and the journey home.",
      "ar": "حقيبة كانفاس واسعة للمناشف والكتب ورحلة العودة."
    }
  },
  {
    "slug": "postcard-mini-tote",
    "name": {
      "en": "The Postcard Mini Tote",
      "ar": "حقيبة البطاقة الصغيرة"
    },
    "category": "accessories",
    "type": "tote",
    "destination": "Ibiza",
    "price": 18,
    "colors": [
      "Ivory",
      "Olive",
      "Blue",
      "Terracotta"
    ],
    "sizes": [
      "One Size"
    ],
    "badge": "4 Colours",
    "image": "/images/products/small-tote.svg",
    "description": {
      "en": "A compact everyday tote in four sun-faded colors.",
      "ar": "حقيبة يومية صغيرة بأربعة ألوان باهتة بالشمس."
    }
  },
  {
    "slug": "hotel-stripe-towel",
    "name": {
      "en": "The Hotel Stripe Beach Towel",
      "ar": "منشفة الشاطئ المخططة"
    },
    "category": "accessories",
    "type": "towel",
    "destination": "Portofino",
    "price": 22,
    "colors": [
      "Blue Stripe"
    ],
    "sizes": [
      "One Size"
    ],
    "badge": "Holiday Essential",
    "image": "/images/products/towel.svg",
    "description": {
      "en": "A generous beach towel inspired by old Mediterranean hotels.",
      "ar": "منشفة شاطئ كبيرة مستوحاة من فنادق البحر المتوسط القديمة."
    }
  }
] as Product[];
