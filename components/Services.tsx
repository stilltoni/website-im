export default function Services() {
  return (
    <section className="py-20 px-10">

      <h2 className="text-3xl font-bold mb-10">
        Sherbimet tona
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

        <div className="p-6 border rounded-xl">
          <h3 className="text-xl font-semibold">
            Porta me rrëshqitje
          </h3>

          <p className="mt-4 text-gray-600">
            Motorë profesionalë për porta rezidenciale dhe industriale.
          </p>
        </div>

        <div className="p-6 border rounded-xl">
          <h3 className="text-xl font-semibold">
            Porta me kanatë
          </h3>

          <p className="mt-4 text-gray-600">
            Automatizime moderne për hapje të qetë dhe të sigurt.
          </p>
        </div>

        <div className="p-6 border rounded-xl">
          <h3 className="text-xl font-semibold">
            Barriera automatike
          </h3>

          <p className="mt-4 text-gray-600">
            Zgjidhje për parkingje, biznese dhe rezidenca.
          </p>
        </div>

      </div>

    </section>
  );
}