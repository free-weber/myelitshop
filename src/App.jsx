import React, { useState, useMemo, useEffect, useCallback } from 'react';
import {
  ShoppingBag,
  Search,
  Filter,
  Plus,
  Minus,
  Trash2,
  X,
  Check,
  Copy,
  MessageCircle,
  Send,
  ShieldCheck,
  Truck,
  Sparkles,
  ChevronDown,
  ChevronUp,
  Star,
  Package,
  AlertCircle,
  Gift,
  ArrowRight,
  Info,
  Heart,
  Phone,
  MapPin,
  Clock
} from 'lucide-react';

// ============================================================================
// 1. CENTRALIZED CONFIGURATION (কেন্দ্রীভূত কনফিগারেশন)
// ============================================================================

const STORE_CONFIG = {
  brandName: 'MYELITSHOP',
  brandNameBn: 'মাই এলিট শপ',
  tagline: 'চকলেটের আনন্দ, কম্বোতে সাশ্রয়!',
  whatsappNumber: '8801753379005', // আপনার ব্যবসার হোয়াটসঅ্যাপ নম্বর দিন
  messengerUsername: 'myelitshop', // আপনার ফেসবুক পেজের ইউজারনেম দিন
  deliveryCharges: {
    dhaka: 80,
    outsideDhaka: 130,
  },
  currency: '৳',
};

// কম্বো ডিসকাউন্ট ও প্রাইসিং কনফিগারেশন (এক জায়গা থেকে পরিবর্তনযোগ্য)
const PRICING_CONFIG = {
  minEligiblePrice: 200, // ৳২০০ বা তার বেশি মূল্যের পণ্যই কেবল ডিসকাউন্টের জন্য যোগ্য
  tiers: [
    { minQty: 5, percent: 8, label: '৫+ টি যোগ্য পণ্য (৮% ছাড়)' },
    { minQty: 4, percent: 6, label: '৪ টি যোগ্য পণ্য (৬% ছাড়)' },
    { minQty: 3, percent: 4, label: '৩ টি যোগ্য পণ্য (৪% ছাড়)' },
    { minQty: 2, percent: 2, label: '২ টি যোগ্য পণ্য (২% ছাড়)' },
  ],
};

// ============================================================================
// 2. INITIAL PRODUCT CATALOG (প্রাথমিক পণ্যের ডেটাবেস)
// দ্রষ্টব্য: যাচাই করা ছাড়া কোনো ব্র্যান্ড, উপাদান বা দেশের নাম অনুমান করা হয়নি।
// ============================================================================

const INITIAL_PRODUCTS = [
  {
    id: 'prod-01',
    name: 'প্রিমিয়াম পেস্তা ফিল্ড চকলেট বার',
    brand: 'তথ্য আপডেট হচ্ছে',
    country: 'তথ্য আপডেট হচ্ছে',
    price: 790,
    stock: 87,
    status: 'in_stock',
    unit: 'পিস',
    category: 'প্রিমিয়াম বার',
    images: [
      'https://res.cloudinary.com/dfkg9envn/image/upload/v1797869687/file_0000000087b882118fadb794d9fa85a7_ekuuf8.avif',
      'https://res.cloudinary.com/dfkg9envn/image/upload/v1797869687/Pistachio-Filled_Chocolate_on_Golden_Plate_ngsgp5.avif',
      'https://res.cloudinary.com/dfkg9envn/image/upload/v1797869687/Vivolaa_Dubai_Kunafa_Pistachio_Chocolate_Packaging_1_ml3rgk.avif',
    ],
    overview: 'আকর্ষণীয় প্যাকেজিংয়ে সমৃদ্ধ পেস্তা-ফিল্ড প্রিমিয়াম চকলেট বার। বিশেষ মুহূর্ত কিংবা প্রিয়জনকে উপহার দেওয়ার জন্য চমৎকার একটি পছন্দ।',
    highlights: [
      'আকর্ষণীয় গোল্ডেন-টাচ প্যাকেজিং',
      'সমৃদ্ধ পেস্তা ফিলিং টেক্সচার',
      'উপহার ও কম্বো প্যাকেজের জন্য উপযোগী',
      'কম্বো ডিসকাউন্টের জন্য যোগ্য পণ্য (৳২০০+)',
    ],
    tasteTexture: 'মসৃণ চকলেটের আবরণের ভেতরে নরম ও ক্রাঞ্চি টেক্সচারের সমন্বয়।',
    packageInfo: '১ পিস (বিস্তারিত ওজন ও উপাদান পরবর্তীতে আপডেট করা হবে)',
  },
  {
    id: 'prod-02',
    name: 'পেস্তা কাদাইফ চকলেট বার',
    brand: 'তথ্য আপডেট হচ্ছে',
    country: 'তথ্য আপডেট হচ্ছে',
    price: 500,
    stock: 0,
    status: 'out_of_stock',
    unit: 'পিস',
    category: 'প্রিমিয়াম বার',
    images: [
      'https://res.cloudinary.com/dfkg9envn/image/upload/v1797886260/Pistachio_Kaday%C4%B1f_Chocolate_Bar_Close-Up_mw9782.avif',
      'https://res.cloudinary.com/dfkg9envn/image/upload/v1797886274/Chocolate-Covered_Pistachio_Wafer_Bars_fdwlqr.avif',
      'https://res.cloudinary.com/dfkg9envn/image/upload/v1797886275/Pistachio_Kadayif_Chocolate_Display_lzjwke.avif',
    ],
    overview: 'চকলেট-কভারড পেস্তা ও কাদাইফ ওয়েফার স্টাইলের বার। বর্তমানে এটি স্টক আউট রয়েছে।',
    highlights: [
      'আকর্ষণীয় বার ডিজাইন',
      'কম্বো ডিসকাউন্টের জন্য যোগ্য মূল্য (৳২০০+)',
      'বর্তমানে স্টক শেষ — শীঘ্রই পুনরায় স্টক করা হবে',
    ],
    tasteTexture: 'বাইরে চকলেটের আবরণ এবং ভেতরে মুচমুচে লেয়ারযুক্ত অনুভূতি।',
    packageInfo: '১ পিস (বিস্তারিত তথ্য পরবর্তীতে আপডেট করা হবে)',
  },
  {
    id: 'prod-03',
    name: 'হ্যাজেলনাট ও হার্ট-শেপ চকলেট প্যাক',
    brand: 'তথ্য আপডেট হচ্ছে',
    country: 'তথ্য আপডেট হচ্ছে',
    price: 210,
    stock: 45,
    status: 'in_stock',
    unit: 'পিস',
    category: 'গিফট চকলেট',
    images: [
      'https://res.cloudinary.com/dfkg9envn/image/upload/v1797886526/file_000000008b9c8211b821d9cbb398879e_tgbij3.avif',
      'https://res.cloudinary.com/dfkg9envn/image/upload/v1797886526/Ferrero_Rocher_Hazelnut_Arrangement_gcbtg5.avif',
      'https://res.cloudinary.com/dfkg9envn/image/upload/v1797886527/Heart-Shaped_Wonder_Bite_Chocolates_nhcykp.avif',
    ],
    overview: 'উপহার ও দৈনন্দিন চকলেটের আনন্দের জন্য সুন্দর সাজানো হ্যাজেলনাট ও হার্ট-শেপ চকলেট।',
    highlights: [
      'আকর্ষণীয় পরিবেশনা ও প্যাকেজিং',
      'বাজেটের মধ্যে প্রিমিয়াম অভিজ্ঞতা',
      'কম্বো ডিসকাউন্টের জন্য যোগ্য পণ্য (৳২০০+)',
    ],
    tasteTexture: 'মিষ্টি, মসৃণ এবং বাদামি সুবাসযুক্ত চকলেট স্বাদ।',
    packageInfo: '১ প্যাক/পিস (বিস্তারিত তথ্য পরবর্তীতে আপডেট করা হবে)',
  },
  {
    id: 'prod-04',
    name: 'রোস্ট অ্যালমন্ড সিল্ক চকলেট বার',
    brand: 'তথ্য আপডেট হচ্ছে',
    country: 'তথ্য আপডেট হচ্ছে',
    price: 350,
    stock: 60,
    status: 'in_stock',
    unit: 'পিস',
    category: 'ক্লাসিক বার',
    images: [
      'https://res.cloudinary.com/dfkg9envn/image/upload/v1797886645/file_000000007590821186083598e5d9b3d0_nmtzbv.avif',
      'https://res.cloudinary.com/dfkg9envn/image/upload/v1797886646/Cadbury_Silk_Roast_Almond_Showcase_1_k1s2av.avif',
      'https://res.cloudinary.com/dfkg9envn/image/upload/v1797886646/IMG_20261220_095415_kg9fae.avif',
    ],
    overview: 'সবার পছন্দের স্মুথ মিল্ক চকলেট ও রোস্টেড অ্যালমন্ডের চমৎকার মেলবন্ধন।',
    highlights: [
      'পরিবার ও বন্ধুদের সাথে শেয়ার করার জন্য সেরা',
      'রোস্ট অ্যালমন্ড ক্রাঞ্চ',
      'কম্বো ডিসকাউন্টের জন্য যোগ্য পণ্য (৳২০০+)',
    ],
    tasteTexture: 'মুখে মিলিয়ে যাওয়া মসৃণ চকলেট ও ভাজা কাঠবাদামের কুড়মুড়ে স্বাদ।',
    packageInfo: '১ পিস (বিস্তারিত তথ্য পরবর্তীতে আপডেট করা হবে)',
  },
  {
    id: 'prod-05',
    name: 'অ্যালমন্ড ও ক্র্যানবেরি চকলেট বার',
    brand: 'তথ্য আপডেট হচ্ছে',
    country: 'তথ্য আপডেট হচ্ছে',
    price: 280,
    stock: 52,
    status: 'in_stock',
    unit: 'পিস',
    category: 'ক্লাসিক বার',
    images: [
      'https://res.cloudinary.com/dfkg9envn/image/upload/v1797887779/file_00000000eb748211ae8115a83fa3efdb_xcdfs9.avif',
      'https://res.cloudinary.com/dfkg9envn/image/upload/v1797887780/Almond_Cranberry_Chocolate_Break_mw08ux.avif',
      'https://res.cloudinary.com/dfkg9envn/image/upload/v1797887779/1CH2562_hbwpna.avif',
    ],
    overview: 'বাদাম ও ক্র্যানবেরির ভিন্নধর্মী ফ্লেভারে সাজানো আকর্ষণীয় চকলেট বার।',
    highlights: [
      'ভিন্নধর্মী ফ্লেভার কম্বিনেশন',
      'নাস্তা বা উপহারের জন্য চমৎকার',
      'কম্বো ডিসকাউন্টের জন্য যোগ্য পণ্য (৳২০০+)',
    ],
    tasteTexture: 'হালকা টক-মিষ্টি ক্র্যানবেরির ছোঁয়া এবং বাদামের ক্রাঞ্চি টেক্সচার।',
    packageInfo: '১ পিস (বিস্তারিত তথ্য পরবর্তীতে আপডেট করা হবে)',
  },
  {
    id: 'prod-06',
    name: 'ক্লাসিক মিল্কি হোয়াইট চকলেট',
    brand: 'তথ্য আপডেট হচ্ছে',
    country: 'তথ্য আপডেট হচ্ছে',
    price: 160,
    stock: 75,
    status: 'in_stock',
    unit: 'পিস',
    category: 'মিল্ক ও হোয়াইট চকলেট',
    images: [
      'https://res.cloudinary.com/dfkg9envn/image/upload/v1797887989/file_0000000074b88211b23ed20543576d52_adlojc.avif',
      'https://res.cloudinary.com/dfkg9envn/image/upload/v1797887989/Ivory_Toren_Chocolate_Curls_kyo90c.avif',
      'https://res.cloudinary.com/dfkg9envn/image/upload/v1797887988/Toren_Classic_Milky_Chocolate_Wrapper_hbakxw.avif',
    ],
    overview: 'বাজেট-বান্ধব ও মিষ্টি পছন্দের ক্রেতাদের জন্য ক্লাসিক মিল্কি চকলেট বার।',
    highlights: [
      'সাশ্রয়ী মূল্যে সুস্বাদু চকলেট',
      'সহজে বহনযোগ্য র‍্যাপার প্যাকেজিং',
      'দ্রষ্টব্য: ৳২০০-এর নিচে হওয়ায় কম্বো ডিসকাউন্টে যুক্ত হবে না',
    ],
    tasteTexture: 'ক্ৰিমি ও নরম মিল্কি হোয়াইট চকলেটের স্বাদ।',
    packageInfo: '১ পিস (বিস্তারিত তথ্য পরবর্তীতে আপডেট করা হবে)',
  },
  {
    id: 'prod-07',
    name: 'ক্লাসিক ডার্ক ও মিল্ক চকলেট শর্ডস বার',
    brand: 'তথ্য আপডেট হচ্ছে',
    country: 'তথ্য আপডেট হচ্ছে',
    price: 260,
    stock: 40,
    status: 'in_stock',
    unit: 'পিস',
    category: 'ক্লাসিক বার',
    images: [
      'https://res.cloudinary.com/dfkg9envn/image/upload/v1797888302/file_0000000059c88211945246ab71254208_imlgpf.avif',
      'https://res.cloudinary.com/dfkg9envn/image/upload/v1797888302/Toren_Chocolate_Shards_and_Curls_wrjs7f.avif',
      'https://res.cloudinary.com/dfkg9envn/image/upload/v1797888302/images_rlrgce.jpg',
    ],
    overview: 'প্রতিদিনের চকলেট ক্রেভিং মেটাতে চমৎকার একটি ক্লাসিক চকলেট বার।',
    highlights: [
      'রিচ চকলেট ফ্লেভার',
      'কম্বো প্যাকেজে দারুণ মানানসই',
      'কম্বো ডিসকাউন্টের জন্য যোগ্য পণ্য (৳২০০+)',
    ],
    tasteTexture: 'সুষম মিষ্টি ও মসৃণ চকলেট টেক্সচার।',
    packageInfo: '১ পিস (বিস্তারিত তথ্য পরবর্তীতে আপডেট করা হবে)',
  },
  {
    id: 'prod-08',
    name: 'দুবাই স্টাইল পেস্তা ডিলাইট প্রিমিয়াম বার',
    brand: 'তথ্য আপডেট হচ্ছে',
    country: 'তথ্য আপডেট হচ্ছে',
    price: 1190,
    stock: 61,
    status: 'in_stock',
    unit: 'পিস',
    category: 'প্রিমিয়াম বার',
    images: [
      'https://res.cloudinary.com/dfkg9envn/image/upload/v1797888717/file_0000000011b88211abdecf6f7a8eb866_v3xjyv.avif',
      'https://res.cloudinary.com/dfkg9envn/image/upload/v1797888716/fnvmEkhnZd9tWdGqvwl9ZnqWK0Yt5y546UKJPqAh_xw4fat.avif',
      'https://res.cloudinary.com/dfkg9envn/image/upload/v1797888717/Hello_Dubai_Pistachio_Delight_Display_1_wi9cnr.avif',
    ],
    overview: 'আমাদের সংগ্রহের অন্যতম প্রিমিয়াম পেস্তা ডিলাইট চকলেট বার। বড় সাইজ ও প্রিমিয়াম উপস্থাপনার জন্য গিফট কম্বোতে সবচেয়ে জনপ্রিয়।',
    highlights: [
      'প্রিমিয়াম প্রেজেন্টেশন ও প্যাকেজিং',
      'বড় ডিসকাউন্ট পাওয়ার জন্য চমৎকার সংযোজন',
      'কম্বো ডিসকাউন্টের জন্য যোগ্য পণ্য (৳২০০+)',
    ],
    tasteTexture: 'ঘন চকলেটের সাথে সমৃদ্ধ পেস্তা ফিলিংয়ের লাক্সারি অভিজ্ঞতা।',
    packageInfo: '১ পিস (বিস্তারিত তথ্য পরবর্তীতে আপডেট করা হবে)',
  },
  {
    id: 'prod-09',
    name: 'ক্লাসিক কফি ও এসপ্রেসো চকলেট',
    brand: 'তথ্য আপডেট হচ্ছে',
    country: 'তথ্য আপডেট হচ্ছে',
    price: 150,
    stock: 80,
    status: 'in_stock',
    unit: 'পিস',
    category: 'কফি চকলেট',
    images: [
      'https://res.cloudinary.com/dfkg9envn/image/upload/v1797889022/file_0000000030e88211a43f961788d967f9_pcoktd.avif',
      'https://res.cloudinary.com/dfkg9envn/image/upload/v1797889023/Torren_Coffee_Chocolate_Still_Life_b2f2r2.avif',
      'https://res.cloudinary.com/dfkg9envn/image/upload/v1797889022/Toren_Classic_Espresso_Chocolate_Advertisement_kkffpj.avif',
    ],
    overview: 'যারা কফি ও চকলেটের যুগলবন্দি ভালোবাসেন, তাদের জন্য দারুণ একটি ছোট বার।',
    highlights: [
      'কফি ও এসপ্রেসো অ্যারোমা',
      'বাজেট-বান্ধব মূল্য',
      'দ্রষ্টব্য: ৳২০০-এর নিচে হওয়ায় কম্বো ডিসকাউন্টে যুক্ত হবে না',
    ],
    tasteTexture: 'হালকা কফির সুবাসের সাথে স্মুথ চকলেট স্বাদ।',
    packageInfo: '১ পিস (বিস্তারিত তথ্য পরবর্তীতে আপডেট করা হবে)',
  },
  {
    id: 'prod-10',
    name: 'প্রিমিয়াম চকলেট ফ্যামিলি প্যাকেট',
    brand: 'তথ্য আপডেট হচ্ছে',
    country: 'তথ্য আপডেট হচ্ছে',
    price: 799,
    stock: 30,
    status: 'in_stock',
    unit: 'প্যাকেট',
    category: 'ফ্যামিলি প্যাক',
    images: [
      'https://res.cloudinary.com/dfkg9envn/image/upload/v1797919017/file_000000009020821180ebf221d000d842_pplwhy.avif',
      'https://res.cloudinary.com/dfkg9envn/image/upload/v1797919007/file_0000000057a882119b2bc0e0a457fe9b_nj6knp.avif',
    ],
    overview: 'পরিবার ও আড্ডার জন্য সাজানো একটি বড় প্যাকেট চকলেট কালেকশন।',
    highlights: [
      'শেয়ার করার জন্য বড় প্যাকেট',
      'উৎসব বা অনুষ্ঠানের জন্য উপযোগী',
      'কম্বো ডিসকাউন্টের জন্য যোগ্য পণ্য (৳২০০+)',
    ],
    tasteTexture: 'মসৃণ ও মুখরোচক চকলেট বাইটস।',
    packageInfo: '১ প্যাকেট (বিস্তারিত ওজন ও পিস সংখ্যা পরবর্তীতে আপডেট করা হবে)',
  },
  {
    id: 'prod-11',
    name: 'কোকোনাট অ্যালমন্ড ট্রাফলস (৩ পিস)',
    brand: 'তথ্য আপডেট হচ্ছে',
    country: 'তথ্য আপডেট হচ্ছে',
    price: 160,
    stock: 65,
    status: 'in_stock',
    unit: '৩ পিস',
    category: 'গিফট চকলেট',
    images: [
      'https://res.cloudinary.com/dfkg9envn/image/upload/v1797926067/file_0000000008748211808bc04b965305bd_vs5ta4.avif',
      'https://res.cloudinary.com/dfkg9envn/image/upload/v1797926067/Coconut_Almond_Truffle_Still_Life_jsgtgw.avif',
      'https://res.cloudinary.com/dfkg9envn/image/upload/v1797926067/Raffaello_Box_with_Coconut_Truffles_hzsyym.avif',
    ],
    overview: 'নারকেল ও বাদামের সমন্বয়ে তৈরি কোমল ও ক্রাঞ্চি ৩ পিসের ট্রাফল প্যাক।',
    highlights: [
      '৩ পিসের সাশ্রয়ী প্যাক',
      'হালকা ও মিষ্টি কোকোনাট ফ্লেভার',
      'দ্রষ্টব্য: ৳২০০-এর নিচে হওয়ায় কম্বো ডিসকাউন্টে যুক্ত হবে না',
    ],
    tasteTexture: 'বাইরে নারকেলের কোমল আবরণ ও ভেতরে ক্রাঞ্চি টেক্সচার।',
    packageInfo: '৩ পিস সেট (বিস্তারিত তথ্য পরবর্তীতে আপডেট করা হবে)',
  },
];

// স্মার্ট কম্বো সাজেশন (আসল পণ্য ও মূল্যের ওপর ভিত্তি করে)
const SUGGESTED_COMBOS = [
  {
    id: 'combo-budget',
    title: 'বাজেট ক্লাসিক কম্বো',
    badge: '২% ছাড়',
    description: 'দৈনন্দিন চকলেটের আনন্দের জন্য দারুণ ২টি বার।',
    productIds: ['prod-03', 'prod-05'],
  },
  {
    id: 'combo-family',
    title: 'ফ্যামিলি শেয়ারিং কম্বো',
    badge: '৪% ছাড়',
    description: 'পরিবারের সবার সাথে ভাগ করে খাওয়ার জন্য ৩টি জনপ্রিয় পণ্য।',
    productIds: ['prod-04', 'prod-07', 'prod-10'],
  },
  {
    id: 'combo-premium',
    title: 'প্রিমিয়াম পেস্তা গিফট কম্বো',
    badge: '২% ছাড়',
    description: 'বিশেষ কাউকে উপহার দেওয়ার জন্য আমাদের ২টি প্রিমিয়াম পেস্তা বার।',
    productIds: ['prod-01', 'prod-08'],
  },
  {
    id: 'combo-bestseller',
    title: 'বেস্টসেলার মেগা কম্বো',
    badge: '৬% ছাড়',
    description: 'সেরা ৪টি চকলেটের দারুণ কম্বিনেশন এবং বড় সাশ্রয়!',
    productIds: ['prod-01', 'prod-04', 'prod-05', 'prod-07'],
  },
];

const CUSTOMER_REVIEWS = [
  {
    id: 1,
    name: 'তানজিলা আহমেদ',
    location: 'ধানমন্ডি, ঢাকা',
    rating: 5,
    comment: 'প্রথমবার নিজের মতো করে চকলেট কম্বো বানালাম। ডিসকাউন্ট হিসাবটা সাথে সাথেই দেখতে পারায় খুব সুবিধা হয়েছে। প্যাকেজিং অনেক সুন্দর ছিল!',
  },
  {
    id: 2,
    name: 'রাহাতুল ইসলাম',
    location: 'আগ্রাবাদ, চট্টগ্রাম',
    rating: 5,
    comment: 'পেস্তা চকলেট বারটা দারুণ লেগেছে। কোনো লগইন ঝামেলা ছাড়াই হোয়াটসঅ্যাপে অর্ডার করে দিলাম, আর ক্যাশ অন ডেলিভারিতে হাতে পেয়েছি।',
  },
  {
    id: 3,
    name: 'সাদিয়া সুলতানা',
    location: 'উত্তরা, ঢাকা',
    rating: 5,
    comment: 'জন্মদিনের গিফটের জন্য ৪টি চকলেটের কম্বো নিয়েছিলাম। ৬% ছাড় পেয়েছি এবং ঠিক সময়েই ডেলিভারি রাইডার দিয়ে গেছেন।',
  },
];

const FAQ_ITEMS = [
  {
    q: 'কম্বো ডিসকাউন্ট কীভাবে কাজ করে?',
    a: '৳২০০ বা তার বেশি মূল্যের চকলেট পণ্যগুলো কম্বো ডিসকাউন্টের জন্য যোগ্য। আপনি যত বেশি যোগ্য পণ্য নেবেন, ডিসকাউন্ট তত বাড়বে: ২টি পণ্যে ২%, ৩টিতে ৪%, ৪টিতে ৬% এবং ৫ বা তার বেশি পণ্যে ৮% ছাড়!',
  },
  {
    q: '৳২০০-এর নিচের চকলেট নিলে কি ডিসকাউন্ট পাওয়া যাবে?',
    a: 'না, ৳২০০-এর নিচের পণ্যগুলোর ওপর কম্বো ডিসকাউন্ট প্রযোজ্য নয়। তবে সেগুলো আপনি অনায়াসে আপনার অর্ডারে যোগ করে একসাথে ডেলিভারি নিতে পারবেন।',
  },
  {
    q: 'অর্ডার করতে কি অ্যাকাউন্ট খুলতে হবে?',
    a: 'একদমই না! কোনো লগইন বা রেজিস্ট্রেশনের ঝামেলা নেই। পছন্দের চকলেটগুলো কম্বোতে যোগ করে নাম, ফোন নম্বর ও ঠিকানা দিলেই অর্ডার সামারি তৈরি হয়ে যাবে।',
  },
  {
    q: 'পেমেন্ট কীভাবে করব? অগ্রিম টাকা দিতে হবে কি?',
    a: 'সম্পূর্ণ ক্যাশ অন ডেলিভারি। কোনো অগ্রিম পেমেন্টের প্রয়োজন নেই। হাতে পণ্য বুঝে পাওয়ার পর ডেলিভারি রাইডারকে টাকা প্রদান করুন।',
  },
  {
    q: 'ডেলিভারি চার্জ কত এবং কতদিন সময় লাগে?',
    a: 'ঢাকার ভেতরে ডেলিভারি চার্জ ৳৮০ এবং ঢাকার বাইরে ৳১৩০। সাধারণত ঢাকার ভেতরে ১-২ কার্যদিবস এবং ঢাকার বাইরে ২-৪ কার্যদিবসের মধ্যে ডেলিভারি সম্পন্ন হয়।',
  },
];

// ============================================================================
// 3. CENTRALIZED PRICING & DISCOUNT ENGINE (সেন্ট্রাল প্রাইসিং ইঞ্জিন)
// সব হিসাব পূর্ণসংখ্যা (Integer Taka) দিয়ে নিরাপদভাবে করা হয়েছে।
// ============================================================================

// সর্বনিম্ন অর্ডার পরিমাণ নির্ধারণ (৳২০০-এর নিচে হলে ২টি, নাহলে ১টি)
function getMinimumOrderQuantity(product) {
  if (!product) return 1;
  const price = Math.round(Number(product.price) || 0);
  return price < PRICING_CONFIG.minEligiblePrice ? 2 : 1;
}

// পণ্যের পরিমাণ ও স্টক ভ্যালিডেশন
function validateProductQuantity(product, quantity) {
  if (!product) {
    return { valid: false, message: 'পণ্যটি পাওয়া যায়নি।', normalizedQty: 0 };
  }
  if (product.status === 'out_of_stock' || product.stock <= 0) {
    return {
      valid: false,
      message: 'দুঃখিত, এই পণ্যটি বর্তমানে স্টক আউট।',
      normalizedQty: 0,
    };
  }
  const minQty = getMinimumOrderQuantity(product);
  const numQty = Math.floor(Number(quantity) || 0);

  if (numQty < minQty) {
    return {
      valid: false,
      message:
        minQty === 2
          ? 'এই পণ্যটি অর্ডার করতে সর্বনিম্ন ২টি নিতে হবে।'
          : 'অর্ডার করার জন্য কমপক্ষে ১টি নির্বাচন করুন।',
      normalizedQty: minQty,
    };
  }
  if (numQty > product.stock) {
    return {
      valid: false,
      message: 'নির্বাচিত পরিমাণ বর্তমানে স্টকে নেই।',
      normalizedQty: product.stock,
    };
  }
  return { valid: true, message: '', normalizedQty: numQty };
}

// একক (Individual) পণ্যের সাবটোটাল হিসাব (কোনো কম্বো ডিসকাউন্ট ছাড়াই)
function calculateIndividualSubtotal(individualItems, productsMap) {
  let subtotal = 0;
  let totalCount = 0;
  const detailedItems = individualItems
    .map((item) => {
      const product = productsMap.get(item.productId);
      if (!product) return null;
      const minQty = getMinimumOrderQuantity(product);
      const qty = Math.max(minQty, Math.min(product.stock || 0, Math.floor(Number(item.quantity) || 0)));
      if (product.status === 'out_of_stock' || qty <= 0) return null;
      const unitPrice = Math.max(0, Math.round(Number(product.price) || 0));
      const lineTotal = unitPrice * qty;
      subtotal += lineTotal;
      totalCount += qty;
      return { product, quantity: qty, unitPrice, lineTotal };
    })
    .filter(Boolean);
  return { subtotal, totalCount, detailedItems };
}

// কম্বো পণ্যের সাবটোটাল হিসাব
function calculateComboSubtotal(comboItems, productsMap) {
  return calculateComboPricing(comboItems, productsMap).rawSubtotal;
}

// কম্বো যোগ্য ডিসকাউন্ট হিসাব
function calculateEligibleComboDiscount(comboItems, productsMap) {
  const result = calculateComboPricing(comboItems, productsMap);
  return {
    discountPercent: result.discountPercent,
    discountAmount: result.discountAmount,
  };
}

// ডেলিভারি চার্জ হিসাব
function calculateDeliveryCharge(zone) {
  return zone === 'dhaka'
    ? STORE_CONFIG.deliveryCharges.dhaka
    : STORE_CONFIG.deliveryCharges.outsideDhaka;
}

// ইউনিফায়েড ফাইনাল অর্ডার হিসাব
function calculateFinalOrderTotal(individualItems, comboItems, productsMap, deliveryZone) {
  const individual = calculateIndividualSubtotal(individualItems, productsMap);
  const combo = calculateComboPricing(comboItems, productsMap);
  const hasAnyItems = individual.detailedItems.length > 0 || combo.detailedItems.length > 0;
  const deliveryCharge = hasAnyItems ? calculateDeliveryCharge(deliveryZone) : 0;
  const totalDiscount = combo.discountAmount;
  const finalPayable = Math.max(
    0,
    individual.subtotal + combo.rawSubtotal - totalDiscount + deliveryCharge
  );
  return {
    individual,
    combo,
    totalDiscount,
    deliveryCharge,
    finalPayable,
    totalItemsCount: individual.totalCount + combo.totalItemsCount,
    hasAnyItems,
  };
}

function calculateComboPricing(cartItems, productsMap) {
  let rawSubtotal = 0;
  let eligibleSubtotal = 0;
  let nonEligibleSubtotal = 0;
  let totalItemsCount = 0;
  let eligibleItemsCount = 0;

  const detailedItems = cartItems
    .map((item) => {
      const product = productsMap.get(item.productId);
      if (!product) return null;

      const qty = Math.max(0, Math.floor(Number(item.quantity) || 0));
      if (qty === 0) return null;

      const unitPrice = Math.max(0, Math.round(Number(product.price) || 0));
      const lineTotal = unitPrice * qty;
      const isEligible = unitPrice >= PRICING_CONFIG.minEligiblePrice;

      rawSubtotal += lineTotal;
      totalItemsCount += qty;

      if (isEligible) {
        eligibleSubtotal += lineTotal;
        eligibleItemsCount += qty;
      } else {
        nonEligibleSubtotal += lineTotal;
      }

      return {
        product,
        quantity: qty,
        unitPrice,
        lineTotal,
        isEligible,
      };
    })
    .filter(Boolean);

  // ডিসকাউন্ট টায়ার নির্ধারণ
  const matchedTier = PRICING_CONFIG.tiers.find((tier) => eligibleItemsCount >= tier.minQty);
  const discountPercent = matchedTier ? matchedTier.percent : 0;

  // শুধু যোগ্য পণ্যের সাবটোটালের ওপর ডিসকাউন্ট হিসাব
  const discountAmount = Math.round((eligibleSubtotal * discountPercent) / 100);
  const finalPayableWithoutDelivery = Math.max(0, rawSubtotal - discountAmount);

  // পরবর্তী ডিসকাউন্ট টায়ার (কম্বো প্রোগ্রেস বারের জন্য)
  const ascendingTiers = [...PRICING_CONFIG.tiers].sort((a, b) => a.minQty - b.minQty);
  const nextTier = ascendingTiers.find((tier) => tier.minQty > eligibleItemsCount) || null;
  const itemsNeededForNextTier = nextTier ? nextTier.minQty - eligibleItemsCount : 0;

  return {
    detailedItems,
    totalItemsCount,
    eligibleItemsCount,
    rawSubtotal,
    eligibleSubtotal,
    nonEligibleSubtotal,
    discountPercent,
    discountAmount,
    finalPayableWithoutDelivery,
    nextTier,
    itemsNeededForNextTier,
  };
}

// বাংলাদেশি ফোন নম্বর ভ্যালিডেশন
function isValidBangladeshPhone(phone) {
  const cleaned = phone.replace(/[\s\-+]/g, '');
  return /^(?:88)?01[3-9]\d{8}$/.test(cleaned);
}

// ============================================================================
// 4. HELPER COMPONENTS (সহায়ক কম্পোনেন্টসমূহ)
// ============================================================================

// বাংলা সংখ্যায় রূপান্তরকারী
const toBnNumber = (num) => {
  const bnDigits = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];
  return String(num).replace(/\d/g, (d) => bnDigits[d]);
};

// মূল্য ফরম্যাট
const formatPrice = (amount) => `${STORE_CONFIG.currency}${toBnNumber(Math.round(amount).toLocaleString('en-US'))}`;

// টোস্ট নোটিফিকেশন কম্পোনেন্ট
function Toast({ toast, onClose }) {
  if (!toast) return null;
  return (
    <div className="fixed top-4 right-4 left-4 sm:left-auto z-[100] flex justify-center sm:justify-end pointer-events-none">
      <div
        className={`pointer-events-auto flex items-center gap-3 px-4 py-3 rounded-2xl shadow-2xl border text-sm font-medium transition-all duration-300 ${
          toast.type === 'error'
            ? 'bg-red-950 text-red-100 border-red-700'
            : 'bg-[#24130F] text-[#F5D9A5] border-[#C58B45]'
        }`}
      >
        {toast.type === 'error' ? (
          <AlertCircle className="w-5 h-5 text-red-400 shrink-0" />
        ) : (
          <Check className="w-5 h-5 text-[#C58B45] shrink-0" />
        )}
        <span>{toast.message}</span>
        <button onClick={onClose} className="ml-1 opacity-75 hover:opacity-100">
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}

// ইমেজ প্লেসহোল্ডার সহ রেসপনসিভ ইমেজ কম্পোনেন্ট
function SafeImage({ src, alt, className = '', onClick }) {
  const [error, setError] = useState(false);

  if (error || !src) {
    return (
      <div
        onClick={onClick}
        className={`bg-[#4A251C]/10 flex flex-col items-center justify-center text-[#4A251C]/60 ${className}`}
      >
        <Package className="w-10 h-10 mb-2 opacity-60" />
        <span className="text-xs text-center px-2">ছবি লোড হয়নি</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      width="400"
      height="400"
      onError={() => setError(true)}
      onClick={onClick}
      className={className}
    />
  );
}

// ============================================================================
// 5. MAIN APPLICATION (মূল অ্যাপ্লিকেশন)
// ============================================================================

export default function App() {
  // পণ্যের ম্যাপ দ্রুত অ্যাক্সেসের জন্য
  const productsMap = useMemo(() => {
    const map = new Map();
    INITIAL_PRODUCTS.forEach((p) => map.set(p.id, p));
    return map;
  }, []);

  // স্টেট ম্যানেজমেন্ট
  const [cart, setCart] = useState(() => {
    // কাস্টম কম্বো বিল্ডারের আইটেমসমূহ
    return [];
  });
  // একক (Individual) পণ্যের কার্ট আইটেমসমূহ
  const [individualCart, setIndividualCart] = useState([]);
  // প্রতিটি প্রোডাক্ট কার্ডের লোকাল কোয়ান্টিটি সিলেক্টর স্টেট
  const [cardQuantities, setCardQuantities] = useState({});
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('default');
  const [availabilityFilter, setAvailabilityFilter] = useState('all');
  const [priceRange, setPriceRange] = useState('all');
  const [showFilters, setShowFilters] = useState(false);

  // মোডাল স্টেট
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [modalImageIdx, setModalImageIdx] = useState(0);
  const [isOrderModalOpen, setIsOrderModalOpen] = useState(false);
  const [openFaqIdx, setOpenFaqIdx] = useState(0);

  // অর্ডার ফর্ম ও সামারি স্টেট
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerAddress, setCustomerAddress] = useState('');
  const [deliveryZone, setDeliveryZone] = useState('dhaka');
  const [formErrors, setFormErrors] = useState({});
  const [orderSummaryText, setOrderSummaryText] = useState('');
  const [isSummaryExpanded, setIsSummaryExpanded] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isCopied, setIsCopied] = useState(false);

  // টোস্ট নোটিফিকেশন
  const [toast, setToast] = useState(null);
  const showToast = useCallback((message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3500);
  }, []);

  // গুগল ফন্ট (Hind Siliguri এবং Noto Sans Bengali) ডাইনামিক লোড
  useEffect(() => {
    const linkId = 'myelitshop-fonts';
    if (!document.getElementById(linkId)) {
      const link = document.createElement('link');
      link.id = linkId;
      link.rel = 'stylesheet';
      link.href =
        'https://fonts.googleapis.com/css2?family=Hind+Siliguri:wght@500;600;700&family=Noto+Sans+Bengali:wght@400;500;600;700&display=swap';
      document.head.appendChild(link);
    }
    document.title = 'MYELITSHOP | মাই এলিট শপ — চকলেটের আনন্দ, কম্বোতে সাশ্রয়!';
  }, []);

  // প্রাইসিং ইঞ্জিন থেকে লাইভ হিসাব
  const pricing = useMemo(() => calculateComboPricing(cart, productsMap), [cart, productsMap]);

  // ইউনিফায়েড কার্ট (একক পণ্য + কাস্টম কম্বো) হিসাব
  const unifiedOrder = useMemo(
    () => calculateFinalOrderTotal(individualCart, cart, productsMap, deliveryZone),
    [individualCart, cart, productsMap, deliveryZone]
  );

  // ডেলিভারি চার্জসহ মোট প্রদেয়
  const deliveryCharge = unifiedOrder.deliveryCharge;
  const grandTotal = unifiedOrder.finalPayable;

  // প্রোডাক্ট কার্ডের কোয়ান্টিটি পড়া
  const getCardQty = useCallback(
    (product) => {
      if (cardQuantities[product.id] !== undefined) return cardQuantities[product.id];
      return getMinimumOrderQuantity(product);
    },
    [cardQuantities]
  );

  // প্রোডাক্ট কার্ডের কোয়ান্টিটি পরিবর্তন
  const changeCardQty = useCallback(
    (product, delta) => {
      const current = cardQuantities[product.id] ?? getMinimumOrderQuantity(product);
      const next = current + delta;
      const minQty = getMinimumOrderQuantity(product);
      if (next < minQty) {
        showToast(
          minQty === 2
            ? 'এই পণ্যটি অর্ডার করতে সর্বনিম্ন ২টি নিতে হবে।'
            : 'অর্ডার করার জন্য কমপক্ষে ১টি নির্বাচন করুন।',
          'error'
        );
        return;
      }
      if (next > product.stock) {
        showToast('নির্বাচিত পরিমাণ বর্তমানে স্টকে নেই।', 'error');
        return;
      }
      setCardQuantities((prev) => ({ ...prev, [product.id]: next }));
    },
    [cardQuantities, showToast]
  );

  // একক পণ্য হিসেবে অর্ডার তালিকায় যোগ করা
  const addToIndividualOrder = useCallback(
    (productId, qtyOverride) => {
      const product = productsMap.get(productId);
      if (!product) return false;
      const minQty = getMinimumOrderQuantity(product);
      const qtyToAdd = qtyOverride ?? (cardQuantities[productId] ?? minQty);
      const validation = validateProductQuantity(product, qtyToAdd);
      if (!validation.valid) {
        showToast(validation.message, 'error');
        return false;
      }
      setIndividualCart((prev) => {
        const existing = prev.find((i) => i.productId === productId);
        if (existing) {
          const newQty = existing.quantity + validation.normalizedQty;
          if (newQty > product.stock) {
            showToast('নির্বাচিত পরিমাণ বর্তমানে স্টকে নেই।', 'error');
            return prev;
          }
          return prev.map((i) =>
            i.productId === productId ? { ...i, quantity: newQty } : i
          );
        }
        return [...prev, { productId, quantity: validation.normalizedQty }];
      });
      showToast('পণ্যটি আপনার অর্ডার তালিকায় যোগ হয়েছে।');
      return true;
    },
    [productsMap, cardQuantities, showToast]
  );

  // একক পণ্যের পরিমাণ আপডেট (মিনিমাম ও স্টক রুলসহ)
  const updateIndividualQuantity = useCallback(
    (productId, delta) => {
      const product = productsMap.get(productId);
      if (!product) return;
      const minQty = getMinimumOrderQuantity(product);
      setIndividualCart((prev) =>
        prev.map((i) => {
          if (i.productId !== productId) return i;
          const next = i.quantity + delta;
          if (next < minQty) {
            showToast(
              minQty === 2
                ? 'এই পণ্যটি অর্ডার করতে সর্বনিম্ন ২টি নিতে হবে।'
                : 'অর্ডার করার জন্য কমপক্ষে ১টি নির্বাচন করুন।',
              'error'
            );
            return i;
          }
          if (next > product.stock) {
            showToast('নির্বাচিত পরিমাণ বর্তমানে স্টকে নেই।', 'error');
            return i;
          }
          return { ...i, quantity: next };
        })
      );
    },
    [productsMap, showToast]
  );

  // একক পণ্য অর্ডার তালিকা থেকে মুছে ফেলা
  const removeFromIndividualOrder = useCallback(
    (productId) => {
      setIndividualCart((prev) => prev.filter((i) => i.productId !== productId));
      showToast('পণ্যটি অর্ডার তালিকা থেকে সরানো হয়েছে।');
    },
    [showToast]
  );

  // কম্বোতে পণ্য যোগ করা (৳২০০-এর নিচে হলে সর্বনিম্ন ২টি)
  const addToCombo = useCallback(
    (productId, qtyToAdd) => {
      const product = productsMap.get(productId);
      if (!product) return;
      if (product.status === 'out_of_stock' || product.stock <= 0) {
        showToast('দুঃখিত, এই পণ্যটি বর্তমানে স্টক আউট।', 'error');
        return;
      }
      const minQty = getMinimumOrderQuantity(product);
      const addAmount = qtyToAdd ?? minQty;

      setCart((prev) => {
        const existing = prev.find((i) => i.productId === productId);
        if (existing) {
          const nextQty = existing.quantity + 1;
          if (nextQty > product.stock) {
            showToast('নির্বাচিত পরিমাণ বর্তমানে স্টকে নেই।', 'error');
            return prev;
          }
          return prev.map((i) =>
            i.productId === productId ? { ...i, quantity: nextQty } : i
          );
        }
        return [...prev, { productId, quantity: Math.min(product.stock, Math.max(minQty, addAmount)) }];
      });
      if (minQty === 2) {
        showToast('এই পণ্যটি অর্ডার করতে সর্বনিম্ন ২টি নিতে হবে — ২টি যোগ করা হয়েছে।');
      } else {
        showToast(`"${product.name}" কম্বোতে যোগ হয়েছে!`);
      }
    },
    [productsMap, showToast]
  );

  // পরিমাণ আপডেট (মিনিমাম ও স্টক রুলসহ)
  const updateQuantity = useCallback(
    (productId, delta) => {
      const product = productsMap.get(productId);
      if (!product) return;
      const minQty = getMinimumOrderQuantity(product);
      setCart((prev) =>
        prev
          .map((i) => {
            if (i.productId !== productId) return i;
            const next = i.quantity + delta;
            if (next > 0 && next < minQty) {
              showToast('এই পণ্যটি অর্ডার করতে সর্বনিম্ন ২টি নিতে হবে।', 'error');
              return i;
            }
            if (next > product.stock) {
              showToast('নির্বাচিত পরিমাণ বর্তমানে স্টকে নেই।', 'error');
              return i;
            }
            return { ...i, quantity: Math.max(0, next) };
          })
          .filter((i) => i.quantity > 0)
      );
    },
    [productsMap, showToast]
  );

  // পণ্য মুছে ফেলা
  const removeFromCombo = useCallback((productId) => {
    setCart((prev) => prev.filter((i) => i.productId !== productId));
    showToast('পণ্যটি কম্বো থেকে সরানো হয়েছে।');
  }, [showToast]);

  // স্মার্ট কম্বো অ্যাপ্লাই
  const applySuggestedCombo = useCallback(
    (combo) => {
      const newItems = combo.productIds
        .map((id) => {
          const p = productsMap.get(id);
          return p && p.status === 'in_stock' ? { productId: id, quantity: 1 } : null;
        })
        .filter(Boolean);

      setCart(newItems);
      showToast(`"${combo.title}" আপনার কম্বো বিল্ডারে লোড হয়েছে!`);
      const el = document.getElementById('combo-builder');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    },
    [productsMap, showToast]
  );

  // ফিল্টার ও সার্চ করা পণ্য তালিকা
  const filteredProducts = useMemo(() => {
    let result = [...INITIAL_PRODUCTS];

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (p) => p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q)
      );
    }

    if (availabilityFilter === 'in_stock') {
      result = result.filter((p) => p.status === 'in_stock' && p.stock > 0);
    } else if (availabilityFilter === 'out_of_stock') {
      result = result.filter((p) => p.status === 'out_of_stock' || p.stock <= 0);
    }

    if (priceRange === 'under200') {
      result = result.filter((p) => p.price < 200);
    } else if (priceRange === '200to500') {
      result = result.filter((p) => p.price >= 200 && p.price <= 500);
    } else if (priceRange === 'above500') {
      result = result.filter((p) => p.price > 500);
    }

    if (sortBy === 'price_asc') {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price_desc') {
      result.sort((a, b) => b.price - a.price);
    }

    return result;
  }, [searchQuery, availabilityFilter, priceRange, sortBy]);

  // অর্ডার সামারি টেক্সট তৈরি (একক পণ্য + কাস্টম কম্বো একসাথে)
  const generateOrderSummary = () => {
    const lines = [
      `🍫 নতুন অর্ডার — ${STORE_CONFIG.brandNameBn} (${STORE_CONFIG.brandName})`,
      `━━━━━━━━━━━━━━━━━━━━`,
      `CUSTOMER INFORMATION`,
      `নাম: ${customerName.trim()}`,
      `মোবাইল: ${customerPhone.trim()}`,
      `ঠিকানা: ${customerAddress.trim()}`,
      `ডেলিভারি এলাকা: ${deliveryZone === 'dhaka' ? 'ঢাকার ভেতরে' : 'ঢাকার বাইরে'}`,
    ];

    if (unifiedOrder.individual.detailedItems.length > 0) {
      lines.push(``, `INDIVIDUAL PRODUCTS`);
      unifiedOrder.individual.detailedItems.forEach((item, idx) => {
        lines.push(
          `${toBnNumber(idx + 1)}. ${item.product.name}`,
          `   পরিমাণ: ${toBnNumber(item.quantity)} ${item.product.unit}`,
          `   একক মূল্য: ${formatPrice(item.unitPrice)}`,
          `   মোট: ${formatPrice(item.lineTotal)}`
        );
      });
    }

    if (unifiedOrder.combo.detailedItems.length > 0) {
      lines.push(
        ``,
        `CUSTOM COMBO`,
        `১. কাস্টম চকলেট কম্বো`,
        `   নির্বাচিত পণ্যসমূহ:`
      );
      unifiedOrder.combo.detailedItems.forEach((item) => {
        lines.push(`   - ${item.product.name} × ${toBnNumber(item.quantity)} ${item.product.unit}`);
      });
      lines.push(
        `   মূল মূল্য: ${formatPrice(unifiedOrder.combo.rawSubtotal)}`,
        `   কম্বো ছাড় (${toBnNumber(unifiedOrder.combo.discountPercent)}%): ${formatPrice(unifiedOrder.combo.discountAmount)}`,
        `   কম্বো মূল্য: ${formatPrice(unifiedOrder.combo.finalPayableWithoutDelivery)}`
      );
    }

    lines.push(
      ``,
      `ORDER TOTAL`,
      `Individual Products: ${formatPrice(unifiedOrder.individual.subtotal)}`,
      `Custom Combo: ${formatPrice(unifiedOrder.combo.finalPayableWithoutDelivery)}`,
      `Total Discount: ${formatPrice(unifiedOrder.totalDiscount)}`,
      `Delivery Charge: ${formatPrice(deliveryCharge)}`,
      ``,
      `FINAL PAYABLE: ${formatPrice(grandTotal)}`,
      ``,
      `PAYMENT METHOD:`,
      `Cash on Delivery`,
      `━━━━━━━━━━━━━━━━━━━━`,
      `ধন্যবাদ!`
    );

    return lines.join('\n');
  };

  // অর্ডার ফর্ম সাবমিট
  const handleOrderSubmit = (e) => {
    e.preventDefault();
    if (isSubmitting) return;

    const errors = {};
    if (!customerName.trim()) errors.name = 'আপনার নাম লিখুন।';
    if (!customerPhone.trim()) {
      errors.phone = 'ফোন নম্বর লিখুন।';
    } else if (!isValidBangladeshPhone(customerPhone)) {
      errors.phone = 'সঠিক বাংলাদেশি ফোন নম্বর দিন (যেমন: 017XXXXXXXX)।';
    }
    if (!customerAddress.trim() || customerAddress.trim().length < 8) {
      errors.address = 'সম্পূর্ণ ডেলিভারি ঠিকানা লিখুন।';
    }

    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      showToast('অনুগ্রহ করে সকল তথ্য সঠিকভাবে পূরণ করুন।', 'error');
      return;
    }

    setFormErrors({});
    setIsSubmitting(true);
    setTimeout(() => {
      const summary = generateOrderSummary();
      setOrderSummaryText(summary);
      setIsSummaryExpanded(true);
      setIsSubmitting(false);
      showToast('অর্ডারের বিস্তারিত তৈরি হয়েছে! এখন কপি করে WhatsApp বা Messenger-এ পাঠান।');
    }, 300);
  };

  // ক্লিপবোর্ডে কপি করা
  const copySummaryToClipboard = async () => {
    if (!orderSummaryText) return false;
    try {
      await navigator.clipboard.writeText(orderSummaryText);
      setIsCopied(true);
      showToast('অর্ডারের বিস্তারিত সফলভাবে কপি হয়েছে!');
      setTimeout(() => setIsCopied(false), 3000);
      return true;
    } catch {
      // ফলব্যাক মেথড
      const textarea = document.createElement('textarea');
      textarea.value = orderSummaryText;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setIsCopied(true);
      showToast('অর্ডারের বিস্তারিত কপি হয়েছে!');
      setTimeout(() => setIsCopied(false), 3000);
      return true;
    }
  };

  // WhatsApp ওপেন করা
  const handleOpenWhatsApp = async () => {
    await copySummaryToClipboard();
    const encoded = encodeURIComponent(orderSummaryText);
    const url = `https://wa.me/${STORE_CONFIG.whatsappNumber}?text=${encoded}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  // Messenger ওপেন করা
  const handleOpenMessenger = async () => {
    await copySummaryToClipboard();
    const url = `https://m.me/${STORE_CONFIG.messengerUsername}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  // স্ক্রল হেল্পার
  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div
      className="min-h-screen bg-[#FFF9F0] text-[#30221D] pb-24 md:pb-8 selection:bg-[#C58B45] selection:text-white"
      style={{ fontFamily: "'Noto Sans Bengali', sans-serif" }}
    >
      <style>{`
        .font-heading { font-family: 'Hind Siliguri', sans-serif; }
        .chocolate-gradient { background: linear-gradient(135deg, #24130F 0%, #4A251C 60%, #2E1610 100%); }
        .gold-gradient { background: linear-gradient(135deg, #C58B45 0%, #F5D9A5 50%, #C58B45 100%); }
        @keyframes jikjakBlink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.2; }
        }
        .animate-jikjak {
          animation: jikjakBlink 1s ease-in-out infinite;
        }
      `}</style>

      <Toast toast={toast} onClose={() => setToast(null)} />


{/* ================================================================= */}
{/* 1. HEADER (FULLY RESPONSIVE SINGLE-ROW NAVIGATION)                */}
{/* ================================================================= */}
<header className="sticky top-0 z-40 bg-[#24130F]/95 backdrop-blur-md text-white border-b border-[#C58B45]/30 shadow-lg">

  <div className="max-w-7xl mx-auto px-2 sm:px-6 lg:px-8">

    {/* Main Header Row */}
    <div className="h-16 flex items-center justify-between gap-2">

      {/* Brand Logo */}
      <div
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="flex items-center gap-1.5 sm:gap-2.5 cursor-pointer flex-shrink-0"
      >
        {/* My Elitshop SVG Logo */}
        <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-xl gold-gradient flex items-center justify-center shadow-md p-1">
          <img
            src="/favicon.svg"
            alt="My Elitshop Logo"
            className="w-full h-full object-contain"
          />
        </div>

        <div className="leading-tight">
          <h1 className="font-heading text-sm sm:text-xl font-bold tracking-wide text-[#F5D9A5]">
            {STORE_CONFIG.brandNameBn}
          </h1>

          <p className="text-[8px] sm:text-[10px] tracking-widest text-white/70 uppercase">
            {STORE_CONFIG.brandName}
          </p>
        </div>
      </div>

      {/* Navigation - Single Row */}
      <nav className="flex-1 min-w-0 flex items-center justify-center gap-3 sm:gap-5 lg:gap-6 text-[10px] sm:text-xs lg:text-sm text-white/85 overflow-x-auto whitespace-nowrap px-1">

        <button
          onClick={() => scrollToSection('products')}
          className="flex-shrink-0 hover:text-[#F5D9A5] transition"
        >
          সব চকলেট
        </button>

        <button
          onClick={() => scrollToSection('combos')}
          className="flex-shrink-0 hover:text-[#F5D9A5] transition"
        >
          স্মার্ট কম্বো
        </button>

        <button
          onClick={() => scrollToSection('combo-builder')}
          className="flex-shrink-0 hover:text-[#F5D9A5] transition"
        >
          কম্বো বিল্ডার
        </button>

        <button
          onClick={() => scrollToSection('faq')}
          className="flex-shrink-0 hover:text-[#F5D9A5] transition"
        >
          প্রশ্নোত্তর
        </button>

      </nav>

      {/* Cart Button */}
      <button
        onClick={() => scrollToSection('combo-builder')}
        className="flex-shrink-0 flex items-center gap-1 sm:gap-2 bg-[#C58B45] hover:bg-[#b37b39] text-[#24130F] font-semibold px-2 sm:px-3.5 py-2 rounded-xl text-xs sm:text-sm transition shadow-md cursor-pointer"
      >
        <ShoppingBag className="w-3.5 h-3.5 sm:w-4 sm:h-4" />

        <span>কার্ট</span>

        <span className="bg-[#24130F] text-[#F5D9A5] text-[10px] sm:text-xs px-1.5 sm:px-2 py-0.5 rounded-full">
          {toBnNumber(unifiedOrder.totalItemsCount)}
        </span>
      </button>

    </div>
  </div>
</header>



{/* ================================================================= */}
{/* 2. HERO BANNER (NEW YEAR 2027 IMAGE BACKGROUND)                   */}
{/* ================================================================= */}
<section className="chocolate-gradient text-white relative overflow-hidden">


{/* Responsive Background Image */}
<div className="absolute inset-0 z-0 bg-[#24130F] overflow-hidden">

  <img
    src="https://res.cloudinary.com/dfkg9envn/image/upload/v1798012752/New_Year_Chocolate_Gift_Celebration_kklqsh.avif"
    alt="MyElitShop Happy New Year 2027 Chocolate Gift Collection"
    className="
      absolute inset-0
      w-full h-full
      object-contain object-top
      sm:object-cover sm:object-center
    "
  />

  {/* Responsive Dark Overlay */}
  <div className="
    absolute inset-0
    bg-gradient-to-b
    from-[#24130F]/65
    via-[#24130F]/75
    to-[#24130F]/95
    sm:bg-gradient-to-r
    sm:from-[#24130F]/95
    sm:via-[#24130F]/85
    sm:to-[#24130F]/55
  " />

  {/* Bottom Gradient */}
  <div className="
    absolute inset-0
    bg-gradient-to-t
    from-[#24130F]/70
    via-transparent
    to-transparent
  " />

</div>


  {/* Decorative Background Effects */}
  <div className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-[#C58B45]/15 blur-3xl z-0" />
  <div className="absolute -bottom-24 -left-24 w-72 h-72 rounded-full bg-[#F5D9A5]/10 blur-3xl z-0" />

  {/* Hero Content */}
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20 relative z-10">

    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">

      {/* LEFT: Promotional Content */}
      <div className="lg:col-span-7 text-center lg:text-left">

        <div className="flex w-fit items-center gap-2 bg-[#24130F]/75 backdrop-blur-md border border-[#C58B45]/50 text-[#F5D9A5] text-xs sm:text-sm px-3.5 py-1.5 rounded-full mb-5">
          <Sparkles className="w-4 h-4" />
          <span>{STORE_CONFIG.tagline}</span>
        </div>

        <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight mb-4 drop-shadow-lg">
          নিজের পছন্দের চকলেট দিয়ে সাজিয়ে নিন{' '}
          <span className="text-[#F5D9A5]">
            আকর্ষণীয় কম্বো প্যাকেজ
          </span>
        </h2>

        <p className="text-white/90 text-sm sm:text-base max-w-2xl mx-auto lg:mx-0 mb-8 leading-relaxed drop-shadow-md">
          ৳২০০ বা তার বেশি মূল্যের চকলেট কম্বোতে যোগ করলেই পাচ্ছেন{' '}
          <strong className="text-[#F5D9A5]">
            ৮% পর্যন্ত নিশ্চিত ছাড়
          </strong>। সম্পূর্ণ ক্যাশ অন ডেলিভারি!
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3">

          <button
            onClick={() => scrollToSection('combo-builder')}
            className="w-full sm:w-auto flex items-center justify-center gap-2 bg-[#C58B45] hover:bg-[#b57c3a] text-[#24130F] font-bold px-7 py-3.5 rounded-2xl shadow-xl transition transform active:scale-95 cursor-pointer"
          >
            <Gift className="w-5 h-5" />
            <span>নিজের কম্বো তৈরি করুন</span>
          </button>

          <button
            onClick={() => scrollToSection('products')}
            className="w-full sm:w-auto flex items-center justify-center gap-2 bg-[#24130F]/60 hover:bg-white/20 backdrop-blur-sm border border-white/30 text-white font-semibold px-6 py-3.5 rounded-2xl transition cursor-pointer"
          >
            <span>সব চকলেট দেখুন</span>
            <ArrowRight className="w-4 h-4" />
          </button>

        </div>

        {/* Trust & Offer Highlights */}
        <div className="mt-8 grid grid-cols-3 gap-3 max-w-md mx-auto lg:mx-0 text-center">

          <div className="bg-[#24130F]/65 backdrop-blur-md border border-white/15 rounded-xl p-2.5">
            <p className="font-heading text-lg font-bold text-[#F5D9A5]">
              ৮% পর্যন্ত
            </p>
            <p className="text-[11px] text-white/80">
              কম্বো সাশ্রয়
            </p>
          </div>

          <div className="bg-[#24130F]/65 backdrop-blur-md border border-white/15 rounded-xl p-2.5">
            <p className="font-heading text-lg font-bold text-[#F5D9A5]">
              ১০০% COD
            </p>
            <p className="text-[11px] text-white/80">
              যাচাই করে টাকা
            </p>
          </div>

          <div className="bg-[#24130F]/65 backdrop-blur-md border border-white/15 rounded-xl p-2.5">
            <p className="font-heading text-lg font-bold text-[#F5D9A5]">
              নো লগইন
            </p>
            <p className="text-[11px] text-white/80">
              সহজ অর্ডার
            </p>
          </div>

        </div>
      </div>

      {/* RIGHT: Discount Tier Card */}
      <div className="lg:col-span-5 hidden sm:block">

        <div className="bg-[#24130F]/75 backdrop-blur-xl border border-[#C58B45]/50 rounded-3xl p-6 shadow-2xl">

          <h3 className="font-heading text-xl font-bold text-[#F5D9A5] mb-1 flex items-center gap-2">
            <Sparkles className="w-5 h-5" />
            কম্বো ডিসকাউন্ট চার্ট
          </h3>

          <p className="text-xs text-white/80 mb-4">
            শুধু ৳২০০ বা তার বেশি মূল্যের পণ্যগুলো ডিসকাউন্টে যুক্ত হবে।
          </p>

          <div className="space-y-2.5">

            {[...PRICING_CONFIG.tiers].reverse().map((tier) => (
              <div
                key={tier.minQty}
                className="flex items-center justify-between bg-[#24130F]/80 border border-white/10 rounded-xl px-4 py-2.5"
              >

                <span className="text-sm text-white/90">
                  {toBnNumber(tier.minQty)}{' '}
                  {tier.minQty === 5 ? 'বা তার বেশি' : 'টি'} যোগ্য পণ্য
                </span>

                <span className="bg-[#C58B45] text-[#24130F] font-bold text-xs px-2.5 py-1 rounded-full">
                  {toBnNumber(tier.percent)}% ছাড়
                </span>

              </div>
            ))}

          </div>
        </div>
      </div>

    </div>
  </div>
</section>


      {/* ================================================================= */}
      {/* 3. FEATURED SMART COMBOS (স্মার্ট কম্বো সাজেশন)                    */}
      {/* ================================================================= */}
      <section id="combos" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-6 gap-2">
          <div>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#24130F]">
              জনপ্রিয় স্মার্ট কম্বো প্যাকেজ
            </h2>
            <p className="text-sm text-[#4A251C]/80 mt-1">
              এক ক্লিকেই তৈরি কম্বো লোড করে নিজের মতো পরিবর্তন করে নিন।
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {SUGGESTED_COMBOS.map((combo) => {
            const tempItems = combo.productIds.map((id) => ({ productId: id, quantity: 1 }));
            const calc = calculateComboPricing(tempItems, productsMap);
            return (
              <div
                key={combo.id}
                className="bg-white rounded-2xl p-4 shadow-sm hover:shadow-md border border-[#C58B45]/25 transition flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <h3 className="font-heading text-lg font-bold text-[#24130F]">
                      {combo.title}
                    </h3>
                    <span className="bg-[#F5D9A5] text-[#24130F] text-xs font-bold px-2.5 py-1 rounded-full shrink-0">
                      {combo.badge}
                    </span>
                  </div>
                  <p className="text-xs text-[#30221D]/75 mb-3">{combo.description}</p>

                  <div className="flex -space-x-2 mb-4">
                    {combo.productIds.map((pid) => {
                      const p = productsMap.get(pid);
                      return p ? (
                        <SafeImage
                          key={pid}
                          src={p.images[0]}
                          alt={p.name}
                          className="w-10 h-10 rounded-full object-cover border-2 border-white shadow-sm"
                        />
                      ) : null;
                    })}
                  </div>
                </div>

                <div>
                  <div className="flex items-baseline justify-between text-xs mb-3 pt-2 border-t border-dashed border-[#C58B45]/30">
                    <span className="text-[#30221D]/60 line-through">
                      সাধারণ মূল্য: {formatPrice(calc.rawSubtotal)}
                    </span>
                    <span className="font-bold text-base text-[#4A251C]">
                      {formatPrice(calc.finalPayableWithoutDelivery)}
                    </span>
                  </div>
                  <button
                    onClick={() => applySuggestedCombo(combo)}
                    className="w-full bg-[#4A251C] hover:bg-[#24130F] text-[#F5D9A5] text-sm font-semibold py-2.5 rounded-xl transition cursor-pointer"
                  >
                    এই কম্বোটি নিন
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* ================================================================= */}
      {/* 4. PRODUCT LISTING, SEARCH & FILTER (সব চকলেট ও ফিল্টার)           */}
      {/* ================================================================= */}
      <section id="products" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
          <div>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#24130F]">
              আমাদের সকল চকলেট কালেকশন
            </h2>
            <p className="text-sm text-[#4A251C]/80 mt-1">
              মোট {toBnNumber(filteredProducts.length)} টি পণ্য পাওয়া গেছে
            </p>
          </div>

          <div className="flex items-center gap-2 w-full md:w-auto">
            <div className="relative flex-1 md:w-72">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#4A251C]/60" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="চকলেটের নাম লিখে খুঁজুন..."
                className="w-full pl-9 pr-4 py-2.5 bg-white border border-[#C58B45]/40 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#C58B45]"
              />
            </div>
            <button
              onClick={() => setShowFilters((s) => !s)}
              className="flex items-center gap-1.5 bg-white border border-[#C58B45]/40 px-4 py-2.5 rounded-xl text-sm font-semibold text-[#4A251C] hover:bg-[#F5D9A5]/20 transition cursor-pointer"
            >
              <Filter className="w-4 h-4" />
              <span className="hidden sm:inline">ফিল্টার</span>
            </button>
          </div>
        </div>

        {/* ফিল্টার ড্রপডাউন */}
        {showFilters && (
          <div className="bg-white border border-[#C58B45]/30 rounded-2xl p-4 mb-6 shadow-sm grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[#4A251C] mb-1.5">সাজান (Sort)</label>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="w-full bg-[#FFF9F0] border border-[#C58B45]/40 rounded-xl px-3 py-2 text-sm"
              >
                <option value="default">ডিফল্ট ক্রম</option>
                <option value="price_asc">কম মূল্য থেকে বেশি</option>
                <option value="price_desc">বেশি মূল্য থেকে কম</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#4A251C] mb-1.5">স্টক অবস্থা</label>
              <select
                value={availabilityFilter}
                onChange={(e) => setAvailabilityFilter(e.target.value)}
                className="w-full bg-[#FFF9F0] border border-[#C58B45]/40 rounded-xl px-3 py-2 text-sm"
              >
                <option value="all">সকল পণ্য</option>
                <option value="in_stock">স্টকে আছে (Available)</option>
                <option value="out_of_stock">স্টক আউট</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#4A251C] mb-1.5">মূল্য পরিসীমা</label>
              <select
                value={priceRange}
                onChange={(e) => setPriceRange(e.target.value)}
                className="w-full bg-[#FFF9F0] border border-[#C58B45]/40 rounded-xl px-3 py-2 text-sm"
              >
                <option value="all">সকল মূল্য</option>
                <option value="under200">৳২০০-এর নিচে</option>
                <option value="200to500">৳২০০ – ৳৫০০</option>
                <option value="above500">৳৫০০-এর উপরে</option>
              </select>
            </div>
          </div>
        )}

        {/* প্রোডাক্ট গ্রিড */}
        {filteredProducts.length === 0 ? (
          <div className="bg-white rounded-2xl p-10 text-center border border-[#C58B45]/20">
            <p className="text-base text-[#4A251C] font-semibold">দুঃখিত, কোনো চকলেট পাওয়া যায়নি।</p>
            <button
              onClick={() => {
                setSearchQuery('');
                setAvailabilityFilter('all');
                setPriceRange('all');
                setSortBy('default');
              }}
              className="mt-3 text-sm text-[#C58B45] underline font-semibold cursor-pointer"
            >
              সব ফিল্টার মুছুন
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {filteredProducts.map((product) => {
              const isOutOfStock = product.status === 'out_of_stock' || product.stock <= 0;
              const isEligible = product.price >= PRICING_CONFIG.minEligiblePrice;
              const cartItem = cart.find((i) => i.productId === product.id);

              return (
                <div
                  key={product.id}
                  className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl border border-[#C58B45]/20 transition flex flex-col justify-between group"
                >
                  <div>
                    <div
                      onClick={() => {
                        setSelectedProduct(product);
                        setModalImageIdx(0);
                      }}
                      className="relative aspect-square bg-[#FFF9F0] overflow-hidden cursor-pointer"
                    >
                      <SafeImage
                        src={product.images[0]}
                        alt={product.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                      />
                      <div className="absolute top-2.5 left-2.5 flex flex-col gap-1.5">
                        {isOutOfStock ? (
                          <span className="bg-red-600 text-white text-[10px] font-bold px-2.5 py-1 rounded-full shadow">
                            স্টক আউট
                          </span>
                        ) : (
                          <span className="bg-emerald-600 text-white text-[10px] font-bold px-2.5 py-1 rounded-full shadow">
                            স্টকে আছে
                          </span>
                        )}
                        {isEligible ? (
                          <span className="bg-[#24130F]/90 text-[#F5D9A5] text-[10px] font-semibold px-2.5 py-1 rounded-full shadow">
                            কম্বো ছাড় যোগ্য
                          </span>
                        ) : (
                          <span className="bg-amber-100 text-amber-900 text-[10px] font-semibold px-2.5 py-1 rounded-full shadow">
                            সর্বনিম্ন ২টি
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="p-4">
                      <p className="text-[11px] font-semibold text-[#C58B45] mb-1">
                        {product.category}
                      </p>
                      <h3
                        onClick={() => {
                          setSelectedProduct(product);
                          setModalImageIdx(0);
                        }}
                        className="font-heading font-bold text-[#24130F] text-base leading-snug mb-2 line-clamp-2 cursor-pointer hover:text-[#4A251C]"
                      >
                        {product.name}
                      </h3>

                      <div className="flex items-baseline gap-1.5 mb-2">
                        <span className="text-xl font-bold text-[#4A251C]">
                          {formatPrice(product.price)}
                        </span>
                        <span className="text-xs text-[#30221D]/65">/ {product.unit}</span>
                      </div>
                      {!isEligible && !isOutOfStock && (
                        <p className="text-[11px] text-amber-800 bg-amber-50 border border-amber-200 rounded-lg px-2 py-1 mb-2.5">
                          এই পণ্যটি অর্ডার করতে সর্বনিম্ন ২টি নিতে হবে।
                        </p>
                      )}
                    </div>

                    {/* একক অর্ডারের কোয়ান্টিটি সিলেক্টর */}
                    {!isOutOfStock && (
                      <div className="flex items-center justify-between bg-[#FFF9F0] border border-[#C58B45]/30 rounded-xl px-2.5 py-1.5 mb-2">
                        <span className="text-[11px] font-semibold text-[#4A251C]">পরিমাণ:</span>
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => changeCardQty(product, -1)}
                            className="p-1 bg-white rounded-lg border border-[#C58B45]/30 text-[#24130F] hover:bg-[#F5D9A5]/30 cursor-pointer"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="text-xs font-bold min-w-[20px] text-center">
                            {toBnNumber(getCardQty(product))}
                          </span>
                          <button
                            onClick={() => changeCardQty(product, 1)}
                            className="p-1 bg-white rounded-lg border border-[#C58B45]/30 text-[#24130F] hover:bg-[#F5D9A5]/30 cursor-pointer"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>
                        <span className="text-xs font-bold text-[#4A251C]">
                          {formatPrice(product.price * getCardQty(product))}
                        </span>
                      </div>
                    )}

                    {/* একক অর্ডার ও এখনই অর্ডার বাটন */}
                    <div className="grid grid-cols-2 gap-1.5 mb-1.5">
                      <button
                        disabled={isOutOfStock}
                        onClick={() => addToIndividualOrder(product.id)}
                        className={`py-2 rounded-xl text-[11px] font-bold transition ${
                          isOutOfStock
                            ? 'bg-gray-200 text-gray-500 cursor-not-allowed'
                            : 'bg-[#4A251C] hover:bg-[#24130F] text-[#F5D9A5] cursor-pointer'
                        }`}
                      >
                        অর্ডারে যোগ করুন
                      </button>
                      <button
                        disabled={isOutOfStock}
                        onClick={() => {
                          if (addToIndividualOrder(product.id)) {
                            setOrderSummaryText('');
                            setIsSummaryExpanded(false);
                            setIsOrderModalOpen(true);
                          }
                        }}
                        className={`py-2 rounded-xl text-[11px] font-bold transition ${
                          isOutOfStock
                            ? 'bg-gray-200 text-gray-500 cursor-not-allowed'
                            : 'bg-emerald-700 hover:bg-emerald-800 text-white cursor-pointer'
                        }`}
                      >
                        এখনই অর্ডার
                      </button>
                    </div>

                    <div className="flex items-center gap-2 pt-1">
                      <button
                        onClick={() => {
                          setSelectedProduct(product);
                          setModalImageIdx(0);
                        }}
                        className="px-3 py-2 rounded-xl border border-[#C58B45]/40 text-[#4A251C] hover:bg-[#F5D9A5]/20 text-[11px] font-semibold transition cursor-pointer"
                      >
                        বিস্তারিত
                      </button>

                      {cartItem ? (
                        <div className="flex-1 flex items-center justify-between bg-[#24130F] text-[#F5D9A5] rounded-xl px-2 py-1.5">
                          <button
                            onClick={() => updateQuantity(product.id, -1)}
                            className="p-0.5 hover:bg-white/10 rounded-lg cursor-pointer"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="text-xs font-bold">কম্বো: {toBnNumber(cartItem.quantity)}</span>
                          <button
                            onClick={() => updateQuantity(product.id, 1)}
                            className="p-0.5 hover:bg-white/10 rounded-lg cursor-pointer"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ) : (
                        <button
                          disabled={isOutOfStock}
                          onClick={() => addToCombo(product.id)}
                          className={`flex-1 py-2 rounded-xl text-[11px] font-bold transition flex items-center justify-center gap-1 ${
                            isOutOfStock
                              ? 'bg-gray-200 text-gray-500 cursor-not-allowed'
                              : 'bg-[#C58B45] hover:bg-[#b57c3a] text-[#24130F] shadow-sm cursor-pointer'
                          }`}
                        >
                          <Plus className="w-3.5 h-3.5" />
                          <span>কম্বোতে যোগ করুন</span>
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* ================================================================= */}
      {/* 5. CUSTOM COMBO BUILDER & LIVE PRICING ENGINE                     */}
      {/* ================================================================= */}
      <section id="combo-builder" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white rounded-3xl shadow-xl border border-[#C58B45]/30 overflow-hidden">
          <div className="chocolate-gradient text-white p-6 sm:p-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#F5D9A5]">
                  আপনার কাস্টম কম্বো বিল্ডার
                </h2>
                <p className="text-sm text-white/80 mt-1">
                  পছন্দের চকলেটগুলোর পরিমাণ পরিবর্তন করুন এবং সাথে সাথেই সাশ্রয় দেখুন।
                </p>
              </div>
              <div className="bg-white/10 border border-[#C58B45]/40 rounded-2xl px-4 py-2.5 text-center sm:text-right">
                <p className="text-xs text-white/75">যোগ্য পণ্য (৳২০০+)</p>
                <p className="font-heading text-xl font-bold text-[#F5D9A5]">
                  {toBnNumber(pricing.eligibleItemsCount)} টি ({toBnNumber(pricing.discountPercent)}% ছাড়)
                </p>
              </div>
            </div>

            {/* কম্বো প্রোগ্রেস বার */}
            <div className="mt-5 bg-[#24130F]/60 rounded-2xl p-3.5 border border-white/10">
              <div className="flex items-center justify-between text-xs mb-2">
                <span className="text-[#F5D9A5] font-semibold">
                  {pricing.nextTier
                    ? `আরও ${toBnNumber(pricing.itemsNeededForNextTier)} টি যোগ্য পণ্য (৳২০০+) যোগ করলেই পাবেন ${toBnNumber(pricing.nextTier.percent)}% ছাড়!`
                    : 'অভিনন্দন! আপনি সর্বোচ্চ ৮% কম্বো ডিসকাউন্ট আনলক করেছেন!'}
                </span>
                <span className="text-white/80">{toBnNumber(Math.min(5, pricing.eligibleItemsCount))}/৫</span>
              </div>
              <div className="w-full h-2.5 bg-white/15 rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#C58B45] transition-all duration-500 rounded-full"
                  style={{ width: `${Math.min(100, (pricing.eligibleItemsCount / 5) * 100)}%` }}
                />
              </div>
            </div>
          </div>

          <div className="p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* নির্বাচিত পণ্যের তালিকা */}
            <div className="lg:col-span-7 space-y-3">
              {pricing.detailedItems.length === 0 ? (
                <div className="bg-[#FFF9F0] border border-dashed border-[#C58B45]/50 rounded-2xl p-10 text-center">
                  <ShoppingBag className="w-12 h-12 mx-auto text-[#C58B45] mb-3 opacity-80" />
                  <h3 className="font-heading text-lg font-bold text-[#24130F] mb-1">
                    আপনার কম্বো এখনো খালি!
                  </h3>
                  <p className="text-sm text-[#4A251C]/75 mb-4">
                    উপরের তালিকা থেকে পছন্দের চকলেটগুলো "কম্বোতে যোগ করুন" বাটনে ক্লিক করে সাজিয়ে নিন।
                  </p>
                  <button
                    onClick={() => scrollToSection('products')}
                    className="bg-[#4A251C] text-[#F5D9A5] px-5 py-2.5 rounded-xl text-sm font-semibold hover:bg-[#24130F] transition cursor-pointer"
                  >
                    চকলেট নির্বাচন করুন
                  </button>
                </div>
              ) : (
                pricing.detailedItems.map((item) => (
                  <div
                    key={item.product.id}
                    className="flex flex-col sm:flex-row sm:items-center gap-4 bg-[#FFF9F0] border border-[#C58B45]/25 rounded-2xl p-3.5"
                  >
                    <SafeImage
                      src={item.product.images[0]}
                      alt={item.product.name}
                      className="w-16 h-16 rounded-xl object-cover shrink-0 border border-[#C58B45]/20"
                    />
                    <div className="flex-1 min-w-0">
                      <h4 className="font-heading font-bold text-[#24130F] text-sm sm:text-base truncate">
                        {item.product.name}
                      </h4>
                      <div className="flex flex-wrap items-center gap-2 text-xs text-[#4A251C]/80 mt-0.5">
                        <span>
                          {formatPrice(item.unitPrice)} / {item.product.unit}
                        </span>
                        {item.isEligible ? (
                          <span className="bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full text-[10px] font-semibold">
                            ডিসকাউন্ট যোগ্য
                          </span>
                        ) : (
                          <span className="bg-amber-100 text-amber-800 px-2 py-0.5 rounded-full text-[10px] font-semibold">
                            ডিসকাউন্টের বাইরে (&lt;৳২০০)
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center justify-between sm:justify-end gap-3">
                      <div className="flex items-center bg-white border border-[#C58B45]/40 rounded-xl">
                        <button
                          onClick={() => updateQuantity(item.product.id, -1)}
                          className="p-2 text-[#4A251C] hover:bg-[#F5D9A5]/20 rounded-l-xl cursor-pointer"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="px-3 text-sm font-bold text-[#24130F]">
                          {toBnNumber(item.quantity)}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.product.id, 1)}
                          className="p-2 text-[#4A251C] hover:bg-[#F5D9A5]/20 rounded-r-xl cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <div className="text-right min-w-[70px]">
                        <p className="font-bold text-[#24130F] text-sm">
                          {formatPrice(item.lineTotal)}
                        </p>
                      </div>

                      <button
                        onClick={() => removeFromCombo(item.product.id)}
                        className="p-2 text-red-600 hover:bg-red-50 rounded-xl transition cursor-pointer"
                        title="সরান"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* লাইভ প্রাইসিং ও সাশ্রয় সামারি (ইউনিফায়েড কার্ট) */}
            <div className="lg:col-span-5">
              <div className="bg-[#FFF9F0] border border-[#C58B45]/40 rounded-2xl p-5 sm:p-6 sticky top-24">
                <h3 className="font-heading text-xl font-bold text-[#24130F] mb-4 pb-3 border-b border-[#C58B45]/25">
                  আপনার অর্ডার ও লাইভ হিসাব
                </h3>

                {/* একক (Individual) পণ্যের তালিকা */}
                {unifiedOrder.individual.detailedItems.length > 0 && (
                  <div className="mb-4 pb-3 border-b border-dashed border-[#C58B45]/30">
                    <p className="text-xs font-bold text-[#4A251C] mb-2">
                      একক পণ্য (Individual Products) — ডিসকাউন্ট প্রযোজ্য নয়
                    </p>
                    <div className="space-y-2">
                      {unifiedOrder.individual.detailedItems.map((item) => (
                        <div
                          key={item.product.id}
                          className="flex items-center justify-between gap-2 bg-white border border-[#C58B45]/20 rounded-xl p-2 text-xs"
                        >
                          <div className="min-w-0 flex-1">
                            <p className="font-semibold text-[#24130F] truncate">{item.product.name}</p>
                            <p className="text-[11px] text-[#4A251C]/75">
                              {formatPrice(item.unitPrice)} × {toBnNumber(item.quantity)} {item.product.unit} ={' '}
                              <span className="font-bold">{formatPrice(item.lineTotal)}</span>
                            </p>
                          </div>
                          <div className="flex items-center gap-1">
                            <button
                              onClick={() => updateIndividualQuantity(item.product.id, -1)}
                              className="p-1 bg-[#FFF9F0] rounded border border-[#C58B45]/30 cursor-pointer"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <button
                              onClick={() => updateIndividualQuantity(item.product.id, 1)}
                              className="p-1 bg-[#FFF9F0] rounded border border-[#C58B45]/30 cursor-pointer"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                            <button
                              onClick={() => removeFromIndividualOrder(item.product.id)}
                              className="p-1 text-red-600 hover:bg-red-50 rounded cursor-pointer"
                            >
                              <Trash2 className="w-3 h-3" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div className="space-y-2.5 text-sm mb-5">
                  <div className="flex justify-between">
                    <span className="text-[#30221D]/80">একক পণ্যের মূল্য</span>
                    <span className="font-semibold">{formatPrice(unifiedOrder.individual.subtotal)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#30221D]/80">কম্বো পণ্যের মূল্য</span>
                    <span className="font-semibold">{formatPrice(unifiedOrder.combo.rawSubtotal)}</span>
                  </div>
                  <div className="flex justify-between text-xs text-[#4A251C]/75">
                    <span>কম্বো ডিসকাউন্ট যোগ্য (৳২০০+)</span>
                    <span>{formatPrice(unifiedOrder.combo.eligibleSubtotal)}</span>
                  </div>
                  <div className="flex justify-between text-emerald-700 font-semibold">
                    <span>কম্বো ডিসকাউন্ট ({toBnNumber(unifiedOrder.combo.discountPercent)}%)</span>
                    <span>-{formatPrice(unifiedOrder.totalDiscount)}</span>
                  </div>
                  <div className="flex justify-between items-center pt-3 border-t border-dashed border-[#C58B45]/40">
                    <span className="font-heading font-bold text-base text-[#24130F]">
                      মোট মূল্য (ডেলিভারি ছাড়া)
                    </span>
                    <span className="font-heading font-bold text-2xl text-[#4A251C]">
                      {formatPrice(unifiedOrder.individual.subtotal + unifiedOrder.combo.finalPayableWithoutDelivery)}
                    </span>
                  </div>
                </div>

                {unifiedOrder.totalDiscount > 0 && (
                  <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-3 mb-5 flex items-center justify-between text-emerald-900">
                    <span className="text-xs font-semibold flex items-center gap-1.5">
                      <Sparkles className="w-4 h-4 text-emerald-600" />
                      আপনার মোট কম্বো সাশ্রয়
                    </span>
                    <span className="font-bold text-base">{formatPrice(unifiedOrder.totalDiscount)}</span>
                  </div>
                )}

                <button
                  disabled={!unifiedOrder.hasAnyItems}
                  onClick={() => {
                    setOrderSummaryText('');
                    setIsSummaryExpanded(false);
                    setIsOrderModalOpen(true);
                  }}
                  className={`w-full py-3.5 rounded-2xl font-bold text-base transition flex items-center justify-center gap-2 shadow-lg ${
                    !unifiedOrder.hasAnyItems
                      ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                      : 'chocolate-gradient text-[#F5D9A5] hover:opacity-95 cursor-pointer active:scale-[0.98]'
                  }`}
                >
                  <Check className="w-5 h-5" />
                  <span>অর্ডার সম্পন্ন করুন</span>
                </button>

                <p className="text-[11px] text-center text-[#4A251C]/75 mt-3">
                  সম্পূর্ণ ক্যাশ অন ডেলিভারি • কোনো অগ্রিম টাকা লাগবে না
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 6. CASH ON DELIVERY TRUST BANNER (বিশ্বাস ও ডেলিভারি তথ্য)          */}
      {/* ================================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-[#24130F] text-white rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6 border border-[#C58B45]/40">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-2xl bg-[#C58B45]/20 flex items-center justify-center text-[#F5D9A5] shrink-0">
              <ShieldCheck className="w-7 h-7" />
            </div>
            <div>
              <h3 className="font-heading text-xl sm:text-2xl font-bold text-[#F5D9A5]">
                সম্পূর্ণ ক্যাশ অন ডেলিভারি।
              </h3>
              <p className="text-sm text-white/85 mt-1">
                হাতে পণ্য বুঝে পাওয়ার পর ডেলিভারি রাইডারকে টাকা প্রদান করুন। কোনো অগ্রিম পেমেন্টের প্রয়োজন নেই।
              </p>
            </div>
          </div>
          <div className="flex items-center gap-4 shrink-0 text-sm">
            <div className="bg-white/10 rounded-xl px-4 py-2.5 text-center">
              <p className="text-xs text-white/70">ঢাকার ভেতরে</p>
              <p className="font-bold text-[#F5D9A5]">{formatPrice(STORE_CONFIG.deliveryCharges.dhaka)}</p>
            </div>
            <div className="bg-white/10 rounded-xl px-4 py-2.5 text-center">
              <p className="text-xs text-white/70">ঢাকার বাইরে</p>
              <p className="font-bold text-[#F5D9A5]">{formatPrice(STORE_CONFIG.deliveryCharges.outsideDhaka)}</p>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 7. CUSTOMER REVIEWS (ক্রেতাদের রিভিউ)                               */}
      {/* ================================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="text-center mb-8">
          <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#24130F]">
            আমাদের ক্রেতারা যা বলছেন
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {CUSTOMER_REVIEWS.map((review) => (
            <div
              key={review.id}
              className="bg-white rounded-2xl p-6 shadow-sm border border-[#C58B45]/20"
            >
              <div className="flex items-center gap-1 text-[#C58B45] mb-3">
                {Array.from({ length: review.rating }).map((_, idx) => (
                  <Star key={idx} className="w-4 h-4 fill-[#C58B45]" />
                ))}
              </div>
              <p className="text-sm text-[#30221D]/85 leading-relaxed mb-4">
                “{review.comment}”
              </p>
              <div className="pt-3 border-t border-[#C58B45]/15">
                <p className="font-heading font-bold text-[#24130F] text-sm">{review.name}</p>
                <p className="text-xs text-[#4A251C]/70">{review.location}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ================================================================= */}
      {/* 8. FAQ SECTION (সচরাচর জিজ্ঞাসিত প্রশ্নোত্তর)                        */}
      {/* ================================================================= */}
      <section id="faq" className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="text-center mb-8">
          <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#24130F]">
            সচরাচর জিজ্ঞাসিত প্রশ্নোত্তর
          </h2>
        </div>
        <div className="space-y-3">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openFaqIdx === idx;
            return (
              <div
                key={idx}
                className="bg-white border border-[#C58B45]/25 rounded-2xl overflow-hidden shadow-sm"
              >
                <button
                  onClick={() => setOpenFaqIdx(isOpen ? -1 : idx)}
                  className="w-full flex items-center justify-between p-4 sm:p-5 text-left font-heading font-bold text-[#24130F] cursor-pointer"
                >
                  <span>{item.q}</span>
                  {isOpen ? (
                    <ChevronUp className="w-5 h-5 text-[#C58B45] shrink-0" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-[#C58B45] shrink-0" />
                  )}
                </button>
                {isOpen && (
                  <div className="px-4 sm:px-5 pb-5 text-sm text-[#30221D]/80 leading-relaxed border-t border-[#C58B45]/10 pt-3">
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* ================================================================= */}
      {/* 9. FOOTER (ফুটার)                                                 */}
      {/* ================================================================= */}
      <footer className="bg-[#24130F] text-white/80 pt-10 pb-24 md:pb-10 mt-8 border-t border-[#C58B45]/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-heading text-2xl font-bold text-[#F5D9A5]">
            {STORE_CONFIG.brandNameBn} ({STORE_CONFIG.brandName})
          </h2>
          <p className="text-sm text-white/70 mt-1">{STORE_CONFIG.tagline}</p>
          <p className="text-xs text-white/50 mt-6">
            © {new Date().getFullYear()} {STORE_CONFIG.brandName}. সর্বস্বত্ব সংরক্ষিত।
          </p>
        </div>
      </footer>

      {/* ================================================================= */}
      {/* 10. MOBILE STICKY BOTTOM BAR                                      */}
      {/* ================================================================= */}
      <div className="fixed bottom-0 left-0 right-0 z-40 md:hidden bg-[#24130F]/95 backdrop-blur-md text-white border-t border-[#C58B45]/40 px-4 py-3 shadow-2xl">
        <div className="flex items-center justify-between gap-3">
          <div onClick={() => scrollToSection('combo-builder')} className="cursor-pointer">
            <p className="text-[11px] text-white/75">
              {toBnNumber(unifiedOrder.totalItemsCount)} টি পণ্য নির্বাচিত
            </p>
            <p className="font-heading font-bold text-lg text-[#F5D9A5] leading-none">
              {formatPrice(unifiedOrder.individual.subtotal + unifiedOrder.combo.finalPayableWithoutDelivery)}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => scrollToSection('combo-builder')}
              className="bg-white/10 border border-white/20 px-3 py-2 rounded-xl text-xs font-semibold"
            >
              কার্ট দেখুন
            </button>
            <button
              disabled={!unifiedOrder.hasAnyItems}
              onClick={() => {
                setOrderSummaryText('');
                setIsSummaryExpanded(false);
                setIsOrderModalOpen(true);
              }}
              className={`px-4 py-2 rounded-xl text-xs font-bold ${
                !unifiedOrder.hasAnyItems
                  ? 'bg-gray-600 text-gray-300'
                  : 'bg-[#C58B45] text-[#24130F]'
              }`}
            >
              অর্ডার করুন
            </button>
          </div>
        </div>
      </div>

      {/* ================================================================= */}
      {/* 11. PRODUCT DETAILS MODAL (পণ্যের বিস্তারিত ও গ্যালারি)            */}
      {/* ================================================================= */}
      {selectedProduct && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-3xl w-full overflow-hidden shadow-2xl my-auto">
            <div className="grid grid-cols-1 md:grid-cols-2">
              <div className="bg-[#FFF9F0] p-4 flex flex-col gap-3">
                <div className="relative aspect-square rounded-2xl overflow-hidden bg-white border border-[#C58B45]/20">
                  <SafeImage
                    src={selectedProduct.images[modalImageIdx] || selectedProduct.images[0]}
                    alt={selectedProduct.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                {selectedProduct.images.length > 1 && (
                  <div className="flex items-center gap-2">
                    {selectedProduct.images.map((img, i) => (
                      <button
                        key={i}
                        onClick={() => setModalImageIdx(i)}
                        className={`w-16 h-16 rounded-xl overflow-hidden border-2 transition cursor-pointer ${
                          modalImageIdx === i ? 'border-[#C58B45]' : 'border-transparent opacity-70'
                        }`}
                      >
                        <SafeImage src={img} alt="thumb" className="w-full h-full object-cover" />
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <div className="p-5 sm:p-6 flex flex-col justify-between max-h-[85vh] overflow-y-auto">
                <div>
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <span className="text-xs font-semibold text-[#C58B45]">
                      {selectedProduct.category}
                    </span>
                    <button
                      onClick={() => setSelectedProduct(null)}
                      className="p-1.5 bg-[#FFF9F0] rounded-full hover:bg-[#F5D9A5]/40 cursor-pointer"
                    >
                      <X className="w-5 h-5 text-[#24130F]" />
                    </button>
                  </div>

                  <h3 className="font-heading text-xl font-bold text-[#24130F] mb-2">
                    {selectedProduct.name}
                  </h3>
                  <div className="flex items-baseline gap-2 mb-4">
                    <span className="text-2xl font-bold text-[#4A251C]">
                      {formatPrice(selectedProduct.price)}
                    </span>
                    <span className="text-sm text-[#30221D]/70">/ {selectedProduct.unit}</span>
                  </div>

                  <div className="space-y-3 text-sm text-[#30221D]/85">
                    <div>
                      <h4 className="font-bold text-[#24130F] text-xs mb-1">পণ্যের পরিচিতি</h4>
                      <p className="text-xs leading-relaxed">{selectedProduct.overview}</p>
                    </div>
                    <div>
                      <h4 className="font-bold text-[#24130F] text-xs mb-1">বিশেষ বৈশিষ্ট্য</h4>
                      <ul className="list-disc list-inside text-xs space-y-1">
                        {selectedProduct.highlights.map((h, i) => (
                          <li key={i}>{h}</li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-bold text-[#24130F] text-xs mb-1">স্বাদ ও টেক্সচার</h4>
                      <p className="text-xs">{selectedProduct.tasteTexture}</p>
                    </div>
                    <div className="bg-[#FFF9F0] p-3 rounded-xl text-xs border border-[#C58B45]/20">
                      <p>
                        <strong>প্যাকেজ তথ্য:</strong> {selectedProduct.packageInfo}
                      </p>
                      <p className="mt-1">
                        <strong>স্টক অবস্থা:</strong>{' '}
                        {selectedProduct.status === 'out_of_stock' ? 'স্টক আউট' : 'স্টকে আছে'}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="pt-4 mt-4 border-t border-[#C58B45]/20">
                  <button
                    disabled={selectedProduct.status === 'out_of_stock'}
                    onClick={() => {
                      addToCombo(selectedProduct.id);
                      setSelectedProduct(null);
                    }}
                    className={`w-full py-3 rounded-xl font-bold text-sm transition ${
                      selectedProduct.status === 'out_of_stock'
                        ? 'bg-gray-200 text-gray-500 cursor-not-allowed'
                        : 'bg-[#C58B45] hover:bg-[#b57c3a] text-[#24130F] cursor-pointer'
                    }`}
                  >
                    {selectedProduct.status === 'out_of_stock'
                      ? 'বর্তমানে স্টক নেই'
                      : 'কম্বোতে যোগ করুন'}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ================================================================= */}
      {/* 12. ORDER CONFIRMATION POPUP (অর্ডার পপআপ ও WhatsApp/Messenger)   */}
      {/* ================================================================= */}
      {isOrderModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl my-auto">
            <div className="chocolate-gradient text-white p-5 flex items-center justify-between">
              <div>
                <h3 className="font-heading text-xl font-bold text-[#F5D9A5]">
                  অর্ডার সম্পন্ন করুন
                </h3>
                <p className="text-xs text-white/75">ক্যাশ অন ডেলিভারি</p>
              </div>
              <button
                onClick={() => setIsOrderModalOpen(false)}
                className="p-2 bg-white/10 hover:bg-white/20 rounded-full cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-5 sm:p-6 max-h-[80vh] overflow-y-auto space-y-4">
              {!isSummaryExpanded ? (
                <form onSubmit={handleOrderSubmit} className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-[#24130F] mb-1">
                      আপনার নাম *
                    </label>
                    <input
                      type="text"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="যেমন: তানভীর আহমেদ"
                      className="w-full px-3.5 py-2.5 bg-[#FFF9F0] border border-[#C58B45]/40 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#C58B45]"
                    />
                    {formErrors.name && (
                      <p className="text-xs text-red-600 mt-1">{formErrors.name}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#24130F] mb-1">
                      মোবাইল নম্বর *
                    </label>
                    <input
                      type="tel"
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      placeholder="017XXXXXXXX"
                      className="w-full px-3.5 py-2.5 bg-[#FFF9F0] border border-[#C58B45]/40 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#C58B45]"
                    />
                    {formErrors.phone && (
                      <p className="text-xs text-red-600 mt-1">{formErrors.phone}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#24130F] mb-1">
                      সম্পূর্ণ ঠিকানা *
                    </label>
                    <textarea
                      rows="2"
                      value={customerAddress}
                      onChange={(e) => setCustomerAddress(e.target.value)}
                      placeholder="বাসা/রোড নম্বর, এলাকা/গ্রাম, থানা ও জেলা"
                      className="w-full px-3.5 py-2.5 bg-[#FFF9F0] border border-[#C58B45]/40 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#C58B45]"
                    />
                    {formErrors.address && (
                      <p className="text-xs text-red-600 mt-1">{formErrors.address}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#24130F] mb-1.5">
                      ডেলিভারি এলাকা নির্বাচন করুন
                    </label>
                    <div className="grid grid-cols-2 gap-2.5">
                      <button
                        type="button"
                        onClick={() => setDeliveryZone('dhaka')}
                        className={`p-3 rounded-xl border text-left transition cursor-pointer ${
                          deliveryZone === 'dhaka'
                            ? 'bg-[#24130F] text-[#F5D9A5] border-[#24130F]'
                            : 'bg-[#FFF9F0] text-[#30221D] border-[#C58B45]/30'
                        }`}
                      >
                        <p className="text-xs font-bold">ঢাকার ভেতরে</p>
                        <p className="text-sm font-bold">{formatPrice(STORE_CONFIG.deliveryCharges.dhaka)}</p>
                      </button>
                      <button
                        type="button"
                        onClick={() => setDeliveryZone('outsideDhaka')}
                        className={`p-3 rounded-xl border text-left transition cursor-pointer ${
                          deliveryZone === 'outsideDhaka'
                            ? 'bg-[#24130F] text-[#F5D9A5] border-[#24130F]'
                            : 'bg-[#FFF9F0] text-[#30221D] border-[#C58B45]/30'
                        }`}
                      >
                        <p className="text-xs font-bold">ঢাকার বাইরে</p>
                        <p className="text-sm font-bold">{formatPrice(STORE_CONFIG.deliveryCharges.outsideDhaka)}</p>
                      </button>
                    </div>
                  </div>

                  <div className="bg-[#FFF9F0] p-3.5 rounded-xl border border-[#C58B45]/30 text-sm space-y-1">
                    <div className="flex justify-between">
                      <span>একক পণ্যের মূল্য</span>
                      <span>{formatPrice(unifiedOrder.individual.subtotal)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>কম্বো মূল্য (ছাড়সহ)</span>
                      <span>{formatPrice(unifiedOrder.combo.finalPayableWithoutDelivery)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>ডেলিভারি চার্জ</span>
                      <span>{formatPrice(deliveryCharge)}</span>
                    </div>
                    <div className="flex justify-between font-bold text-[#24130F] pt-1.5 border-t border-[#C58B45]/20">
                      <span>মোট প্রদেয়</span>
                      <span>{formatPrice(grandTotal)}</span>
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-3.5 rounded-2xl bg-[#C58B45] hover:bg-[#b57c3a] text-[#24130F] font-bold text-base shadow-lg transition cursor-pointer"
                  >
                    {isSubmitting ? 'তৈরি হচ্ছে...' : 'অর্ডার সামারি তৈরি করুন'}
                  </button>
                </form>
              ) : (
                <div className="space-y-4">
                  <div className="bg-amber-50 border border-amber-200 rounded-xl p-3 text-xs text-amber-900 leading-relaxed">
                    <strong className="text-red-700 animate-jikjak">নির্দেশনা:</strong> অর্ডারের বিস্তারিত কপি করুন, তারপর WhatsApp অথবা Messenger খুলে মেসেজ বক্সে পেস্ট করে পাঠিয়ে দিন।
                  </div>

                  <pre className="bg-[#FFF9F0] border border-[#C58B45]/40 rounded-xl p-3.5 text-xs whitespace-pre-wrap font-sans leading-relaxed max-h-56 overflow-y-auto">
                    {orderSummaryText}
                  </pre>

                  <button
                    onClick={copySummaryToClipboard}
                    className="w-full py-3 rounded-xl bg-[#24130F] text-[#F5D9A5] font-bold text-sm flex items-center justify-center gap-2 hover:opacity-95 cursor-pointer"
                  >
                    {isCopied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                    <span>{isCopied ? 'কপি হয়েছে!' : 'অর্ডার কপি করুন'}</span>
                  </button>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <button
                      onClick={handleOpenWhatsApp}
                      className="py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm flex items-center justify-center gap-2 shadow cursor-pointer"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>WhatsApp-এ অর্ডার করুন</span>
                    </button>
                    <button
                      onClick={handleOpenMessenger}
                      className="py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm flex items-center justify-center gap-2 shadow cursor-pointer"
                    >
                      <Send className="w-4 h-4" />
                      <span>Messenger-এ অর্ডার করুন</span>
                    </button>
                  </div>

                  <button
                    onClick={() => setIsSummaryExpanded(false)}
                    className="w-full text-xs text-[#4A251C] underline text-center cursor-pointer"
                  >
                    তথ্য পরিবর্তন করুন
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}