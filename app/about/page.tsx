export default function AboutPage() {
  return (
    <main className="bg-black text-white px-6">

      {/* PAGE HEADER */}
      <section className="py-14 text-center max-w-4xl mx-auto">
        
        <h1 className="text-4xl md:text-5xl font-bold">
          <p className="mt-4 text-sm uppercase tracking-widest text-gray-400">
  RootedTechieHub
</p>

          We Simplify CyberSecurity —{" "}
          <span className="text-green-500">
            From Fundamentals To Real-World Practice.
          </span>
        </h1>
      </section>

      {/* ABOUT BODY */}
      <section className="py-12 border-t border-gray-800 max-w-4xl mx-auto space-y-6 text-gray-300 leading-relaxed">

        <p>
          We are a cybersecurity-focused learning platform dedicated to making
          cybersecurity <span className="text-white font-semibold">clear,
          practical, and accessible</span> for students and beginners. Our approach
          goes beyond individual tools to focus on
          <span className="text-white font-semibold">
            {" "}fundamental concepts, real-world practices, and responsible security thinking
          </span>.
        </p>

        <p>
          Our objective is to help learners understand how cybersecurity works as
          a complete discipline, including the role of
          <span className="text-white font-semibold">
            {" "}tools, concepts, processes, and human factors
          </span>.
          Rather than teaching isolated commands or shortcuts, we emphasize
          <span className="text-white font-semibold">
            {" "}context, reasoning, and correct decision-making
          </span>.
        </p>

        <p>
          Our teaching methodology is structured around real cybersecurity workflows.
          Each topic—whether conceptual or tool-based—is introduced with a clear
          purpose and practical relevance. Learners are guided to understand:
        </p>

        <ul className="list-disc list-inside space-y-2 text-gray-400">
          <li>Why a particular concept or tool is used in real-world cybersecurity</li>
          <li>When its use is appropriate or inappropriate</li>
          <li>How outcomes and results should be correctly interpreted and acted upon</li>
        </ul>

        <p>
          Instead of treating tools as standalone solutions, we focus on
          <span className="text-white font-semibold">
            {" "}building a strong cybersecurity foundation first
          </span>,
          followed by the responsible and informed application of techniques and tools.
          This ensures that learners develop skills that remain relevant even as
          technologies, threats, and tools continue to evolve.
        </p>

        <p>
          This course is designed for learners who are looking for:
        </p>

        <ul className="list-disc list-inside space-y-2 text-gray-400">
          <li>A comprehensive understanding of cybersecurity fundamentals</li>
          <li>Practical exposure to tools within the proper context</li>
          <li>Clear explanations without unnecessary complexity</li>
          <li>Insight into real-world security workflows and practices</li>
          <li>Ethical, legal, and responsible approaches to cybersecurity</li>
          <li>Strong foundations that can scale to advanced cybersecurity roles</li>
        </ul>

        <p>
          All practical components are conducted in
          <span className="text-white font-semibold">
            {" "}controlled lab environments
          </span>{" "}
          and are intended strictly for educational and defensive purposes.
          We place strong emphasis on
          <span className="text-white font-semibold">
            {" "}legal boundaries, ethical responsibility, and professional conduct
          </span>,
          ensuring learners understand both the capabilities and the limitations
          of cybersecurity techniques.
        </p>

        <p>
          Our goal is not to produce tool operators, but to develop
          <span className="text-white font-semibold">
            {" "}confident, responsible, and technically sound
          </span>{" "}
          cybersecurity practitioners with a clear understanding of how security
          works in real-world scenarios.
        </p>

      </section>

    </main>
  );
}
