export default function Banner({ title, status, isError = false }) {
  return (
    <div className="banner">
      <div className="banner-inner">
        <h1>{title}</h1>
        <p id="status" className={isError ? "error" : undefined}>
          {status}
        </p>
      </div>
    </div>
  );
}
