export function PlaceholderPanel({
  title,
  points
}: {
  title: string;
  points: string[];
}) {
  return (
    <section className="card">
      <h2 className="text-lg font-semibold">{title}</h2>
      <ul className="mt-4 list-disc space-y-2 pl-5 text-sm text-slate-600">
        {points.map((point) => (
          <li key={point}>{point}</li>
        ))}
      </ul>
    </section>
  );
}
