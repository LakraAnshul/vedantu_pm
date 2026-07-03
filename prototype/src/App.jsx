import { useState, useEffect, useRef } from 'react'
import * as I from './icons.jsx'
import { Rail } from './Rail.jsx'
import {
  SignIn, AgeDeclare, Assurance, ParentContact, Handoff,
  ParentIntro, ParentNotice, ParentOtp, ParentConsent, ParentDone,
  ChildActivated, ChildFeed, Dashboard,
} from './screens.jsx'

// The ordered happy-path. `phase` drives the side tracker.
const FLOW = {
  signin:        { phase: 0, device: 'child',  dark: true  },
  age:           { phase: 0, device: 'child',  dark: false },
  assurance:     { phase: 1, device: 'child',  dark: false },
  parentContact: { phase: 1, device: 'child',  dark: false },
  handoff:       { phase: 1, device: 'child',  dark: false },
  parentIntro:   { phase: 2, device: 'parent', dark: false },
  parentNotice:  { phase: 2, device: 'parent', dark: false },
  parentOtp:     { phase: 2, device: 'parent', dark: false },
  parentConsent: { phase: 2, device: 'parent', dark: false },
  parentDone:    { phase: 2, device: 'parent', dark: false },
  childActivated:{ phase: 3, device: 'child',  dark: false },
  childFeed:     { phase: 3, device: 'child',  dark: true  },
  dashboard:     { phase: 4, device: 'parent', dark: false },
}

const PHASES = ['Declare age', 'Verify parent', 'Grant consent', 'Child-Safe Mode', 'Manage & rights']

// Allow deep-linking to any screen via ?step=parentConsent (handy for demos & review).
function initialStep() {
  try {
    const s = new URLSearchParams(window.location.search).get('step')
    if (s && FLOW[s]) return s
  } catch { /* ignore */ }
  return 'signin'
}

export default function App() {
  const [step, setStep] = useState(initialStep)
  const [lang, setLang] = useState('en')
  const [toast, setToast] = useState(null)
  const bodyRef = useRef(null)

  // shared consent selections (parent grants these)
  const [consents, setConsents] = useState({
    core: true,        // required to run the app — always on
    recommend: false,  // Sec 9(3) behavioural — off by default & locked off for child
    ads: false,        // Sec 9(3) targeted ads — off & locked
    history: false,    // watch history profiling
    notify: true,      // safety notices to parent
  })

  const meta = FLOW[step]

  // scroll to top on step change
  useEffect(() => { if (bodyRef.current) bodyRef.current.scrollTop = 0 }, [step])

  const go = (s) => setStep(s)
  const flash = (msg) => { setToast(msg); setTimeout(() => setToast(null), 2600) }

  const reset = () => { setStep('signin'); setConsents({ core: true, recommend: false, ads: false, history: false, notify: true }); setLang('en') }

  const screenProps = { go, lang, setLang, consents, setConsents, flash }

  return (
    <div className="stage">
      <div className="topbar">
        <div className="brandmark">
          <span className="logo"><I.YtGlyph style={{ color: '#fff' }} /></span>
          Guardian&nbsp;Mode
          <span className="sub">· YouTube × DPDP Act 2023 · interactive prototype</span>
        </div>
        <div className="actions">
          <span className={'deviceTag ' + meta.device}>
            {meta.device === 'parent' ? <I.Users /> : <I.Phone />}
            {meta.device === 'parent' ? "Priya · parent's phone" : "Aarav · child's phone"}
          </span>
          <button className="ghostbtn" onClick={reset}><I.ArrowLeft />Restart demo</button>
        </div>
      </div>

      <div className="frameRow">
        {/* ---------- PHONE ---------- */}
        <div className="phone">
          <div className="dyn" />
          <div className={'screen' + (meta.dark ? ' dark' : '')}>
            <StatusBar dark={meta.dark || step === 'signin'} />
            <div className="body" ref={bodyRef}>
              {step === 'signin' && <SignIn {...screenProps} />}
              {step === 'age' && <AgeDeclare {...screenProps} />}
              {step === 'assurance' && <Assurance {...screenProps} />}
              {step === 'parentContact' && <ParentContact {...screenProps} />}
              {step === 'handoff' && <Handoff {...screenProps} />}
              {step === 'parentIntro' && <ParentIntro {...screenProps} />}
              {step === 'parentNotice' && <ParentNotice {...screenProps} />}
              {step === 'parentOtp' && <ParentOtp {...screenProps} />}
              {step === 'parentConsent' && <ParentConsent {...screenProps} />}
              {step === 'parentDone' && <ParentDone {...screenProps} />}
              {step === 'childActivated' && <ChildActivated {...screenProps} />}
              {step === 'childFeed' && <ChildFeed {...screenProps} />}
              {step === 'dashboard' && <Dashboard {...screenProps} />}
            </div>
            {toast && (
              <div className="toast"><I.Check style={{ color: '#4fe3d3' }} />{toast}</div>
            )}
          </div>
        </div>

        {/* ---------- RAIL ---------- */}
        <Rail step={step} phase={meta.phase} phases={PHASES} go={go} />
      </div>
    </div>
  )
}

function StatusBar({ dark }) {
  return (
    <div className={'statusbar' + (dark ? ' light' : '')}>
      <span>9:41</span>
      <div className="r">
        <I.Wifi /><I.Battery />
      </div>
    </div>
  )
}
