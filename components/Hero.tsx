import Image from "next/image";
export default function Hero() {
  return (
    <section className="py-24 px-10 bg-gray-100">

      <h1 className="text-5xl font-bold max-w-2xl">
        Automatizime moderne per porta
      </h1>

      <p className="mt-6 text-xl text-gray-600 max-w-xl">
        Motorë profesionalë, barriera automatike dhe zgjidhje moderne për shtëpi dhe biznese.
      </p>

      <button className="mt-8 bg-black text-white px-6 py-3 rounded-lg">
        Na kontakto
      </button>

      <Image
  src="/hero.jpg"
  alt="Porta automatike"
  width={800}
  height={500}
  className="mt-10 rounded-xl"
/>

    </section>
  );
}