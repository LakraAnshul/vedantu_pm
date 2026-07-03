import { useState, useEffect } from 'react'
import * as I from './icons.jsx'

// Re-export the second half of the screen set so App.jsx can import
// every screen from a single module.
export {
  ParentConsent, ParentDone, ChildActivated, ChildFeed, Dashboard,
} from './screens2.jsx'

/* ============================================================
   i18n — English + Hindi (Schedule 8) to satisfy Sec 6(3).
   Only the parent-facing consent strings are fully localised
   (that is where the law bites hardest); UI chrome stays English.
   ============================================================ */
const T = {
  en: {
    noticeTitle: 'Before you decide',
    noticeSub: 'YouTube (India) — a Data Fiduciary under the DPDP Act, 2023',
    whatData: 'What data', whatDataV: 'Aarav’s account info, the videos he plays, and device/app basics needed to run the app safely.',
    purpose: 'Purpose', purposeV: 'To provide a safe YouTube experience for a child — without behavioural tracking or targeted ads.',
    rights: 'Your rights', rightsV: 'You can view, correct, erase this data and withdraw consent at any time — as easily as you give it.',
    complain: 'Grievance', complainV: 'Contact our Data Protection Officer, or complain to the Data Protection Board of India.',
    grant: 'Review consent choices', consentTitle: 'What do you allow?',
  },
  hi: {
    noticeTitle: 'निर्णय लेने से पहले',
    noticeSub: 'YouTube (भारत) — DPDP अधिनियम, 2023 के तहत एक डेटा फ़िड्यूशरी',
    whatData: 'कौन-सा डेटा', whatDataV: 'आरव की खाता जानकारी, चलाए गए वीडियो, और ऐप को सुरक्षित रूप से चलाने हेतु ज़रूरी डिवाइस/ऐप जानकारी।',
    purpose: 'उद्देश्य', purposeV: 'बच्चे के लिए एक सुरक्षित YouTube अनुभव — बिना व्यवहारिक ट्रैकिंग या टार्गेटेड विज्ञापन के।',
    rights: 'आपके अधिकार', rightsV: 'आप इस डेटा को देख, सुधार, मिटा सकते हैं और किसी भी समय सहमति वापस ले सकते हैं।',
    complain: 'शिकायत', complainV: 'हमारे डेटा प्रोटेक्शन ऑफ़िसर से संपर्क करें, या भारतीय डेटा संरक्षण बोर्ड में शिकायत करें।',
    grant: 'सहमति विकल्प देखें', consentTitle: 'आप किसकी अनुमति देते हैं?',
  },
}

/* ---------- small shared bits ---------- */
const Header = ({ onBack, title, right }) => (
  <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '4px 2px 16px' }}>
    {onBack && <button onClick={onBack} style={{ display: 'grid', placeItems: 'center', width: 34, height: 34, borderRadius: 10, background: 'var(--soft)' }}><I.ArrowLeft style={{ width: 18, height: 18, color: 'var(--s700)' }} /></button>}
    {title && <div style={{ fontWeight: 800, fontSize: 15, letterSpacing: '-.01em' }}>{title}</div>}
    <div style={{ flex: 1 }} />
    {right}
  </div>
)

const LangSwitch = ({ lang, setLang }) => (
  <div className="langRow">
    <button className={'langBtn' + (lang === 'en' ? ' act' : '')} onClick={() => setLang('en')}>English</button>
    <button className={'langBtn' + (lang === 'hi' ? ' act' : '')} onClick={() => setLang('hi')}>हिन्दी</button>
    <span className="chip" style={{ marginLeft: 'auto', alignSelf: 'center' }}><I.Globe />Sec 6(3)</span>
  </div>
)

/* ============================================================
   0 · SIGN IN  (child device, dark — mimics YouTube)
   ============================================================ */
export function SignIn({ go }) {
  return (
    <div className="pad screenFade" style={{ display: 'flex', flexDirection: 'column', height: '100%', color: '#fff' }}>
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', textAlign: 'center' }}>
        <div className="ytLogo" style={{ fontSize: 26, marginBottom: 28 }}>
          <span className="pl" style={{ width: 40, height: 28 }}><I.YtGlyph style={{ width: 18, height: 18, color: '#fff' }} /></span>
          <span style={{ color: '#fff' }}>YouTube</span>
        </div>
        <div style={{ fontSize: 21, fontWeight: 800, letterSpacing: '-.02em', marginBottom: 8 }}>Sign in to continue</div>
        <p style={{ color: 'var(--yt-gray)', fontSize: 13.5, lineHeight: 1.5, maxWidth: 260, marginBottom: 26 }}>
          A new sign-in on this device. India accounts are now checked for age under the DPDP Act.
        </p>
        <div style={{ width: '100%' }}>
          <button className="btn" style={{ background: '#fff', color: '#0f0f0f', marginBottom: 12 }} onClick={() => go('age')}>
            <span style={{ display: 'grid', placeItems: 'center', width: 20, height: 20, borderRadius: 5, background: 'linear-gradient(135deg,#4285F4,#EA4335)' }} />
            Continue with Google
          </button>
          <button className="btn btn-ghost" style={{ background: 'rgba(255,255,255,.08)', color: '#fff', border: '1px solid rgba(255,255,255,.16)' }} onClick={() => go('age')}>
            Use email or phone
          </button>
        </div>
      </div>
      <div className="chip" style={{ alignSelf: 'center', background: 'rgba(255,255,255,.07)', color: '#9aa2b8', marginBottom: 6 }}>
        <I.ShieldCheck style={{ color: '#4fe3d3' }} />DPDP age-check enabled · India
      </div>
    </div>
  )
}

/* ============================================================
   1 · AGE DECLARATION
   ============================================================ */
export function AgeDeclare({ go, lang, setLang }) {
  const [dob, setDob] = useState({ d: '', m: '', y: '' })
  const valid = dob.d && dob.m && dob.y && dob.y.length === 4
  const age = valid ? computeAge(dob) : null

  return (
    <div className="pad screenFade">
      <Header title="Set up your account" right={<span className="chip"><I.Lock />Private</span>} />
      <LangSwitch lang={lang} setLang={setLang} />
      <div style={{ marginTop: 18 }}>
        <div className="h1">What’s your date of birth?</div>
        <p className="muted" style={{ marginTop: 8 }}>
          We ask once to keep younger users safe. If you’re 18 or older, you continue as normal — nothing changes.
        </p>
      </div>

      <div className="card" style={{ marginTop: 20 }}>
        <div className="field" style={{ marginBottom: 0 }}>
          <label>Date of birth</label>
          <div className="inputrow">
            <input className="input" style={{ textAlign: 'center', flex: '1 1 0', minWidth: 0 }} placeholder="DD" maxLength={2} inputMode="numeric"
              value={dob.d} onChange={e => setDob({ ...dob, d: e.target.value.replace(/\D/g, '') })} />
            <input className="input" style={{ textAlign: 'center', flex: '1 1 0', minWidth: 0 }} placeholder="MM" maxLength={2} inputMode="numeric"
              value={dob.m} onChange={e => setDob({ ...dob, m: e.target.value.replace(/\D/g, '') })} />
            <input className="input" style={{ textAlign: 'center', flex: '2.2 1 0', minWidth: 0, letterSpacing: '.14em' }} placeholder="YYYY" maxLength={4} inputMode="numeric"
              value={dob.y} onChange={e => setDob({ ...dob, y: e.target.value.replace(/\D/g, '') })} />
          </div>
        </div>
        {age !== null && (
          <div className={'card ' + (age < 18 ? 'red' : 'safe')} style={{ marginTop: 14, padding: 13, display: 'flex', gap: 10, alignItems: 'center' }}>
            {age < 18
              ? <><I.Shield style={{ width: 18, height: 18, color: 'var(--red600)' }} /><span style={{ fontSize: 12.5, fontWeight: 600, color: 'var(--s700)' }}>Under 18 — we’ll ask a parent to set things up. <b>You stay protected.</b></span></>
              : <><I.Check style={{ width: 18, height: 18, color: 'var(--safe600)' }} /><span style={{ fontSize: 12.5, fontWeight: 600, color: 'var(--s700)' }}>18 or older — you’re all set, no extra steps.</span></>}
          </div>
        )}
      </div>

      <div style={{ marginTop: 10 }}>
        <p className="tiny" style={{ marginBottom: 14 }}>
          For this demo, try a year like <b>2012</b> to walk the child path. Your birth date is used only to determine age (Sec 6(1) — data minimisation).
        </p>
        <button className="btn btn-primary" disabled={!valid} onClick={() => go(age < 18 ? 'assurance' : 'age')}>
          Continue<I.Chevron />
        </button>
      </div>
    </div>
  )
}

function computeAge({ d, m, y }) {
  // demo-only, no Date.now dependency needed for correctness of branch:
  const year = parseInt(y, 10)
  const ref = 2026
  let age = ref - year
  return age
}

/* ============================================================
   1b · AGE ASSURANCE (tiered)
   ============================================================ */
export function Assurance({ go }) {
  const [method, setMethod] = useState('parent')
  const methods = [
    { id: 'parent', icon: <I.Users />, t: 'Ask a parent to verify', d: 'Recommended — lightest touch, no documents. A parent confirms on their phone.', tag: 'Least data', tone: 'safe' },
    { id: 'estimate', icon: <I.Sparkle />, t: 'Privacy-preserving age estimate', d: 'An on-device check estimates age band. No image is stored or uploaded.', tag: 'On-device', tone: '' },
    { id: 'id', icon: <I.FileText />, t: 'Verify with DigiLocker', d: 'Strongest assurance. Use only if the above don’t work — more data than needed.', tag: 'Most data', tone: 'amber' },
  ]
  return (
    <div className="pad screenFade">
      <Header onBack={() => go('age')} title="Confirm your age" />
      <div className="h1">Choose how to confirm</div>
      <p className="muted" style={{ marginTop: 8 }}>
        We pick the <b>lightest method that works</b> — collecting no more than we need (Sec 6(1)). You control which one.
      </p>

      <div style={{ marginTop: 18, display: 'flex', flexDirection: 'column', gap: 11 }}>
        {methods.map(m => (
          <button key={m.id} onClick={() => setMethod(m.id)}
            className={'card' + (method === m.id ? '' : ' soft')}
            style={{ textAlign: 'left', display: 'flex', gap: 13, alignItems: 'flex-start', padding: 15, border: method === m.id ? '1.8px solid var(--ink)' : '1px solid var(--line)', transition: '.15s' }}>
            <span style={{ flex: '0 0 auto', width: 38, height: 38, borderRadius: 11, display: 'grid', placeItems: 'center', background: m.tone === 'safe' ? 'var(--safetint)' : m.tone === 'amber' ? 'var(--ambertint)' : 'var(--soft)', color: m.tone === 'safe' ? 'var(--safe600)' : m.tone === 'amber' ? '#B45309' : 'var(--s600)' }}>
              {m.icon}
            </span>
            <div style={{ flex: 1 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <span style={{ fontSize: 14, fontWeight: 700, color: 'var(--ink)' }}>{m.t}</span>
              </div>
              <div style={{ fontSize: 12, color: 'var(--s500)', lineHeight: 1.45, marginTop: 3 }}>{m.d}</div>
              <span className={'chip ' + (m.tone === 'safe' ? 'safe' : m.tone === 'amber' ? 'amber' : '')} style={{ marginTop: 8 }}>{m.tag}</span>
            </div>
            <span style={{ flex: '0 0 auto', width: 22, height: 22, borderRadius: '50%', border: method === m.id ? '7px solid var(--ink)' : '2px solid var(--s300)', transition: '.15s' }} />
          </button>
        ))}
      </div>

      <button className="btn btn-primary" style={{ marginTop: 18 }} onClick={() => go('parentContact')}>
        Continue<I.Chevron />
      </button>
    </div>
  )
}

/* ============================================================
   2 · PARENT CONTACT (child nominates guardian)
   ============================================================ */
export function ParentContact({ go }) {
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const valid = name.trim().length > 1 && phone.replace(/\D/g, '').length === 10
  return (
    <div className="pad screenFade">
      <Header onBack={() => go('assurance')} title="Ask a parent" />
      <div style={{ width: 54, height: 54, borderRadius: 16, background: 'var(--safetint)', display: 'grid', placeItems: 'center', marginBottom: 16 }}>
        <I.Users style={{ width: 26, height: 26, color: 'var(--safe600)' }} />
      </div>
      <div className="h1">Who is your parent or guardian?</div>
      <p className="muted" style={{ marginTop: 8 }}>
        Because you’re under 18, a parent sets up your account and decides what’s allowed. <b>You won’t give consent yourself</b> — they will (Sec 9(1)).
      </p>

      <div className="card" style={{ marginTop: 18 }}>
        <div className="field">
          <label>Parent / guardian name</label>
          <input className="input" placeholder="e.g. Priya Sharma" value={name} onChange={e => setName(e.target.value)} />
        </div>
        <div className="field" style={{ marginBottom: 0 }}>
          <label>Their mobile number</label>
          <div className="inputrow">
            <div className="input" style={{ flex: '0 0 62px', display: 'grid', placeItems: 'center', background: 'var(--soft)', fontWeight: 700, color: 'var(--s600)' }}>+91</div>
            <input className="input" placeholder="10-digit number" inputMode="numeric" maxLength={10} value={phone} onChange={e => setPhone(e.target.value.replace(/\D/g, ''))} />
          </div>
        </div>
      </div>

      <div className="card soft" style={{ marginTop: 12, display: 'flex', gap: 10, alignItems: 'flex-start', padding: 13 }}>
        <I.Info style={{ width: 16, height: 16, color: 'var(--s400)', flex: '0 0 auto', marginTop: 1 }} />
        <span className="tiny">We’ll send them a request. Until they approve, your account stays paused — <b>we don’t track anything</b> in the meantime (Sec 8(7)).</span>
      </div>

      <button className="btn btn-primary" style={{ marginTop: 18 }} disabled={!valid} onClick={() => go('handoff')}>
        Send request to parent<I.Chevron />
      </button>
    </div>
  )
}

/* ============================================================
   2b · HAND-OFF (waiting state on child device)
   ============================================================ */
export function Handoff({ go }) {
  return (
    <div className="pad screenFade" style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <Header title="Request sent" />
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', textAlign: 'center', gap: 18 }}>
        <div style={{ position: 'relative' }}>
          <div className="burst"><I.Bell style={{ stroke: '#fff', width: 40, height: 40 }} /></div>
        </div>
        <div>
          <div className="h1" style={{ marginBottom: 8 }}>Waiting for Priya to approve</div>
          <p className="muted" style={{ maxWidth: 270 }}>
            We’ve sent a secure request to your parent’s phone. Your account is <b>paused</b> until they set your permissions.
          </p>
        </div>
        <div className="card soft" style={{ width: '100%', padding: 14, textAlign: 'left', display: 'flex', gap: 11, alignItems: 'center' }}>
          <div className="safeBadge"><I.Lock />No-processing hold</div>
          <span className="tiny">Nothing about you is collected or used right now.</span>
        </div>
      </div>
      <div className="card" style={{ padding: 14, background: 'var(--ink)', color: '#fff', border: 'none' }}>
        <div style={{ fontSize: 11.5, color: '#9aa2b8', fontWeight: 600, marginBottom: 10, display: 'flex', alignItems: 'center', gap: 7 }}>
          <I.Phone style={{ width: 14, height: 14 }} />DEMO · switch to the parent’s phone
        </div>
        <button className="btn btn-safe" onClick={() => go('parentIntro')}>
          Open Priya’s device<I.Chevron />
        </button>
      </div>
    </div>
  )
}

/* ============================================================
   3 · PARENT INTRO (notification on parent phone)
   ============================================================ */
export function ParentIntro({ go }) {
  return (
    <div className="pad screenFade" style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 9, padding: '2px 2px 18px' }}>
        <span className="deviceTag parent" style={{ fontSize: 11 }}><I.Users />Priya’s phone</span>
        <div style={{ flex: 1 }} />
        <span className="chip safe"><I.ShieldCheck />Verified request</span>
      </div>

      {/* push notification card */}
      <div className="card" style={{ padding: 15, display: 'flex', gap: 12, alignItems: 'flex-start', marginBottom: 20, animation: 'fadeUp .4s ease both' }}>
        <span className="logo" style={{ width: 38, height: 38, borderRadius: 10, background: 'var(--red)', display: 'grid', placeItems: 'center', flex: '0 0 auto' }}>
          <I.YtGlyph style={{ width: 18, height: 18, color: '#fff' }} />
        </span>
        <div>
          <div style={{ fontSize: 13.5, fontWeight: 700 }}>YouTube · Family</div>
          <div style={{ fontSize: 12.5, color: 'var(--s600)', lineHeight: 1.4, marginTop: 2 }}>
            Aarav (13) wants to use YouTube. As his guardian, please review and set his permissions.
          </div>
          <div className="tiny" style={{ marginTop: 6 }}>now · tap to review</div>
        </div>
      </div>

      <div style={{ flex: 1 }}>
        <div className="h1">You’re in control of Aarav’s account</div>
        <p className="muted" style={{ marginTop: 10 }}>
          Under India’s DPDP Act, a parent must give <b>verifiable consent</b> before a child’s data is processed. We’ll show you exactly what’s collected and why — then you decide, purpose by purpose.
        </p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 18 }}>
          {[
            [<I.FileText />, 'First, a plain-language notice', 'Sec 5'],
            [<I.Lock />, 'Then verify it’s really you', 'Sec 9(1)'],
            [<I.Sliders />, 'Then choose what’s allowed', 'Sec 6(1)'],
          ].map(([ic, t, sec], i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <span style={{ width: 34, height: 34, borderRadius: 10, background: 'var(--soft)', display: 'grid', placeItems: 'center', color: 'var(--s600)', flex: '0 0 auto' }}>{ic}</span>
              <span style={{ fontSize: 13.5, fontWeight: 600, color: 'var(--s700)', flex: 1 }}>{t}</span>
              <span className="chip">{sec}</span>
            </div>
          ))}
        </div>
      </div>

      <button className="btn btn-primary" style={{ marginTop: 20 }} onClick={() => go('parentNotice')}>
        Review the request<I.Chevron />
      </button>
    </div>
  )
}

/* ============================================================
   3b · PARENT NOTICE  (Sec 5 — notice precedes consent)
   ============================================================ */
export function ParentNotice({ go, lang, setLang }) {
  const t = T[lang]
  const rows = [
    [<I.FileText />, t.whatData, t.whatDataV],
    [<I.Heart />, t.purpose, t.purposeV],
    [<I.Sliders />, t.rights, t.rightsV],
    [<I.Bell />, t.complain, t.complainV],
  ]
  return (
    <div className="pad screenFade">
      <Header onBack={() => go('parentIntro')} title={t.noticeTitle} right={<span className="chip">Sec 5</span>} />
      <LangSwitch lang={lang} setLang={setLang} />

      <div className="card safe" style={{ marginTop: 16, padding: 15, display: 'flex', gap: 11, alignItems: 'center' }}>
        <I.ShieldCheck style={{ width: 22, height: 22, color: 'var(--safe600)', flex: '0 0 auto' }} />
        <div>
          <div style={{ fontSize: 13.5, fontWeight: 800, color: 'var(--safe700)' }}>{t.noticeSub}</div>
        </div>
      </div>

      <div style={{ marginTop: 8 }}>
        {rows.map(([ic, k, v], i) => (
          <div key={i} style={{ display: 'flex', gap: 13, padding: '15px 2px', borderBottom: i < rows.length - 1 ? '1px solid var(--line2)' : 'none' }}>
            <span style={{ width: 36, height: 36, borderRadius: 10, background: 'var(--soft)', display: 'grid', placeItems: 'center', color: 'var(--s600)', flex: '0 0 auto' }}>{ic}</span>
            <div>
              <div style={{ fontSize: 13.5, fontWeight: 700, color: 'var(--ink)' }}>{k}</div>
              <div style={{ fontSize: 12.5, color: 'var(--s500)', lineHeight: 1.5, marginTop: 3 }}>{v}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="card soft" style={{ marginTop: 8, padding: 12, display: 'flex', gap: 9, alignItems: 'center' }}>
        <I.Info style={{ width: 15, height: 15, color: 'var(--s400)', flex: '0 0 auto' }} />
        <span className="tiny">This notice comes <b>before</b> we ask for consent — a requirement of Sec 5(1). Contact: dpo@youtube-india.example</span>
      </div>

      <button className="btn btn-primary" style={{ marginTop: 16 }} onClick={() => go('parentOtp')}>
        {t.grant}<I.Chevron />
      </button>
    </div>
  )
}

/* ============================================================
   3c · PARENT OTP  (verifiable consent — Sec 9(1))
   ============================================================ */
export function ParentOtp({ go, flash }) {
  const [code, setCode] = useState('')
  const filled = code.length
  const keys = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '', '0', 'del']

  const press = (k) => {
    if (k === 'del') return setCode(c => c.slice(0, -1))
    if (k === '' || code.length >= 4) return
    const next = code + k
    setCode(next)
    if (next.length === 4) setTimeout(() => go('parentConsent'), 420)
  }

  return (
    <div className="pad screenFade" style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <Header onBack={() => go('parentNotice')} title="Verify it’s you" right={<span className="chip safe"><I.Lock />Sec 9(1)</span>} />
      <div style={{ textAlign: 'center', marginTop: 6 }}>
        <div style={{ width: 54, height: 54, borderRadius: 16, background: 'var(--safetint)', display: 'grid', placeItems: 'center', margin: '0 auto 14px' }}>
          <I.Lock style={{ width: 24, height: 24, color: 'var(--safe600)' }} />
        </div>
        <div className="h1">Enter the code we sent</div>
        <p className="muted" style={{ marginTop: 8 }}>Sent to <b>+91 •••• •• 4472</b>. This proves the consent is genuinely yours — what makes it <b>verifiable</b>.</p>
      </div>

      <div className="otp" style={{ marginTop: 22 }}>
        {[0, 1, 2, 3].map(i => (
          <div key={i} className={'d' + (i < filled ? ' fill' : '')}>{code[i] ? '•' : ''}</div>
        ))}
      </div>
      <button className="tiny" style={{ margin: '4px auto 0', color: 'var(--safe600)', fontWeight: 700 }} onClick={() => flash('Demo code: tap any 4 digits')}>Didn’t get a code?</button>

      <div style={{ flex: 1 }} />
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 10 }}>
        {keys.map((k, i) => (
          <button key={i} disabled={k === ''} onClick={() => press(k)}
            style={{ height: 54, borderRadius: 14, fontSize: 21, fontWeight: 700, fontFamily: 'var(--mono)', background: k === '' ? 'transparent' : 'var(--soft)', color: 'var(--ink)', display: 'grid', placeItems: 'center' }}>
            {k === 'del' ? <I.ArrowLeft style={{ width: 20, height: 20 }} /> : k}
          </button>
        ))}
      </div>
      <p className="tiny" style={{ textAlign: 'center', marginTop: 12 }}>Tap any 4 digits to continue the demo.</p>
    </div>
  )
}
