import type { Offer } from "../types.ts";

export function OfferCard({ offer }: { offer: Offer }) {
  return (
    <article className="p-2 bg-green-700 rounded-md text-white">
      <div>
        <p>{offer.name}</p>
      </div>
      <div>
        <span className="text-xl">{offer.discountPercentage}%</span>
      </div>
      <div className="flex justify-between text-xs">
        <span>{offer.id}</span>
        <span>Código: {offer.code}</span>
      </div>
    </article>
  );
}
