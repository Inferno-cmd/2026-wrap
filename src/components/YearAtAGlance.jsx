const stats = [
  ['First Class Honours', 'Economics, Maasai Mara University'],
  ['14th of 17', 'children in my family'],
  ['April', 'when I opened my own food business'],
  ['3 → 6', 'products on my menu after I adapted'],
];

export default function YearAtAGlance() {
  return (
    <section className="glance" aria-labelledby="t-glance">
      <div className="wrap">
        <h2 className="kicker rv" id="t-glance">My year at a glance</h2>
        <ul className="stats">
          {stats.map(([value, description], index) => (
            <li className="rv" style={{ '--d': `${index * 0.08}s` }} key={value}>
              <b>{value}</b>
              <span>{description}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
