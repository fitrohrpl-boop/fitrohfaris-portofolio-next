
import Hero from "@/components/Hero";
import SkillCard from "@/components/SkillCard";
import Kartu from "@/components/Kartu";

const hobi = [
  "Belajar pemrograman",
  "Mendengarkan musik",
  "Mengeksplorasi teknologi",
];

const citaCita = [
  "Menjadi Web Developer",
  "Menguasai teknologi modern",
  "Membuat aplikasi yang bermanfaat",
];

const keahlian = [
  { nama: "HTML", level: "Pemula" },
  { nama: "CSS", level: "Pemula" },
  { nama: "JavaScript", level: "Pemula" },
  { nama: "React dan Next.js", level: "Sedang dipelajari" },
];

const jadwal = [
  { hari: "Senin", kegiatan: "Belajar HTML dan CSS" },
  { hari: "Selasa", kegiatan: "Latihan JavaScript" },
  { hari: "Rabu", kegiatan: "Mempelajari React" },
  { hari: "Kamis", kegiatan: "Belajar Next.js" },
  { hari: "Jumat", kegiatan: "Mengerjakan proyek" },
  { hari: "Sabtu", kegiatan: "Mengulang materi" },
  { hari: "Minggu", kegiatan: "Istirahat dan evaluasi" },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-50 px-5 py-10">
      <div className="max-w-6xl mx-auto space-y-8">

        {/* Hero */}
        <Hero
          nama="Fitroh Faris Ramadhani"
          tagline="Pelajar X PPLG 1 | Calon Web Developer"
        />

        {/* Tentang Saya */}
        <Kartu judul="Tentang Saya">
          <p className="leading-relaxed">
            Halo! Saya Fitroh Faris Ramadhani, siswa kelas X PPLG 1.
            Saya tertarik dengan dunia teknologi, khususnya
            pengembangan website dan pemrograman. Saya terus belajar
            untuk meningkatkan kemampuan dan mengembangkan kreativitas.
          </p>
        </Kartu>

        {/* Hobi dan Cita-cita */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Kartu judul="Hobi">
            <ul className="list-disc pl-5 space-y-2">
              {hobi.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          </Kartu>

          <Kartu judul="Cita-cita">
            <ul className="list-disc pl-5 space-y-2">
              {citaCita.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          </Kartu>
        </div>

        {/* Keahlian */}
        <Kartu judul="Keahlian">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {keahlian.map((skill, index) => (
              <SkillCard
                key={index}
                nama={skill.nama}
                level={skill.level}
              />
            ))}
          </div>
        </Kartu>

        {/* Jadwal Belajar */}
        <Kartu judul="Jadwal Belajar">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-blue-900 text-white">
                  <th className="p-3 rounded-tl-lg">Hari</th>
                  <th className="p-3 rounded-tr-lg">Kegiatan</th>
                </tr>
              </thead>

              <tbody>
                {jadwal.map((item, index) => (
                  <tr key={index} className="border-b border-blue-100">
                    <td className="p-3 font-semibold">{item.hari}</td>
                    <td className="p-3">{item.kegiatan}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Kartu>

        {/* Footer */}
        <footer className="text-center text-gray-500 py-5">
          © 2026 Fitroh Faris Ramadhani. Dibuat dengan Next.js.
        </footer>

      </div>
    </main>
  );
}
