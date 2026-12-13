import { Star } from "lucide-react";

const styles = {
  row: "flex items-center gap-1 text-sm text-muted",
  star: "fill-accent text-accent",
};

export function Rating({ value }: { value: number }) {
  return (
    <div className={styles.row}>
      <Star size={16} strokeWidth={1.5} className={styles.star} />
      <span>{value.toFixed(1)}</span>
    </div>
  );
}
