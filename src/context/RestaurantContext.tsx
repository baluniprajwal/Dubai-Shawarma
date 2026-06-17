import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { RestaurantId, RestaurantConfig, MenuItem } from '../types';
import { restaurantConfigs, getMenu } from '../data';
import { useCart } from './CartContext';

interface RestaurantContextType {
  restaurantId: RestaurantId;
  setRestaurant: (id: RestaurantId) => void;
  config: RestaurantConfig;
  menu: MenuItem[];
  showSelectionModal: boolean;
  setShowSelectionModal: (show: boolean) => void;
}

const RestaurantContext = createContext<RestaurantContextType | undefined>(undefined);

export function RestaurantProvider({ children }: { children: ReactNode }) {
  const { clearCart } = useCart();
  const [restaurantId, setRestaurantId] = useState<RestaurantId>(() => {
    const saved = localStorage.getItem('selectedRestaurantId');
    return (saved === 'shawarma' || saved === 'grill') ? saved as RestaurantId : 'shawarma';
  });

  const [showSelectionModal, setShowSelectionModal] = useState(() => {
    const saved = localStorage.getItem('selectedRestaurantId');
    return !saved; // Show modal if no restaurant has ever been selected
  });

  // Dynamically update matte theme css variables on the root document element
  useEffect(() => {
    const root = document.documentElement;
    if (restaurantId === 'grill') {
      // Park Shahri New matte theme from the menu
      root.style.setProperty('--color-accent', '#164e2b');       // Matte deep forest green
      root.style.setProperty('--color-brand-yellow', '#eb9813'); // Matte saffron gold/orange
    } else {
      // Dubai Shawarma matte theme
      root.style.setProperty('--color-accent', '#8c1c1c');       // Matte deep red
      root.style.setProperty('--color-brand-yellow', '#d4a343'); // Matte warm gold
    }
  }, [restaurantId]);

  const setRestaurant = (id: RestaurantId) => {
    // If switching to a different restaurant, clear the cart to prevent cross-restaurant ordering errors
    if (localStorage.getItem('selectedRestaurantId') && localStorage.getItem('selectedRestaurantId') !== id) {
      clearCart();
    }
    setRestaurantId(id);
    localStorage.setItem('selectedRestaurantId', id);
    setShowSelectionModal(false);
  };

  const config = restaurantConfigs[restaurantId] || restaurantConfigs.shawarma;
  const menu = getMenu(restaurantId);

  return (
    <RestaurantContext.Provider value={{
      restaurantId,
      setRestaurant,
      config,
      menu,
      showSelectionModal,
      setShowSelectionModal
    }}>
      {children}
    </RestaurantContext.Provider>
  );
}

export function useRestaurant() {
  const context = useContext(RestaurantContext);
  if (context === undefined) {
    throw new Error('useRestaurant must be used within a RestaurantProvider');
  }
  return context;
}
