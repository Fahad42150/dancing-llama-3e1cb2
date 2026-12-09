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
    description: "WU SOFTBALL is a athletic program storefront. Its portfolio entry centers on team apparel, supporter gear and season-specific merchandise, giving visitors a recognizable place to explore the project’s merchandise.",
    image: '/portfolio/wu-softball.webp',
    liveUrl: 'https://stores.inksoft.com/wusoftball/shop/home',
  },
  {
    id: 'store-2',
    name: 'DBG BASKETBALL',
    category: 'InkSoft · Sports team',
    description: "For DBG BASKETBALL, the store theme is player and family apparel organized around the club identity. The result is a athletic program shop with a clear identity and a product range relevant to its audience.",
    image: '/portfolio/dbg-basketball.webp',
    liveUrl: 'https://shop.arelistores.com/dbg_basketball/shop/home',
  },
  {
    id: 'store-3',
    name: 'TRUCKER THOUGH',
    category: 'InkSoft · Print-on-Demand',
    description: "TRUCKER THOUGH brings apparel listings with clear product choices and brand consistency into one online destination. This apparel storefront example highlights how a focused catalog can make branded products easier to discover.",
    image: '/portfolio/truck.webp',
    liveUrl: 'https://stores.inksoft.com/truck/shop/',
  },
  {
    id: 'store-4',
    name: 'TAYLOR MADE FARM',
    category: 'InkSoft · Corporate',
    description: "The TAYLOR MADE FARM project is presented as a organization shop, with emphasis on a dedicated merchandise range for the organization’s community. Its identity and audience shape the way the merchandise is organized.",
    image: '/portfolio/taylormadefarm.webp',
    liveUrl: 'https://stores.inksoft.com/taylormadefarm/shop/home',
  },
  {
    id: 'store-5',
    name: 'BETH CENTER SKI CLUB',
    category: 'InkSoft · Club',
    description: "Built around BETH CENTER SKI CLUB, this portfolio example showcases team apparel, supporter gear and season-specific merchandise. The storefront gives its community a dedicated place to browse branded products.",
    image: '/portfolio/bethcentercheer.webp',
    liveUrl: 'https://stores.inksoft.com/bethcentercheer/shop/home',
  },
  {
    id: 'store-6',
    name: 'FALCON GYMNASTICS',
    category: 'InkSoft · Fundraising',
    description: "FALCON GYMNASTICS represents a distinct apparel storefront use case: organized product collections for a customer-facing store. The project illustrates a tailored storefront rather than a one-size-fits-all product catalog.",
    image: '/portfolio/falcon.webp',
    liveUrl: 'https://stores.inksoft.com/FalconGymnastics/shop/home',
  },
  {
    id: 'store-extra-2',
    name: 'FAIRPORT CREW CLUB',
    category: 'InkSoft · Store Activation',
    description: "This FAIRPORT CREW CLUB store focuses on apparel listings with clear product choices and brand consistency. As a apparel storefront example, it demonstrates the value of matching product presentation to the people the store serves.",
    image: '/portfolio/fairport-crew-club.webp',
    liveUrl: 'https://stores.inksoft.com/fairport_crew_club/shop/home',
  },
  {
    id: 'store-extra-3',
    name: 'RIO RANCHO BASEBALL & SOFTBALL',
    category: 'InkSoft · Sports Store',
    description: "A dedicated shop for RIO RANCHO BASEBALL & SOFTBALL makes room for club merchandise suited to events, meets and game days. The portfolio entry reflects the specific identity and needs of this athletic program.",
    image: '/portfolio/rio-rancho-baseball-softball.webp',
    liveUrl: 'https://stores.inksoft.com/rioranchobaseballsoftball/shop/home',
  },
  {
    id: 'store-extra-4',
    name: 'CAT TAILS PUPPY PAWS',
    category: 'InkSoft · Community Store',
    description: "CAT TAILS PUPPY PAWS is a organization storefront. Its portfolio entry centers on branded apparel and merchandise for members and staff, giving visitors a recognizable place to explore the project’s merchandise.",
    image: '/portfolio/cat-tails-puppy-paws.webp',
    liveUrl: 'https://stores.inksoft.com/cat_tails_puppy_paws/shop/home',
  },
  {
    id: 'store-extra-5',
    name: 'FORGED',
    category: 'InkSoft · Apparel Store',
    description: "For FORGED, the store theme is organized product collections for a customer-facing store. The result is a apparel storefront shop with a clear identity and a product range relevant to its audience.",
    image: '/portfolio/forged-apparel-store.webp',
    liveUrl: 'https://stores.inksoft.com/forged/shop/home',
  },
  {
    id: 'store-extra-6',
    name: 'WHEELING LIGHTNINGBIRDS HOCKEY',
    category: 'InkSoft · Hockey Team',
    description: "WHEELING LIGHTNINGBIRDS HOCKEY brings spirit wear and branded pieces for athletes, coaches and fans into one online destination. This athletic program example highlights how a focused catalog can make branded products easier to discover.",
    image: '/portfolio/wheeling-lightningbirds-hockey.webp',
    liveUrl: 'https://stores.inksoft.com/WheelingLightningbirdsHockey/shop/home',
  },
  {
    id: 'store-extra-7',
    name: 'ALBUQUERQUE FIRE RESCUE',
    category: 'InkSoft · Organization Store',
    description: "The ALBUQUERQUE FIRE RESCUE project is presented as a organization shop, with emphasis on a dedicated merchandise range for the organization’s community. Its identity and audience shape the way the merchandise is organized.",
    image: '/portfolio/albuquerque-fire-rescue.webp',
    liveUrl: 'https://stores.inksoft.com/ABQfirerescue/shop/home',
  },
  {
    id: 'store-extra-8',
    name: 'Albany Law School Women’s Rugby',
    category: 'eCommerce Project',
    description: "Built around Albany Law School Women’s Rugby, this portfolio example showcases team apparel, supporter gear and season-specific merchandise. The storefront gives its community a dedicated place to browse branded products.",
    image: 'https://drive.google.com/thumbnail?id=1z5BybR4x-qyv4OYvohRYkosFPeZOGuGg&sz=w1200',
    liveUrl: 'https://stores.inksoft.com/AlbanyLawSchoolWomensRugby/shop/home',
  },
  {
    id: 'store-extra-9',
    name: 'Baker Elementary School — Corporate Store',
    category: 'eCommerce Project',
    description: "Baker Elementary School — Corporate Store represents a distinct school community use case: branded clothing for students, families and faculty. The project illustrates a tailored storefront rather than a one-size-fits-all product catalog.",
    image: 'https://drive.google.com/thumbnail?id=1VG7kuL3e3v-lc2SqQT5cZ9LtMs4SgmHO&sz=w1200',
    
  },
  {
    id: 'store-extra-10',
    name: 'Baker Elementary School — Seasonal Store',
    category: 'eCommerce Project',
    description: "This Baker Elementary School — Seasonal Store store focuses on campus apparel and community merchandise in a dedicated shop. As a school community example, it demonstrates the value of matching product presentation to the people the store serves.",
    image: 'https://drive.google.com/thumbnail?id=12DGFKu5kdEkkIdmky4rtRXcoPFNeVFSb&sz=w1200',
    
  },
  {
    id: 'store-extra-11',
    name: 'B&P Brothers & Sisters — Team Store',
    category: 'eCommerce Project',
    description: "A dedicated shop for B&P Brothers & Sisters — Team Store makes room for a focused catalog for browsing branded merchandise. The portfolio entry reflects the specific identity and needs of this apparel storefront.",
    image: 'https://drive.google.com/thumbnail?id=1kZLiFkUv6MUE8OQ3iTPhc6dYekZHAiIp&sz=w1200',
    
  },
  {
    id: 'store-extra-12',
    name: 'B&P Brothers & Sisters — Fundraiser',
    category: 'eCommerce Project',
    description: "B&P Brothers & Sisters — Fundraiser is a apparel storefront storefront. Its portfolio entry centers on branded garments and promotional merchandise, giving visitors a recognizable place to explore the project’s merchandise.",
    image: 'https://drive.google.com/thumbnail?id=1A4jI6jT0H8hOPNsKK4VR_DbuQR8XOYB6&sz=w1200',
    
  },
  {
    id: 'store-extra-13',
    name: 'BC Highlands Farm',
    category: 'eCommerce Project',
    description: "For BC Highlands Farm, the store theme is organized product collections for a customer-facing store. The result is a apparel storefront shop with a clear identity and a product range relevant to its audience.",
    image: 'https://drive.google.com/thumbnail?id=1s8d4MghK3GzG1mkjM4KojHKsGEf3QQqb&sz=w1200',
    
  },
  {
    id: 'store-extra-14',
    name: 'Boston Spurs Supporters Club',
    category: 'InkSoft Storefront',
    description: "Boston Spurs Supporters Club brings apparel listings with clear product choices and brand consistency into one online destination. This apparel storefront example highlights how a focused catalog can make branded products easier to discover.",
    image: 'https://drive.google.com/thumbnail?id=1J4_HgQtEdyrGyiAJeJO44cWT8ptpk-ow&sz=w1200',
    liveUrl: 'https://bssc.bigcartel.com/',
  },
  {
    id: 'store-extra-15',
    name: 'Bowling Green RFC',
    category: 'eCommerce Project',
    description: "The Bowling Green RFC project is presented as a apparel storefront shop, with emphasis on a focused catalog for browsing branded merchandise. Its identity and audience shape the way the merchandise is organized.",
    image: 'https://drive.google.com/thumbnail?id=1OEXKDERC1oHjQZZZGhILBY4ovw0gNuC_&sz=w1200',
    
  },
  {
    id: 'store-extra-16',
    name: 'Bowman Elementary School',
    category: 'eCommerce Project',
    description: "Built around Bowman Elementary School, this portfolio example showcases school spirit wear, student apparel and staff merchandise. The storefront gives its community a dedicated place to browse branded products.",
    image: 'https://drive.google.com/thumbnail?id=1B0HM77d0VzPhpl76wV2RvDWZfrw-2_4l&sz=w1200',
    
  },
  {
    id: 'store-extra-17',
    name: 'Boyce Middle School',
    category: 'eCommerce Project',
    description: "Boyce Middle School represents a distinct school community use case: branded clothing for students, families and faculty. The project illustrates a tailored storefront rather than a one-size-fits-all product catalog.",
    image: 'https://drive.google.com/thumbnail?id=1CDMJV27HMoP1JinF10665fA6D7nHj2Om&sz=w1200',
    liveUrl: 'https://stores.inksoft.com/BoyceMiddleSchool/shop/home',
  },
  {
    id: 'store-extra-18',
    name: 'CAHS Soccer',
    category: 'eCommerce Project',
    description: "This CAHS Soccer store focuses on spirit wear and branded pieces for athletes, coaches and fans. As a athletic program example, it demonstrates the value of matching product presentation to the people the store serves.",
    image: 'https://drive.google.com/thumbnail?id=1jbMW6PuDeeScI0ZpH3YaYl5q_uIifYcK&sz=w1200',
    
  },
  {
    id: 'store-extra-19',
    name: 'California VFD',
    category: 'eCommerce Project',
    description: "A dedicated shop for California VFD makes room for a focused catalog for browsing branded merchandise. The portfolio entry reflects the specific identity and needs of this apparel storefront.",
    image: 'https://drive.google.com/thumbnail?id=1sq7_Om0Z1N69lmdVNaIgnjBOJmwzCq88&sz=w1200',
    
  },
  {
    id: 'store-extra-20',
    name: 'Carolinas Geographic Rugby Union',
    category: 'eCommerce Project',
    description: "Carolinas Geographic Rugby Union is a athletic program storefront. Its portfolio entry centers on team apparel, supporter gear and season-specific merchandise, giving visitors a recognizable place to explore the project’s merchandise.",
    image: 'https://drive.google.com/thumbnail?id=1qTMXQ6zQmtPg_-yK2OljcpyVoEPUuZsk&sz=w1200',
    liveUrl: 'https://stores.inksoft.com/CarolinasGeographicRugbyUnion/shop/home',
  },
  {
    id: 'store-extra-21',
    name: 'Community Bank',
    category: 'eCommerce Project',
    description: "For Community Bank, the store theme is organization wear that supports a consistent identity. The result is a organization shop with a clear identity and a product range relevant to its audience.",
    image: 'https://drive.google.com/thumbnail?id=1jGsfkhJLf0iOnzIRRx2AvAgxPQmzzsaK&sz=w1200',
    
  },
  {
    id: 'store-extra-22',
    name: 'Waynesburg Central Boys Basketball',
    category: 'eCommerce Project',
    description: "Waynesburg Central Boys Basketball brings spirit wear and branded pieces for athletes, coaches and fans into one online destination. This athletic program example highlights how a focused catalog can make branded products easier to discover.",
    image: 'https://drive.google.com/thumbnail?id=1nJSQmt8eSeM-bRerbOnLNzags-cMJoJA&sz=w1200',
    
  },
  {
    id: 'store-extra-23',
    name: 'Denbo Vesta 6 VFC',
    category: 'InkSoft Storefront',
    description: "The Denbo Vesta 6 VFC project is presented as a apparel storefront shop, with emphasis on a focused catalog for browsing branded merchandise. Its identity and audience shape the way the merchandise is organized.",
    image: 'https://drive.google.com/thumbnail?id=1lemqnsxslhgDbTEw_BaMEan3qq6ju9vS&sz=w1200',
    
  },
  {
    id: 'store-extra-24',
    name: 'Duval Tides Girls High School Rugby',
    category: 'InkSoft Storefront',
    description: "Built around Duval Tides Girls High School Rugby, this portfolio example showcases team apparel, supporter gear and season-specific merchandise. The storefront gives its community a dedicated place to browse branded products.",
    image: 'https://drive.google.com/thumbnail?id=1VwZNMyKg9SMEZe_vHFVYIr762dbJTbi2&sz=w1200',
    
  },
  {
    id: 'store-extra-25',
    name: 'FCSD Administration',
    category: 'Chipply Storefront',
    description: "FCSD Administration represents a distinct apparel storefront use case: organized product collections for a customer-facing store. The project illustrates a tailored storefront rather than a one-size-fits-all product catalog.",
    image: 'https://drive.google.com/thumbnail?id=1CvrgYrNGCFuP12TMv9DF7dSmSK2ZlXif&sz=w1200',
    
  },
  {
    id: 'store-extra-26',
    name: 'For the Love of Dance',
    category: 'InkSoft Storefront',
    description: "This For the Love of Dance store focuses on class and performance merchandise presented in one shop. As a dance and performing-arts community example, it demonstrates the value of matching product presentation to the people the store serves.",
    image: 'https://drive.google.com/thumbnail?id=1SRY3vlp8xRt3mILa0MckHiq0vsvOg04M&sz=w1200',
    
  },
  {
    id: 'store-extra-27',
    name: 'Frazier Cross Country',
    category: 'InkSoft Storefront',
    description: "A dedicated shop for Frazier Cross Country makes room for a focused catalog for browsing branded merchandise. The portfolio entry reflects the specific identity and needs of this apparel storefront.",
    image: 'https://drive.google.com/thumbnail?id=11J7UWT-XBWV3Baxa4EVy324m1zuizQ2g&sz=w1200',
    
  },
  {
    id: 'store-extra-28',
    name: 'Haven Cheer & Dance',
    category: 'eCommerce Project',
    description: "Haven Cheer & Dance is a athletic program storefront. Its portfolio entry centers on team apparel, supporter gear and season-specific merchandise, giving visitors a recognizable place to explore the project’s merchandise.",
    image: 'https://drive.google.com/thumbnail?id=1grdAlDxrtLBf6ZpdxKUEXA7Enr-5ZHZ9&sz=w1200',
    
  },
  {
    id: 'store-extra-29',
    name: 'Haven Gymnastics',
    category: 'eCommerce Project',
    description: "For Haven Gymnastics, the store theme is organized product collections for a customer-facing store. The result is a apparel storefront shop with a clear identity and a product range relevant to its audience.",
    image: 'https://drive.google.com/thumbnail?id=1WomdAFHaV2V4hBvMuixWJZ_W8qQuSdMm&sz=w1200',
    
  },
  {
    id: 'store-extra-30',
    name: 'Ink Soft Store Support',
    category: 'InkSoft Storefront',
    description: "Ink Soft Store Support brings apparel listings with clear product choices and brand consistency into one online destination. This apparel storefront example highlights how a focused catalog can make branded products easier to discover.",
    image: 'https://drive.google.com/thumbnail?id=1hNQ6DaV4EK3I9nLDnOXxW-QZhUymMxqX&sz=w1200',
    
  },
  {
    id: 'store-extra-31',
    name: 'JMIBL',
    category: 'eCommerce Project',
    description: "The JMIBL project is presented as a apparel storefront shop, with emphasis on a focused catalog for browsing branded merchandise. Its identity and audience shape the way the merchandise is organized.",
    image: 'https://drive.google.com/thumbnail?id=14ze_9wEpAcZ3_kHDw1p3oIxNizvIs4Nb&sz=w1200',
    
  },
  {
    id: 'store-extra-32',
    name: 'JM Wrestling',
    category: 'Chipply Storefront',
    description: "Built around JM Wrestling, this portfolio example showcases team apparel, supporter gear and season-specific merchandise. The storefront gives its community a dedicated place to browse branded products.",
    image: 'https://drive.google.com/thumbnail?id=1Uw1JGK75mEWHKp5fjDcw4WEp55osmyv8&sz=w1200',
    
  },
  {
    id: 'store-extra-33',
    name: 'Keepsake Equestrian',
    category: 'InkSoft Storefront',
    description: "Keepsake Equestrian represents a distinct equestrian community use case: wearable identity pieces for riders, families and supporters. The project illustrates a tailored storefront rather than a one-size-fits-all product catalog.",
    image: 'https://drive.google.com/thumbnail?id=1Pet8L9dDnqMBaVs9TqweL-MttGeQ2CEP&sz=w1200',
    
  },
  {
    id: 'store-extra-34',
    name: 'Kenmore Rugby Club',
    category: 'InkSoft Storefront',
    description: "This Kenmore Rugby Club store focuses on spirit wear and branded pieces for athletes, coaches and fans. As a athletic program example, it demonstrates the value of matching product presentation to the people the store serves.",
    image: 'https://drive.google.com/thumbnail?id=1AeojA1HyIMZ5ZDCERJZ5v9DhvJEqwvs8&sz=w1200',
    liveUrl: 'https://stores.inksoft.com/KenmoreRugbyClub/shop/home',
  },
  {
    id: 'store-extra-35',
    name: 'Keystone MedLink',
    category: 'Chipply Storefront',
    description: "A dedicated shop for Keystone MedLink makes room for a focused catalog for browsing branded merchandise. The portfolio entry reflects the specific identity and needs of this apparel storefront.",
    image: 'https://drive.google.com/thumbnail?id=1_Rg7AEuyVmkerFFgQEbFTOvmQgJWZuLk&sz=w1200',
    
  },
  {
    id: 'store-extra-36',
    name: 'LH Fillies Youth Basketball',
    category: 'InkSoft Storefront',
    description: "LH Fillies Youth Basketball is a athletic program storefront. Its portfolio entry centers on team apparel, supporter gear and season-specific merchandise, giving visitors a recognizable place to explore the project’s merchandise.",
    image: 'https://drive.google.com/thumbnail?id=1XqFvAm9aVtOSUoNG8bWjr9n7K_GhzjmW&sz=w1200',
    
  },
  {
    id: 'store-extra-37',
    name: 'Louisville Women’s RFC',
    category: 'eCommerce Project',
    description: "For Louisville Women’s RFC, the store theme is organized product collections for a customer-facing store. The result is a apparel storefront shop with a clear identity and a product range relevant to its audience.",
    image: 'https://drive.google.com/thumbnail?id=1aPlTTaAvbRKRUGGQBtoSYAvlpMnV0xXR&sz=w1200',
    
  },
  {
    id: 'store-extra-38',
    name: 'Mike’s Boys Basketball',
    category: 'eCommerce Project',
    description: "Mike’s Boys Basketball brings spirit wear and branded pieces for athletes, coaches and fans into one online destination. This athletic program example highlights how a focused catalog can make branded products easier to discover.",
    image: 'https://drive.google.com/thumbnail?id=12vdGIiFBLXxsjTxT9m12NfGAl227BKLk&sz=w1200',
    
  },
  {
    id: 'store-extra-39',
    name: 'Monroeville Freewheelers',
    category: 'InkSoft Storefront',
    description: "The Monroeville Freewheelers project is presented as a apparel storefront shop, with emphasis on a focused catalog for browsing branded merchandise. Its identity and audience shape the way the merchandise is organized.",
    image: 'https://drive.google.com/thumbnail?id=13hog4SEOO9en33i4vw7l3aTGnmdSgk39&sz=w1200',
    
  },
  {
    id: 'store-extra-40',
    name: 'Mount Rose Elementary School',
    category: 'eCommerce Project',
    description: "Built around Mount Rose Elementary School, this portfolio example showcases school spirit wear, student apparel and staff merchandise. The storefront gives its community a dedicated place to browse branded products.",
    image: 'https://drive.google.com/thumbnail?id=1ZGJI2QzK7Jwnb_5U66r2eMNjHxcjzTEE&sz=w1200',
    liveUrl: 'https://stores.inksoft.com/MountRoseElementarySchool/shop/home',
  },
  {
    id: 'store-extra-41',
    name: 'Northwest Ohio Christian Youth Camp',
    category: 'InkSoft Storefront',
    description: "Northwest Ohio Christian Youth Camp represents a distinct apparel storefront use case: organized product collections for a customer-facing store. The project illustrates a tailored storefront rather than a one-size-fits-all product catalog.",
    image: 'https://drive.google.com/thumbnail?id=12-eKHU2fUDrb9YUnRkIbMwy-DBdYPTwb&sz=w1200',
    
  },
  {
    id: 'store-extra-42',
    name: 'Oak Ridge Elementary',
    category: 'eCommerce Project',
    description: "This Oak Ridge Elementary store focuses on campus apparel and community merchandise in a dedicated shop. As a school community example, it demonstrates the value of matching product presentation to the people the store serves.",
    image: 'https://drive.google.com/thumbnail?id=1upb0DdAFrFhiesEC5GRq3LuH9ZDl4RMV&sz=w1200',
    
  },
  {
    id: 'store-extra-43',
    name: 'Grace Christian',
    category: 'eCommerce Project',
    description: "A dedicated shop for Grace Christian makes room for a focused catalog for browsing branded merchandise. The portfolio entry reflects the specific identity and needs of this apparel storefront.",
    image: 'https://drive.google.com/thumbnail?id=1Q4FlLs4Uuv1QNacJ7Q7l6h6QV8dPZBhT&sz=w1200',
    
  },
  {
    id: 'store-extra-44',
    name: 'PennWest California Student Government',
    category: 'eCommerce Project',
    description: "PennWest California Student Government is a organization storefront. Its portfolio entry centers on branded apparel and merchandise for members and staff, giving visitors a recognizable place to explore the project’s merchandise.",
    image: 'https://drive.google.com/thumbnail?id=1jbOXYQ_7w1KBQk8CsDha_TS77s-YC8pA&sz=w1200',
    
  },
  {
    id: 'store-extra-45',
    name: 'Pittsburgh Pride All Stars — Fundraising Store',
    category: 'eCommerce Project',
    description: "For Pittsburgh Pride All Stars — Fundraising Store, the store theme is organized product collections for a customer-facing store. The result is a apparel storefront shop with a clear identity and a product range relevant to its audience.",
    image: 'https://drive.google.com/thumbnail?id=1eEv3Qwebc2O9gdQKTDaq3lK1V1t5_60m&sz=w1200',
    
  },
  {
    id: 'store-extra-46',
    name: 'Pittsburgh Pride All Stars — Spirit Wear Store',
    category: 'eCommerce Project',
    description: "Pittsburgh Pride All Stars — Spirit Wear Store brings apparel listings with clear product choices and brand consistency into one online destination. This apparel storefront example highlights how a focused catalog can make branded products easier to discover.",
    image: 'https://drive.google.com/thumbnail?id=1mVTMYmGqRMoXgnfTFl4SIbeHinChEgMC&sz=w1200',
    
  },
  {
    id: 'store-extra-47',
    name: 'Pittsburgh Symphony Orchestra — Store Setup',
    category: 'InkSoft Storefront',
    description: "The Pittsburgh Symphony Orchestra — Store Setup project is presented as a apparel storefront shop, with emphasis on a focused catalog for browsing branded merchandise. Its identity and audience shape the way the merchandise is organized.",
    image: 'https://drive.google.com/thumbnail?id=1gd5jHJOqtH3IM-DujHRNgm7kj82g-d5h&sz=w1200',
    
  },
  {
    id: 'store-extra-48',
    name: 'Pittsburgh Symphony Orchestra Employees — Employee Store',
    category: 'InkSoft Storefront',
    description: "Built around Pittsburgh Symphony Orchestra Employees — Employee Store, this portfolio example showcases branded garments and promotional merchandise. The storefront gives its community a dedicated place to browse branded products.",
    image: 'https://drive.google.com/thumbnail?id=1KuRrVhrg9A8B-qk9e0ynM2GElvhWGL7n&sz=w1200',
    
  },
  {
    id: 'store-extra-49',
    name: 'Roses Rugby',
    category: 'InkSoft Storefront',
    description: "Roses Rugby represents a distinct athletic program use case: player and family apparel organized around the club identity. The project illustrates a tailored storefront rather than a one-size-fits-all product catalog.",
    image: 'https://drive.google.com/thumbnail?id=11NNSYn_nRjMKplvs79hKJNYmdJMU0C6V&sz=w1200',
    
  },
  {
    id: 'store-extra-50',
    name: 'Rugby Showcase',
    category: 'InkSoft Storefront',
    description: "This Rugby Showcase store focuses on spirit wear and branded pieces for athletes, coaches and fans. As a athletic program example, it demonstrates the value of matching product presentation to the people the store serves.",
    image: 'https://drive.google.com/thumbnail?id=1YTi2txE6aERRCoVIoeXJGLOpIf_4WQdT&sz=w1200',
    
  },
  {
    id: 'store-extra-51',
    name: 'Shayne Elementary',
    category: 'InkSoft Storefront',
    description: "A dedicated shop for Shayne Elementary makes room for school identity products suited to events and everyday wear. The portfolio entry reflects the specific identity and needs of this school community.",
    image: 'https://drive.google.com/thumbnail?id=1UTvx7kKFRiGljEmnrkwg_WIAxOopPJ7l&sz=w1200',
    
  },
  {
    id: 'store-extra-52',
    name: 'Shenanigans Bar & Grille',
    category: 'eCommerce Project',
    description: "Shenanigans Bar & Grille is a apparel storefront storefront. Its portfolio entry centers on branded garments and promotional merchandise, giving visitors a recognizable place to explore the project’s merchandise.",
    image: 'https://drive.google.com/thumbnail?id=1XNVihqs5V80fdTJ9vJ5EyaKIrqj3w9eX&sz=w1200',
    
  },
  {
    id: 'store-extra-53',
    name: 'South Hills Dance Academy',
    category: 'eCommerce Project',
    description: "For South Hills Dance Academy, the store theme is wearable pieces for dancers, families and studio supporters. The result is a dance and performing-arts community shop with a clear identity and a product range relevant to its audience.",
    image: 'https://drive.google.com/thumbnail?id=12COkjjkiEMq_WeS3KBz4r2Y4w0D39CWa&sz=w1200',
    
  },
  {
    id: 'store-extra-54',
    name: 'South Park Elementary School',
    category: 'eCommerce Project',
    description: "South Park Elementary School brings campus apparel and community merchandise in a dedicated shop into one online destination. This school community example highlights how a focused catalog can make branded products easier to discover.",
    image: 'https://drive.google.com/thumbnail?id=13PbJmfFuXKGDSsbMynOiiwU2aGb3NRNK&sz=w1200',
    
  },
  {
    id: 'store-extra-55',
    name: 'Special Olympics PA Team Fayette',
    category: 'InkSoft Storefront',
    description: "The Special Olympics PA Team Fayette project is presented as a apparel storefront shop, with emphasis on a focused catalog for browsing branded merchandise. Its identity and audience shape the way the merchandise is organized.",
    image: 'https://drive.google.com/thumbnail?id=13rksOjhac54tDQV-L6DUV1-10P-vj_wh&sz=w1200',
    
  },
  {
    id: 'store-extra-56',
    name: 'Greenfield Hawks',
    category: 'InkSoft · Youth Sports',
    description: "Built around Greenfield Hawks, this portfolio example showcases team apparel, supporter gear and season-specific merchandise. The storefront gives its community a dedicated place to browse branded products.",
    image: 'https://drive.google.com/thumbnail?id=1xLanCHBULKiRVluPNw9aXfbTo6luF49b&sz=w1200',
    
  },
  {
    id: 'store-extra-57',
    name: 'Baker Class Tees',
    category: 'InkSoft · School Apparel',
    description: "Baker Class Tees represents a distinct school community use case: branded clothing for students, families and faculty. The project illustrates a tailored storefront rather than a one-size-fits-all product catalog.",
    image: 'https://drive.google.com/thumbnail?id=157r12Adm4UMBlT1B8ymUybNtteh7jE8w&sz=w1200',
    
  },
  {
    id: 'store-extra-58',
    name: 'BRBPGA',
    category: 'InkSoft · Golf Association',
    description: "This BRBPGA store focuses on customer-ready branded products for teams, employees and supporters. As a organization example, it demonstrates the value of matching product presentation to the people the store serves.",
    image: 'https://drive.google.com/thumbnail?id=1MKut9RsueBgwmTlUrNBjd1Hsvvf5g3R_&sz=w1200',
    
  },
  {
    id: 'store-extra-59',
    name: 'Community Bank Breast Cancer Awareness',
    category: 'InkSoft · Corporate Fundraising',
    description: "A dedicated shop for Community Bank Breast Cancer Awareness makes room for a dedicated merchandise range for the organization’s community. The portfolio entry reflects the specific identity and needs of this organization.",
    image: 'https://drive.google.com/thumbnail?id=115jlwIc6gFFE2BE-mZDWPYNOjrsv9H1e&sz=w1200',
    
  },
  {
    id: 'store-extra-60',
    name: 'Butler Community Band Orchestra',
    category: 'InkSoft · Community Music',
    description: "Butler Community Band Orchestra is a organization storefront. Its portfolio entry centers on branded apparel and merchandise for members and staff, giving visitors a recognizable place to explore the project’s merchandise.",
    image: 'https://drive.google.com/thumbnail?id=1Y0Vg1IPyU0K9k0FP3Kzxla3N9JfmelbE&sz=w1200',
    
  },
  {
    id: 'store-extra-61',
    name: 'California High School Seniors',
    category: 'InkSoft · School Spirit Wear',
    description: "For California High School Seniors, the store theme is branded clothing for students, families and faculty. The result is a school community shop with a clear identity and a product range relevant to its audience.",
    image: 'https://drive.google.com/thumbnail?id=1zqUvlqCQbIsqx5Yhm77nSiuSfJqYP2Gw&sz=w1200',
    
  },
  {
    id: 'store-extra-62',
    name: 'Canton Rugby',
    category: 'InkSoft · Rugby',
    description: "Canton Rugby brings spirit wear and branded pieces for athletes, coaches and fans into one online destination. This athletic program example highlights how a focused catalog can make branded products easier to discover.",
    image: 'https://drive.google.com/thumbnail?id=12ct33Px1DKwBgUQq5ymU450Z8_fkimG2&sz=w1200',
    
  },
  {
    id: 'store-extra-63',
    name: 'Chasing Positivity',
    category: 'InkSoft · Brand Merchandise',
    description: "The Chasing Positivity project is presented as a apparel storefront shop, with emphasis on a focused catalog for browsing branded merchandise. Its identity and audience shape the way the merchandise is organized.",
    image: 'https://drive.google.com/thumbnail?id=1Bx8PX2D5w_m2io-usBkT97jv-7k3h2m2&sz=w1200',
    
  },
  {
    id: 'store-extra-64',
    name: 'East KSG',
    category: 'InkSoft · Sports Organization',
    description: "Built around East KSG, this portfolio example showcases team apparel, supporter gear and season-specific merchandise. The storefront gives its community a dedicated place to browse branded products.",
    image: 'https://drive.google.com/thumbnail?id=1tva8pPaJedXTx57ntpKgkDQcWx1GH_Nm&sz=w1200',
    
  },
  {
    id: 'store-extra-65',
    name: 'Iconic Dance Company',
    category: 'InkSoft · Dance Studio',
    description: "Iconic Dance Company represents a distinct dance and performing-arts community use case: wearable pieces for dancers, families and studio supporters. The project illustrates a tailored storefront rather than a one-size-fits-all product catalog.",
    image: 'https://drive.google.com/thumbnail?id=1t8-9UBQpaasPVG-fsWQOZsu6EE1WiE6I&sz=w1200',
    
  },
  {
    id: 'store-extra-66',
    name: 'Indy Reapers',
    category: 'InkSoft · Softball Organization',
    description: "This Indy Reapers store focuses on spirit wear and branded pieces for athletes, coaches and fans. As a athletic program example, it demonstrates the value of matching product presentation to the people the store serves.",
    image: 'https://drive.google.com/thumbnail?id=1-h2DxkWLN9ZTTlQpJz_HdtCSrR271rsq&sz=w1200',
    
  },
  {
    id: 'store-extra-67',
    name: 'Laurel Highlands Girls Basketball',
    category: 'InkSoft · Girls Basketball',
    description: "A dedicated shop for Laurel Highlands Girls Basketball makes room for club merchandise suited to events, meets and game days. The portfolio entry reflects the specific identity and needs of this athletic program.",
    image: 'https://drive.google.com/thumbnail?id=1ZXcwKcinifqGB_NdR3lkObsjyCEraPRb&sz=w1200',
    
  },
  {
    id: 'store-extra-68',
    name: 'IUP Men\'s Rugby',
    category: 'InkSoft · College Rugby',
    description: "IUP Men\\ is a athletic program storefront. Its portfolio entry centers on team apparel, supporter gear and season-specific merchandise, giving visitors a recognizable place to explore the project’s merchandise.",
    image: 'https://drive.google.com/thumbnail?id=1c2ZsGb3uKcg51PoBd3BQnjntLdbD9T-R&sz=w1200',
    
  },
  {
    id: 'store-extra-69',
    name: 'Lady Panthers Xtreme Softball',
    category: 'InkSoft · Softball',
    description: "For Lady Panthers Xtreme Softball, the store theme is player and family apparel organized around the club identity. The result is a athletic program shop with a clear identity and a product range relevant to its audience.",
    image: 'https://drive.google.com/thumbnail?id=13yZvnV2J8-wKzgvjczukvpu7xKBw0-1Z&sz=w1200',
    
  },
  {
    id: 'store-extra-70',
    name: 'Midstate Football',
    category: 'InkSoft · Football',
    description: "Midstate Football brings spirit wear and branded pieces for athletes, coaches and fans into one online destination. This athletic program example highlights how a focused catalog can make branded products easier to discover.",
    image: 'https://drive.google.com/thumbnail?id=1pM1H_3ztm3gSxQapFQYgnZ1hJm5ZlEGs&sz=w1200',
    
  },
  {
    id: 'store-extra-71',
    name: 'OVO Elite Basketball',
    category: 'InkSoft · Basketball',
    description: "The OVO Elite Basketball project is presented as a athletic program shop, with emphasis on club merchandise suited to events, meets and game days. Its identity and audience shape the way the merchandise is organized.",
    image: 'https://drive.google.com/thumbnail?id=199bEYMRq0xrrvcGoc6M-wDF8DOzRYi4a&sz=w1200',
    
  },
  {
    id: 'store-extra-72',
    name: 'Rebel Fastpitch',
    category: 'InkSoft · Fastpitch Softball',
    description: "Built around Rebel Fastpitch, this portfolio example showcases team apparel, supporter gear and season-specific merchandise. The storefront gives its community a dedicated place to browse branded products.",
    image: 'https://drive.google.com/thumbnail?id=16Z-cv4zGQV_5-dI8g1LE0YKSesIreT38&sz=w1200',
    
  },
  {
    id: 'store-extra-73',
    name: 'Red Raiderz Football',
    category: 'InkSoft · Football',
    description: "Red Raiderz Football represents a distinct athletic program use case: player and family apparel organized around the club identity. The project illustrates a tailored storefront rather than a one-size-fits-all product catalog.",
    image: 'https://drive.google.com/thumbnail?id=1_AZ53pPgYGK1Ku9t9vkBagxaZo2mMliF&sz=w1200',
    
  },
  {
    id: 'store-extra-74',
    name: 'Ringgold Elementary School South',
    category: 'InkSoft · Elementary School',
    description: "This Ringgold Elementary School South store focuses on campus apparel and community merchandise in a dedicated shop. As a school community example, it demonstrates the value of matching product presentation to the people the store serves.",
    image: 'https://drive.google.com/thumbnail?id=125r9BdP8E0EzB0heraiUvO5cfLBlRIv9&sz=w1200',
    
  },
  {
    id: 'store-extra-75',
    name: 'Rock Springs Tigers',
    category: 'InkSoft · School Athletics',
    description: "A dedicated shop for Rock Springs Tigers makes room for club merchandise suited to events, meets and game days. The portfolio entry reflects the specific identity and needs of this athletic program.",
    image: 'https://drive.google.com/thumbnail?id=1qQjrmwjSEbnU06KQukxJvaiYd492SR51&sz=w1200',
    
  },
  {
    id: 'store-extra-76',
    name: 'Albany Law Review',
    category: 'InkSoft · Law School',
    description: "Albany Law Review is a school community storefront. Its portfolio entry centers on school spirit wear, student apparel and staff merchandise, giving visitors a recognizable place to explore the project’s merchandise.",
    image: 'https://drive.google.com/thumbnail?id=1UkDC8wh-bWYl9kAdeC-z9-oNoFGY3Zfa&sz=w1200',
    
  },
  {
    id: 'store-extra-77',
    name: 'Albert Gallatin Volleyball',
    category: 'InkSoft · Volleyball',
    description: "For Albert Gallatin Volleyball, the store theme is player and family apparel organized around the club identity. The result is a athletic program shop with a clear identity and a product range relevant to its audience.",
    image: 'https://drive.google.com/thumbnail?id=1S03j84ZMEnsc7B0i-oNudID3enFCynFm&sz=w1200',
    
  },
  {
    id: 'store-extra-78',
    name: 'Apex VBC Predators',
    category: 'InkSoft · Volleyball Club',
    description: "Apex VBC Predators brings spirit wear and branded pieces for athletes, coaches and fans into one online destination. This athletic program example highlights how a focused catalog can make branded products easier to discover.",
    image: 'https://drive.google.com/thumbnail?id=15ubsEz3-QWqIUhSW-4snJgsRgFe68vvo&sz=w1200',
    
  },
  {
    id: 'store-extra-79',
    name: 'Ashley Elementary School',
    category: 'InkSoft · Elementary School',
    description: "The Ashley Elementary School project is presented as a school community shop, with emphasis on school identity products suited to events and everyday wear. Its identity and audience shape the way the merchandise is organized.",
    image: 'https://drive.google.com/thumbnail?id=1vNLwD_BG2ay0MKFqDAgzQccENWn1g9te&sz=w1200',
    
  },
  {
    id: 'store-extra-80',
    name: 'Athlete Ventures',
    category: 'InkSoft · Athlete Organization',
    description: "Built around Athlete Ventures, this portfolio example showcases branded apparel and merchandise for members and staff. The storefront gives its community a dedicated place to browse branded products.",
    image: 'https://drive.google.com/thumbnail?id=1x_cdEIRqRHeaKLGu7L7-f6TepwS2dpcm&sz=w1200',
    
  },
  {
    id: 'store-extra-81',
    name: 'Cecil Township Fire Department',
    category: 'InkSoft · Fire Department',
    description: "Cecil Township Fire Department represents a distinct organization use case: organization wear that supports a consistent identity. The project illustrates a tailored storefront rather than a one-size-fits-all product catalog.",
    image: 'https://drive.google.com/thumbnail?id=1m76agPy4VKIUwlEq999phMntsSrVQLnb&sz=w1200',
    
  },
  {
    id: 'store-extra-82',
    name: 'Charleroi Harvest Bounty',
    category: 'InkSoft · School Community Fundraiser',
    description: "This Charleroi Harvest Bounty store focuses on campus apparel and community merchandise in a dedicated shop. As a school community example, it demonstrates the value of matching product presentation to the people the store serves.",
    image: 'https://drive.google.com/thumbnail?id=1NZ5VbZjx2Ns5S5V91S3PPkbG--V5w6B0&sz=w1200',
    
  },
  {
    id: 'store-extra-83',
    name: 'Conestoga Football',
    category: 'InkSoft · School Football',
    description: "A dedicated shop for Conestoga Football makes room for club merchandise suited to events, meets and game days. The portfolio entry reflects the specific identity and needs of this athletic program.",
    image: 'https://drive.google.com/thumbnail?id=1RAJPVoePZcNO6qZR0suLlWgk5M5FBXrH&sz=w1200',
    liveUrl: 'https://stores.inksoft.com/conestogaxctf',
  },
  {
    id: 'store-extra-84',
    name: 'Crescent City Blue',
    category: 'InkSoft · Team Apparel',
    description: "Crescent City Blue is a apparel storefront storefront. Its portfolio entry centers on branded garments and promotional merchandise, giving visitors a recognizable place to explore the project’s merchandise.",
    image: 'https://drive.google.com/thumbnail?id=14lD81onEVdtJWLjASwrzPmje9a2vn6RR&sz=w1200',
    
  },
  {
    id: 'store-extra-85',
    name: 'Denver Black Ice Rugby',
    category: 'InkSoft · Women\'S Rugby',
    description: "For Denver Black Ice Rugby, the store theme is player and family apparel organized around the club identity. The result is a athletic program shop with a clear identity and a product range relevant to its audience.",
    image: 'https://drive.google.com/thumbnail?id=1dvKbUBzuCmBdnWxrn2YYSSkODPDt_bXQ&sz=w1200',
    
  },
  {
    id: 'store-extra-86',
    name: 'eCommerce Virtual Assistant',
    category: 'InkSoft · ECommerce Services',
    description: "eCommerce Virtual Assistant brings apparel listings with clear product choices and brand consistency into one online destination. This apparel storefront example highlights how a focused catalog can make branded products easier to discover.",
    image: 'https://drive.google.com/thumbnail?id=1BzWYCO1kCohPwjQDjVTj18-jJ9H7_A4N&sz=w1200',
    
  },
  {
    id: 'store-extra-87',
    name: 'Elliott West End Athletic Association',
    category: 'InkSoft · Youth Athletics',
    description: "The Elliott West End Athletic Association project is presented as a athletic program shop, with emphasis on club merchandise suited to events, meets and game days. Its identity and audience shape the way the merchandise is organized.",
    image: 'https://drive.google.com/thumbnail?id=1ThArbQ7XlFs_3rrwbLHTm496Z0dX41dm&sz=w1200',
    
  },
  {
    id: 'store-extra-88',
    name: 'Erick Bearcats',
    category: 'InkSoft · School Athletics',
    description: "Built around Erick Bearcats, this portfolio example showcases team apparel, supporter gear and season-specific merchandise. The storefront gives its community a dedicated place to browse branded products.",
    image: 'https://drive.google.com/thumbnail?id=1Hnk9BnAPeIB-H_u0nIhuPQYFwn-Niu8F&sz=w1200',
    
  },
  {
    id: 'store-extra-89',
    name: 'Hickory Apple Festival',
    category: 'InkSoft · Community Festival',
    description: "Hickory Apple Festival represents a distinct organization use case: organization wear that supports a consistent identity. The project illustrates a tailored storefront rather than a one-size-fits-all product catalog.",
    image: 'https://drive.google.com/thumbnail?id=11QGyabA8KSYLLTmY3KDX-IqWLjmhNnFs&sz=w1200',
    
  },
  {
    id: 'store-extra-90',
    name: 'Highland Farm',
    category: 'InkSoft · Farm Merchandise',
    description: "This Highland Farm store focuses on apparel listings with clear product choices and brand consistency. As a apparel storefront example, it demonstrates the value of matching product presentation to the people the store serves.",
    image: 'https://drive.google.com/thumbnail?id=1cJTqvg9WKP4GgFqmN7aghhrF5dC6tr2J&sz=w1200',
    
  },
  {
    id: 'store-extra-91',
    name: 'InkSoft Store Creation',
    category: 'InkSoft · InkSoft Store Setup',
    description: "A dedicated shop for InkSoft Store Creation makes room for a focused catalog for browsing branded merchandise. The portfolio entry reflects the specific identity and needs of this apparel storefront.",
    image: 'https://drive.google.com/thumbnail?id=1rHYgzpo11srpT9Z4lI1ARuTDyL0Jl7qi&sz=w1200',
    
  },
  {
    id: 'store-extra-92',
    name: 'InkSoft Store Product Upload',
    category: 'InkSoft · InkSoft Product Uploads',
    description: "InkSoft Store Product Upload is a apparel storefront storefront. Its portfolio entry centers on branded garments and promotional merchandise, giving visitors a recognizable place to explore the project’s merchandise.",
    image: 'https://drive.google.com/thumbnail?id=1YzNP4j9SmhAeqChDeY69DSLP84pGu4U5&sz=w1200',
    
  },
  {
    id: 'store-extra-93',
    name: 'IUP Association for Student Development',
    category: 'InkSoft · Student Organization',
    description: "For IUP Association for Student Development, the store theme is organization wear that supports a consistent identity. The result is a organization shop with a clear identity and a product range relevant to its audience.",
    image: 'https://drive.google.com/thumbnail?id=1kOlVweahbiX8VeSaqfPE_jbZYsyHS3dQ&sz=w1200',
    
  },
  {
    id: 'store-extra-94',
    name: 'JackPrint Signage and Promotional Products',
    category: 'InkSoft · Print And Promotional Products',
    description: "JackPrint Signage and Promotional Products brings apparel listings with clear product choices and brand consistency into one online destination. This apparel storefront example highlights how a focused catalog can make branded products easier to discover.",
    image: 'https://drive.google.com/thumbnail?id=1Mn7s74z7jzeOvy5zD3OYlWqiRIDxucHS&sz=w1200',
    
  },
  {
    id: 'store-extra-95',
    name: 'Marlins Baseball',
    category: 'InkSoft · Baseball',
    description: "The Marlins Baseball project is presented as a athletic program shop, with emphasis on club merchandise suited to events, meets and game days. Its identity and audience shape the way the merchandise is organized.",
    image: 'https://drive.google.com/thumbnail?id=1UAX4iKfzx4MClx-OumenhnTpjDeF8uFk&sz=w1200',
    
  },
  {
    id: 'store-extra-96',
    name: 'NOAASHIP',
    category: 'InkSoft · Organization Apparel',
    description: "Built around NOAASHIP, this portfolio example showcases branded apparel and merchandise for members and staff. The storefront gives its community a dedicated place to browse branded products.",
    image: 'https://drive.google.com/thumbnail?id=1DTLXI6G87paLHAZuW6yLLlon9nIWmLxl&sz=w1200',
    
  },
  {
    id: 'store-extra-97',
    name: 'North Buffalo Ninja Rugby',
    category: 'InkSoft · Rugby',
    description: "North Buffalo Ninja Rugby represents a distinct athletic program use case: player and family apparel organized around the club identity. The project illustrates a tailored storefront rather than a one-size-fits-all product catalog.",
    image: 'https://drive.google.com/thumbnail?id=1BJbY0bhuU_uxkHclC4eX0GhBiUVwfWrw&sz=w1200',
    
  },
  {
    id: 'store-extra-98',
    name: 'Orchard Park Youth Rugby Club',
    category: 'InkSoft · Youth Rugby',
    description: "This Orchard Park Youth Rugby Club store focuses on spirit wear and branded pieces for athletes, coaches and fans. As a athletic program example, it demonstrates the value of matching product presentation to the people the store serves.",
    image: 'https://drive.google.com/thumbnail?id=1Mz1EFjx3knFh3B2zsaGcUnNyQSkG4f-_&sz=w1200',
    
  },
  {
    id: 'store-extra-99',
    name: 'Resurrection Lutheran Preschool',
    category: 'InkSoft · Preschool',
    description: "A dedicated shop for Resurrection Lutheran Preschool makes room for school identity products suited to events and everyday wear. The portfolio entry reflects the specific identity and needs of this school community.",
    image: 'https://drive.google.com/thumbnail?id=1MIWxji1oMuJvyuJBHY2GbcuS1PaEg2_x&sz=w1200',
    
  },
  {
    id: 'store-extra-100',
    name: 'Ringer Gold Soccer',
    category: 'InkSoft · Soccer',
    description: "Ringer Gold Soccer is a athletic program storefront. Its portfolio entry centers on team apparel, supporter gear and season-specific merchandise, giving visitors a recognizable place to explore the project’s merchandise.",
    image: 'https://drive.google.com/thumbnail?id=1ByHIM8d5C3yGnpdcAAC1WfT56ZYyccyt&sz=w1200',
    
  },
  {
    id: 'store-extra-101',
    name: 'Rise Above Dance Academy',
    category: 'InkSoft · Dance Academy',
    description: "For Rise Above Dance Academy, the store theme is wearable pieces for dancers, families and studio supporters. The result is a dance and performing-arts community shop with a clear identity and a product range relevant to its audience.",
    image: 'https://drive.google.com/thumbnail?id=1lN55I4fSiyPFWu3T3f3b_thdxddp1QNR&sz=w1200',
    
  },
  {
    id: 'store-extra-102',
    name: 'Rose Rugby',
    category: 'InkSoft · Rugby',
    description: "Rose Rugby brings spirit wear and branded pieces for athletes, coaches and fans into one online destination. This athletic program example highlights how a focused catalog can make branded products easier to discover.",
    image: 'https://drive.google.com/thumbnail?id=1ugYRIawiccX80jioGAhBddnMdfP0WSw8&sz=w1200',
    
  },
  {
    id: 'store-extra-103',
    name: 'Rossview Elementary School',
    category: 'InkSoft · Elementary School',
    description: "The Rossview Elementary School project is presented as a school community shop, with emphasis on school identity products suited to events and everyday wear. Its identity and audience shape the way the merchandise is organized.",
    image: 'https://drive.google.com/thumbnail?id=1n5Nj8IgeMvIWKYQpg-sj1wxVMHR3MgCj&sz=w1200',
    
  },
  {
    id: 'store-extra-104',
    name: 'San Diego Surfers Women\'s Rugby',
    category: 'InkSoft · Women\'S Rugby',
    description: "Built around San Diego Surfers Women\\, this portfolio example showcases branded garments and promotional merchandise. The storefront gives its community a dedicated place to browse branded products.",
    image: 'https://drive.google.com/thumbnail?id=1wYCpCW0n_db5RFqHdytgAIUv5vO476qb&sz=w1200',
    liveUrl: 'https://stores.inksoft.com/SanDiegoSurfersWomensRugby/shop/home',
  },
  {
    id: 'store-extra-105',
    name: 'Souderton Area Community Aquatics',
    category: 'InkSoft · Aquatics',
    description: "Souderton Area Community Aquatics represents a distinct athletic program use case: player and family apparel organized around the club identity. The project illustrates a tailored storefront rather than a one-size-fits-all product catalog.",
    image: 'https://drive.google.com/thumbnail?id=1WlonxRQQiZHjHoSbyvPPz6lfHUg4f0nZ&sz=w1200',
    
  },
  {
    id: 'store-extra-106',
    name: 'South Hills Catholic Athletics',
    category: 'InkSoft · School Athletics',
    description: "This South Hills Catholic Athletics store focuses on spirit wear and branded pieces for athletes, coaches and fans. As a athletic program example, it demonstrates the value of matching product presentation to the people the store serves.",
    image: 'https://drive.google.com/thumbnail?id=1NjS1btjepmSa6WjWVcphdplALM47HK4F&sz=w1200',
    
  },
  {
    id: 'store-extra-107',
    name: 'St Sebastian Regional Catholic',
    category: 'InkSoft · Catholic School',
    description: "A dedicated shop for St Sebastian Regional Catholic makes room for school identity products suited to events and everyday wear. The portfolio entry reflects the specific identity and needs of this school community.",
    image: 'https://drive.google.com/thumbnail?id=11Lm8R3kv0F9gclNhHUBMkoCyj5y9W_qn&sz=w1200',
    
  },
  {
    id: 'store-extra-108',
    name: 'Tippy Toes Dance',
    category: 'InkSoft · Dance Studio',
    description: "Tippy Toes Dance is a dance and performing-arts community storefront. Its portfolio entry centers on studio apparel, recital merchandise and branded accessories, giving visitors a recognizable place to explore the project’s merchandise.",
    image: 'https://drive.google.com/thumbnail?id=1hlZOqfHKHOYBvNHz7cff0_uSZWYKBex-&sz=w1200',
    
  },
  {
    id: 'store-extra-109',
    name: 'Trinity Girls Youth Basketball',
    category: 'InkSoft · Youth Basketball',
    description: "For Trinity Girls Youth Basketball, the store theme is player and family apparel organized around the club identity. The result is a athletic program shop with a clear identity and a product range relevant to its audience.",
    image: 'https://drive.google.com/thumbnail?id=1R97CmYM0N7Rpd8Iv7L83RX8uGCYplMeE&sz=w1200',
    
  },
  {
    id: 'store-extra-110',
    name: 'Union Elementary Dolphins',
    category: 'InkSoft · Elementary School',
    description: "Union Elementary Dolphins brings campus apparel and community merchandise in a dedicated shop into one online destination. This school community example highlights how a focused catalog can make branded products easier to discover.",
    image: 'https://drive.google.com/thumbnail?id=1B8dqerlbaT6NOOFut_kq4T6jpUp0KJin&sz=w1200',
    
  },
  {
    id: 'store-extra-111',
    name: 'Uniontown',
    category: 'InkSoft · Community Apparel',
    description: "The Uniontown project is presented as a organization shop, with emphasis on a dedicated merchandise range for the organization’s community. Its identity and audience shape the way the merchandise is organized.",
    image: 'https://drive.google.com/thumbnail?id=1b87IZTRRbUoqgnuBfCt294UtMui1lXG-&sz=w1200',
    
  },
  {
    id: 'store-extra-112',
    name: 'Washington Marching Band',
    category: 'InkSoft · Marching Band',
    description: "Built around Washington Marching Band, this portfolio example showcases branded garments and promotional merchandise. The storefront gives its community a dedicated place to browse branded products.",
    image: 'https://drive.google.com/thumbnail?id=1u1NpBHvs0mLqGW41hT2HDz5WVP1YB-x0&sz=w1200',
    
  },
  {
    id: 'store-extra-113',
    name: 'Yough Band',
    category: 'InkSoft · School Marching Band',
    description: "Yough Band represents a distinct school community use case: branded clothing for students, families and faculty. The project illustrates a tailored storefront rather than a one-size-fits-all product catalog.",
    image: 'https://drive.google.com/thumbnail?id=1ifVqn8aU6VvvEjVhfkjTXvGQNvjE-WfV&sz=w1200',
    
  },
  {
    id: 'uploaded-portfolio-1',
    name: "147 EARS",
    category: "InkSoft · Organization Store",
    description: "This 147 EARS store focuses on customer-ready branded products for teams, employees and supporters. As a organization example, it demonstrates the value of matching product presentation to the people the store serves.",
  },
  {
    id: 'uploaded-portfolio-2',
    name: "Alex E Paris Contracting Co",
    category: "InkSoft · Organization Store",
    description: "A dedicated shop for Alex E Paris Contracting Co makes room for a dedicated merchandise range for the organization’s community. The portfolio entry reflects the specific identity and needs of this organization.",
  },
  {
    id: 'uploaded-portfolio-3',
    name: "Avella Boys Basketball",
    category: "InkSoft · Sports Team",
    description: "Avella Boys Basketball is a athletic program storefront. Its portfolio entry centers on team apparel, supporter gear and season-specific merchandise, giving visitors a recognizable place to explore the project’s merchandise.",
  },
  {
    id: 'uploaded-portfolio-4',
    name: "Baldwin Boys Basketball",
    category: "InkSoft · Sports Team",
    description: "For Baldwin Boys Basketball, the store theme is player and family apparel organized around the club identity. The result is a athletic program shop with a clear identity and a product range relevant to its audience.",
  },
  {
    id: 'uploaded-portfolio-5',
    name: "Belle Vernon Bowling",
    category: "InkSoft · Sports Team",
    description: "Belle Vernon Bowling brings spirit wear and branded pieces for athletes, coaches and fans into one online destination. This athletic program example highlights how a focused catalog can make branded products easier to discover.",
  },
  {
    id: 'uploaded-portfolio-6',
    name: "Bentworth Girls Basketball",
    category: "InkSoft · Sports Team",
    description: "The Bentworth Girls Basketball project is presented as a athletic program shop, with emphasis on club merchandise suited to events, meets and game days. Its identity and audience shape the way the merchandise is organized.",
  },
  {
    id: 'uploaded-portfolio-7',
    name: "CORE Natural Resources",
    category: "InkSoft · Organization & Corporate",
    description: "Built around CORE Natural Resources, this portfolio example showcases branded apparel and merchandise for members and staff. The storefront gives its community a dedicated place to browse branded products.",
  },
  {
    id: 'uploaded-portfolio-8',
    name: "Charleroi Boys Basketball",
    category: "InkSoft · Sports Team",
    description: "Charleroi Boys Basketball represents a distinct athletic program use case: player and family apparel organized around the club identity. The project illustrates a tailored storefront rather than a one-size-fits-all product catalog.",
  },
  {
    id: 'uploaded-portfolio-9',
    name: "Columbia Rhinos RFC",
    category: "InkSoft · Organization Store",
    description: "This Columbia Rhinos RFC store focuses on customer-ready branded products for teams, employees and supporters. As a organization example, it demonstrates the value of matching product presentation to the people the store serves.",
  },
  {
    id: 'uploaded-portfolio-10',
    name: "Communities In Schools WV",
    category: "InkSoft · School & Education",
    description: "A dedicated shop for Communities In Schools WV makes room for school identity products suited to events and everyday wear. The portfolio entry reflects the specific identity and needs of this school community.",
  },
  {
    id: 'uploaded-portfolio-11',
    name: "Community Aid",
    category: "InkSoft · Organization Store",
    description: "Community Aid is a organization storefront. Its portfolio entry centers on branded apparel and merchandise for members and staff, giving visitors a recognizable place to explore the project’s merchandise.",
  },
  {
    id: 'uploaded-portfolio-12',
    name: "Doylestown Rugby Academy",
    category: "InkSoft · Sports Team",
    description: "For Doylestown Rugby Academy, the store theme is player and family apparel organized around the club identity. The result is a athletic program shop with a clear identity and a product range relevant to its audience.",
  },
  {
    id: 'uploaded-portfolio-13',
    name: "Freedom Track Field",
    category: "InkSoft · Sports Team",
    description: "Freedom Track Field brings spirit wear and branded pieces for athletes, coaches and fans into one online destination. This athletic program example highlights how a focused catalog can make branded products easier to discover.",
  },
  {
    id: 'uploaded-portfolio-14',
    name: "Gainesville Hogs Rugby Club",
    category: "InkSoft · Sports Team",
    description: "The Gainesville Hogs Rugby Club project is presented as a athletic program shop, with emphasis on club merchandise suited to events, meets and game days. Its identity and audience shape the way the merchandise is organized.",
  },
  {
    id: 'uploaded-portfolio-15',
    name: "Geibel Catholic Varsity Cheer",
    category: "InkSoft · Sports Team",
    description: "Built around Geibel Catholic Varsity Cheer, this portfolio example showcases team apparel, supporter gear and season-specific merchandise. The storefront gives its community a dedicated place to browse branded products.",
  },
  {
    id: 'uploaded-portfolio-16',
    name: "Hampstead Dance Academy",
    category: "InkSoft · Dance & Performing Arts",
    description: "Hampstead Dance Academy represents a distinct dance and performing-arts community use case: wearable pieces for dancers, families and studio supporters. The project illustrates a tailored storefront rather than a one-size-fits-all product catalog.",
  },
  {
    id: 'uploaded-portfolio-17',
    name: "Lou Henry Elementary",
    category: "InkSoft · School & Education",
    description: "This Lou Henry Elementary store focuses on campus apparel and community merchandise in a dedicated shop. As a school community example, it demonstrates the value of matching product presentation to the people the store serves.",
  },
  {
    id: 'uploaded-portfolio-18',
    name: "Mapletown Basketball",
    category: "InkSoft · Sports Team",
    description: "A dedicated shop for Mapletown Basketball makes room for club merchandise suited to events, meets and game days. The portfolio entry reflects the specific identity and needs of this athletic program.",
  },
  {
    id: 'uploaded-portfolio-19',
    name: "Mc Keesport Area High School",
    category: "InkSoft · School & Education",
    description: "Mc Keesport Area High School is a school community storefront. Its portfolio entry centers on school spirit wear, student apparel and staff merchandise, giving visitors a recognizable place to explore the project’s merchandise.",
  },
  {
    id: 'uploaded-portfolio-20',
    name: "Mon Valley Smoke Baseball",
    category: "InkSoft · Sports Team",
    description: "For Mon Valley Smoke Baseball, the store theme is player and family apparel organized around the club identity. The result is a athletic program shop with a clear identity and a product range relevant to its audience.",
  },
  {
    id: 'uploaded-portfolio-21',
    name: "Montour Soccer",
    category: "InkSoft · Sports Team",
    description: "Montour Soccer brings spirit wear and branded pieces for athletes, coaches and fans into one online destination. This athletic program example highlights how a focused catalog can make branded products easier to discover.",
  },
  {
    id: 'uploaded-portfolio-22',
    name: "Morgantown HS Marching Band",
    category: "InkSoft · Organization Store",
    description: "The Morgantown HS Marching Band project is presented as a organization shop, with emphasis on a dedicated merchandise range for the organization’s community. Its identity and audience shape the way the merchandise is organized.",
  },
  {
    id: 'uploaded-portfolio-23',
    name: "Mudsock Youth Rugby",
    category: "InkSoft · Sports Team",
    description: "Built around Mudsock Youth Rugby, this portfolio example showcases team apparel, supporter gear and season-specific merchandise. The storefront gives its community a dedicated place to browse branded products.",
  },
  {
    id: 'uploaded-portfolio-24',
    name: "NOAA Milford Lab",
    category: "InkSoft · Organization & Corporate",
    description: "NOAA Milford Lab represents a distinct organization use case: organization wear that supports a consistent identity. The project illustrates a tailored storefront rather than a one-size-fits-all product catalog.",
  },
  {
    id: 'uploaded-portfolio-25',
    name: "NOAA Ship Oscar Elton Sette",
    category: "InkSoft · Organization & Corporate",
    description: "This NOAA Ship Oscar Elton Sette store focuses on customer-ready branded products for teams, employees and supporters. As a organization example, it demonstrates the value of matching product presentation to the people the store serves.",
  },
  {
    id: 'uploaded-portfolio-26',
    name: "North Pitt United Rugby Club",
    category: "InkSoft · Sports Team",
    description: "A dedicated shop for North Pitt United Rugby Club makes room for club merchandise suited to events, meets and game days. The portfolio entry reflects the specific identity and needs of this athletic program.",
  },
  {
    id: 'uploaded-portfolio-27',
    name: "Ohio Cyber Academy",
    category: "InkSoft · School & Education",
    description: "Ohio Cyber Academy is a school community storefront. Its portfolio entry centers on school spirit wear, student apparel and staff merchandise, giving visitors a recognizable place to explore the project’s merchandise.",
  },
  {
    id: 'uploaded-portfolio-28',
    name: "Outlaws Softball",
    category: "InkSoft · Sports Team",
    description: "For Outlaws Softball, the store theme is player and family apparel organized around the club identity. The result is a athletic program shop with a clear identity and a product range relevant to its audience.",
  },
  {
    id: 'uploaded-portfolio-29',
    name: "PA Lions Baseball",
    category: "InkSoft · Sports Team",
    description: "PA Lions Baseball brings spirit wear and branded pieces for athletes, coaches and fans into one online destination. This athletic program example highlights how a focused catalog can make branded products easier to discover.",
  },
  {
    id: 'uploaded-portfolio-30',
    name: "Patti Eisenhauer Dance Center",
    category: "InkSoft · Dance & Performing Arts",
    description: "The Patti Eisenhauer Dance Center project is presented as a dance and performing-arts community shop, with emphasis on studio-branded apparel for rehearsals, events and the wider dance community. Its identity and audience shape the way the merchandise is organized.",
  },
  {
    id: 'uploaded-portfolio-31',
    name: "PennWest California Medieval",
    category: "InkSoft · Organization Store",
    description: "Built around PennWest California Medieval, this portfolio example showcases branded apparel and merchandise for members and staff. The storefront gives its community a dedicated place to browse branded products.",
  },
  {
    id: 'uploaded-portfolio-32',
    name: "PennWest California Medieval Store",
    category: "InkSoft · Organization Store",
    description: "PennWest California Medieval Store represents a distinct organization use case: organization wear that supports a consistent identity. The project illustrates a tailored storefront rather than a one-size-fits-all product catalog.",
  },
  {
    id: 'uploaded-portfolio-33',
    name: "Performance Precast",
    category: "InkSoft · Organization & Corporate",
    description: "This Performance Precast store focuses on customer-ready branded products for teams, employees and supporters. As a organization example, it demonstrates the value of matching product presentation to the people the store serves.",
  },
  {
    id: 'uploaded-portfolio-34',
    name: "Phoenix Specialty",
    category: "InkSoft · Organization Store",
    description: "A dedicated shop for Phoenix Specialty makes room for a dedicated merchandise range for the organization’s community. The portfolio entry reflects the specific identity and needs of this organization.",
  },
  {
    id: 'uploaded-portfolio-35',
    name: "Pickerington Central LAX",
    category: "InkSoft · Sports Team",
    description: "Pickerington Central LAX is a athletic program storefront. Its portfolio entry centers on team apparel, supporter gear and season-specific merchandise, giving visitors a recognizable place to explore the project’s merchandise.",
  },
  {
    id: 'uploaded-portfolio-36',
    name: "Resurrection Lutheran Preschool",
    category: "InkSoft · School & Education",
    description: "For Resurrection Lutheran Preschool, the store theme is branded clothing for students, families and faculty. The result is a school community shop with a clear identity and a product range relevant to its audience.",
  },
  {
    id: 'uploaded-portfolio-37',
    name: "SF Girls Basketball",
    category: "InkSoft · Sports Team",
    description: "SF Girls Basketball brings spirit wear and branded pieces for athletes, coaches and fans into one online destination. This athletic program example highlights how a focused catalog can make branded products easier to discover.",
  },
  {
    id: 'uploaded-portfolio-38',
    name: "South Hills Dance Academy",
    category: "InkSoft · Dance & Performing Arts",
    description: "The South Hills Dance Academy project is presented as a dance and performing-arts community shop, with emphasis on studio-branded apparel for rehearsals, events and the wider dance community. Its identity and audience shape the way the merchandise is organized.",
  },
  {
    id: 'uploaded-portfolio-39',
    name: "Stephen C Foster Elementary School",
    category: "InkSoft · School & Education",
    description: "Built around Stephen C Foster Elementary School, this portfolio example showcases school spirit wear, student apparel and staff merchandise. The storefront gives its community a dedicated place to browse branded products.",
  },
  {
    id: 'uploaded-portfolio-40',
    name: "Tempests Rugby Champs",
    category: "InkSoft · Sports Team",
    description: "Tempests Rugby Champs represents a distinct athletic program use case: player and family apparel organized around the club identity. The project illustrates a tailored storefront rather than a one-size-fits-all product catalog.",
  },
  {
    id: 'uploaded-portfolio-41',
    name: "The Next Step Dance Studio",
    category: "InkSoft · Dance & Performing Arts",
    description: "This The Next Step Dance Studio store focuses on class and performance merchandise presented in one shop. As a dance and performing-arts community example, it demonstrates the value of matching product presentation to the people the store serves.",
  },
  {
    id: 'uploaded-portfolio-42',
    name: "Three Ring Eventing",
    category: "InkSoft · Equestrian",
    description: "A dedicated shop for Three Ring Eventing makes room for club merchandise that brings the stable identity into a customer-facing shop. The portfolio entry reflects the specific identity and needs of this equestrian community.",
  },
  {
    id: 'uploaded-portfolio-43',
    name: "Trinity Lutheran School Marysville",
    category: "InkSoft · School & Education",
    description: "Trinity Lutheran School Marysville is a school community storefront. Its portfolio entry centers on school spirit wear, student apparel and staff merchandise, giving visitors a recognizable place to explore the project’s merchandise.",
  },
  {
    id: 'uploaded-portfolio-44',
    name: "Trinity Swimming",
    category: "InkSoft · Sports Team",
    description: "For Trinity Swimming, the store theme is player and family apparel organized around the club identity. The result is a athletic program shop with a clear identity and a product range relevant to its audience.",
  },
  {
    id: 'uploaded-portfolio-45',
    name: "Uniontown YMCA Swim Team",
    category: "InkSoft · Sports Team",
    description: "Uniontown YMCA Swim Team brings spirit wear and branded pieces for athletes, coaches and fans into one online destination. This athletic program example highlights how a focused catalog can make branded products easier to discover.",
  },
  {
    id: 'uploaded-portfolio-46',
    name: "Upper St Clair Basketball",
    category: "InkSoft · Sports Team",
    description: "The Upper St Clair Basketball project is presented as a athletic program shop, with emphasis on club merchandise suited to events, meets and game days. Its identity and audience shape the way the merchandise is organized.",
  },
  {
    id: 'uploaded-portfolio-47',
    name: "Viper Owners Association",
    category: "InkSoft · Organization Store",
    description: "Built around Viper Owners Association, this portfolio example showcases branded apparel and merchandise for members and staff. The storefront gives its community a dedicated place to browse branded products.",
  },
  {
    id: 'uploaded-portfolio-48',
    name: "Warner Middle School Wrestling",
    category: "InkSoft · Sports Team",
    description: "Warner Middle School Wrestling represents a distinct athletic program use case: player and family apparel organized around the club identity. The project illustrates a tailored storefront rather than a one-size-fits-all product catalog.",
  },
  {
    id: 'uploaded-portfolio-49',
    name: "Wellington Wizards Rugby Club",
    category: "InkSoft · Sports Team",
    description: "This Wellington Wizards Rugby Club store focuses on spirit wear and branded pieces for athletes, coaches and fans. As a athletic program example, it demonstrates the value of matching product presentation to the people the store serves.",
  },
  {
    id: 'uploaded-portfolio-50',
    name: "West Greene Baseball",
    category: "InkSoft · Sports Team",
    description: "A dedicated shop for West Greene Baseball makes room for club merchandise suited to events, meets and game days. The portfolio entry reflects the specific identity and needs of this athletic program.",
  },
  {
    id: 'uploaded-portfolio-51',
    name: "Bethel Park Swim and Dive",
    category: "InkSoft · Sports Team",
    description: "Bethel Park Swim and Dive is a athletic program storefront. Its portfolio entry centers on team apparel, supporter gear and season-specific merchandise, giving visitors a recognizable place to explore the project’s merchandise.",
  },
  {
    id: 'uploaded-portfolio-52',
    name: "blackdiamond",
    category: "InkSoft · Organization Store",
    description: "For blackdiamond, the store theme is organization wear that supports a consistent identity. The result is a organization shop with a clear identity and a product range relevant to its audience.",
  },
  {
    id: 'uploaded-portfolio-53',
    name: "B.O.S. Performance Stables",
    category: "InkSoft · Equestrian",
    description: "B.O.S. Performance Stables brings equestrian community apparel for events and everyday use into one online destination. This equestrian community example highlights how a focused catalog can make branded products easier to discover.",
  },
  {
    id: 'uploaded-portfolio-54',
    name: "Calvary Chapel Brownsville",
    category: "InkSoft · Community Organization",
    description: "The Calvary Chapel Brownsville project is presented as a organization shop, with emphasis on a dedicated merchandise range for the organization’s community. Its identity and audience shape the way the merchandise is organized.",
  },
  {
    id: 'uploaded-portfolio-55',
    name: "connorsgroup",
    category: "InkSoft · Organization Store",
    description: "Built around connorsgroup, this portfolio example showcases branded apparel and merchandise for members and staff. The storefront gives its community a dedicated place to browse branded products.",
  },
  {
    id: 'uploaded-portfolio-56',
    name: "corestore",
    category: "InkSoft · Organization Store",
    description: "corestore represents a distinct organization use case: organization wear that supports a consistent identity. The project illustrates a tailored storefront rather than a one-size-fits-all product catalog.",
  },
  {
    id: 'uploaded-portfolio-57',
    name: "crewscontrol",
    category: "InkSoft · Organization Store",
    description: "This crewscontrol store focuses on customer-ready branded products for teams, employees and supporters. As a organization example, it demonstrates the value of matching product presentation to the people the store serves.",
  },
  {
    id: 'uploaded-portfolio-58',
    name: "dancemasterspa",
    category: "InkSoft · Dance & Performing Arts",
    description: "A dedicated shop for dancemasterspa makes room for studio-branded apparel for rehearsals, events and the wider dance community. The portfolio entry reflects the specific identity and needs of this dance and performing-arts community.",
  },
  {
    id: 'uploaded-portfolio-59',
    name: "FC Girls Basketball",
    category: "InkSoft · Sports Team",
    description: "FC Girls Basketball is a athletic program storefront. Its portfolio entry centers on team apparel, supporter gear and season-specific merchandise, giving visitors a recognizable place to explore the project’s merchandise.",
  },
  {
    id: 'uploaded-portfolio-60',
    name: "fortcherryfootball",
    category: "InkSoft · Sports Team",
    description: "For fortcherryfootball, the store theme is player and family apparel organized around the club identity. The result is a athletic program shop with a clear identity and a product range relevant to its audience.",
  },
  {
    id: 'uploaded-portfolio-61',
    name: "ironsenergy",
    category: "InkSoft · Organization & Corporate",
    description: "ironsenergy brings customer-ready branded products for teams, employees and supporters into one online destination. This organization example highlights how a focused catalog can make branded products easier to discover.",
  },
  {
    id: 'uploaded-portfolio-62',
    name: "jennmar",
    category: "InkSoft · Organization Store",
    description: "The jennmar project is presented as a organization shop, with emphasis on a dedicated merchandise range for the organization’s community. Its identity and audience shape the way the merchandise is organized.",
  },
  {
    id: 'uploaded-portfolio-63',
    name: "jetpacdance",
    category: "InkSoft · Dance & Performing Arts",
    description: "Built around jetpacdance, this portfolio example showcases studio apparel, recital merchandise and branded accessories. The storefront gives its community a dedicated place to browse branded products.",
  },
  {
    id: 'uploaded-portfolio-64',
    name: "komatsu",
    category: "InkSoft · Organization & Corporate",
    description: "komatsu represents a distinct organization use case: organization wear that supports a consistent identity. The project illustrates a tailored storefront rather than a one-size-fits-all product catalog.",
  },
  {
    id: 'uploaded-portfolio-65',
    name: "MCG Boys Basketball",
    category: "InkSoft · Sports Team",
    description: "This MCG Boys Basketball store focuses on spirit wear and branded pieces for athletes, coaches and fans. As a athletic program example, it demonstrates the value of matching product presentation to the people the store serves.",
  },
  {
    id: 'uploaded-portfolio-66',
    name: "MCG Wrestling",
    category: "InkSoft · Sports Team",
    description: "A dedicated shop for MCG Wrestling makes room for club merchandise suited to events, meets and game days. The portfolio entry reflects the specific identity and needs of this athletic program.",
  },
  {
    id: 'uploaded-portfolio-67',
    name: "Mike's Boys Basketball",
    category: "InkSoft · Sports Team",
    description: "Mike's Boys Basketball is a athletic program storefront. Its portfolio entry centers on team apparel, supporter gear and season-specific merchandise, giving visitors a recognizable place to explore the project’s merchandise.",
  },
  {
    id: 'uploaded-portfolio-68',
    name: "mokesmartialarts",
    category: "InkSoft · Organization Store",
    description: "For mokesmartialarts, the store theme is organization wear that supports a consistent identity. The result is a organization shop with a clear identity and a product range relevant to its audience.",
  },
  {
    id: 'uploaded-portfolio-69',
    name: "nighthawksbaseball",
    category: "InkSoft · Sports Team",
    description: "nighthawksbaseball brings spirit wear and branded pieces for athletes, coaches and fans into one online destination. This athletic program example highlights how a focused catalog can make branded products easier to discover.",
  },
  {
    id: 'uploaded-portfolio-70',
    name: "tjyouthwrestling",
    category: "InkSoft · Sports Team",
    description: "The tjyouthwrestling project is presented as a athletic program shop, with emphasis on club merchandise suited to events, meets and game days. Its identity and audience shape the way the merchandise is organized.",
  },
  {
    id: 'uploaded-portfolio-71',
    name: "trinityeast",
    category: "InkSoft · Organization Store",
    description: "Built around trinityeast, this portfolio example showcases branded apparel and merchandise for members and staff. The storefront gives its community a dedicated place to browse branded products.",
  },
  {
    id: 'uploaded-portfolio-72',
    name: "trinitygirlsbasketball",
    category: "InkSoft · Sports Team",
    description: "trinitygirlsbasketball represents a distinct athletic program use case: player and family apparel organized around the club identity. The project illustrates a tailored storefront rather than a one-size-fits-all product catalog.",
  },
  {
    id: 'uploaded-portfolio-73',
    name: "videotekconstruction",
    category: "InkSoft · Organization & Corporate",
    description: "This videotekconstruction store focuses on customer-ready branded products for teams, employees and supporters. As a organization example, it demonstrates the value of matching product presentation to the people the store serves.",
  },
  {
    id: 'uploaded-portfolio-74',
    name: "wchswrestling",
    category: "InkSoft · Sports Team",
    description: "A dedicated shop for wchswrestling makes room for club merchandise suited to events, meets and game days. The portfolio entry reflects the specific identity and needs of this athletic program.",
  },
  {
    id: 'uploaded-portfolio-75',
    name: "WG Boys Basketball",
    category: "InkSoft · Sports Team",
    description: "WG Boys Basketball is a athletic program storefront. Its portfolio entry centers on team apparel, supporter gear and season-specific merchandise, giving visitors a recognizable place to explore the project’s merchandise.",
  },
  {
    id: 'uploaded-portfolio-76',
    name: "WU Education",
    category: "InkSoft · School & Education",
    description: "For WU Education, the store theme is branded clothing for students, families and faculty. The result is a school community shop with a clear identity and a product range relevant to its audience.",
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
