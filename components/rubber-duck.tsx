interface RubberDuckProps {
  size?: number
  className?: string
  color?: "yellow" | "orange" | "red" | "blue" | "green"
}

export function RubberDuck({ size = 40, className = "", color = "yellow" }: RubberDuckProps) {
  // Color variations
  const bodyColors = {
    yellow: { fill: "#FFDE59", stroke: "#FF9A00" },
    orange: { fill: "#FFA94D", stroke: "#FF8A00" },
    red: { fill: "#FF8787", stroke: "#FA5252" },
    blue: { fill: "#74C0FC", stroke: "#339AF0" },
    green: { fill: "#8CE99A", stroke: "#40C057" },
  }

  const selectedColor = bodyColors[color]

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 512 512"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <path
        d="M256 392.533C362.928 392.533 450 341.777 450 279.467C450 217.156 362.928 166.4 256 166.4C149.072 166.4 62 217.156 62 279.467C62 341.777 149.072 392.533 256 392.533Z"
        fill={selectedColor.fill}
        stroke={selectedColor.stroke}
        strokeWidth="12"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M256 166.4C256 166.4 241.067 115.2 184.533 115.2C128 115.2 113.067 166.4 113.067 166.4"
        stroke={selectedColor.stroke}
        strokeWidth="12"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M256 166.4C256 166.4 270.933 115.2 327.467 115.2C384 115.2 398.933 166.4 398.933 166.4"
        stroke={selectedColor.stroke}
        strokeWidth="12"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M327.467 115.2C327.467 115.2 322.133 89.6 296.533 89.6C270.933 89.6 265.6 115.2 265.6 115.2"
        stroke={selectedColor.stroke}
        strokeWidth="12"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M184.533 115.2C184.533 115.2 189.867 89.6 215.467 89.6C241.067 89.6 246.4 115.2 246.4 115.2"
        stroke={selectedColor.stroke}
        strokeWidth="12"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M215.467 89.6C215.467 89.6 220.8 64 246.4 64C272 64 277.333 89.6 277.333 89.6"
        stroke={selectedColor.stroke}
        strokeWidth="12"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M296.533 89.6C296.533 89.6 291.2 64 265.6 64C240 64 234.667 89.6 234.667 89.6"
        stroke={selectedColor.stroke}
        strokeWidth="12"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M256 64V38.4"
        stroke={selectedColor.stroke}
        strokeWidth="12"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M256 392.533V448"
        stroke={selectedColor.stroke}
        strokeWidth="12"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M62 279.467C62 279.467 25.6 307.2 25.6 345.6C25.6 384 62 411.733 62 411.733"
        stroke={selectedColor.stroke}
        strokeWidth="12"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M450 279.467C450 279.467 486.4 307.2 486.4 345.6C486.4 384 450 411.733 450 411.733"
        stroke={selectedColor.stroke}
        strokeWidth="12"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M62 411.733C62 411.733 153.6 448 256 448C358.4 448 450 411.733 450 411.733"
        stroke={selectedColor.stroke}
        strokeWidth="12"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M327.467 230.4C327.467 244.719 315.786 256.4 301.467 256.4C287.147 256.4 275.467 244.719 275.467 230.4C275.467 216.08 287.147 204.4 301.467 204.4C315.786 204.4 327.467 216.08 327.467 230.4Z"
        fill="#FF8A00"
        stroke="#FF8A00"
        strokeWidth="12"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M236.533 230.4C236.533 244.719 224.853 256.4 210.533 256.4C196.214 256.4 184.533 244.719 184.533 230.4C184.533 216.08 196.214 204.4 210.533 204.4C224.853 204.4 236.533 216.08 236.533 230.4Z"
        fill="#FF8A00"
        stroke="#FF8A00"
        strokeWidth="12"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}
