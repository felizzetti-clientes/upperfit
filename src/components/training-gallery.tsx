import Image from 'next/image';
import { trainingPhotos } from '@/data/training-photos';

export default function TrainingGallery() {
  return <section className="night training-gallery" aria-labelledby="musculacao">
    <div className="frame section">
      <div className="section-intro">
        <div><p className="eyebrow">Estrutura de treino</p><h2 id="musculacao">Área de musculação</h2></div>
        <p>Veja o salão da Upper Fit por diferentes ângulos, das máquinas de musculação à área de cardio e pesos livres.</p>
      </div>
      {trainingPhotos.map(({title, description, photos}) => <section className="training-group" key={title}>
        <h3>{title}</h3>
        <p>{description}</p>
        <div className="training-grid">{photos.map(photo => <figure key={photo.id} data-crop={photo.crop}>
          <Image src={'/assets/musculacao/foto-' + photo.id + '.webp'} fill alt={photo.alt}
            sizes={photo.crop === 'wide' ? '(max-width: 760px) 100vw, 60vw' : '(max-width: 540px) 50vw, 33vw'} />
        </figure>)}</div>
      </section>)}
    </div>
  </section>;
}
