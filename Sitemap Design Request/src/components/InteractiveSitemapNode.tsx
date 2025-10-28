import { useState } from "react";
import { ChevronDown, ChevronRight } from "lucide-react";
import { Card } from "./ui/card";
import { SitemapItem } from "../data/sitemapData";

interface InteractiveSitemapNodeProps {
  node: SitemapItem;
  level: number;
}

export function InteractiveSitemapNode({ node, level }: InteractiveSitemapNodeProps) {
  const [isExpanded, setIsExpanded] = useState(level < 3);
  const hasChildren = node.children && node.children.length > 0;

  const levelColors = [
    "bg-blue-600 text-white border-blue-700",
    "bg-blue-500 text-white border-blue-600",
    "bg-blue-400 text-white border-blue-500",
    "bg-blue-300 text-slate-800 border-blue-400",
    "bg-blue-200 text-slate-800 border-blue-300",
    "bg-blue-100 text-slate-800 border-blue-200"
  ];

  const colorClass = levelColors[Math.min(level, levelColors.length - 1)];

  return (
    <div className="relative">
      <div className="flex items-start gap-2">
        {hasChildren && (
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="mt-2 p-1 hover:bg-slate-200 rounded transition-colors shrink-0"
            aria-label={isExpanded ? "Collapse" : "Expand"}
          >
            {isExpanded ? (
              <ChevronDown className="w-4 h-4" />
            ) : (
              <ChevronRight className="w-4 h-4" />
            )}
          </button>
        )}
        {!hasChildren && <div className="w-6" />}
        
        <Card className={`p-3 ${colorClass} shadow-md hover:shadow-lg transition-shadow cursor-pointer flex-1`}>
          <p className="text-sm">{node.title}</p>
        </Card>
      </div>

      {hasChildren && isExpanded && (
        <div className="ml-8 mt-2 space-y-2 border-l-2 border-blue-300 pl-4">
          {node.children!.map((child) => (
            <InteractiveSitemapNode
              key={child.id}
              node={child}
              level={level + 1}
            />
          ))}
        </div>
      )}
    </div>
  );
}
