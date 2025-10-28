import { useState } from "react";
import { InteractiveSitemapNode } from "./components/InteractiveSitemapNode";
import { sitemapData } from "./data/sitemapData";
import { Button } from "./components/ui/button";
import { Maximize2, Minimize2 } from "lucide-react";

export default function App() {
  const [expandAll, setExpandAll] = useState(false);

  const handleExpandAll = () => {
    setExpandAll(!expandAll);
    window.location.reload();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-8">
      <div className="max-w-5xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-slate-800">IT Services Sitemap</h1>
            <p className="text-slate-600 mt-2">Complete hierarchical site structure for IT services and resources</p>
          </div>
          
          <Button
            onClick={handleExpandAll}
            variant="outline"
            className="gap-2"
          >
            {expandAll ? (
              <>
                <Minimize2 className="w-4 h-4" />
                Collapse All
              </>
            ) : (
              <>
                <Maximize2 className="w-4 h-4" />
                Expand All
              </>
            )}
          </Button>
        </div>

        <div className="bg-white rounded-lg shadow-lg p-6">
          <InteractiveSitemapNode node={sitemapData} level={0} />
        </div>

        <div className="mt-8 bg-white rounded-lg shadow-md p-6">
          <h2 className="mb-4 text-slate-800">Legend</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 bg-blue-600 rounded border border-blue-700"></div>
              <span className="text-sm text-slate-600">Level 1 (Root)</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 bg-blue-500 rounded border border-blue-600"></div>
              <span className="text-sm text-slate-600">Level 2</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 bg-blue-400 rounded border border-blue-500"></div>
              <span className="text-sm text-slate-600">Level 3</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 bg-blue-300 rounded border border-blue-400"></div>
              <span className="text-sm text-slate-600">Level 4</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 bg-blue-200 rounded border border-blue-300"></div>
              <span className="text-sm text-slate-600">Level 5</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 bg-blue-100 rounded border border-blue-200"></div>
              <span className="text-sm text-slate-600">Level 6+</span>
            </div>
          </div>
        </div>

        <div className="mt-6 bg-blue-50 border border-blue-200 rounded-lg p-4">
          <p className="text-sm text-slate-700">
            <span>💡 Tip:</span> Click the arrow icons to expand or collapse sections. The sitemap automatically expands the first 2 levels by default.
          </p>
        </div>
      </div>
    </div>
  );
}
