export default function ProductCard({ p, onAdd }) {
  return (
    <article className="group bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow reveal">
      <div className="relative overflow-hidden aspect-[4/3]">
        <img src={p.img} alt={p.name} className="card-img w-full h-full object-cover" loading="lazy" />
        {p.badge && <span className="absolute top-3 right-3 bg-amber-600 text-white text-xs font-bold px-3 py-1 rounded-full">{p.badge}</span>}
      </div>
      <div className="p-5">
        <p className="text-xs font-bold text-amber-700">{p.cat}</p>
        <h3 className="font-extrabold text-lg mt-1">{p.name}</h3>
        <p className="text-sm text-stone-500 mt-1 leading-relaxed">{p.desc}</p>
        <div className="flex items-center justify-between mt-4">
          <p className="font-black text-xl">{p.price.toLocaleString('ar-EG')} ج.م
            {p.old && <span className="text-sm text-stone-400 line-through font-semibold mr-2">{p.old.toLocaleString('ar-EG')}</span>}
          </p>
          <button onClick={() => onAdd(p)} className="bg-stone-900 text-white font-bold px-4 py-2 rounded-full hover:bg-amber-700 active:scale-95 transition">أضف للسلة</button>
        </div>
      </div>
    </article>
  )
}
