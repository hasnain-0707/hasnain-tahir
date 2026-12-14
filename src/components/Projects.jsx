export default function Projects() {
  return (
    <section
      id="projects"
      aria-labelledby="projects-title"
      className="scroll-mt-24 bg-[#f4f0e6] px-6 py-20 transition-colors duration-500 dark:bg-[#111722] sm:px-10 sm:py-28"
    >
      <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-[0.8fr_1.2fr] md:gap-20">
        <div>
          <p className="mb-4 text-sm font-semibold tracking-[0.14em] text-[#315f43] dark:text-[#a4c5a5]">
            SELECTED WORK
          </p>
          <h2
            id="projects-title"
            className="font-serif text-5xl font-bold tracking-tight sm:text-6xl"
          >
            Projects
          </h2>
        </div>
        <p className="max-w-2xl self-end text-lg leading-relaxed text-[#111a2d]/80 dark:text-[#f4f0e6]/80 sm:text-xl">
          Project details haven&apos;t been added yet. Add a project title, a
          short description, and a link to the work here.
        </p>
      </div>
    </section>
  );
}
