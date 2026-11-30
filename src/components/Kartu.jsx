
export default function Kartu({ judul, children }) {
  return (
    <section className="bg-white rounded-2xl border border-blue-100 p-6 shadow-sm">
      <h2 className="text-2xl font-bold text-blue-900 mb-4">
        {judul}
      </h2>

      <div className="text-gray-700">
        {children}
      </div>
    </section>
  );
}
