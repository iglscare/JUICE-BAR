import React from 'react';
import { PuzzlePricingGrid } from './PuzzlePricingGrid';

interface PricingSectionProps {
  onOpenBooking?: () => void;
}

export const PricingSection: React.FC<PricingSectionProps> = ({ onOpenBooking }) => {
  return <PuzzlePricingGrid onOpenBooking={onOpenBooking} />;
};

export default PricingSection;
