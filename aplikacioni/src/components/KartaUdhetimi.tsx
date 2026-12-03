import type { Udhetim } from "../lib/udhetimet";
import { Preferuari } from "./Preferuari";

export function KartaUdhetimi({ udhetim }: { udhetim: Udhetim }) {
  return (
    <article className="trip-card">
      <h2>{udhetim.nisja} – {udhetim.destinacioni}</h2>
      <p>Ora: {udhetim.ora} · Vende të lira: {udhetim.vende}</p>
      <a className="action" href={`/udhetimi/${udhetim.id}`}>
        Shiko detajet
      </a>
      <Preferuari tripId={udhetim.id} />
    </article>
  );
}
