import React from 'react';
import { Product } from '../types';
import { Magazine3D } from './Magazine3D';

interface AnimatedPaperMenuProps {
  isOpen: boolean;
  onClose: () => void;
  products: Product[];
  onAddToCart: (product: Product) => void;
  onOpenCart: () => void;
  cartCount?: number;
}

export const AnimatedPaperMenu: React.FC<AnimatedPaperMenuProps> = ({
  isOpen,
  onClose,
  products,
  onAddToCart,
  onOpenCart,
  cartCount = 0,
}) => {
  return (
    <Magazine3D
      isOpen={isOpen}
      onClose={onClose}
      products={products}
      onAddToCart={onAddToCart}
      onOpenCart={onOpenCart}
      cartCount={cartCount}
    />
  );
};

export default AnimatedPaperMenu;
