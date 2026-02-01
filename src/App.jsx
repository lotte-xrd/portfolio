import PixelSnow from './components/PixelSnow'
import TextType from './components/TextType'
import Folder from './components/Folder'
import './App.css'

const folderItems = [
  <a key="discord" href="https://discord.com/users/1462536039708233925" aria-label="Discord">
    <svg viewBox="0 0 256 199" role="img">
      <path d="M216.9 16.7A208.8 208.8 0 0 0 164.3 0c-2.3 4.1-4.9 9.6-6.7 13.9a198.2 198.2 0 0 0-59.2 0c-1.8-4.3-4.5-9.8-6.8-13.9A209.3 209.3 0 0 0 39.1 16.7C5.3 67.7-3.8 118 1.7 167.6A210 210 0 0 0 65 199c5.2-7.1 9.8-14.6 13.5-22.5a134.8 134.8 0 0 1-21.3-10.3c1.8-1.3 3.6-2.7 5.3-4.1a149.4 149.4 0 0 0 130.9 0c1.8 1.4 3.5 2.8 5.3 4.1a135.5 135.5 0 0 1-21.4 10.4c3.7 7.9 8.2 15.4 13.5 22.5a210.5 210.5 0 0 0 63.3-31.4c6.4-58-8-107.8-37.9-150.9ZM85.5 135.1c-12.5 0-22.9-11.6-22.9-25.7S73 83.7 85.5 83.7c12.6 0 23 11.6 22.9 25.7 0 14.1-10.4 25.7-22.9 25.7Zm85 0c-12.5 0-22.9-11.6-22.9-25.7s10.3-25.7 22.9-25.7c12.6 0 23 11.6 22.9 25.7 0 14.1-10.3 25.7-22.9 25.7Z" />
    </svg>
  </a>,
  <a key="github" href="https://github.com/lotte-xrd" aria-label="GitHub">
    <svg viewBox="0 0 24 24" role="img">
      <path d="M12 0.3a12 12 0 0 0-3.8 23.4c0.6 0.1 0.8-0.2 0.8-0.6v-2c-3.3 0.7-4-1.4-4-1.4-0.5-1.2-1.3-1.5-1.3-1.5-1-0.7 0.1-0.7 0.1-0.7 1.1 0.1 1.7 1.2 1.7 1.2 1 1.7 2.7 1.2 3.3 0.9 0.1-0.8 0.4-1.2 0.7-1.5-2.7-0.3-5.5-1.3-5.5-6a4.6 4.6 0 0 1 1.2-3.2 4.3 4.3 0 0 1 0.1-3.1s1-0.3 3.3 1.2a11.4 11.4 0 0 1 6 0c2.3-1.5 3.3-1.2 3.3-1.2 0.7 1.8 0.3 3.1 0.1 3.1a4.6 4.6 0 0 1 1.2 3.2c0 4.7-2.8 5.7-5.5 6 0.4 0.3 0.8 1 0.8 2.1v3.1c0 0.4 0.2 0.7 0.8 0.6A12 12 0 0 0 12 0.3Z" />
    </svg>
  </a>,
  <a key="host" href="https://wearecloud.online" aria-label="WeAreCloud">
    <img src="/logo-host.png" alt="WeAreCloud" className="paper-logo" />
  </a>
]

function App() {
  return (
    <div className="app">
      <div className="snow-stage">
        <PixelSnow
          color="#ffffff"
          flakeSize={0.01}
          minFlakeSize={1.25}
          pixelResolution={200}
          speed={1.25}
          density={0.3}
          direction={125}
          brightness={1.35}
          depthFade={8}
          farPlane={20}
          gamma={0.4545}
          variant="square"
        />
      </div>
      <div className="hero">
        <TextType
          as="h1"
          text={['Hey, my name is Lotte\nand Im a Dev!']}
          typingSpeed={75}
          pauseDuration={1500}
          showCursor
          cursorCharacter="_"
          deletingSpeed={50}
          cursorBlinkDuration={0.5}
        />
        <div className="folder-wrap">
          <Folder size={1.9} color="#ffffff" items={folderItems} />
        </div>
      </div>
    </div>
  )
}

export default App
