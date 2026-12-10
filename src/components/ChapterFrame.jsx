export default function ChapterFrame({
  sectionClass,
  id,
  labelId,
  chapter,
  title,
  children,
}) {
  return (
    <section className={`ch ${sectionClass}`} id={id} aria-labelledby={labelId}>
      <div className="wrap split">
        <div className="head rv">
          <p className="kicker">{chapter}</p>
          <h2 className="h2" id={labelId}>{title}</h2>
        </div>
        {children}
      </div>
    </section>
  );
}
