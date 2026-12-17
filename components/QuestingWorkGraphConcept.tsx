export function QuestingWorkGraphConcept() {
  return (
    <figure className="questing-workgraph-figure">
      <svg
        className="questing-workgraph-svg"
        role="img"
        aria-label="Concept illustration of a profile work graph"
        viewBox="0 0 200 200"
        width="200"
        height="200"
        xmlns="http://www.w3.org/2000/svg"
      >
        <title>Concept illustration of a profile work graph</title>
        <circle className="questing-workgraph-bg" cx="100" cy="100" r="88" />
        <g className="questing-workgraph-segment-group">
          <path
            className="questing-workgraph-segment questing-workgraph-segment-a"
            d="M100 100 L100 24 A76 76 0 0 1 168 72 Z"
          />
          <path
            className="questing-workgraph-segment questing-workgraph-segment-b"
            d="M100 100 L168 72 A76 76 0 0 1 156 148 Z"
          />
          <path
            className="questing-workgraph-segment questing-workgraph-segment-c"
            d="M100 100 L156 148 A76 76 0 0 1 44 148 Z"
          />
          <path
            className="questing-workgraph-segment questing-workgraph-segment-d"
            d="M100 100 L44 148 A76 76 0 0 1 32 72 Z"
          />
          <path
            className="questing-workgraph-segment questing-workgraph-segment-e"
            d="M100 100 L32 72 A76 76 0 0 1 100 24 Z"
          />
        </g>
        <circle className="questing-workgraph-hub" cx="100" cy="100" r="22" />
      </svg>
      <figcaption className="questing-workgraph-caption">Concept image</figcaption>
    </figure>
  );
}