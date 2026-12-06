import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { BLUEBIRD_TAXON_ID, getTaxonPhoto } from '../api.js'
import { readableOn } from '../colors.js'
import { usePageTitle } from '../usePageTitle.js'
import Footer from '../components/Footer.jsx'

export default function Create() {
  usePageTitle('Create Profile · Local Nature')
  const navigate = useNavigate()

  const [user, setUser] = useState('')
  const [primary, setPrimary] = useState('#f6f7f4')
  const [secondary, setSecondary] = useState('#2f7d4f')
  const [useFont, setUseFont] = useState(false)
  const [font, setFont] = useState('#1d2a1f')
  const [photo, setPhoto] = useState(null)

  // Sample photo for the preview; the preview works fine without it
  useEffect(() => {
    const controller = new AbortController()
    getTaxonPhoto(BLUEBIRD_TAXON_ID, controller.signal)
      .then(setPhoto)
      .catch(() => {})
    return () => controller.abort()
  }, [])

  const text = useFont ? font : readableOn(primary)

  // Send the person to their profile page, with everything encoded in the URL
  function submit(e) {
    e.preventDefault()
    const params = new URLSearchParams({
      user: user.trim(),
      primary: primary.slice(1),
      secondary: secondary.slice(1)
    })
    if (useFont) params.set('font', font.slice(1))
    navigate(`/profile?${params}`)
  }

  return (
    <div className='create-page'>
      <Link to='/'>&larr; Back to Local Nature</Link>
      <h1>Create profile</h1>
      <p className='lead'>
        Pick an iNaturalist username and a color theme, then open your profile
        page.
      </p>

      <form onSubmit={submit}>
        <div className='field'>
          <label htmlFor='user'>iNaturalist username</label>
          <input
            id='user'
            type='text'
            required
            maxLength={40}
            pattern='[A-Za-z0-9_\-]{1,40}'
            title='Letters, numbers, underscores, and hyphens only'
            autoComplete='off'
            spellCheck={false}
            placeholder='e.g. your_username'
            value={user}
            onChange={(e) => setUser(e.target.value)}
          />
        </div>

        <div className='row'>
          <label htmlFor='primary'>
            Background color <span className='hint'>(primary)</span>
          </label>
          <input
            id='primary'
            type='color'
            value={primary}
            onChange={(e) => setPrimary(e.target.value)}
          />
        </div>

        <div className='row'>
          <label htmlFor='secondary'>
            Accent color <span className='hint'>(secondary)</span>
          </label>
          <input
            id='secondary'
            type='color'
            value={secondary}
            onChange={(e) => setSecondary(e.target.value)}
          />
        </div>

        <div className='row'>
          <label>
            <input
              type='checkbox'
              checked={useFont}
              onChange={(e) => setUseFont(e.target.checked)}
            />{' '}
            Choose a text color{' '}
            <span className='hint'>
              (otherwise black or white is picked automatically)
            </span>
          </label>
          <input
            type='color'
            value={font}
            disabled={!useFont}
            aria-label='Text color'
            onChange={(e) => setFont(e.target.value)}
          />
        </div>

        <p className='preview-label'>Preview</p>
        <div className='preview' style={{ background: primary, color: text }}>
          <div
            className='preview-banner'
            style={{ borderBottomColor: secondary }}
          >
            <strong>{user.trim() || 'username'}'s observations</strong>
          </div>
          <div className='preview-body'>
            <div className='preview-card' style={{ borderColor: secondary }}>
              {photo && <img src={photo.url} alt='Eastern Bluebird' />}
              <div className='sample-info'>
                <div>
                  <strong>Eastern Bluebird</strong>
                </div>
                <div className='muted'>
                  <em>Sialia sialis</em>
                </div>
                {photo?.attribution && (
                  <div className='muted'>{photo.attribution}</div>
                )}
              </div>
            </div>
          </div>
        </div>

        <button type='submit' className='primary'>
          Create profile
        </button>
      </form>
      <Footer showNavLinks={false} />
    </div>
  )
}
