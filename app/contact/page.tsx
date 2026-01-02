import Link from "next/link";

export default function ContactPage() {
  return (
    <main className="bg-black text-white px-6 py-28">
      {/* ================= HERO ================= */}
      <section className="max-w-5xl mx-auto text-center mb-28">
        <h1 className="text-6xl font-bold mb-6 tracking-tight">
          Get in <span className="text-green-500">Touch</span>
        </h1>

        <p className="text-gray-400 text-lg max-w-3xl mx-auto leading-relaxed">
          Questions about courses, batches, pricing, or learning paths?
          Connect directly — no forms, no bots, just real conversations.
        </p>
      </section>

      {/* ================= CONTACT OPTIONS ================= */}
      <section className="max-w-6xl mx-auto grid md:grid-cols-3 gap-10 mb-32">
        
        {/* ================= WHATSAPP ================= */}
        <div className="relative rounded-3xl border border-green-500/40 bg-black/70 backdrop-blur-xl p-10
        shadow-[0_0_40px_rgba(34,197,94,0.15)]
        hover:border-green-500
        hover:shadow-[0_0_70px_rgba(34,197,94,0.45)]
        transition-all duration-300">
          
          <h3 className="text-2xl font-semibold mb-3">WhatsApp</h3>

          <p className="text-gray-400 text-sm leading-relaxed mb-6">
            Fastest way to discuss courses, upcoming batches,
            pricing, or personalized guidance.
          </p>

          <Link
            href="https://wa.me/918197382108?text=Hi%20I%20am%20interested%20in%20your%20cybersecurity%20courses"
            target="_blank"
            className="block text-center py-3 rounded-xl bg-green-600 hover:bg-green-700 font-semibold transition"
          >
            Message on WhatsApp
          </Link>

          <div className="mt-6 text-xs text-gray-500 space-y-1">
            <p>🟢 Avg response: under 24 hrs</p>
            <p>🟢 Preferred contact method</p>
          </div>
        </div>

        {/* ================= INSTAGRAM ================= */}
        <div className="relative rounded-3xl border border-pink-500/30 bg-black/60 backdrop-blur-xl p-10
        hover:border-pink-500
        hover:shadow-[0_0_70px_rgba(236,72,153,0.45)]
        transition-all duration-300">
          
          <h3 className="text-2xl font-semibold mb-3">Instagram</h3>

          <p className="text-gray-400 text-sm leading-relaxed mb-6">
            Follow RootedTechieHub for cybersecurity awareness,
            attack breakdowns, tips, and updates.
          </p>

          <Link
            href="https://www.instagram.com/cy_boy18?igsh=MTFmbWNycnpvMnp5cw=="
            target="_blank"
            className="block text-center py-3 rounded-xl border border-pink-500/40
            hover:bg-pink-500/10 transition"
          >
            Visit Instagram
          </Link>

          <p className="text-xs text-gray-500 mt-6">
            DMs open for basic queries
          </p>
        </div>

        {/* ================= EMAIL ================= */}
        <div className="relative rounded-3xl border border-blue-500/30 bg-black/60 backdrop-blur-xl p-10
        hover:border-blue-500
        hover:shadow-[0_0_70px_rgba(59,130,246,0.45)]
        transition-all duration-300">
          
          <h3 className="text-2xl font-semibold mb-3">Email</h3>

          <p className="text-gray-400 text-sm leading-relaxed mb-6">
            For formal communication, collaborations,
            partnerships, or detailed questions.
          </p>

          <p className="text-blue-400 font-medium text-lg">
            rootedtechiehub@gmail.com
          </p>

          <p className="text-xs text-gray-500 mt-4">
            Please include clear subject & context
          </p>
        </div>
      </section>

      {/* ================= ETHICAL NOTE ================= */}
      <section className="max-w-5xl mx-auto">
        <div className="rounded-3xl border border-gray-800 bg-black/70 backdrop-blur-xl p-12
        hover:border-gray-600 transition">
          
          <h4 className="text-xl font-semibold mb-4">
            Ethical Commitment
          </h4>

          <p className="text-gray-400 leading-relaxed mb-4">
            RootedTechieHub focuses strictly on ethical and defensive
            cybersecurity education. We do not promote illegal hacking,
            misuse of tools, or unethical practices.
          </p>

          <p className="text-gray-500 text-sm">
            Please reach out only for genuine learning,
            guidance, or collaboration.
          </p>
        </div>
      </section>
    </main>
  );
}
