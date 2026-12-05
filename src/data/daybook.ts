import type { Project } from "@/types/project";

const mediaPath = "/images/projects/daybook";
const cover = `${mediaPath}/home-desktop.jpg`;
const skills = [
  "Python",
  "SQLite",
  "PWA",
  "MCP server",
  "Google Calendar API",
  "E-ink (Kindle)",
  "Self-hosting",
  "Interaction design"
];

export const daybook: Project = {
  id: "daybook",
  slug: "daybook",
  title: "Daybook",
  subtitle:
    "A planner I built for myself that started as a Kindle on my desk and grew into one place for my tasks, calendar, reminders and the rest of my day.",
  oneLiner:
    "A self-hosted planner built around starting work, returning after interruptions, and an honest plan-versus-actual review, with a Kindle on my desk as its quiet display.",
  summary:
    "Daybook is the planner I built for myself. It is grounded in research on adult ADHD planning support, keeps the final say on my plan with me, lets AI assistants read and propose plans over MCP, and shows Now and Next on a jailbroken Kindle on my desk.",
  section: "work",
  visibility: "public",
  entryType: "project",
  projectTypeLine: "Personal Product • Self-Hosted",
  role: "Solo designer and developer",
  meta: {
    org: "Personal project",
    teamType: "solo",
    year: "2026",
    sortDate: "2026-11-24",
    dateRange: "Nov 2026 – Present"
  },
  detailMetadata: {
    role: "Solo designer and developer",
    team: "Independent",
    timeline: "November 2026 to present",
    skills
  },
  categories: ["AI Systems", "Interaction Design", "Engineering", "Research"],
  tech: skills,
  tags: ["Planning", "Calm technology", "MCP", "E-ink"],
  featured: true,
  priority: 6,
  cardSize: "lg",
  status: "Live",
  caseStudyDepth: "full",
  visible: true,
  themeKey: "AI",
  thumbnail: cover,
  coverImage: cover,
  heroCaption: "Daybook's Home on a laptop, with sample projects and calendar blocks.",
  relatedLinks: [{ label: "Read about Trove, the library that runs on the same server", href: "/work/trove" }],
  detailSections: [
    {
      id: "overview",
      title: "Overview",
      type: "text",
      body: [
        "Daybook is the planner I use every day. It started as a jailbroken Kindle on my desk that showed what song was playing, and it grew into one system for my tasks, projects, calendar, reminders and what I actually did with my time. It runs on a mini PC at home, works in the browser and as a phone app, and ChatGPT and Claude can read and change it through an MCP server I host.",
        "I started it in November 2026, and I now rely on it for my own schedule."
      ]
    },
    {
      id: "kindle-start",
      title: "It started with a Kindle",
      type: "text",
      body: [
        "I had seen people turn jailbroken Kindles into wall dashboards, and I have liked e-ink for years, so I wanted a screen on my desk that could show me things without glowing, buzzing or pulling me into my phone. The idea behind it was Mark Weiser and John Seely Brown's calm technology, where information stays at the edge of your attention until you choose to look at it. I also wanted the Kindle to stay a Kindle, so that I could take it off the desk and read on it like normal.",
        "I picked a Kindle Paperwhite 5 over a TRMNL kit because it has a touchscreen, a warm frontlight and a sharp screen, and I liked giving an old e-reader a second life. Behind it is an off-lease HP ProDesk mini PC, which I chose over a Raspberry Pi because a Pi with 1 GB of memory couldn't run Home Assistant, local AI models and Docker at the same time.",
        "The first goal was tiny: get the server to draw a \"Hello Ari\" image and have the Kindle show it. Once that worked, the first real thing it did was music. It showed the song playing on my Spotify with play, pause, next and an exit button, kept the Kindle awake only while the dashboard was open, and dimmed the light after a few seconds. I also gave it its own entry in the Kindle library, so opening it felt like opening a book.",
        "My tasks and calendar were on the plan from the start, but once the screen worked, the harder question was what it should show. My schedule was split across two Google accounts, my tasks and reminders were somewhere else, and none of them knew what I had actually done. I could have given each one its own widget, but then the Kindle would just be several apps squeezed onto a smaller screen."
      ]
    },
    {
      id: "one-problem",
      title: "One planner instead of several apps",
      type: "text",
      body: [
        "So I started treating my day as one problem instead of a task list, a calendar and a reminder app that each know a little. In Daybook a task is something I want done, a session is time I set aside for it, an appointment is something imported that I can't move, a reminder is a nudge, and a record is what actually happened. They all live in one store that the web app, my phone, the Kindle and the AI assistants read from, but each one keeps its own meaning. Moving a focus session never moves the 4 p.m. call next to it, ticking off a reminder never marks the work as done, and a timer running out doesn't mean the task is finished.",
        "Some things stay separate on purpose. Ideas live in their own Idea Factory and only become tasks when I decide they should, because saving something interesting shouldn't quietly turn into a commitment. Google Calendar works the same way: Daybook owns my tasks and work blocks and borrows my appointments without editing them.",
        "The first planner was a starter I called Quiet Desk, a timeline of the day next to a task board. A day later it became the first Daybook, a three-column planner with a week calendar and a panel where I could ask for a replanned day, and nothing moved until I approved it. It worked as a calendar, but every new need, like a reminder that fires while I'm in the middle of something or a project that runs for weeks, would have meant another option in the block editor. So before adding more, I went to the research."
      ],
      inlineMedia: [
        {
          afterParagraph: 3,
          media: {
            kind: "image",
            src: `${mediaPath}/history-quiet-desk.png`,
            alt: "Quiet Desk, an early planner with a timeline of planned sessions beside a task board, shown with sample data",
            width: 1440,
            height: 1050
          },
          secondaryMedia: {
            kind: "image",
            src: `${mediaPath}/history-first-calendar.png`,
            alt: "The first Daybook, a three-column planner with a mini calendar, a week grid and a panel for adding tasks and replanning, shown with sample data",
            width: 1440,
            height: 900
          },
          caption: "Quiet Desk and the first Daybook a day later, re-rendered from the original code with sample data."
        }
      ]
    },
    {
      id: "research",
      title: "From research to features",
      type: "research-map",
      body: [
        "I put together a research synthesis on adult ADHD and planning support, covering clinical trials of planning skills, prospective memory (remembering to do something later), and work on feedback, self-criticism and coming back after a lapse. Most of these studies don't test apps, so I treated every feature as a design hypothesis and kept track of whether the finding came from adults with ADHD or from other people and settings.",
        "None of this shows that Daybook helps with ADHD, and I haven't tested it on myself yet. The plan is a two-week diary of Kindle glances against phone pickups and a seven-day trial of the daily review."
      ],
      researchMap: [
        {
          theme: "Remembering to do things",
          entries: [
            {
              finding: "Adults with ADHD had more trouble remembering to do something at a set time than when an event prompted them.",
              source: "Altgassen et al., 2014",
              evidence: "direct",
              feature: "Reminders can fire at a clock time, relative to a session, or after a stretch of active work.",
              status: "built"
            },
            {
              finding: "When setting a reminder took more clicks, people set fewer of them.",
              source: "Chiu and Gilbert, 2024",
              evidence: "transfer",
              feature: "Quick capture from anywhere, which drops me back into the session I was in.",
              status: "built"
            },
            {
              finding: "A phone notification hurt focus on a demanding task even when people didn't touch the phone.",
              source: "Stothart et al., 2015",
              evidence: "transfer",
              feature: "Missed reminders wait quietly in an inbox instead of arriving as a burst of notifications.",
              status: "built"
            }
          ]
        },
        {
          theme: "Starting and coming back",
          entries: [
            {
              finding: "A structured program of planning skills worked better than general support, but only as a whole package, so no single piece can take the credit.",
              source: "Solanto et al., 2010",
              evidence: "direct",
              feature: "A first action on each task and session, so starting means doing one small, concrete thing.",
              status: "built"
            },
            {
              finding: "Writing a quick plan for picking work back up made an interruption cost less.",
              source: "Leroy and Glomb, 2018",
              evidence: "transfer",
              feature: "A return note when I pause, which shows up the next time I open that session.",
              status: "built"
            },
            {
              finding: "In an online self-help program, only 29% of adults finished every module.",
              source: "Kenter et al., 2023",
              evidence: "direct",
              feature: "A Home that shows Now and Next first and keeps everything else one tap away.",
              status: "built"
            }
          ]
        },
        {
          theme: "Being honest about the day",
          entries: [
            {
              finding: "Keeping track of progress toward a goal helped people reach it, more so when the progress was written down.",
              source: "Harkin et al., 2016",
              evidence: "transfer",
              feature: "A daily review that compares the plan I adopted with what I recorded, and leaves the outcome for me to judge.",
              status: "built"
            },
            {
              finding: "People often stop tracking and start again, and a gap is normal rather than a failure.",
              source: "Epstein et al., 2015",
              evidence: "transfer",
              feature: "A missing record stays unknown instead of becoming zero, and the percentage is held back until the day is complete.",
              status: "built"
            },
            {
              finding: "Adults with ADHD reported more perceived criticism and less self-compassion.",
              source: "Beaton, Sirois and Milne, 2020",
              evidence: "direct",
              feature: "Feedback written as a plain observation, like \"started 25 minutes later\", next to what changed.",
              status: "planned"
            },
            {
              finding: "Short breaks left people less tired, though the effect on performance wasn't clear.",
              source: "Albulescu et al., 2022",
              evidence: "transfer",
              feature: "Meals, sleep and personal time are protected holds that any replan has to work around.",
              status: "built"
            }
          ]
        }
      ]
    },
    {
      id: "screens",
      title: "The screens",
      type: "text",
      body: [
        "### Home",
        "The first Home I got back was blocky, button-heavy and wordy, with a box around every control, so I rejected it and asked for something closer to Notion: clean and quiet, with the detail there when I open it. A day later I went the other way for this one screen and asked for graphs, a bento grid and a slightly skeuomorphic feel, because [NEEDS: why the Notion-like Home stopped feeling right]. I looked at six directions, from a vintage Indian matchbox print to neumorphism, claymorphism and a console inspired by Teenage Engineering, and picked the tactile Teenage Engineering one. Its paper and ink colours, single terracotta accent and type carried over to the rest of the app, but the bento grid stayed on Home, because a personal desk can be playful in a way a dense calendar can't. My schedule and reminders sit at the top, today's progress only counts the tasks I picked for the day, and there is no productivity score anywhere.",
        "### Calendar",
        "I replaced Google's eleven bright event colours with an earthy palette, because with candy pastels every block was fighting for attention. Personal holds like meals and sleep are hatched instead of grey, so they don't look disabled, and imported appointments are just outlines, so whatever is happening right now stands out. Copying a block opens it as a draft I have to save, so I can't duplicate a week of sessions by accident.",
        "### On my phone",
        "On the phone the agenda opens first, and the option to adjust the rest of the day only appears once the day has actually slipped. Reminders can fire at a clock time, relative to a session, or after I've been working for a while, and tapping Done only acknowledges the reminder, never the task. The daily review compares what I planned with what I recorded, keeps a missing record as unknown, and only shows a percentage when the day is closed and fully covered.",
        "### The Kindle",
        "The first version on the Kindle had big outlined buttons on every screen, and finishing a task took three taps across three screens, ending in a confirmation. Using it on my desk showed what else was wrong: the music view was sparse, only three of my fourteen tasks fit, the buttons at the bottom moved between screens, and the light stayed on.",
        "In the redesign I dropped the boxes for serif type, thin lines and soft grey shading. One tap on a checkbox now finishes a task and strikes it through, and a second tap within a minute undoes it. Tasks page instead of getting cut off, the navigation stays in one place, a corner button clears e-ink ghosting, and Exit goes cleanly back to the Kindle library. The Kindle never holds the Daybook credential: it sends where I tapped and which frame it was showing, and the server decides what that tap means."
      ],
      inlineMedia: [
        {
          afterParagraph: 4,
          media: {
            kind: "image",
            src: `${mediaPath}/calendar-week.jpg`,
            alt: "Daybook's week calendar with the scheduled block, its first action, and the next commitment shown above the grid",
            width: 1440,
            height: 852
          },
          caption: "The week calendar, with what's on now, its first action and the next commitment above the grid."
        },
        {
          afterParagraph: 6,
          media: {
            kind: "image",
            src: `${mediaPath}/screen-tasks-phone.jpg`,
            alt: "Daybook's task list on a phone",
            width: 390,
            height: 844
          },
          gallery: [
            {
              kind: "image",
              src: `${mediaPath}/screen-tasks-phone.jpg`,
              alt: "Daybook's task list on a phone, with day, active, inbox, done and archive scopes",
              width: 390,
              height: 844
            },
            {
              kind: "image",
              src: `${mediaPath}/screen-reminders-phone.jpg`,
              alt: "Daybook's reminders and next commitment on a phone in dark mode",
              width: 390,
              height: 844
            },
            {
              kind: "image",
              src: `${mediaPath}/screen-review-phone.jpg`,
              alt: "Daybook's daily review on a phone in dark mode, comparing planned and recorded time",
              width: 412,
              height: 915
            }
          ],
          caption: "Tasks, reminders and the daily review on a phone, with sample data."
        },
        {
          afterParagraph: 8,
          media: {
            kind: "image",
            src: `${mediaPath}/kindle-ambient-dashboard-daybook.png`,
            alt: "The first Kindle scaffold, with large outlined buttons around Now, Next and a one-task list",
            width: 1236,
            height: 1648
          },
          secondaryMedia: {
            kind: "image",
            src: `${mediaPath}/kindle-scaffold-confirm.png`,
            alt: "The first Kindle scaffold's separate confirmation screen for completing a task",
            width: 1236,
            height: 1648
          },
          caption: "The first Kindle version, where finishing a task went through a separate confirmation screen."
        },
        {
          afterParagraph: 9,
          media: {
            kind: "image",
            src: `${mediaPath}/kindle-kindle-task-pages.png`,
            alt: "Kindle frame showing Daybook's paged task list in grayscale",
            width: 1236,
            height: 1648
          },
          secondaryMedia: {
            kind: "image",
            src: `${mediaPath}/kindle-kindle-now-playing-card.png`,
            alt: "Kindle frame showing the now playing card with play and next controls",
            width: 1236,
            height: 1648
          },
          caption: "The redesigned task list and music view, with sample content."
        }
      ]
    },
    {
      id: "system",
      title: "How it fits together",
      type: "system-map",
      body: [
        "Everything runs on the mini PC at home. The Kindle and my phone are screens on top of it, Google Calendar is where my focus blocks get published and my appointments come from, and ChatGPT and Claude talk to it through an MCP server.",
        "MCP is what makes the one-problem idea work across tools. Because there is one store with one set of rules, I can tell ChatGPT \"add the reimbursement form, 20 minutes, due Friday\" or \"move gym to 7\", and it lands in the same place my calendar and the Kindle read from. When the day goes wrong I can say \"I woke up late, reorganize today\", and the assistant checks a new plan against my meals, sleep and personal time and sends me a link. I wanted the final say on my own day, since I know my priorities and limits better than any assistant, so adopting a plan is a button only I can press.",
        "Because I rely on it for my schedule, every release goes out with a backup, a health check and an automatic rollback. Both failures so far were caught that way, one from a file permission carried over from the backup step and one from a health check pointed at the wrong network address."
      ],
      systemMap: {
        defaultNode: "server",
        tiers: [
          {
            label: "Where I see it",
            nodes: [
              {
                id: "kindle",
                label: "Kindle",
                sub: "Now, Next, today's tasks and music",
                holds: "Nothing private. It only keeps the last frame it drew.",
                can: [
                  "Show frames the server renders for it",
                  "Send where I tapped and which frame it was showing",
                  "Tick off a task, and undo it for a minute"
                ],
                cannot: [
                  "Hold the Daybook credential",
                  "Decide what a tap means",
                  "Keep showing cached tasks once it loses the connection"
                ]
              },
              {
                id: "app",
                label: "Phone and browser",
                sub: "The full app",
                holds: "My signed-in session.",
                can: [
                  "Plan, edit and review everything",
                  "Approve a plan or a replan",
                  "Record what happened and judge how the day went"
                ]
              },
              {
                id: "assistants",
                label: "ChatGPT and Claude",
                sub: "Through MCP",
                holds: "Short-lived OAuth tokens that I approved on my own consent page.",
                can: [
                  "Read my day, week, tasks, projects and reminders",
                  "Create and move tasks and sessions, set reminders and capture ideas",
                  "Propose a replan and send me the link to approve it"
                ],
                cannot: [
                  "Adopt or apply a plan",
                  "Save my review of the day",
                  "Change anything without it being recorded"
                ]
              }
            ],
            linkToNext: "Rendered frames for the Kindle, the web app for me, and an MCP server behind OAuth for the assistants"
          },
          {
            label: "On my desk",
            nodes: [
              {
                id: "server",
                label: "Daybook on the mini PC",
                sub: "HP ProDesk at home",
                holds: "Tasks, projects, sessions, reminders, records, ideas and every plan I've adopted.",
                can: [
                  "Run the Daybook API, the MCP server and the Kindle bridge",
                  "Check a proposed plan against meals, sleep and personal time",
                  "Back up, health-check and roll back every release"
                ],
                cannot: [
                  "Overwrite a plan I adopted. Later changes are saved as revisions"
                ]
              }
            ],
            linkToNext: "Focus blocks published out, appointments imported read-only"
          },
          {
            label: "Outside",
            nodes: [
              {
                id: "google",
                label: "Google Calendar",
                sub: "Two accounts",
                holds: "My appointments, and the focus blocks Daybook publishes.",
                can: [
                  "Show my focus blocks next to everything else",
                  "Supply the appointments Daybook plans around"
                ],
                cannot: ["Have its appointments edited by Daybook"]
              }
            ]
          }
        ]
      }
    }
  ]
};
