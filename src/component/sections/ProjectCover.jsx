// Abstract cover art, one motif per project. To use a real screenshot instead,
// add `image: yourImport` to the project in portfolioData.js.
const MOTIFS = {
  "Task Manager Web Application": (
    <>
      {[60, 165, 270].map((x, column) => (
        <g key={x}>
          <rect x={x} y="40" width="70" height="8" rx="4" opacity=".7" />
          {Array.from({ length: 3 - (column % 2) }, (_, row) => (
            <rect key={row} x={x} y={62 + row * 46} width="70" height="36" rx="7" opacity={0.18 + row * 0.08} />
          ))}
        </g>
      ))}
    </>
  ),
  TalentSphere: (
    <g>
      <path d="M200 112L95 62M200 112L305 62M200 112L110 172M200 112L292 170" className="stroke" />
      <circle cx="200" cy="112" r="34" opacity=".5" />
      {[[95, 62], [305, 62], [110, 172], [292, 170]].map(([x, y]) => (
        <circle key={x} cx={x} cy={y} r="18" opacity=".3" />
      ))}
    </g>
  ),
  "Feedback System": (
    <g>
      {[60, 105, 82, 135, 112, 150].map((height, i) => (
        <rect key={i} x={70 + i * 46} y={190 - height} width="28" height={height} rx="6" opacity={0.22 + i * 0.09} />
      ))}
      <path d="M84 110L130 70L176 88L222 45L268 66L314 30" className="stroke" />
    </g>
  ),
  "College Website": (
    <g>
      <path d="M200 32L310 82H90Z" opacity=".5" />
      {[105, 150, 195, 240, 285].map((x) => (
        <rect key={x} x={x - 8} y="92" width="16" height="78" rx="3" opacity=".3" />
      ))}
      <rect x="80" y="178" width="240" height="12" rx="4" opacity=".55" />
    </g>
  ),
  "Wallet Wise": (
    <g>
      <rect x="100" y="55" width="200" height="120" rx="18" opacity=".22" />
      <rect x="225" y="95" width="88" height="42" rx="12" opacity=".55" />
      <circle cx="247" cy="116" r="7" />
      <path d="M125 85H195M125 105H175" className="stroke" />
    </g>
  ),
  "Face Recognition System": (
    <g>
      <path d="M130 70V42H158M242 42H270V70M270 158V186H242M158 186H130V158" className="stroke" />
      <ellipse cx="200" cy="114" rx="45" ry="58" opacity=".18" />
      {[[182, 98], [218, 98], [200, 122], [184, 143], [216, 143], [200, 70]].map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r="5" />
      ))}
    </g>
  ),
  "Calculator App": (
    <g>
      <rect x="140" y="24" width="120" height="182" rx="18" opacity=".18" />
      <rect x="154" y="40" width="92" height="34" rx="8" opacity=".45" />
      {Array.from({ length: 12 }, (_, i) => (
        <rect key={i} x={154 + (i % 3) * 33} y={86 + Math.floor(i / 3) * 28} width="26" height="21" rx="6" opacity={i === 11 ? 0.9 : 0.35} />
      ))}
    </g>
  ),
  "To-Do List App": (
    <g>
      {[50, 96, 142].map((y, i) => (
        <g key={y}>
          <rect x="95" y={y} width="210" height="36" rx="10" opacity=".18" />
          <rect x="108" y={y + 10} width="16" height="16" rx="5" opacity={i < 2 ? 0.9 : 0.3} />
          <rect x="138" y={y + 15} width={130 - i * 28} height="6" rx="3" opacity=".55" />
        </g>
      ))}
    </g>
  ),
};

export default function ProjectCover({ project }) {
  if (project.image) {
    return <img className="project-img" src={project.image} alt={`${project.title} preview`} loading="lazy" />;
  }

  return (
    <svg className="project-img" viewBox="0 0 400 225" preserveAspectRatio="xMidYMid slice" fill="currentColor" aria-hidden="true">
      {MOTIFS[project.title] ?? <circle cx="200" cy="112" r="60" opacity=".3" />}
    </svg>
  );
}
