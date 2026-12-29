import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen">
      <header className="bg-white shadow-sm">
        <div className="max-w-5xl mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-blue-700">CareMatch</h1>
          <Link href="/request" className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">
            Cere ajutor
          </Link>
        </div>
      </header>

      <section className="max-w-5xl mx-auto px-4 py-16 text-center">
        <h2 className="text-4xl md:text-5xl font-bold mb-6">
          Îngrijire de încredere pentru cei dragi
        </h2>
        <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
          În România, cererea de îngrijire la domiciliu este uriașă, iar oferta aproape inexistentă. 
          Te ajutăm să găsești rapid un îngrijitor verificat, aproape de tine.
        </p>
        <Link href="/request" className="inline-block bg-blue-600 text-white text-lg px-8 py-4 rounded-xl hover:bg-blue-700">
          Postează o cerere →
        </Link>
      </section>

      <section className="bg-white py-16">
        <div className="max-w-5xl mx-auto px-4 grid md:grid-cols-3 gap-8">
          <div className="text-center">
            <div className="text-4xl mb-3">1</div>
            <h3 className="font-semibold text-lg mb-2">Descrie nevoia</h3>
            <p className="text-gray-600">Ore, locație, tip de îngrijire. Durează 2 minute.</p>
          </div>
          <div className="text-center">
            <div className="text-4xl mb-3">2</div>
            <h3 className="font-semibold text-lg mb-2">Primești oferte</h3>
            <p className="text-gray-600">Îngrijitori verificați din zona ta răspund rapid.</p>
          </div>
          <div className="text-center">
            <div className="text-4xl mb-3">3</div>
            <h3 className="font-semibold text-lg mb-2">Începe</h3>
            <p className="text-gray-600">Alegi, stabilești programul și plătești transparent.</p>
          </div>
        </div>
      </section>

      <footer className="py-8 text-center text-gray-500 text-sm">
        CareMatch RO • Rezolvăm o problemă reală, pas cu pas.
      </footer>
    </main>
  );
}
