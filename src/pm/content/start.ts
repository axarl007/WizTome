import type { Module } from "../types";
import { card, compare, h, note, noteList, opt, p, sc, steps, table, tool, ul } from "./helpers";

export const startModule: Module = {
  id: "start",
  book: "start",
  index: 0,
  short: "Read this first",
  title: "Read this first: these books weren't written for your product",
  thesis:
    "Hooked shapes what users do without thinking. No Rules Rules shapes what your team does with judgment. A partner-app PM needs both, and neither book was written for a merchant app inside a marketplace.",
  minutes: 9,
  blocks: [
    h("Why these two books, together"),
    p(
      "Both books are about designing an environment so the right behavior happens without someone pushing every time. They pull in opposite directions. **Hooked** builds *automaticity*: cues and routines that need less conscious thought with every cycle. **No Rules Rules** builds *judgment*: it removes rules so people make good calls in situations no rule anticipated.",
    ),
    p(
      "As a PM you sit where the two meet. Partner-facing work is mostly about reducing the thinking a busy restaurant owner has to do. Team-facing work is about increasing the judgment your engineers, designers and analysts exercise without you. A classic failure is mixing them up: the PM controls the team with pixel-level specs and approvals, while expecting partners to work out a complex ads dashboard on their own.",
    ),
    table(
      ["", "Hooked", "No Rules Rules"],
      ["Whose behavior", "Restaurant partners (owners, managers, staff)", "Your squad and the stakeholders around it"],
      ["Goal", "Less thought per action", "Better thought per decision"],
      ["Main levers", "Triggers, friction, rewards, stored value", "Talent density, candor, context"],
      ["Failure mode", "Manipulation, notification spam", "Chaos, fear culture"],
      ["Your evidence it's working", "Share of partners doing a valuable behavior at its natural frequency", "Decision speed, quality of dissent, approvals removed"],
    ),

    h("Uncomfortable truth #1: your product isn't B2C"),
    note(
      "truth",
      "A restaurant partner app is small-business software sitting inside a two-sided marketplace. Treat it like a consumer app and you'll misapply Hooked in three specific ways.",
    ),
    steps(
      [
        "The core loop is obligatory, not habitual",
        "Partners accept and prepare orders because the platform rings and because ignoring it costs them money (penalties, rankings). The platform owns that external trigger. You don't need to build that habit, you need to take friction out of it. Hooked earns its keep on the **discretionary** behaviors: checking how the business is doing, fixing the menu, replying to reviews, running offers, understanding payouts.",
      ],
      [
        "The motivation is livelihood, not leisure",
        "A consumer app can reward people with entertainment. A restaurant owner's reward has to be **economically true**. An insight that feels nice but doesn't change their profit is noise, and owners learn to ignore noise fast.",
      ],
      [
        "Your revenue and their profit can diverge",
        "Commission, ad spend and discount co-funding all flow from partner to platform. A habit that raises their spend without raising their profit is the textbook **Dealer** quadrant of Hooked's Manipulation Matrix. In a marketplace that isn't only an ethics problem. It shows up as churn, pressure from trade associations, and regulators taking an interest.",
      ],
    ),
    noteList(
      "partner",
      "What this app assumes about your product. Replace anything that's wrong.",
      [
        "**Surfaces:** order alerts and accept/reject, prep time, item stock toggles, outlet online/offline; menu, photos, prices; offers and ads; ratings, reviews, complaints; payouts, invoices, deductions; business insights.",
        "**Ravi:** owns a two-outlet South Indian restaurant. Runs it from his phone, isn't at either outlet most of the evening, and thinks about money at night.",
        "**Sunil:** evening counter manager at one of Ravi's outlets. Works the kitchen tablet with wet hands during the rush. Hindi-first.",
        "**Farah:** runs a cloud kitchen with four delivery-only brands from one kitchen. Reads dashboards and runs ads, and her margins are thin.",
        "All numbers in examples are illustrative, not your data.",
      ],
      "Guessing",
    ),

    h("Uncomfortable truth #2: half of No Rules Rules isn't yours to implement"),
    p(
      "As an IC PM you don't set pay, you don't run the keeper test on anyone, and you can't scrap the expense policy. Read the book as a wish list for your company and you'll get frustrated and change nothing. Read it as a spec for your own **micro-culture**: the 6–12 people in your squad and the stakeholders around it.",
    ),
    table(
      ["Practice", "Yours to run", "Yours to influence", "Not yours"],
      ["Candor (4A feedback, Start/Stop/Continue)", "In your squad, with your manager", "Cross-team norms", "—"],
      ["Informed captain, farming dissent", "Product decisions you own", "How leadership decides", "—"],
      ["Context, not control", "How you brief engineering and design", "The team operating model", "—"],
      ["Sunshining mistakes", "Your own bets", "Post-mortem culture", "—"],
      ["Talent density", "Your own bar; what you tolerate", "Interview loops you sit on", "Hiring and firing decisions"],
      ["Keeper test", "Asking your manager about yourself", "Your manager's habits", "Running it on others"],
      ["Top-of-market pay, no bonuses", "Knowing your own market value", "—", "Comp policy"],
      ["No vacation or expense rules", "Modelling sane use", "—", "Policy"],
    ),

    h("How each module works"),
    ul(
      "**The idea:** the concept in plain words. Nothing is quoted from the books, so read them for the original stories.",
      "**The mechanism:** why it works, and an evidence check on how strong the claim is.",
      "**Applied:** the concept on a restaurant partner app (Hooked) or an IC PM's squad in an Indian tech org (No Rules Rules).",
      "**Where PMs go wrong:** the common misreadings.",
      "**Practice:** scenarios with an explanation for every option, a hands-on tool, reflection prompts, and a this-week checklist.",
      "**Review:** flashcards on spaced repetition, so the ideas are there when you're in a meeting.",
    ),
    note(
      "evidence",
      "Confidence tags",
      "Both books mix research with anecdote. Where it matters, claims carry a tag. **Certain** means well established. **Likely** means good evidence or a strong inference. **Contested** means the evidence is mixed or the book overstates it. **Guessing** means my extrapolation, especially about your product. Hold these books to the standard of Bad Science.",
    ),
  ],
  quiz: [
    sc(
      "Which behavior deserves a hook?",
      "Your VP asks you to “make the partner app more habit-forming” this quarter. Which behavior is the best candidate to design a full Hook around?",
      opt(
        "partial",
        "Accepting new orders faster",
        "It's frequent and valuable, but the platform's order alert triggers it and penalties enforce it. Gains here come from removing friction (fewer taps, clearer alerts). Calling it a habit project will confuse your team about what they're optimizing.",
      ),
      opt(
        "best",
        "Checking how the day is going (sales, issues, ratings) at a natural break in service",
        "It's discretionary, it can recur daily, and there's a plausible internal trigger behind it: an owner's uncertainty about the day. If the reward is economically true, it can become a real habit that also catches problems early.",
      ),
      opt("wrong", "Uploading new menu photos", "Monthly at best. That's outside the habit zone, so use prompts timed to the right moment and good defaults instead."),
      opt(
        "wrong",
        "Downloading monthly invoices",
        "Infrequent, and nobody wants this to be a habit. Automate it: deliver the statement where the partner already reads things.",
      ),
    ),
    sc(
      "Your first No Rules Rules move",
      "You finish No Rules Rules fired up. As an IC PM, which first move is most realistic and highest-leverage?",
      opt(
        "wrong",
        "Propose to HR that your org drop performance bonuses",
        "That isn't your lever. It also skips the book's sequence: Netflix removed controls only after it had built talent density and candor.",
      ),
      opt(
        "best",
        "Ask your EM and design lead for one piece of candid feedback on how you run the squad, and visibly act on it",
        "The book builds candor with the leader asking for feedback and reacting well, where people can see it. You can do this tomorrow and it costs nothing.",
      ),
      opt(
        "partial",
        "Stop writing specs and tell engineers to “own it”",
        "Right direction (context over control), but without context (goals, constraints, guardrails, metrics), “own it” is abdication. Write the context first.",
      ),
      opt(
        "wrong",
        "Tell a weak teammate's manager they'd fail the keeper test",
        "That isn't your call to make, and it will burn trust. Give the person direct 4A feedback first.",
      ),
    ),
  ],
  cards: [
    card(
      "Why isn't the order-accept loop a Hooked problem?",
      "The platform's alert triggers it and penalties enforce it, so it's obligatory. Improve it by removing friction, not by designing a habit.",
    ),
    card(
      "Three ways a partner app differs from B2C for Hooked?",
      "1) The core loop is obligatory. 2) Livelihood motivation needs economically true rewards. 3) Platform revenue can diverge from partner profit.",
    ),
    card("The core contrast between Hooked and No Rules Rules?", "Hooked builds automaticity (less thought) in users. No Rules Rules builds judgment (better thought) in employees."),
    card("How should an IC PM read No Rules Rules?", "As a spec for your squad's micro-culture: run candor, informed captain, context and sunshining yourself, and influence the rest."),
  ],
  reflect: [
    "List three partner behaviors you'd love to be habitual. For each one: is it obligatory, discretionary, or something that should be automated away?",
    "Which No Rules Rules practices could you start in your squad next week without asking anyone?",
  ],
  actions: [
    "Write down your area's 5–7 discretionary partner behaviors and how often they really happen (pull data if you can).",
    "Pick one practice from the “Yours to run” column to start this week.",
  ],
};

export const synthesisModule: Module = {
  id: "synthesis",
  book: "synthesis",
  index: 1,
  short: "Both books, one cycle",
  title: "Hooked × No Rules Rules: run habit bets like an informed captain",
  thesis:
    "Use No Rules Rules to decide and learn, and Hooked to design. Your best habit bets come from a squad that farms dissent, tests, and sunshines its failures, with an ethics check built in.",
  minutes: 8,
  blocks: [
    h("How the two books fit together"),
    p(
      "Hooked tells you **what** to design. No Rules Rules tells you **how your team should decide, learn and own it**. Here's each Hook step paired with the practice that makes it work in a squad:",
    ),
    table(
      ["Hooked step", "No Rules Rules practice that makes it work"],
      ["Find the internal trigger", "Open the books: share raw partner interviews with the whole squad. Let engineers hear the 5 Whys themselves."],
      ["Simplify the action", "Context, not control: hand the team the ability bottleneck and let them design the fix."],
      ["Design a variable reward", "Farm for dissent: have reward ideas rated from −10 to +10, including by partner ops and support."],
      ["Ask for investment", "Informed captain: decide which investments to ask for, test them, and own the call."],
      ["Manipulation check", "Candor: seek out the most skeptical person. Sunshine your regret signals."],
      ["Habit testing", "Test big ideas, then celebrate or sunshine the result."],
    ),
    h("One full cycle, end to end"),
    steps(
      ["Map behaviors (Habit Zone)", "Pick one behavior that's in or near the zone. Name, in writing, the behaviors you'll automate instead."],
      ["Discover the trigger (5 Whys with 5 partners)", "Bring an engineer. Write a trigger statement only once the same feeling shows up in at least 3 of the 5 interviews."],
      ["Write the bet as a Hook Canvas", "Trigger, action, reward, investment, ethics check, habit metric, partner-benefit metric in ₹."],
      ["Farm dissent", "Get −10 to +10 ratings from the EM, design, analytics, partner ops and support. Talk to the lowest score in person."],
      ["Ship a thin loop and test it", "Randomize, set a partner-benefit guardrail, and agree kill criteria before launch."],
      ["Celebrate or sunshine", "Share the results and what you learned. Then run the cycle again on the binding phase."],
    ),
    tool("hook-canvas"),
    note(
      "truth",
      "Knowing these frameworks isn't an edge. Everyone has read Hooked.",
      "The edge is doing them with discipline: interviewing partners about feelings, not features; setting a partner-benefit metric in rupees; farming real dissent; admitting failures loudly. Most PMs skip all four, and that's where you can stand out.",
    ),
    compare(
      "Framework theatre",
      [
        "A Hook diagram in the PRD, with no interviews behind it",
        "“Engagement” as the success metric",
        "Reviewers chosen because they'll agree",
        "Failed tests quietly deprioritized",
      ],
      "Framework discipline",
      [
        "A trigger statement backed by 5 Whys quotes",
        "A behavior metric at natural frequency, plus a ₹ partner-benefit guardrail",
        "A −10 to +10 dissent farm that includes support and partner ops",
        "A sunshine memo within a week of a failed test",
      ],
    ),
  ],
  quiz: [
    sc(
      "The bet that didn't move",
      "Your “end-of-day summary” habit bet didn't move the habitual rate after 6 weeks. Partners who saw it rated it well but didn't come back unprompted. What's the response that uses both books?",
      opt("wrong", "Quietly deprioritize it and move to the next roadmap item", "That's the opposite of sunshining, and your squad loses what the test taught you."),
      opt(
        "best",
        "Sunshine the result, diagnose the binding phase (likely the reward), farm dissent on the next iteration, and test again",
        "This combines both books: Hooked to diagnose which phase failed, No Rules Rules to learn openly and decide well.",
      ),
      opt("wrong", "Send more notifications to boost return visits", "That's a trigger fix for a reward problem, and it spends down the shared notification budget."),
    ),
  ],
  cards: [
    card("Hooked vs No Rules Rules in one line?", "Hooked tells you what to design. No Rules Rules tells you how to decide, learn and own it."),
    card("The four disciplines most PMs skip?", "Interviewing for feelings, a ₹ partner-benefit metric, farming real dissent, sunshining failures."),
  ],
  reflect: ["Which habit bet will you captain this quarter? Who's the person most likely to rate it −5 or lower?"],
  actions: ["Fill the Hook Canvas for one bet and share it for −10 to +10 ratings."],
};
