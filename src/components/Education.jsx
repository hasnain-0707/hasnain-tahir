export default function Education() {
  return (
    <section
      id="education"
      aria-labelledby="education-title"
      className="scroll-mt-24 bg-[#ece7da] px-6 py-20 transition-colors duration-500 dark:bg-[#19212d] sm:px-10 sm:py-28"
    >
      <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-[0.8fr_1.2fr] md:gap-20">
        <div>
          <p className="mb-4 text-sm font-semibold tracking-[0.14em] text-[#315f43] dark:text-[#a4c5a5]">
            BACKGROUND
          </p>
          <h2
            id="education-title"
            className="font-serif text-5xl font-bold tracking-tight sm:text-6xl"
          >
            Education
          </h2>
        </div>
        <p className="max-w-2xl self-end text-lg leading-relaxed text-[#111a2d]/80 dark:text-[#f4f0e6]/80 sm:text-xl">
          Education details haven&apos;t been added yet. Add your qualification
          and institution here.
        </p>
      </div>
    </section>
  );
}
