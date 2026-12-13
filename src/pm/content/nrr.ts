import type { Module } from "../types";
import { card, compare, h, note, opt, p, sc, script, steps, table, tool, ul } from "./helpers";

const system: Module = {
  id: "n-system",
  book: "nrr",
  index: 1,
  short: "The flywheel",
  title: "The flywheel: talent density → candor → fewer controls",
  thesis:
    "Netflix's culture is a sequence, not a menu. Raise talent density, then candor, then remove controls, and repeat. Skip the order and “freedom” turns into chaos.",
  minutes: 8,
  blocks: [
    h("The idea"),
    p(
      "No Rules Rules (Reed Hastings with Erin Meyer) explains how Netflix built a culture of **freedom and responsibility**. The book's structure is the lesson: three ingredients, introduced in a set order, cycled three times with growing intensity.",
    ),
    steps(
      ["Build up talent density", "A workforce of people who are excellent at the work and to work with. With them, you can trust judgment over rules."],
      ["Increase candor", "High performers learn faster with constant, direct feedback in every direction, including upward to leaders."],
      ["Remove controls", "With talented people giving each other honest feedback, rules and approvals matter less, so you replace them with context."],
    ),
    p(
      "The book runs the cycle three times. First: build talent, then candor, then remove the vacation and expense rules. Second: pay top of market, then open the books, then remove decision approvals. Third: the keeper test, then feedback circles, then leading with context instead of control. A final section takes the culture global.",
    ),
    h("Why the sequence matters"),
    p(
      "Remove controls while talent density is low and you get mistakes nobody catches. Push candor without talent density and you get unkind people being “honest”. Raise talent density without candor and you get stars who don't learn from each other. Each element is the safety net for the next one.",
    ),
    note(
      "truth",
      "The book is a success story told by the winner.",
      "Netflix's culture coincided with extraordinary market success, but that doesn't prove the culture caused it. Plenty of firms with harsh “high-performance” cultures failed and wrote no books. Treat these practices as patterns tested at one company, not laws. The book is honest about some limits, most explicitly that the model suits creative, innovation-driven work and not safety-critical work.",
    ),
    note(
      "evidence",
      "What the evidence base is",
      "Mostly case material and interviews with Netflix employees (Erin Meyer's contribution). Some of the cited research is solid, and some practices have no outside evidence at all. Tags in later modules apply to the specific claim they sit on.",
      "Guessing",
    ),
    h("The IC PM lens: you run a micro-culture"),
    p(
      "You can't change company-wide policy. But a squad of 6–12 people has its own culture, and the PM shapes it more than anyone: you set the decision process, the feedback norms, how context flows, and how failures get discussed. You can run your own version of the sequence:",
    ),
    table(
      ["Element", "Company version", "Your squad version"],
      ["Talent density", "Hire top, pay top, keeper test", "Your own craft bar; zero tolerance for brilliant jerks; honest, early escalation of chronic underperformance; a squad strong people want to join"],
      ["Candor", "Feedback everywhere, including to the CEO", "Ask for feedback first; 4A feedback with engineering, design and the EM; Start/Stop/Continue in retros"],
      ["Remove controls", "No vacation, expense or approval rules", "Remove one approval gate you own; decisions made by informed captains; context briefs instead of specs"],
    ),
    note(
      "culture",
      "In Indian orgs, the sequence matters even more",
      "In hierarchical settings, if you remove controls before building candor, people won't tell you what's going wrong. They'll wait to be told. Build the candor muscle first. It's also the one people say they value more often than they practice it.",
    ),
  ],
  quiz: [
    sc(
      "Skipping steps",
      "Your EM, inspired by the book, wants to stop design reviews and let engineers ship UI changes directly. Two engineers are new, and one struggles with quality. What would the book suggest?",
      opt("wrong", "Do it now: freedom creates responsibility", "That removes controls before talent density and candor are in place, which is exactly the failure the sequence prevents."),
      opt(
        "best",
        "Keep a light review where the team's judgment isn't proven yet, build feedback habits, and remove the gate once quality is consistently high",
        "Same destination, right order. Remove the control once the safety nets exist.",
      ),
      opt("wrong", "Add more reviews to be safe", "Wrong direction. The issue is the sequencing, not the goal."),
    ),
    sc(
      "What's yours?",
      "Which of these can an IC PM fully run without permission?",
      opt("wrong", "Generous severance for low performers", "Company policy."),
      opt("best", "Informed-captain decision-making for the product decisions you own", "Fully within your remit, and the most directly usable idea in the book."),
      opt("wrong", "Removing the travel approval policy", "Company policy."),
    ),
  ],
  cards: [
    card("The three elements, in order?", "Talent density → candor → remove controls."),
    card("Why does the sequence matter?", "Each element is the safety net for the next."),
    card("The book's main caveat?", "It suits innovation and creative work, not safety-critical or error-intolerant work."),
  ],
  reflect: ["Where is your squad on each of the three elements today? Which one is the bottleneck?"],
  actions: ["Write a one-paragraph statement of your squad's culture that covers all three elements."],
};

const talent: Module = {
  id: "n-talent",
  book: "nrr",
  index: 2,
  short: "Talent density",
  title: "Talent density, and what an IC can actually do about it",
  thesis:
    "Performance is contagious in both directions. As an IC you can't fire anyone, but you decide what you tolerate, what bar you hold in your own work, and whether strong people want to work with you.",
  minutes: 9,
  blocks: [
    h("The idea"),
    p(
      "The book's origin story: early in its life, Netflix had to lay off a large share of its staff and kept only the strongest people. Hastings expected morale to collapse. Instead, the smaller team got more done and was more energized. His conclusion was that excellent colleagues are the best perk, and that a leader's most important job is keeping **talent density**, the share of people who are excellent at the work and to work with, high.",
    ),
    ul(
      "**Performance is contagious.** A few low performers drag a team down. They absorb manager time, lower the bar for “good enough”, and push strong people to leave or disengage.",
      "**Brilliant jerks cost more than they produce.** Even when individually excellent, their effect on others' candor, collaboration and effort makes teams worse. Netflix chose not to tolerate them.",
      "**Density beats size.** A small team of excellent people often outperforms a larger average one. Coordination costs fall, and decisions are made by people who can be trusted with them.",
    ),
    note(
      "evidence",
      "The “bad apple” research is real but small.",
      "The book cites Will Felps' experiments, in which one planted bad apple (a jerk, a slacker or a pessimist) noticeably reduced group performance. The wider review (Felps, Mitchell & Byington, 2006) supports the idea that negative behavior affects groups more than positive behavior helps them. But these were small lab groups, and the effect size in real teams is uncertain.",
      "Likely",
    ),
    h("What an IC PM can do"),
    table(
      ["Lever", "In practice"],
      ["Your own density", "Be the PM strong engineers want to work with: crisp problem framing, fast decisions, generous credit, no priority churn. Talent density starts with you."],
      ["Hiring", "In the interview loops you sit on, hold the bar. “Good enough to fill the role” is how density erodes. Write specific evidence in your feedback, not vibes."],
      ["Brilliant jerks", "Name the behavior and its cost with 4A feedback. If it continues, escalate with specifics. Tolerating it tells everyone what's acceptable."],
      ["Low performance", "Give direct feedback early. If you see a problem, tell the person's manager, with examples, privately and fairly, before it becomes a crisis."],
      ["Team composition", "Push for small, senior squads where the work needs judgment. Resist “add headcount” as the default fix."],
    ),
    note(
      "truth",
      "Kindness to a struggling teammate isn't silence.",
      "Quietly working around someone who isn't performing feels kind. It isn't kind to them (they don't learn), to the team (they absorb the work), or to you (your outcomes suffer). The kind version is early, specific, private feedback.",
    ),
    note(
      "culture",
      "Escalating without betrayal",
      "In close-knit Indian teams, going to someone's manager can feel like betrayal. Sequence it. First, tell the person directly, with specifics. Second, tell them you'll raise it if it continues. Third, raise it, using the same specifics. No surprises.",
    ),
    h("Spotting a brilliant jerk"),
    ul(
      "Dismisses others' ideas in meetings, and people go quiet when they speak.",
      "Hoards context: “Only I know how the payout service works.”",
      "Excellent individual output, but others avoid working with them.",
      "Practises “brutal honesty” without positive intent: candor used as a weapon.",
    ),
    p("The line the book draws between candor and jerk behavior is **intent and effect**. Candor aims to help the other person. Jerk behavior serves the speaker's ego."),
  ],
  quiz: [
    sc(
      "The star engineer",
      "Your strongest engineer ships fast but mocks others' code in public reviews. Two juniors have stopped asking questions. What do you do?",
      opt("wrong", "Nothing. Output matters most.", "The hidden cost is everyone else's learning and candor, and it compounds."),
      opt(
        "best",
        "Give them 4A feedback (the specific behavior, its effect on the team's speed, what to do instead) and tell their EM if it continues",
        "Direct, specific and fair, with escalation that holds no surprises.",
      ),
      opt("wrong", "Complain to the EM without telling the engineer", "That breaks the book's “say it to their face” principle."),
    ),
    sc(
      "Headcount",
      "Your area is behind. Leadership offers three junior engineers. Your EM would rather have one senior. Which view is consistent with the book?",
      opt("partial", "Take the three juniors. More hands.", "Sometimes right for operational work, but for complex, judgment-heavy work density usually wins."),
      opt("best", "Argue for the senior, with reasoning about coordination costs and the judgment the work needs", "This is the density argument, made with specifics."),
      opt("wrong", "Take neither", "That leaves the problem unsolved."),
    ),
  ],
  cards: [
    card("What is talent density?", "The share of people who are excellent at the work and to work with."),
    card("What does “performance is contagious” mean?", "Low performers drag teams down, and high performers lift them."),
    card("What is a brilliant jerk?", "Individually excellent, but net negative for the team."),
    card("An IC's levers for density?", "Your own bar, the interview bar, direct feedback, honest escalation."),
  ],
  reflect: ["Who in your squad raises the bar, and who lowers it? What have you been tolerating?"],
  actions: ["Give one piece of 4A feedback about a team behavior you've been tolerating.", "Rewrite your last interview feedback with specific evidence."],
};

const candor: Module = {
  id: "n-candor",
  book: "nrr",
  index: 3,
  short: "Candor (4A)",
  title: "Candor, with the 4A rules",
  thesis:
    "Say what you really think, with positive intent, especially upward. The 4A rules turn candor from a personality trait into a protocol you can learn.",
  minutes: 13,
  blocks: [
    h("The idea"),
    p(
      "Netflix asks people to say what they really think, with positive intent, in every direction, including to their boss and to leaders several levels up. The logic: talented people improve fastest with continuous honest feedback, and most organizations waste enormous amounts of learning by avoiding it. Two guardrails make it work:",
    ),
    ul(
      "**Positive intent.** Candor is for the other person's benefit and the company's, not for venting or proving you're right.",
      "**Say it to their face.** Only say about someone what you'd say to them directly. Talking behind people's backs is the opposite of candor.",
    ),
    h("The 4A feedback guidelines"),
    table(
      ["Role", "A", "What it means", "PM example"],
      ["Giving", "Aim to assist", "The feedback must be meant to help the person or the company, not to relieve your frustration. Say how it helps.", "“I want our next leadership review to go well for you, so…”"],
      ["Giving", "Actionable", "Focus on what the person can do differently.", "“Lead with the decision you need, then the data. Two slides at most before the ask.”"],
      ["Receiving", "Appreciate", "The natural reaction is defensiveness. Instead, listen, ask questions, and say thank you.", "“Thanks. Can you give me an example from today?”"],
      ["Receiving", "Accept or discard", "You don't have to act on every piece of feedback, but consider it seriously and close the loop.", "“I'm going to try X. On Y, I see it differently, because…”"],
    ),
    h("Start with feedback to the leader"),
    p(
      "The book's advice is to build candor by having leaders ask for feedback and respond well, visibly. In a squad, *you* lead the process. Ask your EM, your designer and two engineers: “What's one thing I do that makes your job harder?” Then act on one thing, publicly. That's how the team learns candor is safe.",
    ),
    p("The book also draws on the idea of **belonging cues**, signals that the relationship is safe, when you receive feedback: thanking people, never punishing them, and showing that something changed."),
    h("Rituals that make candor routine"),
    ul(
      "**Feedback as a standing 1:1 agenda item**, so it never needs a special occasion.",
      "**Start / Stop / Continue:** each person names one thing a colleague should start, stop and continue doing. Works well in retros.",
      "**Live 360s:** the book describes face-to-face sessions where everyone gives feedback to everyone. It's intense. Try a light version with 4–6 people who trust each other, and read the 4A rules aloud first.",
    ),
    tool("feedback-4a"),
    note(
      "culture",
      "India: high stated value for candor, lower practised candor, especially upward",
      "You said people around you appreciate honest conversations. That's probably true between peers. The harder test is upward: does anyone tell a director, in the meeting, that their plan is weak? Erin Meyer's research (The Culture Map) places India toward the indirect, hierarchical end of her scales relative to the US or the Netherlands. In practice: give upward feedback 1:1 first, ask permission (“Can I share a concern about the plan?”), frame it with data and the shared goal, and never surprise a senior in front of their peers.",
    ),
    note(
      "mistake",
      "The compliment sandwich",
      "Praise, then criticism, then praise teaches people to brace whenever you praise them, and the real message gets lost. Give praise separately and specifically. Give improvement feedback separately and specifically.",
    ),
    note(
      "evidence",
      "Feedback helps, but not always.",
      "A major meta-analysis (Kluger & DeNisi, 1996) found that feedback improves performance on average, but in roughly a third of cases it made performance worse, especially when it pointed attention at the self (“you're careless”) rather than the task. That's the research case for 4A's “actionable” rule: talk about the behavior and the task, not the person's identity.",
      "Likely",
    ),
    script(
      "Upward feedback to your manager, calibrated for an Indian office",
      ["You", "Do you have five minutes? I'd like to share an observation about yesterday's roadmap review. I think it could help the next one."],
      ["You", "When we presented the ads roadmap, the trade-offs slide came after twelve slides of context, and the VP asked for the decision twice."],
      ["You", "I think we lost time and a bit of credibility. Next time, could we lead with the decision and two options, and keep the context as backup?"],
      ["Manager", "Hmm. I thought they wanted the context."],
      ["You", "That's fair. You know them better than I do. Could we try it once and see?"],
    ),
  ],
  quiz: [
    sc(
      "The designer's screen",
      "The designer's new insights screen is beautiful but too dense for owners reading it at night. Which feedback follows 4A?",
      opt("wrong", "“This is too cluttered. Partners won't get it.”", "It isn't actionable, and it doesn't show any intent to help."),
      opt(
        "best",
        "“I want this to land with owners. They read it at 11 pm, tired. Can we cut to three numbers and one recommended action above the fold, and test it with five owners?”",
        "It aims to assist (shared goal), it's actionable (a specific change), and it proposes a test.",
      ),
      opt("wrong", "Say nothing and fix it in the PRD later", "That's avoiding candor, and the designer never learns."),
    ),
    sc(
      "On the receiving end",
      "Your EM says your PRDs change too often mid-sprint. You disagree: the changes were leadership asks. What's the 4A response?",
      opt("wrong", "Explain that it isn't your fault", "That's defensive. You skipped Appreciate."),
      opt(
        "best",
        "Thank them, ask for an example and what it cost, then decide: accept (for example, freeze scope at sprint start and absorb leadership asks into the next sprint) or explain what you'll do instead",
        "Appreciate, then Accept or discard, with the loop closed.",
      ),
      opt("partial", "Agree to everything to keep the peace", "You appreciated, but skipped accept-or-discard, and you may promise what you can't deliver."),
    ),
  ],
  cards: [
    card("The candor principle?", "Say what you really think, with positive intent."),
    card("4A for the giver?", "Aim to assist. Actionable."),
    card("4A for the receiver?", "Appreciate. Accept or discard."),
    card("Where should candor start?", "With leaders asking for feedback and reacting well, visibly."),
    card("What is Start/Stop/Continue?", "One thing to start, stop and continue doing, per person."),
    card("What did Kluger & DeNisi find?", "Feedback aimed at the self rather than the task often lowers performance."),
  ],
  reflect: [
    "What feedback have you been holding back from someone senior? What's the 4A version of it?",
    "When did you last receive tough feedback? Did you appreciate it, or defend yourself?",
  ],
  actions: [
    "Ask your EM and your designer: “What's one thing I do that makes your job harder?”",
    "Add feedback as a standing item in one recurring 1:1.",
    "Run Start/Stop/Continue in your next retro.",
  ],
};

const controls: Module = {
  id: "n-controls",
  book: "nrr",
  index: 4,
  short: "Remove controls",
  title: "Remove controls: your squad's approval gates",
  thesis:
    "Netflix replaced its vacation and expense rules with one principle: act in the company's best interest. Your squad's version is to find the approval gates you own and replace them with context.",
  minutes: 8,
  blocks: [
    h("The idea"),
    p(
      "Once talent density and candor were in place, Netflix dropped its vacation policy (take what you need) and its expense approvals (act in the company's best interest). It replaced rules with context and checks after the fact. According to the book, three things made it work:",
    ),
    ul(
      "**Leaders model the behavior.** If the boss never takes leave, “unlimited vacation” means none. Leaders took real vacations and talked about them.",
      "**Context instead of rules.** Managers explain what's appropriate in their area. For example, if you're in finance, don't take two weeks off at quarter close.",
      "**Check afterwards, occasionally, and act on abuse.** Spot checks, transparency, and firing the people who abused the freedom, so the trust isn't naïve.",
    ),
    note(
      "evidence",
      "Unlimited vacation can mean less vacation.",
      "Several reports from HR providers suggest people on unlimited plans sometimes take fewer days, because uncertainty about the norm makes them cautious. Netflix's answer, leaders visibly taking time off, is the critical ingredient, not the policy itself.",
      "Likely",
    ),
    h("The IC PM version: your approval gates"),
    p("You don't own the expense policy, but you probably own or co-own some gates in your squad's process. Common ones:"),
    table(
      ["Gate", "Why it exists", "Replace it with context"],
      ["PM signs off every copy change", "To avoid errors in partner-facing text", "A copy guide with tone examples. The PM reviews only money- or penalty-related text."],
      ["PM approves which experiments run", "To avoid conflicting experiments", "An experiment registry plus guardrail metrics. Engineers and analysts launch within the guardrails."],
      ["Design waits for PM review before user testing", "Alignment", "A shared problem brief. Designers test freely and share what they learn."],
      ["The PM triages every bug", "Prioritization", "A written severity rubric. EM and QA triage; the PM reviews only P0/P1 issues with money impact for partners."],
    ),
    note(
      "ic",
      "Where to keep controls",
      "Keep explicit approvals where errors are irreversible or expensive for partners: payout logic, deductions, penalties, legal and tax text, anything that changes what partners are charged. That's the book's error-prevention exception, covered in the Context, not control module.",
    ),
    h("Model the behavior"),
    p(
      "If you answer messages at midnight and while on leave, your team learns that's the norm, whatever the policy says. Taking real time off and leaving clear context (“these decisions X can make; these can wait”) is a small but very visible act of freedom and responsibility.",
    ),
  ],
  quiz: [
    sc(
      "Copy approvals",
      "Engineers in your squad can't ship a typo fix without your sign-off, and you've become a bottleneck. What's the best change?",
      opt("wrong", "Keep it. Quality matters.", "The gate costs more than the errors it prevents."),
      opt("best", "Write a short copy guide (tone, terms, languages, what needs review) and review only money- or penalty-related text", "Context replaces control, and the control stays where errors are costly."),
      opt("partial", "Remove every review immediately, including payout notices", "Right direction, wrong scope. Keep controls where mistakes hurt partners."),
    ),
    sc(
      "A week away",
      "You're going on leave during a feature rollout. Which approach reflects freedom and responsibility?",
      opt("wrong", "Ask the team to wait for you on every decision", "That's control by absence."),
      opt("best", "Write a context note (goals, guardrails, who decides what, what's worth interrupting you for), then actually stay off messages", "Context plus modeling the behavior."),
      opt("wrong", "Stay online, just in case", "That teaches the team leave isn't real, and that they can't decide without you."),
    ),
  ],
  cards: [
    card("Netflix's expense principle?", "Act in the company's best interest."),
    card("What made removing controls work?", "Leaders model it, managers give context, and there are checks after the fact with action on abuse."),
    card("The IC PM version?", "Find the approval gates you own and replace them with context."),
    card("Where should you keep controls?", "Where errors are irreversible or costly: payouts, deductions, penalties, legal text."),
  ],
  reflect: ["Which approval in your squad exists because of one past mistake? Is it still worth what it costs?"],
  actions: ["List every approval gate you personally hold, and remove one.", "Write a “when I'm away” context note."],
};

const pay: Module = {
  id: "n-pay",
  book: "nrr",
  index: 5,
  short: "Pay & bonuses",
  title: "Top-of-market pay, no bonuses: the lessons even if you don't set pay",
  thesis:
    "Netflix pays each person their top market rate and skips performance bonuses. You don't set pay, but the logic changes how you think about your own market value, and about why metric-tied bonuses distort product decisions.",
  minutes: 7,
  blocks: [
    h("The idea"),
    ul(
      "**Pay top of personal market.** For creative roles, the book argues one exceptional person beats several average ones, so pay what it takes to get and keep them. For operational roles, where great is only a bit better than good, pay the market rate.",
      "**No performance bonuses.** Put the money into salary instead. Bonuses tie people to targets set in advance, which go stale in fast-changing businesses. A strong salary lets people do what's best for the company *now*.",
      "**Know your market.** Netflix encouraged people to talk to recruiters and learn what they're worth, so it could raise pay before people left.",
    ),
    note(
      "evidence",
      "The “10x performer” and the creative/operational split",
      "The idea that top performers are many times more productive traces back partly to small, methodologically weak studies (for example, Sackman et al., 1968). Performance really does vary a lot, but the precise “10x” is folklore. The creative/operational distinction is a useful lens, not a measurement.",
      "Contested",
    ),
    note(
      "evidence",
      "Bonuses and creative work",
      "Lab studies (for example, Ariely et al., 2009) found that high-stakes incentives can hurt performance on cognitive tasks while helping on simple mechanical ones. Field evidence is more mixed. The narrower claim, that bonuses tied to annual metrics distort decisions in fast-changing environments, is well supported by Goodhart's-law examples.",
      "Likely",
    ),
    h("The IC PM lens"),
    table(
      ["Idea", "What it means for you"],
      ["Know your market", "Talk to recruiters once or twice a year, not to leave, but to know your value and which skills the market rewards. The book treats this as healthy, not disloyal."],
      ["Metric-tied incentives distort", "If your rating depends on a target set a year ago (say, ads revenue), watch for it pulling you toward bad partner outcomes. Name the conflict out loud and propose guardrails."],
      ["The rockstar argument in your squad", "When someone asks “more people or better people?”, make the density argument with specifics."],
    ),
    note(
      "tip",
      "The link to Measure What Matters",
      "John Doerr makes a related point about OKRs: keep them separate from compensation, or people sandbag their targets. Same logic here: if your incentives punish you for killing a bad bet, you won't kill it.",
    ),
    note(
      "culture",
      "The Indian context",
      "Talking to recruiters can read as disloyal in many Indian companies, and 60–90 day notice periods change the bargaining dynamics. You can still know your market quietly, through peer data, compensation surveys and conversations with ex-colleagues.",
    ),
  ],
  quiz: [
    sc(
      "The conflicting incentive",
      "Your half-year goal is ads revenue +25%. You find that small partners lose money on ads at the current defaults. What's the move consistent with the book?",
      opt("wrong", "Hit the target. It's what you're measured on.", "That's the exact distortion the book warns about, and it harms partners."),
      opt("best", "Raise the conflict openly with data, propose a partner-ROI guardrail, and accept a lower revenue target if needed", "It's candor about the incentive itself, in the company's long-term interest."),
      opt("wrong", "Quietly sandbag the feature", "That's silent disagreement, which the book treats as disloyal. Say it out loud."),
    ),
  ],
  cards: [
    card("Pay top of personal market: why?", "One exceptional person beats several average ones in creative roles."),
    card("Why no bonuses?", "Targets go stale, and a salary lets people do what's right now."),
    card("Creative vs operational roles?", "Creative work has huge upside from great people (pay top). Operational work has a ceiling (pay market)."),
  ],
  reflect: ["Do any of your incentives push you against partner interest? Have you said so out loud?"],
  actions: ["Write down an estimate of your market value and the three skills that would raise it most."],
};

const openBooks: Module = {
  id: "n-open-books",
  book: "nrr",
  index: 6,
  short: "Open the books",
  title: "Open the books, and sunshine your mistakes",
  thesis:
    "Share information widely, including the uncomfortable kind, and own your mistakes loudly. Transparency is how you give people the context to act without rules.",
  minutes: 9,
  blocks: [
    h("The idea"),
    p(
      "Netflix shares information that most companies keep at the top: strategy, financials, sensitive organizational decisions. The principle is that people trusted with information make better decisions and feel more responsible. **Sunshining** is the practice of being open about bad news and mistakes.",
    ),
    ul(
      "**Open the books:** the book describes Netflix sharing sensitive financial information widely inside the company, including results before they were public, and trusting people with it.",
      "**Sunshine your mistakes:** leaders talk openly about their own mistakes. The book's shorthand is to whisper wins and shout mistakes. When leaders admit errors, others feel safe to take risks and admit theirs.",
      "**Share the hard things too:** reorganizations, why someone left, what went wrong in a launch.",
    ),
    note(
      "evidence",
      "When admitting mistakes helps you, and when it hurts",
      "The pratfall effect (Aronson and colleagues, 1966) suggests competent people become more likeable after a small blunder, but people who don't yet seem competent get no such boost. The book makes the same point: build credibility first, then sunshine freely. A new PM who opens with “I've made lots of mistakes” may lose trust. An established PM who sunshines a failed bet builds it.",
      "Likely",
    ),
    h("The IC PM lens"),
    table(
      ["Practice", "Your version"],
      ["Open the books", "Share the real numbers with your squad: partner adoption, revenue, costs, what leadership is worried about. Engineers make better trade-offs when they know the economics."],
      ["Sunshine mistakes", "When a bet fails, write a short sunshine memo and share it widely: what you bet, what happened, what you learned, what you'll do differently."],
      ["Explain decisions", "Share why you prioritized X over Y, including the parts that make you look less certain."],
    ),
    note(
      "truth",
      "If your company is listed, “open the books” has legal limits.",
      "At a publicly listed company, unpublished financials can be price-sensitive information under insider-trading rules. As an IC you can't copy the book's pre-earnings sharing. Share what's within your authority (product metrics, experiment results, your own reasoning), and check with your manager or compliance when unsure.",
    ),
    h("The sunshine memo"),
    steps(
      ["The bet", "What we believed and why, in two sentences."],
      ["What happened", "Results with numbers. No spin."],
      ["What I got wrong", "In the first person. Name your judgment, not the team's execution."],
      ["What we learned", "The insights that change future decisions."],
      ["What's next", "Kill, iterate or pivot, and when we'll decide."],
    ),
    note(
      "culture",
      "Saving face vs sunshining",
      "In many Indian workplaces, admitting a mistake publicly can feel like losing face, for you and for your boss. Ask your manager first: “I'd like to share what went wrong with the offers test openly with the wider team. Any concerns?” That removes the surprise, and it often makes them a co-owner of the openness.",
    ),
  ],
  quiz: [
    sc(
      "The failed experiment",
      "Your “smart offers” experiment cut partner net payout by 4% with no increase in orders. What's the sunshine response?",
      opt("wrong", "Quietly roll it back and move on", "Everyone loses the lesson, and the team learns failures get hidden."),
      opt("best", "Share a short memo with your squad and neighbouring teams: the bet, the result, your misjudgment, the lesson, the next step", "Specific, first-person and open. It builds trust and makes risk-taking safe."),
      opt("partial", "Present it as “valuable learnings”, without numbers", "Spin undermines the trust that sunshining is supposed to build."),
    ),
    sc(
      "Sharing the reasoning",
      "Engineers ask why the ads roadmap comes before the bug backlog. Which answer is most in the spirit of the book?",
      opt("wrong", "“Leadership decided.”", "That shares no context, so the team can't make good trade-offs."),
      opt("best", "Share the real reasoning: the revenue context, the partner impact, what you traded off, and what would change the priority", "Open books, at the scale of your squad."),
    ),
  ],
  cards: [
    card("What is sunshining?", "Openly sharing bad news and mistakes."),
    card("The book's shorthand for mistakes?", "Whisper wins, shout mistakes."),
    card("What is the pratfall effect?", "A blunder makes people who are already seen as competent more likeable."),
    card("The parts of a sunshine memo?", "The bet, what happened, what I got wrong, what we learned, what's next."),
  ],
  reflect: ["What mistake from last quarter haven't you sunshined yet?"],
  actions: ["Write and share one sunshine memo about a past bet.", "Share your area's real numbers with the squad in the next planning meeting."],
};

const captain: Module = {
  id: "n-captain",
  book: "nrr",
  index: 7,
  short: "Informed captain",
  title: "No decision approvals: the informed captain",
  thesis:
    "Every significant decision should have one captain who farms for dissent, tests big ideas, makes the call, and owns it. For an IC PM, this is the most directly usable idea in the book.",
  minutes: 12,
  blocks: [
    h("The idea"),
    p(
      "Netflix removed decision approvals: people don't need their boss's sign-off. Instead, each decision has an **informed captain**, the person closest to the problem, who gathers input (especially disagreement) and then decides. The book's guidance:",
    ),
    ul(
      "**Don't seek to please your boss.** Seek to do what's best for the company. The boss's opinion is input, not an order.",
      "**Farm for dissent.** Actively look for opposing views. Netflix uses a shared memo where colleagues rate the idea from −10 to +10 and comment, which makes disagreement visible.",
      "**Socialize the idea.** For bigger decisions, talk to many people to understand how it will land.",
      "**Test big ideas.** When the stakes are high and a test is possible, test.",
      "**Make the bet as captain.** The decision is yours. And disagreeing silently isn't loyalty.",
      "**Afterwards, celebrate or sunshine.** Nobody is blamed for a well-reasoned bet that fails.",
    ),
    note(
      "evidence",
      "Diverse input improves decisions, if the dissent is really heard.",
      "Research on group decisions (groupthink, the hidden-profile studies) shows groups underuse unshared information and dissenting views. Structured dissent, such as devil's advocacy or anonymous scoring, improves decision quality in many studies. The −10 to +10 memo is a simple structured-dissent tool.",
      "Likely",
    ),
    h("The PM as informed captain"),
    steps(
      ["Name the captain explicitly", "Put it in the doc header: “Decision owner: [you]. Input from: EM, design, analytics, partner ops, legal. Decision date: X.” In hierarchical orgs, naming the owner early stops a senior person from assuming they decide."],
      ["Write the bet", "The problem, the proposed bet, the alternatives, the expected effect, the partner-benefit metric, the risks."],
      ["Farm dissent", "Ask for a −10 to +10 rating with a comment. Seek out the person most likely to disagree, especially people closest to partners, like account managers and support."],
      ["Test if you can", "If the bet is reversible and testable, run an experiment. If not, decide with the best information you have."],
      ["Decide, communicate, commit", "Decide on the date you set. Share the decision and the reasoning, including the dissent you didn't follow and why."],
      ["Celebrate or sunshine", "Close the loop either way."],
    ),
    tool("dissent-farm"),
    note(
      "culture",
      "When the HiPPO has an opinion",
      "In Indian orgs, a director's offhand comment (“let's put ads on the home screen”) can harden into an order. Treat it the way the book does: as input. Add it to the dissent farm with a rating, credit the idea, and decide on the merits. If you decide against it, tell them first, privately, with your reasoning. Most senior people respect a well-reasoned captain more than a compliant one. Check that assumption with your manager.",
    ),
    note(
      "mistake",
      "Farming agreement instead of dissent",
      "Sending a doc to friendly reviewers and collecting +8s isn't farming dissent. If nobody rated it below zero, either you have a great idea or you asked the wrong people. Usually it's the second.",
    ),
    note(
      "ic",
      "What an IC can't captain",
      "Decisions formally owned elsewhere: pricing policy, commission, legal terms. You can still write the bet, farm the dissent, and hand the real captain a sharper decision.",
    ),
  ],
  quiz: [
    sc(
      "A senior opinion",
      "In a review, your director says “Let's add an ads upsell after every payout.” You think it will feel predatory. What's the informed-captain move?",
      opt("wrong", "Build it. It's the director's call.", "The boss's opinion is input. Pleasing the boss isn't the goal."),
      opt("partial", "Argue hard, there in the meeting", "That's candor, but publicly surprising a senior can backfire in hierarchical settings."),
      opt(
        "best",
        "Add it to the decision doc as an option, farm dissent (including partner ops), maybe test a light version, then decide and walk the director through your reasoning 1:1 first",
        "Captaincy and candor, calibrated to the culture.",
      ),
    ),
    sc(
      "Too much agreement",
      "Your proposal got eight ratings, all between +5 and +9. What next?",
      opt("partial", "Ship it", "Maybe it's good, but you haven't farmed dissent yet."),
      opt("best", "Find the people most likely to disagree (support, partner ops, finance) and ask them directly", "Unanimous early agreement usually means you sampled the wrong people."),
    ),
  ],
  cards: [
    card("What is an informed captain?", "One person who owns a decision after gathering input."),
    card("How does Netflix farm for dissent?", "A shared memo where people rate the idea −10 to +10 and comment."),
    card("What does “don't seek to please your boss” mean?", "The boss's opinion is input. Do what's best for the company."),
    card("What happens after the bet?", "Celebrate success, or sunshine the failure."),
    card("The book's view of silent disagreement?", "It's disloyal. Say it."),
  ],
  reflect: ["Which decision are you waiting for permission on that you could captain yourself?"],
  actions: ["Run your next decision doc through the Dissent Farm.", "Name the decision owner explicitly in your next PRD header."],
};

const keeper: Module = {
  id: "n-keeper",
  book: "nrr",
  index: 8,
  short: "Keeper test",
  title: "The keeper test: run it on yourself",
  thesis:
    "Netflix managers ask whether they'd fight to keep each person. You can't run that on others, but you can ask your manager to run it on you, and act on what you hear.",
  minutes: 7,
  blocks: [
    h("The idea"),
    p(
      "The keeper test asks managers: if someone on your team said they were leaving for a similar job elsewhere, would you fight hard to change their mind? If not, the book's answer is to give them a generous severance now, and find someone you would fight for.",
    ),
    ul(
      "**A team, not a family.** Netflix compares itself to a professional sports team. Everyone has to be excellent in their position, and the roster changes as needs change. A family's bond is unconditional. A team's isn't.",
      "**Generous severance** makes it easier for managers to act and less damaging for the person who leaves.",
      "**The keeper test prompt.** Employees are encouraged to ask their manager: “If I were thinking of leaving, how hard would you work to change my mind?”",
      "**Handling fear.** The book admits this creates fear, and describes ways to reduce it: being open about why people leave, and holding Q&As after exits.",
    ),
    note(
      "evidence",
      "No outside evidence that the keeper test improves performance",
      "It's one company's practice, with high pay and generous severance, in a US labour market. Its effect on performance, fear and innovation elsewhere is unknown. Copy the “let go if not a keeper” half without the top pay and generous severance, and you just get a harsher company.",
      "Guessing",
    ),
    h("The IC PM lens: run it on yourself"),
    p("The most useful version for you is the keeper test prompt. It turns a vague “How am I doing?” into a sharp question."),
    script(
      "The keeper test prompt, adapted",
      ["You", "I want to be sure I'm adding the kind of value you'd fight to keep. If I told you I was considering an offer, how hard would you push to keep me, and why?"],
      ["Manager", "I'd definitely want to keep you…"],
      ["You", "Thanks. What would make it an easy yes? And what's one thing that, if it changed, would make it a no-brainer?"],
    ),
    p("Listen for specifics. “You're great” is useless. “Your ads work is solid, but I need you to drive decisions without escalating them to me” is gold."),
    note(
      "culture",
      "How Indian managers often answer",
      "Many managers will give a warm, polite answer. Ask the follow-up (“What would make it a no-brainer?”) and give them time. You can also send the question in writing before the 1:1 so they can prepare.",
    ),
    h("The inverse keeper test"),
    p("Ask yourself: would I fight to stay in this role? If the honest answer is no, that tells you something about your own growth, not just about the company."),
  ],
  quiz: [
    sc(
      "The warm answer",
      "Your manager answers the keeper test prompt with “Of course! You're doing great!” What next?",
      opt("wrong", "Take it as a yes", "It's vague, and you learn nothing you can act on."),
      opt("best", "Ask “What would make it a no-brainer?” and “Where am I spending time on the wrong things?”", "Follow-ups turn a polite answer into specifics."),
      opt("partial", "Push for a formal rating", "Specific, but a formal rating misses the qualitative signal you need."),
    ),
  ],
  cards: [
    card("What is the keeper test?", "Would I fight hard to keep this person if they said they were leaving?"),
    card("Team or family?", "A team, like a pro sports roster: excellence in every position, and the roster changes as needs change."),
    card("What is the keeper test prompt?", "The employee asks the manager how hard they'd fight to keep them."),
  ],
  reflect: ["If your manager answered the keeper test prompt honestly today, what would they say?"],
  actions: ["Ask your manager the keeper test prompt in your next 1:1."],
};

const context: Module = {
  id: "n-context",
  book: "nrr",
  index: 9,
  short: "Context, not control",
  title: "Lead with context, not control",
  thesis:
    "When an engineer makes a bad call, ask what context you failed to give. A PM's highest-leverage artifact isn't the spec. It's the context that lets the team decide well without you.",
  minutes: 11,
  blocks: [
    h("The idea"),
    p(
      "Netflix leaders aim to lead with context, not control: share the strategy, goals, stakes and constraints so people can make good decisions themselves, rather than telling them what to do or approving their choices. The book's conditions for this to work:",
    ),
    ul(
      "**High talent density.** People can be trusted with judgment.",
      "**The goal is innovation, not error prevention.** In safety-critical or error-intolerant work (aviation, medicine, payments), control is often right.",
      "**A loosely coupled system.** Teams can decide without affecting everyone else.",
    ),
    p(
      "Netflix's phrase is **highly aligned, loosely coupled**. Everyone shares the north star and the strategy, but teams make tactical calls independently. The book also uses a tree metaphor: decisions are made out at the branches, not by the CEO at the top.",
    ),
    h("Applied: context vs. control on a partner app"),
    table(
      ["Area", "Mode", "Why"],
      ["Payout settlement, deductions, tax invoices", "Control", "Errors are costly and hard to reverse, and partner trust depends on correctness."],
      ["Penalties and partner-facing policies", "Control, plus legal review", "Fairness and legal exposure."],
      ["Insights screen design, copy, layout experiments", "Context", "Reversible and innovation-driven."],
      ["Notification cadence and timing", "Context with guardrails", "A shared resource, so set a budget and priority rules."],
      ["Ads pricing and auction rules", "Control plus context", "Big money impact, but tactical tests can run within guardrails."],
    ),
    note(
      "truth",
      "Most PMs over-specify where they should give context, and under-control where errors hurt partners.",
      "Pixel-level specs for a reversible insights screen; a one-line ticket for a change to how deductions are shown. Invert that.",
    ),
    h("The context brief"),
    p("Replace the spec with a context brief, or put one in front of it:"),
    steps(
      ["Goal, and why now", "Which partner and business outcome are we after, and why this quarter?"],
      ["Success metrics and guardrails", "The primary metric, the partner-benefit metric in ₹, and what must not get worse."],
      ["Constraints", "Technical, legal, timeline, dependencies."],
      ["Trade-off principles", "For example: “Accuracy beats speed for money numbers.” “One tap during the rush beats completeness.”"],
      ["Decision rights", "What the team decides, what needs a conversation, what needs approval."],
      ["What I want to hear about", "Surprises, conflicts with other teams, partner complaints."],
    ),
    tool("context-control"),
    h("When things go wrong"),
    p(
      "The book's diagnostic question: before blaming the person, ask **what context did I fail to set?** Usually the engineer who built the “wrong” thing was optimizing for something reasonable that you never ruled out.",
    ),
    note(
      "culture",
      "Context in hierarchical teams",
      "Engineers used to detailed instructions may find a context-only brief uncomfortable (“just tell me what you want”). Introduce it gradually: first a brief plus an example solution, then the brief alone. Praise good independent decisions in public.",
    ),
  ],
  quiz: [
    sc(
      "The wrong build",
      "An engineer built a beautiful weekly-trends chart. Partners needed today's issues. What do you do first?",
      opt("partial", "Give feedback about building without checking with you", "Maybe later, but check your own context first."),
      opt(
        "best",
        "Ask what context you failed to set. For example, you never said “owners check at night; today's actionable issue beats trends.”",
        "The book's diagnostic. The fix is better context, not more control.",
      ),
      opt("wrong", "Require PM review before any build", "That adds control where context was what was missing."),
    ),
    sc(
      "Where to control",
      "Which area should keep explicit approval gates?",
      opt("best", "Changes to how payout deductions are calculated and displayed", "Costly, hard-to-reverse errors and partner trust: that's the error-prevention exception."),
      opt("wrong", "Copy on the insights screen", "Reversible. Give context."),
      opt("wrong", "The order of cards on the home screen", "Reversible and testable. Give context."),
    ),
  ],
  cards: [
    card("Lead with context, not control: what does it mean?", "Share goals, stakes and constraints so people decide well themselves."),
    card("Highly aligned, loosely coupled?", "Shared strategy, independent tactical decisions."),
    card("The conditions for context over control?", "Talent density, an innovation goal (not error prevention), loose coupling."),
    card("What to ask when a mistake happens?", "What context did I fail to set?"),
    card("The elements of a context brief?", "Goal and why now, metrics and guardrails, constraints, trade-off principles, decision rights, what to hear about."),
  ],
  reflect: ["Which of your specs could become a context brief? Which area needs more control, not less?"],
  actions: [
    "Write a context brief for your next feature with the Context vs Control tool.",
    "Next time a teammate builds the “wrong” thing, ask what context you didn't set before you give feedback.",
  ],
};

const culture: Module = {
  id: "n-culture",
  book: "nrr",
  index: 10,
  short: "Candor across cultures",
  title: "Candor across cultures: the Indian-office edition",
  thesis:
    "Candor lands differently across cultures. Learn to read upgraders and downgraders, adjust your directness, and keep the honesty while changing the packaging.",
  minutes: 8,
  blocks: [
    h("The idea"),
    p(
      "The book's final section takes Netflix global using Erin Meyer's Culture Map. Cultures differ in how directly they deliver negative feedback, how hierarchical they are, how they decide, and how they build trust. A practice that works in California can feel brutal in Tokyo or Bengaluru, and too soft in Amsterdam.",
    ),
    ul(
      "**Upgraders and downgraders.** Direct cultures use upgraders (“absolutely wrong”, “totally unacceptable”). Indirect cultures use downgraders (“maybe we could consider”, “a little concern”, “kind of”). The same message lands with very different force depending on the words.",
      "**Adapt, don't abandon.** Netflix kept candor but changed how feedback is delivered (more structured, more private, more scheduled) in cultures where direct public feedback is unusual.",
    ),
    note(
      "evidence",
      "Culture maps are generalizations.",
      "Meyer's scales come from research and her consulting work. Country positions are averages, individuals vary hugely, and urban tech workplaces often differ from national norms. Use the scales to anticipate misunderstandings, not to stereotype colleagues.",
      "Likely",
    ),
    h("Decoding feedback in Indian workplaces"),
    table(
      ["What you hear", "What it might mean", "How to check"],
      ["“Let me check and revert.”", "Often no, or not a priority", "“What would make this a yes this sprint?”"],
      ["“It's a bit tricky.”", "Possibly a significant problem", "“On a scale of 1 to 10, how risky is it?”"],
      ["“It's fine, sir.” (from a junior)", "Possibly disagreement they won't voice", "Ask privately, or use anonymous scoring."],
      ["“We'll try our best.”", "An uncertain commitment", "“What would block it?”"],
      ["A long silence in a meeting", "Disagreement", "Follow up 1:1."],
    ),
    note(
      "culture",
      "Your setting: Indian, a mix of startup and big tech, people who value honesty",
      "That's a good base. Calibrate on two axes. Peer vs. upward: peer candor is often fine, while upward candor needs more structure. Public vs. private: correct in private, praise in public. The −10 to +10 dissent scale helps here, because a number lets people disagree without the social cost of the words.",
    ),
    h("Your own directness"),
    p(
      "Know your default. If you tend to soften (“just a small thought”), you may bury important messages. If you're blunt, senior stakeholders may hear you as aggressive. Choose deliberately, per audience.",
    ),
    compare(
      "Same message, miscalibrated",
      ["To a senior VP, in a group meeting: “This plan is wrong.”", "To a direct, senior engineer: “Maybe, if possible, we could kind of consider a small change?”"],
      "Calibrated",
      [
        "To the VP, 1:1 first: “I have a concern about the plan's impact on partners. Can I walk you through the data?”",
        "To the engineer: “The retry logic can double-charge partners. We need to fix it before release.”",
      ],
    ),
  ],
  quiz: [
    sc(
      "Will revert",
      "A partner-ops lead says your rollout plan “looks mostly okay, just a few small concerns, will revert”. Three days later, nothing. What do you do?",
      opt("wrong", "Proceed. They said it was okay.", "Downgraders often carry real concerns."),
      opt("best", "Call them and ask: “What are the concerns, and how big are they, from 1 to 10?”", "This turns an indirect signal into a specific one, privately."),
      opt("wrong", "Escalate to their manager", "Premature, and it damages the relationship."),
    ),
  ],
  cards: [
    card("Upgraders vs downgraders?", "Intensifiers (“absolutely”) vs softeners (“kind of”, “a little”) that change how strongly feedback lands."),
    card("What's the move across cultures?", "Adapt the delivery, keep the candor."),
    card("Why use −10 to +10 ratings?", "Numbers reduce the social cost of dissent."),
    card("Hierarchical-culture rule of thumb?", "Correct in private, praise in public."),
  ],
  reflect: ["What's your default directness, and with whom does it backfire?"],
  actions: ["For one week, note the downgraders in feedback you receive, and probe one of them."],
};

export const nrrModules: Module[] = [system, talent, candor, controls, pay, openBooks, captain, keeper, context, culture];
