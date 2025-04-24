import React from 'react';

/**
 * A skeleton loading state for task cards
 * This component is shown while task data is being fetched
 */
const SkeletonTaskCard = () => {
  return (
    <div className="animate-pulse border rounded-lg p-4 mb-3 bg-card">
      <div className="flex items-center">
        <div className="h-5 w-5 rounded-full bg-muted mr-3"></div>
        <div className="h-4 w-3/4 bg-muted rounded"></div>
      </div>
      
      <div className="mt-2 ml-8 space-y-2">
        <div className="flex items-center space-x-2">
          <div className="h-3 w-16 bg-muted rounded"></div>
          <div className="h-3 w-12 bg-muted rounded"></div>
        </div>
        
        <div className="h-3 w-5/6 bg-muted rounded"></div>
      </div>
    </div>
  );
};

export default SkeletonTaskCard;