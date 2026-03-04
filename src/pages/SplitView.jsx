import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

function SplitView() {
  return (
    <div className="min-h-screen bg-gray-950 flex items-center justify-center gap-12 p-8">
      {/* Lead Phone */}
      <div className="flex flex-col items-center gap-4">
        <p className="text-gray-300 text-sm font-medium uppercase tracking-wider">LEAD VIEW</p>
        <div className="w-[380px] h-[780px] bg-white rounded-[2.5rem] shadow-2xl overflow-hidden border-[12px] border-gray-900 relative">
          <iframe
            src="/lead"
            className="w-full h-full border-none absolute inset-0"
            title="Lead View"
          />
        </div>
      </div>

      {/* Consultant Phone */}
      <div className="flex flex-col items-center gap-4">
        <p className="text-gray-300 text-sm font-medium uppercase tracking-wider">CONSULTANT VIEW</p>
        <div className="w-[380px] h-[780px] bg-white rounded-[2.5rem] shadow-2xl overflow-hidden border-[12px] border-gray-900 relative">
          <iframe
            src="/consultant"
            className="w-full h-full border-none absolute inset-0"
            title="Consultant View"
          />
        </div>
      </div>
    </div>
  )
}

export default SplitView