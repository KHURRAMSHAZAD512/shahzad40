export default function ContactPage() {
  return (
    <section className="py-20 text-center">
      <h2 className="text-4xl font-bold text-indigo-700 mb-6">Contact Me</h2>
      <div className="bg-gradient-to-r from-white to-blue-50 shadow-xl rounded-xl p-8 max-w-lg mx-auto border border-indigo-100">
        <p className="text-lg text-gray-700 mb-4">
          Get in touch with me through:
        </p>
        <div className="space-y-3 text-left">
          <p><strong>📞 Phone:</strong> 03455150512</p>
          <p><strong>💬 WhatsApp:</strong> 03455150512</p>
          <p><strong>📧 Email:</strong> khurram0551512@gmail.com</p>
        </div>
      </div>
    </section>
  );
}
