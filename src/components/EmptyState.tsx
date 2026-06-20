export function EmptyState({ message }: { message: string }) {
  return (
    <div className="border border-dashed border-(--color-rule) rounded-sm p-10 text-center">
      <p className="font-serif text-lg text-(--color-ink)/70">{message}</p>
    </div>
  );
}
