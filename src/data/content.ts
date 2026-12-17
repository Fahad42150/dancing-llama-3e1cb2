import {
  ShoppingCart,
  Settings,
  BookOpen,
  Package,
  ShoppingBag,
  ClipboardList,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

export interface StoreItem {
  id: string;
  name: string;
  category: string;
  description: string;
  image: string;
  liveUrl?: string;
}

export interface ServiceItem {
  id: string;
  icon: LucideIcon;
  title: string;
  description: string;
  features: string[];
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  location?: string;
  avatar: string;
  rating: number;
  text: string;
  verified?: boolean;
}

export const stores: StoreItem[] = [
  {
    id: 'store-1',
    name: 'WU SOFTBALL',
    category: 'InkSoft · Sports team',
    description: "In FJX Studio’s USA portfolio, WU SOFTBALL is presented as a sports team storefront. The relevant store-management work includes team apparel listings, garment sizes and colors, approved price updates, and supplied team-logo placement, helping keep apparel listings clear and consistent.",
    image: '/portfolio/wu-softball.webp',
    liveUrl: 'https://stores.inksoft.com/wusoftball/shop/home',
  },
  {
    id: 'store-2',
    name: 'DBG BASKETBALL',
    category: 'InkSoft · Sports team',
    description: "The DBG BASKETBALL entry highlights a sports team store in FJX Studio’s USA portfolio. These are core catalog tasks for custom-apparel eCommerce: uniform and spirit-wear catalog entries, product variants, price mapping, and artwork alignment.",
    image: '/portfolio/dbg-basketball.webp',
    liveUrl: 'https://shop.arelistores.com/dbg_basketball/shop/home',
  },
  {
    id: 'store-3',
    name: 'TRUCKER THOUGH',
    category: 'InkSoft · Print-on-Demand',
    description: "TRUCKER THOUGH is one of the custom-apparel organization storefront examples featured in FJX Studio’s USA portfolio. This kind of storefront benefits from accurate product data, including store catalog organization, product images, option details, and client-approved branding placement.",
    image: '/portfolio/truck.webp',
    liveUrl: 'https://stores.inksoft.com/truck/shop/',
  },
  {
    id: 'store-4',
    name: 'TAYLOR MADE FARM',
    category: 'InkSoft · Corporate',
    description: "This USA portfolio entry features TAYLOR MADE FARM, a equestrian or agricultural organization merchandise store. For this store category, useful eCommerce support can involve club merchandise listings, garment options, approved price updates, and supplied club-logo placement, according to the store’s requirements.",
    image: '/portfolio/taylormadefarm.webp',
    liveUrl: 'https://stores.inksoft.com/taylormadefarm/shop/home',
  },
  {
    id: 'store-5',
    name: 'BETH CENTER SKI CLUB',
    category: 'InkSoft · Club',
    description: "FJX Studio’s portfolio includes BETH CENTER SKI CLUB as a sports team eCommerce example for the USA market. For apparel teams and organizations, FJX Studio provides support with uniform and spirit-wear catalog entries, product variants, price mapping, and artwork alignment as part of its InkSoft store-management services.",
    image: '/portfolio/bethcentercheer.webp',
    liveUrl: 'https://stores.inksoft.com/bethcentercheer/shop/home',
  },
  {
    id: 'store-6',
    name: 'FALCON GYMNASTICS',
    category: 'InkSoft · Fundraising',
    description: "The dance or performing-arts store for FALCON GYMNASTICS appears in FJX Studio’s portfolio of USA-market projects. The service focus is practical store administration, including dance merchandise uploads, size and color details, price updates, and artwork alignment, rather than generic storefront setup claims.",
    image: '/portfolio/falcon.webp',
    liveUrl: 'https://stores.inksoft.com/FalconGymnastics/shop/home',
  },
  {
    id: 'store-extra-2',
    name: 'FAIRPORT CREW CLUB',
    category: 'InkSoft · Store Activation',
    description: "As a USA portfolio example, FAIRPORT CREW CLUB represents a club or association online storefront. The portfolio context is relevant to InkSoft operations such as club merchandise listings, garment options, approved price updates, and supplied club-logo placement.",
    image: '/portfolio/fairport-crew-club.webp',
    liveUrl: 'https://stores.inksoft.com/fairport_crew_club/shop/home',
  },
  {
    id: 'store-extra-3',
    name: 'RIO RANCHO BASEBALL & SOFTBALL',
    category: 'InkSoft · Sports Store',
    description: "FJX Studio showcases RIO RANCHO BASEBALL & SOFTBALL among its USA portfolio examples of sports team stores. Typical support for this type of store includes uniform and spirit-wear catalog entries, product variants, price mapping, and artwork alignment, with changes based on the client’s approved product information.",
    image: '/portfolio/rio-rancho-baseball-softball.webp',
    liveUrl: 'https://stores.inksoft.com/rioranchobaseballsoftball/shop/home',
  },
  {
    id: 'store-extra-4',
    name: 'CAT TAILS PUPPY PAWS',
    category: 'InkSoft · Community Store',
    description: "In FJX Studio’s USA portfolio, CAT TAILS PUPPY PAWS is presented as a community organization storefront. FJX Studio’s related services cover community-store product uploads, catalog organization, and placement of supplied logos or artwork, with product details organized for customers shopping online.",
    image: '/portfolio/cat-tails-puppy-paws.webp',
    liveUrl: 'https://stores.inksoft.com/cat_tails_puppy_paws/shop/home',
  },
  {
    id: 'store-extra-5',
    name: 'FORGED',
    category: 'InkSoft · Apparel Store',
    description: "The FORGED entry highlights a custom-apparel organization store in FJX Studio’s USA portfolio. FJX Studio helps apparel businesses manage details such as product catalog entries, garment options, approved price mapping, and supplied logo or artwork placement across their online catalogs.",
    image: '/portfolio/forged-apparel-store.webp',
    liveUrl: 'https://stores.inksoft.com/forged/shop/home',
  },
  {
    id: 'store-extra-6',
    name: 'WHEELING LIGHTNINGBIRDS HOCKEY',
    category: 'InkSoft · Hockey Team',
    description: "WHEELING LIGHTNINGBIRDS HOCKEY is one of the sports team storefront examples featured in FJX Studio’s USA portfolio. The relevant store-management work includes uniform and spirit-wear catalog entries, product variants, price mapping, and artwork alignment, helping keep apparel listings clear and consistent.",
    image: '/portfolio/wheeling-lightningbirds-hockey.webp',
    liveUrl: 'https://stores.inksoft.com/WheelingLightningbirdsHockey/shop/home',
  },
  {
    id: 'store-extra-7',
    name: 'ALBUQUERQUE FIRE RESCUE',
    category: 'InkSoft · Organization Store',
    description: "This USA portfolio entry features ALBUQUERQUE FIRE RESCUE, a public-service organization merchandise store. These are core catalog tasks for custom-apparel eCommerce: branded apparel uploads, product information checks, and placement of supplied organization graphics.",
    image: '/portfolio/albuquerque-fire-rescue.webp',
    liveUrl: 'https://stores.inksoft.com/ABQfirerescue/shop/home',
  },
  {
    id: 'store-extra-8',
    name: 'Albany Law School Women’s Rugby',
    category: 'eCommerce Project',
    description: "FJX Studio’s portfolio includes Albany Law School Women’s Rugby as a sports team eCommerce example for the USA market. This kind of storefront benefits from accurate product data, including team apparel listings, garment sizes and colors, approved price updates, and supplied team-logo placement.",
    image: 'https://drive.google.com/thumbnail?id=1z5BybR4x-qyv4OYvohRYkosFPeZOGuGg&sz=w1200',
    liveUrl: 'https://stores.inksoft.com/AlbanyLawSchoolWomensRugby/shop/home',
  },
  {
    id: 'store-extra-9',
    name: 'Baker Elementary School — Corporate Store',
    category: 'eCommerce Project',
    description: "The school or education store for Baker Elementary School — Corporate Store appears in FJX Studio’s portfolio of USA-market projects. For this store category, useful eCommerce support can involve student and staff apparel catalog entries, product variants, price updates, and school-brand artwork alignment, according to the store’s requirements.",
    image: 'https://drive.google.com/thumbnail?id=1VG7kuL3e3v-lc2SqQT5cZ9LtMs4SgmHO&sz=w1200',
    
  },
  {
    id: 'store-extra-10',
    name: 'Baker Elementary School — Seasonal Store',
    category: 'eCommerce Project',
    description: "As a USA portfolio example, Baker Elementary School — Seasonal Store represents a school or education online storefront. For apparel teams and organizations, FJX Studio provides support with school merchandise uploads, size and color details, catalog organization, and approved logo placement as part of its InkSoft store-management services.",
    image: 'https://drive.google.com/thumbnail?id=12DGFKu5kdEkkIdmky4rtRXcoPFNeVFSb&sz=w1200',
    
  },
  {
    id: 'store-extra-11',
    name: 'B&P Brothers & Sisters — Team Store',
    category: 'eCommerce Project',
    description: "FJX Studio showcases B&P Brothers & Sisters — Team Store among its USA portfolio examples of sports team stores. The service focus is practical store administration, including team apparel listings, garment sizes and colors, approved price updates, and supplied team-logo placement, rather than generic storefront setup claims.",
    image: 'https://drive.google.com/thumbnail?id=1kZLiFkUv6MUE8OQ3iTPhc6dYekZHAiIp&sz=w1200',
    
  },
  {
    id: 'store-extra-12',
    name: 'B&P Brothers & Sisters — Fundraiser',
    category: 'eCommerce Project',
    description: "In FJX Studio’s USA portfolio, B&P Brothers & Sisters — Fundraiser is presented as a club or association storefront. The portfolio context is relevant to InkSoft operations such as member apparel catalog entries, product variants, price mapping, and artwork coordination.",
    image: 'https://drive.google.com/thumbnail?id=1A4jI6jT0H8hOPNsKK4VR_DbuQR8XOYB6&sz=w1200',
    
  },
  {
    id: 'store-extra-13',
    name: 'BC Highlands Farm',
    category: 'eCommerce Project',
    description: "The BC Highlands Farm entry highlights a equestrian or agricultural organization store in FJX Studio’s USA portfolio. Typical support for this type of store includes clubwear uploads, product data organization, size and color options, and approved logo placement, with changes based on the client’s approved product information.",
    image: 'https://drive.google.com/thumbnail?id=1s8d4MghK3GzG1mkjM4KojHKsGEf3QQqb&sz=w1200',
    
  },
  {
    id: 'store-extra-14',
    name: 'Boston Spurs Supporters Club',
    category: 'InkSoft Storefront',
    description: "Boston Spurs Supporters Club is one of the club or association storefront examples featured in FJX Studio’s USA portfolio. Its public storefront uses Big Cartel; this entry demonstrates FJX Studio’s broader eCommerce catalog-support experience rather than an InkSoft build.",
    image: 'https://drive.google.com/thumbnail?id=1J4_HgQtEdyrGyiAJeJO44cWT8ptpk-ow&sz=w1200',
    liveUrl: 'https://bssc.bigcartel.com/',
  },
  {
    id: 'store-extra-15',
    name: 'Bowling Green RFC',
    category: 'eCommerce Project',
    description: "This USA portfolio entry features Bowling Green RFC, a club or association merchandise store. FJX Studio helps apparel businesses manage details such as member apparel catalog entries, product variants, price mapping, and artwork coordination across their online catalogs.",
    image: 'https://drive.google.com/thumbnail?id=1OEXKDERC1oHjQZZZGhILBY4ovw0gNuC_&sz=w1200',
    
  },
  {
    id: 'store-extra-16',
    name: 'Bowman Elementary School',
    category: 'eCommerce Project',
    description: "FJX Studio’s portfolio includes Bowman Elementary School as a school or education eCommerce example for the USA market. The relevant store-management work includes school merchandise uploads, size and color details, catalog organization, and approved logo placement, helping keep apparel listings clear and consistent.",
    image: 'https://drive.google.com/thumbnail?id=1B0HM77d0VzPhpl76wV2RvDWZfrw-2_4l&sz=w1200',
    
  },
  {
    id: 'store-extra-17',
    name: 'Boyce Middle School',
    category: 'eCommerce Project',
    description: "The school or education store for Boyce Middle School appears in FJX Studio’s portfolio of USA-market projects. These are core catalog tasks for custom-apparel eCommerce: school spirit-wear listings, garment options, approved pricing, and supplied school-logo placement.",
    image: 'https://drive.google.com/thumbnail?id=1CDMJV27HMoP1JinF10665fA6D7nHj2Om&sz=w1200',
    liveUrl: 'https://stores.inksoft.com/BoyceMiddleSchool/shop/home',
  },
  {
    id: 'store-extra-18',
    name: 'CAHS Soccer',
    category: 'eCommerce Project',
    description: "As a USA portfolio example, CAHS Soccer represents a sports team online storefront. This kind of storefront benefits from accurate product data, including uniform and spirit-wear catalog entries, product variants, price mapping, and artwork alignment.",
    image: 'https://drive.google.com/thumbnail?id=1jbMW6PuDeeScI0ZpH3YaYl5q_uIifYcK&sz=w1200',
    
  },
  {
    id: 'store-extra-19',
    name: 'California VFD',
    category: 'eCommerce Project',
    description: "FJX Studio showcases California VFD among its USA portfolio examples of public-service organization stores. For this store category, useful eCommerce support can involve branded apparel uploads, product information checks, and placement of supplied organization graphics, according to the store’s requirements.",
    image: 'https://drive.google.com/thumbnail?id=1sq7_Om0Z1N69lmdVNaIgnjBOJmwzCq88&sz=w1200',
    
  },
  {
    id: 'store-extra-20',
    name: 'Carolinas Geographic Rugby Union',
    category: 'eCommerce Project',
    description: "In FJX Studio’s USA portfolio, Carolinas Geographic Rugby Union is presented as a sports team storefront. For apparel teams and organizations, FJX Studio provides support with team apparel listings, garment sizes and colors, approved price updates, and supplied team-logo placement as part of its InkSoft store-management services.",
    image: 'https://drive.google.com/thumbnail?id=1qTMXQ6zQmtPg_-yK2OljcpyVoEPUuZsk&sz=w1200',
    liveUrl: 'https://stores.inksoft.com/CarolinasGeographicRugbyUnion/shop/home',
  },
  {
    id: 'store-extra-21',
    name: 'Community Bank',
    category: 'eCommerce Project',
    description: "The Community Bank entry highlights a corporate apparel store in FJX Studio’s USA portfolio. The service focus is practical store administration, including corporate apparel catalog entries, product variants, image coordination, and approved brand artwork, rather than generic storefront setup claims.",
    image: 'https://drive.google.com/thumbnail?id=1jGsfkhJLf0iOnzIRRx2AvAgxPQmzzsaK&sz=w1200',
    
  },
  {
    id: 'store-extra-22',
    name: 'Waynesburg Central Boys Basketball',
    category: 'eCommerce Project',
    description: "Waynesburg Central Boys Basketball is one of the sports team storefront examples featured in FJX Studio’s USA portfolio. The portfolio context is relevant to InkSoft operations such as team merchandise uploads, size and color options, product pricing, and placement of approved team graphics.",
    image: 'https://drive.google.com/thumbnail?id=1nJSQmt8eSeM-bRerbOnLNzags-cMJoJA&sz=w1200',
    
  },
  {
    id: 'store-extra-23',
    name: 'Denbo Vesta 6 VFC',
    category: 'InkSoft Storefront',
    description: "This USA portfolio entry features Denbo Vesta 6 VFC, a custom-apparel organization merchandise store. Typical support for this type of store includes product catalog entries, garment options, approved price mapping, and supplied logo or artwork placement, with changes based on the client’s approved product information.",
    image: 'https://drive.google.com/thumbnail?id=1lemqnsxslhgDbTEw_BaMEan3qq6ju9vS&sz=w1200',
    
  },
  {
    id: 'store-extra-24',
    name: 'Duval Tides Girls High School Rugby',
    category: 'InkSoft Storefront',
    description: "FJX Studio’s portfolio includes Duval Tides Girls High School Rugby as a sports team eCommerce example for the USA market. FJX Studio’s related services cover uniform and spirit-wear catalog entries, product variants, price mapping, and artwork alignment, with product details organized for customers shopping online.",
    image: 'https://drive.google.com/thumbnail?id=1VwZNMyKg9SMEZe_vHFVYIr762dbJTbi2&sz=w1200',
    
  },
  {
    id: 'store-extra-25',
    name: 'FCSD Administration',
    category: 'Chipply Storefront',
    description: "The custom-apparel organization store for FCSD Administration appears in FJX Studio’s portfolio of USA-market projects. FJX Studio helps apparel businesses manage details such as store catalog organization, product images, option details, and client-approved branding placement across their online catalogs.",
    image: 'https://drive.google.com/thumbnail?id=1CvrgYrNGCFuP12TMv9DF7dSmSK2ZlXif&sz=w1200',
    
  },
  {
    id: 'store-extra-26',
    name: 'For the Love of Dance',
    category: 'InkSoft Storefront',
    description: "As a USA portfolio example, For the Love of Dance represents a dance or performing-arts online storefront. The relevant store-management work includes dancewear and event-apparel listings, garment options, price mapping, and supplied studio artwork placement, helping keep apparel listings clear and consistent.",
    image: 'https://drive.google.com/thumbnail?id=1SRY3vlp8xRt3mILa0MckHiq0vsvOg04M&sz=w1200',
    
  },
  {
    id: 'store-extra-27',
    name: 'Frazier Cross Country',
    category: 'InkSoft Storefront',
    description: "FJX Studio showcases Frazier Cross Country among its USA portfolio examples of sports team stores. These are core catalog tasks for custom-apparel eCommerce: uniform and spirit-wear catalog entries, product variants, price mapping, and artwork alignment.",
    image: 'https://drive.google.com/thumbnail?id=11J7UWT-XBWV3Baxa4EVy324m1zuizQ2g&sz=w1200',
    
  },
  {
    id: 'store-extra-28',
    name: 'Haven Cheer & Dance',
    category: 'eCommerce Project',
    description: "In FJX Studio’s USA portfolio, Haven Cheer & Dance is presented as a sports team storefront. This kind of storefront benefits from accurate product data, including team merchandise uploads, size and color options, product pricing, and placement of approved team graphics.",
    image: 'https://drive.google.com/thumbnail?id=1grdAlDxrtLBf6ZpdxKUEXA7Enr-5ZHZ9&sz=w1200',
    
  },
  {
    id: 'store-extra-29',
    name: 'Haven Gymnastics',
    category: 'eCommerce Project',
    description: "The Haven Gymnastics entry highlights a dance or performing-arts store in FJX Studio’s USA portfolio. For this store category, useful eCommerce support can involve dancewear and event-apparel listings, garment options, price mapping, and supplied studio artwork placement, according to the store’s requirements.",
    image: 'https://drive.google.com/thumbnail?id=1WomdAFHaV2V4hBvMuixWJZ_W8qQuSdMm&sz=w1200',
    
  },
  {
    id: 'store-extra-30',
    name: 'Ink Soft Store Support',
    category: 'InkSoft Storefront',
    description: "Ink Soft Store Support is one of the custom-apparel organization storefront examples featured in FJX Studio’s USA portfolio. For apparel teams and organizations, FJX Studio provides support with apparel uploads, product information, size and color variants, and accurate price updates as part of its InkSoft store-management services.",
    image: 'https://drive.google.com/thumbnail?id=1hNQ6DaV4EK3I9nLDnOXxW-QZhUymMxqX&sz=w1200',
    
  },
  {
    id: 'store-extra-31',
    name: 'JMIBL',
    category: 'eCommerce Project',
    description: "This USA portfolio entry features JMIBL, a custom-apparel organization merchandise store. The service focus is practical store administration, including store catalog organization, product images, option details, and client-approved branding placement, rather than generic storefront setup claims.",
    image: 'https://drive.google.com/thumbnail?id=14ze_9wEpAcZ3_kHDw1p3oIxNizvIs4Nb&sz=w1200',
    
  },
  {
    id: 'store-extra-32',
    name: 'JM Wrestling',
    category: 'Chipply Storefront',
    description: "FJX Studio’s portfolio includes JM Wrestling as a sports team eCommerce example for the USA market. The portfolio context is relevant to Chipply operations such as team apparel listings, garment sizes and colors, approved price updates, and supplied team-logo placement.",
    image: 'https://drive.google.com/thumbnail?id=1Uw1JGK75mEWHKp5fjDcw4WEp55osmyv8&sz=w1200',
    
  },
  {
    id: 'store-extra-33',
    name: 'Keepsake Equestrian',
    category: 'InkSoft Storefront',
    description: "The equestrian or agricultural organization store for Keepsake Equestrian appears in FJX Studio’s portfolio of USA-market projects. Typical support for this type of store includes member apparel catalog entries, product variants, price mapping, and artwork coordination, with changes based on the client’s approved product information.",
    image: 'https://drive.google.com/thumbnail?id=1Pet8L9dDnqMBaVs9TqweL-MttGeQ2CEP&sz=w1200',
    
  },
  {
    id: 'store-extra-34',
    name: 'Kenmore Rugby Club',
    category: 'InkSoft Storefront',
    description: "As a USA portfolio example, Kenmore Rugby Club represents a sports team online storefront. FJX Studio’s related services cover team merchandise uploads, size and color options, product pricing, and placement of approved team graphics, with product details organized for customers shopping online.",
    image: 'https://drive.google.com/thumbnail?id=1AeojA1HyIMZ5ZDCERJZ5v9DhvJEqwvs8&sz=w1200',
    liveUrl: 'https://stores.inksoft.com/KenmoreRugbyClub/shop/home',
  },
  {
    id: 'store-extra-35',
    name: 'Keystone MedLink',
    category: 'Chipply Storefront',
    description: "FJX Studio showcases Keystone MedLink among its USA portfolio examples of custom-apparel organization stores. FJX Studio helps apparel businesses manage details such as product catalog entries, garment options, approved price mapping, and supplied logo or artwork placement across their online catalogs.",
    image: 'https://drive.google.com/thumbnail?id=1_Rg7AEuyVmkerFFgQEbFTOvmQgJWZuLk&sz=w1200',
    
  },
  {
    id: 'store-extra-36',
    name: 'LH Fillies Youth Basketball',
    category: 'InkSoft Storefront',
    description: "In FJX Studio’s USA portfolio, LH Fillies Youth Basketball is presented as a sports team storefront. The relevant store-management work includes uniform and spirit-wear catalog entries, product variants, price mapping, and artwork alignment, helping keep apparel listings clear and consistent.",
    image: 'https://drive.google.com/thumbnail?id=1XqFvAm9aVtOSUoNG8bWjr9n7K_GhzjmW&sz=w1200',
    
  },
  {
    id: 'store-extra-37',
    name: 'Louisville Women’s RFC',
    category: 'eCommerce Project',
    description: "The Louisville Women’s RFC entry highlights a club or association store in FJX Studio’s USA portfolio. These are core catalog tasks for custom-apparel eCommerce: clubwear uploads, product data organization, size and color options, and approved logo placement.",
    image: 'https://drive.google.com/thumbnail?id=1aPlTTaAvbRKRUGGQBtoSYAvlpMnV0xXR&sz=w1200',
    
  },
  {
    id: 'store-extra-38',
    name: 'Mike’s Boys Basketball',
    category: 'eCommerce Project',
    description: "Mike’s Boys Basketball is one of the sports team storefront examples featured in FJX Studio’s USA portfolio. This kind of storefront benefits from accurate product data, including team apparel listings, garment sizes and colors, approved price updates, and supplied team-logo placement.",
    image: 'https://drive.google.com/thumbnail?id=12vdGIiFBLXxsjTxT9m12NfGAl227BKLk&sz=w1200',
    
  },
  {
    id: 'store-extra-39',
    name: 'Monroeville Freewheelers',
    category: 'InkSoft Storefront',
    description: "This USA portfolio entry features Monroeville Freewheelers, a custom-apparel organization merchandise store. For this store category, useful eCommerce support can involve apparel uploads, product information, size and color variants, and accurate price updates, according to the store’s requirements.",
    image: 'https://drive.google.com/thumbnail?id=13hog4SEOO9en33i4vw7l3aTGnmdSgk39&sz=w1200',
    
  },
  {
    id: 'store-extra-40',
    name: 'Mount Rose Elementary School',
    category: 'eCommerce Project',
    description: "FJX Studio’s portfolio includes Mount Rose Elementary School as a school or education eCommerce example for the USA market. For apparel teams and organizations, FJX Studio provides support with school merchandise uploads, size and color details, catalog organization, and approved logo placement as part of its InkSoft store-management services.",
    image: 'https://drive.google.com/thumbnail?id=1ZGJI2QzK7Jwnb_5U66r2eMNjHxcjzTEE&sz=w1200',
    liveUrl: 'https://stores.inksoft.com/MountRoseElementarySchool/shop/home',
  },
  {
    id: 'store-extra-41',
    name: 'Northwest Ohio Christian Youth Camp',
    category: 'InkSoft Storefront',
    description: "The custom-apparel organization store for Northwest Ohio Christian Youth Camp appears in FJX Studio’s portfolio of USA-market projects. The service focus is practical store administration, including product catalog entries, garment options, approved price mapping, and supplied logo or artwork placement, rather than generic storefront setup claims.",
    image: 'https://drive.google.com/thumbnail?id=12-eKHU2fUDrb9YUnRkIbMwy-DBdYPTwb&sz=w1200',
    
  },
  {
    id: 'store-extra-42',
    name: 'Oak Ridge Elementary',
    category: 'eCommerce Project',
    description: "As a USA portfolio example, Oak Ridge Elementary represents a school or education online storefront. The portfolio context is relevant to InkSoft operations such as student and staff apparel catalog entries, product variants, price updates, and school-brand artwork alignment.",
    image: 'https://drive.google.com/thumbnail?id=1upb0DdAFrFhiesEC5GRq3LuH9ZDl4RMV&sz=w1200',
    
  },
  {
    id: 'store-extra-43',
    name: 'Grace Christian',
    category: 'eCommerce Project',
    description: "FJX Studio showcases Grace Christian among its USA portfolio examples of custom-apparel organization stores. Typical support for this type of store includes store catalog organization, product images, option details, and client-approved branding placement, with changes based on the client’s approved product information.",
    image: 'https://drive.google.com/thumbnail?id=1Q4FlLs4Uuv1QNacJ7Q7l6h6QV8dPZBhT&sz=w1200',
    
  },
  {
    id: 'store-extra-44',
    name: 'PennWest California Student Government',
    category: 'eCommerce Project',
    description: "In FJX Studio’s USA portfolio, PennWest California Student Government is presented as a custom-apparel organization storefront. FJX Studio’s related services cover product catalog entries, garment options, approved price mapping, and supplied logo or artwork placement, with product details organized for customers shopping online.",
    image: 'https://drive.google.com/thumbnail?id=1jbOXYQ_7w1KBQk8CsDha_TS77s-YC8pA&sz=w1200',
    
  },
  {
    id: 'store-extra-45',
    name: 'Pittsburgh Pride All Stars — Fundraising Store',
    category: 'eCommerce Project',
    description: "The Pittsburgh Pride All Stars — Fundraising Store entry highlights a club or association store in FJX Studio’s USA portfolio. FJX Studio helps apparel businesses manage details such as member apparel catalog entries, product variants, price mapping, and artwork coordination across their online catalogs.",
    image: 'https://drive.google.com/thumbnail?id=1eEv3Qwebc2O9gdQKTDaq3lK1V1t5_60m&sz=w1200',
    
  },
  {
    id: 'store-extra-46',
    name: 'Pittsburgh Pride All Stars — Spirit Wear Store',
    category: 'eCommerce Project',
    description: "Pittsburgh Pride All Stars — Spirit Wear Store is one of the custom-apparel organization storefront examples featured in FJX Studio’s USA portfolio. The relevant store-management work includes store catalog organization, product images, option details, and client-approved branding placement, helping keep apparel listings clear and consistent.",
    image: 'https://drive.google.com/thumbnail?id=1mVTMYmGqRMoXgnfTFl4SIbeHinChEgMC&sz=w1200',
    
  },
  {
    id: 'store-extra-47',
    name: 'Pittsburgh Symphony Orchestra — Store Setup',
    category: 'InkSoft Storefront',
    description: "This USA portfolio entry features Pittsburgh Symphony Orchestra — Store Setup, a custom-apparel organization merchandise store. These are core catalog tasks for custom-apparel eCommerce: product catalog entries, garment options, approved price mapping, and supplied logo or artwork placement.",
    image: 'https://drive.google.com/thumbnail?id=1gd5jHJOqtH3IM-DujHRNgm7kj82g-d5h&sz=w1200',
    
  },
  {
    id: 'store-extra-48',
    name: 'Pittsburgh Symphony Orchestra Employees — Employee Store',
    category: 'InkSoft Storefront',
    description: "FJX Studio’s portfolio includes Pittsburgh Symphony Orchestra Employees — Employee Store as a custom-apparel organization eCommerce example for the USA market. This kind of storefront benefits from accurate product data, including apparel uploads, product information, size and color variants, and accurate price updates.",
    image: 'https://drive.google.com/thumbnail?id=1KuRrVhrg9A8B-qk9e0ynM2GElvhWGL7n&sz=w1200',
    
  },
  {
    id: 'store-extra-49',
    name: 'Roses Rugby',
    category: 'InkSoft Storefront',
    description: "The sports team store for Roses Rugby appears in FJX Studio’s portfolio of USA-market projects. For this store category, useful eCommerce support can involve team merchandise uploads, size and color options, product pricing, and placement of approved team graphics, according to the store’s requirements.",
    image: 'https://drive.google.com/thumbnail?id=11NNSYn_nRjMKplvs79hKJNYmdJMU0C6V&sz=w1200',
    
  },
  {
    id: 'store-extra-50',
    name: 'Rugby Showcase',
    category: 'InkSoft Storefront',
    description: "As a USA portfolio example, Rugby Showcase represents a sports team online storefront. For apparel teams and organizations, FJX Studio provides support with team apparel listings, garment sizes and colors, approved price updates, and supplied team-logo placement as part of its InkSoft store-management services.",
    image: 'https://drive.google.com/thumbnail?id=1YTi2txE6aERRCoVIoeXJGLOpIf_4WQdT&sz=w1200',
    
  },
  {
    id: 'store-extra-51',
    name: 'Shayne Elementary',
    category: 'InkSoft Storefront',
    description: "FJX Studio showcases Shayne Elementary among its USA portfolio examples of school or education stores. The service focus is practical store administration, including student and staff apparel catalog entries, product variants, price updates, and school-brand artwork alignment, rather than generic storefront setup claims.",
    image: 'https://drive.google.com/thumbnail?id=1UTvx7kKFRiGljEmnrkwg_WIAxOopPJ7l&sz=w1200',
    
  },
  {
    id: 'store-extra-52',
    name: 'Shenanigans Bar & Grille',
    category: 'eCommerce Project',
    description: "In FJX Studio’s USA portfolio, Shenanigans Bar & Grille is presented as a custom-apparel organization storefront. The portfolio context is relevant to InkSoft operations such as store catalog organization, product images, option details, and client-approved branding placement.",
    image: 'https://drive.google.com/thumbnail?id=1XNVihqs5V80fdTJ9vJ5EyaKIrqj3w9eX&sz=w1200',
    
  },
  {
    id: 'store-extra-53',
    name: 'South Hills Dance Academy',
    category: 'eCommerce Project',
    description: "The South Hills Dance Academy entry highlights a school or education store in FJX Studio’s USA portfolio. Typical support for this type of store includes school spirit-wear listings, garment options, approved pricing, and supplied school-logo placement, with changes based on the client’s approved product information.",
    image: 'https://drive.google.com/thumbnail?id=12COkjjkiEMq_WeS3KBz4r2Y4w0D39CWa&sz=w1200',
    
  },
  {
    id: 'store-extra-54',
    name: 'South Park Elementary School',
    category: 'eCommerce Project',
    description: "South Park Elementary School is one of the school or education storefront examples featured in FJX Studio’s USA portfolio. FJX Studio’s related services cover student and staff apparel catalog entries, product variants, price updates, and school-brand artwork alignment, with product details organized for customers shopping online.",
    image: 'https://drive.google.com/thumbnail?id=13PbJmfFuXKGDSsbMynOiiwU2aGb3NRNK&sz=w1200',
    
  },
  {
    id: 'store-extra-55',
    name: 'Special Olympics PA Team Fayette',
    category: 'InkSoft Storefront',
    description: "This USA portfolio entry features Special Olympics PA Team Fayette, a sports team merchandise store. FJX Studio helps apparel businesses manage details such as team merchandise uploads, size and color options, product pricing, and placement of approved team graphics across their online catalogs.",
    image: 'https://drive.google.com/thumbnail?id=13rksOjhac54tDQV-L6DUV1-10P-vj_wh&sz=w1200',
    
  },
  {
    id: 'store-extra-56',
    name: 'Greenfield Hawks',
    category: 'InkSoft · Youth Sports',
    description: "FJX Studio’s portfolio includes Greenfield Hawks as a sports team eCommerce example for the USA market. The relevant store-management work includes team apparel listings, garment sizes and colors, approved price updates, and supplied team-logo placement, helping keep apparel listings clear and consistent.",
    image: 'https://drive.google.com/thumbnail?id=1xLanCHBULKiRVluPNw9aXfbTo6luF49b&sz=w1200',
    
  },
  {
    id: 'store-extra-57',
    name: 'Baker Class Tees',
    category: 'InkSoft · School Apparel',
    description: "The school or education store for Baker Class Tees appears in FJX Studio’s portfolio of USA-market projects. These are core catalog tasks for custom-apparel eCommerce: student and staff apparel catalog entries, product variants, price updates, and school-brand artwork alignment.",
    image: 'https://drive.google.com/thumbnail?id=157r12Adm4UMBlT1B8ymUybNtteh7jE8w&sz=w1200',
    
  },
  {
    id: 'store-extra-58',
    name: 'BRBPGA',
    category: 'InkSoft · Golf Association',
    description: "As a USA portfolio example, BRBPGA represents a club or association online storefront. This kind of storefront benefits from accurate product data, including clubwear uploads, product data organization, size and color options, and approved logo placement.",
    image: 'https://drive.google.com/thumbnail?id=1MKut9RsueBgwmTlUrNBjd1Hsvvf5g3R_&sz=w1200',
    
  },
  {
    id: 'store-extra-59',
    name: 'Community Bank Breast Cancer Awareness',
    category: 'InkSoft · Corporate Fundraising',
    description: "FJX Studio showcases Community Bank Breast Cancer Awareness among its USA portfolio examples of club or association stores. For this store category, useful eCommerce support can involve club merchandise listings, garment options, approved price updates, and supplied club-logo placement, according to the store’s requirements.",
    image: 'https://drive.google.com/thumbnail?id=115jlwIc6gFFE2BE-mZDWPYNOjrsv9H1e&sz=w1200',
    
  },
  {
    id: 'store-extra-60',
    name: 'Butler Community Band Orchestra',
    category: 'InkSoft · Community Music',
    description: "In FJX Studio’s USA portfolio, Butler Community Band Orchestra is presented as a community organization storefront. For apparel teams and organizations, FJX Studio provides support with supporter apparel catalog entries, product variants, price mapping, and image coordination as part of its InkSoft store-management services.",
    image: 'https://drive.google.com/thumbnail?id=1Y0Vg1IPyU0K9k0FP3Kzxla3N9JfmelbE&sz=w1200',
    
  },
  {
    id: 'store-extra-61',
    name: 'California High School Seniors',
    category: 'InkSoft · School Spirit Wear',
    description: "The California High School Seniors entry highlights a school or education store in FJX Studio’s USA portfolio. The service focus is practical store administration, including school merchandise uploads, size and color details, catalog organization, and approved logo placement, rather than generic storefront setup claims.",
    image: 'https://drive.google.com/thumbnail?id=1zqUvlqCQbIsqx5Yhm77nSiuSfJqYP2Gw&sz=w1200',
    
  },
  {
    id: 'store-extra-62',
    name: 'Canton Rugby',
    category: 'InkSoft · Rugby',
    description: "Canton Rugby is one of the sports team storefront examples featured in FJX Studio’s USA portfolio. The portfolio context is relevant to InkSoft operations such as team apparel listings, garment sizes and colors, approved price updates, and supplied team-logo placement.",
    image: 'https://drive.google.com/thumbnail?id=12ct33Px1DKwBgUQq5ymU450Z8_fkimG2&sz=w1200',
    
  },
  {
    id: 'store-extra-63',
    name: 'Chasing Positivity',
    category: 'InkSoft · Brand Merchandise',
    description: "This USA portfolio entry features Chasing Positivity, a custom-apparel organization merchandise store. Typical support for this type of store includes apparel uploads, product information, size and color variants, and accurate price updates, with changes based on the client’s approved product information.",
    image: 'https://drive.google.com/thumbnail?id=1Bx8PX2D5w_m2io-usBkT97jv-7k3h2m2&sz=w1200',
    
  },
  {
    id: 'store-extra-64',
    name: 'East KSG',
    category: 'InkSoft · Sports Organization',
    description: "FJX Studio’s portfolio includes East KSG as a sports team eCommerce example for the USA market. FJX Studio’s related services cover team merchandise uploads, size and color options, product pricing, and placement of approved team graphics, with product details organized for customers shopping online.",
    image: 'https://drive.google.com/thumbnail?id=1tva8pPaJedXTx57ntpKgkDQcWx1GH_Nm&sz=w1200',
    
  },
  {
    id: 'store-extra-65',
    name: 'Iconic Dance Company',
    category: 'InkSoft · Dance Studio',
    description: "The dance or performing-arts store for Iconic Dance Company appears in FJX Studio’s portfolio of USA-market projects. FJX Studio helps apparel businesses manage details such as dancewear and event-apparel listings, garment options, price mapping, and supplied studio artwork placement across their online catalogs.",
    image: 'https://drive.google.com/thumbnail?id=1t8-9UBQpaasPVG-fsWQOZsu6EE1WiE6I&sz=w1200',
    
  },
  {
    id: 'store-extra-66',
    name: 'Indy Reapers',
    category: 'InkSoft · Softball Organization',
    description: "As a USA portfolio example, Indy Reapers represents a sports team online storefront. The relevant store-management work includes uniform and spirit-wear catalog entries, product variants, price mapping, and artwork alignment, helping keep apparel listings clear and consistent.",
    image: 'https://drive.google.com/thumbnail?id=1-h2DxkWLN9ZTTlQpJz_HdtCSrR271rsq&sz=w1200',
    
  },
  {
    id: 'store-extra-67',
    name: 'Laurel Highlands Girls Basketball',
    category: 'InkSoft · Girls Basketball',
    description: "FJX Studio showcases Laurel Highlands Girls Basketball among its USA portfolio examples of sports team stores. These are core catalog tasks for custom-apparel eCommerce: team merchandise uploads, size and color options, product pricing, and placement of approved team graphics.",
    image: 'https://drive.google.com/thumbnail?id=1ZXcwKcinifqGB_NdR3lkObsjyCEraPRb&sz=w1200',
    
  },
  {
    id: 'store-extra-68',
    name: 'IUP Men\'s Rugby',
    category: 'InkSoft · College Rugby',
    description: "In FJX Studio’s USA portfolio, IUP Men's Rugby is presented as a sports team storefront. This kind of storefront benefits from accurate product data, including team apparel listings, garment sizes and colors, approved price updates, and supplied team-logo placement.",
    image: 'https://drive.google.com/thumbnail?id=1c2ZsGb3uKcg51PoBd3BQnjntLdbD9T-R&sz=w1200',
    
  },
  {
    id: 'store-extra-69',
    name: 'Lady Panthers Xtreme Softball',
    category: 'InkSoft · Softball',
    description: "The Lady Panthers Xtreme Softball entry highlights a sports team store in FJX Studio’s USA portfolio. For this store category, useful eCommerce support can involve uniform and spirit-wear catalog entries, product variants, price mapping, and artwork alignment, according to the store’s requirements.",
    image: 'https://drive.google.com/thumbnail?id=13yZvnV2J8-wKzgvjczukvpu7xKBw0-1Z&sz=w1200',
    
  },
  {
    id: 'store-extra-70',
    name: 'Midstate Football',
    category: 'InkSoft · Football',
    description: "Midstate Football is one of the sports team storefront examples featured in FJX Studio’s USA portfolio. For apparel teams and organizations, FJX Studio provides support with team merchandise uploads, size and color options, product pricing, and placement of approved team graphics as part of its InkSoft store-management services.",
    image: 'https://drive.google.com/thumbnail?id=1pM1H_3ztm3gSxQapFQYgnZ1hJm5ZlEGs&sz=w1200',
    
  },
  {
    id: 'store-extra-71',
    name: 'OVO Elite Basketball',
    category: 'InkSoft · Basketball',
    description: "This USA portfolio entry features OVO Elite Basketball, a sports team merchandise store. The service focus is practical store administration, including team apparel listings, garment sizes and colors, approved price updates, and supplied team-logo placement, rather than generic storefront setup claims.",
    image: 'https://drive.google.com/thumbnail?id=199bEYMRq0xrrvcGoc6M-wDF8DOzRYi4a&sz=w1200',
    
  },
  {
    id: 'store-extra-72',
    name: 'Rebel Fastpitch',
    category: 'InkSoft · Fastpitch Softball',
    description: "FJX Studio’s portfolio includes Rebel Fastpitch as a sports team eCommerce example for the USA market. The portfolio context is relevant to InkSoft operations such as uniform and spirit-wear catalog entries, product variants, price mapping, and artwork alignment.",
    image: 'https://drive.google.com/thumbnail?id=16Z-cv4zGQV_5-dI8g1LE0YKSesIreT38&sz=w1200',
    
  },
  {
    id: 'store-extra-73',
    name: 'Red Raiderz Football',
    category: 'InkSoft · Football',
    description: "The sports team store for Red Raiderz Football appears in FJX Studio’s portfolio of USA-market projects. Typical support for this type of store includes team merchandise uploads, size and color options, product pricing, and placement of approved team graphics, with changes based on the client’s approved product information.",
    image: 'https://drive.google.com/thumbnail?id=1_AZ53pPgYGK1Ku9t9vkBagxaZo2mMliF&sz=w1200',
    
  },
  {
    id: 'store-extra-74',
    name: 'Ringgold Elementary School South',
    category: 'InkSoft · Elementary School',
    description: "As a USA portfolio example, Ringgold Elementary School South represents a school or education online storefront. FJX Studio’s related services cover school spirit-wear listings, garment options, approved pricing, and supplied school-logo placement, with product details organized for customers shopping online.",
    image: 'https://drive.google.com/thumbnail?id=125r9BdP8E0EzB0heraiUvO5cfLBlRIv9&sz=w1200',
    
  },
  {
    id: 'store-extra-75',
    name: 'Rock Springs Tigers',
    category: 'InkSoft · School Athletics',
    description: "FJX Studio showcases Rock Springs Tigers among its USA portfolio examples of sports team stores. FJX Studio helps apparel businesses manage details such as uniform and spirit-wear catalog entries, product variants, price mapping, and artwork alignment across their online catalogs.",
    image: 'https://drive.google.com/thumbnail?id=1qQjrmwjSEbnU06KQukxJvaiYd492SR51&sz=w1200',
    
  },
  {
    id: 'store-extra-76',
    name: 'Albany Law Review',
    category: 'InkSoft · Law School',
    description: "In FJX Studio’s USA portfolio, Albany Law Review is presented as a school or education storefront. The relevant store-management work includes school merchandise uploads, size and color details, catalog organization, and approved logo placement, helping keep apparel listings clear and consistent.",
    image: 'https://drive.google.com/thumbnail?id=1UkDC8wh-bWYl9kAdeC-z9-oNoFGY3Zfa&sz=w1200',
    
  },
  {
    id: 'store-extra-77',
    name: 'Albert Gallatin Volleyball',
    category: 'InkSoft · Volleyball',
    description: "The Albert Gallatin Volleyball entry highlights a sports team store in FJX Studio’s USA portfolio. These are core catalog tasks for custom-apparel eCommerce: team apparel listings, garment sizes and colors, approved price updates, and supplied team-logo placement.",
    image: 'https://drive.google.com/thumbnail?id=1S03j84ZMEnsc7B0i-oNudID3enFCynFm&sz=w1200',
    
  },
  {
    id: 'store-extra-78',
    name: 'Apex VBC Predators',
    category: 'InkSoft · Volleyball Club',
    description: "Apex VBC Predators is one of the sports team storefront examples featured in FJX Studio’s USA portfolio. This kind of storefront benefits from accurate product data, including uniform and spirit-wear catalog entries, product variants, price mapping, and artwork alignment.",
    image: 'https://drive.google.com/thumbnail?id=15ubsEz3-QWqIUhSW-4snJgsRgFe68vvo&sz=w1200',
    
  },
  {
    id: 'store-extra-79',
    name: 'Ashley Elementary School',
    category: 'InkSoft · Elementary School',
    description: "This USA portfolio entry features Ashley Elementary School, a school or education merchandise store. For this store category, useful eCommerce support can involve school merchandise uploads, size and color details, catalog organization, and approved logo placement, according to the store’s requirements.",
    image: 'https://drive.google.com/thumbnail?id=1vNLwD_BG2ay0MKFqDAgzQccENWn1g9te&sz=w1200',
    
  },
  {
    id: 'store-extra-80',
    name: 'Athlete Ventures',
    category: 'InkSoft · Athlete Organization',
    description: "FJX Studio’s portfolio includes Athlete Ventures as a custom-apparel organization eCommerce example for the USA market. For apparel teams and organizations, FJX Studio provides support with product catalog entries, garment options, approved price mapping, and supplied logo or artwork placement as part of its InkSoft store-management services.",
    image: 'https://drive.google.com/thumbnail?id=1x_cdEIRqRHeaKLGu7L7-f6TepwS2dpcm&sz=w1200',
    
  },
  {
    id: 'store-extra-81',
    name: 'Cecil Township Fire Department',
    category: 'InkSoft · Fire Department',
    description: "The public-service organization store for Cecil Township Fire Department appears in FJX Studio’s portfolio of USA-market projects. The service focus is practical store administration, including staff and supporter merchandise catalog entries, garment options, price mapping, and approved artwork, rather than generic storefront setup claims.",
    image: 'https://drive.google.com/thumbnail?id=1m76agPy4VKIUwlEq999phMntsSrVQLnb&sz=w1200',
    
  },
  {
    id: 'store-extra-82',
    name: 'Charleroi Harvest Bounty',
    category: 'InkSoft · School Community Fundraiser',
    description: "As a USA portfolio example, Charleroi Harvest Bounty represents a school or education online storefront. The portfolio context is relevant to InkSoft operations such as school merchandise uploads, size and color details, catalog organization, and approved logo placement.",
    image: 'https://drive.google.com/thumbnail?id=1NZ5VbZjx2Ns5S5V91S3PPkbG--V5w6B0&sz=w1200',
    
  },
  {
    id: 'store-extra-83',
    name: 'Conestoga Football',
    category: 'InkSoft · School Football',
    description: "FJX Studio showcases Conestoga Football among its USA portfolio examples of sports team stores. Typical support for this type of store includes team apparel listings, garment sizes and colors, approved price updates, and supplied team-logo placement, with changes based on the client’s approved product information.",
    image: 'https://drive.google.com/thumbnail?id=1RAJPVoePZcNO6qZR0suLlWgk5M5FBXrH&sz=w1200',
    liveUrl: 'https://stores.inksoft.com/conestogaxctf',
  },
  {
    id: 'store-extra-84',
    name: 'Crescent City Blue',
    category: 'InkSoft · Team Apparel',
    description: "In FJX Studio’s USA portfolio, Crescent City Blue is presented as a sports team storefront. FJX Studio’s related services cover uniform and spirit-wear catalog entries, product variants, price mapping, and artwork alignment, with product details organized for customers shopping online.",
    image: 'https://drive.google.com/thumbnail?id=14lD81onEVdtJWLjASwrzPmje9a2vn6RR&sz=w1200',
    
  },
  {
    id: 'store-extra-85',
    name: 'Denver Black Ice Rugby',
    category: 'InkSoft · Women\'S Rugby',
    description: "The Denver Black Ice Rugby entry highlights a sports team store in FJX Studio’s USA portfolio. FJX Studio helps apparel businesses manage details such as team merchandise uploads, size and color options, product pricing, and placement of approved team graphics across their online catalogs.",
    image: 'https://drive.google.com/thumbnail?id=1dvKbUBzuCmBdnWxrn2YYSSkODPDt_bXQ&sz=w1200',
    
  },
  {
    id: 'store-extra-86',
    name: 'eCommerce Virtual Assistant',
    category: 'InkSoft · ECommerce Services',
    description: "eCommerce Virtual Assistant is one of the custom-apparel organization storefront examples featured in FJX Studio’s USA portfolio. The relevant store-management work includes product catalog entries, garment options, approved price mapping, and supplied logo or artwork placement, helping keep apparel listings clear and consistent.",
    image: 'https://drive.google.com/thumbnail?id=1BzWYCO1kCohPwjQDjVTj18-jJ9H7_A4N&sz=w1200',
    
  },
  {
    id: 'store-extra-87',
    name: 'Elliott West End Athletic Association',
    category: 'InkSoft · Youth Athletics',
    description: "This USA portfolio entry features Elliott West End Athletic Association, a sports team merchandise store. These are core catalog tasks for custom-apparel eCommerce: uniform and spirit-wear catalog entries, product variants, price mapping, and artwork alignment.",
    image: 'https://drive.google.com/thumbnail?id=1ThArbQ7XlFs_3rrwbLHTm496Z0dX41dm&sz=w1200',
    
  },
  {
    id: 'store-extra-88',
    name: 'Erick Bearcats',
    category: 'InkSoft · School Athletics',
    description: "FJX Studio’s portfolio includes Erick Bearcats as a sports team eCommerce example for the USA market. This kind of storefront benefits from accurate product data, including team merchandise uploads, size and color options, product pricing, and placement of approved team graphics.",
    image: 'https://drive.google.com/thumbnail?id=1Hnk9BnAPeIB-H_u0nIhuPQYFwn-Niu8F&sz=w1200',
    
  },
  {
    id: 'store-extra-89',
    name: 'Hickory Apple Festival',
    category: 'InkSoft · Community Festival',
    description: "The community organization store for Hickory Apple Festival appears in FJX Studio’s portfolio of USA-market projects. For this store category, useful eCommerce support can involve community merchandise listings, garment options, approved pricing, and supplied artwork placement, according to the store’s requirements.",
    image: 'https://drive.google.com/thumbnail?id=11QGyabA8KSYLLTmY3KDX-IqWLjmhNnFs&sz=w1200',
    
  },
  {
    id: 'store-extra-90',
    name: 'Highland Farm',
    category: 'InkSoft · Farm Merchandise',
    description: "As a USA portfolio example, Highland Farm represents a equestrian or agricultural organization online storefront. For apparel teams and organizations, FJX Studio provides support with member apparel catalog entries, product variants, price mapping, and artwork coordination as part of its InkSoft store-management services.",
    image: 'https://drive.google.com/thumbnail?id=1cJTqvg9WKP4GgFqmN7aghhrF5dC6tr2J&sz=w1200',
    
  },
  {
    id: 'store-extra-91',
    name: 'InkSoft Store Creation',
    category: 'InkSoft · InkSoft Store Setup',
    description: "FJX Studio showcases InkSoft Store Creation among its USA portfolio examples of custom-apparel organization stores. The service focus is practical store administration, including store catalog organization, product images, option details, and client-approved branding placement, rather than generic storefront setup claims.",
    image: 'https://drive.google.com/thumbnail?id=1rHYgzpo11srpT9Z4lI1ARuTDyL0Jl7qi&sz=w1200',
    
  },
  {
    id: 'store-extra-92',
    name: 'InkSoft Store Product Upload',
    category: 'InkSoft · InkSoft Product Uploads',
    description: "In FJX Studio’s USA portfolio, InkSoft Store Product Upload is presented as a custom-apparel organization storefront. The portfolio context is relevant to InkSoft operations such as product catalog entries, garment options, approved price mapping, and supplied logo or artwork placement.",
    image: 'https://drive.google.com/thumbnail?id=1YzNP4j9SmhAeqChDeY69DSLP84pGu4U5&sz=w1200',
    
  },
  {
    id: 'store-extra-93',
    name: 'IUP Association for Student Development',
    category: 'InkSoft · Student Organization',
    description: "The IUP Association for Student Development entry highlights a club or association store in FJX Studio’s USA portfolio. Typical support for this type of store includes member apparel catalog entries, product variants, price mapping, and artwork coordination, with changes based on the client’s approved product information.",
    image: 'https://drive.google.com/thumbnail?id=1kOlVweahbiX8VeSaqfPE_jbZYsyHS3dQ&sz=w1200',
    
  },
  {
    id: 'store-extra-94',
    name: 'JackPrint Signage and Promotional Products',
    category: 'InkSoft · Print And Promotional Products',
    description: "JackPrint Signage and Promotional Products is one of the custom-apparel organization storefront examples featured in FJX Studio’s USA portfolio. FJX Studio’s related services cover store catalog organization, product images, option details, and client-approved branding placement, with product details organized for customers shopping online.",
    image: 'https://drive.google.com/thumbnail?id=1Mn7s74z7jzeOvy5zD3OYlWqiRIDxucHS&sz=w1200',
    
  },
  {
    id: 'store-extra-95',
    name: 'Marlins Baseball',
    category: 'InkSoft · Baseball',
    description: "This USA portfolio entry features Marlins Baseball, a sports team merchandise store. FJX Studio helps apparel businesses manage details such as team apparel listings, garment sizes and colors, approved price updates, and supplied team-logo placement across their online catalogs.",
    image: 'https://drive.google.com/thumbnail?id=1UAX4iKfzx4MClx-OumenhnTpjDeF8uFk&sz=w1200',
    
  },
  {
    id: 'store-extra-96',
    name: 'NOAASHIP',
    category: 'InkSoft · Organization Apparel',
    description: "FJX Studio’s portfolio includes NOAASHIP as a custom-apparel organization eCommerce example for the USA market. The relevant store-management work includes apparel uploads, product information, size and color variants, and accurate price updates, helping keep apparel listings clear and consistent.",
    image: 'https://drive.google.com/thumbnail?id=1DTLXI6G87paLHAZuW6yLLlon9nIWmLxl&sz=w1200',
    
  },
  {
    id: 'store-extra-97',
    name: 'North Buffalo Ninja Rugby',
    category: 'InkSoft · Rugby',
    description: "The sports team store for North Buffalo Ninja Rugby appears in FJX Studio’s portfolio of USA-market projects. These are core catalog tasks for custom-apparel eCommerce: team merchandise uploads, size and color options, product pricing, and placement of approved team graphics.",
    image: 'https://drive.google.com/thumbnail?id=1BJbY0bhuU_uxkHclC4eX0GhBiUVwfWrw&sz=w1200',
    
  },
  {
    id: 'store-extra-98',
    name: 'Orchard Park Youth Rugby Club',
    category: 'InkSoft · Youth Rugby',
    description: "As a USA portfolio example, Orchard Park Youth Rugby Club represents a sports team online storefront. This kind of storefront benefits from accurate product data, including team apparel listings, garment sizes and colors, approved price updates, and supplied team-logo placement.",
    image: 'https://drive.google.com/thumbnail?id=1Mz1EFjx3knFh3B2zsaGcUnNyQSkG4f-_&sz=w1200',
    
  },
  {
    id: 'store-extra-99',
    name: 'Resurrection Lutheran Preschool',
    category: 'InkSoft · Preschool',
    description: "FJX Studio showcases Resurrection Lutheran Preschool among its USA portfolio examples of school or education stores. For this store category, useful eCommerce support can involve student and staff apparel catalog entries, product variants, price updates, and school-brand artwork alignment, according to the store’s requirements.",
    image: 'https://drive.google.com/thumbnail?id=1MIWxji1oMuJvyuJBHY2GbcuS1PaEg2_x&sz=w1200',
    
  },
  {
    id: 'store-extra-100',
    name: 'Ringer Gold Soccer',
    category: 'InkSoft · Soccer',
    description: "In FJX Studio’s USA portfolio, Ringer Gold Soccer is presented as a sports team storefront. For apparel teams and organizations, FJX Studio provides support with team merchandise uploads, size and color options, product pricing, and placement of approved team graphics as part of its InkSoft store-management services.",
    image: 'https://drive.google.com/thumbnail?id=1ByHIM8d5C3yGnpdcAAC1WfT56ZYyccyt&sz=w1200',
    
  },
  {
    id: 'store-extra-101',
    name: 'Rise Above Dance Academy',
    category: 'InkSoft · Dance Academy',
    description: "The Rise Above Dance Academy entry highlights a school or education store in FJX Studio’s USA portfolio. The service focus is practical store administration, including school spirit-wear listings, garment options, approved pricing, and supplied school-logo placement, rather than generic storefront setup claims.",
    image: 'https://drive.google.com/thumbnail?id=1lN55I4fSiyPFWu3T3f3b_thdxddp1QNR&sz=w1200',
    
  },
  {
    id: 'store-extra-102',
    name: 'Rose Rugby',
    category: 'InkSoft · Rugby',
    description: "Rose Rugby is one of the sports team storefront examples featured in FJX Studio’s USA portfolio. The portfolio context is relevant to InkSoft operations such as uniform and spirit-wear catalog entries, product variants, price mapping, and artwork alignment.",
    image: 'https://drive.google.com/thumbnail?id=1ugYRIawiccX80jioGAhBddnMdfP0WSw8&sz=w1200',
    
  },
  {
    id: 'store-extra-103',
    name: 'Rossview Elementary School',
    category: 'InkSoft · Elementary School',
    description: "This USA portfolio entry features Rossview Elementary School, a school or education merchandise store. Typical support for this type of store includes school merchandise uploads, size and color details, catalog organization, and approved logo placement, with changes based on the client’s approved product information.",
    image: 'https://drive.google.com/thumbnail?id=1n5Nj8IgeMvIWKYQpg-sj1wxVMHR3MgCj&sz=w1200',
    
  },
  {
    id: 'store-extra-104',
    name: 'San Diego Surfers Women\'s Rugby',
    category: 'InkSoft · Women\'S Rugby',
    description: "FJX Studio’s portfolio includes San Diego Surfers Women's Rugby as a sports team eCommerce example for the USA market. FJX Studio’s related services cover team apparel listings, garment sizes and colors, approved price updates, and supplied team-logo placement, with product details organized for customers shopping online.",
    image: 'https://drive.google.com/thumbnail?id=1wYCpCW0n_db5RFqHdytgAIUv5vO476qb&sz=w1200',
    liveUrl: 'https://stores.inksoft.com/SanDiegoSurfersWomensRugby/shop/home',
  },
  {
    id: 'store-extra-105',
    name: 'Souderton Area Community Aquatics',
    category: 'InkSoft · Aquatics',
    description: "The community organization store for Souderton Area Community Aquatics appears in FJX Studio’s portfolio of USA-market projects. FJX Studio helps apparel businesses manage details such as supporter apparel catalog entries, product variants, price mapping, and image coordination across their online catalogs.",
    image: 'https://drive.google.com/thumbnail?id=1WlonxRQQiZHjHoSbyvPPz6lfHUg4f0nZ&sz=w1200',
    
  },
  {
    id: 'store-extra-106',
    name: 'South Hills Catholic Athletics',
    category: 'InkSoft · School Athletics',
    description: "As a USA portfolio example, South Hills Catholic Athletics represents a sports team online storefront. The relevant store-management work includes team merchandise uploads, size and color options, product pricing, and placement of approved team graphics, helping keep apparel listings clear and consistent.",
    image: 'https://drive.google.com/thumbnail?id=1NjS1btjepmSa6WjWVcphdplALM47HK4F&sz=w1200',
    
  },
  {
    id: 'store-extra-107',
    name: 'St Sebastian Regional Catholic',
    category: 'InkSoft · Catholic School',
    description: "FJX Studio showcases St Sebastian Regional Catholic among its USA portfolio examples of school or education stores. These are core catalog tasks for custom-apparel eCommerce: school spirit-wear listings, garment options, approved pricing, and supplied school-logo placement.",
    image: 'https://drive.google.com/thumbnail?id=11Lm8R3kv0F9gclNhHUBMkoCyj5y9W_qn&sz=w1200',
    
  },
  {
    id: 'store-extra-108',
    name: 'Tippy Toes Dance',
    category: 'InkSoft · Dance Studio',
    description: "In FJX Studio’s USA portfolio, Tippy Toes Dance is presented as a dance or performing-arts storefront. This kind of storefront benefits from accurate product data, including performance apparel catalog entries, product variants, product-image coordination, and approved logo placement.",
    image: 'https://drive.google.com/thumbnail?id=1hlZOqfHKHOYBvNHz7cff0_uSZWYKBex-&sz=w1200',
    
  },
  {
    id: 'store-extra-109',
    name: 'Trinity Girls Youth Basketball',
    category: 'InkSoft · Youth Basketball',
    description: "The Trinity Girls Youth Basketball entry highlights a sports team store in FJX Studio’s USA portfolio. For this store category, useful eCommerce support can involve team merchandise uploads, size and color options, product pricing, and placement of approved team graphics, according to the store’s requirements.",
    image: 'https://drive.google.com/thumbnail?id=1R97CmYM0N7Rpd8Iv7L83RX8uGCYplMeE&sz=w1200',
    
  },
  {
    id: 'store-extra-110',
    name: 'Union Elementary Dolphins',
    category: 'InkSoft · Elementary School',
    description: "Union Elementary Dolphins is one of the school or education storefront examples featured in FJX Studio’s USA portfolio. For apparel teams and organizations, FJX Studio provides support with school spirit-wear listings, garment options, approved pricing, and supplied school-logo placement as part of its InkSoft store-management services.",
    image: 'https://drive.google.com/thumbnail?id=1B8dqerlbaT6NOOFut_kq4T6jpUp0KJin&sz=w1200',
    
  },
  {
    id: 'store-extra-111',
    name: 'Uniontown',
    category: 'InkSoft · Community Apparel',
    description: "This USA portfolio entry features Uniontown, a club or association merchandise store. The service focus is practical store administration, including member apparel catalog entries, product variants, price mapping, and artwork coordination, rather than generic storefront setup claims.",
    image: 'https://drive.google.com/thumbnail?id=1b87IZTRRbUoqgnuBfCt294UtMui1lXG-&sz=w1200',
    
  },
  {
    id: 'store-extra-112',
    name: 'Washington Marching Band',
    category: 'InkSoft · Marching Band',
    description: "FJX Studio’s portfolio includes Washington Marching Band as a custom-apparel organization eCommerce example for the USA market. The portfolio context is relevant to InkSoft operations such as store catalog organization, product images, option details, and client-approved branding placement.",
    image: 'https://drive.google.com/thumbnail?id=1u1NpBHvs0mLqGW41hT2HDz5WVP1YB-x0&sz=w1200',
    
  },
  {
    id: 'store-extra-113',
    name: 'Yough Band',
    category: 'InkSoft · School Marching Band',
    description: "The school or education store for Yough Band appears in FJX Studio’s portfolio of USA-market projects. Typical support for this type of store includes school spirit-wear listings, garment options, approved pricing, and supplied school-logo placement, with changes based on the client’s approved product information.",
    image: 'https://drive.google.com/thumbnail?id=1ifVqn8aU6VvvEjVhfkjTXvGQNvjE-WfV&sz=w1200',
    
  },
  {
    id: 'uploaded-portfolio-1',
    name: "147 EARS",
    category: "InkSoft · Organization Store",
    description: "As a USA portfolio example, 147 EARS represents a custom-apparel organization online storefront. FJX Studio’s related services cover apparel uploads, product information, size and color variants, and accurate price updates, with product details organized for customers shopping online.",
    image: '/images/portfolio/147EARS.webp',
  },
  {
    id: 'uploaded-portfolio-2',
    name: "Alex E Paris Contracting Co",
    category: "InkSoft · Organization Store",
    description: "FJX Studio showcases Alex E Paris Contracting Co among its USA portfolio examples of custom-apparel organization stores. FJX Studio helps apparel businesses manage details such as store catalog organization, product images, option details, and client-approved branding placement across their online catalogs.",
    image: '/images/portfolio/AlexEParisContractingCo.webp',
  },
  {
    id: 'uploaded-portfolio-3',
    name: "Avella Boys Basketball",
    category: "InkSoft · Sports Team",
    description: "In FJX Studio’s USA portfolio, Avella Boys Basketball is presented as a sports team storefront. The relevant store-management work includes team apparel listings, garment sizes and colors, approved price updates, and supplied team-logo placement, helping keep apparel listings clear and consistent.",
    image: '/images/portfolio/AvellaBoysBasketball.webp',
  },
  {
    id: 'uploaded-portfolio-4',
    name: "Baldwin Boys Basketball",
    category: "InkSoft · Sports Team",
    description: "The Baldwin Boys Basketball entry highlights a sports team store in FJX Studio’s USA portfolio. These are core catalog tasks for custom-apparel eCommerce: uniform and spirit-wear catalog entries, product variants, price mapping, and artwork alignment.",
    image: '/images/portfolio/BaldwinBoysBasketball.webp',
  },
  {
    id: 'uploaded-portfolio-5',
    name: "Belle Vernon Bowling",
    category: "InkSoft · Sports Team",
    description: "Belle Vernon Bowling is one of the sports team storefront examples featured in FJX Studio’s USA portfolio. This kind of storefront benefits from accurate product data, including team merchandise uploads, size and color options, product pricing, and placement of approved team graphics.",
    image: '/images/portfolio/BelleVernonBowling.webp',
  },
  {
    id: 'uploaded-portfolio-6',
    name: "Bentworth Girls Basketball",
    category: "InkSoft · Sports Team",
    description: "This USA portfolio entry features Bentworth Girls Basketball, a sports team merchandise store. For this store category, useful eCommerce support can involve team apparel listings, garment sizes and colors, approved price updates, and supplied team-logo placement, according to the store’s requirements.",
    image: '/images/portfolio/BentworthGirlsBasketball.webp',
  },
  {
    id: 'uploaded-portfolio-7',
    name: "CORE Natural Resources",
    category: "InkSoft · Organization & Corporate",
    description: "FJX Studio’s portfolio includes CORE Natural Resources as a corporate apparel eCommerce example for the USA market. For apparel teams and organizations, FJX Studio provides support with corporate apparel catalog entries, product variants, image coordination, and approved brand artwork as part of its InkSoft store-management services.",
    image: '/images/portfolio/CORENaturalResources.webp',
  },
  {
    id: 'uploaded-portfolio-8',
    name: "Charleroi Boys Basketball",
    category: "InkSoft · Sports Team",
    description: "The sports team store for Charleroi Boys Basketball appears in FJX Studio’s portfolio of USA-market projects. The service focus is practical store administration, including team merchandise uploads, size and color options, product pricing, and placement of approved team graphics, rather than generic storefront setup claims.",
    image: '/images/portfolio/CharleroiBoysBasketball.webp',
  },
  {
    id: 'uploaded-portfolio-9',
    name: "Columbia Rhinos RFC",
    category: "InkSoft · Organization Store",
    description: "As a USA portfolio example, Columbia Rhinos RFC represents a club or association online storefront. The portfolio context is relevant to InkSoft operations such as club merchandise listings, garment options, approved price updates, and supplied club-logo placement.",
    image: '/images/portfolio/ColumbiaRhinosRFC.webp',
  },
  {
    id: 'uploaded-portfolio-10',
    name: "Communities In Schools WV",
    category: "InkSoft · School & Education",
    description: "FJX Studio showcases Communities In Schools WV among its USA portfolio examples of school or education stores. Typical support for this type of store includes student and staff apparel catalog entries, product variants, price updates, and school-brand artwork alignment, with changes based on the client’s approved product information.",
    image: '/images/portfolio/CommunitiesInSchoolsWV.webp',
  },
  {
    id: 'uploaded-portfolio-11',
    name: "Community Aid",
    category: "InkSoft · Organization Store",
    description: "In FJX Studio’s USA portfolio, Community Aid is presented as a community organization storefront. FJX Studio’s related services cover community-store product uploads, catalog organization, and placement of supplied logos or artwork, with product details organized for customers shopping online.",
    image: '/images/portfolio/CommunityAid.webp',
  },
  {
    id: 'uploaded-portfolio-12',
    name: "Doylestown Rugby Academy",
    category: "InkSoft · Sports Team",
    description: "The Doylestown Rugby Academy entry highlights a sports team store in FJX Studio’s USA portfolio. FJX Studio helps apparel businesses manage details such as team apparel listings, garment sizes and colors, approved price updates, and supplied team-logo placement across their online catalogs.",
    image: '/images/portfolio/DoylestownRugbyAcademy.webp',
  },
  {
    id: 'uploaded-portfolio-13',
    name: "Freedom Track Field",
    category: "InkSoft · Sports Team",
    description: "Freedom Track Field is one of the sports team storefront examples featured in FJX Studio’s USA portfolio. The relevant store-management work includes uniform and spirit-wear catalog entries, product variants, price mapping, and artwork alignment, helping keep apparel listings clear and consistent.",
    image: '/images/portfolio/FreedomTrackField.webp',
  },
  {
    id: 'uploaded-portfolio-14',
    name: "Gainesville Hogs Rugby Club",
    category: "InkSoft · Sports Team",
    description: "This USA portfolio entry features Gainesville Hogs Rugby Club, a sports team merchandise store. These are core catalog tasks for custom-apparel eCommerce: team merchandise uploads, size and color options, product pricing, and placement of approved team graphics.",
    image: '/images/portfolio/GainesvilleHogsRugbyClub.webp',
  },
  {
    id: 'uploaded-portfolio-15',
    name: "Geibel Catholic Varsity Cheer",
    category: "InkSoft · Sports Team",
    description: "FJX Studio’s portfolio includes Geibel Catholic Varsity Cheer as a sports team eCommerce example for the USA market. This kind of storefront benefits from accurate product data, including team apparel listings, garment sizes and colors, approved price updates, and supplied team-logo placement.",
    image: '/images/portfolio/GeibelCatholicVarsityCheer.webp',
  },
  {
    id: 'uploaded-portfolio-16',
    name: "Hampstead Dance Academy",
    category: "InkSoft · Dance & Performing Arts",
    description: "The school or education store for Hampstead Dance Academy appears in FJX Studio’s portfolio of USA-market projects. For this store category, useful eCommerce support can involve student and staff apparel catalog entries, product variants, price updates, and school-brand artwork alignment, according to the store’s requirements.",
    image: '/images/portfolio/HampsteadDanceAcademy.webp',
  },
  {
    id: 'uploaded-portfolio-17',
    name: "Lou Henry Elementary",
    category: "InkSoft · School & Education",
    description: "As a USA portfolio example, Lou Henry Elementary represents a school or education online storefront. For apparel teams and organizations, FJX Studio provides support with school merchandise uploads, size and color details, catalog organization, and approved logo placement as part of its InkSoft store-management services.",
    image: '/images/portfolio/LouHenryElementary.webp',
  },
  {
    id: 'uploaded-portfolio-18',
    name: "Mapletown Basketball",
    category: "InkSoft · Sports Team",
    description: "FJX Studio showcases Mapletown Basketball among its USA portfolio examples of sports team stores. The service focus is practical store administration, including team apparel listings, garment sizes and colors, approved price updates, and supplied team-logo placement, rather than generic storefront setup claims.",
    image: '/images/portfolio/MapletownBasketball.webp',
  },
  {
    id: 'uploaded-portfolio-19',
    name: "Mc Keesport Area High School",
    category: "InkSoft · School & Education",
    description: "In FJX Studio’s USA portfolio, Mc Keesport Area High School is presented as a school or education storefront. The portfolio context is relevant to InkSoft operations such as student and staff apparel catalog entries, product variants, price updates, and school-brand artwork alignment.",
    image: '/images/portfolio/McKeesportAreaHighSchool.webp',
  },
  {
    id: 'uploaded-portfolio-20',
    name: "Mon Valley Smoke Baseball",
    category: "InkSoft · Sports Team",
    description: "The Mon Valley Smoke Baseball entry highlights a sports team store in FJX Studio’s USA portfolio. Typical support for this type of store includes team merchandise uploads, size and color options, product pricing, and placement of approved team graphics, with changes based on the client’s approved product information.",
    image: '/images/portfolio/MonValleySmokeBaseball.webp',
  },
  {
    id: 'uploaded-portfolio-21',
    name: "Montour Soccer",
    category: "InkSoft · Sports Team",
    description: "Montour Soccer is one of the sports team storefront examples featured in FJX Studio’s USA portfolio. FJX Studio’s related services cover team apparel listings, garment sizes and colors, approved price updates, and supplied team-logo placement, with product details organized for customers shopping online.",
    image: '/images/portfolio/MontourSoccer.webp',
  },
  {
    id: 'uploaded-portfolio-22',
    name: "Morgantown HS Marching Band",
    category: "InkSoft · Organization Store",
    description: "This USA portfolio entry features Morgantown HS Marching Band, a custom-apparel organization merchandise store. FJX Studio helps apparel businesses manage details such as apparel uploads, product information, size and color variants, and accurate price updates across their online catalogs.",
    image: '/images/portfolio/MorgantownHSMarchingBand.webp',
  },
  {
    id: 'uploaded-portfolio-23',
    name: "Mudsock Youth Rugby",
    category: "InkSoft · Sports Team",
    description: "FJX Studio’s portfolio includes Mudsock Youth Rugby as a sports team eCommerce example for the USA market. The relevant store-management work includes team merchandise uploads, size and color options, product pricing, and placement of approved team graphics, helping keep apparel listings clear and consistent.",
    image: '/images/portfolio/MudsockYouthRugby.webp',
  },
  {
    id: 'uploaded-portfolio-24',
    name: "NOAA Milford Lab",
    category: "InkSoft · Organization & Corporate",
    description: "The corporate apparel store for NOAA Milford Lab appears in FJX Studio’s portfolio of USA-market projects. These are core catalog tasks for custom-apparel eCommerce: branded workwear listings, garment options, price mapping, and supplied company-logo placement.",
    image: '/images/portfolio/NOAAMilfordLab.webp',
  },
  {
    id: 'uploaded-portfolio-25',
    name: "NOAA Ship Oscar Elton Sette",
    category: "InkSoft · Organization & Corporate",
    description: "As a USA portfolio example, NOAA Ship Oscar Elton Sette represents a corporate apparel online storefront. This kind of storefront benefits from accurate product data, including corporate apparel catalog entries, product variants, image coordination, and approved brand artwork.",
    image: '/images/portfolio/NOAAShipOscarEltonSette.webp',
  },
  {
    id: 'uploaded-portfolio-26',
    name: "North Pitt United Rugby Club",
    category: "InkSoft · Sports Team",
    description: "FJX Studio showcases North Pitt United Rugby Club among its USA portfolio examples of sports team stores. For this store category, useful eCommerce support can involve team merchandise uploads, size and color options, product pricing, and placement of approved team graphics, according to the store’s requirements.",
    image: '/images/portfolio/NorthPittUnitedRugbyClub.webp',
  },
  {
    id: 'uploaded-portfolio-27',
    name: "Ohio Cyber Academy",
    category: "InkSoft · School & Education",
    description: "In FJX Studio’s USA portfolio, Ohio Cyber Academy is presented as a school or education storefront. For apparel teams and organizations, FJX Studio provides support with school spirit-wear listings, garment options, approved pricing, and supplied school-logo placement as part of its InkSoft store-management services.",
    image: '/images/portfolio/OhioCyberAcademy.webp',
  },
  {
    id: 'uploaded-portfolio-28',
    name: "Outlaws Softball",
    category: "InkSoft · Sports Team",
    description: "The Outlaws Softball entry highlights a sports team store in FJX Studio’s USA portfolio. The service focus is practical store administration, including uniform and spirit-wear catalog entries, product variants, price mapping, and artwork alignment, rather than generic storefront setup claims.",
    image: '/images/portfolio/OutlawsSoftball.webp',
  },
  {
    id: 'uploaded-portfolio-29',
    name: "PA Lions Baseball",
    category: "InkSoft · Sports Team",
    description: "PA Lions Baseball is one of the sports team storefront examples featured in FJX Studio’s USA portfolio. The portfolio context is relevant to InkSoft operations such as team merchandise uploads, size and color options, product pricing, and placement of approved team graphics.",
    image: '/images/portfolio/PALionsBaseball.webp',
  },
  {
    id: 'uploaded-portfolio-30',
    name: "Patti Eisenhauer Dance Center",
    category: "InkSoft · Dance & Performing Arts",
    description: "This USA portfolio entry features Patti Eisenhauer Dance Center, a dance or performing-arts merchandise store. Typical support for this type of store includes dancewear and event-apparel listings, garment options, price mapping, and supplied studio artwork placement, with changes based on the client’s approved product information.",
    image: '/images/portfolio/PattiEisenhauerDanceCente.webp',
  },
  {
    id: 'uploaded-portfolio-31',
    name: "PennWest California Medieval",
    category: "InkSoft · Organization Store",
    description: "FJX Studio’s portfolio includes PennWest California Medieval as a custom-apparel organization eCommerce example for the USA market. FJX Studio’s related services cover apparel uploads, product information, size and color variants, and accurate price updates, with product details organized for customers shopping online.",
    image: '/images/portfolio/PennWestCalMedieva.webp',
  },
  {
    id: 'uploaded-portfolio-32',
    name: "PennWest California Medieval Store",
    category: "InkSoft · Organization Store",
    description: "The custom-apparel organization store for PennWest California Medieval Store appears in FJX Studio’s portfolio of USA-market projects. FJX Studio helps apparel businesses manage details such as store catalog organization, product images, option details, and client-approved branding placement across their online catalogs.",
    image: '/images/portfolio/PennWestCalMedieval.webp',
  },
  {
    id: 'uploaded-portfolio-33',
    name: "Performance Precast",
    category: "InkSoft · Organization & Corporate",
    description: "As a USA portfolio example, Performance Precast represents a dance or performing-arts online storefront. The relevant store-management work includes dancewear and event-apparel listings, garment options, price mapping, and supplied studio artwork placement, helping keep apparel listings clear and consistent.",
    image: '/images/portfolio/PerformancePrecast.webp',
  },
  {
    id: 'uploaded-portfolio-34',
    name: "Phoenix Specialty",
    category: "InkSoft · Organization Store",
    description: "FJX Studio showcases Phoenix Specialty among its USA portfolio examples of custom-apparel organization stores. These are core catalog tasks for custom-apparel eCommerce: apparel uploads, product information, size and color variants, and accurate price updates.",
    image: '/images/portfolio/PhoenixSpecialty.webp',
  },
  {
    id: 'uploaded-portfolio-35',
    name: "Pickerington Central LAX",
    category: "InkSoft · Sports Team",
    description: "In FJX Studio’s USA portfolio, Pickerington Central LAX is presented as a sports team storefront. This kind of storefront benefits from accurate product data, including team merchandise uploads, size and color options, product pricing, and placement of approved team graphics.",
    image: '/images/portfolio/PickeringtonCentralLAX.webp',
  },
  {
    id: 'uploaded-portfolio-36',
    name: "Resurrection Lutheran Preschool",
    category: "InkSoft · School & Education",
    description: "The Resurrection Lutheran Preschool entry highlights a school or education store in FJX Studio’s USA portfolio. For this store category, useful eCommerce support can involve school spirit-wear listings, garment options, approved pricing, and supplied school-logo placement, according to the store’s requirements.",
    image: '/images/portfolio/ResurrectionLutheranPreschool.webp',
  },
  {
    id: 'uploaded-portfolio-37',
    name: "SF Girls Basketball",
    category: "InkSoft · Sports Team",
    description: "SF Girls Basketball is one of the sports team storefront examples featured in FJX Studio’s USA portfolio. For apparel teams and organizations, FJX Studio provides support with uniform and spirit-wear catalog entries, product variants, price mapping, and artwork alignment as part of its InkSoft store-management services.",
    image: '/images/portfolio/SFGirlsBasketball.webp',
  },
  {
    id: 'uploaded-portfolio-38',
    name: "South Hills Dance Academy",
    category: "InkSoft · Dance & Performing Arts",
    description: "This USA portfolio entry features South Hills Dance Academy, a school or education merchandise store. The service focus is practical store administration, including school merchandise uploads, size and color details, catalog organization, and approved logo placement, rather than generic storefront setup claims.",
    image: '/images/portfolio/SouthHillsDanceAcademy.webp',
  },
  {
    id: 'uploaded-portfolio-39',
    name: "Stephen C Foster Elementary School",
    category: "InkSoft · School & Education",
    description: "FJX Studio’s portfolio includes Stephen C Foster Elementary School as a school or education eCommerce example for the USA market. The portfolio context is relevant to InkSoft operations such as school spirit-wear listings, garment options, approved pricing, and supplied school-logo placement.",
    image: '/images/portfolio/StephenCFosterElementarySchool.webp',
  },
  {
    id: 'uploaded-portfolio-40',
    name: "Tempests Rugby Champs",
    category: "InkSoft · Sports Team",
    description: "The sports team store for Tempests Rugby Champs appears in FJX Studio’s portfolio of USA-market projects. Typical support for this type of store includes uniform and spirit-wear catalog entries, product variants, price mapping, and artwork alignment, with changes based on the client’s approved product information.",
    image: '/images/portfolio/TempestsRugbyChamps.webp',
  },
  {
    id: 'uploaded-portfolio-41',
    name: "The Next Step Dance Studio",
    category: "InkSoft · Dance & Performing Arts",
    description: "As a USA portfolio example, The Next Step Dance Studio represents a dance or performing-arts online storefront. FJX Studio’s related services cover dance merchandise uploads, size and color details, price updates, and artwork alignment, with product details organized for customers shopping online.",
    image: '/images/portfolio/TheNextStepDanceStudio.webp',
  },
  {
    id: 'uploaded-portfolio-42',
    name: "Three Ring Eventing",
    category: "InkSoft · Equestrian",
    description: "FJX Studio showcases Three Ring Eventing among its USA portfolio examples of equestrian or agricultural organization stores. FJX Studio helps apparel businesses manage details such as club merchandise listings, garment options, approved price updates, and supplied club-logo placement across their online catalogs.",
    image: '/images/portfolio/ThreeRingEventing.webp',
  },
  {
    id: 'uploaded-portfolio-43',
    name: "Trinity Lutheran School Marysville",
    category: "InkSoft · School & Education",
    description: "In FJX Studio’s USA portfolio, Trinity Lutheran School Marysville is presented as a school or education storefront. The relevant store-management work includes student and staff apparel catalog entries, product variants, price updates, and school-brand artwork alignment, helping keep apparel listings clear and consistent.",
    image: '/images/portfolio/TrinityLutheranSchoolMarysville.webp',
  },
  {
    id: 'uploaded-portfolio-44',
    name: "Trinity Swimming",
    category: "InkSoft · Sports Team",
    description: "The Trinity Swimming entry highlights a sports team store in FJX Studio’s USA portfolio. These are core catalog tasks for custom-apparel eCommerce: team merchandise uploads, size and color options, product pricing, and placement of approved team graphics.",
    image: '/images/portfolio/TrinitySwimming.webp',
  },
  {
    id: 'uploaded-portfolio-45',
    name: "Uniontown YMCA Swim Team",
    category: "InkSoft · Sports Team",
    description: "Uniontown YMCA Swim Team is one of the sports team storefront examples featured in FJX Studio’s USA portfolio. This kind of storefront benefits from accurate product data, including team apparel listings, garment sizes and colors, approved price updates, and supplied team-logo placement.",
    image: '/images/portfolio/UniontownYMCASwimTeam.webp',
  },
  {
    id: 'uploaded-portfolio-46',
    name: "Upper St Clair Basketball",
    category: "InkSoft · Sports Team",
    description: "This USA portfolio entry features Upper St Clair Basketball, a sports team merchandise store. For this store category, useful eCommerce support can involve uniform and spirit-wear catalog entries, product variants, price mapping, and artwork alignment, according to the store’s requirements.",
    image: '/images/portfolio/UpperStClairBasketball.webp',
  },
  {
    id: 'uploaded-portfolio-47',
    name: "Viper Owners Association",
    category: "InkSoft · Organization Store",
    description: "FJX Studio’s portfolio includes Viper Owners Association as a club or association eCommerce example for the USA market. For apparel teams and organizations, FJX Studio provides support with clubwear uploads, product data organization, size and color options, and approved logo placement as part of its InkSoft store-management services.",
    image: '/images/portfolio/ViperOwnersAssoc.webp',
  },
  {
    id: 'uploaded-portfolio-48',
    name: "Warner Middle School Wrestling",
    category: "InkSoft · Sports Team",
    description: "The sports team store for Warner Middle School Wrestling appears in FJX Studio’s portfolio of USA-market projects. The service focus is practical store administration, including team apparel listings, garment sizes and colors, approved price updates, and supplied team-logo placement, rather than generic storefront setup claims.",
    image: '/images/portfolio/WarnerMiddleSchoolWrestling.webp',
  },
  {
    id: 'uploaded-portfolio-49',
    name: "Wellington Wizards Rugby Club",
    category: "InkSoft · Sports Team",
    description: "As a USA portfolio example, Wellington Wizards Rugby Club represents a sports team online storefront. The portfolio context is relevant to InkSoft operations such as uniform and spirit-wear catalog entries, product variants, price mapping, and artwork alignment.",
    image: '/images/portfolio/WellingtonWizardsRugbyClub.webp',
  },
  {
    id: 'uploaded-portfolio-50',
    name: "West Greene Baseball",
    category: "InkSoft · Sports Team",
    description: "FJX Studio showcases West Greene Baseball among its USA portfolio examples of sports team stores. Typical support for this type of store includes team merchandise uploads, size and color options, product pricing, and placement of approved team graphics, with changes based on the client’s approved product information.",
    image: '/images/portfolio/WestGreeneBaseball.webp',
  },
  {
    id: 'uploaded-portfolio-51',
    name: "Bethel Park Swim and Dive",
    category: "InkSoft · Sports Team",
    description: "In FJX Studio’s USA portfolio, Bethel Park Swim and Dive is presented as a sports team storefront. FJX Studio’s related services cover team apparel listings, garment sizes and colors, approved price updates, and supplied team-logo placement, with product details organized for customers shopping online.",
    image: '/images/portfolio/bethelparkswimanddive.webp',
  },
  {
    id: 'uploaded-portfolio-52',
    name: "blackdiamond",
    category: "InkSoft · Organization Store",
    description: "The blackdiamond entry highlights a custom-apparel organization store in FJX Studio’s USA portfolio. FJX Studio helps apparel businesses manage details such as apparel uploads, product information, size and color variants, and accurate price updates across their online catalogs.",
    image: '/images/portfolio/blackdiamond.webp',
  },
  {
    id: 'uploaded-portfolio-53',
    name: "B.O.S. Performance Stables",
    category: "InkSoft · Equestrian",
    description: "B.O.S. Performance Stables is one of the dance or performing-arts storefront examples featured in FJX Studio’s USA portfolio. The relevant store-management work includes dance merchandise uploads, size and color details, price updates, and artwork alignment, helping keep apparel listings clear and consistent.",
    image: '/images/portfolio/bosprestables.webp',
  },
  {
    id: 'uploaded-portfolio-54',
    name: "Calvary Chapel Brownsville",
    category: "InkSoft · Community Organization",
    description: "This USA portfolio entry features Calvary Chapel Brownsville, a community organization merchandise store. These are core catalog tasks for custom-apparel eCommerce: community merchandise listings, garment options, approved pricing, and supplied artwork placement.",
    image: '/images/portfolio/calvarychapelbrownsville.webp',
  },
  {
    id: 'uploaded-portfolio-55',
    name: "connorsgroup",
    category: "InkSoft · Organization Store",
    description: "FJX Studio’s portfolio includes connorsgroup as a corporate apparel eCommerce example for the USA market. This kind of storefront benefits from accurate product data, including corporate apparel catalog entries, product variants, image coordination, and approved brand artwork.",
    image: '/images/portfolio/connorsgroup.webp',
  },
  {
    id: 'uploaded-portfolio-56',
    name: "corestore",
    category: "InkSoft · Organization Store",
    description: "The custom-apparel organization store for corestore appears in FJX Studio’s portfolio of USA-market projects. For this store category, useful eCommerce support can involve store catalog organization, product images, option details, and client-approved branding placement, according to the store’s requirements.",
    image: '/images/portfolio/corestore.webp',
  },
  {
    id: 'uploaded-portfolio-57',
    name: "crewscontrol",
    category: "InkSoft · Organization Store",
    description: "As a USA portfolio example, crewscontrol represents a custom-apparel organization online storefront. For apparel teams and organizations, FJX Studio provides support with product catalog entries, garment options, approved price mapping, and supplied logo or artwork placement as part of its InkSoft store-management services.",
    image: '/images/portfolio/crewscontrol.webp',
  },
  {
    id: 'uploaded-portfolio-58',
    name: "dancemasterspa",
    category: "InkSoft · Dance & Performing Arts",
    description: "FJX Studio showcases dancemasterspa among its USA portfolio examples of dance or performing-arts stores. The service focus is practical store administration, including performance apparel catalog entries, product variants, product-image coordination, and approved logo placement, rather than generic storefront setup claims.",
    image: '/images/portfolio/dancemasterspa.webp',
  },
  {
    id: 'uploaded-portfolio-59',
    name: "FC Girls Basketball",
    category: "InkSoft · Sports Team",
    description: "In FJX Studio’s USA portfolio, FC Girls Basketball is presented as a sports team storefront. The portfolio context is relevant to InkSoft operations such as team merchandise uploads, size and color options, product pricing, and placement of approved team graphics.",
    image: '/images/portfolio/fcgirlsbasketball.webp',
  },
  {
    id: 'uploaded-portfolio-60',
    name: "fortcherryfootball",
    category: "InkSoft · Sports Team",
    description: "The fortcherryfootball entry highlights a sports team store in FJX Studio’s USA portfolio. Typical support for this type of store includes team apparel listings, garment sizes and colors, approved price updates, and supplied team-logo placement, with changes based on the client’s approved product information.",
    image: '/images/portfolio/fortcherryfootball.webp',
  },
  {
    id: 'uploaded-portfolio-61',
    name: "ironsenergy",
    category: "InkSoft · Organization & Corporate",
    description: "ironsenergy is one of the corporate apparel storefront examples featured in FJX Studio’s USA portfolio. FJX Studio’s related services cover corporate apparel catalog entries, product variants, image coordination, and approved brand artwork, with product details organized for customers shopping online.",
    image: '/images/portfolio/ironsenergy.webp',
  },
  {
    id: 'uploaded-portfolio-62',
    name: "jennmar",
    category: "InkSoft · Organization Store",
    description: "This USA portfolio entry features jennmar, a custom-apparel organization merchandise store. FJX Studio helps apparel businesses manage details such as store catalog organization, product images, option details, and client-approved branding placement across their online catalogs.",
    image: '/images/portfolio/jennmar.webp',
  },
  {
    id: 'uploaded-portfolio-63',
    name: "jetpacdance",
    category: "InkSoft · Dance & Performing Arts",
    description: "FJX Studio’s portfolio includes jetpacdance as a dance or performing-arts eCommerce example for the USA market. The relevant store-management work includes dancewear and event-apparel listings, garment options, price mapping, and supplied studio artwork placement, helping keep apparel listings clear and consistent.",
    image: '/images/portfolio/jetpacdance.webp',
  },
  {
    id: 'uploaded-portfolio-64',
    name: "komatsu",
    category: "InkSoft · Organization & Corporate",
    description: "The corporate apparel store for komatsu appears in FJX Studio’s portfolio of USA-market projects. These are core catalog tasks for custom-apparel eCommerce: corporate apparel catalog entries, product variants, image coordination, and approved brand artwork.",
    image: '/images/portfolio/komatsu.webp',
  },
  {
    id: 'uploaded-portfolio-65',
    name: "MCG Boys Basketball",
    category: "InkSoft · Sports Team",
    description: "As a USA portfolio example, MCG Boys Basketball represents a sports team online storefront. This kind of storefront benefits from accurate product data, including team merchandise uploads, size and color options, product pricing, and placement of approved team graphics.",
    image: '/images/portfolio/mcgboysbasketball.webp',
  },
  {
    id: 'uploaded-portfolio-66',
    name: "MCG Wrestling",
    category: "InkSoft · Sports Team",
    description: "FJX Studio showcases MCG Wrestling among its USA portfolio examples of sports team stores. For this store category, useful eCommerce support can involve team apparel listings, garment sizes and colors, approved price updates, and supplied team-logo placement, according to the store’s requirements.",
    image: '/images/portfolio/mcgwrestling.webp',
  },
  {
    id: 'uploaded-portfolio-67',
    name: "Mike's Boys Basketball",
    category: "InkSoft · Sports Team",
    description: "In FJX Studio’s USA portfolio, Mike's Boys Basketball is presented as a sports team storefront. For apparel teams and organizations, FJX Studio provides support with uniform and spirit-wear catalog entries, product variants, price mapping, and artwork alignment as part of its InkSoft store-management services.",
    image: '/images/portfolio/mikesboysbasketball.webp',
  },
  {
    id: 'uploaded-portfolio-68',
    name: "mokesmartialarts",
    category: "InkSoft · Organization Store",
    description: "The mokesmartialarts entry highlights a custom-apparel organization store in FJX Studio’s USA portfolio. The service focus is practical store administration, including store catalog organization, product images, option details, and client-approved branding placement, rather than generic storefront setup claims.",
    image: '/images/portfolio/mokesmartialarts.webp',
  },
  {
    id: 'uploaded-portfolio-69',
    name: "nighthawksbaseball",
    category: "InkSoft · Sports Team",
    description: "nighthawksbaseball is one of the sports team storefront examples featured in FJX Studio’s USA portfolio. The portfolio context is relevant to InkSoft operations such as team apparel listings, garment sizes and colors, approved price updates, and supplied team-logo placement.",
    image: '/images/portfolio/nighthawksbaseball.webp',
  },
  {
    id: 'uploaded-portfolio-70',
    name: "tjyouthwrestling",
    category: "InkSoft · Sports Team",
    description: "This USA portfolio entry features tjyouthwrestling, a sports team merchandise store. Typical support for this type of store includes uniform and spirit-wear catalog entries, product variants, price mapping, and artwork alignment, with changes based on the client’s approved product information.",
    image: '/images/portfolio/tjyouthwrestling.webp',
  },
  {
    id: 'uploaded-portfolio-71',
    name: "trinityeast",
    category: "InkSoft · Organization Store",
    description: "FJX Studio’s portfolio includes trinityeast as a custom-apparel organization eCommerce example for the USA market. FJX Studio’s related services cover store catalog organization, product images, option details, and client-approved branding placement, with product details organized for customers shopping online.",
    image: '/images/portfolio/trinityeast.webp',
  },
  {
    id: 'uploaded-portfolio-72',
    name: "trinitygirlsbasketball",
    category: "InkSoft · Sports Team",
    description: "The sports team store for trinitygirlsbasketball appears in FJX Studio’s portfolio of USA-market projects. FJX Studio helps apparel businesses manage details such as team apparel listings, garment sizes and colors, approved price updates, and supplied team-logo placement across their online catalogs.",
    image: '/images/portfolio/trinitygirlsbasketball.webp',
  },
  {
    id: 'uploaded-portfolio-73',
    name: "videotekconstruction",
    category: "InkSoft · Organization & Corporate",
    description: "As a USA portfolio example, videotekconstruction represents a corporate apparel online storefront. The relevant store-management work includes corporate apparel catalog entries, product variants, image coordination, and approved brand artwork, helping keep apparel listings clear and consistent.",
    image: '/images/portfolio/videotekconstruction.webp',
  },
  {
    id: 'uploaded-portfolio-74',
    name: "wchswrestling",
    category: "InkSoft · Sports Team",
    description: "FJX Studio showcases wchswrestling among its USA portfolio examples of sports team stores. These are core catalog tasks for custom-apparel eCommerce: team merchandise uploads, size and color options, product pricing, and placement of approved team graphics.",
    image: '/images/portfolio/wchswrestling.webp',
  },
  {
    id: 'uploaded-portfolio-75',
    name: "WG Boys Basketball",
    category: "InkSoft · Sports Team",
    description: "In FJX Studio’s USA portfolio, WG Boys Basketball is presented as a sports team storefront. This kind of storefront benefits from accurate product data, including team apparel listings, garment sizes and colors, approved price updates, and supplied team-logo placement.",
    image: '/images/portfolio/wgboysbasketball.webp',
  },
  {
    id: 'uploaded-portfolio-76',
    name: "WU Education",
    category: "InkSoft · School & Education",
    description: "The WU Education entry highlights a school or education store in FJX Studio’s USA portfolio. For this store category, useful eCommerce support can involve student and staff apparel catalog entries, product variants, price updates, and school-brand artwork alignment, according to the store’s requirements.",
    image: '/images/portfolio/wueducation.webp',
  }
];

export const services: ServiceItem[] = [
  {
    id: 'service-1',
    icon: ShoppingCart,
    title: 'InkSoft Store Setup & Management',
    description: 'InkSoft-focused support for apparel decorators, screen printers, team dealers and promotional product businesses. Work can include store setup assistance, catalog preparation, product updates and ongoing storefront maintenance.',
    features: ['Store setup and content updates', 'Product uploads and catalog maintenance', 'Sizes, colors and product options', 'Artwork and listing coordination'],
  },
  {
    id: 'service-2',
    icon: ShoppingBag,
    title: 'eCommerce Product Catalog Management',
    description: 'Keep product information organized across supported online stores with structured uploads, listing edits and approved catalog changes.',
    features: ['Product titles, descriptions and SKUs', 'Product images and attributes', 'Variants, sizes and colors', 'Approved price and inventory updates'],
  },
  {
    id: 'service-3',
    icon: Package,
    title: 'Online Store Data Entry',
    description: 'Accurate product data entry for businesses that need help adding, correcting and maintaining information in their eCommerce catalog.',
    features: ['Product and SKU data entry', 'Bulk product uploads by agreed workflow', 'Product image and description entry', 'Catalog cleanup and consistency checks'],
  },
  {
    id: 'service-4',
    icon: ClipboardList,
    title: 'Order Administration Support',
    description: 'Administrative assistance with assigned order queues, record checks, status tracking and exception reporting under your team’s procedures.',
    features: ['Order detail checks', 'Order status and record updates', 'Queue monitoring and task logs', 'Escalation of exceptions for approval'],
  },
  {
    id: 'service-5',
    icon: BookOpen,
    title: 'eCommerce Virtual Assistant',
    description: 'Recurring remote support for daily or weekly online store tasks, with agreed priorities, access permissions, quality checks and reporting.',
    features: ['Daily store admin checklist', 'Product listing maintenance', 'Catalog and content updates', 'Routine store quality checks'],
  },
  {
    id: 'service-6',
    icon: Settings,
    title: 'Multi-Platform Store Maintenance',
    description: 'Project-scoped operational assistance for Shopify, WooCommerce on WordPress and Chipply, alongside FJX Studio’s primary InkSoft specialty.',
    features: ['Shopify product and catalog updates', 'WooCommerce product and variation maintenance', 'WordPress content updates', 'Chipply store and catalog administration'],
  },
];

export const testimonials: TestimonialItem[] = [
  {
    id: 't1',
    name: 'Theo',
    role: 'Owner, Areli Sportswear.',
    avatar: '',
    rating: 5,
    text: 'FJX Studio answered all of my questions and provided professional work and a prompt delivery. Highly recommended.',
  },
  {
    id: 't2',
    name: 'Frederick',
    role: 'Founder, Anchor Design',
    avatar: '',
    rating: 5,
    text: 'Excellent experience working with FJX!. Highly recommended for InkSoft store setup and product upload services.',
  },
  {
    id: 't3',
    name: 'Davis',
    role: 'Vice President, Bee Graphics',
    avatar: '',
    rating: 5,
    text: 'The InkSoft store setup was seamless. They handled everything from product catalog to the design studio. Our wholesale orders have never been easier.',
  },
  {
    id: 't4',
    name: 'April sinclair',
    role: 'Director, April Designs',
    avatar: '',
    rating: 5,
    text: 'Done Great Job on inksoft store setup and catalog.',
  },
  {
    id: 'client-2',
    name: 'Liam',
    role: 'Blue Oak Screen Printing',
    location: 'Dallas, TX, USA',
    avatar: '',
    rating: 5,
    text: 'The product catalog was managed beautifully, with garment styles, sizes, colors, and product images all organized clearly. Best service!',
  },
  {
    id: 'client-3',
    name: 'Emma Morgan',
    role: 'Brightline Teamwear',
    location: 'Jacksonville, FL, USA',
    avatar: '',
    rating: 5,
    text: 'The team store was set up with well-organized product options and a straightforward shopping experience for team members. Highly recommended!',
  },
  {
    id: 'client-4',
    name: 'Noah',
    role: 'Cedar Stone Printing',
    location: 'New York City, NY, USA',
    avatar: '',
    rating: 5,
    text: 'Excellent RPC product creation, with organized artwork placement and clear product color options. Great work!',
  },
  {
    id: 'client-5',
    name: 'Ava Brooks',
    role: 'Evergreen Apparel',
    location: 'Chicago, IL, USA',
    avatar: '',
    rating: 5,
    text: 'The InkSoft pricing grid was configured to make product and decoration pricing much more organized. Excellent service!',
  },
  {
    id: 'client-6',
    name: 'Ethan Hayes',
    role: 'Summit Spirit Wear',
    location: 'Atlanta, GA, USA',
    avatar: '',
    rating: 5,
    text: 'The school spirit wear storefront was set up with clearly organized products and ordering options. Professional work and highly recommended!',
  },
  {
    id: 'client-7',
    name: 'Sophia Foster',
    role: 'Willow Creek Embroidery',
    location: 'Boston, MA, USA',
    avatar: '',
    rating: 5,
    text: 'Artwork and logo management was handled with care, and all product decoration details were organized clearly. Great work!',
  },
  {
    id: 'client-8',
    name: 'Lucas Parker',
    role: 'Silverline Promotional Products',
    location: 'Detroit, MI, USA',
    avatar: '',
    rating: 5,
    text: 'The InkSoft catalog import was prepared with structured product details and organized size and color variations. Best service!',
  },
  {
    id: 'client-9',
    name: 'Mia',
    role: 'Vice President, Red Maple Team Apparel',
    location: 'Minneapolis, MN, USA',
    avatar: '',
    rating: 5,
    text: 'The team apparel ordering portal was customized with well-organized products and a smooth store experience. Great work!',
  },
  {
    id: 'client-10',
    name: 'Mason',
    role: 'Operations Manager, Horizon Print Works',
    location: 'Albuquerque, NM, USA',
    avatar: '',
    rating: 5,
    text: 'InkSoft store maintenance and product listing updates were completed professionally, keeping the online catalog organized. Excellent work!',
  },
  {
    id: 'client-11',
    name: 'Isabella Ward',
    role: 'Pioneer Custom Apparel',
    location: 'Indianapolis, IN, USA',
    avatar: '',
    rating: 5,
    text: 'The fundraising store was configured with organized merchandise and a clear customer ordering flow. Highly recommended!',
  },
  {
    id: 'client-12',
    name: 'Logan Murphy',
    role: 'Lighthouse Graphics',
    location: 'Des Moines, IA, USA',
    avatar: '',
    rating: 5,
    text: 'Product mockups and artwork placement for custom apparel listings were prepared with great attention to detail. Highly recommended!',
  },
  {
    id: 'client-13',
    name: 'Amelia Gray',
    role: 'Urban Nest Screen Printing',
    location: 'Wichita, KS, USA',
    avatar: '',
    rating: 5,
    text: 'InkSoft product setup was handled very well, with garment colors, sizes, and decoration options organized clearly. Great service!',
  },
  {
    id: 'client-14',
    name: 'James Price',
    role: 'Clearwater Uniforms',
    location: 'Louisville, KY, USA',
    avatar: '',
    rating: 5,
    text: 'The corporate apparel store was configured with a structured catalog and easy-to-follow product options. Excellent work!',
  },
  {
    id: 'client-15',
    name: 'Charlotte Kelly',
    role: 'Golden Gate Apparel',
    location: 'New Mexico, USA',
    avatar: '',
    rating: 5,
    text: 'Digital and screen-print pricing grids were organized clearly for custom garment products. Professional work and highly recommended!',
  },
];
