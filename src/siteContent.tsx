import { Check, Leaf, ShieldCheck, TriangleAlert } from 'lucide-react';

const guides = [
  {
    title: 'Passenger safety',
    icon: ShieldCheck,
    summary: 'Simple habits for everyday lift use.',
    points: [
      'Let passengers exit before you enter, and keep clear of closing doors.',
      'Follow the posted capacity limit. Do not block or force the doors.',
      'If movement, levelling or doors seem abnormal, leave the lift at a safe floor and report it to the building team.',
    ],
  },
  {
    title: 'Building manager guide',
    icon: Leaf,
    summary: 'Keep people informed and faults visible.',
    points: [
      'Display a working emergency contact and keep access for qualified responders clear.',
      'Record faults and passenger reports, and arrange inspection before returning a faulty lift to service.',
      'Keep maintenance records and confirm that scheduled visits have been completed.',
    ],
  },
  {
    title: 'What to do in an emergency',
    icon: TriangleAlert,
    summary: 'If a lift stops with people inside.',
    points: [
      'Stay calm and use the lift alarm, intercom or phone to call for help.',
      'Do not force the doors, climb out or attempt an untrained rescue.',
      'Building staff should contact the lift service team, stay in communication with passengers and call local emergency services if anyone is injured or in immediate danger.',
    ],
  },
  {
    title: 'Maintenance checklist',
    icon: Check,
    summary: 'What managers can check without opening equipment.',
    points: [
      'Keep the lift entrance and posted emergency information visible.',
      'Report unusual noise, vibration, door behaviour or uneven levelling promptly.',
      'Ask a qualified lift technician to inspect and document faults. Leave electrical and mechanical work to trained personnel.',
    ],
  },
];

export function ProjectsContent() {
  return <>
    <section className="page-intro"><span className="eyebrow">PROJECTS</span><h1>Built for vertical life.</h1><p>Project case studies will appear here after they are reviewed for publication.</p></section>
    <section className="project-empty"><h2>Discuss a similar project</h2><p>Tell us about your building, lift system and service needs. Our team can discuss relevant experience directly.</p><a href="/contact">Contact Valor</a></section>
  </>;
}

export function SafetyContent() {
  return <>
    <section className="page-intro"><span className="eyebrow">VALOR SAFETY GUIDANCE</span><h1>Safety is the foundation.</h1><p>Guidance for passengers and building managers. Follow your building's emergency instructions and use qualified responders for rescue or repairs.</p></section>
    <section className="safety-topics">
      {guides.map(({ title, icon: Icon, summary, points }) => <article key={title}>
        <Icon aria-hidden="true"/><h2>{title}</h2><p>{summary}</p>
        <details><summary>Open guide</summary><ul>{points.map(point => <li key={point}>{point}</li>)}</ul></details>
      </article>)}
    </section>
    <section className="manager-check"><span className="eyebrow">BUILDING MANAGER CHECKLIST</span><h2>Safety begins before<br/><em>a breakdown does.</em></h2>{['Keep machine-room access clear for qualified staff.','Display emergency contacts.','Report unusual movement immediately.','Schedule preventive maintenance on time.'].map(item => <label key={item}><input type="checkbox"/>{item}</label>)}</section>
    <p className="safety-sources">General safety guidance adapted from <a href="https://www.otis.com/en-GB/w/5-steps-to-take-if-your-elevator-stops" target="_blank" rel="noreferrer">Otis</a> and <a href="https://www.schindler.com/en/about-us/safety/tips-for-riders-and-owners.html" target="_blank" rel="noreferrer">Schindler</a>.</p>
  </>;
}
