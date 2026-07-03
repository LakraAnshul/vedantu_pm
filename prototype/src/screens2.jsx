import { useState, useEffect } from 'react'
import * as I from './icons.jsx'

const Header = ({ onBack, title, right }) => (
  <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '4px 2px 16px' }}>
    {onBack && <button onClick={onBack} style={{ display: 'grid', placeItems: 'center', width: 34, height: 34, borderRadius: 10, background: 'var(--soft)' }}><I.ArrowLeft style={{ width: 18, height: 18, color: 'var(--s700)' }} /></button>}
    {title && <div style={{ fontWeight: 800, fontSize: 15, letterSpacing: '-.01em' }}>{title}</div>}
    <div style={{ flex: 1 }} />
    {right}
  </div>
)

/* ============================================================
   3d · PARENT CONSENT — granular, unbundled (Sec 6(1), Sec 9(3))
   ============================================================ */
export function ParentConsent({ go, consents, setConsents }) {
  // Sec 9(3) items are prohibited for a child — shown as permanently OFF & locked.
  const allowed = [
    { key: 'core', locked: 'on', icon: <I.ShieldCheck />, t: 'Run a safe YouTube for Aarav', d: 'Account basics needed to provide the service. Required.', sec: 'Sec 7' },
    { key: 'history', icon: <I.Clock />, t: 'Remember watch history on this device', d: 'Helps him resume videos. Stored on-device, not used to profile him.', sec: 'Sec 6(1)' },
    { key: 'notify', icon: <I.Bell />, t: 'Send me safety & activity notices', d: 'Occasional updates about Aarav’s account to your phone.', sec: 'Sec 5' },
  ]
  const blocked = [
    { icon: <I.Sparkle />, t: 'Personalised recommendations', d: 'Behavioural profiling to auto-pick videos.', sec: 'Sec 9(3)' },
    { icon: <I.Compass />, t: 'Targeted / personalised ads', d: 'Ads based on who Aarav is or what he watches.', sec: 'Sec 9(3)' },
  ]
  const toggle = (k) => setConsents(c => ({ ...c, [k]: !c[k] }))

  return (
    <div className="pad screenFade">
      <Header onBack={() => go('parentNotice')} title="What do you allow?" right={<span className="chip safe">Verified</span>} />
      <p className="muted" style={{ marginBottom: 4 }}>
        Each choice is <b>separate</b> — never bundled (Sec 6(1)). You can change any of these later in one tap.
      </p>

      <div style={{ fontSize: 11, fontWeight: 800, letterSpacing: '.06em', color: 'var(--s400)', textTransform: 'uppercase', margin: '18px 0 6px' }}>You decide</div>
      <div className="card" style={{ padding: '2px 16px' }}>
        {allowed.map(it => (
          <div className="consentRow" key={it.key}>
            <span style={{ width: 34, height: 34, borderRadius: 10, background: 'var(--soft)', display: 'grid', placeItems: 'center', color: 'var(--s600)', flex: '0 0 auto' }}>{it.icon}</span>
            <div className="meta">
              <div className="t">{it.t} <span className="chip" style={{ fontSize: 10 }}>{it.sec}</span></div>
              <div className="d">{it.d}</div>
            </div>
            {it.locked === 'on'
              ? <span className="tg locked on" title="Required" />
              : <button className={'tg' + (consents[it.key] ? ' on' : '')} onClick={() => toggle(it.key)} aria-label={it.t} />}
          </div>
        ))}
      </div>

      <div style={{ fontSize: 11, fontWeight: 800, letterSpacing: '.06em', color: 'var(--red600)', textTransform: 'uppercase', margin: '18px 0 6px', display: 'flex', alignItems: 'center', gap: 6 }}>
        <I.Ban style={{ width: 13, height: 13 }} />Not allowed for a child — by law
      </div>
      <div className="card red" style={{ padding: '2px 16px' }}>
        {blocked.map((it, i) => (
          <div className="consentRow" key={i} style={{ opacity: .85 }}>
            <span style={{ width: 34, height: 34, borderRadius: 10, background: '#fff', display: 'grid', placeItems: 'center', color: 'var(--red600)', flex: '0 0 auto' }}>{it.icon}</span>
            <div className="meta">
              <div className="t" style={{ color: 'var(--s700)' }}>{it.t} <span className="chip red" style={{ fontSize: 10 }}>{it.sec}</span></div>
              <div className="d">{it.d}</div>
            </div>
            <span className="tg locked off" title="Prohibited for children" />
          </div>
        ))}
      </div>
      <p className="tiny" style={{ marginTop: 10 }}>
        These stay <b>off permanently</b> for Aarav. Sec 9(3) prohibits behavioural monitoring and targeted advertising directed at children — it isn’t a setting we’re allowed to turn on.
      </p>

      <button className="btn btn-safe" style={{ marginTop: 14 }} onClick={() => go('parentDone')}>
        <I.ShieldCheck />Grant consent
      </button>
      <p className="tiny" style={{ textAlign: 'center', marginTop: 10 }}>By tapping Grant, you confirm you’re Aarav’s parent/guardian and consent to the choices above.</p>
    </div>
  )
}

/* ============================================================
   3e · PARENT DONE — consent logged & provable (Sec 6(10))
   ============================================================ */
export function ParentDone({ go }) {
  return (
    <div className="pad screenFade" style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', textAlign: 'center', gap: 18 }}>
        <div className="burst"><I.Check /></div>
        <div>
          <div className="h1" style={{ marginBottom: 8 }}>Consent granted & recorded</div>
          <p className="muted" style={{ maxWidth: 280 }}>
            Aarav’s account is now active in <b>Child-Safe Mode</b>. Your decision is logged so it can be proven if ever asked (Sec 6(10)).
          </p>
        </div>

        <div className="card" style={{ width: '100%', textAlign: 'left', padding: 16 }}>
          <div style={{ fontSize: 11, fontWeight: 800, letterSpacing: '.06em', color: 'var(--s400)', textTransform: 'uppercase', marginBottom: 12, display: 'flex', alignItems: 'center', gap: 7 }}>
            <I.FileText style={{ width: 14, height: 14 }} />Consent receipt
          </div>
          <div className="dl">
            <div className="r"><span className="k">Consenter</span><span className="v">Priya S. (guardian)</span></div>
            <div className="r"><span className="k">Verified via</span><span className="v">OTP · +91••4472</span></div>
            <div className="r"><span className="k">Notice version</span><span className="v">v2.3 · EN/HI</span></div>
            <div className="r"><span className="k">Reference</span><span className="v">GM-7F3A-2026</span></div>
            <div className="r"><span className="k">Status</span><span className="v" style={{ color: 'var(--safe600)' }}>● Active</span></div>
          </div>
        </div>
      </div>

      <div className="card" style={{ padding: 14, background: 'var(--ink)', color: '#fff', border: 'none' }}>
        <div style={{ fontSize: 11.5, color: '#9aa2b8', fontWeight: 600, marginBottom: 10, display: 'flex', alignItems: 'center', gap: 7 }}>
          <I.Phone style={{ width: 14, height: 14 }} />DEMO · back to Aarav’s phone
        </div>
        <button className="btn btn-safe" onClick={() => go('childActivated')}>See Aarav’s experience<I.Chevron /></button>
      </div>
    </div>
  )
}

/* ============================================================
   4 · CHILD ACTIVATED — safe mode turns on
   ============================================================ */
export function ChildActivated({ go }) {
  return (
    <div className="pad screenFade" style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <Header title="You’re all set" />
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', textAlign: 'center', gap: 18 }}>
        <div className="burst" style={{ background: 'linear-gradient(135deg,#0FB5A6,#0A8F84)' }}><I.Shield style={{ stroke: '#fff' }} /></div>
        <div>
          <div className="h1" style={{ marginBottom: 8 }}>Child-Safe Mode is on</div>
          <p className="muted" style={{ maxWidth: 280 }}>Your parent set this up. You’ve got YouTube — just the safe version.</p>
        </div>
        <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: 10 }}>
          {[
            [<I.Ban />, 'No behavioural tracking', 'We don’t build a profile of you', 'red'],
            [<I.Ban />, 'No targeted ads', 'Ads match the video, not you', 'red'],
            [<I.Check />, 'Recommendations by topic', 'Based on what you choose to follow', 'safe'],
            [<I.Check />, 'Search & subscriptions work', 'Your channels, your playlists', 'safe'],
          ].map(([ic, t, d, tone], i) => (
            <div key={i} className={'card ' + (tone === 'red' ? '' : 'safe')} style={{ padding: 13, display: 'flex', gap: 11, alignItems: 'center', textAlign: 'left' }}>
              <span style={{ width: 32, height: 32, borderRadius: 9, display: 'grid', placeItems: 'center', flex: '0 0 auto', background: tone === 'red' ? 'var(--redtint)' : 'var(--safetint)', color: tone === 'red' ? 'var(--red600)' : 'var(--safe600)' }}>{ic}</span>
              <div>
                <div style={{ fontSize: 13.5, fontWeight: 700, color: 'var(--ink)' }}>{t}</div>
                <div style={{ fontSize: 11.5, color: 'var(--s500)' }}>{d}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <button className="btn btn-primary" style={{ marginTop: 16 }} onClick={() => go('childFeed')}>Start watching<I.Play style={{ width: 15, height: 15 }} /></button>
      <button className="btn btn-ghost" style={{ marginTop: 10 }} onClick={() => go('dashboard')}><I.ShieldCheck style={{ width: 15, height: 15 }} />Open parent controls &amp; rights</button>
    </div>
  )
}

/* ============================================================
   4b · CHILD FEED — the safe YouTube (dark chrome)
   ============================================================ */
export function ChildFeed({ go }) {
  const vids = [
    { t: 'Photosynthesis explained in 6 minutes', ch: 'ExamReady Class 8', chc: '#7C3AED', sub: 'ExamReady · 1.2M views', dur: '6:04', why: 'Because you follow Science', grad: 'linear-gradient(135deg,#134E4A,#0F766E)' },
    { t: 'Lo-fi beats to study to 📚', ch: 'ChilledCow India', chc: '#DB2777', sub: 'Music · 4.8M views', dur: '1:59:00', why: 'From a channel you subscribe to', grad: 'linear-gradient(135deg,#3730A3,#6D28D9)' },
    { t: 'How rockets actually reach orbit', ch: 'SpaceBasics', chc: '#2563EB', sub: 'SpaceBasics · 890K views', dur: '10:22', why: 'Popular in Science today', grad: 'linear-gradient(135deg,#0C4A6E,#0369A1)' },
  ]
  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', background: 'var(--yt-dark)' }}>
      {/* top */}
      <div className="ytTop">
        <div className="ytLogo"><span className="pl"><I.YtGlyph style={{ color: '#fff' }} /></span>YouTube</div>
        <div className="icons">
          <I.Bell /><I.Search />
          <span className="av">A</span>
        </div>
      </div>
      {/* safe badge banner — tappable → parent dashboard */}
      <button onClick={() => go('dashboard')} style={{ width: 'calc(100% - 32px)', margin: '2px 16px 8px', background: 'linear-gradient(90deg,rgba(15,181,166,.18),rgba(15,181,166,.05))', border: '1px solid rgba(15,181,166,.32)', borderRadius: 11, padding: '10px 12px', display: 'flex', alignItems: 'center', gap: 9, textAlign: 'left' }}>
        <span className="safeBadge" style={{ background: 'transparent', padding: 0, color: '#4fe3d3' }}><I.ShieldCheck />Child-Safe Mode</span>
        <span style={{ fontSize: 11.5, color: '#7fe9dc', marginLeft: 'auto', fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: 3 }}>Parent controls<I.Chevron style={{ width: 13, height: 13 }} /></span>
      </button>
      {/* chips */}
      <div className="ytChips">
        <span className="ytChip safe"><I.Sliders style={{ width: 12, height: 12 }} />Safe</span>
        <span className="ytChip act">All</span>
        <span className="ytChip">Subscriptions</span>
        <span className="ytChip">Science</span>
        <span className="ytChip">Music</span>
        <span className="ytChip">Gaming</span>
      </div>

      <div className="body" style={{ padding: '4px 16px 16px' }}>
        {vids.map((v, i) => (
          <div className="vcard" key={i}>
            <div className="vthumb" style={{ background: v.grad }}>
              <span className="play"><I.Play /></span>
              <span className="dur">{v.dur}</span>
            </div>
            <div className="vmeta">
              <span className="ch" style={{ background: v.chc }}>{v.ch[0]}</span>
              <div className="info">
                <div className="tt">{v.t}</div>
                <div className="sub">{v.sub}</div>
                <span className="whyChip"><I.Info />{v.why}</span>
              </div>
            </div>
          </div>
        ))}

        {/* contextual ad */}
        <div className="ctxAd">
          <div className="lbl"><span>Ad · matched to this topic, not to Aarav</span><span className="tag">Contextual</span></div>
          <div style={{ display: 'flex', gap: 11, alignItems: 'center' }}>
            <div style={{ width: 54, height: 54, borderRadius: 10, background: 'linear-gradient(135deg,#F59E0B,#D97706)', flex: '0 0 auto', display: 'grid', placeItems: 'center' }}><I.FileText style={{ color: '#fff', width: 22, height: 22 }} /></div>
            <div>
              <div style={{ fontSize: 13, fontWeight: 600, color: '#fff' }}>NCERT Class 8 Science Workbook</div>
              <div style={{ fontSize: 11.5, color: 'var(--yt-gray)', marginTop: 2 }}>Shown because this video is about science — no personal data used.</div>
            </div>
          </div>
        </div>
      </div>

      {/* bottom nav */}
      <div className="ytNav">
        <div className="n act"><I.Home /><span>Home</span></div>
        <div className="n"><I.Compass /><span>Explore</span></div>
        <div className="n"><I.PlusCircle style={{ width: 26, height: 26 }} /><span></span></div>
        <div className="n"><I.Library /><span>Library</span></div>
        <button className="n" onClick={() => go('dashboard')} style={{ color: '#4fe3d3' }}><I.ShieldCheck /><span>Parent</span></button>
      </div>
    </div>
  )
}

/* ============================================================
   5 · PARENT DASHBOARD — rights & withdrawal (Sec 6(4), Sec 11–13, Sec 8(7))
   ============================================================ */
export function Dashboard({ go, consents, setConsents, flash }) {
  const [tab, setTab] = useState('controls')
  const withdrawAll = () => {
    setConsents(c => ({ ...c, history: false, notify: false }))
    flash('Consent withdrawn · data queued for erasure (Sec 8(7))')
  }
  const toggle = (k) => {
    setConsents(c => ({ ...c, [k]: !c[k] }))
    flash(consents[k] ? 'Turned off · will stop & erase (Sec 6(4))' : 'Turned on')
  }

  return (
    <div className="pad screenFade" style={{ paddingBottom: 8 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '2px 2px 14px' }}>
        <button onClick={() => go('childFeed')} style={{ display: 'grid', placeItems: 'center', width: 34, height: 34, borderRadius: 10, background: 'var(--soft)' }}><I.ArrowLeft style={{ width: 18, height: 18, color: 'var(--s700)' }} /></button>
        <div>
          <div style={{ fontWeight: 800, fontSize: 16 }}>Family Center</div>
          <div className="tiny">Aarav’s account · you’re the guardian</div>
        </div>
        <div style={{ flex: 1 }} />
        <span className="safeBadge"><I.ShieldCheck />Compliant</span>
      </div>

      {/* tabs */}
      <div style={{ display: 'flex', gap: 6, background: 'var(--soft)', padding: 4, borderRadius: 12, marginBottom: 16 }}>
        {[['controls', 'Controls'], ['data', 'Data & rights'], ['help', 'Help']].map(([id, label]) => (
          <button key={id} onClick={() => setTab(id)}
            style={{ flex: 1, padding: '9px 0', borderRadius: 9, fontSize: 12.5, fontWeight: 700, background: tab === id ? '#fff' : 'transparent', color: tab === id ? 'var(--ink)' : 'var(--s500)', boxShadow: tab === id ? 'var(--sh1)' : 'none' }}>
            {label}
          </button>
        ))}
      </div>

      {tab === 'controls' && (
        <div className="screenFade">
          <div className="card" style={{ padding: '2px 16px' }}>
            <div className="consentRow">
              <span style={{ width: 34, height: 34, borderRadius: 10, background: 'var(--soft)', display: 'grid', placeItems: 'center', color: 'var(--s600)', flex: '0 0 auto' }}><I.Clock /></span>
              <div className="meta"><div className="t">Watch history</div><div className="d">Remember where he left off</div></div>
              <button className={'tg' + (consents.history ? ' on' : '')} onClick={() => toggle('history')} />
            </div>
            <div className="consentRow">
              <span style={{ width: 34, height: 34, borderRadius: 10, background: 'var(--soft)', display: 'grid', placeItems: 'center', color: 'var(--s600)', flex: '0 0 auto' }}><I.Bell /></span>
              <div className="meta"><div className="t">Safety & activity notices</div><div className="d">Updates to your phone</div></div>
              <button className={'tg' + (consents.notify ? ' on' : '')} onClick={() => toggle('notify')} />
            </div>
          </div>

          <div className="card red" style={{ marginTop: 12, padding: '2px 16px' }}>
            <div className="consentRow">
              <span style={{ width: 34, height: 34, borderRadius: 10, background: '#fff', display: 'grid', placeItems: 'center', color: 'var(--red600)', flex: '0 0 auto' }}><I.Ban /></span>
              <div className="meta"><div className="t" style={{ color: 'var(--s700)' }}>Behavioural tracking & targeted ads</div><div className="d">Prohibited for children · Sec 9(3)</div></div>
              <span className="tg locked off" />
            </div>
          </div>

          <p className="tiny" style={{ margin: '12px 2px' }}>
            Turning a control off <b>stops processing and erases</b> the related data (Sec 6(4), Sec 8(7)). Withdrawal is as easy as granting — that’s the law.
          </p>
          <button className="btn btn-ghost" style={{ color: 'var(--red600)', borderColor: '#FBD3DA', background: 'var(--redtint)' }} onClick={withdrawAll}>
            <I.Trash />Withdraw all optional consent
          </button>
        </div>
      )}

      {tab === 'data' && (
        <div className="screenFade">
          <div className="card">
            <div style={{ fontSize: 11, fontWeight: 800, letterSpacing: '.06em', color: 'var(--s400)', textTransform: 'uppercase', marginBottom: 12 }}>What we hold on Aarav</div>
            <div className="dl">
              <div className="r"><span className="k">Account basics</span><span className="v">Name, age band</span></div>
              <div className="r"><span className="k">Watch history</span><span className="v">{consents.history ? 'On-device' : 'Not stored'}</span></div>
              <div className="r"><span className="k">Behavioural profile</span><span className="v" style={{ color: 'var(--safe600)' }}>None</span></div>
              <div className="r"><span className="k">Ad profile</span><span className="v" style={{ color: 'var(--safe600)' }}>None</span></div>
              <div className="r"><span className="k">Shared with 3rd parties</span><span className="v" style={{ color: 'var(--safe600)' }}>None</span></div>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 12 }}>
            {[
              [<I.Download />, 'Download his data', 'A copy of everything we hold', 'Sec 11', () => flash('Export requested · ready in 24h')],
              [<I.Sliders />, 'Correct information', 'Fix his name or details', 'Sec 12', () => flash('Correction form opened')],
              [<I.Trash />, 'Delete all his data', 'Erase the account & all data', 'Sec 12(3)', () => flash('Deletion scheduled · processors notified (Sec 8(7)(b))')],
            ].map(([ic, t, d, sec, fn], i) => (
              <button key={i} onClick={fn} className="card" style={{ display: 'flex', gap: 12, alignItems: 'center', textAlign: 'left', padding: 14 }}>
                <span style={{ width: 34, height: 34, borderRadius: 10, background: 'var(--soft)', display: 'grid', placeItems: 'center', color: 'var(--s600)', flex: '0 0 auto' }}>{ic}</span>
                <div style={{ flex: 1 }}><div style={{ fontSize: 13.5, fontWeight: 700 }}>{t}</div><div className="tiny" style={{ marginTop: 2 }}>{d}</div></div>
                <span className="chip">{sec}</span>
                <I.Chevron style={{ width: 16, height: 16, color: 'var(--s400)' }} />
              </button>
            ))}
          </div>
        </div>
      )}

      {tab === 'help' && (
        <div className="screenFade">
          <div className="card">
            <div style={{ fontSize: 11, fontWeight: 800, letterSpacing: '.06em', color: 'var(--s400)', textTransform: 'uppercase', marginBottom: 10 }}>Grievance redressal · Sec 13</div>
            <p className="muted">Not happy with how we handle Aarav’s data? Raise it here — we respond within the prescribed time, and you can escalate to the Data Protection Board.</p>
            <button className="btn btn-primary" style={{ marginTop: 14 }} onClick={() => flash('Grievance raised · ref GM-CMP-4471')}><I.Bell style={{ width: 15, height: 15 }} />Raise a grievance</button>
          </div>
          <div className="card soft" style={{ marginTop: 12 }}>
            <div style={{ fontSize: 12.5, fontWeight: 700, marginBottom: 6 }}>Data Protection Officer</div>
            <div className="dl">
              <div className="r"><span className="k">Contact</span><span className="v">dpo@youtube-india.example</span></div>
              <div className="r"><span className="k">Escalate to</span><span className="v">Data Protection Board</span></div>
            </div>
          </div>
          <div className="card" style={{ marginTop: 12, background: 'var(--ink)', color: '#fff', border: 'none', textAlign: 'center', padding: 16 }}>
            <I.ShieldCheck style={{ width: 26, height: 26, color: '#4fe3d3', margin: '0 auto 8px' }} />
            <div style={{ fontSize: 13.5, fontWeight: 700 }}>Aarav is protected under the DPDP Act, 2023</div>
            <button className="btn btn-safe" style={{ marginTop: 14 }} onClick={() => go('signin')}><I.ArrowLeft style={{ width: 15, height: 15 }} />Restart the demo</button>
          </div>
        </div>
      )}
    </div>
  )
}
