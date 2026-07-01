'use client';

import { useState } from 'react';
import GeneratorHeader from './generator-header';
import GeneratorSidebar from './sidebar/generator-sidebar';

export default function GeneratorWrapper({
  children,
}: {
  children: React.ReactNode;
}) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const toggleSidebar = () => {
    setSidebarOpen((prev) => !prev);
  };

  

  return (
    <div className="flex flex-col min-h-screen overflow-hidden">
      <GeneratorHeader toggleSidebar={toggleSidebar} sidebarOpen={sidebarOpen} />

      <div className="isolate relative grid lg:grid-cols-[auto_1fr] dark:bg-dark-secondary flex-[1_1_0]">
        <GeneratorSidebar sidebarOpen={sidebarOpen} toggleSidebar={toggleSidebar} />

        {children}

        {/* Overlays */}
        {sidebarOpen && (
          <div
            className="fixed inset-0 z-30 bg-gray-800/80 backdrop-blur-lg transition-opacity"
            aria-hidden="true"
            onClick={toggleSidebar}
          />
        )}
      </div>
    </div>
  );
}
