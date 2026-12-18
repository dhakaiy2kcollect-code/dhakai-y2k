export type Product = {
  id: string;
  name: string;
  price: number;
  oldPrice?: number;
  category: "ring" | "chain" | "glasses" | "belt" | "bracelet";
  image: string;
  images?: string[];
  stock: number;
  description: string;
  details: string[];
};

export const products: Product[] = [
  { 
    id: "chrome-sight-glasses", 
    name: "CHROME SIGHT GLASSES", 
    price: 699, 
    oldPrice: 999, 
    category: "glasses", 
    image: "", 
    images: ["/products/glasses-1.jpg", "/products/glasses-2.jpg", "/products/glasses-3.jpg"],
    stock: 5,
    description: "Futuristic Y2K chrome glasses. Perfect for the dark aesthetic.",
    details: ["Metal Frame", "UV Protection", "Silver Chrome"]
  },
  { 
    id: "astrel-necklace", 
    name: "ASTREL NECKLACE", 
    price: 449, 
    category: "chain", 
    image: "", 
    images: ["/products/chain-1.jpg", "/products/chain-2.jpg"],
    stock: 12,
    description: "A celestial chain that stands out. Crafted for everyday wear.",
    details: ["Stainless Steel", "18 Inch Chain", "Hypoallergenic"]
  },
  { 
    id: "starcrest-ring", 
    name: "STARCREST RING", 
    price: 329, 
    oldPrice: 349, 
    category: "ring", 
    image: "", 
    images: [], 
    stock: 0, 
    description: "Bold statement ring with a star crest design.",
    details: ["Silver Finish", "Adjustable Size", "Premium Grade"]
  },
  { 
    id: "coffee-bean-bracelet", 
    name: "COFFEE BEAN BRACELET", 
    price: 449, 
    category: "bracelet", 
    image: "", 
    images: ["/products/bracelet-1.jpg"],
    stock: 8,
    description: "Unique coffee bean textured bracelet for a vintage look.",
    details: ["Copper Alloy", "Elastic Band", "Unisex"]
  },
  { 
    id: "jackpot-keychain", 
    name: "JACKPOT KEYCHAIN", 
    price: 399, 
    oldPrice: 799, 
    category: "chain", 
    image: "", 
    images: [],
    stock: 25,
    description: "Heavy metal keychain. Keep your keys dark.",
    details: ["Heavy Metal", "Lobster Clasp", "3D Design"]
  },
  { 
    id: "mf-doom-ring", 
    name: "MF DOOM RING", 
    price: 349, 
    category: "ring", 
    image: "", 
    images: [],
    stock: 4,
    description: "Tribute to the metal face. For the true hip-hop heads.",
    details: ["Metal Alloy", "Detailed Engraving", "Comfort Fit"]
  },
  { 
    id: "twirlstar-ring", 
    name: "TWIRLSTAR RING", 
    price: 349, 
    category: "ring", 
    image: "", 
    images: [],
    stock: 15,
    description: "Twisted star design ring with a sleek silver finish.",
    details: ["Sterling Silver", "Polished", "Size 7-9"]
  },
  { 
    id: "sway-chain", 
    name: "SWAY CHAIN", 
    price: 539, 
    oldPrice: 999, 
    category: "chain", 
    image: "", 
    images: [],
    stock: 3,
    description: "Thick sway chain to complete your Y2K outfit.",
    details: ["Heavyweight", "20 Inch", "Anti-Tarnish"]
  },
  { 
    id: "eternal-orb-necklace", 
    name: "ETERNAL ORB NECKLACE", 
    price: 499, 
    oldPrice: 699, 
    category: "chain", 
    image: "", 
    images: ["/products/orb-1.jpg", "/products/orb-2.jpg"],
    stock: 10,
    description: "A minimalist orb pendant on a premium silver chain. Perfect for layering.",
    details: ["Silver Plated", "Orb Pendant", "16-18 Inch Adjustable"]
  }
];