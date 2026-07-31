import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Plus,
  Search,
  Filter,
  Edit3,
  Trash2,
  Check,
  X,
  Sparkles,
  Zap,
  Flame,
  CheckCircle2,
  Package,
  Layers,
  Globe
} from 'lucide-react';
import { Product } from '../../types';

interface AdminProductsViewProps {
  products: Product[];
  onAddProduct: (product: Product) => void;
  onUpdateProduct: (product: Product) => void;
  onDeleteProduct: (productId: string) => void;
  onToggleStock: (productId: string) => void;
  onUpdateProductPrice: (productId: string, newPrice: number) => void;
}

export const AdminProductsView: React.FC<AdminProductsViewProps> = ({
  products,
  onAddProduct,
  onUpdateProduct,
  onDeleteProduct,
  onToggleStock,
  onUpdateProductPrice,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [stockFilter, setStockFilter] = useState<'all' | 'instock' | 'outOfStock'>('all');
  
  // Modal states
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [deletingProductId, setDeletingProductId] = useState<string | null>(null);

  // Form states for Add / Edit
  const [formData, setFormData] = useState<Partial<Product>>({
    name: '',
    subtext: '',
    category: 'elixir',
    price: 8.99,
    rating: 4.9,
    reviewsCount: 120,
    badge: 'NEW RELEASE',
    inStock: true,
    featured: false,
    image: '/cold_press_elixir.png',
    imageUrl: '/cold_press_elixir.png',
    specs: {
      protein: '20g Protein',
      caffeine: '0mg',
      calories: 120,
      sugar: '8g',
      volume: '16 fl oz'
    },
    ingredients: ['Organic Pineapple', 'Fresh Habanero', 'Ginger Root', 'Filtered Water'],
    nutrition: {
      potassium: '450mg',
      calcium: '40mg',
      vitaminA: '15%',
      vitaminD: '0%',
      iron: '8%'
    },
    pairing: 'Post-Workout Hydration & Metabolic Spark',
    seoTitle: 'Pineapple Sriracha Organic Juice | Fitness Juice Bar',
    seoDescription: 'Cold-pressed raw juice infused with habanero heat for peak athletic recovery.'
  });

  // Filter products
  const filteredProducts = products.filter((p) => {
    const matchesSearch =
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.subtext.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory =
      selectedCategory === 'all' || p.category === selectedCategory;
    const matchesStock =
      stockFilter === 'all'
        ? true
        : stockFilter === 'instock'
        ? p.inStock !== false
        : p.inStock === false;

    return matchesSearch && matchesCategory && matchesStock;
  });

  const handleOpenAddModal = () => {
    setFormData({
      name: '',
      subtext: '',
      category: 'elixir',
      price: 8.99,
      rating: 5.0,
      reviewsCount: 1,
      badge: 'NEW BATCH',
      inStock: true,
      featured: true,
      image: '/cold_press_elixir.png',
      imageUrl: '/cold_press_elixir.png',
      specs: {
        protein: '20g Protein',
        caffeine: '0mg',
        calories: 120,
        sugar: '6g',
        volume: '16 fl oz'
      },
      ingredients: ['Cold-pressed Apple', 'Ginger', 'Lemon'],
      nutrition: { potassium: '300mg', calcium: '20mg', vitaminA: '10%', vitaminD: '0%', iron: '4%' },
      pairing: 'Daily Cleanse',
      seoTitle: '',
      seoDescription: ''
    });
    setIsAddModalOpen(true);
  };

  const handleOpenEditModal = (product: Product) => {
    setEditingProduct(product);
    setFormData(product);
  };

  const handleSaveAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.price) return;

    const newProd: Product = {
      id: `juice-${Date.now()}`,
      name: formData.name || 'New Juice Batch',
      subtext: formData.subtext || 'Cold-pressed fresh daily.',
      category: (formData.category as any) || 'elixir',
      price: Number(formData.price) || 8.99,
      rating: formData.rating || 5.0,
      reviewsCount: formData.reviewsCount || 1,
      badge: formData.badge,
      inStock: formData.inStock !== false,
      featured: formData.featured || false,
      image: formData.imageUrl || formData.image || '/cold_press_elixir.png',
      imageUrl: formData.imageUrl || '/cold_press_elixir.png',
      specs: formData.specs || { protein: '15g Protein', caffeine: '0mg', calories: 100, sugar: '5g', volume: '16 fl oz' },
      ingredients: formData.ingredients || ['Raw Juice Extract'],
      nutrition: formData.nutrition || { potassium: '200mg', calcium: '10mg', vitaminA: '5%', vitaminD: '0%', iron: '2%' },
      pairing: formData.pairing || 'Post-workout recovery',
      seoTitle: formData.seoTitle,
      seoDescription: formData.seoDescription
    };

    onAddProduct(newProd);
    setIsAddModalOpen(false);
  };

  const handleSaveEdit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProduct || !formData.name) return;

    const updated: Product = {
      ...editingProduct,
      ...formData,
      price: Number(formData.price),
      name: formData.name,
      subtext: formData.subtext || '',
    };

    onUpdateProduct(updated);
    setEditingProduct(null);
  };

  const handleConfirmDelete = () => {
    if (deletingProductId) {
      onDeleteProduct(deletingProductId);
      setDeletingProductId(null);
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header & Controls */}
      <div className="bg-white rounded-[28px] p-6 shadow-[0_4px_25px_rgba(0,0,0,0.04)] border border-slate-100 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="font-serif text-2xl font-bold text-slate-900">
              Product CMS & Catalog Management
            </h2>
            <span className="bg-emerald-100 text-emerald-800 text-xs font-mono font-bold px-2.5 py-0.5 rounded-full">
              {filteredProducts.length} Items
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Create, edit, manage pricing, stock status, specs, and SEO metadata.
          </p>
        </div>

        <button
          onClick={handleOpenAddModal}
          className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs px-5 py-3 rounded-full flex items-center gap-2 shadow-md transition-all cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Add New Product</span>
        </button>
      </div>

      {/* Filters Toolbar */}
      <div className="bg-white rounded-[24px] p-4 shadow-[0_4px_20px_rgba(0,0,0,0.02)] border border-slate-100 flex flex-col lg:flex-row justify-between items-center gap-4">
        {/* Search */}
        <div className="relative w-full lg:w-80">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Search products by name or ingredient..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-slate-50 border border-slate-200 rounded-full pl-10 pr-4 py-2 text-xs text-slate-900 focus:outline-none focus:border-emerald-500"
          />
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap items-center gap-2 w-full lg:w-auto">
          {[
            { id: 'all', label: 'All Items' },
            { id: 'elixir', label: 'Elixirs' },
            { id: 'shake', label: 'Shakes' },
            { id: 'cleanse', label: 'Cleanse Packs' },
            { id: 'shot', label: 'Shots' },
          ].map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                selectedCategory === cat.id
                  ? 'bg-slate-900 text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Stock Filter */}
        <div className="flex items-center gap-1.5 bg-slate-50 p-1 rounded-full border border-slate-200">
          <button
            onClick={() => setStockFilter('all')}
            className={`px-3 py-1 rounded-full text-[11px] font-bold ${
              stockFilter === 'all' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500'
            }`}
          >
            All Stock
          </button>
          <button
            onClick={() => setStockFilter('instock')}
            className={`px-3 py-1 rounded-full text-[11px] font-bold ${
              stockFilter === 'instock' ? 'bg-emerald-500 text-white' : 'text-slate-500'
            }`}
          >
            In Stock
          </button>
          <button
            onClick={() => setStockFilter('outOfStock')}
            className={`px-3 py-1 rounded-full text-[11px] font-bold ${
              stockFilter === 'outOfStock' ? 'bg-rose-500 text-white' : 'text-slate-500'
            }`}
          >
            Out of Stock
          </button>
        </div>
      </div>

      {/* Product Grid Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProducts.map((product) => (
          <motion.div
            key={product.id}
            layout
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-[28px] p-5 border border-slate-100 shadow-[0_4px_25px_rgba(0,0,0,0.03)] flex flex-col justify-between hover:shadow-lg transition-all"
          >
            <div>
              {/* Card Header & Stock Pill */}
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="text-[10px] font-mono font-bold uppercase tracking-wider bg-slate-100 text-slate-700 px-2.5 py-0.5 rounded-full">
                  {product.category}
                </span>

                <div className="flex items-center gap-1.5">
                  <button
                    onClick={() => onToggleStock(product.id)}
                    className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase transition-colors cursor-pointer ${
                      product.inStock !== false
                        ? 'bg-emerald-100 text-emerald-800 hover:bg-emerald-200'
                        : 'bg-rose-100 text-rose-800 hover:bg-rose-200'
                    }`}
                  >
                    {product.inStock !== false ? 'In Stock' : 'Out of Stock'}
                  </button>

                  <button
                    onClick={() => setDeletingProductId(product.id)}
                    className="p-1.5 rounded-full text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors"
                    aria-label="Delete product"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Product Thumbnail */}
              <div className="w-full h-44 rounded-2xl bg-slate-50 overflow-hidden mb-4 relative border border-slate-100">
                <img
                  src={product.imageUrl || product.image || '/cold_press_elixir.png'}
                  alt={product.name}
                  onError={(e) => {
                    e.currentTarget.src = '/cold_press_elixir.png';
                  }}
                  className="w-full h-full object-cover"
                />

                {product.badge && (
                  <span className="absolute top-3 left-3 bg-amber-400 text-slate-900 text-[10px] font-mono font-bold px-2.5 py-1 rounded-full uppercase shadow-sm">
                    {product.badge}
                  </span>
                )}
              </div>

              <div className="flex items-start justify-between gap-2 mb-2">
                <h3 className="font-serif text-lg font-bold text-slate-900 leading-snug">
                  {product.name}
                </h3>
                <span className="font-mono text-base font-bold text-emerald-600 shrink-0">
                  ₹{product.price.toFixed(2)}
                </span>
              </div>

              <p className="text-xs text-slate-500 leading-relaxed mb-4 line-clamp-2">
                {product.subtext}
              </p>

              {/* Specs Pills */}
              <div className="flex flex-wrap gap-2 mb-4">
                <span className="bg-slate-50 border border-slate-100 text-slate-700 text-[10px] font-medium px-2.5 py-1 rounded-full">
                  ⚡ {product.specs.protein}
                </span>
                <span className="bg-slate-50 border border-slate-100 text-slate-700 text-[10px] font-medium px-2.5 py-1 rounded-full">
                  🌱 {product.specs.calories} kcal
                </span>
                <span className="bg-slate-50 border border-slate-100 text-slate-700 text-[10px] font-medium px-2.5 py-1 rounded-full">
                  💧 {product.specs.volume}
                </span>
              </div>
            </div>

            {/* Bottom Actions */}
            <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
              <span className="text-[11px] text-slate-400 font-mono">
                Rating: ⭐ {product.rating} ({product.reviewsCount})
              </span>

              <button
                onClick={() => handleOpenEditModal(product)}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-900 hover:text-emerald-600 transition-colors cursor-pointer"
              >
                <Edit3 className="w-3.5 h-3.5" />
                <span>Edit CMS</span>
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      {/* ADD / EDIT PRODUCT MODAL */}
      <AnimatePresence>
        {(isAddModalOpen || editingProduct) && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm overflow-y-auto">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white rounded-[32px] shadow-2xl max-w-2xl w-full p-6 sm:p-8 my-8 border border-slate-100 relative max-h-[90vh] overflow-y-auto"
            >
              <div className="flex items-center justify-between border-b border-slate-100 pb-4 mb-6">
                <div>
                  <h3 className="font-serif text-2xl font-bold text-slate-900">
                    {editingProduct ? 'Edit Juice CMS Product' : 'Create New Juice Product'}
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Configure pricing, specifications, image URLs, and SEO metadata.
                  </p>
                </div>
                <button
                  onClick={() => {
                    setIsAddModalOpen(false);
                    setEditingProduct(null);
                  }}
                  className="p-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={editingProduct ? handleSaveEdit : handleSaveAdd} className="space-y-4 text-xs">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-slate-700 font-bold mb-1">Product Name</label>
                    <input
                      type="text"
                      required
                      value={formData.name || ''}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-900 focus:outline-none focus:border-emerald-500"
                    />
                  </div>

                  <div>
                    <label className="block text-slate-700 font-bold mb-1">Category</label>
                    <select
                      value={formData.category || 'elixir'}
                      onChange={(e) => setFormData({ ...formData, category: e.target.value as any })}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-900 focus:outline-none focus:border-emerald-500"
                    >
                      <option value="elixir">Elixir</option>
                      <option value="shake">Protein Shake</option>
                      <option value="cleanse">Cleanse Pack</option>
                      <option value="shot">Adaptogen Shot</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-slate-700 font-bold mb-1">Price (₹ INR)</label>
                    <input
                      type="number"
                      step="0.01"
                      required
                      value={formData.price || 0}
                      onChange={(e) => setFormData({ ...formData, price: parseFloat(e.target.value) })}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-900 focus:outline-none focus:border-emerald-500 font-bold"
                    />
                  </div>

                  <div>
                    <label className="block text-slate-700 font-bold mb-1">Badge Tag</label>
                    <input
                      type="text"
                      placeholder="e.g. BEST SELLER, NEW RELEASE"
                      value={formData.badge || ''}
                      onChange={(e) => setFormData({ ...formData, badge: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-900 focus:outline-none focus:border-emerald-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-slate-700 font-bold mb-1">Subtext / Description</label>
                  <textarea
                    rows={2}
                    value={formData.subtext || ''}
                    onChange={(e) => setFormData({ ...formData, subtext: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-900 focus:outline-none focus:border-emerald-500"
                  />
                </div>

                <div>
                  <label className="block text-slate-700 font-bold mb-1">Image Asset URL</label>
                  <input
                    type="text"
                    value={formData.imageUrl || formData.image || ''}
                    onChange={(e) => setFormData({ ...formData, imageUrl: e.target.value, image: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-900 focus:outline-none focus:border-emerald-500 font-mono"
                  />
                </div>

                {/* Specs breakdown */}
                <div className="pt-2 border-t border-slate-100">
                  <h4 className="font-bold text-slate-900 mb-2">Nutrition & Macro Specs</h4>
                  <div className="grid grid-cols-3 gap-3">
                    <div>
                      <label className="block text-slate-500 mb-1">Protein</label>
                      <input
                        type="text"
                        value={formData.specs?.protein || '20g Protein'}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            specs: { ...formData.specs!, protein: e.target.value },
                          })
                        }
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-2.5 py-1.5 text-slate-900"
                      />
                    </div>
                    <div>
                      <label className="block text-slate-500 mb-1">Calories (kcal)</label>
                      <input
                        type="number"
                        value={formData.specs?.calories || 120}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            specs: { ...formData.specs!, calories: parseInt(e.target.value) || 0 },
                          })
                        }
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-2.5 py-1.5 text-slate-900"
                      />
                    </div>
                    <div>
                      <label className="block text-slate-500 mb-1">Volume</label>
                      <input
                        type="text"
                        value={formData.specs?.volume || '16 fl oz'}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            specs: { ...formData.specs!, volume: e.target.value },
                          })
                        }
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-2.5 py-1.5 text-slate-900"
                      />
                    </div>
                  </div>
                </div>

                {/* SEO Fields */}
                <div className="pt-2 border-t border-slate-100">
                  <h4 className="font-bold text-slate-900 mb-2 flex items-center gap-1.5">
                    <Globe className="w-4 h-4 text-slate-500" />
                    <span>SEO Meta Settings</span>
                  </h4>
                  <div className="space-y-2">
                    <input
                      type="text"
                      placeholder="SEO Meta Title"
                      value={formData.seoTitle || ''}
                      onChange={(e) => setFormData({ ...formData, seoTitle: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-1.5 text-slate-900"
                    />
                    <input
                      type="text"
                      placeholder="SEO Meta Description"
                      value={formData.seoDescription || ''}
                      onChange={(e) => setFormData({ ...formData, seoDescription: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-1.5 text-slate-900"
                    />
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-100 flex items-center justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      setIsAddModalOpen(false);
                      setEditingProduct(null);
                    }}
                    className="px-5 py-2.5 rounded-full bg-slate-100 text-slate-700 font-bold hover:bg-slate-200 transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-2.5 rounded-full bg-emerald-600 text-white font-bold hover:bg-emerald-700 shadow-md transition-colors"
                  >
                    {editingProduct ? 'Save Changes' : 'Publish Product'}
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* CONFIRM DELETE MODAL */}
      <AnimatePresence>
        {deletingProductId && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white rounded-[28px] p-6 max-w-md w-full border border-slate-100 shadow-2xl"
            >
              <h3 className="font-serif text-xl font-bold text-slate-900 mb-2">
                Delete Product?
              </h3>
              <p className="text-xs text-slate-600 mb-6">
                Are you sure you want to delete this product from the live catalog? This action cannot be undone.
              </p>

              <div className="flex justify-end gap-3 text-xs">
                <button
                  onClick={() => setDeletingProductId(null)}
                  className="px-4 py-2 rounded-full bg-slate-100 text-slate-700 font-bold hover:bg-slate-200"
                >
                  Cancel
                </button>
                <button
                  onClick={handleConfirmDelete}
                  className="px-4 py-2 rounded-full bg-rose-600 text-white font-bold hover:bg-rose-700 shadow-md"
                >
                  Delete Product
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
export default AdminProductsView;
