export default function HomePage() {
  return (
    <section className="text-center py-20">
      <h2 className="text-4xl font-extrabold mb-6 text-indigo-700">
        Welcome to My Portfolio
      </h2>
      <p className="text-lg text-gray-700 mb-8 max-w-2xl mx-auto">
        Showcasing my work and passion for creating modern web applications.
      </p>
      <img
        src="khurram.jpg"
        alt="Portfolio"
        className="mx-auto rounded-2xl shadow-2xl border-4 border-white hover:scale-105 transition-transform duration-500"width={100} height={100}
      />
    </section>
  );
}
