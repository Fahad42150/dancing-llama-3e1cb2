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
    description: "The WU SOFTBALL storefront is one of FJX Studio’s USA InkSoft portfolio examples, built around the needs of team and sports apparel and the people who shop for its merchandise. The support scope can cover daily store setup and updates, product catalog uploads, price mapping, and accurate logo or artwork placement on apparel products. The aim is a reliable shopping experience for the team and its supporters.",
    image: '/portfolio/wu-softball.webp',
    liveUrl: 'https://stores.inksoft.com/wusoftball/shop/home',
  },
  {
    id: 'store-2',
    name: 'DBG BASKETBALL',
    category: 'InkSoft · Sports team',
    description: "This USA portfolio entry features DBG BASKETBALL, an InkSoft-powered team and sports apparel store where clear product presentation and a straightforward ordering experience are important. FJX Studio’s InkSoft service mix includes day-to-day store setup, catalog entry, product price mapping, and logo placement so apparel listings remain consistent. Accurate listings and pricing help reduce confusion throughout the ordering process.",
    image: '/portfolio/dbg-basketball.webp',
    liveUrl: 'https://shop.arelistores.com/dbg_basketball/shop/home',
  },
  {
    id: 'store-3',
    name: 'TRUCKER THOUGH',
    category: 'InkSoft · Print-on-Demand',
    description: "For TRUCKER THOUGH, the project showcases FJX Studio’s InkSoft eCommerce support for club and organization merchandise, with attention to the way products are organized for a USA audience. This type of InkSoft support brings together daily store administration, organized product additions, pricing setup, and product-level logo or artwork positioning. Clear product details help shoppers understand their options before placing an order.",
    image: '/portfolio/truck.webp',
    liveUrl: 'https://stores.inksoft.com/truck/shop/',
  },
  {
    id: 'store-4',
    name: 'TAYLOR MADE FARM',
    category: 'InkSoft · Corporate',
    description: "The TAYLOR MADE FARM project adds a farm and equestrian merchandise example to FJX Studio’s USA InkSoft portfolio, highlighting practical store administration and a customer-friendly catalog. Relevant store tasks include routine daily updates, adding products to the InkSoft catalog, mapping approved prices, and positioning logos or artwork on the right products. Consistent product presentation helps the organization keep its online merchandise offering easy to navigate.",
    image: '/portfolio/taylormadefarm.webp',
    liveUrl: 'https://stores.inksoft.com/taylormadefarm/shop/home',
  },
  {
    id: 'store-5',
    name: 'BETH CENTER SKI CLUB',
    category: 'InkSoft · Club',
    description: "Designed around the identity of BETH CENTER SKI CLUB, this InkSoft portfolio example reflects the day-to-day needs of a team and sports apparel storefront serving customers in the USA. Typical management work spans daily store updates, product information and image uploads, pricing configuration, and matching each logo or design to its intended garment. This approach supports a more organized merchandise experience for the group and its community.",
    image: '/portfolio/bethcentercheer.webp',
    liveUrl: 'https://stores.inksoft.com/bethcentercheer/shop/home',
  },
  {
    id: 'store-6',
    name: 'FALCON GYMNASTICS',
    category: 'InkSoft · Fundraising',
    description: "As part of FJX Studio’s USA portfolio, FALCON GYMNASTICS demonstrates how an InkSoft dance, cheer, and performing arts apparel store can present its apparel and merchandise in an organized way. Store operations may involve ongoing setup tasks, catalog expansion, price mapping for product options, and making sure supplied logos appear on the correct merchandise. A well-maintained catalog makes it easier for members and customers to browse the available range.",
    image: '/portfolio/falcon.webp',
    liveUrl: 'https://stores.inksoft.com/FalconGymnastics/shop/home',
  },
  {
    id: 'store-extra-2',
    name: 'FAIRPORT CREW CLUB',
    category: 'InkSoft · Store Activation',
    description: "This FAIRPORT CREW CLUB store is featured in FJX Studio’s USA InkSoft portfolio as an example of club and organization merchandise eCommerce, with product details arranged to help shoppers find the right items. The workflow may include daily storefront maintenance, structured product uploads, price and option mapping, plus careful placement of team or organization logos on merchandise. The result is a storefront structure that is easier for shoppers and administrators to work with.",
    image: '/portfolio/fairport-crew-club.webp',
    liveUrl: 'https://stores.inksoft.com/fairport_crew_club/shop/home',
  },
  {
    id: 'store-extra-3',
    name: 'RIO RANCHO BASEBALL & SOFTBALL',
    category: 'InkSoft · Sports Store',
    description: "The USA-based RIO RANCHO BASEBALL & SOFTBALL portfolio example centers on an InkSoft team and sports apparel storefront and the catalog work that helps keep its merchandise easy to browse. The catalog workflow can bring together regular store upkeep, product uploads, accurate price mapping, and clean logo placement across selected apparel items. The emphasis is on keeping the storefront useful, consistent, and ready for customer orders.",
    image: '/portfolio/rio-rancho-baseball-softball.webp',
    liveUrl: 'https://stores.inksoft.com/rioranchobaseballsoftball/shop/home',
  },
  {
    id: 'store-extra-4',
    name: 'CAT TAILS PUPPY PAWS',
    category: 'InkSoft · Community Store',
    description: "The CAT TAILS PUPPY PAWS storefront is one of FJX Studio’s USA InkSoft portfolio examples, built around the needs of community and fundraising merchandise and the people who shop for its merchandise. Relevant store tasks include routine daily updates, adding products to the InkSoft catalog, mapping approved prices, and positioning logos or artwork on the right products. A well-maintained catalog makes it easier for members and customers to browse the available range.",
    image: '/portfolio/cat-tails-puppy-paws.webp',
    liveUrl: 'https://stores.inksoft.com/cat_tails_puppy_paws/shop/home',
  },
  {
    id: 'store-extra-5',
    name: 'FORGED',
    category: 'InkSoft · Apparel Store',
    description: "This USA portfolio entry features FORGED, an InkSoft-powered club and organization merchandise store where clear product presentation and a straightforward ordering experience are important. Typical management work spans daily store updates, product information and image uploads, pricing configuration, and matching each logo or design to its intended garment. The result is a storefront structure that is easier for shoppers and administrators to work with.",
    image: '/portfolio/forged-apparel-store.webp',
    liveUrl: 'https://stores.inksoft.com/forged/shop/home',
  },
  {
    id: 'store-extra-6',
    name: 'WHEELING LIGHTNINGBIRDS HOCKEY',
    category: 'InkSoft · Hockey Team',
    description: "For WHEELING LIGHTNINGBIRDS HOCKEY, the project showcases FJX Studio’s InkSoft eCommerce support for team and sports apparel, with attention to the way products are organized for a USA audience. Store operations may involve ongoing setup tasks, catalog expansion, price mapping for product options, and making sure supplied logos appear on the correct merchandise. The emphasis is on keeping the storefront useful, consistent, and ready for customer orders.",
    image: '/portfolio/wheeling-lightningbirds-hockey.webp',
    liveUrl: 'https://stores.inksoft.com/WheelingLightningbirdsHockey/shop/home',
  },
  {
    id: 'store-extra-7',
    name: 'ALBUQUERQUE FIRE RESCUE',
    category: 'InkSoft · Organization Store',
    description: "The ALBUQUERQUE FIRE RESCUE project adds a organization and corporate branded apparel example to FJX Studio’s USA InkSoft portfolio, highlighting practical store administration and a customer-friendly catalog. The workflow may include daily storefront maintenance, structured product uploads, price and option mapping, plus careful placement of team or organization logos on merchandise. The aim is a reliable shopping experience for the team and its supporters.",
    image: '/portfolio/albuquerque-fire-rescue.webp',
    liveUrl: 'https://stores.inksoft.com/ABQfirerescue/shop/home',
  },
  {
    id: 'store-extra-8',
    name: 'Albany Law School Women’s Rugby',
    category: 'eCommerce Project',
    description: "Designed around the identity of Albany Law School Women’s Rugby, this InkSoft portfolio example reflects the day-to-day needs of a school and education spirit wear storefront serving customers in the USA. The catalog workflow can bring together regular store upkeep, product uploads, accurate price mapping, and clean logo placement across selected apparel items. Accurate listings and pricing help reduce confusion throughout the ordering process.",
    image: 'https://drive.google.com/thumbnail?id=1z5BybR4x-qyv4OYvohRYkosFPeZOGuGg&sz=w1200',
    liveUrl: 'https://stores.inksoft.com/AlbanyLawSchoolWomensRugby/shop/home',
  },
  {
    id: 'store-extra-9',
    name: 'Baker Elementary School — Corporate Store',
    category: 'eCommerce Project',
    description: "As part of FJX Studio’s USA portfolio, Baker Elementary School — Corporate Store demonstrates how an InkSoft school and education spirit wear store can present its apparel and merchandise in an organized way. The support scope can cover daily store setup and updates, product catalog uploads, price mapping, and accurate logo or artwork placement on apparel products. Clear product details help shoppers understand their options before placing an order.",
    image: 'https://drive.google.com/thumbnail?id=1VG7kuL3e3v-lc2SqQT5cZ9LtMs4SgmHO&sz=w1200',
    
  },
  {
    id: 'store-extra-10',
    name: 'Baker Elementary School — Seasonal Store',
    category: 'eCommerce Project',
    description: "This Baker Elementary School — Seasonal Store store is featured in FJX Studio’s USA InkSoft portfolio as an example of school and education spirit wear eCommerce, with product details arranged to help shoppers find the right items. FJX Studio’s InkSoft service mix includes day-to-day store setup, catalog entry, product price mapping, and logo placement so apparel listings remain consistent. Consistent product presentation helps the organization keep its online merchandise offering easy to navigate.",
    image: 'https://drive.google.com/thumbnail?id=12DGFKu5kdEkkIdmky4rtRXcoPFNeVFSb&sz=w1200',
    
  },
  {
    id: 'store-extra-11',
    name: 'B&P Brothers & Sisters — Team Store',
    category: 'eCommerce Project',
    description: "The USA-based B&P Brothers & Sisters — Team Store portfolio example centers on an InkSoft club and organization merchandise storefront and the catalog work that helps keep its merchandise easy to browse. This type of InkSoft support brings together daily store administration, organized product additions, pricing setup, and product-level logo or artwork positioning. This approach supports a more organized merchandise experience for the group and its community.",
    image: 'https://drive.google.com/thumbnail?id=1kZLiFkUv6MUE8OQ3iTPhc6dYekZHAiIp&sz=w1200',
    
  },
  {
    id: 'store-extra-12',
    name: 'B&P Brothers & Sisters — Fundraiser',
    category: 'eCommerce Project',
    description: "The B&P Brothers & Sisters — Fundraiser storefront is one of FJX Studio’s USA InkSoft portfolio examples, built around the needs of community and fundraising merchandise and the people who shop for its merchandise. The workflow may include daily storefront maintenance, structured product uploads, price and option mapping, plus careful placement of team or organization logos on merchandise. Clear product details help shoppers understand their options before placing an order.",
    image: 'https://drive.google.com/thumbnail?id=1A4jI6jT0H8hOPNsKK4VR_DbuQR8XOYB6&sz=w1200',
    
  },
  {
    id: 'store-extra-13',
    name: 'BC Highlands Farm',
    category: 'eCommerce Project',
    description: "This USA portfolio entry features BC Highlands Farm, an InkSoft-powered farm and equestrian merchandise store where clear product presentation and a straightforward ordering experience are important. The catalog workflow can bring together regular store upkeep, product uploads, accurate price mapping, and clean logo placement across selected apparel items. Consistent product presentation helps the organization keep its online merchandise offering easy to navigate.",
    image: 'https://drive.google.com/thumbnail?id=1s8d4MghK3GzG1mkjM4KojHKsGEf3QQqb&sz=w1200',
    
  },
  {
    id: 'store-extra-14',
    name: 'Boston Spurs Supporters Club',
    category: 'InkSoft Storefront',
    description: "For Boston Spurs Supporters Club, the project showcases FJX Studio’s InkSoft eCommerce support for community and fundraising merchandise, with attention to the way products are organized for a USA audience. The support scope can cover daily store setup and updates, product catalog uploads, price mapping, and accurate logo or artwork placement on apparel products. This approach supports a more organized merchandise experience for the group and its community.",
    image: 'https://drive.google.com/thumbnail?id=1J4_HgQtEdyrGyiAJeJO44cWT8ptpk-ow&sz=w1200',
    liveUrl: 'https://bssc.bigcartel.com/',
  },
  {
    id: 'store-extra-15',
    name: 'Bowling Green RFC',
    category: 'eCommerce Project',
    description: "The Bowling Green RFC project adds a club and organization merchandise example to FJX Studio’s USA InkSoft portfolio, highlighting practical store administration and a customer-friendly catalog. FJX Studio’s InkSoft service mix includes day-to-day store setup, catalog entry, product price mapping, and logo placement so apparel listings remain consistent. A well-maintained catalog makes it easier for members and customers to browse the available range.",
    image: 'https://drive.google.com/thumbnail?id=1OEXKDERC1oHjQZZZGhILBY4ovw0gNuC_&sz=w1200',
    
  },
  {
    id: 'store-extra-16',
    name: 'Bowman Elementary School',
    category: 'eCommerce Project',
    description: "Designed around the identity of Bowman Elementary School, this InkSoft portfolio example reflects the day-to-day needs of a school and education spirit wear storefront serving customers in the USA. This type of InkSoft support brings together daily store administration, organized product additions, pricing setup, and product-level logo or artwork positioning. The result is a storefront structure that is easier for shoppers and administrators to work with.",
    image: 'https://drive.google.com/thumbnail?id=1B0HM77d0VzPhpl76wV2RvDWZfrw-2_4l&sz=w1200',
    
  },
  {
    id: 'store-extra-17',
    name: 'Boyce Middle School',
    category: 'eCommerce Project',
    description: "As part of FJX Studio’s USA portfolio, Boyce Middle School demonstrates how an InkSoft school and education spirit wear store can present its apparel and merchandise in an organized way. Relevant store tasks include routine daily updates, adding products to the InkSoft catalog, mapping approved prices, and positioning logos or artwork on the right products. The emphasis is on keeping the storefront useful, consistent, and ready for customer orders.",
    image: 'https://drive.google.com/thumbnail?id=1CDMJV27HMoP1JinF10665fA6D7nHj2Om&sz=w1200',
    liveUrl: 'https://stores.inksoft.com/BoyceMiddleSchool/shop/home',
  },
  {
    id: 'store-extra-18',
    name: 'CAHS Soccer',
    category: 'eCommerce Project',
    description: "This CAHS Soccer store is featured in FJX Studio’s USA InkSoft portfolio as an example of team and sports apparel eCommerce, with product details arranged to help shoppers find the right items. Typical management work spans daily store updates, product information and image uploads, pricing configuration, and matching each logo or design to its intended garment. The aim is a reliable shopping experience for the team and its supporters.",
    image: 'https://drive.google.com/thumbnail?id=1jbMW6PuDeeScI0ZpH3YaYl5q_uIifYcK&sz=w1200',
    
  },
  {
    id: 'store-extra-19',
    name: 'California VFD',
    category: 'eCommerce Project',
    description: "The USA-based California VFD portfolio example centers on an InkSoft organization and corporate branded apparel storefront and the catalog work that helps keep its merchandise easy to browse. Store operations may involve ongoing setup tasks, catalog expansion, price mapping for product options, and making sure supplied logos appear on the correct merchandise. Accurate listings and pricing help reduce confusion throughout the ordering process.",
    image: 'https://drive.google.com/thumbnail?id=1sq7_Om0Z1N69lmdVNaIgnjBOJmwzCq88&sz=w1200',
    
  },
  {
    id: 'store-extra-20',
    name: 'Carolinas Geographic Rugby Union',
    category: 'eCommerce Project',
    description: "The Carolinas Geographic Rugby Union storefront is one of FJX Studio’s USA InkSoft portfolio examples, built around the needs of team and sports apparel and the people who shop for its merchandise. FJX Studio’s InkSoft service mix includes day-to-day store setup, catalog entry, product price mapping, and logo placement so apparel listings remain consistent. The emphasis is on keeping the storefront useful, consistent, and ready for customer orders.",
    image: 'https://drive.google.com/thumbnail?id=1qTMXQ6zQmtPg_-yK2OljcpyVoEPUuZsk&sz=w1200',
    liveUrl: 'https://stores.inksoft.com/CarolinasGeographicRugbyUnion/shop/home',
  },
  {
    id: 'store-extra-21',
    name: 'Community Bank',
    category: 'eCommerce Project',
    description: "This USA portfolio entry features Community Bank, an InkSoft-powered organization and corporate branded apparel store where clear product presentation and a straightforward ordering experience are important. This type of InkSoft support brings together daily store administration, organized product additions, pricing setup, and product-level logo or artwork positioning. The aim is a reliable shopping experience for the team and its supporters.",
    image: 'https://drive.google.com/thumbnail?id=1jGsfkhJLf0iOnzIRRx2AvAgxPQmzzsaK&sz=w1200',
    
  },
  {
    id: 'store-extra-22',
    name: 'Waynesburg Central Boys Basketball',
    category: 'eCommerce Project',
    description: "For Waynesburg Central Boys Basketball, the project showcases FJX Studio’s InkSoft eCommerce support for team and sports apparel, with attention to the way products are organized for a USA audience. Relevant store tasks include routine daily updates, adding products to the InkSoft catalog, mapping approved prices, and positioning logos or artwork on the right products. Accurate listings and pricing help reduce confusion throughout the ordering process.",
    image: 'https://drive.google.com/thumbnail?id=1nJSQmt8eSeM-bRerbOnLNzags-cMJoJA&sz=w1200',
    
  },
  {
    id: 'store-extra-23',
    name: 'Denbo Vesta 6 VFC',
    category: 'InkSoft Storefront',
    description: "The Denbo Vesta 6 VFC project adds a club and organization merchandise example to FJX Studio’s USA InkSoft portfolio, highlighting practical store administration and a customer-friendly catalog. Typical management work spans daily store updates, product information and image uploads, pricing configuration, and matching each logo or design to its intended garment. Clear product details help shoppers understand their options before placing an order.",
    image: 'https://drive.google.com/thumbnail?id=1lemqnsxslhgDbTEw_BaMEan3qq6ju9vS&sz=w1200',
    
  },
  {
    id: 'store-extra-24',
    name: 'Duval Tides Girls High School Rugby',
    category: 'InkSoft Storefront',
    description: "Designed around the identity of Duval Tides Girls High School Rugby, this InkSoft portfolio example reflects the day-to-day needs of a school and education spirit wear storefront serving customers in the USA. Store operations may involve ongoing setup tasks, catalog expansion, price mapping for product options, and making sure supplied logos appear on the correct merchandise. Consistent product presentation helps the organization keep its online merchandise offering easy to navigate.",
    image: 'https://drive.google.com/thumbnail?id=1VwZNMyKg9SMEZe_vHFVYIr762dbJTbi2&sz=w1200',
    
  },
  {
    id: 'store-extra-25',
    name: 'FCSD Administration',
    category: 'Chipply Storefront',
    description: "As part of FJX Studio’s USA portfolio, FCSD Administration demonstrates how an InkSoft club and organization merchandise store can present its apparel and merchandise in an organized way. The workflow may include daily storefront maintenance, structured product uploads, price and option mapping, plus careful placement of team or organization logos on merchandise. This approach supports a more organized merchandise experience for the group and its community.",
    image: 'https://drive.google.com/thumbnail?id=1CvrgYrNGCFuP12TMv9DF7dSmSK2ZlXif&sz=w1200',
    
  },
  {
    id: 'store-extra-26',
    name: 'For the Love of Dance',
    category: 'InkSoft Storefront',
    description: "This For the Love of Dance store is featured in FJX Studio’s USA InkSoft portfolio as an example of dance, cheer, and performing arts apparel eCommerce, with product details arranged to help shoppers find the right items. The catalog workflow can bring together regular store upkeep, product uploads, accurate price mapping, and clean logo placement across selected apparel items. A well-maintained catalog makes it easier for members and customers to browse the available range.",
    image: 'https://drive.google.com/thumbnail?id=1SRY3vlp8xRt3mILa0MckHiq0vsvOg04M&sz=w1200',
    
  },
  {
    id: 'store-extra-27',
    name: 'Frazier Cross Country',
    category: 'InkSoft Storefront',
    description: "The USA-based Frazier Cross Country portfolio example centers on an InkSoft club and organization merchandise storefront and the catalog work that helps keep its merchandise easy to browse. The support scope can cover daily store setup and updates, product catalog uploads, price mapping, and accurate logo or artwork placement on apparel products. The result is a storefront structure that is easier for shoppers and administrators to work with.",
    image: 'https://drive.google.com/thumbnail?id=11J7UWT-XBWV3Baxa4EVy324m1zuizQ2g&sz=w1200',
    
  },
  {
    id: 'store-extra-28',
    name: 'Haven Cheer & Dance',
    category: 'eCommerce Project',
    description: "The Haven Cheer & Dance storefront is one of FJX Studio’s USA InkSoft portfolio examples, built around the needs of dance, cheer, and performing arts apparel and the people who shop for its merchandise. Typical management work spans daily store updates, product information and image uploads, pricing configuration, and matching each logo or design to its intended garment. This approach supports a more organized merchandise experience for the group and its community.",
    image: 'https://drive.google.com/thumbnail?id=1grdAlDxrtLBf6ZpdxKUEXA7Enr-5ZHZ9&sz=w1200',
    
  },
  {
    id: 'store-extra-29',
    name: 'Haven Gymnastics',
    category: 'eCommerce Project',
    description: "This USA portfolio entry features Haven Gymnastics, an InkSoft-powered dance, cheer, and performing arts apparel store where clear product presentation and a straightforward ordering experience are important. Store operations may involve ongoing setup tasks, catalog expansion, price mapping for product options, and making sure supplied logos appear on the correct merchandise. A well-maintained catalog makes it easier for members and customers to browse the available range.",
    image: 'https://drive.google.com/thumbnail?id=1WomdAFHaV2V4hBvMuixWJZ_W8qQuSdMm&sz=w1200',
    
  },
  {
    id: 'store-extra-30',
    name: 'Ink Soft Store Support',
    category: 'InkSoft Storefront',
    description: "For Ink Soft Store Support, the project showcases FJX Studio’s InkSoft eCommerce support for club and organization merchandise, with attention to the way products are organized for a USA audience. The workflow may include daily storefront maintenance, structured product uploads, price and option mapping, plus careful placement of team or organization logos on merchandise. The result is a storefront structure that is easier for shoppers and administrators to work with.",
    image: 'https://drive.google.com/thumbnail?id=1hNQ6DaV4EK3I9nLDnOXxW-QZhUymMxqX&sz=w1200',
    
  },
  {
    id: 'store-extra-31',
    name: 'JMIBL',
    category: 'eCommerce Project',
    description: "The JMIBL project adds a club and organization merchandise example to FJX Studio’s USA InkSoft portfolio, highlighting practical store administration and a customer-friendly catalog. The catalog workflow can bring together regular store upkeep, product uploads, accurate price mapping, and clean logo placement across selected apparel items. The emphasis is on keeping the storefront useful, consistent, and ready for customer orders.",
    image: 'https://drive.google.com/thumbnail?id=14ze_9wEpAcZ3_kHDw1p3oIxNizvIs4Nb&sz=w1200',
    
  },
  {
    id: 'store-extra-32',
    name: 'JM Wrestling',
    category: 'Chipply Storefront',
    description: "Designed around the identity of JM Wrestling, this InkSoft portfolio example reflects the day-to-day needs of a team and sports apparel storefront serving customers in the USA. The support scope can cover daily store setup and updates, product catalog uploads, price mapping, and accurate logo or artwork placement on apparel products. The aim is a reliable shopping experience for the team and its supporters.",
    image: 'https://drive.google.com/thumbnail?id=1Uw1JGK75mEWHKp5fjDcw4WEp55osmyv8&sz=w1200',
    
  },
  {
    id: 'store-extra-33',
    name: 'Keepsake Equestrian',
    category: 'InkSoft Storefront',
    description: "As part of FJX Studio’s USA portfolio, Keepsake Equestrian demonstrates how an InkSoft farm and equestrian merchandise store can present its apparel and merchandise in an organized way. FJX Studio’s InkSoft service mix includes day-to-day store setup, catalog entry, product price mapping, and logo placement so apparel listings remain consistent. Accurate listings and pricing help reduce confusion throughout the ordering process.",
    image: 'https://drive.google.com/thumbnail?id=1Pet8L9dDnqMBaVs9TqweL-MttGeQ2CEP&sz=w1200',
    
  },
  {
    id: 'store-extra-34',
    name: 'Kenmore Rugby Club',
    category: 'InkSoft Storefront',
    description: "This Kenmore Rugby Club store is featured in FJX Studio’s USA InkSoft portfolio as an example of team and sports apparel eCommerce, with product details arranged to help shoppers find the right items. This type of InkSoft support brings together daily store administration, organized product additions, pricing setup, and product-level logo or artwork positioning. Clear product details help shoppers understand their options before placing an order.",
    image: 'https://drive.google.com/thumbnail?id=1AeojA1HyIMZ5ZDCERJZ5v9DhvJEqwvs8&sz=w1200',
    liveUrl: 'https://stores.inksoft.com/KenmoreRugbyClub/shop/home',
  },
  {
    id: 'store-extra-35',
    name: 'Keystone MedLink',
    category: 'Chipply Storefront',
    description: "The USA-based Keystone MedLink portfolio example centers on an InkSoft club and organization merchandise storefront and the catalog work that helps keep its merchandise easy to browse. Relevant store tasks include routine daily updates, adding products to the InkSoft catalog, mapping approved prices, and positioning logos or artwork on the right products. Consistent product presentation helps the organization keep its online merchandise offering easy to navigate.",
    image: 'https://drive.google.com/thumbnail?id=1_Rg7AEuyVmkerFFgQEbFTOvmQgJWZuLk&sz=w1200',
    
  },
  {
    id: 'store-extra-36',
    name: 'LH Fillies Youth Basketball',
    category: 'InkSoft Storefront',
    description: "The LH Fillies Youth Basketball storefront is one of FJX Studio’s USA InkSoft portfolio examples, built around the needs of team and sports apparel and the people who shop for its merchandise. The catalog workflow can bring together regular store upkeep, product uploads, accurate price mapping, and clean logo placement across selected apparel items. Accurate listings and pricing help reduce confusion throughout the ordering process.",
    image: 'https://drive.google.com/thumbnail?id=1XqFvAm9aVtOSUoNG8bWjr9n7K_GhzjmW&sz=w1200',
    
  },
  {
    id: 'store-extra-37',
    name: 'Louisville Women’s RFC',
    category: 'eCommerce Project',
    description: "This USA portfolio entry features Louisville Women’s RFC, an InkSoft-powered club and organization merchandise store where clear product presentation and a straightforward ordering experience are important. The support scope can cover daily store setup and updates, product catalog uploads, price mapping, and accurate logo or artwork placement on apparel products. Clear product details help shoppers understand their options before placing an order.",
    image: 'https://drive.google.com/thumbnail?id=1aPlTTaAvbRKRUGGQBtoSYAvlpMnV0xXR&sz=w1200',
    
  },
  {
    id: 'store-extra-38',
    name: 'Mike’s Boys Basketball',
    category: 'eCommerce Project',
    description: "For Mike’s Boys Basketball, the project showcases FJX Studio’s InkSoft eCommerce support for team and sports apparel, with attention to the way products are organized for a USA audience. FJX Studio’s InkSoft service mix includes day-to-day store setup, catalog entry, product price mapping, and logo placement so apparel listings remain consistent. Consistent product presentation helps the organization keep its online merchandise offering easy to navigate.",
    image: 'https://drive.google.com/thumbnail?id=12vdGIiFBLXxsjTxT9m12NfGAl227BKLk&sz=w1200',
    
  },
  {
    id: 'store-extra-39',
    name: 'Monroeville Freewheelers',
    category: 'InkSoft Storefront',
    description: "The Monroeville Freewheelers project adds a club and organization merchandise example to FJX Studio’s USA InkSoft portfolio, highlighting practical store administration and a customer-friendly catalog. This type of InkSoft support brings together daily store administration, organized product additions, pricing setup, and product-level logo or artwork positioning. This approach supports a more organized merchandise experience for the group and its community.",
    image: 'https://drive.google.com/thumbnail?id=13hog4SEOO9en33i4vw7l3aTGnmdSgk39&sz=w1200',
    
  },
  {
    id: 'store-extra-40',
    name: 'Mount Rose Elementary School',
    category: 'eCommerce Project',
    description: "Designed around the identity of Mount Rose Elementary School, this InkSoft portfolio example reflects the day-to-day needs of a school and education spirit wear storefront serving customers in the USA. Relevant store tasks include routine daily updates, adding products to the InkSoft catalog, mapping approved prices, and positioning logos or artwork on the right products. A well-maintained catalog makes it easier for members and customers to browse the available range.",
    image: 'https://drive.google.com/thumbnail?id=1ZGJI2QzK7Jwnb_5U66r2eMNjHxcjzTEE&sz=w1200',
    liveUrl: 'https://stores.inksoft.com/MountRoseElementarySchool/shop/home',
  },
  {
    id: 'store-extra-41',
    name: 'Northwest Ohio Christian Youth Camp',
    category: 'InkSoft Storefront',
    description: "As part of FJX Studio’s USA portfolio, Northwest Ohio Christian Youth Camp demonstrates how an InkSoft club and organization merchandise store can present its apparel and merchandise in an organized way. Typical management work spans daily store updates, product information and image uploads, pricing configuration, and matching each logo or design to its intended garment. The result is a storefront structure that is easier for shoppers and administrators to work with.",
    image: 'https://drive.google.com/thumbnail?id=12-eKHU2fUDrb9YUnRkIbMwy-DBdYPTwb&sz=w1200',
    
  },
  {
    id: 'store-extra-42',
    name: 'Oak Ridge Elementary',
    category: 'eCommerce Project',
    description: "This Oak Ridge Elementary store is featured in FJX Studio’s USA InkSoft portfolio as an example of school and education spirit wear eCommerce, with product details arranged to help shoppers find the right items. Store operations may involve ongoing setup tasks, catalog expansion, price mapping for product options, and making sure supplied logos appear on the correct merchandise. The emphasis is on keeping the storefront useful, consistent, and ready for customer orders.",
    image: 'https://drive.google.com/thumbnail?id=1upb0DdAFrFhiesEC5GRq3LuH9ZDl4RMV&sz=w1200',
    
  },
  {
    id: 'store-extra-43',
    name: 'Grace Christian',
    category: 'eCommerce Project',
    description: "The USA-based Grace Christian portfolio example centers on an InkSoft club and organization merchandise storefront and the catalog work that helps keep its merchandise easy to browse. The workflow may include daily storefront maintenance, structured product uploads, price and option mapping, plus careful placement of team or organization logos on merchandise. The aim is a reliable shopping experience for the team and its supporters.",
    image: 'https://drive.google.com/thumbnail?id=1Q4FlLs4Uuv1QNacJ7Q7l6h6QV8dPZBhT&sz=w1200',
    
  },
  {
    id: 'store-extra-44',
    name: 'PennWest California Student Government',
    category: 'eCommerce Project',
    description: "The PennWest California Student Government storefront is one of FJX Studio’s USA InkSoft portfolio examples, built around the needs of school and education spirit wear and the people who shop for its merchandise. This type of InkSoft support brings together daily store administration, organized product additions, pricing setup, and product-level logo or artwork positioning. The result is a storefront structure that is easier for shoppers and administrators to work with.",
    image: 'https://drive.google.com/thumbnail?id=1jbOXYQ_7w1KBQk8CsDha_TS77s-YC8pA&sz=w1200',
    
  },
  {
    id: 'store-extra-45',
    name: 'Pittsburgh Pride All Stars — Fundraising Store',
    category: 'eCommerce Project',
    description: "This USA portfolio entry features Pittsburgh Pride All Stars — Fundraising Store, an InkSoft-powered community and fundraising merchandise store where clear product presentation and a straightforward ordering experience are important. Relevant store tasks include routine daily updates, adding products to the InkSoft catalog, mapping approved prices, and positioning logos or artwork on the right products. The emphasis is on keeping the storefront useful, consistent, and ready for customer orders.",
    image: 'https://drive.google.com/thumbnail?id=1eEv3Qwebc2O9gdQKTDaq3lK1V1t5_60m&sz=w1200',
    
  },
  {
    id: 'store-extra-46',
    name: 'Pittsburgh Pride All Stars — Spirit Wear Store',
    category: 'eCommerce Project',
    description: "For Pittsburgh Pride All Stars — Spirit Wear Store, the project showcases FJX Studio’s InkSoft eCommerce support for club and organization merchandise, with attention to the way products are organized for a USA audience. Typical management work spans daily store updates, product information and image uploads, pricing configuration, and matching each logo or design to its intended garment. The aim is a reliable shopping experience for the team and its supporters.",
    image: 'https://drive.google.com/thumbnail?id=1mVTMYmGqRMoXgnfTFl4SIbeHinChEgMC&sz=w1200',
    
  },
  {
    id: 'store-extra-47',
    name: 'Pittsburgh Symphony Orchestra — Store Setup',
    category: 'InkSoft Storefront',
    description: "The Pittsburgh Symphony Orchestra — Store Setup project adds a band and music organization apparel example to FJX Studio’s USA InkSoft portfolio, highlighting practical store administration and a customer-friendly catalog. Store operations may involve ongoing setup tasks, catalog expansion, price mapping for product options, and making sure supplied logos appear on the correct merchandise. Accurate listings and pricing help reduce confusion throughout the ordering process.",
    image: 'https://drive.google.com/thumbnail?id=1gd5jHJOqtH3IM-DujHRNgm7kj82g-d5h&sz=w1200',
    
  },
  {
    id: 'store-extra-48',
    name: 'Pittsburgh Symphony Orchestra Employees — Employee Store',
    category: 'InkSoft Storefront',
    description: "Designed around the identity of Pittsburgh Symphony Orchestra Employees — Employee Store, this InkSoft portfolio example reflects the day-to-day needs of a band and music organization apparel storefront serving customers in the USA. The workflow may include daily storefront maintenance, structured product uploads, price and option mapping, plus careful placement of team or organization logos on merchandise. Clear product details help shoppers understand their options before placing an order.",
    image: 'https://drive.google.com/thumbnail?id=1KuRrVhrg9A8B-qk9e0ynM2GElvhWGL7n&sz=w1200',
    
  },
  {
    id: 'store-extra-49',
    name: 'Roses Rugby',
    category: 'InkSoft Storefront',
    description: "As part of FJX Studio’s USA portfolio, Roses Rugby demonstrates how an InkSoft team and sports apparel store can present its apparel and merchandise in an organized way. The catalog workflow can bring together regular store upkeep, product uploads, accurate price mapping, and clean logo placement across selected apparel items. Consistent product presentation helps the organization keep its online merchandise offering easy to navigate.",
    image: 'https://drive.google.com/thumbnail?id=11NNSYn_nRjMKplvs79hKJNYmdJMU0C6V&sz=w1200',
    
  },
  {
    id: 'store-extra-50',
    name: 'Rugby Showcase',
    category: 'InkSoft Storefront',
    description: "This Rugby Showcase store is featured in FJX Studio’s USA InkSoft portfolio as an example of team and sports apparel eCommerce, with product details arranged to help shoppers find the right items. The support scope can cover daily store setup and updates, product catalog uploads, price mapping, and accurate logo or artwork placement on apparel products. This approach supports a more organized merchandise experience for the group and its community.",
    image: 'https://drive.google.com/thumbnail?id=1YTi2txE6aERRCoVIoeXJGLOpIf_4WQdT&sz=w1200',
    
  },
  {
    id: 'store-extra-51',
    name: 'Shayne Elementary',
    category: 'InkSoft Storefront',
    description: "The USA-based Shayne Elementary portfolio example centers on an InkSoft school and education spirit wear storefront and the catalog work that helps keep its merchandise easy to browse. FJX Studio’s InkSoft service mix includes day-to-day store setup, catalog entry, product price mapping, and logo placement so apparel listings remain consistent. A well-maintained catalog makes it easier for members and customers to browse the available range.",
    image: 'https://drive.google.com/thumbnail?id=1UTvx7kKFRiGljEmnrkwg_WIAxOopPJ7l&sz=w1200',
    
  },
  {
    id: 'store-extra-52',
    name: 'Shenanigans Bar & Grille',
    category: 'eCommerce Project',
    description: "The Shenanigans Bar & Grille storefront is one of FJX Studio’s USA InkSoft portfolio examples, built around the needs of club and organization merchandise and the people who shop for its merchandise. Store operations may involve ongoing setup tasks, catalog expansion, price mapping for product options, and making sure supplied logos appear on the correct merchandise. Consistent product presentation helps the organization keep its online merchandise offering easy to navigate.",
    image: 'https://drive.google.com/thumbnail?id=1XNVihqs5V80fdTJ9vJ5EyaKIrqj3w9eX&sz=w1200',
    
  },
  {
    id: 'store-extra-53',
    name: 'South Hills Dance Academy',
    category: 'eCommerce Project',
    description: "This USA portfolio entry features South Hills Dance Academy, an InkSoft-powered dance, cheer, and performing arts apparel store where clear product presentation and a straightforward ordering experience are important. The workflow may include daily storefront maintenance, structured product uploads, price and option mapping, plus careful placement of team or organization logos on merchandise. This approach supports a more organized merchandise experience for the group and its community.",
    image: 'https://drive.google.com/thumbnail?id=12COkjjkiEMq_WeS3KBz4r2Y4w0D39CWa&sz=w1200',
    
  },
  {
    id: 'store-extra-54',
    name: 'South Park Elementary School',
    category: 'eCommerce Project',
    description: "For South Park Elementary School, the project showcases FJX Studio’s InkSoft eCommerce support for school and education spirit wear, with attention to the way products are organized for a USA audience. The catalog workflow can bring together regular store upkeep, product uploads, accurate price mapping, and clean logo placement across selected apparel items. A well-maintained catalog makes it easier for members and customers to browse the available range.",
    image: 'https://drive.google.com/thumbnail?id=13PbJmfFuXKGDSsbMynOiiwU2aGb3NRNK&sz=w1200',
    
  },
  {
    id: 'store-extra-55',
    name: 'Special Olympics PA Team Fayette',
    category: 'InkSoft Storefront',
    description: "The Special Olympics PA Team Fayette project adds a community and fundraising merchandise example to FJX Studio’s USA InkSoft portfolio, highlighting practical store administration and a customer-friendly catalog. The support scope can cover daily store setup and updates, product catalog uploads, price mapping, and accurate logo or artwork placement on apparel products. The result is a storefront structure that is easier for shoppers and administrators to work with.",
    image: 'https://drive.google.com/thumbnail?id=13rksOjhac54tDQV-L6DUV1-10P-vj_wh&sz=w1200',
    
  },
  {
    id: 'store-extra-56',
    name: 'Greenfield Hawks',
    category: 'InkSoft · Youth Sports',
    description: "Designed around the identity of Greenfield Hawks, this InkSoft portfolio example reflects the day-to-day needs of a team and sports apparel storefront serving customers in the USA. FJX Studio’s InkSoft service mix includes day-to-day store setup, catalog entry, product price mapping, and logo placement so apparel listings remain consistent. The emphasis is on keeping the storefront useful, consistent, and ready for customer orders.",
    image: 'https://drive.google.com/thumbnail?id=1xLanCHBULKiRVluPNw9aXfbTo6luF49b&sz=w1200',
    
  },
  {
    id: 'store-extra-57',
    name: 'Baker Class Tees',
    category: 'InkSoft · School Apparel',
    description: "As part of FJX Studio’s USA portfolio, Baker Class Tees demonstrates how an InkSoft school and education spirit wear store can present its apparel and merchandise in an organized way. This type of InkSoft support brings together daily store administration, organized product additions, pricing setup, and product-level logo or artwork positioning. The aim is a reliable shopping experience for the team and its supporters.",
    image: 'https://drive.google.com/thumbnail?id=157r12Adm4UMBlT1B8ymUybNtteh7jE8w&sz=w1200',
    
  },
  {
    id: 'store-extra-58',
    name: 'BRBPGA',
    category: 'InkSoft · Golf Association',
    description: "This BRBPGA store is featured in FJX Studio’s USA InkSoft portfolio as an example of club and organization merchandise eCommerce, with product details arranged to help shoppers find the right items. Relevant store tasks include routine daily updates, adding products to the InkSoft catalog, mapping approved prices, and positioning logos or artwork on the right products. Accurate listings and pricing help reduce confusion throughout the ordering process.",
    image: 'https://drive.google.com/thumbnail?id=1MKut9RsueBgwmTlUrNBjd1Hsvvf5g3R_&sz=w1200',
    
  },
  {
    id: 'store-extra-59',
    name: 'Community Bank Breast Cancer Awareness',
    category: 'InkSoft · Corporate Fundraising',
    description: "The USA-based Community Bank Breast Cancer Awareness portfolio example centers on an InkSoft organization and corporate branded apparel storefront and the catalog work that helps keep its merchandise easy to browse. Typical management work spans daily store updates, product information and image uploads, pricing configuration, and matching each logo or design to its intended garment. Clear product details help shoppers understand their options before placing an order.",
    image: 'https://drive.google.com/thumbnail?id=115jlwIc6gFFE2BE-mZDWPYNOjrsv9H1e&sz=w1200',
    
  },
  {
    id: 'store-extra-60',
    name: 'Butler Community Band Orchestra',
    category: 'InkSoft · Community Music',
    description: "The Butler Community Band Orchestra storefront is one of FJX Studio’s USA InkSoft portfolio examples, built around the needs of band and music organization apparel and the people who shop for its merchandise. The support scope can cover daily store setup and updates, product catalog uploads, price mapping, and accurate logo or artwork placement on apparel products. The aim is a reliable shopping experience for the team and its supporters.",
    image: 'https://drive.google.com/thumbnail?id=1Y0Vg1IPyU0K9k0FP3Kzxla3N9JfmelbE&sz=w1200',
    
  },
  {
    id: 'store-extra-61',
    name: 'California High School Seniors',
    category: 'InkSoft · School Spirit Wear',
    description: "This USA portfolio entry features California High School Seniors, an InkSoft-powered school and education spirit wear store where clear product presentation and a straightforward ordering experience are important. FJX Studio’s InkSoft service mix includes day-to-day store setup, catalog entry, product price mapping, and logo placement so apparel listings remain consistent. Accurate listings and pricing help reduce confusion throughout the ordering process.",
    image: 'https://drive.google.com/thumbnail?id=1zqUvlqCQbIsqx5Yhm77nSiuSfJqYP2Gw&sz=w1200',
    
  },
  {
    id: 'store-extra-62',
    name: 'Canton Rugby',
    category: 'InkSoft · Rugby',
    description: "For Canton Rugby, the project showcases FJX Studio’s InkSoft eCommerce support for team and sports apparel, with attention to the way products are organized for a USA audience. This type of InkSoft support brings together daily store administration, organized product additions, pricing setup, and product-level logo or artwork positioning. Clear product details help shoppers understand their options before placing an order.",
    image: 'https://drive.google.com/thumbnail?id=12ct33Px1DKwBgUQq5ymU450Z8_fkimG2&sz=w1200',
    
  },
  {
    id: 'store-extra-63',
    name: 'Chasing Positivity',
    category: 'InkSoft · Brand Merchandise',
    description: "The Chasing Positivity project adds a club and organization merchandise example to FJX Studio’s USA InkSoft portfolio, highlighting practical store administration and a customer-friendly catalog. Relevant store tasks include routine daily updates, adding products to the InkSoft catalog, mapping approved prices, and positioning logos or artwork on the right products. Consistent product presentation helps the organization keep its online merchandise offering easy to navigate.",
    image: 'https://drive.google.com/thumbnail?id=1Bx8PX2D5w_m2io-usBkT97jv-7k3h2m2&sz=w1200',
    
  },
  {
    id: 'store-extra-64',
    name: 'East KSG',
    category: 'InkSoft · Sports Organization',
    description: "Designed around the identity of East KSG, this InkSoft portfolio example reflects the day-to-day needs of a team and sports apparel storefront serving customers in the USA. Typical management work spans daily store updates, product information and image uploads, pricing configuration, and matching each logo or design to its intended garment. This approach supports a more organized merchandise experience for the group and its community.",
    image: 'https://drive.google.com/thumbnail?id=1tva8pPaJedXTx57ntpKgkDQcWx1GH_Nm&sz=w1200',
    
  },
  {
    id: 'store-extra-65',
    name: 'Iconic Dance Company',
    category: 'InkSoft · Dance Studio',
    description: "As part of FJX Studio’s USA portfolio, Iconic Dance Company demonstrates how an InkSoft dance, cheer, and performing arts apparel store can present its apparel and merchandise in an organized way. Store operations may involve ongoing setup tasks, catalog expansion, price mapping for product options, and making sure supplied logos appear on the correct merchandise. A well-maintained catalog makes it easier for members and customers to browse the available range.",
    image: 'https://drive.google.com/thumbnail?id=1t8-9UBQpaasPVG-fsWQOZsu6EE1WiE6I&sz=w1200',
    
  },
  {
    id: 'store-extra-66',
    name: 'Indy Reapers',
    category: 'InkSoft · Softball Organization',
    description: "This Indy Reapers store is featured in FJX Studio’s USA InkSoft portfolio as an example of team and sports apparel eCommerce, with product details arranged to help shoppers find the right items. The workflow may include daily storefront maintenance, structured product uploads, price and option mapping, plus careful placement of team or organization logos on merchandise. The result is a storefront structure that is easier for shoppers and administrators to work with.",
    image: 'https://drive.google.com/thumbnail?id=1-h2DxkWLN9ZTTlQpJz_HdtCSrR271rsq&sz=w1200',
    
  },
  {
    id: 'store-extra-67',
    name: 'Laurel Highlands Girls Basketball',
    category: 'InkSoft · Girls Basketball',
    description: "The USA-based Laurel Highlands Girls Basketball portfolio example centers on an InkSoft team and sports apparel storefront and the catalog work that helps keep its merchandise easy to browse. The catalog workflow can bring together regular store upkeep, product uploads, accurate price mapping, and clean logo placement across selected apparel items. The emphasis is on keeping the storefront useful, consistent, and ready for customer orders.",
    image: 'https://drive.google.com/thumbnail?id=1ZXcwKcinifqGB_NdR3lkObsjyCEraPRb&sz=w1200',
    
  },
  {
    id: 'store-extra-68',
    name: 'IUP Men\'s Rugby',
    category: 'InkSoft · College Rugby',
    description: "The IUP Men's Rugby storefront is one of FJX Studio’s USA InkSoft portfolio examples, built around the needs of school and education spirit wear and the people who shop for its merchandise. Relevant store tasks include routine daily updates, adding products to the InkSoft catalog, mapping approved prices, and positioning logos or artwork on the right products. A well-maintained catalog makes it easier for members and customers to browse the available range.",
    image: 'https://drive.google.com/thumbnail?id=1c2ZsGb3uKcg51PoBd3BQnjntLdbD9T-R&sz=w1200',
    
  },
  {
    id: 'store-extra-69',
    name: 'Lady Panthers Xtreme Softball',
    category: 'InkSoft · Softball',
    description: "This USA portfolio entry features Lady Panthers Xtreme Softball, an InkSoft-powered team and sports apparel store where clear product presentation and a straightforward ordering experience are important. Typical management work spans daily store updates, product information and image uploads, pricing configuration, and matching each logo or design to its intended garment. The result is a storefront structure that is easier for shoppers and administrators to work with.",
    image: 'https://drive.google.com/thumbnail?id=13yZvnV2J8-wKzgvjczukvpu7xKBw0-1Z&sz=w1200',
    
  },
  {
    id: 'store-extra-70',
    name: 'Midstate Football',
    category: 'InkSoft · Football',
    description: "For Midstate Football, the project showcases FJX Studio’s InkSoft eCommerce support for team and sports apparel, with attention to the way products are organized for a USA audience. Store operations may involve ongoing setup tasks, catalog expansion, price mapping for product options, and making sure supplied logos appear on the correct merchandise. The emphasis is on keeping the storefront useful, consistent, and ready for customer orders.",
    image: 'https://drive.google.com/thumbnail?id=1pM1H_3ztm3gSxQapFQYgnZ1hJm5ZlEGs&sz=w1200',
    
  },
  {
    id: 'store-extra-71',
    name: 'OVO Elite Basketball',
    category: 'InkSoft · Basketball',
    description: "The OVO Elite Basketball project adds a team and sports apparel example to FJX Studio’s USA InkSoft portfolio, highlighting practical store administration and a customer-friendly catalog. The workflow may include daily storefront maintenance, structured product uploads, price and option mapping, plus careful placement of team or organization logos on merchandise. The aim is a reliable shopping experience for the team and its supporters.",
    image: 'https://drive.google.com/thumbnail?id=199bEYMRq0xrrvcGoc6M-wDF8DOzRYi4a&sz=w1200',
    
  },
  {
    id: 'store-extra-72',
    name: 'Rebel Fastpitch',
    category: 'InkSoft · Fastpitch Softball',
    description: "Designed around the identity of Rebel Fastpitch, this InkSoft portfolio example reflects the day-to-day needs of a team and sports apparel storefront serving customers in the USA. The catalog workflow can bring together regular store upkeep, product uploads, accurate price mapping, and clean logo placement across selected apparel items. Accurate listings and pricing help reduce confusion throughout the ordering process.",
    image: 'https://drive.google.com/thumbnail?id=16Z-cv4zGQV_5-dI8g1LE0YKSesIreT38&sz=w1200',
    
  },
  {
    id: 'store-extra-73',
    name: 'Red Raiderz Football',
    category: 'InkSoft · Football',
    description: "As part of FJX Studio’s USA portfolio, Red Raiderz Football demonstrates how an InkSoft team and sports apparel store can present its apparel and merchandise in an organized way. The support scope can cover daily store setup and updates, product catalog uploads, price mapping, and accurate logo or artwork placement on apparel products. Clear product details help shoppers understand their options before placing an order.",
    image: 'https://drive.google.com/thumbnail?id=1_AZ53pPgYGK1Ku9t9vkBagxaZo2mMliF&sz=w1200',
    
  },
  {
    id: 'store-extra-74',
    name: 'Ringgold Elementary School South',
    category: 'InkSoft · Elementary School',
    description: "This Ringgold Elementary School South store is featured in FJX Studio’s USA InkSoft portfolio as an example of school and education spirit wear eCommerce, with product details arranged to help shoppers find the right items. FJX Studio’s InkSoft service mix includes day-to-day store setup, catalog entry, product price mapping, and logo placement so apparel listings remain consistent. Consistent product presentation helps the organization keep its online merchandise offering easy to navigate.",
    image: 'https://drive.google.com/thumbnail?id=125r9BdP8E0EzB0heraiUvO5cfLBlRIv9&sz=w1200',
    
  },
  {
    id: 'store-extra-75',
    name: 'Rock Springs Tigers',
    category: 'InkSoft · School Athletics',
    description: "The USA-based Rock Springs Tigers portfolio example centers on an InkSoft school and education spirit wear storefront and the catalog work that helps keep its merchandise easy to browse. This type of InkSoft support brings together daily store administration, organized product additions, pricing setup, and product-level logo or artwork positioning. This approach supports a more organized merchandise experience for the group and its community.",
    image: 'https://drive.google.com/thumbnail?id=1qQjrmwjSEbnU06KQukxJvaiYd492SR51&sz=w1200',
    
  },
  {
    id: 'store-extra-76',
    name: 'Albany Law Review',
    category: 'InkSoft · Law School',
    description: "The Albany Law Review storefront is one of FJX Studio’s USA InkSoft portfolio examples, built around the needs of school and education spirit wear and the people who shop for its merchandise. The workflow may include daily storefront maintenance, structured product uploads, price and option mapping, plus careful placement of team or organization logos on merchandise. Clear product details help shoppers understand their options before placing an order.",
    image: 'https://drive.google.com/thumbnail?id=1UkDC8wh-bWYl9kAdeC-z9-oNoFGY3Zfa&sz=w1200',
    
  },
  {
    id: 'store-extra-77',
    name: 'Albert Gallatin Volleyball',
    category: 'InkSoft · Volleyball',
    description: "This USA portfolio entry features Albert Gallatin Volleyball, an InkSoft-powered team and sports apparel store where clear product presentation and a straightforward ordering experience are important. The catalog workflow can bring together regular store upkeep, product uploads, accurate price mapping, and clean logo placement across selected apparel items. Consistent product presentation helps the organization keep its online merchandise offering easy to navigate.",
    image: 'https://drive.google.com/thumbnail?id=1S03j84ZMEnsc7B0i-oNudID3enFCynFm&sz=w1200',
    
  },
  {
    id: 'store-extra-78',
    name: 'Apex VBC Predators',
    category: 'InkSoft · Volleyball Club',
    description: "For Apex VBC Predators, the project showcases FJX Studio’s InkSoft eCommerce support for team and sports apparel, with attention to the way products are organized for a USA audience. The support scope can cover daily store setup and updates, product catalog uploads, price mapping, and accurate logo or artwork placement on apparel products. This approach supports a more organized merchandise experience for the group and its community.",
    image: 'https://drive.google.com/thumbnail?id=15ubsEz3-QWqIUhSW-4snJgsRgFe68vvo&sz=w1200',
    
  },
  {
    id: 'store-extra-79',
    name: 'Ashley Elementary School',
    category: 'InkSoft · Elementary School',
    description: "The Ashley Elementary School project adds a school and education spirit wear example to FJX Studio’s USA InkSoft portfolio, highlighting practical store administration and a customer-friendly catalog. FJX Studio’s InkSoft service mix includes day-to-day store setup, catalog entry, product price mapping, and logo placement so apparel listings remain consistent. A well-maintained catalog makes it easier for members and customers to browse the available range.",
    image: 'https://drive.google.com/thumbnail?id=1vNLwD_BG2ay0MKFqDAgzQccENWn1g9te&sz=w1200',
    
  },
  {
    id: 'store-extra-80',
    name: 'Athlete Ventures',
    category: 'InkSoft · Athlete Organization',
    description: "Designed around the identity of Athlete Ventures, this InkSoft portfolio example reflects the day-to-day needs of a club and organization merchandise storefront serving customers in the USA. This type of InkSoft support brings together daily store administration, organized product additions, pricing setup, and product-level logo or artwork positioning. The result is a storefront structure that is easier for shoppers and administrators to work with.",
    image: 'https://drive.google.com/thumbnail?id=1x_cdEIRqRHeaKLGu7L7-f6TepwS2dpcm&sz=w1200',
    
  },
  {
    id: 'store-extra-81',
    name: 'Cecil Township Fire Department',
    category: 'InkSoft · Fire Department',
    description: "As part of FJX Studio’s USA portfolio, Cecil Township Fire Department demonstrates how an InkSoft organization and corporate branded apparel store can present its apparel and merchandise in an organized way. Relevant store tasks include routine daily updates, adding products to the InkSoft catalog, mapping approved prices, and positioning logos or artwork on the right products. The emphasis is on keeping the storefront useful, consistent, and ready for customer orders.",
    image: 'https://drive.google.com/thumbnail?id=1m76agPy4VKIUwlEq999phMntsSrVQLnb&sz=w1200',
    
  },
  {
    id: 'store-extra-82',
    name: 'Charleroi Harvest Bounty',
    category: 'InkSoft · School Community Fundraiser',
    description: "This Charleroi Harvest Bounty store is featured in FJX Studio’s USA InkSoft portfolio as an example of school and education spirit wear eCommerce, with product details arranged to help shoppers find the right items. Typical management work spans daily store updates, product information and image uploads, pricing configuration, and matching each logo or design to its intended garment. The aim is a reliable shopping experience for the team and its supporters.",
    image: 'https://drive.google.com/thumbnail?id=1NZ5VbZjx2Ns5S5V91S3PPkbG--V5w6B0&sz=w1200',
    
  },
  {
    id: 'store-extra-83',
    name: 'Conestoga Football',
    category: 'InkSoft · School Football',
    description: "The USA-based Conestoga Football portfolio example centers on an InkSoft school and education spirit wear storefront and the catalog work that helps keep its merchandise easy to browse. Store operations may involve ongoing setup tasks, catalog expansion, price mapping for product options, and making sure supplied logos appear on the correct merchandise. Accurate listings and pricing help reduce confusion throughout the ordering process.",
    image: 'https://drive.google.com/thumbnail?id=1RAJPVoePZcNO6qZR0suLlWgk5M5FBXrH&sz=w1200',
    liveUrl: 'https://stores.inksoft.com/conestogaxctf',
  },
  {
    id: 'store-extra-84',
    name: 'Crescent City Blue',
    category: 'InkSoft · Team Apparel',
    description: "The Crescent City Blue storefront is one of FJX Studio’s USA InkSoft portfolio examples, built around the needs of club and organization merchandise and the people who shop for its merchandise. FJX Studio’s InkSoft service mix includes day-to-day store setup, catalog entry, product price mapping, and logo placement so apparel listings remain consistent. The emphasis is on keeping the storefront useful, consistent, and ready for customer orders.",
    image: 'https://drive.google.com/thumbnail?id=14lD81onEVdtJWLjASwrzPmje9a2vn6RR&sz=w1200',
    
  },
  {
    id: 'store-extra-85',
    name: 'Denver Black Ice Rugby',
    category: 'InkSoft · Women\'S Rugby',
    description: "This USA portfolio entry features Denver Black Ice Rugby, an InkSoft-powered team and sports apparel store where clear product presentation and a straightforward ordering experience are important. This type of InkSoft support brings together daily store administration, organized product additions, pricing setup, and product-level logo or artwork positioning. The aim is a reliable shopping experience for the team and its supporters.",
    image: 'https://drive.google.com/thumbnail?id=1dvKbUBzuCmBdnWxrn2YYSSkODPDt_bXQ&sz=w1200',
    
  },
  {
    id: 'store-extra-86',
    name: 'eCommerce Virtual Assistant',
    category: 'InkSoft · ECommerce Services',
    description: "For eCommerce Virtual Assistant, the project showcases FJX Studio’s InkSoft eCommerce support for club and organization merchandise, with attention to the way products are organized for a USA audience. Relevant store tasks include routine daily updates, adding products to the InkSoft catalog, mapping approved prices, and positioning logos or artwork on the right products. Accurate listings and pricing help reduce confusion throughout the ordering process.",
    image: 'https://drive.google.com/thumbnail?id=1BzWYCO1kCohPwjQDjVTj18-jJ9H7_A4N&sz=w1200',
    
  },
  {
    id: 'store-extra-87',
    name: 'Elliott West End Athletic Association',
    category: 'InkSoft · Youth Athletics',
    description: "The Elliott West End Athletic Association project adds a team and sports apparel example to FJX Studio’s USA InkSoft portfolio, highlighting practical store administration and a customer-friendly catalog. Typical management work spans daily store updates, product information and image uploads, pricing configuration, and matching each logo or design to its intended garment. Clear product details help shoppers understand their options before placing an order.",
    image: 'https://drive.google.com/thumbnail?id=1ThArbQ7XlFs_3rrwbLHTm496Z0dX41dm&sz=w1200',
    
  },
  {
    id: 'store-extra-88',
    name: 'Erick Bearcats',
    category: 'InkSoft · School Athletics',
    description: "Designed around the identity of Erick Bearcats, this InkSoft portfolio example reflects the day-to-day needs of a school and education spirit wear storefront serving customers in the USA. Store operations may involve ongoing setup tasks, catalog expansion, price mapping for product options, and making sure supplied logos appear on the correct merchandise. Consistent product presentation helps the organization keep its online merchandise offering easy to navigate.",
    image: 'https://drive.google.com/thumbnail?id=1Hnk9BnAPeIB-H_u0nIhuPQYFwn-Niu8F&sz=w1200',
    
  },
  {
    id: 'store-extra-89',
    name: 'Hickory Apple Festival',
    category: 'InkSoft · Community Festival',
    description: "As part of FJX Studio’s USA portfolio, Hickory Apple Festival demonstrates how an InkSoft community and fundraising merchandise store can present its apparel and merchandise in an organized way. The workflow may include daily storefront maintenance, structured product uploads, price and option mapping, plus careful placement of team or organization logos on merchandise. This approach supports a more organized merchandise experience for the group and its community.",
    image: 'https://drive.google.com/thumbnail?id=11QGyabA8KSYLLTmY3KDX-IqWLjmhNnFs&sz=w1200',
    
  },
  {
    id: 'store-extra-90',
    name: 'Highland Farm',
    category: 'InkSoft · Farm Merchandise',
    description: "This Highland Farm store is featured in FJX Studio’s USA InkSoft portfolio as an example of farm and equestrian merchandise eCommerce, with product details arranged to help shoppers find the right items. The catalog workflow can bring together regular store upkeep, product uploads, accurate price mapping, and clean logo placement across selected apparel items. A well-maintained catalog makes it easier for members and customers to browse the available range.",
    image: 'https://drive.google.com/thumbnail?id=1cJTqvg9WKP4GgFqmN7aghhrF5dC6tr2J&sz=w1200',
    
  },
  {
    id: 'store-extra-91',
    name: 'InkSoft Store Creation',
    category: 'InkSoft · InkSoft Store Setup',
    description: "The USA-based InkSoft Store Creation portfolio example centers on an InkSoft club and organization merchandise storefront and the catalog work that helps keep its merchandise easy to browse. The support scope can cover daily store setup and updates, product catalog uploads, price mapping, and accurate logo or artwork placement on apparel products. The result is a storefront structure that is easier for shoppers and administrators to work with.",
    image: 'https://drive.google.com/thumbnail?id=1rHYgzpo11srpT9Z4lI1ARuTDyL0Jl7qi&sz=w1200',
    
  },
  {
    id: 'store-extra-92',
    name: 'InkSoft Store Product Upload',
    category: 'InkSoft · InkSoft Product Uploads',
    description: "The InkSoft Store Product Upload storefront is one of FJX Studio’s USA InkSoft portfolio examples, built around the needs of club and organization merchandise and the people who shop for its merchandise. Typical management work spans daily store updates, product information and image uploads, pricing configuration, and matching each logo or design to its intended garment. This approach supports a more organized merchandise experience for the group and its community.",
    image: 'https://drive.google.com/thumbnail?id=1YzNP4j9SmhAeqChDeY69DSLP84pGu4U5&sz=w1200',
    
  },
  {
    id: 'store-extra-93',
    name: 'IUP Association for Student Development',
    category: 'InkSoft · Student Organization',
    description: "This USA portfolio entry features IUP Association for Student Development, an InkSoft-powered school and education spirit wear store where clear product presentation and a straightforward ordering experience are important. Store operations may involve ongoing setup tasks, catalog expansion, price mapping for product options, and making sure supplied logos appear on the correct merchandise. A well-maintained catalog makes it easier for members and customers to browse the available range.",
    image: 'https://drive.google.com/thumbnail?id=1kOlVweahbiX8VeSaqfPE_jbZYsyHS3dQ&sz=w1200',
    
  },
  {
    id: 'store-extra-94',
    name: 'JackPrint Signage and Promotional Products',
    category: 'InkSoft · Print And Promotional Products',
    description: "For JackPrint Signage and Promotional Products, the project showcases FJX Studio’s InkSoft eCommerce support for club and organization merchandise, with attention to the way products are organized for a USA audience. The workflow may include daily storefront maintenance, structured product uploads, price and option mapping, plus careful placement of team or organization logos on merchandise. The result is a storefront structure that is easier for shoppers and administrators to work with.",
    image: 'https://drive.google.com/thumbnail?id=1Mn7s74z7jzeOvy5zD3OYlWqiRIDxucHS&sz=w1200',
    
  },
  {
    id: 'store-extra-95',
    name: 'Marlins Baseball',
    category: 'InkSoft · Baseball',
    description: "The Marlins Baseball project adds a team and sports apparel example to FJX Studio’s USA InkSoft portfolio, highlighting practical store administration and a customer-friendly catalog. The catalog workflow can bring together regular store upkeep, product uploads, accurate price mapping, and clean logo placement across selected apparel items. The emphasis is on keeping the storefront useful, consistent, and ready for customer orders.",
    image: 'https://drive.google.com/thumbnail?id=1UAX4iKfzx4MClx-OumenhnTpjDeF8uFk&sz=w1200',
    
  },
  {
    id: 'store-extra-96',
    name: 'NOAASHIP',
    category: 'InkSoft · Organization Apparel',
    description: "Designed around the identity of NOAASHIP, this InkSoft portfolio example reflects the day-to-day needs of a club and organization merchandise storefront serving customers in the USA. The support scope can cover daily store setup and updates, product catalog uploads, price mapping, and accurate logo or artwork placement on apparel products. The aim is a reliable shopping experience for the team and its supporters.",
    image: 'https://drive.google.com/thumbnail?id=1DTLXI6G87paLHAZuW6yLLlon9nIWmLxl&sz=w1200',
    
  },
  {
    id: 'store-extra-97',
    name: 'North Buffalo Ninja Rugby',
    category: 'InkSoft · Rugby',
    description: "As part of FJX Studio’s USA portfolio, North Buffalo Ninja Rugby demonstrates how an InkSoft team and sports apparel store can present its apparel and merchandise in an organized way. FJX Studio’s InkSoft service mix includes day-to-day store setup, catalog entry, product price mapping, and logo placement so apparel listings remain consistent. Accurate listings and pricing help reduce confusion throughout the ordering process.",
    image: 'https://drive.google.com/thumbnail?id=1BJbY0bhuU_uxkHclC4eX0GhBiUVwfWrw&sz=w1200',
    
  },
  {
    id: 'store-extra-98',
    name: 'Orchard Park Youth Rugby Club',
    category: 'InkSoft · Youth Rugby',
    description: "This Orchard Park Youth Rugby Club store is featured in FJX Studio’s USA InkSoft portfolio as an example of team and sports apparel eCommerce, with product details arranged to help shoppers find the right items. This type of InkSoft support brings together daily store administration, organized product additions, pricing setup, and product-level logo or artwork positioning. Clear product details help shoppers understand their options before placing an order.",
    image: 'https://drive.google.com/thumbnail?id=1Mz1EFjx3knFh3B2zsaGcUnNyQSkG4f-_&sz=w1200',
    
  },
  {
    id: 'store-extra-99',
    name: 'Resurrection Lutheran Preschool',
    category: 'InkSoft · Preschool',
    description: "The USA-based Resurrection Lutheran Preschool portfolio example centers on an InkSoft school and education spirit wear storefront and the catalog work that helps keep its merchandise easy to browse. Relevant store tasks include routine daily updates, adding products to the InkSoft catalog, mapping approved prices, and positioning logos or artwork on the right products. Consistent product presentation helps the organization keep its online merchandise offering easy to navigate.",
    image: 'https://drive.google.com/thumbnail?id=1MIWxji1oMuJvyuJBHY2GbcuS1PaEg2_x&sz=w1200',
    
  },
  {
    id: 'store-extra-100',
    name: 'Ringer Gold Soccer',
    category: 'InkSoft · Soccer',
    description: "The Ringer Gold Soccer storefront is one of FJX Studio’s USA InkSoft portfolio examples, built around the needs of team and sports apparel and the people who shop for its merchandise. The catalog workflow can bring together regular store upkeep, product uploads, accurate price mapping, and clean logo placement across selected apparel items. Accurate listings and pricing help reduce confusion throughout the ordering process.",
    image: 'https://drive.google.com/thumbnail?id=1ByHIM8d5C3yGnpdcAAC1WfT56ZYyccyt&sz=w1200',
    
  },
  {
    id: 'store-extra-101',
    name: 'Rise Above Dance Academy',
    category: 'InkSoft · Dance Academy',
    description: "This USA portfolio entry features Rise Above Dance Academy, an InkSoft-powered dance, cheer, and performing arts apparel store where clear product presentation and a straightforward ordering experience are important. The support scope can cover daily store setup and updates, product catalog uploads, price mapping, and accurate logo or artwork placement on apparel products. Clear product details help shoppers understand their options before placing an order.",
    image: 'https://drive.google.com/thumbnail?id=1lN55I4fSiyPFWu3T3f3b_thdxddp1QNR&sz=w1200',
    
  },
  {
    id: 'store-extra-102',
    name: 'Rose Rugby',
    category: 'InkSoft · Rugby',
    description: "For Rose Rugby, the project showcases FJX Studio’s InkSoft eCommerce support for team and sports apparel, with attention to the way products are organized for a USA audience. FJX Studio’s InkSoft service mix includes day-to-day store setup, catalog entry, product price mapping, and logo placement so apparel listings remain consistent. Consistent product presentation helps the organization keep its online merchandise offering easy to navigate.",
    image: 'https://drive.google.com/thumbnail?id=1ugYRIawiccX80jioGAhBddnMdfP0WSw8&sz=w1200',
    
  },
  {
    id: 'store-extra-103',
    name: 'Rossview Elementary School',
    category: 'InkSoft · Elementary School',
    description: "The Rossview Elementary School project adds a school and education spirit wear example to FJX Studio’s USA InkSoft portfolio, highlighting practical store administration and a customer-friendly catalog. This type of InkSoft support brings together daily store administration, organized product additions, pricing setup, and product-level logo or artwork positioning. This approach supports a more organized merchandise experience for the group and its community.",
    image: 'https://drive.google.com/thumbnail?id=1n5Nj8IgeMvIWKYQpg-sj1wxVMHR3MgCj&sz=w1200',
    
  },
  {
    id: 'store-extra-104',
    name: 'San Diego Surfers Women\'s Rugby',
    category: 'InkSoft · Women\'S Rugby',
    description: "Designed around the identity of San Diego Surfers Women's Rugby, this InkSoft portfolio example reflects the day-to-day needs of a team and sports apparel storefront serving customers in the USA. Relevant store tasks include routine daily updates, adding products to the InkSoft catalog, mapping approved prices, and positioning logos or artwork on the right products. A well-maintained catalog makes it easier for members and customers to browse the available range.",
    image: 'https://drive.google.com/thumbnail?id=1wYCpCW0n_db5RFqHdytgAIUv5vO476qb&sz=w1200',
    liveUrl: 'https://stores.inksoft.com/SanDiegoSurfersWomensRugby/shop/home',
  },
  {
    id: 'store-extra-105',
    name: 'Souderton Area Community Aquatics',
    category: 'InkSoft · Aquatics',
    description: "As part of FJX Studio’s USA portfolio, Souderton Area Community Aquatics demonstrates how an InkSoft community and fundraising merchandise store can present its apparel and merchandise in an organized way. Typical management work spans daily store updates, product information and image uploads, pricing configuration, and matching each logo or design to its intended garment. The result is a storefront structure that is easier for shoppers and administrators to work with.",
    image: 'https://drive.google.com/thumbnail?id=1WlonxRQQiZHjHoSbyvPPz6lfHUg4f0nZ&sz=w1200',
    
  },
  {
    id: 'store-extra-106',
    name: 'South Hills Catholic Athletics',
    category: 'InkSoft · School Athletics',
    description: "This South Hills Catholic Athletics store is featured in FJX Studio’s USA InkSoft portfolio as an example of school and education spirit wear eCommerce, with product details arranged to help shoppers find the right items. Store operations may involve ongoing setup tasks, catalog expansion, price mapping for product options, and making sure supplied logos appear on the correct merchandise. The emphasis is on keeping the storefront useful, consistent, and ready for customer orders.",
    image: 'https://drive.google.com/thumbnail?id=1NjS1btjepmSa6WjWVcphdplALM47HK4F&sz=w1200',
    
  },
  {
    id: 'store-extra-107',
    name: 'St Sebastian Regional Catholic',
    category: 'InkSoft · Catholic School',
    description: "The USA-based St Sebastian Regional Catholic portfolio example centers on an InkSoft school and education spirit wear storefront and the catalog work that helps keep its merchandise easy to browse. The workflow may include daily storefront maintenance, structured product uploads, price and option mapping, plus careful placement of team or organization logos on merchandise. The aim is a reliable shopping experience for the team and its supporters.",
    image: 'https://drive.google.com/thumbnail?id=11Lm8R3kv0F9gclNhHUBMkoCyj5y9W_qn&sz=w1200',
    
  },
  {
    id: 'store-extra-108',
    name: 'Tippy Toes Dance',
    category: 'InkSoft · Dance Studio',
    description: "The Tippy Toes Dance storefront is one of FJX Studio’s USA InkSoft portfolio examples, built around the needs of dance, cheer, and performing arts apparel and the people who shop for its merchandise. This type of InkSoft support brings together daily store administration, organized product additions, pricing setup, and product-level logo or artwork positioning. The result is a storefront structure that is easier for shoppers and administrators to work with.",
    image: 'https://drive.google.com/thumbnail?id=1hlZOqfHKHOYBvNHz7cff0_uSZWYKBex-&sz=w1200',
    
  },
  {
    id: 'store-extra-109',
    name: 'Trinity Girls Youth Basketball',
    category: 'InkSoft · Youth Basketball',
    description: "This USA portfolio entry features Trinity Girls Youth Basketball, an InkSoft-powered team and sports apparel store where clear product presentation and a straightforward ordering experience are important. Relevant store tasks include routine daily updates, adding products to the InkSoft catalog, mapping approved prices, and positioning logos or artwork on the right products. The emphasis is on keeping the storefront useful, consistent, and ready for customer orders.",
    image: 'https://drive.google.com/thumbnail?id=1R97CmYM0N7Rpd8Iv7L83RX8uGCYplMeE&sz=w1200',
    
  },
  {
    id: 'store-extra-110',
    name: 'Union Elementary Dolphins',
    category: 'InkSoft · Elementary School',
    description: "For Union Elementary Dolphins, the project showcases FJX Studio’s InkSoft eCommerce support for school and education spirit wear, with attention to the way products are organized for a USA audience. Typical management work spans daily store updates, product information and image uploads, pricing configuration, and matching each logo or design to its intended garment. The aim is a reliable shopping experience for the team and its supporters.",
    image: 'https://drive.google.com/thumbnail?id=1B8dqerlbaT6NOOFut_kq4T6jpUp0KJin&sz=w1200',
    
  },
  {
    id: 'store-extra-111',
    name: 'Uniontown',
    category: 'InkSoft · Community Apparel',
    description: "The Uniontown project adds a community and fundraising merchandise example to FJX Studio’s USA InkSoft portfolio, highlighting practical store administration and a customer-friendly catalog. Store operations may involve ongoing setup tasks, catalog expansion, price mapping for product options, and making sure supplied logos appear on the correct merchandise. Accurate listings and pricing help reduce confusion throughout the ordering process.",
    image: 'https://drive.google.com/thumbnail?id=1b87IZTRRbUoqgnuBfCt294UtMui1lXG-&sz=w1200',
    
  },
  {
    id: 'store-extra-112',
    name: 'Washington Marching Band',
    category: 'InkSoft · Marching Band',
    description: "Designed around the identity of Washington Marching Band, this InkSoft portfolio example reflects the day-to-day needs of a band and music organization apparel storefront serving customers in the USA. The workflow may include daily storefront maintenance, structured product uploads, price and option mapping, plus careful placement of team or organization logos on merchandise. Clear product details help shoppers understand their options before placing an order.",
    image: 'https://drive.google.com/thumbnail?id=1u1NpBHvs0mLqGW41hT2HDz5WVP1YB-x0&sz=w1200',
    
  },
  {
    id: 'store-extra-113',
    name: 'Yough Band',
    category: 'InkSoft · School Marching Band',
    description: "As part of FJX Studio’s USA portfolio, Yough Band demonstrates how an InkSoft school and education spirit wear store can present its apparel and merchandise in an organized way. The catalog workflow can bring together regular store upkeep, product uploads, accurate price mapping, and clean logo placement across selected apparel items. Consistent product presentation helps the organization keep its online merchandise offering easy to navigate.",
    image: 'https://drive.google.com/thumbnail?id=1ifVqn8aU6VvvEjVhfkjTXvGQNvjE-WfV&sz=w1200',
    
  },
  {
    id: 'uploaded-portfolio-1',
    name: "147 EARS",
    category: "InkSoft · Organization Store",
    description: "This 147 EARS store is featured in FJX Studio’s USA InkSoft portfolio as an example of club and organization merchandise eCommerce, with product details arranged to help shoppers find the right items. The support scope can cover daily store setup and updates, product catalog uploads, price mapping, and accurate logo or artwork placement on apparel products. This approach supports a more organized merchandise experience for the group and its community.",
    image: '/images/portfolio/147EARS.webp',
  },
  {
    id: 'uploaded-portfolio-2',
    name: "Alex E Paris Contracting Co",
    category: "InkSoft · Organization Store",
    description: "The USA-based Alex E Paris Contracting Co portfolio example centers on an InkSoft organization and corporate branded apparel storefront and the catalog work that helps keep its merchandise easy to browse. FJX Studio’s InkSoft service mix includes day-to-day store setup, catalog entry, product price mapping, and logo placement so apparel listings remain consistent. A well-maintained catalog makes it easier for members and customers to browse the available range.",
    image: '/images/portfolio/AlexEParisContractingCo.webp',
  },
  {
    id: 'uploaded-portfolio-3',
    name: "Avella Boys Basketball",
    category: "InkSoft · Sports Team",
    description: "The Avella Boys Basketball storefront is one of FJX Studio’s USA InkSoft portfolio examples, built around the needs of team and sports apparel and the people who shop for its merchandise. Store operations may involve ongoing setup tasks, catalog expansion, price mapping for product options, and making sure supplied logos appear on the correct merchandise. Consistent product presentation helps the organization keep its online merchandise offering easy to navigate.",
    image: '/images/portfolio/AvellaBoysBasketball.webp',
  },
  {
    id: 'uploaded-portfolio-4',
    name: "Baldwin Boys Basketball",
    category: "InkSoft · Sports Team",
    description: "This USA portfolio entry features Baldwin Boys Basketball, an InkSoft-powered team and sports apparel store where clear product presentation and a straightforward ordering experience are important. The workflow may include daily storefront maintenance, structured product uploads, price and option mapping, plus careful placement of team or organization logos on merchandise. This approach supports a more organized merchandise experience for the group and its community.",
    image: '/images/portfolio/BaldwinBoysBasketball.webp',
  },
  {
    id: 'uploaded-portfolio-5',
    name: "Belle Vernon Bowling",
    category: "InkSoft · Sports Team",
    description: "For Belle Vernon Bowling, the project showcases FJX Studio’s InkSoft eCommerce support for team and sports apparel, with attention to the way products are organized for a USA audience. The catalog workflow can bring together regular store upkeep, product uploads, accurate price mapping, and clean logo placement across selected apparel items. A well-maintained catalog makes it easier for members and customers to browse the available range.",
    image: '/images/portfolio/BelleVernonBowling.webp',
  },
  {
    id: 'uploaded-portfolio-6',
    name: "Bentworth Girls Basketball",
    category: "InkSoft · Sports Team",
    description: "The Bentworth Girls Basketball project adds a team and sports apparel example to FJX Studio’s USA InkSoft portfolio, highlighting practical store administration and a customer-friendly catalog. The support scope can cover daily store setup and updates, product catalog uploads, price mapping, and accurate logo or artwork placement on apparel products. The result is a storefront structure that is easier for shoppers and administrators to work with.",
    image: '/images/portfolio/BentworthGirlsBasketball.webp',
  },
  {
    id: 'uploaded-portfolio-7',
    name: "CORE Natural Resources",
    category: "InkSoft · Organization & Corporate",
    description: "Designed around the identity of CORE Natural Resources, this InkSoft portfolio example reflects the day-to-day needs of a organization and corporate branded apparel storefront serving customers in the USA. FJX Studio’s InkSoft service mix includes day-to-day store setup, catalog entry, product price mapping, and logo placement so apparel listings remain consistent. The emphasis is on keeping the storefront useful, consistent, and ready for customer orders.",
    image: '/images/portfolio/CORENaturalResources.webp',
  },
  {
    id: 'uploaded-portfolio-8',
    name: "Charleroi Boys Basketball",
    category: "InkSoft · Sports Team",
    description: "As part of FJX Studio’s USA portfolio, Charleroi Boys Basketball demonstrates how an InkSoft team and sports apparel store can present its apparel and merchandise in an organized way. This type of InkSoft support brings together daily store administration, organized product additions, pricing setup, and product-level logo or artwork positioning. The aim is a reliable shopping experience for the team and its supporters.",
    image: '/images/portfolio/CharleroiBoysBasketball.webp',
  },
  {
    id: 'uploaded-portfolio-9',
    name: "Columbia Rhinos RFC",
    category: "InkSoft · Organization Store",
    description: "This Columbia Rhinos RFC store is featured in FJX Studio’s USA InkSoft portfolio as an example of club and organization merchandise eCommerce, with product details arranged to help shoppers find the right items. Relevant store tasks include routine daily updates, adding products to the InkSoft catalog, mapping approved prices, and positioning logos or artwork on the right products. Accurate listings and pricing help reduce confusion throughout the ordering process.",
    image: '/images/portfolio/ColumbiaRhinosRFC.webp',
  },
  {
    id: 'uploaded-portfolio-10',
    name: "Communities In Schools WV",
    category: "InkSoft · School & Education",
    description: "The USA-based Communities In Schools WV portfolio example centers on an InkSoft school and education spirit wear storefront and the catalog work that helps keep its merchandise easy to browse. Typical management work spans daily store updates, product information and image uploads, pricing configuration, and matching each logo or design to its intended garment. Clear product details help shoppers understand their options before placing an order.",
    image: '/images/portfolio/CommunitiesInSchoolsWV.webp',
  },
  {
    id: 'uploaded-portfolio-11',
    name: "Community Aid",
    category: "InkSoft · Organization Store",
    description: "The Community Aid storefront is one of FJX Studio’s USA InkSoft portfolio examples, built around the needs of community and fundraising merchandise and the people who shop for its merchandise. The support scope can cover daily store setup and updates, product catalog uploads, price mapping, and accurate logo or artwork placement on apparel products. The aim is a reliable shopping experience for the team and its supporters.",
    image: '/images/portfolio/CommunityAid.webp',
  },
  {
    id: 'uploaded-portfolio-12',
    name: "Doylestown Rugby Academy",
    category: "InkSoft · Sports Team",
    description: "This USA portfolio entry features Doylestown Rugby Academy, an InkSoft-powered school and education spirit wear store where clear product presentation and a straightforward ordering experience are important. FJX Studio’s InkSoft service mix includes day-to-day store setup, catalog entry, product price mapping, and logo placement so apparel listings remain consistent. Accurate listings and pricing help reduce confusion throughout the ordering process.",
    image: '/images/portfolio/DoylestownRugbyAcademy.webp',
  },
  {
    id: 'uploaded-portfolio-13',
    name: "Freedom Track Field",
    category: "InkSoft · Sports Team",
    description: "For Freedom Track Field, the project showcases FJX Studio’s InkSoft eCommerce support for team and sports apparel, with attention to the way products are organized for a USA audience. This type of InkSoft support brings together daily store administration, organized product additions, pricing setup, and product-level logo or artwork positioning. Clear product details help shoppers understand their options before placing an order.",
    image: '/images/portfolio/FreedomTrackField.webp',
  },
  {
    id: 'uploaded-portfolio-14',
    name: "Gainesville Hogs Rugby Club",
    category: "InkSoft · Sports Team",
    description: "The Gainesville Hogs Rugby Club project adds a team and sports apparel example to FJX Studio’s USA InkSoft portfolio, highlighting practical store administration and a customer-friendly catalog. Relevant store tasks include routine daily updates, adding products to the InkSoft catalog, mapping approved prices, and positioning logos or artwork on the right products. Consistent product presentation helps the organization keep its online merchandise offering easy to navigate.",
    image: '/images/portfolio/GainesvilleHogsRugbyClub.webp',
  },
  {
    id: 'uploaded-portfolio-15',
    name: "Geibel Catholic Varsity Cheer",
    category: "InkSoft · Sports Team",
    description: "Designed around the identity of Geibel Catholic Varsity Cheer, this InkSoft portfolio example reflects the day-to-day needs of a dance, cheer, and performing arts apparel storefront serving customers in the USA. Typical management work spans daily store updates, product information and image uploads, pricing configuration, and matching each logo or design to its intended garment. This approach supports a more organized merchandise experience for the group and its community.",
    image: '/images/portfolio/GeibelCatholicVarsityCheer.webp',
  },
  {
    id: 'uploaded-portfolio-16',
    name: "Hampstead Dance Academy",
    category: "InkSoft · Dance & Performing Arts",
    description: "As part of FJX Studio’s USA portfolio, Hampstead Dance Academy demonstrates how an InkSoft dance, cheer, and performing arts apparel store can present its apparel and merchandise in an organized way. Store operations may involve ongoing setup tasks, catalog expansion, price mapping for product options, and making sure supplied logos appear on the correct merchandise. A well-maintained catalog makes it easier for members and customers to browse the available range.",
    image: '/images/portfolio/HampsteadDanceAcademy.webp',
  },
  {
    id: 'uploaded-portfolio-17',
    name: "Lou Henry Elementary",
    category: "InkSoft · School & Education",
    description: "This Lou Henry Elementary store is featured in FJX Studio’s USA InkSoft portfolio as an example of school and education spirit wear eCommerce, with product details arranged to help shoppers find the right items. The workflow may include daily storefront maintenance, structured product uploads, price and option mapping, plus careful placement of team or organization logos on merchandise. The result is a storefront structure that is easier for shoppers and administrators to work with.",
    image: '/images/portfolio/LouHenryElementary.webp',
  },
  {
    id: 'uploaded-portfolio-18',
    name: "Mapletown Basketball",
    category: "InkSoft · Sports Team",
    description: "The USA-based Mapletown Basketball portfolio example centers on an InkSoft team and sports apparel storefront and the catalog work that helps keep its merchandise easy to browse. The catalog workflow can bring together regular store upkeep, product uploads, accurate price mapping, and clean logo placement across selected apparel items. The emphasis is on keeping the storefront useful, consistent, and ready for customer orders.",
    image: '/images/portfolio/MapletownBasketball.webp',
  },
  {
    id: 'uploaded-portfolio-19',
    name: "Mc Keesport Area High School",
    category: "InkSoft · School & Education",
    description: "The Mc Keesport Area High School storefront is one of FJX Studio’s USA InkSoft portfolio examples, built around the needs of school and education spirit wear and the people who shop for its merchandise. Relevant store tasks include routine daily updates, adding products to the InkSoft catalog, mapping approved prices, and positioning logos or artwork on the right products. A well-maintained catalog makes it easier for members and customers to browse the available range.",
    image: '/images/portfolio/McKeesportAreaHighSchool.webp',
  },
  {
    id: 'uploaded-portfolio-20',
    name: "Mon Valley Smoke Baseball",
    category: "InkSoft · Sports Team",
    description: "This USA portfolio entry features Mon Valley Smoke Baseball, an InkSoft-powered team and sports apparel store where clear product presentation and a straightforward ordering experience are important. Typical management work spans daily store updates, product information and image uploads, pricing configuration, and matching each logo or design to its intended garment. The result is a storefront structure that is easier for shoppers and administrators to work with.",
    image: '/images/portfolio/MonValleySmokeBaseball.webp',
  },
  {
    id: 'uploaded-portfolio-21',
    name: "Montour Soccer",
    category: "InkSoft · Sports Team",
    description: "For Montour Soccer, the project showcases FJX Studio’s InkSoft eCommerce support for team and sports apparel, with attention to the way products are organized for a USA audience. Store operations may involve ongoing setup tasks, catalog expansion, price mapping for product options, and making sure supplied logos appear on the correct merchandise. The emphasis is on keeping the storefront useful, consistent, and ready for customer orders.",
    image: '/images/portfolio/MontourSoccer.webp',
  },
  {
    id: 'uploaded-portfolio-22',
    name: "Morgantown HS Marching Band",
    category: "InkSoft · Organization Store",
    description: "The Morgantown HS Marching Band project adds a band and music organization apparel example to FJX Studio’s USA InkSoft portfolio, highlighting practical store administration and a customer-friendly catalog. The workflow may include daily storefront maintenance, structured product uploads, price and option mapping, plus careful placement of team or organization logos on merchandise. The aim is a reliable shopping experience for the team and its supporters.",
    image: '/images/portfolio/MorgantownHSMarchingBand.webp',
  },
  {
    id: 'uploaded-portfolio-23',
    name: "Mudsock Youth Rugby",
    category: "InkSoft · Sports Team",
    description: "Designed around the identity of Mudsock Youth Rugby, this InkSoft portfolio example reflects the day-to-day needs of a team and sports apparel storefront serving customers in the USA. The catalog workflow can bring together regular store upkeep, product uploads, accurate price mapping, and clean logo placement across selected apparel items. Accurate listings and pricing help reduce confusion throughout the ordering process.",
    image: '/images/portfolio/MudsockYouthRugby.webp',
  },
  {
    id: 'uploaded-portfolio-24',
    name: "NOAA Milford Lab",
    category: "InkSoft · Organization & Corporate",
    description: "As part of FJX Studio’s USA portfolio, NOAA Milford Lab demonstrates how an InkSoft organization and corporate branded apparel store can present its apparel and merchandise in an organized way. The support scope can cover daily store setup and updates, product catalog uploads, price mapping, and accurate logo or artwork placement on apparel products. Clear product details help shoppers understand their options before placing an order.",
    image: '/images/portfolio/NOAAMilfordLab.webp',
  },
  {
    id: 'uploaded-portfolio-25',
    name: "NOAA Ship Oscar Elton Sette",
    category: "InkSoft · Organization & Corporate",
    description: "This NOAA Ship Oscar Elton Sette store is featured in FJX Studio’s USA InkSoft portfolio as an example of organization and corporate branded apparel eCommerce, with product details arranged to help shoppers find the right items. FJX Studio’s InkSoft service mix includes day-to-day store setup, catalog entry, product price mapping, and logo placement so apparel listings remain consistent. Consistent product presentation helps the organization keep its online merchandise offering easy to navigate.",
    image: '/images/portfolio/NOAAShipOscarEltonSette.webp',
  },
  {
    id: 'uploaded-portfolio-26',
    name: "North Pitt United Rugby Club",
    category: "InkSoft · Sports Team",
    description: "The USA-based North Pitt United Rugby Club portfolio example centers on an InkSoft team and sports apparel storefront and the catalog work that helps keep its merchandise easy to browse. This type of InkSoft support brings together daily store administration, organized product additions, pricing setup, and product-level logo or artwork positioning. This approach supports a more organized merchandise experience for the group and its community.",
    image: '/images/portfolio/NorthPittUnitedRugbyClub.webp',
  },
  {
    id: 'uploaded-portfolio-27',
    name: "Ohio Cyber Academy",
    category: "InkSoft · School & Education",
    description: "The Ohio Cyber Academy storefront is one of FJX Studio’s USA InkSoft portfolio examples, built around the needs of school and education spirit wear and the people who shop for its merchandise. The workflow may include daily storefront maintenance, structured product uploads, price and option mapping, plus careful placement of team or organization logos on merchandise. Clear product details help shoppers understand their options before placing an order.",
    image: '/images/portfolio/OhioCyberAcademy.webp',
  },
  {
    id: 'uploaded-portfolio-28',
    name: "Outlaws Softball",
    category: "InkSoft · Sports Team",
    description: "This USA portfolio entry features Outlaws Softball, an InkSoft-powered team and sports apparel store where clear product presentation and a straightforward ordering experience are important. The catalog workflow can bring together regular store upkeep, product uploads, accurate price mapping, and clean logo placement across selected apparel items. Consistent product presentation helps the organization keep its online merchandise offering easy to navigate.",
    image: '/images/portfolio/OutlawsSoftball.webp',
  },
  {
    id: 'uploaded-portfolio-29',
    name: "PA Lions Baseball",
    category: "InkSoft · Sports Team",
    description: "For PA Lions Baseball, the project showcases FJX Studio’s InkSoft eCommerce support for team and sports apparel, with attention to the way products are organized for a USA audience. The support scope can cover daily store setup and updates, product catalog uploads, price mapping, and accurate logo or artwork placement on apparel products. This approach supports a more organized merchandise experience for the group and its community.",
    image: '/images/portfolio/PALionsBaseball.webp',
  },
  {
    id: 'uploaded-portfolio-30',
    name: "Patti Eisenhauer Dance Center",
    category: "InkSoft · Dance & Performing Arts",
    description: "The Patti Eisenhauer Dance Center project adds a dance, cheer, and performing arts apparel example to FJX Studio’s USA InkSoft portfolio, highlighting practical store administration and a customer-friendly catalog. FJX Studio’s InkSoft service mix includes day-to-day store setup, catalog entry, product price mapping, and logo placement so apparel listings remain consistent. A well-maintained catalog makes it easier for members and customers to browse the available range.",
    image: '/images/portfolio/PattiEisenhauerDanceCente.webp',
  },
  {
    id: 'uploaded-portfolio-31',
    name: "PennWest California Medieval",
    category: "InkSoft · Organization Store",
    description: "Designed around the identity of PennWest California Medieval, this InkSoft portfolio example reflects the day-to-day needs of a club and organization merchandise storefront serving customers in the USA. This type of InkSoft support brings together daily store administration, organized product additions, pricing setup, and product-level logo or artwork positioning. The result is a storefront structure that is easier for shoppers and administrators to work with.",
    image: '/images/portfolio/PennWestCalMedieva.webp',
  },
  {
    id: 'uploaded-portfolio-32',
    name: "PennWest California Medieval Store",
    category: "InkSoft · Organization Store",
    description: "As part of FJX Studio’s USA portfolio, PennWest California Medieval Store demonstrates how an InkSoft club and organization merchandise store can present its apparel and merchandise in an organized way. Relevant store tasks include routine daily updates, adding products to the InkSoft catalog, mapping approved prices, and positioning logos or artwork on the right products. The emphasis is on keeping the storefront useful, consistent, and ready for customer orders.",
    image: '/images/portfolio/PennWestCalMedieval.webp',
  },
  {
    id: 'uploaded-portfolio-33',
    name: "Performance Precast",
    category: "InkSoft · Organization & Corporate",
    description: "This Performance Precast store is featured in FJX Studio’s USA InkSoft portfolio as an example of organization and corporate branded apparel eCommerce, with product details arranged to help shoppers find the right items. Typical management work spans daily store updates, product information and image uploads, pricing configuration, and matching each logo or design to its intended garment. The aim is a reliable shopping experience for the team and its supporters.",
    image: '/images/portfolio/PerformancePrecast.webp',
  },
  {
    id: 'uploaded-portfolio-34',
    name: "Phoenix Specialty",
    category: "InkSoft · Organization Store",
    description: "The USA-based Phoenix Specialty portfolio example centers on an InkSoft club and organization merchandise storefront and the catalog work that helps keep its merchandise easy to browse. Store operations may involve ongoing setup tasks, catalog expansion, price mapping for product options, and making sure supplied logos appear on the correct merchandise. Accurate listings and pricing help reduce confusion throughout the ordering process.",
    image: '/images/portfolio/PhoenixSpecialty.webp',
  },
  {
    id: 'uploaded-portfolio-35',
    name: "Pickerington Central LAX",
    category: "InkSoft · Sports Team",
    description: "The Pickerington Central LAX storefront is one of FJX Studio’s USA InkSoft portfolio examples, built around the needs of team and sports apparel and the people who shop for its merchandise. FJX Studio’s InkSoft service mix includes day-to-day store setup, catalog entry, product price mapping, and logo placement so apparel listings remain consistent. The emphasis is on keeping the storefront useful, consistent, and ready for customer orders.",
    image: '/images/portfolio/PickeringtonCentralLAX.webp',
  },
  {
    id: 'uploaded-portfolio-36',
    name: "Resurrection Lutheran Preschool",
    category: "InkSoft · School & Education",
    description: "This USA portfolio entry features Resurrection Lutheran Preschool, an InkSoft-powered school and education spirit wear store where clear product presentation and a straightforward ordering experience are important. This type of InkSoft support brings together daily store administration, organized product additions, pricing setup, and product-level logo or artwork positioning. The aim is a reliable shopping experience for the team and its supporters.",
    image: '/images/portfolio/ResurrectionLutheranPreschool.webp',
  },
  {
    id: 'uploaded-portfolio-37',
    name: "SF Girls Basketball",
    category: "InkSoft · Sports Team",
    description: "For SF Girls Basketball, the project showcases FJX Studio’s InkSoft eCommerce support for team and sports apparel, with attention to the way products are organized for a USA audience. Relevant store tasks include routine daily updates, adding products to the InkSoft catalog, mapping approved prices, and positioning logos or artwork on the right products. Accurate listings and pricing help reduce confusion throughout the ordering process.",
    image: '/images/portfolio/SFGirlsBasketball.webp',
  },
  {
    id: 'uploaded-portfolio-38',
    name: "South Hills Dance Academy",
    category: "InkSoft · Dance & Performing Arts",
    description: "The South Hills Dance Academy project adds a dance, cheer, and performing arts apparel example to FJX Studio’s USA InkSoft portfolio, highlighting practical store administration and a customer-friendly catalog. Typical management work spans daily store updates, product information and image uploads, pricing configuration, and matching each logo or design to its intended garment. Clear product details help shoppers understand their options before placing an order.",
    image: '/images/portfolio/SouthHillsDanceAcademy.webp',
  },
  {
    id: 'uploaded-portfolio-39',
    name: "Stephen C Foster Elementary School",
    category: "InkSoft · School & Education",
    description: "Designed around the identity of Stephen C Foster Elementary School, this InkSoft portfolio example reflects the day-to-day needs of a school and education spirit wear storefront serving customers in the USA. Store operations may involve ongoing setup tasks, catalog expansion, price mapping for product options, and making sure supplied logos appear on the correct merchandise. Consistent product presentation helps the organization keep its online merchandise offering easy to navigate.",
    image: '/images/portfolio/StephenCFosterElementarySchool.webp',
  },
  {
    id: 'uploaded-portfolio-40',
    name: "Tempests Rugby Champs",
    category: "InkSoft · Sports Team",
    description: "As part of FJX Studio’s USA portfolio, Tempests Rugby Champs demonstrates how an InkSoft team and sports apparel store can present its apparel and merchandise in an organized way. The workflow may include daily storefront maintenance, structured product uploads, price and option mapping, plus careful placement of team or organization logos on merchandise. This approach supports a more organized merchandise experience for the group and its community.",
    image: '/images/portfolio/TempestsRugbyChamps.webp',
  },
  {
    id: 'uploaded-portfolio-41',
    name: "The Next Step Dance Studio",
    category: "InkSoft · Dance & Performing Arts",
    description: "This The Next Step Dance Studio store is featured in FJX Studio’s USA InkSoft portfolio as an example of dance, cheer, and performing arts apparel eCommerce, with product details arranged to help shoppers find the right items. The catalog workflow can bring together regular store upkeep, product uploads, accurate price mapping, and clean logo placement across selected apparel items. A well-maintained catalog makes it easier for members and customers to browse the available range.",
    image: '/images/portfolio/TheNextStepDanceStudio.webp',
  },
  {
    id: 'uploaded-portfolio-42',
    name: "Three Ring Eventing",
    category: "InkSoft · Equestrian",
    description: "The USA-based Three Ring Eventing portfolio example centers on an InkSoft farm and equestrian merchandise storefront and the catalog work that helps keep its merchandise easy to browse. The support scope can cover daily store setup and updates, product catalog uploads, price mapping, and accurate logo or artwork placement on apparel products. The result is a storefront structure that is easier for shoppers and administrators to work with.",
    image: '/images/portfolio/ThreeRingEventing.webp',
  },
  {
    id: 'uploaded-portfolio-43',
    name: "Trinity Lutheran School Marysville",
    category: "InkSoft · School & Education",
    description: "The Trinity Lutheran School Marysville storefront is one of FJX Studio’s USA InkSoft portfolio examples, built around the needs of school and education spirit wear and the people who shop for its merchandise. Typical management work spans daily store updates, product information and image uploads, pricing configuration, and matching each logo or design to its intended garment. This approach supports a more organized merchandise experience for the group and its community.",
    image: '/images/portfolio/TrinityLutheranSchoolMarysville.webp',
  },
  {
    id: 'uploaded-portfolio-44',
    name: "Trinity Swimming",
    category: "InkSoft · Sports Team",
    description: "This USA portfolio entry features Trinity Swimming, an InkSoft-powered team and sports apparel store where clear product presentation and a straightforward ordering experience are important. Store operations may involve ongoing setup tasks, catalog expansion, price mapping for product options, and making sure supplied logos appear on the correct merchandise. A well-maintained catalog makes it easier for members and customers to browse the available range.",
    image: '/images/portfolio/TrinitySwimming.webp',
  },
  {
    id: 'uploaded-portfolio-45',
    name: "Uniontown YMCA Swim Team",
    category: "InkSoft · Sports Team",
    description: "For Uniontown YMCA Swim Team, the project showcases FJX Studio’s InkSoft eCommerce support for team and sports apparel, with attention to the way products are organized for a USA audience. The workflow may include daily storefront maintenance, structured product uploads, price and option mapping, plus careful placement of team or organization logos on merchandise. The result is a storefront structure that is easier for shoppers and administrators to work with.",
    image: '/images/portfolio/UniontownYMCASwimTeam.webp',
  },
  {
    id: 'uploaded-portfolio-46',
    name: "Upper St Clair Basketball",
    category: "InkSoft · Sports Team",
    description: "The Upper St Clair Basketball project adds a team and sports apparel example to FJX Studio’s USA InkSoft portfolio, highlighting practical store administration and a customer-friendly catalog. The catalog workflow can bring together regular store upkeep, product uploads, accurate price mapping, and clean logo placement across selected apparel items. The emphasis is on keeping the storefront useful, consistent, and ready for customer orders.",
    image: '/images/portfolio/UpperStClairBasketball.webp',
  },
  {
    id: 'uploaded-portfolio-47',
    name: "Viper Owners Association",
    category: "InkSoft · Organization Store",
    description: "Designed around the identity of Viper Owners Association, this InkSoft portfolio example reflects the day-to-day needs of a club and organization merchandise storefront serving customers in the USA. The support scope can cover daily store setup and updates, product catalog uploads, price mapping, and accurate logo or artwork placement on apparel products. The aim is a reliable shopping experience for the team and its supporters.",
    image: '/images/portfolio/ViperOwnersAssoc.webp',
  },
  {
    id: 'uploaded-portfolio-48',
    name: "Warner Middle School Wrestling",
    category: "InkSoft · Sports Team",
    description: "As part of FJX Studio’s USA portfolio, Warner Middle School Wrestling demonstrates how an InkSoft school and education spirit wear store can present its apparel and merchandise in an organized way. FJX Studio’s InkSoft service mix includes day-to-day store setup, catalog entry, product price mapping, and logo placement so apparel listings remain consistent. Accurate listings and pricing help reduce confusion throughout the ordering process.",
    image: '/images/portfolio/WarnerMiddleSchoolWrestling.webp',
  },
  {
    id: 'uploaded-portfolio-49',
    name: "Wellington Wizards Rugby Club",
    category: "InkSoft · Sports Team",
    description: "This Wellington Wizards Rugby Club store is featured in FJX Studio’s USA InkSoft portfolio as an example of team and sports apparel eCommerce, with product details arranged to help shoppers find the right items. This type of InkSoft support brings together daily store administration, organized product additions, pricing setup, and product-level logo or artwork positioning. Clear product details help shoppers understand their options before placing an order.",
    image: '/images/portfolio/WellingtonWizardsRugbyClub.webp',
  },
  {
    id: 'uploaded-portfolio-50',
    name: "West Greene Baseball",
    category: "InkSoft · Sports Team",
    description: "The USA-based West Greene Baseball portfolio example centers on an InkSoft team and sports apparel storefront and the catalog work that helps keep its merchandise easy to browse. Relevant store tasks include routine daily updates, adding products to the InkSoft catalog, mapping approved prices, and positioning logos or artwork on the right products. Consistent product presentation helps the organization keep its online merchandise offering easy to navigate.",
    image: '/images/portfolio/WestGreeneBaseball.webp',
  },
  {
    id: 'uploaded-portfolio-51',
    name: "Bethel Park Swim and Dive",
    category: "InkSoft · Sports Team",
    description: "The Bethel Park Swim and Dive storefront is one of FJX Studio’s USA InkSoft portfolio examples, built around the needs of team and sports apparel and the people who shop for its merchandise. The catalog workflow can bring together regular store upkeep, product uploads, accurate price mapping, and clean logo placement across selected apparel items. Accurate listings and pricing help reduce confusion throughout the ordering process.",
    image: '/images/portfolio/bethelparkswimanddive.webp',
  },
  {
    id: 'uploaded-portfolio-52',
    name: "blackdiamond",
    category: "InkSoft · Organization Store",
    description: "This USA portfolio entry features blackdiamond, an InkSoft-powered club and organization merchandise store where clear product presentation and a straightforward ordering experience are important. The support scope can cover daily store setup and updates, product catalog uploads, price mapping, and accurate logo or artwork placement on apparel products. Clear product details help shoppers understand their options before placing an order.",
    image: '/images/portfolio/blackdiamond.webp',
  },
  {
    id: 'uploaded-portfolio-53',
    name: "B.O.S. Performance Stables",
    category: "InkSoft · Equestrian",
    description: "For B.O.S. Performance Stables, the project showcases FJX Studio’s InkSoft eCommerce support for farm and equestrian merchandise, with attention to the way products are organized for a USA audience. FJX Studio’s InkSoft service mix includes day-to-day store setup, catalog entry, product price mapping, and logo placement so apparel listings remain consistent. Consistent product presentation helps the organization keep its online merchandise offering easy to navigate.",
    image: '/images/portfolio/bosprestables.webp',
  },
  {
    id: 'uploaded-portfolio-54',
    name: "Calvary Chapel Brownsville",
    category: "InkSoft · Community Organization",
    description: "The Calvary Chapel Brownsville project adds a community and fundraising merchandise example to FJX Studio’s USA InkSoft portfolio, highlighting practical store administration and a customer-friendly catalog. This type of InkSoft support brings together daily store administration, organized product additions, pricing setup, and product-level logo or artwork positioning. This approach supports a more organized merchandise experience for the group and its community.",
    image: '/images/portfolio/calvarychapelbrownsville.webp',
  },
  {
    id: 'uploaded-portfolio-55',
    name: "connorsgroup",
    category: "InkSoft · Organization Store",
    description: "Designed around the identity of connorsgroup, this InkSoft portfolio example reflects the day-to-day needs of a club and organization merchandise storefront serving customers in the USA. Relevant store tasks include routine daily updates, adding products to the InkSoft catalog, mapping approved prices, and positioning logos or artwork on the right products. A well-maintained catalog makes it easier for members and customers to browse the available range.",
    image: '/images/portfolio/connorsgroup.webp',
  },
  {
    id: 'uploaded-portfolio-56',
    name: "corestore",
    category: "InkSoft · Organization Store",
    description: "As part of FJX Studio’s USA portfolio, corestore demonstrates how an InkSoft club and organization merchandise store can present its apparel and merchandise in an organized way. Typical management work spans daily store updates, product information and image uploads, pricing configuration, and matching each logo or design to its intended garment. The result is a storefront structure that is easier for shoppers and administrators to work with.",
    image: '/images/portfolio/corestore.webp',
  },
  {
    id: 'uploaded-portfolio-57',
    name: "crewscontrol",
    category: "InkSoft · Organization Store",
    description: "This crewscontrol store is featured in FJX Studio’s USA InkSoft portfolio as an example of club and organization merchandise eCommerce, with product details arranged to help shoppers find the right items. Store operations may involve ongoing setup tasks, catalog expansion, price mapping for product options, and making sure supplied logos appear on the correct merchandise. The emphasis is on keeping the storefront useful, consistent, and ready for customer orders.",
    image: '/images/portfolio/crewscontrol.webp',
  },
  {
    id: 'uploaded-portfolio-58',
    name: "dancemasterspa",
    category: "InkSoft · Dance & Performing Arts",
    description: "The USA-based dancemasterspa portfolio example centers on an InkSoft dance, cheer, and performing arts apparel storefront and the catalog work that helps keep its merchandise easy to browse. The workflow may include daily storefront maintenance, structured product uploads, price and option mapping, plus careful placement of team or organization logos on merchandise. The aim is a reliable shopping experience for the team and its supporters.",
    image: '/images/portfolio/dancemasterspa.webp',
  },
  {
    id: 'uploaded-portfolio-59',
    name: "FC Girls Basketball",
    category: "InkSoft · Sports Team",
    description: "The FC Girls Basketball storefront is one of FJX Studio’s USA InkSoft portfolio examples, built around the needs of team and sports apparel and the people who shop for its merchandise. This type of InkSoft support brings together daily store administration, organized product additions, pricing setup, and product-level logo or artwork positioning. The result is a storefront structure that is easier for shoppers and administrators to work with.",
    image: '/images/portfolio/fcgirlsbasketball.webp',
  },
  {
    id: 'uploaded-portfolio-60',
    name: "fortcherryfootball",
    category: "InkSoft · Sports Team",
    description: "This USA portfolio entry features fortcherryfootball, an InkSoft-powered team and sports apparel store where clear product presentation and a straightforward ordering experience are important. Relevant store tasks include routine daily updates, adding products to the InkSoft catalog, mapping approved prices, and positioning logos or artwork on the right products. The emphasis is on keeping the storefront useful, consistent, and ready for customer orders.",
    image: '/images/portfolio/fortcherryfootball.webp',
  },
  {
    id: 'uploaded-portfolio-61',
    name: "ironsenergy",
    category: "InkSoft · Organization & Corporate",
    description: "For ironsenergy, the project showcases FJX Studio’s InkSoft eCommerce support for organization and corporate branded apparel, with attention to the way products are organized for a USA audience. Typical management work spans daily store updates, product information and image uploads, pricing configuration, and matching each logo or design to its intended garment. The aim is a reliable shopping experience for the team and its supporters.",
    image: '/images/portfolio/ironsenergy.webp',
  },
  {
    id: 'uploaded-portfolio-62',
    name: "jennmar",
    category: "InkSoft · Organization Store",
    description: "The jennmar project adds a club and organization merchandise example to FJX Studio’s USA InkSoft portfolio, highlighting practical store administration and a customer-friendly catalog. Store operations may involve ongoing setup tasks, catalog expansion, price mapping for product options, and making sure supplied logos appear on the correct merchandise. Accurate listings and pricing help reduce confusion throughout the ordering process.",
    image: '/images/portfolio/jennmar.webp',
  },
  {
    id: 'uploaded-portfolio-63',
    name: "jetpacdance",
    category: "InkSoft · Dance & Performing Arts",
    description: "Designed around the identity of jetpacdance, this InkSoft portfolio example reflects the day-to-day needs of a dance, cheer, and performing arts apparel storefront serving customers in the USA. The workflow may include daily storefront maintenance, structured product uploads, price and option mapping, plus careful placement of team or organization logos on merchandise. Clear product details help shoppers understand their options before placing an order.",
    image: '/images/portfolio/jetpacdance.webp',
  },
  {
    id: 'uploaded-portfolio-64',
    name: "komatsu",
    category: "InkSoft · Organization & Corporate",
    description: "As part of FJX Studio’s USA portfolio, komatsu demonstrates how an InkSoft organization and corporate branded apparel store can present its apparel and merchandise in an organized way. The catalog workflow can bring together regular store upkeep, product uploads, accurate price mapping, and clean logo placement across selected apparel items. Consistent product presentation helps the organization keep its online merchandise offering easy to navigate.",
    image: '/images/portfolio/komatsu.webp',
  },
  {
    id: 'uploaded-portfolio-65',
    name: "MCG Boys Basketball",
    category: "InkSoft · Sports Team",
    description: "This MCG Boys Basketball store is featured in FJX Studio’s USA InkSoft portfolio as an example of team and sports apparel eCommerce, with product details arranged to help shoppers find the right items. The support scope can cover daily store setup and updates, product catalog uploads, price mapping, and accurate logo or artwork placement on apparel products. This approach supports a more organized merchandise experience for the group and its community.",
    image: '/images/portfolio/mcgboysbasketball.webp',
  },
  {
    id: 'uploaded-portfolio-66',
    name: "MCG Wrestling",
    category: "InkSoft · Sports Team",
    description: "The USA-based MCG Wrestling portfolio example centers on an InkSoft team and sports apparel storefront and the catalog work that helps keep its merchandise easy to browse. FJX Studio’s InkSoft service mix includes day-to-day store setup, catalog entry, product price mapping, and logo placement so apparel listings remain consistent. A well-maintained catalog makes it easier for members and customers to browse the available range.",
    image: '/images/portfolio/mcgwrestling.webp',
  },
  {
    id: 'uploaded-portfolio-67',
    name: "Mike's Boys Basketball",
    category: "InkSoft · Sports Team",
    description: "The Mike's Boys Basketball storefront is one of FJX Studio’s USA InkSoft portfolio examples, built around the needs of team and sports apparel and the people who shop for its merchandise. Store operations may involve ongoing setup tasks, catalog expansion, price mapping for product options, and making sure supplied logos appear on the correct merchandise. Consistent product presentation helps the organization keep its online merchandise offering easy to navigate.",
    image: '/images/portfolio/mikesboysbasketball.webp',
  },
  {
    id: 'uploaded-portfolio-68',
    name: "mokesmartialarts",
    category: "InkSoft · Organization Store",
    description: "This USA portfolio entry features mokesmartialarts, an InkSoft-powered club and organization merchandise store where clear product presentation and a straightforward ordering experience are important. The workflow may include daily storefront maintenance, structured product uploads, price and option mapping, plus careful placement of team or organization logos on merchandise. This approach supports a more organized merchandise experience for the group and its community.",
    image: '/images/portfolio/mokesmartialarts.webp',
  },
  {
    id: 'uploaded-portfolio-69',
    name: "nighthawksbaseball",
    category: "InkSoft · Sports Team",
    description: "For nighthawksbaseball, the project showcases FJX Studio’s InkSoft eCommerce support for team and sports apparel, with attention to the way products are organized for a USA audience. The catalog workflow can bring together regular store upkeep, product uploads, accurate price mapping, and clean logo placement across selected apparel items. A well-maintained catalog makes it easier for members and customers to browse the available range.",
    image: '/images/portfolio/nighthawksbaseball.webp',
  },
  {
    id: 'uploaded-portfolio-70',
    name: "tjyouthwrestling",
    category: "InkSoft · Sports Team",
    description: "The tjyouthwrestling project adds a team and sports apparel example to FJX Studio’s USA InkSoft portfolio, highlighting practical store administration and a customer-friendly catalog. The support scope can cover daily store setup and updates, product catalog uploads, price mapping, and accurate logo or artwork placement on apparel products. The result is a storefront structure that is easier for shoppers and administrators to work with.",
    image: '/images/portfolio/tjyouthwrestling.webp',
  },
  {
    id: 'uploaded-portfolio-71',
    name: "trinityeast",
    category: "InkSoft · Organization Store",
    description: "Designed around the identity of trinityeast, this InkSoft portfolio example reflects the day-to-day needs of a club and organization merchandise storefront serving customers in the USA. FJX Studio’s InkSoft service mix includes day-to-day store setup, catalog entry, product price mapping, and logo placement so apparel listings remain consistent. The emphasis is on keeping the storefront useful, consistent, and ready for customer orders.",
    image: '/images/portfolio/trinityeast.webp',
  },
  {
    id: 'uploaded-portfolio-72',
    name: "trinitygirlsbasketball",
    category: "InkSoft · Sports Team",
    description: "As part of FJX Studio’s USA portfolio, trinitygirlsbasketball demonstrates how an InkSoft team and sports apparel store can present its apparel and merchandise in an organized way. This type of InkSoft support brings together daily store administration, organized product additions, pricing setup, and product-level logo or artwork positioning. The aim is a reliable shopping experience for the team and its supporters.",
    image: '/images/portfolio/trinitygirlsbasketball.webp',
  },
  {
    id: 'uploaded-portfolio-73',
    name: "videotekconstruction",
    category: "InkSoft · Organization & Corporate",
    description: "This videotekconstruction store is featured in FJX Studio’s USA InkSoft portfolio as an example of organization and corporate branded apparel eCommerce, with product details arranged to help shoppers find the right items. Relevant store tasks include routine daily updates, adding products to the InkSoft catalog, mapping approved prices, and positioning logos or artwork on the right products. Accurate listings and pricing help reduce confusion throughout the ordering process.",
    image: '/images/portfolio/videotekconstruction.webp',
  },
  {
    id: 'uploaded-portfolio-74',
    name: "wchswrestling",
    category: "InkSoft · Sports Team",
    description: "The USA-based wchswrestling portfolio example centers on an InkSoft team and sports apparel storefront and the catalog work that helps keep its merchandise easy to browse. Typical management work spans daily store updates, product information and image uploads, pricing configuration, and matching each logo or design to its intended garment. Clear product details help shoppers understand their options before placing an order.",
    image: '/images/portfolio/wchswrestling.webp',
  },
  {
    id: 'uploaded-portfolio-75',
    name: "WG Boys Basketball",
    category: "InkSoft · Sports Team",
    description: "The WG Boys Basketball storefront is one of FJX Studio’s USA InkSoft portfolio examples, built around the needs of team and sports apparel and the people who shop for its merchandise. The support scope can cover daily store setup and updates, product catalog uploads, price mapping, and accurate logo or artwork placement on apparel products. The aim is a reliable shopping experience for the team and its supporters.",
    image: '/images/portfolio/wgboysbasketball.webp',
  },
  {
    id: 'uploaded-portfolio-76',
    name: "WU Education",
    category: "InkSoft · School & Education",
    description: "This USA portfolio entry features WU Education, an InkSoft-powered school and education spirit wear store where clear product presentation and a straightforward ordering experience are important. FJX Studio’s InkSoft service mix includes day-to-day store setup, catalog entry, product price mapping, and logo placement so apparel listings remain consistent. Accurate listings and pricing help reduce confusion throughout the ordering process.",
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
