import Link from "next/link";
import { courses } from "@/data/courses";

export default function CoursePage() {
  return (
    <main className="bg-black text-white px-6">

      {/* =====================================================
          HERO SECTION
      ====================================================== */}
      <section className="py-28 text-center max-w-5xl mx-auto">
        <h1 className="text-5xl md:text-6xl font-bold mb-6">
          Learn Cybersecurity the
          <span className="text-green-500"> Right Way</span>
        </h1>

        <p className="text-gray-400 text-lg md:text-xl max-w-4xl mx-auto leading-relaxed">
          RootedTechieHub offers structured cybersecurity courses focused on
          real-world understanding, ethical practices, and practical thinking.
          No random tutorials. No shortcuts. Just clear, responsible learning.
        </p>
      </section>

      {/* =====================================================
          PHILOSOPHY STRIP
      ====================================================== */}
      <section className="border-y border-gray-800 py-16 bg-black/40">
        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-10 text-center">

          <div>
            <h3 className="text-xl font-semibold mb-2">
              Concepts Before Tools
            </h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              Tools are powerful only when you understand why and when to use
              them. We focus on fundamentals before execution.
            </p>
          </div>

          <div>
            <h3 className="text-xl font-semibold mb-2">
              Real-World Thinking
            </h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              Learn how attacks happen, how defenses fail, and how professionals
              reason about security problems.
            </p>
          </div>

          <div>
            <h3 className="text-xl font-semibold mb-2">
              Ethical by Design
            </h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              Every course emphasizes legal boundaries, ethical responsibility,
              and professional conduct.
            </p>
          </div>

        </div>
      </section>

      {/* =====================================================
          COURSE CATEGORIES (VISUAL ORGANIZATION)
      ====================================================== */}
      <section className="py-20 max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold mb-12 text-center">
          Course Categories
        </h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            "Foundations",
            "Awareness & Scams",
            "Security Tools",
            "Career & Roadmaps",
          ].map((cat) => (
            <div
              key={cat}
              className="border border-gray-800 rounded-xl p-6 text-center bg-black/40 hover:border-green-500 transition"
            >
              <p className="font-semibold">{cat}</p>
            </div>
          ))}
        </div>
      </section>

      {/* =====================================================
          COURSE LISTING
      ====================================================== */}
      <section className="py-20 max-w-7xl mx-auto">
        <h2 className="text-4xl font-bold mb-16 text-center">
          Available Courses
        </h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10">

          {courses.map((course) => (
            <div
              key={course.slug}
              className="group border border-gray-800 rounded-2xl p-8 bg-black/50 hover:border-green-500 transition"
            >
              {/* COURSE TITLE */}
              <h3 className="text-2xl font-semibold mb-3 group-hover:text-green-500 transition">
                {course.title}
              </h3>

              {/* DESCRIPTION */}
              <p className="text-gray-400 text-sm leading-relaxed mb-6">
                {course.shortDescription}

              </p>

              {/* META INFO */}
              <div className="space-y-1 text-sm text-gray-400 mb-6">
                <p>
                  <span className="text-gray-500">Level:</span>{" "}
                  {course.level}
                </p>
                <p>
                  <span className="text-gray-500">Duration:</span>{" "}
                  {course.duration}
                </p>
                <p>
                  <span className="text-gray-500">Batch Size:</span>{" "}
                  {course.batchSize}
                </p>
              </div>

              {/* CTA */}
              <Link
                href={`/course/${course.slug}`}
                className="block text-center mt-auto py-3 rounded-xl border border-gray-700 hover:border-green-500 hover:text-green-500 transition"
              >
                View Full Course
              </Link>
            </div>
          ))}

        </div>
      </section>

      {/* =====================================================
          WHO THESE COURSES ARE FOR
      ====================================================== */}
      <section className="py-24 border-t border-gray-800 bg-black/40">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16">

          <div>
            <h3 className="text-3xl font-bold mb-6">
              These Courses Are For You If
            </h3>
            <ul className="space-y-3 text-gray-300 list-disc list-inside">
              <li>You are a student or beginner in cybersecurity</li>
              <li>You want clarity instead of confusion</li>
              <li>You prefer structured learning paths</li>
              <li>You care about ethical and legal boundaries</li>
            </ul>
          </div>

          <div>
            <h3 className="text-3xl font-bold mb-6 text-red-400">
              These Courses Are NOT For You If
            </h3>
            <ul className="space-y-3 text-gray-300 list-disc list-inside">
              <li>You want illegal hacking tricks</li>
              <li>You want shortcuts without understanding</li>
              <li>You are looking for copied commands only</li>
            </ul>
          </div>

        </div>
      </section>

      {/* =====================================================
          TELEGRAM DELIVERY EXPLANATION
      ====================================================== */}
      <section className="py-24 max-w-4xl mx-auto text-center">
        <h2 className="text-3xl font-bold mb-6">
          How Learning Happens
        </h2>

        <p className="text-gray-400 leading-relaxed">
          All courses are delivered through private Telegram batches. After
          enrollment, learners are added to a dedicated batch where videos,
          notes, updates, and discussions are shared. This approach allows
          focused learning, faster interaction, and better guidance without
          platform distractions.
        </p>
      </section>

      {/* =====================================================
          TRUST & BRAND
      ====================================================== */}
      <section className="py-16 border-t border-gray-800 text-center text-gray-400 text-sm">
        <p>
          Created and taught by{" "}
          <span className="text-white font-semibold">RootedTechieHub</span>
        </p>
        <p className="mt-1">
          Ethical • Practical • Real-World Cybersecurity Education
        </p>
      </section>

    </main>
  );
}
