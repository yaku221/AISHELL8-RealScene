export default function SectionHeader({ id, index, title, description, align = 'left' }) {
  return (
    <header className={`section-header section-header--${align}`}>
      {index && <p className="section-index">{index}</p>}
      <h2 id={id}>{title}</h2>
      {description && <p>{description}</p>}
    </header>
  )
}
