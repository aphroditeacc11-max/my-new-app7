
export default function Hero({ title, subtitle, ctaText }: { title: string, subtitle: string, ctaText?: string }) {
  return (
    <section className="py-24 text-center bg-gray-50 border-b">
      <h1 className="mb-6 text-6xl font-extrabold tracking-tight text-gray-900 leading-tight">
        {title}
      </h1>
      <p className="mb-10 text-xl text-gray-600 max-w-2xl mx-auto">
        {subtitle}
      </p>
      {ctaText && (
        <button className="px-8 py-4 font-bold text-white bg-blue-600 rounded-xl hover:bg-blue-700 transition-colors shadow-lg">
          {ctaText}
        </button>
      )}
    </section>
  );
}
      