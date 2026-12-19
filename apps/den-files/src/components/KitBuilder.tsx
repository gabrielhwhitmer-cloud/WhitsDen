import React from 'react';
import { CustomPackingList } from '../types';
import { HandwrittenListMaker } from './HandwrittenListMaker';

interface KitBuilderProps {
  customKits?: any[];
  onSaveCustomKit?: (kit: any) => void;
  onDeleteCustomKit?: (id: string) => void;
  preloadedItems?: any[];
}

export const KitBuilder: React.FC<KitBuilderProps> = ({
  customKits = [],
  onSaveCustomKit = () => {},
}) => {
  return (
    <HandwrittenListMaker
      savedLists={customKits as CustomPackingList[]}
      onSaveList={onSaveCustomKit}
    />
  );
};
