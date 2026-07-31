import React from 'react';
import { useInViewAnimation } from '../hooks/useInViewAnimation';

interface Product {
  id: string;
  name: string;
  description: string;
  image: string;
}

const productsData: Product[] = [
  {
    id: 'evr-green-nitro',
    name: 'evr-Green Nitro',
    description: 'Cold-pressed spinach, matcha, organic spirulina & ginger for sustained clean energy',
    image: 'https://images.unsplash.com/photo-1546173159-315724a31696?auto=format&fit=crop&w=1400&q=80',
  },
  {
    id: 'automation-recovery',
    name: 'Automation Recovery',
    description: 'Electrolyte-rich coconut water, tart cherry & raw turmeric for muscle restoration',
    image: 'https://images.unsplash.com/photo-1613478223719-2ab802602423?auto=format&fit=crop&w=1400&q=80',
  },
  {
    id: 'xportfolio-elixir',
    name: 'xProtein Elixir',
    description: 'Micro-filtered organic plant protein, raw cacao & adaptogenic ashwagandha',
    image: 'https://images.unsplash.com/photo-1553530666-ba11a7da3888?auto=format&fit=crop&w=1400&q=80',
  },
];

const ProductCard: React.FC<{ product: Product }> = ({ product }) => {
  const { ref, isInView } = useInViewAnimation<HTMLDivElement>();

  return (
    <div
      ref={ref}
      className={`w-full flex flex-col transition-all duration-700 ${
        isInView ? 'animate-fade-in-up' : 'opacity-0'
      }`}
    >
      {/* Text block offset left */}
      <div className="ml-20 md:ml-28 mb-4 md:mb-6">
        <h3 className="font-serif text-2xl md:text-3xl font-semibold text-black tracking-tight">
          {product.name}
        </h3>
        <p className="text-sm md:text-base text-black/70 mt-1">
          {product.description}
        </p>
      </div>

      {/* Full width image below */}
      <div className="w-full overflow-hidden rounded-2xl shadow-lg bg-slate-100">
        <img
          src={product.image}
          alt={product.name}
          onError={(e) => {
            e.currentTarget.src = 'https://images.unsplash.com/photo-1622597467836-f3285f2131b7?auto=format&fit=crop&w=1400&q=80';
          }}
          className="w-full h-[300px] sm:h-[450px] md:h-[600px] object-cover transition-transform duration-700 hover:scale-[1.02]"
          loading="lazy"
        />
      </div>
    </div>
  );
};

export const ProjectsSection: React.FC = () => {
  return (
    <section className="w-full max-w-[1200px] mx-auto px-6 py-12 bg-white" id="juices">
      <div className="flex flex-col gap-16 md:gap-20">
        {productsData.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
};
export default ProjectsSection;
