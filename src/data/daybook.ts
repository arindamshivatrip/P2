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
  subtitle: "An AI-enabled calendar and task management system.",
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
  homeOrder: 4,
  priority: 6,
  cardSize: "lg",
  status: "Live",
  caseStudyDepth: "full",
  visible: true,
  themeKey: "AI",
  thumbnail: cover,
  coverImage: cover,
  video: {
    src: "/videos/daybook/hero-tour.mp4",
    poster: "/videos/daybook/hero-tour-poster.jpg",
    title: "Daybook's Home, week calendar and task board, with sample data",
    natural: true
  },
  heroCaption: "Home, the calendar and the task board.",
  detailSections: [
    {
      id: "overview",
      title: "Overview",
      type: "text",
      body: [
        "Daybook is a calendar and task management system that I built for myself and use as part of my daily routine. Unlike most planners, which treat tasks, calendars and projects as three separate systems, Daybook is a combined source of truth and a life planner. As somebody who struggles with prioritizing work and keeping track of the things I need to get done, and who works much better when I'm holding myself accountable, I needed those three to live in one place.",
        "It runs locally on a mini PC at home, including a small LLM that sorts my tasks. I use it in the browser and as a phone app, and a jailbroken Kindle on my desk shows what I'm doing now and what comes next.",
        "I can also work with it through an MCP connection in Claude and ChatGPT, which lets me use their intelligence to manage my tasks and move things around."
      ]
    },
    {
      id: "background",
      title: "Background",
      type: "text",
      body: [
        "Daybook didn't start as a calendar. It began as a dream of replicating Spotify's Car Thing on my desk. I had always been enamored by the Car Thing, which has since been discontinued, and when I saw someone use a jailbroken Kindle to make Spotify controls, I thought, what if I tried that?",
        "The idea behind it was calm technology, where information sits at the edge of your attention and you only look at it when you choose to. I also wanted to be more mindful and start reading again, and the idea of upcycling old tech appealed to me. I liked that the Kindle could be more than one thing: a quiet display on my desk, and still an e-reader when I pick it up.",
        "I was originally going to run it off a Raspberry Pi Zero 2 W, but they were out of stock everywhere, so I found an off-lease HP mini PC on eBay instead. Building is, after all, about taking what you're given and running with it, or as Hemingway put it in The Old Man and the Sea, \"think of what you can do with what there is.\"",
        "I got the music working first. Whatever was playing on my Spotify showed up on the Kindle with its artwork, and I could play, pause and skip songs from the Kindle itself.",
        "Then I thought, what if I put my calendar and tasks on it too? I realized the biggest issue was going to be that all the information I wanted on that screen lived in several places that didn't talk to each other, and I also wanted to own my own data. If I wanted the screen, I would have to build the thing behind it."
      ],
      inlineMedia: [
        {
          afterParagraph: 4,
          media: {
            kind: "video",
            src: "/videos/daybook/kindle-desk.mp4",
            poster: "/videos/daybook/kindle-desk-poster.jpg",
            alt: "My Kindle on my desk showing the song playing on Spotify, then skipping to the next track",
            width: 720,
            height: 1174
          },
          caption: "The music view running on my Kindle."
        }
      ]
    },
    {
      id: "rethinking-the-calendar",
      title: "A fundamental rethinking of the calendar",
      type: "text",
      body: [
        "Every task on my list is something that takes up space on my calendar. That includes things as mundane as eating and sleeping, and things as important as working on my thesis or applying to jobs. The latter are the kind of tasks that don't really have a set deadline, where you have to portion out time to work on them. So I wondered whether tasks and the calendar were really the same problem, seen through two different lenses. I also realized that tasks are often part of a larger whole, so project management was a reasonable follow-up. I have always been fascinated by Kanban boards and project management systems, so I considered bringing those into what would eventually become Daybook too.",
        "Inspired by the visual design of Notion Calendar, I built the first version: a light, three-column planner with a mini calendar on the left, the week in the middle, and a panel on the right to add tasks and ask for a replanned day, which only changed once I approved it. It worked as a calendar, but every new need, like a reminder that fires in the middle of something else or a project that runs for weeks, would have meant another option in the block editor. So before adding more, I went to the research."
      ],
      inlineMedia: [
        {
          afterParagraph: 2,
          media: {
            kind: "video",
            src: "/videos/daybook/first-daybook.mp4",
            poster: "/videos/daybook/first-daybook-poster.jpg",
            alt: "The first Daybook: adding a task, previewing a replanned day and approving it",
            width: 1440,
            height: 900
          },
          caption: "The first iteration."
        }
      ]
    },
    {
      id: "research",
      title: "Finding inspiration in research",
      type: "research-map",
      body: [
        "Thinking about it more analytically, I figured a lot of other people had probably already worked out parts of this problem. So I looked into research on adult ADHD and planning support, covering clinical trials of planning skills, prospective memory (remembering to do something later), and work on feedback, self-criticism and coming back after a lapse. Most of these studies end in hypotheses rather than tested apps, so I treated their findings as design hypotheses and used them as the basis for what to build next.",
        "Daybook isn't built for people with ADHD specifically. It's meant to support the executive functions, like planning, getting started and coming back to work, that people with ADHD often find harder to regulate on their own.",
        "The research shaped both how Daybook looks and how it works. These are the connections between them, and the full references are at the end of the page."
      ],
      researchMap: [
        {
          theme: "Remembering to do things",
          entries: [
            {
              label: "Reminders tied to sessions",
              finding: "Adults with ADHD find it harder to remember to do something at a set time than when something else prompts them.",
              feature: "A reminder can go off at a set time, when a session starts or ends, or after a stretch of focused work.",
              status: "built"
            },
            {
              label: "Quick capture",
              finding: "People set fewer reminders when setting one takes more clicks.",
              feature: "Thoughts and reminders can be captured in one step from the Add sheet, a shortcut, or by asking ChatGPT or Claude through MCP, and Daybook returns the user to the session they were in.",
              status: "built"
            },
            {
              label: "A quiet inbox for reminders",
              finding: "A phone notification breaks focus on a demanding task, even when you don't pick up the phone.",
              feature: "Missed reminders wait in an inbox instead of arriving as a burst of notifications.",
              status: "built"
            }
          ]
        },
        {
          theme: "Starting and coming back",
          entries: [
            {
              label: "First action",
              finding: "Structured programs that teach planning skills, including breaking tasks into small steps, helped adults with ADHD more than general support did.",
              feature: "Every task and session starts with a first action, one small and concrete step to get going.",
              status: "built"
            },
            {
              label: "Return note",
              finding: "Writing a quick plan for picking work back up makes an interruption cost less.",
              feature: "Pausing a session lets the user leave a return note, which Daybook shows the next time that session is opened.",
              status: "built"
            },
            {
              label: "Now and Next first",
              finding: "Most adults in an online self-help program dropped off before finishing it.",
              feature: "Home shows what is happening now and what comes next, with everything else one tap away, so there is no planning ritual to get through first.",
              status: "built"
            }
          ]
        },
        {
          theme: "Being honest about the day",
          entries: [
            {
              label: "Daily review",
              finding: "Tracking progress toward a goal helps people reach it, especially when the progress is written down.",
              feature: "At the end of the day, Daybook compares the adopted plan with what was actually recorded, and the user decides how the day went.",
              status: "built"
            },
            {
              label: "Unknown stays unknown",
              finding: "People often stop tracking and start again, and a gap is normal rather than a failure.",
              feature: "A missing record stays unknown instead of counting as zero, and the day's percentage only appears once the day is complete.",
              status: "built"
            },
            {
              label: "Protected rest",
              finding: "Short breaks help people feel less tired.",
              feature: "Meals, sleep and personal time are protected holds that any replan has to work around.",
              status: "built"
            }
          ]
        }
      ]
    },
    {
      id: "views",
      title: "The views",
      type: "text",
      body: [
        "### Calendar",
        "The calendar is the most straightforward view, and it is inspired mostly by Notion Calendar. It uses an earthy palette, with one muted tone for each kind of event in place of Google's eleven bright colours. Personal holds like meals and sleep are hatched rather than grey so they don't look disabled, imported appointments are drawn as outlines so whatever is happening right now stands out, and copying a block opens it as a draft to review, so a week of sessions can't be duplicated by accident.",
        "### My tasks",
        "My tasks is where the Kanban side of Daybook lives. The same tasks can be shown as a list or as a board, narrowed down to today, what's active, the inbox, what's done or the archive, and each task can belong to a project with its own milestones.",
        "### Home",
        "Ironically, Home was the last view I built. Daybook started with just a calendar and a to-do list, and I realized I needed a home when I noticed I didn't want to land on the calendar every time I opened it. I wanted a dashboard with an overview of the whole day, because by then Daybook held reminders, projects and recorded time as well as events and tasks.",
        "The first version was inspired by Notion. It was clean, but it lacked personality, so I tried a few directions, from a vintage Indian matchbox print to neumorphism and claymorphism, before settling on a look inspired by Teenage Engineering and Dieter Rams, with paper and ink tones, one terracotta accent and panels that can be rearranged.",
        "The schedule and reminders sit at the top, today's progress only counts the tasks picked for the day, and there is no productivity score anywhere.",
        "### Idea Factory",
        "Idea Factory is a repository for all the ideas I have throughout the day, whether they belong to an existing project or a future one, so I never lose track of an idea when inspiration hits and can always get back to it. It also works as an outlet when I've been working on a project a little too much and need a break, but the ideas keep coming. They get captured easily, from the app, a shortcut or ChatGPT over MCP, and saved so nothing is lost.",
        "### Across devices",
        "Each device does a different job, so each gets its own view instead of a one-size-fits-all layout.",
        "**Laptop view.** This is where the planning happens. The full calendar, the task board, projects and the daily review all live here, with views that fit a lot of information onto a single page without looking crowded.",
        "**Mobile view.** The mobile view is for the day as it happens, for notifications and for casual task planning. Fuller planning on the phone can still happen through ChatGPT or Claude over MCP.",
        "**Ambient display.** The Kindle is the ambient display. It sits on the desk in grayscale and shows what is happening now, what comes next and today's tasks, along with the music that's playing.",
        "The first version was cluttered, and finishing a task took three screens and a confirmation. The redesign cleaned it up with a clearer type hierarchy and icons, and now a task takes one tap to tick off and another to undo."
      ],
      inlineMedia: [
        {
          afterParagraph: 7,
          media: {
            kind: "image",
            src: `${mediaPath}/home-directions.jpg`,
            alt: "Four Home directions side by side: a vintage Indian matchbox print, neumorphism, claymorphism and the Teenage Engineering inspired console",
            width: 1920,
            height: 1200
          },
          caption: "Four of the directions I tried for Home."
        },
        {
          afterParagraph: 2,
          media: {
            kind: "video",
            src: "/videos/daybook/calendar-move.mp4",
            poster: "/videos/daybook/calendar-move-poster.jpg",
            alt: "Moving a focus block in the week calendar, then copying it into a draft",
            width: 1440,
            height: 900
          },
          caption: "Moving and copying a block."
        },
        {
          afterParagraph: 4,
          media: {
            kind: "video",
            src: "/videos/daybook/tasks-board.mp4",
            poster: "/videos/daybook/tasks-board-poster.jpg",
            alt: "My tasks switching to the board, moving a card from Ready to In progress, then opening a project's milestones",
            width: 1440,
            height: 900
          },
          caption: "The task board and a project's milestones."
        },
        {
          afterParagraph: 8,
          media: {
            kind: "video",
            src: "/videos/daybook/home-before-after.mp4",
            poster: "/videos/daybook/home-before-after-poster.jpg",
            alt: "The first Home preview wiping across into the tactile Home, with the same sample data",
            width: 1440,
            height: 900
          },
          caption: "From the first Home to the current one."
        },
        {
          afterParagraph: 10,
          media: {
            kind: "video",
            src: "/videos/daybook/idea-factory.mp4",
            poster: "/videos/daybook/idea-factory-poster.jpg",
            alt: "Saving an idea in Idea Factory, moving one from Wishlist to Exploring, and filtering to Planned",
            width: 1440,
            height: 900
          },
          caption: "Capturing and sorting ideas."
        },
        {
          afterParagraph: 14,
          media: {
            kind: "video",
            src: "/videos/daybook/phone-flow.mp4",
            poster: "/videos/daybook/phone-flow-poster.jpg",
            alt: "Daybook on a phone: agenda, adding a task, tasks and the daily review",
            width: 820,
            height: 1828
          },
          gallery: [
            {
            kind: "video",
            src: "/videos/daybook/phone-flow.mp4",
            poster: "/videos/daybook/phone-flow-poster.jpg",
            alt: "Daybook on a phone: agenda, adding a task, tasks and the daily review",
            width: 820,
            height: 1828
          },
            {
            kind: "video",
            src: "/videos/daybook/reminders-phone.mp4",
            poster: "/videos/daybook/reminders-phone-poster.jpg",
            alt: "A reminder arriving on a phone and being acknowledged with Done",
            width: 820,
            height: 1828
          }
          ],
          caption: "Daybook on a phone."
        },
        {
          afterParagraph: 16,
          media: {
            kind: "video",
            src: "/videos/daybook/kindle-old.mp4",
            poster: "/videos/daybook/kindle-old-poster.jpg",
            alt: "The first Kindle version, finishing a task through a task screen and a confirmation screen",
            width: 1236,
            height: 1648
          },
          secondaryMedia: {
            kind: "video",
            src: "/videos/daybook/kindle-new.mp4",
            poster: "/videos/daybook/kindle-new-poster.jpg",
            alt: "The redesigned Kindle view, ticking a task off with one tap and undoing it",
            width: 1236,
            height: 1648
          },
          caption: "The first Kindle version, and the redesign."
        }
      ]
    },
    {
      id: "local-ai",
      title: "A local LLM on a small machine",
      type: "text",
      body: [
        "Daybook runs its own AI on a very underpowered machine: an off-lease mini PC with a six-core 8th-gen processor, 8 GB of memory and no graphics card. A small model, Qwen 2.5 3B through Ollama, runs on the CPU and sorts every new task into a category, like coursework, job search or errands.",
        "That only works because it doesn't need to happen immediately. Saving a task returns straight away, and a background job picks up new tasks every minute, including ones added through ChatGPT or Claude, and labels them a few seconds later. A label I set myself always wins, anything ambiguous stays uncategorized instead of getting a guess, and a late result can never overwrite an edit I made in the meantime.",
        "Running it locally means my tasks never leave the house for this, and it costs nothing per request. The conversational, heavier thinking happens in ChatGPT or Claude over MCP, and the small, constant background work happens at home."
      ]
    },
    {
      id: "architecture",
      title: "Architecture",
      type: "architecture",
      body: [
        "Everything runs on a mini PC at home. These are personal tasks and I wanted to own my own data, so the database, the services and even the model that sorts new tasks into categories, a small LLM running locally, all live on that one machine.",
        "I still wanted the convenience of the assistants I already use, and the good thing about MCP is that Daybook can show up anywhere that supports it, like ChatGPT and Claude. That takes a lot of the friction out of task management, because I can say \"add the reimbursement form, 20 minutes, due Friday\" or \"I woke up late, reorganize today\" wherever I already am, and it lands in the same place the calendar and the Kindle read from. Later on, the plan is to build Daybook its own assistant.",
        "Every change is recorded in History along with who made it, whether that's me, an assistant over MCP or Google Calendar, and what it looked like before, so earlier versions are never lost and the source of every change is always visible."
      ],
      inlineMedia: [
        {
          afterParagraph: 2,
          media: {
            kind: "video",
            src: "/videos/daybook/chatgpt-daybook.mp4",
            poster: "/videos/daybook/chatgpt-daybook-poster.jpg",
            alt: "Asking ChatGPT for Tuesday's plan, adding groceries and a lock-in, then moving the lock-in to the evening, with Daybook updating each time",
            width: 900,
            height: 900
          },
          caption: "Planning a Tuesday in ChatGPT, with Daybook updating through MCP."
        }
      ]
    },
    {
      id: "references",
      title: "References",
      type: "text",
      body: [
        "Albulescu et al. (2022). \"Give me a break!\" A systematic review and meta-analysis on the efficacy of micro-breaks for increasing well-being and performance.",
        "Altgassen, Kretschmer and Kliegel (2014). Task dissociation in prospective memory performance in individuals with ADHD.",
        "Chiu and Gilbert (2024). Influence of the physical effort of reminder-setting on strategic offloading of delayed intentions.",
        "Epstein, Ping, Fogarty and Munson (2015). A lived informatics model of personal informatics.",
        "Harkin et al. (2016). Does monitoring goal progress promote goal attainment? A meta-analysis of the experimental evidence.",
        "Kenter et al. (2023). A randomized trial of a seven-module self-guided digital intervention for adults with ADHD.",
        "Leroy and Glomb (2018). Tasks interrupted: How anticipating time pressure on resumption of an interrupted task causes attention residue and low performance on interrupting tasks and how a \"ready-to-resume\" plan mitigates the effects.",
        "Solanto et al. (2010). A randomized trial of group meta-cognitive therapy for adults with ADHD.",
        "Stothart, Mitchum and Yehnert (2015). The attentional cost of receiving a cell phone notification."
      ]
    }
  ]
};
