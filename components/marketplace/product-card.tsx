type ProductCardProps = {
  title: string;
  supplierName: string;
  destination: string;
  priceLabel: string;
};

export function ProductCard({
  title,
  supplierName,
  destination,
  priceLabel,
}: ProductCardProps) {
  return (
    <article className="rounded-xl border bg-card p-4 shadow-sm">
      <h3 className="font-medium">{title}</h3>
      <p className="mt-1 text-sm text-muted-foreground">{supplierName}</p>
      <div className="mt-4 flex items-center justify-between text-sm">
        <span>{destination}</span>
        <span className="font-semibold">{priceLabel}</span>
      </div>
    </article>
  );
}
