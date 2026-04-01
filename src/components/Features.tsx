
export default function Features({ features }: { features: any[] }) {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-12">
        {features.map((feature, i) => (
          <div key={i} className="group p-8 border border-gray-100 rounded-3xl bg-gray-50/50 hover:bg-white hover:shadow-2xl transition-all duration-300">
            <h3 className="mb-4 text-2xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors">
              {feature.title}
            </h3>
            <p className="text-gray-600 leading-relaxed">
              {feature.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
      