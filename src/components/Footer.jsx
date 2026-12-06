import { Link } from 'react-router-dom'

export default function Footer({ showNavLinks = false }) {
  return (
    <footer>
      {showNavLinks && (
        <p>
          <Link to='/'>Search by location</Link>
          &nbsp;-&nbsp;
          <Link to='/create'>Make your own profile</Link>
        </p>
      )}
      <p>
        <a
          href='https://www.inaturalist.org/donate?redirect=true&segment=gmHome&utm_source=inaturalist_homepage&utm_campaign=homepage_redesign_2026&utm_medium=webmobile&utm_content=header_donate_cta'
          target='_blank'
          rel='noopener noreferrer'
        >
          Please consider donating to iNaturalist!
        </a>
      </p>
    </footer>
  )
}
