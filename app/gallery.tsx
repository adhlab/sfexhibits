"use client";

import Image from "next/image";
import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { featuredOralHistories } from "./oral-history-data";

type Print = { id: string; title: string; src: string; alt: string; caption: string; credit: string };
const related: Record<string, [file: string, caption: string, alt: string][]> = {
  midwives: [
    ["care", "Care in the home", "A woman in white handles supplies beside glass bottles as a child and a woman holding an infant watch."],
    ["midwives", "A gathering of midwives", "A group poses on the steps between columns, with bags at their feet."],
  ],
  commerce: [
    ["dancers", "Dancing at a juke joint, 1939", "A couple dances side by side on a wooden floor."],
    ["guitar", "A guitarist’s portrait", "A seated musician in a suit holds an electric guitar."],
    ["trumpet", "Trumpet Records · No. 146", "Purple label for Dust My Broom, credited on the record to Elmo James."],
    ["alamo", "Alamo Theatre · September 1976", "Film calendar advertising Wednesday bingo and a free pass at 335 North Farish Street."],
  ],
  "barber-beauty": [
    ["group", "Outside Conic’s Beauty & Barber Supply", "A group by a car beneath signs for Conic’s and Johnson’s Lock & Key Service."],
  ],
  churches: [
    ["mount-helm", "Historic Mount Helm Baptist Church · 1970", "Cover of the membership directory and 135th anniversary program, with a photograph of the church."],
  ],
  labor: [
    ["liberty-house", "Outside Liberty House", "People gathered on the sidewalk beneath a Liberty House sign."],
    ["pump", "Drawing water, 20th century", "A man works a hand pump with a metal tub nearby."],
    ["cabin", "A cabin near Jackson, 20th century", "A woman in a broad hat stands in front of a wooden porch."],
  ],
};

function sequence(print: Print) {
  return [print, ...(related[print.id] ?? []).map(([file, caption, alt]) => ({
    ...print, caption, alt, credit: "Those Who Stayed · " + print.title,
    src: (process.env.NEXT_PUBLIC_BASE_PATH ?? "") + "/images/those-who-stayed/zones/" + file + ".png",
  }))];
}

const Collection = createContext<{ prints: Print[]; open: (src: string) => void }>({ prints: [], open: () => {} });
const number = (n: number) => String(n).padStart(2, "0");

function Arrows({ move, label }: { move: (step: number) => void; label: string }) {
  return <div className="arrows">
    <button aria-label={`Previous ${label}`} onClick={() => move(-1)}>←</button>
    <button aria-label={`Next ${label}`} onClick={() => move(1)}>→</button>
  </div>;
}

export function Gallery({ prints, children }: { prints: Print[]; children: ReactNode }) {
  const viewer = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState<number | null>(null);
  const [zoom, setZoom] = useState(false);
  const images = prints.flatMap(sequence);
  const item = index === null ? null : images[index];
  function move(step: number) {
    setZoom(false);
    setIndex(i => ((i ?? 0) + step + images.length) % images.length);
  }
  return <Collection.Provider value={{ prints, open: src => {
    setIndex(images.findIndex(entry => entry.src === src));
    viewer.current?.showModal();
  } }}>
    {children}
    <dialog className="lightbox" ref={viewer} aria-label="Exhibition photographs"
      onClose={() => { setZoom(false); setIndex(null); }}
      onKeyDown={event => {
        if (zoom) return;
        if (event.key === "ArrowRight") move(1);
        if (event.key === "ArrowLeft") move(-1);
      }}>
      <header>
        <button aria-pressed={zoom} onClick={() => setZoom(!zoom)}>{zoom ? "− Fit image" : "+ Zoom in"}</button>
        <Arrows label="photograph" move={move} />
        <button onClick={() => viewer.current?.close()}>Close ×</button>
      </header>
      {item && <>
        <section key={item.src} tabIndex={0} className={zoom ? "magnified" : ""} aria-label="Photograph">
          <Image src={item.src} alt={item.alt} width={2000} height={1400} loading="eager" />
        </section>
        <footer aria-live="polite">
          <p>{item.caption}<small>{item.credit}</small></p>
          <a href={`#${item.id}`} onClick={() => viewer.current?.close()}>Read zone {number(prints.findIndex(p => p.id === item.id)+1)} ↓</a>
        </footer>
      </>}
    </dialog>
  </Collection.Provider>;
}

export function Album() {
  const { prints, open } = useContext(Collection);
  const [slide, setSlide] = useState(0);
  const order = ["front-porch", "labor", "midwives", "churches"];
  const index = prints.findIndex(p => p.id === order[slide]);
  const item = prints[index];
  return <figure className="album">
    <button className="mount" aria-label={`Enlarge — ${item.caption}`} onClick={() => open(item.src)}>
      <Image key={item.id} src={item.src} width={2000} height={1267} alt={item.alt} preload={slide === 0} />
      <span aria-hidden="true">⤢</span>
    </button>
    <figcaption>
      <div aria-live="polite"><small>{number(slide+1)} / {number(order.length)}</small>{item.caption}</div>
      <Arrows label="featured image" move={step => setSlide((slide + step + order.length) % order.length)} />
    </figcaption>
  </figure>;
}

export function Progress() {
  const { prints } = useContext(Collection);
  const [current, setCurrent] = useState(-1);
  useEffect(() => {
    const sections = prints.map(p => document.getElementById(p.id)!);
    const update = () => setCurrent(sections.findIndex(section => {
      const rect = section.getBoundingClientRect();
      return rect.top <= innerHeight * .4 && rect.bottom > innerHeight * .4;
    }));
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [prints]);
  return current < 0 ? null : <nav className="route" aria-label="Tour progress">
    {prints.map((p,i) => <a key={p.id} href={`#${p.id}`} aria-label={p.title} title={p.title}
      aria-current={i === current ? "step" : undefined}>{number(i+1)}</a>)}
  </nav>;
}

export function Index() {
  const { prints } = useContext(Collection);
  const [list, setList] = useState(false);
  return <nav id="journey" className="plates" aria-labelledby="contents-title">
    <p className="folio">Exhibition guide · 10 zones</p>
    <header><h2 id="contents-title">Explore the gallery</h2>
      <button aria-pressed={list} onClick={() => setList(!list)}>{list ? "⊞  Photo view" : "☰  List view"}</button>
    </header>
    <div className={list ? "compact" : "contact-sheet"}>
      {prints.map((p,i) => <a key={p.id} href={`#${p.id}`}>
        <Image src={p.src} alt="" width={400} height={320} />
        <span>{number(i+1)}</span>{p.title}
      </a>)}
    </div>
    <a className="preservation-link" href="#harrison">Preserving the houses · Dr. Alferdteen Brown Harrison ↘</a>
  </nav>;
}

export function Photograph({ index }: { index: number }) {
  const { prints, open } = useContext(Collection);
  const [selected, choose] = useState(0);
  const photos = sequence(prints[index]);
  const item = photos[selected];
  return <figure className="print">
    <button aria-label={`Enlarge photograph — ${item.caption}`} onClick={() => open(item.src)}>
      <Image src={item.src} alt={item.alt} width={1000} height={800} />
      <span>Enlarge ↗</span>
    </button>
    {photos.length > 1 && <div className="filmstrip" role="group" aria-label={item.title}>
      {photos.map((photo,i) => <button key={photo.src} aria-label={photo.caption} aria-pressed={selected===i} onClick={() => choose(i)}>
        <Image src={photo.src} width={90} height={90} alt="" />
      </button>)}
    </div>}
    <figcaption aria-live="polite">{photos.length > 1 && <small>{selected+1} / {photos.length}</small>}{item.caption}<small>{item.credit}</small></figcaption>
  </figure>;
}

export function ListeningRoom() {
  const [track, setTrack] = useState(0);
  const voice = featuredOralHistories[track];
  return <section id="listen" aria-labelledby="listen-title">
    <p className="folio">Oral histories</p>
    <h3 id="listen-title">Voices of care</h3>
    <div className="playlist">
      {featuredOralHistories.map((v,i) =>
        <button key={v.id} aria-pressed={i === track} onClick={() => setTrack(i)}>
          <span>{number(i+1)}</span>{v.name}<span>{v.duration}</span>
        </button>)}
    </div>
    <p aria-live="polite">{voice.excerpt}</p>
    <audio key={voice.id} controls preload="none" aria-label={voice.name}
      src={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${voice.audioUrl}`} />
    <small>{voice.editNote} · {voice.sourceWindows}</small>
    <a href={voice.sourceUrl}>Full interview ↗</a>
    <a href={voice.transcriptUrl}>Transcript ↗</a>
  </section>;
}
