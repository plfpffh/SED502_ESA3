import { Link } from 'react-router'
import { useSeitentitel } from '../hooks/useSeitentitel'

export default function Impressum(): React.JSX.Element {
  useSeitentitel('Impressum')

  return (
    <>
      <h1>Impressum</h1>
      <p>Work in Progress</p>

      <section>
        <h2>Medieninhaber</h2>
        <ul>
        </ul>
      </section>

      <section>
        <h2>Über das Projekt</h2>
        <p>
          „Seen im Klimawandel“ zeigt Wassertemperaturen und Klimadaten von Seen in Salzburg und
          Oberösterreich.
        </p>
      </section>

      <section>
        <h2>Kontakt</h2>
      </section>

      <p><Link to="/datenschutz">Zur Datenschutzerklärung</Link></p>
    </>
  )
}
