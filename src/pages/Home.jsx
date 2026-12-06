import { useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import Banner from '../components/Banner.jsx'
import FilterSelects from '../components/FilterSelects.jsx'
import ObservationGrid from '../components/ObservationGrid.jsx'
import Footer from '../components/Footer.jsx'
import { DEFAULT_LOCATION } from '../api.js'
import { RADII, describeFilters } from '../constants.js'
import { useObservations } from '../useObservations.js'
import { usePageTitle } from '../usePageTitle.js'
import { useTheme } from '../theme.js'

export default function Home() {
  const [searchParams] = useSearchParams()
  useTheme(searchParams)
  usePageTitle('MyNaturalist')

  // coords stays null until the visitor shares a location; the default is Richmond, VA
  const [coords, setCoords] = useState(null)
  const [locating, setLocating] = useState(false)
  const [geoError, setGeoError] = useState(null)
  const [radius, setRadius] = useState(10)
  const [filters, setFilters] = useState({
    category: '',
    origin: '',
    quality: 'research'
  })

  const { status, data, error } = useObservations({
    kind: 'nearby',
    ...(coords ?? DEFAULT_LOCATION),
    radius,
    ...filters
  })

  function locate() {
    if (!navigator.geolocation) {
      setGeoError("Geolocation isn't supported by this browser.")
      return
    }
    setGeoError(null)
    setLocating(true)
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setCoords({ lat: pos.coords.latitude, lng: pos.coords.longitude })
        setLocating(false)
      },
      (err) => {
        setGeoError(`Couldn't get your location: ${err.message}`)
        setLocating(false)
      }
    )
  }

  let message
  let isError = false
  if (geoError) {
    message = geoError
    isError = true
  } else if (locating) {
    message = 'Finding your location…'
  } else if (status === 'error') {
    message = `Could not load observations: ${error}`
    isError = true
  } else if (status === 'loading') {
    message = 'Loading…'
  } else if (data.length === 0) {
    message =
      'No observations found. Try a larger radius, a different category, or a wider confirmation level.'
  } else {
    const where = coords ? 'your location' : 'the default location'
    message = `${data.length} recent iNaturalist observations${describeFilters(filters)} within ${radius} km of ${where}`
  }

  return (
    <>
      <Banner title='MyNaturalist' status={message} isError={isError} />

      <div className='controls'>
        <button className='primary' onClick={locate} disabled={locating}>
          Use my location
        </button>
        <Link className='button' to='/create'>
          Create profile
        </Link>
        <FilterSelects
          filters={filters}
          onChange={(patch) => setFilters((f) => ({ ...f, ...patch }))}
        />
        <label>
          Radius{' '}
          <select
            value={radius}
            onChange={(e) => setRadius(Number(e.target.value))}
          >
            {RADII.map((km) => (
              <option key={km} value={km}>
                {km} km
              </option>
            ))}
          </select>
        </label>
      </div>

      <ObservationGrid items={data} />
      <Footer showNavLinks={false} />
    </>
  )
}
