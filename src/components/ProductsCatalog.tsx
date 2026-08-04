import React, { useState } from 'react';
import { Plus, Check, Info, Star } from 'lucide-react';
import { Product } from '../types';
import { useInViewAnimation } from '../hooks/useInViewAnimation';
import { Button } from './Button';

interface ProductsCatalogProps {
  products: Product[];
  onAddToCart: (product: Product) => void;
}

export const ProductsCatalogComponent: React.FC<ProductsCatalogProps> = ({
  products,
  onAddToCart,
}) => {
  const { ref, isInView } = useInViewAnimation<HTMLDivElement>();
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [addedAnimationId, setAddedAnimationId] = useState<string | null>(null);

  const categories = [
    { id: 'all', label: 'All Products' },
    { id: 'elixir', label: 'Cold-Pressed Elixirs' },
    { id: 'shake', label: 'Protein Shakes' },
  ];

  const filteredProducts =
    selectedCategory === 'all'
      ? products
      : products.filter((p) => p.category === selectedCategory);

  const handleAdd = (product: Product, e: React.MouseEvent) => {
    e.stopPropagation();
    onAddToCart(product);
    setAddedAnimationId(product.id);
    setTimeout(() => {
      setAddedAnimationId(null);
    }, 1200);
  };

  return (
    <section className="w-full max-w-7xl mx-auto px-6 py-16 bg-white" id="catalog">
      <div ref={ref} className={`${isInView ? 'animate-fade-in-up' : 'opacity-0'}`}>
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <h2 className="font-serif text-[32px] md:text-[40px] lg:text-[44px] leading-[1.1] text-[#0D212C] tracking-tight mb-3">
            Artisanal <span className="font-serif">Juices & Elixirs</span>
          </h2>
          <p className="text-sm md:text-base text-[#273C46] leading-relaxed">
            Formulated by Viktor Oddy. 100% organic, zero added sugar, micro-batch cold-pressed daily.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex justify-center flex-wrap gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-6 py-2.5 rounded-full text-xs md:text-sm font-medium transition-all duration-300 cursor-pointer ${
                selectedCategory === cat.id
                  ? 'bg-black text-white shadow-primary-btn scale-105'
                  : 'bg-slate-100 text-black hover:bg-slate-200'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Product Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProducts.map((product) => (
            <div
              key={product.id}
              onClick={() => setSelectedProduct(product)}
              className="bg-white rounded-[32px] md:rounded-[40px] shadow-[0_4px_16px_rgba(0,0,0,0.08)] border border-slate-100 p-6 md:p-8 flex flex-col justify-between hover:shadow-xl transition-all duration-500 transform hover:-translate-y-1 cursor-pointer group"
            >
              <div>
                {/* Badge & Image */}
                <div className="relative mb-6 overflow-hidden rounded-2xl bg-slate-50 h-52 flex items-center justify-center">
                  {product.badge && (
                    <span className="absolute top-4 left-4 z-10 bg-black text-white text-[10px] font-mono font-bold uppercase tracking-wider px-3 py-1 rounded-full shadow-sm">
                      {product.badge}
                    </span>
                  )}
                  <img
                    src={product.imageUrl}
                    alt={product.name}
                    onError={(e) => {
                      e.currentTarget.src = 'https://images.unsplash.com/photo-1622597467836-f3285f2131b7?auto=format&fit=crop&w=800&q=80';
                    }}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    loading="lazy"
                    decoding="async"
                  />
                </div>

                {/* Rating */}
                <div className="flex items-center gap-1 mb-2 text-xs font-semibold text-black">
                  <Star className="w-3.5 h-3.5 fill-black text-black" />
                  <span>{product.rating}</span>
                  <span className="text-slate-400">({product.reviewsCount})</span>
                </div>

                {/* Name & Subtext */}
                <h3 className="font-serif text-xl md:text-2xl font-semibold text-black group-hover:text-zinc-800 transition-colors mb-2">
                  {product.name}
                </h3>
                <p className="text-xs md:text-sm text-[#273C46] leading-relaxed mb-6">
                  {product.subtext}
                </p>

                {/* Specs Pills */}
                <div className="flex flex-wrap gap-2 mb-6">
                  <span className="bg-slate-100 text-black text-[11px] font-semibold px-3 py-1 rounded-full">
                    ⚡ {product.specs.protein}
                  </span>
                  <span className="bg-slate-100 text-black text-[11px] font-semibold px-3 py-1 rounded-full">
                    🌱 {product.specs.sugar}
                  </span>
                </div>
              </div>

              {/* Price & Action Button */}
              <div className="flex items-center justify-between pt-4 border-t border-slate-100 mt-auto">
                <div>
                  <span className="text-xs text-slate-400 block uppercase font-mono">Price</span>
                  <span className="text-2xl font-bold text-black">
                    ₹{product.price.toFixed(2)}
                  </span>
                </div>

                <Button
                  variant="primary"
                  onClick={(e) => handleAdd(product, e)}
                  className="py-2.5 px-5 text-xs md:text-sm"
                >
                  {addedAnimationId === product.id ? (
                    <span className="flex items-center gap-1">
                      <Check className="w-4 h-4" /> Added
                    </span>
                  ) : (
                    <span className="flex items-center gap-1">
                      <Plus className="w-4 h-4" /> Add to Order
                    </span>
                  )}
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Product Detail Modal */}
      {selectedProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in-up">
          <div className="bg-white rounded-[32px] md:rounded-[40px] shadow-2xl max-w-2xl w-full p-8 md:p-10 relative overflow-hidden max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setSelectedProduct(null)}
              aria-label="Close product modal"
              className="absolute top-6 right-6 p-2 rounded-full text-slate-400 hover:text-black hover:bg-slate-100 transition-colors"
            >
              ✕
            </button>

            <div className="flex flex-col md:flex-row gap-8">
              <img
                src={selectedProduct.imageUrl}
                alt={selectedProduct.name}
                onError={(e) => {
                  e.currentTarget.src = 'https://images.unsplash.com/photo-1622597467836-f3285f2131b7?auto=format&fit=crop&w=800&q=80';
                }}
                className="w-full md:w-1/2 h-64 md:h-auto object-cover rounded-2xl shadow-md"
                decoding="async"
              />

              <div className="flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="bg-black text-white text-[10px] font-mono font-bold uppercase px-3 py-0.5 rounded-full">
                      {selectedProduct.category}
                    </span>
                    <span className="text-xs text-slate-500">
                      ★ {selectedProduct.rating} ({selectedProduct.reviewsCount} reviews)
                    </span>
                  </div>

                  <h3 className="font-serif text-2xl md:text-3xl font-semibold text-[#051A24] mb-3">
                    {selectedProduct.name}
                  </h3>
                  <p className="text-sm text-[#273C46] leading-relaxed mb-6">
                    {selectedProduct.subtext}
                  </p>

                  {/* Nutrition Specs */}
                  <div className="bg-slate-50 p-4 rounded-2xl mb-6 space-y-2 text-xs text-[#051A24]">
                    <div className="font-bold border-b border-slate-200 pb-1">
                      Nutritional Specs ({selectedProduct.specs.volume})
                    </div>
                    <div className="grid grid-cols-2 gap-2 pt-1">
                      <div>Protein: {selectedProduct.specs.protein}</div>
                      <div>Caffeine: {selectedProduct.specs.caffeine}</div>
                      <div>Calories: {selectedProduct.specs.calories} kcal</div>
                      <div>Added Sugar: {selectedProduct.specs.sugar}</div>
                    </div>
                  </div>

                  {/* Ingredients */}
                  <div className="mb-6">
                    <span className="text-xs font-bold uppercase text-slate-400 block mb-2 font-mono">
                      Organic Ingredients
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {selectedProduct.ingredients.map((ing, i) => (
                        <span
                          key={i}
                          className="bg-slate-100 text-[#051A24] text-xs px-2.5 py-1 rounded-lg"
                        >
                          {ing}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                  <span className="text-2xl font-bold text-[#051A24]">
                    ₹{selectedProduct.price.toFixed(2)}
                  </span>
                  <Button
                    variant="primary"
                    onClick={(e) => {
                      handleAdd(selectedProduct, e);
                      setSelectedProduct(null);
                    }}
                  >
                    Add to Cart
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export const ProductsCatalog = React.memo(ProductsCatalogComponent);
export default ProductsCatalog;
