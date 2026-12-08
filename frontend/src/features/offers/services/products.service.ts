import { api } from "../../../conf/Api.ts";
import type { Offer } from "../types.ts";

export async function getOffers(): Promise<Offer[]> {
  const { data } = await api.get<Offer[]>("/offers");

  console.log(data);

  return data;
}
