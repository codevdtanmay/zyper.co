import type { Product } from './types';

const products: Product[] = [
  {
    id: '1001',
    name: 'BLOOD SWEAT',
    description: 'A heavyweight cotton hoodie with a minimalist design, perfect for urban exploration. Features a subtle embroidered logo.',
    price: 300,
    sizes: ['S', 'M', 'L', 'XL'],
    images: ['/images/imgq.jpeg', '/images/img2.jpeg'],
    category: 'Tees',
    stock: 1,
    isFeatured: true,
  },
  {
    id: 'zyper-tee-01',
    name: 'Cyber-Street Tee',
    description: 'Premium oversized t-shirt with a bold graphic print on the back. Made from 240 GSM combed cotton for a structured fit.',
    price: 349,
    sizes: ['S', 'M', 'L'],
    images: ['/images/mock1.jpeg', 'https://placehold.co/600x600.png'],
    category: 'Tees',
    stock: 120,
    isFeatured: true,
  },
  {
    id: 'zyper-pants-01',
    name: 'Urban-Cargo Pants',
    description: 'Versatile cargo pants with multiple pockets and an adjustable waistband. The perfect blend of utility and style.',
    price: 110.50,
    sizes: ['M', 'L', 'XL'],
    images: ['/images/mock2.jpg', 'https://placehold.co/600x600.png'],
    category: 'Tees',
    stock: 30,
    isFeatured: true,
  },
  {
    id: 'zyper-jacket-01',
    name: 'Aero-Shell Jacket',
    description: 'Lightweight, water-resistant shell jacket designed for all weather conditions. Features sealed seams and a packable design.',
    price: 150.00,
    sizes: ['S', 'M', 'L', 'XL'],
    images: ['/images/mock3.jpg', 'https://placehold.co/600x600.png'],
    category: 'Hoodies',
    stock: 45,
    isFeatured: true,
  },
  {
    id: 'zyper-tee-02',
    name: 'Essential Logo Tee',
    description: 'A classic crewneck t-shirt with the ZYPER logo printed on the chest. Soft, breathable cotton for everyday comfort.',
    price: 39.99,
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    images: ['/images/mock4.jpg', 'https://placehold.co/600x600.png'],
    category: 'Tees',
    stock: 200,
    isFeatured: true,
  },
  {
    id: 'zyper-hoodie-02',
    name: 'Zip-Tech Hoodie',
    description: 'Full-zip hoodie with technical fabric panels and secure zip pockets. Modern fit with superior comfort.',
    price: 95.00,
    sizes: ['M', 'L', 'XL'],
    images: ['/images/mock2.jpg', 'https://placehold.co/600x600.png'],
    category: 'Tees',
    stock: 60,
    isFeatured: true,
  },
  {
    id: 'zyper-shorts-01',
    name: 'Grid-Tech Shorts',
    description: 'Comfortable and stylish shorts with a grid pattern texture. Features an elastic waistband and deep pockets.',
    price: 55.00,
    sizes: ['S', 'M', 'L'],
    images: ['https://placehold.co/600x600.png', 'https://placehold.co/600x600.png'],
    category: 'Tees',
    stock: 80,
    isFeatured: true,
  },
  {
    id: 'zyper-cap-01',
    name: 'Stealth-Mode Cap',
    description: 'A classic six-panel cap with an adjustable strap and a tonal embroidered logo for a low-key, stylish look.',
    price: 29.50,
    sizes: ['One Size'],
    images: ['https://placehold.co/600x600.png', 'https://placehold.co/600x600.png'],
    category: 'Tees',
    stock: 150,
    isFeatured: true,
  },
];

export function getProducts(): Product[] {
  return products;
}

export function getFeaturedProducts(): Product[] {
  return products.filter(p => p.isFeatured);
}

export function getProductById(id: string): Product | undefined {
  return products.find(p => p.id === id);
}

export function getProductsByCategory(category: string): Product[] {
  return products.filter(p => p.category === category);
}
// ... (existing imports and product data)

export const addProduct = (newProduct: any) => {
    // Generate a simple ID (you'd use a more robust method in a real app)
    const newId = `zyper-${newProduct.name.toLowerCase().replace(/\s/g, '-')}-${Math.random().toString(36).substring(7)}`;
    products.push({ ...newProduct, id: newId });
};

export const updateProduct = (updatedProduct: any) => {
    const index = products.findIndex(product => product.id === updatedProduct.id);
    if (index !== -1) {
        products[index] = { ...products[index], ...updatedProduct };
    }
};

