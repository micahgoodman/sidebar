import React, { useState } from 'react';

export type SidebarListItem<T> = T & { id: string };

export type SidebarListConfig = {
  addButtonLabel: string;
  searchPlaceholder: string;
  emptyStateText: string;
  noResultsText: string;
  showSearchThreshold?: number; // Show search after N items
};

export type SidebarListProps<T> = {
  items: SidebarListItem<T>[];
  selectedId: string | null;
  onSelect: (id: string) => void;
  onAddNew: () => void;
  config: SidebarListConfig;
  
  // Render prop for each list item
  ItemComponent: React.ComponentType<{
    item: SidebarListItem<T>;
    isSelected: boolean;
    onSelect: () => void;
    index: number;
  }>;
  
  // Search filter function
  filterItem: (item: SidebarListItem<T>, query: string) => boolean;
};

/**
 * SidebarList - A searchable, selectable list component
 * 
 * Features:
 * - Searchable list with filtering
 * - Selection state management
 * - Add new button
 * - Empty states
 * - Configurable search threshold
 * 
 * @example
 * <SidebarList
 *   items={myItems}
 *   selectedId={selectedId}
 *   onSelect={setSelectedId}
 *   onAddNew={handleAddNew}
 *   config={{
 *     addButtonLabel: '+ New Item',
 *     searchPlaceholder: 'Search...',
 *     emptyStateText: 'No items',
 *     noResultsText: 'No results',
 *     showSearchThreshold: 3,
 *   }}
 *   ItemComponent={MyListItem}
 *   filterItem={(item, query) => item.title.includes(query)}
 * />
 */
export function SidebarList<T>({
  items,
  selectedId,
  onSelect,
  onAddNew,
  config,
  ItemComponent,
  filterItem,
}: SidebarListProps<T>) {
  const [searchQuery, setSearchQuery] = useState('');
  const showSearchThreshold = config.showSearchThreshold ?? 3;

  // Filter items based on search query
  const filteredItems = searchQuery
    ? items.filter(item => filterItem(item, searchQuery))
    : items;

  return (
    <div style={{
      width: '280px',
      borderRight: '1px solid #e8e4df',
      display: 'flex',
      flexDirection: 'column',
      height: '100%',
      backgroundColor: '#f9f7f4',
    }}>
      {/* Header with Add Button */}
      <div style={{
        padding: '16px',
        borderBottom: '1px solid #e8e4df',
        backgroundColor: '#fefdfb',
      }}>
        <button
          type="button"
          className="btn primary"
          onClick={onAddNew}
          style={{
            width: '100%',
            padding: '12px 16px',
            fontSize: '14px',
            fontWeight: 600,
          }}
        >
          {config.addButtonLabel}
        </button>
      </div>

      {/* Search Input */}
      {items.length > showSearchThreshold && (
        <div style={{ padding: '16px', borderBottom: '1px solid #e8e4df' }}>
          <input
            type="text"
            placeholder={config.searchPlaceholder}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            style={{
              width: '100%',
              padding: '12px 16px',
              fontSize: '14px',
              border: '1.5px solid #d4cfc7',
              borderRadius: '8px',
            }}
          />
        </div>
      )}

      {/* Item List */}
      <div style={{
        flex: 1,
        overflowY: 'auto',
        padding: '8px 0',
      }}>
        {filteredItems.length === 0 ? (
          <div style={{
            padding: '32px 16px',
            textAlign: 'center',
            color: '#8a7c6f',
            fontSize: '14px',
          }}>
            {searchQuery ? config.noResultsText : config.emptyStateText}
          </div>
        ) : (
          filteredItems.map((item, index) => (
            <ItemComponent
              key={item.id}
              item={item}
              isSelected={item.id === selectedId}
              onSelect={() => onSelect(item.id)}
              index={index}
            />
          ))
        )}
      </div>
    </div>
  );
}
