'use client';
import { useRef, useState } from 'react';
import { environments, type Environment } from '@/data/environments';
import { Icon } from './brand';
import { Photo } from './editorial';

export default function Gallery() {
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const [active, setActive] = useState<keyof typeof environments>('circulacao');
  const [enlarged, setEnlarged] = useState<Environment | null>(null);
  return <>
    <div className="gallery-accordion">
      {(Object.keys(environments) as (keyof typeof environments)[]).map(id => {
        const scene = environments[id];
        const expanded = active === id;
        return <figure className="gallery-panel" data-expanded={expanded} key={id}>
          <Photo scene={scene} priority={id === 'circulacao'} />
          <figcaption className="gallery-caption">
            <h2><button type="button" aria-expanded={expanded} aria-controls={'gallery-detail-' + id} onClick={() => setActive(id)}>
              <span>{scene.title}</span>
            </button></h2>
            <div className="gallery-detail" id={'gallery-detail-' + id} hidden={!expanded}>
              <p>{scene.description}</p>
              <button className="gallery-expand" type="button" aria-label={'Ampliar foto: ' + scene.title} onClick={event => {
                trigger.current = event.currentTarget;
                setEnlarged(scene);
                dialog.current?.showModal();
              }}>Ampliar foto <Icon name="external" size={17} /></button>
            </div>
          </figcaption>
        </figure>;
      })}
    </div>
    <dialog aria-labelledby="photo-title" className="photo-dialog" ref={dialog} onClose={() => {setEnlarged(null);trigger.current?.focus();}}>
      <div className="dialog-header"><h2 id="photo-title">{enlarged?.title}</h2><button type="button" aria-label="Fechar foto" autoFocus onClick={() => dialog.current?.close()}><Icon name="close" /></button></div>
      {enlarged && <div className="dialog-photo"><Photo scene={enlarged} /></div>}
    </dialog>
  </>;
}
