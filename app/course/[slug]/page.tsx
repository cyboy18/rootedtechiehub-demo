import { notFound } from "next/navigation";
import { courses } from "@/data/courses";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export default async function CourseDetailPage({ params }: PageProps) {
  const { slug } = await params;

  const course = courses.find((c) => c.slug === slug);

  if (!course) return notFound();

  return (
    <main className="bg-black text-white px-6 py-20">
      {/* HERO */}
      <section className="max-w-6xl mx-auto mb-20">
        <h1 className="text-5xl font-bold mb-6">{course.title}</h1>
        <p className="text-gray-400 text-lg max-w-3xl">
          {course.shortDescription}
        </p>
      </section>

      {/* OVERVIEW */}
      <section className="max-w-5xl mx-auto mb-24">
        <h2 className="text-3xl font-semibold mb-6">Course Overview</h2>
        <p className="text-gray-300 leading-relaxed">
          {course.overview}
        </p>
      </section>

      {/* WHO THIS COURSE IS FOR */}
      <section className="max-w-5xl mx-auto mb-24">
        <h2 className="text-3xl font-semibold mb-8">Who This Course Is For</h2>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="border border-gray-800 rounded-xl p-6">
            <p className="font-semibold mb-4">✔ Ideal for</p>
            <ul className="text-gray-300 space-y-2">
              <li>Beginners with zero cybersecurity background</li>
              <li>Students confused by hacking content online</li>
              <li>Anyone who wants ethical & legal learning</li>
              <li>People exploring cybersecurity careers</li>
            </ul>
          </div>

          <div className="border border-gray-800 rounded-xl p-6">
            <p className="font-semibold mb-4">✖ Not for</p>
            <ul className="text-gray-400 space-y-2">
              <li>Illegal hacking seekers</li>
              <li>Shortcut or tool-only learners</li>
              <li>Advanced pentesters</li>
            </ul>
          </div>
        </div>
      </section>

      {/* WHAT YOU WILL LEARN */}
      <section className="max-w-5xl mx-auto mb-24">
        <h2 className="text-3xl font-semibold mb-8">
          What You Will Learn
        </h2>

        <ul className="grid md:grid-cols-2 gap-4 text-gray-300">
          {course.contents.map((item) => (
            <li
              key={item}
              className="border border-gray-800 rounded-lg p-4"
            >
              {item}
            </li>
          ))}
        </ul>
      </section>

      {/* OUTCOMES */}
      <section className="max-w-5xl mx-auto mb-24">
        <h2 className="text-3xl font-semibold mb-8">
          After Completing This Course
        </h2>

        <div className="grid md:grid-cols-2 gap-6 text-gray-300">
          <div className="border border-gray-800 rounded-xl p-5">
            Think like a cybersecurity professional
          </div>
          <div className="border border-gray-800 rounded-xl p-5">
            Understand real-world attacks & defenses
          </div>
          <div className="border border-gray-800 rounded-xl p-5">
            Avoid scams, phishing, and misinformation
          </div>
          <div className="border border-gray-800 rounded-xl p-5">
            Build a solid base for advanced cybersecurity paths
          </div>
        </div>
      </section>

      {/* COURSE INFO */}
      <section className="max-w-5xl mx-auto mb-24">
        <div className="grid md:grid-cols-3 gap-6 border border-gray-800 rounded-xl p-8">
          <div>
            <p className="text-gray-500 text-sm">Level</p>
            <p className="text-xl font-semibold">{course.level}</p>
          </div>

          <div>
            <p className="text-gray-500 text-sm">Duration</p>
            <p className="text-xl font-semibold">{course.duration}</p>
          </div>

          <div>
            <p className="text-gray-500 text-sm">Batch Size</p>
            <p className="text-xl font-semibold">{course.batchSize}</p>
          </div>
        </div>
      </section>

      {/* ACCESS */}
      <section className="max-w-5xl mx-auto mb-24">
        <div className="border border-gray-800 rounded-2xl p-8">
          <h2 className="text-3xl font-semibold mb-4">
            How You Get Access
          </h2>
          <p className="text-gray-300 leading-relaxed">
            After confirmation, you will be added to a private Telegram batch.
            All videos, notes, discussions, and updates are shared there.
            <br /><br />
            This keeps learning focused, distraction-free, and community-driven.
          </p>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="max-w-5xl mx-auto text-center">
        <div className="border border-gray-800 rounded-2xl p-12">
          <h2 className="text-4xl font-bold mb-6">
            Start Cybersecurity the Right Way
          </h2>

          <p className="text-gray-400 max-w-2xl mx-auto mb-10">
            No hype. No illegal tricks. Just clear understanding, ethical learning,
            and a foundation you can build on for years.
          </p>

          {/* WHATSAPP CTA */}
          <a
            href={`https://wa.me/918197382108?text=${encodeURIComponent(
              `Hi, I am interested in the "${course.title}" course.`
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-10 py-4 bg-green-600 rounded-xl text-lg font-semibold hover:bg-green-700 transition"
          >
            Apply for This Batch
          </a>

          <p className="text-gray-500 text-sm mt-4">
            Limited seats • Manual verification • Private Telegram access
          </p>
        </div>
      </section>
    </main>
  );
}
