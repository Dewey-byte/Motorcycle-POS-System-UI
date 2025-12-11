import { ProductCard } from './ProductCard';

interface Product {
  id: string;
  name: string;
  price: number;
  category: string;
  stock: number;
  image: string;
  sku: string;
}

interface ProductGridProps {
  searchQuery: string;
  selectedCategory: string;
  onAddToCart: (product: { id: string; name: string; price: number; image: string }) => void;
}

const products: Product[] = [
  {
    id: '1',
    name: 'Full Face Helmet',
    price: 299.99,
    category: 'helmets',
    stock: 15,
    image: 'https://img.lazcdn.com/g/p/cf697668ad5e3a6191d16f6755d74efe.jpg_720x720q80.jpg',
    sku: 'HLM-001',
  },
  {
    id: '2',
    name: 'Leather Riding Jacket',
    price: 449.99,
    category: 'gear',
    stock: 8,
    image: 'https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcTm0O58eIrC_0Eu1dwfsrerTp7seKSWLGr7fA5jQ0t8X66uiFmSlM8ZU-JiH6AbbhwI_-U0KJyOhk5-sb3SQYeYmbgyP185kATAufiPyhJBUHXGz4siJOGC',
    sku: 'GER-001',
  },
  {
    id: '3',
    name: 'Brake Pads Set',
    price: 79.99,
    category: 'parts',
    stock: 25,
    image: 'https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcRyxd8Ksjt6NN0tYTP5jdRMkreS8EkI9_OzCsEZVPp4nZLjaxurJZbsvrFdvl4gq1bqwa47fw5JhQ-kvWfWWprWCvVsDeZuMU2NfGdd7OdFUo8LNOZ9CE8eQFU',
    sku: 'PRT-001',
  },
  {
    id: '4',
    name: 'Chain Lock',
    price: 129.99,
    category: 'accessories',
    stock: 12,
    image: 'https://img.lazcdn.com/g/p/03930e3172a90c8509479e06acf20cf4.jpg_720x720q80.jpg',
    sku: 'ACC-001',
  },
  {
    id: '5',
    name: 'Engine Oil 10W-40',
    price: 24.99,
    category: 'oils',
    stock: 30,
    image: 'https://cdn11.bigcommerce.com/s-x3ki4mm/images/stencil/1500x1500/products/1184/1770/LIQUI_MOLY_Engine_Oil_Super_LEICHTLAUF_10W-40_4Liters__02618.1530203181.jpg?c=2&imbypass=on',
    sku: 'OIL-001',
  },
  {
    id: '6',
    name: 'Riding Gloves',
    price: 89.99,
    category: 'gear',
    stock: 20,
    image: 'https://m.media-amazon.com/images/I/71a8eUXu6XL._AC_SL1500_.jpg',
    sku: 'GER-002',
  },
  {
    id: '7',
    name: 'LED Headlight',
    price: 159.99,
    category: 'parts',
    stock: 10,
    image: 'https://down-ph.img.susercontent.com/file/ph-11134207-7r98o-ltm7renmt84wbd',
    sku: 'PRT-002',
  },
  {
    id: '8',
    name: 'Phone Mount',
    price: 39.99,
    category: 'accessories',
    stock: 35,
    image: 'data:image/jpeg;base64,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',
    sku: 'ACC-002',
  },
];

export function ProductGrid({ searchQuery, selectedCategory, onAddToCart }: ProductGridProps) {
  const filteredProducts = products.filter((product) => {
    const matchesSearch =
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.sku.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
      {filteredProducts.map((product) => (
        <ProductCard key={product.id} product={product} onAddToCart={onAddToCart} />
      ))}
      {filteredProducts.length === 0 && (
        <div className="col-span-full text-center py-12 text-muted-foreground">
          No products found
        </div>
      )}
    </div>
  );
}
