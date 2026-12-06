import { useEffect, useRef, useState } from 'react'

// Copies the URL returned by getUrl() to the clipboard and briefly confirms it.
// (The clipboard API needs https or localhost, which GitHub Pages and `npm run dev` both are.)
export default function CopyLinkButton({
  getUrl,
  label = 'Copy link',
  disabled = false
}) {
  const [state, setState] = useState('idle') // idle | copied | failed
  const timer = useRef(null)

  useEffect(() => () => clearTimeout(timer.current), [])

  async function copy() {
    try {
      await navigator.clipboard.writeText(getUrl())
      setState('copied')
    } catch {
      setState('failed')
    }
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setState('idle'), 2000)
  }

  return (
    <button
      type='button'
      className='button'
      onClick={copy}
      disabled={disabled}
      aria-live='polite'
    >
      {state === 'copied'
        ? 'Copied!'
        : state === 'failed'
          ? "Couldn't copy"
          : label}
    </button>
  )
}
