
import { Product } from './types';

export const PRODUCTS: Product[] = [
  {
    id: 'eye-1',
    name: 'Aero-Titanium Classic Eyeglasses',
    category: 'Eyewear',
    price: 189.00,
    rating: 4.8,
    reviewsCount: 156,
    description: 'Ultra-lightweight titanium frames designed for those who value both durability and a minimalist aesthetic. Perfect for all-day professional wear.',
    features: ['Grade 5 Titanium', 'Anti-Reflective Lenses', 'Adjustable Nose Pads', 'Hypoallergenic'],
    imageUrl: 'https://images.unsplash.com/photo-1574258495973-f010dfbb5371?auto=format&fit=crop&q=80&w=800',
    specifications: {
      Material: 'Pure Titanium',
      Weight: '12g',
      Bridge: '19mm',
      LensWidth: '52mm'
    },
    isNew: true
  },
  {
    id: 'eye-2',
    name: 'Midnight Blue Light Blockers',
    category: 'Eyewear',
    price: 95.00,
    rating: 4.6,
    reviewsCount: 432,
    description: 'Protect your eyes from digital strain with our precision-engineered blue light filtering lenses set in a sleek matte black frame.',
    features: ['Blue Light Filter', 'UV400 Protection', 'Polycarbonate Frames', 'Scratch Resistant'],
    imageUrl: 'https://images.unsplash.com/photo-1591076482161-42ce6da69f67?auto=format&fit=crop&q=80&w=800',
    specifications: {
      LensType: 'Blue-Cut filter',
      Frame: 'Matte Polycarbonate',
      Hinge: 'Spring-loaded',
      Coating: 'Multi-layer'
    },
    onSale: true
  },
  {
    id: 'eye-3',
    name: 'Vintage Gold Round Frames',
    category: 'Eyewear',
    price: 210.00,
    rating: 4.9,
    reviewsCount: 89,
    description: 'A timeless silhouette inspired by mid-century design. Hand-polished gold-plated metal with acetate temple tips for ultimate comfort.',
    features: ['18k Gold Plating', 'Hand-Polished Finish', 'Acetate Temple Tips', 'Premium Clarity'],
    imageUrl: 'https://images.unsplash.com/photo-1577803645773-f96470509666?auto=format&fit=crop&q=80&w=800',
    specifications: {
      Material: 'Stainless Steel',
      Plating: '18k Gold',
      Shape: 'Circular',
      Fit: 'Medium'
    }
  },
  {
    id: 'watch-1',
    name: 'Chronos Executive Silver Watch',
    category: 'Watches',
    price: 499.00,
    rating: 4.9,
    reviewsCount: 210,
    description: 'A sophisticated timepiece for the modern professional. Featuring a surgical-grade stainless steel bracelet and a precise Japanese automatic movement.',
    features: ['Automatic Movement', 'Sapphire Crystal', '50m Water Resistance', 'Sunray Dial'],
    imageUrl: 'https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&q=80&w=800',
    specifications: {
      Movement: 'Automatic',
      CaseSize: '41mm',
      Material: '316L Stainless Steel',
      Glass: 'Scratch-Proof Sapphire'
    },
    isNew: true
  },
  {
    id: 'watch-2',
    name: 'Apex Performance Diver',
    category: 'Watches',
    price: 325.00,
    rating: 4.7,
    reviewsCount: 567,
    description: 'Built for adventure. This rugged dive watch features a unidirectional bezel and high-visibility luminescent markers for underwater precision.',
    features: ['200m Water Depth', 'Ceramic Bezel', 'Super-LumiNova', 'Screw-down Crown'],
    imageUrl: 'https://images.unsplash.com/photo-1523170335258-f5ed11844a49?auto=format&fit=crop&q=80&w=800',
    specifications: {
      WaterResist: '20 ATM / 200m',
      Bezel: 'Unidirectional Ceramic',
      Caliber: 'Quartz Precision',
      Strap: 'Silicone Rubber'
    },
    onSale: true
  },
  {
    id: 'watch-3',
    name: 'Minimalist Obsidian Mesh',
    category: 'Watches',
    price: 150.00,
    rating: 4.5,
    reviewsCount: 1240,
    description: 'Ultra-thin profile with an elegant black mesh strap. The perfect accessory for a clean, contemporary look that transitions from day to night.',
    features: ['Ultra-Slim Case', 'Mesh Strap', 'Quick-Release Pins', 'Minimalist Dial'],
    imageUrl: 'https://images.unsplash.com/photo-1533139502658-0198f920d8e8?auto=format&fit=crop&q=80&w=800',
    specifications: {
      Thickness: '6.5mm',
      Diameter: '40mm',
      StrapMaterial: 'Milano Mesh',
      Color: 'Obsidian Black'
    }
  }
];
