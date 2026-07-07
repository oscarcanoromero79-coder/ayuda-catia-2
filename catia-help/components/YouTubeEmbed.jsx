'use client';

export default function YouTubeEmbed({ youtubeId, titulo }) {
  if (!youtubeId) return null;

  return (
    <div className="yt-frame">
      <iframe
        src={`https://www.youtube.com/embed/${youtubeId}`}
        title={titulo}
        loading="lazy"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
      />
      <style jsx>{`
        .yt-frame {
          position: relative;
          width: 100%;
          padding-top: 56.25%;
          background: var(--bg-raised);
          border: 1px solid var(--border);
          border-radius: var(--radius);
          overflow: hidden;
        }
        .yt-frame iframe {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          border: 0;
        }
      `}</style>
    </div>
  );
}
