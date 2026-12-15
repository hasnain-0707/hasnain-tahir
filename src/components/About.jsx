const technologies = ['React.js', 'Node.js', 'JavaScript'];

export default function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="scroll-mt-24 bg-[#ece7da] px-6 py-20 transition-colors duration-500 dark:bg-[#19212d] sm:px-10 sm:py-28"
    >
      <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-[0.8fr_1.2fr] md:gap-20">
        <div>
          <p className="mb-4 text-sm font-semibold tracking-[0.14em] text-[#315f43] dark:text-[#a4c5a5]">
            A NOTE ABOUT THE DEVELOPER
          </p>
          <h2
            id="about-title"
            className="font-serif text-5xl font-bold tracking-tight sm:text-6xl"
          >
            <span id="about-word" className="inline-block">
              About
            </span>{' '}
            <span id="me-word" className="inline-block">
              me
            </span>
          </h2>
        </div>
        <div className="max-w-2xl">
          <p className="text-xl leading-relaxed text-[#111a2d]/80 dark:text-[#f4f0e6]/80 sm:text-2xl">
            Your introduction goes here. Share the work you like to build, the
            problems that interest you, and a little about your approach.
          </p>
          <ul
            aria-label="Core technologies"
            className="mt-8 flex flex-wrap gap-x-6 gap-y-3 border-t border-[#111a2d]/15 pt-5 text-sm font-medium dark:border-[#f4f0e6]/15"
          >
            {technologies.map((technology) => (
              <li key={technology}>{technology}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
