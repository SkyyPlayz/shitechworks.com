export function QuestingHeatMapConcept() {
  return (
    <figure className="questing-heatmap-figure">
      <svg
        className="questing-heatmap-svg"
        role="img"
        aria-label="Concept illustration of a local jobs heat map"
        viewBox="0 0 400 220"
        width="400"
        height="220"
        xmlns="http://www.w3.org/2000/svg"
      >
        <title>Concept illustration of a local jobs heat map</title>
        <rect className="questing-heatmap-bg" width="400" height="220" rx="12" />
        <path
          className="questing-heatmap-land"
          d="M40 48c28-12 72-8 108 6 36 14 68 8 96-2 28-10 56-4 72 14 16 18 14 42-6 58-20 16-52 22-84 20-32-2-64-12-92-28-28-16-48-40-52-52-4-12 8-22 28-16 20 6 38 18 30 0z"
        />
        <path
          className="questing-heatmap-land questing-heatmap-land-secondary"
          d="M268 132c18-6 42-2 58 14 16 16 12 38-8 48-20 10-48 6-62-10-14-16-10-38 6-46 8-4 4-12-4-6z"
        />
        <g className="questing-heatmap-blob-group questing-heatmap-blob-group-warm">
          <ellipse className="questing-heatmap-blob-warm" cx="142" cy="98" rx="52" ry="36" />
        </g>
        <g className="questing-heatmap-blob-group questing-heatmap-blob-group-mid">
          <ellipse className="questing-heatmap-blob-mid" cx="210" cy="118" rx="44" ry="32" />
        </g>
        <g className="questing-heatmap-blob-group questing-heatmap-blob-group-cool">
          <ellipse className="questing-heatmap-blob-cool" cx="288" cy="88" rx="38" ry="28" />
        </g>
        <g className="questing-heatmap-blob-group questing-heatmap-blob-group-warm-soft">
          <ellipse className="questing-heatmap-blob-warm-soft" cx="96" cy="140" rx="32" ry="24" />
        </g>
      </svg>
      <figcaption className="questing-heatmap-caption">Concept image</figcaption>
    </figure>
  );
}