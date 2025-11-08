import React from 'react';

export type SidebarLayoutProps = {
  SidebarComponent: React.ReactNode;
  DetailComponent: React.ReactNode;
};

/**
 * SidebarLayout - A two-column layout with sidebar and detail panel
 * 
 * Simple layout component that displays a sidebar on the left and
 * a detail view on the right.
 * 
 * @example
 * <SidebarLayout
 *   SidebarComponent={<YourSidebar />}
 *   DetailComponent={<YourDetailView />}
 * />
 */
export function SidebarLayout({ SidebarComponent, DetailComponent }: SidebarLayoutProps) {
  return (
    <div style={{
      display: 'flex',
      height: 'calc(100vh - 80px)',
      backgroundColor: '#fefdfb',
      border: '1px solid #e8e4df',
      borderRadius: '16px',
      overflow: 'hidden',
    }}>
      {SidebarComponent}
      {DetailComponent}
    </div>
  );
}
