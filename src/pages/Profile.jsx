import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import Banner from '../components/Banner.jsx'
import CopyLinkButton from '../components/CopyLinkButton.jsx'
import FilterSelects from '../components/FilterSelects.jsx'
import ObservationGrid from '../components/ObservationGrid.jsx'
import Footer from '../components/Footer.jsx'
import { isValidUsername } from '../api.js'
import { useObservations } from '../useObservations.js'
import { usePageTitle } from '../usePageTitle.js'
import { useTheme } from '../theme.js'

// /#/profile?user=NAME&primary=1b2a41&secondary=f2b705&font=ffffff
export default function Profile() {
  const [searchParams] = useSearchParams()
  useTheme(searchParams)

  const user = (searchParams.get('user') ?? '').trim()
  const valid = user !== '' && isValidUsername(user)
  usePageTitle(user ? `${user} · MyNaturalist Profile` : 'MyNaturalist Profile')

  // A person's newest uploads usually aren't confirmed yet, so default to any grade
  const [filters, setFilters] = useState({
    category: '',
    origin: '',
    quality: 'any'
  })

  const { status, data, error } = useObservations(
    valid ? { kind: 'user', username: user, ...filters } : null
  )

  let message
  let isError = false
  if (!user) {
    message = 'Add ?user=USERNAME to the page URL.'
  } else if (!valid) {
    message = "That doesn't look like a valid iNaturalist username."
    isError = true
  } else if (status === 'error') {
    message = `Could not load observations: ${error}`
    isError = true
  } else if (status === 'loading') {
    message = 'Loading…'
  } else if (data.length === 0) {
    message =
      'No observations found. Check the username, or try different filters.'
  } else {
    message = `${data.length} most recent iNaturalist observations`
  }

  return (
    <>
      <Banner
        title={user ? `${user}'s observations` : 'Nature Profile'}
        status={message}
        isError={isError}
      >
        {valid && (
          <CopyLinkButton
            getUrl={() => window.location.href}
            label='Copy profile link'
          />
        )}
      </Banner>

      <div className='controls'>
        <FilterSelects
          filters={filters}
          onChange={(patch) => setFilters((f) => ({ ...f, ...patch }))}
        />
      </div>

      <ObservationGrid items={data} />
      <Footer showNavLinks={true} />
    </>
  )
}
