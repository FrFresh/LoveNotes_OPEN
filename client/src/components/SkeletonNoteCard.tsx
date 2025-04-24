import React from 'react';

/**
 * A skeleton loading state for family notes
 * This component is shown while note data is being fetched
 */
const SkeletonNoteCard = () => {
  return (
    <div className="animate-pulse bg-gray-50 p-3 rounded-md mb-3">
      <div className="flex items-start">
        <div className="mr-3 flex-shrink-0">
          <div className="h-8 w-8 rounded-full bg-muted"></div>
        </div>
        <div className="w-full">
          <div className="h-4 w-32 bg-muted rounded mb-1"></div>
          <div className="h-3 w-24 bg-muted rounded mb-2"></div>
          <div className="space-y-2">
            <div className="h-3 w-full bg-muted rounded"></div>
            <div className="h-3 w-3/4 bg-muted rounded"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SkeletonNoteCard;