
import React from 'react';
const Watermark = () => (
  <div className="fixed bottom-4 left-4 z-40 pointer-events-none">
    <div className="flex items-center gap-2 bg-gradient-to-r from-blue-600/90 to-purple-600/90 backdrop-blur-sm text-white rounded-lg px-3 py-2 text-xs font-medium shadow-lg">
      <div className="w-4 h-4 bg-white rounded-sm flex items-center justify-center">
        <span className="text-[8px] font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">DF</span>
      </div>
      <span className="font-semibold">DigitalFlow</span>
    </div>
  </div>
);
export default Watermark;

            