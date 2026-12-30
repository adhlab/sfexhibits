"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { featuredOralHistories } from "./oral-history-data";

type Print = { src: string; alt: string; caption: string; credit: string };

export function Photograph({ src, alt, caption, credit }: Print) {
  const viewer = useRef<HTMLDialogElement>(null);
  const [zoom, setZoom] = useState(false);
  return (
    <figure className="print">
      <button aria-label={`Enlarge photograph — ${caption}`} onClick={() => viewer.current?.showModal()}>
        <Image src={src} alt={alt} width={1000} height={800} />
        <span>Enlarge ↗</span>
      </button>
      <figcaption>{caption}<small>{credit}</small></figcaption>
      <dialog ref={viewer} aria-label={caption} onClose={() => setZoom(false)}>
        <div>
          <button aria-pressed={zoom} onClick={() => setZoom(!zoom)}>{zoom ? "Fit image" : "Zoom in"}</button>
          <button onClick={() => viewer.current?.close()}>Close ×</button>
        </div>
        <section tabIndex={0} className={zoom ? "magnified" : ""} aria-label="Photograph">
          <Image src={src} alt={alt} width={2000} height={1400} />
        </section>
        <p>{caption}</p>
      </dialog>
    </figure>
  );
}

export function ListeningRoom() {
  const playing = useRef<HTMLAudioElement | null>(null);
  return (
    <section id="listen" aria-labelledby="listen-title">
      <p className="folio">Oral histories</p>
      <h3 id="listen-title">Voices of care</h3>
      {featuredOralHistories.map(voice => (
        <details key={voice.id}>
          <summary>{voice.name} · {voice.duration}</summary>
          <p>{voice.excerpt}</p>
          <audio controls preload="none" aria-label={voice.name}
            src={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${voice.audioUrl}`}
            onPlay={event => {
              if (playing.current !== event.currentTarget) playing.current?.pause();
              playing.current = event.currentTarget;
            }} />
          <small>{voice.editNote} · {voice.sourceWindows}</small>
          <a href={voice.sourceUrl}>Full interview ↗</a>
          <a href={voice.transcriptUrl}>Transcript ↗</a>
        </details>
      ))}
    </section>
  );
}
