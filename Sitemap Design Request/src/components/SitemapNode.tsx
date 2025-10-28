import { Card } from "./ui/card";

interface SitemapNodeProps {
  title: string;
  description?: string;
  level: 'parent' | 'child' | 'branch';
}

export function SitemapNode({ title, description, level }: SitemapNodeProps) {
  const levelStyles = {
    parent: 'bg-blue-600 text-white border-blue-700',
    child: 'bg-blue-500 text-white border-blue-600',
    branch: 'bg-blue-400 text-white border-blue-500'
  };

  return (
    <Card className={`p-4 min-w-[180px] ${levelStyles[level]} shadow-lg hover:shadow-xl transition-shadow`}>
      <h3 className="text-center">{title}</h3>
      {description && (
        <p className="text-center text-sm mt-1 opacity-90">{description}</p>
      )}
    </Card>
  );
}
