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
    description: 'Product uploads, product design customization and featured product organization for an InkSoft team store.',
    image: '/portfolio/wu-softball.webp',
    liveUrl: 'https://stores.inksoft.com/wusoftball/shop/home',
  },
  {
    id: 'store-2',
    name: 'DBG BASKETBALL',
    category: 'InkSoft · Sports team',
    description: 'Basketball product setup, listing updates and featured product organization for an InkSoft team store.',
    image: '/portfolio/dbg-basketball.webp',
    liveUrl: 'https://shop.arelistores.com/dbg_basketball/shop/home',
  },
  {
    id: 'store-3',
    name: 'TRUCKER THOUGH',
    category: 'InkSoft · Print-on-Demand',
    description: 'InkSoft store setup support, product catalog management, design studio configuration and wholesale ordering workflow.',
    image: '/portfolio/truck.webp',
    liveUrl: 'https://stores.inksoft.com/truck/shop/',
  },
  {
    id: 'store-4',
    name: 'TAYLOR MADE FARM',
    category: 'InkSoft · Corporate',
    description: 'Product setup, catalog organization and storefront content updates for an InkSoft corporate store.',
    image: '/portfolio/taylormadefarm.webp',
    liveUrl: 'https://stores.inksoft.com/taylormadefarm/shop/home',
  },
  {
    id: 'store-5',
    name: 'BETH CENTER SKI CLUB',
    category: 'InkSoft · Club',
    description: 'InkSoft store setup assistance and product catalog organization for a club merchandise store.',
    image: '/portfolio/bethcentercheer.webp',
    liveUrl: 'https://stores.inksoft.com/bethcentercheer/shop/home',
  },
  {
    id: 'store-6',
    name: 'FALCON GYMNASTICS',
    category: 'InkSoft · Fundraising',
    description: 'InkSoft merchandise store setup and product organization for a gymnastics fundraising store.',
    image: '/portfolio/falcon.webp',
    liveUrl: 'https://stores.inksoft.com/FalconGymnastics/shop/home',
  },
  {
    id: 'store-extra-2',
    name: 'FAIRPORT CREW CLUB',
    category: 'InkSoft · Store Activation',
    description: 'FAIRPORT CREW CLUB is featured as an InkSoft online store example for branded clothing, promotional products and customer-ready catalog listings. Related InkSoft services include online store management, product data entry, inventory updates, and customer order support. These workflows are relevant to USA and Canada apparel businesses, including organizations serving Oregon and British Columbia.',
    image: '/portfolio/fairport-crew-club.webp',
    liveUrl: 'https://stores.inksoft.com/fairport_crew_club/shop/home',
  },
  {
    id: 'store-extra-3',
    name: 'RIO RANCHO BASEBALL & SOFTBALL',
    category: 'InkSoft · Sports Store',
    description: 'RIO RANCHO BASEBALL & SOFTBALL is featured as an InkSoft online store example for team uniforms, player apparel, fan gear and club merchandise. Related InkSoft services include pricing matrix updates, product option configuration, checkout readiness, and store maintenance. Remote store assistant services support apparel sellers and group stores across Michigan, USA, and Manitoba, Canada.',
    image: '/portfolio/rio-rancho-baseball-softball.webp',
    liveUrl: 'https://stores.inksoft.com/rioranchobaseballsoftball/shop/home',
  },
  {
    id: 'store-extra-4',
    name: 'CAT TAILS PUPPY PAWS',
    category: 'InkSoft · Community Store',
    description: 'CAT TAILS PUPPY PAWS is featured as an InkSoft online store example for team and organization apparel, custom products and online merchandise. Related InkSoft services include product uploads, supplier catalog updates, size and color variants, and product description writing. FJX Studio provides remote InkSoft store management support for apparel businesses serving customers in Virginia, USA, and New Brunswick, Canada.',
    image: '/portfolio/cat-tails-puppy-paws.webp',
    liveUrl: 'https://stores.inksoft.com/cat_tails_puppy_paws/shop/home',
  },
  {
    id: 'store-extra-5',
    name: 'FORGED',
    category: 'InkSoft · Apparel Store',
    description: 'FORGED is featured as an InkSoft online store example for branded clothing, promotional products and customer-ready catalog listings. Related InkSoft services include product pricing setup, size upcharges, quantity breaks, catalog organization, and listing maintenance. Related support is available for print shops and organizations across California in the United States and Alberta in Canada.',
    image: '/portfolio/forged-apparel-store.webp',
    liveUrl: 'https://stores.inksoft.com/forged/shop/home',
  },
  {
    id: 'store-extra-6',
    name: 'WHEELING LIGHTNINGBIRDS HOCKEY',
    category: 'InkSoft · Hockey Team',
    description: 'WHEELING LIGHTNINGBIRDS HOCKEY is featured as an InkSoft online store example for team uniforms, player apparel, fan gear and club merchandise. Related InkSoft services include store launch preparation, sales activation checks, product availability, payment settings, and shipping setup. FJX Studio helps keep InkSoft merchandise stores organized for teams and decorators working with customers in Illinois and Saskatchewan.',
    image: '/portfolio/wheeling-lightningbirds-hockey.webp',
    liveUrl: 'https://stores.inksoft.com/WheelingLightningbirdsHockey/shop/home',
  },
  {
    id: 'store-extra-7',
    name: 'ALBUQUERQUE FIRE RESCUE',
    category: 'InkSoft · Organization Store',
    description: 'ALBUQUERQUE FIRE RESCUE is featured as an InkSoft online store example for branded staff clothing, organization apparel and supporter gear. Related InkSoft services include seasonal store support, limited-time product updates, campaign refreshes, and timely catalog maintenance. These workflows are relevant to USA and Canada apparel businesses, including organizations serving Massachusetts and Ontario.',
    image: '/portfolio/albuquerque-fire-rescue.webp',
    liveUrl: 'https://stores.inksoft.com/ABQfirerescue/shop/home',
  },
  {
    id: 'store-extra-8',
    name: 'Albany Law School Women’s Rugby',
    category: 'eCommerce Project',
    description: 'Albany Law School Women’s Rugby is featured as an InkSoft online store example for athletic apparel catalogs, spirit wear and team fundraising products. Related InkSoft services include ongoing InkSoft store assistant support, order administration, product edits, and customer-facing catalog updates. Remote store assistant services support apparel sellers and group stores across Texas, USA, and Quebec, Canada.',
    image: 'https://drive.google.com/thumbnail?id=1z5BybR4x-qyv4OYvohRYkosFPeZOGuGg&sz=w1200',
    liveUrl: 'https://stores.inksoft.com/AlbanyLawSchoolWomensRugby/shop/home',
  },
  {
    id: 'store-extra-9',
    name: 'Baker Elementary School — Corporate Store',
    category: 'eCommerce Project',
    description: 'Baker Elementary School — Corporate Store is featured as an InkSoft online store example for school spirit wear, student apparel, staff clothing and fundraiser merchandise. Related InkSoft services include storefront setup, product categorization, artwork placement, featured products, and navigation cleanup. FJX Studio provides remote InkSoft store management support for apparel businesses serving customers in Colorado, USA, and Nova Scotia, Canada.',
    image: 'https://drive.google.com/thumbnail?id=1VG7kuL3e3v-lc2SqQT5cZ9LtMs4SgmHO&sz=w1200',
    
  },
  {
    id: 'store-extra-10',
    name: 'Baker Elementary School — Seasonal Store',
    category: 'eCommerce Project',
    description: 'Baker Elementary School — Seasonal Store is featured as an InkSoft online store example for school store product listings, spirit wear collections and seasonal apparel. Related InkSoft services include bulk product uploads, SKU and variant organization, pricing updates, and catalog quality checks. Related support is available for print shops and organizations across New Jersey in the United States and British Columbia in Canada.',
    image: 'https://drive.google.com/thumbnail?id=12DGFKu5kdEkkIdmky4rtRXcoPFNeVFSb&sz=w1200',
    
  },
  {
    id: 'store-extra-11',
    name: 'B&P Brothers & Sisters — Team Store',
    category: 'eCommerce Project',
    description: 'B&P Brothers & Sisters — Team Store is featured as an InkSoft online store example for branded clothing, promotional products and customer-ready catalog listings. Related InkSoft services include fundraising store setup, sales-window preparation, promotional product updates, and post-campaign maintenance. FJX Studio helps keep InkSoft merchandise stores organized for teams and decorators working with customers in Florida and Manitoba.',
    image: 'https://drive.google.com/thumbnail?id=1kZLiFkUv6MUE8OQ3iTPhc6dYekZHAiIp&sz=w1200',
    
  },
  {
    id: 'store-extra-12',
    name: 'B&P Brothers & Sisters — Fundraiser',
    category: 'eCommerce Project',
    description: 'B&P Brothers & Sisters — Fundraiser is featured as an InkSoft online store example for custom apparel, branded merchandise and organized online product collections. Related InkSoft services include online store management, product data entry, inventory updates, and customer order support. These workflows are relevant to USA and Canada apparel businesses, including organizations serving Arizona and New Brunswick.',
    image: 'https://drive.google.com/thumbnail?id=1A4jI6jT0H8hOPNsKK4VR_DbuQR8XOYB6&sz=w1200',
    
  },
  {
    id: 'store-extra-13',
    name: 'BC Highlands Farm',
    category: 'eCommerce Project',
    description: 'BC Highlands Farm is featured as an InkSoft online store example for corporate and community apparel, branded merchandise and promotional products. Related InkSoft services include pricing matrix updates, product option configuration, checkout readiness, and store maintenance. Remote store assistant services support apparel sellers and group stores across Tennessee, USA, and Alberta, Canada.',
    image: 'https://drive.google.com/thumbnail?id=1s8d4MghK3GzG1mkjM4KojHKsGEf3QQqb&sz=w1200',
    
  },
  {
    id: 'store-extra-14',
    name: 'Boston Spurs Supporters Club',
    category: 'InkSoft Storefront',
    description: 'Boston Spurs Supporters Club is featured as an InkSoft online store example for branded clothing, promotional products and customer-ready catalog listings. Related InkSoft services include product uploads, supplier catalog updates, size and color variants, and product description writing. FJX Studio provides remote InkSoft store management support for apparel businesses serving customers in New York, USA, and Saskatchewan, Canada.',
    image: 'https://drive.google.com/thumbnail?id=1J4_HgQtEdyrGyiAJeJO44cWT8ptpk-ow&sz=w1200',
    liveUrl: 'https://bssc.bigcartel.com/',
  },
  {
    id: 'store-extra-15',
    name: 'Bowling Green RFC',
    category: 'eCommerce Project',
    description: 'Bowling Green RFC is featured as an InkSoft online store example for custom apparel, branded merchandise and organized online product collections. Related InkSoft services include product pricing setup, size upcharges, quantity breaks, catalog organization, and listing maintenance. Related support is available for print shops and organizations across Georgia in the United States and Ontario in Canada.',
    image: 'https://drive.google.com/thumbnail?id=1OEXKDERC1oHjQZZZGhILBY4ovw0gNuC_&sz=w1200',
    
  },
  {
    id: 'store-extra-16',
    name: 'Bowman Elementary School',
    category: 'eCommerce Project',
    description: 'Bowman Elementary School is featured as an InkSoft online store example for school store product listings, spirit wear collections and seasonal apparel. Related InkSoft services include store launch preparation, sales activation checks, product availability, payment settings, and shipping setup. FJX Studio helps keep InkSoft merchandise stores organized for teams and decorators working with customers in Wisconsin and Quebec.',
    image: 'https://drive.google.com/thumbnail?id=1B0HM77d0VzPhpl76wV2RvDWZfrw-2_4l&sz=w1200',
    
  },
  {
    id: 'store-extra-17',
    name: 'Boyce Middle School',
    category: 'eCommerce Project',
    description: 'Boyce Middle School is featured as an InkSoft online store example for student organization merchandise, school-branded apparel and community fundraising products. Related InkSoft services include seasonal store support, limited-time product updates, campaign refreshes, and timely catalog maintenance. These workflows are relevant to USA and Canada apparel businesses, including organizations serving Pennsylvania and Nova Scotia.',
    image: 'https://drive.google.com/thumbnail?id=1CDMJV27HMoP1JinF10665fA6D7nHj2Om&sz=w1200',
    liveUrl: 'https://stores.inksoft.com/BoyceMiddleSchool/shop/home',
  },
  {
    id: 'store-extra-18',
    name: 'CAHS Soccer',
    category: 'eCommerce Project',
    description: 'CAHS Soccer is featured as an InkSoft online store example for team uniforms, player apparel, fan gear and club merchandise. Related InkSoft services include ongoing InkSoft store assistant support, order administration, product edits, and customer-facing catalog updates. Remote store assistant services support apparel sellers and group stores across North Carolina, USA, and British Columbia, Canada.',
    image: 'https://drive.google.com/thumbnail?id=1jbMW6PuDeeScI0ZpH3YaYl5q_uIifYcK&sz=w1200',
    
  },
  {
    id: 'store-extra-19',
    name: 'California VFD',
    category: 'eCommerce Project',
    description: 'California VFD is featured as an InkSoft online store example for team and organization apparel, custom products and online merchandise. Related InkSoft services include storefront setup, product categorization, artwork placement, featured products, and navigation cleanup. FJX Studio provides remote InkSoft store management support for apparel businesses serving customers in Minnesota, USA, and Manitoba, Canada.',
    image: 'https://drive.google.com/thumbnail?id=1sq7_Om0Z1N69lmdVNaIgnjBOJmwzCq88&sz=w1200',
    
  },
  {
    id: 'store-extra-20',
    name: 'Carolinas Geographic Rugby Union',
    category: 'eCommerce Project',
    description: 'Carolinas Geographic Rugby Union is featured as an InkSoft online store example for athletic apparel catalogs, spirit wear and team fundraising products. Related InkSoft services include bulk product uploads, SKU and variant organization, pricing updates, and catalog quality checks. Related support is available for print shops and organizations across Ohio in the United States and New Brunswick in Canada.',
    image: 'https://drive.google.com/thumbnail?id=1qTMXQ6zQmtPg_-yK2OljcpyVoEPUuZsk&sz=w1200',
    liveUrl: 'https://stores.inksoft.com/CarolinasGeographicRugbyUnion/shop/home',
  },
  {
    id: 'store-extra-21',
    name: 'Community Bank',
    category: 'eCommerce Project',
    description: 'Community Bank is featured as an InkSoft online store example for organization-branded apparel, event merchandise and custom product collections. Related InkSoft services include fundraising store setup, sales-window preparation, promotional product updates, and post-campaign maintenance. FJX Studio helps keep InkSoft merchandise stores organized for teams and decorators working with customers in Washington and Alberta.',
    image: 'https://drive.google.com/thumbnail?id=1jGsfkhJLf0iOnzIRRx2AvAgxPQmzzsaK&sz=w1200',
    
  },
  {
    id: 'store-extra-22',
    name: 'Waynesburg Central Boys Basketball',
    category: 'eCommerce Project',
    description: 'Waynesburg Central Boys Basketball is featured as an InkSoft online store example for sports team store setup, roster apparel and supporter merchandise. Related InkSoft services include online store management, product data entry, inventory updates, and customer order support. These workflows are relevant to USA and Canada apparel businesses, including organizations serving Oregon and Saskatchewan.',
    image: 'https://drive.google.com/thumbnail?id=1nJSQmt8eSeM-bRerbOnLNzags-cMJoJA&sz=w1200',
    
  },
  {
    id: 'store-extra-23',
    name: 'Denbo Vesta 6 VFC',
    category: 'InkSoft Storefront',
    description: 'Denbo Vesta 6 VFC is featured as an InkSoft online store example for branded clothing, promotional products and customer-ready catalog listings. Related InkSoft services include pricing matrix updates, product option configuration, checkout readiness, and store maintenance. Remote store assistant services support apparel sellers and group stores across Michigan, USA, and Ontario, Canada.',
    image: 'https://drive.google.com/thumbnail?id=1lemqnsxslhgDbTEw_BaMEan3qq6ju9vS&sz=w1200',
    
  },
  {
    id: 'store-extra-24',
    name: 'Duval Tides Girls High School Rugby',
    category: 'InkSoft Storefront',
    description: 'Duval Tides Girls High School Rugby is featured as an InkSoft online store example for team uniforms, player apparel, fan gear and club merchandise. Related InkSoft services include product uploads, supplier catalog updates, size and color variants, and product description writing. FJX Studio provides remote InkSoft store management support for apparel businesses serving customers in Virginia, USA, and Quebec, Canada.',
    image: 'https://drive.google.com/thumbnail?id=1VwZNMyKg9SMEZe_vHFVYIr762dbJTbi2&sz=w1200',
    
  },
  {
    id: 'store-extra-25',
    name: 'FCSD Administration',
    category: 'Chipply Storefront',
    description: 'FCSD Administration is featured as an InkSoft online store example for team and organization apparel, custom products and online merchandise. Related InkSoft services include product pricing setup, size upcharges, quantity breaks, catalog organization, and listing maintenance. Related support is available for print shops and organizations across California in the United States and Nova Scotia in Canada.',
    image: 'https://drive.google.com/thumbnail?id=1CvrgYrNGCFuP12TMv9DF7dSmSK2ZlXif&sz=w1200',
    
  },
  {
    id: 'store-extra-26',
    name: 'For the Love of Dance',
    category: 'InkSoft Storefront',
    description: 'For the Love of Dance is featured as an InkSoft online store example for student organization merchandise, school-branded apparel and community fundraising products. Related InkSoft services include store launch preparation, sales activation checks, product availability, payment settings, and shipping setup. FJX Studio helps keep InkSoft merchandise stores organized for teams and decorators working with customers in Illinois and British Columbia.',
    image: 'https://drive.google.com/thumbnail?id=1SRY3vlp8xRt3mILa0MckHiq0vsvOg04M&sz=w1200',
    
  },
  {
    id: 'store-extra-27',
    name: 'Frazier Cross Country',
    category: 'InkSoft Storefront',
    description: 'Frazier Cross Country is featured as an InkSoft online store example for custom apparel, branded merchandise and organized online product collections. Related InkSoft services include seasonal store support, limited-time product updates, campaign refreshes, and timely catalog maintenance. These workflows are relevant to USA and Canada apparel businesses, including organizations serving Massachusetts and Manitoba.',
    image: 'https://drive.google.com/thumbnail?id=11J7UWT-XBWV3Baxa4EVy324m1zuizQ2g&sz=w1200',
    
  },
  {
    id: 'store-extra-28',
    name: 'Haven Cheer & Dance',
    category: 'eCommerce Project',
    description: 'Haven Cheer & Dance is featured as an InkSoft online store example for school store product listings, spirit wear collections and seasonal apparel. Related InkSoft services include ongoing InkSoft store assistant support, order administration, product edits, and customer-facing catalog updates. Remote store assistant services support apparel sellers and group stores across Texas, USA, and New Brunswick, Canada.',
    image: 'https://drive.google.com/thumbnail?id=1grdAlDxrtLBf6ZpdxKUEXA7Enr-5ZHZ9&sz=w1200',
    
  },
  {
    id: 'store-extra-29',
    name: 'Haven Gymnastics',
    category: 'eCommerce Project',
    description: 'Haven Gymnastics is featured as an InkSoft online store example for branded clothing, promotional products and customer-ready catalog listings. Related InkSoft services include storefront setup, product categorization, artwork placement, featured products, and navigation cleanup. FJX Studio provides remote InkSoft store management support for apparel businesses serving customers in Colorado, USA, and Alberta, Canada.',
    image: 'https://drive.google.com/thumbnail?id=1WomdAFHaV2V4hBvMuixWJZ_W8qQuSdMm&sz=w1200',
    
  },
  {
    id: 'store-extra-30',
    name: 'Ink Soft Store Support',
    category: 'InkSoft Storefront',
    description: 'Ink Soft Store Support is featured as an InkSoft online store example for custom apparel, branded merchandise and organized online product collections. Related InkSoft services include bulk product uploads, SKU and variant organization, pricing updates, and catalog quality checks. Related support is available for print shops and organizations across New Jersey in the United States and Saskatchewan in Canada.',
    image: 'https://drive.google.com/thumbnail?id=1hNQ6DaV4EK3I9nLDnOXxW-QZhUymMxqX&sz=w1200',
    
  },
  {
    id: 'store-extra-31',
    name: 'JMIBL',
    category: 'eCommerce Project',
    description: 'JMIBL is featured as an InkSoft online store example for team and organization apparel, custom products and online merchandise. Related InkSoft services include fundraising store setup, sales-window preparation, promotional product updates, and post-campaign maintenance. FJX Studio helps keep InkSoft merchandise stores organized for teams and decorators working with customers in Florida and Ontario.',
    image: 'https://drive.google.com/thumbnail?id=14ze_9wEpAcZ3_kHDw1p3oIxNizvIs4Nb&sz=w1200',
    
  },
  {
    id: 'store-extra-32',
    name: 'JM Wrestling',
    category: 'Chipply Storefront',
    description: 'JM Wrestling is featured as an InkSoft online store example for branded clothing, promotional products and customer-ready catalog listings. Related InkSoft services include online store management, product data entry, inventory updates, and customer order support. These workflows are relevant to USA and Canada apparel businesses, including organizations serving Arizona and Quebec.',
    image: 'https://drive.google.com/thumbnail?id=1Uw1JGK75mEWHKp5fjDcw4WEp55osmyv8&sz=w1200',
    
  },
  {
    id: 'store-extra-33',
    name: 'Keepsake Equestrian',
    category: 'InkSoft Storefront',
    description: 'Keepsake Equestrian is featured as an InkSoft online store example for custom apparel, branded merchandise and organized online product collections. Related InkSoft services include pricing matrix updates, product option configuration, checkout readiness, and store maintenance. Remote store assistant services support apparel sellers and group stores across Tennessee, USA, and Nova Scotia, Canada.',
    image: 'https://drive.google.com/thumbnail?id=1Pet8L9dDnqMBaVs9TqweL-MttGeQ2CEP&sz=w1200',
    
  },
  {
    id: 'store-extra-34',
    name: 'Kenmore Rugby Club',
    category: 'InkSoft Storefront',
    description: 'Kenmore Rugby Club is featured as an InkSoft online store example for sports team store setup, roster apparel and supporter merchandise. Related InkSoft services include product uploads, supplier catalog updates, size and color variants, and product description writing. FJX Studio provides remote InkSoft store management support for apparel businesses serving customers in New York, USA, and British Columbia, Canada.',
    image: 'https://drive.google.com/thumbnail?id=1AeojA1HyIMZ5ZDCERJZ5v9DhvJEqwvs8&sz=w1200',
    liveUrl: 'https://stores.inksoft.com/KenmoreRugbyClub/shop/home',
  },
  {
    id: 'store-extra-35',
    name: 'Keystone MedLink',
    category: 'Chipply Storefront',
    description: 'Keystone MedLink is featured as an InkSoft online store example for branded clothing, promotional products and customer-ready catalog listings. Related InkSoft services include product pricing setup, size upcharges, quantity breaks, catalog organization, and listing maintenance. Related support is available for print shops and organizations across Georgia in the United States and Manitoba in Canada.',
    image: 'https://drive.google.com/thumbnail?id=1_Rg7AEuyVmkerFFgQEbFTOvmQgJWZuLk&sz=w1200',
    
  },
  {
    id: 'store-extra-36',
    name: 'LH Fillies Youth Basketball',
    category: 'InkSoft Storefront',
    description: 'LH Fillies Youth Basketball is featured as an InkSoft online store example for team uniforms, player apparel, fan gear and club merchandise. Related InkSoft services include store launch preparation, sales activation checks, product availability, payment settings, and shipping setup. FJX Studio helps keep InkSoft merchandise stores organized for teams and decorators working with customers in Wisconsin and New Brunswick.',
    image: 'https://drive.google.com/thumbnail?id=1XqFvAm9aVtOSUoNG8bWjr9n7K_GhzjmW&sz=w1200',
    
  },
  {
    id: 'store-extra-37',
    name: 'Louisville Women’s RFC',
    category: 'eCommerce Project',
    description: 'Louisville Women’s RFC is featured as an InkSoft online store example for team and organization apparel, custom products and online merchandise. Related InkSoft services include seasonal store support, limited-time product updates, campaign refreshes, and timely catalog maintenance. These workflows are relevant to USA and Canada apparel businesses, including organizations serving Pennsylvania and Alberta.',
    image: 'https://drive.google.com/thumbnail?id=1aPlTTaAvbRKRUGGQBtoSYAvlpMnV0xXR&sz=w1200',
    
  },
  {
    id: 'store-extra-38',
    name: 'Mike’s Boys Basketball',
    category: 'eCommerce Project',
    description: 'Mike’s Boys Basketball is featured as an InkSoft online store example for athletic apparel catalogs, spirit wear and team fundraising products. Related InkSoft services include ongoing InkSoft store assistant support, order administration, product edits, and customer-facing catalog updates. Remote store assistant services support apparel sellers and group stores across North Carolina, USA, and Saskatchewan, Canada.',
    image: 'https://drive.google.com/thumbnail?id=12vdGIiFBLXxsjTxT9m12NfGAl227BKLk&sz=w1200',
    
  },
  {
    id: 'store-extra-39',
    name: 'Monroeville Freewheelers',
    category: 'InkSoft Storefront',
    description: 'Monroeville Freewheelers is featured as an InkSoft online store example for custom apparel, branded merchandise and organized online product collections. Related InkSoft services include storefront setup, product categorization, artwork placement, featured products, and navigation cleanup. FJX Studio provides remote InkSoft store management support for apparel businesses serving customers in Minnesota, USA, and Ontario, Canada.',
    image: 'https://drive.google.com/thumbnail?id=13hog4SEOO9en33i4vw7l3aTGnmdSgk39&sz=w1200',
    
  },
  {
    id: 'store-extra-40',
    name: 'Mount Rose Elementary School',
    category: 'eCommerce Project',
    description: 'Mount Rose Elementary School is featured as an InkSoft online store example for school store product listings, spirit wear collections and seasonal apparel. Related InkSoft services include bulk product uploads, SKU and variant organization, pricing updates, and catalog quality checks. Related support is available for print shops and organizations across Ohio in the United States and Quebec in Canada.',
    image: 'https://drive.google.com/thumbnail?id=1ZGJI2QzK7Jwnb_5U66r2eMNjHxcjzTEE&sz=w1200',
    liveUrl: 'https://stores.inksoft.com/MountRoseElementarySchool/shop/home',
  },
  {
    id: 'store-extra-41',
    name: 'Northwest Ohio Christian Youth Camp',
    category: 'InkSoft Storefront',
    description: 'Northwest Ohio Christian Youth Camp is featured as an InkSoft online store example for branded clothing, promotional products and customer-ready catalog listings. Related InkSoft services include fundraising store setup, sales-window preparation, promotional product updates, and post-campaign maintenance. FJX Studio helps keep InkSoft merchandise stores organized for teams and decorators working with customers in Washington and Nova Scotia.',
    image: 'https://drive.google.com/thumbnail?id=12-eKHU2fUDrb9YUnRkIbMwy-DBdYPTwb&sz=w1200',
    
  },
  {
    id: 'store-extra-42',
    name: 'Oak Ridge Elementary',
    category: 'eCommerce Project',
    description: 'Oak Ridge Elementary is featured as an InkSoft online store example for school spirit wear, student apparel, staff clothing and fundraiser merchandise. Related InkSoft services include online store management, product data entry, inventory updates, and customer order support. These workflows are relevant to USA and Canada apparel businesses, including organizations serving Oregon and British Columbia.',
    image: 'https://drive.google.com/thumbnail?id=1upb0DdAFrFhiesEC5GRq3LuH9ZDl4RMV&sz=w1200',
    
  },
  {
    id: 'store-extra-43',
    name: 'Grace Christian',
    category: 'eCommerce Project',
    description: 'Grace Christian is featured as an InkSoft online store example for team and organization apparel, custom products and online merchandise. Related InkSoft services include pricing matrix updates, product option configuration, checkout readiness, and store maintenance. Remote store assistant services support apparel sellers and group stores across Michigan, USA, and Manitoba, Canada.',
    image: 'https://drive.google.com/thumbnail?id=1Q4FlLs4Uuv1QNacJ7Q7l6h6QV8dPZBhT&sz=w1200',
    
  },
  {
    id: 'store-extra-44',
    name: 'PennWest California Student Government',
    category: 'eCommerce Project',
    description: 'PennWest California Student Government is featured as an InkSoft online store example for student organization merchandise, school-branded apparel and community fundraising products. Related InkSoft services include product uploads, supplier catalog updates, size and color variants, and product description writing. FJX Studio provides remote InkSoft store management support for apparel businesses serving customers in Virginia, USA, and New Brunswick, Canada.',
    image: 'https://drive.google.com/thumbnail?id=1jbOXYQ_7w1KBQk8CsDha_TS77s-YC8pA&sz=w1200',
    
  },
  {
    id: 'store-extra-45',
    name: 'Pittsburgh Pride All Stars — Fundraising Store',
    category: 'eCommerce Project',
    description: 'Pittsburgh Pride All Stars — Fundraising Store is featured as an InkSoft online store example for custom apparel, branded merchandise and organized online product collections. Related InkSoft services include product pricing setup, size upcharges, quantity breaks, catalog organization, and listing maintenance. Related support is available for print shops and organizations across California in the United States and Alberta in Canada.',
    image: 'https://drive.google.com/thumbnail?id=1eEv3Qwebc2O9gdQKTDaq3lK1V1t5_60m&sz=w1200',
    
  },
  {
    id: 'store-extra-46',
    name: 'Pittsburgh Pride All Stars — Spirit Wear Store',
    category: 'eCommerce Project',
    description: 'Pittsburgh Pride All Stars — Spirit Wear Store is featured as an InkSoft online store example for team and organization apparel, custom products and online merchandise. Related InkSoft services include store launch preparation, sales activation checks, product availability, payment settings, and shipping setup. FJX Studio helps keep InkSoft merchandise stores organized for teams and decorators working with customers in Illinois and Saskatchewan.',
    image: 'https://drive.google.com/thumbnail?id=1mVTMYmGqRMoXgnfTFl4SIbeHinChEgMC&sz=w1200',
    
  },
  {
    id: 'store-extra-47',
    name: 'Pittsburgh Symphony Orchestra — Store Setup',
    category: 'InkSoft Storefront',
    description: 'Pittsburgh Symphony Orchestra — Store Setup is featured as an InkSoft online store example for student organization merchandise, school-branded apparel and community fundraising products. Related InkSoft services include seasonal store support, limited-time product updates, campaign refreshes, and timely catalog maintenance. These workflows are relevant to USA and Canada apparel businesses, including organizations serving Massachusetts and Ontario.',
    image: 'https://drive.google.com/thumbnail?id=1gd5jHJOqtH3IM-DujHRNgm7kj82g-d5h&sz=w1200',
    
  },
  {
    id: 'store-extra-48',
    name: 'Pittsburgh Symphony Orchestra Employees — Employee Store',
    category: 'InkSoft Storefront',
    description: 'Pittsburgh Symphony Orchestra Employees — Employee Store is featured as an InkSoft online store example for school spirit wear, student apparel, staff clothing and fundraiser merchandise. Related InkSoft services include ongoing InkSoft store assistant support, order administration, product edits, and customer-facing catalog updates. Remote store assistant services support apparel sellers and group stores across Texas, USA, and Quebec, Canada.',
    image: 'https://drive.google.com/thumbnail?id=1KuRrVhrg9A8B-qk9e0ynM2GElvhWGL7n&sz=w1200',
    
  },
  {
    id: 'store-extra-49',
    name: 'Roses Rugby',
    category: 'InkSoft Storefront',
    description: 'Roses Rugby is featured as an InkSoft online store example for sports team store setup, roster apparel and supporter merchandise. Related InkSoft services include storefront setup, product categorization, artwork placement, featured products, and navigation cleanup. FJX Studio provides remote InkSoft store management support for apparel businesses serving customers in Colorado, USA, and Nova Scotia, Canada.',
    image: 'https://drive.google.com/thumbnail?id=11NNSYn_nRjMKplvs79hKJNYmdJMU0C6V&sz=w1200',
    
  },
  {
    id: 'store-extra-50',
    name: 'Rugby Showcase',
    category: 'InkSoft Storefront',
    description: 'Rugby Showcase is featured as an InkSoft online store example for athletic apparel catalogs, spirit wear and team fundraising products. Related InkSoft services include bulk product uploads, SKU and variant organization, pricing updates, and catalog quality checks. Related support is available for print shops and organizations across New Jersey in the United States and British Columbia in Canada.',
    image: 'https://drive.google.com/thumbnail?id=1YTi2txE6aERRCoVIoeXJGLOpIf_4WQdT&sz=w1200',
    
  },
  {
    id: 'store-extra-51',
    name: 'Shayne Elementary',
    category: 'InkSoft Storefront',
    description: 'Shayne Elementary is featured as an InkSoft online store example for school spirit wear, student apparel, staff clothing and fundraiser merchandise. Related InkSoft services include fundraising store setup, sales-window preparation, promotional product updates, and post-campaign maintenance. FJX Studio helps keep InkSoft merchandise stores organized for teams and decorators working with customers in Florida and Manitoba.',
    image: 'https://drive.google.com/thumbnail?id=1UTvx7kKFRiGljEmnrkwg_WIAxOopPJ7l&sz=w1200',
    
  },
  {
    id: 'store-extra-52',
    name: 'Shenanigans Bar & Grille',
    category: 'eCommerce Project',
    description: 'Shenanigans Bar & Grille is featured as an InkSoft online store example for team and organization apparel, custom products and online merchandise. Related InkSoft services include online store management, product data entry, inventory updates, and customer order support. These workflows are relevant to USA and Canada apparel businesses, including organizations serving Arizona and New Brunswick.',
    image: 'https://drive.google.com/thumbnail?id=1XNVihqs5V80fdTJ9vJ5EyaKIrqj3w9eX&sz=w1200',
    
  },
  {
    id: 'store-extra-53',
    name: 'South Hills Dance Academy',
    category: 'eCommerce Project',
    description: 'South Hills Dance Academy is featured as an InkSoft online store example for student organization merchandise, school-branded apparel and community fundraising products. Related InkSoft services include pricing matrix updates, product option configuration, checkout readiness, and store maintenance. Remote store assistant services support apparel sellers and group stores across Tennessee, USA, and Alberta, Canada.',
    image: 'https://drive.google.com/thumbnail?id=12COkjjkiEMq_WeS3KBz4r2Y4w0D39CWa&sz=w1200',
    
  },
  {
    id: 'store-extra-54',
    name: 'South Park Elementary School',
    category: 'eCommerce Project',
    description: 'South Park Elementary School is featured as an InkSoft online store example for school spirit wear, student apparel, staff clothing and fundraiser merchandise. Related InkSoft services include product uploads, supplier catalog updates, size and color variants, and product description writing. FJX Studio provides remote InkSoft store management support for apparel businesses serving customers in New York, USA, and Saskatchewan, Canada.',
    image: 'https://drive.google.com/thumbnail?id=13PbJmfFuXKGDSsbMynOiiwU2aGb3NRNK&sz=w1200',
    
  },
  {
    id: 'store-extra-55',
    name: 'Special Olympics PA Team Fayette',
    category: 'InkSoft Storefront',
    description: 'Special Olympics PA Team Fayette is featured as an InkSoft online store example for team and organization apparel, custom products and online merchandise. Related InkSoft services include product pricing setup, size upcharges, quantity breaks, catalog organization, and listing maintenance. Related support is available for print shops and organizations across Georgia in the United States and Ontario in Canada.',
    image: 'https://drive.google.com/thumbnail?id=13rksOjhac54tDQV-L6DUV1-10P-vj_wh&sz=w1200',
    
  },
  {
    id: 'store-extra-56',
    name: 'Greenfield Hawks',
    category: 'InkSoft · Youth Sports',
    description: 'Greenfield Hawks is featured as an InkSoft online store example for athletic apparel catalogs, spirit wear and team fundraising products. Related InkSoft services include store launch preparation, sales activation checks, product availability, payment settings, and shipping setup. FJX Studio helps keep InkSoft merchandise stores organized for teams and decorators working with customers in Wisconsin and Quebec.',
    image: 'https://drive.google.com/thumbnail?id=1xLanCHBULKiRVluPNw9aXfbTo6luF49b&sz=w1200',
    
  },
  {
    id: 'store-extra-57',
    name: 'Baker Class Tees',
    category: 'InkSoft · School Apparel',
    description: 'Baker Class Tees is featured as an InkSoft online store example for custom apparel, branded merchandise and organized online product collections. Related InkSoft services include seasonal store support, limited-time product updates, campaign refreshes, and timely catalog maintenance. These workflows are relevant to USA and Canada apparel businesses, including organizations serving Pennsylvania and Nova Scotia.',
    image: 'https://drive.google.com/thumbnail?id=157r12Adm4UMBlT1B8ymUybNtteh7jE8w&sz=w1200',
    
  },
  {
    id: 'store-extra-58',
    name: 'BRBPGA',
    category: 'InkSoft · Golf Association',
    description: 'BRBPGA is featured as an InkSoft online store example for corporate and community apparel, branded merchandise and promotional products. Related InkSoft services include ongoing InkSoft store assistant support, order administration, product edits, and customer-facing catalog updates. Remote store assistant services support apparel sellers and group stores across North Carolina, USA, and British Columbia, Canada.',
    image: 'https://drive.google.com/thumbnail?id=1MKut9RsueBgwmTlUrNBjd1Hsvvf5g3R_&sz=w1200',
    
  },
  {
    id: 'store-extra-59',
    name: 'Community Bank Breast Cancer Awareness',
    category: 'InkSoft · Corporate Fundraising',
    description: 'Community Bank Breast Cancer Awareness is featured as an InkSoft online store example for member merchandise, event apparel and organization store products. Related InkSoft services include storefront setup, product categorization, artwork placement, featured products, and navigation cleanup. FJX Studio provides remote InkSoft store management support for apparel businesses serving customers in Minnesota, USA, and Manitoba, Canada.',
    image: 'https://drive.google.com/thumbnail?id=115jlwIc6gFFE2BE-mZDWPYNOjrsv9H1e&sz=w1200',
    
  },
  {
    id: 'store-extra-60',
    name: 'Butler Community Band Orchestra',
    category: 'InkSoft · Community Music',
    description: 'Butler Community Band Orchestra is featured as an InkSoft online store example for school spirit wear, student apparel, staff clothing and fundraiser merchandise. Related InkSoft services include bulk product uploads, SKU and variant organization, pricing updates, and catalog quality checks. Related support is available for print shops and organizations across Ohio in the United States and New Brunswick in Canada.',
    image: 'https://drive.google.com/thumbnail?id=1Y0Vg1IPyU0K9k0FP3Kzxla3N9JfmelbE&sz=w1200',
    
  },
  {
    id: 'store-extra-61',
    name: 'California High School Seniors',
    category: 'InkSoft · School Spirit Wear',
    description: 'California High School Seniors is featured as an InkSoft online store example for school store product listings, spirit wear collections and seasonal apparel. Related InkSoft services include fundraising store setup, sales-window preparation, promotional product updates, and post-campaign maintenance. FJX Studio helps keep InkSoft merchandise stores organized for teams and decorators working with customers in Washington and Alberta.',
    image: 'https://drive.google.com/thumbnail?id=1zqUvlqCQbIsqx5Yhm77nSiuSfJqYP2Gw&sz=w1200',
    
  },
  {
    id: 'store-extra-62',
    name: 'Canton Rugby',
    category: 'InkSoft · Rugby',
    description: 'Canton Rugby is featured as an InkSoft online store example for athletic apparel catalogs, spirit wear and team fundraising products. Related InkSoft services include online store management, product data entry, inventory updates, and customer order support. These workflows are relevant to USA and Canada apparel businesses, including organizations serving Oregon and Saskatchewan.',
    image: 'https://drive.google.com/thumbnail?id=12ct33Px1DKwBgUQq5ymU450Z8_fkimG2&sz=w1200',
    
  },
  {
    id: 'store-extra-63',
    name: 'Chasing Positivity',
    category: 'InkSoft · Brand Merchandise',
    description: 'Chasing Positivity is featured as an InkSoft online store example for custom apparel, branded merchandise and organized online product collections. Related InkSoft services include pricing matrix updates, product option configuration, checkout readiness, and store maintenance. Remote store assistant services support apparel sellers and group stores across Michigan, USA, and Ontario, Canada.',
    image: 'https://drive.google.com/thumbnail?id=1Bx8PX2D5w_m2io-usBkT97jv-7k3h2m2&sz=w1200',
    
  },
  {
    id: 'store-extra-64',
    name: 'East KSG',
    category: 'InkSoft · Sports Organization',
    description: 'East KSG is featured as an InkSoft online store example for team and organization apparel, custom products and online merchandise. Related InkSoft services include product uploads, supplier catalog updates, size and color variants, and product description writing. FJX Studio provides remote InkSoft store management support for apparel businesses serving customers in Virginia, USA, and Quebec, Canada.',
    image: 'https://drive.google.com/thumbnail?id=1tva8pPaJedXTx57ntpKgkDQcWx1GH_Nm&sz=w1200',
    
  },
  {
    id: 'store-extra-65',
    name: 'Iconic Dance Company',
    category: 'InkSoft · Dance Studio',
    description: 'Iconic Dance Company is featured as an InkSoft online store example for school spirit wear, student apparel, staff clothing and fundraiser merchandise. Related InkSoft services include store launch preparation, sales activation checks, product availability, payment settings, and shipping setup. FJX Studio helps keep InkSoft merchandise stores organized for teams and decorators working with customers in Illinois and British Columbia.',
    image: 'https://drive.google.com/thumbnail?id=1t8-9UBQpaasPVG-fsWQOZsu6EE1WiE6I&sz=w1200',
    
  },
  {
    id: 'store-extra-66',
    name: 'Indy Reapers',
    category: 'InkSoft · Softball Organization',
    description: 'Indy Reapers is featured as an InkSoft online store example for sports team store setup, roster apparel and supporter merchandise. Related InkSoft services include seasonal store support, limited-time product updates, campaign refreshes, and timely catalog maintenance. These workflows are relevant to USA and Canada apparel businesses, including organizations serving Massachusetts and Manitoba.',
    image: 'https://drive.google.com/thumbnail?id=1-h2DxkWLN9ZTTlQpJz_HdtCSrR271rsq&sz=w1200',
    
  },
  {
    id: 'store-extra-67',
    name: 'Laurel Highlands Girls Basketball',
    category: 'InkSoft · Girls Basketball',
    description: 'Laurel Highlands Girls Basketball is featured as an InkSoft online store example for athletic apparel catalogs, spirit wear and team fundraising products. Related InkSoft services include ongoing InkSoft store assistant support, order administration, product edits, and customer-facing catalog updates. Remote store assistant services support apparel sellers and group stores across Texas, USA, and New Brunswick, Canada.',
    image: 'https://drive.google.com/thumbnail?id=1ZXcwKcinifqGB_NdR3lkObsjyCEraPRb&sz=w1200',
    
  },
  {
    id: 'store-extra-68',
    name: 'IUP Men\'s Rugby',
    category: 'InkSoft · College Rugby',
    description: 'IUP Men\'s Rugby is featured as an InkSoft online store example for team uniforms, player apparel, fan gear and club merchandise. Related InkSoft services include storefront setup, product categorization, artwork placement, featured products, and navigation cleanup. FJX Studio provides remote InkSoft store management support for apparel businesses serving customers in Colorado, USA, and Alberta, Canada.',
    image: 'https://drive.google.com/thumbnail?id=1c2ZsGb3uKcg51PoBd3BQnjntLdbD9T-R&sz=w1200',
    
  },
  {
    id: 'store-extra-69',
    name: 'Lady Panthers Xtreme Softball',
    category: 'InkSoft · Softball',
    description: 'Lady Panthers Xtreme Softball is featured as an InkSoft online store example for sports team store setup, roster apparel and supporter merchandise. Related InkSoft services include bulk product uploads, SKU and variant organization, pricing updates, and catalog quality checks. Related support is available for print shops and organizations across New Jersey in the United States and Saskatchewan in Canada.',
    image: 'https://drive.google.com/thumbnail?id=13yZvnV2J8-wKzgvjczukvpu7xKBw0-1Z&sz=w1200',
    
  },
  {
    id: 'store-extra-70',
    name: 'Midstate Football',
    category: 'InkSoft · Football',
    description: 'Midstate Football is featured as an InkSoft online store example for athletic apparel catalogs, spirit wear and team fundraising products. Related InkSoft services include fundraising store setup, sales-window preparation, promotional product updates, and post-campaign maintenance. FJX Studio helps keep InkSoft merchandise stores organized for teams and decorators working with customers in Florida and Ontario.',
    image: 'https://drive.google.com/thumbnail?id=1pM1H_3ztm3gSxQapFQYgnZ1hJm5ZlEGs&sz=w1200',
    
  },
  {
    id: 'store-extra-71',
    name: 'OVO Elite Basketball',
    category: 'InkSoft · Basketball',
    description: 'OVO Elite Basketball is featured as an InkSoft online store example for team uniforms, player apparel, fan gear and club merchandise. Related InkSoft services include online store management, product data entry, inventory updates, and customer order support. These workflows are relevant to USA and Canada apparel businesses, including organizations serving Arizona and Quebec.',
    image: 'https://drive.google.com/thumbnail?id=199bEYMRq0xrrvcGoc6M-wDF8DOzRYi4a&sz=w1200',
    
  },
  {
    id: 'store-extra-72',
    name: 'Rebel Fastpitch',
    category: 'InkSoft · Fastpitch Softball',
    description: 'Rebel Fastpitch is featured as an InkSoft online store example for sports team store setup, roster apparel and supporter merchandise. Related InkSoft services include pricing matrix updates, product option configuration, checkout readiness, and store maintenance. Remote store assistant services support apparel sellers and group stores across Tennessee, USA, and Nova Scotia, Canada.',
    image: 'https://drive.google.com/thumbnail?id=16Z-cv4zGQV_5-dI8g1LE0YKSesIreT38&sz=w1200',
    
  },
  {
    id: 'store-extra-73',
    name: 'Red Raiderz Football',
    category: 'InkSoft · Football',
    description: 'Red Raiderz Football is featured as an InkSoft online store example for athletic apparel catalogs, spirit wear and team fundraising products. Related InkSoft services include product uploads, supplier catalog updates, size and color variants, and product description writing. FJX Studio provides remote InkSoft store management support for apparel businesses serving customers in New York, USA, and British Columbia, Canada.',
    image: 'https://drive.google.com/thumbnail?id=1_AZ53pPgYGK1Ku9t9vkBagxaZo2mMliF&sz=w1200',
    
  },
  {
    id: 'store-extra-74',
    name: 'Ringgold Elementary School South',
    category: 'InkSoft · Elementary School',
    description: 'Ringgold Elementary School South is featured as an InkSoft online store example for school spirit wear, student apparel, staff clothing and fundraiser merchandise. Related InkSoft services include product pricing setup, size upcharges, quantity breaks, catalog organization, and listing maintenance. Related support is available for print shops and organizations across Georgia in the United States and Manitoba in Canada.',
    image: 'https://drive.google.com/thumbnail?id=125r9BdP8E0EzB0heraiUvO5cfLBlRIv9&sz=w1200',
    
  },
  {
    id: 'store-extra-75',
    name: 'Rock Springs Tigers',
    category: 'InkSoft · School Athletics',
    description: 'Rock Springs Tigers is featured as an InkSoft online store example for sports team store setup, roster apparel and supporter merchandise. Related InkSoft services include store launch preparation, sales activation checks, product availability, payment settings, and shipping setup. FJX Studio helps keep InkSoft merchandise stores organized for teams and decorators working with customers in Wisconsin and New Brunswick.',
    image: 'https://drive.google.com/thumbnail?id=1qQjrmwjSEbnU06KQukxJvaiYd492SR51&sz=w1200',
    
  },
  {
    id: 'store-extra-76',
    name: 'Albany Law Review',
    category: 'InkSoft · Law School',
    description: 'Albany Law Review is featured as an InkSoft online store example for member merchandise, event apparel and organization store products. Related InkSoft services include seasonal store support, limited-time product updates, campaign refreshes, and timely catalog maintenance. These workflows are relevant to USA and Canada apparel businesses, including organizations serving Pennsylvania and Alberta.',
    image: 'https://drive.google.com/thumbnail?id=1UkDC8wh-bWYl9kAdeC-z9-oNoFGY3Zfa&sz=w1200',
    
  },
  {
    id: 'store-extra-77',
    name: 'Albert Gallatin Volleyball',
    category: 'InkSoft · Volleyball',
    description: 'Albert Gallatin Volleyball is featured as an InkSoft online store example for team uniforms, player apparel, fan gear and club merchandise. Related InkSoft services include ongoing InkSoft store assistant support, order administration, product edits, and customer-facing catalog updates. Remote store assistant services support apparel sellers and group stores across North Carolina, USA, and Saskatchewan, Canada.',
    image: 'https://drive.google.com/thumbnail?id=1S03j84ZMEnsc7B0i-oNudID3enFCynFm&sz=w1200',
    
  },
  {
    id: 'store-extra-78',
    name: 'Apex VBC Predators',
    category: 'InkSoft · Volleyball Club',
    description: 'Apex VBC Predators is featured as an InkSoft online store example for sports team store setup, roster apparel and supporter merchandise. Related InkSoft services include storefront setup, product categorization, artwork placement, featured products, and navigation cleanup. FJX Studio provides remote InkSoft store management support for apparel businesses serving customers in Minnesota, USA, and Ontario, Canada.',
    image: 'https://drive.google.com/thumbnail?id=15ubsEz3-QWqIUhSW-4snJgsRgFe68vvo&sz=w1200',
    
  },
  {
    id: 'store-extra-79',
    name: 'Ashley Elementary School',
    category: 'InkSoft · Elementary School',
    description: 'Ashley Elementary School is featured as an InkSoft online store example for student organization merchandise, school-branded apparel and community fundraising products. Related InkSoft services include bulk product uploads, SKU and variant organization, pricing updates, and catalog quality checks. Related support is available for print shops and organizations across Ohio in the United States and Quebec in Canada.',
    image: 'https://drive.google.com/thumbnail?id=1vNLwD_BG2ay0MKFqDAgzQccENWn1g9te&sz=w1200',
    
  },
  {
    id: 'store-extra-80',
    name: 'Athlete Ventures',
    category: 'InkSoft · Athlete Organization',
    description: 'Athlete Ventures is featured as an InkSoft online store example for custom apparel, branded merchandise and organized online product collections. Related InkSoft services include fundraising store setup, sales-window preparation, promotional product updates, and post-campaign maintenance. FJX Studio helps keep InkSoft merchandise stores organized for teams and decorators working with customers in Washington and Nova Scotia.',
    image: 'https://drive.google.com/thumbnail?id=1x_cdEIRqRHeaKLGu7L7-f6TepwS2dpcm&sz=w1200',
    
  },
  {
    id: 'store-extra-81',
    name: 'Cecil Township Fire Department',
    category: 'InkSoft · Fire Department',
    description: 'Cecil Township Fire Department is featured as an InkSoft online store example for branded staff clothing, organization apparel and supporter gear. Related InkSoft services include online store management, product data entry, inventory updates, and customer order support. These workflows are relevant to USA and Canada apparel businesses, including organizations serving Oregon and British Columbia.',
    image: 'https://drive.google.com/thumbnail?id=1m76agPy4VKIUwlEq999phMntsSrVQLnb&sz=w1200',
    
  },
  {
    id: 'store-extra-82',
    name: 'Charleroi Harvest Bounty',
    category: 'InkSoft · School Community Fundraiser',
    description: 'Charleroi Harvest Bounty is featured as an InkSoft online store example for member merchandise, event apparel and organization store products. Related InkSoft services include pricing matrix updates, product option configuration, checkout readiness, and store maintenance. Remote store assistant services support apparel sellers and group stores across Michigan, USA, and Manitoba, Canada.',
    image: 'https://drive.google.com/thumbnail?id=1NZ5VbZjx2Ns5S5V91S3PPkbG--V5w6B0&sz=w1200',
    
  },
  {
    id: 'store-extra-83',
    name: 'Conestoga Football',
    category: 'InkSoft · School Football',
    description: 'Conestoga Football is featured as an InkSoft online store example for team uniforms, player apparel, fan gear and club merchandise. Related InkSoft services include product uploads, supplier catalog updates, size and color variants, and product description writing. FJX Studio provides remote InkSoft store management support for apparel businesses serving customers in Virginia, USA, and New Brunswick, Canada.',
    image: 'https://drive.google.com/thumbnail?id=1RAJPVoePZcNO6qZR0suLlWgk5M5FBXrH&sz=w1200',
    liveUrl: 'https://stores.inksoft.com/conestogaxctf',
  },
  {
    id: 'store-extra-84',
    name: 'Crescent City Blue',
    category: 'InkSoft · Team Apparel',
    description: 'Crescent City Blue is featured as an InkSoft online store example for team and organization apparel, custom products and online merchandise. Related InkSoft services include product pricing setup, size upcharges, quantity breaks, catalog organization, and listing maintenance. Related support is available for print shops and organizations across California in the United States and Alberta in Canada.',
    image: 'https://drive.google.com/thumbnail?id=14lD81onEVdtJWLjASwrzPmje9a2vn6RR&sz=w1200',
    
  },
  {
    id: 'store-extra-85',
    name: 'Denver Black Ice Rugby',
    category: 'InkSoft · Women\'S Rugby',
    description: 'Denver Black Ice Rugby is featured as an InkSoft online store example for athletic apparel catalogs, spirit wear and team fundraising products. Related InkSoft services include store launch preparation, sales activation checks, product availability, payment settings, and shipping setup. FJX Studio helps keep InkSoft merchandise stores organized for teams and decorators working with customers in Illinois and Saskatchewan.',
    image: 'https://drive.google.com/thumbnail?id=1dvKbUBzuCmBdnWxrn2YYSSkODPDt_bXQ&sz=w1200',
    
  },
  {
    id: 'store-extra-86',
    name: 'eCommerce Virtual Assistant',
    category: 'InkSoft · ECommerce Services',
    description: 'eCommerce Virtual Assistant is featured as an InkSoft online store example for InkSoft store setup, product catalog uploads and ongoing eCommerce administration. Related InkSoft services include seasonal store support, limited-time product updates, campaign refreshes, and timely catalog maintenance. These workflows are relevant to USA and Canada apparel businesses, including organizations serving Massachusetts and Ontario.',
    image: 'https://drive.google.com/thumbnail?id=1BzWYCO1kCohPwjQDjVTj18-jJ9H7_A4N&sz=w1200',
    
  },
  {
    id: 'store-extra-87',
    name: 'Elliott West End Athletic Association',
    category: 'InkSoft · Youth Athletics',
    description: 'Elliott West End Athletic Association is featured as an InkSoft online store example for sports team store setup, roster apparel and supporter merchandise. Related InkSoft services include ongoing InkSoft store assistant support, order administration, product edits, and customer-facing catalog updates. Remote store assistant services support apparel sellers and group stores across Texas, USA, and Quebec, Canada.',
    image: 'https://drive.google.com/thumbnail?id=1ThArbQ7XlFs_3rrwbLHTm496Z0dX41dm&sz=w1200',
    
  },
  {
    id: 'store-extra-88',
    name: 'Erick Bearcats',
    category: 'InkSoft · School Athletics',
    description: 'Erick Bearcats is featured as an InkSoft online store example for athletic apparel catalogs, spirit wear and team fundraising products. Related InkSoft services include storefront setup, product categorization, artwork placement, featured products, and navigation cleanup. FJX Studio provides remote InkSoft store management support for apparel businesses serving customers in Colorado, USA, and Nova Scotia, Canada.',
    image: 'https://drive.google.com/thumbnail?id=1Hnk9BnAPeIB-H_u0nIhuPQYFwn-Niu8F&sz=w1200',
    
  },
  {
    id: 'store-extra-89',
    name: 'Hickory Apple Festival',
    category: 'InkSoft · Community Festival',
    description: 'Hickory Apple Festival is featured as an InkSoft online store example for organization-branded apparel, event merchandise and custom product collections. Related InkSoft services include bulk product uploads, SKU and variant organization, pricing updates, and catalog quality checks. Related support is available for print shops and organizations across New Jersey in the United States and British Columbia in Canada.',
    image: 'https://drive.google.com/thumbnail?id=11QGyabA8KSYLLTmY3KDX-IqWLjmhNnFs&sz=w1200',
    
  },
  {
    id: 'store-extra-90',
    name: 'Highland Farm',
    category: 'InkSoft · Farm Merchandise',
    description: 'Highland Farm is featured as an InkSoft online store example for corporate and community apparel, branded merchandise and promotional products. Related InkSoft services include fundraising store setup, sales-window preparation, promotional product updates, and post-campaign maintenance. FJX Studio helps keep InkSoft merchandise stores organized for teams and decorators working with customers in Florida and Manitoba.',
    image: 'https://drive.google.com/thumbnail?id=1cJTqvg9WKP4GgFqmN7aghhrF5dC6tr2J&sz=w1200',
    
  },
  {
    id: 'store-extra-91',
    name: 'InkSoft Store Creation',
    category: 'InkSoft · InkSoft Store Setup',
    description: 'InkSoft Store Creation is featured as an InkSoft online store example for InkSoft virtual assistant services, catalog maintenance and seasonal store operations. Related InkSoft services include online store management, product data entry, inventory updates, and customer order support. These workflows are relevant to USA and Canada apparel businesses, including organizations serving Arizona and New Brunswick.',
    image: 'https://drive.google.com/thumbnail?id=1rHYgzpo11srpT9Z4lI1ARuTDyL0Jl7qi&sz=w1200',
    
  },
  {
    id: 'store-extra-92',
    name: 'InkSoft Store Product Upload',
    category: 'InkSoft · InkSoft Product Uploads',
    description: 'InkSoft Store Product Upload is featured as an InkSoft online store example for InkSoft store setup, product catalog uploads and ongoing eCommerce administration. Related InkSoft services include pricing matrix updates, product option configuration, checkout readiness, and store maintenance. Remote store assistant services support apparel sellers and group stores across Tennessee, USA, and Alberta, Canada.',
    image: 'https://drive.google.com/thumbnail?id=1YzNP4j9SmhAeqChDeY69DSLP84pGu4U5&sz=w1200',
    
  },
  {
    id: 'store-extra-93',
    name: 'IUP Association for Student Development',
    category: 'InkSoft · Student Organization',
    description: 'IUP Association for Student Development is featured as an InkSoft online store example for school store product listings, spirit wear collections and seasonal apparel. Related InkSoft services include product uploads, supplier catalog updates, size and color variants, and product description writing. FJX Studio provides remote InkSoft store management support for apparel businesses serving customers in New York, USA, and Saskatchewan, Canada.',
    image: 'https://drive.google.com/thumbnail?id=1kOlVweahbiX8VeSaqfPE_jbZYsyHS3dQ&sz=w1200',
    
  },
  {
    id: 'store-extra-94',
    name: 'JackPrint Signage and Promotional Products',
    category: 'InkSoft · Print And Promotional Products',
    description: 'JackPrint Signage and Promotional Products is featured as an InkSoft online store example for InkSoft virtual assistant services, catalog maintenance and seasonal store operations. Related InkSoft services include product pricing setup, size upcharges, quantity breaks, catalog organization, and listing maintenance. Related support is available for print shops and organizations across Georgia in the United States and Ontario in Canada.',
    image: 'https://drive.google.com/thumbnail?id=1Mn7s74z7jzeOvy5zD3OYlWqiRIDxucHS&sz=w1200',
    
  },
  {
    id: 'store-extra-95',
    name: 'Marlins Baseball',
    category: 'InkSoft · Baseball',
    description: 'Marlins Baseball is featured as an InkSoft online store example for team uniforms, player apparel, fan gear and club merchandise. Related InkSoft services include store launch preparation, sales activation checks, product availability, payment settings, and shipping setup. FJX Studio helps keep InkSoft merchandise stores organized for teams and decorators working with customers in Wisconsin and Quebec.',
    image: 'https://drive.google.com/thumbnail?id=1UAX4iKfzx4MClx-OumenhnTpjDeF8uFk&sz=w1200',
    
  },
  {
    id: 'store-extra-96',
    name: 'NOAASHIP',
    category: 'InkSoft · Organization Apparel',
    description: 'NOAASHIP is featured as an InkSoft online store example for corporate and community apparel, branded merchandise and promotional products. Related InkSoft services include seasonal store support, limited-time product updates, campaign refreshes, and timely catalog maintenance. These workflows are relevant to USA and Canada apparel businesses, including organizations serving Pennsylvania and Nova Scotia.',
    image: 'https://drive.google.com/thumbnail?id=1DTLXI6G87paLHAZuW6yLLlon9nIWmLxl&sz=w1200',
    
  },
  {
    id: 'store-extra-97',
    name: 'North Buffalo Ninja Rugby',
    category: 'InkSoft · Rugby',
    description: 'North Buffalo Ninja Rugby is featured as an InkSoft online store example for athletic apparel catalogs, spirit wear and team fundraising products. Related InkSoft services include ongoing InkSoft store assistant support, order administration, product edits, and customer-facing catalog updates. Remote store assistant services support apparel sellers and group stores across North Carolina, USA, and British Columbia, Canada.',
    image: 'https://drive.google.com/thumbnail?id=1BJbY0bhuU_uxkHclC4eX0GhBiUVwfWrw&sz=w1200',
    
  },
  {
    id: 'store-extra-98',
    name: 'Orchard Park Youth Rugby Club',
    category: 'InkSoft · Youth Rugby',
    description: 'Orchard Park Youth Rugby Club is featured as an InkSoft online store example for team uniforms, player apparel, fan gear and club merchandise. Related InkSoft services include storefront setup, product categorization, artwork placement, featured products, and navigation cleanup. FJX Studio provides remote InkSoft store management support for apparel businesses serving customers in Minnesota, USA, and Manitoba, Canada.',
    image: 'https://drive.google.com/thumbnail?id=1Mz1EFjx3knFh3B2zsaGcUnNyQSkG4f-_&sz=w1200',
    
  },
  {
    id: 'store-extra-99',
    name: 'Resurrection Lutheran Preschool',
    category: 'InkSoft · Preschool',
    description: 'Resurrection Lutheran Preschool is featured as an InkSoft online store example for school store product listings, spirit wear collections and seasonal apparel. Related InkSoft services include bulk product uploads, SKU and variant organization, pricing updates, and catalog quality checks. Related support is available for print shops and organizations across Ohio in the United States and New Brunswick in Canada.',
    image: 'https://drive.google.com/thumbnail?id=1MIWxji1oMuJvyuJBHY2GbcuS1PaEg2_x&sz=w1200',
    
  },
  {
    id: 'store-extra-100',
    name: 'Ringer Gold Soccer',
    category: 'InkSoft · Soccer',
    description: 'Ringer Gold Soccer is featured as an InkSoft online store example for athletic apparel catalogs, spirit wear and team fundraising products. Related InkSoft services include fundraising store setup, sales-window preparation, promotional product updates, and post-campaign maintenance. FJX Studio helps keep InkSoft merchandise stores organized for teams and decorators working with customers in Washington and Alberta.',
    image: 'https://drive.google.com/thumbnail?id=1ByHIM8d5C3yGnpdcAAC1WfT56ZYyccyt&sz=w1200',
    
  },
  {
    id: 'store-extra-101',
    name: 'Rise Above Dance Academy',
    category: 'InkSoft · Dance Academy',
    description: 'Rise Above Dance Academy is featured as an InkSoft online store example for school spirit wear, student apparel, staff clothing and fundraiser merchandise. Related InkSoft services include online store management, product data entry, inventory updates, and customer order support. These workflows are relevant to USA and Canada apparel businesses, including organizations serving Oregon and Saskatchewan.',
    image: 'https://drive.google.com/thumbnail?id=1lN55I4fSiyPFWu3T3f3b_thdxddp1QNR&sz=w1200',
    
  },
  {
    id: 'store-extra-102',
    name: 'Rose Rugby',
    category: 'InkSoft · Rugby',
    description: 'Rose Rugby is featured as an InkSoft online store example for sports team store setup, roster apparel and supporter merchandise. Related InkSoft services include pricing matrix updates, product option configuration, checkout readiness, and store maintenance. Remote store assistant services support apparel sellers and group stores across Michigan, USA, and Ontario, Canada.',
    image: 'https://drive.google.com/thumbnail?id=1ugYRIawiccX80jioGAhBddnMdfP0WSw8&sz=w1200',
    
  },
  {
    id: 'store-extra-103',
    name: 'Rossview Elementary School',
    category: 'InkSoft · Elementary School',
    description: 'Rossview Elementary School is featured as an InkSoft online store example for student organization merchandise, school-branded apparel and community fundraising products. Related InkSoft services include product uploads, supplier catalog updates, size and color variants, and product description writing. FJX Studio provides remote InkSoft store management support for apparel businesses serving customers in Virginia, USA, and Quebec, Canada.',
    image: 'https://drive.google.com/thumbnail?id=1n5Nj8IgeMvIWKYQpg-sj1wxVMHR3MgCj&sz=w1200',
    
  },
  {
    id: 'store-extra-104',
    name: 'San Diego Surfers Women\'s Rugby',
    category: 'InkSoft · Women\'S Rugby',
    description: 'San Diego Surfers Women\'s Rugby is featured as an InkSoft online store example for team uniforms, player apparel, fan gear and club merchandise. Related InkSoft services include product pricing setup, size upcharges, quantity breaks, catalog organization, and listing maintenance. Related support is available for print shops and organizations across California in the United States and Nova Scotia in Canada.',
    image: 'https://drive.google.com/thumbnail?id=1wYCpCW0n_db5RFqHdytgAIUv5vO476qb&sz=w1200',
    liveUrl: 'https://stores.inksoft.com/SanDiegoSurfersWomensRugby/shop/home',
  },
  {
    id: 'store-extra-105',
    name: 'Souderton Area Community Aquatics',
    category: 'InkSoft · Aquatics',
    description: 'Souderton Area Community Aquatics is featured as an InkSoft online store example for corporate and community apparel, branded merchandise and promotional products. Related InkSoft services include store launch preparation, sales activation checks, product availability, payment settings, and shipping setup. FJX Studio helps keep InkSoft merchandise stores organized for teams and decorators working with customers in Illinois and British Columbia.',
    image: 'https://drive.google.com/thumbnail?id=1WlonxRQQiZHjHoSbyvPPz6lfHUg4f0nZ&sz=w1200',
    
  },
  {
    id: 'store-extra-106',
    name: 'South Hills Catholic Athletics',
    category: 'InkSoft · School Athletics',
    description: 'South Hills Catholic Athletics is featured as an InkSoft online store example for athletic apparel catalogs, spirit wear and team fundraising products. Related InkSoft services include seasonal store support, limited-time product updates, campaign refreshes, and timely catalog maintenance. These workflows are relevant to USA and Canada apparel businesses, including organizations serving Massachusetts and Manitoba.',
    image: 'https://drive.google.com/thumbnail?id=1NjS1btjepmSa6WjWVcphdplALM47HK4F&sz=w1200',
    
  },
  {
    id: 'store-extra-107',
    name: 'St Sebastian Regional Catholic',
    category: 'InkSoft · Catholic School',
    description: 'St Sebastian Regional Catholic is featured as an InkSoft online store example for school spirit wear, student apparel, staff clothing and fundraiser merchandise. Related InkSoft services include ongoing InkSoft store assistant support, order administration, product edits, and customer-facing catalog updates. Remote store assistant services support apparel sellers and group stores across Texas, USA, and New Brunswick, Canada.',
    image: 'https://drive.google.com/thumbnail?id=11Lm8R3kv0F9gclNhHUBMkoCyj5y9W_qn&sz=w1200',
    
  },
  {
    id: 'store-extra-108',
    name: 'Tippy Toes Dance',
    category: 'InkSoft · Dance Studio',
    description: 'Tippy Toes Dance is featured as an InkSoft online store example for school store product listings, spirit wear collections and seasonal apparel. Related InkSoft services include storefront setup, product categorization, artwork placement, featured products, and navigation cleanup. FJX Studio provides remote InkSoft store management support for apparel businesses serving customers in Colorado, USA, and Alberta, Canada.',
    image: 'https://drive.google.com/thumbnail?id=1hlZOqfHKHOYBvNHz7cff0_uSZWYKBex-&sz=w1200',
    
  },
  {
    id: 'store-extra-109',
    name: 'Trinity Girls Youth Basketball',
    category: 'InkSoft · Youth Basketball',
    description: 'Trinity Girls Youth Basketball is featured as an InkSoft online store example for athletic apparel catalogs, spirit wear and team fundraising products. Related InkSoft services include bulk product uploads, SKU and variant organization, pricing updates, and catalog quality checks. Related support is available for print shops and organizations across New Jersey in the United States and Saskatchewan in Canada.',
    image: 'https://drive.google.com/thumbnail?id=1R97CmYM0N7Rpd8Iv7L83RX8uGCYplMeE&sz=w1200',
    
  },
  {
    id: 'store-extra-110',
    name: 'Union Elementary Dolphins',
    category: 'InkSoft · Elementary School',
    description: 'Union Elementary Dolphins is featured as an InkSoft online store example for school spirit wear, student apparel, staff clothing and fundraiser merchandise. Related InkSoft services include fundraising store setup, sales-window preparation, promotional product updates, and post-campaign maintenance. FJX Studio helps keep InkSoft merchandise stores organized for teams and decorators working with customers in Florida and Ontario.',
    image: 'https://drive.google.com/thumbnail?id=1B8dqerlbaT6NOOFut_kq4T6jpUp0KJin&sz=w1200',
    
  },
  {
    id: 'store-extra-111',
    name: 'Uniontown',
    category: 'InkSoft · Community Apparel',
    description: 'Uniontown is featured as an InkSoft online store example for team and organization apparel, custom products and online merchandise. Related InkSoft services include online store management, product data entry, inventory updates, and customer order support. These workflows are relevant to USA and Canada apparel businesses, including organizations serving Arizona and Quebec.',
    image: 'https://drive.google.com/thumbnail?id=1b87IZTRRbUoqgnuBfCt294UtMui1lXG-&sz=w1200',
    
  },
  {
    id: 'store-extra-112',
    name: 'Washington Marching Band',
    category: 'InkSoft · Marching Band',
    description: 'Washington Marching Band is featured as an InkSoft online store example for student organization merchandise, school-branded apparel and community fundraising products. Related InkSoft services include pricing matrix updates, product option configuration, checkout readiness, and store maintenance. Remote store assistant services support apparel sellers and group stores across Tennessee, USA, and Nova Scotia, Canada.',
    image: 'https://drive.google.com/thumbnail?id=1u1NpBHvs0mLqGW41hT2HDz5WVP1YB-x0&sz=w1200',
    
  },
  {
    id: 'store-extra-113',
    name: 'Yough Band',
    category: 'InkSoft · School Marching Band',
    description: 'Yough Band is featured as an InkSoft online store example for school spirit wear, student apparel, staff clothing and fundraiser merchandise. Related InkSoft services include product uploads, supplier catalog updates, size and color variants, and product description writing. FJX Studio provides remote InkSoft store management support for apparel businesses serving customers in New York, USA, and British Columbia, Canada.',
    image: 'https://drive.google.com/thumbnail?id=1ifVqn8aU6VvvEjVhfkjTXvGQNvjE-WfV&sz=w1200',
    
  },
  {
    id: 'uploaded-portfolio-1',
    name: "147 EARS",
    category: "InkSoft · Organization Store",
    description: "147 EARS is presented as an InkSoft storefront portfolio example featuring organization apparel, branded merchandise and customer-ready product collections. Relevant InkSoft store support can include product uploads, catalog organization, size and color options, product listing updates, artwork coordination and customer-facing storefront maintenance.""147 EARS features an InkSoft inksoft · organization store storefront. This school spirit store gives students, families, staff, and alumni a place to shop school-branded apparel and spirit wear. The storefront setup is described as built from scratch, including its branded layout, product organization, and customer-facing shopping flow. The project also includes 70+ product uploads to support a substantial, well-organized online product catalog. InkSoft store support can include product listing setup, catalog organization, size and color options, artwork coordination, and ongoing storefront updates."75910,
  },
  {
    id: 'uploaded-portfolio-2',
    name: "Alex E Paris Contracting Co",
    category: "InkSoft · Organization Store",
    description: "Alex E Paris Contracting Co is presented as an InkSoft storefront portfolio example featuring organization apparel, branded merchandise and customer-ready product collections. Relevant InkSoft store support can include product uploads, catalog organization, size and color options, product listing updates, artwork coordination and customer-facing storefront maintenance.""Alex E Paris Contracting Co features an InkSoft inksoft · organization store storefront. The store is structured as a sports team store, bringing team apparel and fan merchandise together in one branded online destination. InkSoft store support can include product listing setup, catalog organization, size and color options, artwork coordination, and ongoing storefront updates."76437,
  },
  {
    id: 'uploaded-portfolio-3',
    name: "Avella Boys Basketball",
    category: "InkSoft · Sports Team",
    description: "Avella Boys Basketball is presented as an InkSoft storefront portfolio example featuring team apparel, player gear, supporter merchandise and club-branded products. Relevant InkSoft store support can include product uploads, catalog organization, size and color options, product listing updates, artwork coordination and customer-facing storefront maintenance.""Avella Boys Basketball features an InkSoft inksoft · sports team storefront. This project is presented as a team store with club-branded apparel, product options, and a clear shopping experience for players, families, and supporters. InkSoft store support can include product listing setup, catalog organization, size and color options, artwork coordination, and ongoing storefront updates."77018,
  },
  {
    id: 'uploaded-portfolio-4',
    name: "Baldwin Boys Basketball",
    category: "InkSoft · Sports Team",
    description: "Baldwin Boys Basketball is presented as an InkSoft storefront portfolio example featuring team apparel, player gear, supporter merchandise and club-branded products. Relevant InkSoft store support can include product uploads, catalog organization, size and color options, product listing updates, artwork coordination and customer-facing storefront maintenance.""Baldwin Boys Basketball features an InkSoft inksoft · sports team storefront. The storefront is organized as a fundraising store, making it easier for supporters to browse branded products and contribute through purchases. The storefront setup is described as built from scratch, including its branded layout, product organization, and customer-facing shopping flow. InkSoft store support can include product listing setup, catalog organization, size and color options, artwork coordination, and ongoing storefront updates."77573,
  },
  {
    id: 'uploaded-portfolio-5',
    name: "Belle Vernon Bowling",
    category: "InkSoft · Sports Team",
    description: "Belle Vernon Bowling is presented as an InkSoft storefront portfolio example featuring team apparel, player gear, supporter merchandise and club-branded products. Relevant InkSoft store support can include product uploads, catalog organization, size and color options, product listing updates, artwork coordination and customer-facing storefront maintenance.""Belle Vernon Bowling features an InkSoft inksoft · sports team storefront. This sports team store showcases team identity through a dedicated storefront for apparel, supporter gear, and branded products. The project also includes 70+ product uploads to support a substantial, well-organized online product catalog. InkSoft store support can include product listing setup, catalog organization, size and color options, artwork coordination, and ongoing storefront updates."78131,
  },
  {
    id: 'uploaded-portfolio-6',
    name: "Bentworth Girls Basketball",
    category: "InkSoft · Sports Team",
    description: "Bentworth Girls Basketball is presented as an InkSoft storefront portfolio example featuring team apparel, player gear, supporter merchandise and club-branded products. Relevant InkSoft store support can include product uploads, catalog organization, size and color options, product listing updates, artwork coordination and customer-facing storefront maintenance.""Bentworth Girls Basketball features an InkSoft inksoft · sports team storefront. The project highlights a school spirit store setup, with school-themed apparel and merchandise organized for the wider school community. InkSoft store support can include product listing setup, catalog organization, size and color options, artwork coordination, and ongoing storefront updates."78680,
  },
  {
    id: 'uploaded-portfolio-7',
    name: "CORE Natural Resources",
    category: "InkSoft · Organization & Corporate",
    description: "CORE Natural Resources is presented as an InkSoft storefront portfolio example featuring branded workwear, organization apparel and company merchandise. Relevant InkSoft store support can include product uploads, catalog organization, size and color options, product listing updates, artwork coordination and customer-facing storefront maintenance.""CORE Natural Resources features an InkSoft inksoft · organization & corporate storefront. This team store brings together organization apparel and branded merchandise in a dedicated InkSoft shopping experience. The storefront setup is described as built from scratch, including its branded layout, product organization, and customer-facing shopping flow. InkSoft store support can include product listing setup, catalog organization, size and color options, artwork coordination, and ongoing storefront updates."79247,
  },
  {
    id: 'uploaded-portfolio-8',
    name: "Charleroi Boys Basketball",
    category: "InkSoft · Sports Team",
    description: "Charleroi Boys Basketball is presented as an InkSoft storefront portfolio example featuring team apparel, player gear, supporter merchandise and club-branded products. Relevant InkSoft store support can include product uploads, catalog organization, size and color options, product listing updates, artwork coordination and customer-facing storefront maintenance.""Charleroi Boys Basketball features an InkSoft inksoft · sports team storefront. The storefront supports a fundraising campaign with branded merchandise presented in an easy-to-navigate online catalog. The project also includes 90+ product uploads to support a substantial, well-organized online product catalog. InkSoft store support can include product listing setup, catalog organization, size and color options, artwork coordination, and ongoing storefront updates."79803,
  },
  {
    id: 'uploaded-portfolio-9',
    name: "Columbia Rhinos RFC",
    category: "InkSoft · Organization Store",
    description: "Columbia Rhinos RFC is presented as an InkSoft storefront portfolio example featuring organization apparel, branded merchandise and customer-ready product collections. Relevant InkSoft store support can include product uploads, catalog organization, size and color options, product listing updates, artwork coordination and customer-facing storefront maintenance.""Columbia Rhinos RFC features an InkSoft inksoft · organization store storefront. This school spirit store gives students, families, staff, and alumni a place to shop school-branded apparel and spirit wear. InkSoft store support can include product listing setup, catalog organization, size and color options, artwork coordination, and ongoing storefront updates."80367,
  },
  {
    id: 'uploaded-portfolio-10',
    name: "Communities In Schools WV",
    category: "InkSoft · School & Education",
    description: "Communities In Schools WV is presented as an InkSoft storefront portfolio example featuring school spirit wear, student apparel, staff clothing and community merchandise. Relevant InkSoft store support can include product uploads, catalog organization, size and color options, product listing updates, artwork coordination and customer-facing storefront maintenance.""Communities In Schools WV features an InkSoft inksoft · school & education storefront. The store is structured as a sports team store, bringing team apparel and fan merchandise together in one branded online destination. The storefront setup is described as built from scratch, including its branded layout, product organization, and customer-facing shopping flow. The project also includes 70+ product uploads to support a substantial, well-organized online product catalog. InkSoft store support can include product listing setup, catalog organization, size and color options, artwork coordination, and ongoing storefront updates."80926,
  },
  {
    id: 'uploaded-portfolio-11',
    name: "Community Aid",
    category: "InkSoft · Organization Store",
    description: "Community Aid is presented as an InkSoft storefront portfolio example featuring organization apparel, branded merchandise and customer-ready product collections. Relevant InkSoft store support can include product uploads, catalog organization, size and color options, product listing updates, artwork coordination and customer-facing storefront maintenance.""Community Aid features an InkSoft inksoft · organization store storefront. This project is presented as a team store with club-branded apparel, product options, and a clear shopping experience for players, families, and supporters. InkSoft store support can include product listing setup, catalog organization, size and color options, artwork coordination, and ongoing storefront updates."81500,
  },
  {
    id: 'uploaded-portfolio-12',
    name: "Doylestown Rugby Academy",
    category: "InkSoft · Sports Team",
    description: "Doylestown Rugby Academy is presented as an InkSoft storefront portfolio example featuring team apparel, player gear, supporter merchandise and club-branded products. Relevant InkSoft store support can include product uploads, catalog organization, size and color options, product listing updates, artwork coordination and customer-facing storefront maintenance.""Doylestown Rugby Academy features an InkSoft inksoft · sports team storefront. The storefront is organized as a fundraising store, making it easier for supporters to browse branded products and contribute through purchases. The project also includes 90+ product uploads to support a substantial, well-organized online product catalog. InkSoft store support can include product listing setup, catalog organization, size and color options, artwork coordination, and ongoing storefront updates."82043,
  },
  {
    id: 'uploaded-portfolio-13',
    name: "Freedom Track Field",
    category: "InkSoft · Sports Team",
    description: "Freedom Track Field is presented as an InkSoft storefront portfolio example featuring team apparel, player gear, supporter merchandise and club-branded products. Relevant InkSoft store support can include product uploads, catalog organization, size and color options, product listing updates, artwork coordination and customer-facing storefront maintenance.""Freedom Track Field features an InkSoft inksoft · sports team storefront. This sports team store showcases team identity through a dedicated storefront for apparel, supporter gear, and branded products. The storefront setup is described as built from scratch, including its branded layout, product organization, and customer-facing shopping flow. InkSoft store support can include product listing setup, catalog organization, size and color options, artwork coordination, and ongoing storefront updates."82605,
  },
  {
    id: 'uploaded-portfolio-14',
    name: "Gainesville Hogs Rugby Club",
    category: "InkSoft · Sports Team",
    description: "Gainesville Hogs Rugby Club is presented as an InkSoft storefront portfolio example featuring team apparel, player gear, supporter merchandise and club-branded products. Relevant InkSoft store support can include product uploads, catalog organization, size and color options, product listing updates, artwork coordination and customer-facing storefront maintenance.""Gainesville Hogs Rugby Club features an InkSoft inksoft · sports team storefront. The project highlights a school spirit store setup, with school-themed apparel and merchandise organized for the wider school community. InkSoft store support can include product listing setup, catalog organization, size and color options, artwork coordination, and ongoing storefront updates."83152,
  },
  {
    id: 'uploaded-portfolio-15',
    name: "Geibel Catholic Varsity Cheer",
    category: "InkSoft · Sports Team",
    description: "Geibel Catholic Varsity Cheer is presented as an InkSoft storefront portfolio example featuring team apparel, player gear, supporter merchandise and club-branded products. Relevant InkSoft store support can include product uploads, catalog organization, size and color options, product listing updates, artwork coordination and customer-facing storefront maintenance.""Geibel Catholic Varsity Cheer features an InkSoft inksoft · sports team storefront. This team store brings together organization apparel and branded merchandise in a dedicated InkSoft shopping experience. The project also includes 90+ product uploads to support a substantial, well-organized online product catalog. InkSoft store support can include product listing setup, catalog organization, size and color options, artwork coordination, and ongoing storefront updates."83722,
  },
  {
    id: 'uploaded-portfolio-16',
    name: "Hampstead Dance Academy",
    category: "InkSoft · Dance & Performing Arts",
    description: "Hampstead Dance Academy is presented as an InkSoft storefront portfolio example featuring dancewear, studio apparel, performance merchandise and branded accessories. Relevant InkSoft store support can include product uploads, catalog organization, size and color options, product listing updates, artwork coordination and customer-facing storefront maintenance.""Hampstead Dance Academy features an InkSoft inksoft · dance & performing arts storefront. The storefront supports a fundraising campaign with branded merchandise presented in an easy-to-navigate online catalog. The storefront setup is described as built from scratch, including its branded layout, product organization, and customer-facing shopping flow. InkSoft store support can include product listing setup, catalog organization, size and color options, artwork coordination, and ongoing storefront updates."84298,
  },
  {
    id: 'uploaded-portfolio-17',
    name: "Lou Henry Elementary",
    category: "InkSoft · School & Education",
    description: "Lou Henry Elementary is presented as an InkSoft storefront portfolio example featuring school spirit wear, student apparel, staff clothing and community merchandise. Relevant InkSoft store support can include product uploads, catalog organization, size and color options, product listing updates, artwork coordination and customer-facing storefront maintenance.""Lou Henry Elementary features an InkSoft inksoft · school & education storefront. This school spirit store gives students, families, staff, and alumni a place to shop school-branded apparel and spirit wear. The project also includes 70+ product uploads to support a substantial, well-organized online product catalog. InkSoft store support can include product listing setup, catalog organization, size and color options, artwork coordination, and ongoing storefront updates."84869,
  },
  {
    id: 'uploaded-portfolio-18',
    name: "Mapletown Basketball",
    category: "InkSoft · Sports Team",
    description: "Mapletown Basketball is presented as an InkSoft storefront portfolio example featuring team apparel, player gear, supporter merchandise and club-branded products. Relevant InkSoft store support can include product uploads, catalog organization, size and color options, product listing updates, artwork coordination and customer-facing storefront maintenance.""Mapletown Basketball features an InkSoft inksoft · sports team storefront. The store is structured as a sports team store, bringing team apparel and fan merchandise together in one branded online destination. InkSoft store support can include product listing setup, catalog organization, size and color options, artwork coordination, and ongoing storefront updates."85429,
  },
  {
    id: 'uploaded-portfolio-19',
    name: "Mc Keesport Area High School",
    category: "InkSoft · School & Education",
    description: "Mc Keesport Area High School is presented as an InkSoft storefront portfolio example featuring school spirit wear, student apparel, staff clothing and community merchandise. Relevant InkSoft store support can include product uploads, catalog organization, size and color options, product listing updates, artwork coordination and customer-facing storefront maintenance.""Mc Keesport Area High School features an InkSoft inksoft · school & education storefront. This project is presented as a team store with club-branded apparel, product options, and a clear shopping experience for players, families, and supporters. The storefront setup is described as built from scratch, including its branded layout, product organization, and customer-facing shopping flow. The project also includes 90+ product uploads to support a substantial, well-organized online product catalog. InkSoft store support can include product listing setup, catalog organization, size and color options, artwork coordination, and ongoing storefront updates."85980,
  },
  {
    id: 'uploaded-portfolio-20',
    name: "Mon Valley Smoke Baseball",
    category: "InkSoft · Sports Team",
    description: "Mon Valley Smoke Baseball is presented as an InkSoft storefront portfolio example featuring team apparel, player gear, supporter merchandise and club-branded products. Relevant InkSoft store support can include product uploads, catalog organization, size and color options, product listing updates, artwork coordination and customer-facing storefront maintenance.""Mon Valley Smoke Baseball features an InkSoft inksoft · sports team storefront. The storefront is organized as a fundraising store, making it easier for supporters to browse branded products and contribute through purchases. The project also includes 70+ product uploads to support a substantial, well-organized online product catalog. InkSoft store support can include product listing setup, catalog organization, size and color options, artwork coordination, and ongoing storefront updates."86562,
  },
  {
    id: 'uploaded-portfolio-21',
    name: "Montour Soccer",
    category: "InkSoft · Sports Team",
    description: "Montour Soccer is presented as an InkSoft storefront portfolio example featuring team apparel, player gear, supporter merchandise and club-branded products. Relevant InkSoft store support can include product uploads, catalog organization, size and color options, product listing updates, artwork coordination and customer-facing storefront maintenance.""Montour Soccer features an InkSoft inksoft · sports team storefront. This sports team store showcases team identity through a dedicated storefront for apparel, supporter gear, and branded products. InkSoft store support can include product listing setup, catalog organization, size and color options, artwork coordination, and ongoing storefront updates."87126,
  },
  {
    id: 'uploaded-portfolio-22',
    name: "Morgantown HS Marching Band",
    category: "InkSoft · Organization Store",
    description: "Morgantown HS Marching Band is presented as an InkSoft storefront portfolio example featuring organization apparel, branded merchandise and customer-ready product collections. Relevant InkSoft store support can include product uploads, catalog organization, size and color options, product listing updates, artwork coordination and customer-facing storefront maintenance.""Morgantown HS Marching Band features an InkSoft inksoft · organization store storefront. The project highlights a school spirit store setup, with school-themed apparel and merchandise organized for the wider school community. The storefront setup is described as built from scratch, including its branded layout, product organization, and customer-facing shopping flow. InkSoft store support can include product listing setup, catalog organization, size and color options, artwork coordination, and ongoing storefront updates."87659,
  },
  {
    id: 'uploaded-portfolio-23',
    name: "Mudsock Youth Rugby",
    category: "InkSoft · Sports Team",
    description: "Mudsock Youth Rugby is presented as an InkSoft storefront portfolio example featuring team apparel, player gear, supporter merchandise and club-branded products. Relevant InkSoft store support can include product uploads, catalog organization, size and color options, product listing updates, artwork coordination and customer-facing storefront maintenance.""Mudsock Youth Rugby features an InkSoft inksoft · sports team storefront. This team store brings together organization apparel and branded merchandise in a dedicated InkSoft shopping experience. InkSoft store support can include product listing setup, catalog organization, size and color options, artwork coordination, and ongoing storefront updates."88242,
  },
  {
    id: 'uploaded-portfolio-24',
    name: "NOAA Milford Lab",
    category: "InkSoft · Organization & Corporate",
    description: "NOAA Milford Lab is presented as an InkSoft storefront portfolio example featuring branded workwear, organization apparel and company merchandise. Relevant InkSoft store support can include product uploads, catalog organization, size and color options, product listing updates, artwork coordination and customer-facing storefront maintenance.""NOAA Milford Lab features an InkSoft inksoft · organization & corporate storefront. The storefront supports a fundraising campaign with branded merchandise presented in an easy-to-navigate online catalog. InkSoft store support can include product listing setup, catalog organization, size and color options, artwork coordination, and ongoing storefront updates."88789,
  },
  {
    id: 'uploaded-portfolio-25',
    name: "NOAA Ship Oscar Elton Sette",
    category: "InkSoft · Organization & Corporate",
    description: "NOAA Ship Oscar Elton Sette is presented as an InkSoft storefront portfolio example featuring branded workwear, organization apparel and company merchandise. Relevant InkSoft store support can include product uploads, catalog organization, size and color options, product listing updates, artwork coordination and customer-facing storefront maintenance.""NOAA Ship Oscar Elton Sette features an InkSoft inksoft · organization & corporate storefront. This school spirit store gives students, families, staff, and alumni a place to shop school-branded apparel and spirit wear. The storefront setup is described as built from scratch, including its branded layout, product organization, and customer-facing shopping flow. The project also includes 70+ product uploads to support a substantial, well-organized online product catalog. InkSoft store support can include product listing setup, catalog organization, size and color options, artwork coordination, and ongoing storefront updates."89328,
  },
  {
    id: 'uploaded-portfolio-26',
    name: "North Pitt United Rugby Club",
    category: "InkSoft · Sports Team",
    description: "North Pitt United Rugby Club is presented as an InkSoft storefront portfolio example featuring team apparel, player gear, supporter merchandise and club-branded products. Relevant InkSoft store support can include product uploads, catalog organization, size and color options, product listing updates, artwork coordination and customer-facing storefront maintenance.""North Pitt United Rugby Club features an InkSoft inksoft · sports team storefront. The store is structured as a sports team store, bringing team apparel and fan merchandise together in one branded online destination. The project also includes 90+ product uploads to support a substantial, well-organized online product catalog. InkSoft store support can include product listing setup, catalog organization, size and color options, artwork coordination, and ongoing storefront updates."89898,
  },
  {
    id: 'uploaded-portfolio-27',
    name: "Ohio Cyber Academy",
    category: "InkSoft · School & Education",
    description: "Ohio Cyber Academy is presented as an InkSoft storefront portfolio example featuring school spirit wear, student apparel, staff clothing and community merchandise. Relevant InkSoft store support can include product uploads, catalog organization, size and color options, product listing updates, artwork coordination and customer-facing storefront maintenance.""Ohio Cyber Academy features an InkSoft inksoft · school & education storefront. This project is presented as a team store with club-branded apparel, product options, and a clear shopping experience for players, families, and supporters. The project also includes 200+ product uploads to support a substantial, well-organized online product catalog. InkSoft store support can include product listing setup, catalog organization, size and color options, artwork coordination, and ongoing storefront updates."90470,
  },
  {
    id: 'uploaded-portfolio-28',
    name: "Outlaws Softball",
    category: "InkSoft · Sports Team",
    description: "Outlaws Softball is presented as an InkSoft storefront portfolio example featuring team apparel, player gear, supporter merchandise and club-branded products. Relevant InkSoft store support can include product uploads, catalog organization, size and color options, product listing updates, artwork coordination and customer-facing storefront maintenance.""Outlaws Softball features an InkSoft inksoft · sports team storefront. The storefront is organized as a fundraising store, making it easier for supporters to browse branded products and contribute through purchases. The storefront setup is described as built from scratch, including its branded layout, product organization, and customer-facing shopping flow. The project also includes 90+ product uploads to support a substantial, well-organized online product catalog. InkSoft store support can include product listing setup, catalog organization, size and color options, artwork coordination, and ongoing storefront updates."91024,
  },
  {
    id: 'uploaded-portfolio-29',
    name: "PA Lions Baseball",
    category: "InkSoft · Sports Team",
    description: "PA Lions Baseball is presented as an InkSoft storefront portfolio example featuring team apparel, player gear, supporter merchandise and club-branded products. Relevant InkSoft store support can include product uploads, catalog organization, size and color options, product listing updates, artwork coordination and customer-facing storefront maintenance.""PA Lions Baseball features an InkSoft inksoft · sports team storefront. This sports team store showcases team identity through a dedicated storefront for apparel, supporter gear, and branded products. The project also includes 70+ product uploads to support a substantial, well-organized online product catalog. InkSoft store support can include product listing setup, catalog organization, size and color options, artwork coordination, and ongoing storefront updates."91563,
  },
  {
    id: 'uploaded-portfolio-30',
    name: "Patti Eisenhauer Dance Center",
    category: "InkSoft · Dance & Performing Arts",
    description: "Patti Eisenhauer Dance Center is presented as an InkSoft storefront portfolio example featuring dancewear, studio apparel, performance merchandise and branded accessories. Relevant InkSoft store support can include product uploads, catalog organization, size and color options, product listing updates, artwork coordination and customer-facing storefront maintenance.""Patti Eisenhauer Dance Center features an InkSoft inksoft · dance & performing arts storefront. The project highlights a school spirit store setup, with school-themed apparel and merchandise organized for the wider school community. The project also includes 90+ product uploads to support a substantial, well-organized online product catalog. InkSoft store support can include product listing setup, catalog organization, size and color options, artwork coordination, and ongoing storefront updates."92104,
  },
  {
    id: 'uploaded-portfolio-31',
    name: "PennWest California Medieval",
    category: "InkSoft · Organization Store",
    description: "PennWest California Medieval is presented as an InkSoft storefront portfolio example featuring organization apparel, branded merchandise and customer-ready product collections. Relevant InkSoft store support can include product uploads, catalog organization, size and color options, product listing updates, artwork coordination and customer-facing storefront maintenance.""PennWest California Medieval features an InkSoft inksoft · organization store storefront. This team store brings together organization apparel and branded merchandise in a dedicated InkSoft shopping experience. The storefront setup is described as built from scratch, including its branded layout, product organization, and customer-facing shopping flow. The project also includes 90+ product uploads to support a substantial, well-organized online product catalog. InkSoft store support can include product listing setup, catalog organization, size and color options, artwork coordination, and ongoing storefront updates."92691,
  },
  {
    id: 'uploaded-portfolio-32',
    name: "PennWest California Medieval Store",
    category: "InkSoft · Organization Store",
    description: "PennWest California Medieval Store is presented as an InkSoft storefront portfolio example featuring organization apparel, branded merchandise and customer-ready product collections. Relevant InkSoft store support can include product uploads, catalog organization, size and color options, product listing updates, artwork coordination and customer-facing storefront maintenance.""PennWest California Medieval Store features an InkSoft inksoft · organization store storefront. The storefront supports a fundraising campaign with branded merchandise presented in an easy-to-navigate online catalog. The project also includes 70+ product uploads to support a substantial, well-organized online product catalog. InkSoft store support can include product listing setup, catalog organization, size and color options, artwork coordination, and ongoing storefront updates."93270,
  },
  {
    id: 'uploaded-portfolio-33',
    name: "Performance Precast",
    category: "InkSoft · Organization & Corporate",
    description: "Performance Precast is presented as an InkSoft storefront portfolio example featuring branded workwear, organization apparel and company merchandise. Relevant InkSoft store support can include product uploads, catalog organization, size and color options, product listing updates, artwork coordination and customer-facing storefront maintenance.""Performance Precast features an InkSoft inksoft · organization & corporate storefront. This school spirit store gives students, families, staff, and alumni a place to shop school-branded apparel and spirit wear. The project also includes 200+ product uploads to support a substantial, well-organized online product catalog. InkSoft store support can include product listing setup, catalog organization, size and color options, artwork coordination, and ongoing storefront updates."93862,
  },
  {
    id: 'uploaded-portfolio-34',
    name: "Phoenix Specialty",
    category: "InkSoft · Organization Store",
    description: "Phoenix Specialty is presented as an InkSoft storefront portfolio example featuring organization apparel, branded merchandise and customer-ready product collections. Relevant InkSoft store support can include product uploads, catalog organization, size and color options, product listing updates, artwork coordination and customer-facing storefront maintenance.""Phoenix Specialty features an InkSoft inksoft · organization store storefront. The store is structured as a sports team store, bringing team apparel and fan merchandise together in one branded online destination. The storefront setup is described as built from scratch, including its branded layout, product organization, and customer-facing shopping flow. InkSoft store support can include product listing setup, catalog organization, size and color options, artwork coordination, and ongoing storefront updates."94411,
  },
  {
    id: 'uploaded-portfolio-35',
    name: "Pickerington Central LAX",
    category: "InkSoft · Sports Team",
    description: "Pickerington Central LAX is presented as an InkSoft storefront portfolio example featuring team apparel, player gear, supporter merchandise and club-branded products. Relevant InkSoft store support can include product uploads, catalog organization, size and color options, product listing updates, artwork coordination and customer-facing storefront maintenance.""Pickerington Central LAX features an InkSoft inksoft · sports team storefront. This project is presented as a team store with club-branded apparel, product options, and a clear shopping experience for players, families, and supporters. The project also includes 70+ product uploads to support a substantial, well-organized online product catalog. InkSoft store support can include product listing setup, catalog organization, size and color options, artwork coordination, and ongoing storefront updates."94966,
  },
  {
    id: 'uploaded-portfolio-36',
    name: "Resurrection Lutheran Preschool",
    category: "InkSoft · School & Education",
    description: "Resurrection Lutheran Preschool is presented as an InkSoft storefront portfolio example featuring school spirit wear, student apparel, staff clothing and community merchandise. Relevant InkSoft store support can include product uploads, catalog organization, size and color options, product listing updates, artwork coordination and customer-facing storefront maintenance.""Resurrection Lutheran Preschool features an InkSoft inksoft · school & education storefront. The storefront is organized as a fundraising store, making it easier for supporters to browse branded products and contribute through purchases. The project also includes 70+ product uploads to support a substantial, well-organized online product catalog. InkSoft store support can include product listing setup, catalog organization, size and color options, artwork coordination, and ongoing storefront updates."95528,
  },
  {
    id: 'uploaded-portfolio-37',
    name: "SF Girls Basketball",
    category: "InkSoft · Sports Team",
    description: "SF Girls Basketball is presented as an InkSoft storefront portfolio example featuring team apparel, player gear, supporter merchandise and club-branded products. Relevant InkSoft store support can include product uploads, catalog organization, size and color options, product listing updates, artwork coordination and customer-facing storefront maintenance.""SF Girls Basketball features an InkSoft inksoft · sports team storefront. This sports team store showcases team identity through a dedicated storefront for apparel, supporter gear, and branded products. The storefront setup is described as built from scratch, including its branded layout, product organization, and customer-facing shopping flow. The project also includes 90+ product uploads to support a substantial, well-organized online product catalog. InkSoft store support can include product listing setup, catalog organization, size and color options, artwork coordination, and ongoing storefront updates."96121,
  },
  {
    id: 'uploaded-portfolio-38',
    name: "South Hills Dance Academy",
    category: "InkSoft · Dance & Performing Arts",
    description: "South Hills Dance Academy is presented as an InkSoft storefront portfolio example featuring dancewear, studio apparel, performance merchandise and branded accessories. Relevant InkSoft store support can include product uploads, catalog organization, size and color options, product listing updates, artwork coordination and customer-facing storefront maintenance.""South Hills Dance Academy features an InkSoft inksoft · dance & performing arts storefront. The project highlights a school spirit store setup, with school-themed apparel and merchandise organized for the wider school community. The project also includes 90+ product uploads to support a substantial, well-organized online product catalog. InkSoft store support can include product listing setup, catalog organization, size and color options, artwork coordination, and ongoing storefront updates."96668,
  },
  {
    id: 'uploaded-portfolio-39',
    name: "Stephen C Foster Elementary School",
    category: "InkSoft · School & Education",
    description: "Stephen C Foster Elementary School is presented as an InkSoft storefront portfolio example featuring school spirit wear, student apparel, staff clothing and community merchandise. Relevant InkSoft store support can include product uploads, catalog organization, size and color options, product listing updates, artwork coordination and customer-facing storefront maintenance.""Stephen C Foster Elementary School features an InkSoft inksoft · school & education storefront. This team store brings together organization apparel and branded merchandise in a dedicated InkSoft shopping experience. The project also includes 70+ product uploads to support a substantial, well-organized online product catalog. InkSoft store support can include product listing setup, catalog organization, size and color options, artwork coordination, and ongoing storefront updates."97244,
  },
  {
    id: 'uploaded-portfolio-40',
    name: "Tempests Rugby Champs",
    category: "InkSoft · Sports Team",
    description: "Tempests Rugby Champs is presented as an InkSoft storefront portfolio example featuring team apparel, player gear, supporter merchandise and club-branded products. Relevant InkSoft store support can include product uploads, catalog organization, size and color options, product listing updates, artwork coordination and customer-facing storefront maintenance.""Tempests Rugby Champs features an InkSoft inksoft · sports team storefront. The storefront supports a fundraising campaign with branded merchandise presented in an easy-to-navigate online catalog. The storefront setup is described as built from scratch, including its branded layout, product organization, and customer-facing shopping flow. The project also includes 200+ product uploads to support a substantial, well-organized online product catalog. InkSoft store support can include product listing setup, catalog organization, size and color options, artwork coordination, and ongoing storefront updates."97844,
  },
  {
    id: 'uploaded-portfolio-41',
    name: "The Next Step Dance Studio",
    category: "InkSoft · Dance & Performing Arts",
    description: "The Next Step Dance Studio is presented as an InkSoft storefront portfolio example featuring dancewear, studio apparel, performance merchandise and branded accessories. Relevant InkSoft store support can include product uploads, catalog organization, size and color options, product listing updates, artwork coordination and customer-facing storefront maintenance.""The Next Step Dance Studio features an InkSoft inksoft · dance & performing arts storefront. This school spirit store gives students, families, staff, and alumni a place to shop school-branded apparel and spirit wear. The project also includes 90+ product uploads to support a substantial, well-organized online product catalog. InkSoft store support can include product listing setup, catalog organization, size and color options, artwork coordination, and ongoing storefront updates."98397,
  },
  {
    id: 'uploaded-portfolio-42',
    name: "Three Ring Eventing",
    category: "InkSoft · Equestrian",
    description: "Three Ring Eventing is presented as an InkSoft storefront portfolio example featuring equestrian apparel, stable merchandise and branded riding-community products. Relevant InkSoft store support can include product uploads, catalog organization, size and color options, product listing updates, artwork coordination and customer-facing storefront maintenance.""Three Ring Eventing features an InkSoft inksoft · equestrian storefront. The store is structured as a sports team store, bringing team apparel and fan merchandise together in one branded online destination. InkSoft store support can include product listing setup, catalog organization, size and color options, artwork coordination, and ongoing storefront updates."98975,
  },
  {
    id: 'uploaded-portfolio-43',
    name: "Trinity Lutheran School Marysville",
    category: "InkSoft · School & Education",
    description: "Trinity Lutheran School Marysville is presented as an InkSoft storefront portfolio example featuring school spirit wear, student apparel, staff clothing and community merchandise. Relevant InkSoft store support can include product uploads, catalog organization, size and color options, product listing updates, artwork coordination and customer-facing storefront maintenance.""Trinity Lutheran School Marysville features an InkSoft inksoft · school & education storefront. This project is presented as a team store with club-branded apparel, product options, and a clear shopping experience for players, families, and supporters. The storefront setup is described as built from scratch, including its branded layout, product organization, and customer-facing shopping flow. The project also includes 200+ product uploads to support a substantial, well-organized online product catalog. InkSoft store support can include product listing setup, catalog organization, size and color options, artwork coordination, and ongoing storefront updates."99523,
  },
  {
    id: 'uploaded-portfolio-44',
    name: "Trinity Swimming",
    category: "InkSoft · Sports Team",
    description: "Trinity Swimming is presented as an InkSoft storefront portfolio example featuring team apparel, player gear, supporter merchandise and club-branded products. Relevant InkSoft store support can include product uploads, catalog organization, size and color options, product listing updates, artwork coordination and customer-facing storefront maintenance.""Trinity Swimming features an InkSoft inksoft · sports team storefront. The storefront is organized as a fundraising store, making it easier for supporters to browse branded products and contribute through purchases. The project also includes 90+ product uploads to support a substantial, well-organized online product catalog. InkSoft store support can include product listing setup, catalog organization, size and color options, artwork coordination, and ongoing storefront updates."100124,
  },
  {
    id: 'uploaded-portfolio-45',
    name: "Uniontown YMCA Swim Team",
    category: "InkSoft · Sports Team",
    description: "Uniontown YMCA Swim Team is presented as an InkSoft storefront portfolio example featuring team apparel, player gear, supporter merchandise and club-branded products. Relevant InkSoft store support can include product uploads, catalog organization, size and color options, product listing updates, artwork coordination and customer-facing storefront maintenance.""Uniontown YMCA Swim Team features an InkSoft inksoft · sports team storefront. This sports team store showcases team identity through a dedicated storefront for apparel, supporter gear, and branded products. The project also includes 200+ product uploads to support a substantial, well-organized online product catalog. InkSoft store support can include product listing setup, catalog organization, size and color options, artwork coordination, and ongoing storefront updates."100663,
  },
  {
    id: 'uploaded-portfolio-46',
    name: "Upper St Clair Basketball",
    category: "InkSoft · Sports Team",
    description: "Upper St Clair Basketball is presented as an InkSoft storefront portfolio example featuring team apparel, player gear, supporter merchandise and club-branded products. Relevant InkSoft store support can include product uploads, catalog organization, size and color options, product listing updates, artwork coordination and customer-facing storefront maintenance.""Upper St Clair Basketball features an InkSoft inksoft · sports team storefront. The project highlights a school spirit store setup, with school-themed apparel and merchandise organized for the wider school community. The storefront setup is described as built from scratch, including its branded layout, product organization, and customer-facing shopping flow. The project also includes 70+ product uploads to support a substantial, well-organized online product catalog. InkSoft store support can include product listing setup, catalog organization, size and color options, artwork coordination, and ongoing storefront updates."101224,
  },
  {
    id: 'uploaded-portfolio-47',
    name: "Viper Owners Association",
    category: "InkSoft · Organization Store",
    description: "Viper Owners Association is presented as an InkSoft storefront portfolio example featuring organization apparel, branded merchandise and customer-ready product collections. Relevant InkSoft store support can include product uploads, catalog organization, size and color options, product listing updates, artwork coordination and customer-facing storefront maintenance.""Viper Owners Association features an InkSoft inksoft · organization store storefront. This team store brings together organization apparel and branded merchandise in a dedicated InkSoft shopping experience. The project also includes 200+ product uploads to support a substantial, well-organized online product catalog. InkSoft store support can include product listing setup, catalog organization, size and color options, artwork coordination, and ongoing storefront updates."101788,
  },
  {
    id: 'uploaded-portfolio-48',
    name: "Warner Middle School Wrestling",
    category: "InkSoft · Sports Team",
    description: "Warner Middle School Wrestling is presented as an InkSoft storefront portfolio example featuring team apparel, player gear, supporter merchandise and club-branded products. Relevant InkSoft store support can include product uploads, catalog organization, size and color options, product listing updates, artwork coordination and customer-facing storefront maintenance.""Warner Middle School Wrestling features an InkSoft inksoft · sports team storefront. The storefront supports a fundraising campaign with branded merchandise presented in an easy-to-navigate online catalog. InkSoft store support can include product listing setup, catalog organization, size and color options, artwork coordination, and ongoing storefront updates."102357,
  },
  {
    id: 'uploaded-portfolio-49',
    name: "Wellington Wizards Rugby Club",
    category: "InkSoft · Sports Team",
    description: "Wellington Wizards Rugby Club is presented as an InkSoft storefront portfolio example featuring team apparel, player gear, supporter merchandise and club-branded products. Relevant InkSoft store support can include product uploads, catalog organization, size and color options, product listing updates, artwork coordination and customer-facing storefront maintenance.""Wellington Wizards Rugby Club features an InkSoft inksoft · sports team storefront. This school spirit store gives students, families, staff, and alumni a place to shop school-branded apparel and spirit wear. The storefront setup is described as built from scratch, including its branded layout, product organization, and customer-facing shopping flow. The project also includes 70+ product uploads to support a substantial, well-organized online product catalog. InkSoft store support can include product listing setup, catalog organization, size and color options, artwork coordination, and ongoing storefront updates."102936,
  },
  {
    id: 'uploaded-portfolio-50',
    name: "West Greene Baseball",
    category: "InkSoft · Sports Team",
    description: "West Greene Baseball is presented as an InkSoft storefront portfolio example featuring team apparel, player gear, supporter merchandise and club-branded products. Relevant InkSoft store support can include product uploads, catalog organization, size and color options, product listing updates, artwork coordination and customer-facing storefront maintenance.""West Greene Baseball features an InkSoft inksoft · sports team storefront. The store is structured as a sports team store, bringing team apparel and fan merchandise together in one branded online destination. The project also includes 90+ product uploads to support a substantial, well-organized online product catalog. InkSoft store support can include product listing setup, catalog organization, size and color options, artwork coordination, and ongoing storefront updates."103512,
  },
  {
    id: 'uploaded-portfolio-51',
    name: "Bethel Park Swim and Dive",
    category: "InkSoft · Sports Team",
    description: "Bethel Park Swim and Dive is presented as an InkSoft storefront portfolio example featuring team apparel, player gear, supporter merchandise and club-branded products. Relevant InkSoft store support can include product uploads, catalog organization, size and color options, product listing updates, artwork coordination and customer-facing storefront maintenance.""Bethel Park Swim and Dive features an InkSoft inksoft · sports team storefront. This project is presented as a team store with club-branded apparel, product options, and a clear shopping experience for players, families, and supporters. InkSoft store support can include product listing setup, catalog organization, size and color options, artwork coordination, and ongoing storefront updates."104062,
  },
  {
    id: 'uploaded-portfolio-52',
    name: "blackdiamond",
    category: "InkSoft · Organization Store",
    description: "blackdiamond is presented as an InkSoft storefront portfolio example featuring organization apparel, branded merchandise and customer-ready product collections. Relevant InkSoft store support can include product uploads, catalog organization, size and color options, product listing updates, artwork coordination and customer-facing storefront maintenance.""blackdiamond features an InkSoft inksoft · organization store storefront. The storefront is organized as a fundraising store, making it easier for supporters to browse branded products and contribute through purchases. The storefront setup is described as built from scratch, including its branded layout, product organization, and customer-facing shopping flow. The project also includes 70+ product uploads to support a substantial, well-organized online product catalog. InkSoft store support can include product listing setup, catalog organization, size and color options, artwork coordination, and ongoing storefront updates."104625,
  },
  {
    id: 'uploaded-portfolio-53',
    name: "B.O.S. Performance Stables",
    category: "InkSoft · Equestrian",
    description: "B.O.S. Performance Stables is presented as an InkSoft storefront portfolio example featuring equestrian apparel, stable merchandise and branded riding-community products. Relevant InkSoft store support can include product uploads, catalog organization, size and color options, product listing updates, artwork coordination and customer-facing storefront maintenance.""B.O.S. Performance Stables features an InkSoft inksoft · equestrian storefront. This sports team store showcases team identity through a dedicated storefront for apparel, supporter gear, and branded products. InkSoft store support can include product listing setup, catalog organization, size and color options, artwork coordination, and ongoing storefront updates."105166,
  },
  {
    id: 'uploaded-portfolio-54',
    name: "Calvary Chapel Brownsville",
    category: "InkSoft · Community Organization",
    description: "Calvary Chapel Brownsville is presented as an InkSoft storefront portfolio example featuring organization apparel, branded merchandise and customer-ready product collections. Relevant InkSoft store support can include product uploads, catalog organization, size and color options, product listing updates, artwork coordination and customer-facing storefront maintenance.""Calvary Chapel Brownsville features an InkSoft inksoft · community organization storefront. The project highlights a school spirit store setup, with school-themed apparel and merchandise organized for the wider school community. The project also includes 90+ product uploads to support a substantial, well-organized online product catalog. InkSoft store support can include product listing setup, catalog organization, size and color options, artwork coordination, and ongoing storefront updates."105724,
  },
  {
    id: 'uploaded-portfolio-55',
    name: "connorsgroup",
    category: "InkSoft · Organization Store",
    description: "connorsgroup is presented as an InkSoft storefront portfolio example featuring organization apparel, branded merchandise and customer-ready product collections. Relevant InkSoft store support can include product uploads, catalog organization, size and color options, product listing updates, artwork coordination and customer-facing storefront maintenance.""connorsgroup features an InkSoft inksoft · organization store storefront. This team store brings together organization apparel and branded merchandise in a dedicated InkSoft shopping experience. The storefront setup is described as built from scratch, including its branded layout, product organization, and customer-facing shopping flow. The project also includes 90+ product uploads to support a substantial, well-organized online product catalog. InkSoft store support can include product listing setup, catalog organization, size and color options, artwork coordination, and ongoing storefront updates."106309,
  },
  {
    id: 'uploaded-portfolio-56',
    name: "corestore",
    category: "InkSoft · Organization Store",
    description: "corestore is presented as an InkSoft storefront portfolio example featuring organization apparel, branded merchandise and customer-ready product collections. Relevant InkSoft store support can include product uploads, catalog organization, size and color options, product listing updates, artwork coordination and customer-facing storefront maintenance.""corestore features an InkSoft inksoft · organization store storefront. The storefront supports a fundraising campaign with branded merchandise presented in an easy-to-navigate online catalog. InkSoft store support can include product listing setup, catalog organization, size and color options, artwork coordination, and ongoing storefront updates."106850,
  },
  {
    id: 'uploaded-portfolio-57',
    name: "crewscontrol",
    category: "InkSoft · Organization Store",
    description: "crewscontrol is presented as an InkSoft storefront portfolio example featuring organization apparel, branded merchandise and customer-ready product collections. Relevant InkSoft store support can include product uploads, catalog organization, size and color options, product listing updates, artwork coordination and customer-facing storefront maintenance.""crewscontrol features an InkSoft inksoft · organization store storefront. This school spirit store gives students, families, staff, and alumni a place to shop school-branded apparel and spirit wear. InkSoft store support can include product listing setup, catalog organization, size and color options, artwork coordination, and ongoing storefront updates."107382,
  },
  {
    id: 'uploaded-portfolio-58',
    name: "dancemasterspa",
    category: "InkSoft · Dance & Performing Arts",
    description: "dancemasterspa is presented as an InkSoft storefront portfolio example featuring dancewear, studio apparel, performance merchandise and branded accessories. Relevant InkSoft store support can include product uploads, catalog organization, size and color options, product listing updates, artwork coordination and customer-facing storefront maintenance.""dancemasterspa features an InkSoft inksoft · dance & performing arts storefront. The store is structured as a sports team store, bringing team apparel and fan merchandise together in one branded online destination. The storefront setup is described as built from scratch, including its branded layout, product organization, and customer-facing shopping flow. InkSoft store support can include product listing setup, catalog organization, size and color options, artwork coordination, and ongoing storefront updates."107923,
  },
  {
    id: 'uploaded-portfolio-59',
    name: "FC Girls Basketball",
    category: "InkSoft · Sports Team",
    description: "FC Girls Basketball is presented as an InkSoft storefront portfolio example featuring team apparel, player gear, supporter merchandise and club-branded products. Relevant InkSoft store support can include product uploads, catalog organization, size and color options, product listing updates, artwork coordination and customer-facing storefront maintenance.""FC Girls Basketball features an InkSoft inksoft · sports team storefront. This project is presented as a team store with club-branded apparel, product options, and a clear shopping experience for players, families, and supporters. The project also includes 200+ product uploads to support a substantial, well-organized online product catalog. InkSoft store support can include product listing setup, catalog organization, size and color options, artwork coordination, and ongoing storefront updates."108469,
  },
  {
    id: 'uploaded-portfolio-60',
    name: "fortcherryfootball",
    category: "InkSoft · Sports Team",
    description: "fortcherryfootball is presented as an InkSoft storefront portfolio example featuring team apparel, player gear, supporter merchandise and club-branded products. Relevant InkSoft store support can include product uploads, catalog organization, size and color options, product listing updates, artwork coordination and customer-facing storefront maintenance.""fortcherryfootball features an InkSoft inksoft · sports team storefront. The storefront is organized as a fundraising store, making it easier for supporters to browse branded products and contribute through purchases. InkSoft store support can include product listing setup, catalog organization, size and color options, artwork coordination, and ongoing storefront updates."109016,
  },
  {
    id: 'uploaded-portfolio-61',
    name: "ironsenergy",
    category: "InkSoft · Organization & Corporate",
    description: "ironsenergy is presented as an InkSoft storefront portfolio example featuring branded workwear, organization apparel and company merchandise. Relevant InkSoft store support can include product uploads, catalog organization, size and color options, product listing updates, artwork coordination and customer-facing storefront maintenance.""ironsenergy features an InkSoft inksoft · organization & corporate storefront. This sports team store showcases team identity through a dedicated storefront for apparel, supporter gear, and branded products. The storefront setup is described as built from scratch, including its branded layout, product organization, and customer-facing shopping flow. InkSoft store support can include product listing setup, catalog organization, size and color options, artwork coordination, and ongoing storefront updates."109562,
  },
  {
    id: 'uploaded-portfolio-62',
    name: "jennmar",
    category: "InkSoft · Organization Store",
    description: "jennmar is presented as an InkSoft storefront portfolio example featuring organization apparel, branded merchandise and customer-ready product collections. Relevant InkSoft store support can include product uploads, catalog organization, size and color options, product listing updates, artwork coordination and customer-facing storefront maintenance.""jennmar features an InkSoft inksoft · organization store storefront. The project highlights a school spirit store setup, with school-themed apparel and merchandise organized for the wider school community. The project also includes 70+ product uploads to support a substantial, well-organized online product catalog. InkSoft store support can include product listing setup, catalog organization, size and color options, artwork coordination, and ongoing storefront updates."110088,
  },
  {
    id: 'uploaded-portfolio-63',
    name: "jetpacdance",
    category: "InkSoft · Dance & Performing Arts",
    description: "jetpacdance is presented as an InkSoft storefront portfolio example featuring dancewear, studio apparel, performance merchandise and branded accessories. Relevant InkSoft store support can include product uploads, catalog organization, size and color options, product listing updates, artwork coordination and customer-facing storefront maintenance.""jetpacdance features an InkSoft inksoft · dance & performing arts storefront. This team store brings together organization apparel and branded merchandise in a dedicated InkSoft shopping experience. The project also includes 90+ product uploads to support a substantial, well-organized online product catalog. InkSoft store support can include product listing setup, catalog organization, size and color options, artwork coordination, and ongoing storefront updates."110614,
  },
  {
    id: 'uploaded-portfolio-64',
    name: "komatsu",
    category: "InkSoft · Organization & Corporate",
    description: "komatsu is presented as an InkSoft storefront portfolio example featuring branded workwear, organization apparel and company merchandise. Relevant InkSoft store support can include product uploads, catalog organization, size and color options, product listing updates, artwork coordination and customer-facing storefront maintenance.""komatsu features an InkSoft inksoft · organization & corporate storefront. The storefront supports a fundraising campaign with branded merchandise presented in an easy-to-navigate online catalog. The storefront setup is described as built from scratch, including its branded layout, product organization, and customer-facing shopping flow. The project also includes 90+ product uploads to support a substantial, well-organized online product catalog. InkSoft store support can include product listing setup, catalog organization, size and color options, artwork coordination, and ongoing storefront updates."111151,
  },
  {
    id: 'uploaded-portfolio-65',
    name: "MCG Boys Basketball",
    category: "InkSoft · Sports Team",
    description: "MCG Boys Basketball is presented as an InkSoft storefront portfolio example featuring team apparel, player gear, supporter merchandise and club-branded products. Relevant InkSoft store support can include product uploads, catalog organization, size and color options, product listing updates, artwork coordination and customer-facing storefront maintenance.""MCG Boys Basketball features an InkSoft inksoft · sports team storefront. This school spirit store gives students, families, staff, and alumni a place to shop school-branded apparel and spirit wear. The project also includes 70+ product uploads to support a substantial, well-organized online product catalog. InkSoft store support can include product listing setup, catalog organization, size and color options, artwork coordination, and ongoing storefront updates."111665,
  },
  {
    id: 'uploaded-portfolio-66',
    name: "MCG Wrestling",
    category: "InkSoft · Sports Team",
    description: "MCG Wrestling is presented as an InkSoft storefront portfolio example featuring team apparel, player gear, supporter merchandise and club-branded products. Relevant InkSoft store support can include product uploads, catalog organization, size and color options, product listing updates, artwork coordination and customer-facing storefront maintenance.""MCG Wrestling features an InkSoft inksoft · sports team storefront. The store is structured as a sports team store, bringing team apparel and fan merchandise together in one branded online destination. The project also includes 70+ product uploads to support a substantial, well-organized online product catalog. InkSoft store support can include product listing setup, catalog organization, size and color options, artwork coordination, and ongoing storefront updates."112212,
  },
  {
    id: 'uploaded-portfolio-67',
    name: "Mike's Boys Basketball",
    category: "InkSoft · Sports Team",
    description: "Mike's Boys Basketball is presented as an InkSoft storefront portfolio example featuring team apparel, player gear, supporter merchandise and club-branded products. Relevant InkSoft store support can include product uploads, catalog organization, size and color options, product listing updates, artwork coordination and customer-facing storefront maintenance.""Mike's Boys Basketball features an InkSoft inksoft · sports team storefront. This project is presented as a team store with club-branded apparel, product options, and a clear shopping experience for players, families, and supporters. The storefront setup is described as built from scratch, including its branded layout, product organization, and customer-facing shopping flow. InkSoft store support can include product listing setup, catalog organization, size and color options, artwork coordination, and ongoing storefront updates."112742,
  },
  {
    id: 'uploaded-portfolio-68',
    name: "mokesmartialarts",
    category: "InkSoft · Organization Store",
    description: "mokesmartialarts is presented as an InkSoft storefront portfolio example featuring organization apparel, branded merchandise and customer-ready product collections. Relevant InkSoft store support can include product uploads, catalog organization, size and color options, product listing updates, artwork coordination and customer-facing storefront maintenance.""mokesmartialarts features an InkSoft inksoft · organization store storefront. The storefront is organized as a fundraising store, making it easier for supporters to browse branded products and contribute through purchases. The project also includes 200+ product uploads to support a substantial, well-organized online product catalog. InkSoft store support can include product listing setup, catalog organization, size and color options, artwork coordination, and ongoing storefront updates."113297,
  },
  {
    id: 'uploaded-portfolio-69',
    name: "nighthawksbaseball",
    category: "InkSoft · Sports Team",
    description: "nighthawksbaseball is presented as an InkSoft storefront portfolio example featuring team apparel, player gear, supporter merchandise and club-branded products. Relevant InkSoft store support can include product uploads, catalog organization, size and color options, product listing updates, artwork coordination and customer-facing storefront maintenance.""nighthawksbaseball features an InkSoft inksoft · sports team storefront. This sports team store showcases team identity through a dedicated storefront for apparel, supporter gear, and branded products. InkSoft store support can include product listing setup, catalog organization, size and color options, artwork coordination, and ongoing storefront updates."113850,
  },
  {
    id: 'uploaded-portfolio-70',
    name: "tjyouthwrestling",
    category: "InkSoft · Sports Team",
    description: "tjyouthwrestling is presented as an InkSoft storefront portfolio example featuring team apparel, player gear, supporter merchandise and club-branded products. Relevant InkSoft store support can include product uploads, catalog organization, size and color options, product listing updates, artwork coordination and customer-facing storefront maintenance.""tjyouthwrestling features an InkSoft inksoft · sports team storefront. The project highlights a school spirit store setup, with school-themed apparel and merchandise organized for the wider school community. The storefront setup is described as built from scratch, including its branded layout, product organization, and customer-facing shopping flow. The project also includes 90+ product uploads to support a substantial, well-organized online product catalog. InkSoft store support can include product listing setup, catalog organization, size and color options, artwork coordination, and ongoing storefront updates."114396,
  },
  {
    id: 'uploaded-portfolio-71',
    name: "trinityeast",
    category: "InkSoft · Organization Store",
    description: "trinityeast is presented as an InkSoft storefront portfolio example featuring organization apparel, branded merchandise and customer-ready product collections. Relevant InkSoft store support can include product uploads, catalog organization, size and color options, product listing updates, artwork coordination and customer-facing storefront maintenance.""trinityeast features an InkSoft inksoft · organization store storefront. This team store brings together organization apparel and branded merchandise in a dedicated InkSoft shopping experience. InkSoft store support can include product listing setup, catalog organization, size and color options, artwork coordination, and ongoing storefront updates."114936,
  },
  {
    id: 'uploaded-portfolio-72',
    name: "trinitygirlsbasketball",
    category: "InkSoft · Sports Team",
    description: "trinitygirlsbasketball is presented as an InkSoft storefront portfolio example featuring team apparel, player gear, supporter merchandise and club-branded products. Relevant InkSoft store support can include product uploads, catalog organization, size and color options, product listing updates, artwork coordination and customer-facing storefront maintenance.""trinitygirlsbasketball features an InkSoft inksoft · sports team storefront. The storefront supports a fundraising campaign with branded merchandise presented in an easy-to-navigate online catalog. InkSoft store support can include product listing setup, catalog organization, size and color options, artwork coordination, and ongoing storefront updates."115474,
  },
  {
    id: 'uploaded-portfolio-73',
    name: "videotekconstruction",
    category: "InkSoft · Organization & Corporate",
    description: "videotekconstruction is presented as an InkSoft storefront portfolio example featuring branded workwear, organization apparel and company merchandise. Relevant InkSoft store support can include product uploads, catalog organization, size and color options, product listing updates, artwork coordination and customer-facing storefront maintenance.""videotekconstruction features an InkSoft inksoft · organization & corporate storefront. This school spirit store gives students, families, staff, and alumni a place to shop school-branded apparel and spirit wear. InkSoft store support can include product listing setup, catalog organization, size and color options, artwork coordination, and ongoing storefront updates."116032,
  },
  {
    id: 'uploaded-portfolio-74',
    name: "wchswrestling",
    category: "InkSoft · Sports Team",
    description: "wchswrestling is presented as an InkSoft storefront portfolio example featuring team apparel, player gear, supporter merchandise and club-branded products. Relevant InkSoft store support can include product uploads, catalog organization, size and color options, product listing updates, artwork coordination and customer-facing storefront maintenance.""wchswrestling features an InkSoft inksoft · sports team storefront. The store is structured as a sports team store, bringing team apparel and fan merchandise together in one branded online destination. The project also includes 200+ product uploads to support a substantial, well-organized online product catalog. InkSoft store support can include product listing setup, catalog organization, size and color options, artwork coordination, and ongoing storefront updates."116585,
  },
  {
    id: 'uploaded-portfolio-75',
    name: "WG Boys Basketball",
    category: "InkSoft · Sports Team",
    description: "WG Boys Basketball is presented as an InkSoft storefront portfolio example featuring team apparel, player gear, supporter merchandise and club-branded products. Relevant InkSoft store support can include product uploads, catalog organization, size and color options, product listing updates, artwork coordination and customer-facing storefront maintenance.""WG Boys Basketball features an InkSoft inksoft · sports team storefront. This project is presented as a team store with club-branded apparel, product options, and a clear shopping experience for players, families, and supporters. The project also includes 70+ product uploads to support a substantial, well-organized online product catalog. InkSoft store support can include product listing setup, catalog organization, size and color options, artwork coordination, and ongoing storefront updates."117116,
  },
  {
    id: 'uploaded-portfolio-76',
    name: "WU Education",
    category: "InkSoft · School & Education",
    description: "WU Education is presented as an InkSoft storefront portfolio example featuring school spirit wear, student apparel, staff clothing and community merchandise. Relevant InkSoft store support can include product uploads, catalog organization, size and color options, product listing updates, artwork coordination and customer-facing storefront maintenance.""WU Education features an InkSoft inksoft · school & education storefront. The storefront is organized as a fundraising store, making it easier for supporters to browse branded products and contribute through purchases. The project also includes 200+ product uploads to support a substantial, well-organized online product catalog. InkSoft store support can include product listing setup, catalog organization, size and color options, artwork coordination, and ongoing storefront updates."117660,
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
