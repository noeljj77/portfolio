import TrainerCard from '../../components/TrainerCard.jsx'
import { profile } from '../../data/profile.js'
import { useReveal } from '../../scroll.js'
import './About.css'

export default function About() {
  const ref = useReveal()
  return (
    <section className="about" id="about" tabIndex={-1} ref={ref} aria-labelledby="about-title">
      <div className="about-text">
        <h2 id="about-title">About me</h2>
        <p>{profile.about}</p>
        <p className="about-links"><a href={profile.resume} download>Download résumé</a></p>
      </div>
      <div className="card-hold">
        <TrainerCard />
      </div>
    </section>
  )
}
