export default function AboutPage() {
  return (
    <section className="py-20 text-center">
      <h2 className="text-4xl font-bold text-indigo-700 mb-6">About Me</h2>
      <div className="bg-white shadow-lg rounded-xl p-8 max-w-3xl mx-auto">
        <p className="text-lg text-gray-700 leading-relaxed">
          I am a creative and passionate developer who loves building
          <span className="text-indigo-600 font-semibold"> modern web apps </span>
          using <span className="font-bold">Next.js</span> and
          <span className="font-bold"> TailwindCSS</span>. My focus is clean
          design and great user experience.
        </p>
      </div>
    </section>
  );
}
