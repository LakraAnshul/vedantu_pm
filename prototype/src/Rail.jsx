import * as I from './icons.jsx'

// Per-step narrative shown in the right rail: what's happening + which DPDP clause it satisfies.
const CONTEXT = {
  signin: {
    eyebrow: 'The problem', title: 'One unverified birthday guards everything',
    body: "Today, the only thing standing between a 13-year-old and full behavioural tracking is a self-declared date of birth. It is never verified, and a parent is never asked. Guardian Mode fixes the entry point.",
    laws: [['Sec 2(f)', "\"Child\" means under 18 — the entire teen base is in scope, not just under-13."],
           ['Sec 6(10)', 'Burden of proving valid consent sits on the company — so it must be provable.']],
  },
  age: {
    eyebrow: 'Step 1 · Age', title: 'Ask once, clearly, in plain language',
    body: "A single friendly prompt. If the user is 18+, they continue untouched. If under-18, we branch into a proportionate assurance + parental-consent path — nobody else feels friction.",
    laws: [['Sec 6(3)', 'Consent requests must be in clear, plain language + a Schedule-8 regional language.'],
           ['Sec 6(1)', 'Consent must be free, specific and informed — starting with knowing who is a child.']],
  },
  assurance: {
    eyebrow: 'Step 1 · Assurance', title: 'Verify age proportionately, not intrusively',
    body: "A tiered check confirms the user is a minor without collecting more than needed. We pick the lightest method that works — here, a parent-linked verification rather than uploading an ID.",
    laws: [['Sec 6(1)', 'Consent limited to data necessary for the purpose — data minimisation by design.'],
           ['Sec 10', 'As a Significant Data Fiduciary, YouTube must run DPIAs on how it assures age.']],
  },
  parentContact: {
    eyebrow: 'Step 2 · Parent', title: 'The child cannot self-consent',
    body: "For a child, the parent or lawful guardian is the Data Principal. Aarav simply nominates a parent to ask — he never grants consent himself.",
    laws: [['Sec 9(1)', 'Verifiable parental consent is required before processing any child’s data.'],
           ['Sec 2(j)(i)', 'For a child, the Data Principal includes the parent / lawful guardian.']],
  },
  handoff: {
    eyebrow: 'Step 2 · Hand-off', title: 'Nothing is processed while we wait',
    body: "Until the parent verifies and grants consent, the child’s account stays in a no-processing hold. We are not tracking Aarav in the background while the request is pending.",
    laws: [['Sec 9(1)', 'Processing may only begin after verifiable parental consent is obtained.'],
           ['Sec 8(7)', 'No data is retained for a purpose that has not yet been consented to.']],
  },
  parentIntro: {
    eyebrow: 'Step 2 · Parent device', title: 'The parent takes over on their own device',
    body: "Priya receives the request on her phone. Verification happens in her trusted context — the strongest signal that consent is genuinely the guardian’s.",
    laws: [['Sec 9(1)', 'Consent must be verifiably that of the parent — a real, attributable person.']],
  },
  parentNotice: {
    eyebrow: 'Step 2 · Notice', title: 'Notice must come before consent',
    body: "Before we ask for a single yes, we tell Priya exactly what data, for what purpose, how to withdraw, and how to complain. This notice is a legal precondition of the consent request.",
    laws: [['Sec 5(1)', 'A consent request must be preceded by a notice: what data, what purpose.'],
           ['Sec 5(1)(iii)', 'The notice must state how to complain to the Data Protection Board.']],
  },
  parentOtp: {
    eyebrow: 'Step 2 · Verify', title: 'Proving it is really the parent',
    body: "A one-time code verifies control of the parent’s number. Combined with the audit log, this is what makes the consent “verifiable” and defensible if ever questioned.",
    laws: [['Sec 9(1)', 'Verifiable parental consent — identity of the consenter is established.'],
           ['Sec 6(10)', 'The verification event is logged so the company can prove consent later.']],
  },
  parentConsent: {
    eyebrow: 'Step 2 · Granular consent', title: 'Specific, unbundled, purpose-by-purpose',
    body: "Priya sees each purpose separately and toggles each one. Behavioural recommendations and targeted ads are not even offered as options for a child — they are prohibited, not merely declined.",
    laws: [['Sec 6(1)', 'Consent must be specific and unbundled — one purpose, one choice.'],
           ['Sec 9(3)', 'No behavioural monitoring or targeted advertising to children — hard-off.']],
  },
  parentDone: {
    eyebrow: 'Step 2 · Logged', title: 'Consent captured and provable',
    body: "The grant is timestamped and stored with the notice version and verification method. If the Board ever asks, YouTube can show precisely what was consented, by whom, when.",
    laws: [['Sec 6(10)', 'Company can prove notice was given and consent was validly obtained.'],
           ['Sec 9(1)', 'Verifiable parental consent is now on record for this child.']],
  },
  childActivated: {
    eyebrow: 'Step 3 · Safe Mode', title: 'The safe path is the default path',
    body: "Aarav’s app switches into Child-Safe Mode automatically. He keeps a working YouTube — search, subscriptions, topics — but the tracking machinery is switched off.",
    laws: [['Sec 9(3)', 'No behavioural monitoring / targeted ads — enforced by the child-safe flag.'],
           ['Sec 9(2)', 'No processing likely to cause a detrimental effect on the child’s well-being.']],
  },
  childFeed: {
    eyebrow: 'Step 3 · In-app', title: 'What “safe” actually looks like',
    body: "The feed is topic- and subscription-based, not watch-history-profiled. Ads are contextual (matched to the video, not to Aarav). A visible badge tells him he’s protected.",
    laws: [['Sec 9(3)', 'Recommendations are contextual, not behavioural; ads are not targeted.'],
           ['Sec 8(7)', 'Watch history is not retained to build a profile of the child.']],
  },
  dashboard: {
    eyebrow: 'Step 4 · Rights', title: 'Control that is as easy as the yes',
    body: "Priya can see what’s collected, withdraw any consent with one tap, correct or erase data, and raise a grievance. Withdrawal is as easy as granting — a legal requirement, not a nicety.",
    laws: [['Sec 6(4)', 'Withdraw consent as easily as it was given.'],
           ['Sec 11–13', 'Right to access, correct, erase, and readily-available grievance redressal.'],
           ['Sec 8(7)', 'On withdrawal, data is erased — and processors are told to erase too.']],
  },
}

export function Rail({ step, phase, phases, go }) {
  const c = CONTEXT[step]
  const isRisk = ['signin'].includes(step)
  return (
    <div className="rail">
      <div className="eyebrow"><span className="bar" />{c.eyebrow}</div>
      <h2>{c.title}</h2>
      <p>{c.body}</p>

      <div className={'railcard' + (isRisk ? ' risk' : '')}>
        <div className="lbl">Grounded in the DPDP Act, 2023</div>
        {c.laws.map(([sec, txt], i) => (
          <div className="lawrow" key={i}>
            <span className="sec">{sec}</span>
            <span className="txt">{txt}</span>
          </div>
        ))}
      </div>

      <div className="railcard">
        <div className="lbl">Progress · happy path</div>
        <div className="tracker">
          {phases.map((p, i) => (
            <div key={i} className={'t ' + (i < phase ? 'done' : i === phase ? 'active' : '')}>
              <span className="dot">{i < phase ? <I.Check /> : i + 1}</span>
              <span className="nm">{p}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
