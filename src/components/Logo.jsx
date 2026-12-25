export function ArgusMark({ size = 30, className = '' }) {
  return (
    <img
      src="/argus-logo.png"
      alt="Argus Header mark"
      width={Math.round((size * 16) / 9)}
      height={size}
      className={`argus-mark${className ? ` ${className}` : ''}`}
    />
  )
}

export default function Logo({ compact = false, className = '' }) {
  return (
    <span className={`brand${className ? ` ${className}` : ''}`}>
      <img
        src="/argus-logo.png"
        alt=""
        aria-hidden="true"
        width={53}
        height={30}
        className="brand__logo"
      />
      {!compact && (
        <span className="brand__type">
          <span className="brand__word">ARGUS</span>{' '}
          <span className="brand__sub">CLI</span>
        </span>
      )}
    </span>
  )
}
