// children (optional) are shown at the right edge of the banner, e.g. a button
export default function Banner({ title, status, isError = false, children }) {
  return (
    <div className='banner'>
      <div className='banner-inner'>
        <div className='banner-text'>
          <h1>{title}</h1>
          <p id='status' className={isError ? 'error' : undefined}>
            {status}
          </p>
        </div>
        {children}
      </div>
    </div>
  )
}
