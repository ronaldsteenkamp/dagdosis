const MAIL = 'rsteenkamp@benu.nl'
const ONDERWERP = encodeURIComponent('Dagdosis: vraag, fout of idee')
const map = import.meta.env.BASE_URL

/** Wie de app maakt en waar je met vragen terechtkunt. */
export function Maker() {
  return (
    <div className="maker">
      <picture>
        <source srcSet={`${map}rs-logo-donker.svg`} media="(prefers-color-scheme: dark)" />
        <img src={`${map}rs-logo.svg`} alt="" width={69} height={32} />
      </picture>
      <div>
        <p className="maker-naam">Gemaakt door Ronald Steenkamp</p>
        <p className="klein">Vraag, fout of idee? Neem contact met mij op.</p>
        <a className="maker-mail" href={`mailto:${MAIL}?subject=${ONDERWERP}`}>
          {MAIL}
        </a>
        <p className="gedempt maker-let-op">Stuur geen patiëntgegevens mee.</p>
      </div>
    </div>
  )
}
