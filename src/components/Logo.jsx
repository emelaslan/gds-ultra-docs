export function Logo(props) {
  return (
    <svg viewBox="0 0 120 40" aria-hidden="true" {...props}>
      <text
        x="10"
        y="28"
        fontFamily="Inter, sans-serif"
        fontSize="24"
        fontWeight="700"
        fill="currentColor"
      >
        GDS Ultra
      </text>
    </svg>
  )
}

export function Logomark(props) {
  return (
    <svg viewBox="0 0 40 40" aria-hidden="true" {...props}>
      <circle cx="20" cy="20" r="18" fill="#6366f1" />
      <text
        x="20"
        y="28"
        fontFamily="Inter, sans-serif"
        fontSize="18"
        fontWeight="700"
        fill="white"
        textAnchor="middle"
      >
        GDS
      </text>
    </svg>
  )
}
