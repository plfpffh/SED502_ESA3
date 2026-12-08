import { Link } from 'react-router'
import { useSeitentitel } from '../hooks/useSeitentitel'

export default function Impressum(): React.JSX.Element {
  useSeitentitel('Impressum')

  return (
    <>
      <h1>Impressum</h1>

      <section>
        <h2>Medieninhaber</h2>
        <ul>
          <li>Peter Luckmann</li>
          <li>Christoph Hauser</li>
        </ul>
      </section>

      <section>
        <h2>Über das Projekt</h2>
        <p>
          Diese Anwendung ist eine Einsendeaufgabe (ESA 3) im Modul SED502 Front-End Development der
          Ferdinand Porsche FernFH, WS 2026/27.
        </p>
        <p>
          „Seen im Klimawandel“ zeigt Wassertemperaturen und Klimadaten von Seen in Salzburg und
          Oberösterreich.
        </p>
        <p>Hochschule des Studienprojekts ist die Ferdinand Porsche FernFH in Wiener Neustadt.</p>
      </section>

      <section>
        <h2>Kontakt</h2>
        <p>
          Kontakt zu den Studierenden kann über die Ferdinand Porsche FernFH hergestellt werden.
          Bitte nenne bei einer Anfrage das Studienprojekt und die Namen der Medieninhaber.
        </p>
        <p><a href="https://www.fernfh.ac.at/kontakt/">Zur Kontaktseite der Ferdinand Porsche FernFH</a></p>
      </section>

      <p><Link to="/datenschutz">Zur Datenschutzerklärung</Link></p>
      <p><Link to="/lizenzen">Zu Lizenzen und Datenquellen</Link></p>
    </>
  )
}
