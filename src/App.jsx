import { useMemo, useState } from 'react'
import Footer from './components/Footer.jsx'
import ProductCard from './components/ProductCard.jsx'

const PRODUCTS = [
  { id:1, name:'كنبة قماش ثلاثية', cat:'غرفة المعيشة', price:18499, old:22999, badge:'الأكثر مبيعًا', img:'images/sofa.jpg', desc:'قماش مقاوم للبقع وهيكل خشب زان، راحة تدوم سنين.' },
  { id:2, name:'كرسي استرخاء مبطّن', cat:'غرفة المعيشة', price:6299, img:'images/chair.jpg', desc:'تصميم عصري بمسند مريح يناسب ركن القراءة.' },
  { id:3, name:'أباجورة أرضية دافئة', cat:'إضاءة', price:2199, old:2899, badge:'خصم', img:'images/lamp.jpg', desc:'إضاءة دافئة قابلة للتعتيم تكمّل أجواء الصالون.' },
  { id:4, name:'طقم إضاءة معلّقة', cat:'إضاءة', price:3499, img:'images/lights.jpg', desc:'وحدات معلّقة بتشطيب معدني أنيق فوق السفرة.' },
  { id:5, name:'سرير مبطّن مع تخزين', cat:'غرف النوم', price:24999, img:'images/bedroom.jpg', desc:'ظهر مبطّن ودرج تخزين واسع أسفل المرتبة.' },
  { id:6, name:'مكتب عمل خشبي', cat:'مكتب منزلي', price:8799, old:10499, img:'images/desk.jpg', desc:'سطح واسع وأدراج منظمة لشغل ودراسة من البيت.' },
  { id:7, name:'طقم فازات سيراميك', cat:'ديكور', price:899, img:'images/vases.jpg', desc:'ثلاث فازات بأحجام متدرجة بلمسة حرفية.' },
  { id:8, name:'ركن معيشة متكامل', cat:'غرفة المعيشة', price:32999, badge:'جديد', img:'images/living.jpg', desc:'تشكيلة متناسقة من الكنب والطاولات والإضاءة.' },
  { id:9, name:'تجهيزات مطبخ عصرية', cat:'المطبخ', price:4599, img:'images/kitchen.jpg', desc:'أدوات وتنظيمات عملية لمطبخ مرتب كل يوم.' },
  { id:10, name:'طاولة سفرة عائلية', cat:'السفرة', price:13999, old:16499, img:'images/dining.jpg', desc:'تتسع لستة أفراد بخشب طبيعي متين.' },
  { id:11, name:'تجديد حمّام سبا', cat:'الحمّام', price:11499, img:'images/bath.jpg', desc:'وحدات وخامات مقاومة للرطوبة بإحساس فندقي.' },
]
const CATS = ['الكل', ...new Set(PRODUCTS.map(p => p.cat))]

export default function App() {
  const [cat, setCat] = useState('الكل')
  const [query, setQuery] = useState('')
  const [cart, setCart] = useState([])
  const [open, setOpen] = useState(false)
  const [toast, setToast] = useState('')
  const list = useMemo(() => PRODUCTS.filter(p =>
    (cat === 'الكل' || p.cat === cat) && p.name.includes(query.trim())), [cat, query])
  const total = cart.reduce((s, i) => s + i.price * i.qty, 0)
  const count = cart.reduce((s, i) => s + i.qty, 0)
  const add = p => {
    setCart(c => { const f = c.find(i => i.id === p.id)
      return f ? c.map(i => i.id === p.id ? { ...i, qty: i.qty + 1 } : i) : [...c, { ...p, qty: 1 }] })
    setToast(`تمت إضافة «${p.name}» إلى السلة`); setTimeout(() => setToast(''), 2200)
  }
  const setQty = (id, d) => setCart(c => c.map(i => i.id === id ? { ...i, qty: i.qty + d } : i).filter(i => i.qty > 0))

  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-40 bg-[#faf7f2]/90 backdrop-blur border-b border-stone-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between gap-3">
          <a href="#" className="text-2xl sm:text-3xl font-black">بيتنا<span className="text-amber-600">.</span>
            <span className="hidden sm:inline text-xs font-bold tracking-widest text-stone-400 mr-2">BAYTNA</span></a>
          <nav className="hidden md:flex gap-6 font-bold text-stone-600">
            <a href="#shop" className="hover:text-amber-700">تسوّق</a>
            <a href="#cats" className="hover:text-amber-700">الأقسام</a>
            <a href="#why" className="hover:text-amber-700">ليه بيتنا؟</a>
          </nav>
          <button onClick={() => setOpen(true)} className="relative bg-stone-900 text-white font-bold px-4 py-2 rounded-full hover:bg-amber-700 transition">
            السلة
            {count > 0 && <span className="absolute -top-2 -left-2 bg-amber-600 text-white text-xs w-6 h-6 grid place-items-center rounded-full">{count}</span>}
          </button>
        </div>
      </header>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-10 sm:pt-16 pb-14 grid lg:grid-cols-2 gap-10 items-center">
        <div className="reveal">
          <p className="inline-block bg-amber-100 text-amber-800 font-bold px-4 py-1 rounded-full text-sm">تشكيلة الموسم الجديد وصلت</p>
          <h1 className="text-4xl sm:text-6xl font-black leading-[1.15] mt-5">بيتك يستاهل<br/>يبقى <span className="text-amber-700">أجمل مكان</span><br/>في يومك</h1>
          <p className="text-stone-500 text-lg mt-5 leading-relaxed max-w-lg">أثاث وديكور وإضاءة مختارة بعناية، بخامات تعيش وأسعار واضحة وتوصيل لحد باب البيت.</p>
          <div className="flex flex-wrap gap-3 mt-8">
            <a href="#shop" className="bg-amber-700 text-white font-extrabold px-7 py-3.5 rounded-full hover:bg-stone-900 transition">ابدأ التسوّق</a>
            <a href="#cats" className="border-2 border-stone-900 font-extrabold px-7 py-3.5 rounded-full hover:bg-stone-900 hover:text-white transition">تصفّح الأقسام</a>
          </div>
          <div className="flex gap-8 mt-10 text-center">
            {[['+١٢٠٠','منتج'],['٤.٩','تقييم العملاء'],['٤٨ ساعة','توصيل سريع']].map(([n,l]) =>
              <div key={l}><p className="text-2xl font-black">{n}</p><p className="text-sm text-stone-500 font-semibold">{l}</p></div>)}
          </div>
        </div>
        <div className="relative reveal">
          <img src="images/hero.jpg" alt="غرفة معيشة عصرية" className="rounded-[2rem] w-full aspect-[4/3] object-cover shadow-2xl" />
          <div className="floaty absolute bottom-5 right-5 bg-white/95 rounded-2xl px-5 py-3 shadow-lg">
            <p className="font-black">خصم حتى ٢٥٪</p><p className="text-sm text-stone-500 font-semibold">على تشكيلة المعيشة</p>
          </div>
        </div>
      </section>

      <section id="cats" className="max-w-7xl mx-auto px-4 sm:px-6 pb-6">
        <h2 className="text-3xl font-black mb-6">تسوّق حسب القسم</h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[['غرفة المعيشة','images/living.jpg'],['غرف النوم','images/bedroom.jpg'],['المطبخ','images/kitchen.jpg'],['إضاءة','images/lights.jpg']].map(([name,img]) =>
            <button key={name} onClick={() => { setCat(name); document.getElementById('shop').scrollIntoView({behavior:'smooth'}) }}
              className="group relative rounded-3xl overflow-hidden aspect-[4/3] text-right">
              <img src={img} alt={name} className="card-img absolute inset-0 w-full h-full object-cover" loading="lazy" />
              <span className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
              <span className="absolute bottom-4 right-4 text-white font-black text-lg sm:text-xl">{name}</span>
            </button>)}
        </div>
      </section>

      <section id="shop" className="max-w-7xl mx-auto px-4 sm:px-6 py-14">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
          <h2 className="text-3xl font-black">منتجات مختارة ليك</h2>
          <input value={query} onChange={e => setQuery(e.target.value)} placeholder="ابحث عن منتج…"
            className="w-full sm:w-72 bg-white border border-stone-200 rounded-full px-5 py-3 font-semibold outline-none focus:border-amber-600" />
        </div>
        <div className="flex gap-2 overflow-x-auto pb-4 -mx-4 px-4 sm:mx-0 sm:px-0">
          {CATS.map(c => <button key={c} onClick={() => setCat(c)}
            className={`shrink-0 font-bold px-5 py-2 rounded-full transition ${cat===c?'bg-stone-900 text-white':'bg-white text-stone-600 hover:bg-amber-100'}`}>{c}</button>)}
        </div>
        {list.length
          ? <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 mt-2">{list.map(p => <ProductCard key={p.id} p={p} onAdd={add} />)}</div>
          : <p className="text-center text-stone-500 font-bold py-16">لا توجد منتجات مطابقة لبحثك.</p>}
      </section>

      <section id="why" className="bg-stone-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 grid sm:grid-cols-3 gap-8">
          {[['توصيل وتركيب','بنوصّل ونركّب في نفس الزيارة داخل القاهرة والجيزة.'],
            ['ضمان حقيقي','ضمان حتى ٥ سنين على الهياكل والخامات الأساسية.'],
            ['استرجاع سهل','١٤ يوم استرجاع بدون أسئلة لو المنتج بحالته.']].map(([t,d]) =>
            <div key={t} className="reveal"><h3 className="text-xl font-black text-amber-400">{t}</h3>
            <p className="text-white/70 mt-2 leading-relaxed font-semibold">{d}</p></div>)}
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16 text-center">
        <h2 className="text-3xl sm:text-4xl font-black">اشترك وخد خصم ١٠٪ على أول طلب</h2>
        <form onSubmit={e => { e.preventDefault(); setToast('تم الاشتراك! كود الخصم: BAYTNA10') }}
          className="flex flex-col sm:flex-row gap-3 max-w-xl mx-auto mt-7">
          <input required type="email" placeholder="بريدك الإلكتروني" className="flex-1 bg-white border border-stone-200 rounded-full px-5 py-3.5 font-semibold outline-none focus:border-amber-600" />
          <button className="bg-amber-700 text-white font-extrabold px-8 py-3.5 rounded-full hover:bg-stone-900 transition">اشترك</button>
        </form>
      </section>
      <Footer />

      {open && (
        <div className="fixed inset-0 z-50">
          <div className="absolute inset-0 bg-black/50" onClick={() => setOpen(false)} />
          <aside className="absolute top-0 left-0 h-full w-full max-w-sm bg-white shadow-2xl p-6 flex flex-col reveal">
            <div className="flex items-center justify-between">
              <h3 className="text-2xl font-black">سلة التسوّق</h3>
              <button onClick={() => setOpen(false)} className="text-2xl font-black px-2" aria-label="إغلاق">×</button>
            </div>
            <div className="flex-1 overflow-y-auto mt-6 space-y-4">
              {cart.length === 0 && <p className="text-stone-500 font-bold text-center py-10">سلتك فاضية لسه.</p>}
              {cart.map(i => (
                <div key={i.id} className="flex gap-3 items-center bg-stone-50 rounded-2xl p-3">
                  <img src={i.img} alt={i.name} className="w-16 h-16 rounded-xl object-cover" />
                  <div className="flex-1 min-w-0">
                    <p className="font-extrabold truncate">{i.name}</p>
                    <p className="text-amber-700 font-black">{(i.price*i.qty).toLocaleString('ar-EG')} ج.م</p>
                  </div>
                  <div className="flex items-center gap-2 font-black">
                    <button onClick={() => setQty(i.id,1)} className="w-7 h-7 rounded-full bg-white shadow">+</button>
                    <span>{i.qty}</span>
                    <button onClick={() => setQty(i.id,-1)} className="w-7 h-7 rounded-full bg-white shadow">−</button>
                  </div>
                </div>))}
            </div>
            {cart.length > 0 && <>
              <div className="flex justify-between font-black text-lg border-t pt-4 mt-4">
                <span>الإجمالي</span><span>{total.toLocaleString('ar-EG')} ج.م</span></div>
              <button onClick={() => setToast('دي نسخة تجريبية — مفيش دفع حقيقي هنا')}
                className="w-full bg-amber-700 text-white font-extrabold py-4 rounded-full mt-4 hover:bg-stone-900 transition">إتمام الطلب</button>
            </>}
          </aside>
        </div>)}
      {toast && <div className="fixed bottom-6 right-1/2 translate-x-1/2 z-[60] bg-stone-900 text-white font-bold px-6 py-3 rounded-full shadow-2xl reveal max-w-[92vw] text-center">{toast}</div>}
    </div>
  )
}
