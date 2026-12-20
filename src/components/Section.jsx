export default function Section({ id, title, children }) {
  return (
    <section id={id} className="mx-auto max-w-5xl scroll-mt-16 px-5 py-14">
      <h2 className="mb-8 text-2xl font-semibold text-white">
        <span className="font-mono text-rose">#</span> {title}
      </h2>
      {children}
    </section>
  );
}