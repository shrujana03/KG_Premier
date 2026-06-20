import { deals } from '../../data/deals';

export default function DealsGrid() {
  return (
    <section className="py-12 bg-white">
      <div className="container-custom">
        <div
          className="flex gap-5 overflow-x-auto scroll-smooth snap-x snap-mandatory pb-4 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {deals.map((deal) => (
            <div
              key={deal.id}
              className="snap-start shrink-0 w-[260px] rounded-2xl p-5"
              style={{ backgroundColor: '#fff', border: '1px solid #d0d0d2' }}
            >
              {deal.savings && (
                <span
                  className="inline-block mb-3 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide"
                  style={{ color: '#fc5400', backgroundColor: 'rgba(244,119,51,.15)' }}
                >
                  Save {deal.savings}
                </span>
              )}
              <h3 className="text-base font-bold mb-2" style={{ color: '#171725' }}>
                {deal.title}
              </h3>
              <div className="flex items-baseline gap-2 mb-3">
                <span className="text-3xl font-black" style={{ color: '#171725' }}>
                  {deal.price}
                </span>
                {deal.originalPrice && (
                  <span className="text-sm line-through" style={{ color: '#c4c4ca' }}>
                    {deal.originalPrice}
                  </span>
                )}
              </div>
              <p className="text-xs leading-relaxed" style={{ color: '#525261' }}>
                {deal.terms}
              </p>
            </div>
          ))}
        </div>

        <p className="mt-6 text-xs text-center" style={{ color: '#c4c4ca' }}>
          Offers valid at participating KG Premier locations while supplies last. Pricing, terms, and
          availability are subject to change.
        </p>
      </div>
    </section>
  );
}
