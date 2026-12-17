type QuestingPreviewEmbedProps = {
  src: string;
  title: string;
  fullscreenHref: string;
};

export function QuestingPreviewEmbed({ src, title, fullscreenHref }: QuestingPreviewEmbedProps) {
  return (
    <div className="questing-preview-embed">
      <iframe
        className="questing-preview-iframe"
        src={src}
        title={title}
        loading="lazy"
        sandbox="allow-scripts"
      />
      <p className="questing-preview-embed-footer">
        <a
          href={fullscreenHref}
          target="_blank"
          rel="noopener noreferrer"
          className="questing-preview-open-full"
        >
          Open full screen
        </a>
      </p>
    </div>
  );
}