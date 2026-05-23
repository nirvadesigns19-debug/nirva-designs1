/* ============================================================
   NIRVA DESIGNS — Premium Personalized Gifting Platform
   Luxury Black + Gold | Glassmorphism | Full Ecommerce
   ============================================================ */

import { useState, useEffect, useRef, createContext, useContext } from "react";
import {
  ShoppingBag, Heart, Search, User, Star, ChevronRight, X, Plus, Minus,
  Package, Truck, CheckCircle, Clock, MapPin, LogOut, Settings, BarChart2,
  Edit, Trash2, ArrowRight, Gift, Sparkles, Crown, Shield, Menu, ChevronDown,
  Lock, TrendingUp, Users, DollarSign, ShoppingCart, Bell, Filter, Eye,
  Instagram, Facebook, Twitter, Phone, Mail, Tag, Award, Zap, AlertCircle,
  RefreshCw, Camera, ChevronLeft, Home as HomeIcon, List, Check, Loader,
  HeartOff, PlusCircle, Image as ImageIcon, LayoutGrid, Sliders
} from "lucide-react";
import { AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

/* ============================================================
   GLOBAL STYLES INJECTION
   ============================================================ */
const useGlobalStyles = () => {
  useEffect(() => {
    const link = document.createElement("link");
    link.href = "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;0,700;1,400&family=Jost:wght@200;300;400;500;600;700&family=Cinzel:wght@400;500;600&display=swap";
    link.rel = "stylesheet";
    document.head.appendChild(link);

    const style = document.createElement("style");
    style.id = "nirva-global";
    style.textContent = `
      *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
      :root {
        --black: #050505; --dark: #0c0a06; --dark2: #13100a; --dark3: #1a1610;
        --gold: #D4AF37; --gold-light: #F0C060; --gold-dark: #9A7A1A;
        --gold-pale: rgba(212,175,55,0.08); --gold-border: rgba(212,175,55,0.2);
        --white: #FFFFFF; --text-muted: #7A7060; --text-light: #C0B090;
        --card: rgba(18,14,6,0.92); --glass: rgba(212,175,55,0.04);
        --r: 10px; --r-lg: 18px; --r-xl: 28px;
        --shadow: 0 0 40px rgba(212,175,55,0.12);
        --shadow-hover: 0 8px 60px rgba(212,175,55,0.28);
        --transition: all 0.32s cubic-bezier(.4,0,.2,1);
        --font-d: 'Cormorant Garamond', Georgia, serif;
        --font-a: 'Cinzel', serif;
        --font-b: 'Jost', sans-serif;
      }
      html { scroll-behavior: smooth; }
      body { background: var(--dark); color: #fff; font-family: var(--font-b); overflow-x: hidden; -webkit-font-smoothing: antialiased; }
      ::-webkit-scrollbar { width: 5px; }
      ::-webkit-scrollbar-track { background: var(--dark); }
      ::-webkit-scrollbar-thumb { background: var(--gold-dark); border-radius: 3px; }
      ::-webkit-scrollbar-thumb:hover { background: var(--gold); }

      .gold-text { background: linear-gradient(135deg,#C8A020,#D4AF37,#F0C060,#D4AF37); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text; }
      .shimmer-text { background: linear-gradient(90deg,#C8A020 0%,#F0C060 30%,#fff 50%,#F0C060 70%,#C8A020 100%); background-size: 200% auto; -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text; animation: shimmer 5s linear infinite; }

      .glass { background: var(--card); backdrop-filter: blur(24px); -webkit-backdrop-filter: blur(24px); border: 1px solid var(--gold-border); border-radius: var(--r); }
      .glass-hover { transition: var(--transition); }
      .glass-hover:hover { border-color: rgba(212,175,55,0.45); box-shadow: var(--shadow-hover); transform: translateY(-4px); }

      .btn-gold { background: linear-gradient(135deg,#9A7A1A,#D4AF37,#F0C060,#D4AF37); background-size: 200% 200%; border: none; cursor: pointer; font-family: var(--font-b); font-weight: 600; letter-spacing: 2px; text-transform: uppercase; transition: var(--transition); color: #050505; padding: 13px 30px; border-radius: 6px; font-size: 12px; display: inline-flex; align-items: center; gap: 8px; }
      .btn-gold:hover { background-position: right; box-shadow: 0 0 35px rgba(212,175,55,0.55); transform: translateY(-2px); }
      .btn-gold:active { transform: translateY(0); }
      .btn-outline { background: transparent; border: 1px solid rgba(212,175,55,0.45); color: var(--gold); cursor: pointer; font-family: var(--font-b); font-weight: 500; letter-spacing: 2px; text-transform: uppercase; transition: var(--transition); padding: 12px 28px; border-radius: 6px; font-size: 12px; display: inline-flex; align-items: center; gap: 8px; }
      .btn-outline:hover { background: var(--gold-pale); border-color: var(--gold); box-shadow: 0 0 20px rgba(212,175,55,0.18); }
      .btn-ghost { background: transparent; border: none; cursor: pointer; color: var(--text-muted); transition: var(--transition); padding: 8px; border-radius: 6px; display: inline-flex; align-items: center; justify-content: center; }
      .btn-ghost:hover { color: var(--gold); background: var(--gold-pale); }

      .nav-link { position: relative; color: rgba(255,255,255,.65); text-decoration: none; font-weight: 400; letter-spacing: .5px; font-size: 13px; transition: color .3s; padding: 4px 0; cursor: pointer; background: none; border: none; font-family: var(--font-b); }
      .nav-link::after { content: ''; position: absolute; bottom: -3px; left: 0; width: 0; height: 1px; background: linear-gradient(90deg,var(--gold),var(--gold-light)); transition: width .35s ease; }
      .nav-link:hover, .nav-link.active { color: var(--gold-light); }
      .nav-link:hover::after, .nav-link.active::after { width: 100%; }

      .section-label { font-family: var(--font-a); font-size: 11px; letter-spacing: 4px; text-transform: uppercase; color: var(--gold); margin-bottom: 10px; display: block; }
      .section-title { font-family: var(--font-d); font-size: clamp(2rem,4vw,3.2rem); font-weight: 400; line-height: 1.15; color: #fff; }
      .section-title em { font-style: italic; color: var(--gold-light); }
      .divider { width: 50px; height: 1px; background: linear-gradient(90deg,transparent,var(--gold),transparent); margin: 14px 0; }
      .divider-center { margin: 14px auto; }

      .card { background: var(--card); border: 1px solid var(--gold-border); border-radius: var(--r); }
      .price { font-weight: 600; color: var(--gold-light); font-family: var(--font-b); }
      .price-original { text-decoration: line-through; color: var(--text-muted); font-size: .88em; }
      .badge-discount { background: linear-gradient(135deg,#D4AF37,#9A7A1A); color: #050505; font-size: 11px; font-weight: 700; padding: 2px 8px; border-radius: 20px; }

      .status { display: inline-flex; align-items: center; gap: 5px; padding: 3px 12px; border-radius: 20px; font-size: 11px; font-weight: 600; letter-spacing: .8px; text-transform: uppercase; }
      .s-pending { background: rgba(255,170,0,.12); color: #FFA800; border: 1px solid rgba(255,170,0,.28); }
      .s-confirmed { background: rgba(0,200,100,.1); color: #00C87A; border: 1px solid rgba(0,200,100,.28); }
      .s-shipped { background: rgba(0,150,255,.1); color: #0096FF; border: 1px solid rgba(0,150,255,.28); }
      .s-delivered { background: rgba(212,175,55,.12); color: #D4AF37; border: 1px solid rgba(212,175,55,.28); }
      .s-cancelled { background: rgba(255,60,60,.1); color: #FF4444; border: 1px solid rgba(255,60,60,.28); }

      input, textarea, select { font-family: var(--font-b); }
      input:focus, textarea:focus, select:focus { outline: none; }

      @keyframes fadeIn { from{opacity:0} to{opacity:1} }
      @keyframes fadeUp { from{opacity:0;transform:translateY(28px)} to{opacity:1;transform:translateY(0)} }
      @keyframes shimmer { 0%{background-position:-200% center} 100%{background-position:200% center} }
      @keyframes float { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-12px)} }
      @keyframes spin { to{transform:rotate(360deg)} }
      @keyframes slideRight { from{transform:translateX(100%);opacity:0} to{transform:translateX(0);opacity:1} }
      @keyframes pulse-gold { 0%,100%{box-shadow:0 0 15px rgba(212,175,55,.2)} 50%{box-shadow:0 0 40px rgba(212,175,55,.5)} }
      @keyframes zoomIn { from{opacity:0;transform:scale(.94)} to{opacity:1;transform:scale(1)} }

      .fade-in { animation: fadeIn .5s ease-out; }
      .fade-up { animation: fadeUp .6s ease-out; }
      .zoom-in { animation: zoomIn .4s ease-out; }
      .float { animation: float 5s ease-in-out infinite; }
      .spin { animation: spin 1.2s linear infinite; }

      .overlay { position:fixed; inset:0; background:rgba(5,5,5,.88); backdrop-filter:blur(12px); z-index:1000; display:flex; align-items:center; justify-content:center; animation:fadeIn .3s ease-out; padding:16px; }

      @media(max-width:768px){ .hide-mob{display:none!important} .section-title{font-size:1.9rem} }
      @media(min-width:769px){ .hide-desk{display:none!important} }

      table{border-collapse:collapse;width:100%}
      th{text-align:left;padding:11px 14px;font-weight:500;font-size:11px;letter-spacing:1.5px;text-transform:uppercase;color:var(--gold);border-bottom:1px solid var(--gold-border)}
      td{padding:13px 14px;font-size:13px;border-bottom:1px solid rgba(212,175,55,.07);vertical-align:middle}
      tr:hover td{background:rgba(212,175,55,.03)}

      .hero-bg {
        background:
          radial-gradient(ellipse 70% 60% at 15% 55%,rgba(212,175,55,.09) 0%,transparent 55%),
          radial-gradient(ellipse 50% 40% at 85% 20%,rgba(212,175,55,.06) 0%,transparent 50%),
          radial-gradient(ellipse 60% 50% at 50% 90%,rgba(160,120,32,.06) 0%,transparent 55%),
          linear-gradient(180deg,#050505 0%,#0c0a06 60%,#050505 100%);
      }
      .product-img { transition: transform .7s cubic-bezier(.4,0,.2,1); }
      .product-img:hover { transform: scale(1.07); }

      .toast { position:fixed; bottom:28px; right:28px; z-index:9999; animation:slideRight .4s ease-out; }
      .cart-count { position:absolute; top:-7px; right:-7px; background:linear-gradient(135deg,#D4AF37,#F0C060); color:#050505; border-radius:50%; width:17px; height:17px; font-size:10px; font-weight:700; display:flex; align-items:center; justify-content:center; }
      .wishlist-active { color:var(--gold)!important; fill:var(--gold)!important; }
      .star-on { color:#D4AF37; fill:#D4AF37; }
      .star-off { color:rgba(212,175,55,.25); fill:rgba(212,175,55,.25); }

      .admin-sidebar-link { display:flex; align-items:center; gap:10px; padding:10px 14px; border-radius:8px; color:var(--text-muted); font-size:13px; font-weight:500; cursor:pointer; transition:var(--transition); border:none; background:none; font-family:var(--font-b); width:100%; text-align:left; }
      .admin-sidebar-link:hover { background:var(--gold-pale); color:var(--gold-light); }
      .admin-sidebar-link.active { background:rgba(212,175,55,.14); color:var(--gold-light); border-right:2px solid var(--gold); }

      .input-field { background:rgba(18,14,6,.8); border:1px solid var(--gold-border); color:#fff; padding:11px 14px; border-radius:8px; font-family:var(--font-b); font-size:14px; width:100%; transition:var(--transition); }
      .input-field:focus { border-color:rgba(212,175,55,.6); box-shadow:0 0 16px rgba(212,175,55,.1); }
      .input-field::placeholder { color:var(--text-muted); }
      select.input-field option { background:var(--dark2); color:#fff; }

      .range-slider { -webkit-appearance:none; width:100%; height:3px; background:var(--gold-border); border-radius:2px; outline:none; }
      .range-slider::-webkit-slider-thumb { -webkit-appearance:none; width:16px; height:16px; border-radius:50%; background:var(--gold); cursor:pointer; box-shadow:0 0 8px rgba(212,175,55,.5); }

      .tag { display:inline-flex; align-items:center; padding:3px 10px; border-radius:20px; font-size:11px; font-weight:500; background:var(--gold-pale); color:var(--gold); border:1px solid var(--gold-border); margin:2px; cursor:pointer; transition:var(--transition); }
      .tag:hover, .tag.active { background:rgba(212,175,55,.18); border-color:var(--gold); }

      .qty-btn { background:var(--gold-pale); border:1px solid var(--gold-border); color:#fff; width:30px; height:30px; border-radius:6px; cursor:pointer; display:flex; align-items:center; justify-content:center; transition:var(--transition); font-family:var(--font-b); }
      .qty-btn:hover { background:rgba(212,175,55,.18); border-color:var(--gold); }
    `;
    document.head.appendChild(style);
    return () => { document.head.removeChild(link); document.head.removeChild(style); };
  }, []);
};

/* ============================================================
   CONSTANTS & MOCK DATA
   ============================================================ */
const CATEGORIES = [
  { id: "acrylic", name: "Acrylic Frames", icon: "🖼️", desc: "Crystal-clear acrylic photo frames", color: "linear-gradient(135deg,#1a1028,#2d1f4a)" },
  { id: "personalized", name: "Personalized Gifts", icon: "✨", desc: "Unique gifts with a personal touch", color: "linear-gradient(135deg,#1a1008,#3a2a00)" },
  { id: "couple", name: "Couple Gifts", icon: "💑", desc: "Perfect gifts for the two of you", color: "linear-gradient(135deg,#1a0814,#3a1028)" },
  { id: "birthday", name: "Birthday Gifts", icon: "🎂", desc: "Make every birthday memorable", color: "linear-gradient(135deg,#1a1000,#3a2800)" },
  { id: "festival", name: "Festival Gifts", icon: "🪔", desc: "Celebrate every festival in style", color: "linear-gradient(135deg,#0a1a10,#103020)" },
  { id: "posters", name: "Custom Posters", icon: "🎨", desc: "Bespoke art prints for every room", color: "linear-gradient(135deg,#0a0a1a,#101038)" },
  { id: "anniversary", name: "Anniversary Gifts", icon: "💍", desc: "Cherish every milestone forever", color: "linear-gradient(135deg,#1a0a00,#2a1600)" },
];

const PRODUCTS = [
  { id: "p1", name: "Crystal Acrylic Wall Frame", category: "acrylic", price: 1299, originalPrice: 1899, rating: 4.8, reviews: 124, stock: 15, tag: "Bestseller", desc: "Premium crystal-clear acrylic frame with UV-resistant coating. Perfect for preserving your most cherished memories. Available in multiple sizes.", images: ["acrylic1", "acrylic2"], features: ["UV Resistant", "Crystal Clear", "Wall Mount Included", "Sizes 4×6 to 16×20"] },
  { id: "p2", name: "Multi-Collage Acrylic Frame", category: "acrylic", price: 1799, originalPrice: 2499, rating: 4.7, reviews: 89, stock: 8, tag: "Trending", desc: "Beautiful 6-photo collage in premium acrylic. Display your best moments together in one stunning piece.", images: ["acrylic3", "acrylic4"], features: ["6 Photo Slots", "Premium Acrylic", "Custom Layout", "Free Personalization"] },
  { id: "p3", name: "Floating Acrylic Photo Block", category: "acrylic", price: 999, originalPrice: 1499, rating: 4.6, reviews: 203, stock: 20, tag: "New", desc: "Minimalist floating acrylic block that gives your photos a 3D museum-gallery effect. No frame, just pure brilliance.", images: ["acrylic5", "acrylic6"], features: ["3D Float Effect", "Edge-to-Edge Print", "Desk & Wall", "Crystal Polish"] },
  { id: "p4", name: "Luxury Acrylic LED Frame", category: "acrylic", price: 2299, originalPrice: 3199, rating: 4.9, reviews: 67, stock: 5, tag: "Premium", desc: "Illuminated acrylic frame with warm LED halo. A jaw-dropping gift that glows with your precious memory.", images: ["acrylic7", "acrylic8"], features: ["LED Backlight", "USB Powered", "Remote Dimmer", "Premium Acrylic"] },
  { id: "p5", name: "Name Engraved Jewelry Box", category: "personalized", price: 1599, originalPrice: 2199, rating: 4.8, reviews: 156, stock: 12, tag: "Bestseller", desc: "Elegant velvet-lined jewelry box with laser-engraved name. A timeless keepsake she will treasure forever.", images: ["gift1", "gift2"], features: ["Laser Engraved", "Velvet Lined", "Mirror Inside", "Mahogany Finish"] },
  { id: "p6", name: "Custom Star Map Print", category: "personalized", price: 899, originalPrice: 1299, rating: 4.7, reviews: 312, stock: 50, tag: "Trending", desc: "A stunning star map of the exact night sky on your special date. Personalized with date, location, and message.", images: ["gift3", "gift4"], features: ["Exact Star Map", "Custom Date", "Premium Print", "A3 / A2 Size"] },
  { id: "p7", name: "Personalized Night Lamp", category: "personalized", price: 1199, originalPrice: 1799, rating: 4.6, reviews: 98, stock: 18, tag: "New", desc: "Warm acrylic night lamp with custom photo or name. Creates a cozy ambient glow—perfect for any room.", images: ["gift5", "gift6"], features: ["USB Powered", "3 Light Modes", "Custom Engraving", "Acrylic Base"] },
  { id: "p8", name: "Couple Photo Cushion Set", category: "couple", price: 1499, originalPrice: 1999, rating: 4.7, reviews: 145, stock: 22, tag: "Bestseller", desc: "Matching cushion set with your favorite couple photo printed on premium microfiber. Soft, vibrant, and long-lasting.", images: ["couple1", "couple2"], features: ["Set of 2", "HD Print", "Microfiber Cover", "Insert Included"] },
  { id: "p9", name: "Couple Memory Book", category: "couple", price: 1999, originalPrice: 2799, rating: 4.9, reviews: 78, stock: 10, tag: "Premium", desc: "Handcrafted linen album with 'Our Story' embossing. 20 premium pages for your most precious couple memories.", images: ["couple3", "couple4"], features: ["20 Premium Pages", "Linen Cover", "Gold Embossing", "Lay-Flat Binding"] },
  { id: "p10", name: "Love Lock Bracelet Pair", category: "couple", price: 1299, originalPrice: 1799, rating: 4.6, reviews: 211, stock: 30, tag: "Trending", desc: "Matching stainless steel bracelets with interlocking heart. Engrave both your initials for the perfect couple gift.", images: ["couple5", "couple6"], features: ["Stainless Steel", "Dual Engraving", "Adjustable Size", "Gift Box"] },
  { id: "p11", name: "Birthday Explosion Box", category: "birthday", price: 1799, originalPrice: 2499, rating: 4.8, reviews: 189, stock: 14, tag: "Bestseller", desc: "Surprise explosion box that opens into a cascade of photos, messages, and mementos. A birthday they'll never forget.", images: ["bday1", "bday2"], features: ["5 Tier Layers", "Custom Photos", "Message Cards", "Ribbon Tied"] },
  { id: "p12", name: "Photo Cake Topper Set", category: "birthday", price: 599, originalPrice: 899, rating: 4.5, reviews: 234, stock: 40, tag: "New", desc: "Premium edible cake topper with your custom photo. Make their birthday cake extra special and unforgettable.", images: ["bday3", "bday4"], features: ["Edible Photo", "Food-Safe Ink", "Easy Apply", "Multiple Sizes"] },
  { id: "p13", name: "Birthday Chronicles Frame", category: "birthday", price: 1299, originalPrice: 1799, rating: 4.7, reviews: 102, stock: 16, tag: "Trending", desc: "Beautiful frame collage capturing every year of their life. Fill it with milestones and precious moments.", images: ["bday5", "bday6"], features: ["Year Sections", "Premium Wood", "Gold Hardware", "Customizable"] },
  { id: "p14", name: "Diwali Hamper Box", category: "festival", price: 2499, originalPrice: 3499, rating: 4.9, reviews: 88, stock: 6, tag: "Premium", desc: "Luxurious Diwali hamper in a gold foil box with premium dry fruits, scented candles, and a custom photo lamp.", images: ["fest1", "fest2"], features: ["Gold Foil Box", "Dry Fruits", "Scented Candle", "Photo Lamp"] },
  { id: "p15", name: "Eid Personalized Gift Set", category: "festival", price: 1899, originalPrice: 2599, rating: 4.7, reviews: 64, stock: 9, tag: "Trending", desc: "Elegant Eid celebration gift set with personalized prayer mat, date truffles, and a custom greeting card.", images: ["fest3", "fest4"], features: ["Prayer Mat", "Date Truffles", "Custom Card", "Premium Box"] },
  { id: "p16", name: "Abstract Luxury Art Poster", category: "posters", price: 1099, originalPrice: 1599, rating: 4.6, reviews: 78, stock: 25, tag: "New", desc: "Museum-quality abstract art print on 300gsm fine art paper. Elevate your space with exclusive luxury prints.", images: ["poster1", "poster2"], features: ["300gsm Paper", "Museum Quality", "Multiple Sizes", "Frame Option"] },
  { id: "p17", name: "Minimalist Couple Name Poster", category: "posters", price: 799, originalPrice: 1199, rating: 4.7, reviews: 156, stock: 35, tag: "Bestseller", desc: "Elegant typographic art print featuring couple names in luxurious gold lettering. A timeless wall art piece.", images: ["poster3", "poster4"], features: ["Gold Lettering", "Premium Paper", "A3/A2/A1", "Custom Names"] },
  { id: "p18", name: "Silver Anniversary Frame", category: "anniversary", price: 2199, originalPrice: 2999, rating: 4.8, reviews: 93, stock: 7, tag: "Premium", desc: "Sterling silver-finished frame with '25 Years of Love' engraving. An heirloom-quality anniversary keepsake.", images: ["anni1", "anni2"], features: ["Silver Finish", "25-Year Engraving", "Velvet Gift Box", "Premium Glass"] },
  { id: "p19", name: "Golden Years Photo Album", category: "anniversary", price: 2799, originalPrice: 3799, rating: 4.9, reviews: 52, stock: 4, tag: "Luxury", desc: "Hand-bound gold leather album with 50 premium pages. Beautifully gilded edges and custom year engraving.", images: ["anni3", "anni4"], features: ["Gold Leather", "50 Pages", "Gilded Edges", "Custom Engraving"] },
  { id: "p20", name: "Holi Color Burst Frame", category: "festival", price: 1399, originalPrice: 1899, rating: 4.6, reviews: 71, stock: 11, tag: "Seasonal", desc: "Vibrant Holi-themed photo frame bursting with colour. Perfect for capturing your most colourful celebrations.", images: ["fest5", "fest6"], features: ["Holi Theme", "Vibrant Colors", "Premium Acrylic", "Wall Mount"] },
];

const TESTIMONIALS = [
  { id: 1, name: "Priya Sharma", city: "Mumbai", rating: 5, text: "Absolutely stunning quality! Ordered an acrylic frame for my parents' anniversary — they were speechless. The packaging was so luxurious, felt like unboxing a gift from a high-end brand.", avatar: "PS", order: "Crystal Acrylic Wall Frame" },
  { id: 2, name: "Arjun Mehta", city: "Delhi", rating: 5, text: "NIRVA DESIGNS exceeded every expectation. The couple cushion set was perfect — vibrant print, premium quality. Will definitely be my go-to for all future gifts.", avatar: "AM", order: "Couple Photo Cushion Set" },
  { id: 3, name: "Sneha Patel", city: "Bangalore", rating: 5, text: "The birthday explosion box made my sister cry happy tears! Every detail was perfect. The photos were so crisp and the box was beautifully crafted.", avatar: "SP", order: "Birthday Explosion Box" },
  { id: 4, name: "Rahul Kapoor", city: "Hyderabad", rating: 5, text: "Ordered the Diwali hamper for my business partners — everyone was so impressed. The gold foil box and quality of items were absolutely premium. 10/10!", avatar: "RK", order: "Diwali Hamper Box" },
  { id: 5, name: "Ananya Reddy", city: "Chennai", rating: 5, text: "The LED acrylic frame is just magical! It glows beautifully at night and looks incredible on our wall. My husband loves it. Worth every rupee!", avatar: "AR", order: "Luxury Acrylic LED Frame" },
];

const ANALYTICS_DATA = [
  { month: "Jan", revenue: 45000, orders: 38 }, { month: "Feb", revenue: 52000, orders: 44 },
  { month: "Mar", revenue: 61000, orders: 56 }, { month: "Apr", revenue: 58000, orders: 49 },
  { month: "May", revenue: 79000, orders: 68 }, { month: "Jun", revenue: 94000, orders: 82 },
];

const STATES = ["Andhra Pradesh","Arunachal Pradesh","Assam","Bihar","Chhattisgarh","Delhi","Goa","Gujarat","Haryana","Himachal Pradesh","Jammu & Kashmir","Jharkhand","Karnataka","Kerala","Madhya Pradesh","Maharashtra","Manipur","Meghalaya","Mizoram","Nagaland","Odisha","Punjab","Rajasthan","Sikkim","Tamil Nadu","Telangana","Tripura","Uttar Pradesh","Uttarakhand","West Bengal"];

/* ============================================================
   APP CONTEXT
   ============================================================ */
const AppCtx = createContext(null);

const loadLS = (key, def) => { try { const v = localStorage.getItem(key); return v ? JSON.parse(v) : def; } catch { return def; } };
const saveLS = (key, val) => { try { localStorage.setItem(key, JSON.stringify(val)); } catch {} };

const AppProvider = ({ children }) => {
  const [page, setPage] = useState({ name: "home", params: {} });
  const [user, setUser] = useState(() => loadLS("nirva_user", null));
  const [cart, setCart] = useState(() => loadLS("nirva_cart", []));
  const [wishlist, setWishlist] = useState(() => loadLS("nirva_wishlist", []));
  const [orders, setOrders] = useState(() => loadLS("nirva_orders", []));
  const [products, setProducts] = useState(() => loadLS("nirva_products", PRODUCTS));
  const [toast, setToast] = useState(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [searchQ, setSearchQ] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => { saveLS("nirva_user", user); }, [user]);
  useEffect(() => { saveLS("nirva_cart", cart); }, [cart]);
  useEffect(() => { saveLS("nirva_wishlist", wishlist); }, [wishlist]);
  useEffect(() => { saveLS("nirva_orders", orders); }, [orders]);
  useEffect(() => { saveLS("nirva_products", products); }, [products]);

  const showToast = (msg, type = "success") => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3500);
  };

  const navigate = (name, params = {}) => {
    setPage({ name, params });
    window.scrollTo({ top: 0, behavior: "smooth" });
    setMenuOpen(false);
  };

  const addToCart = (product, qty = 1) => {
    setCart(prev => {
      const ex = prev.find(i => i.id === product.id);
      if (ex) return prev.map(i => i.id === product.id ? { ...i, qty: i.qty + qty } : i);
      return [...prev, { ...product, qty }];
    });
    showToast("Added to cart ✓");
  };

  const removeFromCart = (id) => { setCart(prev => prev.filter(i => i.id !== id)); showToast("Removed from cart"); };
  const updateQty = (id, qty) => {
    if (qty < 1) { removeFromCart(id); return; }
    setCart(prev => prev.map(i => i.id === id ? { ...i, qty } : i));
  };
  const clearCart = () => setCart([]);

  const toggleWishlist = (id) => {
    setWishlist(prev => {
      const isIn = prev.includes(id);
      showToast(isIn ? "Removed from wishlist" : "Added to wishlist ❤");
      return isIn ? prev.filter(x => x !== id) : [...prev, id];
    });
  };

  const placeOrder = (orderData) => {
    const order = {
      id: "ND" + Date.now().toString().slice(-8),
      ...orderData,
      items: cart,
      total: cart.reduce((s, i) => s + i.price * i.qty, 0),
      status: "PENDING",
      date: new Date().toISOString(),
      timeline: [{ status: "PENDING", time: new Date().toISOString(), note: "Order placed successfully" }],
    };
    setOrders(prev => [order, ...prev]);
    clearCart();
    showToast("Order placed successfully! 🎉");
    return order;
  };

  const updateOrderStatus = (orderId, status) => {
    setOrders(prev => prev.map(o => o.id === orderId ? {
      ...o, status,
      timeline: [...o.timeline, { status, time: new Date().toISOString(), note: `Order ${status.toLowerCase()}` }]
    } : o));
    showToast(`Order status updated to ${status}`);
  };

  const addProduct = (p) => { setProducts(prev => [{ ...p, id: "P" + Date.now() }, ...prev]); showToast("Product added"); };
  const editProduct = (p) => { setProducts(prev => prev.map(x => x.id === p.id ? p : x)); showToast("Product updated"); };
  const deleteProduct = (id) => { setProducts(prev => prev.filter(x => x.id !== id)); showToast("Product deleted"); };

  const cartTotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const cartCount = cart.reduce((s, i) => s + i.qty, 0);

  const login = (email, password) => {
    if (email === "admin@nirvadesigns.com" && password === "Admin@2024") {
      const u = { email, name: "Admin", isAdmin: true, uid: "admin001" };
      setUser(u); return { success: true, user: u };
    }
    const users = loadLS("nirva_users", []);
    const found = users.find(u => u.email === email && u.password === password);
    if (found) { const u = { ...found }; delete u.password; setUser(u); return { success: true, user: u }; }
    return { success: false, error: "Invalid email or password" };
  };

  const signup = (name, email, password) => {
    const users = loadLS("nirva_users", []);
    if (users.find(u => u.email === email)) return { success: false, error: "Email already exists" };
    const u = { uid: "U" + Date.now(), name, email, password, createdAt: new Date().toISOString() };
    saveLS("nirva_users", [...users, u]);
    const loggedIn = { ...u }; delete loggedIn.password;
    setUser(loggedIn);
    return { success: true, user: loggedIn };
  };

  const logout = () => { setUser(null); navigate("home"); showToast("Logged out successfully"); };

  return (
    <AppCtx.Provider value={{
      page, navigate, user, login, signup, logout,
      cart, addToCart, removeFromCart, updateQty, clearCart, cartTotal, cartCount,
      wishlist, toggleWishlist, orders, placeOrder, updateOrderStatus,
      products, setProducts, addProduct, editProduct, deleteProduct,
      toast, showToast, cartOpen, setCartOpen,
      searchQ, setSearchQ, menuOpen, setMenuOpen,
    }}>
      {children}
    </AppCtx.Provider>
  );
};

const useApp = () => useContext(AppCtx);

/* ============================================================
   PRODUCT IMAGE COMPONENT
   ============================================================ */
const ProductImage = ({ product, style = {}, className = "" }) => {
  const gradients = {
    acrylic: "linear-gradient(135deg,#1a1028 0%,#2a1850 40%,#1a1028 100%)",
    personalized: "linear-gradient(135deg,#1a1008 0%,#3a2800 40%,#1a1008 100%)",
    couple: "linear-gradient(135deg,#1a0814 0%,#3a0e28 40%,#1a0814 100%)",
    birthday: "linear-gradient(135deg,#1a1000 0%,#3a2800 40%,#1a1000 100%)",
    festival: "linear-gradient(135deg,#0a1a10 0%,#0a2a18 40%,#0a1a10 100%)",
    posters: "linear-gradient(135deg,#0a0a1a 0%,#101038 40%,#0a0a1a 100%)",
    anniversary: "linear-gradient(135deg,#1a0a00 0%,#2a1600 40%,#1a0a00 100%)",
  };
  const icons = { acrylic: "🖼️", personalized: "✨", couple: "💑", birthday: "🎂", festival: "🪔", posters: "🎨", anniversary: "💍" };
  const cat = product?.category || "personalized";
  return (
    <div className={`product-img ${className}`} style={{
      background: gradients[cat] || gradients.personalized,
      display: "flex", alignItems: "center", justifyContent: "center",
      flexDirection: "column", gap: 8, position: "relative", overflow: "hidden",
      ...style
    }}>
      <div style={{ fontSize: 52, lineHeight: 1, filter: "drop-shadow(0 0 20px rgba(212,175,55,0.5))" }}>{icons[cat]}</div>
      <div style={{ fontSize: 11, color: "rgba(212,175,55,0.6)", fontFamily: "var(--font-a)", letterSpacing: 2, textTransform: "uppercase" }}>
        {CATEGORIES.find(c => c.id === cat)?.name}
      </div>
      {product?.tag && (
        <div style={{ position: "absolute", top: 10, left: 10, background: "linear-gradient(135deg,#D4AF37,#9A7A1A)", color: "#050505", fontSize: 10, fontWeight: 700, padding: "3px 9px", borderRadius: 20, letterSpacing: 0.5 }}>{product.tag}</div>
      )}
      <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse at center, rgba(212,175,55,0.06) 0%, transparent 70%)" }} />
    </div>
  );
};

/* ============================================================
   STAR RATING
   ============================================================ */
const Stars = ({ rating, size = 13 }) => (
  <div style={{ display: "flex", gap: 2 }}>
    {[1,2,3,4,5].map(i => (
      <Star key={i} size={size} className={i <= Math.round(rating) ? "star-on" : "star-off"} />
    ))}
  </div>
);

/* ============================================================
   TOAST NOTIFICATION
   ============================================================ */
const Toast = () => {
  const { toast } = useApp();
  if (!toast) return null;
  const isErr = toast.type === "error";
  return (
    <div className="toast" style={{
      background: isErr ? "rgba(255,60,60,.95)" : "rgba(18,14,6,.95)",
      border: `1px solid ${isErr ? "rgba(255,60,60,.4)" : "rgba(212,175,55,.35)"}`,
      borderRadius: 10, padding: "12px 20px", display: "flex", alignItems: "center", gap: 10,
      backdropFilter: "blur(20px)", maxWidth: 320, boxShadow: isErr ? "0 4px 30px rgba(255,60,60,.2)" : "0 4px 30px rgba(212,175,55,.2)"
    }}>
      {isErr ? <AlertCircle size={16} color="#FF4444" /> : <CheckCircle size={16} color="#D4AF37" />}
      <span style={{ fontSize: 13, color: "#fff", fontWeight: 500 }}>{toast.msg}</span>
    </div>
  );
};

/* ============================================================
   CART DRAWER
   ============================================================ */
const CartDrawer = () => {
  const { cartOpen, setCartOpen, cart, removeFromCart, updateQty, cartTotal, navigate } = useApp();
  if (!cartOpen) return null;
  return (
    <div style={{ position: "fixed", inset: 0, zIndex: 900 }}>
      <div onClick={() => setCartOpen(false)} style={{ position: "absolute", inset: 0, background: "rgba(5,5,5,.7)", backdropFilter: "blur(6px)" }} />
      <div style={{
        position: "absolute", right: 0, top: 0, bottom: 0, width: "min(420px,100vw)",
        background: "var(--dark2)", borderLeft: "1px solid var(--gold-border)",
        display: "flex", flexDirection: "column", animation: "slideRight .4s ease-out"
      }}>
        <div style={{ padding: "20px 24px", borderBottom: "1px solid var(--gold-border)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div>
            <div style={{ fontFamily: "var(--font-a)", fontSize: 11, letterSpacing: 3, color: "var(--gold)", marginBottom: 4 }}>SHOPPING</div>
            <div style={{ fontFamily: "var(--font-d)", fontSize: 22, fontWeight: 400 }}>Your Cart</div>
          </div>
          <button className="btn-ghost" onClick={() => setCartOpen(false)}><X size={20} /></button>
        </div>
        <div style={{ flex: 1, overflowY: "auto", padding: "16px 24px" }}>
          {cart.length === 0 ? (
            <div style={{ textAlign: "center", padding: "60px 0" }}>
              <ShoppingBag size={44} style={{ color: "var(--text-muted)", marginBottom: 16 }} />
              <div style={{ color: "var(--text-muted)", fontSize: 14 }}>Your cart is empty</div>
              <button className="btn-outline" style={{ marginTop: 20, fontSize: 11 }} onClick={() => { setCartOpen(false); navigate("shop"); }}>Explore Products</button>
            </div>
          ) : cart.map(item => (
            <div key={item.id} style={{ display: "flex", gap: 14, padding: "14px 0", borderBottom: "1px solid rgba(212,175,55,.07)" }}>
              <ProductImage product={item} style={{ width: 72, height: 72, borderRadius: 8, flexShrink: 0 }} />
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 13, fontWeight: 500, marginBottom: 4, color: "#fff", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{item.name}</div>
                <div className="price" style={{ fontSize: 14, marginBottom: 8 }}>₹{item.price.toLocaleString()}</div>
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <button className="qty-btn" onClick={() => updateQty(item.id, item.qty - 1)}><Minus size={12} /></button>
                  <span style={{ fontSize: 13, minWidth: 20, textAlign: "center" }}>{item.qty}</span>
                  <button className="qty-btn" onClick={() => updateQty(item.id, item.qty + 1)}><Plus size={12} /></button>
                </div>
              </div>
              <button className="btn-ghost" style={{ alignSelf: "flex-start" }} onClick={() => removeFromCart(item.id)}><X size={14} /></button>
            </div>
          ))}
        </div>
        {cart.length > 0 && (
          <div style={{ padding: "20px 24px", borderTop: "1px solid var(--gold-border)" }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
              <span style={{ color: "var(--text-muted)", fontSize: 13 }}>Subtotal</span>
              <span className="price">₹{cartTotal.toLocaleString()}</span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
              <span style={{ color: "var(--text-muted)", fontSize: 13 }}>Shipping</span>
              <span style={{ fontSize: 13, color: "#00C87A" }}>FREE</span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", padding: "12px 0", borderTop: "1px solid var(--gold-border)", marginTop: 8, marginBottom: 16 }}>
              <span style={{ fontFamily: "var(--font-d)", fontSize: 18 }}>Total</span>
              <span className="price" style={{ fontSize: 18 }}>₹{cartTotal.toLocaleString()}</span>
            </div>
            <button className="btn-gold" style={{ width: "100%", justifyContent: "center" }} onClick={() => { setCartOpen(false); navigate("checkout"); }}>
              Proceed to Checkout <ArrowRight size={14} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

/* ============================================================
   NAVBAR
   ============================================================ */
const Navbar = () => {
  const { navigate, page, user, logout, cartCount, setCartOpen, wishlist, menuOpen, setMenuOpen, searchQ, setSearchQ } = useApp();
  const [scrolled, setScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const links = [
    { label: "Home", page: "home" },
    { label: "Shop", page: "shop" },
    { label: "Gifts", page: "shop", params: { cat: "personalized" } },
    { label: "Festival", page: "shop", params: { cat: "festival" } },
    { label: "About", page: "about" },
  ];

  return (
    <nav style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 800,
      background: scrolled ? "rgba(12,10,6,.97)" : "rgba(12,10,6,.7)",
      backdropFilter: "blur(24px)", WebkitBackdropFilter: "blur(24px)",
      borderBottom: `1px solid ${scrolled ? "rgba(212,175,55,.2)" : "rgba(212,175,55,.1)"}`,
      transition: "all .4s ease",
    }}>
      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 24px", height: 66, display: "flex", alignItems: "center", gap: 32 }}>
        {/* Logo */}
        <button onClick={() => navigate("home")} style={{ background: "none", border: "none", cursor: "pointer", flexShrink: 0, display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{
            width: 36, height: 36, borderRadius: "50%",
            background: "linear-gradient(135deg,#9A7A1A,#D4AF37,#F0C060)",
            display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16
          }}>✦</div>
          <div>
            <div style={{ fontFamily: "var(--font-a)", fontSize: 15, letterSpacing: 3, color: "var(--gold)", lineHeight: 1 }}>NIRVA</div>
            <div style={{ fontFamily: "var(--font-a)", fontSize: 8, letterSpacing: 4, color: "rgba(212,175,55,.55)", lineHeight: 1 }}>DESIGNS</div>
          </div>
        </button>

        {/* Desktop Nav */}
        <div className="hide-mob" style={{ display: "flex", gap: 28, flex: 1, justifyContent: "center" }}>
          {links.map(l => (
            <button key={l.label} className={`nav-link ${page.name === l.page ? "active" : ""}`}
              onClick={() => navigate(l.page, l.params || {})}>
              {l.label}
            </button>
          ))}
        </div>

        {/* Right Actions */}
        <div style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: 4 }}>
          <button className="btn-ghost hide-mob" onClick={() => setSearchOpen(!searchOpen)} title="Search">
            <Search size={18} />
          </button>
          <button className="btn-ghost" onClick={() => navigate("wishlist")} style={{ position: "relative" }} title="Wishlist">
            <Heart size={18} />
            {wishlist.length > 0 && <div className="cart-count" style={{ background: "linear-gradient(135deg,#c00,#e00)" }}>{wishlist.length}</div>}
          </button>
          <button className="btn-ghost" onClick={() => setCartOpen(true)} style={{ position: "relative" }} title="Cart">
            <ShoppingBag size={18} />
            {cartCount > 0 && <div className="cart-count">{cartCount}</div>}
          </button>
          <button className="btn-ghost hide-mob" onClick={() => navigate(user ? (user.isAdmin ? "admin" : "account") : "login")} title="Account">
            {user ? (
              <div style={{ width: 28, height: 28, borderRadius: "50%", background: "linear-gradient(135deg,#D4AF37,#9A7A1A)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 700, color: "#050505" }}>
                {user.name[0].toUpperCase()}
              </div>
            ) : <User size={18} />}
          </button>
          <button className="btn-ghost hide-desk" onClick={() => setMenuOpen(!menuOpen)}><Menu size={20} /></button>
        </div>
      </div>

      {/* Search Bar */}
      {searchOpen && (
        <div className="hide-mob" style={{ borderTop: "1px solid var(--gold-border)", padding: "12px 24px", background: "rgba(12,10,6,.98)" }}>
          <div style={{ maxWidth: 600, margin: "0 auto", position: "relative" }}>
            <Search size={16} style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)", color: "var(--text-muted)" }} />
            <input className="input-field" value={searchQ} onChange={e => setSearchQ(e.target.value)}
              onKeyDown={e => { if (e.key === "Enter") { navigate("shop"); setSearchOpen(false); } }}
              placeholder="Search for frames, gifts, posters..." style={{ paddingLeft: 42 }} autoFocus />
          </div>
        </div>
      )}

      {/* Mobile Menu */}
      {menuOpen && (
        <div style={{ position: "fixed", inset: 0, top: 66, background: "rgba(12,10,6,.98)", zIndex: 700, padding: "24px", overflowY: "auto" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {links.map(l => (
              <button key={l.label} onClick={() => navigate(l.page, l.params || {})}
                style={{ background: page.name === l.page ? "rgba(212,175,55,.1)" : "none", border: page.name === l.page ? "1px solid var(--gold-border)" : "none", color: page.name === l.page ? "var(--gold-light)" : "rgba(255,255,255,.7)", padding: "14px 16px", borderRadius: 8, fontSize: 16, fontFamily: "var(--font-b)", cursor: "pointer", textAlign: "left" }}>
                {l.label}
              </button>
            ))}
            <div style={{ height: 1, background: "var(--gold-border)", margin: "8px 0" }} />
            {user ? (
              <>
                <button onClick={() => navigate(user.isAdmin ? "admin" : "account")} style={{ background: "none", border: "none", color: "rgba(255,255,255,.7)", padding: "14px 16px", borderRadius: 8, fontSize: 16, fontFamily: "var(--font-b)", cursor: "pointer", textAlign: "left" }}>
                  {user.isAdmin ? "Admin Dashboard" : "My Account"}
                </button>
                <button onClick={logout} style={{ background: "none", border: "none", color: "#FF4444", padding: "14px 16px", borderRadius: 8, fontSize: 16, fontFamily: "var(--font-b)", cursor: "pointer", textAlign: "left" }}>
                  Logout
                </button>
              </>
            ) : (
              <button onClick={() => navigate("login")} style={{ background: "none", border: "none", color: "var(--gold)", padding: "14px 16px", borderRadius: 8, fontSize: 16, fontFamily: "var(--font-b)", cursor: "pointer", textAlign: "left" }}>
                Login / Signup
              </button>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

/* ============================================================
   FOOTER
   ============================================================ */
const Footer = () => {
  const { navigate } = useApp();
  return (
    <footer style={{ background: "var(--black)", borderTop: "1px solid var(--gold-border)", paddingTop: 64 }}>
      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 24px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))", gap: 40, marginBottom: 48 }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
              <div style={{ width: 36, height: 36, borderRadius: "50%", background: "linear-gradient(135deg,#9A7A1A,#D4AF37,#F0C060)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16 }}>✦</div>
              <div>
                <div style={{ fontFamily: "var(--font-a)", fontSize: 15, letterSpacing: 3, color: "var(--gold)" }}>NIRVA</div>
                <div style={{ fontFamily: "var(--font-a)", fontSize: 8, letterSpacing: 4, color: "rgba(212,175,55,.55)" }}>DESIGNS</div>
              </div>
            </div>
            <p style={{ color: "var(--text-muted)", fontSize: 13, lineHeight: 1.8, marginBottom: 20 }}>
              Premium personalized gifting platform crafting memories into luxury keepsakes for every occasion.
            </p>
            <div style={{ display: "flex", gap: 10 }}>
              {[Instagram, Facebook, Twitter].map((Icon, i) => (
                <button key={i} className="btn-ghost" style={{ border: "1px solid var(--gold-border)", borderRadius: 8, padding: 9 }}><Icon size={15} /></button>
              ))}
            </div>
          </div>
          <div>
            <div style={{ fontFamily: "var(--font-a)", fontSize: 11, letterSpacing: 3, color: "var(--gold)", marginBottom: 18 }}>SHOP</div>
            {CATEGORIES.map(c => (
              <div key={c.id} onClick={() => navigate("shop", { cat: c.id })} style={{ color: "var(--text-muted)", fontSize: 13, marginBottom: 10, cursor: "pointer", transition: "color .3s" }}
                onMouseEnter={e => e.target.style.color = "var(--gold-light)"}
                onMouseLeave={e => e.target.style.color = "var(--text-muted)"}>
                {c.name}
              </div>
            ))}
          </div>
          <div>
            <div style={{ fontFamily: "var(--font-a)", fontSize: 11, letterSpacing: 3, color: "var(--gold)", marginBottom: 18 }}>HELP</div>
            {["Track Order", "Shipping Policy", "Return Policy", "FAQs", "Contact Us"].map(l => (
              <div key={l} style={{ color: "var(--text-muted)", fontSize: 13, marginBottom: 10, cursor: "pointer", transition: "color .3s" }}
                onMouseEnter={e => e.target.style.color = "var(--gold-light)"}
                onMouseLeave={e => e.target.style.color = "var(--text-muted)"}>
                {l}
              </div>
            ))}
          </div>
          <div>
            <div style={{ fontFamily: "var(--font-a)", fontSize: 11, letterSpacing: 3, color: "var(--gold)", marginBottom: 18 }}>CONTACT</div>
            {[
              { icon: Mail, text: "hello@nirvadesigns.com" },
              { icon: Phone, text: "+91 98765 43210" },
              { icon: MapPin, text: "Mumbai, Maharashtra, India" },
            ].map(({ icon: Icon, text }, i) => (
              <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: 10, marginBottom: 14 }}>
                <Icon size={14} style={{ color: "var(--gold)", marginTop: 2, flexShrink: 0 }} />
                <span style={{ color: "var(--text-muted)", fontSize: 13 }}>{text}</span>
              </div>
            ))}
            <div style={{ marginTop: 16 }}>
              <div style={{ fontFamily: "var(--font-a)", fontSize: 10, letterSpacing: 2, color: "var(--gold)", marginBottom: 10 }}>NEWSLETTER</div>
              <div style={{ display: "flex" }}>
                <input className="input-field" placeholder="Your email" style={{ borderRadius: "8px 0 0 8px", fontSize: 12 }} />
                <button className="btn-gold" style={{ padding: "0 14px", borderRadius: "0 8px 8px 0", letterSpacing: 0 }}><ArrowRight size={14} /></button>
              </div>
            </div>
          </div>
        </div>
        <div style={{ borderTop: "1px solid var(--gold-border)", padding: "20px 0", display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: 12 }}>
          <span style={{ color: "var(--text-muted)", fontSize: 12 }}>© 2024 NIRVA DESIGNS. All rights reserved.</span>
          <div style={{ display: "flex", gap: 20 }}>
            {["Privacy Policy", "Terms of Service", "Refund Policy"].map(t => (
              <span key={t} style={{ color: "var(--text-muted)", fontSize: 12, cursor: "pointer" }}
                onMouseEnter={e => e.target.style.color = "var(--gold)"}
                onMouseLeave={e => e.target.style.color = "var(--text-muted)"}>
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

/* ============================================================
   HOME PAGE
   ============================================================ */
const Hero = () => {
  const { navigate } = useApp();
  return (
    <section className="hero-bg" style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", position: "relative", overflow: "hidden", paddingTop: 66 }}>
      {/* Decorative orbs */}
      <div style={{ position: "absolute", width: 600, height: 600, borderRadius: "50%", background: "radial-gradient(circle,rgba(212,175,55,.07) 0%,transparent 70%)", top: "10%", left: "-10%", pointerEvents: "none" }} />
      <div style={{ position: "absolute", width: 400, height: 400, borderRadius: "50%", background: "radial-gradient(circle,rgba(212,175,55,.05) 0%,transparent 70%)", bottom: "10%", right: "-5%", pointerEvents: "none" }} />

      {/* Grid lines */}
      <div style={{ position: "absolute", inset: 0, backgroundImage: "linear-gradient(rgba(212,175,55,.04) 1px,transparent 1px),linear-gradient(90deg,rgba(212,175,55,.04) 1px,transparent 1px)", backgroundSize: "80px 80px", pointerEvents: "none" }} />

      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "80px 24px", textAlign: "center", position: "relative", zIndex: 1 }}>
        <div className="fade-up" style={{ marginBottom: 14 }}>
          <span style={{ fontFamily: "var(--font-a)", fontSize: 11, letterSpacing: 5, color: "var(--gold)", textTransform: "uppercase", padding: "6px 20px", border: "1px solid rgba(212,175,55,.3)", borderRadius: 20, background: "rgba(212,175,55,.06)" }}>
            ✦ Premium Personalized Gifting ✦
          </span>
        </div>
        <h1 className="fade-up" style={{ fontFamily: "var(--font-d)", fontSize: "clamp(3rem,8vw,7rem)", fontWeight: 300, lineHeight: 1.08, marginBottom: 8, letterSpacing: -1 }}>
          Gifts That Tell<br />
          <em className="shimmer-text" style={{ fontStyle: "italic" }}>Your Story</em>
        </h1>
        <p className="fade-up" style={{ color: "var(--text-light)", fontSize: "clamp(14px,2vw,17px)", maxWidth: 540, margin: "24px auto 40px", lineHeight: 1.8, fontWeight: 300 }}>
          Discover exquisitely crafted personalized gifts — from crystal acrylic frames to luxury anniversary keepsakes — each one a timeless expression of love.
        </p>
        <div className="fade-up" style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
          <button className="btn-gold" onClick={() => navigate("shop")} style={{ fontSize: 12, padding: "15px 36px" }}>
            Explore Collection <ArrowRight size={15} />
          </button>
          <button className="btn-outline" onClick={() => navigate("shop", { cat: "personalized" })} style={{ fontSize: 12, padding: "15px 36px" }}>
            Custom Gifts <Sparkles size={15} />
          </button>
        </div>

        {/* Stats */}
        <div className="fade-up" style={{ display: "flex", justifyContent: "center", gap: 48, marginTop: 64, flexWrap: "wrap" }}>
          {[{ n: "10K+", l: "Happy Customers" }, { n: "500+", l: "Premium Designs" }, { n: "4.9★", l: "Average Rating" }, { n: "24H", l: "Dispatch Time" }].map(({ n, l }) => (
            <div key={l} style={{ textAlign: "center" }}>
              <div style={{ fontFamily: "var(--font-d)", fontSize: 28, color: "var(--gold-light)", marginBottom: 4 }}>{n}</div>
              <div style={{ fontSize: 12, color: "var(--text-muted)", letterSpacing: 1 }}>{l}</div>
            </div>
          ))}
        </div>

        {/* Floating product previews */}
        <div style={{ display: "flex", justifyContent: "center", gap: 20, marginTop: 56, flexWrap: "wrap" }} className="hide-mob">
          {PRODUCTS.slice(0, 4).map((p, i) => (
            <div key={p.id} className="glass glass-hover" style={{ width: 130, padding: "16px 12px", cursor: "pointer", animation: `float ${4 + i * 0.5}s ease-in-out infinite`, animationDelay: `${i * 0.5}s` }}
              onClick={() => navigate("product", { id: p.id })}>
              <ProductImage product={p} style={{ height: 80, borderRadius: 8, marginBottom: 8 }} />
              <div style={{ fontSize: 11, color: "#fff", fontWeight: 500, textAlign: "center", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{p.name}</div>
              <div className="price" style={{ textAlign: "center", fontSize: 12, marginTop: 4 }}>₹{p.price.toLocaleString()}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div style={{ position: "absolute", bottom: 30, left: "50%", transform: "translateX(-50%)", display: "flex", flexDirection: "column", alignItems: "center", gap: 6, opacity: 0.5 }}>
        <div style={{ fontSize: 10, letterSpacing: 3, color: "var(--gold)", fontFamily: "var(--font-a)" }}>SCROLL</div>
        <div style={{ width: 1, height: 40, background: "linear-gradient(var(--gold),transparent)" }} />
      </div>
    </section>
  );
};

const CategoryGrid = () => {
  const { navigate } = useApp();
  return (
    <section style={{ padding: "96px 24px", maxWidth: 1280, margin: "0 auto" }}>
      <div style={{ textAlign: "center", marginBottom: 48 }}>
        <span className="section-label">Categories</span>
        <h2 className="section-title">Shop by <em>Occasion</em></h2>
        <div className="divider divider-center" />
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(160px,1fr))", gap: 16 }}>
        {CATEGORIES.map(cat => (
          <button key={cat.id} className="glass glass-hover category-card"
            onClick={() => navigate("shop", { cat: cat.id })}
            style={{ padding: "24px 16px", border: "1px solid var(--gold-border)", borderRadius: 14, cursor: "pointer", background: "var(--card)", textAlign: "center", transition: "var(--transition)" }}>
            <div className="category-icon" style={{ fontSize: 36, marginBottom: 12, transition: "transform .4s ease", display: "block", filter: "drop-shadow(0 0 10px rgba(212,175,55,.3))" }}>{cat.icon}</div>
            <div style={{ fontFamily: "var(--font-d)", fontSize: 16, color: "#fff", marginBottom: 6 }}>{cat.name}</div>
            <div style={{ fontSize: 11, color: "var(--text-muted)", lineHeight: 1.5 }}>{cat.desc}</div>
          </button>
        ))}
      </div>
    </section>
  );
};

const ProductCard = ({ product }) => {
  const { addToCart, toggleWishlist, wishlist, navigate } = useApp();
  const inWishlist = wishlist.includes(product.id);
  const disc = Math.round((1 - product.price / product.originalPrice) * 100);
  return (
    <div className="glass glass-hover" style={{ borderRadius: 14, overflow: "hidden", cursor: "pointer", position: "relative" }}>
      <div onClick={() => navigate("product", { id: product.id })} style={{ position: "relative" }}>
        <ProductImage product={product} style={{ height: 220 }} />
        <button onClick={e => { e.stopPropagation(); toggleWishlist(product.id); }}
          style={{ position: "absolute", top: 12, right: 12, background: "rgba(12,10,6,.8)", border: "1px solid var(--gold-border)", borderRadius: "50%", width: 36, height: 36, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", transition: "var(--transition)" }}>
          <Heart size={15} className={inWishlist ? "wishlist-active" : ""} style={{ color: inWishlist ? "var(--gold)" : "rgba(255,255,255,.5)", fill: inWishlist ? "var(--gold)" : "none" }} />
        </button>
      </div>
      <div style={{ padding: "16px" }}>
        <div style={{ fontSize: 11, color: "var(--gold)", fontFamily: "var(--font-a)", letterSpacing: 1, marginBottom: 6, textTransform: "uppercase" }}>
          {CATEGORIES.find(c => c.id === product.category)?.name}
        </div>
        <div onClick={() => navigate("product", { id: product.id })} style={{ fontFamily: "var(--font-d)", fontSize: 17, fontWeight: 400, color: "#fff", marginBottom: 8, lineHeight: 1.3 }}>{product.name}</div>
        <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 12 }}>
          <Stars rating={product.rating} />
          <span style={{ fontSize: 11, color: "var(--text-muted)" }}>({product.reviews})</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div>
            <span className="price" style={{ fontSize: 17, marginRight: 8 }}>₹{product.price.toLocaleString()}</span>
            <span className="price-original">₹{product.originalPrice.toLocaleString()}</span>
            <span className="badge-discount" style={{ marginLeft: 6 }}>{disc}% off</span>
          </div>
          <button className="btn-gold" style={{ padding: "8px 14px", fontSize: 11, letterSpacing: 1 }}
            onClick={() => addToCart(product)}>
            <Plus size={12} />
          </button>
        </div>
      </div>
    </div>
  );
};

const FeaturedProducts = () => {
  const { navigate, products } = useApp();
  const featured = products.slice(0, 8);
  return (
    <section style={{ padding: "0 24px 96px", maxWidth: 1280, margin: "0 auto" }}>
      <div style={{ textAlign: "center", marginBottom: 48 }}>
        <span className="section-label">Featured</span>
        <h2 className="section-title">Bestselling <em>Gifts</em></h2>
        <div className="divider divider-center" />
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(240px,1fr))", gap: 20 }}>
        {featured.map(p => <ProductCard key={p.id} product={p} />)}
      </div>
      <div style={{ textAlign: "center", marginTop: 40 }}>
        <button className="btn-outline" onClick={() => navigate("shop")}>View All Products <ArrowRight size={14} /></button>
      </div>
    </section>
  );
};

const BannerCTA = () => {
  const { navigate } = useApp();
  return (
    <section style={{ margin: "0 24px 96px", maxWidth: 1280, marginLeft: "auto", marginRight: "auto" }}>
      <div style={{
        borderRadius: 24, padding: "64px 48px", textAlign: "center",
        background: "linear-gradient(135deg,rgba(212,175,55,.12) 0%,rgba(160,120,32,.06) 50%,rgba(212,175,55,.1) 100%)",
        border: "1px solid rgba(212,175,55,.25)", position: "relative", overflow: "hidden"
      }}>
        <div style={{ position: "absolute", inset: 0, backgroundImage: "radial-gradient(circle at 30% 50%,rgba(212,175,55,.08) 0%,transparent 50%),radial-gradient(circle at 70% 50%,rgba(212,175,55,.06) 0%,transparent 50%)" }} />
        <div style={{ position: "relative", zIndex: 1 }}>
          <span className="section-label" style={{ display: "block", textAlign: "center" }}>Limited Time</span>
          <h2 style={{ fontFamily: "var(--font-d)", fontSize: "clamp(2.2rem,5vw,4rem)", fontWeight: 400, marginBottom: 16, lineHeight: 1.15 }}>
            Festival Season <em className="gold-text">Specials</em>
          </h2>
          <p style={{ color: "var(--text-light)", fontSize: 16, marginBottom: 32, maxWidth: 480, margin: "0 auto 32px" }}>
            Up to 40% off on all festival gift collections. Order now and get free express shipping.
          </p>
          <div style={{ display: "flex", gap: 14, justifyContent: "center", flexWrap: "wrap" }}>
            <button className="btn-gold" onClick={() => navigate("shop", { cat: "festival" })}>
              Shop Festival Gifts <Gift size={14} />
            </button>
            <button className="btn-outline" onClick={() => navigate("shop")}>View All Deals</button>
          </div>
        </div>
      </div>
    </section>
  );
};

const Testimonials = () => {
  const [active, setActive] = useState(0);
  return (
    <section style={{ padding: "0 24px 96px", maxWidth: 1280, margin: "0 auto" }}>
      <div style={{ textAlign: "center", marginBottom: 48 }}>
        <span className="section-label">Testimonials</span>
        <h2 className="section-title">What Our <em>Customers</em> Say</h2>
        <div className="divider divider-center" />
      </div>
      <div style={{ maxWidth: 700, margin: "0 auto" }}>
        <div className="glass" style={{ padding: "40px", textAlign: "center", borderRadius: 20, position: "relative" }}>
          <div style={{ fontSize: 36, marginBottom: 20, color: "var(--gold)", opacity: 0.4, fontFamily: "Georgia", lineHeight: 1 }}>"</div>
          <p style={{ fontFamily: "var(--font-d)", fontSize: 19, lineHeight: 1.8, color: "rgba(255,255,255,.88)", marginBottom: 28, fontStyle: "italic" }}>
            {TESTIMONIALS[active].text}
          </p>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
            <div style={{ width: 48, height: 48, borderRadius: "50%", background: "linear-gradient(135deg,#D4AF37,#9A7A1A)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18, fontWeight: 700, color: "#050505" }}>
              {TESTIMONIALS[active].avatar}
            </div>
            <div style={{ fontSize: 15, fontWeight: 600, color: "#fff" }}>{TESTIMONIALS[active].name}</div>
            <div style={{ fontSize: 12, color: "var(--text-muted)" }}>{TESTIMONIALS[active].city}</div>
            <Stars rating={TESTIMONIALS[active].rating} size={14} />
          </div>
        </div>
        <div style={{ display: "flex", justifyContent: "center", gap: 8, marginTop: 20 }}>
          {TESTIMONIALS.map((_, i) => (
            <button key={i} onClick={() => setActive(i)} style={{ width: i === active ? 24 : 8, height: 8, borderRadius: 4, background: i === active ? "var(--gold)" : "rgba(212,175,55,.25)", border: "none", cursor: "pointer", transition: "all .3s" }} />
          ))}
        </div>
      </div>
    </section>
  );
};

const TrustBar = () => (
  <section style={{ padding: "32px 24px", borderTop: "1px solid var(--gold-border)", borderBottom: "1px solid var(--gold-border)", marginBottom: 96, background: "rgba(18,14,6,.4)" }}>
    <div style={{ maxWidth: 1280, margin: "0 auto", display: "flex", justifyContent: "center", flexWrap: "wrap", gap: 40 }}>
      {[
        { icon: Shield, label: "100% Secure", sub: "SSL Encrypted Payments" },
        { icon: Truck, label: "Free Shipping", sub: "On orders above ₹999" },
        { icon: RefreshCw, label: "Easy Returns", sub: "7-day hassle-free returns" },
        { icon: Award, label: "Premium Quality", sub: "Verified & handcrafted" },
        { icon: Clock, label: "Fast Dispatch", sub: "Within 24 hours" },
      ].map(({ icon: Icon, label, sub }) => (
        <div key={label} style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div style={{ width: 42, height: 42, borderRadius: "50%", background: "rgba(212,175,55,.1)", border: "1px solid var(--gold-border)", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Icon size={17} style={{ color: "var(--gold)" }} />
          </div>
          <div>
            <div style={{ fontSize: 13, fontWeight: 600, color: "#fff" }}>{label}</div>
            <div style={{ fontSize: 11, color: "var(--text-muted)" }}>{sub}</div>
          </div>
        </div>
      ))}
    </div>
  </section>
);

const HomePage = () => (
  <div className="fade-in">
    <Hero />
    <TrustBar />
    <CategoryGrid />
    <FeaturedProducts />
    <BannerCTA />
    <Testimonials />
  </div>
);

/* ============================================================
   SHOP PAGE
   ============================================================ */
const ShopPage = () => {
  const { products, navigate, page } = useApp();
  const [activeCat, setActiveCat] = useState(page.params?.cat || "all");
  const [sort, setSort] = useState("featured");
  const [priceMax, setPriceMax] = useState(5000);
  const [search, setSearch] = useState(page.params?.search || "");
  const [showFilters, setShowFilters] = useState(false);

  const filtered = products.filter(p => {
    const matchCat = activeCat === "all" || p.category === activeCat;
    const matchPrice = p.price <= priceMax;
    const matchSearch = !search || p.name.toLowerCase().includes(search.toLowerCase()) || p.category.includes(search.toLowerCase());
    return matchCat && matchPrice && matchSearch;
  }).sort((a, b) => {
    if (sort === "price-asc") return a.price - b.price;
    if (sort === "price-desc") return b.price - a.price;
    if (sort === "rating") return b.rating - a.rating;
    if (sort === "newest") return b.id.localeCompare(a.id);
    return 0;
  });

  return (
    <div className="fade-in" style={{ paddingTop: 66, minHeight: "100vh" }}>
      {/* Header */}
      <div style={{ background: "rgba(18,14,6,.6)", borderBottom: "1px solid var(--gold-border)", padding: "32px 24px" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto" }}>
          <span className="section-label">Collection</span>
          <h1 className="section-title">Our <em>Products</em></h1>
          <div style={{ marginTop: 16, display: "flex", gap: 8, flexWrap: "wrap" }}>
            {[{ id: "all", name: "All Products" }, ...CATEGORIES].map(c => (
              <button key={c.id} className={`tag ${activeCat === c.id ? "active" : ""}`}
                onClick={() => setActiveCat(c.id)}>
                {c.name || c.id}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "32px 24px" }}>
        {/* Toolbar */}
        <div style={{ display: "flex", gap: 14, marginBottom: 28, flexWrap: "wrap", alignItems: "center" }}>
          <div style={{ position: "relative", flex: 1, minWidth: 200 }}>
            <Search size={14} style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)", color: "var(--text-muted)" }} />
            <input className="input-field" value={search} onChange={e => setSearch(e.target.value)} placeholder="Search products..." style={{ paddingLeft: 36 }} />
          </div>
          <select className="input-field" value={sort} onChange={e => setSort(e.target.value)} style={{ width: "auto", minWidth: 160 }}>
            <option value="featured">Featured</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="rating">Top Rated</option>
            <option value="newest">Newest</option>
          </select>
          <button className="btn-outline" onClick={() => setShowFilters(!showFilters)} style={{ whiteSpace: "nowrap" }}>
            <Sliders size={14} /> Filters
          </button>
          <span style={{ fontSize: 13, color: "var(--text-muted)", whiteSpace: "nowrap" }}>{filtered.length} products</span>
        </div>

        {/* Filters Panel */}
        {showFilters && (
          <div className="glass" style={{ padding: 20, marginBottom: 24, borderRadius: 12 }}>
            <div style={{ display: "flex", gap: 40, flexWrap: "wrap", alignItems: "center" }}>
              <div>
                <div style={{ fontSize: 12, color: "var(--gold)", marginBottom: 10, letterSpacing: 1 }}>MAX PRICE: ₹{priceMax.toLocaleString()}</div>
                <input type="range" className="range-slider" min={299} max={5000} step={100} value={priceMax} onChange={e => setPriceMax(+e.target.value)} style={{ width: 200 }} />
              </div>
            </div>
          </div>
        )}

        {/* Products Grid */}
        {filtered.length === 0 ? (
          <div style={{ textAlign: "center", padding: "80px 0", color: "var(--text-muted)" }}>
            <Gift size={48} style={{ marginBottom: 16, opacity: 0.4 }} />
            <div style={{ fontSize: 16 }}>No products found</div>
          </div>
        ) : (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(240px,1fr))", gap: 20 }}>
            {filtered.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        )}
      </div>
    </div>
  );
};

/* ============================================================
   PRODUCT DETAIL PAGE
   ============================================================ */
const ProductDetailPage = () => {
  const { page, products, addToCart, toggleWishlist, wishlist, navigate, showToast } = useApp();
  const product = products.find(p => p.id === page.params?.id) || products[0];
  const [qty, setQty] = useState(1);
  const related = products.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4);
  const inWishlist = wishlist.includes(product.id);
  const disc = Math.round((1 - product.price / product.originalPrice) * 100);

  return (
    <div className="fade-in" style={{ paddingTop: 66, minHeight: "100vh" }}>
      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "40px 24px" }}>
        {/* Breadcrumb */}
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 32, color: "var(--text-muted)", fontSize: 13 }}>
          <button onClick={() => navigate("home")} style={{ background: "none", border: "none", color: "var(--text-muted)", cursor: "pointer" }}>Home</button>
          <ChevronRight size={12} />
          <button onClick={() => navigate("shop")} style={{ background: "none", border: "none", color: "var(--text-muted)", cursor: "pointer" }}>Shop</button>
          <ChevronRight size={12} />
          <span style={{ color: "var(--gold-light)" }}>{product.name}</span>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 48 }}>
          {/* Image */}
          <div>
            <div className="glass" style={{ borderRadius: 18, overflow: "hidden" }}>
              <ProductImage product={product} style={{ height: 400 }} />
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 8, marginTop: 10 }}>
              {[1,2,3,4].map(i => (
                <div key={i} className="glass" style={{ borderRadius: 10, overflow: "hidden", cursor: "pointer", border: i===1 ? "1px solid var(--gold)" : "1px solid var(--gold-border)" }}>
                  <ProductImage product={product} style={{ height: 70 }} />
                </div>
              ))}
            </div>
          </div>

          {/* Info */}
          <div>
            <div style={{ fontSize: 11, color: "var(--gold)", fontFamily: "var(--font-a)", letterSpacing: 2, marginBottom: 10 }}>
              {CATEGORIES.find(c => c.id === product.category)?.name}
            </div>
            {product.tag && <span className="badge-discount" style={{ marginBottom: 12, display: "inline-block" }}>{product.tag}</span>}
            <h1 style={{ fontFamily: "var(--font-d)", fontSize: "clamp(1.7rem,3vw,2.4rem)", fontWeight: 400, marginBottom: 16, lineHeight: 1.2 }}>{product.name}</h1>
            
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 20 }}>
              <Stars rating={product.rating} size={15} />
              <span style={{ fontSize: 13, color: "var(--text-muted)" }}>{product.rating} ({product.reviews} reviews)</span>
            </div>

            <div style={{ display: "flex", alignItems: "baseline", gap: 12, marginBottom: 24 }}>
              <span className="price" style={{ fontSize: 28 }}>₹{product.price.toLocaleString()}</span>
              <span className="price-original" style={{ fontSize: 17 }}>₹{product.originalPrice.toLocaleString()}</span>
              <span className="badge-discount">{disc}% OFF</span>
            </div>

            <p style={{ color: "var(--text-light)", fontSize: 14, lineHeight: 1.8, marginBottom: 24 }}>{product.desc}</p>

            {/* Features */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginBottom: 28 }}>
              {product.features?.map(f => (
                <div key={f} style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 13, color: "var(--text-light)" }}>
                  <CheckCircle size={13} style={{ color: "var(--gold)", flexShrink: 0 }} /> {f}
                </div>
              ))}
            </div>

            {/* Stock */}
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 24 }}>
              <div style={{ width: 8, height: 8, borderRadius: "50%", background: product.stock > 5 ? "#00C87A" : "#FFA800" }} />
              <span style={{ fontSize: 13, color: product.stock > 5 ? "#00C87A" : "#FFA800" }}>
                {product.stock > 5 ? "In Stock" : `Only ${product.stock} left!`}
              </span>
            </div>

            {/* Quantity */}
            <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 24 }}>
              <span style={{ fontSize: 13, color: "var(--text-muted)" }}>Quantity:</span>
              <div style={{ display: "flex", alignItems: "center", gap: 10, background: "rgba(212,175,55,.06)", border: "1px solid var(--gold-border)", borderRadius: 8, padding: "6px 12px" }}>
                <button className="qty-btn" onClick={() => setQty(Math.max(1, qty - 1))}><Minus size={13} /></button>
                <span style={{ minWidth: 24, textAlign: "center" }}>{qty}</span>
                <button className="qty-btn" onClick={() => setQty(qty + 1)}><Plus size={13} /></button>
              </div>
            </div>

            <div style={{ display: "flex", gap: 12, marginBottom: 20, flexWrap: "wrap" }}>
              <button className="btn-gold" style={{ flex: 1, minWidth: 160, justifyContent: "center", padding: "14px 28px" }} onClick={() => addToCart(product, qty)}>
                <ShoppingCart size={15} /> Add to Cart
              </button>
              <button className="btn-outline" onClick={() => toggleWishlist(product.id)} style={{ padding: "14px 18px" }}>
                <Heart size={15} className={inWishlist ? "wishlist-active" : ""} style={{ fill: inWishlist ? "var(--gold)" : "none", color: inWishlist ? "var(--gold)" : undefined }} />
              </button>
            </div>

            {/* Trust signals */}
            <div style={{ display: "flex", gap: 20, flexWrap: "wrap", borderTop: "1px solid var(--gold-border)", paddingTop: 16 }}>
              {[{ icon: Shield, t: "Secure Payment" }, { icon: Truck, t: "Free Shipping" }, { icon: RefreshCw, t: "Easy Return" }].map(({ icon: Icon, t }) => (
                <div key={t} style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12, color: "var(--text-muted)" }}>
                  <Icon size={13} style={{ color: "var(--gold)" }} /> {t}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Related Products */}
        {related.length > 0 && (
          <div style={{ marginTop: 72 }}>
            <h2 style={{ fontFamily: "var(--font-d)", fontSize: 28, marginBottom: 28 }}>You May Also <em style={{ color: "var(--gold-light)" }}>Like</em></h2>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(220px,1fr))", gap: 18 }}>
              {related.map(p => <ProductCard key={p.id} product={p} />)}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

/* ============================================================
   CHECKOUT PAGE
   ============================================================ */
const CheckoutPage = () => {
  const { cart, cartTotal, placeOrder, navigate, user } = useApp();
  const [form, setForm] = useState({ name: user?.name || "", phone: "", address: "", pincode: "", city: "", state: "" });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [ordered, setOrdered] = useState(null);

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = "Required";
    if (!form.phone.match(/^\d{10}$/)) e.phone = "Enter valid 10-digit number";
    if (!form.address.trim()) e.address = "Required";
    if (!form.pincode.match(/^\d{6}$/)) e.pincode = "Enter valid 6-digit pincode";
    if (!form.city.trim()) e.city = "Required";
    if (!form.state) e.state = "Required";
    return e;
  };

  const handleSubmit = async () => {
    const e = validate();
    if (Object.keys(e).length) { setErrors(e); return; }
    setLoading(true);
    await new Promise(r => setTimeout(r, 1400));
    const order = placeOrder({ ...form, paymentMethod: "COD" });
    setOrdered(order);
    setLoading(false);
  };

  if (ordered) return (
    <div className="fade-in" style={{ paddingTop: 66, minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", padding: "100px 24px" }}>
      <div className="glass" style={{ maxWidth: 500, width: "100%", padding: "48px", textAlign: "center", borderRadius: 20 }}>
        <div style={{ width: 72, height: 72, borderRadius: "50%", background: "rgba(0,200,100,.15)", border: "1px solid rgba(0,200,100,.3)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 24px" }}>
          <CheckCircle size={32} style={{ color: "#00C87A" }} />
        </div>
        <h2 style={{ fontFamily: "var(--font-d)", fontSize: 28, marginBottom: 12 }}>Order <em style={{ color: "var(--gold-light)" }}>Confirmed!</em></h2>
        <p style={{ color: "var(--text-muted)", marginBottom: 8 }}>Order ID: <span style={{ color: "var(--gold)" }}>{ordered.id}</span></p>
        <p style={{ color: "var(--text-muted)", fontSize: 13, marginBottom: 32 }}>We've received your order and will process it within 24 hours. Cash on Delivery at the time of delivery.</p>
        <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
          <button className="btn-gold" onClick={() => navigate("orders")}>Track Order</button>
          <button className="btn-outline" onClick={() => navigate("home")}>Continue Shopping</button>
        </div>
      </div>
    </div>
  );

  if (cart.length === 0) return (
    <div style={{ paddingTop: 100, textAlign: "center", padding: "100px 24px" }}>
      <div style={{ fontSize: 14, color: "var(--text-muted)" }}>Your cart is empty.</div>
      <button className="btn-gold" style={{ marginTop: 20 }} onClick={() => navigate("shop")}>Shop Now</button>
    </div>
  );

  const F = ({ label, field, placeholder, type = "text" }) => (
    <div>
      <label style={{ fontSize: 12, color: "var(--gold)", letterSpacing: 1, display: "block", marginBottom: 6 }}>{label}</label>
      <input type={type} className="input-field" value={form[field]} placeholder={placeholder}
        onChange={e => { setForm(p => ({ ...p, [field]: e.target.value })); setErrors(p => ({ ...p, [field]: "" })); }} />
      {errors[field] && <div style={{ fontSize: 11, color: "#FF4444", marginTop: 4 }}>{errors[field]}</div>}
    </div>
  );

  return (
    <div className="fade-in" style={{ paddingTop: 66, minHeight: "100vh" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "40px 24px" }}>
        <h1 style={{ fontFamily: "var(--font-d)", fontSize: 32, marginBottom: 36 }}>Checkout</h1>
        <div style={{ display: "grid", gridTemplateColumns: "1fr auto", gap: 32 }}>
          {/* Form */}
          <div>
            <div className="glass" style={{ padding: "28px", borderRadius: 16, marginBottom: 24 }}>
              <h3 style={{ fontFamily: "var(--font-d)", fontSize: 20, marginBottom: 22 }}>Delivery Address</h3>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                <F label="FULL NAME" field="name" placeholder="Enter your full name" />
                <F label="PHONE NUMBER" field="phone" placeholder="10-digit mobile number" />
              </div>
              <div style={{ marginTop: 16 }}>
                <F label="FULL ADDRESS" field="address" placeholder="House No, Street, Landmark" />
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 16, marginTop: 16 }}>
                <F label="PINCODE" field="pincode" placeholder="6-digit pincode" />
                <F label="CITY" field="city" placeholder="City" />
                <div>
                  <label style={{ fontSize: 12, color: "var(--gold)", letterSpacing: 1, display: "block", marginBottom: 6 }}>STATE</label>
                  <select className="input-field" value={form.state} onChange={e => { setForm(p => ({ ...p, state: e.target.value })); setErrors(p => ({ ...p, state: "" })); }}>
                    <option value="">Select State</option>
                    {STATES.map(s => <option key={s} value={s}>{s}</option>)}
                  </select>
                  {errors.state && <div style={{ fontSize: 11, color: "#FF4444", marginTop: 4 }}>{errors.state}</div>}
                </div>
              </div>
            </div>
            <div className="glass" style={{ padding: "20px 28px", borderRadius: 16, display: "flex", alignItems: "center", gap: 14 }}>
              <div style={{ width: 44, height: 44, borderRadius: "50%", background: "rgba(212,175,55,.12)", border: "1px solid var(--gold-border)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <Package size={18} style={{ color: "var(--gold)" }} />
              </div>
              <div>
                <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 2 }}>Cash on Delivery</div>
                <div style={{ fontSize: 12, color: "var(--text-muted)" }}>Pay when your order arrives at your doorstep</div>
              </div>
              <CheckCircle size={18} style={{ color: "#00C87A", marginLeft: "auto" }} />
            </div>
          </div>

          {/* Order Summary */}
          <div style={{ width: "min(360px,100%)" }}>
            <div className="glass" style={{ padding: "24px", borderRadius: 16, position: "sticky", top: 80 }}>
              <h3 style={{ fontFamily: "var(--font-d)", fontSize: 20, marginBottom: 18 }}>Order Summary</h3>
              <div style={{ maxHeight: 300, overflowY: "auto" }}>
                {cart.map(item => (
                  <div key={item.id} style={{ display: "flex", gap: 12, marginBottom: 14, paddingBottom: 14, borderBottom: "1px solid rgba(212,175,55,.06)" }}>
                    <ProductImage product={item} style={{ width: 52, height: 52, borderRadius: 8, flexShrink: 0 }} />
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: 13, fontWeight: 500, marginBottom: 2 }}>{item.name}</div>
                      <div style={{ fontSize: 12, color: "var(--text-muted)" }}>Qty: {item.qty}</div>
                    </div>
                    <div className="price" style={{ fontSize: 14 }}>₹{(item.price * item.qty).toLocaleString()}</div>
                  </div>
                ))}
              </div>
              <div style={{ borderTop: "1px solid var(--gold-border)", paddingTop: 14 }}>
                {[["Subtotal", `₹${cartTotal.toLocaleString()}`], ["Shipping", "FREE"], ["COD Charges", "₹0"]].map(([l, v]) => (
                  <div key={l} style={{ display: "flex", justifyContent: "space-between", marginBottom: 8, fontSize: 13 }}>
                    <span style={{ color: "var(--text-muted)" }}>{l}</span>
                    <span style={{ color: v === "FREE" ? "#00C87A" : "#fff" }}>{v}</span>
                  </div>
                ))}
                <div style={{ display: "flex", justifyContent: "space-between", padding: "12px 0", borderTop: "1px solid var(--gold-border)", marginTop: 4 }}>
                  <span style={{ fontFamily: "var(--font-d)", fontSize: 18 }}>Total</span>
                  <span className="price" style={{ fontSize: 18 }}>₹{cartTotal.toLocaleString()}</span>
                </div>
                <button className="btn-gold" style={{ width: "100%", justifyContent: "center", marginTop: 4, padding: "14px" }}
                  onClick={handleSubmit} disabled={loading}>
                  {loading ? <><Loader size={14} className="spin" /> Processing…</> : <>Place Order <CheckCircle size={14} /></>}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

/* ============================================================
   AUTH PAGES
   ============================================================ */
const AuthPage = () => {
  const { page, navigate, login, signup, showToast } = useApp();
  const isLogin = page.name === "login";
  const [form, setForm] = useState({ name: "", email: "", password: "", confirm: "" });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [showPass, setShowPass] = useState(false);

  const handleSubmit = async () => {
    const e = {};
    if (!isLogin && !form.name.trim()) e.name = "Required";
    if (!form.email.includes("@")) e.email = "Invalid email";
    if (form.password.length < 6) e.password = "Min 6 characters";
    if (!isLogin && form.password !== form.confirm) e.confirm = "Passwords don't match";
    if (Object.keys(e).length) { setErrors(e); return; }
    setLoading(true);
    await new Promise(r => setTimeout(r, 1000));
    const result = isLogin ? login(form.email, form.password) : signup(form.name, form.email, form.password);
    setLoading(false);
    if (result.success) { navigate(result.user?.isAdmin ? "admin" : "account"); }
    else { setErrors({ email: result.error }); }
  };

  const F = ({ label, field, type = "text", placeholder }) => (
    <div>
      <label style={{ fontSize: 12, color: "var(--gold)", letterSpacing: 1, display: "block", marginBottom: 6 }}>{label}</label>
      <div style={{ position: "relative" }}>
        <input type={type === "password" && showPass ? "text" : type} className="input-field"
          value={form[field]} placeholder={placeholder}
          onChange={e => { setForm(p => ({ ...p, [field]: e.target.value })); setErrors(p => ({ ...p, [field]: "" })); }} />
        {type === "password" && (
          <button type="button" onClick={() => setShowPass(!showPass)} style={{ position: "absolute", right: 12, top: "50%", transform: "translateY(-50%)", background: "none", border: "none", color: "var(--text-muted)", cursor: "pointer" }}>
            <Eye size={15} />
          </button>
        )}
      </div>
      {errors[field] && <div style={{ fontSize: 11, color: "#FF4444", marginTop: 4 }}>{errors[field]}</div>}
    </div>
  );

  return (
    <div className="fade-in hero-bg" style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", padding: "80px 24px" }}>
      <div className="glass zoom-in" style={{ width: "100%", maxWidth: 440, padding: "44px", borderRadius: 22 }}>
        <div style={{ textAlign: "center", marginBottom: 32 }}>
          <div style={{ fontSize: 36, marginBottom: 12 }}>✦</div>
          <h1 style={{ fontFamily: "var(--font-d)", fontSize: 28, fontWeight: 400, marginBottom: 6 }}>
            {isLogin ? "Welcome Back" : "Create Account"}
          </h1>
          <p style={{ fontSize: 13, color: "var(--text-muted)" }}>
            {isLogin ? "Sign in to your NIRVA account" : "Join NIRVA Designs today"}
          </p>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          {!isLogin && <F label="FULL NAME" field="name" placeholder="Your full name" />}
          <F label="EMAIL ADDRESS" field="email" type="email" placeholder="you@example.com" />
          <F label="PASSWORD" field="password" type="password" placeholder="Min 6 characters" />
          {!isLogin && <F label="CONFIRM PASSWORD" field="confirm" type="password" placeholder="Re-enter password" />}
          <button className="btn-gold" style={{ width: "100%", justifyContent: "center", marginTop: 8, padding: "14px" }} onClick={handleSubmit} disabled={loading}>
            {loading ? <><Loader size={14} className="spin" /> Please wait…</> : isLogin ? "Sign In" : "Create Account"}
          </button>
        </div>
        <div style={{ textAlign: "center", marginTop: 20, fontSize: 13, color: "var(--text-muted)" }}>
          {isLogin ? <>Don't have an account? <button onClick={() => navigate("signup")} style={{ background: "none", border: "none", color: "var(--gold)", cursor: "pointer", fontSize: 13 }}>Sign up</button></> : <>Already have an account? <button onClick={() => navigate("login")} style={{ background: "none", border: "none", color: "var(--gold)", cursor: "pointer", fontSize: 13 }}>Sign in</button></>}
        </div>
        {isLogin && (
          <div style={{ marginTop: 16, padding: "12px", background: "rgba(212,175,55,.06)", borderRadius: 8, fontSize: 12, color: "var(--text-muted)", textAlign: "center" }}>
            <strong style={{ color: "var(--gold)" }}>Admin:</strong> admin@nirvadesigns.com / Admin@2024
          </div>
        )}
      </div>
    </div>
  );
};

/* ============================================================
   ACCOUNT PAGE
   ============================================================ */
const AccountPage = () => {
  const { user, orders, navigate, logout, wishlist, products, toggleWishlist, addToCart } = useApp();
  const [tab, setTab] = useState("orders");

  if (!user) return (
    <div style={{ paddingTop: 100, textAlign: "center" }}>
      <Lock size={36} style={{ color: "var(--text-muted)", marginBottom: 16 }} />
      <div style={{ color: "var(--text-muted)", marginBottom: 20 }}>Please login to view your account</div>
      <button className="btn-gold" onClick={() => navigate("login")}>Login</button>
    </div>
  );

  const STATUS_STEPS = { PENDING: 0, CONFIRMED: 1, SHIPPED: 2, DELIVERED: 3 };
  const steps = ["PENDING", "CONFIRMED", "SHIPPED", "DELIVERED"];
  const wishlistProducts = products.filter(p => wishlist.includes(p.id));
  const myOrders = orders.filter(o => !user.isAdmin);

  return (
    <div className="fade-in" style={{ paddingTop: 66, minHeight: "100vh" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "40px 24px" }}>
        {/* Header */}
        <div className="glass" style={{ padding: "24px 28px", borderRadius: 16, display: "flex", alignItems: "center", gap: 16, marginBottom: 28, flexWrap: "wrap" }}>
          <div style={{ width: 52, height: 52, borderRadius: "50%", background: "linear-gradient(135deg,#D4AF37,#9A7A1A)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20, fontWeight: 700, color: "#050505", flexShrink: 0 }}>
            {user.name[0].toUpperCase()}
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontFamily: "var(--font-d)", fontSize: 22 }}>{user.name}</div>
            <div style={{ fontSize: 13, color: "var(--text-muted)" }}>{user.email}</div>
          </div>
          <button className="btn-ghost" onClick={logout} style={{ display: "flex", alignItems: "center", gap: 6, color: "#FF4444", fontSize: 13 }}>
            <LogOut size={15} /> Logout
          </button>
        </div>

        {/* Tabs */}
        <div style={{ display: "flex", gap: 8, marginBottom: 28, flexWrap: "wrap" }}>
          {[["orders", Package, "My Orders"], ["wishlist", Heart, "Wishlist"]].map(([t, Icon, label]) => (
            <button key={t} onClick={() => setTab(t)} style={{
              background: tab === t ? "rgba(212,175,55,.14)" : "transparent",
              border: tab === t ? "1px solid rgba(212,175,55,.4)" : "1px solid var(--gold-border)",
              color: tab === t ? "var(--gold-light)" : "var(--text-muted)", padding: "9px 18px",
              borderRadius: 8, cursor: "pointer", display: "flex", alignItems: "center", gap: 7, fontSize: 13, fontFamily: "var(--font-b)", transition: "var(--transition)"
            }}>
              <Icon size={14} /> {label}
            </button>
          ))}
        </div>

        {/* Orders */}
        {tab === "orders" && (
          <div>
            {myOrders.length === 0 ? (
              <div className="glass" style={{ padding: "60px", textAlign: "center", borderRadius: 16 }}>
                <Package size={44} style={{ color: "var(--text-muted)", marginBottom: 16 }} />
                <div style={{ color: "var(--text-muted)" }}>No orders yet</div>
                <button className="btn-gold" style={{ marginTop: 20 }} onClick={() => navigate("shop")}>Start Shopping</button>
              </div>
            ) : myOrders.map(order => (
              <div key={order.id} className="glass" style={{ padding: "24px", borderRadius: 16, marginBottom: 16 }}>
                <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 12, marginBottom: 16 }}>
                  <div>
                    <div style={{ fontFamily: "var(--font-a)", fontSize: 11, letterSpacing: 2, color: "var(--gold)", marginBottom: 4 }}>ORDER</div>
                    <div style={{ fontSize: 15, fontWeight: 600 }}>{order.id}</div>
                    <div style={{ fontSize: 12, color: "var(--text-muted)", marginTop: 2 }}>{new Date(order.date).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}</div>
                  </div>
                  <div style={{ textAlign: "right" }}>
                    <span className={`status s-${order.status.toLowerCase()}`}>{order.status}</span>
                    <div className="price" style={{ fontSize: 18, marginTop: 4 }}>₹{order.total?.toLocaleString()}</div>
                  </div>
                </div>

                {/* Progress bar */}
                {order.status !== "CANCELLED" && (
                  <div style={{ marginBottom: 16 }}>
                    <div style={{ display: "flex", position: "relative" }}>
                      <div style={{ position: "absolute", top: 14, left: "6%", right: "6%", height: 2, background: "var(--gold-border)", zIndex: 0 }} />
                      <div style={{ position: "absolute", top: 14, left: "6%", height: 2, background: "linear-gradient(90deg,var(--gold),var(--gold-light))", zIndex: 1, width: `${STATUS_STEPS[order.status] / 3 * 88}%`, transition: "width .5s ease" }} />
                      {steps.map((s, i) => {
                        const done = STATUS_STEPS[order.status] >= i;
                        return (
                          <div key={s} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 6, position: "relative", zIndex: 2 }}>
                            <div style={{ width: 28, height: 28, borderRadius: "50%", background: done ? "linear-gradient(135deg,#D4AF37,#9A7A1A)" : "var(--dark2)", border: done ? "none" : "1px solid var(--gold-border)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                              {done ? <Check size={12} style={{ color: "#050505" }} /> : <div style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--gold-border)" }} />}
                            </div>
                            <div style={{ fontSize: 10, color: done ? "var(--gold)" : "var(--text-muted)", letterSpacing: 0.5, textTransform: "uppercase", textAlign: "center" }}>{s}</div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
                  {order.items?.slice(0, 3).map(item => (
                    <div key={item.id} style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 12, color: "var(--text-muted)", background: "var(--gold-pale)", padding: "4px 10px", borderRadius: 6 }}>
                      <span>{item.name}</span><span style={{ color: "var(--gold)" }}>×{item.qty}</span>
                    </div>
                  ))}
                  {order.items?.length > 3 && <span style={{ fontSize: 12, color: "var(--text-muted)" }}>+{order.items.length - 3} more</span>}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Wishlist */}
        {tab === "wishlist" && (
          <div>
            {wishlistProducts.length === 0 ? (
              <div className="glass" style={{ padding: "60px", textAlign: "center", borderRadius: 16 }}>
                <HeartOff size={44} style={{ color: "var(--text-muted)", marginBottom: 16 }} />
                <div style={{ color: "var(--text-muted)" }}>Your wishlist is empty</div>
                <button className="btn-gold" style={{ marginTop: 20 }} onClick={() => navigate("shop")}>Explore Products</button>
              </div>
            ) : (
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(220px,1fr))", gap: 18 }}>
                {wishlistProducts.map(p => <ProductCard key={p.id} product={p} />)}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

/* ============================================================
   ADMIN DASHBOARD
   ============================================================ */
const AdminPage = () => {
  const { user, navigate, orders, products, updateOrderStatus, addProduct, editProduct, deleteProduct, showToast } = useApp();
  const [tab, setTab] = useState("dashboard");
  const [editingProduct, setEditingProduct] = useState(null);
  const [newProduct, setNewProduct] = useState(null);
  const [productForm, setProductForm] = useState({ name: "", category: "acrylic", price: "", originalPrice: "", stock: "", tag: "", desc: "" });

  if (!user?.isAdmin) return (
    <div style={{ paddingTop: 100, textAlign: "center", padding: "100px 24px" }}>
      <Shield size={44} style={{ color: "var(--text-muted)", marginBottom: 16 }} />
      <div style={{ color: "var(--text-muted)", marginBottom: 20 }}>Admin access required</div>
      <button className="btn-gold" onClick={() => navigate("login")}>Login as Admin</button>
    </div>
  );

  const totalRevenue = orders.reduce((s, o) => s + (o.total || 0), 0);
  const pendingOrders = orders.filter(o => o.status === "PENDING").length;
  const totalProducts = products.length;

  const handleSaveProduct = () => {
    if (!productForm.name || !productForm.price) { showToast("Name and price required", "error"); return; }
    const p = { ...productForm, price: +productForm.price, originalPrice: +productForm.originalPrice || +productForm.price, stock: +productForm.stock || 10, rating: 4.5, reviews: 0, images: [], features: [] };
    if (editingProduct) { editProduct({ ...editingProduct, ...p }); setEditingProduct(null); }
    else { addProduct(p); setNewProduct(null); }
    setProductForm({ name: "", category: "acrylic", price: "", originalPrice: "", stock: "", tag: "", desc: "" });
  };

  const PForm = () => (
    <div className="overlay" onClick={e => e.target === e.currentTarget && (setEditingProduct(null), setNewProduct(null))}>
      <div className="glass zoom-in" style={{ width: "100%", maxWidth: 560, padding: "32px", borderRadius: 18, maxHeight: "90vh", overflowY: "auto" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
          <h3 style={{ fontFamily: "var(--font-d)", fontSize: 22 }}>{editingProduct ? "Edit Product" : "Add Product"}</h3>
          <button className="btn-ghost" onClick={() => { setEditingProduct(null); setNewProduct(null); }}><X size={18} /></button>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          {[["PRODUCT NAME", "name", "text", "Product name"], ["PRICE (₹)", "price", "number", "Sale price"], ["ORIGINAL PRICE (₹)", "originalPrice", "number", "Original MRP"], ["STOCK", "stock", "number", "Available quantity"], ["TAG", "tag", "text", "e.g. Bestseller, New"]].map(([l, f, t, p]) => (
            <div key={f}>
              <label style={{ fontSize: 11, color: "var(--gold)", letterSpacing: 1, display: "block", marginBottom: 5 }}>{l}</label>
              <input type={t} className="input-field" value={productForm[f]} placeholder={p} onChange={e => setProductForm(x => ({ ...x, [f]: e.target.value }))} />
            </div>
          ))}
          <div>
            <label style={{ fontSize: 11, color: "var(--gold)", letterSpacing: 1, display: "block", marginBottom: 5 }}>CATEGORY</label>
            <select className="input-field" value={productForm.category} onChange={e => setProductForm(x => ({ ...x, category: e.target.value }))}>
              {CATEGORIES.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
          </div>
          <div>
            <label style={{ fontSize: 11, color: "var(--gold)", letterSpacing: 1, display: "block", marginBottom: 5 }}>DESCRIPTION</label>
            <textarea className="input-field" rows={3} value={productForm.desc} placeholder="Product description" onChange={e => setProductForm(x => ({ ...x, desc: e.target.value }))} />
          </div>
        </div>
        <div style={{ display: "flex", gap: 10, marginTop: 22 }}>
          <button className="btn-gold" onClick={handleSaveProduct} style={{ flex: 1, justifyContent: "center" }}>
            <Check size={14} /> Save Product
          </button>
          <button className="btn-outline" onClick={() => { setEditingProduct(null); setNewProduct(null); }}>Cancel</button>
        </div>
      </div>
    </div>
  );

  const sideNav = [
    ["dashboard", BarChart2, "Dashboard"],
    ["products", LayoutGrid, "Products"],
    ["orders", Package, "Orders"],
  ];

  return (
    <div className="fade-in" style={{ paddingTop: 66, minHeight: "100vh", display: "flex" }}>
      {/* Sidebar */}
      <div className="hide-mob" style={{ width: 220, background: "rgba(12,10,6,.98)", borderRight: "1px solid var(--gold-border)", padding: "28px 16px", flexShrink: 0 }}>
        <div style={{ fontFamily: "var(--font-a)", fontSize: 10, letterSpacing: 3, color: "var(--gold)", marginBottom: 18, paddingLeft: 14 }}>ADMIN PANEL</div>
        {sideNav.map(([t, Icon, label]) => (
          <button key={t} className={`admin-sidebar-link ${tab === t ? "active" : ""}`} onClick={() => setTab(t)}>
            <Icon size={15} /> {label}
          </button>
        ))}
        <div style={{ height: 1, background: "var(--gold-border)", margin: "14px 0" }} />
        <button className="admin-sidebar-link" onClick={() => navigate("home")}><HomeIcon size={15} /> View Store</button>
        <button className="admin-sidebar-link" style={{ color: "#FF4444" }} onClick={() => navigate("home") && null}><LogOut size={15} /> Exit Admin</button>
      </div>

      <div style={{ flex: 1, padding: "32px 24px", overflowY: "auto" }}>
        {/* Mobile tabs */}
        <div className="hide-desk" style={{ display: "flex", gap: 8, marginBottom: 24, flexWrap: "wrap" }}>
          {sideNav.map(([t, Icon, label]) => (
            <button key={t} className={`tag ${tab === t ? "active" : ""}`} onClick={() => setTab(t)}>
              <Icon size={12} /> {label}
            </button>
          ))}
        </div>

        {/* DASHBOARD */}
        {tab === "dashboard" && (
          <div>
            <h2 style={{ fontFamily: "var(--font-d)", fontSize: 28, marginBottom: 24 }}>Dashboard <em style={{ color: "var(--gold-light)" }}>Overview</em></h2>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(210px,1fr))", gap: 16, marginBottom: 32 }}>
              {[
                { label: "Total Revenue", value: `₹${totalRevenue.toLocaleString()}`, icon: DollarSign, color: "#D4AF37" },
                { label: "Total Orders", value: orders.length, icon: ShoppingCart, color: "#0096FF" },
                { label: "Pending Orders", value: pendingOrders, icon: Clock, color: "#FFA800" },
                { label: "Products", value: totalProducts, icon: Package, color: "#00C87A" },
              ].map(({ label, value, icon: Icon, color }) => (
                <div key={label} className="glass" style={{ padding: "20px 22px", borderRadius: 14 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                    <div>
                      <div style={{ fontSize: 12, color: "var(--text-muted)", marginBottom: 6, letterSpacing: 0.5 }}>{label}</div>
                      <div style={{ fontSize: 26, fontFamily: "var(--font-d)", color: "#fff" }}>{value}</div>
                    </div>
                    <div style={{ width: 42, height: 42, borderRadius: 10, background: `${color}18`, display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <Icon size={18} style={{ color }} />
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: 20 }}>
              <div className="glass" style={{ padding: "22px", borderRadius: 14 }}>
                <h3 style={{ fontFamily: "var(--font-d)", fontSize: 18, marginBottom: 18 }}>Revenue Overview</h3>
                <ResponsiveContainer width="100%" height={220}>
                  <AreaChart data={ANALYTICS_DATA}>
                    <defs>
                      <linearGradient id="goldGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#D4AF37" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="#D4AF37" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(212,175,55,.08)" />
                    <XAxis dataKey="month" stroke="rgba(212,175,55,.35)" tick={{ fontSize: 11, fill: "#7A7060" }} />
                    <YAxis stroke="rgba(212,175,55,.35)" tick={{ fontSize: 11, fill: "#7A7060" }} />
                    <Tooltip contentStyle={{ background: "rgba(18,14,6,.95)", border: "1px solid rgba(212,175,55,.3)", borderRadius: 8, color: "#fff" }} />
                    <Area type="monotone" dataKey="revenue" stroke="#D4AF37" strokeWidth={2} fill="url(#goldGrad)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
              <div className="glass" style={{ padding: "22px", borderRadius: 14 }}>
                <h3 style={{ fontFamily: "var(--font-d)", fontSize: 18, marginBottom: 6 }}>Recent Orders</h3>
                <div style={{ overflowX: "auto" }}>
                  <table>
                    <thead><tr><th>Order ID</th><th>Customer</th><th>Amount</th><th>Status</th></tr></thead>
                    <tbody>
                      {orders.slice(0, 5).map(o => (
                        <tr key={o.id}>
                          <td style={{ color: "var(--gold)", fontFamily: "var(--font-a)", fontSize: 12 }}>{o.id}</td>
                          <td>{o.name || "Customer"}</td>
                          <td className="price">₹{o.total?.toLocaleString()}</td>
                          <td><span className={`status s-${o.status?.toLowerCase()}`}>{o.status}</span></td>
                        </tr>
                      ))}
                      {orders.length === 0 && <tr><td colSpan={4} style={{ textAlign: "center", color: "var(--text-muted)", padding: 32 }}>No orders yet</td></tr>}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* PRODUCTS */}
        {tab === "products" && (
          <div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24, flexWrap: "wrap", gap: 14 }}>
              <h2 style={{ fontFamily: "var(--font-d)", fontSize: 28 }}>Product <em style={{ color: "var(--gold-light)" }}>Management</em></h2>
              <button className="btn-gold" onClick={() => { setNewProduct(true); setProductForm({ name: "", category: "acrylic", price: "", originalPrice: "", stock: "", tag: "", desc: "" }); }}>
                <PlusCircle size={14} /> Add Product
              </button>
            </div>
            <div style={{ overflowX: "auto" }}>
              <table>
                <thead><tr><th>Product</th><th>Category</th><th>Price</th><th>Stock</th><th>Rating</th><th>Actions</th></tr></thead>
                <tbody>
                  {products.map(p => (
                    <tr key={p.id}>
                      <td>
                        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                          <ProductImage product={p} style={{ width: 40, height: 40, borderRadius: 6, flexShrink: 0 }} />
                          <span style={{ fontSize: 13, fontWeight: 500 }}>{p.name}</span>
                        </div>
                      </td>
                      <td style={{ color: "var(--text-muted)", fontSize: 12 }}>{CATEGORIES.find(c => c.id === p.category)?.name}</td>
                      <td className="price">₹{p.price?.toLocaleString()}</td>
                      <td>
                        <span style={{ color: p.stock > 5 ? "#00C87A" : "#FFA800", fontSize: 13 }}>{p.stock}</span>
                      </td>
                      <td>
                        <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
                          <Star size={12} className="star-on" /> <span style={{ fontSize: 12 }}>{p.rating}</span>
                        </div>
                      </td>
                      <td>
                        <div style={{ display: "flex", gap: 6 }}>
                          <button className="btn-ghost" onClick={() => { setEditingProduct(p); setProductForm({ name: p.name, category: p.category, price: p.price, originalPrice: p.originalPrice, stock: p.stock, tag: p.tag || "", desc: p.desc || "" }); }}>
                            <Edit size={14} style={{ color: "var(--gold)" }} />
                          </button>
                          <button className="btn-ghost" onClick={() => deleteProduct(p.id)}>
                            <Trash2 size={14} style={{ color: "#FF4444" }} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ORDERS */}
        {tab === "orders" && (
          <div>
            <h2 style={{ fontFamily: "var(--font-d)", fontSize: 28, marginBottom: 24 }}>Order <em style={{ color: "var(--gold-light)" }}>Management</em></h2>
            {orders.length === 0 ? (
              <div className="glass" style={{ padding: "60px", textAlign: "center", borderRadius: 16 }}>
                <Package size={44} style={{ color: "var(--text-muted)", marginBottom: 16 }} />
                <div style={{ color: "var(--text-muted)" }}>No orders yet</div>
              </div>
            ) : (
              <div style={{ overflowX: "auto" }}>
                <table>
                  <thead><tr><th>Order ID</th><th>Customer</th><th>Items</th><th>Total</th><th>Date</th><th>Status</th><th>Action</th></tr></thead>
                  <tbody>
                    {orders.map(o => (
                      <tr key={o.id}>
                        <td style={{ color: "var(--gold)", fontFamily: "var(--font-a)", fontSize: 12 }}>{o.id}</td>
                        <td>
                          <div style={{ fontSize: 13, fontWeight: 500 }}>{o.name || "—"}</div>
                          <div style={{ fontSize: 11, color: "var(--text-muted)" }}>{o.phone}</div>
                        </td>
                        <td style={{ fontSize: 12, color: "var(--text-muted)" }}>{o.items?.length || 0} item(s)</td>
                        <td className="price">₹{o.total?.toLocaleString()}</td>
                        <td style={{ fontSize: 12, color: "var(--text-muted)" }}>{new Date(o.date).toLocaleDateString("en-IN")}</td>
                        <td><span className={`status s-${o.status?.toLowerCase()}`}>{o.status}</span></td>
                        <td>
                          <select className="input-field" value={o.status} style={{ padding: "4px 8px", fontSize: 11, width: "auto" }}
                            onChange={e => updateOrderStatus(o.id, e.target.value)}>
                            {["PENDING","CONFIRMED","SHIPPED","DELIVERED","CANCELLED"].map(s => <option key={s} value={s}>{s}</option>)}
                          </select>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}
      </div>
      {(editingProduct || newProduct) && <PForm />}
    </div>
  );
};

/* ============================================================
   WISHLIST PAGE (standalone)
   ============================================================ */
const WishlistPage = () => {
  const { wishlist, products, navigate } = useApp();
  const items = products.filter(p => wishlist.includes(p.id));
  return (
    <div className="fade-in" style={{ paddingTop: 66, minHeight: "100vh" }}>
      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "40px 24px" }}>
        <span className="section-label">My Wishlist</span>
        <h1 className="section-title" style={{ marginBottom: 36 }}>Saved <em>Items</em></h1>
        {items.length === 0 ? (
          <div style={{ textAlign: "center", padding: "80px 0" }}>
            <Heart size={52} style={{ color: "var(--text-muted)", marginBottom: 16 }} />
            <div style={{ color: "var(--text-muted)", marginBottom: 20 }}>No saved items yet</div>
            <button className="btn-gold" onClick={() => navigate("shop")}>Explore Products</button>
          </div>
        ) : (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(240px,1fr))", gap: 20 }}>
            {items.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        )}
      </div>
    </div>
  );
};

/* ============================================================
   MAIN APP
   ============================================================ */
const ROUTES = {
  home: <HomePage />,
  shop: <ShopPage />,
  product: <ProductDetailPage />,
  checkout: <CheckoutPage />,
  login: <AuthPage />,
  signup: <AuthPage />,
  account: <AccountPage />,
  orders: <AccountPage />,
  wishlist: <WishlistPage />,
  admin: <AdminPage />,
};

const AppInner = () => {
  useGlobalStyles();
  const { page } = useApp();
  const isAdmin = page.name === "admin";
  const isAuth = page.name === "login" || page.name === "signup";

  return (
    <div style={{ minHeight: "100vh", background: "var(--dark)" }}>
      <Navbar />
      <CartDrawer />
      <Toast />
      <main>
        {ROUTES[page.name] || <HomePage />}
      </main>
      {!isAdmin && !isAuth && <Footer />}
    </div>
  );
};

export default function NirvaDesigns() {
  return (
    <AppProvider>
      <AppInner />
    </AppProvider>
  );
}
