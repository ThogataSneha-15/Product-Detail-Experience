export default function FeatureCard({ title, desc, Icon }) {
  return (
    <div className="bg-white border border-neutral-100 rounded-3xl p-5 shadow-xs flex items-start gap-4 hover:shadow-md hover:border-neutral-200/60 transition-all duration-300">
      
      {/* Icon frame */}
      {Icon && (
        <div className="p-3 bg-indigo-50 text-indigo-600 rounded-2xl flex-shrink-0 flex items-center justify-center border border-indigo-100/30">
          <Icon className="w-5 h-5" />
        </div>
      )}

      {/* Content */}
      <div className="space-y-1 min-w-0">
        <h4 className="font-semibold text-sm text-neutral-800 truncate">{title}</h4>
        <p className="text-xs text-neutral-500 leading-relaxed">{desc}</p>
      </div>

    </div>
  );
}
