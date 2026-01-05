import React from 'react';
import Icon from '../../../components/AppIcon';
import Input from '../../../components/ui/Input';

const SearchBar = ({ searchQuery, onSearchChange, resultCount }) => {
  return (
    <div className="relative">
      <div className="relative">
        <div className="absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none">
          <Icon name="Search" size={20} color="var(--color-muted-foreground)" />
        </div>
        <Input
          type="search"
          placeholder="Search by keywords, dates, or biblical references..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e?.target?.value)}
          className="pl-12"
        />
      </div>
      {searchQuery && (
        <div className="mt-2 text-sm text-muted-foreground">
          Found {resultCount} {resultCount === 1 ? 'reflection' : 'reflections'}
        </div>
      )}
    </div>
  );
};

export default SearchBar;