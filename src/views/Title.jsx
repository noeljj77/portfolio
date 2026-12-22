import HarbourCanvas from '../components/HarbourCanvas.jsx'
import './Title.css'

export default function Title() {
  return (
    <main className="title">
      <HarbourCanvas />
      <header>
        <h1>NOEL JOHN JACOB</h1>
        <p className="role">Full-stack developer and CSE student</p>
      </header>
      <nav className="title-menu box" aria-label="Main menu">
        <p className="start" aria-hidden="true">COMING SOON</p>
        <ul>
          <li><a href="https://github.com/noeljj77">GITHUB</a></li>
          <li><a href="https://www.linkedin.com/in/noel-john-jacob/">LINKEDIN</a></li>
          <li><a href="mailto:noeljohnjacob@gmail.com">EMAIL</a></li>
        </ul>
      </nav>
    </main>
  )
}
