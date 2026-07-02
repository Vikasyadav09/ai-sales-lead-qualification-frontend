interface Props {
  title: string;
  value: string;
}

export default function StatCard({
  title,
  value,
}: Props) {
  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-8 shadow-sm transition hover:shadow-md">
      <p className="text-gray-500">
        {title}
      </p>

      <h2 className="mt-4 text-5xl font-bold text-gray-900">
        {value}
      </h2>
    </div>
  );
}