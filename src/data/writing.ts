export type WritingEntry = {
  slug: string;
  title: string;
  description: string;
  publishedDate: string;
  dateLabel: string;
  body: string;
};

export const writingIntro = "Notes on building for XR, HCI, and whatever I am currently figuring out.";

export const writingEntries: readonly WritingEntry[] = [
  {
    slug: "android-dev-summit-2026",
    title: "Two Days at Android Dev Summit 2026",
    description:
      "On designing for glasses and foldables, and building Agent-to-3DUI at the Android Dev Summit hackathon.",
    publishedDate: "2026-11",
    dateLabel: "November 2026",
    body: `Back in June, I spent two days at a hackathon in Long Beach building for a pair of glasses that had yet to be released. It was my introduction to Android XR. Since then, I have kept coming back to the possibilities of glasses as an interface for work I currently split across laptops, phones, and monitors.

What I built at that hackathon got me into Google’s Trusted Developer Program for Android XR, which is how I ended up at Android Dev Summit on October 28 and 29 at Google’s Bay View campus in Mountain View. I spent the first day learning about the platform and the second day building on it during the hackathon.

## Day one on the Android XR track

I went to five of the six Android XR sessions on the first day. The morning started with world-anchored experiences for wired XR glasses. I saw how the Geospatial API and Visual Positioning System can pin an interface to a real place by working out where you are from what the camera sees. The next session showed how to bring 3D engines into Jetpack Compose for XR, using the NBA’s live basketball experience as one example.

In the afternoon I went to a session on audio-first experiences for glasses with Gemini Nano 4. The last session I attended was on anchoring spatial content in Unity and making it persist between sessions. That was especially relevant to [Reframed](/work/reframed-passthrough-ar), my thesis project, where I’m also working with spatial anchors.

Between sessions I tried Owlchemy Labs’ *Hyper Visor* on XREAL Aura. You fire beams from your hands at targets that appear around the room. I was interested in how much of the interaction came from the form factor. Where you look, where your hands are, and how you turn to face a target are all part of playing it. The room gives the interaction a layout of its own.

### What happens when the screen changes shape?

At the Googlebook booth, I spoke with the team about designing for larger screens. With the foldables engineers, I was more interested in what happens halfway through a task. You might start something on the outer screen, open the phone for more room, and then fold it again and keep going. We talked about how Android apps adapt their layouts to those changes and what developers need to preserve so the user can pick up where they left off.

Apple’s iPhone Duo was a useful comparison. Apple uses the same aspect ratio for its inner and outer displays, which keeps the proportions consistent as you open it. What interests me about Android is the range of devices and postures it lets people choose from, including phones that change shape in your hand and laptops with a keyboard and pointer. That gives people more ways to work, and it gives developers more decisions to make about how the same task should carry across them. [Apple’s iPhone Duo announcement](https://www.apple.com/newsroom/2026/09/apple-unveils-iphone-duo/)

Google also showed how coding agents can help with that work. Its updated Compose adaptive skill can help adapt layouts for foldable postures and desktop input such as keyboard and pointer. Android Studio lets developers bring in a coding agent of their choice, and the Android CLI lets that agent render a Compose preview and connect to physical devices remotely for testing. I was interested in the combination. You can change a layout, see what you changed, and then try the interaction on actual hardware. [Google’s summit announcements](https://developer.android.com/blog/posts/build-it-your-way-a-next-era-of-android-development)

### Accessibility in XR

Jazmin Cano, who leads UX research at Owlchemy Labs, spoke about designing spatial experiences for a range of motor, visual, auditory, and cognitive needs. Captions are a familiar example of the curb-cut effect. They make speech accessible to deaf and hard-of-hearing viewers, and they are also useful when you need to watch something with the sound off.

Accessibility in XR still feels like a bit of a wild west. How far away should text be? How long should someone have to hold a gesture? What else could they use if that gesture is uncomfortable? There are possibilities we have started to explore and plenty we have barely touched. That is part of what makes the design work interesting to me.

## Day two building an agentic app on glasses

On the second day I joined the hackathon, which asked us to build an app around an AI agent. The schedule gave us two hours to build and about a minute to demo to a panel of Google judges.

When we started coming up with ideas for Android XR, my first thought was A2UI, short for Agent-to-User Interface. It lets an agent describe an interface the app can render from its own components. I wanted to see what that could look like in a spatial environment, where the app could put different tools around you in the room.

I teamed up with Tejas Shroff and Horacio Torrendell to build Agent-to-3DUI on XREAL Aura. Open your palm and a glass orb appears. Say what you need, then close your fist to send the request. The app can put a teleprompter and a focus timer next to each other or use spreadsheet data to put a 3D bar chart on the floor.

I focused on the interaction design and making the flow easy to use, from summoning the orb to sending a request and exploring the chart. We were the only team to demo on Android XR hardware, and we won the Innovation Award. The [Agent-to-3DUI case study](/work/agent-to-3dui) has the demo and goes into how we built it.

## Picking up where you left off

The foldables conversation gave me a more specific way to think about the question I brought from Long Beach. If I start reading something on my phone and open it on a larger display, I expect to be in the same place and keep going. I’m interested in what the equivalent could be for glasses. I might want to glance at the next step in a task while wearing them, then open the full document on my laptop when I need to edit it. The two interfaces could look quite different while keeping my place in the work.

I also got to meet developers and designers whose work I hadn’t come across before and catch up with people I’d met at AWE. Thanks to Randi Gumacal for the invitation, to Tejas and Horacio for building with me, and to the Google and XREAL teams for bringing us together.`
  }
];

export function getWritingEntry(slug: string) {
  return writingEntries.find((entry) => entry.slug === slug);
}

export function getWritingHref(slug: string) {
  return `/writing/${slug}`;
}
