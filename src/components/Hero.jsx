export default function Hero({ nama, tagline }) {
  return (
    <section className="bg-blue-900 text-white rounded-2xl p-10 text-center">
      <h1 className="text-4xl font-bold mb-4">
        Halo, saya {nama}
      </h1>

      <p className="text-lg text-blue-100">
        {tagline}
      </p>
    </section>
  );
}