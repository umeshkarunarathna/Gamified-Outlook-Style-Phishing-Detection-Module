import React, { useMemo, useState } from "react";
import {
  Archive,
  Bell,
  CalendarDays,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  HelpCircle,
  Inbox,
  Mail,
  Menu,
  MoreHorizontal,
  Reply,
  Search,
  Send,
  Settings,
  ShieldAlert,
  ShieldCheck,
  Star,
  Trash2,
  UserCircle,
  Users,
  X,
  XCircle,
  Zap,
} from "lucide-react";

const scenarios = [
  {
    id: 1,
    senderName: "Douglas College IT Services",
    senderEmail: "it-support@douglas-college-security.com",
    subject: "Urgent: Verify Your Account Access",
    preview: "Action required to prevent account suspension...",
    time: "11:24 AM",
    tag: "External",
    phishing: true,
    linkPreview: "http://douglas-college-security.com/verify-login",
    body: [
      { id: "greeting", type: "text", value: "Dear Umesh,", correct: false, label: "Personalized greeting", reason: "A personalized greeting is not suspicious by itself." },
      { id: "unusual", type: "text", value: "We have detected unusual activity on your account.", correct: true, label: "Urgency / concern trigger", reason: "This creates concern without verifiable details." },
      { id: "verify", type: "link", value: "Click here to verify your account", correct: true, label: "Suspicious verification link", reason: "Users should not verify accounts through unknown email links.", hoverUrl: "http://douglas-college-security.com/verify-login" },
      { id: "deadline", type: "text", value: "Failure to verify within 24 hours will result in account suspension.", correct: true, label: "Threat / time pressure", reason: "Attackers often use deadlines and threats to force quick action." },
      { id: "signature", type: "text", value: "Douglas College IT Security Team", correct: false, label: "Signature text", reason: "A copied signature is not enough evidence by itself." },
      { id: "footer", type: "text", value: "This is an automated message. Please do not reply.", correct: false, label: "Automated footer", reason: "This is common in legitimate emails too." },
    ],
    headerItems: [
      { id: "sender", value: "it-support@douglas-college-security.com", correct: true, label: "Suspicious sender domain", reason: "This is a lookalike domain, not the official douglascollege.ca domain." },
      { id: "recipient", value: "umesh.k@student.douglascollege.ca", correct: false, label: "Recipient email", reason: "The recipient address is normal." },
    ],
  },
  {
    id: 2,
    senderName: "Sarah Mitchell",
    senderEmail: "sarah.mitchell@douglascollege.ca",
    subject: "Research Meeting - Friday",
    preview: "Hi Umesh, just confirming our research meeting...",
    time: "10:15 AM",
    tag: "Internal",
    phishing: false,
    linkPreview: "https://douglascollege.zoom.us/j/98412345678",
    body: [
      { id: "greeting", type: "text", value: "Hi Umesh,", correct: false, label: "Normal greeting", reason: "This is a normal greeting." },
      { id: "meeting", type: "text", value: "Just confirming our research meeting on Friday at 2:00 PM.", correct: false, label: "Expected meeting detail", reason: "Specific meeting details are normal." },
      { id: "zoom", type: "link", value: "Join meeting", correct: false, label: "Official Zoom link", reason: "The hover preview shows the official Douglas College Zoom domain.", hoverUrl: "https://douglascollege.zoom.us/j/98412345678" },
      { id: "closing", type: "text", value: "Thanks, Sarah", correct: false, label: "Normal closing", reason: "Nothing suspicious here." },
    ],
    headerItems: [
      { id: "sender", value: "sarah.mitchell@douglascollege.ca", correct: false, label: "Official sender domain", reason: "This uses the official Douglas College domain." },
      { id: "recipient", value: "umesh.k@student.douglascollege.ca", correct: false, label: "Recipient email", reason: "This is normal." },
    ],
  },
  {
    id: 3,
    senderName: "Douglas College Library",
    senderEmail: "library-notice@douglascollege.ca",
    subject: "Your item is ready for pickup",
    preview: "The item you requested is now available...",
    time: "9:48 AM",
    tag: "Internal",
    phishing: false,
    linkPreview: "https://www.douglascollege.ca/library",
    body: [
      { id: "pickup", type: "text", value: "The item you requested is now available for pickup at the New Westminster Library.", correct: false, label: "Library pickup notice", reason: "This is a normal informational message." },
      { id: "portal", type: "link", value: "View library hours", correct: false, label: "Official library link", reason: "The hover preview shows the official Douglas College website.", hoverUrl: "https://www.douglascollege.ca/library" },
      { id: "id", type: "text", value: "Please bring your student ID when collecting the item.", correct: false, label: "Normal instruction", reason: "This does not ask for sensitive data online." },
    ],
    headerItems: [
      { id: "sender", value: "library-notice@douglascollege.ca", correct: false, label: "Official sender domain", reason: "This is an official Douglas College domain." },
      { id: "recipient", value: "umesh.k@student.douglascollege.ca", correct: false, label: "Recipient email", reason: "This is normal." },
    ],
  },
  {
    id: 4,
    senderName: "LinkedIn Learning",
    senderEmail: "security@linkedln-careers.com",
    subject: "Top cybersecurity skills in 2026",
    preview: "See what skills are trending in your industry...",
    time: "Wed 1:05 PM",
    tag: "External",
    phishing: true,
    linkPreview: "https://linkedln-careers.com/security-skills",
    body: [
      { id: "generic", type: "text", value: "Based on your profile, these cybersecurity skills are trending in Canada.", correct: false, label: "Generic marketing text", reason: "Generic text alone is not enough to mark suspicious." },
      { id: "domain", type: "link", value: "View recommended skills", correct: true, label: "Lookalike brand domain", reason: "The hover preview shows linkedln, not linkedin.", hoverUrl: "https://linkedln-careers.com/security-skills" },
      { id: "download", type: "text", value: "Download the attached career report to improve your profile ranking.", correct: true, label: "Unexpected download request", reason: "Unexpected downloads from suspicious senders are risky." },
      { id: "footer", type: "text", value: "You are receiving this because you subscribed to updates.", correct: false, label: "Subscription footer", reason: "This can appear in normal marketing emails." },
    ],
    headerItems: [
      { id: "sender", value: "security@linkedln-careers.com", correct: true, label: "Lookalike sender domain", reason: "The sender uses linkedln, not linkedin." },
      { id: "recipient", value: "umesh.k@student.douglascollege.ca", correct: false, label: "Recipient email", reason: "The recipient address is not suspicious." },
    ],
  },
  {
    id: 5,
    senderName: "Financial Aid Office",
    senderEmail: "financialaid@douglascollege.ca",
    subject: "Scholarship Application Reminder",
    preview: "Reminder: scholarship applications close soon...",
    time: "Tue 3:18 PM",
    tag: "Internal",
    phishing: false,
    linkPreview: "https://www.douglascollege.ca/current-students/financial-aid",
    body: [
      { id: "reminder", type: "text", value: "This is a reminder that scholarship applications close next week.", correct: false, label: "Normal deadline", reason: "A deadline is normal when connected to an expected college process." },
      { id: "link", type: "link", value: "Visit Financial Aid", correct: false, label: "Official Financial Aid link", reason: "The hover preview shows the official Douglas College website.", hoverUrl: "https://www.douglascollege.ca/current-students/financial-aid" },
      { id: "docs", type: "text", value: "Please review eligibility requirements before applying.", correct: false, label: "Normal instruction", reason: "This is reasonable and does not request sensitive data by email." },
    ],
    headerItems: [
      { id: "sender", value: "financialaid@douglascollege.ca", correct: false, label: "Official sender domain", reason: "This is an official college domain." },
      { id: "recipient", value: "umesh.k@student.douglascollege.ca", correct: false, label: "Recipient email", reason: "This is normal." },
    ],
  },
  {
    id: 6,
    senderName: "Payroll Services",
    senderEmail: "payroll@douglascollege-payments.com",
    subject: "Direct Deposit Update Required",
    preview: "Your payment may be delayed unless you update your banking info...",
    time: "Mon 8:02 AM",
    tag: "External",
    phishing: true,
    linkPreview: "http://douglascollege-payments.com/direct-deposit",
    body: [
      { id: "payment", type: "text", value: "Your next payment may be delayed unless your direct deposit information is updated today.", correct: true, label: "Financial pressure", reason: "Payment pressure is used to make users act quickly." },
      { id: "banking", type: "text", value: "Please confirm your banking information using the secure form below.", correct: true, label: "Sensitive information request", reason: "Banking details should not be requested through unknown email links." },
      { id: "link", type: "link", value: "Update direct deposit", correct: true, label: "Suspicious payment link", reason: "The hover preview shows a lookalike payments domain.", hoverUrl: "http://douglascollege-payments.com/direct-deposit" },
      { id: "thanks", type: "text", value: "Thank you for your cooperation.", correct: false, label: "Normal closing", reason: "This phrase is not suspicious by itself." },
    ],
    headerItems: [
      { id: "sender", value: "payroll@douglascollege-payments.com", correct: true, label: "Suspicious payroll domain", reason: "Official payroll messages should not come from a lookalike payments domain." },
      { id: "recipient", value: "umesh.k@student.douglascollege.ca", correct: false, label: "Recipient email", reason: "This is normal." },
    ],
  },
  {
    id: 7,
    senderName: "Microsoft Teams",
    senderEmail: "no-reply@teams.microsoft.com",
    subject: "You have a new message",
    preview: "A message was sent in Final Year Project...",
    time: "Mon 9:12 AM",
    tag: "External",
    phishing: false,
    linkPreview: "https://teams.microsoft.com/l/message/19:projectchannel",
    body: [
      { id: "teams", type: "text", value: "A message was sent in the Final Year Project channel.", correct: false, label: "Expected Teams notification", reason: "This is a normal Teams notification." },
      { id: "link", type: "link", value: "Open Microsoft Teams", correct: false, label: "Official Teams link", reason: "The hover preview shows the official teams.microsoft.com domain.", hoverUrl: "https://teams.microsoft.com/l/message/19:projectchannel" },
      { id: "footer", type: "text", value: "This notification was sent by Microsoft Teams.", correct: false, label: "Normal footer", reason: "This is expected for Teams notifications." },
    ],
    headerItems: [
      { id: "sender", value: "no-reply@teams.microsoft.com", correct: false, label: "Official Microsoft sender", reason: "This is a legitimate Microsoft sender domain." },
      { id: "recipient", value: "umesh.k@student.douglascollege.ca", correct: false, label: "Recipient email", reason: "This is normal." },
    ],
  },
  {
    id: 8,
    senderName: "Student Awards",
    senderEmail: "awards@douglascollege-grants.org",
    subject: "You have been selected for a $1,000 grant",
    preview: "Reply with your SIN and mailing address to claim...",
    time: "Fri 2:42 PM",
    tag: "External",
    phishing: true,
    linkPreview: "http://douglascollege-grants.org/claim-award",
    body: [
      { id: "money", type: "text", value: "Congratulations, you have been selected for a $1,000 student grant.", correct: true, label: "Too-good-to-be-true offer", reason: "Unexpected money offers are common phishing bait." },
      { id: "sin", type: "text", value: "Reply with your SIN and mailing address to claim the grant.", correct: true, label: "Sensitive data request", reason: "SIN and address should never be requested this way." },
      { id: "claim", type: "link", value: "Claim your award", correct: true, label: "Suspicious claim link", reason: "The hover preview shows a non-official grants domain.", hoverUrl: "http://douglascollege-grants.org/claim-award" },
      { id: "deadline", type: "text", value: "Offer expires tonight.", correct: true, label: "Urgency", reason: "Urgency pressures the user to act without thinking." },
    ],
    headerItems: [
      { id: "sender", value: "awards@douglascollege-grants.org", correct: true, label: "Suspicious awards domain", reason: "This is not the official douglascollege.ca domain." },
      { id: "recipient", value: "umesh.k@student.douglascollege.ca", correct: false, label: "Recipient email", reason: "This is normal." },
    ],
  },
  {
    id: 9,
    senderName: "Co-op Office",
    senderEmail: "coop@douglascollege.ca",
    subject: "Resume Feedback Session Booked",
    preview: "You have been registered for the co-op resume review session...",
    time: "Thu 1:10 PM",
    tag: "Internal",
    phishing: false,
    linkPreview: "https://douglascollege.zoom.us/j/1122334455",
    body: [
      { id: "session", type: "text", value: "You have been successfully registered for the Co-op resume review session on Thursday at 10:30 AM.", correct: false, label: "Expected session detail", reason: "This is specific and reasonable." },
      { id: "zoom", type: "link", value: "Join the session", correct: false, label: "Official Zoom link", reason: "The hover preview shows the official Douglas College Zoom domain.", hoverUrl: "https://douglascollege.zoom.us/j/1122334455" },
      { id: "resume", type: "text", value: "Please prepare your updated resume.", correct: false, label: "Normal preparation request", reason: "This is expected for a resume review." },
    ],
    headerItems: [
      { id: "sender", value: "coop@douglascollege.ca", correct: false, label: "Official sender domain", reason: "This is the official Douglas College domain." },
      { id: "recipient", value: "umesh.k@student.douglascollege.ca", correct: false, label: "Recipient email", reason: "This is normal." },
    ],
  },
  {
    id: 10,
    senderName: "Parking Admin",
    senderEmail: "parking@douglasparking.ca",
    subject: "Unpaid Violation - Final Notice",
    preview: "Pay now to avoid additional penalties...",
    time: "Wed 4:36 PM",
    tag: "External",
    phishing: true,
    linkPreview: "http://douglasparking.ca/pay-ticket",
    body: [
      { id: "violation", type: "text", value: "A recent violation has been recorded against your vehicle.", correct: true, label: "Unexpected violation notice", reason: "Unexpected penalties should be verified through official channels." },
      { id: "pay", type: "link", value: "Pay ticket now", correct: true, label: "Suspicious payment link", reason: "The hover preview shows a non-official payment site.", hoverUrl: "http://douglasparking.ca/pay-ticket" },
      { id: "penalty", type: "text", value: "Failure to comply may result in additional fines.", correct: true, label: "Threat / pressure", reason: "Threats and penalties are often used to pressure payment." },
      { id: "closing", type: "text", value: "Parking Administration", correct: false, label: "Generic signature", reason: "A generic signature alone is not enough evidence." },
    ],
    headerItems: [
      { id: "sender", value: "parking@douglasparking.ca", correct: true, label: "Suspicious parking domain", reason: "This is not the official Douglas College domain." },
      { id: "recipient", value: "umesh.k@student.douglascollege.ca", correct: false, label: "Recipient email", reason: "This is normal." },
    ],
  },
];

const folders = [
  ["Inbox", "12", Inbox],
  ["Sent Items", "", Send],
  ["Drafts", "3", Mail],
  ["Deleted Items", "7", Trash2],
  ["Junk Email", "2", ShieldAlert],
  ["Archive", "", Archive],
];

function cx(...classes) {
  return classes.filter(Boolean).join(" ");
}

export default function App() {
  const [trainingStarted, setTrainingStarted] = useState(false);
  const [trainingSubmitted, setTrainingSubmitted] = useState(false);
  const [selectedId, setSelectedId] = useState(1);
  const [clicked, setClicked] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [completed, setCompleted] = useState({});
  const [query, setQuery] = useState("");
  const [hoverUrl, setHoverUrl] = useState("");
  const [userName, setUserName] = useState("");
  const [userEmail, setUserEmail] = useState("");

  const selected = scenarios.find((s) => s.id === selectedId) || scenarios[0];
  const allItems = [...selected.headerItems, ...selected.body];
  const selectedIds = clicked[selected.id] || [];
  const correctItems = allItems.filter((i) => i.correct);
  const wrongSelected = allItems.filter((i) => selectedIds.includes(i.id) && !i.correct);
  const correctSelected = allItems.filter((i) => selectedIds.includes(i.id) && i.correct);
  const missed = correctItems.filter((i) => !selectedIds.includes(i.id));
  const progress = Math.round((Object.keys(completed).length / scenarios.length) * 100);
  const rawScore = Object.values(completed).reduce((sum, c) => sum + c.correct - c.wrong, 0);
  const score = Math.max(0, rawScore);
  const totalCorrectPossible = scenarios.reduce((sum, s) => sum + s.headerItems.concat(s.body).filter((i) => i.correct).length, 0);
  const totalCorrectFound = Object.values(completed).reduce((sum, c) => sum + c.correct, 0);
  const totalWrong = Object.values(completed).reduce((sum, c) => sum + c.wrong, 0);
  const finalPercent = totalCorrectPossible ? Math.round((totalCorrectFound / totalCorrectPossible) * 100) : 0;

  const filtered = useMemo(() => {
    return scenarios.filter((s) => `${s.senderName} ${s.senderEmail} ${s.subject}`.toLowerCase().includes(query.toLowerCase()));
  }, [query]);

  function startTraining() {
    const finalName = userName.trim() || "Douglas Student";
    const finalEmail = userEmail.trim() || "student@douglascollege.ca";

    setUserName(finalName);
    setUserEmail(finalEmail);
    setTrainingStarted(true);
    setTrainingSubmitted(false);
    setSelectedId(1);
    setClicked({});
    setSubmitted(false);
    setCompleted({});
  }

  function switchEmail(id) {
    if (!trainingStarted || trainingSubmitted) return;
    setSelectedId(id);
    setSubmitted(Boolean(completed[id]));
  }

  function toggleItem(id) {
    if (submitted || !trainingStarted || trainingSubmitted) return;
    setClicked((prev) => {
      const current = prev[selected.id] || [];
      return {
        ...prev,
        [selected.id]: current.includes(id) ? current.filter((x) => x !== id) : [...current, id],
      };
    });
  }

  function submitScenario() {
    setSubmitted(true);
    setCompleted((prev) => ({
      ...prev,
      [selected.id]: {
        correct: correctSelected.length,
        wrong: wrongSelected.length,
        missed: missed.length,
        total: correctItems.length,
      },
    }));
  }

  function nextEmail() {
    const index = scenarios.findIndex((s) => s.id === selected.id);
    const next = scenarios[(index + 1) % scenarios.length];
    switchEmail(next.id);
  }

  function submitTraining() {
    setTrainingSubmitted(true);
    setSubmitted(false);
  }

  if (!trainingStarted) {
    return (
      <StartScreen
        onStart={startTraining}
        userName={userName}
        setUserName={setUserName}
        userEmail={userEmail}
        setUserEmail={setUserEmail}
      />
    );
  }

  if (trainingSubmitted) {
    return <FinalScreen score={score} finalPercent={finalPercent} totalCorrectFound={totalCorrectFound} totalCorrectPossible={totalCorrectPossible} totalWrong={totalWrong} completed={completed} onRestart={startTraining} />;
  }

  return (
    <div className="h-screen bg-[#f5f5f5] text-[#1f1f1f] overflow-hidden flex flex-col">
      <TopBlueBar
        query={query}
        setQuery={setQuery}
        userName={userName}
      />
      <Ribbon
        progress={progress}
        score={score}
        found={correctSelected.length}
        total={correctItems.length}
        onSubmitTraining={submitTraining}
        canSubmitTraining={Object.keys(completed).length > 0}
      />

      <div className="flex flex-col lg:flex-row flex-1 min-h-0 overflow-auto lg:overflow-hidden">
        <AppRail />
        <FolderPane userEmail={userEmail} />

        <section className="w-full lg:w-[360px] bg-white border-b lg:border-b-0 lg:border-r border-[#d6d6d6] flex flex-col min-h-[320px] lg:min-h-0 max-h-[45vh] lg:max-h-none shrink-0">
          <div className="h-12 border-b border-[#e5e5e5] flex items-end px-5 gap-6">
            <button className="h-12 border-b-2 border-[#0f6cbd] text-[#0f6cbd] font-semibold">Focused</button>
            <button className="h-12 text-[#555]">Other</button>
            <button className="ml-auto text-sm flex items-center gap-1">By Date <ChevronDown size={14} /></button>
          </div>
          <div className="text-sm font-semibold px-5 py-3 bg-[#fafafa] border-b">Today</div>
          <div className="overflow-y-auto flex-1 min-h-0">
            {filtered.map((s) => {
              const personalizedPreview = s.preview
                .replaceAll("Umesh", userName || "Student")
                .replaceAll("umesh.k@student.douglascollege.ca", userEmail || "student@douglascollege.ca");

              return (
              <button
                key={s.id}
                onClick={() => switchEmail(s.id)}
                className={cx("w-full text-left px-5 py-4 border-b border-[#eee] relative hover:bg-[#f3f8ff]", selected.id === s.id && "bg-[#d8ebff] border-l-4 border-l-[#0f6cbd]")}
              >
                <div className="flex justify-between gap-3">
                  <p className="font-medium truncate">{s.senderName}</p>
                  <span className="text-xs text-[#555]">{s.time}</span>
                </div>
                <p className="text-[#004578] font-medium text-sm truncate mt-1">{s.subject}</p>
                <p className="text-xs text-[#555] truncate mt-1">{personalizedPreview}</p>
                {completed[s.id] && <CheckCircle2 className="absolute right-5 top-5 text-[#107c10]" size={16} />}
                {s.phishing && !completed[s.id] && <span className="absolute right-6 top-12 text-red-600 font-bold">!</span>}
              </button>
              );
            })}
          </div>
        </section>

        <main className="flex-1 min-w-0 flex flex-col 2xl:flex-row bg-white overflow-visible lg:overflow-auto 2xl:overflow-hidden">
          <ReadingPane
            userEmail={userEmail}
            userName={userName}
            selected={selected}
            selectedIds={selectedIds}
            toggleItem={toggleItem}
            submitted={submitted}
            submit={submitScenario}
            nextEmail={nextEmail}
            correctSelected={correctSelected}
            correctItems={correctItems}
            setHoverUrl={setHoverUrl}
            hoverUrl={hoverUrl}
          />
          <TrainingPanel
            selected={selected}
            selectedIds={selectedIds}
            allItems={allItems}
            correctSelected={correctSelected}
            wrongSelected={wrongSelected}
            missed={missed}
            submitted={submitted}
            submit={submitScenario}
            nextEmail={nextEmail}
            progress={progress}
            submitTraining={submitTraining}
          />
        </main>
      </div>
      {hoverUrl && <div className="fixed left-3 bottom-2 bg-white border border-[#bbb] shadow px-3 py-1 text-xs text-[#333] z-50 max-w-[90vw] truncate">{hoverUrl}</div>}
    </div>
  );
}

function StartScreen({ onStart, userName, setUserName, userEmail, setUserEmail }) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0f6cbd] to-[#063b75] flex items-center justify-center p-6">
      <div className="max-w-3xl bg-white rounded-2xl shadow-2xl p-8 md:p-10">
        <div className="flex items-center gap-3 text-[#0f6cbd] font-semibold"><ShieldCheck /> Douglas Cybersecurity Awareness Training</div>
        <h1 className="text-3xl md:text-5xl font-bold mt-4 leading-tight">Phishing Simulation Lab</h1>
        <p className="text-[#555] mt-4 text-lg">Train in a realistic Outlook-style environment. Your goal is to inspect each email and click the exact elements that look suspicious.</p>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          <div>
            <label className="block text-sm font-semibold mb-2">Your Name</label>
            <input
              value={userName}
              onChange={(e) => setUserName(e.target.value)}
              placeholder="Enter your name"
              className="w-full border border-[#ccc] rounded-lg px-4 py-3 outline-none focus:border-[#0f6cbd]"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold mb-2">Douglas College Email</label>
            <input
              value={userEmail}
              onChange={(e) => setUserEmail(e.target.value)}
              placeholder="name@student.douglascollege.ca"
              className="w-full border border-[#ccc] rounded-lg px-4 py-3 outline-none focus:border-[#0f6cbd]"
            />
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-4 mt-8">
          <InfoCard title="10 email scenarios" text="Includes phishing and legitimate messages." />
          <InfoCard title="Hover link preview" text="Practice checking where links really go." />
          <InfoCard title="Behavior-based scoring" text="Correct clicks and wrong clicks are tracked." />
        </div>
        <button onClick={onStart} className="mt-8 bg-[#0f6cbd] hover:bg-[#0b5cab] text-white px-6 py-3 rounded-lg font-semibold inline-flex items-center gap-2">Start Training <ChevronRight size={18} /></button>
      </div>
    </div>
  );
}

function InfoCard({ title, text }) {
  return <div className="border rounded-xl p-4 bg-[#f8fbff]"><p className="font-semibold">{title}</p><p className="text-sm text-[#555] mt-1">{text}</p></div>;
}

function FinalScreen({ score, finalPercent, totalCorrectFound, totalCorrectPossible, totalWrong, completed, onRestart }) {
  return (
    <div className="min-h-screen bg-[#f5f5f5] flex items-center justify-center p-6">
      <div className="max-w-3xl w-full bg-white rounded-2xl shadow-xl p-8">
        <div className="flex items-center gap-3 text-[#107c10] font-semibold"><CheckCircle2 /> Training Submitted</div>
        <h1 className="text-3xl md:text-4xl font-bold mt-4">Your Phishing Awareness Summary</h1>
        <div className="grid md:grid-cols-4 gap-4 mt-6">
          <SummaryCard label="Final Score" value={score} />
          <SummaryCard label="Awareness" value={`${finalPercent}%`} />
          <SummaryCard label="Correct Found" value={`${totalCorrectFound}/${totalCorrectPossible}`} />
          <SummaryCard label="Wrong Clicks" value={totalWrong} />
        </div>
        <div className="mt-6 border rounded-xl overflow-hidden">
          <div className="bg-[#f3f3f3] px-4 py-3 font-semibold">Scenario Results</div>
          <div className="divide-y">
            {scenarios.map((s) => {
              const r = completed[s.id];
              return <div key={s.id} className="px-4 py-3 flex justify-between text-sm"><span>{s.id}. {s.subject}</span><span className={r ? "text-[#107c10] font-semibold" : "text-[#a80000] font-semibold"}>{r ? `${r.correct}/${r.total} found, ${r.wrong} wrong` : "Not completed"}</span></div>;
            })}
          </div>
        </div>
        <button onClick={onRestart} className="mt-6 bg-[#0f6cbd] hover:bg-[#0b5cab] text-white px-6 py-3 rounded-lg font-semibold">Start Again</button>
      </div>
    </div>
  );
}

function SummaryCard({ label, value }) {
  return <div className="bg-[#f8fbff] border rounded-xl p-4"><p className="text-sm text-[#555]">{label}</p><p className="text-2xl font-bold mt-1">{value}</p></div>;
}

function TopBlueBar({ query, setQuery, userName }) {
  return (
    <div className="min-h-[50px] bg-[#0f6cbd] text-white flex flex-wrap md:flex-nowrap items-center px-3 md:px-4 gap-3 md:gap-4 shrink-0 py-2 md:py-0">
      <div className="flex items-center gap-3 w-auto md:w-[260px]"><Mail size={22} /><span className="text-xl font-semibold">Outlook</span></div>
      <div className="relative max-w-none md:max-w-[520px] flex-1 min-w-[220px]"><Search className="absolute left-3 top-2.5 text-[#555]" size={18} /><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search" className="w-full h-9 rounded bg-white text-black pl-10 pr-3 outline-none border border-[#c8c8c8]" /></div>
      <div className="ml-auto flex items-center gap-3 md:gap-5"><Bell size={19} /><Settings size={19} /><HelpCircle size={19} /><div className="w-8 h-8 rounded-full border border-white/80 grid place-items-center text-sm font-semibold">
          {(userName || "DS")
            .split(" ")
            .map((n) => n[0])
            .join("")
            .slice(0, 2)
            .toUpperCase()}
        </div></div>
    </div>
  );
}

function Ribbon({ progress, score, found, total, onSubmitTraining, canSubmitTraining }) {
  const actions = [["New Email", Mail], ["Ignore", XCircle], ["Delete", Trash2], ["Archive", Archive], ["Reply", Reply], ["Forward", Send], ["Quick Steps", Zap], ["Mark Read", Check], ["Categorize", Star], ["More", MoreHorizontal]];
  return (
    <div className="bg-white border-b border-[#d0d0d0] shrink-0 hidden md:block">
      <div className="h-10 flex items-center px-4 gap-6 text-sm border-b border-[#e5e5e5]"><Menu size={19} /><span>File</span><span className="font-semibold text-[#0f6cbd] border-b-2 border-[#0f6cbd] h-10 flex items-center">Home</span><span>Send / Receive</span><span>View</span><span>Help</span></div>
      <div className="h-[112px] flex items-center px-6 gap-3 overflow-hidden">
        {actions.map(([label, Icon], i) => <div key={label} className="h-[86px] min-w-[72px] border-r border-[#e1e1e1] flex flex-col items-center justify-center gap-1 text-xs text-[#333]"><Icon size={25} className={i % 3 === 0 ? "text-[#0f6cbd]" : i % 3 === 1 ? "text-[#c50f1f]" : "text-[#107c10]"} /><span>{label}</span></div>)}
        <div className="ml-auto w-[380px] p-3 border-l border-[#ddd]"><div className="text-sm font-semibold mb-2">Training Progress <span className="float-right font-normal">{progress}%</span></div><div className="h-2 bg-[#e5e5e5] rounded-full overflow-hidden"><div className="h-full bg-[#0f6cbd]" style={{ width: `${progress}%` }} /></div><div className="flex justify-between text-sm mt-2"><span>Score: <b>{score}</b></span><span>Current Email: <b>{found}/{total}</b></span></div></div>
        <button onClick={onSubmitTraining} disabled={!canSubmitTraining} className="bg-[#0f6cbd] disabled:opacity-40 text-white rounded px-4 py-2 text-sm font-semibold">Submit Training</button>
      </div>
    </div>
  );
}

function AppRail() {
  const icons = [Mail, CalendarDays, Users, CheckCircle2, MoreHorizontal];
  return <div className="w-12 bg-[#f7f7f7] border-r border-[#ddd] hidden sm:flex flex-col items-center py-4 gap-6">{icons.map((Icon, i) => <Icon key={i} size={20} className={i === 0 ? "text-[#0f6cbd]" : "text-[#444]"} />)}</div>;
}

function FolderPane({ userEmail }) {
  return (
    <aside className="w-[250px] bg-[#fafafa] border-r border-[#ddd] hidden xl:block p-3 shrink-0">
      <SectionTitle title="Favorites" />{folders.slice(0, 4).map(([name, count, Icon]) => <Folder key={name} name={name} count={count} Icon={Icon} active={name === "Inbox"} />)}
      <div className="border-t my-3" /><SectionTitle title={userEmail} />{folders.map(([name, count, Icon]) => <Folder key={name} name={name} count={count} Icon={Icon} />)}
      <div className="border-t my-4" /><SectionTitle title="Phishing Training" />{[["Dashboard", "", ShieldCheck], ["Training Modules", "", Mail], ["My Progress", "", CheckCircle2], ["Resources", "", HelpCircle]].map(([name, count, Icon]) => <Folder key={name} name={name} count={count} Icon={Icon} />)}
    </aside>
  );
}

function SectionTitle({ title }) { return <div className="font-semibold text-sm flex items-center gap-2 px-2 py-2"><ChevronDown size={15} />{title}</div>; }
function Folder({ name, count, Icon, active }) { return <div className={cx("flex items-center gap-2 px-4 py-2 rounded text-sm", active && "bg-[#d8ebff] font-semibold")}><Icon size={16} /><span>{name}</span><span className="ml-auto text-[#0f6cbd]">{count}</span></div>; }

function ReadingPane({ userEmail, userName, selected, selectedIds, toggleItem, submitted, submit, nextEmail, correctSelected, correctItems, setHoverUrl }) {
  function Clickable({ item, children, link }) {
    const isSelected = selectedIds.includes(item.id);
    return (
      <button onMouseEnter={() => link && setHoverUrl(item.hoverUrl)} onMouseLeave={() => link && setHoverUrl("")} onClick={() => toggleItem(item.id)} disabled={submitted} className={cx("relative inline text-left rounded px-1 py-0.5 transition border border-dashed", isSelected && item.correct && "bg-red-50 border-red-500 text-[#111]", isSelected && !item.correct && "bg-blue-50 border-blue-500 text-[#111]", !isSelected && "border-transparent hover:border-[#0f6cbd] hover:bg-[#eef6ff]", link && "text-[#005a9e] underline")}>{children}{isSelected && <span className={cx("absolute -top-3 -right-3 text-white text-[10px] w-5 h-5 rounded-full grid place-items-center", item.correct ? "bg-[#e81123]" : "bg-[#107c10]")}>{item.correct ? "!" : "✓"}</span>}</button>
    );
  }
  const senderItem = selected.headerItems.find((i) => i.id === "sender");
  const recipientItem = selected.headerItems.find((i) => i.id === "recipient");
  return (
    <section className="flex-1 min-w-0 bg-white p-3 md:p-6 overflow-visible lg:overflow-auto">
      <div className="border border-[#ddd] rounded-md overflow-hidden shadow-sm bg-white min-h-full">
        <div className="px-4 md:px-5 py-3 border-b flex flex-wrap items-center gap-3"><h2 className="text-xl font-semibold truncate">{selected.subject}</h2><span className={cx("text-xs px-2 py-1 rounded", selected.tag === "External" ? "bg-pink-100 text-pink-800" : "bg-blue-100 text-blue-800")}>{selected.tag}</span></div>
        <div className="mx-5 mt-4 p-3 rounded border border-yellow-300 bg-yellow-50 flex justify-between gap-3 text-sm"><span>💡 Click suspicious elements. You can also click normal elements, but wrong clicks reduce your score.</span><span className="hidden md:inline-flex items-center gap-1"><HelpCircle size={16} /> Hover links to preview URL</span></div>
        <div className="p-4 md:p-5 flex items-start gap-3 md:gap-4"><div className="w-11 h-11 rounded-full bg-[#b4009e] text-white grid place-items-center font-semibold shrink-0">
            {userEmail
              ? userEmail.substring(0, 2).toUpperCase()
              : "DS"}
          </div><div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2"><span className="font-semibold">{selected.senderName}</span><Clickable item={senderItem}>{`<${senderItem.value}>`}</Clickable></div>
          <div className="text-sm text-[#555] mt-1">To <Clickable item={recipientItem}>{userEmail}</Clickable></div>
          <div className="flex gap-2 mt-4 text-sm"><button className="border rounded px-3 py-1 flex items-center gap-1"><Reply size={15} /> Reply</button><button className="border rounded px-3 py-1">Reply All</button><button className="border rounded px-3 py-1 flex items-center gap-1"><Send size={15} /> Forward</button></div>
          <div className="mt-6 md:mt-8 space-y-4 md:space-y-5 leading-7 text-[15px]">{selected.body.map((item) => {
              const personalizedValue = item.value
                .replaceAll("Umesh", userName || "Student")
                .replaceAll("umesh.k@student.douglascollege.ca", userEmail || "student@douglascollege.ca");

              return (
                <p key={item.id}>
                  <Clickable item={item} link={item.type === "link"}>
                    {personalizedValue}
                  </Clickable>
                </p>
              );
            })}</div>
          <div className="mt-8 md:mt-10 border rounded bg-green-50 border-green-300 p-4 flex flex-col sm:flex-row sm:items-center gap-3 justify-between"><div className="flex items-center gap-3"><CheckCircle2 className="text-[#107c10]" /><div><p className="font-semibold">{submitted ? "Scenario submitted" : "Ready to submit this email?"}</p><p className="text-sm text-[#555]">{submitted ? `You found ${correctSelected.length} of ${correctItems.length} suspicious indicators.` : "Review your selected areas before submitting."}</p></div></div><div className="flex gap-2"><button onClick={submit} disabled={submitted} className="px-4 py-2 rounded bg-[#0f6cbd] text-white disabled:opacity-50">Submit Email</button><button onClick={nextEmail} className="px-4 py-2 rounded border border-[#0f6cbd] text-[#0f6cbd] flex items-center gap-1">Next Email <ChevronRight size={16} /></button></div></div>
        </div></div>
      </div>
    </section>
  );
}

function TrainingPanel({ selectedIds, allItems, correctSelected, wrongSelected, missed, submitted, submit, nextEmail, progress, submitTraining }) {
  const selectedItems = allItems.filter((i) => selectedIds.includes(i.id));
  return (
    <aside className="w-full 2xl:w-[330px] bg-[#fafafa] border-t 2xl:border-t-0 2xl:border-l border-[#ddd] flex flex-col p-4 gap-4 overflow-auto shrink-0">
      <div className="flex items-center justify-between"><h3 className="font-semibold">Phishing Training</h3><X size={18} /></div>
      <div className="text-sm text-[#555]">Identify suspicious elements in this email.</div>
      <div><div className="flex justify-between text-sm mb-2"><span>Overall Progress</span><span>{progress}%</span></div><div className="h-2 bg-[#ddd] rounded-full"><div className="h-full bg-[#0f6cbd] rounded-full" style={{ width: `${progress}%` }} /></div></div>
      <PanelBox title={`Your Selections (${selectedItems.length})`}>{selectedItems.length === 0 && <p className="text-sm text-[#777]">Click items in the email to add them here.</p>}{selectedItems.map((item) => <SelectionItem key={item.id} item={item} submitted={submitted} />)}</PanelBox>
      {submitted && <PanelBox title="Result Breakdown"><p className="text-sm text-green-700 font-semibold">Correct selections: {correctSelected.length}</p><p className="text-sm text-red-700 font-semibold">Incorrect selections: {wrongSelected.length}</p><p className="text-sm text-amber-700 font-semibold">Missed suspicious indicators: {missed.length}</p></PanelBox>}
      {submitted && wrongSelected.length > 0 && <PanelBox title="Incorrect Selections"><div className="space-y-2">{wrongSelected.map((item) => <FeedbackItem key={item.id} item={item} wrong />)}</div></PanelBox>}
      {submitted && missed.length > 0 && <PanelBox title="Missed Indicators"><div className="space-y-2">{missed.map((item) => <FeedbackItem key={item.id} item={item} />)}</div></PanelBox>}
      <PanelBox title="Need a hint?"><p className="text-sm text-[#555]">Hover links to check the real URL. Look for urgency, sensitive data requests, and lookalike domains.</p></PanelBox>
      <div className="mt-auto flex gap-2"><button onClick={submitTraining} className="flex-1 border rounded px-3 py-2">Submit Training</button><button onClick={submitted ? nextEmail : submit} className="flex-1 bg-[#0f6cbd] text-white rounded px-3 py-2">{submitted ? "Next Email" : "Submit Email"}</button></div>
    </aside>
  );
}

function PanelBox({ title, children }) { return <div className="bg-white border border-[#ddd] rounded shadow-sm"><div className="px-4 py-3 border-b font-semibold text-sm">{title}</div><div className="p-4">{children}</div></div>; }
function SelectionItem({ item, submitted }) { return <div className={cx("py-2 border-b last:border-b-0", submitted && item.correct && "text-green-700", submitted && !item.correct && "text-red-700")}><div className="flex items-start gap-2"><span className="font-bold">{item.correct ? "✓" : submitted ? "×" : "•"}</span><div><p className="font-semibold text-sm">{item.label}</p><p className="text-xs text-[#555]">{item.value}</p></div></div></div>; }
function FeedbackItem({ item, wrong }) { return <div className={cx("p-3 rounded border text-sm", wrong ? "bg-red-50 border-red-200" : "bg-amber-50 border-amber-200")}><p className="font-semibold">{item.label}</p><p className="text-xs text-[#555] mt-1">{item.reason}</p></div>; }
