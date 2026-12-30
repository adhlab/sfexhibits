"use client";

import Image from "next/image";
import { useState } from "react";
import { studies } from "./studies";
import { people } from "./family";
import "./close-look.css";

const root = (process.env.NEXT_PUBLIC_BASE_PATH ?? "") + "/images/those-who-stayed/";

export function CloseLook({ id }: { id: string }) {
  const [selection, select] = useState(0);
  const study = studies[id];
  if (!study) return null;
  const { file, title, size, details, accession, object, connection } = study;
  const src = root + file + ".jpg";
  const [label,x,y,text] = details[selection];
  const width = id === "churches" ? 155 : 185;
  const height = width * size[1] / size[0] * 1.8;
  const offset = (point: number, extent: number) => Math.max(100-extent, Math.min(0,50-point*extent/100));
  return <section className="study" aria-label={title}>
    <p className="folio">Look closely</p>
    <h3>{title}</h3>
    <div className="choices">
      {details.map(([name],i) => <button key={name} aria-pressed={selection === i} onClick={() => select(i)}>{name}</button>)}
    </div>
    <div className="detail-window">
      <Image src={src} width={size[0]} height={size[1]} alt={title + " — " + label}
        style={{width: width+"%", left: offset(x,width)+"%", top: offset(y,height)+"%"}} />
    </div>
    <p aria-live="polite">{text}</p>
    <a href={src} target="_blank" rel="noopener">View full image ↗</a>
    <details>
      <summary>From the Smith Robertson collection</summary>
      <h4>{object}</h4>
      {id === "reflection" && <a href={root+"smith-robertson-school.jpg"} target="_blank" rel="noopener">
        <Image src={root+"smith-robertson-school.jpg"} width={1080} height={1350} alt="Three mounted exterior photographs of Smith Robertson School" />
      </a>}
      <p>{connection}</p>
      <small>Smith Robertson Museum and Cultural Center · {accession}{id === "reflection" && " · Public domain"}</small>
    </details>
  </section>;
}

export function FamilyTree() {
  const [active, select] = useState(8);
  const [name,,,,,note,relatives] = people[active];
  const src = root + "scott-ford-family.png";
  return <section id="family" className="kin" aria-labelledby="kin-title">
    <div className="chart">
      <Image src={src} width={1632} height={2496} alt="The Scott-Ford family tree, from William and Charlotte Butler to Ruth Ware and Dorothy Ford-Dobbins" />
      {people.map(([person,x,y,w,h],i) => <button key={person} aria-label={person} aria-pressed={active===i}
        onClick={() => {
          select(i);
          if (window.matchMedia("(max-width: 800px)").matches) document.getElementById("kin-title")?.scrollIntoView();
        }} style={{left:x/16.32+"%",top:y/24.96+"%",width:w/16.32+"%",height:h/24.96+"%"}} />)}
    </div>
    <div className="kin-reader">
      <p className="folio">Five generations</p>
      <h3 id="kin-title">The Scott-Ford family</h3>
      <label>Choose a name on the chart or from the list
        <select value={active} onChange={e=>select(Number(e.target.value))}>
          {people.map(([person],i)=><option key={person} value={i}>{person}</option>)}
        </select>
      </label>
      <div aria-live="polite"><h4>{name}</h4><p>{note}</p></div>
      <p className="folio">Follow a connection</p>
      <div className="choices">{relatives.map(i=><button key={i} onClick={()=>select(i)}>{people[i][0]}</button>)}</div>
      <a href={src} target="_blank" rel="noopener">Open original family tree ↗</a>
      <details><summary>Two houses on Cohea Street</summary>
        <p>Mary lived at 136 and Virginia at 138. Smith Robertson holds architectural drawings of both homes, each showing the building from four sides.</p>
        <small>Smith Robertson Museum and Cultural Center · SRM-2026-473 and SRM-2026-474</small>
      </details>
      <a className="zone-next" href="#churches">Next · Churches as Community Space ↓</a>
    </div>
  </section>;
}

const scenes = [
  {
    label: "Inside the house", file: "restoration",
    alt: "Dr. Harrison looking up at exposed beams inside a Scott Ford house before restoration",
    credit: "Scott Ford Houses, Inc.",
    text: "Look past the diagonal supports to the window. The rooms at 138 East Cohea Street were both a family home and a place where Virginia practiced midwifery. Saving the building meant keeping a place where visitors could see how closely that work and family life were connected.",
  },
  {
    label: "At the lectern", file: "history-lunch",
    alt: "Dr. Harrison speaking at the History Is Lunch lectern in a red jacket and black hat",
    credit: "Mississippi Department of Archives and History",
    text: "At History Is Lunch, a program of the Mississippi Department of Archives and History, Harrison brought history to a public audience. Her advocacy for the houses invited people to recognize the historical value of places where Black women earned wages, owned land and cared for families.",
  },
];

export function Harrison() {
  const [index, setIndex] = useState(0);
  const scene = scenes[index];
  const url = root + "zones/" + scene.file + ".png";
  return <section id="harrison" aria-labelledby="harrison-title">
    <div>
      <p className="folio">Preserving the houses</p>
      <h2 id="harrison-title">Dr. Alferdteen<br />Brown Harrison</h2>
      <p>What would we know about Mary’s work as a laundress or Virginia’s work as a midwife if we lost the houses where they lived?</p>
      <p>When the two homes on East Cohea Street were at risk, historian Dr. Alferdteen Brown Harrison saw a reason to save them together. A retired Jackson State University professor, she led the campaign to restore both homes as president of Scott Ford Houses, Inc.</p>
      <p>By 2018, Harrison was working toward a museum where visitors could learn about Mississippi midwives and the Farish Street neighborhood. In 2022, after advocacy by the Mississippi Legislative Black Caucus, the state legislature appropriated $200,000 toward restoring Mary’s home at 136 East Cohea Street.</p>
      <p>That work continues in the stories families shared through the Granny Midwives Oral History Project. <a href="#listen">Hear the interviews</a> or <a href="#family">trace the family across five generations</a>.</p>
      <details><summary>Sources and photograph credits</summary>
        <p><a href="https://scottfordhouseinc.com/?page_id=29">Scott Ford Houses history</a> · <a href="https://www.jacksonfreepress.com/news/2018/nov/09/tougaloo-and-jsu-farish-art-project-visiting-artis/">Jackson Free Press, November 2018</a> · <a href="https://scottfordhouseinc.com/?page_id=27">Preservation and funding</a> · <a href="https://www.jsums.edu/margaretwalkercenter/collections/oral-histories/">Margaret Walker Center oral histories</a></p>
        <p>Photographs featured in <em>Wombs of Wisdom</em>, page 33.</p>
      </details>
    </div>
    <figure>
      <div className="choices">{scenes.map((s,i)=><button key={s.file} aria-pressed={index===i} onClick={()=>setIndex(i)}>{s.label}</button>)}</div>
      <a href={url} target="_blank" rel="noopener"><Image src={url} width={727} height={680} alt={scene.alt} /></a>
      <figcaption aria-live="polite"><small>{scene.credit}</small>{scene.text}</figcaption>
    </figure>
  </section>;
}
