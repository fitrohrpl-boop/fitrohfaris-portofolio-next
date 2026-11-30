
export default function SkillCard({ nama, level }) {
  return (
    <div className="bg-white border border-blue-100 rounded-xl p-5 shadow-sm">
      <h3 className="text-lg font-bold text-blue-900">
        {nama}
      </h3>

      <p className="text-gray-600 mt-2">
        Tingkat Keahlian: {level}
      </p>
    </div>
  );
}
