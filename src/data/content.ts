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
    description: "WU SOFTBALL is included in FJX Studio’s USA portfolio as a softball merchandise storefront. For WU SOFTBALL, the InkSoft support scope can cover catalog organization, product data entry, approved price mapping, and logo placement on the correct apparel items, with product details maintained for shoppers in the USA.",
    image: '/portfolio/wu-softball.webp',
    liveUrl: 'https://stores.inksoft.com/wusoftball/shop/home',
  },
  {
    id: 'store-2',
    name: 'DBG BASKETBALL',
    category: 'InkSoft · Sports team',
    description: "The DBG BASKETBALL project represents a USA-focused basketball online store in FJX Studio’s portfolio. For DBG BASKETBALL, the InkSoft support scope can cover apparel catalog updates, image and information entry, option setup, and review of the displayed prices, with product details maintained for shoppers in the USA.",
    image: '/portfolio/dbg-basketball.webp',
    liveUrl: 'https://shop.arelistores.com/dbg_basketball/shop/home',
  },
  {
    id: 'store-3',
    name: 'TRUCKER THOUGH',
    category: 'InkSoft · Print-on-Demand',
    description: "FJX Studio features TRUCKER THOUGH as a print and promotional storefront project serving its community in the USA. For TRUCKER THOUGH, the InkSoft support scope can cover daily storefront updates, clear product descriptions, size and color options, and consistent decoration details, with product details maintained for shoppers in the USA.",
    image: '/portfolio/truck.webp',
    liveUrl: 'https://stores.inksoft.com/truck/shop/',
  },
  {
    id: 'store-4',
    name: 'TAYLOR MADE FARM',
    category: 'InkSoft · Corporate',
    description: "For TAYLOR MADE FARM, the portfolio highlights online merchandise support for a equestrian organization in the USA. For TAYLOR MADE FARM, the InkSoft support scope can cover store maintenance, structured product uploads, garment option details, and alignment of artwork with the intended products, with product details maintained for shoppers in the USA.",
    image: '/portfolio/taylormadefarm.webp',
    liveUrl: 'https://stores.inksoft.com/taylormadefarm/shop/home',
  },
  {
    id: 'store-5',
    name: 'BETH CENTER SKI CLUB',
    category: 'InkSoft · Club',
    description: "BETH CENTER SKI CLUB brings a organization store example to FJX Studio’s USA eCommerce portfolio. For BETH CENTER SKI CLUB, the InkSoft support scope can cover new item entry, variant organization, price updates, and careful positioning of logos or supplied artwork, with product details maintained for shoppers in the USA.",
    image: '/portfolio/bethcentercheer.webp',
    liveUrl: 'https://stores.inksoft.com/bethcentercheer/shop/home',
  },
  {
    id: 'store-6',
    name: 'FALCON GYMNASTICS',
    category: 'InkSoft · Fundraising',
    description: "This FALCON GYMNASTICS portfolio entry focuses on the merchandise needs of a gymnastics organization in the USA. For FALCON GYMNASTICS, the InkSoft support scope can cover ongoing listing updates, product option checks, price mapping, and placement of approved logos on merchandise, with product details maintained for shoppers in the USA.",
    image: '/portfolio/falcon.webp',
    liveUrl: 'https://stores.inksoft.com/FalconGymnastics/shop/home',
  },
  {
    id: 'store-extra-2',
    name: 'FAIRPORT CREW CLUB',
    category: 'InkSoft · Store Activation',
    description: "Within FJX Studio’s USA portfolio, FAIRPORT CREW CLUB is presented as a dedicated organization online storefront. For FAIRPORT CREW CLUB, the InkSoft support scope can cover routine store administration, catalog additions, pricing alignment, and product-by-product logo placement, with product details maintained for shoppers in the USA.",
    image: '/portfolio/fairport-crew-club.webp',
    liveUrl: 'https://stores.inksoft.com/fairport_crew_club/shop/home',
  },
  {
    id: 'store-extra-3',
    name: 'RIO RANCHO BASEBALL & SOFTBALL',
    category: 'InkSoft · Sports Store',
    description: "The RIO RANCHO BASEBALL & SOFTBALL store is a USA portfolio example connected to softball apparel and organization merchandise. For RIO RANCHO BASEBALL & SOFTBALL, the InkSoft support scope can cover product uploads, garment option setup, pricing checks, and artwork positioning across the selected products, with product details maintained for shoppers in the USA.",
    image: '/portfolio/rio-rancho-baseball-softball.webp',
    liveUrl: 'https://stores.inksoft.com/rioranchobaseballsoftball/shop/home',
  },
  {
    id: 'store-extra-4',
    name: 'CAT TAILS PUPPY PAWS',
    category: 'InkSoft · Community Store',
    description: "FJX Studio’s portfolio presents CAT TAILS PUPPY PAWS as a USA-based example of a community merchandise storefront. For CAT TAILS PUPPY PAWS, the InkSoft support scope can cover product data management, decoration placement, pricing accuracy, and regular updates to the online shop, with product details maintained for shoppers in the USA.",
    image: '/portfolio/cat-tails-puppy-paws.webp',
    liveUrl: 'https://stores.inksoft.com/cat_tails_puppy_paws/shop/home',
  },
  {
    id: 'store-extra-5',
    name: 'FORGED',
    category: 'InkSoft · Apparel Store',
    description: "The FORGED project adds a organization merchandise use case to FJX Studio’s USA storefront portfolio. For FORGED, the InkSoft support scope can cover catalog maintenance, product image placement, price configuration, and checks that supplied branding matches each listing, with product details maintained for shoppers in the USA.",
    image: '/portfolio/forged-apparel-store.webp',
    liveUrl: 'https://stores.inksoft.com/forged/shop/home',
  },
  {
    id: 'store-extra-6',
    name: 'WHEELING LIGHTNINGBIRDS HOCKEY',
    category: 'InkSoft · Hockey Team',
    description: "WHEELING LIGHTNINGBIRDS HOCKEY is included in FJX Studio’s USA portfolio as a hockey merchandise storefront. For WHEELING LIGHTNINGBIRDS HOCKEY, the InkSoft support scope can cover ongoing listing updates, product option checks, price mapping, and placement of approved logos on merchandise, with product details maintained for shoppers in the USA.",
    image: '/portfolio/wheeling-lightningbirds-hockey.webp',
    liveUrl: 'https://stores.inksoft.com/WheelingLightningbirdsHockey/shop/home',
  },
  {
    id: 'store-extra-7',
    name: 'ALBUQUERQUE FIRE RESCUE',
    category: 'InkSoft · Organization Store',
    description: "The ALBUQUERQUE FIRE RESCUE project represents a USA-focused public service online store in FJX Studio’s portfolio. For ALBUQUERQUE FIRE RESCUE, the InkSoft support scope can cover routine store administration, catalog additions, pricing alignment, and product-by-product logo placement, with product details maintained for shoppers in the USA.",
    image: '/portfolio/albuquerque-fire-rescue.webp',
    liveUrl: 'https://stores.inksoft.com/ABQfirerescue/shop/home',
  },
  {
    id: 'store-extra-8',
    name: 'Albany Law School Women’s Rugby',
    category: 'eCommerce Project',
    description: "FJX Studio features Albany Law School Women’s Rugby as a rugby storefront project serving its community in the USA. For Albany Law School Women’s Rugby, the InkSoft support scope can cover product uploads, garment option setup, pricing checks, and artwork positioning across the selected products, with product details maintained for shoppers in the USA.",
    image: 'https://drive.google.com/thumbnail?id=1z5BybR4x-qyv4OYvohRYkosFPeZOGuGg&sz=w1200',
    liveUrl: 'https://stores.inksoft.com/AlbanyLawSchoolWomensRugby/shop/home',
  },
  {
    id: 'store-extra-9',
    name: 'Baker Elementary School — Corporate Store',
    category: 'eCommerce Project',
    description: "For Baker Elementary School — Corporate Store, the portfolio highlights online merchandise support for a school organization in the USA. For Baker Elementary School — Corporate Store, the InkSoft support scope can cover product data management, decoration placement, pricing accuracy, and regular updates to the online shop, with product details maintained for shoppers in the USA.",
    image: 'https://drive.google.com/thumbnail?id=1VG7kuL3e3v-lc2SqQT5cZ9LtMs4SgmHO&sz=w1200',
    
  },
  {
    id: 'store-extra-10',
    name: 'Baker Elementary School — Seasonal Store',
    category: 'eCommerce Project',
    description: "Baker Elementary School — Seasonal Store brings a school store example to FJX Studio’s USA eCommerce portfolio. For Baker Elementary School — Seasonal Store, the InkSoft support scope can cover catalog maintenance, product image placement, price configuration, and checks that supplied branding matches each listing, with product details maintained for shoppers in the USA.",
    image: 'https://drive.google.com/thumbnail?id=12DGFKu5kdEkkIdmky4rtRXcoPFNeVFSb&sz=w1200',
    
  },
  {
    id: 'store-extra-11',
    name: 'B&P Brothers & Sisters — Team Store',
    category: 'eCommerce Project',
    description: "This B&P Brothers & Sisters — Team Store portfolio entry focuses on the merchandise needs of a organization organization in the USA. For B&P Brothers & Sisters — Team Store, the InkSoft support scope can cover catalog setup, product-level pricing, image coordination, and consistent display of organization branding, with product details maintained for shoppers in the USA.",
    image: 'https://drive.google.com/thumbnail?id=1kZLiFkUv6MUE8OQ3iTPhc6dYekZHAiIp&sz=w1200',
    
  },
  {
    id: 'store-extra-12',
    name: 'B&P Brothers & Sisters — Fundraiser',
    category: 'eCommerce Project',
    description: "Within FJX Studio’s USA portfolio, B&P Brothers & Sisters — Fundraiser is presented as a dedicated community online storefront. For B&P Brothers & Sisters — Fundraiser, the InkSoft support scope can cover product listing preparation, size and color mapping, storefront housekeeping, and accurate presentation of branded merchandise, with product details maintained for shoppers in the USA.",
    image: 'https://drive.google.com/thumbnail?id=1A4jI6jT0H8hOPNsKK4VR_DbuQR8XOYB6&sz=w1200',
    
  },
  {
    id: 'store-extra-13',
    name: 'BC Highlands Farm',
    category: 'eCommerce Project',
    description: "The BC Highlands Farm store is a USA portfolio example connected to equestrian apparel and organization merchandise. For BC Highlands Farm, the InkSoft support scope can cover catalog organization, product data entry, approved price mapping, and logo placement on the correct apparel items, with product details maintained for shoppers in the USA.",
    image: 'https://drive.google.com/thumbnail?id=1s8d4MghK3GzG1mkjM4KojHKsGEf3QQqb&sz=w1200',
    
  },
  {
    id: 'store-extra-14',
    name: 'Boston Spurs Supporters Club',
    category: 'InkSoft Storefront',
    description: "FJX Studio’s portfolio presents Boston Spurs Supporters Club as a USA-based example of a organization merchandise storefront. For Boston Spurs Supporters Club, the public storefront uses Big Cartel rather than InkSoft; eCommerce assistance can include apparel catalog updates, image and information entry, option setup, and review of the displayed prices, without implying a platform-specific InkSoft build.",
    image: 'https://drive.google.com/thumbnail?id=1J4_HgQtEdyrGyiAJeJO44cWT8ptpk-ow&sz=w1200',
    liveUrl: 'https://bssc.bigcartel.com/',
  },
  {
    id: 'store-extra-15',
    name: 'Bowling Green RFC',
    category: 'eCommerce Project',
    description: "The Bowling Green RFC project adds a organization merchandise use case to FJX Studio’s USA storefront portfolio. For Bowling Green RFC, the InkSoft support scope can cover daily storefront updates, clear product descriptions, size and color options, and consistent decoration details, with product details maintained for shoppers in the USA.",
    image: 'https://drive.google.com/thumbnail?id=1OEXKDERC1oHjQZZZGhILBY4ovw0gNuC_&sz=w1200',
    
  },
  {
    id: 'store-extra-16',
    name: 'Bowman Elementary School',
    category: 'eCommerce Project',
    description: "Bowman Elementary School is included in FJX Studio’s USA portfolio as a school merchandise storefront. For Bowman Elementary School, the InkSoft support scope can cover catalog setup, product-level pricing, image coordination, and consistent display of organization branding, with product details maintained for shoppers in the USA.",
    image: 'https://drive.google.com/thumbnail?id=1B0HM77d0VzPhpl76wV2RvDWZfrw-2_4l&sz=w1200',
    
  },
  {
    id: 'store-extra-17',
    name: 'Boyce Middle School',
    category: 'eCommerce Project',
    description: "The Boyce Middle School project represents a USA-focused school online store in FJX Studio’s portfolio. For Boyce Middle School, the InkSoft support scope can cover product listing preparation, size and color mapping, storefront housekeeping, and accurate presentation of branded merchandise, with product details maintained for shoppers in the USA.",
    image: 'https://drive.google.com/thumbnail?id=1CDMJV27HMoP1JinF10665fA6D7nHj2Om&sz=w1200',
    liveUrl: 'https://stores.inksoft.com/BoyceMiddleSchool/shop/home',
  },
  {
    id: 'store-extra-18',
    name: 'CAHS Soccer',
    category: 'eCommerce Project',
    description: "FJX Studio features CAHS Soccer as a soccer storefront project serving its community in the USA. For CAHS Soccer, the InkSoft support scope can cover catalog organization, product data entry, approved price mapping, and logo placement on the correct apparel items, with product details maintained for shoppers in the USA.",
    image: 'https://drive.google.com/thumbnail?id=1jbMW6PuDeeScI0ZpH3YaYl5q_uIifYcK&sz=w1200',
    
  },
  {
    id: 'store-extra-19',
    name: 'California VFD',
    category: 'eCommerce Project',
    description: "For California VFD, the portfolio highlights online merchandise support for a public service organization in the USA. For California VFD, the InkSoft support scope can cover apparel catalog updates, image and information entry, option setup, and review of the displayed prices, with product details maintained for shoppers in the USA.",
    image: 'https://drive.google.com/thumbnail?id=1sq7_Om0Z1N69lmdVNaIgnjBOJmwzCq88&sz=w1200',
    
  },
  {
    id: 'store-extra-20',
    name: 'Carolinas Geographic Rugby Union',
    category: 'eCommerce Project',
    description: "Carolinas Geographic Rugby Union brings a rugby store example to FJX Studio’s USA eCommerce portfolio. For Carolinas Geographic Rugby Union, the InkSoft support scope can cover daily storefront updates, clear product descriptions, size and color options, and consistent decoration details, with product details maintained for shoppers in the USA.",
    image: 'https://drive.google.com/thumbnail?id=1qTMXQ6zQmtPg_-yK2OljcpyVoEPUuZsk&sz=w1200',
    liveUrl: 'https://stores.inksoft.com/CarolinasGeographicRugbyUnion/shop/home',
  },
  {
    id: 'store-extra-21',
    name: 'Community Bank',
    category: 'eCommerce Project',
    description: "This Community Bank portfolio entry focuses on the merchandise needs of a community organization in the USA. For Community Bank, the InkSoft support scope can cover store maintenance, structured product uploads, garment option details, and alignment of artwork with the intended products, with product details maintained for shoppers in the USA.",
    image: 'https://drive.google.com/thumbnail?id=1jGsfkhJLf0iOnzIRRx2AvAgxPQmzzsaK&sz=w1200',
    
  },
  {
    id: 'store-extra-22',
    name: 'Waynesburg Central Boys Basketball',
    category: 'eCommerce Project',
    description: "Within FJX Studio’s USA portfolio, Waynesburg Central Boys Basketball is presented as a dedicated basketball online storefront. For Waynesburg Central Boys Basketball, the InkSoft support scope can cover new item entry, variant organization, price updates, and careful positioning of logos or supplied artwork, with product details maintained for shoppers in the USA.",
    image: 'https://drive.google.com/thumbnail?id=1nJSQmt8eSeM-bRerbOnLNzags-cMJoJA&sz=w1200',
    
  },
  {
    id: 'store-extra-23',
    name: 'Denbo Vesta 6 VFC',
    category: 'InkSoft Storefront',
    description: "The Denbo Vesta 6 VFC store is a USA portfolio example connected to organization apparel and organization merchandise. For Denbo Vesta 6 VFC, the InkSoft support scope can cover ongoing listing updates, product option checks, price mapping, and placement of approved logos on merchandise, with product details maintained for shoppers in the USA.",
    image: 'https://drive.google.com/thumbnail?id=1lemqnsxslhgDbTEw_BaMEan3qq6ju9vS&sz=w1200',
    
  },
  {
    id: 'store-extra-24',
    name: 'Duval Tides Girls High School Rugby',
    category: 'InkSoft Storefront',
    description: "FJX Studio’s portfolio presents Duval Tides Girls High School Rugby as a USA-based example of a rugby merchandise storefront. For Duval Tides Girls High School Rugby, the InkSoft support scope can cover routine store administration, catalog additions, pricing alignment, and product-by-product logo placement, with product details maintained for shoppers in the USA.",
    image: 'https://drive.google.com/thumbnail?id=1VwZNMyKg9SMEZe_vHFVYIr762dbJTbi2&sz=w1200',
    
  },
  {
    id: 'store-extra-25',
    name: 'FCSD Administration',
    category: 'Chipply Storefront',
    description: "The FCSD Administration project adds a organization merchandise use case to FJX Studio’s USA storefront portfolio. For FCSD Administration, Chipply storefront administration can include product uploads, garment option setup, pricing checks, and artwork positioning across the selected products, with product information kept clear for its USA audience.",
    image: 'https://drive.google.com/thumbnail?id=1CvrgYrNGCFuP12TMv9DF7dSmSK2ZlXif&sz=w1200',
    
  },
  {
    id: 'store-extra-26',
    name: 'For the Love of Dance',
    category: 'InkSoft Storefront',
    description: "For the Love of Dance is included in FJX Studio’s USA portfolio as a dance and performing arts merchandise storefront. For For the Love of Dance, the InkSoft support scope can cover store maintenance, structured product uploads, garment option details, and alignment of artwork with the intended products, with product details maintained for shoppers in the USA.",
    image: 'https://drive.google.com/thumbnail?id=1SRY3vlp8xRt3mILa0MckHiq0vsvOg04M&sz=w1200',
    
  },
  {
    id: 'store-extra-27',
    name: 'Frazier Cross Country',
    category: 'InkSoft Storefront',
    description: "The Frazier Cross Country project represents a USA-focused organization online store in FJX Studio’s portfolio. For Frazier Cross Country, the InkSoft support scope can cover new item entry, variant organization, price updates, and careful positioning of logos or supplied artwork, with product details maintained for shoppers in the USA.",
    image: 'https://drive.google.com/thumbnail?id=11J7UWT-XBWV3Baxa4EVy324m1zuizQ2g&sz=w1200',
    
  },
  {
    id: 'store-extra-28',
    name: 'Haven Cheer & Dance',
    category: 'eCommerce Project',
    description: "FJX Studio features Haven Cheer & Dance as a dance and performing arts storefront project serving its community in the USA. For Haven Cheer & Dance, the InkSoft support scope can cover ongoing listing updates, product option checks, price mapping, and placement of approved logos on merchandise, with product details maintained for shoppers in the USA.",
    image: 'https://drive.google.com/thumbnail?id=1grdAlDxrtLBf6ZpdxKUEXA7Enr-5ZHZ9&sz=w1200',
    
  },
  {
    id: 'store-extra-29',
    name: 'Haven Gymnastics',
    category: 'eCommerce Project',
    description: "For Haven Gymnastics, the portfolio highlights online merchandise support for a gymnastics organization in the USA. For Haven Gymnastics, the InkSoft support scope can cover routine store administration, catalog additions, pricing alignment, and product-by-product logo placement, with product details maintained for shoppers in the USA.",
    image: 'https://drive.google.com/thumbnail?id=1WomdAFHaV2V4hBvMuixWJZ_W8qQuSdMm&sz=w1200',
    
  },
  {
    id: 'store-extra-30',
    name: 'Ink Soft Store Support',
    category: 'InkSoft Storefront',
    description: "Ink Soft Store Support brings a organization store example to FJX Studio’s USA eCommerce portfolio. For Ink Soft Store Support, the InkSoft support scope can cover product uploads, garment option setup, pricing checks, and artwork positioning across the selected products, with product details maintained for shoppers in the USA.",
    image: 'https://drive.google.com/thumbnail?id=1hNQ6DaV4EK3I9nLDnOXxW-QZhUymMxqX&sz=w1200',
    
  },
  {
    id: 'store-extra-31',
    name: 'JMIBL',
    category: 'eCommerce Project',
    description: "This JMIBL portfolio entry focuses on the merchandise needs of a organization organization in the USA. For JMIBL, the InkSoft support scope can cover product data management, decoration placement, pricing accuracy, and regular updates to the online shop, with product details maintained for shoppers in the USA.",
    image: 'https://drive.google.com/thumbnail?id=14ze_9wEpAcZ3_kHDw1p3oIxNizvIs4Nb&sz=w1200',
    
  },
  {
    id: 'store-extra-32',
    name: 'JM Wrestling',
    category: 'Chipply Storefront',
    description: "Within FJX Studio’s USA portfolio, JM Wrestling is presented as a dedicated wrestling online storefront. For JM Wrestling, Chipply storefront administration can include catalog maintenance, product image placement, price configuration, and checks that supplied branding matches each listing, with product information kept clear for its USA audience.",
    image: 'https://drive.google.com/thumbnail?id=1Uw1JGK75mEWHKp5fjDcw4WEp55osmyv8&sz=w1200',
    
  },
  {
    id: 'store-extra-33',
    name: 'Keepsake Equestrian',
    category: 'InkSoft Storefront',
    description: "The Keepsake Equestrian store is a USA portfolio example connected to equestrian apparel and organization merchandise. For Keepsake Equestrian, the InkSoft support scope can cover catalog setup, product-level pricing, image coordination, and consistent display of organization branding, with product details maintained for shoppers in the USA.",
    image: 'https://drive.google.com/thumbnail?id=1Pet8L9dDnqMBaVs9TqweL-MttGeQ2CEP&sz=w1200',
    
  },
  {
    id: 'store-extra-34',
    name: 'Kenmore Rugby Club',
    category: 'InkSoft Storefront',
    description: "FJX Studio’s portfolio presents Kenmore Rugby Club as a USA-based example of a rugby merchandise storefront. For Kenmore Rugby Club, the InkSoft support scope can cover product listing preparation, size and color mapping, storefront housekeeping, and accurate presentation of branded merchandise, with product details maintained for shoppers in the USA.",
    image: 'https://drive.google.com/thumbnail?id=1AeojA1HyIMZ5ZDCERJZ5v9DhvJEqwvs8&sz=w1200',
    liveUrl: 'https://stores.inksoft.com/KenmoreRugbyClub/shop/home',
  },
  {
    id: 'store-extra-35',
    name: 'Keystone MedLink',
    category: 'Chipply Storefront',
    description: "The Keystone MedLink project adds a organization merchandise use case to FJX Studio’s USA storefront portfolio. For Keystone MedLink, Chipply storefront administration can include catalog organization, product data entry, approved price mapping, and logo placement on the correct apparel items, with product information kept clear for its USA audience.",
    image: 'https://drive.google.com/thumbnail?id=1_Rg7AEuyVmkerFFgQEbFTOvmQgJWZuLk&sz=w1200',
    
  },
  {
    id: 'store-extra-36',
    name: 'LH Fillies Youth Basketball',
    category: 'InkSoft Storefront',
    description: "LH Fillies Youth Basketball is included in FJX Studio’s USA portfolio as a basketball merchandise storefront. For LH Fillies Youth Basketball, the InkSoft support scope can cover product data management, decoration placement, pricing accuracy, and regular updates to the online shop, with product details maintained for shoppers in the USA.",
    image: 'https://drive.google.com/thumbnail?id=1XqFvAm9aVtOSUoNG8bWjr9n7K_GhzjmW&sz=w1200',
    
  },
  {
    id: 'store-extra-37',
    name: 'Louisville Women’s RFC',
    category: 'eCommerce Project',
    description: "The Louisville Women’s RFC project represents a USA-focused organization online store in FJX Studio’s portfolio. For Louisville Women’s RFC, the InkSoft support scope can cover catalog maintenance, product image placement, price configuration, and checks that supplied branding matches each listing, with product details maintained for shoppers in the USA.",
    image: 'https://drive.google.com/thumbnail?id=1aPlTTaAvbRKRUGGQBtoSYAvlpMnV0xXR&sz=w1200',
    
  },
  {
    id: 'store-extra-38',
    name: 'Mike’s Boys Basketball',
    category: 'eCommerce Project',
    description: "FJX Studio features Mike’s Boys Basketball as a basketball storefront project serving its community in the USA. For Mike’s Boys Basketball, the InkSoft support scope can cover catalog setup, product-level pricing, image coordination, and consistent display of organization branding, with product details maintained for shoppers in the USA.",
    image: 'https://drive.google.com/thumbnail?id=12vdGIiFBLXxsjTxT9m12NfGAl227BKLk&sz=w1200',
    
  },
  {
    id: 'store-extra-39',
    name: 'Monroeville Freewheelers',
    category: 'InkSoft Storefront',
    description: "For Monroeville Freewheelers, the portfolio highlights online merchandise support for a organization organization in the USA. For Monroeville Freewheelers, the InkSoft support scope can cover product listing preparation, size and color mapping, storefront housekeeping, and accurate presentation of branded merchandise, with product details maintained for shoppers in the USA.",
    image: 'https://drive.google.com/thumbnail?id=13hog4SEOO9en33i4vw7l3aTGnmdSgk39&sz=w1200',
    
  },
  {
    id: 'store-extra-40',
    name: 'Mount Rose Elementary School',
    category: 'eCommerce Project',
    description: "Mount Rose Elementary School brings a school store example to FJX Studio’s USA eCommerce portfolio. For Mount Rose Elementary School, the InkSoft support scope can cover catalog organization, product data entry, approved price mapping, and logo placement on the correct apparel items, with product details maintained for shoppers in the USA.",
    image: 'https://drive.google.com/thumbnail?id=1ZGJI2QzK7Jwnb_5U66r2eMNjHxcjzTEE&sz=w1200',
    liveUrl: 'https://stores.inksoft.com/MountRoseElementarySchool/shop/home',
  },
  {
    id: 'store-extra-41',
    name: 'Northwest Ohio Christian Youth Camp',
    category: 'InkSoft Storefront',
    description: "This Northwest Ohio Christian Youth Camp portfolio entry focuses on the merchandise needs of a organization organization in the USA. For Northwest Ohio Christian Youth Camp, the InkSoft support scope can cover apparel catalog updates, image and information entry, option setup, and review of the displayed prices, with product details maintained for shoppers in the USA.",
    image: 'https://drive.google.com/thumbnail?id=12-eKHU2fUDrb9YUnRkIbMwy-DBdYPTwb&sz=w1200',
    
  },
  {
    id: 'store-extra-42',
    name: 'Oak Ridge Elementary',
    category: 'eCommerce Project',
    description: "Within FJX Studio’s USA portfolio, Oak Ridge Elementary is presented as a dedicated school online storefront. For Oak Ridge Elementary, the InkSoft support scope can cover daily storefront updates, clear product descriptions, size and color options, and consistent decoration details, with product details maintained for shoppers in the USA.",
    image: 'https://drive.google.com/thumbnail?id=1upb0DdAFrFhiesEC5GRq3LuH9ZDl4RMV&sz=w1200',
    
  },
  {
    id: 'store-extra-43',
    name: 'Grace Christian',
    category: 'eCommerce Project',
    description: "The Grace Christian store is a USA portfolio example connected to organization apparel and organization merchandise. For Grace Christian, the InkSoft support scope can cover store maintenance, structured product uploads, garment option details, and alignment of artwork with the intended products, with product details maintained for shoppers in the USA.",
    image: 'https://drive.google.com/thumbnail?id=1Q4FlLs4Uuv1QNacJ7Q7l6h6QV8dPZBhT&sz=w1200',
    
  },
  {
    id: 'store-extra-44',
    name: 'PennWest California Student Government',
    category: 'eCommerce Project',
    description: "FJX Studio’s portfolio presents PennWest California Student Government as a USA-based example of a organization merchandise storefront. For PennWest California Student Government, the InkSoft support scope can cover new item entry, variant organization, price updates, and careful positioning of logos or supplied artwork, with product details maintained for shoppers in the USA.",
    image: 'https://drive.google.com/thumbnail?id=1jbOXYQ_7w1KBQk8CsDha_TS77s-YC8pA&sz=w1200',
    
  },
  {
    id: 'store-extra-45',
    name: 'Pittsburgh Pride All Stars — Fundraising Store',
    category: 'eCommerce Project',
    description: "The Pittsburgh Pride All Stars — Fundraising Store project adds a community merchandise use case to FJX Studio’s USA storefront portfolio. For Pittsburgh Pride All Stars — Fundraising Store, the InkSoft support scope can cover ongoing listing updates, product option checks, price mapping, and placement of approved logos on merchandise, with product details maintained for shoppers in the USA.",
    image: 'https://drive.google.com/thumbnail?id=1eEv3Qwebc2O9gdQKTDaq3lK1V1t5_60m&sz=w1200',
    
  },
  {
    id: 'store-extra-46',
    name: 'Pittsburgh Pride All Stars — Spirit Wear Store',
    category: 'eCommerce Project',
    description: "Pittsburgh Pride All Stars — Spirit Wear Store is included in FJX Studio’s USA portfolio as a organization merchandise storefront. For Pittsburgh Pride All Stars — Spirit Wear Store, the InkSoft support scope can cover apparel catalog updates, image and information entry, option setup, and review of the displayed prices, with product details maintained for shoppers in the USA.",
    image: 'https://drive.google.com/thumbnail?id=1mVTMYmGqRMoXgnfTFl4SIbeHinChEgMC&sz=w1200',
    
  },
  {
    id: 'store-extra-47',
    name: 'Pittsburgh Symphony Orchestra — Store Setup',
    category: 'InkSoft Storefront',
    description: "The Pittsburgh Symphony Orchestra — Store Setup project represents a USA-focused music online store in FJX Studio’s portfolio. For Pittsburgh Symphony Orchestra — Store Setup, the InkSoft support scope can cover daily storefront updates, clear product descriptions, size and color options, and consistent decoration details, with product details maintained for shoppers in the USA.",
    image: 'https://drive.google.com/thumbnail?id=1gd5jHJOqtH3IM-DujHRNgm7kj82g-d5h&sz=w1200',
    
  },
  {
    id: 'store-extra-48',
    name: 'Pittsburgh Symphony Orchestra Employees — Employee Store',
    category: 'InkSoft Storefront',
    description: "FJX Studio features Pittsburgh Symphony Orchestra Employees — Employee Store as a music storefront project serving its community in the USA. For Pittsburgh Symphony Orchestra Employees — Employee Store, the InkSoft support scope can cover store maintenance, structured product uploads, garment option details, and alignment of artwork with the intended products, with product details maintained for shoppers in the USA.",
    image: 'https://drive.google.com/thumbnail?id=1KuRrVhrg9A8B-qk9e0ynM2GElvhWGL7n&sz=w1200',
    
  },
  {
    id: 'store-extra-49',
    name: 'Roses Rugby',
    category: 'InkSoft Storefront',
    description: "For Roses Rugby, the portfolio highlights online merchandise support for a rugby organization in the USA. For Roses Rugby, the InkSoft support scope can cover new item entry, variant organization, price updates, and careful positioning of logos or supplied artwork, with product details maintained for shoppers in the USA.",
    image: 'https://drive.google.com/thumbnail?id=11NNSYn_nRjMKplvs79hKJNYmdJMU0C6V&sz=w1200',
    
  },
  {
    id: 'store-extra-50',
    name: 'Rugby Showcase',
    category: 'InkSoft Storefront',
    description: "Rugby Showcase brings a rugby store example to FJX Studio’s USA eCommerce portfolio. For Rugby Showcase, the InkSoft support scope can cover ongoing listing updates, product option checks, price mapping, and placement of approved logos on merchandise, with product details maintained for shoppers in the USA.",
    image: 'https://drive.google.com/thumbnail?id=1YTi2txE6aERRCoVIoeXJGLOpIf_4WQdT&sz=w1200',
    
  },
  {
    id: 'store-extra-51',
    name: 'Shayne Elementary',
    category: 'InkSoft Storefront',
    description: "This Shayne Elementary portfolio entry focuses on the merchandise needs of a school organization in the USA. For Shayne Elementary, the InkSoft support scope can cover routine store administration, catalog additions, pricing alignment, and product-by-product logo placement, with product details maintained for shoppers in the USA.",
    image: 'https://drive.google.com/thumbnail?id=1UTvx7kKFRiGljEmnrkwg_WIAxOopPJ7l&sz=w1200',
    
  },
  {
    id: 'store-extra-52',
    name: 'Shenanigans Bar & Grille',
    category: 'eCommerce Project',
    description: "Within FJX Studio’s USA portfolio, Shenanigans Bar & Grille is presented as a dedicated organization online storefront. For Shenanigans Bar & Grille, the InkSoft support scope can cover product uploads, garment option setup, pricing checks, and artwork positioning across the selected products, with product details maintained for shoppers in the USA.",
    image: 'https://drive.google.com/thumbnail?id=1XNVihqs5V80fdTJ9vJ5EyaKIrqj3w9eX&sz=w1200',
    
  },
  {
    id: 'store-extra-53',
    name: 'South Hills Dance Academy',
    category: 'eCommerce Project',
    description: "The South Hills Dance Academy store is a USA portfolio example connected to dance and performing arts apparel and organization merchandise. For South Hills Dance Academy, the InkSoft support scope can cover product data management, decoration placement, pricing accuracy, and regular updates to the online shop, with product details maintained for shoppers in the USA.",
    image: 'https://drive.google.com/thumbnail?id=12COkjjkiEMq_WeS3KBz4r2Y4w0D39CWa&sz=w1200',
    
  },
  {
    id: 'store-extra-54',
    name: 'South Park Elementary School',
    category: 'eCommerce Project',
    description: "FJX Studio’s portfolio presents South Park Elementary School as a USA-based example of a school merchandise storefront. For South Park Elementary School, the InkSoft support scope can cover catalog maintenance, product image placement, price configuration, and checks that supplied branding matches each listing, with product details maintained for shoppers in the USA.",
    image: 'https://drive.google.com/thumbnail?id=13PbJmfFuXKGDSsbMynOiiwU2aGb3NRNK&sz=w1200',
    
  },
  {
    id: 'store-extra-55',
    name: 'Special Olympics PA Team Fayette',
    category: 'InkSoft Storefront',
    description: "The Special Olympics PA Team Fayette project adds a organization merchandise use case to FJX Studio’s USA storefront portfolio. For Special Olympics PA Team Fayette, the InkSoft support scope can cover catalog setup, product-level pricing, image coordination, and consistent display of organization branding, with product details maintained for shoppers in the USA.",
    image: 'https://drive.google.com/thumbnail?id=13rksOjhac54tDQV-L6DUV1-10P-vj_wh&sz=w1200',
    
  },
  {
    id: 'store-extra-56',
    name: 'Greenfield Hawks',
    category: 'InkSoft · Youth Sports',
    description: "Greenfield Hawks is included in FJX Studio’s USA portfolio as a organization merchandise storefront. For Greenfield Hawks, the InkSoft support scope can cover routine store administration, catalog additions, pricing alignment, and product-by-product logo placement, with product details maintained for shoppers in the USA.",
    image: 'https://drive.google.com/thumbnail?id=1xLanCHBULKiRVluPNw9aXfbTo6luF49b&sz=w1200',
    
  },
  {
    id: 'store-extra-57',
    name: 'Baker Class Tees',
    category: 'InkSoft · School Apparel',
    description: "The Baker Class Tees project represents a USA-focused school online store in FJX Studio’s portfolio. For Baker Class Tees, the InkSoft support scope can cover product uploads, garment option setup, pricing checks, and artwork positioning across the selected products, with product details maintained for shoppers in the USA.",
    image: 'https://drive.google.com/thumbnail?id=157r12Adm4UMBlT1B8ymUybNtteh7jE8w&sz=w1200',
    
  },
  {
    id: 'store-extra-58',
    name: 'BRBPGA',
    category: 'InkSoft · Golf Association',
    description: "FJX Studio features BRBPGA as a golf storefront project serving its community in the USA. For BRBPGA, the InkSoft support scope can cover product data management, decoration placement, pricing accuracy, and regular updates to the online shop, with product details maintained for shoppers in the USA.",
    image: 'https://drive.google.com/thumbnail?id=1MKut9RsueBgwmTlUrNBjd1Hsvvf5g3R_&sz=w1200',
    
  },
  {
    id: 'store-extra-59',
    name: 'Community Bank Breast Cancer Awareness',
    category: 'InkSoft · Corporate Fundraising',
    description: "For Community Bank Breast Cancer Awareness, the portfolio highlights online merchandise support for a community organization in the USA. For Community Bank Breast Cancer Awareness, the InkSoft support scope can cover catalog maintenance, product image placement, price configuration, and checks that supplied branding matches each listing, with product details maintained for shoppers in the USA.",
    image: 'https://drive.google.com/thumbnail?id=115jlwIc6gFFE2BE-mZDWPYNOjrsv9H1e&sz=w1200',
    
  },
  {
    id: 'store-extra-60',
    name: 'Butler Community Band Orchestra',
    category: 'InkSoft · Community Music',
    description: "Butler Community Band Orchestra brings a music store example to FJX Studio’s USA eCommerce portfolio. For Butler Community Band Orchestra, the InkSoft support scope can cover catalog setup, product-level pricing, image coordination, and consistent display of organization branding, with product details maintained for shoppers in the USA.",
    image: 'https://drive.google.com/thumbnail?id=1Y0Vg1IPyU0K9k0FP3Kzxla3N9JfmelbE&sz=w1200',
    
  },
  {
    id: 'store-extra-61',
    name: 'California High School Seniors',
    category: 'InkSoft · School Spirit Wear',
    description: "This California High School Seniors portfolio entry focuses on the merchandise needs of a school organization in the USA. For California High School Seniors, the InkSoft support scope can cover product listing preparation, size and color mapping, storefront housekeeping, and accurate presentation of branded merchandise, with product details maintained for shoppers in the USA.",
    image: 'https://drive.google.com/thumbnail?id=1zqUvlqCQbIsqx5Yhm77nSiuSfJqYP2Gw&sz=w1200',
    
  },
  {
    id: 'store-extra-62',
    name: 'Canton Rugby',
    category: 'InkSoft · Rugby',
    description: "Within FJX Studio’s USA portfolio, Canton Rugby is presented as a dedicated rugby online storefront. For Canton Rugby, the InkSoft support scope can cover catalog organization, product data entry, approved price mapping, and logo placement on the correct apparel items, with product details maintained for shoppers in the USA.",
    image: 'https://drive.google.com/thumbnail?id=12ct33Px1DKwBgUQq5ymU450Z8_fkimG2&sz=w1200',
    
  },
  {
    id: 'store-extra-63',
    name: 'Chasing Positivity',
    category: 'InkSoft · Brand Merchandise',
    description: "The Chasing Positivity store is a USA portfolio example connected to organization apparel and organization merchandise. For Chasing Positivity, the InkSoft support scope can cover apparel catalog updates, image and information entry, option setup, and review of the displayed prices, with product details maintained for shoppers in the USA.",
    image: 'https://drive.google.com/thumbnail?id=1Bx8PX2D5w_m2io-usBkT97jv-7k3h2m2&sz=w1200',
    
  },
  {
    id: 'store-extra-64',
    name: 'East KSG',
    category: 'InkSoft · Sports Organization',
    description: "FJX Studio’s portfolio presents East KSG as a USA-based example of a organization merchandise storefront. For East KSG, the InkSoft support scope can cover daily storefront updates, clear product descriptions, size and color options, and consistent decoration details, with product details maintained for shoppers in the USA.",
    image: 'https://drive.google.com/thumbnail?id=1tva8pPaJedXTx57ntpKgkDQcWx1GH_Nm&sz=w1200',
    
  },
  {
    id: 'store-extra-65',
    name: 'Iconic Dance Company',
    category: 'InkSoft · Dance Studio',
    description: "The Iconic Dance Company project adds a dance and performing arts merchandise use case to FJX Studio’s USA storefront portfolio. For Iconic Dance Company, the InkSoft support scope can cover store maintenance, structured product uploads, garment option details, and alignment of artwork with the intended products, with product details maintained for shoppers in the USA.",
    image: 'https://drive.google.com/thumbnail?id=1t8-9UBQpaasPVG-fsWQOZsu6EE1WiE6I&sz=w1200',
    
  },
  {
    id: 'store-extra-66',
    name: 'Indy Reapers',
    category: 'InkSoft · Softball Organization',
    description: "Indy Reapers is included in FJX Studio’s USA portfolio as a softball merchandise storefront. For Indy Reapers, the InkSoft support scope can cover product listing preparation, size and color mapping, storefront housekeeping, and accurate presentation of branded merchandise, with product details maintained for shoppers in the USA.",
    image: 'https://drive.google.com/thumbnail?id=1-h2DxkWLN9ZTTlQpJz_HdtCSrR271rsq&sz=w1200',
    
  },
  {
    id: 'store-extra-67',
    name: 'Laurel Highlands Girls Basketball',
    category: 'InkSoft · Girls Basketball',
    description: "The Laurel Highlands Girls Basketball project represents a USA-focused basketball online store in FJX Studio’s portfolio. For Laurel Highlands Girls Basketball, the InkSoft support scope can cover catalog organization, product data entry, approved price mapping, and logo placement on the correct apparel items, with product details maintained for shoppers in the USA.",
    image: 'https://drive.google.com/thumbnail?id=1ZXcwKcinifqGB_NdR3lkObsjyCEraPRb&sz=w1200',
    
  },
  {
    id: 'store-extra-68',
    name: 'IUP Men\'s Rugby',
    category: 'InkSoft · College Rugby',
    description: "FJX Studio features IUP Men's Rugby as a rugby storefront project serving its community in the USA. For IUP Men's Rugby, the InkSoft support scope can cover apparel catalog updates, image and information entry, option setup, and review of the displayed prices, with product details maintained for shoppers in the USA.",
    image: 'https://drive.google.com/thumbnail?id=1c2ZsGb3uKcg51PoBd3BQnjntLdbD9T-R&sz=w1200',
    
  },
  {
    id: 'store-extra-69',
    name: 'Lady Panthers Xtreme Softball',
    category: 'InkSoft · Softball',
    description: "For Lady Panthers Xtreme Softball, the portfolio highlights online merchandise support for a softball organization in the USA. For Lady Panthers Xtreme Softball, the InkSoft support scope can cover daily storefront updates, clear product descriptions, size and color options, and consistent decoration details, with product details maintained for shoppers in the USA.",
    image: 'https://drive.google.com/thumbnail?id=13yZvnV2J8-wKzgvjczukvpu7xKBw0-1Z&sz=w1200',
    
  },
  {
    id: 'store-extra-70',
    name: 'Midstate Football',
    category: 'InkSoft · Football',
    description: "Midstate Football brings a organization store example to FJX Studio’s USA eCommerce portfolio. For Midstate Football, the InkSoft support scope can cover store maintenance, structured product uploads, garment option details, and alignment of artwork with the intended products, with product details maintained for shoppers in the USA.",
    image: 'https://drive.google.com/thumbnail?id=1pM1H_3ztm3gSxQapFQYgnZ1hJm5ZlEGs&sz=w1200',
    
  },
  {
    id: 'store-extra-71',
    name: 'OVO Elite Basketball',
    category: 'InkSoft · Basketball',
    description: "This OVO Elite Basketball portfolio entry focuses on the merchandise needs of a basketball organization in the USA. For OVO Elite Basketball, the InkSoft support scope can cover new item entry, variant organization, price updates, and careful positioning of logos or supplied artwork, with product details maintained for shoppers in the USA.",
    image: 'https://drive.google.com/thumbnail?id=199bEYMRq0xrrvcGoc6M-wDF8DOzRYi4a&sz=w1200',
    
  },
  {
    id: 'store-extra-72',
    name: 'Rebel Fastpitch',
    category: 'InkSoft · Fastpitch Softball',
    description: "Within FJX Studio’s USA portfolio, Rebel Fastpitch is presented as a dedicated softball online storefront. For Rebel Fastpitch, the InkSoft support scope can cover ongoing listing updates, product option checks, price mapping, and placement of approved logos on merchandise, with product details maintained for shoppers in the USA.",
    image: 'https://drive.google.com/thumbnail?id=16Z-cv4zGQV_5-dI8g1LE0YKSesIreT38&sz=w1200',
    
  },
  {
    id: 'store-extra-73',
    name: 'Red Raiderz Football',
    category: 'InkSoft · Football',
    description: "The Red Raiderz Football store is a USA portfolio example connected to organization apparel and organization merchandise. For Red Raiderz Football, the InkSoft support scope can cover routine store administration, catalog additions, pricing alignment, and product-by-product logo placement, with product details maintained for shoppers in the USA.",
    image: 'https://drive.google.com/thumbnail?id=1_AZ53pPgYGK1Ku9t9vkBagxaZo2mMliF&sz=w1200',
    
  },
  {
    id: 'store-extra-74',
    name: 'Ringgold Elementary School South',
    category: 'InkSoft · Elementary School',
    description: "FJX Studio’s portfolio presents Ringgold Elementary School South as a USA-based example of a school merchandise storefront. For Ringgold Elementary School South, the InkSoft support scope can cover product uploads, garment option setup, pricing checks, and artwork positioning across the selected products, with product details maintained for shoppers in the USA.",
    image: 'https://drive.google.com/thumbnail?id=125r9BdP8E0EzB0heraiUvO5cfLBlRIv9&sz=w1200',
    
  },
  {
    id: 'store-extra-75',
    name: 'Rock Springs Tigers',
    category: 'InkSoft · School Athletics',
    description: "The Rock Springs Tigers project adds a school merchandise use case to FJX Studio’s USA storefront portfolio. For Rock Springs Tigers, the InkSoft support scope can cover product data management, decoration placement, pricing accuracy, and regular updates to the online shop, with product details maintained for shoppers in the USA.",
    image: 'https://drive.google.com/thumbnail?id=1qQjrmwjSEbnU06KQukxJvaiYd492SR51&sz=w1200',
    
  },
  {
    id: 'store-extra-76',
    name: 'Albany Law Review',
    category: 'InkSoft · Law School',
    description: "Albany Law Review is included in FJX Studio’s USA portfolio as a school merchandise storefront. For Albany Law Review, the InkSoft support scope can cover new item entry, variant organization, price updates, and careful positioning of logos or supplied artwork, with product details maintained for shoppers in the USA.",
    image: 'https://drive.google.com/thumbnail?id=1UkDC8wh-bWYl9kAdeC-z9-oNoFGY3Zfa&sz=w1200',
    
  },
  {
    id: 'store-extra-77',
    name: 'Albert Gallatin Volleyball',
    category: 'InkSoft · Volleyball',
    description: "The Albert Gallatin Volleyball project represents a USA-focused volleyball online store in FJX Studio’s portfolio. For Albert Gallatin Volleyball, the InkSoft support scope can cover ongoing listing updates, product option checks, price mapping, and placement of approved logos on merchandise, with product details maintained for shoppers in the USA.",
    image: 'https://drive.google.com/thumbnail?id=1S03j84ZMEnsc7B0i-oNudID3enFCynFm&sz=w1200',
    
  },
  {
    id: 'store-extra-78',
    name: 'Apex VBC Predators',
    category: 'InkSoft · Volleyball Club',
    description: "FJX Studio features Apex VBC Predators as a volleyball storefront project serving its community in the USA. For Apex VBC Predators, the InkSoft support scope can cover routine store administration, catalog additions, pricing alignment, and product-by-product logo placement, with product details maintained for shoppers in the USA.",
    image: 'https://drive.google.com/thumbnail?id=15ubsEz3-QWqIUhSW-4snJgsRgFe68vvo&sz=w1200',
    
  },
  {
    id: 'store-extra-79',
    name: 'Ashley Elementary School',
    category: 'InkSoft · Elementary School',
    description: "For Ashley Elementary School, the portfolio highlights online merchandise support for a school organization in the USA. For Ashley Elementary School, the InkSoft support scope can cover product uploads, garment option setup, pricing checks, and artwork positioning across the selected products, with product details maintained for shoppers in the USA.",
    image: 'https://drive.google.com/thumbnail?id=1vNLwD_BG2ay0MKFqDAgzQccENWn1g9te&sz=w1200',
    
  },
  {
    id: 'store-extra-80',
    name: 'Athlete Ventures',
    category: 'InkSoft · Athlete Organization',
    description: "Athlete Ventures brings a organization store example to FJX Studio’s USA eCommerce portfolio. For Athlete Ventures, the InkSoft support scope can cover product data management, decoration placement, pricing accuracy, and regular updates to the online shop, with product details maintained for shoppers in the USA.",
    image: 'https://drive.google.com/thumbnail?id=1x_cdEIRqRHeaKLGu7L7-f6TepwS2dpcm&sz=w1200',
    
  },
  {
    id: 'store-extra-81',
    name: 'Cecil Township Fire Department',
    category: 'InkSoft · Fire Department',
    description: "This Cecil Township Fire Department portfolio entry focuses on the merchandise needs of a public service organization in the USA. For Cecil Township Fire Department, the InkSoft support scope can cover catalog maintenance, product image placement, price configuration, and checks that supplied branding matches each listing, with product details maintained for shoppers in the USA.",
    image: 'https://drive.google.com/thumbnail?id=1m76agPy4VKIUwlEq999phMntsSrVQLnb&sz=w1200',
    
  },
  {
    id: 'store-extra-82',
    name: 'Charleroi Harvest Bounty',
    category: 'InkSoft · School Community Fundraiser',
    description: "Within FJX Studio’s USA portfolio, Charleroi Harvest Bounty is presented as a dedicated school online storefront. For Charleroi Harvest Bounty, the InkSoft support scope can cover catalog setup, product-level pricing, image coordination, and consistent display of organization branding, with product details maintained for shoppers in the USA.",
    image: 'https://drive.google.com/thumbnail?id=1NZ5VbZjx2Ns5S5V91S3PPkbG--V5w6B0&sz=w1200',
    
  },
  {
    id: 'store-extra-83',
    name: 'Conestoga Football',
    category: 'InkSoft · School Football',
    description: "The Conestoga Football store is a USA portfolio example connected to school apparel and organization merchandise. For Conestoga Football, the InkSoft support scope can cover product listing preparation, size and color mapping, storefront housekeeping, and accurate presentation of branded merchandise, with product details maintained for shoppers in the USA.",
    image: 'https://drive.google.com/thumbnail?id=1RAJPVoePZcNO6qZR0suLlWgk5M5FBXrH&sz=w1200',
    liveUrl: 'https://stores.inksoft.com/conestogaxctf',
  },
  {
    id: 'store-extra-84',
    name: 'Crescent City Blue',
    category: 'InkSoft · Team Apparel',
    description: "FJX Studio’s portfolio presents Crescent City Blue as a USA-based example of a organization merchandise storefront. For Crescent City Blue, the InkSoft support scope can cover catalog organization, product data entry, approved price mapping, and logo placement on the correct apparel items, with product details maintained for shoppers in the USA.",
    image: 'https://drive.google.com/thumbnail?id=14lD81onEVdtJWLjASwrzPmje9a2vn6RR&sz=w1200',
    
  },
  {
    id: 'store-extra-85',
    name: 'Denver Black Ice Rugby',
    category: 'InkSoft · Women\'S Rugby',
    description: "The Denver Black Ice Rugby project adds a rugby merchandise use case to FJX Studio’s USA storefront portfolio. For Denver Black Ice Rugby, the InkSoft support scope can cover apparel catalog updates, image and information entry, option setup, and review of the displayed prices, with product details maintained for shoppers in the USA.",
    image: 'https://drive.google.com/thumbnail?id=1dvKbUBzuCmBdnWxrn2YYSSkODPDt_bXQ&sz=w1200',
    
  },
  {
    id: 'store-extra-86',
    name: 'eCommerce Virtual Assistant',
    category: 'InkSoft · ECommerce Services',
    description: "eCommerce Virtual Assistant is included in FJX Studio’s USA portfolio as a organization merchandise storefront. For eCommerce Virtual Assistant, the InkSoft support scope can cover catalog maintenance, product image placement, price configuration, and checks that supplied branding matches each listing, with product details maintained for shoppers in the USA.",
    image: 'https://drive.google.com/thumbnail?id=1BzWYCO1kCohPwjQDjVTj18-jJ9H7_A4N&sz=w1200',
    
  },
  {
    id: 'store-extra-87',
    name: 'Elliott West End Athletic Association',
    category: 'InkSoft · Youth Athletics',
    description: "The Elliott West End Athletic Association project represents a USA-focused organization online store in FJX Studio’s portfolio. For Elliott West End Athletic Association, the InkSoft support scope can cover catalog setup, product-level pricing, image coordination, and consistent display of organization branding, with product details maintained for shoppers in the USA.",
    image: 'https://drive.google.com/thumbnail?id=1ThArbQ7XlFs_3rrwbLHTm496Z0dX41dm&sz=w1200',
    
  },
  {
    id: 'store-extra-88',
    name: 'Erick Bearcats',
    category: 'InkSoft · School Athletics',
    description: "FJX Studio features Erick Bearcats as a school storefront project serving its community in the USA. For Erick Bearcats, the InkSoft support scope can cover product listing preparation, size and color mapping, storefront housekeeping, and accurate presentation of branded merchandise, with product details maintained for shoppers in the USA.",
    image: 'https://drive.google.com/thumbnail?id=1Hnk9BnAPeIB-H_u0nIhuPQYFwn-Niu8F&sz=w1200',
    
  },
  {
    id: 'store-extra-89',
    name: 'Hickory Apple Festival',
    category: 'InkSoft · Community Festival',
    description: "For Hickory Apple Festival, the portfolio highlights online merchandise support for a community organization in the USA. For Hickory Apple Festival, the InkSoft support scope can cover catalog organization, product data entry, approved price mapping, and logo placement on the correct apparel items, with product details maintained for shoppers in the USA.",
    image: 'https://drive.google.com/thumbnail?id=11QGyabA8KSYLLTmY3KDX-IqWLjmhNnFs&sz=w1200',
    
  },
  {
    id: 'store-extra-90',
    name: 'Highland Farm',
    category: 'InkSoft · Farm Merchandise',
    description: "Highland Farm brings a equestrian store example to FJX Studio’s USA eCommerce portfolio. For Highland Farm, the InkSoft support scope can cover apparel catalog updates, image and information entry, option setup, and review of the displayed prices, with product details maintained for shoppers in the USA.",
    image: 'https://drive.google.com/thumbnail?id=1cJTqvg9WKP4GgFqmN7aghhrF5dC6tr2J&sz=w1200',
    
  },
  {
    id: 'store-extra-91',
    name: 'InkSoft Store Creation',
    category: 'InkSoft · InkSoft Store Setup',
    description: "This InkSoft Store Creation portfolio entry focuses on the merchandise needs of a organization organization in the USA. For InkSoft Store Creation, the InkSoft support scope can cover daily storefront updates, clear product descriptions, size and color options, and consistent decoration details, with product details maintained for shoppers in the USA.",
    image: 'https://drive.google.com/thumbnail?id=1rHYgzpo11srpT9Z4lI1ARuTDyL0Jl7qi&sz=w1200',
    
  },
  {
    id: 'store-extra-92',
    name: 'InkSoft Store Product Upload',
    category: 'InkSoft · InkSoft Product Uploads',
    description: "Within FJX Studio’s USA portfolio, InkSoft Store Product Upload is presented as a dedicated organization online storefront. For InkSoft Store Product Upload, the InkSoft support scope can cover store maintenance, structured product uploads, garment option details, and alignment of artwork with the intended products, with product details maintained for shoppers in the USA.",
    image: 'https://drive.google.com/thumbnail?id=1YzNP4j9SmhAeqChDeY69DSLP84pGu4U5&sz=w1200',
    
  },
  {
    id: 'store-extra-93',
    name: 'IUP Association for Student Development',
    category: 'InkSoft · Student Organization',
    description: "The IUP Association for Student Development store is a USA portfolio example connected to organization apparel and organization merchandise. For IUP Association for Student Development, the InkSoft support scope can cover new item entry, variant organization, price updates, and careful positioning of logos or supplied artwork, with product details maintained for shoppers in the USA.",
    image: 'https://drive.google.com/thumbnail?id=1kOlVweahbiX8VeSaqfPE_jbZYsyHS3dQ&sz=w1200',
    
  },
  {
    id: 'store-extra-94',
    name: 'JackPrint Signage and Promotional Products',
    category: 'InkSoft · Print And Promotional Products',
    description: "FJX Studio’s portfolio presents JackPrint Signage and Promotional Products as a USA-based example of a print and promotional merchandise storefront. For JackPrint Signage and Promotional Products, the InkSoft support scope can cover ongoing listing updates, product option checks, price mapping, and placement of approved logos on merchandise, with product details maintained for shoppers in the USA.",
    image: 'https://drive.google.com/thumbnail?id=1Mn7s74z7jzeOvy5zD3OYlWqiRIDxucHS&sz=w1200',
    
  },
  {
    id: 'store-extra-95',
    name: 'Marlins Baseball',
    category: 'InkSoft · Baseball',
    description: "The Marlins Baseball project adds a baseball merchandise use case to FJX Studio’s USA storefront portfolio. For Marlins Baseball, the InkSoft support scope can cover routine store administration, catalog additions, pricing alignment, and product-by-product logo placement, with product details maintained for shoppers in the USA.",
    image: 'https://drive.google.com/thumbnail?id=1UAX4iKfzx4MClx-OumenhnTpjDeF8uFk&sz=w1200',
    
  },
  {
    id: 'store-extra-96',
    name: 'NOAASHIP',
    category: 'InkSoft · Organization Apparel',
    description: "NOAASHIP is included in FJX Studio’s USA portfolio as a organization merchandise storefront. For NOAASHIP, the InkSoft support scope can cover daily storefront updates, clear product descriptions, size and color options, and consistent decoration details, with product details maintained for shoppers in the USA.",
    image: 'https://drive.google.com/thumbnail?id=1DTLXI6G87paLHAZuW6yLLlon9nIWmLxl&sz=w1200',
    
  },
  {
    id: 'store-extra-97',
    name: 'North Buffalo Ninja Rugby',
    category: 'InkSoft · Rugby',
    description: "The North Buffalo Ninja Rugby project represents a USA-focused rugby online store in FJX Studio’s portfolio. For North Buffalo Ninja Rugby, the InkSoft support scope can cover store maintenance, structured product uploads, garment option details, and alignment of artwork with the intended products, with product details maintained for shoppers in the USA.",
    image: 'https://drive.google.com/thumbnail?id=1BJbY0bhuU_uxkHclC4eX0GhBiUVwfWrw&sz=w1200',
    
  },
  {
    id: 'store-extra-98',
    name: 'Orchard Park Youth Rugby Club',
    category: 'InkSoft · Youth Rugby',
    description: "FJX Studio features Orchard Park Youth Rugby Club as a rugby storefront project serving its community in the USA. For Orchard Park Youth Rugby Club, the InkSoft support scope can cover new item entry, variant organization, price updates, and careful positioning of logos or supplied artwork, with product details maintained for shoppers in the USA.",
    image: 'https://drive.google.com/thumbnail?id=1Mz1EFjx3knFh3B2zsaGcUnNyQSkG4f-_&sz=w1200',
    
  },
  {
    id: 'store-extra-99',
    name: 'Resurrection Lutheran Preschool',
    category: 'InkSoft · Preschool',
    description: "For Resurrection Lutheran Preschool, the portfolio highlights online merchandise support for a school organization in the USA. For Resurrection Lutheran Preschool, the InkSoft support scope can cover ongoing listing updates, product option checks, price mapping, and placement of approved logos on merchandise, with product details maintained for shoppers in the USA.",
    image: 'https://drive.google.com/thumbnail?id=1MIWxji1oMuJvyuJBHY2GbcuS1PaEg2_x&sz=w1200',
    
  },
  {
    id: 'store-extra-100',
    name: 'Ringer Gold Soccer',
    category: 'InkSoft · Soccer',
    description: "Ringer Gold Soccer brings a soccer store example to FJX Studio’s USA eCommerce portfolio. For Ringer Gold Soccer, the InkSoft support scope can cover routine store administration, catalog additions, pricing alignment, and product-by-product logo placement, with product details maintained for shoppers in the USA.",
    image: 'https://drive.google.com/thumbnail?id=1ByHIM8d5C3yGnpdcAAC1WfT56ZYyccyt&sz=w1200',
    
  },
  {
    id: 'store-extra-101',
    name: 'Rise Above Dance Academy',
    category: 'InkSoft · Dance Academy',
    description: "This Rise Above Dance Academy portfolio entry focuses on the merchandise needs of a dance and performing arts organization in the USA. For Rise Above Dance Academy, the InkSoft support scope can cover product uploads, garment option setup, pricing checks, and artwork positioning across the selected products, with product details maintained for shoppers in the USA.",
    image: 'https://drive.google.com/thumbnail?id=1lN55I4fSiyPFWu3T3f3b_thdxddp1QNR&sz=w1200',
    
  },
  {
    id: 'store-extra-102',
    name: 'Rose Rugby',
    category: 'InkSoft · Rugby',
    description: "Within FJX Studio’s USA portfolio, Rose Rugby is presented as a dedicated rugby online storefront. For Rose Rugby, the InkSoft support scope can cover product data management, decoration placement, pricing accuracy, and regular updates to the online shop, with product details maintained for shoppers in the USA.",
    image: 'https://drive.google.com/thumbnail?id=1ugYRIawiccX80jioGAhBddnMdfP0WSw8&sz=w1200',
    
  },
  {
    id: 'store-extra-103',
    name: 'Rossview Elementary School',
    category: 'InkSoft · Elementary School',
    description: "The Rossview Elementary School store is a USA portfolio example connected to school apparel and organization merchandise. For Rossview Elementary School, the InkSoft support scope can cover catalog maintenance, product image placement, price configuration, and checks that supplied branding matches each listing, with product details maintained for shoppers in the USA.",
    image: 'https://drive.google.com/thumbnail?id=1n5Nj8IgeMvIWKYQpg-sj1wxVMHR3MgCj&sz=w1200',
    
  },
  {
    id: 'store-extra-104',
    name: 'San Diego Surfers Women\'s Rugby',
    category: 'InkSoft · Women\'S Rugby',
    description: "FJX Studio’s portfolio presents San Diego Surfers Women's Rugby as a USA-based example of a rugby merchandise storefront. For San Diego Surfers Women's Rugby, the InkSoft support scope can cover catalog setup, product-level pricing, image coordination, and consistent display of organization branding, with product details maintained for shoppers in the USA.",
    image: 'https://drive.google.com/thumbnail?id=1wYCpCW0n_db5RFqHdytgAIUv5vO476qb&sz=w1200',
    liveUrl: 'https://stores.inksoft.com/SanDiegoSurfersWomensRugby/shop/home',
  },
  {
    id: 'store-extra-105',
    name: 'Souderton Area Community Aquatics',
    category: 'InkSoft · Aquatics',
    description: "The Souderton Area Community Aquatics project adds a aquatics merchandise use case to FJX Studio’s USA storefront portfolio. For Souderton Area Community Aquatics, the InkSoft support scope can cover product listing preparation, size and color mapping, storefront housekeeping, and accurate presentation of branded merchandise, with product details maintained for shoppers in the USA.",
    image: 'https://drive.google.com/thumbnail?id=1WlonxRQQiZHjHoSbyvPPz6lfHUg4f0nZ&sz=w1200',
    
  },
  {
    id: 'store-extra-106',
    name: 'South Hills Catholic Athletics',
    category: 'InkSoft · School Athletics',
    description: "South Hills Catholic Athletics is included in FJX Studio’s USA portfolio as a school merchandise storefront. For South Hills Catholic Athletics, the InkSoft support scope can cover product uploads, garment option setup, pricing checks, and artwork positioning across the selected products, with product details maintained for shoppers in the USA.",
    image: 'https://drive.google.com/thumbnail?id=1NjS1btjepmSa6WjWVcphdplALM47HK4F&sz=w1200',
    
  },
  {
    id: 'store-extra-107',
    name: 'St Sebastian Regional Catholic',
    category: 'InkSoft · Catholic School',
    description: "The St Sebastian Regional Catholic project represents a USA-focused school online store in FJX Studio’s portfolio. For St Sebastian Regional Catholic, the InkSoft support scope can cover product data management, decoration placement, pricing accuracy, and regular updates to the online shop, with product details maintained for shoppers in the USA.",
    image: 'https://drive.google.com/thumbnail?id=11Lm8R3kv0F9gclNhHUBMkoCyj5y9W_qn&sz=w1200',
    
  },
  {
    id: 'store-extra-108',
    name: 'Tippy Toes Dance',
    category: 'InkSoft · Dance Studio',
    description: "FJX Studio features Tippy Toes Dance as a dance and performing arts storefront project serving its community in the USA. For Tippy Toes Dance, the InkSoft support scope can cover catalog maintenance, product image placement, price configuration, and checks that supplied branding matches each listing, with product details maintained for shoppers in the USA.",
    image: 'https://drive.google.com/thumbnail?id=1hlZOqfHKHOYBvNHz7cff0_uSZWYKBex-&sz=w1200',
    
  },
  {
    id: 'store-extra-109',
    name: 'Trinity Girls Youth Basketball',
    category: 'InkSoft · Youth Basketball',
    description: "For Trinity Girls Youth Basketball, the portfolio highlights online merchandise support for a basketball organization in the USA. For Trinity Girls Youth Basketball, the InkSoft support scope can cover catalog setup, product-level pricing, image coordination, and consistent display of organization branding, with product details maintained for shoppers in the USA.",
    image: 'https://drive.google.com/thumbnail?id=1R97CmYM0N7Rpd8Iv7L83RX8uGCYplMeE&sz=w1200',
    
  },
  {
    id: 'store-extra-110',
    name: 'Union Elementary Dolphins',
    category: 'InkSoft · Elementary School',
    description: "Union Elementary Dolphins brings a school store example to FJX Studio’s USA eCommerce portfolio. For Union Elementary Dolphins, the InkSoft support scope can cover product listing preparation, size and color mapping, storefront housekeeping, and accurate presentation of branded merchandise, with product details maintained for shoppers in the USA.",
    image: 'https://drive.google.com/thumbnail?id=1B8dqerlbaT6NOOFut_kq4T6jpUp0KJin&sz=w1200',
    
  },
  {
    id: 'store-extra-111',
    name: 'Uniontown',
    category: 'InkSoft · Community Apparel',
    description: "This Uniontown portfolio entry focuses on the merchandise needs of a community organization in the USA. For Uniontown, the InkSoft support scope can cover catalog organization, product data entry, approved price mapping, and logo placement on the correct apparel items, with product details maintained for shoppers in the USA.",
    image: 'https://drive.google.com/thumbnail?id=1b87IZTRRbUoqgnuBfCt294UtMui1lXG-&sz=w1200',
    
  },
  {
    id: 'store-extra-112',
    name: 'Washington Marching Band',
    category: 'InkSoft · Marching Band',
    description: "Within FJX Studio’s USA portfolio, Washington Marching Band is presented as a dedicated music online storefront. For Washington Marching Band, the InkSoft support scope can cover apparel catalog updates, image and information entry, option setup, and review of the displayed prices, with product details maintained for shoppers in the USA.",
    image: 'https://drive.google.com/thumbnail?id=1u1NpBHvs0mLqGW41hT2HDz5WVP1YB-x0&sz=w1200',
    
  },
  {
    id: 'store-extra-113',
    name: 'Yough Band',
    category: 'InkSoft · School Marching Band',
    description: "The Yough Band store is a USA portfolio example connected to school apparel and organization merchandise. For Yough Band, the InkSoft support scope can cover daily storefront updates, clear product descriptions, size and color options, and consistent decoration details, with product details maintained for shoppers in the USA.",
    image: 'https://drive.google.com/thumbnail?id=1ifVqn8aU6VvvEjVhfkjTXvGQNvjE-WfV&sz=w1200',
    
  },
  {
    id: 'uploaded-portfolio-1',
    name: "147 EARS",
    category: "InkSoft · Organization Store",
    description: "FJX Studio’s portfolio presents 147 EARS as a USA-based example of a organization merchandise storefront. For 147 EARS, the InkSoft support scope can cover store maintenance, structured product uploads, garment option details, and alignment of artwork with the intended products, with product details maintained for shoppers in the USA.",
    image: '/images/portfolio/147EARS.webp',
  },
  {
    id: 'uploaded-portfolio-2',
    name: "Alex E Paris Contracting Co",
    category: "InkSoft · Organization Store",
    description: "The Alex E Paris Contracting Co project adds a corporate merchandise use case to FJX Studio’s USA storefront portfolio. For Alex E Paris Contracting Co, the InkSoft support scope can cover new item entry, variant organization, price updates, and careful positioning of logos or supplied artwork, with product details maintained for shoppers in the USA.",
    image: '/images/portfolio/AlexEParisContractingCo.webp',
  },
  {
    id: 'uploaded-portfolio-3',
    name: "Avella Boys Basketball",
    category: "InkSoft · Sports Team",
    description: "Avella Boys Basketball is included in FJX Studio’s USA portfolio as a basketball merchandise storefront. For Avella Boys Basketball, the InkSoft support scope can cover catalog organization, product data entry, approved price mapping, and logo placement on the correct apparel items, with product details maintained for shoppers in the USA.",
    image: '/images/portfolio/AvellaBoysBasketball.webp',
  },
  {
    id: 'uploaded-portfolio-4',
    name: "Baldwin Boys Basketball",
    category: "InkSoft · Sports Team",
    description: "The Baldwin Boys Basketball project represents a USA-focused basketball online store in FJX Studio’s portfolio. For Baldwin Boys Basketball, the InkSoft support scope can cover apparel catalog updates, image and information entry, option setup, and review of the displayed prices, with product details maintained for shoppers in the USA.",
    image: '/images/portfolio/BaldwinBoysBasketball.webp',
  },
  {
    id: 'uploaded-portfolio-5',
    name: "Belle Vernon Bowling",
    category: "InkSoft · Sports Team",
    description: "FJX Studio features Belle Vernon Bowling as a organization storefront project serving its community in the USA. For Belle Vernon Bowling, the InkSoft support scope can cover daily storefront updates, clear product descriptions, size and color options, and consistent decoration details, with product details maintained for shoppers in the USA.",
    image: '/images/portfolio/BelleVernonBowling.webp',
  },
  {
    id: 'uploaded-portfolio-6',
    name: "Bentworth Girls Basketball",
    category: "InkSoft · Sports Team",
    description: "For Bentworth Girls Basketball, the portfolio highlights online merchandise support for a basketball organization in the USA. For Bentworth Girls Basketball, the InkSoft support scope can cover store maintenance, structured product uploads, garment option details, and alignment of artwork with the intended products, with product details maintained for shoppers in the USA.",
    image: '/images/portfolio/BentworthGirlsBasketball.webp',
  },
  {
    id: 'uploaded-portfolio-7',
    name: "CORE Natural Resources",
    category: "InkSoft · Organization & Corporate",
    description: "CORE Natural Resources brings a corporate store example to FJX Studio’s USA eCommerce portfolio. For CORE Natural Resources, the InkSoft support scope can cover new item entry, variant organization, price updates, and careful positioning of logos or supplied artwork, with product details maintained for shoppers in the USA.",
    image: '/images/portfolio/CORENaturalResources.webp',
  },
  {
    id: 'uploaded-portfolio-8',
    name: "Charleroi Boys Basketball",
    category: "InkSoft · Sports Team",
    description: "This Charleroi Boys Basketball portfolio entry focuses on the merchandise needs of a basketball organization in the USA. For Charleroi Boys Basketball, the InkSoft support scope can cover ongoing listing updates, product option checks, price mapping, and placement of approved logos on merchandise, with product details maintained for shoppers in the USA.",
    image: '/images/portfolio/CharleroiBoysBasketball.webp',
  },
  {
    id: 'uploaded-portfolio-9',
    name: "Columbia Rhinos RFC",
    category: "InkSoft · Organization Store",
    description: "Within FJX Studio’s USA portfolio, Columbia Rhinos RFC is presented as a dedicated organization online storefront. For Columbia Rhinos RFC, the InkSoft support scope can cover routine store administration, catalog additions, pricing alignment, and product-by-product logo placement, with product details maintained for shoppers in the USA.",
    image: '/images/portfolio/ColumbiaRhinosRFC.webp',
  },
  {
    id: 'uploaded-portfolio-10',
    name: "Communities In Schools WV",
    category: "InkSoft · School & Education",
    description: "The Communities In Schools WV store is a USA portfolio example connected to school apparel and organization merchandise. For Communities In Schools WV, the InkSoft support scope can cover product uploads, garment option setup, pricing checks, and artwork positioning across the selected products, with product details maintained for shoppers in the USA.",
    image: '/images/portfolio/CommunitiesInSchoolsWV.webp',
  },
  {
    id: 'uploaded-portfolio-11',
    name: "Community Aid",
    category: "InkSoft · Organization Store",
    description: "FJX Studio’s portfolio presents Community Aid as a USA-based example of a community merchandise storefront. For Community Aid, the InkSoft support scope can cover product data management, decoration placement, pricing accuracy, and regular updates to the online shop, with product details maintained for shoppers in the USA.",
    image: '/images/portfolio/CommunityAid.webp',
  },
  {
    id: 'uploaded-portfolio-12',
    name: "Doylestown Rugby Academy",
    category: "InkSoft · Sports Team",
    description: "The Doylestown Rugby Academy project adds a rugby merchandise use case to FJX Studio’s USA storefront portfolio. For Doylestown Rugby Academy, the InkSoft support scope can cover catalog maintenance, product image placement, price configuration, and checks that supplied branding matches each listing, with product details maintained for shoppers in the USA.",
    image: '/images/portfolio/DoylestownRugbyAcademy.webp',
  },
  {
    id: 'uploaded-portfolio-13',
    name: "Freedom Track Field",
    category: "InkSoft · Sports Team",
    description: "Freedom Track Field is included in FJX Studio’s USA portfolio as a organization merchandise storefront. For Freedom Track Field, the InkSoft support scope can cover ongoing listing updates, product option checks, price mapping, and placement of approved logos on merchandise, with product details maintained for shoppers in the USA.",
    image: '/images/portfolio/FreedomTrackField.webp',
  },
  {
    id: 'uploaded-portfolio-14',
    name: "Gainesville Hogs Rugby Club",
    category: "InkSoft · Sports Team",
    description: "The Gainesville Hogs Rugby Club project represents a USA-focused rugby online store in FJX Studio’s portfolio. For Gainesville Hogs Rugby Club, the InkSoft support scope can cover routine store administration, catalog additions, pricing alignment, and product-by-product logo placement, with product details maintained for shoppers in the USA.",
    image: '/images/portfolio/GainesvilleHogsRugbyClub.webp',
  },
  {
    id: 'uploaded-portfolio-15',
    name: "Geibel Catholic Varsity Cheer",
    category: "InkSoft · Sports Team",
    description: "FJX Studio features Geibel Catholic Varsity Cheer as a dance and performing arts storefront project serving its community in the USA. For Geibel Catholic Varsity Cheer, the InkSoft support scope can cover product uploads, garment option setup, pricing checks, and artwork positioning across the selected products, with product details maintained for shoppers in the USA.",
    image: '/images/portfolio/GeibelCatholicVarsityCheer.webp',
  },
  {
    id: 'uploaded-portfolio-16',
    name: "Hampstead Dance Academy",
    category: "InkSoft · Dance & Performing Arts",
    description: "For Hampstead Dance Academy, the portfolio highlights online merchandise support for a dance and performing arts organization in the USA. For Hampstead Dance Academy, the InkSoft support scope can cover product data management, decoration placement, pricing accuracy, and regular updates to the online shop, with product details maintained for shoppers in the USA.",
    image: '/images/portfolio/HampsteadDanceAcademy.webp',
  },
  {
    id: 'uploaded-portfolio-17',
    name: "Lou Henry Elementary",
    category: "InkSoft · School & Education",
    description: "Lou Henry Elementary brings a school store example to FJX Studio’s USA eCommerce portfolio. For Lou Henry Elementary, the InkSoft support scope can cover catalog maintenance, product image placement, price configuration, and checks that supplied branding matches each listing, with product details maintained for shoppers in the USA.",
    image: '/images/portfolio/LouHenryElementary.webp',
  },
  {
    id: 'uploaded-portfolio-18',
    name: "Mapletown Basketball",
    category: "InkSoft · Sports Team",
    description: "This Mapletown Basketball portfolio entry focuses on the merchandise needs of a basketball organization in the USA. For Mapletown Basketball, the InkSoft support scope can cover catalog setup, product-level pricing, image coordination, and consistent display of organization branding, with product details maintained for shoppers in the USA.",
    image: '/images/portfolio/MapletownBasketball.webp',
  },
  {
    id: 'uploaded-portfolio-19',
    name: "Mc Keesport Area High School",
    category: "InkSoft · School & Education",
    description: "Within FJX Studio’s USA portfolio, Mc Keesport Area High School is presented as a dedicated school online storefront. For Mc Keesport Area High School, the InkSoft support scope can cover product listing preparation, size and color mapping, storefront housekeeping, and accurate presentation of branded merchandise, with product details maintained for shoppers in the USA.",
    image: '/images/portfolio/McKeesportAreaHighSchool.webp',
  },
  {
    id: 'uploaded-portfolio-20',
    name: "Mon Valley Smoke Baseball",
    category: "InkSoft · Sports Team",
    description: "The Mon Valley Smoke Baseball store is a USA portfolio example connected to baseball apparel and organization merchandise. For Mon Valley Smoke Baseball, the InkSoft support scope can cover catalog organization, product data entry, approved price mapping, and logo placement on the correct apparel items, with product details maintained for shoppers in the USA.",
    image: '/images/portfolio/MonValleySmokeBaseball.webp',
  },
  {
    id: 'uploaded-portfolio-21',
    name: "Montour Soccer",
    category: "InkSoft · Sports Team",
    description: "FJX Studio’s portfolio presents Montour Soccer as a USA-based example of a soccer merchandise storefront. For Montour Soccer, the InkSoft support scope can cover apparel catalog updates, image and information entry, option setup, and review of the displayed prices, with product details maintained for shoppers in the USA.",
    image: '/images/portfolio/MontourSoccer.webp',
  },
  {
    id: 'uploaded-portfolio-22',
    name: "Morgantown HS Marching Band",
    category: "InkSoft · Organization Store",
    description: "The Morgantown HS Marching Band project adds a music merchandise use case to FJX Studio’s USA storefront portfolio. For Morgantown HS Marching Band, the InkSoft support scope can cover daily storefront updates, clear product descriptions, size and color options, and consistent decoration details, with product details maintained for shoppers in the USA.",
    image: '/images/portfolio/MorgantownHSMarchingBand.webp',
  },
  {
    id: 'uploaded-portfolio-23',
    name: "Mudsock Youth Rugby",
    category: "InkSoft · Sports Team",
    description: "Mudsock Youth Rugby is included in FJX Studio’s USA portfolio as a rugby merchandise storefront. For Mudsock Youth Rugby, the InkSoft support scope can cover catalog setup, product-level pricing, image coordination, and consistent display of organization branding, with product details maintained for shoppers in the USA.",
    image: '/images/portfolio/MudsockYouthRugby.webp',
  },
  {
    id: 'uploaded-portfolio-24',
    name: "NOAA Milford Lab",
    category: "InkSoft · Organization & Corporate",
    description: "The NOAA Milford Lab project represents a USA-focused corporate online store in FJX Studio’s portfolio. For NOAA Milford Lab, the InkSoft support scope can cover product listing preparation, size and color mapping, storefront housekeeping, and accurate presentation of branded merchandise, with product details maintained for shoppers in the USA.",
    image: '/images/portfolio/NOAAMilfordLab.webp',
  },
  {
    id: 'uploaded-portfolio-25',
    name: "NOAA Ship Oscar Elton Sette",
    category: "InkSoft · Organization & Corporate",
    description: "FJX Studio features NOAA Ship Oscar Elton Sette as a corporate storefront project serving its community in the USA. For NOAA Ship Oscar Elton Sette, the InkSoft support scope can cover catalog organization, product data entry, approved price mapping, and logo placement on the correct apparel items, with product details maintained for shoppers in the USA.",
    image: '/images/portfolio/NOAAShipOscarEltonSette.webp',
  },
  {
    id: 'uploaded-portfolio-26',
    name: "North Pitt United Rugby Club",
    category: "InkSoft · Sports Team",
    description: "For North Pitt United Rugby Club, the portfolio highlights online merchandise support for a rugby organization in the USA. For North Pitt United Rugby Club, the InkSoft support scope can cover apparel catalog updates, image and information entry, option setup, and review of the displayed prices, with product details maintained for shoppers in the USA.",
    image: '/images/portfolio/NorthPittUnitedRugbyClub.webp',
  },
  {
    id: 'uploaded-portfolio-27',
    name: "Ohio Cyber Academy",
    category: "InkSoft · School & Education",
    description: "Ohio Cyber Academy brings a school store example to FJX Studio’s USA eCommerce portfolio. For Ohio Cyber Academy, the InkSoft support scope can cover daily storefront updates, clear product descriptions, size and color options, and consistent decoration details, with product details maintained for shoppers in the USA.",
    image: '/images/portfolio/OhioCyberAcademy.webp',
  },
  {
    id: 'uploaded-portfolio-28',
    name: "Outlaws Softball",
    category: "InkSoft · Sports Team",
    description: "This Outlaws Softball portfolio entry focuses on the merchandise needs of a softball organization in the USA. For Outlaws Softball, the InkSoft support scope can cover store maintenance, structured product uploads, garment option details, and alignment of artwork with the intended products, with product details maintained for shoppers in the USA.",
    image: '/images/portfolio/OutlawsSoftball.webp',
  },
  {
    id: 'uploaded-portfolio-29',
    name: "PA Lions Baseball",
    category: "InkSoft · Sports Team",
    description: "Within FJX Studio’s USA portfolio, PA Lions Baseball is presented as a dedicated baseball online storefront. For PA Lions Baseball, the InkSoft support scope can cover new item entry, variant organization, price updates, and careful positioning of logos or supplied artwork, with product details maintained for shoppers in the USA.",
    image: '/images/portfolio/PALionsBaseball.webp',
  },
  {
    id: 'uploaded-portfolio-30',
    name: "Patti Eisenhauer Dance Center",
    category: "InkSoft · Dance & Performing Arts",
    description: "The Patti Eisenhauer Dance Center store is a USA portfolio example connected to dance and performing arts apparel and organization merchandise. For Patti Eisenhauer Dance Center, the InkSoft support scope can cover ongoing listing updates, product option checks, price mapping, and placement of approved logos on merchandise, with product details maintained for shoppers in the USA.",
    image: '/images/portfolio/PattiEisenhauerDanceCente.webp',
  },
  {
    id: 'uploaded-portfolio-31',
    name: "PennWest California Medieval",
    category: "InkSoft · Organization Store",
    description: "FJX Studio’s portfolio presents PennWest California Medieval as a USA-based example of a organization merchandise storefront. For PennWest California Medieval, the InkSoft support scope can cover routine store administration, catalog additions, pricing alignment, and product-by-product logo placement, with product details maintained for shoppers in the USA.",
    image: '/images/portfolio/PennWestCalMedieva.webp',
  },
  {
    id: 'uploaded-portfolio-32',
    name: "PennWest California Medieval Store",
    category: "InkSoft · Organization Store",
    description: "The PennWest California Medieval Store project adds a organization merchandise use case to FJX Studio’s USA storefront portfolio. For PennWest California Medieval Store, the InkSoft support scope can cover product uploads, garment option setup, pricing checks, and artwork positioning across the selected products, with product details maintained for shoppers in the USA.",
    image: '/images/portfolio/PennWestCalMedieval.webp',
  },
  {
    id: 'uploaded-portfolio-33',
    name: "Performance Precast",
    category: "InkSoft · Organization & Corporate",
    description: "Performance Precast is included in FJX Studio’s USA portfolio as a corporate merchandise storefront. For Performance Precast, the InkSoft support scope can cover store maintenance, structured product uploads, garment option details, and alignment of artwork with the intended products, with product details maintained for shoppers in the USA.",
    image: '/images/portfolio/PerformancePrecast.webp',
  },
  {
    id: 'uploaded-portfolio-34',
    name: "Phoenix Specialty",
    category: "InkSoft · Organization Store",
    description: "The Phoenix Specialty project represents a USA-focused organization online store in FJX Studio’s portfolio. For Phoenix Specialty, the InkSoft support scope can cover new item entry, variant organization, price updates, and careful positioning of logos or supplied artwork, with product details maintained for shoppers in the USA.",
    image: '/images/portfolio/PhoenixSpecialty.webp',
  },
  {
    id: 'uploaded-portfolio-35',
    name: "Pickerington Central LAX",
    category: "InkSoft · Sports Team",
    description: "FJX Studio features Pickerington Central LAX as a organization storefront project serving its community in the USA. For Pickerington Central LAX, the InkSoft support scope can cover ongoing listing updates, product option checks, price mapping, and placement of approved logos on merchandise, with product details maintained for shoppers in the USA.",
    image: '/images/portfolio/PickeringtonCentralLAX.webp',
  },
  {
    id: 'uploaded-portfolio-36',
    name: "Resurrection Lutheran Preschool",
    category: "InkSoft · School & Education",
    description: "For Resurrection Lutheran Preschool, the portfolio highlights online merchandise support for a school organization in the USA. For Resurrection Lutheran Preschool, the InkSoft support scope can cover routine store administration, catalog additions, pricing alignment, and product-by-product logo placement, with product details maintained for shoppers in the USA.",
    image: '/images/portfolio/ResurrectionLutheranPreschool.webp',
  },
  {
    id: 'uploaded-portfolio-37',
    name: "SF Girls Basketball",
    category: "InkSoft · Sports Team",
    description: "SF Girls Basketball brings a basketball store example to FJX Studio’s USA eCommerce portfolio. For SF Girls Basketball, the InkSoft support scope can cover product uploads, garment option setup, pricing checks, and artwork positioning across the selected products, with product details maintained for shoppers in the USA.",
    image: '/images/portfolio/SFGirlsBasketball.webp',
  },
  {
    id: 'uploaded-portfolio-38',
    name: "South Hills Dance Academy",
    category: "InkSoft · Dance & Performing Arts",
    description: "This South Hills Dance Academy portfolio entry focuses on the merchandise needs of a dance and performing arts organization in the USA. For South Hills Dance Academy, the InkSoft support scope can cover product data management, decoration placement, pricing accuracy, and regular updates to the online shop, with product details maintained for shoppers in the USA.",
    image: '/images/portfolio/SouthHillsDanceAcademy.webp',
  },
  {
    id: 'uploaded-portfolio-39',
    name: "Stephen C Foster Elementary School",
    category: "InkSoft · School & Education",
    description: "Within FJX Studio’s USA portfolio, Stephen C Foster Elementary School is presented as a dedicated school online storefront. For Stephen C Foster Elementary School, the InkSoft support scope can cover catalog maintenance, product image placement, price configuration, and checks that supplied branding matches each listing, with product details maintained for shoppers in the USA.",
    image: '/images/portfolio/StephenCFosterElementarySchool.webp',
  },
  {
    id: 'uploaded-portfolio-40',
    name: "Tempests Rugby Champs",
    category: "InkSoft · Sports Team",
    description: "The Tempests Rugby Champs store is a USA portfolio example connected to rugby apparel and organization merchandise. For Tempests Rugby Champs, the InkSoft support scope can cover catalog setup, product-level pricing, image coordination, and consistent display of organization branding, with product details maintained for shoppers in the USA.",
    image: '/images/portfolio/TempestsRugbyChamps.webp',
  },
  {
    id: 'uploaded-portfolio-41',
    name: "The Next Step Dance Studio",
    category: "InkSoft · Dance & Performing Arts",
    description: "FJX Studio’s portfolio presents The Next Step Dance Studio as a USA-based example of a dance and performing arts merchandise storefront. For The Next Step Dance Studio, the InkSoft support scope can cover product listing preparation, size and color mapping, storefront housekeeping, and accurate presentation of branded merchandise, with product details maintained for shoppers in the USA.",
    image: '/images/portfolio/TheNextStepDanceStudio.webp',
  },
  {
    id: 'uploaded-portfolio-42',
    name: "Three Ring Eventing",
    category: "InkSoft · Equestrian",
    description: "The Three Ring Eventing project adds a equestrian merchandise use case to FJX Studio’s USA storefront portfolio. For Three Ring Eventing, the InkSoft support scope can cover catalog organization, product data entry, approved price mapping, and logo placement on the correct apparel items, with product details maintained for shoppers in the USA.",
    image: '/images/portfolio/ThreeRingEventing.webp',
  },
  {
    id: 'uploaded-portfolio-43',
    name: "Trinity Lutheran School Marysville",
    category: "InkSoft · School & Education",
    description: "Trinity Lutheran School Marysville is included in FJX Studio’s USA portfolio as a school merchandise storefront. For Trinity Lutheran School Marysville, the InkSoft support scope can cover product data management, decoration placement, pricing accuracy, and regular updates to the online shop, with product details maintained for shoppers in the USA.",
    image: '/images/portfolio/TrinityLutheranSchoolMarysville.webp',
  },
  {
    id: 'uploaded-portfolio-44',
    name: "Trinity Swimming",
    category: "InkSoft · Sports Team",
    description: "The Trinity Swimming project represents a USA-focused aquatics online store in FJX Studio’s portfolio. For Trinity Swimming, the InkSoft support scope can cover catalog maintenance, product image placement, price configuration, and checks that supplied branding matches each listing, with product details maintained for shoppers in the USA.",
    image: '/images/portfolio/TrinitySwimming.webp',
  },
  {
    id: 'uploaded-portfolio-45',
    name: "Uniontown YMCA Swim Team",
    category: "InkSoft · Sports Team",
    description: "FJX Studio features Uniontown YMCA Swim Team as a aquatics storefront project serving its community in the USA. For Uniontown YMCA Swim Team, the InkSoft support scope can cover catalog setup, product-level pricing, image coordination, and consistent display of organization branding, with product details maintained for shoppers in the USA.",
    image: '/images/portfolio/UniontownYMCASwimTeam.webp',
  },
  {
    id: 'uploaded-portfolio-46',
    name: "Upper St Clair Basketball",
    category: "InkSoft · Sports Team",
    description: "For Upper St Clair Basketball, the portfolio highlights online merchandise support for a basketball organization in the USA. For Upper St Clair Basketball, the InkSoft support scope can cover product listing preparation, size and color mapping, storefront housekeeping, and accurate presentation of branded merchandise, with product details maintained for shoppers in the USA.",
    image: '/images/portfolio/UpperStClairBasketball.webp',
  },
  {
    id: 'uploaded-portfolio-47',
    name: "Viper Owners Association",
    category: "InkSoft · Organization Store",
    description: "Viper Owners Association brings a organization store example to FJX Studio’s USA eCommerce portfolio. For Viper Owners Association, the InkSoft support scope can cover catalog organization, product data entry, approved price mapping, and logo placement on the correct apparel items, with product details maintained for shoppers in the USA.",
    image: '/images/portfolio/ViperOwnersAssoc.webp',
  },
  {
    id: 'uploaded-portfolio-48',
    name: "Warner Middle School Wrestling",
    category: "InkSoft · Sports Team",
    description: "This Warner Middle School Wrestling portfolio entry focuses on the merchandise needs of a wrestling organization in the USA. For Warner Middle School Wrestling, the InkSoft support scope can cover apparel catalog updates, image and information entry, option setup, and review of the displayed prices, with product details maintained for shoppers in the USA.",
    image: '/images/portfolio/WarnerMiddleSchoolWrestling.webp',
  },
  {
    id: 'uploaded-portfolio-49',
    name: "Wellington Wizards Rugby Club",
    category: "InkSoft · Sports Team",
    description: "Within FJX Studio’s USA portfolio, Wellington Wizards Rugby Club is presented as a dedicated rugby online storefront. For Wellington Wizards Rugby Club, the InkSoft support scope can cover daily storefront updates, clear product descriptions, size and color options, and consistent decoration details, with product details maintained for shoppers in the USA.",
    image: '/images/portfolio/WellingtonWizardsRugbyClub.webp',
  },
  {
    id: 'uploaded-portfolio-50',
    name: "West Greene Baseball",
    category: "InkSoft · Sports Team",
    description: "The West Greene Baseball store is a USA portfolio example connected to baseball apparel and organization merchandise. For West Greene Baseball, the InkSoft support scope can cover store maintenance, structured product uploads, garment option details, and alignment of artwork with the intended products, with product details maintained for shoppers in the USA.",
    image: '/images/portfolio/WestGreeneBaseball.webp',
  },
  {
    id: 'uploaded-portfolio-51',
    name: "Bethel Park Swim and Dive",
    category: "InkSoft · Sports Team",
    description: "FJX Studio’s portfolio presents Bethel Park Swim and Dive as a USA-based example of a aquatics merchandise storefront. For Bethel Park Swim and Dive, the InkSoft support scope can cover new item entry, variant organization, price updates, and careful positioning of logos or supplied artwork, with product details maintained for shoppers in the USA.",
    image: '/images/portfolio/bethelparkswimanddive.webp',
  },
  {
    id: 'uploaded-portfolio-52',
    name: "blackdiamond",
    category: "InkSoft · Organization Store",
    description: "The blackdiamond project adds a organization merchandise use case to FJX Studio’s USA storefront portfolio. For blackdiamond, the InkSoft support scope can cover ongoing listing updates, product option checks, price mapping, and placement of approved logos on merchandise, with product details maintained for shoppers in the USA.",
    image: '/images/portfolio/blackdiamond.webp',
  },
  {
    id: 'uploaded-portfolio-53',
    name: "B.O.S. Performance Stables",
    category: "InkSoft · Equestrian",
    description: "B.O.S. Performance Stables is included in FJX Studio’s USA portfolio as a equestrian merchandise storefront. For B.O.S. Performance Stables, the InkSoft support scope can cover apparel catalog updates, image and information entry, option setup, and review of the displayed prices, with product details maintained for shoppers in the USA.",
    image: '/images/portfolio/bosprestables.webp',
  },
  {
    id: 'uploaded-portfolio-54',
    name: "Calvary Chapel Brownsville",
    category: "InkSoft · Community Organization",
    description: "The Calvary Chapel Brownsville project represents a USA-focused community online store in FJX Studio’s portfolio. For Calvary Chapel Brownsville, the InkSoft support scope can cover daily storefront updates, clear product descriptions, size and color options, and consistent decoration details, with product details maintained for shoppers in the USA.",
    image: '/images/portfolio/calvarychapelbrownsville.webp',
  },
  {
    id: 'uploaded-portfolio-55',
    name: "connorsgroup",
    category: "InkSoft · Organization Store",
    description: "FJX Studio features connorsgroup as a organization storefront project serving its community in the USA. For connorsgroup, the InkSoft support scope can cover store maintenance, structured product uploads, garment option details, and alignment of artwork with the intended products, with product details maintained for shoppers in the USA.",
    image: '/images/portfolio/connorsgroup.webp',
  },
  {
    id: 'uploaded-portfolio-56',
    name: "corestore",
    category: "InkSoft · Organization Store",
    description: "For corestore, the portfolio highlights online merchandise support for a organization organization in the USA. For corestore, the InkSoft support scope can cover new item entry, variant organization, price updates, and careful positioning of logos or supplied artwork, with product details maintained for shoppers in the USA.",
    image: '/images/portfolio/corestore.webp',
  },
  {
    id: 'uploaded-portfolio-57',
    name: "crewscontrol",
    category: "InkSoft · Organization Store",
    description: "crewscontrol brings a organization store example to FJX Studio’s USA eCommerce portfolio. For crewscontrol, the InkSoft support scope can cover ongoing listing updates, product option checks, price mapping, and placement of approved logos on merchandise, with product details maintained for shoppers in the USA.",
    image: '/images/portfolio/crewscontrol.webp',
  },
  {
    id: 'uploaded-portfolio-58',
    name: "dancemasterspa",
    category: "InkSoft · Dance & Performing Arts",
    description: "This dancemasterspa portfolio entry focuses on the merchandise needs of a dance and performing arts organization in the USA. For dancemasterspa, the InkSoft support scope can cover routine store administration, catalog additions, pricing alignment, and product-by-product logo placement, with product details maintained for shoppers in the USA.",
    image: '/images/portfolio/dancemasterspa.webp',
  },
  {
    id: 'uploaded-portfolio-59',
    name: "FC Girls Basketball",
    category: "InkSoft · Sports Team",
    description: "Within FJX Studio’s USA portfolio, FC Girls Basketball is presented as a dedicated basketball online storefront. For FC Girls Basketball, the InkSoft support scope can cover product uploads, garment option setup, pricing checks, and artwork positioning across the selected products, with product details maintained for shoppers in the USA.",
    image: '/images/portfolio/fcgirlsbasketball.webp',
  },
  {
    id: 'uploaded-portfolio-60',
    name: "fortcherryfootball",
    category: "InkSoft · Sports Team",
    description: "The fortcherryfootball store is a USA portfolio example connected to organization apparel and organization merchandise. For fortcherryfootball, the InkSoft support scope can cover product data management, decoration placement, pricing accuracy, and regular updates to the online shop, with product details maintained for shoppers in the USA.",
    image: '/images/portfolio/fortcherryfootball.webp',
  },
  {
    id: 'uploaded-portfolio-61',
    name: "ironsenergy",
    category: "InkSoft · Organization & Corporate",
    description: "FJX Studio’s portfolio presents ironsenergy as a USA-based example of a corporate merchandise storefront. For ironsenergy, the InkSoft support scope can cover catalog maintenance, product image placement, price configuration, and checks that supplied branding matches each listing, with product details maintained for shoppers in the USA.",
    image: '/images/portfolio/ironsenergy.webp',
  },
  {
    id: 'uploaded-portfolio-62',
    name: "jennmar",
    category: "InkSoft · Organization Store",
    description: "The jennmar project adds a organization merchandise use case to FJX Studio’s USA storefront portfolio. For jennmar, the InkSoft support scope can cover catalog setup, product-level pricing, image coordination, and consistent display of organization branding, with product details maintained for shoppers in the USA.",
    image: '/images/portfolio/jennmar.webp',
  },
  {
    id: 'uploaded-portfolio-63',
    name: "jetpacdance",
    category: "InkSoft · Dance & Performing Arts",
    description: "jetpacdance is included in FJX Studio’s USA portfolio as a dance and performing arts merchandise storefront. For jetpacdance, the InkSoft support scope can cover routine store administration, catalog additions, pricing alignment, and product-by-product logo placement, with product details maintained for shoppers in the USA.",
    image: '/images/portfolio/jetpacdance.webp',
  },
  {
    id: 'uploaded-portfolio-64',
    name: "komatsu",
    category: "InkSoft · Organization & Corporate",
    description: "The komatsu project represents a USA-focused corporate online store in FJX Studio’s portfolio. For komatsu, the InkSoft support scope can cover product uploads, garment option setup, pricing checks, and artwork positioning across the selected products, with product details maintained for shoppers in the USA.",
    image: '/images/portfolio/komatsu.webp',
  },
  {
    id: 'uploaded-portfolio-65',
    name: "MCG Boys Basketball",
    category: "InkSoft · Sports Team",
    description: "FJX Studio features MCG Boys Basketball as a basketball storefront project serving its community in the USA. For MCG Boys Basketball, the InkSoft support scope can cover product data management, decoration placement, pricing accuracy, and regular updates to the online shop, with product details maintained for shoppers in the USA.",
    image: '/images/portfolio/mcgboysbasketball.webp',
  },
  {
    id: 'uploaded-portfolio-66',
    name: "MCG Wrestling",
    category: "InkSoft · Sports Team",
    description: "For MCG Wrestling, the portfolio highlights online merchandise support for a wrestling organization in the USA. For MCG Wrestling, the InkSoft support scope can cover catalog maintenance, product image placement, price configuration, and checks that supplied branding matches each listing, with product details maintained for shoppers in the USA.",
    image: '/images/portfolio/mcgwrestling.webp',
  },
  {
    id: 'uploaded-portfolio-67',
    name: "Mike's Boys Basketball",
    category: "InkSoft · Sports Team",
    description: "Mike's Boys Basketball brings a basketball store example to FJX Studio’s USA eCommerce portfolio. For Mike's Boys Basketball, the InkSoft support scope can cover catalog setup, product-level pricing, image coordination, and consistent display of organization branding, with product details maintained for shoppers in the USA.",
    image: '/images/portfolio/mikesboysbasketball.webp',
  },
  {
    id: 'uploaded-portfolio-68',
    name: "mokesmartialarts",
    category: "InkSoft · Organization Store",
    description: "This mokesmartialarts portfolio entry focuses on the merchandise needs of a organization organization in the USA. For mokesmartialarts, the InkSoft support scope can cover product listing preparation, size and color mapping, storefront housekeeping, and accurate presentation of branded merchandise, with product details maintained for shoppers in the USA.",
    image: '/images/portfolio/mokesmartialarts.webp',
  },
  {
    id: 'uploaded-portfolio-69',
    name: "nighthawksbaseball",
    category: "InkSoft · Sports Team",
    description: "Within FJX Studio’s USA portfolio, nighthawksbaseball is presented as a dedicated baseball online storefront. For nighthawksbaseball, the InkSoft support scope can cover catalog organization, product data entry, approved price mapping, and logo placement on the correct apparel items, with product details maintained for shoppers in the USA.",
    image: '/images/portfolio/nighthawksbaseball.webp',
  },
  {
    id: 'uploaded-portfolio-70',
    name: "tjyouthwrestling",
    category: "InkSoft · Sports Team",
    description: "The tjyouthwrestling store is a USA portfolio example connected to wrestling apparel and organization merchandise. For tjyouthwrestling, the InkSoft support scope can cover apparel catalog updates, image and information entry, option setup, and review of the displayed prices, with product details maintained for shoppers in the USA.",
    image: '/images/portfolio/tjyouthwrestling.webp',
  },
  {
    id: 'uploaded-portfolio-71',
    name: "trinityeast",
    category: "InkSoft · Organization Store",
    description: "FJX Studio’s portfolio presents trinityeast as a USA-based example of a organization merchandise storefront. For trinityeast, the InkSoft support scope can cover daily storefront updates, clear product descriptions, size and color options, and consistent decoration details, with product details maintained for shoppers in the USA.",
    image: '/images/portfolio/trinityeast.webp',
  },
  {
    id: 'uploaded-portfolio-72',
    name: "trinitygirlsbasketball",
    category: "InkSoft · Sports Team",
    description: "The trinitygirlsbasketball project adds a basketball merchandise use case to FJX Studio’s USA storefront portfolio. For trinitygirlsbasketball, the InkSoft support scope can cover store maintenance, structured product uploads, garment option details, and alignment of artwork with the intended products, with product details maintained for shoppers in the USA.",
    image: '/images/portfolio/trinitygirlsbasketball.webp',
  },
  {
    id: 'uploaded-portfolio-73',
    name: "videotekconstruction",
    category: "InkSoft · Organization & Corporate",
    description: "videotekconstruction is included in FJX Studio’s USA portfolio as a corporate merchandise storefront. For videotekconstruction, the InkSoft support scope can cover product listing preparation, size and color mapping, storefront housekeeping, and accurate presentation of branded merchandise, with product details maintained for shoppers in the USA.",
    image: '/images/portfolio/videotekconstruction.webp',
  },
  {
    id: 'uploaded-portfolio-74',
    name: "wchswrestling",
    category: "InkSoft · Sports Team",
    description: "The wchswrestling project represents a USA-focused wrestling online store in FJX Studio’s portfolio. For wchswrestling, the InkSoft support scope can cover catalog organization, product data entry, approved price mapping, and logo placement on the correct apparel items, with product details maintained for shoppers in the USA.",
    image: '/images/portfolio/wchswrestling.webp',
  },
  {
    id: 'uploaded-portfolio-75',
    name: "WG Boys Basketball",
    category: "InkSoft · Sports Team",
    description: "FJX Studio features WG Boys Basketball as a basketball storefront project serving its community in the USA. For WG Boys Basketball, the InkSoft support scope can cover apparel catalog updates, image and information entry, option setup, and review of the displayed prices, with product details maintained for shoppers in the USA.",
    image: '/images/portfolio/wgboysbasketball.webp',
  },
  {
    id: 'uploaded-portfolio-76',
    name: "WU Education",
    category: "InkSoft · School & Education",
    description: "For WU Education, the portfolio highlights online merchandise support for a school organization in the USA. For WU Education, the InkSoft support scope can cover daily storefront updates, clear product descriptions, size and color options, and consistent decoration details, with product details maintained for shoppers in the USA.",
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
