import React from 'react';
import { TraditionBag } from '../types';
import { TraditionsView } from './TraditionsView';

interface WhitsKitsViewProps {
  kits: any[];
  selectedKit: any | null;
  setSelectedKit: (kit: any | null) => void;
  onCustomizeKit: (kit: any) => void;
}

export const WhitsKitsView: React.FC<WhitsKitsViewProps> = ({
  kits,
  selectedKit,
  setSelectedKit,
  onCustomizeKit,
}) => {
  return (
    <TraditionsView
      bags={kits as TraditionBag[]}
      selectedBag={selectedKit}
      setSelectedBag={setSelectedKit}
      onOpenListMaker={() => onCustomizeKit(selectedKit)}
    />
  );
};
