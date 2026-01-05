import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';

const FilterPanel = ({ filters, onFilterChange, onClearFilters, isExpanded, onToggleExpand }) => {
  const dateRangeOptions = [
    { value: 'all', label: 'All Time' },
    { value: 'today', label: 'Today' },
    { value: 'week', label: 'This Week' },
    { value: 'month', label: 'This Month' },
    { value: 'quarter', label: 'Last 3 Months' },
    { value: 'year', label: 'This Year' }
  ];

  const typeOptions = [
    { value: 'all', label: 'All Types' },
    { value: 'anxiety', label: 'Anxiety & Worry' },
    { value: 'depression', label: 'Depression & Sadness' },
    { value: 'relationships', label: 'Relationships' },
    { value: 'faith', label: 'Faith Questions' },
    { value: 'guidance', label: 'Life Guidance' },
    { value: 'gratitude', label: 'Gratitude & Praise' }
  ];

  const savedStatusOptions = [
    { value: 'all', label: 'All Reflections' },
    { value: 'saved', label: 'Saved Only' },
    { value: 'unsaved', label: 'Unsaved Only' }
  ];

  const activeFilterCount = [
    filters?.dateRange !== 'all',
    filters?.type !== 'all',
    filters?.savedStatus !== 'all'
  ]?.filter(Boolean)?.length;

  return (
    <div className="bg-card rounded-xl border border-border overflow-hidden">
      <button
        onClick={onToggleExpand}
        className="w-full flex items-center justify-between p-4 hover:bg-muted transition-colors duration-250 lg:hidden"
      >
        <div className="flex items-center gap-2">
          <Icon name="SlidersHorizontal" size={20} color="var(--color-primary)" />
          <span className="font-heading font-semibold text-foreground">Filters</span>
          {activeFilterCount > 0 && (
            <span className="px-2 py-1 bg-primary text-primary-foreground rounded-full text-xs font-medium">
              {activeFilterCount}
            </span>
          )}
        </div>
        <Icon name={isExpanded ? 'ChevronUp' : 'ChevronDown'} size={20} />
      </button>
      <div className={`p-4 space-y-4 ${isExpanded ? 'block' : 'hidden lg:block'}`}>
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Icon name="SlidersHorizontal" size={20} color="var(--color-primary)" />
            <h3 className="font-heading font-semibold text-foreground hidden lg:block">Filters</h3>
            {activeFilterCount > 0 && (
              <span className="px-2 py-1 bg-primary text-primary-foreground rounded-full text-xs font-medium">
                {activeFilterCount} active
              </span>
            )}
          </div>
          {activeFilterCount > 0 && (
            <Button
              variant="ghost"
              size="sm"
              onClick={onClearFilters}
              iconName="X"
              iconPosition="left"
            >
              Clear All
            </Button>
          )}
        </div>

        <Select
          label="Date Range"
          options={dateRangeOptions}
          value={filters?.dateRange}
          onChange={(value) => onFilterChange('dateRange', value)}
        />

        <Select
          label="Reflection Type"
          options={typeOptions}
          value={filters?.type}
          onChange={(value) => onFilterChange('type', value)}
        />

        <Select
          label="Saved Status"
          options={savedStatusOptions}
          value={filters?.savedStatus}
          onChange={(value) => onFilterChange('savedStatus', value)}
        />
      </div>
    </div>
  );
};

export default FilterPanel;