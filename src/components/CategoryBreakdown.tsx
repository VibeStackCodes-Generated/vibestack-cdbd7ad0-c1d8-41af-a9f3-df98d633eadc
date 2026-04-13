import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { formatCurrency } from '@/lib/finance-data';
import { motion } from 'framer-motion';

interface CategoryItem {
  category: string;
  label: string;
  amount: number;
  color: string;
  icon: string;
}

interface CategoryBreakdownProps {
  title: string;
  data: CategoryItem[];
  total: number;
}

export function CategoryBreakdown({ title, data, total }: CategoryBreakdownProps) {
  return (
    <Card className="shadow-sm border-0 bg-white">
      <CardHeader className="pb-2">
        <CardTitle className="text-lg font-semibold">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {data.map((item, i) => {
            const pct = total > 0 ? (item.amount / total) * 100 : 0;
            return (
              <motion.div
                key={item.category}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
                className="flex items-center gap-3"
              >
                <span className="text-lg w-7 text-center">{item.icon}</span>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm font-medium truncate">{item.label}</span>
                    <span className="text-sm font-semibold ml-2">{formatCurrency(item.amount)}</span>
                  </div>
                  <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                    <motion.div
                      className="h-full rounded-full"
                      style={{ backgroundColor: item.color }}
                      initial={{ width: 0 }}
                      animate={{ width: `${pct}%` }}
                      transition={{ duration: 0.6, delay: i * 0.05 }}
                    />
                  </div>
                </div>
                <span className="text-xs text-muted-foreground w-10 text-right">
                  {pct.toFixed(0)}%
                </span>
              </motion.div>
            );
          })}
          {data.length === 0 && (
            <p className="text-sm text-muted-foreground text-center py-4">No data yet</p>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
