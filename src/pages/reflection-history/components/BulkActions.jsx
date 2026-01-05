import React, { useState } from 'react';

import Button from '../../../components/ui/Button';

const BulkActions = ({ selectedCount, onExport, onClearSelection, isPremium }) => {
  const [isExporting, setIsExporting] = useState(false);

  const handleExport = async () => {
    setIsExporting(true);
    await onExport();
    setTimeout(() => setIsExporting(false), 1500);
  };

  if (!isPremium || selectedCount === 0) return null;

  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 bg-card border border-border rounded-xl shadow-gentle p-4 flex items-center gap-4">
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
          <span className="text-sm font-semibold text-primary">{selectedCount}</span>
        </div>
        <span className="text-sm font-medium text-foreground">
          {selectedCount === 1 ? 'reflection' : 'reflections'} selected
        </span>
      </div>

      <div className="flex items-center gap-2">
        <Button
          variant="outline"
          size="sm"
          onClick={onClearSelection}
          iconName="X"
          iconPosition="left"
        >
          Clear
        </Button>
        <Button
          variant="default"
          size="sm"
          onClick={handleExport}
          loading={isExporting}
          iconName="Download"
          iconPosition="left"
        >
          Export
        </Button>
      </div>
    </div>
  );
};

export default BulkActions;