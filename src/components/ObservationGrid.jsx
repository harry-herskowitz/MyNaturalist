function Card({ o }) {
  return (
    <article className="card">
      <a
        href={`https://www.inaturalist.org/observations/${o.id}`}
        target="_blank"
        rel="noopener noreferrer"
      >
        <img src={o.photoUrl} alt={o.commonName} loading="lazy" />
      </a>
      <div className="info">
        <div className="common">{o.commonName}</div>
        <div className="species">{o.speciesName}</div>
        <div className="meta">Observed: {o.observedOn}</div>
        <div className="meta">{o.attribution}</div>
      </div>
    </article>
  );
}

export default function ObservationGrid({ items }) {
  return (
    <main>
      {items.map((o) => (
        <Card key={o.id} o={o} />
      ))}
    </main>
  );
}
