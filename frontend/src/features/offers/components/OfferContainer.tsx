import { OfferCard } from "./OfferCard";
import type { Offer } from "../types";
import { useEffect, useState } from "react";
import { getOffers } from "../services/products.service.ts";

export function OfferContainer() {
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);
  const [offers, setOffers] = useState<Offer[]>([]);

  useEffect(() => {
    let ignoreResult = false;

    getOffers()
      .then((data) => {
        if (!ignoreResult) setOffers(data);
      })
      .catch(() => {
        if (!ignoreResult) setHasError(true);
      })
      .finally(() => {
        if (!ignoreResult) setIsLoading(false);
      });

    return () => {
      ignoreResult = true;
    };
  }, []);

  if (isLoading) return <span>Cargando...</span>;

  if (hasError) return <span>Ocurrió un error.</span>;

  return (
    <ul className="flex">
      {offers.length > 0 ? (
        offers.map((offer) => (
          <li key={offer.id}>
            <OfferCard offer={offer} />
          </li>
        ))
      ) : (
        <span>No hay cupones disponibles</span>
      )}
    </ul>
  );
}
