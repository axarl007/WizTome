import type { Module } from "../types";
import { card, compare, h, note, noteList, opt, p, sc, script, steps, table, tool, ul } from "./helpers";

const habitZone: Module = {
  id: "h-habit-zone",
  book: "hooked",
  index: 1,
  short: "Is a habit the goal?",
  title: "Is a habit even the goal?",
  thesis:
    "Habits only form where a behavior is frequent enough and useful enough. Most partner-app behaviors sit outside that zone, and there the right move is automation, not hooks.",
  minutes: 11,
  blocks: [
    h("The idea"),
    p(
      "Eyal defines a habit as a behavior done with little or no conscious thought. So the product goal isn't “engagement”. It's for your product to become the **default response to a recurring situation**, so the user no longer deliberates each time.",
    ),
    p(
      "Two variables decide whether that's even possible: **frequency** (how often the behavior occurs) and **perceived utility** (how useful the user believes it is compared with the alternatives). A behavior that happens many times a week can become a habit with only moderate utility. A rare behavior needs enormous utility, and even then it usually stays a deliberate choice. The *habit zone* is where the combination of the two is high enough.",
    ),
    p(
      "Eyal adds that habit-forming products usually start as **vitamins** (nice to have) and become **painkillers**. Once the habit forms, *not* using the product creates a small itch, a mild discomfort that only the product relieves. That itch is the real asset, not the feature.",
    ),
    h("Why habits are worth so much"),
    ul(
      "**Higher lifetime value.** Habitual users keep using the product without being re-acquired.",
      "**Pricing flexibility.** Dependence lowers price sensitivity. On a partner app that's ethically loaded, because it touches commission and ad pricing. Hold that thought for the Manipulation Matrix.",
      "**Faster growth.** Frequent users create triggers for others. A manager who checks stock daily tells the owner, and the owner tells the other outlet.",
      "**A moat.** A habit is a default, and switching away from a default takes conscious effort. Eyal cites John Gourville's argument: users overvalue what they already have by about 3x and builders overvalue their new thing by about 3x, so a challenger needs to be roughly **9x better** to displace a habit.",
    ),
    note(
      "evidence",
      "Gourville's 9x is an illustration, not a measurement.",
      "The 3x × 3x = 9x figure comes from a 2006 HBR argument rooted in loss aversion. Loss aversion itself is well supported, though its size varies across studies. The 9x is a rhetorical multiplier. Read it as directional: to displace a habit you need a step change, not a 20% improvement.",
      "Contested",
    ),
    h("Applied: map the partner app's behaviors"),
    p("Your product's behaviors fall in very different zones. Map them before you design anything:"),
    table(
      ["Behavior", "Natural frequency", "Perceived utility", "Zone", "Right strategy"],
      ["Accept and prepare orders", "Many times a day", "Very high", "In zone, but obligatory", "Remove friction. Don't “hook” it: the platform already triggers it."],
      ["Mark an item out of stock", "Few times a week", "High (prevents cancellations)", "Borderline", "Make it a one-tap reflex inside the order card, at the moment of need."],
      ["Check how today is going", "Daily, if it's good", "Medium, high if accurate", "Candidate", "Design a real Hook. This is where the book earns its keep."],
      ["Reply to reviews", "Weekly", "Low to medium (owners doubt it matters)", "Borderline", "Raise utility first: show that replies change outcomes. Then work on frequency."],
      ["Tune offers or ads", "Weekly to monthly", "Medium, heavily distrusted", "Borderline", "This is a trust problem before it's a habit problem. See the Manipulation Matrix."],
      ["Update menu or photos", "Monthly or less", "Medium", "Outside", "Prompts at the right moment, plus good defaults. Don't build a habit."],
      ["Download invoices or payout statements", "Monthly", "Low (a chore)", "Outside", "Automate it. Deliver statements where the partner already reads."],
    ),
    note(
      "truth",
      "The most valuable output of this exercise is the list of things you will *not* try to make habitual.",
      "Teams default to “increase engagement” for every surface. For a partner, every unnecessary visit is time away from the kitchen. For an infrequent, joyless task, the best experience is zero visits: automation, defaults, or the output delivered where they already are.",
    ),
    tool("habit-zone"),
    h("Where PMs go wrong"),
    compare(
      "Engagement-first",
      [
        "Sets DAU targets for surfaces whose natural frequency is monthly",
        "Adds notifications to inflate visits",
        "Treats time-in-app as success for a business tool",
        "Builds streaks for behaviors that shouldn't happen daily",
      ],
      "Habit-zone-first",
      [
        "Measures each behavior against its natural frequency. For a monthly behavior, monthly use is success.",
        "Raises utility before chasing frequency",
        "Counts partner minutes saved as a win",
        "Automates the chores that sit outside the zone",
      ],
    ),
    h("Raising frequency or utility honestly"),
    ul(
      "**Frequency:** attach the behavior to something that already recurs: shift change, the end of the lunch rush, closing, payout day. “How did today go?” has a natural daily frequency. “Edit my menu” doesn't.",
      "**Utility:** make the output decision-grade. “Sales down 12%” is trivia. “Sales down 12%, mostly because your top item was out of stock from 7 to 9 pm” is utility.",
      "**Perceived utility:** owners must *believe* it's useful. Show proof from their own data and from peers. Utility nobody perceives doesn't count.",
    ),
    note(
      "partner",
      "Metric hygiene: define “active” per behavior",
      "A partner who checks payouts weekly and never opens insights isn't disengaged. They're using the product at its natural frequency. Define success per behavior (for example, % of partners who review performance on ≥4 days a week, or % of stock-outs marked within 10 minutes) instead of one app-level DAU/MAU.",
    ),
  ],
  quiz: [
    sc(
      "The DAU target",
      "Leadership sets a goal of +20% partner-app DAU this half. Your area is menu management. What's the best response?",
      opt(
        "wrong",
        "Add a daily “menu tip” notification to drive opens",
        "It inflates visits for a monthly behavior and teaches partners to ignore notifications. That also hurts the notifications that matter, like stock alerts.",
      ),
      opt(
        "best",
        "Push back with a behavior-level metric (menu accuracy, time to fix menu issues) and show that menu editing is outside the habit zone",
        "You match the metric to the natural frequency and protect partner time. You can still contribute to DAU through behaviors that really are daily.",
      ),
      opt("wrong", "Gamify menu completeness with daily streaks", "A streak on a non-daily behavior creates fake work for a busy owner."),
      opt(
        "partial",
        "Accept the target but put your effort into order flow instead",
        "Better work, but order flow already happens every day, so any DAU gain is mostly accounting. And you've left a bad metric unchallenged.",
      ),
    ),
    sc(
      "Where's my money?",
      "40% of partner support tickets are “where is my money?”. Which approach fits habit-zone logic?",
      opt(
        "partial",
        "Build a payouts tab with a daily breakdown and a daily push",
        "Transparency is good, but a daily push for a weekly or monthly need is noise. Trigger on events instead: on settlement, or on a deduction, with an explanation.",
      ),
      opt(
        "best",
        "At each settlement, proactively send a plain-language summary with every deduction explained, to the app inbox and the channel they already read",
        "This is an out-of-zone behavior, so deliver the value without requiring a visit. It also removes the anxiety behind the tickets.",
      ),
      opt("wrong", "A “payout streak” badge", "This gamifies a chore that has no natural daily rhythm, and it reads as tone-deaf to someone worried about money."),
    ),
  ],
  cards: [
    card("Eyal's definition of a habit?", "A behavior done with little or no conscious thought."),
    card("What defines the habit zone?", "Frequency × perceived utility. The combination has to be high enough; high frequency can make up for moderate utility."),
    card("Vitamin vs painkiller?", "Habit products start as vitamins (nice to have) and become painkillers: not using them creates an itch only they relieve."),
    card("Gourville's 9x?", "Users overvalue what they have ~3x and makers overvalue the new thing ~3x, so a new product needs to be ~9x better. Illustrative, not measured."),
    card("What to do with behaviors outside the habit zone?", "Automate them, use defaults, or prompt at the right event. Don't build hooks."),
  ],
  reflect: [
    "Which behavior in your area is closest to the habit zone but not in it? Is the gap frequency, or perceived utility?",
    "What metric are you held to that rewards visits for an out-of-zone behavior? What would you replace it with?",
  ],
  actions: [
    "Plot your area's behaviors in the Habit Zone tool using real frequency data.",
    "Pick one out-of-zone chore and write a one-paragraph proposal to automate it.",
    "Rewrite your area's success metric at the behavior's natural frequency.",
  ],
};

const hookModel: Module = {
  id: "h-hook-model",
  book: "hooked",
  index: 2,
  short: "The Hook loop",
  title: "The Hook: one loop, four phases",
  thesis:
    "A habit forms by running users through the same loop (trigger, action, variable reward, investment) until the trigger moves from your notification to their own feeling.",
  minutes: 8,
  blocks: [
    h("The idea"),
    steps(
      ["Trigger", "The cue to act. It starts external (a notification, a person) and becomes internal: an emotion or situation that cues the behavior automatically."],
      ["Action", "The simplest behavior done in anticipation of a reward. It has to be simple enough that the trigger alone gets it done."],
      ["Variable reward", "The payoff that relieves the itch, with enough variability that it stays interesting. The user doesn't know exactly what they'll find."],
      ["Investment", "The user puts something in (data, effort, content, reputation) that makes the product better next time and loads the next trigger."],
    ),
    p(
      "The key word is **loop**. A single pass changes nothing. Each pass strengthens the link between a situation and your product, until the external trigger is no longer needed. The goal of habit design is for **external triggers to retire themselves**.",
    ),
    h("The mechanism: why loops beat features"),
    p(
      "Feature thinking asks what partners *can do*. Loop thinking asks what brings them back, what they do, what they get, and what they leave behind that makes next time better. A feature without a loop is a destination people visit once. A loop turns a feature into a routine.",
    ),
    ul(
      "**Each phase depends on the one before.** A brilliant reward behind a seven-step action never gets seen. An investment requested before the reward feels like a toll.",
      "**The bottleneck moves.** At first it's the trigger (nobody comes). Then the action (they come and bounce). Then the reward (they do it but don't return). Then the investment (they return but don't go deeper). Diagnose which phase is binding before you build.",
    ),
    h("Applied: one complete loop"),
    p("An example loop for Ravi, the two-outlet owner, around the question “How did today go?”:"),
    table(
      ["Phase", "Design", "Why it fits Ravi"],
      ["Trigger", "Starts external: a “Today at a glance” push at 10:45 pm, after closing. The internal target is the uncertainty he feels on the drive home.", "He already thinks about the day at closing, so the loop attaches to an existing moment."],
      ["Action", "Tap the notification and land on one screen: no login wall, numbers in his preferred language.", "His ability is low at 10:45 pm. He's tired, on his phone, and has one free hand."],
      ["Variable reward", "Today vs. the same weekday last week; the one thing that drove the difference (“Masala dosa sold out at 8:10 pm, about ₹2,400 missed”); today's best customer comment.", "Hunt (information about his money) plus tribe (a customer's words). It varies every day because his business does."],
      ["Investment", "One tap: “Remind me to raise batter prep on Fridays”, or set tomorrow's target.", "Stored value (his own notes and targets), and it loads tomorrow's trigger: “You beat Friday's target.”"],
    ),
    note(
      "truth",
      "Most “hooks” on roadmaps are just triggers.",
      "If your plan is “we'll send a notification”, you've designed phase one of four. Ask what the action is, what the reward is, and what the partner leaves behind. If any answer is “nothing”, the notification will be muted within weeks.",
    ),
    h("Diagnose which phase is broken"),
    table(
      ["What the data shows", "Binding phase", "First thing to try"],
      ["Low open rate, but people who open do the action", "Trigger (timing or relevance)", "Re-time to natural moments, cut volume, and make the notification itself carry value."],
      ["High open rate, low completion", "Action", "Remove steps. Find the scarcest resource: time, attention, or literacy."],
      ["High completion, low repeat", "Reward", "Make the reward relevant to the itch, and add real variability (their data, not canned tips)."],
      ["Repeat use, but shallow (no setup, no saved state)", "Investment", "Ask for a small investment right after the reward."],
    ),
    note(
      "mistake",
      "Building all four phases at once",
      "You ship a big-bang feature, can't tell which phase failed, and kill it. Instead, ship a thin loop end to end (crude trigger, simple action, real reward, one investment) and improve whichever phase is binding.",
    ),
  ],
  quiz: [
    sc(
      "Diagnosis",
      "Your new weekly performance push has a 35% open rate (good). But only 8% of people who open it come back without a push in the following month. Which phase is most likely binding?",
      opt("wrong", "Trigger: the push timing is wrong", "The push works, as the 35% open rate shows. The problem appears after the open."),
      opt(
        "best",
        "Reward: the report doesn't relieve an itch strongly enough to bring them back unprompted",
        "A high open rate plus low unprompted return means the payoff isn't building anticipation. Check whether the content is decision-grade and changes with their business.",
      ),
      opt(
        "partial",
        "Investment: nothing is stored",
        "A plausible contributor, since nothing loads the next trigger. But you'd usually fix the reward first: investment amplifies a reward that already lands.",
      ),
      opt("wrong", "Action: too many steps", "The people who opened it already consumed the report."),
    ),
    sc(
      "Six weeks",
      "You have six weeks. Which plan best follows loop thinking?",
      opt("wrong", "Build a rich analytics dashboard with 12 charts, and add notifications in v2", "That's a destination without a loop, and you won't learn which phase fails."),
      opt(
        "best",
        "Ship a crude end-of-day push, a one-screen summary, and one tap to set tomorrow's target. Instrument each phase.",
        "A thin loop end to end. Each phase is measurable, so the data will tell you where to invest next.",
      ),
      opt("partial", "Spend the six weeks on a research study first", "Research is good, but a thin loop plus a few interviews teaches you faster, using real behavior."),
    ),
  ],
  cards: [
    card("The four phases of the Hook?", "Trigger → Action → Variable reward → Investment."),
    card("What should happen to external triggers over time?", "They should retire, as internal triggers take over."),
    card("High open rate, low completion: which phase?", "Action. Remove friction."),
    card("High completion, low repeat: which phase?", "Reward. Make it relevant to the itch and variable."),
  ],
  reflect: ["Write your area's main feature as a loop in four lines. Which line is weakest?"],
  actions: [
    "Instrument each phase of one loop separately: trigger delivered and opened, action completed, reward viewed, investment made.",
    "Identify the binding phase with the diagnosis table.",
  ],
};

const triggers: Module = {
  id: "h-triggers",
  book: "hooked",
  index: 3,
  short: "Triggers",
  title: "Triggers: from the ping to the itch",
  thesis:
    "External triggers get partners in the door. Internal triggers, an emotion or situation they already experience, are what make the behavior automatic. Find the feeling first.",
  minutes: 12,
  blocks: [
    h("The idea"),
    p(
      "A trigger is the cue to act. **External triggers** carry the information about what to do next: a button, a notification, a call from an account manager. **Internal triggers** live in the user's head: a feeling, a routine, a place or a time of day that cues the behavior without any prompt.",
    ),
    table(
      ["Type", "What it is", "Partner-app examples", "Watch out"],
      ["Paid", "You pay to reach them", "Ads to acquire restaurants, paid message templates", "Expensive to repeat. Use it to acquire, not to retain."],
      ["Earned", "Attention you earn: press, word of mouth", "An owners' association praising a feature, trade press", "Fleeting, and you can't schedule it."],
      ["Relationship", "People prompting people", "Account managers; an owner telling his manager “check the stock screen”; peer owner groups", "Very powerful with Indian SMBs. Account managers are your best and most expensive trigger."],
      ["Owned", "Channels the user opted into and you control", "Push, in-app inbox, SMS, the tablet's order sound, opted-in messaging, the home-screen icon", "Your main retention lever, and the easiest to abuse."],
    ),
    p(
      "You use external triggers to train an association until the **internal** trigger does the work. Eyal stresses that internal triggers are often negative emotions (boredom, loneliness, frustration, confusion, indecision, fear of missing out), because discomfort makes people act quickly to relieve it.",
    ),
    h("Partner internal triggers: money anxiety and operational fear"),
    p("Consumer apps hook boredom. Partner apps relieve **business anxiety**. These are hypotheses to validate, not facts:"),
    table(
      ["Persona", "Situation", "Feeling (internal trigger)", "What would relieve it"],
      ["Owner (Ravi)", "Lunch is slow", "Worry: “Is something wrong with my listing?”", "Knowing whether it's the market or him, and what to do"],
      ["Owner", "Payout day, and the amount looks low", "Suspicion: “Am I being cut?”", "A line-by-line explanation in plain language"],
      ["Manager (Sunil)", "Rush hour, and an item runs out", "Fear of cancellations and penalties", "One-tap stock-off from the order card"],
      ["Cloud kitchen (Farah)", "Monday morning", "Indecision: “Which brand do I push this week?”", "A ranked list of changes with their expected effect"],
      ["Owner", "Sees a one-star review", "Hurt and helplessness", "A way to respond, and to see whether it changed anything"],
    ),
    note(
      "truth",
      "If you can't name the feeling, you don't have an internal trigger. You have a notification schedule.",
      "Most partner-app engagement plans start with owned triggers because they're easy to ship. Without a real internal trigger behind them, you're renting attention every day and paying the rent in notification fatigue.",
    ),
    h("How to find internal triggers: the 5 Whys"),
    p("Start from an observed behavior and keep asking why until you hit an emotion. An illustrative interview with an owner who opens the app late at night:"),
    script(
      "5 Whys: owner who opens the app at 11 pm",
      ["PM", "Why do you open the app at night?"],
      ["Owner", "To see the day's orders."],
      ["PM", "Why do you want to see the orders?"],
      ["Owner", "To know the total."],
      ["PM", "Why the total?"],
      ["Owner", "To match it against what my manager tells me."],
      ["PM", "Why do you match it?"],
      ["Owner", "Last year a manager was marking orders as cancelled. I lost money for months before I noticed."],
      ["PM", "Why does that still matter now?"],
      ["Owner", "I can't be at both outlets. I need to know if I'm being cheated."],
    ),
    p(
      "The internal trigger isn't curiosity about sales. It's **distrust when he's absent**. That changes the product. The reward isn't a nicer chart, it's reconciliation: cancellations by staff member, refunds, and anomalies flagged so the owner can relax. That's a very different roadmap from “add more charts”.",
    ),
    note(
      "mistake",
      "Stopping at the first or second why",
      "“They want to see sales” is a task, not a trigger. You've reached the trigger when the answer is a feeling and the person's tone changes.",
    ),
    h("Timing: when and where the trigger fires"),
    p(
      "An external trigger works when it arrives while the internal trigger is active **and** the user can act. For partner apps that means the restaurant's clock: prep (morning), lunch rush (12–3), the lull (3–6), dinner rush (7–11), closing. A brilliant insight pushed at 8 pm on a Friday interrupts a kitchen. The same insight at 11:15 pm is a relief.",
    ),
    ul(
      "**Never compete with orders.** Non-urgent triggers during the rush teach staff to ignore every sound from the tablet, including the ones that matter.",
      "**Separate roles.** Staff-device triggers should be operational only. Owner-phone triggers can be about money and growth.",
      "**Language is part of the trigger.** A notification in the owner's preferred language is a different trigger from the English one.",
    ),
    note(
      "partner",
      "Owned triggers are a shared resource",
      "Every team in your org can push to partners, and each irrelevant push raises the mute rate for all of them. If there's no notification budget or priority system, proposing one is a high-leverage PM move. It's exactly the kind of context-not-control guardrail No Rules Rules recommends.",
    ),
    tool("trigger-finder"),
    note(
      "evidence",
      "Negative emotions drive habitual use: directionally supported, unevenly measured.",
      "Research supports people using media and apps to regulate mood, and habits being cued by context: time, place and the preceding action (Wendy Wood's work). The claim that negative emotions are *the* primary internal triggers is Eyal's synthesis, not an established law. For partner apps, context cues like shift change and payout day may matter as much as emotions. Test both.",
      "Likely",
    ),
  ],
  quiz: [
    sc(
      "The rush-hour push",
      "The growth team wants to push “Boost your dinner orders with ads!” at 7:30 pm, when demand peaks. What's your take?",
      opt(
        "wrong",
        "Good timing: demand is high, so ads perform best",
        "The partner is in the middle of service and the tablet is a work tool. You're interrupting operations and teaching staff to ignore the device.",
      ),
      opt(
        "best",
        "Send it to the owner's phone in the 4 pm lull, with evidence from yesterday (“about X orders missed between 8 and 9 pm”). Never send it to the kitchen tablet.",
        "Right person, right moment, and a reason that comes from their own data. That's an external trigger aimed at a real internal one (fear of missing demand).",
      ),
      opt("wrong", "Send it to both the tablet and the phone to maximise reach", "Reach isn't the constraint, relevance is. This burns the shared trigger budget."),
    ),
    sc(
      "Finding the trigger",
      "In interviews, owners say they open the app “to check sales”. What should you do next?",
      opt("partial", "Build a better sales chart", "It may help, but you're designing for the task, not the trigger."),
      opt(
        "best",
        "Keep asking why until you reach a feeling, and look for the pattern across 5 or more owners",
        "The feeling behind “check sales” (distrust, worry, pride) decides what the reward should be.",
      ),
      opt("wrong", "Survey 1,000 partners on which features they want", "Surveys capture stated preferences. They rarely surface internal triggers."),
    ),
  ],
  cards: [
    card("The four types of external trigger?", "Paid, earned, relationship, owned."),
    card("What is an internal trigger?", "An emotion, situation or routine that cues the behavior without a prompt."),
    card("What are the 5 Whys for?", "To get from an observed task to the feeling underneath it."),
    card("Likely partner internal triggers?", "Money anxiety, distrust when absent, fear of cancellations and penalties, indecision about growth."),
    card("The rule for kitchen-tablet triggers?", "Operational only. Never compete with orders."),
  ],
  reflect: [
    "What does your best partner feel right before they open your feature? If you don't know, who will you ask this week?",
    "Which of your current owned triggers would you cut if you had a notification budget?",
  ],
  actions: [
    "Run 5 Whys with three partners (an owner, a manager, a cloud kitchen) and capture them in the Trigger Finder.",
    "Audit last month's partner notifications from your area for timing vs. service hours, device, and language.",
  ],
};

const action: Module = {
  id: "h-action",
  book: "hooked",
  index: 4,
  short: "Action",
  title: "Action: make the next step embarrassingly easy",
  thesis:
    "A behavior happens when motivation, ability and a trigger meet at the same moment. For a busy restaurant, ability is almost always the bottleneck, and ability is set by the scarcest resource, not the average.",
  minutes: 12,
  blocks: [
    h("The idea"),
    p(
      "Eyal uses BJ Fogg's model: **B = MAT**. A behavior happens when **Motivation**, **Ability** and a **Trigger** are all present at once. Plot motivation against ability and you get an *action line*. Above it, a trigger produces the behavior. Below it, the trigger fails, and the user is annoyed instead of moved.",
    ),
    p(
      "The trade-off is the important part. A very hard action needs very high motivation, while a very easy one happens even when motivation is mild. Motivation is volatile and expensive to raise; ability is a design decision. Hence the advice from Eyal and Fogg: **make the action easier before you try to make people want it more**.",
    ),
    h("Motivation: three levers, two sides each"),
    table(
      ["Core motivator", "Seek", "Avoid", "Partner-app version"],
      ["Sensation", "Pleasure", "Pain", "Relief from chaos during the rush; avoiding the pain of cancellations"],
      ["Anticipation", "Hope", "Fear", "Hope of more orders; fear of dropping in rankings or of penalties"],
      ["Belonging", "Acceptance", "Rejection", "Customers' respect (ratings), standing among peer restaurants"],
    ),
    note(
      "mistake",
      "Using fear as the default motivator",
      "Fear works once and corrodes trust. “Your rating will drop if…” gets action today and resentment tomorrow, especially from owners who already suspect the platform. Use fear only when it's true and specific, and always pair it with an easy fix.",
    ),
    h("Ability: six elements of simplicity"),
    p(
      "Fogg breaks ability into six resources. The deep point is that **simplicity is a function of the user's scarcest resource at that moment**: the binding constraint, not the average difficulty.",
    ),
    table(
      ["Resource", "The question", "Partner-app reality"],
      ["Time", "How long does it take?", "During the rush, seconds. At night, minutes."],
      ["Money", "What does it cost?", "Ads and offers cost money directly. Anything that touches payouts is high stakes."],
      ["Physical effort", "How much physical work?", "Wet or greasy hands, a tablet on a counter, small tap targets, noise."],
      ["Brain cycles", "How much thinking or reading?", "English jargon (CPC, ROI, conversion), percentages, multi-step forms."],
      ["Social deviance", "Is this normal for people like me?", "“Restaurants like mine don't do ads.” Fear of looking foolish replying to a review."],
      ["Non-routine", "Does it break my routine?", "Anything that isn't part of opening, rush or closing."],
    ),
    p(
      "For Sunil at 8 pm, time and physical effort are the binding constraints. For Ravi at night, it's brain cycles (fatigue plus jargon). For Farah, it's money (ad spend against thin margins). Same feature, three different bottlenecks.",
    ),
    tool("ability-audit"),
    h("Heuristics at the moment of action"),
    p("Eyal highlights cognitive biases that change how attractive or hard an action feels. Use them only where they help the partner make a better decision:"),
    ul(
      "**Scarcity:** limited availability raises perceived value. Honest use: “3 slots left in this week's featured collection for your area”, if that's true. Never fake a countdown.",
      "**Framing:** context changes perceived value. “Most restaurants near you reply to reviews within a day” frames replying as normal.",
      "**Anchoring:** people anchor on the first number they see. Show the recommended budget first, and make sure the anchor serves *them*, not just you.",
      "**Endowed progress:** people are more likely to finish something they feel they've started. “Menu setup: 3 of 5 done” (crediting steps already completed automatically) raises completion.",
    ),
    note(
      "evidence",
      "The heuristics are real. The Fogg model is a heuristic too.",
      "Endowed progress (Nunes & Drèze's car-wash loyalty-card study), anchoring and framing are well-replicated effects. The Fogg Behavior Model is widely used and intuitive, but it's a design framework, not a predictive model with measured coefficients. Use it to reason about bottlenecks, not to forecast conversion.",
      "Likely",
    ),
    h("Where PMs go wrong"),
    compare(
      "Motivation-first",
      ["Adds banners explaining why ads are great", "Runs incentive campaigns to push people through a hard flow", "Blames partners for “low adoption”"],
      "Ability-first",
      [
        "Removes steps until the action fits a 10-second window",
        "Pre-fills the recommended choice, behind one tap to confirm",
        "Puts the action where the need occurs: stock-off on the order card",
      ],
    ),
    note(
      "partner",
      "The moment-of-need test",
      "For any action, ask where the partner is, physically and mentally, when the need arises. Then put the action there. Stock-off belongs on the order card at the moment an item can't be made, not three menus deep in menu management.",
    ),
  ],
  quiz: [
    sc(
      "Nobody creates offers",
      "Only 6% of partners create a discount offer. The flow has seven steps: discount %, minimum order, maximum discount, days, time slots, target customers, budget. What do you do first?",
      opt("wrong", "Run an awareness campaign about the benefits of offers", "That's a motivation fix for an ability problem."),
      opt(
        "best",
        "Offer one pre-filled recommended offer (“15% off up to ₹75 on weekday lunch, estimated cost ₹X a week”) with one-tap start and an “edit details” link",
        "It collapses time and brain cycles. But the default must be in the partner's interest. See the Manipulation Matrix.",
      ),
      opt("partial", "Add a tutorial video", "It may help a little, but it adds time and leaves the bottleneck in place."),
      opt(
        "partial",
        "Increase platform co-funding for offers",
        "This raises motivation and lowers the money cost. It's expensive, though, and doesn't fix the seven-step flow.",
      ),
    ),
    sc(
      "The scarcest resource",
      "For a counter manager at 8:30 pm, which redesign helps most with “mark item out of stock”?",
      opt("partial", "A clearer stock management page with search", "Better, but it still pulls them out of the order flow."),
      opt(
        "best",
        "Long-press any item on the incoming order card to mark it out of stock for a set number of hours",
        "Time and physical effort are the scarce resources here, and this puts the action at the moment of need.",
      ),
      opt("wrong", "A daily 6 pm reminder to review stock", "Wrong moment: stock-outs happen during service, not before it."),
    ),
  ],
  cards: [
    card("Fogg's model?", "B = MAT. Behavior happens when Motivation, Ability and a Trigger converge."),
    card("What is the action line?", "Above it, a trigger produces the behavior. Below it, the trigger fails and annoys."),
    card("The six elements of simplicity?", "Time, money, physical effort, brain cycles, social deviance, non-routine."),
    card("What sets simplicity?", "The user's scarcest resource at that moment, not the average."),
    card("Why ability before motivation?", "Ability is a design choice and it lasts. Motivation is volatile and expensive to raise."),
    card("Eyal's four heuristics?", "Scarcity, framing, anchoring, endowed progress."),
  ],
  reflect: ["Take your feature's key action. For each persona, which simplicity resource is scarcest at the moment of need?"],
  actions: ["Run the Ability Audit on your area's main action for two personas.", "Find one action and move it to the moment of need."],
};

const reward: Module = {
  id: "h-reward",
  book: "hooked",
  index: 5,
  short: "Variable reward",
  title: "Variable reward: scratch the itch, honestly",
  thesis:
    "The reward has to relieve the itch that brought the partner in, and keep enough honest variability to stay worth checking. On a merchant app, the variability should come from their real business, never from manufactured randomness.",
  minutes: 11,
  blocks: [
    h("The idea"),
    p(
      "Predictable rewards stop registering: we stop noticing them. What drives repeated behavior is the **anticipation** of a reward that might be different this time. Eyal draws on research showing the brain's reward system responds strongly to anticipating an uncertain reward, the same mechanism behind slot machines and feeds.",
    ),
    table(
      ["Type", "What it satisfies", "Consumer example", "Partner-app version"],
      ["Rewards of the Tribe", "Social: acceptance, recognition, belonging", "Likes, comments", "Customer compliments, a reply that turned a review around, respect from peers"],
      ["Rewards of the Hunt", "The search for resources and information", "Feeds, deals", "Today's sales and *why*, new orders, a payout, an insight about missed demand"],
      ["Rewards of the Self", "Mastery, competence, completion", "Clearing an inbox, levelling up", "Menu fully set up, a zero-rejection week, getting better at running offers"],
    ),
    h("Three rules for rewards that don't backfire"),
    steps(
      [
        "Relieve the itch that brought them",
        "If the internal trigger is “am I being cheated?”, then “tips to grow your business” is irrelevant. The reward has to resolve that specific feeling. A mismatched reward feels like bait-and-switch.",
      ],
      [
        "Keep the variability infinite, not finite",
        "Finite variability gets predictable: once you've seen all 30 growth tips, the hunt is over. Infinite variability comes from the real world: their orders, customers, competitors, seasons. Your partner's business is a naturally infinite source, so use it.",
      ],
      [
        "Preserve autonomy",
        "Eyal notes that people resist when they feel their freedom is threatened. Offer, don't compel: “Want to try…?” beats “You must…”. For partners who already feel the platform holds the power, this matters even more.",
      ],
    ),
    note(
      "truth",
      "Manufactured variability on a merchant app is gambling with someone's livelihood.",
      "Spin-the-wheel ad credits, mystery boosts, random “lucky” visibility: these put the slot-machine mechanism on people spending money they need. They may lift short-term spend. They also put you squarely in the Dealer quadrant. Variability should come from reality, not from a random number generator.",
    ),
    h("Make the reward decision-grade"),
    p("The best partner reward combines **hunt** (new information) with **self** (now I know what to do). Compare:"),
    compare(
      "Trivia",
      ["Sales: ₹18,240 (down 12%)", "You received 42 orders today", "Your rating is 4.1"],
      "Decision-grade",
      [
        "₹18,240, down 12% vs. last Friday. Most of the gap was 8–9 pm, when Paneer Tikka was out of stock (about ₹2,100 missed).",
        "6 of today's 42 orders were from customers who also ordered last week, up from 2.",
        "Rating 4.1. Three of today's low ratings mention “cold food” on orders that took over 25 minutes, and your prep time is set to 15.",
      ],
    ),
    p("Every decision-grade reward ends with an obvious next action. That next action is where the loop continues."),
    h("Tribe rewards: careful with comparisons"),
    p(
      "Peer comparison (“you're in the top 20% in your area”) is powerful social proof, and it's dangerous. Half of all partners are below the median, and shaming them rarely improves their business. Use comparison to **normalize good behavior** (“most restaurants near you reply to reviews within a day”) rather than to rank people. Never show comparisons based on data the partner can't verify: distrust turns a tribe reward into suspicion.",
    ),
    tool("reward-mapper"),
    note(
      "evidence",
      "Dopamine and “variable reward” are real science, used loosely.",
      "Reward-prediction-error research (Schultz and others) shows dopamine neurons respond to unexpected rewards and to cues that predict them. Variable-ratio schedules produce persistent behavior in animals. The jump from there to “this feature creates craving” is analogy, not measurement. Treat it as a design lens, and validate with retention cohorts.",
      "Contested",
    ),
  ],
  quiz: [
    sc(
      "The daily spin",
      "A teammate proposes “Daily Spin”: once a day, partners spin for a chance at ₹50–₹500 in ad credits. An early test shows +18% daily opens. Your call?",
      opt(
        "wrong",
        "Ship it: opens are up and the credits are cheap",
        "You've built a slot machine on top of business spending. The credits pull partners into ads regardless of ROI, and trust erodes once they realise.",
      ),
      opt(
        "best",
        "Replace it with a variable but real reward: each day, one specific opportunity from their own data, with its estimated effect",
        "This keeps the anticipation, but the variability comes from their business and the outcome is in their interest.",
      ),
      opt("partial", "Keep it, but make the credit a fixed ₹100", "That removes the gamble, but it's still a bribe for opens with no connection to the itch."),
    ),
    sc(
      "Mismatched reward",
      "Owners open the app after a disappointing payout. The home screen leads with “Top 5 tips to grow sales”. What's wrong?",
      opt("wrong", "Nothing. Tips are useful.", "They are, but not at the moment someone is anxious about money."),
      opt(
        "best",
        "The reward doesn't relieve the itch (payout anxiety). Show the payout explanation first, and growth ideas only if they're relevant.",
        "Match the reward to the internal trigger that brought them in.",
      ),
      opt("partial", "The tips need more variability", "True in general, but it misses the main problem: relevance."),
    ),
  ],
  cards: [
    card("The three types of variable reward?", "Tribe (social), Hunt (resources and information), Self (mastery and completion)."),
    card("Finite vs infinite variability?", "Finite gets predictable and dies. Infinite comes from real-world or user-generated content."),
    card("Why preserve autonomy?", "A perceived threat to freedom triggers resistance (reactance)."),
    card("Where should variability come from on a partner app?", "From the partner's real business. Never from manufactured randomness."),
    card("What is a decision-grade reward?", "New information plus an obvious next action."),
  ],
  reflect: [
    "What does your feature reward today: trivia, or decisions?",
    "Where do you use comparisons? Would a below-median partner feel helped or judged?",
  ],
  actions: ["Rewrite the top content of one screen from trivia to decision-grade.", "Map your rewards in the Reward Mapper and kill any manufactured variability."],
};

const investment: Module = {
  id: "h-investment",
  book: "hooked",
  index: 6,
  short: "Investment",
  title: "Investment: let partners load the next loop",
  thesis:
    "After the reward, ask the partner for a small bit of work that makes the product better for them next time and sets up the next trigger. That's how habits compound, and in a marketplace it's also where lock-in becomes your responsibility.",
  minutes: 10,
  blocks: [
    h("The idea"),
    p(
      "The last phase is investment: the user puts something in (time, data, effort, content, reputation, money) expecting a future benefit. The action phase is about an immediate reward. Investment is about **making the next cycle better**. Two things happen:",
    ),
    ul(
      "**Stored value.** The product improves with use. Eyal lists content, data, followers, reputation and skill.",
      "**Loading the next trigger.** The investment sets up a future external trigger: a reply that will come back, a target that will be reported on, a scheduled offer whose results will arrive.",
    ),
    h("Why investment works"),
    ul(
      "**We value what we build.** People value things more when they've put labour into them (the IKEA effect).",
      "**We want to be consistent** with what we did before. Having set a target, owners want to see how they did.",
      "**We justify effort.** After investing, we lean toward believing it was worth it.",
    ),
    note(
      "evidence",
      "The IKEA effect and consistency effects are well documented. Their size in your app is unknown.",
      "Norton, Mochon & Ariely (2012) showed people value self-assembled products more. Commitment and consistency effects are well established. How much they move retention in your product is an empirical question, so measure it.",
      "Likely",
    ),
    h("Stored value on a partner app"),
    table(
      ["Type", "Partner-app form", "What it improves next time", "Ownership question"],
      ["Content", "Menu, photos, descriptions", "Conversion, recommendations", "It's their content. Can they export it?"],
      ["Data", "Order history, saved notes (“raise batter prep on Fridays”)", "Sharper insights and forecasts", "Who benefits from the data? Ideally both."],
      ["Followers", "Repeat customers, favourites", "Repeat orders they can see", "The platform owns the customer relationship. Be explicit about what they can do."],
      ["Reputation", "Ratings, reviews, badges", "Visibility, trust", "Reputation can't move platforms. That's lock-in."],
      ["Skill", "Knowing how to run offers and read insights", "Faster, better decisions", "Pure value to them, and the least ethically loaded."],
    ),
    note(
      "truth",
      "In a marketplace, investment becomes lock-in, and partners know it.",
      "Ratings and customer relationships can't move to another platform. That's a moat for you and a dependency for them. Partners who feel trapped don't feel loyal: they look for alternatives and back collective action. Invest in stored value they'd *choose* to keep (skills, their own insights, exportable menus) over value that only traps them.",
    ),
    h("Rules for asking for investment"),
    steps(
      ["Ask after the reward, not before", "Asks feel natural once the partner has received value. “Set tomorrow's target” after a satisfying daily summary works. A 12-field form before they've seen anything is a toll booth."],
      ["Start tiny", "One tap, one field, one choice. Small investments compound; big ones get abandoned."],
      ["Make the payoff visible", "“Because you marked Friday rushes, we'll remind you at 5 pm to prep extra batter” shows the investment working."],
      ["Load the next trigger deliberately", "Every investment should create a reason for a future, welcome trigger: the results of an offer, a target check-in, a reply to a review."],
    ),
    h("Example: turning a review reply into a loop"),
    p(
      "A partner replies to a two-star review. That reply is an investment (content plus reputation). Next trigger: “The customer updated their rating to 4 stars after your reply”, or “Customers who got replies reordered X% more”, if your data supports it. The investment loads a variable reward, which motivates the next reply. Without that closing trigger, replying feels like shouting into a void, and partners stop.",
    ),
    note(
      "mistake",
      "Asking for investments the partner never sees pay off",
      "Partners are asked to upload photos, write descriptions, fill in tax details and set prep times, and are rarely shown what changed. Every investment ask needs a visible “because you did X, Y happened”.",
    ),
  ],
  quiz: [
    sc(
      "Onboarding order",
      "New-partner onboarding asks for photos, descriptions, timings, prep time, packaging charges and an offer setup before the restaurant goes live. Completion is 54%. What's the investment-aware fix?",
      opt("wrong", "Make every field mandatory to guarantee quality", "That makes the toll booth bigger and loses more partners before they ever see a reward."),
      opt(
        "best",
        "Ask only for what's needed to go live, then request each further investment after a reward (“You got your first 10 orders! Add photos to your top 3 items.”)",
        "The reward comes first, then small investments, each with a visible payoff.",
      ),
      opt("partial", "Add a progress bar", "Endowed progress helps, but it doesn't fix the sequencing."),
    ),
    sc(
      "Switching costs",
      "Leadership asks how to raise switching costs for partners. What's the most sustainable answer?",
      opt("wrong", "Make menus non-exportable", "Trapped partners aren't loyal, and this invites backlash."),
      opt(
        "best",
        "Grow the stored value partners would choose to keep: their own insight history, skills they've learned, tools that save time, and exportable data",
        "This moat comes from value, not hostage-taking. It holds up under scrutiny.",
      ),
      opt("partial", "Bundle more services so leaving is painful", "Bundling can add real value, but if the goal is pain, that's Dealer logic."),
    ),
  ],
  cards: [
    card("What is the investment phase?", "The user puts in something that improves the next cycle."),
    card("Eyal's five forms of stored value?", "Content, data, followers, reputation, skill."),
    card("When should you ask for investment?", "After the reward, never before."),
    card("What does loading the next trigger mean?", "The investment sets up a future external trigger, like results, a reply or a target check-in."),
    card("What is the IKEA effect?", "We value what we've helped build."),
  ],
  reflect: [
    "What does a partner leave behind after using your feature? Does it make next time better, and does it load a trigger?",
    "Which of your stored-value types are lock-in, and which are value partners would choose to keep?",
  ],
  actions: ["Add one “because you did X, Y happened” message to an existing investment.", "Move one investment ask so it comes after a reward."],
};

const ethics: Module = {
  id: "h-ethics",
  book: "hooked",
  index: 7,
  short: "Manipulation Matrix",
  title: "The Manipulation Matrix, sharper for marketplaces",
  thesis:
    "Before you build a hook, answer two questions. Would you advise a restaurant owner you care about to use it? Does it materially improve their business? In a marketplace, the second question has an answer in rupees.",
  minutes: 11,
  blocks: [
    h("The idea"),
    p("Eyal's Manipulation Matrix asks the maker two questions: *Would I use this product myself?* And *will it help users materially improve their lives?*"),
    table(
      ["", "Materially improves users' lives", "Doesn't"],
      ["Maker would use it", "**Facilitator**: builds habits users would want", "**Entertainer**: fun, but fleeting"],
      ["Maker wouldn't use it", "**Peddler**: means well, but out of touch", "**Dealer**: exploits users for the maker's gain"],
    ),
    p(
      "Eyal's argument is that facilitators are best placed to build lasting habits with a clear conscience. They understand the user because they *are* one, and they're improving lives.",
    ),
    h("The partner-app problem: you aren't the user"),
    p(
      "You don't run a restaurant, so the first question fails by construction. That leaves you at risk of being a Peddler (well-meaning, out of touch) on every feature. Replace the question with stronger proxies:",
    ),
    ul(
      "**The trusted-advisor test:** would I recommend this to a restaurant owner I personally care about, a relative or a friend, with their own money on the line?",
      "**The proximity test:** have I spent a service shift at a partner's counter in the last quarter? If not, I'm guessing.",
      "**The regret test** (Eyal discussed this after the book came out): if the partner knew everything I know, including the data and our incentives, would they still choose this? Would they regret it later?",
    ),
    h("“Materially improves” is measured in rupees"),
    p(
      "On a merchant app, “improves lives” has a measurable form: the partner's **incremental profit**, net of what they pay you. Judge ads, offers and visibility products on incremental orders × margin − spend − commission, not on “orders from ads”. Orders from ads include orders the partner would have got anyway.",
    ),
    note(
      "truth",
      "Platform revenue and partner profit can diverge, and they diverge most on ads.",
      "An ad product that pulls spend from small restaurants at negative incremental ROI is profitable for a while and corrosive for good. Restaurant associations in India have publicly fought aggregators over commissions, discounting and data access, and regulators have examined those practices. The partner app is where partners feel that relationship every day.",
    ),
    note(
      "evidence",
      "Incrementality is measurable, and it's commonly mismeasured.",
      "Attribution (“orders that clicked an ad”) overstates impact because it includes baseline demand. Holdouts and geo- or time-based experiments estimate incrementality far better. If your ads reporting to partners shows attributed orders rather than incremental ones, you're presenting a flattering number as the truth.",
      "Likely",
    ),
    h("Using the matrix in practice"),
    steps(
      ["Put it in the PRD", "Add a “Manipulation check” section. Who benefits? How will you measure partner benefit in ₹? What would make a partner regret this?"],
      ["Name the dark patterns you won't use", "Pre-checked auto-renewals, fake scarcity, a buried “stop campaign” button, budgets defaulted to the maximum. Writing them down makes them harder to sneak in later."],
      ["Instrument regret", "Track the signals: campaigns stopped within 48 hours, refund requests, support tickets saying “I didn't know”, mutes and uninstalls after a push."],
      ["Farm dissent on the ethics", "Ask the most skeptical person, often in partner support or account management, to rate the idea. That's No Rules Rules' farming for dissent, applied here."],
    ),
    tool("manipulation-matrix"),
    h("Where PMs go wrong"),
    compare(
      "Ethics as vibes",
      ["“We'd never be manipulative”, with no criteria", "Measures ads success by platform revenue alone", "Files regret signals under “churn”"],
      "Ethics as a spec",
      [
        "An explicit partner-benefit metric in ₹ in every growth PRD",
        "Shows partners incremental results, not only attributed ones",
        "Kill criteria: regret signals above a threshold pause the feature",
      ],
    ),
  ],
  quiz: [
    sc(
      "The default budget",
      "In a test, defaulting the ad budget to ₹1,000 a week (instead of ₹300) raises platform ad revenue 40%, and 30% of small partners stop their campaign within a week. Your decision?",
      opt(
        "wrong",
        "Ship the ₹1,000 default. Partners can change it.",
        "The high early stop rate is a regret signal. Anchoring a default above the partner's interest is Dealer behavior.",
      ),
      opt(
        "best",
        "Default to a budget sized to the partner's order volume and estimated incremental ROI, and show the expected outcome",
        "A default chosen in the partner's interest is a service. It also protects the long-term ads business.",
      ),
      opt("partial", "Keep ₹300 and drop defaults altogether", "That removes the manipulation but adds brain cycles. A well-chosen default helps partners."),
    ),
    sc(
      "Replacing “would I use it?”",
      "Which question best replaces “Would I use it myself?” for a partner-app PM?",
      opt("wrong", "“Would my VP approve?”", "That measures politics, not partner benefit."),
      opt(
        "best",
        "“Would I recommend it to a restaurant owner I care about, with their own money?”, backed by regular time at partner counters",
        "It restores both the empathy and the stakes that the original question assumed.",
      ),
      opt("wrong", "“Do partners click on it?”", "A click isn't a benefit. Dealers get plenty of clicks."),
    ),
  ],
  cards: [
    card("The Manipulation Matrix questions?", "Would I use it myself? Does it materially improve users' lives?"),
    card("The four quadrants?", "Facilitator (yes/yes), Peddler (no/yes), Entertainer (yes/no), Dealer (no/no)."),
    card("What is the regret test?", "If users knew everything you know, would they still do it? Would they regret it?"),
    card("What does “materially improves” mean on a merchant app?", "Incremental profit for the partner, net of platform fees."),
    card("Attribution vs incrementality?", "Attribution counts every order that touched the ad. Incrementality counts only the orders caused by it."),
  ],
  reflect: ["Which feature in your area would fail the regret test today? What would it take to fix it?"],
  actions: ["Add a “Manipulation check” section to your PRD template.", "Spend one service shift at a partner's counter this month."],
};

const habitTesting: Module = {
  id: "h-habit-testing",
  book: "hooked",
  index: 8,
  short: "Habit testing",
  title: "Habit testing: find the path your best partners already walk",
  thesis:
    "Don't guess the habit path. Find the partners who are already habitual, codify what they did early on, and change the product so new partners walk the same path. Then prove causation with an experiment.",
  minutes: 11,
  blocks: [
    h("The idea"),
    steps(
      [
        "Identify: who are your habitual users?",
        "Decide how often a habitual user should do the behavior, based on its natural frequency. Then measure the share of users who meet that bar. If almost nobody is habitual, you don't have a habit-forming product yet, and growth spend will leak.",
      ],
      [
        "Codify: what did they do?",
        "Look for the **habit path**: the early sequence of actions that habitual users share and non-habitual users don't. You're looking for the moment the product clicked.",
      ],
      [
        "Modify: push more users down that path",
        "Redesign onboarding and triggers so new users hit that path sooner. Then repeat: identify, codify, modify.",
      ],
    ),
    h("Identify: define “habitual” per behavior"),
    p(
      "Start from your habit-zone work. For “review how the day went”, habitual might mean ≥4 days out of 7 for three consecutive weeks. For reviews, replying to ≥70% of them within 48 hours for four weeks. For stock, ≥80% of stock-outs marked before the first resulting cancellation. Each definition should describe a behavior that's valuable *to the partner*, not just an app open.",
    ),
    h("Codify: the habit path"),
    p(
      "Compare partners who became habitual with those who didn't, on what they did in their first 14–30 days: added photos, set prep time, used stock-off from the order card, replied to a first review, opened the end-of-day summary three times, got a call from an account manager.",
    ),
    note(
      "truth",
      "Habit paths are riddled with confounders. The classic growth-team mistake is treating a correlation as a lever.",
      "Bigger, better-run restaurants do *everything* more (photos, insights, review replies) *because* they're better run. Forcing every new partner to add photos won't make them better operators. Codifying gives you hypotheses. Only an experiment gives you a lever. That's Bad Science applied to product analytics.",
    ),
    ul(
      "**Control for size and maturity:** compare within segments such as order-volume bands, cuisine, city tier, and single vs. multi-outlet.",
      "**Look at timing, not just presence:** did habitual partners do X in week one while the others did it in week four, or never?",
      "**Check for reverse causality:** maybe success caused the behavior (more orders, so more reasons to check insights).",
      "**Talk to them:** five interviews with habitual partners will explain what the data can't.",
    ),
    h("Modify, and test it properly"),
    p(
      "Turn the habit-path hypothesis into an experiment. Randomize new partners into a variant that steers them toward the path (for example, teaching stock-off during their first live service) and a control. Measure the habitual rate at 30 and 60 days, with a partner-benefit guardrail such as cancellations or net payout. If the path is causal, the variant moves both.",
    ),
    tool("habit-test"),
    note(
      "partner",
      "Segment by role, not just by restaurant",
      "Owners and staff form different habits on different devices. A “habitual restaurant” might be a habitual owner with a non-habitual manager. Log the user's role (owner, manager, staff) if your instrumentation allows it.",
    ),
    note(
      "evidence",
      "Correlation in observational cohort data is not causation.",
      "This one isn't up for debate. Habit-path analysis is good for generating hypotheses. Randomized experiments, or well-designed quasi-experiments, are how you find out whether a step causes the habit.",
      "Certain",
    ),
  ],
  quiz: [
    sc(
      "The photo insight",
      "Analysis shows that partners who uploaded 5 or more photos in week one are 2.3x more likely to be habitual insights users at day 60. Your manager wants to make photos mandatory at onboarding. Your response?",
      opt("wrong", "Agree. The data is clear.", "It's a correlation. Better-organized restaurants do both."),
      opt(
        "best",
        "Propose an experiment: prompt a random half of new partners to upload photos at a high-motivation moment, and measure the habitual rate and orders",
        "This turns a correlation into a tested lever, without adding friction for everyone.",
      ),
      opt("wrong", "Ignore the finding", "It's a decent hypothesis. Test it."),
      opt("partial", "Segment by order volume first, then decide", "A good analysis step that reduces confounding, but it's still observational."),
    ),
    sc(
      "Defining habitual",
      "What's the best definition of a habitual user for an end-of-day summary?",
      opt("wrong", "Opened the app at least once in 30 days", "Far too loose, and it doesn't describe the behavior."),
      opt("best", "Viewed the summary on ≥4 of 7 days, for 3 consecutive weeks", "Matched to the natural frequency, and sustained over time."),
      opt("partial", "Viewed the summary 30 times in 30 days", "Too strict. Restaurants close some days and owners skip a night."),
    ),
  ],
  cards: [
    card("The three steps of habit testing?", "Identify, Codify, Modify."),
    card("What is a habit path?", "The early sequence of actions habitual users share."),
    card("The biggest trap when codifying?", "Confounding: better restaurants do everything more."),
    card("How do you turn a habit path into a lever?", "A randomized experiment with a partner-benefit guardrail."),
  ],
  reflect: ["What's your definition of a habitual partner for your feature? Does it reflect value to the partner?"],
  actions: ["Compute the habitual share for one behavior with the SQL sketch.", "Write one habit-path hypothesis and an experiment to test it."],
};

const opportunities: Module = {
  id: "h-opportunities",
  book: "hooked",
  index: 9,
  short: "Where to look",
  title: "Where to look for the next habit",
  thesis:
    "New habits come from behaviors that are already emerging, from technology that makes an old task easy, and from interface shifts. On a partner app, look at what owners already do outside your app.",
  minutes: 7,
  blocks: [
    h("The idea"),
    ul(
      "**Nascent behaviors:** things a niche already does awkwardly. If early adopters are hacking something together, the mainstream will want it made simple.",
      "**Enabling technologies:** something that makes one step of the Hook dramatically easier.",
      "**Interface changes:** when people move to a new interface (desktop to mobile to voice to chat), old habits are up for grabs.",
    ),
    p("Eyal also suggests studying your own habits. A partner-app PM can't do that, so study the partners: what they already do *outside* your app."),
    h("Applied: where partner habits already live"),
    table(
      ["Existing behavior", "Where it happens today", "Opportunity", "Risk"],
      ["End-of-day reconciliation", "Notebook, POS, a call with the manager", "An automatic reconciliation summary", "It must be accurate to the rupee, or it destroys trust"],
      ["Coordinating staff", "Messaging groups", "Alerts the owner can share (“stock out” to the kitchen group)", "Privacy, noise"],
      ["Checking competitors", "Ordering from them on the consumer app", "Market context (“demand in your area today”)", "Sharing competitor data unfairly"],
      ["Asking peers for advice", "Owner groups, associations", "Benchmarks that show what's normal among peers", "Rankings that shame"],
      ["Calling the account manager", "Phone", "Self-serve answers with a human escape hatch", "Removing humans too fast from low-trust users"],
    ),
    h("Enabling tech in 2026: AI copilots, carefully"),
    p(
      "Language models make some actions far easier: writing menu descriptions, translating, replying to reviews in the owner's voice, explaining a payout line in Kannada or Hindi, answering “why did my orders drop?”. They collapse brain cycles, which is the scarcest resource for most owners.",
    ),
    note(
      "truth",
      "AI makes it easy to ship persuasive nonsense at scale.",
      "An AI “growth advisor” tuned to platform revenue is a Dealer with a friendly voice. If you build AI assistance, its objective, its evaluation set and its guardrails must be about partner profit and accuracy. And it must say “I don't know” rather than guess about money.",
    ),
    noteList(
      "evidence",
      "These are my hypotheses, not observations of your partners.",
      ["The behaviors in the table are plausible for Indian restaurant SMBs, but I haven't watched your partners.", "Validate with 5–10 visits before you build on any of them."],
      "Guessing",
    ),
  ],
  quiz: [
    sc(
      "Where to look",
      "You want to find the next partner habit. Which research is most likely to surface it?",
      opt("partial", "Analyse which tabs get used most in your app", "That shows existing in-app behavior, not needs that are emerging outside the app."),
      opt(
        "best",
        "Spend evenings with partners and note everything they do on messaging, POS, notebooks and calls around your app",
        "Nascent behaviors live outside your product, and you can only see them in the field.",
      ),
      opt("wrong", "Ask partners which features they want", "That gets you stated preferences, not behavior."),
    ),
    sc(
      "AI replies",
      "An AI “reply to all reviews” feature lifts the reply rate from 12% to 70%. Which follow-up matters most?",
      opt("wrong", "Celebrate the reply rate", "A reply rate is an output. The investment only counts if it pays off."),
      opt(
        "best",
        "Check whether replies changed outcomes (re-ratings, repeat orders), and whether owners feel the replies are their own",
        "Generic AI replies may be ignored by customers, and owners may feel they've lost their voice.",
      ),
      opt("wrong", "Auto-reply without owner review to reach 100%", "That removes the owner's autonomy and risks tone-deaf replies attached to their name."),
    ),
  ],
  cards: [
    card("Three places to look for habit opportunities?", "Nascent behaviors, enabling technologies, interface changes."),
    card("Best source of new partner habits?", "What partners already do outside your app."),
    card("Which Hook phase do AI copilots help most?", "Action. They reduce brain cycles."),
  ],
  reflect: ["What do your partners already do on messaging apps, paper or the phone that your product could absorb?"],
  actions: ["Shadow one partner's evening and list every non-app tool they touch."],
};

export const hookedModules: Module[] = [habitZone, hookModel, triggers, action, reward, investment, ethics, habitTesting, opportunities];
