export function createPlantSvg(bgColor, leafColor, potColor, accentColor) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 220">
    <rect width="300" height="220" fill="${bgColor}" rx="12" />
    <circle cx="150" cy="95" r="68" fill="#ffffff" opacity="0.55" />
    <path d="M150 135 C120 110, 100 65, 132 45 C150 65, 152 105, 150 135 Z" fill="${leafColor}" />
    <path d="M150 135 C180 110, 200 65, 168 45 C150 65, 148 105, 150 135 Z" fill="${accentColor}" />
    <path d="M150 135 C135 90, 138 40, 150 28 C162 40, 165 90, 150 135 Z" fill="${leafColor}" />
    <path d="M150 135 C105 125, 88 95, 108 78 C126 92, 140 115, 150 135 Z" fill="${accentColor}" />
    <path d="M150 135 C195 125, 212 95, 192 78 C174 92, 160 115, 150 135 Z" fill="${leafColor}" />
    <polygon points="116,136 184,136 172,192 128,192" fill="${potColor}" />
    <rect x="110" y="128" width="80" height="12" rx="4" fill="${potColor}" />
  </svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}
