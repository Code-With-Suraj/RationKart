import warehouseCentralStore from '@/src/assets/images/warehouse_central_store_1795606255994.jpg';
import storeManagerTablet from '@/src/assets/images/store_manager_tablet_1795606261433.jpg';
import materialDispatchLoading from '@/src/assets/images/material_dispatch_loading_1795606258837.jpg';
import centralKitchenOperations from '@/src/assets/images/central_kitchen_operations_1795606257325.jpg';
import manufacturingSupplyStore from '@/src/assets/images/manufacturing_supply_store_1795606258021.jpg';

export const RATIONKART_MEDIA = {
  warehouseCentralStore: {
    src: warehouseCentralStore,
    alt: 'Organized central store warehouse with labeled cartons on steel shelving racks and warehouse staff verifying stock',
    caption: 'Central Store & Warehouse Operations',
  },
  storeManagerTablet: {
    src: storeManagerTablet,
    alt: 'Store operations manager checking digital inventory levels on a tablet beside neatly labeled stockroom shelves',
    caption: 'Digital Stock Verification',
  },
  materialDispatchLoading: {
    src: materialDispatchLoading,
    alt: 'Warehouse dispatch team staging labeled material crates for multi-location site delivery',
    caption: 'Store-to-Site Material Distribution',
  },
  centralKitchenOperations: {
    src: centralKitchenOperations,
    alt: 'Hygienic commercial central kitchen commissary with stainless steel racks of dry rations and ingredients',
    caption: 'Central Kitchen & Catering Stores',
  },
  manufacturingSupplyStore: {
    src: manufacturingSupplyStore,
    alt: 'Operations managers reviewing material requests and inventory records on a laptop inside an organized industrial supply storeroom',
    caption: 'Manufacturing & Facilities Supply',
  },
} as const;

export type MediaKey = keyof typeof RATIONKART_MEDIA;
