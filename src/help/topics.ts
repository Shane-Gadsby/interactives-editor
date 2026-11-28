import { nodeHeading, plainParam, pw } from '../lib/plain-words';
import { nodeKindParked, parked } from '../lib/parked';
import { ANIMATABLE_PROPS, CATALOG, DRAW_API, DRAW_TEMPLATES, PACKAGE_EXTENSION, SHADER_PRESETS, type NodeDef } from 'interactives-player';
import { TUTORIALS } from './tutorials';
import { BUILD_TOPICS } from './build';
import { CONCEPT_TOPICS } from './concepts';

export interface HelpTopic {
  id: string;
  title: string;
  group: string;
  /** One line, shown in search results and as the tooltip for "?" links. */
  summary: string;
  /** Extra words people might search for. */
  keywords?: string;
  /** The editor icon (a name in components/icons) drawn beside the title, for a topic about one button. */
  icon?: string;
  body: string | (() => string);
}

/**
 * What the branded starters topic lists, supplied by the editor (`./branded-help.ts`) so this file stays free of the starters
 * themselves: the MCP server bundles these topics without the DOM.
 */
export interface BrandedHelpSource {
  colourways: { name: string; description: string }[];
  sets: { name: string; starters: { name: string; description: string }[] }[];
}
let brandedHelp: (() => BrandedHelpSource) | null = null;
export const provideBrandedHelp = (fn: () => BrandedHelpSource): void => {
  brandedHelp = fn;
};

export const GROUPS = ['Getting started', 'Build it', 'Concepts', 'Design', 'Web elements', 'Motion', 'Interactivity', 'Data', 'Import and export', 'Working together', 'Reference'];

// The scripting table's row for Frameling animation layers, left out while they are parked
const FRAMELING_API_ROW = `| \`ix.playClip(layer, clip?, {from, loop, speed})\` / \`ix.stopAnimation(layer, reset?)\` / \`ix.goToFrame(layer, frame, play?)\` / \`ix.animation(layer)\` | Play, stop or move a [Frameling animation](frameling-animations) layer, and read what it is doing |
`;

export const TOPICS: HelpTopic[] = [
  // ---------------------------------------------------------------- getting started
  {
    id: 'welcome',
    title: 'Welcome to Ixia',
    group: 'Getting started',
    summary: 'What Ixia is, how a project fits together, and where to start.',
    keywords: 'intro overview start getting started tutorial beginner first learn new user onboarding glossary words interactives old name renamed ixia',
    body: `Ixia builds 2D interactive pieces for the web: animated diagrams, explainers, quizzes, small games and UI prototypes. You draw on pages, animate with timelines, wire up behaviour with an interaction graph, and publish a single HTML file or a package that the player runs anywhere. Everything runs in your browser and saves as you work.

Ixia used to be called Interactives. Only the name changed: your projects, links and embeds are as they were, the address still says \`/interactives\`, scripts still use \`ix\` and packages are still \`.ixp\` files.

![The editor: tools down the left edge, then Layers, Assets, Libraries and Comments, the pages in the middle, the Properties panel on the right, and the Timeline, Interactions, Scripts, Variables, Data and other tabs along the bottom. Share and Export are at the top right.](help/editor-overview.png)

## Your first five minutes

On a new account the projects page opens with **What do you want to make?**: *Test what learners know*, *Explain something step by step*, *Practise a skill*, *Tell a story or show a picture with clickable spots*, or *Start from nothing*. A goal suggests one starter, with two others to pick instead. Press **Try it first** to play it (nothing is saved), then **Start with ...** to make your own project from it. **See all the starters** goes to the Templates tab, and **I'll look around by myself** puts the question away.

Your first project opens in the **Essentials** workspace: only Timeline, Interactions, Variables and (for a starter) the Checklist along the bottom, and the Shapes, Media and Web tools on the left. **More panels** at the right of the bottom tabs and **More tools** under the tool groups bring back what is put away (the **Icons** tab is one of them); anything your project already uses (scripts, data sources, a public interface, attributions, libraries, review comments, charts, bones) shows its tab anyway. **Show all panels and tools** leaves Essentials, and **Preferences > Workspace** switches between it and the others at any time.

Under the top bar, the **Getting started** strip lists five jobs that tick themselves as you do them: **Add a shape**, **Move it**, **Make it do something when clicked**, **Preview it** and **Share it**. Each one opens its two-minute tutorial. Put the strip away with the **x**, or turn it off under **Preferences > Getting started strip**; it also goes for good once all five are ticked. The ticks are kept in your preferences, so they follow you between browsers.

## Getting started as a beta tester

Thank you for trying Ixia 0.5. It is a beta: the main parts work, a few edges are rough, and what you find now decides what gets fixed next. You don't need to read anything first. Follow the list below, and open the help page it links to when you want the detail.

### What to try first

About half an hour, in this order. Each step says what should happen, so you can tell when it doesn't.

1. **Play something finished.** On the projects page open the **Templates** tab, then **Examples**. Press **Play** on *Lamp*, *Bones and IK*, *Matching question* and *Hotspot question*. They should run with nothing to set up. Press **Make my copy** on one and change something in it. See [Templates, examples and remix](templates).
2. **Build something small.** Do [Tutorial 1](tutorial-first-animation) and [Tutorial 2](tutorial-first-interaction). A box should slide across the page, then a button should make it slide.
3. **Add a question.** Open **Web** in the tool bar, press **Add question** and choose **Matching (drag and drop)**. Press **Preview**, drop two terms in the wrong places and press **Check answer**, then fix them and check again. See [Questions and quizzes](question-kit).
4. **Start from a template.** Press **New project**: the **Start a new project** window opens. Choose **Built-in template**, then **Quiz**, then **Create project**. Work down the **Checklist** tab along the bottom, ticking things off as you change them. (The **Templates** tab has the same starters.) Also try the other choices in that window: **Copy a project or template** and **Copy an example** each have a search box, and the arrow keys move through the list.
5. **Share it.** Choose **Share → Share…**, pick **Anyone with a link**, press **Create the link** and open the link in a private window: it should play. Then choose **Share → Share for review…**, press **Create review link** and open it (in a tab of its own it asks you to sign in with StudyDesk first). Click on the page and write a note. Back in the editor the **Comments** tab shows it. See [Exporting](export#sharing) and [Review comments](comments).
6. **Bring in a file of your own.** Use **Import** on the projects page with a Rive, Photoshop, Illustrator, SVG or Lottie file you already have. The import report lists anything that didn't come across exactly. See [Importing](import).

### What is new to look at

Everything here is new or much changed in 0.5, and each has a page in this help:

- [Themes and colour tokens](themes): name a colour once and give it a value for Light, Dark and High contrast.
- Layers that hang outside a clipping page now show as a faint, diagonally striped copy beside it on the canvas, and a hidden layer in an auto-layout frame takes no space. See [Layers](layers-panel) and [Auto layout](auto-layout).
- [Questions and quizzes](question-kit): matching and hotspot questions. [Bones and skinning](bones): **Build an example to try**.
- [Auto layout](auto-layout#percent-padding-margin-and-gap): percent padding, margin and gap.
- [Review comments](comments), [inviting people by name](live-editing#inviting-people) and the **Share** menu next to **Export**.
- [Insights](insights) and [Results and progress](results), through the **Link for StudyDesk**.
- [Importing](import): Rive **.riv** files and the Rive editor's **.rev** files.
- Folding tool groups in the tool bar, and the gear beside the timeline for its settings. See [The editor at a glance](interface) and [Timelines and keyframes](timelines#timeline-settings).

### Reporting a problem

A small **(i)** icon shows which version you are running. It sits beside **Help** at the top of the help page and of the projects page, next to the open-in-new-tab icon in the help drawer, at the bottom right of the <kbd>F1</kbd> quick search, and in the title bar of **Preferences**. **Hover** it to read the version, for example \`Version 0.5.0 · build 1a2b3c4.5d6e7f8\`: the release, then the editor build and the player build. **Click** it to copy that line, then paste it into your report. **Put it in every report**, because it tells us exactly which code you had.

![The version icon beside Help at the top right of the help page.](help/version-icon.png)

A report that can be acted on has:
- the **version** (click the **(i)** icon to copy it);
- what you were trying to do, what you expected and what happened instead (a screenshot helps, and a short screen recording is better still);
- the **project name**, and the steps from a fresh project if you can find them. If the project is the problem and you can share it, send a **.ixp** package: **Export**, then **Project package**;
- your **browser**, and anything red in its console (<kbd>F12</kbd>, then **Console**) if you know how to look.

Send it straight to whoever invited you to the beta, by email or Teams. The editor also records its own faults on its own, without any names or content (see [What the editor records](what-is-recorded)), so a short note from you about what you were doing is what tells us the rest. Quick answers to common questions are in [Troubleshooting and common questions](troubleshooting).

### Known limits in 0.5

- **Browser.** Use a current Chrome or Edge. Other current browsers are meant to work too.
- **Results are the Toolbox's own.** A learner's score and completion are kept per learner and course in the Toolbox. A mark reaches the StudyDesk gradebook only when you share the project **In the StudyDesk gradebook, with a mark** (see [Sharing](export#where-will-people-use-it)). Results and Insights only come from the **Link for StudyDesk**, and only for learners signed in to StudyDesk. See [Results and progress](results) and [Insights](insights).
- **Share links are snapshots.** After you change a project, press **Publish** in the top bar (or **Update to the latest version** in the Share link dialog), or learners keep seeing the old one.
- **Undo is yours alone.** In a live session it only undoes your own changes. Use the revision history to go further back. See [Live editing and saving](live-editing).
- **Comments have no email.** You are told in the editor (and by the bell on the projects page), not by mail. Anyone with a review link who signs in can read the whole project.
- **Libraries** carry pages, styles, variables, fonts, data and assets, not project scripts, and only the latest version is kept. See [Libraries](libraries).
- **Themes are colours only.** Fonts, sizes and spacing don't follow a theme yet, and colours inside script and shader layers don't either.
- **Bones** have no weight painting brush yet: set weights per point in the Properties panel.
- **Imports are close, not exact.** Lottie expressions, masks and mattes, and some Rive and Photoshop effects, can't be carried over, and \`.dwg\` files have to be saved as \`.dxf\` first. The import report is the whole list.
- **The accessibility checker reports what it found**, never that a project is compliant. See [Accessibility checker](accessibility-checker).

## New here? Start with the tutorials

Five short, hands-on tutorials, in order. Each has numbered steps you can follow exactly, and each ends with a link to the next.

1. [Your first animation](tutorial-first-animation): draw a box and make it slide with two keyframes.
2. [Your first interaction](tutorial-first-interaction): a button that plays the animation when it is clicked.
3. [A state machine with variables](tutorial-state-machine): a lamp that switches on and off, with a tap counter.
4. [Importing a design file](tutorial-import-design): bring in a Photoshop, Illustrator, PDF, AutoCAD, Rive or Lottie file.
5. [Publishing and sharing](tutorial-publish): export a single HTML file or make a share link.

Then [Build it](build-it) has a tutorial for each kind of activity people make (a quiz question, flip cards, a branching story, a journal...), each with its finished project to open. When something behaves in a way you didn't expect, [Concepts](concepts) explains the ideas behind it.

Prefer to start from something finished? The **Templates** tab on the projects page has built-in starters and example projects you can play and copy: see [Templates, examples and remix](templates). If you like to look around first, read [The editor at a glance](interface). If something isn't working as you expect, try [Troubleshooting and common questions](troubleshooting).

## How a project fits together

- **Pages** are the screens. Each has its own layers, timelines and interactions. See [Pages](artboards).
- **Layers** are shapes, text, images, groups, frames, script layers and real web elements (buttons, inputs, links, embeds, video). See [Layers, hidden and locked layers](layers-panel).
- **Timelines** animate layer properties through keyframes. See [Timelines and keyframes](timelines).
- **Interactions** are a node graph: an event (a click, a key, a timer, a variable change) runs actions (play a timeline, set a variable, go to another page). See [Interactions](interactions).
- **Variables** and **data sources** hold values that text, bindings and lists read. See [Variables](variables) and [Data sources](data-sources).
- **Scripts** are JavaScript for anything the nodes can't do. See [Scripts](scripts).
- **Assets** are the files in the project: images, video, audio, fonts and data. See [The Assets panel](assets).

## Words you'll see

| Word | Means |
|---|---|
| Page | One screen of the interactive, with its own size, background, layers, timelines and interactions. The settings, the file and the help for advanced features call it an *artboard*. Both words mean the same thing |
| Layer | One thing on a page: a shape, some text, a button, a group... |
| Properties panel | The panel on the right that edits whatever is selected |
| Timeline | A set of tracks that animate layer properties over time |
| Keyframe (key) | A moment on a track with a value. The player works out the in-between |
| Record | The red button that turns every property change into a keyframe |
| Event, action, logic | The three kinds of node in the Interactions graph: what starts a flow (*When clicked or hovered*), what it does (*Change a value or counter*), and how it chooses (*Check a condition*). Each also has a technical name, such as *On pointer* or *Set variable*, in its tooltip and in Preferences when you turn on **Technical wording** |
| Variable | A named value (number, text, true/false, colour, choice, list) shared by the whole project |
| Binding | A rule that keeps a layer property equal to an expression, such as \`lit ? "#ffd23f" : "#c9ced6"\` |
| Instance | One page placed inside another, like a reusable component |
| Preview | Plays the project exactly as the exported file will |

The editor talks like an author, not a programmer. These **plain words** are the default:

- **Pages** rather than artboards, and nodes with names such as **When clicked or hovered**, **Go to a page**, **Change a value or counter** and **Show or hide a layer**.
- Opacity and scale are shown as **percents**, and a layer's pivot is a 3×3 picker.
- Variables come as Counter, Switch, Score, Text or List.

The technical name of a node is in its tooltip and in search, and **Technical wording** in [Preferences](preferences#interactions) shows the technical names everywhere. See [The interaction nodes](interaction-nodes) for both names.

## Where to get help

- <kbd>F1</kbd> searches these pages from anywhere in the editor.
- <kbd>Shift</kbd>+<kbd>F1</kbd>, or the **Help** button in the top bar, opens the page about what you have selected.
- <kbd>Ctrl</kbd>+<kbd>K</kbd> opens the [command palette](command-palette). It does things for you, and lists matching help pages under its commands.
- <kbd>?</kbd> lists every [keyboard shortcut](shortcuts).
- Many sections in the Properties panel have a **?** beside the title and a short line with a **More about …** link. Both open the page for that section. Hovering a button or field shows a short explanation.
- The small **(i)** icon beside **Help** shows the version you are running when you hover it, and copies it when you click it. Include it when you report a problem.

See [Using this help](help) for the detail.

> Everything saves automatically. The label next to the project name says **Saved**, **Saving…** or **Unsaved**.`,
  },
  ...TUTORIALS,
  ...BUILD_TOPICS,
  ...CONCEPT_TOPICS,
  {
    id: 'activity-designer',
    title: 'Ask Ixia',
    group: 'Getting started',
    summary: 'Describe what you want in plain words and Ixia builds it in your open project while you watch. One click undoes it.',
    keywords: 'ai chat assistant agent ixia ask help ideas build undo limit allowance usage unavailable question how do i antigravity',
    body: `The round button with the Ixia bloom at the bottom right of the canvas opens **Ask Ixia**, a chat in a card above it. Tell it what you want and it builds it in your open project: pages, text, buttons, questions, what happens when something is clicked. Its changes appear on the canvas as it works, the way a colleague's do, and in a live session it shows as **Ixia (AI)**.

**Things to ask:**

- "Add a page called Results with a heading and a button back to the start."
- "Make a multiple choice question about clouds with feedback for each answer."
- "Check my project for problems and fix them."
- "What would make a good activity for teaching the water cycle?" It answers and gives ideas without changing anything.

Short, specific requests work best.

**How it builds:** it uses the editor's own kit (the question builder, accordions and tabs, Describe it, your page's look and theme colours), so what it makes matches what you'd make by hand. Ask for the brand kit and it adds it and puts the kit's header, footer and logo on the pages you name, locked, as **Add with starter items** does. It checks its work before it answers, and most requests take under half a minute.

**Free answers:** "How do I..." questions are answered from this help, with links to the best topics and an **Ask Ixia anyway** button. One behaviour on a selected layer, such as "when clicked go to the next page", is done on the spot with Describe it, and the panel says **Done without using the AI**. Neither uses any of Ixia's allowance.

**While it works:** the panel says what it's doing ("Reading the project", "Building it in your project", "Checking my work"). **Stop** ends it after the step it's on. **New chat** starts afresh; closing the panel keeps the chat.

**Undo:** before its first change Ixia saves a version called **Before Ixia**. **Undo what Ixia did** under its reply puts the project back as it was before that request, and you can always find that version in **Revision history**.

**Good to know:**

- The **Ask Ixia** button only shows while Ixia has usage left. It shares one allowance with a limit every few hours and every week, and when that runs out the button goes away by itself, even mid-chat, and comes back when the allowance refreshes. Your project and **Before Ixia** stay as they are.
- Only someone who can edit a project can ask Ixia to change it, and everything it does is in the project's audit log. It reads the project's pages, layers, text and settings, never learners' answers or results. Your requests, and what it reads, go to Google's Gemini models through Antigravity to be answered.

help:interactions help:question-kit`,
  },
  {
    id: 'projects',
    title: 'Projects page',
    group: 'Getting started',
    summary: 'Start a new project (blank, a copy, a built-in template or an example), open, duplicate, import and delete projects, and organise them with folders, tags, search and sort.',
    keywords: 'home new project start blank chooser copy clone import duplicate delete package ixp god mode power user folder folders tag tags search sort organise organize filter bin trash undelete restore recover deleted',
    body: `The projects page lists the projects you own. Each card shows a picture of the project's start page, its name, when it last changed, how many pages it has, its tags and a folder menu.

![The projects page: Tutorials, Help, Import and New project at the top right, the folder list and the Bin on the left, the search box, sort menu and Thumbnails or Details switch along the top, and a card for each project.](help/projects-page.png)

## Making and opening projects

- **New project** (top right, or the **+** card) opens **Start a new project**, one window with four ways to begin. Pick one on the left (<kbd>Up</kbd> and <kbd>Down</kbd> move between them), then give the project a name and a folder at the bottom and press **Create project**. It opens straight away.
  - **Blank project**: one empty page called **Home**, with the Light, Dark and High contrast themes. Your default font (Open Sans unless you changed it) is added to it. See [Preferences](preferences).
  - **Copy a project or template**: a list of your own projects, your own templates and the ones shared with you. A project is copied whole, with its pictures, and the copy is called **Copy of ...**. A template opens with its checklist, as under [Templates](templates).
  - **Built-in template**: the starters that come with Ixia, shown with their pictures.
  - **Copy an example**: the finished examples, shown with their pictures. You get your own copy to change.
  
  The search box above each list filters it as you type. Press <kbd>Down</kbd> to move from the search box to the list, the arrow keys to move through it, and <kbd>Enter</kbd> to create the project from the one you picked. <kbd>Esc</kbd> closes the window without making anything. The name starts as something sensible and follows what you pick until you type your own. The folder starts as the one you were looking at, and you can change it.
- Click a card's picture to open the project. **Help** and the gear (**Preferences**) are at the top right too.
- **All projects** (the house in the editor's top bar) brings you back here, with the project you left highlighted for a moment.
- The **Tutorials** button (next to **Help**) lists every tutorial as a card, each with its finished example to open or copy, and keeps your progress and badges. See [Tutorials, badges and progress](help#tutorials-badges-and-progress).
- The **Templates** tab (next to **Projects**) starts a project from a template, or from one of the finished examples. See [Templates, examples and remix](templates).
- **Import** (also the **import a file** link on the **+** card) brings in a file. You can choose:
  - A \`${PACKAGE_EXTENSION}\` package (a whole project with its assets) or a project JSON file. It comes back as a project of its own, and importing the same file twice gives you two copies.
  - A design or animation file: Lottie (\`.json\`, \`.lottie\`), Rive (\`.riv\`, \`.rev\`), Photoshop (\`.psd\`), Illustrator (\`.ai\`), PDF, AutoCAD (\`.dxf\`), VectorCraft (\`.vectorcraft\`), PhotoCraft (\`.pcraft\`) or PowerPoint (\`.pptx\`). It becomes a **new project**, and a design file remembers which file it came from so you can update it later. See [Importing](import) and [Tutorial 4](tutorial-import-design).
- Each card has three icon buttons: **Duplicate** (a copy of the project and its assets), **Export** a \`${PACKAGE_EXTENSION}\` package (a download of the whole project) and **Delete**. Delete asks first, then moves the project to the [Bin](projects#the-bin), with an **Undo** straight after. If its share or review link is on, or learners have results or progress in it, the question says so, with the courses, how many learners each has and when they were last active.
- With no projects yet the page shows **Create your first project**, which opens the same **Start a new project** window.

## The bin

A deleted project goes to the **Bin** for 30 days. The **Bin** shows at the bottom of the folder list whenever something is in it.

- While a project is in the Bin, nobody can open it, and its share link, review link and **Link for StudyDesk** stop working.
- Its pictures and files, revision history, review comments and learner records are all kept, so **Restore** puts it back exactly as it was, links included.
- Each one says when it was deleted, by whom, and how many days it has left. After 30 days it goes for good, with everything above.
- **Delete forever** removes it now, for good. Use it when a project has to go (learner data you were asked to remove, say). It asks first.
- A library published from the project stays available to the projects that use it until the project goes for good.
- Only the owner can delete, restore or delete forever. Staff with power-user access see everyone's Bin in the power-user view.

## Search and sort

- The **Search name or tag** box shows only projects whose name or tags contain what you type. **Clear filters** appears if nothing matches.
- **Sort** orders the cards by **Last updated** (newest first, the default) or **Name**. The choice is remembered in this browser.
- While a project is open, the browser tab is named after it (**Pumpkin parts - Ixia**), so two projects open side by side can be told apart.
- **Thumbnails** and **Details** switch between cards with a picture and a one-row-per-project list. In Thumbnails, the slider next to them makes the pictures bigger or smaller. Both choices are remembered in this browser, the same as in the Assets tab. The page lays out at any window width: the header and folder list wrap instead of squeezing.

## Folders

Folders keep a long list tidy. A project is in one folder at most, and folders are one level deep.

- The list on the left shows **All projects**, **No folder** and each folder with its project count. Click one to show only those projects.
- Use the folder menu at the bottom of a card to **move the project to a folder**. Choose **New folder…** to start a new one: a dialog asks for its name. A folder exists as long as at least one project is in it.
- With a folder selected, a project you create or import goes into that folder, and **Start a new project** has it chosen in its **Folder** menu (change it there if you like). With **All projects** or **No folder** selected it starts in *No folder*.
- With a folder selected, the pencil **renames** it and the bin **deletes** it (both ask in a dialog). Deleting a folder never deletes projects: they just go back to *No folder*.

## Tags

Tags are short free-text labels, up to 20 per project and 40 characters each.

- Click **+ tag** on a card, type a tag and press <kbd>Enter</kbd> (<kbd>Esc</kbd> cancels). Tags you've used before are suggested. Click the **×** on a tag to remove it.
- The tag row at the top lists every tag in use with a count. Click one to show only projects with that tag, and click it again to clear it.

Folders and tags belong to the project record on the server, not to the project file, so they don't appear in exports, package files or the revision history.

## Who sees what

You see your own projects and the ones other people have invited you to collaborate on (their cards say *shared with you by* and the owner's name; see [Inviting people](live-editing#inviting-people)). Staff with power-user access can toggle the power-user view (the suite's shared shortcut, shown in a banner as **F9**) to see and open every project; the server checks that access again. In that view you can also file and tag other people's projects.`,
  },
  {
    id: 'interface',
    title: 'The editor at a glance',
    group: 'Getting started',
    summary: 'Top bar, tools, Layers and Assets, canvas, Inspector, bottom tabs, arranging the panels, and Preview.',
    keywords: 'layout panels toolbar inspector layers dock undock float floating window drag tab rearrange move panel reset layout ui top bar save live history undo zoom preview debug tabs tour',
    body: `![The editor with a project open.](help/editor-overview.png)

## Top bar
From left to right:

- **All projects** (the house): back to your [projects page](projects), with the project you left highlighted for a moment.
- The **project name**. Click to rename.
- The save state: **Saved**, **Saving…**, **Unsaved** or **Save failed** (hover it for the reason). A save that failed because of the network or the server tries again by itself, and says **Saved again** when it gets there. A big project is sent squeezed (compressed), so saving it takes far less of a slow upload, and there is nothing to switch on.
- **Live**: the project's live connection, **Live**, **Reconnecting** or **Deleted**. When other people are in the project too, their initials show beside it. See [Live editing and saving](live-editing).
- **Revision history** (the clock): earlier saved versions of the project.
- **Undo** and **Redo**.
- Zoom: **−**, the percentage (click it to fit everything) and **+**.
- **Preferences** (the gear, with the version **(i)** icon in its title bar). See [Preferences](preferences).
- **Help**: opens the page for whatever you have highlighted, and its tooltip says which ("Help: Chart layer"). With nothing highlighted it opens the general help. See [Using this help](help).
- **Preview**, then **Export** (a menu of files to download, see [Exporting](export)) and **Share** (a menu: **Share…**, **Invite to collaborate…**, **Save as template…** and **Share for review…**, see [Sharing](export#sharing)). Once the project has [themes](themes), a theme box shows in the bar too.

## Tool bar (left edge, unless you move it)
**Select** and **Hand** sit at the top. Below them the tools are in groups. Click a group's name to fold it or open it. The editor remembers which groups you keep open, and a folded group still shows the tool you're using.

- **Shapes** (page, frame, rectangle, ellipse, polygon, star) and **Draw** (line, connector, pen, pencil, bend) start open.
- **Media** (text, script layer, shader layer, video, image and the Photography Catalogue), **Data** ([progress bar](progress-bars), [chart](charts)), **Web** (button, input, link, embed, Add question) and **Rig** (bone, show/hide bones) start folded.

Hover a tool to see its name and shortcut. See [Shapes and paths](shapes), [Shape morphing and the Bend tool](shape-morphing), [Web elements](web-elements) and [Script layers](script-layers).

### Putting the tools in your own order
You can put the groups, and the tools inside a group, in the order you like.

1. Drag a group by its name, or a tool by its button.
2. Let go at the gold line.

With the keyboard, focus a group's name or a tool and press <kbd>Alt</kbd> with an arrow key. Up and left move it earlier, down and right move it later. You can also right-click a group or a tool for **Move … up** and **Move … down** (or **earlier** and **later**) and **Reset tool order**.

The order is saved with you, never in the project, so it follows you between browsers. **Reset section and tool order** in [Preferences](preferences#workspace) puts everything back. The Properties panel's sections can be moved the same way: see [Moving sections](properties-panel#moving-sections).

### Below the groups
- **Comment** (<kbd>C</kbd>) pins a review note where you click. See [Review comments](comments).
- **Note** (<kbd>S</kbd>) draws a sticky note for the people editing. Players never see it. An eye button next to it shows or hides notes. See [Notes](notes).
- **Show grid** (<kbd>Shift</kbd>+<kbd>G</kbd>) and **Snap to grid** (<kbd>Ctrl</kbd>+<kbd>'</kbd>) are lit gold while on. Right-click either for the grid size. See [The grid and snapping](grid).
- The **Photography Catalogue** button sits in the **Media** group with image and video. It opens the photo library in a window and puts the photo you choose on the page. It is an action rather than a tool, so it doesn't stay lit after you use it. See [The Photography Catalogue](media-catalogue).

There is no Help button on the tool bar. **Help** is in the top bar, and right-clicking the tool bar has **Help for the tools**.

## What the pointer shows
The pointer tells you what a press will do.

- Over a selected layer it is the **move** cross. Over a page's name it is the move cross too.
- Over a resize handle it is a double arrow along the way that handle drags, turned with the layer if the layer is turned.
- Just outside a corner it is the **rotate** arrows, turned to sit round that corner.
- Over a gradient handle it is an open hand.
- In point-edit mode a point shows the move cross, and the outline shows an arrow with a **+** (double-click adds a point there).
- The **Pen** is a nib, with a ring over the first point (a click there closes the shape). The **Pencil** is a pencil. The **Hand** is an open hand that closes while you pan.
- The **Connector** tool is a crosshair, and the layer it would join lights up with a dot on each side. The **Bone** tool is a crosshair too, with a ring over a tip (a click there continues the chain).
- Edges between panels show the resize arrows. The Timeline's empty lanes and ruler show a sideways arrow (a press scrubs). A port in the interaction graph shows a crosshair.
- While you hold <kbd>Alt</kbd> (<kbd>Option</kbd> on a Mac) over something you can drag, the pointer shows a copy cursor. See [Alt-drag](shortcuts#mouse).

When pressing will ask you something first, a note beside the pointer says so before you press: over a rectangle, ellipse, polygon or star the **Bend** tool says it will ask to turn it into a path, and dragging layers over another page says letting go will offer to move them there.

## Left panel
Four tabs:

- **Layers**: every page in the project, with its layer tree. Click to select, drag to reorder or nest, hover for the lock and the eye. See [Layers, hidden and locked layers](layers-panel).
- **Assets**: images, video, audio, fonts and data files in the project. See [The Assets panel](assets).
- **Libraries**: components and styles shared between projects. See [Libraries](libraries).
- **Comments**: the review notes pinned on the project, with filters. See [Review comments](comments).

Drag the left and right panels' inner edges (beside the canvas) to make them wider or narrower. Double-click an edge to put it back. With an edge focused, the arrow keys move it (<kbd>Shift</kbd> for bigger steps). The left panel starts 300 px wide so its tabs and the help button aren't clipped. Any width you drag a panel to is remembered in this browser.

## Canvas
All pages side by side. See [Moving around the canvas](canvas). Right-click for menus: see [Layers, hidden and locked layers](layers-panel#right-click-menus).

## Properties panel (right)
The settings for whatever is selected. See [The Properties panel](properties-panel) for everything in it.

- The search box at the top finds a property by name or by what it does.
- A layer's settings start with **Layer** (name, position, size, rotation, opacity, scale, pivot, visibility, blend). Then comes a section named after its kind (**Path**, **Text**, **Image**...) with what only that kind has.
- Click a section's title to fold it away or open it again. The arrow beside the title points down when it's open and right when it's folded.
- Drag a section by its title, or press <kbd>Alt</kbd>+<kbd>Up</kbd> or <kbd>Alt</kbd>+<kbd>Down</kbd> on it, to put the sections in your own order. See [Moving sections](properties-panel#moving-sections).
- With several layers selected, the bar of align buttons at the top lines them up.
- With nothing selected, or only a page, it shows the page and its **Responsive**, **Steps**, **Blends**, **Joysticks** and **Bones** sections, then the **Project** settings and the **Fonts**.
- A **?** beside a section's title opens that section's page in this help. The diamonds beside fields key them on the timeline.

The chain between **W** and **H** (and between **Scale W** and **Scale H**, and on a page's size) links the two. Linked, changing one changes the other and keeps their ratio, and the canvas's resize handles keep it too (hold <kbd>Shift</kbd> to resize freely). Each layer remembers its own.

The panel starts 320 px wide.

## Bottom panel
**Timeline**, **Interactions**, **Scripts**, **Variables**, **Data**, **Accessibility**, **Insights**, **Public interface**, **Themes** and **Usage**. A project made from a template also has a **Checklist** tab, and one made from a starter a **Fill in** tab (the content as a plain form, see [Fill in this starter](fill-in-starter)). Click a tab to open it, click the open one again to fold the bottom panel down to its tabs, and drag the top edge to resize. Each has its own page: [Timelines](timelines), [Interactions](interactions), [Scripts](scripts), [Variables](variables), [Data sources](data-sources), [Accessibility checker](accessibility-checker), [Insights](insights), [Public interface](public-interface), [Themes](themes), [Usage](usage) and [Templates](templates#use-a-template).

## Arranging the panels
Every panel can go anywhere: the left, right, bottom or top area, or a window of its own floating over the canvas. Drag a panel by its tab.
- Onto another area's tabs: it docks there, in the gap you drop it in (a line shows where). Drag along its own tabs to change their order.
- Onto the canvas: it opens in its own window there (an outline shows where). While you drag, **Dock left**, **Dock right**, **Dock at the bottom** and **Dock at the top** strips appear on the canvas's edges, so an area can be docked into even when nothing is in it yet.
- Onto a floating window's tabs: it joins that window.

The **bottom** area's height follows the window until you set one: on a taller window it opens taller (up to about 440 pixels), so the Timeline and its Keyframe panel have room. Drag its top edge (or focus the edge and use the arrow keys) to set your own height, which is then kept, and double-click the edge to go back to following the window. It never takes more than the window less 200 pixels, so the canvas keeps some room on a short one.

A floating window moves by its title bar and resizes from its bottom-right corner. Its **×** closes it and sends its panels back to where they started. An area nothing is docked in takes no room.

The **Essentials** workspace (Preferences > Workspace) goes a step further: it puts panels and tool groups away until they are wanted, with **More panels** at the right of the bottom tabs and **More tools** in the tool bar to bring them back, and **Show all panels and tools** to leave it. A panel your project already uses keeps its tab. See [Your first five minutes](welcome#your-first-five-minutes).

The **top** area sits under the header and above the canvas and its rulers, across the page, and takes no height until a panel is docked in it (so nothing looks different until you use it).

Drag its bottom edge (or focus the edge and use the arrow keys) to resize it, double-click the edge to reset its height, click the open tab or the arrow at the end of its tabs to fold it down to its tabs, and click a tab to open it again. Its height and whether it is folded are kept with the layout, so saved workspaces carry them too. Old layouts and workspaces open the same as before, with an empty top area. The canvas gets whatever room is left, and the rulers stay on the canvas.

Right-click a tab (or press <kbd>Shift</kbd>+<kbd>F10</kbd> on it) for **Dock on the left / right / at the bottom / at the top**, **Float in its own window**, **Help for this panel** and **Reset panel layout** (everything back where it started).

The tool bar docks the same way. Drag its **Tools** title out onto the page to float it (a floating tool bar moves by the same title). Drag it over an edge of the canvas to dock it there: the same **Dock left**, **Dock right**, **Dock at the bottom** and **Dock at the top** strips show, labelled for the tools, and the one you are over lights up.

Along the bottom or the top the tool bar becomes a strip across the page with its groups side by side (at the top it sits under the header, over the top panels). It is a bar, not a tab, so it can't join a panel's tabs (the drag says so over them). <kbd>Esc</kbd> while dragging leaves it floating where it is.

Right-click the tool bar for **Dock on the left**, **Dock on the right**, **Dock at the bottom**, **Dock at the top** or **Floating**. Saved workspaces remember where the tool bar was.

The layout is remembered in this browser. Whatever opens a panel for you (choosing a timeline, **Edit** on an interaction) shows it wherever it is, and the timeline's keyframing follows whether the Timeline panel is on screen.

## Preview
**Preview** runs the project exactly as the exported file will, from the start page or the one you're on (the dropdown at the top). **Restart** starts again, and <kbd>Esc</kbd> closes it. **Less motion** plays it as a viewer whose device asks for less motion sees it (calm timelines at their end, and with Respect reduced motion on, autoplay at its end${parked.frameling ? '' : ', Frameling animations on their still frame'} and instant page changes), without changing your own computer; it's off each time Preview opens. Preview sits above everything else in the editor, the help drawer included, and keeps the keyboard focus until it closes; help asked for from inside it opens in a new window (see [Using this help](help)). The **Debug** panel (on by default) shows:

- **Now showing**: the page on screen and how many instances it contains.
- **Timelines**: the ones running, with a progress bar (green dot = playing).
- **Variables (live)**: every value as it changes, starting with any saved user data or remembered progress the preview put back. Type a new value and press <kbd>Enter</kbd> (or tick, or choose) to set it while it runs; filter by name when there are many.
- **Events** (underneath): each interaction event as it fires, which layer it came from, and what it set off, including events inside instances. Messages sent to the host page are listed too, and so are errors from script layers. With **Auto-scroll** ticked (the default) the list keeps the newest event in view; untick it to read back through earlier ones while the preview keeps running.

![The Preview with the Debug panel: live variables on the left and the Events list underneath.](help/preview-debug.png)

When the project reads [values on the link](course-context#values-on-the-link) (\`link.program\`, \`ix.link.program\`), the top bar has a field for each: pick or type a value and Preview starts again as if the link carried it. The project's own sample doesn't change.

When the project has [responsive pages](responsive), a **Page width** slider appears under the top bar. Drag it to resize the page the project runs in; the breakpoints are marked on the track and the player switches page as you cross them.

**View at embed size** shows it the way StudyDesk shows the embed code: no wider than 800 px, and exactly as tall as the project asks the page for, changing as it runs. A page with **Fit height to content** grows and shrinks here as it would in the course, and anything the embed would cut off or leave empty shows. Scroll the preview when it's taller than the window.

## See what ran
Press **Beside editor** in the Preview's header and Preview moves up to the right, leaving the canvas and the Interactions graph underneath showing. Then you can see what your clicks set off:

- Every node that runs lights up green, with the word *ran*.
- An event whose **Only if** said no goes grey (*held back*).
- The wires the flow followed pulse.
- A ring flashes round the layer your click landed on. It is green when the click started something and red when it started nothing.

When a click starts nothing, the Events list says why under **Why did nothing happen?**. Either nothing listens for a click on that layer, the click landed on empty space, or an **Only if** said no. Click an event's name in the list to select its node in the graph.

The lights are only in the editor. Exports and shared links never carry them, and with reduced motion on they hold still instead of pulsing. See [Interactions](interactions) for the graph.

## Big projects

The editor stays quick on large projects: a change only lays out again the pages it touched, even with auto layout on every page, and picking or dragging a node in a big Interactions graph only redraws that node. What slows a big project down most is how much is on screen at once, so fold away panels and pages you are not using, and zoom in on the page you are working on.

## Opening the editor

The editor draws its frames straight away and fills them in as your project arrives. Help, the starter templates, the code boxes, the Interactions graph and the Preview player are fetched the first time you use them, and the editor fetches the likely ones quietly a moment after opening, so they are usually there before you ask. On a slow connection the first use of one of them can show a short **Loading** line where it will appear.`,
  },
  {
    id: 'canvas',
    title: 'Moving around the canvas',
    group: 'Getting started',
    summary: 'Zoom, pan, fit, the wheel preference, rulers and guides.',
    keywords: 'zoom pan scroll wheel trackpad pinch fit hand space middle mouse ctrl rulers guides endless line across canvas universal attached page alt lock clear round nearest 5 10 multiple',
    body: `You move around the canvas with the mouse wheel, the Hand tool or the keyboard.

## Zoom and pan

| Do this | To |
|---|---|
| Scroll the mouse wheel | Zoom in and out around the pointer (default) |
| <kbd>Ctrl</kbd>/<kbd>Cmd</kbd> + wheel, or pinch on a trackpad | Zoom (always) |
| <kbd>Shift</kbd> + wheel | Pan sideways |
| Hold <kbd>Space</kbd> and drag, or drag with the middle button | Pan |
| <kbd>H</kbd> | Hand tool (drag to pan) |
| <kbd>Shift</kbd>+<kbd>1</kbd> or <kbd>Ctrl</kbd>+<kbd>0</kbd> | Fit everything |
| <kbd>Shift</kbd>+<kbd>2</kbd> | Zoom to the selection |
| <kbd>Ctrl</kbd>+<kbd>1</kbd> | 100% |

## Choosing things on the canvas
- Click a layer to select it. <kbd>Shift</kbd>+click or <kbd>Ctrl</kbd>/<kbd>Cmd</kbd>+click adds a layer to the selection, or takes it out if it is already in. <kbd>Ctrl</kbd>/<kbd>Cmd</kbd>+click picks the deepest layer inside groups, so you can gather layers from different groups.
- Double-click a group to select inside it.
- <kbd>Ctrl</kbd>/<kbd>Cmd</kbd>+click or <kbd>Shift</kbd>+click page names to choose several pages, then move, align, distribute, tidy, duplicate or delete them together. See [Pages](artboards).
- Hold <kbd>Alt</kbd> (<kbd>Option</kbd> on a Mac) while you drag to drag a copy. See [Alt-drag](shortcuts#mouse).

## Rulers and guides
Turn the rulers on with <kbd>Shift</kbd>+<kbd>R</kbd> (or **Show rulers** in Preferences). Drag out of the top ruler for a horizontal guide and out of the left ruler for a vertical one. The number beside the pointer is the guide's position on the open page, in page pixels. Layers snap to guides when **Guides** is ticked in the Snap menu. Drag a guide to move it, drag it onto its ruler and let go to remove it (a note by the pointer says so), and right-click it for more.

- **Two kinds.** A **universal** guide is fixed on the canvas itself, so it stays exactly where it is when you move pages. It is one endless dashed line across the whole canvas, drawn through every page it crosses and the gaps between them. This is what a new guide is, unless you change that in Preferences. An **attached** guide belongs to one page (it is measured from that page's top left corner and moves when you move that page). It is a short dashed line: it runs across its own page and only a little past the edges, so it never looks like it crosses the pages beside it. Both are the same pink.
- **Telling them apart.** An endless line is universal and a short one is attached. A guide's tooltip and the first line of its right-click menu say which it is.
- **Which kind a new guide is.** **Attach new guides to the page they're dropped on** in Preferences (Canvas and guides) is off by default, so a new guide is universal. Turn it on and a new guide attaches to the page under the pointer (that page becomes the open one). Hold <kbd>Alt</kbd> (<kbd>Option</kbd> on a Mac) while you drag to get the other kind for that one guide; a note by the pointer says which kind you are making and what Alt would do.
- **Rounding while you drag.** Hold <kbd>Ctrl</kbd> (<kbd>Cmd</kbd> on a Mac) while dragging a guide, new or existing, and it goes to the nearest multiple of **5** px. Hold <kbd>Ctrl</kbd>+<kbd>Shift</kbd> and it goes to the nearest multiple of **10**. The number beside the pointer is the rounded one and ends in *nearest 5* or *nearest 10*, and it is measured where the ruler measures: from the open page for a universal guide, from its own page for an attached one. Let go and it stays on that number. These holds are in **Keyboard shortcuts** under **Guides**, where you can give each one other keys (see [Keyboard shortcuts](shortcuts#keys-you-hold-while-dragging)). Ctrl does not turn snapping off here: guides are not layers, so they never snap to anything but these multiples.
- **Changing your mind.** Right-click a guide: **Make it universal** (for an attached one) fixes it on the canvas where it is, and **Attach to** the page (for a universal one) ties it to the page it crosses (the open page if it crosses that, otherwise the first page it crosses). The line does not move.
- **Grabbing.** A universal guide can be grabbed anywhere along its length, over any page and the space between. An attached guide can only be grabbed over its own page (and a little past it), where its line is; the attached guides of other pages are drawn a little dimmer and can be grabbed once you open their page.
- **Removing.** Drag a guide onto its ruler and let go to remove either kind. An attached guide is also removed by letting go off its page, and a universal one by letting go off the edge of the canvas. Nothing goes until you let go.
- **Snapping.** A layer snaps to the universal guides that cross its page and to its own page's attached guides. An attached guide does not pull layers on other pages, because it is not drawn there.
- **Old projects.** Guides already attached to a page stay attached. Very old projects had guides for every page; opening one moves them onto its start page (any with a negative position are dropped, since they never showed anywhere).
- **Lock and clear.** The small button in the corner of the rulers opens the **guides menu**, which is also at the bottom of a guide's right-click menu. **Lock guides** stops guides being moved, removed or added by accident (they still snap). **Clear this page's guides**, **Clear universal guides** and **Clear all guides** are in the same menu, and **Lock the guides**, **Clear universal guides** and **Clear all guides** are in the command palette (<kbd>Ctrl</kbd>+<kbd>K</kbd>). Undo brings cleared guides back.
- Guides are for you while you edit: they never show in Preview, downloads, share links or embeds.

## Big projects and artboard pictures
Pages you aren't working on are shown as a *still*: a picture of themselves. That keeps panning and zooming smooth in projects with many pages. Click a page (or a layer in it) and it comes alive for editing. The still updates by itself shortly after anything in it changes, so you never need to refresh it. If a page looks slightly soft while you pan, that is the still; click it to see it sharp. Stills are kept in this browser between sessions, so a big project opens with its pages already showing instead of filling in one by one. A page that was changed since (by you or someone else) is drawn again. While a project with several pages opens, the canvas waits for the pages in view (a moment) and then fades them in together.

## What the canvas shows
- **Notes** are drawn at the canvas's own zoom. Zoomed out, they no longer spread over neighbouring notes and pages. **Tidy up pages** leaves room for each page's notes.
- A results page that reads \`quiz\` (the score, the most you can score, the questions) shows numbers on the canvas instead of its formula in huge type.
- A page master's locked brand sweeps no longer show their faint overhang across the canvas.

## Wheel preference
If you'd rather the wheel scrolled the canvas, open **Preferences** (the gear in the top bar) and set **Mouse wheel** to *Pan (Ctrl+wheel zooms)*. With that setting the wheel and two-finger trackpad scrolling pan, and <kbd>Ctrl</kbd>+wheel or a pinch zooms. The setting is kept in this browser.`,
  },
  {
    id: 'preferences',
    title: 'Preferences',
    group: 'Getting started',
    summary: 'Your own editor settings in one window, in pages: look, canvas and snapping, timeline, interactions, fonts, accessibility, keyboard shortcuts and sets of keys, and your workspace.',
    keywords: 'settings options wheel tooltips preferences window pages tabs search reset',
    body: `![The Preferences window, on the General page: Appearance, Help and hints, Notifications and a Tutorials section with Tutorial badges and cheers, Soft chime with the cheers and Reset tutorial progress.](help/preferences.png)

Preferences are your own settings for the editor. Open **Preferences** from the gear in the top bar (or on the projects page), or press <kbd>?</kbd> to go straight to the **Keyboard shortcuts** page.

It is one window with a list of **pages** down the left and the settings of one page on the right. Your settings are saved with your account, so they follow you to any browser you sign in on.

The small **(i)** icon in the title bar shows the version of Ixia you are running when you hover it (for example \`Version 0.5.0 · build 1a2b3c4.5d6e7f8\`: the release, then the editor build and the player build), and copies it when you click it. Put it in every problem report. The same icon is beside **Help** on the help and projects pages.

## Using the window
- **Changes apply at once.** There is no OK and no Cancel: tick a box and the editor changes. <kbd>Esc</kbd> or the **×** closes the window.
- **Search all preferences** (the box across the title bar) finds a setting on any page by its name, by what it does or by another word for it (try *dark*, *alt text*, *pan*, *typeface*). Pick a result, or press <kbd>Enter</kbd> for the first, and the window goes to that page, scrolls to the setting, marks it for a moment and puts focus on it. When shortcuts match too, the last result opens the Keyboard shortcuts page with your search filled in. <kbd>Esc</kbd> clears the search first.
- **Reset this page** puts every setting on the page you are looking at back to how the editor starts (it asks first, and is greyed out when the page is already as it starts). **Reset everything** does it for every page, and puts your keys back to the Default set. The keyboard sets and workspace layouts you saved stay, and so do your projects.
- Drag the corner of the window to make it bigger or smaller (double-click the corner to put it back). On a phone or a narrow window it fills the screen and the pages become a row of tabs along the top.
- With the keyboard: <kbd>Tab</kbd> goes into the list of pages, <kbd>↑</kbd> and <kbd>↓</kbd> (<kbd>←</kbd> and <kbd>→</kbd> in the narrow row) move between pages, <kbd>Home</kbd> and <kbd>End</kbd> go to the first and last, and <kbd>Tab</kbd> again goes to the settings. A screen reader hears a list of tabs, one panel, and each field with its name. The editor's own keys stand down while the window is open.

## General
- **Theme**: *Dark*, *Light*, or *Auto (follow the system)*. Both are made from the StudyDesk palette, the same colours as the rest of the Toolbox: its greys and UniSQ gold. Gold is every chosen thing (the open tab, a selected row, a ticked option, a selected layer on the canvas) and every keyboard focus ring, so wherever you are the ring is the same gold with a thin dark edge that keeps it visible on white panels, gold rows and dark ones. Links are underlined: dark text in the light theme, gold in the dark one.
  - In Light, the palette's grey for secondary text is a little under the usual contrast guideline (4.4:1 on panels and 4.1:1 on the background, against 4.5:1). It is left as the palette has it so the editor matches the Toolbox.
- **Code editor colours**: *Follow the editor* (the default), *Light* or *Dark*. It sets the colours of every code box: the **Scripts** tab, the raw text of a data file, and the HTML and code fields in the Properties panel.
  - *Follow the editor* draws code light when the editor is light (or Auto on a light system) and dark when it is dark, and switches the moment the theme does.
  - *Light* or *Dark* keeps the code that way whatever the editor does, so you can have a dark editor with light code or the other way round. The light colours are all at least 4.5:1 on their background.
  - The same choice is a **Code colours** switch (**Follow**, **Light**, **Dark**) in the header of the Scripts tab and of a data file's raw text, so you can change it where you are typing.
  - It is yours, not the project's: nobody else sees it, and it follows you between browsers.
- **Show tooltips**: explanations when you hover buttons and fields.
- **Getting started strip**: the five jobs along the top of the editor that tick themselves. On until you put it away or tick all five; turning it on again brings it back (with the ticks kept, or cleared if all five were done). See [Your first five minutes](welcome#your-first-five-minutes).
- **Tutorial badges and cheers**: on by default. Gives every tutorial a tick box on each step, a short line when you tick one, a badge card (with a quick burst of confetti) when you finish a whole tutorial or a set of them, and your progress on the **Tutorials** button on the projects page. Turn it off and all of that goes: no tick boxes, no badges, no cheers, no progress marks, no self-ticking steps and no **Show me** buttons. What you had ticked is kept, and comes back if you turn it on again. If your system is set to reduce motion, the badge card is still and there is no confetti. See [Tutorials, badges and progress](help#tutorials-badges-and-progress).
- **Soft chime with the cheers**: off by default. Nothing in the editor makes a sound unless you ask. Tick it for a short, quiet chime with the cheers. It is greyed out while the badges and cheers are off.
- **Reset tutorial progress**: after you press it and say yes, every tutorial goes back to not started: the steps you ticked, the finished marks and every badge are cleared. It is greyed out when nothing has been started, it asks first, and it cannot be undone. It leaves the two switches above as they are, and **Reset this page** and **Reset everything** do not touch your progress.
- **Always show the Alt-drag hint**: off by default. Dragging a layer, a page, a page group or a row in Layers says "Alt: drag a copy" for your first three drags, then goes quiet. Tick this to see it on every drag. See [Alt-drag](shortcuts#mouse).
- **Comment notices**: a bell on the projects page, and a message while a project is open, when a review comment is handed to you, mentions you or gets a reply in a conversation you are in.

## Canvas and guides
- **Mouse wheel**: *Zoom (Shift+wheel pans)* or *Pan (Ctrl+wheel zooms)*. See [Moving around the canvas](canvas).
- **Canvas**: **Show rulers** (rulers and guides on the canvas, also <kbd>Shift</kbd>+<kbd>R</kbd>), **Attach new guides to the page they're dropped on** (off: new guides are universal, fixed on the canvas), **Show grid** (<kbd>Shift</kbd>+<kbd>G</kbd>), **Snapping** and a switch for each target (**Snap to grid** is <kbd>Ctrl</kbd>+<kbd>'</kbd>; the others are artboard, layers, guides, spacing, pixels and points), **Layers: all, not just siblings**, **Snap distance**, **Grid size** (1 to 512 px, with presets under it) and **Stronger line every** (cells, 1 to 32). See [The grid and snapping](grid). These follow you with your account like the rest.
- **Show layers outside clipped artboards**: on by default. When a page has **Clip content to page** on, the parts of layers that hang outside it are drawn faintly, in diagonal stripes, beside it on the canvas. You can still see them and click them to select. It only changes how the canvas looks: Preview and exports still clip. Switch it off if the faint shapes get in the way.
- **Show notes on the canvas**: the sticky notes authors leave, including the explanations a template comes with. Players, Preview and exports never show them.

## Timeline
- **Show the list of timelines** (the column beside the Timeline), **Fold Sound and captions when empty**, and **Show the Sound lane**, **Show the Captions lane** and **Show the Descriptions lane**. The Timeline's own **View** menu has the same switches. See [Timelines](timelines).

## Interactions
- **Technical wording**: off by default. The interaction nodes and their choices read as what happens (*When clicked or hovered*, *Change a value or counter*, *Flip on or off*). Turn it on to see the names they have in the file (*On pointer*, *Set variable*, *Toggle (boolean)*), which is what an agent or a script sees. Search and help find either name whichever is showing. Pages are called artboards in the advanced settings.
- **Show new interactions in the graph**: on by default. After you add one with **+ When clicked…** (or **When hovered…**, an empty event, or **When the playhead reaches this…**), the Interactions tab opens and zooms to the new nodes. They are picked and glow for a moment, and keyboard focus goes to the new event, so Delete and the arrows act on the graph. Nothing moves for undo, redo, someone else's live edit or an agent.
  - Turn it off if you build only from the Properties panel and want the view left alone. The new nodes are then only picked in the graph.
  - See [Interactions](interactions).

## Text and fonts
- **Default font**: the font for new text, buttons, inputs and links, added to every new project you create. It is Open Sans unless you change it. Click the box and type to search every Google font (the chips narrow it by Sans, Serif, Display, Handwriting or Mono), then pick one with <kbd>Enter</kbd> or a click; <kbd>Esc</kbd> closes the list. A name that isn't on the list can be used as typed. It applies to projects and text you make from now on, not to ones that exist.

## Accessibility
- **Accessibility features**: on by default. Layer roles, tab stops that Enter and Space click, the focus ring and screen reader announcements while you Preview (and in the exports you make, which always keep them on). Switch it off to check whether a problem comes from it. See [Accessibility](accessibility).
- **Ask what a picture shows**: on by default. When you add a picture or video, a small box at the top of its settings asks what it shows. See [Describing a picture as you add it](accessibility#describing-a-picture-as-you-add-it). Switch it off if you add a lot of pictures at once.
- **Screen reader strip**: off by default. A strip under Preview that shows what a screen reader would be told by Announce nodes, as it is spoken. It only shows while Accessibility features is on. The same switch is in the Preview header, next to Accessibility.

## Keyboard shortcuts
The whole shortcuts sheet is this page: a **Keyboard set** picker at the top (see [Keyboard shortcuts](shortcuts#keyboard-sets)), **One-key shortcuts** (switches off every shortcut that is a single letter, number or Space), and then every command with its keys, to search and change. The <kbd>?</kbd> key and **Keyboard shortcuts** in the command palette open the window on this page. See [Keyboard shortcuts](shortcuts).

![The Keyboard shortcuts page.](help/preferences-keys.png)

## Workspace
*(In the editor only.)*
- **Panel layouts**: switch every panel's place in one go. **Standard** is where everything starts; **Essentials** puts away every panel and tool group a first project does not need (see [Your first five minutes](welcome#your-first-five-minutes)); **Animate** has a tall timeline; **Interactions** has a big interaction graph with Variables and Scripts beside the properties; **Big canvas** puts all the panels in one column on the right and folds the bottom away; **Review** opens Comments and the accessibility checker. **Save current layout as…** keeps the way you've arranged things (see [Arranging the panels](interface#arranging-the-panels)) under a name of your own, up to 12, with rename and delete beside each. Saved workspaces follow you to any browser you sign in on.
- **Section and tool order**: **Reset section and tool order** puts the Properties panel's sections and the tool bar's groups and tools back in the editor's own order, after you have dragged them about. See [Moving sections](properties-panel#moving-sections).

## Not in Preferences
- **What the editor records** has no setting. See [What the editor records](what-is-recorded).
- **Project-wide settings** (start page, fit, sandbox) are in the Properties panel with nothing selected. See [Project settings](project-settings).`,
  },
  {
    id: 'what-is-recorded',
    title: 'What the editor records',
    group: 'Getting started',
    summary: 'The editor records how it is used, and its errors, to make it better. What is kept, what never is, and that there is no off switch.',
    keywords: 'privacy analytics tracking data collected telemetry usage statistics errors bugs opt out consent record',
    body: `The editor records how it is used, and the faults it runs into, so that the people who make it can see what is used, what gets in the way and what breaks. **This is always on. There is no setting to turn it off.** It goes into the same StudyDesk analytics as the other Toolbox tools.

## What is recorded

- **That you were here**: a visit started, how long you were actively working (time with the tab showing and something being done), your browser and its version, your operating system and a rough window size.
- **Which parts you use**: the tool you pick and how long you stay in it, which panels and tabs you open, which layers you add (by kind: rectangle, text, button...), which properties you change (by name: *fill*, *opacity*...), and the bigger features you use (questions, steps, drag and drop, captions, responsive sets, the public interface, libraries, accessibility fixes, sharing).
- **Imports and exports**: the file type (*svg*, *riv*, *psd*...), how big it was, and whether it worked. For an export, the kind of file and its size.
- **Help**: which help topics you open, and how many words a search had and whether anything matched.
- **Previews**: that you opened one, and how long the project took to start.
- **Which parts of the server were called**, with the ids taken out (*projects/:id/comments*), how long they took, and the ones that failed.
- **Faults**: when something breaks (an error in the page, a part of the editor that stopped, a failed save, a file that could not be imported, a script or shader layer that failed), a short description of the error with anything in quotes, web addresses and long numbers taken out, which part it happened in, the browser, and the editor version.
- **Who and which project**: the rows carry your StudyDesk username and the id of the project you had open, like every other Toolbox analytics row.

Nothing is sent for every click. Events are added up and sent about once a minute, as a count with the time spent.

## What is never recorded

- Anything you type: text in layers, names of projects, layers, variables, pages, libraries or files, search words, comments, captions, code, shader code.
- The contents of your projects, your images and your files. Only the *type* of a file you import or export is kept, never its name.
- The values you give properties (only that you changed *fill*, not to what).

## Published projects

A project shown through the **Link for StudyDesk** (in the Share link dialog) also reports how it ran: how long it took to show, and any script, shader, picture or data fault, with a short scrubbed description and the player version. This is for fixing bugs. This part records nothing a learner did or typed. What learners do (pages reached, clicks, steps, answers) is a separate thing that you can read and switch off in the project, see [Insights](insights). A project exported as a file, or opened through the plain *Share link*, sends nothing anywhere.

## Who sees it

The people who make the product, as counts and lists of errors. If you are one of them, power user mode (**F9** on the projects page) has a *Usage and errors* page.`,
  },
  {
    id: 'dialogs',
    title: 'Dialogs and confirmations',
    group: 'Getting started',
    summary: 'The editor asks in its own dialogs, not the browser\'s pop-ups: what they look like, which keys work, and when you will see one.',
    keywords: 'dialog confirm prompt alert popup modal ok cancel enter escape delete are you sure danger red button link embed new folder rename move',
    body: `Whenever the editor needs an answer from you, it shows a dialog on top of the page. They look the same everywhere and work with the keyboard.

![A confirmation dialog.](help/move-to-artboard.png)

## How they work
- The **dialog** dims the page behind it. Nothing else can be clicked until you answer.
- <kbd>Enter</kbd> presses the main button. <kbd>Esc</kbd> cancels. <kbd>Tab</kbd> moves between the buttons and stays inside the dialog.
- A **red** main button, such as **Delete project**, means the action destroys something. Read the message first.
- Some dialogs have a text box, such as **New folder**. It is selected for you, so you can type straight away. If a name isn't allowed, a message under the box says why.
- Dialogs queue up: if two are needed, you get one after the other.
- None of them are the browser's own pop-ups, so they aren't blocked and they keep the editor's look.

## Where you'll see them
| Dialog | When |
|---|---|
| **Delete project**, **Delete folder** | On the projects page: move a project to the Bin (restorable for 30 days) or delete a folder (its projects are kept) |
| **New folder**, **Rename folder** | Moving a project to **New folder…**, or renaming with the pencil |
| **Move to page** | You dropped layers over a different page. See [Layers](layers-panel#moving-layers-to-another-artboard) |
| **Delete asset**, **Delete N assets**, **Remove unused assets** | Deleting from the [Assets panel](assets) or the [Usage](usage) tab. They list the files and warn about any still in use |
| **Delete timeline**, **Delete script** | The bin beside a timeline or script |
| **New variable** | Choosing **+ Create new variable…** in a node's settings |
| **Restore version** | Restoring from the [revision history](live-editing#revision-history) |
| **Turn off share link** | Stopping a [share link](export#share-link) |

## Messages at the bottom
Not everything asks. When something small happens, a message appears at the bottom of the editor and goes away by itself. An ordinary one stays for a few seconds, and an error (such as **Not saved**) for a little longer.

A message about a big change has an **Undo** button: tidying the pages, linking colours to tokens, deleting a page, moving layers to another page, replacing a file, importing a file, changing the colourway, applying accessibility fixes, or updating from a template.

- The button takes back exactly that change, even if it took several steps. Then the message says **Undone** with a **Redo** button.
- The moment you change anything else, the button greys out, so it can never take back something you did afterwards. <kbd>Ctrl</kbd>+<kbd>Z</kbd> still undoes the latest change as always.
- A message with an **Undo** button stays for nine seconds, whatever else you do.
- While a dialog such as Preferences is open, the message sits underneath it so it never covers the dialog. Errors still show on top.

Deleting with the keyboard works the same way: the message says what went (*Deleted Blend ball.*) with an **Undo** button. See [Keyboard shortcuts](shortcuts#safer-delete).`,
  },
  {
    id: 'shortcuts',
    title: 'Keyboard shortcuts',
    group: 'Getting started',
    summary: 'Every keyboard shortcut in the editor, and how to change the keys to your own.',
    keywords: 'keys hotkeys keyboard rebind customise remap keymap shortcuts sheet single key wcag',
    body: `Press <kbd>?</kbd> (or <kbd>Ctrl</kbd>+<kbd>/</kbd>) anywhere to open the **Keyboard shortcuts** page of [Preferences](preferences). It lists every shortcut in plain words, grouped, with the part of the editor it works in. Press it again to close.

The tables below are the keys the editor starts with. On a Mac, <kbd>Ctrl</kbd> is <kbd>Cmd</kbd> and <kbd>Alt</kbd> is <kbd>Option</kbd>. The sheet, the tooltips, the menus and the [command palette](command-palette) all show **your** keys, if you have changed any.

## Every panel, tool and action can have a key
The sheet lists **everything** you can do in the editor, not only the commands that start with a key. That includes every tool, every panel (Open Layers, Open Timeline, Open Accessibility...), the windows (Preferences, Share, Export, Revision history), the layers you can add, the page commands, the animation presets, the interaction recipes, the question types, the workspaces and the export types.

Most of them start with **No key**. To give one a key:

1. Search for it. The search matches what the command does, not only its name.
2. Press **Set key**.
3. Press the keys you want.

**Only ones with a key** hides the rest when you only want a reminder of the keys you have. If a command depends on what you have picked, pressing its key with nothing picked tells you what to pick first (*Select one layer first*).

A few new commands do start with a key: <kbd>Ctrl</kbd>+<kbd>Alt</kbd>+<kbd>Shift</kbd>+<kbd>F</kbd> fits the page to the selected layers (below), <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>H</kbd> hides or shows the selected layers and <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>L</kbd> locks or unlocks them. Zoom in, zoom out, zoom to the page, three more exports and several page and graph commands can be given keys too.

## Changing the keys
- Open the page with <kbd>?</kbd>, or **Preferences → Keyboard shortcuts**, or **Keyboard shortcuts** in the command palette.
- **Search** by what a command is called, or press **Find a key** and then the keys to see what they do.
- **Add key** (or **Set key** on a command with none) listens for the next keys you press; <kbd>Esc</kbd> cancels. The **×** beside a key takes it off. **Reset** puts that command back to its default; **Reset this page** (at the bottom of the window) does it for every key, back to the Default set.
- If another command in the same place already uses the keys you pressed, the sheet says which and asks whether to move it over. A key used twice shows a warning at the top; only the command earlier in the list works.
- The **Keyboard set** at the top picks a set of keys to begin with: *Default*, or *Illustration style* (shapes on the keys drawing programs usually use). Your own changes stay on top of whichever you pick, and you can keep them as a set of your own (see [Keyboard sets](shortcuts#keyboard-sets)).
- Your keys are saved with **you**, like your other preferences. They follow you between browsers and are never saved in a project. New default keys still reach you for anything you did not change.
- **One-key shortcuts** turns off every shortcut that is a single letter, number or Space (V, H, P, S, Space...). Shortcuts with <kbd>Ctrl</kbd> or <kbd>Alt</kbd>, and keys such as <kbd>Delete</kbd>, the arrows and <kbd>F2</kbd>, keep working, and the tool bar and menus do the same jobs. It is there for people who use speech input or press keys by accident.
- A one-key shortcut never fires while you are typing in a box.

## Keyboard sets
**Keyboard sets** are named collections of keys. Keep more than one and swap between them, for example one for drawing and one for animating. The **Keyboard set** box at the top of the page picks the set in use, and applies it the moment you pick:

![The set picker and its More menu.](help/keyboard-sets.png)

- **Default** and **Illustration style** are built in and never change. Change a key while one of them is picked and the box reads *Default (changed)*: your changes sit on top of it until you save them.
- **Save as…** keeps the keys in use under a name of your own and carries on with that set. From then on every key you change is kept in it. Sets are listed under **Mine** in the box, up to 16.
- **More** has **Rename…**, **Duplicate** (a copy to change without touching the first), **Delete…** (your keys go back to the Default set), **Export to a file**, **Share…** and **Import…**. Rename, Duplicate and Delete are for your own sets only.
- Switching away from keys you changed but did not save asks first, and offers to save them as a set.
- **Export to a file** saves a small \`.keymap.json\` file to keep or send.
- **Share…** gives a **share code** to copy and a **link**. Anyone signed in to the editor can paste the code into **Import…**, or open the link, and see the keys before they are added. The set travels inside the code and the link, so nothing is kept on a server, and what you share is a copy.
- **Import…** takes a share code, a link or the text of an exported file (or **Choose a file…**). It shows what it would do **before anything is added**: how many commands it gives keys to, any commands this editor does not have (left out), keys that are not keys (left out), and any key that two commands in the same place would share. It is always added as a new set, never over one of yours. Choose **Add and use it** or **Add, keep my keys**.

![Importing a set: what it would do, and the key two commands would share.](help/keyboard-sets-import.png)

Your sets, like your keys, are saved with you: they follow you between browsers and are never saved in a project.

## Keys you hold while dragging
A few commands are not a key you press but keys you **hold** while the mouse does something. They sit under **Guides** on the page, marked *While dragging a guide*: **Round a guide to the nearest 5 px** (<kbd>Ctrl</kbd>), **Round a guide to the nearest 10 px** (<kbd>Ctrl</kbd>+<kbd>Shift</kbd>) and **Make a new guide the other kind** (<kbd>Alt</kbd>). See [Rulers and guides](canvas#rulers-and-guides).

To change one, press **Add key** (or **Set key**) and then **hold** the keys you want, <kbd>Ctrl</kbd>, <kbd>Shift</kbd> and <kbd>Alt</kbd> in any mix, and let go. The most you held together is taken. They are at-least keys: with Ctrl held for 5 and Ctrl+Shift held for 10, holding both Ctrl and Shift gives 10, because it asks for more. If you give a hold keys that another hold already has, the page asks, as it does for any key.

## Where a key works
The same letter can mean different things in different places, because a key looks first at the panel you last clicked in. Click in the Timeline and <kbd>P</kbd>, <kbd>S</kbd>, <kbd>R</kbd>, <kbd>T</kbd> and <kbd>A</kbd> take you to a property (see [Timeline](shortcuts#timeline)). Click the canvas, the Layers list or anywhere else and they are tools again.

## Changed keys
- <kbd>?</kbd> now opens this sheet. Help for the selection is <kbd>Shift</kbd>+<kbd>F1</kbd>.
- <kbd>Shift</kbd>+letter no longer picks a tool.
- <kbd>Ctrl</kbd>/<kbd>Cmd</kbd>+<kbd>Shift</kbd>+arrow no longer nudges by 10. <kbd>Shift</kbd>+arrow does. <kbd>Ctrl</kbd>/<kbd>Cmd</kbd>+arrow nudges by 1 and ignores the grid.

## Tools
| Key | Tool |
|---|---|
| <kbd>V</kbd> | Select |
| <kbd>H</kbd> | Hand (or hold <kbd>Space</kbd>) |
| <kbd>A</kbd> | Page |
| <kbd>F</kbd> | Frame |
| <kbd>R</kbd> | Rectangle |
| <kbd>O</kbd> | Ellipse |
| <kbd>L</kbd> | Line |
| <kbd>P</kbd> | Pen |
| <kbd>N</kbd> | Pencil (freehand) |
| <kbd>K</kbd> | Connector (drag from one layer to another; see [Connectors](connectors)) |
| <kbd>W</kbd> | Bend (drag an edge into a curve) |
| <kbd>T</kbd> | Text |
| <kbd>B</kbd> | Button |
| <kbd>C</kbd> | Comment (pin a review note where you click) |
| <kbd>S</kbd> | Note (draw a sticky note for the people editing; players never see it, see [Notes](notes)) |

## Editing
| Key | Does |
|---|---|
| <kbd>Ctrl</kbd>+<kbd>Z</kbd> / <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>Z</kbd> (<kbd>Ctrl</kbd>+<kbd>Y</kbd>) | Undo / redo |
| <kbd>Ctrl</kbd>+<kbd>C</kbd> / <kbd>X</kbd> / <kbd>V</kbd> | Copy / cut / paste (pasting image files inserts them). After clicking in the timeline they copy and paste the selected keys, see [Copy, snap and stagger keys](timelines#copy-snap-and-stagger-keys) |
| <kbd>Ctrl</kbd>+<kbd>D</kbd> | Duplicate. A copy of a layer brings its interactions, pointed at the copy. See [Copying a layer with what it does](interactions#copying-a-layer-with-what-it-does) |
| <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>D</kbd> | Duplicate layer only, without its interactions |
| <kbd>Ctrl</kbd>+<kbd>G</kbd> / <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>G</kbd> | Group / ungroup |
| <kbd>Ctrl</kbd>+<kbd>A</kbd> | Select all on the page |
| <kbd>Delete</kbd> / <kbd>Backspace</kbd> | Delete the selection (or the selected keyframes) |
| Arrow keys (<kbd>Shift</kbd> for 10px) | Nudge. With Snap to grid on they step to the next grid line instead (<kbd>Shift</kbd>: a stronger line). <kbd>Ctrl</kbd> + arrow nudges by 1px and ignores the grid |
| <kbd>Alt</kbd>+arrow keys | Move the selected layer in the Layers list: up or down past a neighbour, right into the group above, left out of its group |
| <kbd>]</kbd> / <kbd>[</kbd> | Bring forward / send backward (<kbd>Ctrl</kbd> for front / back) |
| <kbd>Enter</kbd> | Go into a group or frame, edit a path's points, or edit text |
| <kbd>Escape</kbd> | Stop editing, go up a level, clear the selection, then back to Select |
| <kbd>I</kbd> | **Insert a component here…**: pick a page (a component) to place on the open page |
| <kbd>Ctrl</kbd>+<kbd>Alt</kbd>+<kbd>Shift</kbd>+<kbd>F</kbd> | **Fit page to selection**: the open page shrinks (or grows) to the selected layers, which stay where they were on the canvas. One undo step. **Fit page to selection with space around…** and **Fit page to its layers** are in the command palette and the right-click menus, with no key until you give them one |
| <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>H</kbd> / <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>L</kbd> | Hide or show / lock or unlock the selected layers |
| <kbd>F2</kbd> | Rename the selected layer in the Layers list |
| <kbd>Ctrl</kbd>+<kbd>S</kbd> | Save now |

## Safer Delete
- Deleting a layer with the keyboard tells you what went (*Deleted Blend ball.*) with an **Undo** button.
- Deleting a page from the keyboard asks first.
- After you click in the Interactions graph, keys always go to the graph. <kbd>Delete</kbd> removes the selected node and never the layer.

A message after a big change also carries an **Undo** button. See [Messages at the bottom](dialogs#messages-at-the-bottom).

## View
| Key | Does |
|---|---|
| <kbd>Shift</kbd>+<kbd>1</kbd>, <kbd>Ctrl</kbd>+<kbd>0</kbd> | Fit everything |
| <kbd>Shift</kbd>+<kbd>2</kbd> | Zoom to selection (the whole page when nothing is selected). **Zoom to the open page**, **Zoom in** and **Zoom out** have no key until you give them one |
| <kbd>Ctrl</kbd>+<kbd>1</kbd> | 100% |
| <kbd>Shift</kbd>+<kbd>R</kbd> | Show or hide rulers |
| <kbd>Shift</kbd>+<kbd>G</kbd> | Show or hide the grid |
| <kbd>Ctrl</kbd>+<kbd>'</kbd> | Turn the Grid snap target on or off (it switches snapping on too, if it was off) |

## Timeline
These work after you click in the Timeline. See [Timelines and keyframes](timelines) for what the Timeline does.

| Key | Does |
|---|---|
| <kbd>Space</kbd> or <kbd>K</kbd> | Play or pause the Timeline |
| <kbd>L</kbd> | Play |
| <kbd>J</kbd> or <kbd>Home</kbd> / <kbd>End</kbd> | Go to the start / the end |
| <kbd>,</kbd> / <kbd>.</kbd> | Step back / forward one frame (on the timeline's frame rate, 30 per second if it has none) |
| <kbd>Shift</kbd>+<kbd>L</kbd> | Show or hide the list of this page's timelines beside the Timeline |
| <kbd>Shift</kbd>+<kbd>,</kbd> / <kbd>Shift</kbd>+<kbd>.</kbd> | Jump to the previous / next key of the selected layers (of every layer when none is selected) |
| <kbd>P</kbd> / <kbd>S</kbd> / <kbd>R</kbd> / <kbd>T</kbd> / <kbd>A</kbd> | Go to the selected layer's **P**osition, **S**cale, **R**otation, opacity (**T**ransparency) or **A**nchor point: the Properties panel opens that field and focuses it, and the Timeline track for it, if the layer has one, is marked |

## Properties
| Key | Does |
|---|---|
| <kbd>/</kbd> or <kbd>Ctrl</kbd>+<kbd>F</kbd> | Go to the property search box (it is the **/** in the box) |
| <kbd>Alt</kbd>+<kbd>Up</kbd> / <kbd>Alt</kbd>+<kbd>Down</kbd> on a section's title | Move that section up or down the Properties panel. See [Moving sections](properties-panel#moving-sections) |
| <kbd>Alt</kbd>+arrow keys on a tool bar group's name or a tool | Move it earlier or later on the tool bar. See [The editor at a glance](interface#putting-the-tools-in-your-own-order) |

## Help
| Key | Does |
|---|---|
| <kbd>?</kbd> or <kbd>Ctrl</kbd>+<kbd>/</kbd> | This sheet of keyboard shortcuts |
| <kbd>F1</kbd> | Search the help (<kbd>↑</kbd> <kbd>↓</kbd> to choose, <kbd>Enter</kbd> to open) |
| <kbd>Shift</kbd>+<kbd>F1</kbd> | Open the help for what you have selected (the same as the **Help** button); press it again to close |
| <kbd>Ctrl</kbd>+<kbd>K</kbd> (<kbd>Cmd</kbd>+<kbd>K</kbd> on a Mac) | The [command palette](command-palette): type what you want to do (add a button, go to a page, turn the grid on, share) and press <kbd>Enter</kbd>. Matching help pages are listed under the commands. While editing text it is the link shortcut instead |
| <kbd>Alt</kbd>+<kbd>Left</kbd> / <kbd>Alt</kbd>+<kbd>Right</kbd> | Back and forward through the pages you have read, in the help drawer |

## Text
Double-click a text layer to edit it. Select some of the text, then:

| Key | Does |
|---|---|
| <kbd>Ctrl</kbd>+<kbd>B</kbd> / <kbd>I</kbd> / <kbd>U</kbd> | Bold / italic / underline the selection |
| <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>X</kbd> | Strikethrough |
| <kbd>Esc</kbd> or <kbd>Ctrl</kbd>+<kbd>Enter</kbd> | Finish editing |

(Use <kbd>Cmd</kbd> instead of <kbd>Ctrl</kbd> on a Mac.)

## Interactions, dialogs and Preview
| Key | Does |
|---|---|
| <kbd>Del</kbd> / <kbd>Backspace</kbd> | Delete the selected node or connection in the graph. After you click in the graph this is always the graph's, never the selected layer's |
| <kbd>Ctrl</kbd>+<kbd>D</kbd> | Duplicate the selected node |
| <kbd>Ctrl</kbd>+<kbd>A</kbd> / <kbd>Ctrl</kbd>+<kbd>G</kbd> | Select everything in the graph / group the picked nodes |
| <kbd>/</kbd> | Go to the node search |
| <kbd>Alt</kbd>+<kbd>Up</kbd> / <kbd>Down</kbd> (or <kbd>Ctrl</kbd>+<kbd>[</kbd> / <kbd>]</kbd>) | The previous / next page's graph |
| <kbd>Ctrl</kbd>+<kbd>C</kbd> / <kbd>Ctrl</kbd>+<kbd>X</kbd> / <kbd>Ctrl</kbd>+<kbd>V</kbd> | Copy, cut or paste the selected node in the graph (it pastes into another page's graph too) |
| <kbd>Enter</kbd> / <kbd>Esc</kbd> | Accept / cancel a [dialog](dialogs) |
| <kbd>Esc</kbd> | Close the Preview, Preferences or any open box |

## Mouse
| Do this | To |
|---|---|
| Menu key or <kbd>Shift</kbd>+<kbd>F10</kbd> on a key in the Timeline | Open its right-click menu (a text key has **Swap text**) |
| Hold <kbd>Alt</kbd> while drawing or resizing | Work from the centre |
| Hold <kbd>Ctrl</kbd> while dragging | Move, resize or draw without snapping to anything (grid, artboard, layers, guides, spacing, points) |
| Hold <kbd>Ctrl</kbd> or <kbd>Ctrl</kbd>+<kbd>Shift</kbd> while dragging a guide | Round it to the nearest 5 px, or the nearest 10 px (rebindable under **Guides**, see [Rulers and guides](canvas#rulers-and-guides)) |
| Click the Snap button on the tool bar | Open the snapping menu: the switch and a tick for each target |
| Right-click the grid or snap button on the tool bar, or an empty part of the canvas | Snapping choices, the grid size and how often a stronger line shows |
| Drag the **Tools** title over an edge of the canvas | Dock the tool bar there (left, right or a strip along the bottom or the top) |
| Hold <kbd>Alt</kbd> (<kbd>Option</kbd> on a Mac) and drag a layer, a group, a page, a page group or a row in the Layers list | Drag a copy of it. The original stays put and the pointer shows a copy cursor. In the Layers list, drop the copy where the line is. The first few plain drags say "Alt: drag a copy"; **Always show the Alt-drag hint** in [Preferences](preferences) shows it on every drag |
| <kbd>Alt</kbd>-click a path point | Switch it between curve and corner |
| <kbd>Ctrl</kbd>/<kbd>Cmd</kbd>-click a layer | Add it to the selection, or take it out (it picks the deepest layer inside groups, so you can gather layers from different groups) |
| <kbd>Shift</kbd>-click a layer in the Layers list | Select every layer between the one you last clicked and this one. <kbd>Ctrl</kbd>/<kbd>Cmd</kbd>-click toggles one layer, <kbd>Ctrl</kbd>+<kbd>Shift</kbd>-click adds a range, and <kbd>Shift</kbd>+<kbd>Up</kbd> / <kbd>Down</kbd> extend the pick a row at a time |
| <kbd>Ctrl</kbd>/<kbd>Cmd</kbd>-click a node in the Interactions graph | Add it to the selection, or take it out |
| Double-click a group | Select inside it |

While dragging: <kbd>Shift</kbd> keeps proportions or snaps angles, <kbd>Alt</kbd> resizes from the centre. In number fields, drag the label to scrub (<kbd>Shift</kbd> ×10, <kbd>Alt</kbd> ×0.1), use arrow keys to step, or type sums like \`100/2\`.`,
  },

  // ---------------------------------------------------------------- design
  {
    id: 'artboards',
    title: 'Pages (artboards)',
    group: 'Design',
    summary: 'Screens with their own size, background, timelines and interactions. Called artboards in the settings and the file.',
    keywords: 'artboard artboards screen page pages scene size background start preset duplicate delete move resize clip fit height content hug grow auto height embed iframe animate',
    body: `A page (also called an **artboard**) is one screen of the interactive. The file, the advanced settings and a few menus (**Duplicate artboard**, **Delete artboard**) use the name artboard.

Each page has its own size, background, layers, timelines and interactions. Variables, scripts, data and assets belong to the whole project, so every artboard shares them.

## Adding and selecting
- Make a new page with the **Page** tool (<kbd>A</kbd>), the **+ Add page** button at the bottom of the **Layers** panel, or by right-clicking empty canvas and choosing **New page here**.
- Click a page's name above it on the canvas, or its row in the **Layers** panel, to select it.
- Drag the name to move the page around the canvas. Drag its corners to resize it.

## Fit height to content
Turn on **Fit height to content** in the **Page** section and the page is as tall as its lowest showing layer. Its height is no longer typed in (the **H** box is greyed out): it follows the layers. That keeps going while the project plays, so the page grows and shrinks as a list fills from data, a layer is shown or hidden, or text gets longer. In StudyDesk the embed's iframe follows it, so nothing is cut off and there's no empty space under it.

- **Space below** keeps some room under the lowest layer.
- **Fit width to content** is the same idea sideways: the page is as wide as its furthest showing layer, and the **W** box is greyed out. The editor keeps it measured as you change the page; a page playing in an embed is drawn at the width it was saved with, because an embed's width is set by the page it sits in. With it on, **Space below** is kept to the right as well.
- The page is measured as it's drawn: every copy of a repeater and the words a bound text really shows, the same way it plays. So a list in the middle of a column pushes what's under it down the page on the canvas too.
- A hidden layer, a mask, and anything inside a frame that clips or scrolls (past the frame's own edge) take no room.
- A **dialog** takes no room either. Dialogs open over the page, so opening one never makes the page (or the StudyDesk embed) taller. One taller than the page keeps the page the height it was, so give that dialog its own scrolling.
- Any other layer can be left out the same way: turn on **Not counted in the page height** in its **Layer** section. That's for toasts, tooltips and anything else that floats on top.
- **Animate height changes** eases the page to its new height instead of jumping. **Duration** is the **Project default** (**Page height time** in the project settings, 300 ms unless you change it) or **Custom**, with its own **Time**. A viewer whose device asks for less motion always gets the jump. The first height, as the page opens, never animates.

## Selecting several pages
Hold <kbd>Ctrl</kbd> (<kbd>Cmd</kbd> on a Mac) and click page names on the canvas, or rows in the **Layers** panel. <kbd>Ctrl</kbd>+click on a chosen page takes it out again. <kbd>Shift</kbd>+click on a name adds it, and <kbd>Shift</kbd>+click on a row selects every row between it and the one you clicked before.

Chosen pages have a gold name and row, and the same gold outline as a single page. Drag any chosen page's name to move them all together.

With several chosen, the Inspector shows what you can do to all of them:
- align their edges or centres, and distribute them evenly (three or more);
- **Group pages…**, **Ungroup** and **Tidy up**;
- duplicate (<kbd>Ctrl</kbd>+<kbd>D</kbd>) and delete (<kbd>Del</kbd>, which asks first).

Each is one undo step.

## Copying a page
Hold <kbd>Alt</kbd> (<kbd>Option</kbd> on a Mac) and drag a page's name, or an empty part of the page. You drag a **copy**: it keeps its layers, timelines and interactions, and the original stays where it was. Do it on several chosen pages, or on a group's name, to copy them all together. The pointer shows a **+** while Alt is down, and the first few plain drags carry a reminder.

## Page groups
**Group pages…** (also called **Group artboards**) keeps a big project organised. Select some pages, choose **Group pages…** (in the right-click menu, the Inspector or the **Layers** panel) and name the group.

- The **Layers** panel lists the group as a folder row with its pages under it. Its arrow folds them away (the pages stay on the canvas).
- On the canvas the group gets a dashed frame, with its name on a gold chip above the top left corner.
- Click the chip, or the group's row, to select all its pages. Drag the chip to move the group.
- Right-click either for **Select all in group**, **Rename group…** (double-clicking the row does too), **Ungroup** (the pages stay where they are), **Tidy up**, **Duplicate** and **Delete**.

A page is in one group at most, and a [responsive set](responsive) goes into a group as a whole. Duplicating every page of a group makes a new group of the copies.

A group is also a chapter when the project plays. The **Next page** and **Previous page** actions of **Go to a page** stay inside the page's group, in the project's order, and \`pageNumber\` and \`pageCount\` count its pages (see [Interactions](interactions)).

## Tidy up the pages
**Tidy up pages** (also called **Tidy up artboards**) is at the bottom of the **Layers** panel and in the right-click menu on the canvas. It lays all the pages out in a neat grid, in the order of the Layers list, with even gaps and room for each name. It is one undo step.

- The start page goes first if it isn't already.
- A responsive variant stays beside its main page.
- A page that only exists to be used inside others (a [component](instances)) goes last.
- Pages you have hidden from the canvas stay where they are.
- A page group is laid out as a block of its own, so its pages stay together wherever they are in the list.

With several pages selected, **Tidy up** (in their right-click menu and the Inspector) lays out only those, among themselves, from where their top left corner is now. To change the order, drag the pages in the **Layers** panel, then tidy up again.

Starters, and projects you build from them, open already laid out this way, in order, with each responsive variant beside its page.

## Fit page to selection
**Fit page to selection** shrinks the page to the layers you have selected. Use it on the canvas right-click menu, from the command palette, or with <kbd>Ctrl</kbd>+<kbd>Alt</kbd>+<kbd>Shift</kbd>+<kbd>F</kbd>.

- **Fit page to selection with space around…** leaves the room you ask for on every side.
- **Fit page to its layers** (right-click the page) does it for everything on the page.

Nothing moves on the canvas. The page's corner goes to the selection's, and every layer and its position keyframes shift to match. Layers outside the new edge are still there, just outside the page. It isn't offered while several pages are selected. It is one undo step.

## Page settings
With a page selected, the Inspector shows:
- **Name**, **W** and **H**, and **Size presets…** such as Desktop, Tablet or Phone;
- **Background**;
- **Clip content to artboard**: the parts of layers outside the page still show faintly on the canvas (see [Preferences](preferences));
- **Make start page**, **Duplicate artboard** and **Delete artboard**;
- then its **Joysticks** and **Blends**, the **Project** settings and the **Fonts**.

The **start page** is the one the player shows first. It has a **start** badge in the **Layers** panel. **Make start page** (also in the right-click menu) changes it.

## Related
- Let go of dragged layers over another page and you're asked whether to move them there: see [Moving layers to another artboard](layers-panel#moving-layers-to-another-artboard).
- For a different arrangement on narrow or wide screens, add a variant: see [Responsive artboards](responsive).
- Move between pages while the project plays with the **Go to a page** action (with a transition), or \`ix.goTo('Name', 'fade')\` in a script.
- A page can be placed inside another as a reusable component: see [Instances](instances). The **Use in** menu in the Inspector does it in one step.
- To see what a page asks a learner to download, open **Download size** in its Inspector: see [Download size and lite versions](download-size).
- To bring a design file in as a page, see [Importing](import).
- To share the logo, footer and other repeated layers between pages, see [Page masters](page-master).`,
  },
  {
    id: 'layers-panel',
    title: 'Layers, hidden and locked layers',
    group: 'Design',
    summary: 'The Layers panel, hiding and locking layers, ghosts and badges on the canvas, moving layers between artboards, and right-click menus.',
    keywords: 'layers panel tree select rename reorder drag hide show hidden visible eye lock locked unlock ghost badge quick unlock move to artboard another artboard context menu right-click order group solo',
    body: `The **Layers** tab in the left panel lists every artboard in the project, with each artboard's layers beneath it, front-most first.

![The Layers panel. Sun is hidden, so its name is faded. Backdrop is locked.](help/layers-panel.png)

## Working with the list
- Click a layer to select it. Double-click a name to rename it: <kbd>Enter</kbd> finishes and <kbd>Esc</kbd> cancels.
- Click the arrow beside a group, a frame or a page to open or close it. The page marked **start** is the one the player shows first.
- **+ Add page** and **+ Import file as artboard** are at the bottom, with **Tidy up pages** (also called **Tidy up artboards**), which puts the pages in a tidy grid in list order. See [Pages](artboards) and [Importing](import).

### Selecting several layers
- **Shift-click a range**: click one layer, hold <kbd>Shift</kbd> and click another, and every layer between them in the list is selected too. A folded group counts as one row, and the range stays on one page.
- <kbd>Ctrl</kbd> (<kbd>Cmd</kbd> on a Mac) and click adds one layer or takes it out.
- <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+click adds a whole range to what you already have.
- With a layer focused in the list, <kbd>Shift</kbd>+<kbd>Up</kbd> and <kbd>Shift</kbd>+<kbd>Down</kbd> grow the selection a row at a time.
- Right-click a layer for **Fit page to selection** (and **Fit page to selection with space around…**), which shrinks the open page to the picked layers, the same as on the canvas. It sits above **Select same fill** and **Select same font**, and is left out when layers are picked on more than one page. The two **Select same** items select every unlocked layer on the same page with that fill (any of a layer's fills counts, and a text layer's colour counts as a fill) or set in that font (a rich-text run in it counts). Then change them all at once in the Inspector. To change a colour or font across the whole project, use the named colour and text styles in [Libraries](libraries#styles) instead: layers that follow a style change with it.

### Selecting several pages
The same keys work on the page rows: <kbd>Ctrl</kbd>+click adds a page to the selection or takes it out, and <kbd>Shift</kbd>+click selects the rows from the one you had to this one. Chosen rows are gold. Right-click a chosen row for **Group pages…**, **Ungroup**, **Tidy up**, **Duplicate** and **Delete** on all of them. **Tidy up pages** at the bottom becomes **Tidy up N selected pages**.

A named **page group** is a folder row above its pages, which sit one step in under it. Click the arrow to fold it, click the row to select its pages and double-click to rename it. Right-click it for **Select all in group**, **Rename group…**, **Ungroup**, **Tidy up**, **Duplicate** and **Delete**. Folding only changes this panel: the pages stay on the canvas inside a dashed frame with the group's name. See [Pages](artboards#page-groups).

### Copying with Alt
Hold <kbd>Alt</kbd> (<kbd>Option</kbd> on a Mac) while you drag a row, and a **copy** goes where the line is while the original stays. This works for layers, groups, pages and page groups. The pointer shows a **+** while Alt is down, and the first few plain drags carry a reminder. On the canvas, <kbd>Alt</kbd>-drag a layer or a group the same way. A copied layer brings its interactions, as **Duplicate** does.

### Reordering
- Drag a row to reorder. A line shows where the layer will land, and how far it is indented shows which list it joins.
- Over the top or bottom third of a row, the layer goes before or after it. Over the middle of a group or frame row, the group is outlined and the layer goes inside it, at the front.
- Where a group ends, move the pointer left to drop the layer under the group instead of inside it: the line steps out one level for each step left.
- The empty space under the last row is the end of the list, so you can always drop at the very bottom without landing in a group that happens to be last.
- Drop on the page's own row to bring the layer to the top level, in front.
- From the keyboard, select one layer and press <kbd>Alt</kbd>+<kbd>Up</kbd> or <kbd>Down</kbd> to step it past a neighbour (and out of its group at the end). <kbd>Alt</kbd>+<kbd>Right</kbd> puts it inside the group just above it and <kbd>Alt</kbd>+<kbd>Left</kbd> takes it out, under that group.

### Filtering
Type in **Filter layers** above the list to show only the layers whose name has those letters. The groups and pages they sit in stay, faded, so you can see where each one is, and a collapsed group doesn't hide a match. Press **Text** beside the box to match the words in text layers, buttons and links as well, rich text included. <kbd>Esc</kbd> clears the box. While a filter is on, the rows can't be dragged.

### Deleting
<kbd>Delete</kbd> removes the selected layers and shows a message with **Undo** (<kbd>Ctrl</kbd>+<kbd>Z</kbd> does the same). Deleting a page with the keyboard asks first, and the page's own delete button shows **Undo** afterwards. Keys pressed after clicking in the interactions graph go to the graph, so <kbd>Delete</kbd> there removes the node and never the layer.

## Hide and lock
Hover a row and two small buttons appear at its right: a padlock (**Lock** / **Unlock**) and an eye (**Hide** / **Show**). They stay visible for any layer that is locked or hidden. The **Visible** and **Locked** ticks in the Inspector do the same.

- **Hidden** layers are not drawn by the player or in Preview. In the editor they show as a faint **ghost** on the canvas, so you can still see where they are and pick them. The exception is a hidden layer that an auto layout frame places: it takes no room in Preview, so it is not drawn on the canvas either (the others close up, as in Preview). Pick it in the Layers panel and its outline shows where it sat. Their names are faded in the Layers panel. Hide a mask layer and its clipping stops.
- **Outside a clipping artboard**: when an artboard has **Clip content to artboard** on, the part of a layer that hangs past its edge is also drawn as a faint, diagonally striped ghost on the canvas, and clicking it selects the layer. Preview and exports still cut it off. You can switch this off in [Preferences](preferences).
- **Locked** layers can't be selected or moved by clicking on the canvas, so a backdrop never gets in your way. You can still select one in the Layers panel and edit it in the Inspector.
- **Brand-locked layers** are the brand layers of a [branded project](branded-starters) (the logo, the sweeps, the footer line). They are really locked: you can't select or drag them on the canvas or in the Layers panel, and the selection box and Select all skip them. Their padlock in the list can't be turned off. Projects made before this was added are locked when you open them. That leaves nothing on them to change by accident.
- A layer that is hidden only because its parent is a [Solo group](groups-frames#solo-groups) and it isn't the active child looks the same. Its eye says **Hidden by Solo on …: show this one instead**, and pressing it makes it the active child.

### Quick badges on the canvas
With the **Select** tool, move the pointer over a ghost or over a locked layer. A small badge appears at the top right of the layer:

- an eye with a line through it: click to **show** the layer;
- a padlock: click to **unlock** the layer.

Clicking selects the layer afterwards, ready to edit.

![A hidden layer (the faint circle) with its Show badge.](help/hidden-layer-ghost.png)

![Hovering the locked backdrop shows an Unlock badge at its top right.](help/locked-layer-badge.png)

## Moving layers to another artboard
Select layers and drag them on the canvas. If you let go over a **different page**, a dialog asks **Move to page**: *Move “Card” to the page “Menu”?* It adds that the layer's keys in this page's timelines are removed and interactions here that use it will need fixing. Press **Move** to do it or **Cancel** to put them back.

![The Move to page dialog.](help/move-to-artboard.png)

- The layers keep their place on the canvas, but now belong to the other artboard.
- Their keys in the old artboard's timelines are removed.
- Interactions in the old artboard that used them will need fixing. The [Usage](usage) tab's **Broken** list shows exactly which.

## Right-click menus
- **A layer**: **Cut**, **Copy**, **Paste**, **Duplicate**, **Duplicate layer only**, **Delete**, **Order** (**Bring to front**, **Bring forward**, **Send backward**, **Send to back**), **Group**, **Ungroup**, **Combine shapes** (union, subtract, intersect, exclude), **Hide** or **Show**, **Lock**, **Select same fill**, **Select same font**, **Add interaction** (**When clicked…**, **When hovered…**, or an empty **On click** or **On hover** event) and, for text, buttons and links, **Edit text**. The shortcuts are shown beside each item.
- **A page**: **New** (a menu of layers to add where you clicked), **Paste**, **Insert component here…**, **Make start page**, **Duplicate artboard**, **Zoom to page**, **Fit page to its layers** and **Delete artboard**. See [Instances](instances) and [Pages](artboards#fit-page-to-selection).
- **Empty canvas**: **New page here**, **Paste**, **Tidy up pages**, **Zoom to fit everything**, **Show rulers** or **Hide rulers**, and **Help**.`,
  },
  {
    id: 'properties-panel',
    title: 'The Properties panel and its search',
    group: 'Design',
    summary: 'What the right-hand panel shows for a layer, an artboard and the project, and how to find a property with the search box.',
    keywords: 'align alignment aligned line up label column dropdown field width layout move reorder rearrange drag order sections tools groups arrange properties inspector panel right search find filter property fuzzy synonym transparency opacity alpha pivot origin anchor scale rotation round corner radius alt description hide visible colour color z-order draw order aria typo did you mean slash ctrl f',
    body: `The **Properties** panel is on the right. It shows the settings of whatever is selected: a layer (or several), an artboard, or, with nothing selected, the artboard's and the project's settings. Each group of settings is a **section** with a title. Click the title to fold it, and the **?** beside it opens that section's page in the help.

Under many sections there is a one-line note that ends with **More about …**. It opens the help at the place with the full explanation. The notes stay short on purpose, so the detail is here in the help.

## How fields line up
Every field has its name on the left, in one column, and its box to the right. The boxes in a section all start in the same place and end in the same place, so a dropdown never sits further along than the number box above it.

- A long name wraps onto a second line inside its column instead of pushing the box along.
- Dropdowns, text boxes, number boxes and colour boxes are the same height.
- A small unit (%, px, ms) or a key diamond (the ◆ that adds a keyframe) has its own space at the right end. The space is kept whether or not the row has one, so the right edges match.
- The whole panel is one grid of four columns: a name, a box, a second name, a second box. A single field has its name in the first column and its box running across the other three. Two number boxes share a line (X and Y, W and H, Rotation and Opacity), and the second name is in the same place in every pair, so the second boxes line up too. A dropdown or a text box always has a line to itself.
- A name goes above its box only for a text area, code and lists.
- Tick boxes start under the boxes, not under the names. Two of them share a line, side by side, each as wide as its words (**Hug width** and **Hug height** stay on one line); if they would not fit the second drops to its own line.
- A dropdown that cuts a long choice short with … shows the whole choice when you hover over it. In **Blends**, each timeline's dropdown takes all the room the number and the remove button leave, and a weight per timeline has its weight on a second line.
- Rows of buttons are equal-width cells from the left edge, and wrap onto a new line when they would be squeezed.
- Every line is the same height and the same distance from the next. A group of settings starts a little lower than the line before it.
- Make the panel narrow (drag its edge) and the pairs turn into one field per line, so nothing is squeezed.
- The Interactions settings column and the Timeline's Keyframe column use the same layout.

## Folding sections
Click a section's title to fold it or open it. The editor remembers your folds. Fold **Accessibility** on one layer and it stays folded on the next layer, and after you reload.

- Folds are kept with your preferences, so they follow you to any computer you sign in on. Without a signed in session they are kept in this browser instead.
- Only the sections you changed are kept. A section you never touched follows the editor's own default.
- **Alt**-click a title to open only that section and fold the rest.
- Right-click a title, or use the arrow button beside the search box, for **fold all**, **unfold all** and **Back to the default folds**.
- Searching opens every section so nothing is hidden from it, and your folds come back when you clear the box.
- The **+** buttons open their section so you can see what you added.

## Moving sections
Put the sections of the Properties panel in the order you work in. Drag a section by its title (a small grip shows in the margin as you point at it) and let go where the gold line is, or click a title and press <kbd>Alt</kbd>+<kbd>Up</kbd> or <kbd>Alt</kbd>+<kbd>Down</kbd>. Right-click a title for **Move this section up**, **Move this section down** and **Back to the default section order**. A screen reader says where it went ("Fill moved to position 3 of 12"). <kbd>Esc</kbd> while dragging puts it back.

- Each kind of layer keeps its own order: one for rectangles, one for text, one for the page, one for Libraries, and so on. Move **Accessibility** to the bottom for text and it stays there for every text layer.
- The order is saved with you, never in the project, so nobody else sees it. It is kept with your preferences, so it follows you to any computer you sign in on (without a signed in session, it is kept in this browser).
- The tool bar works the same way: drag its groups, and the tools inside them, by their titles.
- A section the editor adds later turns up in its own default place instead of being thrown to the bottom. A section that only shows for some layers keeps its place relative to the others when it appears.
- Folding, searching and the help links work the same wherever a section sits. While you search the properties the sections sort by how well they match, and your order comes back when you clear the box.
- **Preferences** has **Reset section and tool order**, which puts every panel and the tool bar back. The order is the same for the whole editor: there is no per-project copy.

## Searching the properties
The box at the top of the panel finds a property by what it does or what it is called. Press <kbd>/</kbd> or <kbd>Ctrl</kbd>+<kbd>F</kbd> while the focus is in the panel (or click the box).

- It matches the label, the tooltip, the section title and other names people use. Try *transparency* (finds **Opacity**), *round* (**Corner radius**), *alt* or *aria* (**Description** and **Text alternative**), *hide* (**Visible**), *colour* or *color* (the colours), *font size* (**Size**), *z-order* (**Draw order**) or *width* (**W**).
- Small typos are fine (*opacty*, *blnd*), and the order of the words doesn't matter (*radius corner*). Every word you type has to match something.
- The best matches win: a property named exactly what you typed beats one that starts with it, which beats one with a word that starts with it, which beats a looser guess. Weaker guesses are left out when there are good matches.
- The panel shows only the matching rows. Sections that start folded open, sections with nothing in them go away, and the section with the best match comes first. A line under the box says how many properties it found.
- If nothing matches it says so and offers the closest name (*Did you mean Opacity?*); click it to use it.
- The down arrow (or <kbd>Enter</kbd>) in the box moves to the first match. <kbd>Esc</kbd> clears the search, and the panel goes back to how it was.
- Found fields work as they always do: type in them, drag their labels, key them with the diamond. The search stays while you pick other layers, so you can look at one property across several layers.

The search works for a layer, several layers, an artboard, several artboards and the project settings.`,
  },
  {
    id: 'shapes',
    title: 'Shapes and paths',
    group: 'Design',
    summary: 'Rectangles, ellipses, polygons, stars, lines, the pen and the pencil, and editing points.',
    keywords: 'rectangle ellipse circle polygon star line pen pencil freehand bezier vertices points path draw',
    body: `Pick a tool and drag on an artboard. Hold <kbd>Shift</kbd> for squares, circles and 45° lines, and <kbd>Alt</kbd> to draw from the centre. A single click makes a default-sized shape.

## Pen (P)
Click to add corner points, drag to add smooth points with handles. Click the first point to close the shape, or press <kbd>Enter</kbd>/<kbd>Escape</kbd> to finish an open path.

## Pencil (N)
Draw freehand. The stroke is smoothed into a few bezier curves when you let go. End where you started to make a closed, filled shape.

## Editing points
Select a path and press <kbd>Enter</kbd> (or double-click). Drag points and handles, click a point and press <kbd>Delete</kbd> to remove it, and <kbd>Alt</kbd>-click a point to switch it between a curve and a corner. <kbd>Escape</kbd> or <kbd>Enter</kbd> finishes. Double-click the outline to add a point. Drag an edge with the Bend tool (<kbd>W</kbd>) to curve it, and animate points to morph the shape: see [Shape morphing and the Bend tool](shape-morphing).

## Shape settings
- **Rectangle** (and **Frame**): corner radius. There are four fields, one per corner (top-left, top-right, bottom-left, bottom-right) and a padlock. Locked (the default while all four are the same), changing any field sets all four. Unlock it to give each corner its own radius, and each corner gets its own keyframe diamond so you can animate them separately. Locking again sets all four to the top-left value.
- **Polygon**: number of sides. **Star**: points and inner ratio (how deep the points are).
- **Path**: closed or open, fill rule (non-zero or even-odd for holes).
- Any shape can be a **mask** for the layers above it: tick *Use as mask* ([Groups and frames](groups-frames#masks)).

Boolean operations (union, subtract, intersect, exclude) turn several shapes into one path. See [Align, arrange and combine](arrange).`,
  },
  {
    id: 'fill-stroke',
    title: 'Fill, stroke and effects',
    group: 'Design',
    summary: 'Solid, gradient and image fills; several fills and strokes per shape; strokes, dashes and trim; feather and drop shadows; shadow, blur and blend modes; parallax depth.',
    keywords: 'parallax depth tilt layered postcard pointer shift colour color palette swatch preset toolbox brand gradient linear radial image fill stroke border dash cap join align inside outside shadow blur blend opacity trim path layers several multiple feather glow drop shadow eye hide reorder',
    body: `This topic covers how a layer is painted: fills, strokes and effects, and the layer settings next to them (opacity, scale, pivot and blend). Further down, **Depth (parallax)** makes layers shift as the viewer moves the pointer.

## Fill
Choose the type from the dropdown at the top of a fill: **None** (removes it), **Solid**, **Linear gradient**, **Radial gradient** or **Image** (cover, contain or fill). For a gradient, set the colour and position of each stop, press **+ Add stop** for more, and set the **Angle** of a linear one. You can type a colour as hex (such as #ffcc00), \`rgb()\`, \`hsl()\` or a colour name. The number box beside a colour is its opacity.

**The colour picker.** Click a colour's swatch and the picker opens under it. It works the same wherever there's a colour: a fill, a stroke, a shadow, text.

- The **square** sets how strong the colour is (across) and how bright (up). Drag in it, or use the arrow keys, with <kbd>Shift</kbd> for bigger steps.
- The **hue** strip under it chooses which colour.
- The **opacity** strip under that sets how see-through it is, from clear to solid. It's drawn over grey and white squares, so see-through looks see-through. It and the number box beside the colour are the same value: move one and the other follows. Both strips are sliders: arrow keys, <kbd>Home</kbd> and <kbd>End</kbd>.
- Picking another colour **keeps the opacity** it had. It never goes back to 100 by itself.
- The swatch itself shows the squares behind any colour that isn't fully solid.
- At the foot are the colour as text, the **eyedropper** (pick a colour from anywhere on the screen, in browsers that have one) and a small rainbow square for your **browser's own picker**, which only knows solid colours.
- <kbd>Esc</kbd> or a click outside closes it. One drag is one undo.

**Good to know:** a colour that follows a [token](themes) shows the token's name instead, and has no opacity of its own here: the token decides the colour. To make that paint see-through, use the fill's or the layer's own **Opacity**, or detach it from the token first.

#### Exact gradient points
By default a linear gradient runs corner to corner along its angle, and a radial one from the middle of the layer to its farthest corner, so both stretch with the layer. **Set start and end points** (linear) or **Set centre and radius** (radial) pins the gradient to numbers instead: **From** and **To** (or **Centre** and **Radius**) in pixels from the layer's top-left corner. Pinned gradients stay where they are when the layer is resized, which is how Rive and Lottie place them. With the layer selected, the points also show on the canvas as dots joined by a dashed line (a radial one has a dot at its centre and one on its radius): drag them. **Use angle instead of points** (or **Use the box…**) goes back to the stretching kind. Points can be animated like any other number. In a timeline's property list choose the gradient's start, end, centre or radius (the same for strokes and for the later fills), or a stop's colour or position. While recording, dragging a point on the canvas makes the keyframe.

### Toolbox palette
The small arrow beside every colour box (fills, strokes, gradient stops, text colours, variables, styles) opens the StudyDesk toolbox palette. It holds the brand colours, greys, link and status colours, feature colours and gradient stops used across the suite. Hover a swatch for its name.

Picking one sets an ordinary colour on the layer (the opacity is kept), so exports never depend on the palette. If the palette isn't available (a copy of the editor running outside the suite), the arrow isn't shown.

## Several fills and strokes
A shape can have as many fills and strokes as you like. The **+** in the **Fill** or **Stroke** header adds one on top of the others; the list shows the front-most first, like the layers panel. Each entry has:

- an **eye** to hide it without removing it, **↑** and **↓** (or drag its heading) to change the order, and a **×** to remove it;
- its own paint (solid, gradient or image) and, for a stroke, **W**idth, **Dash**, **Trim**, **Cap**, **Join** and **Align** (centre, inside or outside the outline; boxes default to inside, vector shapes to the centre);
- **Opacity** (how solid that paint is on its own, as a percent), **Blend** (how it mixes with what is under it), **Feather** (a soft blur of that paint, in pixels) and an **X / Y** offset.

Fills are drawn under strokes unless you change the paint order (below). Fills are numbered from the bottom: **Fill 1** is the shape's own fill (the one a style refers to), **Fill 2** the next, and so on.

Some things to build with it:

- **Layered gradients**: a solid fill under a see-through gradient with **Blend** set to *multiply* or *overlay*.
- **An outline plus a glow**: a thin dark stroke over a wide, see-through stroke with a **Feather**.
- **A drop shadow that follows a shape's fill or stroke**: add a fill, make it dark and see-through (transparency in its colour, or **Opacity**), set **Feather** to 12 or so and **Y** to a few pixels, and move it down the list so it sits under the real fill. Rive files import their drop shadows this way.

## Animating a paint
Each paint's numbers can be animated: look for the diamond next to a field. That covers a paint's colour, opacity, feather and offset, and a stroke's width and trim. Bindings, **Change a layer's setting** nodes and scripts reach them by name. The names are in [Animatable properties](animatable-properties).

Buttons and inputs draw only their first fill and stroke. Lottie export keeps every fill and stroke with their opacity, and leaves out the blend modes, feathered and offset paints (shadows), which Lottie cannot hold.

### Paint order
Some shapes need a stroke *under* a fill, or between two fills: an outline that shows only where a fill leaves it uncovered, or a fill that overlaps the inner half of its own stroke. Select one shape that has both a fill and a stroke and a **Paint order** section appears under **Stroke**, listing every paint in one list, front-most first (buttons and inputs, and several layers selected at once, don't have it). Press **↑** or **↓**, or drag a row, to move a paint in front of or behind the others. Each row shows a swatch and what the paint is (its colour, the kind of gradient, a stroke's width). Moving a fill past another fill swaps those two fills, so the numbers stay where they are while their colours trade places; the list in the **Fill** section follows. The moved row is highlighted and the arrow you pressed keeps the keyboard focus, so pressing it again keeps moving the same paint. A shape you have not reordered keeps all its fills under all its strokes, as before.

![Paint order of a shape with one fill and two strokes: the wide red stroke is moved under the yellow fill, so only its outer half shows. The list reads Stroke 2, Fill, Stroke 1 from the front.](help/paint-order.png)

![Pressing the arrows in the Paint order list: the wide stroke goes under the fill and comes back, and the picture follows.](help/paint-order-reorder.mp4)

On a frame, rectangle or ellipse, strokes that end up in front of the last fill are still drawn above the shape's children. Strokes placed under a fill are drawn under the children with it. Rive files import with the order they were drawn in, and Lottie export follows it.

## Stroke
A stroke has a colour, a width, a **cap** (butt, round, square), a **join** (miter, round, bevel), an **align** (centre, inside, outside) and a **dash**. Type the dash as a pair of numbers: \`8 4\` is 8 pixels on, then 4 off.

### Trim path
The **Trim** row in the Stroke section has a start (**Trim**), an end (**to**) and an offset (**Off**), all 0 to 100%. They draw only part of a stroke. Animate the end from 0 to 100 to make a line draw itself on. Works on every shape with a stroke.

## Effects
Use **+** in the **Effects** section to add a shadow or a layer blur; each one has a **×** to remove it.

- **Shadow**: **X**, **Y**, **Blur**, **Spread** and **Colour**. Tick **Inner** to draw the shadow inside the shape instead of behind it.
- **Layer blur**: blurs the whole layer by an **Amount** in pixels.
- **Shader filter** (image layers only): draws the picture through a GPU shader, such as wave distortion, CRT scanlines, halftone dots or film grain. See [Shader layers](shader-layers#shader-filter-on-an-image).

These settings are in the **Layer** section at the top of the Inspector, with the position fields:

- **Opacity** is how solid the whole layer is, as a percent (100% solid, 0% invisible).
- **Scale W** and **Scale H** are the layer's scale as percents of its drawn size (100% is as drawn, -100% flips it). The chain between them keeps the shape.
- **Pivot** is the point the layer turns and scales around. Pick one of the nine dots, or type a percent across and down for anywhere between.
- **Blend** is how the layer mixes with what is under it: *Normal*, *Dissolve*, *Darken*, *Multiply*, *Colour burn*, *Lighten*, *Screen*, *Colour dodge*, *Add (linear dodge)*, *Overlay*, *Soft light*, *Hard light*, *Difference*, *Exclusion*, *Hue*, *Saturation*, *Colour* or *Luminosity*. **Dissolve** draws each pixel either solid or not at all, with the layer's opacity as the odds: at 40% opacity, 40% of the pixels show at full strength, scattered, instead of everything fading. Animate the opacity for a speckled fade in or out. A single fill or stroke (in the paint list) can use every mode except Dissolve.

## Depth (parallax)
The **Depth** section gives a layer a depth, so it shifts as the viewer moves the pointer across the page (or tilts their phone), for a layered-postcard look. Nearer layers move further than far ones, so a background might have a Small depth and the foreground a Large one.

1. Select a layer and open **Depth** in the Properties panel.
2. Pick **Small**, **Medium** or **Large**, or type your own **Amount** as a percent. **None** keeps the layer still.
3. Open **Preview** and move the pointer over the page.

A negative amount moves the layer the other way, with the pointer. Everything inside a frame or group goes with it.

- **How far:** 100% is the project's **Depth range** (40 px unless you change it in [Project settings](project-settings)). A layer at 50% moves half that.
- **Only when playing:** the canvas stays still while you edit. The shift shows in Preview and in the exported player. Clicks and hovers land where the layer is drawn.
- **Reduced motion:** nothing moves for a viewer whose device asks for less motion, whatever the project settings say.
- **Tilt:** turn on **Tilt moves depth layers** in the Project settings (off by default). On an iPhone or iPad the viewer's first tap asks permission for the motion sensor, never before. If they say no, or the device has no sensor, the layers follow the pointer only.
- **Draggable layers** hold still, so they don't slide about under a finger. A connector joining two moving layers does not follow the shift.

Depth can be animated: look for the diamond next to a field. See [Animatable properties](animatable-properties).`,
  },
  {
    id: 'text',
    title: 'Text',
    group: 'Design',
    summary: 'Text layers, fonts, sizing and live values in text.',
    keywords: 'drag variable value data field drop onto page insert font typography type size weight align template variables google fonts upload rich text runs bold italic underline selection range several styles',
    body: `Use the **Text** tool (<kbd>T</kbd>): click for text that grows as you type, or drag a box for wrapping text. Double-click text to edit it, and <kbd>Escape</kbd> or <kbd>Ctrl</kbd>+<kbd>Enter</kbd> to finish.

- **Sizing**: *Auto width* (one line, grows sideways), *Auto height* (fixed width, wraps and grows down) or *Fixed* (you set both). With *Fixed*, **Overflow** says what happens to lines that don't fit: *Show* them anyway, *Clip* them at the box, or cut the last line that fits with an *Ellipsis …*. Untick **Wrap lines** to keep the lines as written (long ones run on, or are clipped or cut by the overflow setting).
- **Fit text to box**: tick it and the editor picks the size for you, the largest that fits the box. See [Fit text to box](#fit-text-to-box).
- **Animating the box**: a text layer's **Height**, **Width** and **Pivot X / Y** can be keyed in a timeline like any other layer's. With *Fixed* sizing, a changing height clips or ellipsises the lines that no longer fit, and the vertical alignment keeps following the box. *Auto width* and *Auto height* text work their size out from the text, so keys on the size they work out have no effect. The pivot is the point the layer turns and scales around (0 is the top, 1 the bottom).
- **Font**: a search box over every Google font. Click it and type to filter ("playf" finds Playfair Display), then use <kbd>↑</kbd> <kbd>↓</kbd> and <kbd>Enter</kbd> or click to pick, <kbd>Esc</kbd> to close. Each row is drawn in its own font. The chips above the list narrow it to Sans, Serif, Display, Handwriting or Mono. The project's own fonts come first (tagged *In project* or *Uploaded*), then a few system fonts, then the rest. See [Fonts](#fonts).
- Weight, italic, size, line height, letter spacing, alignment, vertical alignment, case and decoration.
- **Paragraph spacing**: extra space, in pixels, between paragraphs (the pieces of text between line breaks), on top of the line height. An *Auto height* or *Auto width* box grows to fit it. It does not apply to text with [modifiers](text-modifiers).

## Fit text to box
Tick **Fit text to box** on a text layer, a button or a link, and the size of the text is chosen for you. It is the largest size that makes the text fit the box, wrapping as usual. A short word fills the box and a long sentence shrinks to fit it.

- **Smallest** and **Largest** keep the size between two limits, in pixels. Leave one blank (it says *any*) for no limit on that side: *any* Smallest goes down to 1, and *any* Largest goes as big as the box height allows. If the Smallest is higher than the Largest, the Largest wins.
- It follows the text as it changes, including \`{variables}\` and text a binding sets. It re-fits when you resize the box, change the font or switch to another [responsive variant](responsive), in the editor and in the player alike.
- **Sizing** is *Fixed* (and greyed out) while it is on, because fitting needs a box that stays put. A button's label and a link's text have no Sizing to switch.
- The **Size** field is greyed out too. Neither it nor a timeline or binding on the font size does anything while Fit text to box is on, because the fitted size wins.
- Words styled with their own size in [rich text](text#several-styles-in-one-text-layer) scale along with the rest.
- A long word is never broken to make it fit, so a narrow box ends up with a smaller size instead. If the text is too long even at the Smallest, it overflows by the layer's **Overflow** setting (and a long word is broken).

## Fonts
Picking a Google font the project doesn't have yet adds it to the project's **Fonts** with the weights the text uses, so the player and exports load it. One undo takes both back. Changing the **Weight** later loads that weight too.

- A name that isn't on the list can still be used as typed. It isn't added to the project's fonts, so add it there if it is a Google font.
- A font file you upload in the [Assets panel](assets) is added to the fonts for you and shows in the list as *Uploaded*.
- New text starts in your [default font](preferences), Open Sans unless you changed it.

### No flash of the wrong font
Google fonts are fetched once and then served from the same place as the editor, so the editor, Preview, share pages and the StudyDesk learner page never contact Google. Open Sans is ready from the start.

Text doesn't pop from one font to another. The player waits up to 1.5 seconds for the first page's fonts before it shows anything. The canvas waits for a page's fonts, and a page's picture is never made with a stand-in font.

## Several styles in one text layer
Double-click a text layer to edit it. A small **toolbar floats over the text** while you do, like the one in a word processor:

![The toolbar over a text layer being edited: bold, italic, underline, strike-through, colour, size and font, with a word in bold on the layer.](help/text-toolbar.png)

Select some of the text (or just put the caret in a word) and use:

- **B**, **I**, **U** and **S**: bold, italic, underline and strikethrough. A button that is lit means all the selected text has it; a button with a ring around it means only some of it does (press it to switch it on for all of it).
- **A** (colour): click it for the colour picker, or its arrow for the toolbox palette. The bar under the A shows the colour of the selection, a rainbow when it has several.
- **Size**: type a size in pixels and press <kbd>Enter</kbd>, or pick one from the list. The box is empty (it says *mixed*) when the selection has several sizes.
- **Font**: the project's fonts and the standard ones; *Mixed* when the selection has several. For any other Google font, pick it in the Inspector's **Font** field.
- **Link**: add a link to the selection, or edit the one the caret is in. Type the address (a web address, \`mailto:\` or \`tel:\`; \`example.com\` becomes \`https://example.com\`), choose whether it opens in a new tab, and press <kbd>Enter</kbd>. **Remove** takes it off. Linked text is marked with a thin line under it while you edit.
- **Tx** (clear formatting): takes every style off the selection, so it goes back to the layer's own.

With nothing selected the buttons work on the word the caret is in. Between words there is nothing to style, so they are switched off.

Shortcuts, in the text or in the toolbar (<kbd>Cmd</kbd> on a Mac): <kbd>Ctrl</kbd>+<kbd>B</kbd> bold, <kbd>Ctrl</kbd>+<kbd>I</kbd> italic, <kbd>Ctrl</kbd>+<kbd>U</kbd> underline, <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>X</kbd> strikethrough, <kbd>Ctrl</kbd>+<kbd>K</kbd> link (while editing text, where it does not open the command palette; <kbd>F1</kbd> still opens the help search), <kbd>Ctrl</kbd>+<kbd>\\</kbd> clear formatting.

The toolbar works from the keyboard too, and it never takes the focus off the control you are using. <kbd>Tab</kbd> (or <kbd>Alt</kbd>+<kbd>F10</kbd>) goes from the text into the toolbar, <kbd>Tab</kbd> and <kbd>Shift</kbd>+<kbd>Tab</kbd> move between its controls, and the left and right arrows move along the buttons. <kbd>Enter</kbd> or <kbd>Space</kbd> presses a button and the focus stays on it, so you can press the next one. In the size box, type a number and press <kbd>Enter</kbd>, or press <kbd>Up</kbd> and <kbd>Down</kbd> to step it (<kbd>Shift</kbd> steps by ten); the box keeps the focus. In the font box, <kbd>Down</kbd> opens the list, the arrows move through it and <kbd>Enter</kbd> picks. Whichever control you change, the change goes to the characters that were selected when you left the text (they stay highlighted while you are in the toolbar). <kbd>Esc</kbd> goes back to the text with that selection, and so does <kbd>Shift</kbd>+<kbd>Tab</kbd> from the first button, or a click in the text. The toolbar sits above the text box, or below it when there is no room, and stays on the canvas. It works the same for *Auto width*, *Auto height* and *Fixed* text. A button's label is edited in a plain box with no toolbar.

While part of the text is selected, the Font, Size, Weight, Letter, Colour, Italic and Decoration fields in the inspector change just that selection too. Select all of a layer that has no styled parts and they change the whole layer, as usual. Click outside the text to go back to styling the whole layer.

Each differently styled stretch is stored as a **run**. A run only records how it differs from the layer's own style, so changing the layer's colour or font still changes every run that doesn't set its own. You never need to see them, but the **Text runs** list is still there under **Advanced** in the inspector (closed until you open it) for fixing them by hand: edit a run's text, its styles and its link, add a run, or clear all run styling. Neighbouring runs with the same style merge by themselves. A run with a link is a hyperlink to that address in the player (links are inert while editing).

Things to know:
- The layer's **Text** field always shows the runs joined. Typing in it keeps the styling around your edit.
- Sizing, alignment, line height, case and the shadow belong to the whole layer, not to runs. Line height is one value for the whole layer, so a much bigger run makes its lines taller but not by a different multiplier.
- A **binding** on Text (or a timeline, tween or *Change a layer's setting* action that sets Text) replaces the runs with that plain text for as long as it applies. Variables in braces like \`{score}\` still work inside each run, but a \`{...}\` slot should sit within one run.
- Lottie export writes the text in the layer's own style (Lottie text has one style per layer). SVG and PNG export, the player and the single-file export keep every run. Rive files with several text runs import as runs.

## Numbers that count up
Tick **Count up** and the numbers in a text count up (or down) to their new value when it changes, over the time in **Over**: \`Score: {score}\` rolls from 0 to 80 when the page opens, and from 80 to 95 when the score goes up. Each number keeps its decimals. Anyone who asks for less motion sees the new number straight away.

## Bullets and numbers
Double-click a text and the toolbar over it has **Bulleted list** and **Numbered list**: they put a bullet or a number on the paragraphs the cursor or the selection is in, and press again to take it off. **Tab** moves a list paragraph in a level and **Shift+Tab** out (the arrows on the toolbar do the same). Numbers go 1, 2, 3, then a, b, c a level in, then i, ii, iii. Wrapped lines line up under the words, not under the marker.

A screen reader hears a list, with how many items it has and where each one is, which typed dashes never gave it. Pressing Enter in a list item starts another item; a line with no list on it ends the list, and numbering starts again after it.

## Code
**Show as code** in the **Text** section shows the text as code: a fixed-width font, coloured by language (JavaScript, TypeScript, Python, HTML, CSS, JSON, SQL, Java, C, Shell, or **Code, no colours**), on a light or dark panel. Tick **Line numbers** to number the lines, and **Copy button** for a button in the corner that copies the code when it plays. The line numbers aren't copied or read out.

## Formulas
Tick **Formulas between $ signs** and maths typed the LaTeX way is drawn as maths: \`$\\frac{a}{b}$\` in a line, \`$$x^2 + y^2 = r^2$$\` on a line of its own. A preview under the box shows each formula as you type. It knows fractions (\`\\frac\`), roots (\`\\sqrt\`, \`\\sqrt[3]{x}\`), powers and indices (\`^\`, \`_\`), Greek letters (\`\\alpha\`, \`\\pi\`), \`\\sum\`, \`\\int\`, \`\\lim\`, \`\\sin\` and the other functions, \`\\times\`, \`\\le\`, \`\\neq\` and their kind, brackets that grow (\`\\left( ... \\right)\`), \`\\text{}\` and matrices (\`\\begin{pmatrix} 1 & 0 \\\\ 0 & 1 \\end{pmatrix}\`). A command it doesn't know shows up in red as typed.

The browser draws it, so it scales with the text and follows its colour, and a screen reader reads it as maths. Write \`\\$\` for a dollar sign. A dollar sign on its own, as in \`$5\`, stays as it is.

## Live values in text
Anything in braces is an [expression](expressions): \`Score: {score}\`, \`{name.toUpperCase()}\`, \`{items.length} items\`. Write \`{{\` for a literal brace.

You do not have to type the braces. Put the cursor where the value should go and press **Insert value** under the **Text** box. A list opens with a box to search it, and each choice says what it is right now (\`score\`, number, 7). The choices are:
- **Your variables**, and how many items each list has.
- **Data**: how many rows a data source has, and the fields of its first row.
- **The learner and course**: their first name, the course title and code, the study period and year. They show a sample name in the editor and the real one when it plays.
- **The page**: which page this is and how many there are.
- **Questions**: the quiz score, total and percent, when the project has questions.
- **This item of the repeat**, for a layer inside a [repeater](repeaters): the fields of the item (a list of people with \`name\` and \`age\` offers both) and its number.

![A text layer's Text box holding Slide {slide} of {slides.length}, with a line under it saying it reads Slide 1 of 4, and the Insert value list open: a search box, Your variables with How many in slides, slide and playing, then The learner and course.](help/insert-value-menu.png)

Pick one with the arrow keys and **Enter**, or click it. It goes in as \`{name}\` at the cursor, over any words you had selected, and the line under the box shows what the whole text says now. The same button is on a button's **Label** and on a connector's label.


### A bold label and its words, from a list
In a repeater's copy, a styled part of a text can hold a value too. To make "**Core** - Complete 2: SCI6103" on one line for every row of a list: double-click the text, press **{ }** (**Insert value**) on the text toolbar and pick \`item.label\`, select it and press **B**, then type \` - \` and insert \`item.text\` after it in plain. Each value goes in where the cursor is and takes the style of the words around it, so the bold part stays bold and the rest stays plain, and the whole line wraps as one paragraph.

A bold label isn't a heading to a screen reader: it's read as part of the line. When the label is something people would jump between (a section name), use two layers, a heading and its text, instead.
## Drag a value onto the page
You can also drag a value to where it should show. In the **Variables** tab, each variable has a small text-icon handle (its name reads **Show it on the page**) beside its name. In the **Data** tab, each field of a data source has the same handle. Drag it onto the page:
- **Onto a text layer**: it is added to the end of that text as \`{name}\`, with a space before it, and the text keeps its styling. Dropping \`score\` on *Your score:* gives *Your score: {score}*.
- **Anywhere else on a page**: a new text layer is made there that shows it, named after the value. A list variable shows how many items it holds, and a data field shows the first row's value.

A line beside the pointer says which of the two letting go will do, and the page is outlined when it is a new text. **Undo** takes it back in one step.

Without a mouse, select a text layer and press the handle: the value is added to that text. With no text layer selected it makes a new text near the top left of the open page. **Insert value** above is the way to put a value in at the cursor.

To animate a text layer one letter, word or line at a time (typewriter, wave), see [Text modifiers](text-modifiers).`,
  },
  {
    id: 'text-modifiers',
    title: 'Text modifiers',
    group: 'Design',
    summary: 'Animate text one letter, word or line at a time: typewriter, waves and staggered effects.',
    keywords: 'text modifier animator range selector per letter word line typewriter wave stagger reveal offset start end shape randomize split chars characters',
    body: `A **text modifier** changes the letters, words or lines of a text layer inside a *range*. Slide the range along the text over time and the change travels through the text: a typewriter reveal, a wave, letters dropping in one after another. Select a text layer and open **Text modifiers** in the inspector.

## One click
- **Typewriter** adds a modifier that hides every letter, plus a timeline that slides its range off the end so the letters appear in order. The timeline plays when the artboard starts.
- **Wave** adds a modifier that lifts the letters under a smooth hump, plus a looping timeline that rolls the hump through the text.

Both create a new timeline named after the preset and open it, so you can change its length, easing or loop straight away.

## How a modifier works
- **Per**: the unit the range counts: *Letters* (spaces are skipped), *Words* or *Lines* (found from how the text wraps, so they follow the layer's width).
- **Start** and **End**: the range, as a percent of the text. **Offset** slides the whole range along the text, even past either end (-100 to 100). Keying the **Offset** is how most effects are made.
- **Shape**: how strongly units are hit across the range. *Square* hits all of them equally, *Ramp up* and *Ramp down* grow or fade across it, *Triangle*, *Round* and *Smooth* peak in the middle (*Smooth* has soft edges). *Falloff (ramps)* is Rive's range falloff: the weight climbs in a straight line from **Start** to **Ramp up to**, stays full, then falls in a straight line from **Ramp down from** to **End** (a Ramp up to at or before Start, or a Ramp down from at or after End, leaves that side a hard edge, and where the two cross the ramp up wins). Both points are percents of the text and move with **Offset**, and can be keyed. **Ease** shapes the weight.
- **Randomize** hits the units in a scrambled but repeatable order; change the **Seed** for another order.
- **Strength** is how much of the modifier applies, 0 to 100.
- The changes at full strength: **X** and **Y** move, **↻** turns and **Scale** scales (around the centre of each letter, word or line), **Opacity** fades, **Tint** mixes toward a colour, **Spacing** adds letter spacing and **Blur** blurs.

A unit halfway into the range gets half of each change. Several modifiers stack, top to bottom.

## Animating them
**Start**, **End**, **Offset**, **Strength** and the amounts all have a key button (◆) like any other property: turn on recording in the [timeline](timelines) and change them, or key them by hand. Each modifier's values are numbered by its place in the list, so deleting a modifier removes its tracks and renumbers the later ones. Bindings, *Change a layer's setting* actions and scripts can set the same values by name (see [Animatable properties](animatable-properties)).

## Things to know
- Everything except **Spacing** is purely visual: it does not change how the text wraps or the layer's auto size. Letter spacing really spaces the letters, so the text may reflow.
- Modifiers work on rich text too: each letter keeps its run's styling. A word that crosses a run boundary is still one word.
- Letters and words are drawn as separate pieces, so kerning pairs and ligatures between them are not applied while a modifier is on (a modifier that only fades or tints keeps them as far as the browser allows).
- With **reduced motion** on, modifiers still apply, but timelines that animate them show their last frame instead of playing.
- Lottie files with text animators import as modifiers (range selector and the position, scale, rotation, opacity, colour and tracking properties). The Lottie export does not write them.`,
  },
  {
    id: 'assets',
    title: 'The Assets panel',
    group: 'Design',
    summary: 'Every file in the project: upload, preview as thumbnails or a list, place on an artboard, check several and delete.',
    keywords: 'assets files upload drop drag thumbnails details size slider checkbox select all delete remove place unused image video audio font data panel',
    body: `The **Assets** tab in the left panel lists every file in the project: images, video, audio, fonts and data files.

![The Assets panel in thumbnail view, with one asset checked and the Delete button showing.](help/assets-panel.png)

## Adding files
- **Upload files** opens a file picker. You can pick several at once.
- Drop files on the **Assets** panel itself to add them without placing anything: images, video, audio (\`.mp3\`, \`.wav\`, \`.ogg\`...), fonts and data files. The panel shows a dashed outline while you're over it.
- Or drop files on the canvas, or paste them. Dropped pictures and video are also placed on the artboard where you dropped them.
- Font files (\`.woff\`, \`.woff2\`, \`.ttf\`, \`.otf\`) are added to the project's fonts as well, and a message tells you.
- Data files (JSON, CSV, TSV, text) are used from the **Data** tab. See [Data sources](data-sources).
- Design files (\`.psd\`, \`.ai\`, \`.pdf\`, \`.dxf\`) aren't stored as assets: they become new artboards. They are listed under **Design files** at the top of the panel, each with **Update…** to bring in a new version. See [Updating a design file](import#updating-a-design-file).

## Replacing a file
The **↑** button on an asset (beside the bin) replaces its file with a new version of the same kind: a new picture, sound, video, font or data file. Everything that uses it (layers, fills, **Play sound** actions, timeline audio, fonts, data sources) shows the new file, and one undo puts the old one back. An image or video layer's inspector has **Replace file…** for the same thing. A sound on a timeline gets the new file's length, and if the timeline was exactly as long as the old sound (or the new one runs past its end) you are asked whether to set the timeline to match, so a swapped soundtrack does not leave silence or cut off the end.

## Looking at them
- **Thumbnails** shows a picture for each asset. Drag the slider beside it to make the thumbnails bigger or smaller.
- **Details** is a list with each asset's kind and size, and **unused** if nothing in the project refers to it. Once you have started an attributions list, it also says **no attribution** beside a file no entry covers yet (the thumbnails carry a small **No attribution** tag instead). For a big picture it also says what its lighter copies are doing: **Editing copy** (what the canvas shows, see below) and **Output** with the size a download or share link carries and how much that saves, or **already small enough** when the picture is left as it is.
- Hover an asset for its full name and size. Your choice of view and thumbnail size is remembered in this browser.

## Crediting them
The **©** button on an asset (beside the **↑**) opens the [Attributions](attributions) tab on the entry for that file, making one named after the file if it has none. Fill in who made it, where it came from and the licence there. When some files still have no entry, a line above the list says how many and opens the tab.

## Big pictures
Every picture stays in the project at its full size. Camera photos are heavy, so two lighter copies are made from them in your browser and kept beside the original on the server:
- **An editing copy**, for a picture over about 2 MB or 2560 px on the long side. The canvas shows it instead of the original, so a large photo does not slow down editing. It is made a moment after you add the picture (or the first time you open a project that has big ones), and you won't see a difference at normal zoom.
- **An output copy**, made when you download or share, if [Optimise output](project-settings) is on. See [Exporting](export#optimised-pictures).

Only JPEG, PNG and WebP pictures are touched. SVG, GIF and animated PNG or WebP files are always left exactly as they are, and so is any picture that is already small. Replacing a picture with **↑** makes new copies for the new file. The original is never changed, and turning Optimise output off sends everything at full size again.

## Using them
- **Place** puts an image or video on the artboard you have open, in the middle, at 300 by 200. You can then resize it.
- Image fills, video and image layers, **Play sound** nodes and fonts pick their file from a dropdown of the project's assets. Most of those dropdowns also offer **+ Add a new image…** (or sound, video or data file), which uploads and selects in one step.

## Checking and deleting
- **Find duplicate files** (under Upload files) looks for files that were added more than once, such as the same logo dropped in three times. It lists them and offers to merge: everything that used a copy uses one file instead, and the copies leave the list. Undo puts them back.
- Click an asset, or its checkbox, to check it. <kbd>Shift</kbd>+click checks a range. The box above the list, **Select all**, checks or unchecks every asset.
- When anything is checked a red **Delete** button appears with the count. A dialog lists the files and warns if any are used. Deleting an asset that layers still use leaves those layers empty.
- The bin on one asset deletes just that one (it asks first).
- To clear out everything nothing uses, see [Usage](usage#removing-unused-assets).`,
  },
  {
    id: 'attributions',
    title: 'Attributions and references',
    group: 'Design',
    summary: 'Keep a list of where the pictures, sounds, text and data came from and what the project draws on, link entries to assets, and choose whether learners get a Credits button.',
    keywords: 'attributions references credits citations sources licence license copyright creative commons cc by cc0 public domain permission creator author year bibliography credit button acknowledgements assets no attribution',
    body: `Most projects use something somebody else made: a photograph, a sound, a passage of text, a data set, a font or a script. Many licences ask for a credit when you do, and a good course also says what it draws on. The **Attributions** tab (bottom panel) is where you keep that list. It is optional: nothing in the project needs it, and a project that never uses it carries nothing extra.

## Adding entries
Press **Add entry** and fill in what you know. Everything except the kind can stay empty while you gather it.

| Field | What goes in it |
|---|---|
| Kind | **Image**, **Audio or video**, **Text**, **Data**, **Software**, **Other**, or **Reference** for a book, article or page the project draws on rather than something it contains |
| Title | The name of the work, or what it is (*Sunset over the bay*, *Chapter 4*) |
| Creator | Who made it: a person, a studio, an agency |
| Year | When it was made or published. Any text works: *2019*, *2019-2021*, *n.d.* |
| Source link | Where it can be found. A web address becomes a link learners can open in a new tab. Anything else (a page number, a shelf mark) shows as plain text |
| Licence | The terms, in your own words. **Suggestions** offers the common ones (CC BY 4.0, CC BY-SA 4.0, CC BY-NC 4.0, CC0, Public domain, All rights reserved, Used with permission), and you can type anything else |
| Notes | For you only: who gave permission, when it expires, where the original is. They never reach learners and are left out of exported and shared pages |
| Files | The project assets this entry covers. **Link a file…** lists the Assets panel's files |

Under each entry you see the citation as learners will see it, for example: *Jane Smith (2021). Sunset over the bay [Image]. Licence: CC BY 4.0.* followed by the link. With no creator the title leads and the year follows it. An entry with no title, no creator and no link is not shown to learners.

Use the arrows to reorder entries and the bin to delete one. **Copy as text** puts every entry on its own line on the clipboard, ready to paste into a document or a course page.

## Which files have no credit yet
Link each entry to the files it covers. Once the list has entries, the [Assets](assets) panel marks every file that no entry covers (**no attribution** in the details view, a **No attribution** tag on a thumbnail) and says how many there are. **Add for files without one** in this tab makes one entry for each of them, named after the file, for you to fill in. Deleting a file takes it off the entries that listed it.

## Showing it to learners
- **Show a Credits button to learners** adds a small, quiet **Credits** button in the bottom left corner of the page. It sits inside the page, so when the page does not fill the player (a wide page in a tall frame) it stays on the page and never out in the empty space round it. It opens a dialog with the list as readable citations, under the heading you choose (the default is *Credits and references*). Links open in a new tab. It works from the keyboard: the dialog takes focus, <kbd>Tab</kbd> stays inside it, <kbd>Esc</kbd> or **Close** shuts it and focus goes back to the button. It also works on a shared link, where the page runs in its sandbox.
- **Keep the list in exported and shared pages** puts the list (without your notes) into pages you download or share even when there is no button, for anyone who reads the page's data. While the button is on this is always the case, since the button needs the list.
- With both off, the list is your own record. It stays in the editor, in the project file (**Export** as \`.ixp\` or JSON) and in templates made from the project, notes included, and the pages you export and share carry none of it.

The same two settings are in the **Credits** section of the project settings (see [Project settings](project-settings)). Preview shows the button when it is on.

## A Credits button of your own
The automatic button has one fixed place. To put Credits where it suits the page, draw a small button or link, give it an **On pointer** click and wire that to **Open credits** (Navigation, in the Interactions tab). It opens the same list, with the same keyboard behaviour, and focus goes back to your button when the list closes. A page that has an **Open credits** node does not also get the automatic button, so there are never two. Pages without one still get it while the setting is on, and the list is kept in exported pages whenever a page opens it. With no entries yet, the list says no credits have been added. Every starter on the Templates tab comes with one of these on its first page: see [Branded starter packs](branded-starters).

## Working together
The list is part of the project, so people editing it live see each other's changes like any other edit, and undo covers it.

Copyright reporting for a course is run at course level, and this tab does not replace it. It is the place to keep the facts while you work.`,
  },
  {
    id: 'icons',
    title: 'Icons',
    group: 'Design',
    summary: 'The Toolbox\'s own icons (tick, bell, speech bubble, arrows and more) as vector layers in a theme colour.',
    keywords: 'icon icons symbol tick check cross arrow bell heart speech bubble clock calendar sticker toolbox icon set vector',
    body: `The **Icons** tab (beside Layers and Assets) holds the icons the Toolbox already puts on StudyDesk pages: its Icon Set, 24 icons, and the chevron its buttons use. There is no other icon set, so a page made here and a page made in the Toolbox look alike.

- **Search** by plain words: *bell*, *tick*, *speech bubble*, *clock*, *arrow*, *heart*. The icon's own name matches first, then the other words people use for it.
- **Pick a colour** first: one of the Toolbox's theme colours (Gold, Orange, Green, Blue, Purple, Charcoal) for the ring, or **Follow theme**, which paints the icon with the project's colour tokens (the ring in the button colour, the icon in the text colour) so it changes when the theme does. A project with themes starts on **Follow theme**; one without starts on the Toolbox's gold.
- **Click an icon** (or press <kbd>Enter</kbd> on it) to add it to the middle of the artboard, 96 pixels across. Resize it like any layer.

An icon arrives as a group named for it (*Bell icon*) holding two path layers, **Ring** and **Icon**. They are ordinary vector layers, so select one and change its colour, switch it to a token from the colour picker's Tokens tab, or edit its points. The group is marked **decorative**, like the icons the Toolbox inserts, because an icon usually sits beside text that says the same thing. If an icon stands alone and means something, untick that in **Accessibility** and give it a text alternative.

The icons come with the editor and only load when you first open the tab. They are copies of the Toolbox's own icons, so if the Toolbox's icons change, the copies need refreshing by whoever maintains the editor.`,
  },
  {
    id: 'images-media',
    title: 'Images, video and audio',
    group: 'Design',
    summary: 'Adding files, the Assets panel, cropping a picture in its frame, and 9-slice scaling for images.',
    keywords: 'image picture photo svg video audio sound mp3 upload drop paste asset nine slice 9-slice n-slice crop reposition zoom focal point face frame',
    body: `Drop files on the canvas, paste them, or use the **Image** tool. SVG files become editable vector layers; other images become image layers. Video files become video layers; audio files are stored as assets for the **Play sound** action.

Pictures dropped or pasted onto an artboard are scaled to fit (up to 600 px for images and 640 px for video) and centred where you dropped them. The **Photography Catalogue** button in the tool bar's Media group finds a photo in the suite's library instead: see [The Photography Catalogue](media-catalogue). Every file is also kept in the project's **Assets** panel: see [The Assets panel](assets) for thumbnails, details, checking several at once and deleting.

## Image settings
**Fit** (cover, contain, stretch), corner radius, and:

### Cropping a picture
Put a photo in a 300 by 200 frame and the face may be cut off. **Crop** moves and zooms the picture inside its frame without touching the file (the original stays in Assets), so **Fit** still decides how it starts out.

- **Double-click** the picture, press <kbd>Enter</kbd> on it, use **Crop picture…** in its settings, or right-click and choose **Crop picture**.
- **Drag** inside the frame to move the picture. **Scroll** over it to zoom under the pointer, or pull a corner, or press <kbd>+</kbd> and <kbd>-</kbd>. The arrow keys nudge (<kbd>Shift</kbd> for 10 pixels).
- <kbd>Enter</kbd>, <kbd>Escape</kbd>, **Done**, or a click outside the frame finishes. **Reset** (or <kbd>0</kbd>) puts the picture back as **Fit** draws it. Each drag is one undo step.
- The settings have the same three numbers: **Zoom** (100% is as **Fit** draws it, 200% shows the middle quarter) and **Picture X** and **Picture Y**, how far it is moved as percents of the frame. The picture always keeps covering the frame, so no empty edge shows.

The crop belongs to the layer, not the file, and the frame (with its corner radius) clips whatever sticks out. A few things ignore it:
- A 9-slice picture or a mesh ignores the crop. A shader filter reads it.
- The Lottie export shows the whole picture (it lists that in its notes).
- Older files and players show the picture uncropped.

### A QR code
An image layer can be a **QR code** instead of a picture: choose **QR code from text** at the top of its **Image** list, or **Add QR code** from the command palette. Type what it carries under **QR code of**, usually a link. It's written like a text layer, so \`https://example.com/?id={userId}\` puts the viewer's own value in, and \`{item.link}\` gives each copy in a list its own code. The code is drawn as the page plays, so it changes when the values do.

- **Error correction** is how much of the code can be covered or scuffed and still scan. **Medium** suits a screen. Pick **High** or **Highest** for a printed poster, or when a logo sits over the middle.
- **Squares** and **Background** are its colours. Keep dark squares on a light background: plenty of phone cameras can't read light on dark.
- Keep it to a link. A long paragraph makes a dense code that phones struggle with, and the inspector says so past about 1200 characters.
- Give it a text alternative that says where it goes ("QR code for the course survey"). A screen reader can't scan it.

### 9-slice scaling
Turn on **9-slice** and set the four insets (in image pixels). The corners keep their size and the edges and middle stretch, so a rounded panel or button image can be resized without distortion. **Fill edges** chooses between *Stretch* and *Tile*: with *Tile* the edges and middle repeat the picture at its own size instead of stretching.


### Zoom and the focal spot
The same crop, from the picture's settings, when you'd rather point than drag. Under **Crop** in the **Image** section:

- **Focal spot** is a small picture of the whole photo. **Click the part that matters most** (a face, a label on a diagram) and that part moves to the middle of the frame. The dot marks it, and the bright outline is the part the frame shows. Drag the dot, or use the arrow keys with <kbd>Shift</kbd> for bigger steps.
- **Zoom** is a slider. It brings the picture closer about the focal spot, so what you chose stays in the middle while it grows. The number under it is the same zoom, to type.

**Good to know:** the frame is never left uncovered, so the spot goes as far towards the middle as the picture can move. With no zoom, a picture only moves the way it overflows its frame: a wide photo in a square frame moves left and right. Zoom in a little and it can move both ways.

### Swap a picture
To show a different picture in the same place, right-click the picture and open **Swap picture**. It asks where the new one comes from:

- **One already in this project…** opens the project's pictures as a grid. Click one. The one showing now is marked.
- **From the Photography Catalogue…** opens the photo library. Pick a photo and press **Insert**. It's linked, not copied, like any other catalogue photo.
- **Upload a new one…** opens your computer's file picker. The picture is added to **Assets** and shown in the layer.

The layer keeps its place, its size, its corners, and every interaction and keyframe on it. Only the **crop** goes, since it was framed for the old picture, and you're asked for a new description, because the old one described the old picture. One undo puts the old picture back.

This changes one layer. To change a picture **everywhere** it's used, use **Replace file…** on it in Assets instead.

## Video
Autoplay, loop, muted, controls and fit. Most browsers only autoplay muted video.

### YouTube, Vimeo and Panopto
Paste the video's link (the address you'd share, or the site's embed code) into **Video site link** and the site's own player goes on the layer, wherever you put it and at its size. **Control video**, the **Playing**, **Playback position**, **Length** and **Ended** bindings, cue points and **Hold paused** all work on it as on a file, so a question can pause a YouTube clip at 1:30.

**Good to know:**
- It plays in Preview, share links, StudyDesk and the single HTML file. On the canvas it's a panel naming the video.
- Panopto plays, but it can't be told to play, pause or seek, or say what it's doing, so nodes and bindings don't reach it.
- The site's player sits on top of the project where the layer is, so anything you draw over it (a dialog, a sticker) is hidden behind it while it shows.
- Speed buttons, frame step, captions you add and descriptions are for video files. YouTube and Vimeo have their own captions in their controls.

### Poster, and a video with nothing to play
**Poster** is a picture shown before the video plays. It also stays up the whole time when the file is sound only (choose a sound in the **Video** list and the layer becomes a player with the browser's own controls, speed and captions), under the controls. It counts in the download size and goes with exports. A video with no file or address shows a grey **Choose a video** panel while you edit; learners see a plain grey box, or the words in **Text when empty**. The accessibility check warns about a video with nothing to play, so it gets filled in or deleted before you share.

### Cue points and chapters
A **cue** is a named point on the video, in seconds. **Add a cue** puts one on. When the video plays across a cue, the **When a video reaches a cue point** event fires (also called **On video cue**). It tells you the cue's name, time and place in the list (\`event.name\`, \`event.time\`, \`event.index\`).

- Tick **Pause the video here** on a cue and the video has already paused when the event fires, so a question can appear. Play on with a [Control video](interaction-nodes#control-video) node when it is answered.
- To keep the video paused until something happens, bind the layer's **Hold paused** to something like \`!answered\`. While it is true, the video can't be started, even from its own controls.
- Jumping past a cue (dragging the bar, a chapter, a **Control video** seek) fires nothing, and jumping back arms it again. You never need to keep count of which questions were asked.

**Chapters** are named sections of the video. The video's own controls list them in browsers that show chapters. The **Chapter showing** binding says which one the video is in (1 is the first, 0 is before it), and \`self.chapters\` and \`layer("Clip").chapters\` give the list to formulas.

### Speed and frame step
**Speed** sets how fast the video plays: 1 is normal, 0.5 is half speed, 2 is double. The pitch stays where it was, so slowed speech still sounds like the speaker.

- Tick **Speed buttons** to put Slower, a speed readout (press it to go back to normal) and Faster over the video for the viewer.
- Tick **Frame step** for Back and Forward one frame buttons (the video pauses first). Set **Frames per second** to the video's own rate (most are 24, 25 or 30) so a step is one real frame.
- Everything is a real button, so <kbd>Tab</kbd> and <kbd>Enter</kbd> or <kbd>Space</kbd> work. With focus on the video or the buttons, <kbd>,</kbd> and <kbd>.</kbd> step a frame and <kbd>&lt;</kbd> and <kbd>&gt;</kbd> change the speed.

To drive it from the project, use a **Playback speed** [data binding](bindings) (it goes both ways, so a variable shows the speed the viewer chose and can set it too), or the [Control video](interaction-nodes#control-video) node. That node can play, pause, play or pause, go to a time, skip forward or back, step a frame, set the speed, or move to the next speed up or down. In an expression, \`layer("Clip").rate\` is the speed it is playing at right now.

## Video playback in variables
Add a [data binding](bindings) on the video layer and pick what to watch: **Playback position (s)**, **Playing**, **Playback speed**, **Length (s)**, **Ended**, **Chapter showing** (read only) or **Hold paused**. Then pick which way it goes.

- **Out** keeps a variable up to date with the video. Show the time in text (\`{videoTime} s\`), or bind a progress bar's width to \`videoTime / videoLength\`.
- **Both** lets the variable drive the video too. Set the position variable from a slider, a **Change a value or counter** node or a script and the video jumps there. Set **Playing** to false and it pauses.
- **In** drives it from a formula. To scrub the video with a dragged knob, bind the knob's **X** out to \`knobX\`, **Length (s)** out to \`videoLength\`, and **Playback position (s)** in to \`remap(knobX, 0, artboard.width - layer('Knob').width, 0, videoLength, true)\`. For the position as a percentage, use \`remap(knobX, 0, artboard.width - layer('Knob').width, 0, 100, true)\` (in a text layer, or another binding).

Positions are to the hundredth of a second. They work in Preview and in exports, not on the editing canvas, where the video doesn't play.`,
  },
  {
    id: 'groups-frames',
    title: 'Groups and frames',
    group: 'Design',
    summary: 'Grouping layers, frames that clip and lay out, masks, solo groups, draw order and scrolling frames.',
    keywords: 'group frame container clip mask masking clipping solo state switch draw order z-order nest focus scroll scrollable overflow',
    body: `- A **group** (<kbd>Ctrl</kbd>+<kbd>G</kbd>) moves, scales and animates its layers together. Its box stays around its layers: move, resize, add or remove one and the group's box follows (nothing moves on the canvas, and keys on the layers' positions are adjusted to match). Untick **Size to contents** in the Group section to keep a box you set yourself. A rotated or scaled group, and a repeater, keep the box they have, since refitting would move the point they turn around.
- A **frame** (<kbd>F</kbd>) is a box with its own fill, stroke and corner radius. It can **clip** its contents and can use [auto layout](auto-layout).

Press <kbd>Enter</kbd> on a group or frame to work inside it; <kbd>Escape</kbd> goes back out.

## Masks
Tick **Use as mask** on a shape or group and it clips the layers above it in the same group, up to the next mask, so they only show inside its outline (the way masks work in most design tools). A group masks with the shapes inside it. A picture used as a mask clips by its transparency (so a cut-out PNG works as a stencil), as long as it is stretched to its box (fit *fill*) and only moved or scaled. The mask itself is not drawn in the player; on the canvas it shows as a faint ghost so you can still pick it. Hide the mask layer to turn the clipping off. To clip just one layer, put the mask and that layer together in their own group.

**Mask mode** (shown once *Use as mask* is on) chooses how the mask's coverage is worked out. *Alpha* (the default) shows the layers where the mask has shapes. *Inverted* shows them everywhere the mask has none, a hole where the shapes are. *Luminance* shows them as brightly as the mask's painted shapes are: white lets everything through, black nothing, a grey, a gradient or a half-transparent shape part-way (a picture counts as the picture itself). *Inverted luminance* is the opposite of that. The inverted and luminance modes are drawn with an SVG mask, so they are not limited to the layer's box (and a picture works by its pixels in them); the plain alpha mode is the crisp clip path.

## Solo groups
Tick **Solo** on a group or frame and it shows only one child at a time, the one chosen under **Active child**. Use it for states of a character or a button: build each state as a child, then switch between them. The active child can be keyed on a timeline (a step change, like a cut) or set from interactions with **Change a layer's setting** and the property *Solo: active child*, whose value can be a quoted layer name such as \`"Happy"\`. Children that are not active take no room in auto layout.

## Draw order
A group's **Draw order** section lists its children front to back with arrows to move them. With **Record** on, or with the diamond, a change becomes a keyframe on the *Draw order (children)* property, so layers can pass in front of and behind each other during an animation. Keys always step from one order to the next. Layers you do not list keep their place. From interactions or scripts, set **Draw order (children)** to a list of layer names, back to front (scripts call this setting \`drawOrder\`).

## Scrolling frames
Set a frame's **Overflow** to *Scroll vertically*, *Scroll horizontally* or *Scroll both*. Content beyond the frame can then be scrolled with the wheel, a trackpad or touch in the player, like a scrollable panel. A **When scrolled** event set to *Is scrolled* fires as it scrolls, with \`event.scrollTop\`, \`event.scrollLeft\` and \`event.progress\` (0 to 1). In the editor the frame stays still so you can edit it; scroll it in Preview.`,
  },
  {
    id: 'auto-layout',
    title: 'Auto layout',
    group: 'Design',
    summary: 'Frames that arrange their children in rows, columns, grids or stacks, with fill, hug and percent sizes, grow, margins and aspect ratios.',
    keywords: 'flex flexbox grid row column stack gap padding justify align wrap hug fill percent absolute responsive grow basis aspect ratio margin auto cell span layout item min max width height limit smallest largest cap clamp',
    body: `Turn on **Auto layout** on a frame and its children are placed for you, like CSS flexbox.

| Setting | Meaning |
|---|---|
| Direction | Row (left to right) or column (top to bottom) |
| Gap | Space between children, in px or a percent |
| Padding | Space inside the frame's edges (top, right, bottom, left), in px or a percent |
| Justify | Where children sit along the direction: start, centre, end, space between |
| Align | Across the direction: start, centre, end, stretch |
| Wrap | Start a new row/column when one is full (row or column layouts; a grid has no wrap). **Line gap** (shown while Wrap is ticked) is the space between the wrapped rows, or columns in a column layout. It starts out equal to Gap; type a different number to separate the rows more or less than the items in them |
| Hug width / height | The frame shrinks or grows to fit its children |
| Layout | *Row or column* (above), *Grid* or *Stack*: see [Grids and stacks](#grids-and-stacks) below |

A **hidden** layer takes no space in the frame, in the editor and in the player: hide one and the others close up over the gap it left, show it and they make room again.

![A frame whose Wrap is ticked: the nine cards fill a row, then continue on the next. Gap is 12 between cards and Line gap is 40 between the rows.](help/line-gap.png)

![Changing Line gap and Gap: the rows move apart and the cards spread or regroup.](help/line-gap.mp4)

## Percent padding, margin and gap
Every padding, gap and margin field takes **px** (the default) or a **percent**. Type \`10%\` (or \`10px\` to go back), or press the small **px / %** button at the right of the field; pressing it keeps the size the value comes to now, so 20 px in a 400 px wide frame turns into 5%. Each side can have its own unit.

A percent is worked out again on every layout, so it follows the frame as it is resized or the page changes size. It is a share of a **width**, on both axes (the way CSS and Rive do it, so a 10% padding is the same all the way round):

- **Padding and gap**: the inner width of the auto-layout frame this one sits in, or this frame's own width when it is not in one (the artboard's top layout, for one).
- **Margin**: the inner width of the frame that lays the layer out.

![The Auto layout section of a frame with the Gap switched to a percent: the small button at the right of the field says % and shows px again when pressed.](help/layout-percent.png)

A frame that hugs its width measures a percent against the width it had before the layout ran, so it settles in a pass or two rather than chasing itself. Percent **sizes** of a layer are separate (see *Percent* under child sizing); a track in a grid can be a percent too.

## Size limits
**Min W**, **Max W**, **Min H** and **Max H** hold the frame's own size, whoever decides it: hugging its content, filling its parent, or being stretched by it. Leave one empty for no limit.

A box that grows with its text but never gets wider than 480 is **Hug width** on with **Max W** 480. A sidebar that fills what's left but never gets narrower than 240 is **Min W** 240. If you set a min above a max the min wins, so a frame is never given a negative size.

## Grids and stacks
Set **Layout** to **Grid** to put the children in the cells of a table instead of along a line, or to **Stack** to put them all on top of each other.

- **Columns** and **Rows** list the size of each track, separated by spaces, like \`100px 25% 1fr auto\`. A track is a size in px (a bare number is px too), a percent of the frame's inner size, \`fr\` (a share of what is left once the other tracks are taken, so \`1fr 2fr\` gives the second twice the first), or \`auto\` (as big as the biggest thing in it). Rows past the ones you list are \`auto\`, so an empty **Rows** box makes a row for every line of children. What you type stays as you typed it until you leave the box or press Enter, then it is tidied (\`120 1fr\` becomes \`120px 1fr\`). If a word is not a size the box says which one and saves nothing yet, so fix it or press Escape to put back what was saved. With no columns listed there is one column; a frame that hugs its width has \`%\` and \`fr\` tracks only as big as what is in them.
- **Column gap** and **Row gap** are the spaces between tracks. (A grid has no **Wrap** or **Direction**: children fill the cells in layer order, left to right and then down, unless a child is given its own cell in **Layout item**.)
- **Cell alignment** is a 3x3 picker. A child smaller than its cell sits where you click: the top left corner, the centre, the bottom right and so on. A child set to **Fill** stretches to the whole cell instead.
- **Justify content** (*Start*, *Centre*, *Space between*) and **Align content** (*Start*, *Centre*) place the tracks when they don't add up to the frame's size, for example fixed-size tracks in a larger frame.
- A **stack** has no tracks: every child goes in one cell as big as the frame. There the picker is called **Stack position** and says where the children sit in the frame (in the picture, the pink tag sits in the bottom right of the stack); a child set to **Fill** covers the frame. Going back from Stack to Grid finds the tracks you had.

![A grid of 100px, 25%, 1fr and auto columns with the cell alignment picker at the centre, and a stack below it with its position at the bottom right.](help/grid-layout.png)

![Editing the columns, then moving the 3x3 picker: the tiles shift inside their cells. Then the stack's picker moves the badge around the photo.](help/grid-layout.mp4)

## Child sizing
Select a child of an auto-layout frame and its **Layout item** section says how it sits in the frame; it sits right under the first section of the Inspector. Only the settings that frame's kind of layout reads are shown (a stack has no margins, wrapping or aspect, for example). With several children selected (from the same frame), a change applies to all of them, and a field shows *Mixed* where they differ. Select layers from different kinds of layout and the section only tells you so.

![The Layout item section for the orange card: Fill width and fixed height, grow 2 from a zero basis. The dark button at the top right is pushed there by an auto margin.](help/layout-item.png)

![Ticking Auto margin: Left on the button pushes it to the end of the toolbar. Then changing Grow on a card changes how much of the free room it takes.](help/layout-item.mp4)

- **Position**: *In flow* (laid out with its siblings), *Absolute* (placed by **Inset** from the frame's edges, e.g. pinned to the bottom right; leave a side empty (*auto*) to leave that edge free, and set left and right, or top and bottom, to stretch a layer that isn't fixed size) or *Ignore* (keeps its own x/y and takes no room, and has no sizing fields). While a layer is *In flow* or *Absolute*, its **X** and **Y** in the Inspector are greyed out and a line says which frame places it: set *Ignore* to place it yourself.
- **W** and **H** (width and height):
  - *Fixed*: its own size.
  - *Hug*: fits its own contents (frames and text).
  - *Fill*: along a row or column, shares the frame's free space with the other fill children; across it, stretches; in a grid, fills its cell.
  - *Percent*: a share of the frame's inner size (of the cell, in a grid). Where the frame hugs that size, the frame is as big as everything else needs, and the percent layer then takes its share of that.
- **Grow** and **Basis** (row and column, on the axis the frame runs along, for a *Fill* layer): a fill layer starts from its basis (*Zero*, *Pixels*, *Percent* of the frame, or *Content*: as big as what is inside it), and the free space is shared on top of it by grow (default 1; 0 takes none). Layers that are over the line shrink in proportion to their basis. A wrapping line breaks at each fill layer's basis (zero when it has none), not at the size it was left with by the last layout.
- **Aspect** (width over height, like 1.78): when one side hugs and the other is known, the hugging side follows the ratio instead of its content. The field shows up once a ratio is set or exactly one side is *Hug* (in a grid: the height); *From size* takes the ratio from the layer's current size, and 0 clears it. **Derive** chooses between *Either side* and *Height only* (the width then keeps hugging). In a grid only the height is derived.
- **Wrap text** (text in a row or column): a text that hugs its width (Sizing set to *Auto width*; the section says so when it isn't) wraps at the room its frame offers, and then shrinks to its widest line.
- **Column**, **Row**, **Col span**, **Row span** (grid): which cell it starts in (1 is the first, negative counts back from the last, 0 takes the next free cell) and how many tracks it covers. Layers without a cell fill the free cells in order.
- **Margin** around it (top, right, bottom, left), in a row, column or grid, in px or a percent of the frame's inner width (see [Percent padding, margin and gap](#percent-padding-margin-and-gap)). In a row or column, **Auto margin** on a side makes that side take the free room of the line, split equally between the auto sides: it pushes a layer to the end or centres it, ahead of Justify. Across the line, auto on both sides centres the layer and on one side pushes it to the other edge.

These settings are not keyframed: they are part of the layout, not of an animation. Animate a layer's size or position with a timeline, or change the frame's layout from an action.

Layout is worked out again whenever something changes, in the editor and in the player, so repeated lists and text that changes length reflow by themselves.

## Animate changes
Turn on **Animate changes** in the frame's Auto layout section and, while the project plays (Preview and the published player), children glide to their new place instead of jumping. It covers layers shown or hidden, a solo or draw order switching, text changing length, a list gaining or losing items, the frame being resized, and direction, gap, padding or alignment being set by an action.

| Setting | Meaning |
|---|---|
| Duration | How long a glide takes, in milliseconds |
| Easing | A preset, or *Custom* to drag the curve's handles |
| Enter | How a layer looks as it appears (a layer shown, or a new list item): *None*, *Fade*, *Scale* (grows from nothing) or *Fade and scale* (from 80%) |
| Exit | How a layer looks as it goes (hidden, or a list item removed): it fades or shrinks where it was, then goes. Until it has gone it keeps its place in the layout, so the layers around it stay put and a frame that hugs its content keeps its size; then they glide together |
| Keep its place while leaving | Shows when **Exit** is set, and starts on. Untick it and the others move at once while the leaving layer fades where it was, so a frame that clips its content folds shut over it. That is how an accordion's section closes |

- A frame that hugs its content on an axis glides its own size along with its children when the content changes size (a layer shown or hidden, a list gaining or losing items).
- If a layer returns while it is still leaving, it fades back in from where it had got to and nothing moves. A layer that appears while another is still leaving waits until the layout is released. A solo swaps its layers at once with no hold.
- **Timelines win.** If a timeline or an *Animate a layer's setting* action is moving a layer's x, y, width or height, the frame follows it exactly rather than gliding behind it, and a property a timeline has a track on is never glided.
- Text that sizes itself changes size at once (its position still glides), and layers set to *Ignore* are not moved by layout so they don't glide.
- The editor canvas always snaps, so you can design without things moving. Scrubbing a timeline snaps too.
- With **Respect reduced motion** on in Project settings, viewers who ask for less motion see everything snap.`,
  },
  {
    id: 'arrange',
    title: 'Align, arrange and combine',
    group: 'Design',
    summary: 'Align and distribute, layer order, and boolean shape operations.',
    keywords: 'align distribute center order front back boolean union subtract intersect exclude combine snap',
    body: `## Align and distribute
With several layers selected, the bar at the top of the inspector aligns their edges or centres, and distributes three or more evenly. With one layer selected it aligns to the parent.

## Snapping
Things snap while you drag. The **Snap** button on the tool bar opens the choices: **Grid**, **Artboard** (edges and centre), **Layers** (other layers' edges and centres), **Guides**, **Spacing** (equal gaps), **Pixels** and **Points**, and a **Snapping** switch for all of them. Lines in a colour for each kind show what snapped and a chip in the corner names it. Hold <kbd>Ctrl</kbd> to drag without snapping. See [The grid and snapping](grid). Rulers (<kbd>Shift</kbd>+<kbd>R</kbd>) show positions: drag **down** out of the top ruler for a horizontal guide and **right** out of the left ruler for a vertical one, and layers snap to it. A new guide goes on whichever page you drag it over, so there's no need to pick the page first; that page becomes the open one. To remove a guide, drag it off the page (or back onto the ruler) and let go: while it's out there it stays put, faded, with a note saying **Let go to remove this guide**, and bringing it back onto the page keeps it. A guide can be for every page or for one page only: see [Rulers and guides](canvas#rulers-and-guides).

## Order
<kbd>]</kbd> and <kbd>[</kbd> move a layer up and down; add <kbd>Ctrl</kbd> to go to the top or bottom. Or drag in the Layers panel.

## Boolean operations
Select two or more shapes and press **Union**, **Subtract**, **Intersect** or **Exclude** in the Inspector (the four buttons in the shape section), or right-click and choose **Combine shapes**. *Subtract* takes the other shapes away from the bottom-most one. The result is a single path, and the originals are replaced.

## Pages
Several pages can be aligned, distributed, tidied and grouped together: see [Pages](artboards#selecting-several-pages).`,
  },
  {
    id: 'grid',
    title: 'The grid and snapping',
    group: 'Design',
    summary: 'The Snap menu (grid, artboard, layers, guides, spacing, pixels, points), the grid and its size, a grid of one artboard\'s own, and what snaps.',
    keywords: 'grid snap snapping size subdivisions cells pixels nudge align magnet guides override targets artboard layers spacing equal gaps points anchors distance menu master switch rulers',
    body: `The grid is a set of lines measured from each artboard's top left corner. **Show grid** draws it on the canvas, and **Snap to grid** makes things land on it. They are separate: snapping works whether or not the grid is showing.

## The Snap menu
The **Snap** button on the tool bar (the magnet) opens a menu that stays open while you tick several things. The same choices are in the canvas right-click menu (under **Snapping**) and in **Preferences**. They are yours, kept with your account.
- **Snapping** is the master switch. Switch it off and nothing snaps, but your ticks are kept for when you switch it back on. Ticking a target while it is off switches it on.
- **Grid**: land on the grid lines (this is Snap to grid: <kbd>Ctrl</kbd>+<kbd>'</kbd> ticks and unticks it). Off to begin with.
- **Artboard**: the artboard's edges and centre. Moving an artboard on the canvas, it goes to the other artboards' edges and centres.
- **Layers**: the edges and centres of other layers. By default it means the layers beside the one you drag (the same parent); tick **Layers: all, not just siblings** to reach every layer on the artboard.
- **Guides**: guides made from the rulers: a universal guide is an endless line and snaps layers on every page it crosses, an attached guide is a short line and snaps layers on its own page. See [Rulers and guides](canvas#rulers-and-guides).
- **Spacing** (equal gaps): drag a layer beside two that have a gap between them and it snaps to the same gap (or centres between them), and the distances show as orange measures. It only works while moving layers.
- **Pixels** (whole pixels): positions and sizes land on whole pixels. Untick it to let a layer sit between pixels.
- **Points** (path points): the anchor points of paths and the joints of bones. The pen, and dragging a path point, snap to them: a ring shows the one it caught. Off to begin with.
- **Snap distance**: how close (2 to 24 screen pixels, 6 to begin with) something has to be. It is in screen pixels, so zooming in makes it finer.

Artboard, Layers, Guides and Pixels are on to begin with, which is how snapping behaved before the menu. Show grid, Spacing and Points are off.

## What snapped
The nearest target inside the snap distance wins. A line in the target's colour runs across the artboard, and a chip in the corner says "Snapped to Layers" (or Artboard, Guides, Spacing, Points, Grid). The grid always has a line within half a cell, so it only takes over when nothing else is as close; if a layer's edge is as close as the grid line, the layer wins. Hold <kbd>Ctrl</kbd> (<kbd>Cmd</kbd> on a Mac) while dragging to skip every target for that drag.

## The grid
- The **Show grid** button on the tool bar (beside Snap) draws it; <kbd>Shift</kbd>+<kbd>G</kbd> shows or hides it. Snapping to the grid works whether or not it is showing.
- Right-click an empty part of the canvas for **Show grid**, **Snapping** and **Grid size**, or open **Preferences**, which has a **Canvas** block with the same settings.
- While **Grid** is ticked a gold chip in the corner of the canvas says so with the size; click it to change the size or open the snapping choices.
- The grid buttons live on the **Tools** rail. Drag its **Tools** title over the left, right, bottom or top edge of the canvas to dock it there (see [The editor at a glance](interface)).

## Size and stronger lines
**Grid size** is the width of one cell in pixels: pick 1, 2, 4, 5, 8, 10, 12, 16, 20, 24, 32, 48, 50 or 64, or choose **Custom…** for anything from 1 to 512. **Stronger line every** draws every Nth line heavier (4 by default; 1 draws them all alike). They are yours, kept with your account, and the size shows in the chip while snapping is on.

## A grid for one artboard
A 1920 wide slide and a 375 wide phone page want different grids. Right-click a page (its empty area) and open **Grid for this page** to give it its own size and stronger line, or **My default** to go back to yours. It is saved in the project, so people editing with you see it, and it is never exported.

## What snaps
Moving layers, resizing them, drawing new shapes (and artboards), moving artboards, placing pen points, dragging a path's points, and the arrow keys. A moved or resized layer's edges (a rotated layer's outer bounds) land on a grid line. The other targets work with it: if another layer's edge or centre or a ruler guide is as close as the grid line, or closer, that wins and shows its line. Hold <kbd>Ctrl</kbd> (<kbd>Cmd</kbd> on a Mac) while dragging to skip all snapping.

The arrow keys step to the next grid line in that direction (a layer that is off the grid goes to its nearest line first). <kbd>Shift</kbd> + arrow goes a stronger line at a time, or ten cells when stronger lines are off. <kbd>Ctrl</kbd> + arrow nudges by 1 px or 10 px as usual.

## What it doesn't do
The grid is never in **Preview**, in exports, in share links or in pictures of the artboard: it is only on the editor's canvas. Spacing only measures when moving layers (not resizing or drawing), and the arrow keys only use the grid and whole pixels.`,
  },
  {
    id: 'media-catalogue',
    title: 'The Photography Catalogue',
    group: 'Design',
    summary: 'Put a photo from the suite\'s Photography Catalogue on an artboard, and how it is saved and exported.',
    keywords: 'media catalogue photography catalogue photo photography gallery library insert picture image studydesk',
    icon: 'catalogue',
    body: `The **Photography Catalogue** button, in the tool bar's **Media** group (open the group if it is folded) with the same icon as the catalogue button in StudyDesk's editor, opens the suite's photo library in a window over the editor. Search or browse, open a photo, and press **Insert**: the window closes and the photo is on the open artboard as an image layer, centred and scaled to fit (up to 600 px). Close the window without inserting with its **×**, <kbd>Esc</kbd> or the catalogue's own close button. If you open it with a picture layer that came from the catalogue selected, it opens where that photo was found.

Where the older photo gallery still answers at that address (StudyDesk's live site, until it moves to the new Photography Catalogue), the button opens that one instead, and it works the same way: open a photo and press its insert button. It doesn't remember where a photo was found, so it always opens at the start.

## How it is stored
The picture is **linked, not copied**: the layer points at the photo's address in the catalogue. The Assets panel shows it like any picture. Saving, share links, review links, Preview and embeds keep the link, so they stay small and follow the catalogue. The same photo inserted twice is one asset.

On the canvas, a page you aren't working on is drawn as a picture of itself to keep the editor quick, and its catalogue photos are in that picture like everything else. If a photo can't be reached just then, that page simply stays drawn live, so you never see a page with its photos missing.

## Exporting
Files that must work without a network fetch the picture when they are made and put it inside:
- **Download** the single-file page: the picture is embedded as data, and the address and where it was found in the catalogue are left out.
- **Download** the package (\`.ixp\`): the picture is stored under \`assets/\` with the others.

If the catalogue can't be reached or doesn't answer when one of these is made, a message lists which pictures and why. The file is still made, **without** those pictures (their layers show nothing) rather than with a link that might not work for whoever opens it. Fix the connection and export again. The JSON export keeps the links as they are.

Photos in the catalogue have their own terms of use. Check them before you publish a project that uses one, and credit them in [Attributions and references](attributions) where they ask for it.`,
  },
  {
    id: 'responsive',
    title: 'Responsive artboards',
    group: 'Design',
    summary: 'Variants of an artboard for narrow and wide pages: the player picks one by the width of its box and switches live, keeping what the viewer has done.',
    keywords: 'responsive variant variants mobile phone tablet desktop breakpoint width container media query narrow wide switch resize layout set page width slider adaptive',
    body: `A diagram that reads well at 900 px often needs another arrangement at 360 px. A **responsive set** is an artboard and its **variants**: whole artboards of their own, each shown from a **breakpoint** (a minimum width) up. The player measures the box it is in, shows the member that fits, and switches as the box is resized or the phone is turned. Nothing has to be wired: the set is the wiring.

## Quick start: a phone version
1. Select an artboard (click its name above it on the canvas) and open **Responsive** in the Inspector.
2. Click **Add narrow variant**. You get a copy, 360 px wide, to the right on the canvas. The original becomes the **base** and is shown from about 70% of its own width, at most **600 px** (**560 px** for an 800 px page); the copy is shown below that. Change the **from** width to suit.
3. Rearrange the copy for a narrow page: move, resize and restyle its layers. Its timelines and interactions are its own copies too, so change them if the phone needs something different.
4. Click **Preview**. A **Page width** slider appears under the top bar, with the breakpoint marked. Drag it across 600 and the player switches artboard while it runs.

![The Responsive section, with a base artboard and its narrow variant.](help/responsive-section.png)

## How a set works
- Each member has a **from** width in the Responsive section. The player shows the member with the largest *from* that the box reaches, and the narrowest member when the box is narrower than all of them. *Narrow 0 to 599 px* and *Wide 600+ px* is the usual pair.
- In the **Layers** panel the variants sit under their base, each with the range it is shown at. On the canvas every member of a set has a pill for each of the others above it: click one to go and edit it.
- **Add narrower** and **Add wider** put a new member below the narrowest or above the widest. Change a breakpoint at any time. **Make standalone** takes an artboard out of the set; **Make a variant of…** puts a loose artboard into one. Deleting the base promotes its narrowest variant.
- Everything else treats the set as one artboard. **Go to a page**, the start artboard, the completion artboard, remembered progress and learner results all name the base, and the player shows whichever member fits. They are listed once in the pickers, as *Name (responsive)*.
- The width that counts is the width of the box the player is in (the page, an iframe or the \`<interactives-player>\` element), not the screen. An artboard used as an [instance](instances) always shows the artboard it names, so use the base for the page and variants only as pieces.

## What carries when it switches
When the box crosses a breakpoint the viewer is not sent back to the start, and **When the page is shown** does not run again.
- **Variables** are the project's, so they just stay.
- **Timelines** are paired by name. Each one keeps its time, direction and whether it was playing, so a timeline mid-way keeps going. One that has no namesake starts as that artboard says.
- **Layers** are paired by name. What interactions did to a layer (a Set property, a script, an animation that was still running, how far it was dragged) goes to the layer with the same name. What a timeline drives is left to that artboard's own timeline, at the carried time.
- **Drag and drop**: cards stay in the zones they were dropped in, by name, and sit in the new artboard's zones.
- **Steps**: the step in view stays. **Keyboard focus** moves to the layer of the same name.
- **Questions** live in variables, so answers and scores stay.
- These do not carry: a flow that was part-way through a **Wait**, a layer's state inside an instance, and **Blends** (they start as the new artboard says).

Name the layers and timelines the same in every member, and the pairing is exact. The **Responsive** section lists what would not carry between each two members:

- a layer or timeline only one of them has,
- several layers sharing a name (they pair in order),
- a layer that is a different kind in the two,
- steps in only one, and a card or drop zone in only one.

## A worked example: score keeper
A page has a **Score** variable, a bar chart that grows on a timeline called **Intro**, and a panel that fades out when it is clicked.
1. On the *Chart* artboard, name the layers **Bars**, **Panel** and **Title**, and the timeline **Intro**. Click **Add narrow variant**.
2. On *Chart narrow* stack the bars vertically and make the title smaller. Keep the names. The **Intro** timeline came across with the copy; edit its keys if the bars move differently.
3. **Preview** and let **Intro** start playing, then click the panel so it fades. Drag the **Page width** slider below 600: the artboard changes to the vertical one while **Intro** carries on from the same moment, the panel is still faded and **Score** is unchanged. Drag back above 600 and the wide one returns, still in step.

## Tips
- Build the wide artboard first, then add the narrow one: the copy has all the layers, interactions and timelines, so the pairing is complete from the start.
- A change to the wide artboard's interactions is not copied to the narrow one. If both should behave alike, change both (the report tells you when layers have drifted apart).
- Only small things are lost on a switch, but a viewer part-way through dragging a card or typing in a field can notice it. Breakpoints between 600 and 900 px are the ones people cross by turning a tablet.
- The **Fit width** setting in Project settings suits a set: each artboard fills the width of the page and the page height follows the artboard that is showing.

## For web developers
A page that embeds the player can listen for the switch: \`player.on('variantchange', ({ from, to, set, width }) => ...)\`, or \`ix-variant\` on the \`<interactives-player>\` element. \`player.resize()\` makes the player re-measure its box if the page changes its size without the browser reporting it.`,
  },
  {
    id: 'page-master',
    title: 'Page masters',
    group: 'Design',
    summary: 'One artboard holds what every page shares (logo, accent bar, footer); pages draw it under their own layers. Change it once and every page follows.',
    keywords: 'master page template chrome logo footer header shared background brand repeat layers slide master text slot hide button buttons click back next navigation menu interactions timeline once every page tab order reading order',
    body: `Pages in a deck repeat the same things: a logo, an accent bar, a footer line, Back and Next buttons. Copying them onto every page makes every project bigger, and a change means editing every page. A **page master** is an artboard that holds those layers once. A page that uses it draws the master's layers under its own, in the same renderer (it is not an [instance](instances), so there is no nested player). Edit the master and every page changes at once, while you work and in the player.

## Quick start
1. Build an artboard with the shared layers: the logo, the bar, the footer. It does not need a background; the page keeps its own.
2. Right-click it in the Layers panel and choose **Make this a master** (or **Make this a master** in its **Page master** section).
3. Select a page, open **Page master** in the Inspector and pick the master. Or select the master and choose **Use as master for…**, or **Use for all other pages**.
4. To change the shared layers, click **Edit master** on any page. The master's own layers are read-only on a page: clicking where one is selects the page, not the master's layer. With the page selected, the layers it gets from the master are outlined with a dashed line on the canvas, under a tag saying **From page master** and the master's name, so you can see which ones to change in the master.

## On a page
- **Master**: the artboard drawn under this page, or **None**. A page set to None keeps its slot text and hidden layers, so they are back if it gets a master again.
- **Show these master layers on this page**: untick a layer to leave it off this page only (matched by the layer's name, at any depth). Name the layers clearly in the master.
- **Text slots**: put \`{pageTitle}\` (any name) in a text layer of the master and the page's **Text slots** list gets a field for it. What you type is what that page says. A slot with nothing typed shows the project variable of that name, if there is one. What you type can use \`{variable}\` itself.
- **Detach** copies the master's layers into the page as ordinary, editable layers, with the master's flows and animations that run on pages (pointed at the new copies), and stops using the master.

## On the master
- **Draw over the pages**: tick the top-level layers that should sit over the pages' own layers (a corner fold, a footer bar). Everything else goes under.
- The list of pages that use it. A master that pages use can't be turned back into an ordinary artboard until they stop. Deleting a master takes it off its pages (Undo brings it back).
- A master can't have a master of its own, and a page that is a master can't use one.

## Buttons and clicks on a master
A master's buttons work on every page that draws it, and what they do is wired once, on the master.

1. On the master, add a button (or a link, or any layer you want clickable) and name it.
2. With the button selected, add **When clicked** in its **Interactions** section, then add what should happen: **Go to a page** (Next page or Previous page), **Change a value or counter**, **Show / hide**, **Control an animation**. These run on whichever page is showing, so Next on the master goes to the page after the one the learner is on.
3. Or select the master and use **Page navigation** to put Back, Next and the page number on it in one go.

What works from a master:
- **Events**: When clicked or hovered (not dragging), When a key is pressed, When focused, When the page is shown (*On start*), Every so often (timer), When a value changes, When an animation ends or reaches a marker, and When a message arrives. Drag, step, video, data and load events are about one page, so they do nothing from a master.
- **Actions**: all of them, acting on the page that is showing. A **Show / hide**, **Set property** or **Control an animation** reaches the master's own layers and animations. A formula or script that finds a layer by name looks on the page, not the master.
- **Animations** on a master move the master's layers. They start again on each page (an animation set to play automatically plays when the page appears) and stop when the learner leaves it. Sound, captions and descriptions on a master's animation are left out: put them on the page.
- **Keys**: a *When a key is pressed* on the master with nothing picked listens on every page, so one arrow key flow serves the whole deck. A **Shortcut** on a master button works on every page too.
- **Leaving it off a page**: untick a master layer under **Show these master layers on this page** and that page does not draw it, and the flows that listen to it do nothing there.
- **On the page** the Interactions tab lists the master's flows, read only, under **From the page master**, with **Edit the master** to change them. On the master the same tab edits its flows, and says how many pages they run on and which events do nothing.

## What a master layer is
- **Decorative unless it is a control.** A picture, shape or piece of text on a master is hidden from screen readers, is never a tab stop, and the pointer goes through it to the page. A layer with a **Role** or an **Accessible name** (a logo with alt text) stays in the reading order.
- **Controls are real.** A button, a link, a layer with a link, or any layer the master's flows listen to for clicks, keys or focus takes the pointer, is a tab stop, keeps its role, label and cursor, and works from the keyboard like it does on a page.
- **Reading and tab order.** The master's layers that sit under the page come first on the page, and the ones that sit over it come last. So a Back and Next that are drawn over the page (tick them under **Draw over the pages**, which **Page navigation** does for you) are the last stops, after the page's own controls. A page's own Tab order numbers don't move a master's controls: the ones under the page still come first and the ones over it last.
- **Shapes, paths, text, pictures, progress bars, groups and frames only, and buttons and links as controls.** Inputs, video, embeds, instances, script layers and shaders are left out of a master, since they are heavy or hold their own state. Put those on the page.
- **Bindings still work**, so a progress bar or a title bound to a variable is fine in a master.
- **Names and ids never clash.** The master's layers can't be targeted from a page's graph, timeline or script (only from the master's own), and a page layer with the same name is never confused with one.
- **Responsive sets**: every member is an artboard of its own, so give each its own master of the right size. A master is drawn at its own coordinates.

## Everywhere else
Pictures (PNG, SVG, PDF, animated GIF), thumbnails, the single-file export, \`.ixp\` packages and the player all draw the master. A **Lottie** export flattens it into the animation. A library component that uses a master brings the master along (as an inner artboard). In a project made from a branded starter, the master's brand layers are locked like any other brand layer, and a page can't leave them off or drop its master.`,
  },
  {
    id: 'instances',
    title: 'Instances (components)',
    group: 'Design',
    summary: 'Place one artboard inside another, with its own timelines, interactions and inputs.',
    keywords: 'component nested artboard reuse symbol instance inputs fit height content grow shrink hug properties props what it takes settings fields json declare',
    body: `Any page can be placed inside another as a **component**. The layer it makes is called an **instance**, and the Inspector shows it as **Component**. It is a live copy that runs its own timelines and interactions on the parent's clock. Edit the source page and every instance updates.

## Placing a component
There are four ways, and all of them make the same instance layer.

- **From the page you are working on**: right-click an empty part of the page (or a layer on it) and choose **Insert component here…**. A box lists the other pages. Type a few letters of a name to find one and press <kbd>Enter</kbd>. It lands centred where you right-clicked. **Insert a component here…** is also in the command palette (<kbd>Ctrl</kbd>+<kbd>K</kbd>), where it puts the component in the middle of the open page.
- **By dragging**: drag a page's row from the **Layers** list onto another page on the canvas. The page it would land in is outlined in gold, and the component lands centred under the pointer.
- **From the page you want to reuse**: right-click it (its name on the canvas, or its row in **Layers**) and choose **Place in…**, then the page to put it in. Or select it and pick the page from **Use in** (it says **Component in…**).
- **In the instance itself**: choose a page in an instance layer's **Artboard** field.

A component bigger than the page it goes on is shrunk to fit. Pages that would contain each other, and library copies (read-only until detached), aren't offered. Instances can be nested up to six deep, and a page that contains itself stops at that limit.

## Settings on an instance
- **Fit** decides how the page sits in the instance's box: **Stretch to the box**, **Contain**, **Cover** or **Actual size, centred**.
- **Fit to page content** is the fifth, and it only shows when the source page has [Fit height to content](artboards) on. The box keeps the width you give it, and its height follows whatever the page inside needs while the project plays: a dialog's text growing, a tooltip opening, a list filling from data. It eases if the source page does (**Animate height changes**), so there's one movement, not two. The height typed on the instance layer is ignored while this is on.
- **Reset size** puts the box back to the page's own size.
- **Edit** followed by the page's name jumps to the source page.
- **Inputs** set the instance's own variable values (for example a different label or colour per copy) without changing the source. If the source page says what it takes (below), those come first as ordinary fields and this box is only for anything else. Write it as JSON, such as \`{"level": 3}\`.
- Messages sent inside an instance (**Send message**, \`ix.emit\`) bubble up to the parent.

## What the component takes
A page's variables are already its settings. **What it takes** (a section on the page, under **Page**) says which of them an instance may set, so every instance shows proper fields instead of a box of JSON.

- Pick a variable under **Add**. It joins the list.
- **Name** is what the instance calls it. Leave it empty and it uses the variable's own name.
- **Hint** is a line under the field saying what it does.
- The arrows move a setting up or down; the bin takes it off the list again.

The variable's own type decides the field: a number gets a number box, a true/false gets a tick, a colour gets the colour picker, and a variable with choices on it gets a dropdown of those choices. Every field starts on **The page's own value**, so an instance only carries what you actually changed.

The section only shows once the page is used somewhere as a component, or once it already takes something.

## Steering an instance while it plays
The parent can change an instance while the project plays.

- **Give an embedded page a value** (an action) sets one of the instance's variables by name. Pick the instance layer, write the variable's name as it is in the instance's page, and give a value (an expression).
- **Trigger something in an embedded page** sends a message into that instance only. Its *When a message arrives* nodes and scripts run, and the parent's own nodes do not hear it.
- Scripts do the same with \`ix.setInstanceInput('Badge', 'level', 3)\` and \`ix.fireInstanceTrigger('Badge', 'ping', payload)\`. Both return \`false\` when no such instance is showing. A repeated instance answers in every copy.
- Read an input back with \`instanceInput('Badge', 'level')\` in any expression (so *Give an embedded page a value* can flip a true/false input with \`!instanceInput('Badge', 'flag')\`), or \`ix.getInstanceInput('Badge', 'level')\` in a script. It gives the first copy's current value, and nothing when the instance is not showing.

## Animating inputs
Inputs can be **animated**. Select the instance, pick *Input level* (any number or true/false variable of the project, and the inputs the layer already sets) in the Timeline's property list and press **+ Key**. A number tweens between keys inside the instance. A true/false or text input steps. Blends mix input tracks like any other number, and a [binding](bindings) can drive an input too. A value you set with *Give an embedded page a value* or a script stays until the track's next key changes it.

Components can also be shared between projects: see [Libraries](libraries). To repeat shared layers such as a logo or footer on every page, a [page master](page-master) is lighter.`,
  },
  {
    id: 'constraints',
    title: 'Constraints',
    group: 'Design',
    summary: 'Make a layer follow a path or copy another layer\'s position, rotation or scale.',
    keywords: 'constraint follow path motion path copy transform translation rotation scale attach',
    body: `Constraints keep a layer tied to another one while things move. Add one in the **Constraints** section of the inspector.

| Constraint | What it does |
|---|---|
| Follow path | Places the layer along a path. **Distance** (0 to 100%) is how far along; animate it to move along the path. **Orient** turns the layer to face along the path. |
| Copy position | Takes another layer's position (plus an offset). Untick **Copy x** or **Copy y** to take only one axis. |
| Copy rotation | Takes another layer's rotation. |
| Copy scale | Takes another layer's scale (untick **Copy x** or **Copy y** for one axis). |
| IK, Distance | Reach a target with a chain of bones, or keep a set distance from a layer. See [Bones and skinning](bones). |

The three copy constraints share some options. **Read** chooses *World values* (where the other layer ends up on the artboard) or *Local values* (its own position, rotation or scale inside its parent). **Factor** multiplies what is copied (0.5 follows half as far, -1 mirrors it). **Add to own** adds the copied value to the layer's own instead of replacing it (for scale it multiplies). **Limit** keeps the result within a range: *Min* and *Max* for x or rotation or horizontal scale, and *Min y* and *Max y* for the vertical ones.

Every constraint has a **Strength** (0 to 100%) that mixes between the layer's own value and the constrained one, and it can be animated. Constraints are applied in the player and on the canvas.`,
  },

  {
    id: 'bones',
    title: 'Bones and skinning',
    group: 'Motion',
    summary: 'Rig a character with bones, bend paths and images with them, and pose limbs with IK.',
    keywords: 'bone skeleton rig rigging skin skinning weights bind mesh deform ik inverse kinematics distance constraint character puppet example demo try tutorial arm',
    body: `A **bone** is a layer that only exists to be posed. Draw a chain of bones, **bind** paths and images to them, and the shapes bend where the bones turn. Bones are drawn on the canvas as gold glyphs while you edit; the player never shows them.

## Try bones in two minutes
Not sure where to start? Let the editor build a working rig, then take it apart.

1. With nothing selected, open the **Bones** section in the Inspector (the right panel) and click **Build an example to try**. (A selected bone has the same button.)
2. On the artboard you get a three-bone arm with a shape skinned to it, an **orange dot**, a **Wave** button and the instruction *Drag the orange dot*. The gold lines inside the arm are the bones; they show in the editor, never in the player. Click a bone in **Layers** (*Upper arm*, *Forearm*, *Hand*) to see it.
3. Click **Preview** (top right) and **drag the orange dot**. The arm bends to follow it: the dot is the target of an **IK** constraint on the *Hand* bone, three bones long. Drag it out of reach and the arm straightens toward it.
4. Press **Wave**. A timeline called *Example: wave* swings the bones by hand for two seconds, with the IK **Strength** keyed down to 0 so the keyed poses win. As the strength comes back to 1 the arm returns to the dot.
5. Close Preview, select the *Hand* bone and look at **Constraints**: *IK*, target *IK target (drag me)*, 3 bones. Try **Bend the other way**, or drop the bones to 2 to see the hand end swing free. Select *Arm* to see its **Skin**, and a point's weights in **Weights of**.

![The example arm bent toward the orange dot, with the Bones section of the Inspector open.](help/bones-example.png)

![Dragging the orange dot in Preview: the arm follows it. Then Wave swings the bones and hands the arm back to the dot.](help/bones-example.mp4)

The finished result is also on the **Templates** tab, under **Examples**, as **Bones and IK**: play it, or make your own copy.

The example is ordinary layers, bones, a timeline and two interaction nodes, so everything in it can be changed, copied or deleted. Press **Build an example to try** again for another copy.

## Drawing bones
A bone points along its own x axis from its base (**X**, **Y**), for its length. Turn it with **rotation** or drag it on the canvas; child bones and layers inside it follow.

Pick the **Bone** tool (<kbd>J</kbd>) and drag from a bone's base to its tip. To carry on a chain, start the next drag on the tip of the last bone: the new bone becomes its child, and turning a parent moves everything below it. A drag that starts anywhere else begins a new bone (inside the group you went into, if you double-clicked into one). Hold <kbd>Shift</kbd> to snap angles to 15°. The eye button in the toolbar (<kbd>Shift</kbd>+<kbd>J</kbd>) hides the glyphs.

With the Select tool, click a glyph to select the bone, drag its body or tip to turn it, and drag its round base to move it. A bone is posed like any layer: **X, Y**, **rotation**, **scale** and **length** (the *Len* field, which is the layer's width) can all be keyed on the [timeline](timelines), so turning a bone while recording makes a keyframe. Layers dropped inside a bone ride on it, which is the quickest rig of all: a hand shape inside the forearm bone needs no skinning.

## Skinning
Select a **path**, then in **Skin** pick the bones and press **Bind to bones** (or select the path and the bones together and press **Bind to selected bones**). Every point is given weights from its distance to the bones, up to 4 per point, so a point on a bone follows it and one between two bones blends them. The poses the bones are in when you bind become the **bind pose**: the shape looks exactly as drawn until a bone moves. Bind with the rig in its rest pose.

- A skinned path follows its bones, not its own position, so move the rig, not the path.
- **Weights of** shows one point's influences. Change a bone's weight (they are scaled to add up to 1), add or remove a bone, or press **Auto** to work the point out again. **Re-bind** works all of them out again from the current pose.
- Bezier handles are pulled along with their point.
- If the number of points changes after binding, points without weights keep their own position: re-bind.

An **image** can be skinned too. Binding makes a grid mesh over the picture (a few cells per 40 px) and weights its vertices the same way; the picture is drawn warped through that mesh. **Remove mesh** goes back to the plain picture.

## IK and distance
Add an **IK** constraint (see [Constraints](constraints)) to the bone at the *end* of a chain and pick a target layer: the chain turns so the end bone's tip reaches the target. **Chain bones** is how many bones turn, counting the end bone and its parents (1 points one bone at the target; 2 or 3 make a limb, like an arm reaching for a hand target). **Bend the other way** puts the elbow or knee on the other side. A target out of reach straightens the chain toward it. **Strength** mixes IK with the keyed pose, and can be animated, so a limb can swing from its animation onto a target.

A **Distance** constraint keeps a layer (or bone) a set distance from a target: exactly at it, no farther than it, or no nearer. Animate the distance to pull in or push out.

Constraints run first, then skinning, so a skinned shape follows bones that IK has moved.

## Importing
A Rive file's bones, skins (weights) and meshes, and its IK and distance constraints, come in as bones, skins and meshes. Rive's IK bend direction may come out mirrored: tick **Bend the other way** on the constraint if it does.

## Limits
Skinning is linear blend skinning: strong twists can pinch, so use more bones or weight points between them. There is no weight painting brush yet; set weights per point in the inspector. Meshes are regular grids made for you (an imported mesh keeps its own triangles).`,
  },

  // ---------------------------------------------------------------- web
  {
    id: 'web-elements',
    title: 'Web elements',
    group: 'Web elements',
    summary: 'Real buttons, inputs, links, embeds and video that work with keyboards and screen readers.',
    keywords: 'button input text field checkbox slider range select dropdown link embed iframe html video aria accessibility',
    body: `Web elements are real HTML controls, so they work with keyboards, screen readers and forms.

## Button
Press <kbd>B</kbd> to draw one. A button has a label (which can use \`{expressions}\`), fill, stroke and corner radius. Add a **When clicked or hovered** event to react to a click.
- Tick **Fit text to box** to have the label's size chosen to fit the button (see [Text](text)).
- **Disabled** (also bindable, for a Next button that waits for an answer) greys it out and takes it out of the Tab sequence.
- **Side padding** on a button is the room between its label and its left and right edges: 12 pixels unless you change it. Give a wide button with its label on the left a little more, as an accordion's headers have.
- An **inner shadow** on a button is drawn over its fill, so a shadow of 0 across, -3 down, no blur, in a colour, is a line along its bottom edge. That is the line under the showing tab.
- A button's colours ease when a [state](layer-states) changes them, so a hover or a chosen look doesn't blink. With reduced motion asked for they change at once.
- **Disabled look** sets how dimmed a disabled button or input looks: 0.5 by default, 1 for no dimming. A layer whose Opacity is bound keeps doing its own dimming.
- **Small buttons** keep the size you draw. A button narrower than about 80 px no longer grows by its padding, so a dot-sized button really is dot-sized.

## Input
An input is one of: text, number, email, password, multi-line, checkbox, slider (range), dropdown (select) or choice buttons.
- **A new input comes with a label** above it (beside it for a tick box), in your text colour at the size every control's label takes. Change its words and a screen reader reads them as the box's name, so you don't have to write an **Accessible label** too. Move or restyle the label like any text; delete it if you don't want one, and the box stays. Inputs made before this have no label added.
- **Bind to a variable…** (under *Value*) ties the box to a variable with an ordinary [data binding](bindings) on its **Value**, set to **⇄ Both**: typing writes the variable and the variable fills the box. Change the way, or the variable, under **Data bindings**. Choose **Out →** to only write the variable and keep the box's own value. Older projects that had a *Variable* setting on an input are changed to this when they open.
- **When a value changes** reacts to what was typed.
- **No browser help** (text boxes) turns off the spellcheck underline, autocorrect, automatic capitals and autofill, for a spelling test.
- **Block paste and drop** refuses pasted or dragged text, so the answer has to be typed.
- To do something when Enter is pressed in a text box, use a **When a key is pressed** event set to \`Enter\` with **Also while typing in a text box** ticked (see [Interactions](interactions#when-a-key-is-pressed)).


### Choice buttons
A row of buttons for one variable, one of them chosen: study mode, a starting trimester, easy, medium or hard. Press <kbd>Ctrl</kbd>+<kbd>K</kbd> and **Add choice buttons**, or set an input's **Type** to **choice buttons**, then **Bind to a variable…** like any input.

- **Options**: one a line, the value or \`value|words on the button\` (\`FT|Full-time\`). Or **Options from** a formula: a list of text, or of \`{value, label}\`, so the buttons follow the data (\`programData.find(p => p.code == program).starts\`).
- **Off when**: a formula for each option, with \`option.value\`, \`option.label\` and \`option.index\`. True turns it off; a text turns it off and says why: \`program == 'GCSC' && option.value == 'FT' ? 'GCSC is part-time only' : false\`. An option that's off stays in the row, dimmed, and trying it shows the reason under the buttons and reads it out, so nobody's left wondering why a button does nothing. An item from **Options from** can carry its own \`off\` too. Off when doesn't change the variable: one that holds an option that's now off keeps it, with no button chosen, until someone picks another.
- The chosen one is gold with dark text (**Chosen** and **Chosen text** change it), the buttons share the layer's width in equal parts with **Gap** (20 px) between them, and each has the layer's fill, corners and stroke.
- It's a radio group to a screen reader: one <kbd>Tab</kbd> stop, the arrow keys move along and choose.

## Link
Text that opens a URL. **Fit text to box** works here too. For making any other layer a link, see [Links and cursors](links-cursors).

## Embed
An iframe from an \`https://\` URL, or your own HTML. The HTML runs in a sandboxed frame that can't reach the page it is on, so it can't read its cookies or call its code. In the editor an embed shows as a labelled box; open Preview to see it. Projects whose scripts don't run in the sandbox can switch on **Run embedded HTML in the page** in Project settings for HTML they wrote themselves.

### Paste a video or slides link
Most video and slide sites won't play in a frame at the address you copy from them: a YouTube watch page gives a grey box. Paste it anyway. The embed works out the address that plays, sets the layer's height to the shape of what it shows, and says under the box what it found (**Plays as a YouTube video**). The link you pasted stays in the box, so you can still read it.

| Site | Paste |
|---|---|
| YouTube | a watch link, a \`youtu.be\` link, a Short or a playlist. It plays from YouTube's no-cookie address, and a start time (\`t=1m30s\`) is kept |
| Vimeo | the video's page, an unlisted one's link with its code included |
| Panopto | the viewer link (\`Viewer.aspx?id=...\`) |
| Google Slides, Forms, Docs, Sheets | the link from **Share**. The file has to be open to **Anyone with the link** |
| Microsoft Forms | the link to fill in the form |
| Microsoft Stream | a \`stream.aspx\` link. A short link (\`/:v:/\`) has nothing in it to work from: use **Share > Embed code** in Stream and paste that |

You can also paste a site's whole **embed code** (\`<iframe ...>\`): the address is taken out of it and the layer takes its shape. Anything else is used as it is.

**The page may use** (a web page embed only) is a list of tick boxes for what the embedded page is allowed: **Autoplay**, **Full screen**, **Clipboard**, **Microphone**, **Camera**, **Screen share**, **Location**, **Motion sensors**, **Picture in picture** and **Protected video**. Only what's ticked is let through; an unticked box is a no, even for a page from the same site. Hover a box for what it really does.

- An embed starts with **Autoplay**, **Full screen** and **Clipboard**, which is what every embed had before this could be chosen, so nothing that worked has stopped.
- Ticking **Microphone**, **Camera**, **Screen share** or **Location** doesn't switch it on. It lets the embedded page *ask*, and the viewer still sees their browser's own question the first time.
- None of it works unless the embedded page is on \`https\`. And when your interactive is itself in a course page, that page has to let the interactive use the same thing, or the embed inside it gets nothing.
- Your own HTML takes none of these ticks. Its frame is shut tight on purpose and keeps the fixed three.

**Border** draws a line round the embed, inside its box and over the embedded page's edge, so the layer stays the size you gave it. It starts on your project's **border token**, so it matches the colourway and changes with it; pick another token from the **Tokens** tab of the colour, or a plain colour that stays put. **Border width** is how thick it is, and it follows the **Radius**.

## Video
A video file or URL.

## Accessibility
Every layer has an **Accessibility** section (roles, text alternative, keyboard reach, hiding decorative layers): see [Accessibility](accessibility). The **CSS class** is in the Advanced section. The [Accessibility checker](accessibility-checker) lists the layers that need a text alternative. The player honours the viewer's *reduce motion* setting when the project setting **Respect reduced motion** is on.`,
  },
  {
    id: 'accessibility',
    title: 'Accessibility: roles and keyboard',
    group: 'Web elements',
    summary: 'Make shapes usable by keyboard and screen reader: roles, text alternatives, tab stops, Tab order and Announce.',
    keywords: 'accessibility a11y aria role screen reader keyboard focus tab order enter space announce live region alt text decorative heading checkbox button wcag',
    body: `Buttons, inputs and links are real controls, so keyboards and screen readers already handle them. A **shape** (or text, image, group) with a *When clicked or hovered → Click* is different: a mouse can click it, but a keyboard or screen reader user can't reach it. The **Accessibility** section in the inspector closes that gap.

## The Accessibility section
- **Role**: what the layer is to a screen reader. *Button* and *Checkbox* make it a tab stop that Enter and Space click. *Heading* (with a level 1 to 6), *Image* and *Region* describe structure. *Decorative* hides the layer from screen readers and keyboards completely (backgrounds, flourishes).
- **Text alternative**: the name a screen reader says. For a picture, describe what it shows; for a clickable shape, say what it does ("Next question"). It can be bound or animated like other properties.
- **Description**: a longer explanation read after the name.
- **Say it like**: what [read aloud](read-aloud) says for the layer instead of its text, for an abbreviation, a formula or a name a voice gets wrong. It is not shown and screen readers ignore it.
- **Read changes aloud** (text layers): a screen reader says the layer's words whenever they change while the project plays. See [Read changes aloud](accessibility#read-changes-aloud).
- **Tab stop**: *Automatic* (a layer is reachable when it has a *When clicked or hovered → Click*, a *When a layer is focused*, or a button or checkbox role), *Always*, or *Never*. The line underneath says what you get.
- A **Checkbox** role needs its state told: bind **Checked (checkbox role)** in Data bindings to the variable that holds it (see [Bindings](bindings)).
- **Pressed state** and **Current**: see [Pressed and current](accessibility#pressed-and-current).
- **Shortcut**: a key that clicks the layer, see [Shortcuts](accessibility#shortcuts).
- **Disabled look**: how dimmed a disabled button or input looks. See [Web elements](web-elements).
- A frame can be a **dialog**: see [Dialogs](accessibility#dialogs). A list, grid or radio group can use **Keyboard navigation**: see [Keyboard navigation](accessibility#keyboard-navigation).
- Buttons, inputs and links show only the text alternative and description. They already have the right role and keyboard behaviour.

## Describing a picture as you add it
Add a picture or a video (dropped, pasted, from the **Image** tool or the **Photography Catalogue**) and the top of its settings shows a small box: **What is this a picture of?**. A few words is enough. **Save** (or <kbd>Enter</kbd>) writes them as the layer's **Text alternative**, which a screen reader reads in place of the picture. **Decorative** marks a picture that only decorates the page, so a screen reader skips it. **Skip** (or <kbd>Escape</kbd>) puts the box away for that layer.

The box never stops you doing anything else. Its example text comes from the file's name, or from the Photography Catalogue's own description of the photo, and is never saved unless you type it. A picture you skip or answer is not asked about again, and the list of pictures still waiting is kept per project in your browser. The [Accessibility checker](accessibility-checker) still lists any picture with no description until it has one.

Turn the box off in [Preferences](preferences) (**Ask what a picture shows**) if you add many pictures at once and would rather describe them later from the checker.

## The focus ring
**Keyboard focus you can always see.** Whenever the keyboard moves to a layer, a ring shows which one. It appears for the keyboard only, not after a mouse click.

The ring is two-tone: the colourway's focus colour with a thin black or white edge. That way it shows on white pages, dark gradients and deep panels alike. Buttons, inputs and links show the same ring instead of the browser's own, so every tab stop looks the same. Nothing needs setting up. The focus colour follows the colourway you picked.

## What the keyboard does
- **Tab** and **Shift+Tab** move between tab stops, in layer order unless you set a tab order (below). A visible ring shows where the focus is (see [The focus ring](accessibility#the-focus-ring)).
- **Enter** clicks the focused layer, **Space** clicks it when released, the same way a real button does. It runs the layer's *When clicked or hovered → Click* nodes exactly like a mouse click, with the pointer position at the layer's centre.
- Only the layer itself is activated. A button or input inside a clickable frame does its own thing, so nothing runs twice.
- An Enter or Space that clicked a layer, or that was pressed on a button or link, does not also run a *When a key is pressed* node for the same key, so a game's "press Space" and a button's click can't both fire from one press.
- A key a *When a key is pressed* node handled does not also scroll the page, so a crossword or word search can use the arrows and Space without the course page moving behind it. Pick the grid in the node's **Only while this layer has focus** and the arrows (and, with an any-key node, Space and typing) belong to the activity only while the grid has focus; everywhere else the page scrolls as normal. Tab is never taken, so keyboard users can always leave. See [Interactions](interactions).
- Only *When clicked or hovered → Click* can be done from a keyboard. Hover, press, release and the older drag events can't, so give those layers a click alternative. Layers made [draggable](drag-and-drop) get a keyboard way (Space, arrows, Space) of their own.

## Pressed and current
A button that is on or off (a toggle, a segmented control, a filter chip) should say so. On a **Button** layer, or a layer with the *Button* role, set **Pressed state** to *Not pressed* or *Pressed* and a screen reader says "toggle button, pressed" (aria-pressed). Bind **Pressed (button, toggle)** in Data bindings to the variable that holds it, such as \`mode == "list"\`. *Not a toggle* says nothing.

**Current** marks the one layer of a set that is where you are: the open tab, the current page in a list, the step you are on. *Yes* is aria-current true, and *Current page*, *Current step* and *Current location* say which kind. It works on any layer, buttons and links included. Bind **Current (true, or page, step, location)** in Data bindings, for example \`tab == 2\`, or an expression that gives \`"page"\` for the current one and false for the rest. Use it instead of describing the state in the text alternative ("Showing now").

## Shortcuts
A layer's **Shortcut** is a key, or a key with modifiers (\`r\`, \`1\`, \`Ctrl+Enter\`, \`Alt+N\`, \`Shift+/\`), that clicks the layer from anywhere on the page: it runs the layer's *When clicked or hovered → Click* flows, presses a button or follows a link, the way Enter on the layer does.

It follows the same rules as a *When a key is pressed* node: keys typed into a text box are left alone (unless the shortcut holds Ctrl, Alt or Meta, so Ctrl+Enter can submit from a text area), holding a key does not repeat it, and an extra Ctrl, Alt or Meta means a browser shortcut, so it is ignored.

A hidden or disabled layer ignores its shortcut, and while a modal [dialog](accessibility#dialogs) is open the layers behind it do too. A layer that repeats uses its first copy.

Screen readers are told the key (aria-keyshortcuts); show it in the label too, such as "Replay (R)". The field warns when two layers use the same keys, or when a *When a key is pressed* node listens for them as well. Shortcuts count as the key way to a clickable shape for the [Accessibility checker](accessibility-checker).

## Dialogs
Select a **frame** and tick **This frame is a dialog** in its *Dialog* section. The player then announces it as a dialog (role dialog, with aria-modal when **Modal**, and the frame's **Text alternative** as its name, so give it one). The dialog is **open while the frame is visible**, so show it however you like: bind its Visible to a variable, use a *Show or hide a layer* node, or pick an **Open variable** and the frame shows while that variable is on (true, not 0, not empty).

When it opens, focus moves inside: to the **Initial focus** layer if you picked one, otherwise the first button, field or clickable layer in it, otherwise the dialog itself.

While a **modal** dialog is open, Tab and Shift+Tab stay inside it, focus that slips behind it is brought back, and clicks on the rest of the artboard are ignored (tick **Close on click outside** to make them close it instead).

**Escape** closes the dialog on top: it turns the Open variable off (false, 0 or empty) or, with no variable, hides the frame. When it closes, **Return focus** puts focus back on the layer that had it when the dialog opened. A dialog that is showing from the start does not take focus. A **Scrim** paints a colour over the rest of the artboard behind the dialog (it is drawn as a shadow, so it follows the frame and goes when the frame hides).

A dialog works inside an iframe or a page that embeds the player: the trap, Escape and focus use the player's own document. Keep the dialog at the top level of the artboard, not inside a clipping frame, so the scrim and the "outside" are the whole artboard. The [checker](accessibility-checker) flags a dialog with no name or nothing inside it a keyboard can reach.

## Keyboard navigation
A list of options is one Tab stop, not one per option. Select a **repeater**, or a group or frame whose layers are the options, and tick **Arrow keys move between the items** in *Keyboard navigation*. One item is the Tab stop (the one last focused), and the arrow keys, Home and End move focus between the rest, so a keyboard user Tabs past the whole list.

- **List**: Up and Down for a column (Left and Right for a repeater laid out as a row, or choose under **Arrows**). **Wrap round** goes from the last to the first.
- **Grid**: all four arrows move by row and column, using the repeater's columns (and its *Columns first* order), or the **Columns** you set on a container. Home and End go to the ends of the row, Ctrl+Home and Ctrl+End to the ends of the grid.
- **Radio buttons**: the radio-group pattern. All four arrows move and wrap, and **moving also selects**: the item it lands on is clicked, so the *When clicked or hovered → Click* flows that choose an option run. The group is a radio group and the items radio buttons for screen readers, with aria-checked following the focus, unless your items set their own **Checked** (bound to your selection variable), which then wins.

**Focused item** writes the focused item's number (from 0) to a number variable, and setting that variable moves the Tab stop, and the focus itself when it is inside the list at the time (so typing a letter that moves a cursor along a word moves the keyboard focus with it, and the next arrow goes on from there). To move focus into the list from outside (a clue button that picks a square), use *Focus layer* on the list: it lands on the Tab stop.

**Count hidden items** keeps every copy's number even when some are hidden (a square whose *Visible* is bound to false, a blank in a crossword), so item 12 stays item 12 and the index variable can be used straight as a position in your list. A hidden item is never focused, and in a grid the arrows step over it to the next shown item in the same row or column. Without it hidden copies are not counted, so the numbers shift.

The number also arrives as \`event.index\` in *When a layer is focused*, *When clicked or hovered* and *When a key is pressed* events for the items (as it already does for a repeater's copies). Keys typed into a text box and the arrows of a [draggable](drag-and-drop) item are left alone, and **a *When a key is pressed* node you wired for an arrow wins**: the navigation does nothing for a key that one of your nodes names, so nothing fires twice.

## Tab order
With nothing selected, the **Tab order** section in the inspector lists every tab stop on the artboard in the order Tab visits them. Use the arrows to move a layer earlier or later, or click its name to select it. **Reset to layer order** goes back to the default. The order only applies within the player; stops you haven't placed follow the others in layer order.

## Read changes aloud
A status line, a score or a “Slide 2 of 5” caption can say itself. Select the text layer and, in its **Accessibility** section, set **Read changes aloud** to *Yes, politely* or *Yes, urgently (interrupts)*. From then on a screen reader says the layer's words every time they change while the project plays, so you do not need an **Announce** node after the change. *Politely* waits for what is being read; *urgently* interrupts, which is for errors and not much else.

Words that are there when the page first shows are not said, only changes. The layer must stay on screen: a hidden layer says nothing, and neither does one marked **Decorative**. It reads the whole text each time, so keep it short. The **Screen reader** strip in Preview only shows what Announce nodes and **Say it** boxes say, not these.

## Say it
**Change a value or counter** has a **Say it** box. Put the words a screen reader should say once the change has happened, with any value in curly brackets: \`Slide {slide} of {slides.length}\`. It is said politely, after the new value is in, so \`{slide}\` is the new number. Left empty, nothing is said. The **+ When clicked…** list's **Change a number…**, **Go to the next item…**, **Go to the previous item…** and **Switch something on or off** ask for it too (optional). It is the same thing as an **Announce** node straight after the change, which is why the ready-made templates use it. Use an **Announce** node where the words depend on more than one change, or need to be urgent.

## Announce
The **Announce** action says something to screen readers without showing anything: write the text as an expression, such as \`"Correct, " + score + " of 5"\`. *Polite* waits for the current speech to finish; *Assertive* interrupts, for errors and urgent feedback. Scripts do the same with \`ix.announce(text, 'polite' | 'assertive')\`. In **Preview**, a strip under the preview shows what would be said, once you switch **Screen reader** on (a button in the Preview header, or Preferences; it is off by default).

## Turning it off
**Preferences → Accessibility features** (also a button in Preview) switches all of the above off in Preview: no extra tab stops, no keyboard clicks, no roles, no announcements, as projects played before these features existed. It is on by default.

The **Screen reader** strip under Preview, which shows what would be announced, is a separate preference (also a button in the Preview header) and is off by default.

If something looks wrong, check it with the setting off; if it goes away, report it. Exported files and embedded players keep the features on. A page embedding the player can pass \`accessibility: false\` (or \`accessibility="off"\` on the web component) to turn them off.

## What it doesn't do
Reading order is the layer order (rearrange layers to change it). Moving focus after a button changes the artboard isn't automatic; use *Focus layer* to put it somewhere sensible. Colour contrast, missing descriptions and other problems are for an accessibility checker, not these settings.`,
  },
  {
    id: 'links-cursors',
    title: 'Links and cursors',
    group: 'Web elements',
    summary: 'Make any layer a link, and choose the cursor shown when hovering it.',
    keywords: 'hyperlink url href target new tab cursor pointer hand custom cursor image hotspot go to page link button drag arrow route map navigate',
    body: `## Link
In the **Link** section, give any layer a **URL** and it becomes a real link. **Open in** chooses where: a new tab, the same frame, the parent frame, or the whole page (useful when the interactive is embedded in an iframe). URLs can contain \`{expressions}\`. Links go to \`http(s)\`, \`mailto\`, \`tel\` or relative addresses; anything else (such as \`javascript:\`) is ignored.

The **Open a web address** action does the same from an interaction.

## Go to a page
The **Go to page** section links a layer to another page, so clicking it opens that page.

**Link a page by dragging.** Select the layer. A round **Go to page** handle sits on it on the canvas. Drag the handle onto the page you want: the page lights up as you pass over it, and letting go makes the link. Or choose the page from the **Goes to** list in the section. **No page** (or dragging the handle onto empty canvas) takes the link away.

Nothing special is behind it. The editor writes a **When clicked or hovered** event on the layer and a **Go to a page** node after it. You can see and change both in [Interactions](interactions), and the list follows if you edit them there. A click that has an **Only if**, or that does something else first, is left as you built it, and the link is added after what is there.

Faint arrows between the pages on the canvas show every route the project can take, from these links and from Next and Previous steps. Switch them off from the canvas's right-click menu. They show only in the editor.

For Back, Next and a page counter along the bottom of your pages, see [Page navigation](page-navigation).

## How the page changes
**How the page changes** picks the look of a change of page. It appears wherever you choose one: here, **Go to a page** in the graph (where it is called **Transition**), **+ When clicked…**, [Page navigation](page-navigation) and a layer's **Go to page**. These are the looks, by the names the editor shows:
- **Instant** and **Fade**.
- **Slide left**, **Slide right** and **Slide up**.
- **Wipe left**, **Wipe right**, **Wipe up** and **Wipe down**: the new page is uncovered from that edge. **Wipe diagonally** starts from the top left corner.
- **Push left**, **Push right**, **Push up** and **Push down**: the new page shoves the old one off, which dims as it goes.
- **Iris (a circle opens)** and **Zoom in** (the old page grows round a point as it fades, and the new one grows in).
- **Star (opens out)**, **Diamond (opens out)** and **Heart (opens out)**, and **Clock (sweeps round)**, a hand that sweeps the new page in.
- **Barn doors (open from the middle)**, **Blinds**, **Grid of squares**, **Crosshatch** and **Dots**: shapes or lines that grow until they meet.
- **Dissolve**: the new page appears a scatter of pixels at a time.
- **Cube (turns)**: both pages turn like the sides of a box.

Dissolve is the heaviest for the device to draw, so on a big stage or an older laptop it is the one most likely to stutter.

Iris, Zoom in, Star, Diamond, Heart and Clock start from **Opens from**: **The clicked layer** (the middle of the page when nothing was clicked, say from a timer), **The middle of the page**, or **A point on the page** that you give as percentages.

**Speed** says how long the change takes: **Slow** (600 ms), **Medium** (300 ms), **Fast** (150 ms) or **Custom**, which shows a box for the milliseconds. It sits beside the look and is left out for Instant. Medium is what every page change already had, so nothing in an existing project plays differently. The Inspector's sentences say it too, as in "go to the next page (iris, slow)".

With **Respect reduced motion** ticked in the [Project settings](project-settings), a learner whose device asks for less motion gets an instant change instead. It is off in a new project, so tick it when your pages move. The [accessibility check](accessibility) flags a page that animates by itself while it is off, and its Fix turns it on.

In a script, \`ix.goTo('Page 2', 'iris', 400, 'Door')\` opens from the layer named Door, and a point is \`{ x: 25, y: 50, percent: true }\`. See [Scripts](scripts).

## Cursor
**Cursor on hover** sets the cursor shown while the pointer is over the layer and its children, the way CSS \`:hover { cursor: pointer }\` works. *Automatic* gives links and layers with a click, press or release interaction a pointer. Choose the cursor shown over the layer (pointer, grab, crosshair, text, not-allowed, …) or **Custom image** with a hotspot (the point of the image that clicks). Change it at runtime with **Change the mouse pointer**, \`ix.setCursor('grab')\` or \`node.set('cursor', …)\`. Browsers may ignore a custom image over 32×32 px.`,
  },

  {
    id: 'page-navigation',
    title: 'Page navigation',
    group: 'Interactivity',
    summary: 'Back, Next, the page number, page dots and a progress bar along the bottom of your pages, in one click.',
    keywords: 'next back previous page number progress bar dots navigation buttons pages 3 of 8 bottom bar go to next artboard generate flow flows starting point start here preview from jump',
    body: `Every piece with more than one page needs **Next** and **Back**, and often "Page 3 of 8". Select a page and open **Page navigation** in the properties panel (or select several pages and open it there), pick a style and press **Add to this page**, **Add to these pages** or **Add to all pages**. If your pages share a [page master](page-master), select the master instead and press **Add to this master**: one set of buttons for every page that draws it.

- **Back and Next**: Back on the left, Next (the main button) on the right and *Page 3 of 8* between them.
- **Next only**: just a Next button on the right.
- **Back, Next and page dots**: a row of dots between them, the current page filled.
- **Back, Next and a progress bar**: the page number, with a thin bar along the bottom that fills as you go.
- **Page number only**: *Page 3 of 8* and no buttons.

It all goes along the bottom of the page, in a bottom bar. Back is hidden on the first page and Next on the last, and the number and bar follow the order of your pages (see **Go to a page** in [Interactions](interactions)), so adding, removing or moving a page needs no rewiring. The colours come from your project's colours, so they follow the theme and a branded project's look, and on a branded page the bar sits inside the content box, clear of the logo and footer.

Nothing is hidden: you get ordinary buttons, text, a progress bar and the clicks and **Go to a page** nodes in **Interactions**, all of which you can restyle, move or rewire. They are tagged, so adding navigation again with another style swaps the old one for the new (and **Remove** takes it away). A page that already has its own Next or Back button is left alone, and the message says which.

Page dots are drawn for the number of pages there are now: press **Add** again after adding or removing pages to refresh them. On a master there is no single page to mark, so dots become *Page 3 of 8*.

## How the page changes
**How the page changes**, above the buttons, is the look Back and Next use (a fade unless you choose another), and **Speed** under it is how long that takes. Both are written into the **Go to a page** nodes, where you can change them afterwards. The looks and speeds are listed in [How the page changes](links-cursors#how-the-page-changes).

## Where it goes
Buttons can go on the page itself, or once on a [page master](page-master) so every page that draws it has them. On a master they are drawn over the pages, so a keyboard user reaches them after the page's own controls, and their flows run from the master on whichever page is showing. If a page already has navigation of its own, adding it to its master too shows two sets: the message names those pages, and **Remove** on them keeps just the master's.

## Named starting points
While you build, **Starting points** (a section on the page, under **Page**) saves places worth jumping straight to: "From the quiz", "Straight to the summary". Select the page and press **Start here too**, then name it. **Preview**'s **From** list offers every one you've made, so testing one screen of a long sequence doesn't mean playing through to reach it.

They change nothing a learner sees: what they open is still the **Start page**. Delete a page and its starting point stops being offered, and the row says so until you take it out.`,
  },
  {
    id: 'moving-the-view',
    title: 'Moving the view',
    group: 'Interactivity',
    summary: 'Pan and zoom a page to frame one of its layers: travel across a map, or read a comic panel by panel. Then go back to the whole page.',
    keywords: 'move view pan zoom camera frame layer map hub travel comic panel panels reading focus on scroll zoom in zoom out whole page reset move the view to a layer',
    body: `A page does not have to show everything at once. **Move the view to a layer** (the **Move view** node) pans and zooms the page's layers so one layer fills the screen, then another, and so on. Use it for a map the learner travels across, or to read a comic one panel at a time.

## Quick start

1. Draw the whole thing on one page: the map with a layer for each place, or the comic page with a layer around each panel. Give the layers names you will recognise.
2. Select a button (or any layer) and press **+ When clicked…** in its **Interactions** section. Choose **Move the view to a layer…** and pick the layer to travel to.
3. Add a second one on a button that brings the learner back: **Show the whole page again**.

The same choices are in the Interactions palette under Navigation, as the **Move the view to a layer** node (its technical name is **Move view**).

## The settings

- **Move to**: **A layer**, or **The whole page**, which puts everything back as it was drawn.
- **Layer**: the layer to frame. It is framed as large as fits, in the middle of the page.
- **Space around it (px)**: clear space left around the layer, in page pixels. 40 by default.
- **Zoom in no more than (times)**: stops a small layer, such as a pin, filling the whole screen. 4 by default, and 0 means no limit.
- **Duration** and **Easing**: how long the trip takes and how it speeds up and slows down. A duration of 0 moves at once.
- **Continue**: the next node runs when the move finishes, part-way through, or straight away.

## What stays put, and what moves

- Everything on the page moves together, so buttons, drags and clicks still land on the right layer, and the learner can still tab to them. A layer you cannot see on screen can still be reached with the keyboard, so keep what must be reachable in view, or move the view when the learner arrives at it.
- The layers of the [page master](page-master) stay where they are, so a logo, a footer or a score bar that belongs to every page does not slide away. A master cannot hold buttons, so a button that takes the learner back (Back to the map) goes on the page, inside the area being framed, or in each framed area.
- It frames the layer where it is now. If the layer moves later (a timeline, a drag), move the view again.
- The view is in page pixels, so resizing the player, or a phone turned on its side, keeps the same layer in frame. If the page changes to a narrow or wide version of itself, the same-named layer is framed on the new one.
- **Changing page starts the new page on its whole view.** The view does not follow a learner from page to page.
- An [embedded page](instances) has a view of its own: Move view on the outer page frames the embedded page as one layer.
- If the learner has asked for less motion (and the project's Reduced motion setting is on), the view jumps to the end instead of travelling.

## In a script

\`await ix.moveView('Panel 2', { padding: 40, maxZoom: 4, duration: 600, ease: 'easeInOut' })\` travels there and finishes when it arrives. \`await ix.resetView({ duration: 400 })\` goes back to the whole page. See [Scripts](scripts).`,
  },
  // ---------------------------------------------------------------- motion
  {
    id: 'timelines',
    title: 'Timelines and keyframes',
    group: 'Motion',
    summary: 'Animate properties with keyframes, record mode, looping and playback.',
    keywords: 'animation animate keyframe key record playhead loop ping pong autoplay speed duration track copy paste snap stagger offset text change words swap hold square dip fade blur typewriter',
    body: `Each artboard can have any number of timelines. A timeline has **tracks**; each track animates one property of one layer through **keyframes**.

For the common cases there is no need to build one: [Animation presets](animation-presets) (Fade in, Slide in, Pop, Pulse, Shake, Fade out) write a timeline and its trigger for you.

## Adding keyframes
- Press **Record** (the red dot). A red bar at the top of the Inspector says **Recording keyframes at …**. While recording, every change you make to an animatable property at the playhead becomes a keyframe. Press it again to stop.
- Or click the diamond next to a field in the inspector to key the value it shows at the playhead (between two keys, that's the in-between value). With several layers selected it keys all of them. The diamond is filled when there's already a key at the playhead, and clicking it then updates that key.
- Once a property has keys on the open timeline, changing it in the inspector or on the canvas changes its key at the playhead (or adds one there), with or without Record, since the value you see is the timeline's. To change a layer's own value, the one it has before the timeline plays, switch to **Design view (no timeline)**.
- On a timeline set to **Whole frames**, a key goes on the start of the frame the playhead is in.
- Or select a layer, choose a property in the dropdown at the top left of the Timeline and press **+ Key**.
- Drag keys to retime them, <kbd>Shift</kbd>-click to select several, <kbd>Delete</kbd> to remove. The diamond on a layer's own row moves all of that layer's keys at that time. See [Copy, snap and stagger keys](timelines#copy-snap-and-stagger-keys) for the rest.

## Copy, snap and stagger keys
**Copy and paste.** Select keys (on one track or several, with <kbd>Shift</kbd>-click or by pressing a layer's own diamond), press <kbd>Ctrl</kbd>+<kbd>C</kbd>, move the playhead and press <kbd>Ctrl</kbd>+<kbd>V</kbd>. The first copied key lands on the playhead and the others keep their spacing, values and easing. <kbd>Ctrl</kbd>+<kbd>X</kbd> copies and removes them. The pasted keys end up selected, and one <kbd>Ctrl</kbd>+<kbd>Z</kbd> takes the whole paste back. Where they go:
- By default back onto the tracks they came from.
- Select a different layer on the canvas (when the keys came from one layer) and they go onto the same properties of that layer, with a new track where it has none. Properties that only mean something on the layer they came from (draw order, solo child, shape points, shader uniforms) are left out, and the message says so.
- Select the keys of one other track (when you copied from one track) and they go onto that track. The two properties must hold the same kind of value (a number onto a number, a colour onto a colour); otherwise nothing is pasted.
- A pasted key replaces any key already at that time on the track. Keys that would land past the end of the timeline are left out.

Pressing <kbd>Ctrl</kbd>+<kbd>C</kbd> copies keys while your last click was in the timeline, and layers otherwise.

**Snapping.** While you drag keys they pull onto the playhead (where it was when you grabbed the key) and onto markers when they come within a few pixels, and the keys you are dragging keep their spacing. Away from both they follow the 10 ms grid (100 ms with <kbd>Shift</kbd>). Hold <kbd>Alt</kbd> to drag without the pull.

**Stagger.** Select two or more layers that have keys on the timeline and press **Stagger…** in the Timeline bar. Enter a step in milliseconds: the first layer stays where it is, the next one's keys move later by the step, the next by twice the step, and so on. The order is the Layers panel's, top to bottom; layers with no keys on the timeline are skipped. A negative step runs the other way. Run it again and the offsets add up. If any key would leave the timeline, nothing moves and the message says how long to make it. It is one undo step.

## Keys on the keyboard
These work after you click in the Timeline. The full list is on the [Keyboard shortcuts](shortcuts#timeline) page.
- <kbd>Space</kbd> or <kbd>K</kbd> plays and pauses. <kbd>J</kbd> or <kbd>Home</kbd> goes to the start.
- <kbd>,</kbd> and <kbd>.</kbd> step back and forward one frame. Add <kbd>Shift</kbd> to jump between keys instead.
- <kbd>P</kbd>, <kbd>S</kbd>, <kbd>R</kbd>, <kbd>T</kbd> and <kbd>A</kbd> take you to the selected layer's **P**osition, **S**cale, **R**otation, opacity (**T**ransparency) and **A**nchor point. The Properties panel opens that field and focuses it, and the Timeline marks that property's track if the layer has one.
- <kbd>Shift</kbd>+<kbd>L</kbd> shows or hides [the list of timelines](timelines#the-list-of-timelines).

## When two timelines animate the same thing
If two timelines on a page both animate the same property of the same layer (both move Box's X, say), the list of timelines warns on each of them: **⚠ Also animated by** and the other timeline's name, with the layer and property. Nothing is wrong while only one of them plays. If both play at once, the one further down the list is applied last and wins; the warning's tooltip says which. Move the timelines in the list, animate different properties, stop one before the other starts, or use a **Blend in** to hand over.

## Timeline settings
The Timeline bar shows a short summary (length, loop, speed, autoplay, frame rate). Click the **gear** beside it to change them, and to rename the timeline; Esc or a click outside closes it.

| Setting | Meaning |
|---|---|
| Length | Duration in milliseconds |
| **Play once** / **Loop** / **Ping-pong** | What happens at the end |
| Autoplay | Start when the artboard is shown |
| Speed | Playback rate (2 is twice as fast). To play backwards use a **Play or stop an animation** node set to **Play in reverse** |
| Frame rate | Frames per second the animation was made at (1 to 240); 0 leaves it free |
| Whole frames | Shown once a frame rate is set. Values are read at the start of the frame, so they step from frame to frame instead of gliding. Playback time, markers, sound and captions still use the real time. Applies in the player, blends and the canvas. Imported animations that snap to frames (for example 24 fps hand-drawn motion) come in with it on |

![The Timeline bar with its settings open: name, length, loop, autoplay, speed and frame rate.](help/timeline-settings.png)

A timeline can also carry **sound** (a voice-over that follows the playhead, with a waveform) and **captions** (timed text with a transcript for viewers). See [Narration, captions and transcript](captions).

The line between two keys is a **tween**: it shows its [easing](easing) as a little curve. Click it to choose how the value moves from the first key to the second (or *Use for all tweens*). In the Tween panel, drag the two handles on the graph to make your own curve; the dashed lines mark the start (0) and end (1) values, and the graph grows to show overshoot. Select a key to change its time or value.

## Changing text over time
Words can change on a timeline too: a title that says *hello* at 0 and *world* at 1 second. Every field that can be animated has the diamond, and that includes **Text** (and a button's **Label**, **Visible**, **Disabled**, a link's address and so on). To change text:
1. Open the Timeline, select the text layer and put the playhead where the first words should show. Click the diamond beside **Text**.
2. Move the playhead to when it should change, type the new words in the **Text** field (or turn on **Record** first), and click the diamond again.

Text does not glide: it holds the old words until the next key and then switches. So text keys are drawn as **squares** joined by a flat bar, not as diamonds with a curve. (True/false values such as **Visible** and **Disabled** are drawn the same way.) There is no easing to set for them. Words are never mixed in between, even when they look like a colour, such as *red*.

## Swap text
A hard switch can look abrupt. Right-click a text key (or select it and press the menu key, or open its **Keyframe** panel) to add a **Swap text** dip: the old words fade or blur out, the words change while they are hidden, and the new words come back in.

Choose **Fade out and in**, **Blur out and in** or **Fade and blur**, and how long each side lasts: **Quick** (150 ms), **Normal** (300 ms) or **Slow** (600 ms), or type your own in the Keyframe panel.

The dip is made of ordinary keys on the layer's *Opacity* and *Blur*, so you can move or reshape them afterwards. It is cut short where another text key is close. For viewers who ask for less motion the dip is left out and the words change at once. The first text key has no earlier words to change from, so it has no dip.

The **Keyframe** panel at the right of the timeline holds the selected key's settings. When they are taller than the bottom panel it scrolls by itself (the lanes stay where they are), so the last setting is always reachable.

**Swap text stays with its text key.** Drag the text key, or type a new time for it, and its dip moves by the same amount. Delete the text key and its dip goes too. The dip's keys that are tied to the text key are drawn as hollow diamonds.

Edit one of the dip's own keys by hand (drag it on its own, or change its time or value) and that key lets go and is an ordinary key from then on, while the rest still follow. To make the dip as plain keys that never follow, turn off **Keep the dip with this text key** in the Keyframe panel.

Moving the dip does not re-fit it: it keeps its length, so if it lands on another text key, run **Swap text** again. Running it again on the same key replaces the dip.

## Markers
A **marker** is a named point in time. Press **+ Marker** to add one at the playhead; it shows as a flag on the ruler and is called *Marker 1*, *Marker 2* and so on until you rename it. **Click** a marker to select it: it turns yellow, a dashed line runs down through the tracks, and a **Marker** panel appears at the right of the timeline with its name, its time, and (when [Steps](steps) use the timeline) its title and caption.

Drag it to move it, press the <kbd>←</kbd> and <kbd>→</kbd> arrow keys to nudge it (10 ms, 100 ms with Shift, or one frame when the timeline has a frame rate), and press <kbd>Delete</kbd> to remove it. Right-click a marker for the same things as a menu, and right-click the ruler to add a marker there.

To **do something when playback reaches a marker**, select it and press **+ When the playhead reaches this…**. That adds a **When an animation reaches a marker** node for the marker and a **Change a value or counter** node after it, and opens the Interactions tab on the Set variable node: pick the variable and the value there. The Marker panel says how many interactions already use the marker and has an **Open** link to them. If you rename the marker the nodes follow it.

A **When an animation reaches a marker** node runs its flow whenever playback passes the marker: going forwards or in reverse, and on every lap of a loop or ping-pong. Leave *Marker name* empty to react to every marker on the timeline; \`event.marker\` and \`event.time\` say which one fired. Scrubbing and seeking do not fire markers, only playing.

![The timeline bar and tracks. The flag on the ruler is a marker.](help/timeline-markers.png)

## The list of timelines
Beside the Timeline is a list of every timeline on the open artboard (or component), so you can see what is there and what is missing without opening a dropdown. Each row shows the timeline's length, whether it plays once, loops or ping-pongs, how many layers it animates, and what plays it (an interaction, a joystick, a blend, or its own autoplay). **Nothing plays it** means no interaction, joystick, blend or autoplay starts it yet.
- Click a row to open that timeline. The first row, **Design view**, goes back to the layers as they are.
- Select a layer on the canvas and the rows of timelines that animate it are marked **Animates ...** with a bar at their left.
- The open timeline's row shows its buttons (move, rename, duplicate, delete); every row has the same actions on right-click.
- Double-click a name, or use the pencil, to rename it. Two timelines on one artboard cannot share a name.
- Drag a row, or use the arrows, to reorder. The order matters for timelines that **hold their end pose**: a later one wins over an earlier one on the properties both key.
- The copy button makes a duplicate right after it (it does not autoplay, so the two do not both start). The bin deletes it and warns first when something plays it: those interactions will stop working until you point them at another timeline.
- On a component (a page that other pages place as a layer) the list says *Components usually have a timeline for each state. Missing:* and offers **+ Idle**, **+ Hover** and **+ Pressed** buttons for any that are missing. Each adds an empty timeline with that name. A timeline named with a word like rest, over, click or down counts as that state.
- To hide the list, press the **x** at its top. To bring it back, press **Show the list** on the Timeline bar (in Design view), tick **Show the list of timelines** in the **View** menu, or press <kbd>Shift</kbd>+<kbd>L</kbd>. Your choice is remembered for you.

## Sound and captions rows
Sound, Captions and Descriptions sit under the ruler in one group. When a timeline has no sound, captions or descriptions the group is folded to a single row, **Sound and captions**, that says what is in it. When it has some, the group is open. Click the arrow on that row to open or fold it by hand. Folded, the row still draws a mark for each clip and each cue along the time axis, so you can see where they are.

The **View** button (the eye) on the Timeline bar opens a menu with **Show the Sound lane**, **Show the Captions lane** and **Show the Descriptions lane**, which hide a lane altogether, and **Fold Sound and captions when empty**, which you can untick to keep the group open. Hiding a lane also hides its Add controls: tick it again in the same menu. These choices are kept for you across projects.

## Design view and timeline view
There are two ways to look at an artboard.

- **Design view**: the canvas shows the layers as they really are, with no animation applied. This is where you place and style things. Opening an artboard starts here, and the Timeline tab says **Design view: the canvas shows the layers as they are. Choose a timeline to see and edit its animation.**
- **Timeline view**: choose a timeline from [the list](timelines#the-list-of-timelines) beside the Timeline (or the dropdown at the top left of the Timeline tab) and the canvas shows that timeline at the playhead. Drag the playhead to see any frame, and with **Record** on, changes become keyframes.

Choose **Design view (no timeline)** in the same dropdown to go back. Record turns itself off when you do.

## Switching children and draw order
Two properties are not numbers. **Solo: active child** on a [solo group](groups-frames) switches which child shows, and **Draw order (children)** changes which child is in front. Both step at their keys instead of blending. Key them from the group's Solo and Draw order sections in the inspector.

## Playing from interactions
**Play or stop an animation** plays, restarts, pauses, stops, reverses, toggles or jumps to a time in a timeline. Give *Play*, *Restart* or *Reverse* a **Blend in** time (ms) to fade the timeline's pose in over the pose the layers have now instead of cutting to it: numbers and colours mix, anything else switches once the new pose weighs more. That is how to switch between looks (idle to wave) smoothly. Blend-in is off with reduced motion.

For what the look being left does meanwhile, the easing of the blend and cutting in on one, see [Transitions between looks](timelines#transitions-between-looks). From scripts: \`ix.timeline('Intro').play()\`. **When an animation finishes** fires when one finishes, and **When an animation reaches a marker** fires at each [marker](timelines#markers).

## Transitions between looks
A transition is a **Blend in** on the node that starts the next look (**Play or stop an animation**, or **Start a blend** for a [blend](blends)). These settings shape it:

| Setting | What it does |
|---|---|
| Blend in (ms) | How long the new look takes to take over. 0 cuts straight to it |
| Blend easing | The curve of the take-over. Linear is an even cross-fade; *Ease in* starts slowly, *Ease out* starts fast, or draw a bezier curve |
| Blend out of | The timelines and blends being replaced, by name: \`"Idle"\` or \`["Idle", "Walk"]\`. They **keep running** under the blend-in, so a walk cycle does not freeze mid-step while the wave fades in, and stop when it is done. With no blend-in time they stop at once. Leave it empty to leave things as they are (pause the old timeline yourself) |
| Freeze while blending out | The ones being replaced stand still where they are instead of running on |
| Can be left early | Another change is allowed to cut in before this blend-in has finished |

A blend works as a look too: a timeline can blend into a blend, a blend into a timeline, or a blend into another blend. Into a blend, its whole pose fades in (numbers and colours mix; anything else switches once the new pose weighs more).

Two more nodes make a state machine out of these:

- **Wait for blend-in** holds the flow while a timeline or blend is still blending in, so a change does not cut it short. It lets the flow through at once if the blend-in is marked *Can be left early* or nothing is blending in. With **Give up instead of waiting** the change is dropped instead, like a button press that is ignored during a transition.
- **Wait for time in timeline** holds the flow until a timeline has played to a time in milliseconds or a percentage of its length (an exit time: leave the idle only after it has played half through). It carries on at once if the timeline is already past that time.

Put **Wait for time in timeline** after a condition to leave "no sooner than" a point in the animation, and **Wait for blend-in** just before a change of look that should not interrupt the last one. **Random** (in the [interaction graph](interactions)) picks the next look.`,
  },
  {
    id: 'animation-presets',
    title: 'Animation presets',
    group: 'Motion',
    summary: 'Fade in, Slide in, Pop, Pulse, Shake and Fade out on any layer, with one click.',
    keywords: 'animate animation preset fade in slide in pop pulse shake fade out entrance appear intro attention wiggle bounce click page opens delay reduced motion',
    body: `**Animation presets** are ready-made movements for a layer: Fade in, Slide in, Pop, Pulse, Shake and Fade out, each added with one click and no timeline to build.

Select a layer and open **Animate** in the Properties panel (or right-click the layer and choose **Animate**). Pick a preset and the layer is animated.

![The Animate section of the Properties panel: the six preset buttons, When, Slide in from, Delay and Length.](help/animation-presets.png)

## The presets
- **Fade in**: starts clear and fades up to how the layer is now.
- **Slide in**: glides in from the left, right, top or bottom while it fades up. It travels a fifth of the page (never less than 60 or more than 400 pixels).
- **Pop**: springs up from half size with a little overshoot.
- **Pulse**: swells by about a tenth and settles back, to catch the eye.
- **Shake**: swings side to side and settles, for "not quite".
- **Fade out**: fades away. The layer stays on the page, just clear.

Every preset ends with the layer as it was (Fade out ends clear), so you can still design the layer as normal.

## When it plays
**When** picks what starts it: **The page opens**, or **This layer is clicked**. **Delay** waits before it starts and **Length** changes how long it takes (0 uses the preset's own). Your choices are remembered, and the right-click menu uses them too. An entrance preset that starts on a click replays the entrance when the layer is clicked.

## What it writes
Nothing is hidden. A preset writes:
- a [timeline](timelines) named for the layer, such as **Title: fade in**, with ordinary keyframes you can move, ease or add to;
- an **On start** (or **On pointer**, click) event in [Interactions](interactions), joined to a **Control timeline** node set to **Restart**.

Choosing the same preset on the same layer again replaces both rather than stacking another. Different presets on one layer each get their own timeline, and you can change what they do by editing the keyframes or rewiring the nodes.

## Auto layout and repeated layers
Auto layout (and a repeater) decides where a layer sits, so it would put a sliding layer straight back. On such a layer **Slide in** grows the layer in from a little smaller as it fades, and **Shake** rocks it a few degrees instead of moving it sideways. The message under the presets says when that happened.

## For people who prefer less motion
The timelines are marked **Skip for less motion** (in the timeline's settings). For someone whose device asks for less motion they jump straight to the last pose instead of playing, so a Fade in just shows the layer and a Fade out hides it. This works however the timeline is started, and does not need the project's **Respect reduced motion** setting.

Text can also be animated letter by letter: see [Text modifiers](text-modifiers).`,
  },
  {
    id: 'shape-morphing',
    title: 'Shape morphing and the Bend tool',
    group: 'Motion',
    summary: 'Bend edges into curves, key the points of a path and morph one shape into another.',
    keywords: 'morph morphing vertex vertices points path shape keyframe bend curve warp handle tween blob',
    body: `Every point of a path, and the two handles on it, can be animated. Moving points over time makes a shape **morph**: a circle that squashes, a blob that wobbles, a mouth that opens.

## Bend an edge
1. Pick the **Bend** tool (<kbd>W</kbd>).
2. Move over an edge: the pointer becomes the **bend cursor** (an arrow with a bowed line) when a press there would bend it, and stays a plain arrow when it wouldn't. Press on the edge and drag. The edge turns into a curve that follows the pointer; a straight edge becomes curved by moving the handles of the two points at its ends.
3. Hold <kbd>Alt</kbd> to bend one side only: just the handle at the nearer end moves and the far end stays as it is.

On a rectangle, ellipse, polygon or star the tool first asks to **convert it to a path** (its outline needs points to bend). Its place, fill, stroke and keys stay; its corner radius, sides or inner ratio are replaced by the points, and its width and height no longer stretch the outline. You can also convert from the inspector (*Convert to path*).

## Morph a shape
1. Select the path layer and open the **Timeline** tab (make or pick a timeline).
2. Put the playhead where the morph starts (usually 0) and press **◆ Key shape** in the path's inspector section. Every point, and the handles it has, gets a key.
3. Move the playhead to where the shape should end up and turn on **Record**.
4. Edit the shape: drag points and handles in point-edit mode (double-click the path, or <kbd>Enter</kbd>), or drag edges with the Bend tool. Each point you change is keyed at the playhead; the points you leave alone stay where they were.
5. Play it, or scrub: the shape blends between the two poses. Click the line between two keys to change the [easing](easing).

Without Record, point edits change the layer's own shape and add no keys (where a point is keyed, the canvas shows its keys, not the layer's own shape, so edit keyed shapes while recording). **◆ Key shape** at a later time keys the shape as the canvas shows it there, which is a quick way to hold a pose.

## In the timeline
A path layer's shape keys are grouped by point: **Shape: point 3** holds that point's X and Y and the in and out handle numbers. Click a point's name to fold or open it (layers with many points start folded). The diamonds on a point's row stand for all its keys at that time: drag them to retime a point, select them and press <kbd>Delete</kbd>. Open the point to select single keys, edit a key's value, or click the line between two keys to change its easing. The **×** on a point's row removes its keys; **Clear shape keys** in the inspector removes every shape key of the layer from the open timeline.

## Adding and removing points
Point numbers are shared by all the keys of a path, so the editor keeps them in step:
- **Add a point** by double-clicking the outline while editing points. The point sits on the curve and the outline does not change. In every timeline that keys the path, the new point gets a key at each of the path's key times, placed on the curve of that frame (and its two neighbours' handles are adjusted to match), so existing morphs keep their shape. Later points are renumbered.
- **Delete a point** (select it, press <kbd>Delete</kbd>): its keys go and later points are renumbered in every timeline. In each frame the neighbours join directly, so the outline loses that corner.
- A handle that did not exist before (a corner you bend into a curve) is keyed as zero at the path's earlier key times, so earlier poses stay straight. A point's X and Y keyed for the first time at a later time hold that value before it, like any other property.

## Good to know
- Keys hold point positions in the layer's own coordinates. A path with shape keys keeps its box and points as they are when you leave point-edit mode, and resizing the layer scales its own shape but not its keys; resize before you key.
- Morphs look best when the two poses have the same points in the same order. Add points to the simpler pose first, then key.
- Turning a point between curve and corner (<kbd>Alt</kbd>-click) while recording keys that point's handle numbers at the playhead.
- Imported Rive animations with moving vertices use the same keys, so you can edit them here.`,
  },
  {
    id: 'easing',
    title: 'Easing',
    group: 'Motion',
    summary: 'How a value moves between two keyframes.',
    keywords: 'ease interpolation curve bezier linear step elastic bounce back cubic',
    body: `| Easing | Feels like |
|---|---|
| linear | Constant speed |
| step | Jumps at the next key (no in-between) |
| easeIn | Starts slow, ends fast |
| easeOut | Starts fast, settles gently |
| easeInOut | Slow at both ends |
| backIn / backOut | Pulls back before, or overshoots after |
| elasticOut | Springs past and wobbles into place |
| bounceOut | Bounces at the end |
| Custom bezier | Your own curve: drag the two handles |

The same names work in **Animate a layer's setting** nodes and in \`node.animate(prop, value, { ease: 'easeOut' })\`.

## Choosing and drawing an easing
On a timeline, click the line between two keyframes (a *tween*). The **Tween** box shows the curve. Pick a name from **Ease**, or drag the two round handles on the graph to draw your own: the dashed lines mark the start (0) and the end (1) values, and the graph grows to show overshoot. **Use for all tweens** gives every tween in the timeline the same easing.

![The Tween box: a curve with two draggable handles, the Ease menu and Use for all tweens.](help/easing-editor.png)`,
  },
  {
    id: 'joysticks',
    title: 'Joysticks',
    group: 'Motion',
    summary: 'Scrub one or two timelines from numbers, for dials, eyes that follow the pointer and blends.',
    keywords: 'joystick blend scrub drive timeline progress follow pointer dial gauge',
    body: `A **joystick** connects numbers to timeline positions. Instead of playing over time, the timeline sits at the position the numbers say.

Add one in the **Joysticks** section of the artboard (select the artboard).

- **X timeline** and **Y timeline**: one or two timelines to drive (Y is optional).
- **X value** and **Y value**: [expressions](expressions) from 0 to 1, for example \`pointer.x / artboard.width\` or a variable \`volume\`.

- **Handle**: a layer (a knob or stick) that something else moves, for example a drag. Where its origin sits inside the **Area** (a rectangle in artboard pixels, shown when a handle is chosen) is \`handle.x\` and \`handle.y\`, from 0 at the left and top to 1 at the right and bottom. Use them in the value expressions: \`handle.x\` for X and \`handle.y\` for Y give a stick that scrubs two timelines, and \`1 - handle.x\` turns an axis round. Without a handle both are 0.5.

Examples: a dial that turns with a variable, a character whose eyes follow the pointer (a left-right timeline and an up-down timeline), or a gauge that fills with a score. \`pointer\` (\`{x, y}\` on the artboard) and \`artboard\` (\`{width, height}\`) are in scope.`,
  },

  {
    id: 'blends',
    title: 'Blends',
    group: 'Motion',
    summary: 'Mix several timelines at once, weighted by numbers: idle, walk and run by speed, or a lean on top of a loop.',
    keywords: 'blend mix weight 1d direct additive layer timelines locomotion speed rive blend state input transition smooth ease exit time gradually jump',
    body: `A **blend** plays several [timelines](timelines) together and mixes their poses. How much each one counts comes from number [variables](variables), so a single number can turn *idle* into *walk* into *run*.

Add one in the **Blends** section of the artboard (select the artboard; it sits directly above **Joysticks**), then start it with a **Start a blend** node (or tick *Start with the artboard*). **Stop a blend** ends it.

![The Blends section with the example blend: Mode, Input, Start with the artboard and two timelines.](help/blends-section.png)

## Quick start: try the example
1. Click an empty part of the canvas so the **artboard** is selected (the inspector shows the artboard's settings).
2. Open the **Blends** section and click **Build an example to try**. On the artboard you get a ball and, under it, a slider with the caption **Drag me: blend weight** (with *0 = small and red* and *1 = big and blue* at its ends and the live value of *mix* below it). Behind them are two timelines (*Example: small and red* and *Example: big and blue*), a variable called *mix* that the slider is bound to, and a blend that starts with the artboard.
3. Click **Preview** (the button at the top right of the editor). The artboard opens in the Preview window: the slider is the horizontal bar under the ball. Drag its knob from the left end to the right end. At 0 the ball is small and red, at 1 it is big and blue, and in between it is a mix of the two. (In the Preview window's left panel, **Variables (live)** also has a *mix* box you can type a number into.)
4. Open either example timeline to see that each one is just a pose: the same values at the start and the end.

![Preview of the example: changing mix from 0 to 1 turns the small red ball into the big blue one.](help/blends-mix.mp4)

## Make your own, step by step
1. **Make the poses.** Create one timeline per pose (say *Idle*, *Walk*, *Run*) and key the layers in each. A pose can be still (the same keys at the start and end) or a loop that moves.
2. **Make the number.** In the **Variables** tab add a *number* variable, say *speed*. Anything can change it: a slider (an **Input field** with type *Range* bound to the variable), a **Change a value or counter** node, a [joystick](joysticks), or a script.
3. **Add the blend.** Select the artboard, open **Blends** and click **+**. Leave the mode on **1D**, set **Input** to *speed*, and add your timelines with **+ timeline**. Give each one the value of *speed* where it should count fully, e.g. *Idle* 0, *Walk* 1, *Run* 2.
4. **Start it.** Tick **Start with the artboard**, or add a **Start a blend** node to a flow in the Interactions tab.
5. **Preview** and change the number.

Use **Direct** when each pose should have its own weight (e.g. a *smile* and a *frown* amount from two sliders), and **Additive** to layer a small motion (a lean, a breath) on top of whatever is already playing.

## Modes
| Mode | How the weights work |
|---|---|
| **1D** | One *Input* variable is a position. Each timeline sits at a *value* along it. The two timelines either side of the input are mixed in proportion; below the first or above the last, that end timeline counts fully. |
| **Direct** | Each timeline has its own weight: a variable (from 0 up to *Full weight at*, so use 100 for percentages) or a fixed weight from 0 to 1. Weighted timelines are averaged. If the weights add up to less than 1 the rest is whatever the layer already had; if they add up to more than 1 they are scaled down. |
| **Additive** | Each timeline adds its *change from its first frame*, times its weight, on top of the layer's current value. Stopping the blend takes the change back out. |

## What gets mixed
- Numbers (position, size, rotation, opacity ...) and colours are blended.
- Everything else (visible, text, draw order, solo child) takes the value of the heaviest timeline that animates it, as long as the weights covering it add up to at least 0.5. Additive blends leave these alone.
- Only the properties the blend's timelines animate are touched, and only where the weights say something.

## How it plays
While a blend is on, each of its timelines plays on a playhead of the blend's own, following the timeline's loop setting. The same timeline can also play normally. Every frame the order is: normal timelines, [joysticks](joysticks), blends (in the order listed), then Animate property tweens. A blend therefore wins over a normal timeline animating the same property, except that Additive blends add to what the timeline wrote. *Start a blend* does nothing if the blend is already on; *Stop a blend* leaves the mixed pose where it is (Additive blends excepted).

## Easing a jump: Transition
A number that jumps (a counter going from 0 to 1 when a button is pressed) makes the mix jump too. Give the blend a **Transition (ms)** and it eases its own mix to the new number over that long instead, say 250 for a quarter of a second. **Transition easing** shapes it (linear sweeps evenly).

The variable itself changes at once and is not touched, so anything else that reads it is unaffected. If the number changes again half way, the mix turns round from wherever it has got to. With the viewer's reduced motion setting on, the mix follows the number at once. There is no setting on a connector in the graph: connections carry no values here, so the time lives on the blend.

To ease the number itself, so that everything reading it moves smoothly (a bar bound to it, a text showing it), use **Over (ms)** on **Change a value or counter** (Set variable) with *Set to* or *Add*. Use that when you want the number visible as it moves, and a blend's Transition when only the pose should be smooth.

## Imported blend states
Importing a Rive file turns its 1D and direct blend states into blends. Entering the state plays the blend; leaving stops it. Direct blend inputs run 0 to 100 as in Rive.`,
  },

  // ---------------------------------------------------------------- interactivity
  {
    id: 'steps',
    title: 'Steps',
    group: 'Motion',
    summary: 'Turn a timeline\'s markers into the steps of an explainer: Next plays to the next marker, Back plays back, a step bar does the clicking.',
    keywords: 'steps step through explainer next back story walkthrough slideshow tutorial marker caption dots progress scroll scrub scrollytelling stepper wizard',
    body: `**Steps** turn a [timeline's](timelines) markers into the steps of a "watch, then click Next" explainer. You animate the whole story on one timeline and put a marker at the end of each part. Next plays to the next marker and stops there, Back plays back to the one before, and a **step bar** (Back, Next, a dot for every step, "Step 3 of 7", the title and caption) does the clicking. Add or move a marker and the steps follow; nothing is wired by hand.

![The Steps section of the artboard, with the example explainer's four steps.](help/steps-section.png)

## Quick start: try the example
1. Click an empty part of the canvas so the **artboard** is selected.
2. Open **Steps** and click **Build an example to try**. You get a ball, a timeline with four markers (each with a title and a caption), Steps turned on, and a step bar along the bottom.
3. Click **Preview** and press **Next**. The ball grows, rolls across and turns green, one marker at a time. **Back** plays it in reverse. Click a dot to jump straight to a step. The Left and Right arrow keys work too.

## Make your own
1. Build the whole story on **one timeline**: key the layers as they should look at the end of each part.
2. Put a **marker** at the end of each part (**+ Marker** in the timeline bar, at the playhead). A marker at 0 is step 1; the editor adds one for you when you turn Steps on.
3. Click a marker on the ruler: with Steps on its **Title** and **Caption** appear beside the timeline. The title is the marker's name when left empty. A marker you untick **Is a step** stays out of the steps.
4. Select the artboard and open **Steps**. Pick the timeline (or press **Steps** in the timeline bar) to turn them on.
5. Click **Add a step bar**. It is made once as ordinary layers and nodes: restyle it, move it, delete the parts you do not want, or add another. Nothing needs updating when the markers change.

## What Next, Back and the dots do
- **Next** and **Back** play the timeline to the neighbouring marker, at the timeline's speed, and stop exactly on it. Press Next while a step is still playing and it finishes that step and goes on. Press Back and it turns round from where it has got to.
- A dot, **Go to step** with a number, **First step** and **Last step** show that step straight away (one step along plays). With reduced motion on, every move is straight away.
- The **step in view** changes as the move starts, so the caption is always the one for what is playing.
- The timeline does not autoplay: the steps own it. Do not also play it with a node.

## What jumping does with changes your interactions made
A jump shows the timeline's pose at that step. But the learner may have clicked something that changed a layer the timeline never animates, and the timeline cannot undo that. **Back and jumps** in the Steps section decides:

| Setting | Back and jumps |
|---|---|
| **Pose only** (default) | Only the timeline's pose is shown. Layers and values that interactions changed stay as they are |
| **Reset, then pose** | Every layer first goes back to how you authored it (running Animate property tweens stop, other timelines keep their pose), then the pose is shown |

**Next never resets**: it just plays on, so what the learner did in this step is still there in the next. **Variables are never reset** by either setting: use a **When the step changes** node to set them for each step ("when step 3 is chosen, set *answered* to false").

## Step variables and the step list
Turning Steps on creates four variables the player keeps up to date: **step** (the number, from 1), **stepCount**, **stepTitle** and **stepCaption**. Use them in text (\`Step {step} of {stepCount}\`) and [bindings](bindings) (\`step >= stepCount\` for a Next button's *Button disabled*). Tick **Remember** on the step variable to bring a learner back to the step they left on.

Expressions also see \`steps\`, a list with one entry per step: \`step\`, \`title\`, \`caption\`, \`current\` and \`done\`. The step bar's dots are a [repeater](repeaters) over \`steps\`, so there is one dot per marker. A variable or data source of your own called \`steps\` wins.

## Events, nodes and scripts
- **When the step changes** runs when a step is chosen, or (**When**) when its animation has finished. Give a step number to run for that step only. \`event.step\`, \`event.count\`, \`event.title\`, \`event.caption\`, \`event.from\` and \`event.direction\` (1 forward, -1 back) are in scope.
- **Go to step** is the action: next, previous, first, last, or a step number. In a repeated dot use \`event.index + 1\`.
- Scripts have \`ix.steps\`: \`step\`, \`count\`, \`title\`, \`caption\`, \`moving\`, \`next()\`, \`back()\`, \`first()\`, \`last()\` and \`goTo(n)\`.
- In [Results and progress](results), **Complete when** can be **A step-through artboard reaches its last step**.

## Accessibility
- Every step change says "Step 3 of 7: title. caption" through the same live region as the [Announce](accessibility) node (turn it off with **Announce each step**). The first step is not announced.
- Back and Next are real buttons. The dots are focusable (Tab, then Enter or Space), named "Go to step 3: title".
- **Arrow keys step** (on by default): Left and Right go back and forward while focus is inside the player, or when the player is alone in its frame. They are left alone in text fields.

## Scroll to scrub
Pick a frame under **Scroll to scrub** and scrolling it moves the timeline: the top of the scroll is step 1, the bottom is the last step, with the same stretch of scrolling for each step, and the nearest step is the one in view. Next and Back scroll the frame. The frame needs scrolling content taller than itself (a frame's **Scroll** setting, and children that reach past its bottom): **Add a scroll column** makes one, ready to use. Put the story's layers outside it so they stay still while the column scrolls, and put your own words in the column.

## Good to know
- Each artboard has its own steps. A marker's title and caption live on the marker, so editing them in the timeline changes the step bar at once.
- A timeline with no markers has no steps, and then plays as a normal timeline.
- **Turn off Steps** (the bin in the section header) keeps the timeline, markers, variables and step bar.`,
  },
  {
    id: 'captions',
    title: 'Narration, captions and transcript',
    group: 'Motion',
    summary: 'Put a voice-over on a timeline, caption it by pasting a transcript, and let viewers turn captions on, change their size and jump around with the transcript.',
    keywords: 'captions subtitles narration voice over voiceover audio sound transcript srt vtt webvtt waveform speech read aloud closed captions cc accessibility music volume fade deaf hearing',
    body: `A [timeline](timelines) can carry **sound** and **captions**. The sound plays while the timeline plays and stays with it: pause the timeline and it pauses, jump the playhead and it jumps, change the speed and it follows. The captions are timed text that the player draws over the page, with buttons so each viewer can switch them off, make them bigger, or open a **transcript** that jumps the timeline to any line.

## Worked example: narrate a short explanation
![The timeline with a narration clip and its waveform, and four captions under it.](help/narration-timeline.png)

1. Open the **Timeline** tab and pick or make a timeline. In the **Sound** row choose **+ Add sound…** and pick an audio file (**Upload audio…** adds a new one to the project). It appears as a clip with its waveform, starting at the playhead, and the timeline grows to hold it.
2. In the **Captions** row choose **Paste a transcript…**. Paste what the voice says, leave **Timing** on **Across the narration** and press **Make captions**. Each sentence becomes a caption, long ones are split at a comma, and the time is shared out in proportion to the words.
3. Play the timeline (the sound plays in the editor too). Where a caption comes in early or late, drag the caption's edges in the lane, or select it and press **Start = playhead** or **End = playhead** at the right moment.
4. Press **Preview**. The captions show over the page, the **CC**, **A−**, **A+**, **Transcript**, **Sound** and **Pause** buttons sit in the top corner, and pressing a line in the transcript jumps to it.
5. Run the [accessibility check](accessibility-checker). If the narration has no captions, or they cover little of it, it says so.

## Sound
- **Moving and trimming.** Drag a clip to start it later or earlier. Drag its left edge to skip the start of the file, its right edge to stop it sooner. The fields beside the timeline give exact milliseconds.
- **Volume.** The clip has a level, and **volume keys** that multiply it over time: double-click the clip to add one, drag it up and down for the level and sideways for the time. **Fade out** adds two keys for you.
- **Role.** **Narration** (the default) is speech and needs captions. **Music** and **Sound effect** do not. For music that runs across pages, see [Soundtrack music](captions#soundtrack-music). Muting a clip (the **M** button) keeps it in step but silent.
- **It follows the timeline.** The sound plays when the timeline plays forwards inside the clip. It is silent when the timeline is paused, reversed or outside the clip, and it follows the timeline's speed (between a quarter and four times). When a timeline blends in, its sound comes in with it. A timeline that never started stays silent.
- **Speed and pitch.** At another speed a clip keeps its pitch (it is time-stretched, like a browser's own audio player does it), so a voice at 1.25x sounds quicker, not higher. Untick **Keep pitch at other speeds** in the clip's settings for the record-player effect instead: faster is higher, slower is lower.
- **Play sound, with options.** The **Play sound** node has a **Volume** (0 to 1), a **Speed** (0.25 to 4, 1 is as recorded) and a **Loop**. Each one takes a plain value or an expression, so a variable can drive them (a speed slider, a "looping" toggle). **Keep the pitch when the speed changes** is on by default, so a slowed clip stays at its own pitch where the browser allows it. **Stop other sounds first** is for comparing two clips: only one is heard at a time. Leave all of these alone and the node plays the sound once at full volume, as it always did.
- **Which sound.** Pick it in **Sound**, or fill **Sound from expression** to work it out while the project runs: a list item's sound field (an asset's name or id), say, so one button and one node can play any clip in a repeater. When the expression is filled it wins, and an empty answer plays nothing.
- **Stopped, and what is playing.** **Play sound** and **Play recording** have a **Stopped** output. Wire it and **When it finishes** only continues when the sound really ends; if a **Stop sound** node (or another sound with **Stop other sounds first**) cuts it short, the flow goes out of **Stopped** instead. With the next node set to run straight away, or a loop, **Stopped** still fires later when it is stopped. Leave it unwired and nothing changes from before. In formulas, \`soundPlaying()\` is true while any Play sound sound is going (\`soundPlaying("Ding")\` for one asset by name), and \`soundsPlaying\` lists their names, so one button can read "Stop" while its sound plays. Scripts have \`ix.soundPlaying()\` and \`ix.soundsPlaying()\`.
- **Stopping a loop.** A looping sound plays until a **Stop sound** node ends it (all of them, or just one sound), or until the viewer leaves the page, pauses the project or the tab goes to the background (the soundtrack is the exception: it carries on across pages). A loop never finishes, so the next node runs straight away. **Stop sound** also cuts a sound that is still playing once. It does not touch timeline audio, which follows its timeline.
- **Media keys don't touch it.** Sound plays through the browser's Web Audio, not an audio player of its own, so the keyboard's play/pause key, headphone buttons and the system's media controls don't stop it behind the project's back. Only the project (its timelines and **Play sound**) decides what sounds.
- **When the browser says no.** Browsers will not start sound until the viewer has clicked, tapped or pressed a key. Then the player shows **Sound is waiting. Press to start it**, and any click or key press on the page starts it too. That includes a **Play sound** that runs before anyone has clicked (from **When the page is shown** or a timer): it waits and plays at that first press. If several are waiting, only the latest plays, so a run of hover sounds doesn't all go off at once. Put a **Start** button in front of an autoplaying narration if the first seconds matter.

## Soundtrack music
Music that carries on from page to page, instead of ending when the page changes.

1. In **Interactions**, add a **Play sound** node and pick the music.
2. Tick **Soundtrack: keep playing on the next pages**, and **Loop** too if the music should go round.
3. Start it from the first page (or any page). Every page can safely start it.

Without the nodes, **+ When clicked…** on a layer has **Play music that carries on across pages** and **Stop the music**.

What it does:
- It carries on when the page changes, and keeps going silently if the project is paused or the tab is hidden, coming back with the page.
- It goes quiet (to a quarter) while a narration clip, a description or **Speak** is heard over it, and comes back up after.
- There is one soundtrack at a time. A page that starts the one already playing carries on, with no second copy. Starting a different one crossfades to it.
- It ends at a **Stop sound** node (it fades out), when the project is closed, or when the viewer starts over.
- Starting it inside an embedded page still makes it the project's.
- The viewer's sound button silences it like any other sound.

## Captions
- **Typing, pasting, importing.** Double-click empty space in a caption lane for a new caption, or use the **Captions** menu: **New caption at the playhead**, **Paste a transcript…**, **Import WebVTT or SRT…**, **Export WebVTT**, **Export SRT** and **Add a language…**.
- **Pasting.** Cut by sentence, line or paragraph. Time them **across the narration** (or the whole timeline), **one per marker** (a [marker](timelines) at the start of each new caption), or **at reading speed**. A transcript with times at the start of its lines ("0:12 Welcome", "[01:05] Next") keeps them.
- **Each caption** has its words, an optional **speaker** (shown as "Dr Lee: …"), and a start and end. **Split at playhead** and **Merge with next** reshape them.
- **Languages.** Add a track per language. With more than one the viewer gets a language menu; the transcript follows.
- **Video layers** take captions too: select the layer and use **Captions** in its settings. They show through the video's own caption display and follow the viewer's CC button. Import a WebVTT or SRT file made for this video; its times are seconds from the start of the video. A video with no captions makes the accessibility check ask you to confirm it has them.
- **Describing the picture.** Captions say what is heard. For what is only in the picture, see [Describe what you see](describe-what-you-see).

## What viewers see
Captions are on to start (unless you turn **Captions on to start** off in Project settings) and the viewer's choices (on or off, size, language, sound) are remembered in their browser. The **Captions and narration** section of the Project settings sets the look: the caption box's position, size, colours and font, or **A text layer of my own** (the player fills a text variable, and **Add a caption layer** makes the layer), and whether the buttons show. If you hide them, the **Captions and sound** [node](interaction-nodes) does the same jobs from your own buttons.

## Transcript and screen readers
The transcript is a labelled region of buttons, one per caption, with its time, the speaker and the words; the one showing is marked current. It is the way for a screen reader user to read what is said, so the caption box itself is hidden from screen readers (they would otherwise talk over the narration). Escape closes the transcript and returns focus to its button. Every viewer button works from the keyboard. When the timeline or a video layer has [descriptions](describe-what-you-see), the transcript lists them among the captions and is called **Transcript with descriptions**.

## Draft voice
Tick **Read aloud (draft voice)** on a caption track and the player reads each caption aloud with a voice installed on the viewer's computer, as a stand-in until the real recording is made. It uses only voices that run on the device: a voice that sends the words to an internet service is never used, and a device with no suitable voice says nothing. Browsers cannot save speech as a file, so this cannot make a recording for you; record the narration and add it as sound.

## With Steps
A [Steps](steps) timeline can carry sound and captions too: Next plays the narration to the next marker and it stops there. The step's own caption (on the marker) stays a separate thing in the step bar.

## Good to know
- Sound and captions belong to a timeline, so they stop with the artboard. An artboard shown inside another (an instance) brings its own.
- Exported files and share links carry the audio inside them, so a long recording makes a larger file.
- The timeline length is not changed by captions; adding a sound makes the timeline at least as long as the sound.`,
  },
  {
    id: 'describe-what-you-see',
    title: 'Describe what you see',
    group: 'Motion',
    summary: 'Add short descriptions of what is on screen to a timeline or a video, read by the viewer\'s own voice in the gaps, and listed with the captions in one transcript.',
    keywords: 'audio description described video describe picture blind low vision screen reader transcript with descriptions wcag 1.2.5 ducking voice narration accessibility visual',
    body: `Captions say what is **heard**. Many videos and animations also carry information only in the **picture**: a graph that rises, a diagram that builds, a gesture, text on a slide. People who cannot see it miss that part. A **description track** is short timed sentences saying what is on screen when it matters.

**This is a cheaper aid, not a recorded described version.** The words are read by a voice already on the viewer's device, so it sounds like a screen reader, not a person. Where a course is formally required to have an audio described version, record one and use this as well, or instead mark the accessibility finding reviewed. The transcript with descriptions below always works, with or without a voice.

## How it works for the viewer
- The description cues are never drawn. When the viewer has **Descriptions** on, a voice on their device reads each one as the timeline (or the video) reaches it, in the gap where you put it, and the sound is **turned down** while it speaks, then back up.
- The **Descriptions** button sits with the caption buttons. It only shows when a voice on the device can read one, and it starts **off** unless you tick **Descriptions on to start** in Project settings (Captions and narration). The viewer's own choice is remembered in their browser.
- Pausing, jumping to another point or turning descriptions off stops the voice. A description is read once as the media reaches it; jump back and it is read again.
- If a description is still being read when the next one comes up, it is not cut off: the next waits (a few at most).
- Only voices that run on the device are used. A voice that sends the words to an internet service is never used, and nothing is recorded.
- The viewer's sound button also mutes the voice, and the read-aloud speed they chose applies.

## Worked example: describe a lecture clip
1. Caption the clip first (see [Narration, captions and transcript](captions)) so you can see where the speech is and where it is not.
2. On a **timeline**: in the **Descriptions** row choose **New description at the playhead**, then type one sentence in **Text**. For a **video layer**: select it and use **Add one** under **Descriptions (what is on screen)** in its settings, then set **From**, **To** and the text.
3. Put each one in a **gap** between speech. A description that overlaps a caption is drawn with a dashed amber edge in the lane (and flagged in the layer's settings) because the voice would talk over the speaker.
4. Press **Preview**, turn **Descriptions** on and play it. Listen on a phone too: a synthetic voice over the speaker is the thing to check.
5. Open the **Transcript with descriptions** and read it start to finish. If it makes sense without the picture, the descriptions are doing their job.

## Describing well
- Say what a person who could see would **need** to follow, not everything. Do not repeat what the narration already says.
- Present tense, plain words: "A line graph appears. Hours of study are on the side and weeks along the bottom. The line climbs steadily."
- Read out text that appears on screen and matters (a title, a formula, a label).
- Name people the way the speech does. Do not add opinions ("a beautiful chart").
- Fit the gap: about two or three words a second, so ten words need roughly four seconds. The voice speeds up a little to fit and never above a clear pace.
- Describe a diagram once, in the order you would explain it. For a long or dense one, also put the full description in the page's text.

## Timelines and video layers
- **Timelines.** The **Descriptions** row sits under **Captions**. It works like captions: lanes of cues you drag and retime, one track per language, **Import WebVTT or SRT…**, **Export WebVTT**, **Export SRT** and **Add a language…**. The viewer's caption language picks the descriptions in that language when there is one.
- **Video layers.** In the layer's settings, **Descriptions (what is on screen)**: add, retime, import or export a WebVTT file made for this video, and set the **Language** (it picks the voice). Times are seconds from the start of the video. The video is turned down while a description is read, and put back to the level the viewer had.
- A second cue track is a second thing to keep in step. When you replace a video or re-time a timeline, check the descriptions again.

## Transcript with descriptions
With descriptions on the page the viewer's **Transcript** button opens **Transcript with descriptions**: the captions and the descriptions in one list in time order (a description comes first when it starts with the words), each line a button that jumps there. Each description line says **Description** in its text, so a screen reader or a braille display tells it apart, and a tick box hides the descriptions to read just what was said. It works when there is no voice, and it is ordinary page text, so it can be searched. A video layer with descriptions gets its own group in the transcript with its captions and descriptions together.

## Your own buttons
If you hide the viewer buttons in Project settings, the **Captions and sound** [node](interaction-nodes) has **Descriptions: flip**, **on** and **off**.

## Not done yet
Reading **while the video waits** (it pauses itself for a description that does not fit a gap) is not built. For now keep descriptions short enough to fit the gaps, or leave a longer pause in the video.

## Good to know
- The [accessibility check](accessibility-checker) asks you to look at a video without captions and points here for the pictures (WCAG 1.2.5). It cannot tell whether a description is accurate.
- Exported files and share links carry the descriptions inside them.
- The **Described video** starter in the Templates tab has a video layer with the track wired up and a one-page checklist on describing well.`,
  },
  {
    id: 'read-aloud',
    title: 'Read it to me',
    group: 'Interactivity',
    summary: 'Let learners hear any text, question or feedback with a voice on their own device: a Listen button, a Read aloud node, a project setting and a speed choice.',
    keywords: 'read aloud listen speak speech voice text to speech tts narrator dyslexia low vision say it like pronunciation speed rate 0.75 1.25 1.5 voiceAvailable ix.speech accessibility',
    body: `**Read it to me** lets a learner hear what is on the page. The words are spoken by a voice already installed on **their own device**: nothing is recorded, saved as a file or sent anywhere, and nothing needs permission. It helps learners with dyslexia, low vision, a second language or a tired pair of eyes, and it is never the only way to get at something (images still need a text alternative).

## Three ways to use it
- **Project setting.** In Project settings open **Read aloud** and tick **Offer read-aloud**. Every artboard gets one **Listen** button, a pause and a speed choice in the same corner. It reads the text layers that show, in layer order. Set **Language** (such as *en* or *fr-CA*) so only a voice for that language is used.
- **A Listen button layer.** Press **Add a Listen button to this artboard** in the same section. It is an ordinary button with two nodes behind it (one reads the artboard, one stops it), and a line that shows when the device has no voice. Restyle and move it as you like.
- **The Read aloud node.** In the Interactions tab, **Read aloud** says a text expression, a question and its options, the feedback after a check, or the whole artboard.

The same node can **stop**, **pause**, **carry on**, say the **last thing again**, and make the learner's speed **slower** or **faster**. **Continue when it finishes** holds the next node until the words are said. **With no voice** set to *Announce the same words to screen readers* sends the words to the live region when the device has no voice for the language, so nobody misses feedback; **Only speak when** takes a condition (a "spoken prompts" variable, say) and while it is false the voice stays quiet and the words are announced instead if that choice is on.

## What the learner gets
**Listen** starts it, the same button pauses and carries on, and a speed menu offers 0.75, 1, 1.25 and 1.5. The speed is remembered in their browser with their caption and sound choices. Reading never starts by itself: iOS only lets the first words start from a tap, and a voice starting uninvited clashes with a screen reader. Speech stops when the learner moves to another artboard.

## With no voice
Only voices that run on the device are used (a browser's network voices are skipped), and only for the right language. When there is none, the Listen button is left out and a short line says why. In your own graph, bind a layer's **Visible** to **voiceAvailable** to hide anything that needs it, and always keep the text readable on its own. Test on the devices your learners use: some Linux and managed computers have no voice.

## Words a voice gets wrong
Select a layer and fill **Say it like** in the Accessibility section: the voice says that instead of the layer's text. Write the sounds ("pie one", "the Ma-too-eye people"), spell out a formula, or leave out a decoration. A group with **Say it like** is read as a whole, not twice. For a question, **Say the prompt like** and **Spoken explanation** do the same (see [Questions](question-kit)).

## Expression names
- **voiceAvailable**: true when a voice on this device can read the project's language.
- **speaking**: true while a voice is reading.
- **readRate**: the learner's speed.
A variable with the same name wins.

## Scripts
A script can call **ix.speech.say(text, {lang, rate})** (it answers true when it was said to the end), **stop**, **pause**, **resume**, **repeat**, and read **available**, **speaking**, **paused**, **rate**, with **setRate**. It works in sandboxed scripts too.

## Good to know
- Maths, drug names, abbreviations and mixed-language text read badly: use **Say it like**.
- A screen reader user already has a reader, and two voices at once is worse than one. The Listen button is a plain button they can skip, and it is not the route to offer them.
- The first words must start from a click or tap, so put a Read aloud node behind a button or key, not a timer.
- Music marked as a **Soundtrack** goes quiet under the voice and comes back after it: see [Soundtrack music](captions#soundtrack-music).
- The **Audio-first quiz** starter (Templates, Built-in, Quizzes and questions) is a whole quiz built on this: it reads each question and its options, the keys 1 to 4 answer, R repeats, S slows, H gives a hint and Space pauses, and the score page speaks the score and offers the missed questions again. With no voice it is an ordinary keyboard quiz.`,
  },
  {
    id: 'interactions',
    title: 'Interactions',
    group: 'Interactivity',
    summary: 'The node graph: events start a flow, actions do things, logic chooses the way.',
    keywords: 'duplicate copy layer with interactions behaviour ctrl d duplicate layer only interaction graph node event action logic state machine wire edge connect flow group frame label organise comment box tidy clean up auto layout arrange align crossing behaviour recipe when clicked hovered show hide next page sound counter switch sentences read explain condition picker only if turn off remove',
    body: `Open the **Interactions** tab. Each page has its own graph. The nodes are named for what happens (*When clicked or hovered*, *Play or stop an animation*); hover one to see the technical name it has in the file (*On pointer*, *Control timeline*), which is also in the [node reference](interaction-nodes) and what search finds. Preferences has a **Technical wording** switch if you would rather see those.

## Room for the graph
The bottom panel is a short strip, so opening **Interactions** (from a layer's **+ When clicked…**, one of its interaction chips, or the tab itself) lifts the panel to a comfortable height, and puts it back when you move to another tab. It only does that when the panel is still at its normal height: one you sized yourself is left alone. Drag the top edge of the panel while the graph is open and that height is remembered for next time (in this browser).

## Copying a layer with what it does
A copy of a layer brings its interactions. <kbd>Ctrl</kbd>+<kbd>D</kbd>, **Duplicate** in the menus and an <kbd>Alt</kbd>-drag copy (on the canvas or in the Layers list) copy the *When clicked or hovered* events (and the other events with a layer setting, such as a drop) that point at the layer, pointed at the copy. What follows them is copied too, and a step that works on the copied layers works on their copies: copy a **Close** button and its dialog together, and the new button hides the new dialog.

What is shared stays shared. A step that only touches a layer you did not copy is not copied: the copy's flow joins the original step, so a copied button still shows the same **Feedback** layer. Steps that name no layer, such as **Change a value or counter**, are copied with the flow, so the copy does the same thing. The copies appear in the graph as ordinary nodes under the others, and it all undoes as one step. A message says how many interactions came with the copy.

Want the layer on its own? Use **Duplicate layer only** in the right-click menu, the command palette, or <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>D</kbd>.

Things a copy does not bring: animation timelines (a copy is not on the original's timeline), a question's wiring (a copied question makes its own), and anything that finds a layer by its name in a formula or script. **Copy** and **Paste** put only the layer on the page; to copy a button to another page with its click, build the click again there.

## See-through layers don't take clicks
While the project plays, a layer that is partly see-through (its opacity under 100%, or a shape whose fill and stroke are all under 100%, say from a tween on *fill.opacity*) lets the pointer through to whatever is underneath: its link, hand cursor, clicks and hovers are off, for it and every layer inside it, until it is fully showing again (a fade-in finishes, for example). Hidden layers never take the pointer. To keep a faded layer clickable, tick **Clickable while see-through** in its **Interactions** section. Paths, polygons and stars also only take the pointer where they're painted, not across their whole box.

![The Interactions section of a layer whose opacity is 50%: the note says it can't be clicked while playing until it is fully showing, and the Clickable while see-through tick overrides that.](help/see-through-toggle.png)

## The three kinds of node
- **Events** (green) start a flow: a click, a key, a timer, a variable changing, a timeline ending, a message from the host page, scrolling, data loading, the artboard starting, or the activity loading.
- **Actions** (blue) do something and continue: **Play or stop an animation**, **Start a blend**, **Wait** (milliseconds, or an expression such as \`pace <= 4 ? 4000 : 8000\`, worked out when the wait starts), **Wait for blend-in**, **Wait for time in timeline**, **Change a value or counter**, **Put values back to the start**, **Change a layer's setting**, **Animate a layer's setting**, **Show or hide a layer**, **Go to a page**, **Open a web address**, **Play sound**, **Control video**, **Run script**, **Send message**, **Wait** and more.
- **Logic** (purple) chooses where to go: **Check a condition** (a **true** and a **false** output), **Alternate between two paths** (alternates between **a** and **b**), **Only the first time**, **Do these in order** (runs **1**, then **2**, then **3**) and **Random** (continues down one of up to six outputs, picked at random; *Weights* is a list that sets each output's chance, [1, 3] making the second three times as likely, and *Only if* is a list of conditions, so an output whose condition is false is never picked).

![The Interactions tab: the node palette, the graph and the settings of the selected node.](help/interactions-panel.png)

## When clicked or hovered
This event reacts to a click, double click, press, release, hover start and end, the pointer **moving over** a layer, and **dragging** it: *Drag starts* (once the pointer has moved a few pixels with the button held), *Dragging* (on every move after that, even outside the layer) and *Drag ends*. 

Moves and drags give \`event.x\` and \`event.y\` (artboard coordinates) and \`event.stepX\`, \`event.stepY\` (movement since the last event); drags also give \`event.dx\` and \`event.dy\` (movement since the press), so *Change a layer's setting* with \`x\` and an expression like \`start + event.dx\` moves a layer with the pointer.

Drags also give \`event.index\`, the [repeated](repeaters) copy the pointer is over right now (\`null\` over anything else), and \`event.startIndex\`, the copy it was pressed on, so a word-search grid or a board of cells can tell which cell the learner has reached without any maths on positions.

### Which layer inside was hit
With a layer picked, *When clicked or hovered*, *When a key is pressed* and *When a layer is focused* also give \`event.child\`, the name of the layer's own child (the direct child, however deep the hit) that the event landed in, and \`event.childIndex\`, that child's place in the layer from 0 (they are \`null\` and \`-1\` when it landed on the layer itself). For a [repeater](repeaters) the children are its copies, so \`event.childIndex\` is the copy. Put one *When clicked or hovered* on the group that holds a row of hotspots, dots or cards and use \`event.child\` or \`event.childIndex\` in the flow, instead of one event and one chain of nodes for each. Adding an item is then duplicating a layer. Tick **Only when a child is hit** to leave out clicks that land on the group's own background.

## When a key is pressed
This event reacts to a key going down or up anywhere on the page (the page itself, not only the artboard). Leave **Key** empty for any key, or write a name such as \`ArrowLeft\`, \`Enter\`, \`a\` or \`Space\`. Tick **Shift held**, **Ctrl held**, **Alt held** or **Meta held** to ask for a chord; they must all be down. A key held down fires once, unless **Fire again while held** is ticked. \`event.key\`, \`event.code\` and \`event.shift\`, \`event.ctrl\`, \`event.alt\`, \`event.meta\` say what was pressed.

Pick a layer in **Only while this layer has focus** to hear the key only while that layer, or a layer inside it, has keyboard focus (the layer becomes a tab stop, and you can use the [Focus layer node](interaction-nodes) to move the focus there); leave it empty to react wherever the focus is. Keys typed into a text box or text area are left alone, so typing never sets a flow off.

To run something when the learner presses **Enter in a box** (an answer box that checks, a search that runs), set **Key** to \`Enter\`, pick the box (or the frame around it) in **Only while this layer has focus**, and tick **Also while typing in a text box**.

A key that runs a flow is not also used by the browser: an arrow key, <kbd>Space</kbd>, Page Up and Down, Home, End, Enter, Backspace or a letter that a *When a key is pressed* node handled does not also scroll the page, so a game or a grid can use them. Tab, Escape, the function keys and anything held with Ctrl, Alt or Meta are never taken, and a *When a key is pressed* with no key and no layer picked (it hears everything) takes nothing. Tick **Let the browser act too** on a node that should leave the key to the page as well.

## When the activity opens
**Before activity loads** and **When the activity has loaded** run once each time the activity is opened, unlike **When the page is shown**, which runs every time an artboard is shown.

*Before activity loads* runs first, before anything is on screen, and the activity waits for everything it sets off to finish (up to 10 seconds) before it shows: the place for a **Load saved progress** or a **Change a value or counter** that the first frame should already have. *When the activity has loaded* runs once the activity is showing, just before the first *When the page is shown*. Both fire on the artboard the activity opens on, so put them in that artboard's graph. **Start over** doesn't run them again.

## When a layer is focused
This event reacts to a layer gaining or losing keyboard focus, which is what tabbing, clicking or the **Focus layer** action does. A layer with a *When a layer is focused* node becomes a tab stop; buttons, inputs and links already are, and so is any layer with a click or a button role (see [Accessibility](accessibility)). **Focus layer** gives a layer focus, or clears whatever has it (for example on <kbd>Escape</kbd>). It draws any change that has not been drawn yet first, so a layer an earlier node has just shown can take the focus straight away without a **Wait** in front of it. A layer that is still hidden or disabled is tried again for a few frames, then left alone.

## Only if
Every event node has an **Only if** field. Leave it empty and the event always runs its flow. Write an expression and the flow runs only when it is true: \`running\` on a timer, \`event.value >= 0\` on a variable change, \`selected >= 0\` on a key. \`event\` is in scope, so it can look at what fired. The condition is on the node, with a short \`if …\` under its name, so the graph reads without a guard **Check a condition** after every event. A key whose condition is false is not taken from the browser either, so the page still scrolls.

## On timer
*Every (ms)* is an expression read again every time round, so a pace can follow a variable (\`1500 - level * 100\`). **Only while** is a condition: while it is false the timer does not fire and its time does not count, and when it turns true the wait starts over, so \`running\` makes a timer you can stop and start. Tick **Steady** for a clock or a beat: each fire is planned from the start, so a slow moment is made up for and the timer does not drift. \`event.count\` is how many times it has fired and \`event.elapsed\` how many milliseconds it has been running. The editor's canvas does not run timers; Preview does.

## Countdown / clock
The **Countdown / clock** node keeps time for you. Pick a number variable, then **Start** it counting **down** from a number of seconds, or **up** (to a limit, or without end when the limit is 0). It writes the variable about four times a second, as whole seconds by default, so a text layer showing \`{left}\` is a countdown. **Pause** holds it, **Resume** carries on, **Reset** puts the variable back and stops it. When a countdown reaches 0 (or a clock its limit) the **Time up** output continues. Leaving the artboard holds the clock still where it was; a new **Start** or **Resume** takes it up again. There is one clock for each variable.

## Go to a page
The **Go to a page** node goes to the page you pick, or to **Next artboard** or **Previous artboard**, or **Back** to where the learner came from (their own path, however they got there), or to the artboard an **expression** names (a name or an id). Next and previous follow the artboards in the project's order, in the artboard's [group](artboards) when it is in one (an artboard in no group counts every page), leaving out the narrow and wide versions of a [responsive set](responsive) and a library component's own copy. Duplicating or reordering a page keeps the links right, with no neighbours to rewire.

When there is nowhere to go (the last page, the first, nothing to go back to, a name that matches nothing) the flow continues from the **No artboard** output, so a Next button can do something else on the last page.

In an expression, \`pageNumber\` is the page's place from 1 and \`pageCount\` how many pages there are, for a footer like \`Page {pageNumber} of {pageCount}\`; \`artboard.index\` (from 0), \`artboard.count\` and \`artboard.group\` say the same.

**Go to step** is the other kind of Next: it moves through the steps of one artboard.

Its **Transition** is how the page changes, and **Speed** is how long that takes: see [How the page changes](links-cursors#how-the-page-changes) for every look, **Opens from** and the speeds.

## Celebrate
The **Celebrate** node throws a short burst of **Confetti** or **Stars** over the page, with **Words** on a badge in the middle if you give it some (\`"Well done, " + name\`). Put it after a question is right or the last page is done.

- It never takes a click or the focus, so the next button works straight away, and it's gone in under two seconds.
- A viewer whose device asks for less motion sees a **still badge** with the same words instead of anything flying about.
- The words are read out politely to screen readers, so it needs no Announce node beside it.
- **Sound** plays a sound from Assets with it. **Colours** can be party colours or your project's accent colours, which follow its colourway.
- **Wait for it to finish** holds the next node until it has gone. Off, the flow carries straight on.

## Copy, open, full screen, print and send
Five nodes for what people expect any app to do. The first four only work from a click, because browsers only let a page do them when the person has just pressed something, so put them on a button.

- **Copy to clipboard** copies its **Text**, for a Copy button beside a code, a link or a result. It goes on from **Not copied** when the page around the project refuses, which an embed made before 20 November 2026 can: press **Update** in Share for the new embed code, or show the text so it can be copied by hand.
- **Open a file** asks for a CSV, JSON or text file from the person's device and puts it in a variable: a CSV becomes a list with a row per line, keyed by its first row, so a repeater can show it straight away. Up to 2 MB, and it's read in the page: nothing is uploaded. **Not opened** is when they cancel.
- **Full screen** goes in, comes out, or switches. \`fullscreen\` in a formula is true while it's in, so a button can say \`{fullscreen ? "Leave full screen" : "Full screen"}\`. Escape always comes out.
- **Print** opens the browser's print dialog for the page as it is now, where people can also save a PDF.
- **Send to a web address** sends a value as JSON (**POST**, **PUT**, **PATCH** or **DELETE**) and puts the answer in a variable, with \`event.status\` holding the HTTP status. It keeps to the same **Allowed data hosts** as Load data (Project settings; empty allows any https host), never sends the viewer's logins or cookies, and gives up after 15 seconds. It goes on from **Sent** for a success and **Failed** for anything else.

## Doing something for each item, or again and again
**For each item** runs the steps after **Each item** once for every item of a list, then the steps after **Done**. Those steps see \`event.item\`, \`event.index\` (from 0) and \`event.count\`. Each go finishes, waits included, before the next starts, so a **Change a value** that adds \`event.item.price\` makes a total, and **Done** sees all of it. Give it a number instead of a list (\`5\`) and it counts 0 to 4.

**Repeat** runs the steps after **Again** a number of **Times**, or **While** something is true (\`lives > 0\`), checked before each go. Both stop after 5000 goes, so a mistake can't hang the page.

## Flows you call from anywhere
When the same steps hang off three buttons, wire them once. Start them with a **Flow** node, give it a **Name** (\`Add to total\`) and the names of the **Inputs** it takes (\`amount\`). Then a **Call flow** node anywhere on the page runs it, with **Values** such as \`{ amount: price * qty }\`, and the flow's steps read them as \`event.amount\`. Call flow carries on once the flow has finished, and from **Not found** when there's no flow of that name. A flow on the page master can be called from every page that uses it.

## Connecting and adding nodes
Drag from an output port to the next node's input to connect them. Actions that take time (**Play or stop an animation**, **Animate a layer's setting**, **Play sound**) have a **Continue** setting: the next node runs when it finishes, part-way through (a percentage), or straight away.

Let go on empty space instead and a menu offers only the nodes that fit (actions and logic when you drag from an output, anything with an output when you drag backwards from an input); the one you pick is added where you let go and connected for you, and one <kbd>Ctrl</kbd>+<kbd>Z</kbd> takes the node and its connection back together (clicking a node only selects it, which is not an undo step). Press <kbd>Escape</kbd> or click away to cancel.

![Dragging a connection into empty space adds a node and joins it.](help/drag-to-connect.mp4)

Click a node in the palette on the left (or drag it onto the graph) to add it; select a node to edit its settings on the right. Settings that name a variable or a sound also offer **+ Create new variable…** or **+ Add a new sound…** in their dropdown, so you don't have to leave the graph. Each node has a **Note** box for a reminder to yourself, and **Delete node** at the bottom.

## Notes on the graph
A **graph note** is the same sticky note as on the canvas, but it lives in a graph, for the people reading the flows: what a chain does and why it is built that way, which setting to change to adapt it, the output that is easy to miss. Players never see them, and they never ship (see [Notes](notes)).
- Add one with the **note button** on the graph's own controls, or right-click: **Add note here** on empty graph, **Add note to this node** on a node, **Add note to this group** on a group. A note added to a node or group sits just above it and **follows it**, so it moves when you move the node or group and when you **Tidy up**. A note added to empty graph stays where you put it, and Tidy up only moves it if it landed on a node.
- Double-click a note, or press <kbd>Enter</kbd> on it, to type on it (light markdown works: **bold**, *italic*, - lists and [ ] tasks). Drag it to move it, drag its corners to resize it, <kbd>Del</kbd> removes it. Select one and the settings column shows its text, its colour, **Follows** (the node or group it moves with, or nothing) and **Delete note**. Notes undo, and other people editing the project see them as they are written.
- **Tidy up** leaves room for the notes that follow a node or group, and keeps loose ones off the nodes.
- The **eye button** that hides the notes on the canvas hides graph notes too, and its count includes them. Copying a node or group copies the notes that follow it.

## The palette, search and the artboard picker
The left column of the **Interactions panel** holds the artboard picker, the node search and the palette.
- The **artboard picker** at the top of the left column says whose graph you are looking at, with its node count (**Word · 12 nodes**, or **no nodes yet**). Open it to switch: the artboards are grouped as in the Layers panel, and page masters are listed apart at the end. With many artboards it has a search box. It is the same thing as selecting the artboard on the canvas or in Layers, so each follows the other, and picking one also brings the canvas to that artboard. <kbd>Alt</kbd>+<kbd>Up</kbd> and <kbd>Alt</kbd>+<kbd>Down</kbd> (or <kbd>Ctrl</kbd>+<kbd>[</kbd> and <kbd>Ctrl</kbd>+<kbd>]</kbd>) step to the previous or next artboard's graph while you are in the Interactions tab. Choosing an artboard changes what you see, never the project, so nobody else editing is disturbed.
- **Search nodes** finds a node by what it does, not only by its name: *goto*, *navigate* or *page* find **Go to a page**; *condition* finds **Check a condition**; *wait*, *delay* or *pause* find **Wait**; *audio* finds **Play sound**; *tap* finds **When clicked or hovered**. Small typos are forgiven. Press <kbd>/</kbd> or <kbd>Ctrl</kbd>+<kbd>F</kbd> anywhere in the tab to go to it, <kbd>Esc</kbd> to clear it, <kbd>Enter</kbd> to add the best match, or the down arrow to move onto the matches. The menu you get from right-clicking the graph, or from dragging a connection into empty space, searches the same way.
- Select a node and its settings open with a one-sentence description and a **More about … →** link to its full entry in the [node reference](interaction-nodes).
- The **Events**, **Actions** and **Logic** chips show just that kind, and **Topics** has a chip for each topic (Pointer and keys, Variables, Questions, Dragging and so on). Chips combine with each other and with what you type.
- Each topic heading folds. Click it (or press <kbd>Enter</kbd> or <kbd>Space</kbd> on it) to fold or open it; a folded one still shows how many nodes it holds. <kbd>Alt</kbd>+click, or right-click and **Only this one open**, leaves just that topic open, and the right-click menu also has **Fold all** and **Open all**. Which are open is remembered in this browser, with the common ones open to begin with. While you search or use a chip, every topic with a hit opens for as long as you do, and your folds come back when you clear it.

## Selecting, moving around and copying
- **Drag on empty space** to draw a selection box: the nodes (and groups) entirely inside it are selected. <kbd>Shift</kbd>+drag draws one from anywhere, inside a group too. <kbd>Ctrl</kbd>+click (<kbd>Cmd</kbd>+click on a Mac) adds a node to the selection or takes it out, as many as you like. <kbd>Ctrl</kbd>+<kbd>A</kbd> selects everything.
- **Pan** by holding <kbd>Space</kbd> and dragging, or dragging with the middle mouse button. The wheel zooms.
- Drag any selected node to move them all (one undo step).
- <kbd>Ctrl</kbd>+<kbd>C</kbd> copies the selection with the connections between the copied nodes; <kbd>Ctrl</kbd>+<kbd>V</kbd> pastes copies that are wired to each other the same way (never to the originals). A copied group brings the nodes inside it. <kbd>Ctrl</kbd>+<kbd>D</kbd> duplicates, <kbd>Ctrl</kbd>+<kbd>G</kbd> puts the selected nodes in a new group, <kbd>Del</kbd> deletes them.

## Right-click and shortcuts
- Right-click empty graph for **Add node** and **Paste**. Start typing to filter the menu down to the nodes that match (by name, other names people know it by, topic or what it does), then use the arrow keys and <kbd>Enter</kbd>, or click one. The menu you get by dragging a connection into empty space filters the same way.
- Right-click one of several selected nodes for what applies to all of them: **Cut**, **Copy**, **Duplicate**, **Put in a new group**, **Disconnect** (between them, from everything else, or all) and **Delete**.
- Right-click a node for **Connect to new node**, **Connect to existing node**, **Disconnect**, **Cut**, **Copy** (<kbd>Ctrl</kbd>+<kbd>C</kbd>), **Duplicate** (<kbd>Ctrl</kbd>+<kbd>D</kbd>), **Help for this node** and **Delete** (<kbd>Del</kbd>).
- In the graph, <kbd>Ctrl</kbd>+<kbd>C</kbd> and <kbd>Ctrl</kbd>+<kbd>V</kbd> copy and paste nodes, not the layers on the artboard.
- Right-click a connection to **Delete connection**.

## Tidy up
**Tidy up** (the button under the zoom buttons, or right-click empty graph) lays the whole graph out for you: events in the first column and each step one column to the right of what leads into it, nodes ordered so as few connections cross as possible (a node's outputs stay in their order), separate chains stacked one under another, and every group resized to fit its nodes. A loop back to an earlier node doesn't push things further right. It's one undo step.

## Groups
A **group** is a labelled frame around nodes that belong together ("Score", "Intro", "Wrong answers"), so a big graph stays readable. It doesn't change what runs.
- Right-click empty graph and choose **New group here**, or select some nodes and press <kbd>Ctrl</kbd>+<kbd>G</kbd> (or right-click and choose **Put in a new group**) to frame them. Drag more nodes into the frame.
- A node is in a group when its middle is inside the frame. Click the group (its title or any empty space inside it) to select it, and drag it the same way to move it with every node in it; drag its edges or corners to resize it. Right-click inside a group for **Add node here** as well as its own settings.
- Double-click the title to rename it (or **Rename…** in its right-click menu). **Colour** gives it one of a few tints.
- <kbd>Del</kbd> on a group with nodes inside asks: **Just the group** (the frame goes, the nodes stay where they are) or **Group and N nodes** (everything goes, in one undo step). An empty group just goes. Its right-click menu has **Ungroup (keep the nodes)** and **Delete group and N nodes** too, and **Copy** and **Duplicate** for the group with its nodes.

## Question blocks
Each question you add with the question kit makes a handful of nodes in the graph (reset when the page starts, choose an option, check, hint and so on). So your own flows are easy to find, the graph shows them as **one block per question**, named after the question, with how many nodes it holds. Click the block (or press <kbd>Enter</kbd> on it) to open it and see the nodes; the small **Fold** tab above them folds them back. A connection from one of the question's nodes to something of yours is drawn to the block, so it is still clear where your flow starts.
- The nodes are ordinary ones. Opening shows them exactly as they were, and a node you pick from somewhere else (an error, the sentences) opens its question for you.
- The button under the zoom buttons opens every block, or folds them all again.
- Folded nodes are not selected by *Select all*, so a Delete never reaches nodes you can't see. Which blocks are open is only how the graph is drawn: it is not saved with the project, and everything starts folded.

## Behaviours: "When this is clicked…"
The quick way to make a layer do something, with no graph to draw. Select a layer and, in the Inspector's **Interactions** section, press **+ When clicked…** (or **+ When hovered…**), or right-click it and choose **Add interaction**, then **When clicked…**.

A short list asks what should happen:
- **Go to the next page**, **Go to the previous page**, **Go to a page…** (you pick which). Each of the page ones also asks **How the page changes** (a fade unless you choose) and its **Speed** (Medium unless you choose Slow, Fast or Custom).
- **Show a layer**, **Hide a layer**, **Show or hide a layer**: this layer or another. Showing a layer other than this one also sets it to start hidden, so there is something to show.
- **Show only one of a set…**: for tabs. Pick the layer to show and tick the layers to hide, and it hides each of those, then shows the one. Put one of these on each tab, each showing its own panel.
- **Change a layer’s look…**: pick a layer (this one or another) and what to change: its **Colour**, its **Text**, its **Opacity** or its **Size** (a width, a height, or both). The colour, number and text boxes are the Inspector's own, so nothing is a formula. For a text layer the colour is its text colour.
- **Play an animation** (a timeline of this page) and **Play a sound**.
- **Turn the sound off or on**: mutes every sound and video, or brings the sound back. The viewer's browser remembers it.
- **Play or pause a video** and **Jump a video to a time…** (seconds from the start, so 75 is 1:15): this video, or another on the page.
- **Change a number…**: pick a number you already have, or name a new one in plain words and it is made for you, then **Add to it**, **Take away from it** or **Set it to** an **Amount**. The amount can be a formula (\`score * 2\`). It is what **Add 1 to a counter** used to be, so \`1\` is the start. Like the next two and **Switch something on or off**, it has an optional **Say it (optional)** box: words a screen reader says after the change, such as \`Score is {score}\` (see [Say it](accessibility#say-it)).
- **Go to the next item…** and **Go to the previous item…**: for a slideshow or carousel. They move a number on by one, and after the last go back to the first (or stop there, as you choose). **The first one is** says whether you count from 1 or 0, and **How many items** is as many as one of your lists has, or a number you type.
- **Set a text or choice…**: puts a piece of text in a text variable, or picks one of a choice variable's choices.
- **Switch something on or off**: **Flip it each time**, or **Turn it on**, or **Turn it off**, for a yes/no variable you have or a new one.
- **Count what has been done…**: keeps count of which layers have been clicked, opened or answered, so you can show “3 of 5 explored” or use it in a condition. See [Counting what is done](interactions#counting-what-is-done) below.
- **Put values back to the start…**: tick the numbers, text and switches to put back to where they began. Nothing else changes (**Start over** is the one that does everything).
- **Say something to screen readers**: a short message a screen reader reads out. Nothing shows on screen.
- **Send a message to a room…**: sends the text a person typed (a text variable) to everyone in a Room, then empties the box. Add the room first in the Data tab. See [Rooms](rooms).
- **Open a link** and **Start over**.
- **Run a script**: one of the project's scripts, or **A new script…**, which is made in the Scripts tab ready to write. \`event\` says what was clicked.

Pick one, answer the question it asks (the line at the bottom reads back what it will do), and press **Add**. It is added in one step, so one undo takes it all back, including a new variable or the layer set to start hidden. A behaviour is just a **When clicked or hovered** event joined to an action (and the variable it needs), the same nodes you would have drawn: select the new node in the graph to change anything about it. Nothing special marks them, and nothing hidden runs.

Under the list there are three more things, all optional, and a plain click does what it always did if you leave them alone:
- **It starts when** says what sets it off. It starts on **clicked** (or **hovered over**, from **+ When hovered…**). The others are **the page is shown**, **some seconds have passed** (it asks how many, and it runs once), **a value reaches something** (pick the value and how it is compared, such as **score is at least 10**: it runs each time the value changes while that is true), **all of these are done** (tick the layers and say what makes each one done: see [Counting what is done](interactions#counting-what-is-done) below), **dropped on something** (pick the drop zone, or any; the layer has to be draggable), **a key is pressed** (pick it from the list, or type another) and **a video reaches a time** (pick the video and the second; it adds a cue point to the video and uses it). Each one writes the event node the graph already has.
- **+ then also…** adds another thing to do straight after, as many as you like. Each row has the same list of things and asks its own questions, and **Remove** takes it out again. They run one after another, joined in the graph the way you would have joined them.
- **+ only if…** makes it happen only when something is true, with the same condition pickers as the graph (a value, **is at least**, a number...). It is written as the event's own **Only if**. Once it is on, **+ otherwise…** says what to do when it is not true; that one is written as a **Check a condition** with a **true** way and a **false** way. **Remove Only if** takes both out.

The empty **+ On click (empty)** and **+ On hover (empty)** buttons add only the event, for building the flow by hand in the graph.

### Describe it in words
You do not have to find the right item in the list. Select the layer, press <kbd>Ctrl</kbd>+<kbd>K</kbd> and type what you want in a plain sentence, such as **make this go to the results page**, **when clicked show the hint**, **play a sound when this is clicked**, **add 1 to score** or **after 5 seconds go to the next page**. The first row says what it understood. Press <kbd>Enter</kbd> and this same box opens already filled in: the thing to do, **It starts when**, and any **then also**, **only if** or **otherwise** you described. A note above the list says what it read from your words. Check it, change anything, and press **Add**.

It matches fixed phrasings, not an AI service, and nothing you type leaves the editor. The names of your layers, pages, values, animations and sounds are looked up in the open project, in any case, with a plural or a small typo forgiven. Anything it could not find (a page called something you have not made) is listed in the note, and you choose it in the box. A part of the sentence it could not read is listed too and left out. If it cannot read the sentence at all, the palette says so and offers this box empty.

**Ask Ixia** reads sentences the same way: one behaviour on a selected layer typed into its chat is done with Describe it, with no AI used. See [Ask Ixia](activity-designer).

It works for most of the list: pages, showing and hiding, a layer's colour, text, opacity or size, animations, sounds and music, video, adding to or taking from a number, setting a text or a switch, putting values back, saying something to a screen reader, opening a link and starting over. For **It starts when** it knows **after 5 seconds**, **when the page opens**, **when hovered**, **when score reaches 10**, **when I press space**, **when dropped on the bin** and **when the video reaches 10 seconds**. Join steps with **then**, **and** or a comma, add **only if score is at least 3**, and give **otherwise** what to do when it is not true. It needs a layer to attach the behaviour to, so select one first, or name it: **when the Start button is clicked, show the hint**.

### Counting what is done
Choose **all of these are done** under **It starts when** and the thing you picked to happen runs once every layer you tick has been done. Or choose **Count what has been done…** from the list to get only the counting, with nothing to run at the end. Either way you answer three questions:
- **Each counts as done when it is**: *clicked*, *opened (a pop-up or dialog layer)* or *answered (a question)*. Opened works for a frame with the **Dialog** setting and an **open value**. Answered works for a layer made into a question. Only layers that can be done that way are listed.
- **These layers**: tick them. The layer you opened the box from is ticked to start with.
- **Call the count**: a name such as \`explored\`. Three values are made from it.

What it writes is all ordinary, so you can read it in the **Interactions** graph and the **Variables** tab and change any of it:
- A list named \`explored\`, empty to begin with. Each layer adds its own name to it the first time it is clicked, opened or answered (an **Only if** stops it being added twice).
- A number \`exploredCount\`, worked out from the list, that says how many are done. Show it in a text layer: \`{exploredCount} of {exploredTotal} explored\`.
- A number \`exploredTotal\` that says how many layers you ticked. If you add a layer later, give it a click flow that adds its name to the list, and change this number in the Variables tab.
- For **all of these are done**, a **When a value changes** event on the list with an **Only if** \`includesAll(explored, ["Point A", "Point B"])\`, which starts what you chose. The counting nodes sit under it.

A project's **Start over** puts the list back to empty, so the count starts again. It is one undo to take it all out.

### See what you just added
**See what you just added.** The moment you press **Add** (or add an empty event, or a **When the playhead reaches this…** from a marker), the bottom panel opens on **Interactions** (unfolded if it was put away, and switched over if another tab was showing), the graph pans and zooms so the new nodes fit with a little room round them (never closer than 100%), they are picked together, and they glow for a moment (no glow, and no animated pan, if your computer is set to reduce motion).

Keyboard focus moves to the new **When clicked or hovered** event, so <kbd>Del</kbd> and the arrow keys now act on the graph, and a screen reader is told, for example, **Added When clicked: go to the next page**.

Nothing moves when the change is someone else's live edit, an undo or redo, or an agent's. If you build only from the Inspector and want the view left alone, untick **Show new interactions in the graph** in Preferences: the nodes are then just picked in the graph, as before.

## What a layer does, in sentences
The Inspector's **Interactions** section lists what the layer does as sentences made from its graph: **When clicked: show Hint text, then wait 2 s, then hide Hint text.** A check reads **check whether score is at least 5 (if so: …; if not: …)**, and a long chain stops with **and 4 more steps**. An event with nothing joined to it says **nothing happens yet**, so a click that does nothing is no longer a mystery. Under each sentence:
- **Show in graph** opens the Interactions tab with that event picked.
- **Turn off** stops it without removing it, and **Turn on** brings it back. Turning off puts a \`false\` in front of the event's **Only if**, which the graph shows (a condition that was there stays behind it).
- **Remove** deletes the event and the steps only it reaches. A step another flow also runs stays.

## Read as sentences
The **Read as sentences** button over the graph (beside **Graph**) shows the whole page as sentences, one block per event, with the steps and the ways a check splits underneath. It is read only and made from the graph each time, so it cannot say something the graph does not. Pick a line to see that node's settings, **Show in graph** to go back to it, or **Copy as text** for all of it. Steps nothing starts are listed at the end as **Not joined to anything, so these never run**. It is the quickest way to understand a template someone else built.

## Conditions with pickers
Wherever the graph asks for a yes/no condition (a **Check a condition** node's condition, an event's **Only if**, a timer's **Only while**, and the formula of a yes/no binding such as visible), the field is three pickers: a value (a variable), how to compare it (**is**, **is not**, **is at least**, **is at most**, **is more than**, **is less than**, **contains**, **is empty**, **is not empty**, **is on**, **is off**) and what to compare it with (a number, a piece of text, on or off, or another value).

**+ and** and **+ or** add rows. **Edit as formula** shows the formula the pickers write (\`score >= 5 && !done\`) and lets you type it. A formula the pickers cannot show in full, such as one with arithmetic, brackets or a function, simply opens as a formula and is never rewritten. The line under it says what it works out to now.

## See what ran
Press **Preview** to test. The Events list shows each event as it fires. For the whole picture, press **Beside editor** in the Preview's top bar and Preview moves up to the right, leaving the canvas and this graph showing underneath.

While you click through it:
- Every node that runs lights up green, with the word *ran*.
- An event whose **Only if** said no goes grey (*held back*).
- The wire that was followed pulses.
- A ring flashes round the layer you clicked: green when the click started something, red when it started nothing.

When a click starts nothing, the Events list says why under **Why did nothing happen?**. See [Preview](interface#preview) for the rest. The lights show only in the editor, never in exports or shared links.

Every node is listed in [Interaction node reference](interaction-nodes). For a walk-through, see [Tutorial 2](tutorial-first-interaction).

## What's in scope
Expression fields can use every variable and data source by name, \`event\` (details of what fired: \`event.key\`, \`event.x\`, \`event.index\` for a repeated copy, \`event.child\` for the layer inside that was hit, \`event.count\` and \`event.elapsed\` on a timer, \`event.payload\` for a message), \`pageNumber\` and \`pageCount\`, and \`Math\`.

## Messages to and from the host page
**Send message** (and \`ix.emit\`) posts \`{source: 'interactives', name, payload}\` to the page the interactive is in. The page can send messages back with \`player.send(name, payload)\` and **When a message arrives** reacts. See [Embedding and the player API](embedding).`,
  },
  {
    id: 'particles',
    title: 'Particles',
    group: 'Motion',
    summary: 'Rain, snow, petals, falling leaves, dust, sparks or bubbles drifting across a rectangle, or your own picture.',
    keywords: 'particles particle rain snow petals cherry blossom leaves autumn dust motes sparks embers fire bubbles weather mood atmosphere confetti drift falling wind',
    body: `**Particles** fill a rectangle with drifting things as it plays: rain against a window, snow over a winter scene, petals in a garden, dust in a beam of light, sparks off a fire, bubbles under water. They set a mood without anyone drawing a frame of it.

**Add them:** select a rectangle and press **+** on its **Particles** section, then pick a **Kind**. They're drawn over the rectangle's fill and kept inside its box, so a clear rectangle over a background picture gives weather over the scene, and a coloured one gives a backdrop of its own.

**Tune them:**
- **Amount** (0 to 100) is how many for the rectangle's size, so a bigger box gets more without looking thinner.
- **Speed** and **Size** are multiples of the kind's own (1 is as it comes).
- **Wind** pushes them sideways: below 0 to the left, above 0 to the right. Rain leans with it.
- **Colours** keeps the kind's own (a mix for petals, leaves and sparks), or **One colour** for all of them.
- **Picture** draws one of your pictures as each particle instead (a petal, a leaf, a logo), moving the way the kind does.

**Turn them on and off:** show and hide the rectangle, from a button, a timeline or **Show or hide** in the graph. Hidden, they cost nothing.

**Good to know:**
- On the canvas they hold still, so you can see the spread; press **Preview** to see them move.
- Someone who has asked their device for less motion sees them still, the same as on the canvas.
- A slow device draws fewer on its own, and goes back up once it keeps up again.
- They never take a click: anything under them still works.

help:sketch-pads help:timelines`,
  },

  {
    id: 'story',
    title: 'Writing a story',
    group: 'Interactivity',
    summary: 'A visual novel, a branching scenario or a role play written as plain text: who says what, the choices, and where the story goes next.',
    keywords: 'story visual novel script dialogue conversation branching scenario role play choices chapters scenes narration writer screenplay characters lines jump ending',
    body: `A **story** is written as text, one line per thing that happens, the way you'd write a play. It plays on a stage page with a dialogue box, the characters and the choices, so a 50 line conversation or a 50,000 word novel needs no page per line and no boxes in the graph.

**Start one:** open the **Story** tab and press **Start a story**. You get a sample chapter, two characters and a **Story stage** page, already wired. Press **Preview** to play it, then make it yours. For a whole game, start a new project from the **Visual novel** template instead: it adds a title screen, saves, history, settings and extras (see [Saves, settings and extras](story-game)). The **Puzzle mystery** template adds a case to solve: a room to search, three puzzles and a map (see [Puzzles in a story](story-puzzles) and [Rooms, things you carry and a map](story-rooms)).

**How lines work:**
- \`Millie: You came!\` is Millie talking. \`Millie (smiling, left, slide): You came!\` also picks her face, where she stands (far left, left, centre, right, far right) and how she comes on (slide, fade, hop, instant), in any order.
- A line without a name is narration. Start it with \`>\` if it begins like a name (\`> Note: it was open.\`).
- \`# The club fair\` starts a scene. \`-> The club fair\` jumps to it, \`-> Chapter 2\` to a chapter, and \`-> end Good friends\` ends the story, saying which ending.
- \`? Join the club\` is a choice. The lines indented under it run when it's picked, then the story carries on after the last choice. \`[once]\` on the end hides it once taken, \`[if flyer]\` only shows it when that holds, and \`[if flyer, grey]\` shows it greyed out instead.
- \`if trust >= 3\`, \`else if\`, \`else\`: the indented lines only run when it holds. \`set trust += 1\` changes a value. A name that isn't a variable is kept by the story itself.
- Cues go in square brackets on their own line: \`[bg Quad]\`, \`[music Hopeful]\`, \`[music off, 2s]\`, \`[sound Door]\`, \`[show Olive at right]\`, \`[hide Olive, fade]\`, \`[wait 1s]\`, \`[shake]\`, \`[flash]\`, \`[tint night]\`, \`[zoom Millie]\`, \`[weather snow]\`, \`[box full]\`, \`[box bubble]\`, \`[box bottom]\`. Pictures and sounds are found by their name in Assets.
- \`[call Puzzle 1]\` goes to that page and waits; a **Back to the story** node there comes back, with a result the story reads as \`story.result\`. \`[open Notebook]\` opens an overlay and waits for it to close, \`[play Intro]\` plays a timeline on the stage, \`[run Give badge]\` runs a flow.
- Inside a line: \`{name}\` shows a value, \`{pause}\` holds the typing, \`{fast}\`, \`{slow}\`, \`{shake}...{/shake}\`, \`{wave}\`, \`{b}\`, \`{i}\`, \`{big}\`, \`{small}\`, \`{colour red}\`.
- \`//\` starts a note for writers that's never shown.

**In the panel:** lines with a problem are marked, and listed under the script with a fix where there is one (**Add Hale** for someone not in the cast). **Preview from this line** plays from the caret, with the background, music and characters as the lines above leave them. The side shows word counts per chapter and per character. Download a chapter as text, or replace it with a text file: lines that didn't change keep their voice files and their place in saves.

help:story-dialogue help:story-stage help:variables help:interactions`,
  },
  {
    id: 'story-dialogue',
    title: 'The story as nodes',
    group: 'Interactivity',
    summary: "A chapter drawn as scenes, choices and endings joined by arrows, that you can edit, and the events the story sends as it plays.",
    keywords: 'story dialogue view nodes map flow chart branching scenes choices endings arrows graph dialogue manager story events on story line on story choice on story scene',
    body: `**The Dialogue view:** **Dialogue** beside **Script** shows the chapter as nodes: each scene and run of lines, each choice with a way out per option, each if, and the endings, with arrows for where the story goes. Drag from a choice, or the right edge of a scene, onto another scene and the script gets the jump; **+ Scene** and **+ Choice** add them; **Delete** takes a node's lines out; click a node to edit its lines under the map. A scene nothing leads to is dashed. It's the same lines either way, so the two views never disagree.

**Reacting to the story:** **On story line** (everyone's, or one person's), **On story choice** and **On story scene** run in the Interactions graph as the story plays, for a portrait in a corner, a count, a sound, without a cue in the script.

**Good to know:**
- Nodes stay where you drag them (the chapter keeps their places), and new ones are laid out left to right in the order the story reaches them.
- Joining from a run of lines with no title gives it one (**New scene**), so there's somewhere to jump to. Rename it in the script.
- **Show in the script** takes you to the selected node's first line.

help:story help:story-stage help:interactions`,
  },
  {
    id: 'story-stage',
    title: 'The story stage and the cast',
    group: 'Interactivity',
    summary: 'The page a story plays on, the characters on it, and the nodes that move the story along.',
    keywords: 'story stage cast characters faces expressions sprites dialogue box name plate choices auto skip back hide visual novel story values',
    body: `The **story stage** is an ordinary page whose layers are bound to the story's values, so you restyle the dialogue box, the name plate or the choices like anything else. **Start a story** makes one; any page with a layer reading a \`story.\` value works, and the Story tab's **Settings** can name one.

**What it shows:** the background (\`story.background\`, fading in over \`story.backgroundBefore\`), the cast (a list of \`story.cast\`, each with \`item.image\`, \`item.x\` across the stage from 0 to 1, \`item.brightness\`), the dialogue box (\`story.speaker\`, \`story.speakerColour\`, and words with **Story words** on bound to \`story.marked\`, with **Letters shown** bound to \`story.shown\`), and the choices (a list of \`story.choices\`).

**Three looks for the words:** the box along the bottom; the whole screen of text, which keeps each line said on it as the next types under it (good for long narration, \`[box clear]\` starts a fresh screen); and speech bubbles by whoever's talking, with a tail pointing at them. **Words shown in** in the Story tab's **Settings** picks one for the story, and a \`[box ...]\` line changes it from there on.

**Keeping faces clear:** a bubble sits under the speaker's face unless **Bubble sits** in the **Settings** says above their head, beside them or along the top. Above and beside go under instead when there's no room or they'd cover someone else's face. Set **Face at** on a cast member whose face isn't near the top of their picture.

**Going on:** a click anywhere that isn't a button, Space or Enter finishes the line or goes to the next, and 1 to 9 pick a choice. A page with its own **Go on** node keeps clicks to itself. The stage's buttons: **Back** goes back a line (undoing what happened since), **Auto** goes on by itself, **Skip** flies through lines read before, **Hide** puts the box away until the next click.

## The cast

Each character in the Story tab's **Cast** has a name (as lines use it), what the name plate says, its colour, where they stand, and their **Faces**: a picture for each expression, the first being the one they come on with. Add pictures named after them (\`Millie smiling.png\`, \`Millie sad.png\`) to Assets and **Add faces from pictures named Millie** fills the list in. Or drop their Photoshop file on the form (or press **Faces from a PSD**): a group called **Faces** with a layer per face over the body gives a picture of the whole character per face, all lined up, with layers named \`happy blink\` and \`happy talk\` as that face's blinking and talking pictures. Whoever isn't speaking is dimmed a little (**Settings** turns that off).

**Nodes:** **Start the story** (a New game button, or from a scene), **Go on**, **Pick choice**, **Back to the story**, **Auto or Skip**, **Go back a line** and **On story end**. Scripts get \`ix.story\`.

**Good to know:**
- Someone who asked for less motion gets no shake or zoom, and the words don't wobble.
- A screen reader hears each line once, whole, as it comes up.
- Lines read on this device are remembered, which is what Skip goes by.

help:story help:story-game help:repeaters help:bindings`,
  },
  {
    id: 'story-game',
    title: 'Saves, settings and extras',
    group: 'Interactivity',
    summary: 'The parts that make a story a game: save slots, Continue, the reader\'s settings, the history, a gallery, endings and chapter select.',
    keywords: 'visual novel save load slots quick save autosave continue settings text speed volume music voice effects text size readable font history gallery endings chapter select music room extras title screen',
    body: `The **Visual novel** template (**Templates**, **Built-in**) has all of these as pages you can restyle: **Title**, **Story stage**, **History**, **Save and load**, **Settings** and **Extras**. They're made from the nodes and values below, so you can build your own too.

**Saving:** **Save the story** keeps where the story is and every variable in a slot (1, 2, 3..., or quick), and **Load the story** puts it all back and shows the stage. The story saves itself in **auto** at every choice, and slot **latest** is the newest of all, which is what **Continue** loads (\`story.canContinue\` says whether there's one). A list of \`story.saves\` shows the slots with \`item.chapter\`, \`item.scene\`, \`item.when\`, the last words and the background as a picture. **Settings** in the Story tab sets how many slots there are. Saves stay in the reader's browser.

**The reader's settings:** **Story setting** changes text speed, Auto speed, whether Skip goes through unread lines, the music, voice and effects volumes, text size, an easier to read font, **Captions for sounds** and **Show song titles**, kept on their device. Read them as \`story.prefs\`: the stage's words are bound to \`26 * story.prefs.textSize\`.

**Sound captions:** give a sound a caption in **Assets** (its **Caption** button): what it is, *Door slams*, or a song's title. When \`[sound]\` or \`[music]\` plays it, a reader with captions on sees it as \`story.caption\` for a few seconds (longer for more words); the template's stage shows it along the top as *[Door slams]* or *♪ Hopeful*. **Show song titles** shows the music's ones even with captions off. Nothing comes up while skipping, and a sound with no caption shows nothing.

**History:** a list of \`story.history\` shows what was said, and **Go back a line** with \`story.history.length + 1 - item.number\` lines back returns to one.

**Extras:** \`story.gallery\` (every picture a \`[bg]\` line shows, with \`item.seen\`), \`story.endings\` (with \`item.reached\`), \`story.chapters\` and \`story.musicRoom\` (\`item.heard\`) unlock as this reader gets to them, across every playthrough.

**Characters that feel alive:** give a face a **Blink** picture and they blink now and then; give it a **Talking** picture and their mouth moves while their words type on or their voice plays. A **Blip** sound in the cast plays as their words type on, higher or lower with **Blip pitch**. All of it holds still for someone who asked for less motion.

**Voices:** **Download the voice script** in the Story tab gives the actors a spreadsheet of every spoken line, with the file name to save each recording as. Put the recordings in Assets and **Match voice files** ties each to its line, which keeps it through any edit to the words. A voice plays as its line comes up, and Auto waits for it.

**Big stories:** on the link, a story loads the pictures and sounds of the next stretch (the next scenes, every branch, where a jump goes) while the reader reads, and lets go of the ones far behind, so a story with hundreds of pictures starts as quickly as a small one. A file you download carries everything at once, so share a big story as a link.

**Good to know:** holding **Ctrl** skips while it's held.

help:story help:story-stage help:story-puzzles`,
  },

  {
    id: 'story-puzzles',
    title: 'Puzzles in a story',
    group: 'Interactivity',
    summary: 'A puzzle page with a number, a value that drops with each wrong try, hints bought with hint coins, a memo, and a puzzle index.',
    keywords: 'puzzle puzzles visual novel mystery adventure hint hints hint coins coins currency big hint super hint value points score wrong try memo sketch index replay skip solved story result call',
    body: `A **puzzle** is a page the story goes to and comes back from. It has a number and a title, a value in points that drops a little with each wrong try, up to three hints and a big hint that the reader opens with **hint coins**, a memo to scribble on, and a big moment when it's right.

**Make one:** in the **Story** tab press **+ New puzzle**. You get a page with a question in the middle and the puzzle frame around it, all wired. Change the question like any other, and the title, value and hints under **Puzzle** in the page's settings. Any page can become one with the **+** on its **Puzzle** section.

**Call it from the story:** a line like \`[call Puzzle 1]\` goes to the page, and the story carries on when the reader leaves it. \`story.result\` says how it went:

\`\`\`
[call Puzzle 1]
if story.result == "solved"
    Millie: I knew you'd get it.
else
    Millie: We'll come back to that one.
\`\`\`

**Answering:** a question on a puzzle page answers the puzzle when it's checked, whatever kind it is (a choice, putting things in order, filling a blank, dragging into groups). For a puzzle made of anything else, wire a **Puzzle answer** node (Right or Wrong) to what decides it.

**The frame** is plain layers bound to \`puzzle.*\`, so restyle it freely: \`puzzle.label\` (Puzzle 1), \`puzzle.title\`, \`puzzle.value\`, \`puzzle.coins\`, a list of \`puzzle.hints\` (\`item.label\`, \`item.open\`, \`item.cost\`, \`item.canOpen\`), \`puzzle.hintText\` for the hint being read, \`puzzle.memo\`, and \`puzzle.right\` and \`puzzle.wrong\` for the big moments. The nodes behind its buttons are **Open a hint**, **Puzzle memo**, **Puzzle answer** (Try again) and **Leave the puzzle** (with **Skip it** for Skip).

**Hint coins:** a new game starts with the number in the Story tab's **Settings** (3 unless you say). The **Hint coins** node gives more (a collectable in a room, a reward). Each hint costs coins once; an open hint stays open.

**The index:** \`story.puzzles\` lists every puzzle page with \`item.found\`, \`item.solved\`, \`item.skipped\` and \`item.score\`, and \`story.score\` adds them up. Going to a found puzzle's page plays it again, without changing its score. The **Visual novel** template has a **Puzzles** page under Extras that does this.

**Good to know:** a save keeps the coins and the index with everything else, and a new game empties them.

help:story help:story-game help:story-rooms`,
  },

  {
    id: 'story-rooms',
    title: 'Rooms, things you carry and a map',
    group: 'Interactivity',
    summary: 'Scenes to look around, hidden hint coins, things to pick up and show people, and a map of the places the story has opened.',
    keywords: 'room rooms look around investigate investigation examine magnifier hotspot point and click collectable collectables hint coins item items inventory carry give take show key map places travel location mystery adventure',
    body: `A **room** is a page the reader looks around: they click things to hear about them, find hidden hint coins, and pick up things to carry. A **map** takes them between places as the story opens them.

**Make one:** in the **Story** tab press **+ New room**. You get a room drawn from shapes with five places to look at, two hidden hint coins, a key in the desk, the room box their words show in, what the reader carries, and **Leave**. Swap the shapes for a background picture and keep invisible layers on top as the places. Call it with \`[call Room]\`.

**Something to look at:** select any layer and press **+** on its **Look at** section. **Words** is what's said when it's clicked, a line each (\`Millie: Too tidy.\` works). **Hint coins** and **Gives** make it a collectable: it gives them the first time and then disappears, unless **Stays when picked up** is on (a desk with a key in it). It gets a magnifier cursor and is a button for the keyboard too.

**Things you carry** come from collectables and from the script: \`[give Brass key]\`, \`[take Brass key]\` and \`[coins 2]\`. Ask about them in an if or a choice, which is how you show someone a thing:

\`\`\`
? Show the brass key [if has("Brass key")]
    Olive: That opens the shed!
\`\`\`

**The map:** \`[place Library]\` opens a place (\`[place Library, off]\` closes it), and **+ New map** makes a page with a button for each open place that goes to the scene of that name (**Go to a scene**). Call it with \`[call Map]\`.

**Good to know:** \`story.items\`, \`story.coins\` and \`story.places\` are there for pages of your own (an inventory, say), and a save keeps all of them. On a room, \`room.text\`, \`room.speaker\` and \`room.showing\` drive the room box.

help:story help:story-puzzles`,
  },

  {
    id: 'sketch-pads',
    title: 'Sketch pads',
    group: 'Interactivity',
    summary: 'A rectangle people draw on as it plays, with a smoothed pen, an eraser, undo and redo, and the drawing saved with their work.',
    keywords: 'sketch draw drawing pen pencil ink stylus pressure eraser rub out undo redo clear whiteboard annotate doodle signature canvas',
    body: `A **sketch pad** is a rectangle people draw on as the project plays: label a diagram, show working, sign their name, sketch an idea. The pen smooths out a shaky hand, and a stylus draws thinner or thicker with how hard it presses.

**Make one:** select a rectangle and press **+** on its **Sketch pad** section. Its fill is the paper.

**Keep the drawing:** pick a list variable in **Strokes kept in**. Each stroke goes in it as plain data, so ticking **Save as user data** on that variable keeps people's drawings between visits, and **Reset variables** clears them. Without one, the drawing lasts as long as the page.

**The pen:** **Colour** and **Size** are what it starts with. **Colour from** and **Size from** read a variable instead, so a row of colour buttons that set \`penColour\` and a slider on \`penSize\` make a palette. **Eraser when** turns it into an eraser while a variable is true (or holds the text eraser).

**Undo, redo and clear:** the **Undo a stroke**, **Redo a stroke** and **Clear a sketch pad** nodes, on buttons of your own. A clear can be undone too. Undo keeps the last 100 changes.

**Take it out:** **Picture of a layer** on the sketch pad (or the frame around it) gives a PNG to download or keep, drawing and all.

**Good to know:**
- A pad holds up to 1000 strokes. Very long ones are thinned as they are drawn, so a drawing stays small enough to save.
- The editor canvas shows the empty pad; draw on it in **Preview**.
- A sketch pad takes the pointer, so put buttons beside it rather than over it.

help:drag-and-drop help:variables`,
  },
  {
    id: 'drag-and-drop',
    title: 'Drag and drop',
    group: 'Interactivity',
    summary: 'Layers people can drag, drop zones that take them, and the same thing by keyboard and by tapping: sorting, matching, labelling and small games.',
    keywords: 'drag drop draggable drop zone sort sorting match matching label diagram game slot snap swap return bounds axis grid keyboard touch tap accessible tags capacity',
    body: `Any layer can be made **draggable**, and any layer can be a **drop zone** that takes some of the draggable layers. That is all a sorting activity, a matching exercise, a labelled diagram or a jigsaw needs, and it works with a mouse, a finger, a pen, the keyboard and a screen reader.

## A worked example: sort the animals
Two buckets, four cards. Dropping a card in the right bucket keeps it there; dropping it in the wrong one sends it back.

1. Draw two rectangles and name them **Mammals** and **Birds**. Put a text label on each.
2. Select **Mammals**. In the **Drop zone** section of the inspector press **+**. Set **Takes tags** to \`mammal\`. Do the same for **Birds** with the tag \`bird\`.
3. Draw four cards (a rectangle with some text, grouped): *Dog*, *Cat*, *Eagle*, *Owl*. They must be **above** the buckets in the layers list, or the buckets would cover them.
4. Select a card. In the **Draggable** section press **+**. Put its tag in **Tags** (\`mammal\` for Dog and Cat, \`bird\` for the others). Set **Dropped off a zone** to *Goes back to where it started*. Select all four to set that once.
5. Open **Preview**. Drag a card into a bucket. The **Hit areas** button outlines every draggable layer (blue) and drop zone (green, with what it takes and how full it is) while you work out why a drop did not land.
6. Give feedback in **Interactions**: a **When dropped** event with **Result** *Taken by the zone* → **Announce** \`event.layer + " is a " + event.zone\`, and one with *Refused by the zone* → **Announce** \`"Not that one. Try again"\`.
7. Score it. On the first card pick a **Zone variable** (a text variable): it always holds the name of the bucket the card is in, or nothing. A zone's **Contents variable** (a list variable) holds the names of the cards in it. Compare them in an expression such as \`mammalsBucket.length == 2\`.

## The Draggable section
- **Can be dragged**: untick to lock the layer. The **Allow dragging** action does the same while the project runs (lock the answers once they are checked).
- **Tags**: words that say what the layer is, separated by commas. A drop zone takes a layer when they share a tag.
- **Moves**: anywhere, or only left and right, or only up and down (a slider handle, a lane).
- **Stays inside**: nothing, its parent, the artboard, or another layer. The layer's whole box is kept inside.
- **Dropped off a zone**: stays where it was let go, or goes back to where the drag began (and to the zone it was in). Off a zone means no zone there, the wrong tag, or a full zone.
- **Zone decided by**: the layer's centre (the default), the pointer, or whichever zone it overlaps most. Use the pointer for a big card going onto a small slot.
- **Grid**: snaps the position to a grid of this many pixels while dragging.
- **Glide**: how long it glides into a zone or back (none when the viewer asked for less motion).
- **Tap to move**, **Hold to drag on touch**, **Key step**, **Name read out**, **Do not announce**: see below.

## Drop zones
- **Takes tags**: leave empty to take any draggable layer.
- **Holds**: how many layers fit (0 is no limit). **When full** either refuses the new layer, or **swaps**: the layer that has been there longest goes to where the dragged one came from, and the dragged one takes its place. Swapping is how slot puzzles and reordering work.
- **Dropped layers**: stay where they were dropped, centre in the zone, sit at its top left corner, or **Fill the zone**: the layer takes the zone's place, size and corner radius while it's in it, and its own size again when it leaves, so a card dropped in a slot becomes the slot's shape. A layer sent by the keyboard, a tap or an action goes to the centre when this is left alone.
- **Outline when a layer is over it**: an outline appears on the zone while a layer it takes is over it (and a fainter one while any such layer is being dragged). Untick it if your artwork shows the state itself.
- A layer can be both: a tile that can be dropped on and then dragged on again.

### A zone's own rules
**Takes it when** is a formula that has to be true for the zone to take a layer. \`item.name\`, \`item.tags\` and \`item.index\` are the layer held, and \`zone.name\`, \`zone.count\` and \`zone.contents\` the zone. Give a text instead of false and the text is the reason: \`zone.count < 3 || "A trimester takes three courses"\`. The reason is read out, the layer goes back, and **On refused** runs with it as \`event.why\`, so a **Show toast** after it is the whole message. Only the zones that would take what's held are marked as places it could go, so the marks follow the rule with nothing to repaint.

On the draggable, **Only these zones** names the zones it may go in, whatever their tags say: a piece that may move within its column but not out of it.

### Counting units, and zones counted together
A draggable can carry values of its own: **Its own values**, one a line, as \`units: 2\` or \`code: MSC6100\`. Then:

- **Holds** on a zone can count one of them instead of layers: **Holds** 2 **of** units takes a 1 unit card and a 1 unit card, or one 2 unit card, but not a third. A layer without the value counts as 1.
- **Zone groups** count several zones together. Press **+ New zone group** on one of them, name it (\`Year 1\`), give it a limit (**Holds** 8 **of** units) and what to say when it's full (\`{name} is 8 units at most.\`), then tick it on the other zones. A drop that would take the group over is refused wherever in the group it lands, and the learner hears your words. Moving a card within the group is fine: it's only counted once.
- **Takes it when** gets \`item.data\` (\`item.data.units\`), \`zone.total\` (what **Holds** counts, without the held layer) and \`zone.groups\` (the names of its groups).

### Totals in any formula
\`count('Year 1')\` is how many layers a zone or zone group holds, \`sum('Year 1', 'units')\` adds up one of their values, and \`items('Trimester 1')\` lists them, each with \`name\`, \`zone\`, \`tags\` and its own values, for a repeater. A name with \`*\` covers every zone it matches (\`sum('T*', 'units')\`). Text bound to them, and variables that keep their formula up to date, change after every drop: \`Year 1 · {sum('Year 1', 'units')} / 8 units\`. Given a list, \`count\` and \`sum\` work on the list as they always have. On the canvas nothing has been dropped yet, so they show 0.

### A zone that lays out what it holds
Tick **Arrange what it holds** and the zone lays its layers out in rows that wrap, with a **Gap** between them, **As they came** or **By name**. With **Fit its height** it grows and shrinks to fit them, keeping room for its **Least rows** when it's empty. Take one out and the rest close up; put one back and it takes its place in the order. A pool of course cards that shrinks as cards leave it is one tick. Reset sends each layer home to its place in the order, not to where it first stood.

Scripts can change where a layer goes home to with \`ix.drag.home('Card', x, y, 'Pool')\`.

## Events and actions
- **When dragging starts**, **When dragged over a drop zone** (moves over / off), **When dropped** (taken, refused, or dropped on no zone) and **When dragging ends** (always fires, after On drop, and also when the pick-up is cancelled). Leave the layer empty to hear every draggable layer or zone. Each fires once per drag, however it ends.
- **While dragging** fires over and over while a layer is held and moving (dragged, nudged with Shift+arrows, or sent between zones with the arrow keys), at most once a frame. \`event.layerX\`/\`event.layerY\` say where the layer is, \`event.dx\`/\`event.dy\` how far it has come since it was picked up: set a variable from them to drive a gauge, move another layer along, or play a sound as it crosses a line.
- Every one of their \`event\`s holds \`type\`, \`layer\` (the draggable layer's name), \`tags\` (its tags), \`x\` and \`y\` (the pointer) and \`zone\`. The rest depends on the event, so a script can tell them apart by \`event.type\`:

| Event | \`type\` | Also holds |
|---|---|---|
| When dragging starts | \`dragStart\` | \`from\` (the zone it was in), \`keyboard\` |
| When dragged over a drop zone | \`enter\` or \`leave\` | \`accepted\` (whether that zone would take it) |
| While dragging | \`dragMove\` | \`layerX\`, \`layerY\`, \`dx\`, \`dy\`, \`keyboard\` |
| When dropped | \`drop\` | \`from\`, \`result\` (accepted, rejected or missed), \`accepted\`, \`reason\` (\`tags\` or \`full\` when refused), \`swapped\`, \`keyboard\` |
| When dragging ends | \`dragEnd\` | \`from\`, \`result\` (as When dropped, or cancelled), \`dropped\` (true when a zone took it), \`cancelled\`, \`keyboard\` |

\`keyboard\` is true when it was moved without dragging (keys, or a tap to pick up).
- **Put layer in drop zone** moves a layer into a zone as if it had been dropped there; **Reset draggable** sends one (or all of them, for *Start again*) back to where it started; **Allow dragging** switches a draggable layer or a drop zone on and off. None of them fires the drag events, so they cannot start a loop.
- **Allow dragging** and **Put layer in drop zone** also work in bulk: leave the layer empty for every draggable layer, or pick a container (a group or frame) to change everything inside it, and fill **Only tagged** to keep just the layers that carry that tag. **Changes** on Allow dragging adds the drop zones (or only them). One Allow dragging node with the layer empty locks every answer at once; scripts do the same with \`ix.drag.enable(undefined, false)\` and \`{ tag, what }\` as a third argument.
- The older **On pointer → Dragging** events still work for scripted drags. Use the draggable settings when the point is to move a layer and drop it somewhere.
- Scripts have \`ix.drag.zoneOf('Dog')\`, \`ix.drag.contents('Mammals')\`, \`ix.drag.state()\` (every layer and its zone), \`ix.drag.put(layer, zone)\`, \`ix.drag.reset(layer?)\` (both glide there for the layer's glide time; add \`{ instant: true }\` to put it there now, so the script can move it again straight away) and \`ix.drag.enable(layer, on, { tag, what }?)\` (no layer: all of them, or everything inside a container). The page that holds the player can read \`player.dragState()\`.

## Buttons on a card
A draggable layer can hold its own controls: an info button on a course card, a link, a layer with a click flow or an overlay link. A press on one of those is the control's, so the button opens its dialog and the card stays where it is. Press anywhere else on the card to drag it or pick it up. While a card is picked up, its own buttons still work, and it stays picked up. A picked-up card rides over the rest of the page, but a dialog, tooltip or toast it opens is always drawn on top of it.

To a screen reader a card holding buttons is a **group** rather than a button, so the buttons inside are read and pressed as they are. Space on the card itself still picks it up.

## Keyboard, touch and screen readers
Everyone should be able to finish the activity, so every drag has two ways that need no dragging.

- **Keyboard** (when [accessibility](accessibility) is on): Tab to a draggable layer, press **Space** or **Enter** to pick it up. The **arrow keys** step through the drop zones that take it (it moves onto each one so you can see it), **Home** and **End** jump to the first and last, **Space** drops it, **Escape** puts it back. With no zone to go to, or with **Shift** held, the arrows nudge it by the *Key step* (Shift: five times as far, Alt: a tenth). A layer with a *When clicked or hovered → Click* event keeps Enter for the click and is picked up with Space.
- **Tap to move**: tapping or clicking a draggable layer picks it up, and tapping a drop zone drops it there; tapping the layer again, or anywhere else, puts it back. This is on unless the layer has a click event of its own (the setting can force it on). It is the way to do it for someone who cannot drag at all. A layer that has been picked up like this can still be dragged: press on it and drag, and it carries on from there.
- **Screen readers** hear the layer called a "draggable item", then what happens: picked up, which zone it is on (*Mammals, 1 of 2*, and *full* or *swaps with…* when that applies), dropped in, refused, put back. **Name read out** sets what they call the layer or zone (it uses the text alternative, then the layer name, otherwise). Tick **Do not announce** to say it yourself with Announce nodes. The Preview shows what would be spoken.
- **Touch**: a draggable layer stops the browser scrolling or selecting text under the finger. A layer locked to one axis leaves the other axis for scrolling. Inside a scrolling frame, tick **Hold to drag on touch**: the finger must rest a moment before the layer follows it, so swiping from the layer still scrolls the frame.

## Things to know
- A picked-up layer comes up over everything else on the page. Tick **Stays behind when picked up** on one that should keep its place in the stack.
- Dragging changes the layer's **X** and **Y**. Do not animate those on a timeline that plays at the same time; animate a group around it instead.
- A pointer drag never changes the layer's parent or its place in the layer order; it is raised above everything while it is held. Drop zones can sit in another group or frame. A frame the viewer has scrolled is allowed for: a zone is found where it is drawn.
- Layers made by a [repeater](repeaters) cannot be dragged (every copy would move). A layer inside an auto layout frame can only be dragged when its **Position** (Layout section) is *Ignore*, otherwise the layout puts it back. The inspector says so.
- Layers that start inside a zone that takes them count as being in it.
- A draggable layer and the zones for it have to be on the same artboard, and in the same instance if they are inside one.
- The accessibility checker counts a draggable layer as interactive, so it asks for a name.`,
  },
  {
    id: 'interaction-nodes',
    title: 'Interaction node reference',
    group: 'Interactivity',
    summary: 'Every event, action and logic node with its settings.',
    keywords: 'nodes catalog reference events actions logic parameters',
    body: () => {
      const section = (title: string, cat: NodeDef['category']) =>
        `## ${title}\n\n` +
        CATALOG.filter((d) => d.category === cat && !nodeKindParked(d.kind))
          .map((d) => {
            const params = d.params
              .map((raw) => plainParam(d.kind, raw, false))
              .map((p) => `- **${p.label}**${p.help ? `: ${p.help}` : p.options ? `: ${p.options.map((o) => o.label).join(', ')}` : ''}`)
              .join('\n');
            const outs = d.outputs.filter((o) => o.label).map((o) => pw(o.label, false));
            const rest = pw(`${d.details ?? ''}${outs.length ? `${d.details ? ' ' : ''}Outputs: ${outs.join(', ')}.` : ''}`, false);
            const gives = d.gives ? `**Gives:** ${d.gives.map((g) => `\`${g}\``).join(', ')}.` : '';
            return [`### ${nodeHeading(d)}`, pw(d.summary, false), rest, gives, params].filter(Boolean).join('\n\n');
          })
          .join('\n\n');
      const intro = `This is every node you can use in the **Interactions** tab, with its settings. There are three kinds. **Events** start a flow: a click, a key, a timer. **Actions** do something: play a sound, go to a page, change a value. **Logic** chooses the way through: check a condition, do things in order. To build flows, see [Interactions](interactions).

Nodes are named for what happens, for example *Go to a page*. The name in brackets after it is the technical name the node has in the file, which search also finds. Preferences has a **Technical wording** switch if you would rather see those names.

Settings that take an expression are worked out as a formula: see [Expressions](expressions). In them, \`event\` holds what started the flow, and a node's **Gives** line lists what it adds.`;
      const outro = `## Related

Two actions have more detail elsewhere. **Play sound** (volume, speed, loop, **Stop other sounds first**, music that carries across pages) and **Stop sound** are described under [Sound](captions#sound). **Change a value or counter** (with **Over (ms)** and **Easing**) and **Put values back to the start** are described in [Variables](variables).`;
      return [intro, section('Events', 'event'), section('Actions', 'action'), section('Logic', 'logic'), outro].join('\n\n');
    },
  },
  {
    id: 'layer-states',
    title: 'Layer states',
    group: 'Design',
    summary: 'Looks a layer takes on when it is hovered, pressed, focused, disabled, or whenever something is true.',
    keywords: 'state states hover hovered press pressed active focus focused disabled correct right wrong picked selected highlight style variant rollover',
    body: `A **state** is a look a layer takes on for a while: the colour a button goes when you hover it, the green a right answer turns, the grey a disabled control sits at. Without states, each of those is a ternary written into four or five separate bindings on the same layer. With them it's one row.

**Add one:** select the layer, open **States** in the Properties panel and press **Add a state**. Pick **When** and set only the properties that change.

**Buttons already respond.** Every button has a hover and a pressed look without you adding anything: a faint tint over its own colour, darker on a light button and lighter on a dark one. A hover or pressed state of your own replaces the tint, and a disabled button doesn't respond.

## When a state is on
- **Hovered**, **Pressed**, **Focused**: the layer's own pointer and keyboard. Hovering something *inside* it doesn't count. These need the piece to be running, so they show in **Preview** and in what you share, not on the canvas.
- **Disabled**: the layer's own **Disabled** setting (buttons and inputs).
- **Being dragged**, **Picked up**: a draggable layer while it follows the pointer, or while it's held after a tap or Space.
- **A place it could go**, **The place it is over**, **A place that refuses it**: a drop zone while something it would take is held, while that something is over it, and while what's over it can't go there (the wrong tag, full, or its **Takes it when** said no). A layer with one of these states loses the player's own dashed or red outline for it, so your look is the only one.
- **When…**: on while an expression is true, such as \`item.state == "right"\` or \`picked == 3\`. Give it a **Name** so the list reads as it should. These show on the canvas too, so what you style is what you see.

## What a state changes
**Fill**, **Line** and **Text** are there from the start; **Also change** adds **Opacity**, **Scale W**, **Scale H**, **Radius**, **Line width** or **Line style** (solid, dashed or dotted). A held card with a dashed border and the places it could go dashed too is two states. Anything you leave alone keeps the layer's own value, so a hover state that only sets **Fill** changes nothing else.

Colours can be [theme tokens](themes) like any other colour, so a state follows the theme instead of pinning a hex.

## Several at once
States are applied in the order they're listed, so a later one wins where two change the same thing. Put the general ones first and the specific ones last. The arrows move a state up or down.

A state also beats a [binding](bindings) that sets the same property, so you can keep a binding for the normal look and let a state take over.

**More:** [Bindings](bindings), [Expressions](expressions), [Themes and colour tokens](themes), [Questions and quizzes](question-kit) for the right/wrong marking a **When…** state usually reads.`,
  },
  {
    id: 'accordions',
    title: 'Accordions and tabs',
    group: 'Interactivity',
    summary: 'A frame whose sections open one at a time, or a row of tabs with one panel showing. No wiring.',
    keywords: 'accordion accordions tabs tab strip panel panels sections collapse expand disclosure faq show hide one at a time toggle',
    body: `An **accordion** is a stack of sections where opening one closes the others. **Tabs** are the same idea lying down: a row of headers with one panel showing. Both are a setting on a frame, so there is nothing to wire up.

**Add one:** **Accordion** and **Tabs** each have a button of their own in the **Web** group of the tool bar (it starts folded: click **Web** to open it), and both are in the command palette (<kbd>Ctrl</kbd>+<kbd>K</kbd>). One click builds it on the open page. You get three sections and the variable that remembers which is open. A section of the accordion folds open and shut rather than blinking, and the ones under it glide to make room. That is **Animate changes** in each frame's [Auto layout](auto-layout#animate-changes) section, so you can change its speed or turn it off.

## How a frame becomes one
Turn on **Make this an accordion** in the frame's **Accordion** section. Then:

- Each layer in the frame is a **section**. Its **first** layer is the header (the part you click) and everything after it is the panel.
- **Open** is **One at a time** (the usual accordion, and what tabs need) or **Any number**.
- **Keeps what's open in** is a variable: a number for one at a time (counting from 0, with -1 for none), a list for any number. Without one, nothing opens when you click.
- **Clicking the open one closes it** lets an accordion close fully. Tabs leave it off.

Because what's open is just a variable, anything else can read or change it: a **Next** button, a binding, a script, a [starting point](page-navigation#named-starting-points).

## Tabs
Set **Panels** to a layer inside the frame whose own layers are the panels, and **Tab list** to the layer whose own layers are the tabs. Tabs and panels are matched in order: first tab, first panel. The **Tabs** button builds exactly this, drawn the way tabs are on most of the web: a row of tabs standing on a thin line, the showing tab with a heavier label and a line under it in the button colour, and each panel a box of its own with room round its words. Changing tab fades the new panel in.

## What you get for free
Both work the way accordions and tabs do everywhere else on the web (they follow the W3C's published patterns), without you setting anything.

**An accordion:**

- Each header is a button inside a heading, and says whether its section is expanded: a screen reader reads "Section 2, button, collapsed, heading level 3".
- The pointer turns to a hand over a header, whatever kind of layer the header is.
- Each header has a **chevron** at its far end that turns over as the section opens. Untick **Chevron on each header** to go without.
- Only the **header** opens and closes a section. Clicking in a panel's own words does nothing, so reading a section never shuts it.
- <kbd>Enter</kbd> and <kbd>Space</kbd> open and close. <kbd>Tab</kbd> goes from header to header and into an open panel.
- Each panel is a named region, so a screen reader can jump to it. A closed section takes no room: the ones under it move up.

**Tabs:**

- A screen reader says "tab list, 3 tabs", which tab is selected, and that each panel belongs to its tab.
- <kbd>Tab</kbd> lands on the selected tab, then goes into the panel. <kbd>←</kbd> and <kbd>→</kbd> move along the tabs and wrap round at the ends, <kbd>Home</kbd> and <kbd>End</kbd> go to the first and last. Each tab is shown as you reach it. A column of tabs uses <kbd>↑</kbd> and <kbd>↓</kbd> instead.
- Tabs made before **Tab list** existed keep working, with the tabs beside the panels. Set **Tab list** to get the rest.

**Good to know:** the editor canvas shows the first section open, whatever the variable says, so you can style the open and closed looks without playing it. [Layer states](layer-states) are the tidy way to make an open header look different.

**More:** [Groups and frames](groups-frames), [Auto layout](auto-layout), [Variables](variables), [Layer states](layer-states).`,
  },
  {
    id: 'overlays',
    title: 'Tooltips, modals, confirmations, prompts and toasts',
    group: 'Interactivity',
    summary: 'Overlays: pages that belong to no screen, shown beside or over whatever layer points at them.',
    keywords: 'overlay overlays dialog dialogue modal popup pop up prompt ask input type answer confirm confirmation are you sure tooltip tip hover hint balloon callout scrim backdrop target trigger side gap close escape toast snackbar notification saved copied message corner show toast hide toast tab order keyboard open variable',
    body: `A **tooltip**, a **modal**, a **confirmation**, a **prompt** and a **toast** are all the same idea: a page that isn't a screen of its own, shown beside or over the page you're on. The page is called an **overlay**.

**Add one:** **Tooltip**, **Modal**, **Confirmation**, **Prompt** and **Toast** each have a button of their own in the **Web** group of the tool bar (it starts folded: click **Web** to open it), and all five are in the command palette (<kbd>Ctrl</kbd>+<kbd>K</kbd>). One click builds it, wired up. Pick the layer it belongs to first and it's pointed at that layer straight away; the new overlay page opens so you can write its words.

## Target and trigger
- The **target** is the layer the overlay belongs to: a tooltip appears beside it, and the link lives on it. It's whichever layer's **Overlay** section names the page.
- The **trigger** is what makes it show. It's the target itself unless you pick another layer, so most of the time you set nothing.
- To pick a trigger, choose it in the **Trigger** list, or press the button beside that list and click a layer on the canvas.

That split is what lets a tooltip belong to a small icon while a much bigger area around it opens the tooltip.

**The pointer says what will happen.** Over a trigger that opens a modal, a confirmation or a prompt it turns to a hand, whatever kind of layer the trigger is, because a click does something. Over a tooltip's trigger it stays as it was: resting there is enough, and a hand would promise a click that does nothing. A layer with a **Cursor** of its own keeps it, and a disabled button never shows the hand.

## The five kinds
- **Tooltip.** Sits beside its target while the trigger is hovered or focused. **Side** chooses above, below, left or right, and **Wherever it fits** (the default) tries each in turn. A side you choose is kept unless there's no room there and there is on the opposite side, when it goes across (a tooltip below a card at the foot of the page would land on the card). Near the page's edge it slides in rather than changing side. **Gap** is the space between.
  - The **trigger is the whole layer**: point anywhere on a card made of a frame and its words, or tab to something inside it, and its tooltip shows. While a layer is being **dragged** its tooltip is put away.
  - It shows after the pointer has rested on the trigger for a moment: **Delay**, 300 ms unless you change it, so sweeping the pointer across a page doesn't set every tooltip off. Reaching the trigger with the keyboard shows it at once, and so does moving straight from one tooltip's trigger to another's.
  - A screen reader reads the tooltip as the **description** of its trigger.
  - It **fades** in and out. **Fade** is the **Project default** (the project's own transition time, **Page height time** in the project settings) or **Custom** with its own **Time**. A viewer whose device asks for less motion gets no fade.
  - It has a **Tail**: a small triangle on the side facing the target, pointing at the middle of it, in the tooltip's own colour. It follows whichever side the tooltip ended up on. Give the card a border and the tail takes it too, as one outline with the card, the same weight at any size the page is drawn. Untick **Tail** to go without.
  - **Stays while you're on it** keeps it open when the pointer moves from the trigger onto the tooltip, with a moment's grace to cross the gap, so a link or a button inside it can be reached. Turn it off for a plain label that should go the moment you leave. <kbd>Esc</kbd> puts a tooltip away either way.
  - The **keyboard reaches what's inside** the same way. With the trigger focused, <kbd>Tab</kbd> goes to the first link or button in the tooltip, <kbd>Tab</kbd> off the last one carries on to whatever follows the trigger, and <kbd>Shift</kbd>+<kbd>Tab</kbd> from the first goes back to the trigger. <kbd>Esc</kbd> from inside puts the tooltip away and hands the focus back to the trigger. A tooltip with nothing to press in it changes nothing about <kbd>Tab</kbd>.
- **Modal.** Covers the page, opened by clicking the trigger. The page behind it is dimmed, the keyboard stays inside, and <kbd>Esc</kbd>, a click outside, its **Close** button or the cross in its corner closes it. It **eases in and out** (and not at all for a viewer who asks for less motion), and when it closes the focus goes back to what opened it. It opens in the **middle of what the viewer can see**: on a tall page embedded in a course that is the part on screen, not the middle of the page, which may be out of sight. It stays where it opened if they scroll. The same goes for a confirmation and a prompt. A screen reader calls it by its **page's name**, so name the page for what it is ("Your progress", not "Dialog 2"); the same goes for a confirmation and a prompt. The dimming and the blocking of what's behind are part of being a modal, so they're there even with **Accessibility off** in Preview; only moving the focus in and keeping <kbd>Tab</kbd> inside follow that switch. The card of a new modal, confirmation or prompt is the page's own background colour, the brightest thing on the dimmed page.
- **Confirmation.** Asks a question and takes the answer from its buttons. A screen reader hears it as an **alert dialog**, named by its heading and described by its message, and the focus starts on the first button, so put the safe answer (**Cancel**) first. The buttons are a **list**: add one by adding a row, rename one by changing its label, and mark the answer you mean with \`"main": true\` so it stands out from the ways out. For an answer that deletes or can't be undone, use \`"danger": true\` instead and the button is red (label it **Delete**, not **Yes**: say what it does). Picking a button writes what it stands for into **What they chose** and closes it. A click outside doesn't dismiss a confirmation.
- **Prompt.** Asks for something typed. The focus starts in the box. **OK**, or <kbd>Enter</kbd> in the box, keeps what was typed in **What they answered** and closes; **Cancel** or <kbd>Esc</kbd> closes and leaves the last answer alone. Read that variable, or start a flow when it changes.
- **Toast.** A short message that appears over a corner of the page, stays a moment and goes by itself: "Plan saved", "Copied", "Couldn't reach the server". See [Toasts](#toasts) below. A new toast is a small card in the theme's own colours (light on a light theme, dark on a dark one), lifted off the page with a shadow.

## Opening one without a layer
A modal, a confirmation and a prompt each have a **showing** variable (**Dialog showing**, and so on). Turn it on and the overlay opens, on whichever page is open, with **no layer pointing at it**: a **Change a value** node at the end of a flow, a script, or a timer. Its page's **Overlay** section says so when nothing points at it. A tooltip always needs a layer, since it has to sit beside something.

A layer **inside an overlay** can point at another overlay too. A **More information** button in a tooltip opens a modal the ordinary way: select the button on the tooltip's page and choose the modal under **Overlay**.

## Toasts
**Add one:** the **Toast** button in the **Web** tools. Pick a button first (a **Save**, a **Copy**) and clicking that button is wired to show the toast. Otherwise add a **Show toast** node to any flow and choose the toast in it.

- **Show toast** has a **Message**: the words it says this time, as an expression (\`"Plan saved"\`, or \`"Saved " + name\`). They go into the toast's own text variable, so **one toast serves every message**. Leave it empty and the toast keeps the words it had.
- **Place** is a corner, or the middle of the top or bottom edge, and **Gap** is how far in from the edge. On a tall page it is the corner of the part the viewer can see. A bar the course page keeps fixed across its top can't be seen from inside the piece, so a toast at the top can end up under it: the bottom places are the safe ones.
- **Stays** is **For a time** (4 seconds unless you change **Time**) or **Until dismissed**. The time waits while the pointer or the keyboard is on the toast. A toast with **something to press besides its close button always stays until dismissed**, so nobody has to race a timer to press it.
- A new toast has a **close button** (a cross, named Close) wired to **Hide toast**, so whoever is reading it can put it away early. Delete the layer if you don't want one. Its own close button doesn't stop a toast going by itself: only something else to press does.
- **Comes and goes** is **Slides and fades** (what a new toast starts with: it moves up into place as it fades in and back down as it goes, or the other way up at the top of the page) or plain **Fades**. Both take the **Fade** time, the same setting a tooltip has, and a viewer who asks for less motion gets neither.
- It's **read out** to a screen reader as it appears, so it needs no **Announce** node beside it. Tick **It's an error** for something that has gone wrong and it interrupts instead of waiting its turn. It **never takes the focus**.
- Showing a toast that's already up gives it the new words and its full time again. Different toasts **stack**, the newest nearest the edge.
- **On its own** makes a toast show alone: showing it puts any other toast away, and showing another puts it away. Tick it on every toast and there is only ever one at a time, the latest.
- Nothing points at a toast, so it has no target or trigger and no lines on the canvas.
- **Its size works like a modal's.** The toast's page is its size: a new one has **Fit width** and **Fit height** on, so it hugs its words. Untick either and drag the page (or the card) to give it a set size. A toast made before this can be tied the same way with **The page sizes the overlay**.
- **Show toast** and **Hide toast** list only your toasts, not every page.

From a script: \`ix.toast('Toast', 'Plan saved')\` and \`ix.hideToast('Toast')\`.

## Seeing what it's linked to
An overlay lives on a page of its own, so the canvas draws its links for you. Open the overlay's page and a line runs from it to every layer it's linked to: a **solid blue** line to its **Target** (the layer a tooltip sits beside) and a **dashed gold** line to its **Trigger** (the layer that shows it), each with its word on it. Where the target is its own trigger there is one line, marked **Target and trigger**. A modal, a confirmation and a prompt aren't placed beside anything, so they show only what opens them.

Select a layer that shows an overlay, or one that is a trigger, and the same lines are drawn from that overlay. They are never part of the piece: Preview and exports don't have them.

## One overlay, many layers
An overlay page is a definition, so any number of layers can point at the same one, each with its own **Side** and **Gap**. Its own section lists everything pointing at it, and clicking a row jumps to that layer.

Each layer can also hand the overlay **its own words** as it opens. A modal, a confirmation and a prompt say what they take (**What it takes** on the overlay's page: a **Heading**, a **Message**, and for the last two a **For**), and those show as fields in the layer's **Overlay** section. So one confirmation can ask "Delete the photo?" from one button and "Leave the group?" from another.

**From a formula.** Under each of those fields is the same one as a formula, worked out as the overlay opens, and used instead of the typed value. \`layer.name\` is the name of the layer that opened it, and on a layer in a repeater \`item\` and \`index\` are that copy's own. So one link on a course card's info button serves every card: \`item.title\` fills the heading with the course it was opened from.

**On overlay open** and **On overlay close** go in the overlay page's own **Interactions**. They run however it was opened (a layer, its variable, a flow), after what it was handed is set and before it has faded in, so a flow there can fill the page for this opening. \`event.layer\`, \`event.index\` and \`event.inputs\` say who opened it and what it was given.

**For** is how you tell the answers apart: give each layer a word (\`photo\`, \`group\`), and the flow that reads **What they chose** can check **For** to see which layer asked. Add your own variables to **What it takes** and they become fields the same way.

An overlay can open another: a button inside a tooltip can open a modal, and the tooltip goes as the modal comes.

Overlays never appear in **Next** and **Previous**, never count in \`pageCount\`, and never make a page with [Fit height to content](artboards) any taller: they open over the page.

## The card
What those buttons make is a page holding one **card**: a single frame with the overlay's look on it (its rounded corners, border, shadow and padding). When an overlay page holds just one frame like that, the card *is* the overlay.

**The page sizes the overlay.** The card fills its page exactly, so there is one thing to size, not two: the page.

- A modal, a confirmation or a prompt has a set **Width** and **Fit height to content** on. Change the page's width and the card follows; its height is whatever the message and buttons need.
- A tooltip and a toast have **Fit width to content** on as well, so they are as big as their words. A tooltip's words stay on one line up to 260 wide and wrap after that.
- Want a fixed size? Untick the page's **Fit height to content** (or width) and type one. The card stops hugging on that side and is the size you give the page.
- Resize the card instead (its handles, or its own **W**) and the page takes that size, so either works. On a side that fits its content, the content decides and a pull springs back.
- The card's look (corners, border, shadow, padding) is still the card's own: select it to change them.

It's the **The page sizes the overlay** tick in the page's **Overlay** section. Untick it and the card is sized by itself again, with the page only somewhere to draw it. Overlays made before this keep working as they were; tick it on one and the page takes the card's size, so nothing that is shown changes.

The card uses [auto layout](auto-layout), so a modal's buttons sit under its message and a longer message pushes them down rather than running into them.

Put more than one layer straight on the page and the whole page is the overlay instead, at the page's size.

## Changing what's in one
An overlay page holds ordinary layers, timelines and interactions, so everything you know works there: repeated lists and bindings included. A modal's **Close** button is a plain **Set variable** on the page's own showing variable, which is also what <kbd>Esc</kbd> turns off.

**More:** [Pages](artboards), [Interactions](interactions), [Variables](variables), [Accessibility](accessibility).`,
  },
  {
    id: 'question-kit',
    title: 'Questions and quizzes',
    group: 'Interactivity',
    summary: 'Questions that mark themselves: choices, blanks, ordering, matching, hotspots, banks and spelling tests.',
    keywords: 'question quiz test assessment import gift moodle converter multiple choice true false fill blank ordering sequence matching match drag drop categorise sort groups word bank distractor extra pairs terms definitions hotspot click picture image diagram area region answer correct feedback hint attempts score shuffle bank random self check learning',
    body: `A question that checks itself, without wiring every button by hand. **Add question** (in the **Web** group of the tool bar, which starts folded: click **Web** to open it) builds a question on the open page from ordinary layers, with the variables it keeps and a few interaction nodes. The **Question** section in the Inspector then changes the wording, answers, tries, hints and feedback whenever you like, without touching how it looks.

Already have the questions in Word, Excel or Moodle? You can [paste them in](paste-questions) or import a GIFT file instead of typing them again.

A chosen option looks chosen the way it does on any form: a **tick** in a multiple-response option's box, a **dot** in a single choice's ring, with the row tinted and outlined as well. The label over a blank is in the text colour, so it can be read; the quiet grey is kept for hints.

## Add one

Click **Add question** and pick a type. A card appears with a prompt, the answers, a Check answer button, a Hint button, feedback text, a score and a Try again button. Edit the prompt and answers in the **Question** section, then press **Preview**.

| Type | The learner | Right when |
|---|---|---|
| Multiple choice (one answer) | picks one option | the picked option is marked right |
| Multiple response | ticks any number | exactly the right ones are ticked |
| True or false | picks True or False | it matches the statement |
| Fill in the blank | types into one or more inputs | each blank matches an accepted answer |
| Put in order | moves or drags items up and down | every item is in its place |
| Matching (drag and drop) | drags each term onto its definition | every term is in its own slot (and no extra term is in one) |
| Categorise (drag into groups) | drags each item into a group box | every item is in the group it belongs to |
| Hotspot (click the right place) | clicks an area of a picture | the picked area is marked right (or all of the right ones) |

## What gets built

Nothing is hidden. A question is a **frame** (named Question 1, Question 2 and so on) made of ordinary layers:

- a **Prompt** text;
- an **answer area**. For choices it is one **Option** layer repeated once per option (a [repeater](repeaters), so you restyle the one template and every option follows). For blanks it is a label and an input per blank. For ordering it is an **Item** layer with Move up and Move down buttons;
- for matching, a **Terms** pile of draggable layers (one per pair) and a **Matches** column with, per pair, a definition text and a dashed **Slot** (a [drop zone](drag-and-drop) that holds one term);
- for a hotspot, a **Picture** and, over it, one invisible **Area** layer per area;
- **Hint text**, **Feedback**, and a row of **Check answer**, **Hint**, **Try again** and **Score**.

Every layer is yours: recolour it, change the font, move things around, swap a rectangle for an image, add animation. The layers are bound to the question's variables, so they keep working.

The **Restyle a part** buttons at the bottom of the Question section select a part for you. Selecting any part shows a note saying it belongs to the question.

## Looks

The **Looks** part of the Question section sets how an item looks when it is **Right**, **Wrong**, **Missed** (the right answer, shown when it was left out) and **Picked** (chosen, before the answer is checked, for choice questions). Open one to change its **Fill**, **Border** and **Text** colour, from the picker or a [theme token](themes). Every option, item, chip and blank the kit made follows, so changing the green for Right is one change, not one per layer. **Back to the starter looks** puts them back.

![The Looks part of a multiple choice question's Question section: four chips, Right in green, Wrong in red, Missed in orange and Picked in gold, each with an Aa sample, and the Back to the starter looks link.](help/question-looks.png)

Under the surface each coloured layer has an ordinary [binding](bindings) on its fill, border or text colour, set **By value** on the item's state, with the layer's own colour as the *otherwise*. You can see and edit it in the Inspector like any other. A colour you change on one layer by hand stays when you change the looks later, and a layer you gave a formula of your own is left alone. Hotspot questions keep their own area colours, and questions made before Looks existed keep the formulas they were made with.

## How a question behaves

The behaviour is a handful of nodes in the **Interactions** tab, each a row of an event and what it runs. *When the page is shown* runs **Reset question**. A click on an option runs **Choose option**. A click on Check answer runs **Check answer**. Add your own nodes after them. The graph folds these into one block per question so your own nodes stand out: click the block to open it (see [Question blocks](interactions#question-blocks)).

**Check answer** has three outputs: *right*, *wrong* and *finished* (once the question is locked, because it is right or out of tries). So "when it is right, play the confetti animation" is one wire.

## The button row on a question card

A question's own button leads the row, in the accent colour: **Play the word** on a spelling test, **Repeat**, or a clip's **Play**. **Submit answer** sits at the far right. The two are at opposite ends so they never look alike, in any theme.

## Listening and number keys

Three settings in the Question section's **Listening and keys** group let a learner hear a question, or answer it from the keyboard.

- **Listen button** adds a Listen button beside Check. It reads the question and its numbered options aloud. Once the answer has been checked it reads the feedback and the spoken explanation instead. It uses a voice installed on the learner's own device, never starts by itself, and hides itself when the device has no voice. See [Read it to me](read-aloud).
- **Say the prompt like** and **Spoken explanation** are words only a voice says. The first replaces the prompt when it is read (the options still follow it). The second is said after the feedback. For a data bank, the columns \`spoken\` and \`explain\` do the same for each row.
- **Number keys 1 to 9 choose** lets the learner press 1 to 9 to choose the option in that place (several choices toggle; other keys do nothing). A small line under the options says so. Choosing still needs **Check answer**.

Number keys listen on the whole page, so use them on one question at a time. They are offered for single choice, multiple choice and true or false.

## Variables

Each question keeps its progress in variables, named from its **Name prefix** (\`q1\` by default). Renaming the prefix renames the variables and everything that reads them. Use them anywhere: \`q1_score + q2_score\`, a progress bar bound to \`q1_attempts\`, or a Next button shown when \`q1_correct\`.

| Variable | Holds |
|---|---|
| \`q1_prompt\`, \`q1_items\` | the question text, and the options shown (each has \`selected\` and \`state\`) |
| \`q1_answered\`, \`q1_correct\`, \`q1_locked\` | whether it has been checked, whether it is right, and whether it is finished (right, or out of tries) |
| \`q1_attempts\`, \`q1_triesLeft\` | checks so far, and how many are left |
| \`q1_hint\`, \`q1_hintsUsed\`, \`q1_hintsLeft\` | the hint showing, hints taken, hints left |
| \`q1_score\`, \`q1_feedback\` | the score, and the feedback showing |

A question's score is its **Points** times the share that is right, less **Retry −%** for each check after the first and **Hint −%** for each hint taken. With **Part marks** on, a multiple response, ordering or fill in the blank question is worth the share it got right.

## Worked examples

Each type has its own settings in the **Question** section. Two finished ones are ready to play first: **Matching question** and **Hotspot question** on the **Templates** tab, under **Examples**. Press **Make my copy** and change the pairs, or the picture and the right area.

### Multiple choice

Add question, *Multiple choice (one answer)*. Type the prompt, type each option, and tick the right one.

Set **Tries** to 2 and write a hint. In Preview, pick a wrong option and press **Check answer**. The feedback says *Not quite*, and with a try left you can pick again. The second miss locks the question and, if **Show the right answer when finished wrong** is on, marks the right option.

### Multiple response

Tick every right option. Turn **Part marks** on to give a share of the points for a half-right answer, and write **Partly right** feedback.

### True or false

Write the statement as the prompt and set **Statement is** to True or False. Edit the two labels for other wording ("Agree" and "Disagree").

### Fill in the blank

The learner types into one or more inputs. Write the accepted answers one per line: \`Paris\`, \`city of light\`.

- Case and extra spaces are ignored unless you tick **Match case**.
- A number is compared as a number (\`3\` accepts \`3.0\`), and **± Tolerance** accepts near misses.
- A line written \`/colou?r/i\` is a pattern.
- **Feedback if wrong** is said after the question's own *Wrong* line whenever that blank is wrong, so you can say what went wrong in it (*Give the units*). Several wrong blanks say theirs in order.
- Each blank's box takes your theme's colours, so it goes dark in Dark and High contrast along with the rest of the question.
- **Shown as** appears when a blank accepts a pattern. It is what **Show the right answer when finished wrong** puts in the blank. Left empty it shows the first accepted answer that isn't a pattern, and a blank with only patterns shows nothing (the question's checks say so).
- **Add blank** adds another input in the look of the last one.
- Tick **Spelling: letters must match exactly** for a word to spell (see [Spelling tests](question-kit#spelling-tests)).

### Put in order

List the items in the **right** order. The learner sees them shuffled (the first deal is never already right) and moves them up and down, with each item's arrow buttons or the keyboard, or by dragging an item to its place.

Part marks give the share of items in the right place. When the question finishes wrong, the items snap to the right order and the ones that were out of place are marked.

### Extra terms and extra words

Matching has an **Extra terms** list in the Question section. A fill the blanks question answered by dragging has **Extra words**. They are dragged like the others but belong nowhere, so the learner has to leave them alone.

Left in the pile is right. One dropped into a matching slot is marked wrong and takes that pair's slot. With part marks, each extra in a slot takes one pair's share off.

### Categorise

Add question, *Categorise (drag into groups)*. The learner drags every item into a group box. In the Question section you list the **groups** and the **items**, and each item says which group it **Belongs in**.

A box takes any number of items, and an item stays where it is let go. The keyboard works as for matching. Every box takes every item, so a wrong drop is allowed, and **Check answer** says how it went.

- It is right when every item is in its own group. Part marks give the share in the right group, and the feedback says how many (*3 of 4 in the right group*).
- An item can have **Feedback if put in the wrong group**, said with the result.
- Tick **Say right or wrong as each item is dropped** and each drop answers straight away (*Eagle goes in Birds. Right.*) without using a try. The kit does this through an *Item dropped in a group* node on each box.
- When it finishes, the items stop moving, and with **Show the right answer when finished wrong** the wrong ones are listed with their group.

Categorise questions are marked in the page, not on the server, because which group an item belongs in is part of how the layers are set up.

### Fill the blanks by dragging

On *Fill in the blank*, set **Answer by** to *Dragging words from a word bank*. Each blank becomes a slot, and a bank of word chips appears: the first plain (not a /pattern/) accepted answer of each blank, plus any **Extra words**.

Check reads the word in each slot as if it had been typed, so accepted answers, case, tolerance, part marks and retries all work as for typing. **Shuffle the word bank** deals the chips again each time it starts.

This kind can still be marked on the server (see [Marking on the server](question-kit#marking-on-the-server)): only the answer words are in the page, not which blank each fits.

### Matching

Add question, *Matching (drag and drop)*. Each pair in the Question section is a term and what it matches: a country and its capital, a word and its meaning, a label and a place on a diagram. Add or remove a pair and the layers follow. A new pair takes the look of the others.

The learner drags each term into the slot beside a definition. A slot holds one term, and dropping another on it swaps them. With the keyboard: Tab to a term, Space to pick it up, the arrow keys to choose a slot, Space to drop, Escape to put it back (see [Drag and drop](drag-and-drop)).

**Check answer** is right when every term is in its own slot. With **Part marks** the score is the share of terms in the right place, and the feedback says how many (*2 of 4 matched correctly*). When the question finishes, each slot is marked ✓ Right or ✗ Wrong and, with **Show the right answer when finished wrong**, says which term belongs there. The terms stop moving.

**Try again** puts the terms back. **Shuffle** deals the terms to different places each time it starts. To match labels to a diagram, move the slots over the picture and restyle the terms: they are ordinary layers.

![A matching question: four country names to drag onto their capitals, with dashed slots on the right.](help/question-matching.png)

### Hotspot

Add question, *Hotspot (click the right place)*. The learner clicks an area of a picture. The sample picture is drawn with shapes so the question works straight away. Put your own image in its place: delete the shapes in the **Picture** layer and add an image, or give the Picture frame an image fill.

Each **Area** in the Question section has a name, a tick for right, and a shape (rectangle, ellipse or polygon). The areas are invisible until a learner picks one.

- **Edit on canvas** selects the area's layer, so you can move, resize or reshape it with the usual tools.
- **Show all areas** selects every one.
- Tick more than one area as right and the learner has to mark all of them. The areas become checkboxes, and **Part marks** score the share.
- If clicks near an area should count, **Grow areas 8 px** makes every area bigger on each side (**Shrink areas 8 px** does the reverse).
- Each area can have its own feedback, said when it is the one clicked.

Clicking an area picks it with a ring and a tint. After the question finishes the right areas are marked and *Right answer: Roof* is written under the picture, so it is not shown by colour alone.

The areas sit together in one **Areas** group over the picture, and the question has one click flow for all of them. Adding an area adds no flow. If you want to extend it: that flow is a *When clicked or hovered* on the group, set to *Only when a child is hit*, feeding *Choose option* the area's place with \`event.childIndex\`.

![A hotspot question over a drawn house: the Roof area is selected and shown with its outline.](help/question-hotspot.png)

## Paste questions from Word or Excel

Choose **Paste questions from Word or Excel** in the Add question menu: see [Paste questions](paste-questions), with templates to download.

## Import questions from a GIFT file

If you already have questions in Moodle, or made them with the GIFT converter from a Word document, you do not have to retype them. Open the **Add question** menu and press **Import questions from a GIFT file**, then pick the file (\`.gift\` or \`.txt\`).

Each question gets a page of its own, named after its title if it has one and otherwise "Question 3" and so on, in rows below what is already on the canvas. An empty page that is open (a new project's first one) takes the first question. They are ordinary questions from then on: the **Question** section changes anything, and you restyle them like any other. The whole import is one undo. Up to 100 questions come in from one file; the report says how many were left over.

| In the GIFT file | Becomes |
|---|---|
| One \`=\` right answer and some \`~\` wrong ones | Multiple choice (one answer) |
| Several \`=\` answers with \`~\` ones, or \`~%50%\` style weights that are positive for the right ones | Multiple response |
| \`{T}\`, \`{F}\`, \`{TRUE}\`, \`{FALSE}\` | True or false |
| Only \`=\` answers (short answer) | Fill in the blank, every \`=\` answer accepted. A \`*\` in an answer matches anything |
| \`{#3.14:0.01}\`, \`{#1..5}\` (numerical) | Fill in the blank with a margin of error |
| \`=term -> definition\` lines | Matching (drag and drop) |

Feedback comes across like this:

- The text after a \`#\` on an answer becomes that option's feedback.
- The text after \`####\` is added to the "Correct" message.
- On true or false, the two \`#\` parts are the feedback for the wrong choice and the right one.

A question written as \`The capital is {=Paris ~Rome}.\` shows a gap (\`_____\`) where the answers were. Backslash escapes (\`\\~\`, \`\\=\`, \`\\#\`, \`\\{\`, \`\\}\`, \`\\:\`, \`\\n\`) work as in Moodle, and comment lines starting with \`//\` are ignored. Options stay in the order of the file (turn on **Shuffle** to deal them).

When it finishes, a report lists everything that did not come across, or came across changed, with the line number in the file. Nothing is dropped quietly:

- **Left out**: essay questions (a person marks them), plain text with no answers (GIFT's description), more than one set of braces in a question, a question with no right answer, one that is not valid GIFT, more than 30 choices or 8 matching pairs.
- **Changed**: part marks (a kit question is right or wrong, or scored by the share of right choices), answers worth less than full marks in a short answer, feedback on individual short answers or pairs, extra wrong matches, HTML formatting and pictures (the text is kept, plain), and maths markup, which shows as written. \`$CATEGORY\` lines are ignored.

Moodle XML files are not read yet.

## Shuffle

**Shuffle** deals the options (or ordering items, or a matching question's terms) in a new order every time the question starts or resets. In a multiple choice, tick **Stays in place when shuffled** on an option such as "None of these". Feedback and marking follow the option, not its place.

## The whole quiz

A project's questions can add themselves up, so a results page needs no wiring per question. Every project has a built-in \`quiz\` that does it:

| Name | Holds |
|---|---|
| \`quiz.score\`, \`quiz.max\`, \`quiz.percent\` | points earned, the most all the questions can score, and the share (two places) |
| \`quiz.passed\`, \`quiz.passMark\` | at or over the pass mark from [Results and progress](results) (false and empty when there is none) |
| \`quiz.count\`, \`quiz.finished\`, \`quiz.right\`, \`quiz.done\` | how many questions, how many are finished, how many of those are right, and whether all are finished |
| \`quiz.questions\` | one entry for each question: \`prefix\`, \`page\` (its page's name), \`score\`, \`points\`, \`correct\`, \`locked\` |

Use \`quiz.questions\` as a [repeater's](repeaters) items to show a row for each question: \`{item.page}: {item.score} of {item.points}\`. Adding a question to the quiz adds a row, and a question's own settings are all there is to wire.

A bank gone through once counts as one question, with the run's score and points. A variable or data source called \`quiz\` takes the name over, as for any built-in.

In Results and progress, **Score from: Total of all questions** makes the project's reported score this total.

Two settings in the Question section help a quiz of several pages: **Keep the answer when the page is revisited** (coming back to the page in the same visit finds the question as it was left, rather than set up again; a drag question puts its layers back where the last check found them) and **Hide Try again** (leaves out the button, for a test that is marked once).

## Question banks from data

Banks work with the choice, true/false, fill in the blank and ordering types. A matching or hotspot question is built from layers you place, so it takes only the prompt, hints, feedback and points from a row.

Tick **Take the question from data** and give the name of a [data source](data-sources) (or part of one, like \`quiz.questions\`). Each row is a question; what a row leaves out stays as set in the Question section (except hints, which come only from the row). With a bank the card's Try again button becomes **Next question**, which draws the next row (**Random** shows every row once before any repeats; **In order** goes round).

The rows can also be a **list variable** (pick one under **Or a list variable**): a list of objects with the same columns, such as questions the project builds itself.

### Going through the rows once

By default a bank loops for ever. Set **When the rows run out** to *Finish after one go through* and it is a **run**: the learner is asked each row once, then it is done. **Questions to draw** asks that many rows, picked at random (or the first ones for *In order*); 0 asks them all. The question keeps the run in these variables (with its own prefix, here \`q1\`):

| Variable | Holds |
|---|---|
| \`q1_setPos\`, \`q1_setCount\`, \`q1_setLeft\` | which question of the run this is, how many it has, how many are not finished |
| \`q1_setScore\`, \`q1_setMax\` | points earned so far, and the most the run can score (each row's own \`points\`, else the question's) |
| \`q1_setDone\` | true once every question is finished |
| \`q1_missed\` | the rows (counting from 0) that finished wrong, in this run |

**Check answer** has a **set done** output that fires when the question just checked was the last of the run. **Reset question** has one that fires when there is no next question. So a Next question button can go straight to a results page.

Moving on from a question without finishing it counts it as missed. On Reset question, **Bank run** set to *Start a new run* draws a fresh run with clean totals. *Review the missed ones* runs only the rows in \`q1_missed\` (with nothing missed it is done at once).

Columns a row can have:

| Column | For |
|---|---|
| \`prompt\` | the question text |
| \`options\` | choices, as a list or text separated by \`\\|\` (also the items to order, right order first) |
| \`correct\` | the right choice(s) as text or position counting from 1 (\`B\` or \`2\`, several as \`A\\|C\`); true/false takes \`true\` or \`false\` |
| \`answer\`, \`answer2\` | accepted answers for each blank, several separated by \`\\|\` |
| \`items\` | ordering items, right order first |
| \`hint\`, \`hint2\`, \`feedback\`, \`feedbackCorrect\`, \`feedbackIncorrect\`, \`points\` | as the names say |

A CSV works the same way: the header names are the columns, in any case. The question reloads when its data source finishes loading.

## Results

A question can send its score to the project's Results (see the Results settings for the top score, pass mark and completion). Set **Report result** in the Question section to **Score so far** or **Complete, with the score**. It adds a *Report result* node after **Check answer**'s *finished* output, sending the question's score (\`q1_score\`).

With several questions, leave it on **No** and report once yourself, for example a *Report result* node with the score \`q1_score + q2_score\` after the last one. Or use **Score from: Total of all questions** (see [The whole quiz](question-kit#the-whole-quiz)).

## Marking on the server

Everything above marks in the learner's browser. The right answers are in the file the learner downloads, and a score is only ever what their browser says.

For marks that have to be trustworthy, tick **Mark answers on the server** in the Marking part of the Question section. Both the share link and the **Link for StudyDesk** then serve the project without its answers (press **Update to the latest version** in [Share link](export#share-link) after you change it). The **Link for StudyDesk** is the one that can check an answer.

How it works:

- The page that is served has the right answers taken out: which options are right, accepted answers and their patterns and tolerances, the feedback, the hints, and the right order of an ordering question. Anyone who looks at the page's code finds none of it.
- **Check answer** sends the learner's answer to the server, which marks it with the same marking the player uses, and sends back right or wrong, the score and the feedback to show. The tries, hints and score are kept by the server, so a learner who reloads or starts again does not get a fresh set of tries.
- The server records the result itself. The mark that counts for each question is how it finished the first time (unless the set has **Retakes**, see [Tries and retakes](question-kit#tries-and-retakes)). **Try again** after that is practice and does not change the recorded mark.
- The project's score is the total of those marks out of the questions' total points. It counts as complete when every server-marked question has finished, and it passes at the pass mark set in the Results settings.
- A **Report result** node, or anything else the browser sends as a result, is ignored for a project with server-marked questions: the server's own record is the only one. Questions that are not set to be marked on the server still do their normal marking in the page, but they add nothing to that record.
- Checks and hints are limited to 30 a minute for each learner, so an answer can't be found by guessing over and over. A learner who goes over is asked to wait.
- A learner who came in from an LMS over LTI 1.3 has their score sent to the LMS gradebook by the server when the whole set is finished, and again if their kept score changes. See [Grading in the LMS](question-kit#grading-in-the-lms).

What it does not do:

- The answers are only taken out of the two links. **Preview**, an exported HTML file or package, and anyone who opens your project in the editor still have the answers, and mark in the page as usual.
- Learners need the **Link for StudyDesk** (and to be signed in to StudyDesk) to have an answer checked. On the plain share link with no session, the question says it can only be checked from StudyDesk.
- **Matching**, **Categorise** and questions taken from a **data bank** can't be marked on the server: which term belongs where is part of how the layers are set up, and a bank is data the learner downloads. They stay marked in the page, and the Question section says so. A fill the blanks question answered by dragging words can be marked on the server (it is sent the words in the slots).
- Unlimited tries can still be used to find an answer slowly. Set **Tries** to limit them.
- A script or a custom node that holds an answer of its own is not touched.
- Staff who open the project in the editor, or Remix it from the Link for StudyDesk, see the full project with its answers.

## Spelling tests

A spelling test plays a word and the learner types it. You build one from **Fill in the blank** questions, one for each word and one to a page, the way the **Spelling test** starter does. The word is marked on the server and exists only in the audio, so it is not in the page for anyone to read.

### Setting up a word

For each word:

1. Tick **Mark answers on the server** and **Spelling: letters must match exactly** on its blank.
2. List every accepted spelling, one per line (\`judgement\` and \`judgment\`).
3. Give the word its audio (see [Voice for the word](question-kit#voice-for-the-word)). A **Play sound** node on a button plays it. Write nothing of the word anywhere else (not in a layer name, a label or the prompt).

Tick **Also accept American spellings** to accept the American form of each spelling as well. The editor shows the forms it adds, so nothing is accepted that you can't see. It knows the common differences (colour/color, organise/organize, centre/center, travelled/traveled, paediatric/pediatric and a few dozen words that are spelled differently). It leaves a word alone when it is not sure, so add anything else as its own line.

### What counts as right

Every letter, in order. Case is ignored unless **Match case** is on, and spaces round the word are ignored. A curly apostrophe typed on a phone counts as a plain one, but a missing apostrophe or hyphen is wrong, and accents have to be there (cafe is not café). Numbers are not compared as numbers.

The box has the browser's own spellcheck, autocorrect and automatic capitals switched off (**No browser help** in the input's settings), so it neither underlines nor fixes the word.

### Voice for the word

With **Spelling: letters must match exactly** ticked, the question has a **Voice for the word** section. **Word audio** says where the sound comes from: **Made with a voice** or **My own audio**. Switching between the two never deletes either file. Both stay in Assets, and each question remembers which one is in use.

**Play** (under **Word audio**, for either kind of audio) plays the sound the word's **Play sound** node plays now, so you can check it without leaving the Inspector or opening Preview.

- It reads **Stop** while it plays. It stops by itself at the end, when you move to another word or page, and when a new audio is made, chosen or recorded.
- Only one sound plays at a time.
- It is switched off, with the reason in its tooltip, until the word has audio.
- It plays in the editor only. Nothing changes in the learner's page.

If the page has more than one **Play sound** node, **Put the audio in** asks which one the word's button runs.

#### Made with a voice

Press **Make the audio with a voice**. The server turns the first accepted spelling into speech and saves it as an ordinary sound in the project's Assets, picked in that word's **Play sound** node. A page with no Play sound node gets a **Play the word** button with one. The speech is made while you are editing, so the learner's page only ever has the sound.

- **Make the audio for all words** does every word with the same voice and speed. Each word keeps its own **Say it like** and **Sentence**, and words set to My own audio are skipped.
- **Voice** and **Speed**: eight British voices (there is no Australian voice yet). A little under normal speed, the default, is clear for a spelling test.
- **Preview** plays the made voice without saving anything, so you can hear a word before it goes in.
- **Say it like**: when the voice says a word wrongly, or does not know it, type the word as it sounds in ordinary English words (\`cull er\` for colour). It is only used to make the audio and is never in the page. A word the voice does not know says so, and nothing is made until you give it a **Say it like**.
- **Sentence** is said after the word, as a teacher would (\`The colour of the sky is blue.\`). **Say the word again at the end** gives word, sentence, word. Both are only in the audio.

Make a word again after you change it (the button then reads **Make the audio again**) and the new audio replaces the old. Play every word before you share: a voice can say an unusual word wrongly, and **Say it like** fixes that.

The first time anyone uses it, the server has to download the voice once (about 130 MB), and the section offers **Set up the voice**. If the server has no speech engine it says so. You can still record the words yourself, or upload the files and pick them in the **Play sound** node.

#### My own audio

**My own audio** hides the voice controls and shows a sound picker. Choose a sound already in Assets, **+ Add a new sound…** to upload one, or **Record it now** to use your microphone. Say the word clearly and do not name the file after it. The editor warns when the file's name contains the word, because Preview and exported files keep file names (the share link renames them).

To record a word:

1. Press **Record it now**, say the word, then press **Stop recording**. The take is only held in the editor. It is not uploaded and it is not in the project yet.
2. Press **Listen** to hear it.
3. Press **Use this recording** to keep it. It is added to Assets and becomes the word's audio, as one undo step. Or press **Discard**: nothing is saved and there is nothing to undo.

**Record again** throws the take away and starts over. Moving to another word or page, or switching to **Made with a voice**, discards a take you have not used (a take of a couple of seconds or more is mentioned in a message). Closing the editor with one asks first.

Whatever you use goes in the same **Play sound** node the made voice uses, so the page's buttons and graph do not change. Marking on the server, and keeping the word off the learner's page, work as before, because your audio is still the only place the word is.

Recordings are made in the browser (webm, ogg or m4a depending on the browser). Use an uploaded mp3 or wav if you need a particular format.

### Practice mode

Tick **Practice mode** and the learner's own device reads the word aloud instead. The **Play sound** node becomes a **Read aloud** node holding the word.

The device voice has to be given the word, so **the word is in the page, where anyone can read it in their browser's developer tools**. Use it for practice, never a graded test. The question is then marked in the page and sends no grade, **Mark answers on the server** is turned off, and the share link does not hide the word.

The voice is whatever the learner's device has, and with none for the language nothing is said. Turning practice mode off puts the audio back but does not turn server marking back on: do that yourself.

### Spell checkers and writing tools

With **Spelling: letters must match exactly** ticked, the question also has a **Spell checkers and writing tools** section. It keeps spell check, Grammarly and similar tools from helping with the word. It switches off what the page can, and looks for what it can't.

**What the page switches off.** Ticking **Switch off browser spell check and writing helpers in the box** makes the answer box ask for no spellcheck, autocorrect, automatic capitals or autofill, and asks the writing tools that honour an opt-out (Grammarly and LanguageTool) to stay out. With **Block paste and drop into the box** ticked, the answer has to be typed.

**What it looks for.** The page watches for what writing tools put into it (Grammarly, LanguageTool, Microsoft Editor, ProWritingAid, QuillBot and Ginger) and for an answer that changes without anyone typing. **When a writing tool is found** chooses what happens:

- **Block until it is turned off** puts up a panel that says what was found and how to turn that tool off for this site. Nothing behind it can be reached.
- **Warn only** shows the same panel as a notice the learner can dismiss.
- **Off** looks for nothing (the other ticks still apply).

With Block, the page checks again by itself and the panel goes as soon as nothing is found. **Check again** does it on the spot. If the answer changed by itself, the learner presses a button and the answer goes back to what they typed.

New spelling questions start on **Block until it is turned off** with paste refused. Existing ones are left as they were until you change them.

**What is kept.** Whatever was found is kept with the learner's result. **Results** shows the tools found and how often the panel came up, and the results spreadsheet has a **writing tools found** column. That works on the Link for StudyDesk, where there is a learner to keep it for.

The settings, the watching and the panel are part of the player, so they work the same on the share link, in the StudyDesk embed and inside an exported single file. An exported file has no learner record to keep what was found in, so there the panel is all there is. In **Preview** the panel has a **Skip (Preview only)** button so you are not locked out of your own test.

#### Exemption code for assistive technology

Screen readers, magnifiers, switch devices and other assistive technology put nothing in the page and are never looked for. If a tool a learner relies on does look like a writing tool, set an **Exemption code**.

1. Type a code of at least 4 characters in **Exemption code** (it shows when the setting above is Block or Warn only) and press **Set code**.
2. Give the code to that learner only. The page holds only a scrambled form of it, and it is not shown again here.
3. The learner types it in the panel and is let through for the rest of their visit. Their result says an exemption was used.

**Remove code** takes it away. The panel also tells learners to ask their teacher about an exemption.

#### What the guard cannot do

Be plain with yourself about this, and with learners if you like.

- The keyboard on a phone or tablet, and a computer's own autocorrect and text suggestions, are outside the page. The page can't see them or turn them off. On an iPhone or iPad the autocorrect setting is only a hint the keyboard may ignore.
- A second device, a desktop program, or a tool that puts nothing in the page can't be seen at all.
- The list of tools is what each is known (or, for Microsoft Editor, ProWritingAid, QuillBot and Ginger, generally believed) to put in a page. A tool that changes its markers slips through until the player's list is updated, which is why the page also watches for an answer changing without typing.
- A writing helper only shows it is on in the page if it is allowed to run on this site. A learner can turn one on after the panel has gone.

So treat it as a strong nudge and a record, not a lock. It works best alongside what the test already does: the word is marked on the server and only in the audio.

### Keeping the word out of the page

The page learners get has no accepted spellings in it, because the question is marked on the server. The word is in the audio, so the audio is the only place it is.

In a project with spelling questions, **Update to the latest version** on the share link also renames every audio asset to a plain name (\`colour.mp3\` becomes \`audio-1.mp3\`) and cuts the title and comment tags out of mp3 and wav files. Other kinds of audio keep their tags, and the share says so, so use mp3 or wav. Audio the voice makes is a plain wav with no tags.

Speech made on the learner's own device (the browser reading text aloud) is not an option for a graded test. It would need the word as text in the page, which is why **Practice mode** is only for practice. Make the words with the **Voice for the word** section, or record them and upload the files.

This does not protect against a learner who writes down what they hear (that is the test), who runs the audio through speech recognition, or who has your project open in the editor. **Preview** and any file you export still carry the answers.

### Submit, Try again and Hint

On a spelling card, **Play the word** leads the button row and **Submit answer** sits at the far right (see [The button row on a question card](question-kit#the-button-row-on-a-question-card)). The starter's answer button says **Submit answer**, since the word is marked once and the mark is final. A Play the word button that the **Voice for the word** section adds to a page goes in the same place.

**Play the word** switches itself off (reading "Playing...") while the word is going, so a second press can't play it over the first. It switches back on when the word ends, is stopped or cannot be loaded.

**Try again** and **Hint** are off to begin with. Each is one project variable you change once for every word, in the Variables tab. The starter's initial value is what the learner opens with, and a word page you copy keeps all of it.

- \`allowTryAgain\`: a learner who got a word wrong may clear the box and have another go, for practice. The first mark still stands.
- \`offerHint\`: a small **Hint** pill at the top right of the card, opposite the prompt, shows the hint typed for the word in **Hints** in the Question section. The hint stays on the server with the answers, and it never holds the word.

### Tries and retakes

**Tries** is how many goes at one word (1 for a test). **Retakes**, in the Marking part and set the same on every word, lets the learner go through the whole test again. A round is every word finished once, and the server keeps each round.

- **Retakes** has three choices: **Off (first go counts, then practice)**, **A set number of retakes** (with **Retakes allowed**) and **Unlimited retakes**.
- **Score kept** says which round counts: the **Best round** or the **Latest round**.
- A **Reset question** node with **Retake** on (the starter's **Retake** button) starts the next round for every word at once. It works only when the round is finished and a retake is left, so opening a page again never uses one up.
- Until the last retake the right spelling is not shown after a wrong word, so a learner can't read the answers off one round to use in the next.

The question's \`round\`, \`retakesLeft\`, \`kept\` and \`keptMax\` variables say where the learner is and what is on record, for a results page to show.

### Grading in the LMS

Add the project to a course with the LMS's **Select content** picker (or an external tool link). When the LMS has a grade for that link, the server sends the score to it. It sends the kept score with the test's total points once every word is finished in a round, and again only when the kept score changes.

It needs the LMS to be registered for LTI 1.3 with grade passback allowed, and the link has to be set up for grades in the course. A learner signed in another way gets everything but the grade. If the LMS refuses a score, the server tries again a moment later and with the learner's next click, and the record shows what was sent.

## Accessible by default

Questions work with a keyboard and a screen reader without extra setup. These need the Accessibility preference on, which is the default.

- The prompt is a heading. The options are a radio group (or checkboxes) with their text as the name, and *Right*, *Wrong* or *This was the right answer* as the description once they are marked.
- Every part is reachable with Tab and operated with Enter and Space.
- **Check answer**, **Hint** and the ordering moves announce through the live region (see [Accessibility](accessibility)): the feedback, the hint, "Evaporation, position 2 of 4".
- Right and wrong are shown with words (✓ Right, ✗ Wrong) as well as colour.
- A matching question's terms are named buttons that screen readers announce as draggable. They are picked up and dropped with the keyboard, and the learner is told where they landed.
- A hotspot's areas are focusable radio buttons (checkboxes when several are right) named after the area, so the picture can be answered without a mouse. Give every area a name, and the picture an accessible description.

## Copies, deleting and changing type

- **Duplicate** a question and the copy shares the original's variables, so the Question section warns and offers **Make this one independent**, which gives the copy its own variables and nodes.
- Changing **Type** rebuilds the answer area (a different set of layers) and keeps the prompt, buttons and feedback as you styled them. Settings that make no sense for the new type are left alone.
- Delete a button you don't want (say Hint): its wiring goes the next time settings change, and nothing else is affected. The Hint button hides itself when the question has no hints.

## Reference

A question keeps its settings on its frame, and each part layer is marked as part of the question, so the settings can find it again after it is renamed or moved. Both are in the exported file. The player uses the settings and ignores the markers. The nodes are **Check answer**, **Reset question**, **Show hint**, **Choose option** and **Move item** in the [node reference](interaction-nodes).
`,
  },
  {
    id: 'command-palette',
    title: 'The command palette',
    group: 'Getting started',
    summary: 'Ctrl+K: type what you want to do, and do it, without hunting through menus.',
    keywords: 'command palette ctrl k quick actions search commands shortcuts add layer go to page toggle grid snapping panels workspaces export share describe it sentence words plain behaviour',
    body: `Press <kbd>Ctrl</kbd>+<kbd>K</kbd> (<kbd>Cmd</kbd>+<kbd>K</kbd> on a Mac) anywhere in the editor. Type a few words for what you want to do, such as "add a button", "go to page 3", "grid", "share" or "fade in", use <kbd>↑</kbd> <kbd>↓</kbd> to choose and press <kbd>Enter</kbd>. <kbd>Esc</kbd> closes it. Before you type anything it shows the commands you used lately.

![The command palette searching for timeline: the New timeline and Open Timeline commands, then matching help pages.](help/command-palette.png)

Each row shows its **shortcut** if it has one (your own keys, if you changed them), or the kind of command it is. A command that cannot run at the moment (nothing selected, nothing to undo) is greyed and says why. A switch shows **On** or **Off**, and running it flips it. Press <kbd>F1</kbd> inside it to search the help instead. Matching help pages are listed under the commands, labelled **Help**, and <kbd>Enter</kbd> on one opens it.

## What it can do
- **Add**: a rectangle, ellipse, text, frame, button, input field, link, chart and the other layers, in the middle of the open page; **Add a page**; **Add question** (and [paste questions](paste-questions)).
- **Pages**: **Go to page: <name>** for every page, make this the start page, duplicate it, tidy the pages, add Back and Next buttons to every page.
- **Layers**: **Select layer: <name>** for the layers on the open page.
- **Selection**: duplicate, delete, group, ungroup, the four ordering commands, hide or show, lock, select all.
- **Animate**: **Fade in**, **Slide in**, **Pop**, **Pulse**, **Shake**, **Fade out** on the selected layers (see [Animation presets](animation-presets)). They use the **When** and **Delay** chosen in the Animate section.
- **Behaviours**: **When clicked: Go to the next page**, **Show a layer**, **Play a sound** and the other [behaviours](interactions) for the selected layer: it opens the behaviour dialog on that one.
- **Describe it**: type a sentence, such as **when clicked show the hint** or **add 1 to score**, and the first row opens the behaviour dialog already filled in with what it understood, for you to check and **Add**. See [Describe it in words](interactions#describe-it-in-words).
- **View**: zoom, grid, rulers, notes, bones, snapping and each snap target, page arrows.
- **Tools**: pick any tool, with its key.
- **Panels** and **Workspaces**: open any panel (Timeline, Interactions, Accessibility, Usage...) or switch to any workspace, built in or saved.
- **Project**: Preview, Share, invite people, share for review, save as a template, revision history, Preferences, **Keyboard shortcuts**, Save now, undo and redo, and every export.

It only does what the menus and buttons already do, with the same results and the same undo. Every command in it can be given a key of your own: see [Keyboard shortcuts](shortcuts#every-panel-tool-and-action-can-have-a-key).

## When Ctrl+K does something else
While you are **typing in a text layer** <kbd>Ctrl</kbd>+<kbd>K</kbd> adds a link, as in any editor. On the projects page, where there is no palette, it searches the help. While Preview is open it searches the help in a new window.`,
  },
  {
    id: 'before-you-share',
    title: 'Before you share',
    group: 'Import and export',
    summary: 'One list of what is most likely wrong, shown when you press Share or Export, with a way to go and look at each and to fix some.',
    keywords: 'before share check publish export dead button does nothing unreachable page template sample text placeholder alt text description contrast broken link unused file size heavy checklist this is fine share anyway',
    body: `**Before you share** is a short list of what is most likely to be wrong with your project, so you can fix it before learners see it. It never stops you sharing.

It opens by itself when you press **Share → Share…**, or **Export → Single HTML file** or **Project package**, and there is something to look at. The heading counts the problems, for example **3 things to look at**. If there is nothing, you go straight through. The Share dialog also carries a line at the top saying the same (**Show me** opens the list). For the Share dialog itself, see [Sharing](export#share-link).

![The Before you share list: a button that does nothing, template items still to do, sample words, a picture with no description.](help/before-you-share.png)

## What it looks for
- **Buttons that do nothing when clicked.** A button layer with no click, press or hover on it (or on what holds it), that is not switched off. **Choose what it does** opens the [behaviour chooser](interactions#behaviours-when-this-is-clicked) on it.
- **Pages nothing leads to.** Pages no button or link can reach from the start page, following **Go to a page** (and Next and Previous). It stays quiet if a graph picks pages by expression, since that could lead anywhere, and pages another page draws as an [instance](instances) or as a master do not count.
- **Things from the template still to do.** The [checklist](templates#use-a-template): items not ticked, ticked but the layer is still the template's, or pointing at a layer that is gone. **Open the checklist** opens it.
- **Sample words.** Text, button and link words that still say "Text" or "Button", "Lorem ipsum", "Your title here", "Replace this", "[Your name]", "TBC" and the like. **Go there** puts the cursor in the text.
- **Pictures and videos with no description.** Type the description in the list and press **Add it**. See [Accessibility checker](accessibility-checker).
- **Text that is hard to read.** The checker's colour contrast problems. **Fix them for me** applies the safe fixes in one step (undo with <kbd>Ctrl</kbd>+<kbd>Z</kbd>). When only some can be fixed safely it reads **Fix 2 of them for me**.
- **Links and references that lead nowhere.** A link layer with no address, or things the [Usage](usage) panel finds pointing at something that is gone.
- **Files that add up to a lot**, over 25 MB, with the biggest named, and **files nothing uses**. **Remove the files nothing uses…** asks first, like the Usage panel. See [Download size](download-size).

Layers that are locked (the brand's logo and footer) are left out: they are not yours to change.

## Going there, fixing, and "This is fine"
Each kind of problem is one line, saying how many there are. Click it (or press <kbd>Enter</kbd> on it) to open it and see each one, why it matters and the fixes; click again to close it. When there is only one kind it starts open.

**Go there** closes the list, takes you to the page, selects the layer and (for words) lets you type. Press Share again when you are ready.

Each row has **This is fine** for the ones that are meant to be like that (a decorative button, a picture that is only decoration). It leaves that one off the list from then on. The mark is kept in this browser for the project, like the accessibility checker's **reviewed** marks (a picture's mark is the same one the checker uses). **Forget what I marked as fine** at the bottom puts them all back.

**Share anyway** (or **Export anyway**) carries on regardless: the list only ever advises.

The same checks are available piece by piece: the [Accessibility](accessibility-checker) and [Usage](usage) tabs, the template checklist's review, and the [Download size](download-size) readout.`,
  },
  {
    id: 'paste-questions',
    title: 'Paste questions from Word or Excel',
    group: 'Interactivity',
    summary: 'Paste a list or table of questions from Word or a spreadsheet, or open a filled in template, see a preview, and add them as kit questions.',
    keywords: 'paste questions import word docx excel xlsx spreadsheet csv table template list quiz bank bulk multiple choice true false blank matching',
    body: `If your questions are already in Word or a spreadsheet, you do not have to retype them. Paste them in, check what the editor understood, and add them as [questions](question-kit).

1. Open the **Add question** menu and choose **Paste questions from Word or Excel**.
2. Paste the questions into the box, or press **Open a file…** to read a filled in template.
3. Check the preview. It shows the questions it understood, the lines it did not (**Not understood**) and anything it changed on the way in.
4. Press **Add questions** (the button counts them, for example **Add 3 questions**). Nothing is added until you do.

Each question gets a page of its own and is an ordinary [question](question-kit) from then on. You can also press <kbd>Ctrl</kbd>+<kbd>K</kbd> and type "paste questions" to open it from the [command palette](command-palette).

![The Paste questions dialog: lines pasted on the left, what it understood and what it did not on the right.](help/paste-questions.png)

## Templates to fill in
Each template has a worked example of every kind of question it reads: multiple choice, multiple answer, true/false, fill in the blank and matching.

- [Word template (.docx)](templates/question-template.docx): a block of lines for each question.
- [Excel template (.xlsx)](templates/question-template.xlsx): a row for each question, with a second sheet of instructions.
- [CSV template (.csv)](templates/question-template.csv): the same rows, as a plain file for any spreadsheet.

Delete the examples (or write under them) and fill in your own. Then copy what you wrote and paste it in, or open the saved file.

Headings and grey notes in the Word file are ignored, so it does not matter if you leave the examples in. Only the first sheet of the Excel file is read.

## As lines (Word, email, a text file)
One question in each block, with a blank line between questions. The first line is the question (a number in front of it, like \`1.\` or \`Q1:\`, is dropped) and every line after it is a choice:

\`\`\`
Type: Multiple choice
1. Which planet is closest to the Sun?
a) Venus
b) Mercury *
c) Earth
Feedback: Mercury orbits closest.
\`\`\`

- **Right choice**: put a \`*\` after it (or before it), or a tick, \`(correct)\`, \`[x]\`. Or give an **Answer** line with its letter, number or text: \`Answer: B\`. For more than one: \`Answer: A, C\`, or mark each.
- **Letters and bullets** (\`a)\`, \`A.\`, \`1)\`, \`-\`) in front of a choice are optional, and a plain list pasted from Word works.
- **True/False**: the question, then \`Answer: True\` or \`Answer: False\`. Choices called True and False with one marked work too.
- **Fill in the blank**: the question, then \`Answer: H2O | h2o\`, every accepted answer split by \`|\`.
- **Matching**: a pair on each line, written \`France = Paris\` (or \`->\`), two to 8 pairs.
- **Type** is optional: Multiple choice, Multiple answer, True/False, Fill in the blank or Matching. Without it the kind is worked out (a question with two or more right choices becomes Multiple answer). **Title** names the page. **Feedback** is shown once the question is finished.

## As a table (Excel, Word table, CSV)
Copy the cells (with the headings) and paste. The headings are matched by their words, in any order: **Type**, **Question**, **Option 1**, **Option 2** and so on (as many as you like), **Correct** and **Feedback**.

- **Correct** takes the letter or number of the right choice (\`B\` or \`2\`), several as \`A, C\`, or \`True\`/\`False\`. You can also mark the right option with a \`*\` instead.
- For fill in the blank the option cells are the accepted answers.
- For matching each option cell is a pair, \`term = match\`.
- With no heading row, the first cell of a line is the question and the others are choices.

## What it will not read
Ordering, categorise and hotspot questions are not pasted (add them from the Add question menu), and nor are pictures, part marks or feedback on individual choices. Every line it cannot use is listed in the preview with its line (or row) number and why, so you can fix it in the box and see it change. At most 100 questions are added at once.`,
  },
  {
    id: 'variables',
    title: 'Variables',
    group: 'Interactivity',
    summary: 'Named values (number, text, true/false, colour, choice) shared by the whole project.',
    keywords: 'label friendly name quiz score spaces capitals identifier name in formulas variable state value number string boolean color enum choice options input rename',
    body: `A variable is a named value the activity remembers while it runs: a score, a name, whether a panel is open. Use variables when something on one page has to change something else, on the same page or another. They belong to the project, so every page sees the same values.

Add them in the **Variables** tab. Each has a name, a type and a starting value.

## Renaming a variable
Type a new name in its name box. Everything that reads it follows: bindings, \`{templates}\` in text and labels, expressions in the Interactions graph, other variables' formulas, repeaters, charts and instance inputs. A name after a dot (\`item.score\`) or inside quotes in an expression is left alone, because it isn't this variable. The editor says how many places changed, and **Undo** puts it all back in one step.

You're asked first in two cases:
- **Scripts or code snippets mention it.** They're listed with the lines that would change. Choose **Rename, scripts too**, or **Rename, leave scripts** when a script uses the same word for something of its own.
- **It keeps learners' values** (Remember progress or Save as user data) **and it's used somewhere.** Saved values are kept under the name, so the variable remembers its old names, and the player reads a learner's saved value from the old name when it finds nothing under the new one. Nobody loses their progress.

A name that another variable or a data source already has is refused. A question's own variables (\`q1_score\` and so on) are renamed with the question's **Name prefix**, not one by one.

| Type | Holds |
|---|---|
| Number | \`0\`, \`3.5\` |
| Text | \`"Hello"\` |
| True/false | \`true\` or \`false\` |
| Colour | \`#ffb448\` |
| Choice | One of a list of options you define, like \`easy\`, \`medium\`, \`hard\` |
| List | Items, usually a row of fields each: a table with a column for \`name\`, a row for Ann and a row for Bo |

Choice variables show as a dropdown wherever you set them, so you can't type a value that isn't on the list. In expressions, \`enums.difficulty\` is the list of that choice's options, so \`enums.difficulty.indexOf(difficulty)\` is its position. A solo group's **active child** can be bound straight to a choice whose options are the children's names.

## Lists
A list variable holds the items a [repeater](repeaters) draws. Pick it in the repeater's **Repeat for each**, and \`item\` and \`index\` are the current one.

The starting items are a **table** in the Variables tab: a row for each item and a column for each thing it holds (\`name\`, \`price\`). Type in a cell to change it, and use the **Row** and **Column** buttons above the table to add, copy, delete and move them. A cell can hold text, a number, yes or no, or nothing (the **Cell** choice above the table says which). A plain list of words or numbers is a table with one column, \`value\`. Give that column another name, or add a column, and the items become records with fields. Press **JSON text** over the table to see and type the same list as JSON, for example \`[{"name": "Ann"}, {"name": "Bo"}]\`, and **Table** to come back. A list with lists or groups inside its items has no table, only the text. Text that is not a JSON array makes an empty list.

![The Variables tab with a List variable called pairs shown as a table: a Table and JSON text switch, Row and Column buttons, a Cell holds choice, and six rows of two columns, a and b, Cat and Kitten down to Duck and Duckling.](help/variables-list-table.png)

A repeater with a **Selection** writes the copies people pick into a variable: a *Number* for one pick (the place of the copy, from 0, or -1 for none) or a *List* for several (the places picked). Read it like any other variable (see [Repeated lists](repeaters#selection)).

Change the list while it runs with **Change a value or counter**. Its **Do** box has these list choices:
- *Add to the end of the list* adds an item (\`{name: "Cy"}\`).
- *Remove from the list (by position)* takes out the item at a position (0 is the first).
- *Empty (list, number or text)* clears it, and *Set to* replaces it.
- *Add to the list, or take out if it is there* works as a tick-list: it adds the value, or removes it when it is already in.
- *Remove from the list (by value)* takes out every item equal to the value. Objects are compared by what they hold.
- *Change one list item* changes the item at a position you give. Left empty, the position is \`event.index\`, the item the event came from. An optional **Field** changes only that field of an object item. The new value can read \`item\` (what is there now) and \`index\`, for example \`item.count + 1\`. A position that is not in the list changes nothing.
- *Change list items where a field is a value* changes every item that matches, in one step. Type the field to look at (**Items where this field**, like \`state\`) and the value it has to be (**Is**, like \`"up"\`), then the **Field** to change and its new **Value**. A memory game turns every face-up card to matched with *Items where this field* \`state\`, *Is* \`"up"\`, *Field* \`state\`, *Value* \`"matched"\`. Leave both *where* boxes empty to change every item.

In scripts use \`ix.toggleItem('picked', 'b')\`, \`ix.removeValue('picked', 'b')\` and \`ix.setItem('cards', 2, 'down', 'state')\`, or assign a new array: \`ix.vars.people = [...ix.vars.people, {name: 'Cy'}]\`.

## Next and previous in a range
For a slideshow, a carousel or a set of tabs, **Change a value or counter** has two more **Do** choices: *Go to the next number in a range* and *Go to the previous number in a range*. **First number** and **Last number** say where the range is (1 and \`slides.length\` for a list of slides counted from 1; 0 and \`slides.length - 1\` counted from 0), and **At the ends** says whether going past the last one *goes round to the other end* or *stops there*. It replaces a formula like \`slide >= slides.length ? 1 : slide + 1\` that you would otherwise type twice. **+ When clicked…** has it as **Go to the next item…** and **Go to the previous item…**. With **Last number** empty there is no top end: next just counts up.

## Easing a number to a new value
**Change a value or counter** can make a number run up (or down) to its new value instead of jumping. Use it for a score that counts up, or a bar that fills. It has two settings when **Do** is *Set to* or *Add to it* on a number:

- **Over (ms)** is how long the change takes. 0 jumps, as always. 400 runs the number to its new value in 0.4 seconds, and anything reading it moves with it: a bar, a text, a [blend](blends).
- **Easing** is how the number speeds up and slows down on the way (see [Easing](easing)).

**Continue** says whether the next node runs straight away, part-way, or once the number has arrived. A newer change to the same variable takes over from wherever it has got to, and so does any other write to it. With reduced motion it sets at once.

## Worked out from a formula
Instead of typing a starting value, you can give a variable a **formula**: an [expression](expressions) over the variables above it in the list. Choose **Worked out** next to the type, and a box for the formula appears under the value.

The player works the formula out each time the project starts (and after **Start over**). The canvas preview works it out too, so what you see while editing follows the variables it depends on. The typed value is only what it falls back to if the formula fails.

Once it plays it is an ordinary variable, so **Change a value or counter** can change it. Tick **Keep up to date** (see *Live variables* below) and it is read only instead, and is worked out again whenever what it reads changes.

The branded Crossword and Word search starters use this: you edit a plain list of words (and clues) and the grid is laid out from it, with \`crossword(words, 10)\` and \`wordSearch(words, 12)\`. Clear the formula to type or lay the value out yourself.

## Live variables
Tick **Keep up to date** under a variable's formula and it becomes *live*. The formula is worked out again whenever a variable it reads changes, not only at the start. (A formula that reads layers, data or the microphone is worked out again whenever something moves.)

Use one for anything you would otherwise paste the same long expression for in several places. Layers then just show \`{wordsLeft}\`. Examples:
- a word count: \`wordCount(essay)\`;
- whether the score passes: \`score / total >= 0.5\`;
- a band: \`band(score / total, [0.75, 0.5], ["Great", "Good", "Keep going"])\`;
- a list filtered by another variable.

Press **Pick a calculation** under the formula box to build a sum, a percentage, a count or a total from pickers (see [Expressions](expressions#calculations-without-typing)).

\`wordCount\`, \`band\`, \`clock\`, \`shuffle\`, \`randInt\`, \`includesAll\`, \`includesAny\`, \`count\`, \`where\`, \`positions\`, \`sum\` and \`pluck\` are formula helpers made for this: see [Expressions](expressions#helpers). To show seconds as \`1:35\`, use \`clock(seconds)\` in a formula, or the **Seconds to m:ss** [converter](bindings#converters) on a binding.

- A live variable is **read only**. *Change a value or counter*, scripts, inputs and the page cannot change it (they are told so in the console), and the Usage tab lists a *Change a value or counter* or *Put values back to the start* node that names one under **Broken**. Untick it to set it by hand again.
- Live variables can read each other, in any order in the list. If they read each other in a circle (or one reads itself) they stay at their starting value and the Variables tab and **Usage** say so.
- **When a value changes** fires when a live variable's value changes, like any other, and a script's \`ix.get\` always sees the current value.
- The typed value is what it falls back to when the formula fails (data not loaded yet, say). The canvas preview shows live variables worked out too.

## Save as user data
Tick **Save as user data** on a variable (under **Options**) and the player looks after the rest. Its saved value is put back **before the project starts**, so the first thing a returning learner sees is their own work.

It is saved a moment after it changes (a burst of typing is one save), and straight away when the learner moves to another page or leaves. It goes to the same place as the *Save progress* and *Load saved progress* nodes (see [Results and resume](results)), so you no longer need a *Save progress* node before every Next and Back.

In expressions, \`userData.loaded\` is true once the saved values have been looked for (for a "Welcome back" panel that should not flash on a first visit), and \`userData.restored\` is how many variables came back. \`userData.failed\` is true when they couldn't be loaded on this visit (the server was down, say): the project starts from its starting values, and **nothing is saved over the learner's saved work** until they come back, so you can show a "Your saved work couldn't be loaded, try again soon" message. A live variable cannot be saved. Embedded pages (instances) keep nothing: tick it in the main project.

## Putting variables back
**Change a value or counter** with **Do** set to *Back to its starting value* puts one variable back. The **Put values back to the start** node puts several back in one go (tick them in the node's list, or **All**).

A starting value is the one for this course if there is one, else the typed value, else the formula worked out again (so a formula that shuffles gives a fresh order). Live variables are left alone. This is lighter than **Start over**, which also leaves the page. In scripts: \`ix.reset('score', 'answers')\`.

## Undo and redo
Somebody arranging tiles, a board or a mind map wants to take a step back. Tick **Keeps history** (under **Options**) on the variables that hold their work, and the **Undo** and **Redo** nodes step all of those back and forward together. Put them on two buttons.

- Changes close together (within a quarter of a second, like a drag or one click that sets three things) are one step. Undo goes back up to 100 steps.
- \`canUndo\` and \`canRedo\` in a formula say whether there's anything to undo or redo, so a button's **Disabled** can be \`!canUndo\`.
- A new change after an Undo clears what could be redone, as in any app. **Start over** clears the history.
- Only the ticked variables move. A score or a page number without the tick stays where it is.

## Different values for different courses
One project can start with different values in different courses (a due date, a unit name, a week count). In the **Data** tab, pick **context** and add a row under **Per-course values**: a course label such as \`MAT1000_*\`, and the variables it changes. See [Course and learner context](course-context).

## Using variables
- In text: \`Score: {score}\`.
- In [bindings](bindings): drive any property from a variable.
- In interactions: **Change a value or counter** (set, add, toggle, list changes, reset), **Put values back to the start**, **When a value changes**.
- On inputs: bind a text field, checkbox or slider's **Value** to a variable, usually **⇄ Both** (see [Bindings](bindings)).
- In scripts: \`ix.vars.score += 1\`.
- From the host page: \`player.setVariable('score', 10)\`.

## Adding a variable
Press **+ Add variable** and pick what it is for: a **Counter** (a number that goes up and down), a **Switch (on or off)**, **Text**, a **Score** (a running total, remembered between visits), a **List**, a **Choice** or a **Colour**. Each one is an ordinary variable of that type with a name you can change, so the table still shows the type and starting value. See [Tutorial 3](tutorial-state-machine) for a worked example.

## Naming a variable
Type the name in your own words, spaces and capitals included: **Quiz score**. Formulas need a short name with letters, digits and \`_\` only, so the editor offers one made from your words, \`quizScore\`, in a small **Name in formulas** box under the field. Leave it, or change it. Your words are kept as the variable's **label**.

![A Variables tab row named Quiz score, with a small Name in formulas box under it holding quizScore, and its Options open below the value.](help/variables-labelled.png)

Everywhere you pick a variable (the Variables tab, the pickers in the graph and the bindings, the sentences that say what an interaction does, **Insert value**, the live list in Preview) you see your words, with the formula name small beside them. Formulas, \`{braces}\` in text and scripts always use the formula name: \`Score: {quizScore}\`.

A name that is already plain, like \`score\` or \`high_score\`, is used as typed and has no separate label. Change the words later and the formula name stays, so nothing that uses it breaks; change the **Name in formulas** and the project follows everywhere it is used, as renaming always did.

The name is saved when you leave the field. If there is nothing to build a name from (only symbols, say) or the **Name in formulas** is not valid, the field stays as a draft with a message and the project keeps the last good name until you fix it.

Next to the type, **Starts as a value** is the number, text or switch the project starts with. **Worked out** is for a variable that is calculated, such as a crossword grid: it shows a box for the formula (for example \`crossword(words, 10)\`), and the value stays as what it falls back to if the formula fails. **Keep up to date** (for a formula) works it out again whenever something it reads changes.

## Show a variable on the page
The text-icon handle beside a variable's name puts it on the page: drag it onto a text layer to add it to that text, or onto an empty part of a page to make a text that shows it. Press the handle instead of dragging to add it to the selected text layer. See [Live values in text](text#drag-a-value-onto-the-page).

## Options on a variable
**Options** is folded away until something in it is on. It holds three switches, each with a sentence saying what it does:
- **Remember** keeps the value between visits (for a score, a saved choice or a name). It is kept in the learner's record when the project is played from the Link for StudyDesk, otherwise in their browser. See [Results and progress](results).
- **Save as user data** keeps it on the server for each person (see above).
- **Shared with instances**: one value for this page and every [instance](instances) of a component inside it, so changing it in one copy changes it in all of them. Off, each instance has its own. Variables from an imported Rive view model come in with it on.

## Where a variable is used
Under each name the table says **used in 3 places** (or **not used yet**). Click it to list the places (layers, expressions, interactions, scripts), and click one to go there.

The bin asks first when the variable is used, naming the places, because they stop working once the name is gone. A variable nothing uses goes straight away, and the message at the bottom has an **Undo**.

![The Variables tab: lit, a true/false switch, and taps, a number, each with a small T button at the left of its name that you can drag onto the page to show the value, a count of where it is used, and the + Add variable button.](help/variables-panel.png)`,
  },
  {
    id: 'expressions',
    title: 'Expressions',
    group: 'Interactivity',
    summary: 'Short JavaScript formulas in text, bindings and node settings.',
    keywords: 'expression formula javascript template braces condition ternary math pick calculation picker percentage total count round join sum add',
    body: `An expression is a short formula that works out a value: a total, a piece of text, a yes or no. You write them in text, bindings and node settings, in a safe subset of JavaScript. Your variables and data sources are available by name.

\`\`\`
score + 1
name.toUpperCase()
lives > 0 ? "Play again" : "Game over"
Math.round(progress * 100) + "%"
count(products, "inStock", true)
\`\`\`

## Where they go
You can write an expression in four places:
- **Text**: anything in \`{braces}\`.
- **Bindings**: a property's value. See [Bindings](bindings).
- **Node settings** marked *expr*, such as the value of **Change a value or counter** or the condition of **Check a condition**.
- **Repeat → Repeat for each**: the list to repeat over (a list variable, a data source, items you type, or a formula).

In repeated copies, \`item\` and \`index\` are the current list item and its position. In interactions, \`event\` describes what fired.

## Suggestions as you type
**Expression suggestions as you type** help you write a formula without remembering every name. They appear in every field that takes an expression: the Formula of a binding, a node's expression settings (a Check a condition node's condition, Change a value or counter's value...), a variable's formula, Repeat's items, a joystick's X and Y, and the \`{braces}\` in a text layer's words, a button's label or a link's address (there they only suggest inside the braces).

Type the start of a name, or press the dot after one, and a short list appears. Each choice shows its type and its value right now.

The list offers:
- your variables, \`context\` (and its fields, such as \`context.firstName\`) and your data sources;
- the names the player supplies (\`reducedMotion\`, \`voiceAvailable\`, \`micLevel\`, \`downloadSize\`...);
- the helpers below, with their arguments;
- what the setting itself has: \`event\` in a graph node, \`value\` in a converter, \`self\` in a binding.

After a dot it lists what can follow: the fields of an object, \`self.width\`, or the methods of text and lists. Inside \`layer("\` it lists your layers' names.

**Up** and **Down** move through the list, **Enter** or **Tab** puts the choice in, and **Esc** closes it. With no list showing, Enter and Tab do what they always did.

## Checks as you type
A line under every formula field tells you what the formula is doing, a moment after you stop typing:
- **Green**: what it works out to right now, such as *currently true*, *currently 12* or *currently “Hello”*. A formula that depends on what has happened (it uses \`event\`) says *depends on what happens when it runs*, and one that uses \`Math.random()\`, \`randInt\` or the date says *changes each time it runs*. It is not run to show you a value that would be different the next time.
- **Red**: what is wrong, in a sentence. *There is no value called scoer. Did you mean score?* comes with a **Use score** button that fixes every use of it in one click. A bracket or quote that is not closed, a symbol missing at the end, a single \`=\` where \`==\` was meant, and a formula that cannot be worked out with today's values are all said in words.

The check uses the same scope as the suggestions, and the values are the project's starting values, as on the canvas.

## Conditions without typing
You don't have to write a yes/no condition as a formula. A field that asks for one (see [Interactions](interactions)) offers pickers instead of a text box: **[value] [is at least] [5]**, with **+ and** and **+ or** for more rows, and **Edit as formula** for the text. The pickers write an ordinary formula, so anything you built with them can be edited by typing, and a formula they cannot show opens as text.

## Calculations without typing
A formula that works out a number or some text can be picked instead of typed. Under a **Worked out** variable's formula, a **Data bindings** formula and the **Value** of **Change a value or counter**, press **Pick a calculation**. A menu offers plain templates, and each one is filled in with pickers:
- **Add two values**, **Take one value from another**, **Multiply two values**, **Divide one value by another**: \`score + 1\`.
- **What percentage one value is of another**: \`total > 0 ? Math.round(score / total * 100) : 0\`. A whole of 0 gives 0 instead of a broken number.
- **How many items in a list match**: pick the list, then *Every item*, or *Only the items that match* with the field to look at, how to compare and the value, for example \`count(cards, "state", "matched")\`. The field box offers the fields the list's first item has.
- **The total of a number in each list item**: \`sum(prices, "amount")\`.
- **The larger of two values**, **The smaller of two values**: \`Math.max(score, 0)\`.
- **Round a number** to a number of decimal places: \`Math.round(price * 100) / 100\`.
- **One thing if a condition holds, otherwise another**: choose the condition with the same pickers as an **Only if**, then what it is when true and when not: \`score >= 5 ? "Pass" : "Try again"\`.
- **Join text and values together**: pieces of text and values, in the order you give them, made into one piece of text. A text piece "Score: " and the value \`score\` give *Score: 7*. Numbers joined this way stay text, so two scores do not add up.

The box under the picker shows the formula it will write and what it works out to now. Nothing changes until you press **Use this calculation**, and **Cancel** leaves the formula as it was. The formula is ordinary text, so you can keep editing it by hand. When the formula already in the box is one of these, the picker opens filled in. When it is anything else (a formula with \`.filter\` in it, say) the picker says so and leaves it alone until you choose a calculation to replace it.

![The Pick a calculation box opened under the formula hours * pay: Calculation set to Multiply two values, another value hours times another value pay, the line It writes hours * pay, currently 420, and Use this calculation and Cancel.](help/pick-a-calculation.png)

## Helpers
Helpers are ready-made functions for common jobs: showing a number as text, mapping one range onto another, counting words, laying out a puzzle or a diagram. These work in every expression:

| Call | Gives |
|---|---|
| \`fmt(n, decimals, thousands)\` | A number as text: \`fmt(1234.5, 2, true)\` is \`1,234.50\` |
| \`remap(v, inMin, inMax, outMin, outMax, clamp)\` | One range mapped onto another |
| \`clamp(v, min, max)\` | A number held between two limits |
| \`lookup(v, {a: 1, b: 2}, fallback)\` | The value stored under a key |
| \`pad(n, width)\` | Zero padding: \`pad(7, 3)\` is \`007\` |
| \`html(text)\` | Text made safe to put in a web page (a downloaded report): \`<\`, \`>\`, \`&\` and quotes are replaced |
| \`crossword(words, size)\` | A crossword laid out from a list of \`{answer, clue}\` rows (or plain words), inside a \`size\` by \`size\` grid. Each row comes back with \`row\`, \`col\` (its first letter, from 0 at the top left) and \`down\` added, in reading order. Words that are too long, or that cannot cross the others, are left out. The same words always make the same puzzle. Best used as a variable's [formula](variables) |
| \`wordSearch(words, size, seed)\` | A \`size\` by \`size\` letter grid hiding the words (across, down, diagonal and backwards), one string per row. The same words and seed always make the same grid |
| \`mindMap(nodes, options)\` | A mind map laid out on both sides of its middle idea. \`nodes\` is a list of \`{id, parent, ...}\` (the item with no parent is the middle; list order is branch order); \`options\` is \`{width, height, nodeW, nodeH, gapX, gapY, collapsed}\` (\`collapsed\` lists the ids of folded branches). Each item comes back with its own fields and \`x\`, \`y\`, \`w\`, \`h\`, \`depth\`, \`side\` (\`root\`, \`left\` or \`right\`), \`branch\`, \`visible\`, \`kids\`, \`folded\`, \`parentIndex\` (the copy a connector joins) and \`right\`, \`left\`, \`up\`, \`down\` (the copy each arrow key goes to, -1 for nowhere). Boxes shrink to fit \`width\` by \`height\`. Best used as a [live variable](variables) feeding a [repeater](repeaters) and [connectors](connectors) |
| \`mindMapEdit(nodes, op, at, arg)\` | The tree after one change, as a new list: \`"add"\` (a child of item \`at\` labelled \`arg\`), \`"rename"\`, \`"delete"\` (with everything under it), \`"up"\`, \`"down"\`, \`"indent"\`, \`"outdent"\` and \`"reparent"\` (under item number \`arg\`). A change that makes no sense (deleting the middle, putting an idea under itself) gives the list back as it was. \`mindMapNextId(nodes)\` is the id an added item gets, \`mindMapOutline(nodes, {detail: "detail"})\` the map as an indented text outline and \`mindMapSvg(placed)\` a laid out map as an SVG picture for a download |
| \`flowChart(steps, links, options)\` | A flowchart laid out in rows from its start. \`steps\` is \`{id, kind, label, ...}\` with \`kind\` one of \`start\`, \`end\`, \`process\`, \`decision\` or \`io\`; \`links\` is \`{from, to, label}\` by step id; \`options\` is \`{width, height, direction: "down" or "right", sizes, gapX, gapY}\`. Each step comes back with \`x\`, \`y\`, \`w\`, \`h\`, \`layer\`, \`order\` and \`kind\`. Links that loop back are left out of the rows; a decision\'s branches open out either side |
| \`flowLinks(steps, links)\` | The same links with the step numbers they join (\`a\`, \`b\`, -1 when a step is missing), \`back\` (a link that loops back up) and the sides they should use (\`outSide\`, \`inSide\`), for the connectors that draw them. \`flowOutline(steps, links)\` is the chart as numbered text, branches included |
| \`cloud(words, width, height, options)\` | A word cloud packed onto a stage \`width\` by \`height\`. \`words\` is plain text (each mention counts once) or rows \`{text, weight, ...}\`; the same word in other capitals is one word and the weights add. It comes back one row per word, the biggest first, each with \`size\` (the font size), \`x\`, \`y\`, \`w\`, \`h\` (its box on the stage, nothing overlapping), \`rank\`, \`tier\` (0 biggest, 2 smallest), \`shown\` (false when it cannot fit even small) and its own other fields. Options: \`minSize\`, \`maxSize\`, \`scale\` ("sqrt", "linear" or "log"), \`gap\`, \`grow\`, \`max\`, \`minCount\` and \`blocked\` (a list of words to leave out). The same words always make the same cloud |
| \`timelineLayout(events, eras, from, to, options, part)\` | A dated timeline for the years \`from\` to \`to\`. Events are rows \`{date, end, title, ...}\` with dates written 1969, 1969-07 or 1969-07-20 (an \`end\` makes a range, counted to the end of its period); eras are \`{name, from, to}\`. \`part\` picks the list you get back: "events" (the default: each with \`pos\` and \`pos2\` along an axis \`options.length\` px long, \`lane\`, \`labelled\`, \`labelPos\`, \`labelW\`, \`labelH\`, \`dateText\`, \`spoken\`, \`inView\` and \`eraName\`), "eras", "ticks", "marker" (no row or one) or "info" (one row: \`rangeText\`, \`unlabelled\`, \`earlier\`, \`later\`, \`problems\`). Options: \`length\`, \`orientation\`, \`labelSize\`, \`lanes\`, \`sides\`, \`dateLine\`, \`maxLabel\`, \`columnWidth\`, \`maxLines\`, \`gap\`, \`tickSpace\` and \`marker\`. Labels never overlap and a leader line never crosses another label |
| \`timeBounds(events, eras, marker)\` | \`[from, to, span, count]\`: the whole years that hold every event, era and marker, with room at each end |
| \`wordCount(text)\` | How many words a text has (runs of anything but spaces). \`wordCount("one two  three")\` is 3 |
| \`band(value, thresholds, labels)\` | A label for where a value falls. Thresholds go from the highest down and there is one more label than thresholds: \`band(score / total, [0.75, 0.5], ["Great", "Good", "Keep going"])\` |
| \`clock(seconds)\` | Seconds as \`m:ss\` (\`h:mm:ss\` from an hour): \`clock(95)\` is \`1:35\` |
| \`today(format)\` | Today's date as text: \`today('dd-mm-yyyy')\` is \`19-11-2026\`. The letters are \`yyyy\` and \`yy\`, \`mmmm\` (November), \`mmm\` (Nov), \`mm\` and \`m\`, \`dddd\` (Thursday), \`ddd\` (Thu), \`dd\` and \`d\`, \`HH\` for hours and \`nn\` for minutes. With no format it's \`2026-11-19\`, which sorts |
| \`date(value, format)\` | Any date as text, the same way: \`date(dueDate, 'd mmmm')\`. Empty when the value isn't a date |
| \`shuffle(list, seed)\` | The list in a new order. Give a seed (a number) to get the same order every time |
| \`randInt(a, b)\` | A whole number from \`a\` to \`b\`, both included. \`randInt(6)\` is 0 to 6 |
| \`count(list)\`, \`count(list, field, value)\` | How many items a list has, or how many match: \`count(tasks)\`, \`count(tasks, "state", "done")\`. For a list of plain words or numbers leave the field out: \`count(answers, "yes")\` |
| \`count(list, field, ">", value)\` | The same with a comparison instead of an exact match. The comparisons are \`"=="\`, \`"!="\`, \`">"\`, \`">="\`, \`"<"\`, \`"<="\` and \`"contains"\`: \`count(products, "price", ">", 5)\` |
| \`where(list, field, value)\` | The items that match, as a list. It takes the same arguments as \`count\`: \`where(products, "inStock", true)\` |
| \`positions(list, field, value)\` | The positions of the items that match (0 is the first): \`positions(cards, "state", "up")\` |
| \`sum(list, field)\` | The numbers added up, from one field of each item or (\`sum(scores)\`) a plain list of numbers. Anything that is not a number counts as 0 |
| \`pluck(list, field)\` | One field of every item as a list: \`pluck(people, "name")\`. A field can reach inside with dots: \`"owner.name"\` |
| \`includesAll(list, items)\`, \`includesAny(list, items)\` | Whether the list (or text) has every one of the items, or at least one, ignoring capitals: \`includesAny(answer, ["cat", "kitten"])\` |
| \`enums.name\` | The options of a choice variable |
| \`instanceInput(layer, name)\` | The current value of a variable inside an [instance](instances) layer (by name or id) |
| \`artboard.width\`, \`artboard.height\` | The page's size (and \`artboard.name\`), in the same units as a layer's X and Y, whatever size the player is shown at |
| \`self\` | In a [binding](bindings) (and its converters): the layer it's on. \`self.width\`, \`self.opacity\`, \`self.text\`, any plain setting it has, and for a video \`self.time\`, \`self.duration\`, \`self.playing\`, \`self.ended\` and \`self.rate\` |
| \`layer(name)\` | The same for any layer, by name or id: \`layer('Knob').width\`. X and Y are inside its parent, as in the Inspector |

## What you can write
This is exactly what an expression can contain. Expressions are read by a small interpreter, not run as JavaScript, so a project can't use them to reach the page. These work:

- **Values**: numbers (\`12\`, \`.5\`, \`1e3\`, \`0xff\`), text in \`"…"\`, \`'…'\` or backticks with \`\${…}\` slots, \`true\`, \`false\`, \`null\`, \`undefined\`, lists \`[1, 2, ...more]\`, objects \`{a: 1, b}\`, and patterns \`/regex/flags\`.
- **Operators**: \`+ - * / % **\`, \`== != === !==\`, \`< > <= >=\`, \`&& || ??\`, \`!\`, \`typeof\`, \`in\`, \`a ? b : c\`, bit operators, and \`,\` inside brackets.
- **Looking inside**: \`a.b\`, \`a[b]\` and \`a?.b\`. Only the values you put there are readable: your variables, data, \`artboard\`, \`self\`, what \`layer()\` gives and \`item\`, \`event\`, \`value\`; \`__proto__\`, \`constructor\` and \`prototype\` never are.
- **Calls**: the helpers above, \`Math.*\`, \`Number\`, \`String\`, \`Boolean\`, \`parseInt\`, \`parseFloat\`, \`isNaN\`, \`JSON.parse/stringify\`, \`Object.keys/values/entries\`, \`Array.isArray/from\`, \`Date.now()\` and \`new Date(…)\`, and the usual methods of text (\`slice\`, \`split\`, \`replace\`, \`padStart\`, \`toUpperCase\`…), numbers (\`toFixed\`, \`toLocaleString\`…), lists (\`map\`, \`filter\`, \`find\`, \`some\`, \`every\`, \`reduce\`, \`join\`, \`includes\`, \`slice\`, \`sort\`…) and dates.
- **Arrow functions** for those list methods: \`x => x * 2\`, \`(a, b) => a + b\`. They take plain names and an expression, not a block. Most of the time you do not need one: \`count\`, \`where\`, \`sum\` and \`pluck\` cover counting, picking and adding up a list without it.

These don't: assignment (\`=\`, \`++\`), statements, \`function\`, \`this\`, loops, \`window\`, \`document\`, \`fetch\`, \`eval\`, and list methods that change a list in place (\`push\`, \`splice\`; \`sort\` and \`reverse\` give a sorted copy and leave the list alone). A slot that can't be read or fails is left as written in text and gives nothing elsewhere. Very large lists or text, and expressions that run for very long, are cut off.

## Patterns (regular expressions)
A pattern describes text to look for, such as a postcode or a word that may be spelled two ways. A \`/pattern/flags\` works with \`match\`, \`matchAll\`, \`search\`, \`replace\`, \`replaceAll\`, \`split\`, \`.test(text)\` and \`.exec(text)\`. Some patterns can make a browser freeze on the wrong text (a pattern like \`(a+)+$\` takes twice as long with every extra character), so patterns are checked before they run. A pattern is refused, with a message, when:

- it has a **backreference** (\`\\1\`, \`\\k<name>\`);
- a **repeated group contains another repetition**: \`(a+)+\`, \`(\\w+\\s?)*\`, \`(.*x){5}\`. Write it flat instead, for example \`[a-z]+\`;
- a repeated group has **alternatives that can start the same way** (letters that differ only in case count as the same with the \`i\` flag), or an alternative that begins with an optional part, or any optional part at all: \`(a|aa)+\`, \`(a|A)+\` with \`i\`, \`(a?b|b)+\` are refused, \`(cat|dog)+\` is fine;
- a repeated group has **more than one optional part**, or one that could also begin the group: \`(a?b?)+\`, \`(\\d\\d?)+\`; \`(\\d{3}-?)+\` is fine;
- the parts that **vary in length but are not open-ended multiply up** past 65,536: \`a?a?a?...\` thirty times followed by thirty \`a\`, or \`a{0,30}\` six times in a row;
- it has **more than 3 open-ended repetitions** (\`*\`, \`+\`, \`{n,}\`) or is **over 300 characters**.

The text a pattern runs over is limited too: 10,000 characters for a pattern with no more than one open-ended repetition, 1,000 with two and 200 with three. Patterns with bounded repetitions such as \`\\w{0,50}\` get a shorter limit still. Longer text gives an error rather than a freeze. Text you pass to \`match\`, \`matchAll\` and \`search\` is a pattern and follows the same rules; to \`replace\`, \`replaceAll\` and \`split\` it is plain text. The rules are cautious on purpose: some harmless patterns, like \`(\\.[a-z]+)+\`, are refused too.

A pattern that gets past these rules still never runs in the browser's own pattern engine, which can't be stopped once it is going. The player runs it with its own matcher, which remembers every place it has been and never works through the same one twice, so how a pattern is written can't make it slow, and each match has a time allowance (and so do all the matches in a page together, such as one pattern run over every row of a long list). A match that uses its allowance gives an error like the other refusals, instead of freezing the page. The matches are the same ones the browser would find (greedy and lazy, groups, \`$1\` and \`$<name>\` in replacements, lookahead and lookbehind, the \`i\`, \`m\`, \`s\`, \`u\`, \`g\`, \`y\` and \`d\` flags). The one difference: the text a group inside a lookbehind (or inside a repeat that can match nothing, \`(a*)*\`) captures can differ in rare corner cases.

In a text layer, a slot whose pattern is refused (or whose text is too long for it) is left as written, braces and all, as in the last line below; elsewhere it gives nothing.

![Three text slots with patterns: the first two work, the third, with a nested repetition, is refused and left as written.](help/patterns-refused.png)

> Expressions are for values. For several steps, waiting or loops, use a [script](scripts).`,
  },
  {
    id: 'bindings',
    title: 'Bindings',
    group: 'Interactivity',
    summary: 'Tie a layer property to a variable: in (the variable sets it), out (it sets the variable) or both ways.',
    keywords: 'bind binding data binding property drive reactive two-way both ways out in video position playing length drag x y attribute scrub artboard size width layer',
    body: `A binding connects a layer's setting to a variable, so the layer changes by itself when the variable does: a bar that grows with the score, a name that shows in a text layer, a layer that appears at step 3. It sets the property from an [expression](expressions) and keeps it up to date as variables and data change.

## Adding a binding
In the **Data bindings** section of the Inspector, press **+ Add binding** (or the **+** in the section's header) and pick the property; type in the search box at the top to find it quickly (*opa* finds Opacity).

Each binding then says where its value comes from:
- **Variable**: pick a variable from the list (search it by name), or **+ New variable…** at the bottom of the list to make one. The property takes that variable's value as it is.
- **Formula**: work the value out from variables, for example \`lives > 0\` for *Visible*, or \`progress * 3\` for *Width*. As you type it suggests your variables, \`context\`, \`self\` and the helpers (see [Expressions](expressions#suggestions-as-you-type)).
- **By value**: a small table for "when this is that, the property is this". Pick what it depends on (a variable, or inside a [repeater](repeaters) a field of the item such as \`item.state\`, or **Write a formula…** for a condition), then give the result for each value it can have, using the property's own box: a colour picker for a colour, a number box for a number. A choice variable or a true/false one gets its lines for you; for anything else press **+ Add a value** and type the value. **Otherwise** is used for any value with no line of its own (leave it as *keeps the value as it is* to change nothing). It is the *Look up* converter underneath, so a binding made by hand that way opens as the table too.

![The By value table on a card's Fill colour: item.state this item at the top, down giving gold #f6c344, matched giving green #bfe5c4, otherwise white, an Add a value button and the line that works it through for the first card.](help/bindings-by-value.png)

Under the Variable and Formula views, **+ Convert…** changes the value on its way, and the grey line at the bottom works the whole thing through with every variable at its starting value: *value2 is 1 → Look up: no line for 1, so it stays 1 → Opacity is set to 1*. If a binding doesn't do what you expect, that line shows where it goes another way. Bindings are separated by a short rule; the bin removes one.

![The Data bindings section: a binding on the fill colour set to a formula, with a Pick a calculation link under it, and the + Convert… menu.](help/bindings-section.png)

Examples:

| Property | Expression |
|---|---|
| Width | \`progress * 300\` |
| Fill colour | \`correct ? "#2e7d32" : "#c62828"\` |
| Visible | \`step === 3\` |
| Text | \`products[0].name\` |
| Rotation | \`speed * 3\` |
| Solo: active child | \`mode\` (a choice whose options are the children's names) |

A bound property takes its value from the binding, on the canvas and in Preview, so a value typed into its field or keyed on a timeline is replaced by the binding's. A field set by a binding (in, or both ways) has a small link mark after its label, with a dashed box, so you can see why a typed value won't stick; hover or focus the mark for the reason. **Data bindings** lists everything that is bound. A binding that only writes out to a variable (**Out**) doesn't mark its field, because what you type still sticks. Remove the binding to set the property by hand. Every animatable property can be bound (see [Animatable properties](animatable-properties)), and so can every other plain setting the layer has, such as a video's **Autoplay** or **Src**, or a polygon's sides. A video layer also lists **Playback position (s)**, **Playing**, **Length (s)** and **Ended**, which come from the video itself.

## Which way: in, out or both
Each binding has **← In**, **Out →** and **⇄ Both** at the top.
- **In** (the usual): the variable or formula sets the property, as above. The formula can read the layer it's on as \`self\`: \`self.width / 2\` for a height, \`self.time / self.duration\` on a video for how far through it is. \`self\` is the layer before its own bindings apply, so a binding never reads its own result.
- **Out**: the property's value is written into a variable whenever it changes, and nothing sets the property from it. Use it to *read* something: a draggable layer's **X** as it is dragged, a video's **Playback position**, a timeline-animated **Opacity**. Read-only attributes (a video's **Length**, **Ended**) can only go out.
- **Both**: the property and the variable are kept equal. At the start the property takes the variable's value; after that, change either one and the other follows. A slider bound to the same variable as a video's **Playback position** both shows the position and scrubs the video; setting a video's **Playing** to false pauses it.
- An **Input field**'s **Value** is the common case for Both: typing writes the variable and the variable fills the box (the **Bind to a variable…** button in the Input section adds exactly this). Out leaves the box showing its own text.
- A **draggable** layer with its X or Y bound **In** never tells the variable it moved, so a Save user data or a remembered variable keeps the old value. Bind it **⇄ Both** to save where the learner left it; the Bindings section says so and has a button for it.

Out and Both name a variable (no formula, no converters), and the grey line says what will happen in words.

**Videos.** On the editing canvas a video has no time or length yet. On a video's **Playback position** and **Playing** an *In* binding seeks, plays or pauses the video whenever the formula's value changes, and leaves the video alone while it doesn't, so it still plays on by itself.

The value is made to fit the property (settings that can't be animated, like a video's **Loop**, go by the type they already have): a number property takes a number (\`true\`/\`false\` become 1/0, numeric text is read) and is left as it was if the expression gives something that is not a number; a true/false property takes a boolean; text and colour properties take text.

## Converters
Under a binding, the **+ Convert…** menu changes its value before it is set. They run in order, so a few can be chained.

| Converter | Does |
|---|---|
| Number to text | Decimals, thousands separators, zero padding, text before and after: \`$1,234.50\`, \`42%\` |
| Round | Round, floor or ceil to some decimals |
| Invert (not) | true/false flipped (a number becomes 1 - x) |
| Remap range | One range onto another, optionally kept inside it: 0-1 to 0-100 |
| Look up | A value to anything else. Bound to a **choice** variable, it lists every option for you to fill in. *Otherwise* is used for values not listed. When it is the only converter, the binding shows as the **By value** table |
| To number / text / true/false | Change the type |
| Seconds to m:ss | A number of seconds as a clock, \`95\` becomes \`1:35\` |
| Expression | Any [expression](expressions), with \`value\` as the incoming value |

Anything a converter does can also be written straight into the expression with the helpers (\`fmt\`, \`remap\`, \`lookup\`…), which is what to use in text \`{slots}\`.

Choices and lists work with bindings like any other value: bind a fill colour to a choice with **By value**, a text layer to \`people.length + " people"\`, or a [repeater](repeaters) to a list variable. Importing a Rive file turns its data bindings on layers into bindings with converters, and its view models into shared variables (see [Importing](import)).`,
  },
  {
    id: 'scripts',
    title: 'Scripts',
    group: 'Interactivity',
    summary: 'JavaScript with the ix API, run safely in a sandbox.',
    keywords: 'script javascript code ix api sandbox quickjs wasm onframe animate await',
    body: `Scripts are short programs, written in JavaScript, for the things the interaction nodes can't do. If you do not write code, the nodes cover most needs: see [Interactions](interactions). Add scripts in the **Scripts** tab. A script runs on start (tick **Run on start**) or from a **Run script** node; short code can go straight into a **Run code** node.

\`\`\`
const ball = ix.node('Ball');
ix.onFrame((dt) => ball.set('x', (ball.get('x') + dt * 0.1) % ix.artboard.width));
ix.on('reset', () => { ix.vars.score = 0; });
await ix.node('Title').animate('opacity', 1, { duration: 600, ease: 'easeOut' });
\`\`\`

## Code colours

The **Code colours** buttons above the code (**Follow**, **Light**, **Dark**) set the colours of the code box.
- **Follow** goes light or dark with the editor's theme. It is the default.
- **Light** is dark code on a light page, and **Dark** is light code on a dark page, whatever the editor looks like.

The same buttons are above the raw text in the Data tab, and the setting reaches every code box at once. It is also in [Preferences](preferences) as **Code editor colours** (General page, Appearance). It is your own setting, not saved in the project.

## The ix API
| Call | Does |
|---|---|
| \`ix.vars.name\`, \`ix.get(name)\`, \`ix.set(name, v)\` | Read and write variables (not a live one: those are worked out from their formula and read only) |
| \`ix.reset(name, ...)\` | Put variables back to their starting values |
| \`ix.toggleItem(name, v)\`, \`ix.removeValue(name, v)\`, \`ix.setItem(name, index, v, field?)\` | Change a list variable: add or take out a value, take out every match, or replace one item (or one field of it) |
| \`ix.node('Name')\` | A layer by name or id: \`.get(prop)\`, \`.set(prop, v)\`, \`.show()\`, \`.hide()\`, \`.toggle()\`, \`await .animate(prop, v, {duration, ease})\` |
| \`ix.timeline('Name')\` | \`.play()\`, \`.pause()\`, \`.stop()\`, \`.restart()\`, \`.reverse()\`, \`.seek(ms)\` |
| \`ix.goTo('Artboard', 'fade')\` | Go to another artboard |
| \`await ix.moveView('Layer', {padding, maxZoom, duration, ease})\` / \`ix.resetView({duration, ease})\` | Pan and zoom the page to frame a layer / back to the whole page (see [Moving the view](moving-the-view)) |
| \`ix.emit(name, data)\` / \`ix.on(name, fn)\` | Send messages to the host page / react to them |
| \`ix.announce(text, 'polite' | 'assertive')\` | Say something to screen readers (see [Accessibility](accessibility)) |
| \`ix.toast(name, message?)\` / \`ix.hideToast(name?)\` | Show a [toast](overlays#toasts) by its page's name, with the words it says this time, or put it (or every toast) away |
| \`ix.soundPlaying(name?)\` / \`ix.soundsPlaying()\` | Is a Play sound sound going (any, or one asset by name or id), and the names of the ones going |
| \`ix.setTheme(name)\` / \`ix.getTheme()\` / \`ix.themes()\` | Show a [theme](themes) by name (\`'auto'\` follows the viewer), read the one showing, list them |
| \`ix.record(name, value?)\` | Count that something happened, for [Insights](insights) (a name up to 60 characters, a short value) |
| \`ix.setInstanceInput(layer, name, v)\` / \`ix.getInstanceInput(layer, name)\` / \`ix.fireInstanceTrigger(layer, name, data)\` | Set or read a variable inside an [instance](instances), or send a message into it only |
${parked.frameling ? '' : FRAMELING_API_ROW}| \`ix.onFrame((dt, t) => …)\` | Run every frame |
| \`ix.pointer\`, \`ix.artboard\` | Pointer \`{x, y, down}\`, artboard \`{name, width, height}\` |
| \`ix.data.name\`, \`await ix.loadData(name)\` | Data sources |
| \`ix.context.firstName\`, \`ix.context.courseCode\`, \`ix.context.isStaff\` | The course and learner, read only ([Course and learner context](course-context)) |
| \`ix.link.program\` | A value from the address the project was opened with (\`?program=GCSC\`), as text, read only ([Values on the link](course-context#values-on-the-link)) |
| \`await ix.course.stamp(collection, 'Gold star')\`, \`await ix.course.count(collection, 'quizzes', 3)\`, \`await ix.course.read(collection)\` | Stamps and counters shared by every interactive in the learner's course ([Course collections](course-collections)) |
| \`ix.setCursor('grab')\`, \`ix.log(…)\` | Cursor, logging |
| \`ix.reducedMotion\` | True when the viewer's device asks for less motion, the same as \`reducedMotion\` in expressions |
| \`await ix.saveFile('plan.csv', text, 'text/csv')\` | Hand the viewer a file the script made, like **Download a file**; true when it was handed over |
| \`ix.today('dd-mm-yyyy')\` | Today's date as text, with the letters the \`today\` expression takes |

A \`.set()\` wins over an \`.animate()\` or a drag's glide still on its way to the same property: the move stops where it is and the value you set stays. \`.set()\` and \`.animate()\` change the properties in the [Animatable properties](animatable-properties) (position, size, colour, text, visibility, link URL…) and a layer's \`fill\`, \`stroke\`, \`shadow\` and auto layout. Anything else, such as an embed's \`html\`, \`className\`, \`bindings\` or a layer's \`repeat\`, is part of how the project was built: the call throws an error saying so. Links only go to \`http(s)\`, \`mailto\`, \`tel\` or relative addresses.

To paint a layer from a script every frame (generative art, particles, charts), use a [Script layer](script-layers).

## A script that won't run
A script with a mistake in how it's written (a missing bracket, a stray character) never starts, and the page it's on just doesn't do what it should. So each time the project saves, every script and every **Run code** node is checked, and a red message names the first one that won't run, why, and the line. The project is still saved. It says it once for each set of mistakes, not on every keystroke.

## The sandbox
The sandbox is a locked room for scripts, so a script can't harm the page or the learner's browser. New projects run scripts in it. It is a separate JavaScript engine compiled to WebAssembly. Scripts there can only use \`ix\`, timers and \`console\`, with no access to the page, cookies or the network (use [data sources](data-sources) for data). A script that runs too long without yielding is stopped.

**Run scripts in the sandbox** in Project settings turns it off, so scripts run in the page itself with full access (\`node.element\`, \`fetch\`, the DOM). Keep it on for code you do not trust, and turn it off only for code you trust that needs the page. A script in the page can also hand the viewer a file it has made, of any kind (a PDF it drew, say), the way any web page does: a link with \`download\` on it, pointed at a \`Blob\` and clicked. That works in Preview, a share link and the Link for StudyDesk. For text, a CSV or a web page, the [Download a file](sensors#download-a-file) node needs no script at all.

One thing the sandbox does not hide: \`ix.loadData(name, url)\` fetches the URL the script gives it, from the viewer's browser, so a script can read from, and send data to, the network that way. It follows the project's [data rules](data-sources#what-may-be-loaded): http(s) only, no cookies to other sites, and, if you list **Allowed data hosts** in Project settings, only those hosts. A refused URL makes \`loadData\` throw, so use \`try\`/\`catch\`. Without an allowed-hosts list, only run projects whose scripts you trust.`,
  },
  {
    id: 'frameling-animations',
    title: 'Frameling animations',
    group: 'Motion',
    icon: 'flipbook',
    summary: 'Play a character or effect drawn frame by frame in Frameling, and control its clips from clicks, timelines and scripts.',
    keywords: 'frameling flplay animation sprite sprite sheet flipbook frame by frame pixel art character walk run idle clip marker hand drawn cartoon edit in frameling replace file reduced motion still frame essential repeater copy offset',
    body: () => `**Frameling** is a desktop app for drawing animation frame by frame: a character that waves, runs and jumps, a bouncing ball, a sparkle. A **Frameling animation** layer plays one on your page, and the page can tell it which clip to play.

## Bring one in

1. In Frameling, name your clips in the timeline (idle, wave, run...) and put **markers** on moments that matter (a footstep, the ball landing).
2. Choose **File > Export for Interactives** there. It saves a \`.flplay\` file.
3. Drag the \`.flplay\` file onto the canvas. It becomes a **Frameling animation** layer at the size it was drawn, playing its first clip.

You can also add the file in **Assets** and press **Place**, or pick the **Frameling animation** tool (in the **Media** group of the tool bar), drag a box and choose the file in the inspector.

## Settings

- **Animation**: the \`.flplay\` file it plays. A small preview plays the clip beside it (press stop to hold it still).
- **Clip**: which clip shows, or **Whole animation**.
- **Playing**: on, it plays as the page starts. Off, it shows **Frame** until something plays it.
- **Loop**: **As set in Frameling** follows each clip's own loop setting. **Loop** and **Play once** override it.
- **Speed**: 1 is the speed it was drawn at, 2 twice as fast, below 0 backwards.
- **Frame**: the frame it shows while stopped, counted from 0 (the clip's first). The canvas shows this frame while you edit.
- **Fit**: how the drawing fits the box. **Pixels**: **Automatic** keeps pixel art crisp and everything else smooth.
- **Size to the animation** puts the layer back to the size it was drawn.
- **Essential motion**: leave it off unless the movement is the point (showing how a machine turns, say). See [Less motion](#less-motion).
- **Still frame**: the frame viewers who ask for less motion see instead of it playing.
- **Copy offset** (only inside a [repeater](repeaters)): see [In a repeater](#in-a-repeater).

## Edit in Frameling

**Edit in Frameling** (under the Animation picker) downloads the layer's \`.flplay\` file with its drawing inside, and shows the steps:

1. Open the downloaded file in Frameling. Double-click it (Frameling opens \`.flplay\` files once it is installed), or use **File > Open Interactives file…** in Frameling.
2. Change the drawing and save. Frameling writes the changes back into the same \`.flplay\`.
3. Drag the saved file onto the layer on the canvas, or press **Replace file…** and choose it.

The new version replaces the old one everywhere it is used, and every layer keeps its clip, speed, size and other settings. One undo puts the old file back. A browser can't open the file in Frameling for you or notice when you save it, which is why the file makes the trip through your downloads.

The button only shows when the file has its drawing inside. A file exported with **Include the editable drawing** unticked can still be played and replaced, but not opened for editing: export it again with that ticked. **Replace file…** is always there, for a new export of any kind.

## Less motion

When **Respect reduced motion** is on in **Project settings** and a viewer's device asks for less motion, an animation layer that would play on its own shows its **Still frame** (the clip's first, unless you choose another) and waits. **Play a Frameling clip** run from **When the page is shown** or **When a timer goes off** changes the clip but doesn't set it going either. Anything the viewer does still plays it: a click, a key, a message, a script. Once they have set it going it stays going.

Turn on **Essential motion** for an animation whose movement is the content, and it plays for everyone.

## In a repeater

The copies a [repeater](repeaters) makes of an animation layer are one layer as far as playback goes: they share one playhead, one **Play a Frameling clip** plays them all, and **When a Frameling clip ends** and marker events run once, not once per copy. That keeps a list of 30 cards from running 30 sets of events. So a row of the same character doesn't move in step, **Copy offset** shows each copy that many frames on from the one before it (round and round a looping clip). A copy whose clip is bound to its item's (\`item.clip\`) loops round its own clip.

## Control it

| Node | Does |
|---|---|
| **Play a Frameling clip** | Plays a clip ("run"), from its first frame or where it is. It can change Loop and Speed, and carry on straight away or when the clip has played through |
| **Stop a Frameling animation** | Stops where it is, or back on the first frame |
| **Show a Frameling frame** | Shows one frame, then stops or plays on |
| **When a Frameling clip ends** | Runs when a play-once clip finishes, or each time a looping clip comes round (\`event.looped\`) |
| **When a Frameling animation reaches a marker** | Runs at a marker from Frameling, such as footstep (\`event.marker\`) |

For a character that walks when clicked: **When clicked** on the button, then **Play a Frameling clip** with Clip \`"walk"\`, then **Play a Frameling clip** with Clip \`"idle"\` set to continue **When it finishes**.

**Timelines** can key **Frameling frame** to scrub it by hand, and **Frameling playing**, **Frameling speed** and **Frameling clip** to change it at a moment. A key on the frame wins over playback, so turn **Playing** off for a scrubbed one. **Set property** and data bindings reach the same four.

## From a script

\`\`\`
ix.playClip('Hero', 'run', { speed: 1.5 });   // from: 'current' carries on from where it is; loop: 'loop' | 'once' | 'clip'
ix.stopAnimation('Hero', true);               // true goes back to the first frame
ix.goToFrame('Hero', 3, false);               // show frame 3 and stay there
const s = ix.animation('Hero');               // { clip, frame, playing, speed, loop, frameCount, fps, clips, markers }
\`\`\`

These work in the [sandbox](scripts) too.

## Good to know

- The file goes inside \`.ixp\` packages and single-file exports like any other asset. Learners need nothing extra.
- Changed the animation? Use [Edit in Frameling](#edit-in-frameling), or export it from Frameling again and use **Replace file…** in the inspector (or the **↑** on it in **Assets**, or drop it on the layer). Every layer using it keeps its settings.
- A layer with no file, or a file that can't be read, shows a hatched box.
- An animation layer is a picture to a screen reader: give it a **text alternative** that says what it shows, or mark it decorative.`,
  },

  {
    id: 'script-layers',
    title: 'Script layers',
    group: 'Interactivity',
    summary: 'A layer painted by a script every frame: generative art, particles, charts and custom visualisations.',
    keywords: 'script layer draw canvas generative art particles chart graph visualisation visualization animation code g.rect g.circle fps pixel ratio sandbox',
    body: () => `A **Script layer** is a box that a script paints every frame. Use it for things shapes and timelines can't do well: particles, generative art, live charts, custom meters and any other visualisation that is easier to compute than to draw by hand.

Pick the **Script layer** tool (in the **Media** group of the tool bar, which starts folded: click **Media** to open it) and drag a box. It starts with a small script that already runs, and the **Start from** menu in the inspector replaces it with a starter: ${DRAW_TEMPLATES.map((t) => `**${t.name}**`).join(', ')}.

## The script

\`\`\`
// Anything declared outside the functions keeps its value between frames
const dots = [];

function setup(g) {
  for (let i = 0; i < 50; i++) dots.push({ x: g.random(g.width), y: g.random(g.height) });
}

function draw(g, t, dt) {
  g.clear('#10131a');
  g.fill('#6f8cff');
  for (const d of dots) g.circle(d.x, (d.y + t * 20) % g.height, 3);
}
\`\`\`

- \`draw(g, t, dt)\` runs every frame. **t** is seconds since the layer started and **dt** is seconds since its last frame.
- \`setup(g)\` is optional and runs once first.
- The layer is **cleared before every frame**, so draw everything each time. Keep animation state in variables outside \`draw\`.
- Coordinates are layer pixels, 0,0 at the top-left of the box. Resize the layer and \`g.width\` and \`g.height\` follow.
- Read project variables and data with \`ix.vars.name\` and \`ix.data.name\`, as in any [script](scripts). A bar chart can read a list variable, a meter a number. A script layer reads the project; it can't move other layers.

## The drawing API

\`g\` is a small recorder, not a canvas: each call adds a drawing command, and the player paints the list onto a real canvas. Fill and stroke are set first and then used by the shapes that follow.

| Call | Does |
|---|---|
${DRAW_API.map(([sig, what]) => `| \`${sig.replace(/\|/g, '\\|')}\` | ${what.replace(/\|/g, '\\|')} |`).join('\n')}

## Settings

- **FPS**: a frame rate cap. 0 draws on every frame; 30 is plenty for most charts.
- **Pixel ratio**: canvas pixels per layer pixel. **Auto** follows the screen's density and the page's scale, up to 3. A fixed number is sharper but slower; very large layers are held to what the browser can allocate.
- **Paint while editing**: draws a single still frame on the canvas, at the timeline's time (0 when no timeline is showing), so you can lay out the page. Turn it off for a heavy script; the layer then shows as a placeholder. **Preview** always runs it.

The layer is an ordinary layer otherwise: move, rotate, fade, blend, mask and animate it, and click it with a **When clicked or hovered** event. Inside the script, \`g.pointer\` gives the pointer in the layer's own pixels (\`x\`, \`y\`, \`down\`, \`inside\`), correct even if the layer is rotated or inside a group.

## Errors and limits

- The script runs in the [sandbox](scripts) when the project has **Run scripts in the sandbox** on (the default): no page, network or storage access, and a frame that takes more than about 100 ms is stopped. Without the sandbox bundle the layer shows nothing.
- An error in the script **stops that layer only**. The message shows under the code, in the layer on the canvas, and in the Preview's event list. Edit the code to start it again.
- A frame is limited to 20,000 drawing commands. Past that, the rest are dropped and a warning is shown. Join many segments into one path with \`g.path\`.
- \`g.random()\` is seeded: the layer draws the same numbers on every run. Call \`g.seed(1)\` at the start of \`draw\` for a picture that stays the same from frame to frame.`,
  },

  {
    id: 'shader-layers',
    title: 'Shader layers',
    group: 'Interactivity',
    summary: 'A layer painted by a GPU shader: clouds, plasma, ripples, glows, distortion of pictures, and your own GLSL.',
    keywords: 'shader glsl webgl gpu fragment effect filter noise clouds plasma ripples glow voronoi grain crt scanlines halftone wave distortion uniform u_time u_mouse u_resolution preset image texture bloom',
    body: () => `A **Shader layer** is a box painted by a small program that runs on the graphics card for every pixel, many times a second. Use it for backgrounds that move, glows, noise, ripples and distortions of pictures: effects that shapes and timelines can't do.

Pick the **Shader layer** tool (in the **Media** group of the tool bar, which starts folded) and drag a box. It starts with drifting clouds, so you have a result at once. The **Start from** menu in the inspector replaces the shader with a preset: ${SHADER_PRESETS.map((p) => `**${p.name}**`).join(', ')}. The presets marked *(image)* filter a picture: choose an image for their \`u_image\` uniform (until you do, they show a built-in test picture).

## The code

You write one function. Everything else (precision, the built-in values, your uniforms) is added for you.

\`\`\`
void mainImage(out vec4 fragColor, in vec2 fragCoord) {
  vec2 uv = fragCoord / u_resolution;          // 0 to 1 across the layer, y up
  float glow = 0.5 + 0.5 * sin(u_time * speed + uv.x * 6.0);
  fragColor = vec4(tint.rgb * glow, 1.0);      // straight alpha
}
\`\`\`

- \`fragCoord\` is the pixel being painted, in canvas pixels with the origin at the **bottom-left**. \`fragColor\` is the colour to paint, with **straight** (not premultiplied) alpha.
- It is GLSL ES: WebGL 2 (ES 3.00) when the browser has it, otherwise WebGL 1 (ES 1.00). Write code that works in both: \`texture2D\` and \`texture\` both work, and loops need constant limits.
- Don't write \`main\` or declare \`uniform\`s for the built-ins: the player does.

## Built-in values

| Name | What |
|---|---|
| \`u_time\` | Seconds since the layer started. Frozen for viewers who prefer reduced motion. |
| \`u_resolution\` | \`vec2\`: the canvas size in pixels. |
| \`u_mouse\` | \`vec3\`: the pointer over the layer, x and y from 0 to 1 (y up), z is 1 while the button is down. Correct even if the layer is rotated or inside a group. |
| \`u_frame\` | Frames drawn so far. |
| \`v_uv\` | \`vec2\`: 0 to 1 across the layer, y up. |

## Uniforms: your own values

The **Uniforms** list gives the shader values you can change. Press **Add a uniform**, choose a type, and give it a **name**: that name is a variable in the code. Types: **Number** (a \`float\`), **Vector 2**, **Vector 3** and **Vector 4** (\`vec2\`, \`vec3\`, \`vec4\`), **Colour** (a \`vec4\` of red, green, blue and alpha, 0 to 1) and **Image** (a \`sampler2D\`, with \`name_size\` as a \`vec2\` of its pixel size, 0 until it has loaded).

- **Animate** them: the **◆** beside a value keys it at the playhead on the timeline. A vector keys each part (x, y, z, w) on its own track, a colour fades between colours, and an image uniform switches picture at each key. The tracks are \`uniforms.<number>.value\`, and \`uniforms.<number>.value.<part>\` for the parts of a vector, counting from 0 in list order.
- **Bind** them to variables in **Data bindings**: pick the uniform from the property list (for example *Uniform speed*) and type an expression, such as \`score / 100\`.
- A name has letters, digits and underscores, can't start with a digit, and can't be a built-in or a GLSL word. A uniform with a bad name is left out and the inspector says why.
- Removing a uniform also removes the tracks and bindings that were aimed at it, and the ones after it move up.

## Settings

- **FPS**: a frame rate cap while it animates. 0 draws on every frame.
- **Pixel ratio**: canvas pixels per layer pixel. **Auto** follows the screen's density and the page's scale, up to 2. Shaders cost time for every pixel, so a layer is held to about 4 million pixels however large it is: past that it is drawn smaller and stretched.
- **Animate while editing**: runs the shader live on the editor canvas. Off (the default) paints one still frame at the timeline's time (0 when none is showing), which keeps editing smooth. **Preview** always runs it.

## Errors

If the shader doesn't compile, the layer shows a placeholder and the inspector lists each problem with its **line number** in your code; those lines are marked in the editor. The same messages appear in Preview's event list. Other layers carry on. Fix the code and the shader starts again.

## Limits and performance

- All shader layers on a page share **one WebGL context**, so the browser's limit on contexts doesn't apply. Each layer is limited to 24 on a page; extra ones show a placeholder and a warning.
- A shader is **paused while it is off screen** or the browser tab is hidden. A shader that reads neither \`u_time\` nor \`u_mouse\` (it only uses its uniforms) is drawn only when something changes.
- Without WebGL (some remote desktops and very old devices) the layer shows a placeholder and says so.
- **Pictures** you use as image uniforms must come from your project's assets (or a site that allows it); a picture the browser won't hand to WebGL is skipped with a warning.
- **Export**: shader layers work in the single-file export, **.ixp** packages and the embeddable player. A **PNG or SVG picture** of a page shows the layer's current frame (at the timeline's time, or 0), not a running animation.

## Shader filter on an image

An **image** layer can draw itself through a shader: **+** in **Effects**, then **Shader filter**. It has the same code editor, uniforms and settings, and \`u_image\` (the layer's own picture, with its fit applied) and \`u_image_size\` are ready to use. The plain picture shows until the shader has drawn, and again if it fails. This works for **image layers only** (not with a 9-slice); other layers can't be filtered this way. To run a shader over something else, make it a **Shader layer** with an image uniform.`,
  },

  {
    id: 'progress-bars',
    title: 'Progress bars',
    group: 'Interactivity',
    summary: 'A bar that fills to a value: scores, steps and timers, with a screen reader role and spoken value.',
    keywords: 'progress bar meter gauge value max fill track percent score steps timer aria progressbar',
    body: `A **Progress bar** layer is a track with a bar that fills it up to a **value** out of a **max**. Use it for a score, the step someone is on, a countdown, or how much of a list is done. It replaces the pair of rectangles and the width formula that bars used to be made from, and unlike them it can tell a screen reader what it is.

Pick the **Progress bar** tool (in the **Data** group of the tool bar, which starts folded) and drag a box, or right-click the canvas and choose **New**, **Progress bar**. It starts at 40 of 100.

## Value and max

- **Value** and **Max** in the *Progress bar* section are the numbers. A value past either end is held at it: 150 of 100 is a full bar, below zero is an empty one.
- To make the bar follow something, open **Bindings**, add *Value* and write an expression: \`score\`, \`step / 5 * 100\`, \`timeLeft\`. *Max* can be bound too, so \`questions.length\` can be the whole bar.
- **Value** can be keyed on a [timeline](timelines) (the **\u25c6** beside it), set by a **Change a layer's setting** or **Animate a layer's setting** node (pick *Progress value* in the list), or by a script with \`ix.node('Bar').set('value', 60)\`. Animate it from 0 to 100 over a few seconds and you have a countdown.

## Look

- The **track** is the layer's own **Fill** (shown as *Track fill*) and **Stroke**: any colour, gradient, token or several paints, a stroke around it, a shadow. The **bar** is the **Bar** paint in the progress section. Both can use [theme tokens](themes), so a bar restyles with the theme and the colourway.
- **Direction** is *Across* (it grows from the left) or *Up* (from the bottom). **From the far end** grows it from the right, or the top, instead.
- **Radius** rounds the track, and the bar is clipped to it. A gradient bar is laid over the whole track and uncovered as the bar grows, so a green-to-red meter shows red only when it is nearly full.

## A ring
**Shape** can be **Ring**, which fills round a circle, or **Half ring**, which fills along an arc like a gauge. The track is the layer's fill and the part done is the **Bar** colour, and **Thickness** is how thick the ring is. It reads out the same as a bar.

## For screen readers

**Tells screen readers** chooses what the layer is: a **progress bar** (work towards a goal), a **meter** (a measurement in a range, like volume) or nothing. The first two put \`role\` and \`aria-valuenow\`, \`aria-valuemin\` (0), \`aria-valuemax\` and \`aria-valuetext\` on the layer, kept up to date as the value changes. Give the layer a **text alternative** in *Accessibility* ("Course progress"): the [checker](accessibility-checker) asks for one. A layer marked **Decorative** is hidden from screen readers whatever this says.

**Spoken value** is what is read out for the number. Blank says the percentage ("40%"). Write your own with \`{value}\`, \`{max}\`, \`{percent}\` and any variable: \`Step {step} of 5\`. A max of 0 or less makes the bar indeterminate: it has no value to announce.

## Where it works

Progress bars draw in the editor, Preview, the single-file export, **.ixp** packages and the embeddable player, and in PNG and SVG pictures of a page. They are **not** part of a Lottie export (the export lists them as left out).

## A shader as a fill
A shader doesn't have to be a layer of its own. In any **Fill** picker, choose **Shader** and pick one of the starter shaders: the layer is painted with it, clipped by its corner radius, and the sliders under the picker are that shader's own controls. Rectangles, ellipses, frames, buttons and progress bars all take one.

The layer's plain fill shows until the shader has drawn, and comes back if it fails, so nothing is ever a blank box. **Animate on the canvas** keeps it moving while you edit; left off you get one still frame, which keeps the editor quick.

Use a shader layer instead when you want to write the code, pick your own uniforms, or feed it a picture.`,
  },
  {
    id: 'charts',
    title: 'Charts',
    group: 'Interactivity',
    summary: 'Column, bar, line, pie and donut charts drawn from a list, with an axis, a legend, a hover readout, keyboard reading and a table for screen readers.',
    keywords: 'chart graph bar column line pie donut data visualisation axis legend gridlines tooltip readout colours table accessible event index',
    body: `A **Chart** layer draws a chart from a list: sales by month, a quiz score breakdown, answers from a poll. It scales its axis to the data, restyles with the theme, can be read with the keyboard, and gives a screen reader the numbers as a table.

Pick the **Chart** tool (in the **Data** group of the tool bar, which starts folded) and drag a box, or right-click the canvas and choose **New**, **Chart**. It starts as a column chart of four made-up items so there is something to look at.

## The data

**Data** is an expression that gives the list: a [list variable](variables) (\`scores\`), a [data source](data-sources) (\`sales\`), or one written out (\`[3, 5, 2]\`). Items can be:

- **numbers**: \`[3, 5, 2]\`, labelled 1, 2, 3;
- **objects**: \`[{label: "Mon", value: 4}, ...]\`. **Label key** and **Value key** say which fields to use; left blank the chart looks for \`label\`, \`name\`, \`title\` or the first text, and \`value\`, \`y\`, \`count\` or the first number;
- **pairs**: \`[["Mon", 4], ["Tue", 8]]\`;
- **one object**: \`{Mon: 4, Tue: 8}\`.

Anything that is not a number counts as 0. A chart draws up to 200 items.

Under the expression, a **preview** shows the first few items as the chart reads them (and what is wrong when it can't), using the project's variables at their starting values and the loaded data. The chart redraws when a variable or data source it reads changes.

## Hiding a value

A chart can **hide a value**: one bar, point or slice shows as a guess instead of its number. Use it for a guessing page where one bar is the answer. The item is drawn as a dashed, empty mark with a **?** (even with **Value labels** off). The hover readout, the screen reader and the table say *hidden* instead of a number.

To hide an item, give it \`hidden: true\` in the data: \`[{label: "Mon", value: 4}, {label: "Tue", hidden: true}, ...]\`. To reveal the real bar later, set \`hidden\` from a variable (\`hidden: !answered\`) and change the variable. **Hidden key** names another field to use instead of \`hidden\`.

A hidden item without a number of its own is left out when the axis is worked out. It shows as a slot the full length of the axis (a column or bar), a hollow point halfway up with a gap in the line (a line chart), and nothing in a pie or donut (it has no share). Give it a \`value\` as well and the dashed mark is drawn at that size and counts for the axis, which is how to show an outline of where the bar will land.

## Kinds and look

- **Column** (vertical bars), **Bar** (sideways), **Line** (one point per item, joined), **Pie** and **Donut** (shares of the total; negative values count as 0; **Hole** sizes the donut's).
- The axis runs from zero (or lower, for negative values) to a round number above the biggest value. **Axis min** and **Axis max** fix either end.
- **Gridlines**, **Axis labels**, **Value labels** (the number on each mark) and **Legend** (when each item has its own colour) switch on and off. **Decimals**, **Prefix** and **Suffix** control how numbers are written (\`$\`, \`kg\`, \`%\`). Prefix and suffix take variables in braces (\`{unit}\`), so changing a unit variable relabels the whole chart. Crowded labels are shortened or thinned out.
- **Colours** is a list of colours or [theme tokens](themes) handed out in turn. With one colour every bar and the line use it; **A colour for each item** gives each item the next colour (pie and donut charts always do). **Text colour**, **Font** and **Size** style the labels and axes. Using tokens, a chart changes with the theme and the colourway like everything else.

## Stacked, area, scatter and histogram
- **Stacked columns** stack several fields of each item on one another, one colour each: name them in **Stacked fields** (\`home, away\`) and the legend names them too.
- **Area** is a line with the space under it filled, for a total that builds up.
- **Scatter** places each item by two numbers: **Across field** (\`x\`) and the value field up. For two measures of the same people, such as hours studied and the mark. A list of pairs (\`[[1, 10], [4, 40]]\`) works too.
- **Histogram** counts the values of a list into ranges and draws a bar for each, touching. **Bars** sets how many ranges; blank picks from how many values there are. For how a class's marks are spread.

## Reading it

- **Hover** a bar, slice or point to see a readout with its name and value. **Tab** moves into the chart and the **arrow keys**, **Home** and **End** move between items, with the same readout. **Enter** or **Space** clicks the item.
- Clicks, presses and hovers on a mark run **When clicked or hovered** nodes on the chart layer with \`event.index\`: the item's place in the list, from 0 (\`event.index\` is null away from the marks). **Pointer moves over it** gives it for each item you cross; **Hover start** only for the item you first entered. Arrowing between items fires **When a layer is focused** nodes with \`event.index\` too. So \`scores[event.index].name\` is the item that was clicked.
- A **Table for screen readers** (on by default) puts the same numbers in a table that only a screen reader finds, with a share column for pie and donut charts. Give the chart a **text alternative** in *Accessibility* that says what it shows ("Sales by month, 2026"): the [checker](accessibility-checker) asks for one. A chart marked **Decorative** is hidden from screen readers.
- **Grow in** makes columns and bars rise, slices and points pop, and a line draw itself, the first time the chart appears. Viewers whose device asks for less motion get the chart as it is (the project's *reduced motion* setting turns it on for you, as it does for animations).

## Where it works

Charts draw in the editor, Preview, the single-file export, **.ixp** packages and the embeddable player, and in PNG and SVG pictures of a page (as they look when fully grown, without the readout). They are **not** part of a Lottie export. There is no 3D, stacking or mixing of kinds. For anything else, a [Script layer](script-layers) can draw whatever you like.`,
  },
  {
    id: 'connectors',
    title: 'Connectors',
    group: 'Interactivity',
    summary: 'Lines and arrows that join two layers and follow them: straight, elbow or curved, with arrow heads, a label, and one per item of a list.',
    keywords: 'connector connect line arrow join link edge flowchart mind map diagram elbow curved straight label follow snap side repeater links graph',
    body: `A **Connector** is a line or arrow that joins two layers and follows them. Move, resize, turn or animate either layer, change the screen size, or let a repeater or auto layout move it, and the connector re-routes by itself: you never position it. It is how the mind map and flowchart starters draw their lines, and it is what to use for any diagram where boxes are joined.

## Drawing one

Pick the **Connector** tool (<kbd>K</kbd>, in the **Draw** group) and drag from one layer to another. The layer under the pointer lights up with a dot on each side: let go near a dot and the end attaches to that **side**; let go anywhere else on the layer and it is **auto**, the side that faces the other end. Let go on empty canvas and that end is a **loose point** that stays where it was dropped. Hold <kbd>Shift</kbd> to keep the tool.

The new connector is selected, with a gold handle on each end. Drag a handle onto another layer to re-attach it.

You can also add one in the **Connector** section of the Inspector, which lists the layers on the artboard for each end.

## The Connector section

- **Route**: **Straight** goes edge to edge along the line between the two centres (round layers meet where the ellipse is, not where the box is), **Elbow** turns in right angles and goes round both layers instead of through them, with the fewest corners, and **Curved** leaves each side along its edge and bends smoothly.
- **Start** and **End** (under *On layer*): the layer, its **Side** (auto, top, right, bottom, left) and **Slide**, which moves the end along that side so two lines can leave the same side apart.
- **Ends**: a **Plain** end, an **Arrow** or a **Dot**, each end separately. **Cap size** is 0 to size them from the line's width. **Gap** stops the line short of each layer. **Corner radius** rounds an elbow's corners (and the label's background).
- **Label**: words on a background chip at **Position** (0 is the start, 1 the end). Variables work in braces: \`{score}\`. The label's background is the layer's **Fill**, its text colour and font are in the section.
- The line itself is the layer's **Stroke**: colour (a [theme token](themes) works), width, dash, round or butt ends. Animate **Trim end** from 0 to 100 to draw the line in.

A connector has no position or size to set: its box is the route. A connector is **hidden** while either layer is hidden or gone (the Inspector says when a layer is gone).

## Repeaters: one connector per link

A layer inside a [repeater](repeaters) has one copy per item, and a copy's number is its place in the list (from 0). Connect two copies with a **Which copy** expression on each end. Put the connector in a repeater of its own over a list of links, and the expression sees that link as \`item\`:

- the boxes: a group repeating \`nodes\`, with a box as its template (its first child);
- the lines: a group repeating \`links\` (\`[{from: 0, to: 2}, ...]\`) with one connector as its template. Its **Start** is the box, **Which copy** \`item.from\`; its **End** the same box, **Which copy** \`item.to\`.

Add a link to the list and a line appears; change a link and it moves. A link that names a copy that isn't there (an index past the end, or text) isn't drawn. When you drag the Connector tool onto a layer that is in a repeater, the end is made for you as copy 0.

## Reading it

A connector is **decorative**: screen readers skip it, and so does the keyboard. A diagram needs a text version, so give the page a plain alternative: a nested list for a mind map, a numbered list of steps for a flowchart. For one line that says something on its own, give the connector a **Text alternative** (Accessibility), such as "Yes leads to Book a room"; it is then read as a picture with that name. The label chip is part of the drawing and is not read separately.

## Where it works

Connectors draw in the editor, Preview, the single-file export, **.ixp** packages and the embeddable player, and in PNG and SVG pictures of a page. They are left out of Lottie files (the export says so). A connector takes no clicks or hovers; put the events on the layers it joins. A page with connectors is redrawn whole on each edit in the editor, which is still fast at diagram sizes.

## Starters that use them

The **Mind map** and **Flowchart** starters (Explore and reveal) draw all their lines with connectors, from lists: the boxes and the lines are each one repeater over a layout the [expression helpers](expressions) \`mindMap(...)\` and \`flowChart(...)\` work out, so adding an idea or a step to the list is all it takes. Each has a text version (an outline, a numbered list) for anyone who can't see the picture.

See also [Repeaters](repeaters), [Charts](charts) and [Accessibility](accessibility).`,
  },
  {
    id: 'usage',
    title: 'Usage: what uses what',
    group: 'Reference',
    summary: 'Find where an asset, variable, page, script, timeline or data source is used, and clear out what is not.',
    keywords: 'usage dependencies dependency graph unused references used by find remove cleanup orphan broken missing',
    body: `![The Usage tab: variables on the left, and what each one is used by on the right.](help/usage-tab.png)

The **Usage** tab (bottom panel) answers "what is this used by?" for the whole project, and shows what nothing uses.

Pick a group along the top (**Artboards**, **Assets**, **Variables**, **Data**, **Scripts**, **Timelines**, **Layers**) and an item on the left. The right side lists everything that uses it. **Click an entry to jump there**: layers are selected on the canvas, pages and timelines are opened, and interactions open the **Interactions** tab on that node. Scripts and data sources open their tab.

A yellow **unused** flag marks items nothing refers to, and the number on each group is how many there are. Tick **Unused only** to see only those.

## What counts as a use

- **Assets**: image and video layers, image fills and strokes, cursor images, page backgrounds, fonts, data files and *Play sound* nodes.
- **Artboards**: instances, *Go to a page* nodes, and being the start page.
- **Variables**: input fields bound to them, bindings, text and link templates (\`{score}\`), repeaters, joysticks, blends, instance inputs, and interaction nodes that name them or use them in an expression.
- **Data sources**: the same expressions, plus *Load data* and *When data has loaded* nodes, and being a font or data file.
- **Scripts**: *Run script* nodes, or having *Run on start* ticked.
- **Timelines**: *Play or stop an animation*, *When an animation finishes* and *When an animation reaches a marker* nodes, joysticks, blends, autoplay, and scripts that name them.
- **Layers** tab: layers that a constraint, a connector, an interaction node or a timeline track points at.

Uses found by reading script or *Run code* text are marked **?**. A name in code can match something that is not really a use, so check before deleting something that is used only by a **?**.

## Removing unused assets

**Remove unused assets** deletes every asset flagged unused, after a confirmation that lists them. It only ever touches assets, and the project text is searched for the asset's id before it is called unused. The removal can be undone with <kbd>Ctrl</kbd>+<kbd>Z</kbd>, but the uploaded file itself is deleted from the server, so you would need to upload it again.

## Broken references

The **Broken** group lists references that point at something that has been deleted, such as a button that targets a layer that no longer exists. Click one to go to the thing holding the reference and fix it.`,
  },
  {
    id: 'themes',
    title: 'Themes and colour tokens',
    group: 'Design',
    summary: 'Name a colour once, give it a value for Light, Dark and High contrast, and let layers follow it.',
    keywords: 'link colours to tokens fixed plain colours switch does nothing theme themes token tokens colour color dark mode light high contrast prefers-color-scheme prefers-contrast forced colours moodle css variables bs-primary setTheme style styles palette contrast number words text density compact spacing language translation mode modes',
    body: `![The Themes tab: the starter tokens down the side with their Light, Dark and High contrast colours, and the contrast check.](help/themes-panel.png)

A **token** is a name for a colour, like \`color/primary\`. A **theme** (Light, Dark or High contrast) is a column of values for those names.

A fill, stroke, gradient stop, shadow, text or rich text colour that **uses a token** changes when the theme does. A colour that is only a colour never changes.

A **new project** starts with the three themes and the starter tokens already in it, and the page on the Light background. Every layer you add follows the tokens, so it looks right in Dark and High contrast without you picking anything.

Projects made before this, and imported ones, have no themes until you add them in the **Themes** tab. They look exactly as they did.

## Adding a UniSQ colourway
**+ Colourway…** in the **Themes** tab adds any of the [branded starter packs](branded-starters)' colourways (Gold, Purple, Blue, Green, Orange or Red) to this project as a theme. The starter tokens get its colours, and its brand tokens (the gradient, deep, accent and logo colours) are added, so layers that use them follow it.

A project with no themes yet can start from one. High contrast is the one every project already has.

## Apply the UniSQ look
A project that did not start from a [branded starter pack](branded-starters) can still get the UniSQ look in one step. In the **Themes** tab (beside **+ Colourway…**), or in **Project** in the Inspector, open **Apply the UniSQ look…** and pick a colourway. Or press <kbd>Ctrl</kbd>+<kbd>K</kbd> and type **UniSQ look**. It:
- adds that colourway as a theme with the brand colours (as **+ Colourway…** does) and makes it the theme the project opens in;
- makes a **Content master** (one for each page size) with the branded frame: the gold accent bar under the title and the UniSQ logo at the bottom left, painted with tokens so they follow the colourway;
- sets every page that has no master to use it. A page that already has a master of its own keeps it.

Your own layers are not moved or recoloured. A layer you coloured with a token follows the new colourway, and a plain colour stays as it is. The brand lock that a starter pack's project is held to is **not** switched on, so the project stays free to edit. A message says what it did, and **Undo** on it (or <kbd>Ctrl</kbd>+<kbd>Z</kbd>) takes all of it back in one step. If a layer of yours sits where the logo or accent bar goes, the message names the page. Pick another colourway later and only the theme the project opens in changes. The option is not shown for a project that already has the look from a starter pack: change its colourway in **Project**.

## The loading spinner
When a project has to wait before its first page shows, a spinner appears after a quarter of a second. The waits are remembered progress or saved data coming from StudyDesk, a **Before activity loads** flow, and the first page's fonts. A quick start never shows it.

The spinner uses the project's own colours: the **color/primary** token (or **color/button**) for the ring and **color/background** behind it, from the theme the viewer gets. A viewer who asks for less motion sees it pulse instead of spin.

## The Themes panel
Open the **Themes** tab (bottom panel). For a project without themes, **Add Light, Dark and High contrast** makes the three themes and the starter tokens. They take the look of the StudyDesk toolbox: its greys, and its gold for buttons with black, bolder text.

The starter tokens are:
- **color/background**, **color/surface** and **color/surface-muted** are the page, a card and a hover or quiet grey. **color/text** and **color/muted** are the copy on them.
- **color/button** and **color/on-button** are the gold button and its black label. **color/primary** and **color/on-primary** are the accent for selections, which in the toolbox is the same gold. **color/link** is the toolbox's hyperlink blue, used by new Link layers.
- **color/border** is the outline of controls, **color/divider** a quiet line, and **color/focus** the keyboard focus outline on dark items. The outline is a 1 px line tight round the focused item: near black (the palette's grey 7) on a light item, this colour on a dark one.
- **color/success**, **color/error** and **color/warning** each come with a **-surface** tint, for the right, wrong and missed answers.

### Toolbox colours follow the shared palette
Light is the toolbox exactly as the toolbox draws itself. Each token takes the colour from the shared StudyDesk palette that the toolbox uses for that job. Cards are the palette's grey 1, text grey 7, outlines and quiet text grey 4, buttons the primary button colours, and the accent and focus ring the primary gold.

A token made this way remembers the palette colour it came from, shown by a small link mark beside its colour. The editor refreshes those colours from the live palette whenever it opens the project. The player does the same when the page it runs in can reach the palette, so a change to the palette reaches published pieces without re-editing them.

**Change a colour by hand and that colour stops following the palette.** If the palette can't be reached (an exported file, offline, another host) the last stored colour is used.

Dark and High contrast are built for contrast. They take their colours from the same palette where it has suitable ones, and a few tints and lighter or darker shades are mixed from two palette colours.

### Working in the panel
- Each row is a token, each column a theme. Click a colour to change it. **Used** counts the places that follow the token.
- **+ Theme** copies the default theme. **+ Token** adds a row. Rename either; layers keep following a renamed token.
- A theme can answer to a **Light** or **Dark scheme**, be marked **High contrast**, and be the **Default**. These decide which theme a viewer gets (see below).
- **Showing** (and the theme box in the top bar) picks the theme the canvas draws while you edit. It is not saved with the project. Pictures, SVG and PNG exports, and Lottie, write the colours of the theme being shown.
- **Convert colour styles to tokens** makes a token from every colour style, with its colour in every theme to start with. Layers that follow a style keep following it, now through the token. Styles from a library convert too, and a library update keeps the link.
- **Update starter colours** shows on a project made before this look that still has the old starter tokens. It gives the tokens you never edited the new values and adds the ones the project lacks. Layers that follow those tokens change with them; plain colours and tokens you edited do not. Nothing changes until you press it.
- The count at the top says how many plain colours are **not following a theme** (page backgrounds, fills, strokes, text and shadows), with a **Link colours to tokens** button beside it (see below).

## Using a token
In any colour picker in the inspector, open the arrow beside the swatch and choose the **Tokens** tab. Pick a token and the swatch shows a ring and link badge, and a one-line named chip replaces the hex box. Hover the chip to read the token's value in each theme. The **x** on the chip **detaches** it: the colour as it is now stays, as a plain colour. Choosing any other colour does the same.

## Tokens that hold a number or some words
A token's **kind**, beside its name in the Themes panel, is **Colour**, **Number** or **Words**. The last two aren't used as colours; expressions read them with \`token('its/name')\`, and they give whatever the theme being shown says.

That turns a theme into any set of values you want to swap in one go:

- **Density.** A \`space/gap\` number token, 24 in **Roomy** and 8 in **Compact**. Bind a frame's **Gap** to \`token('space/gap')\` and the whole layout tightens when the theme changes.
- **Language.** A \`ui/next\` words token, *Next* in one theme and *Suivant* in another. A text layer reading \`{token('ui/next')}\` follows it, and so does every other label you set up the same way.
- Anything else a theme should carry: a number of columns, a line of wording, a duration.

A theme with nothing of its own for a token uses the default theme's, the same as a colour does. Change a token's kind and its palette link goes, since a number isn't a colour.

## When switching the theme changes nothing
A theme can only change a colour that follows a token. A project built with plain colours (an imported file, or one made before the themes were added) has nothing to change, so the Light, Dark and High contrast switches, on the canvas, in Preview and in the Themes tab, all look the same. When that is the case you see a line, **Nothing here follows the theme: these colours are fixed**, with a **Link colours to tokens** button.

**Link colours to tokens** is a button on that line, in the **Themes** tab, and in the right-click menu of a page (where it covers only the selected pages). It goes through page backgrounds, layer fills, strokes, text and rich text colours, button, input and link colours, shadows and gradient stops.

A plain colour that is exactly the colour of a token in the default theme becomes that token. Same alpha counts, and \`#fff\` and \`#ffffff\` are alike.

Before anything changes it says what it will do, like "Link 7 colours: 3 backgrounds, 2 fills, 2 text", and lists the colours that match no token. Those stay as they are. Link them by hand from the picker's **Tokens** tab, or add a token with that colour and run it again. Undo (<kbd>Ctrl</kbd>+<kbd>Z</kbd>) takes the whole thing back in one step.

When two tokens have the same colour (the button and the primary, say) the layer's job decides:
- Page backgrounds prefer \`color/background\`, then \`color/surface\`.
- Text prefers \`color/text\`.
- Button fills prefer \`color/button\`, and button text \`color/on-button\`.
- Strokes prefer \`color/border\`.
- Anything else takes the first of them in the **Themes** tab.

Some things are left alone. Layers that follow a colour style stay with the style (use **Convert colour styles to tokens**). Library pages are read-only. The brand layers of a branded starter are skipped unless the power user override is on. Colours written inside a binding expression are not touched.

## New layers, questions and starters
A new button is gold with black, bolder text, an input has a grey outline, a shape is a neutral grey, text is the toolbox black. In a project that has the starter tokens, new layers, the [question kit](question-kit) and the step bar follow those tokens instead, so a new layer looks right in Dark and High contrast without you picking anything. In a project with no tokens they get the same colours as plain ones. The built-in [starters](templates) come with the themes and use the tokens.

## Imported files keep plain colours
Lottie, Rive, PSD, SVG and package imports bring their colours in as plain colours. Nothing guesses which colour "is" the primary. Mixing plain and token colours in one project is normal.

## Contrast
- The Themes panel checks the pairs that matter in every theme, by token name. **color/text** and **color/muted** are checked on **color/background**, **color/surface** and **color/surface-muted**. **color/on-primary** is checked on **color/primary**, and **color/on-button** on **color/button**. Each of **success**, **error** and **warning** is checked on its surface. **color/primary**, **color/border** and **color/focus** are checked against **color/background** and **color/surface**. A pair that is too low shows its ratio on the cell and in the list.
- Dark and High contrast pass every one. **Light does not, and that is expected.** It is the shared StudyDesk palette as the toolbox uses it, and some pairs fall below WCAG AA in it. The Themes panel and the [Accessibility checker](accessibility-checker) report them as they are and are not told to ignore them. Choose different colours for a piece that has to pass.
- The [Accessibility checker](accessibility-checker) checks text contrast in every theme, not only the one shown. A finding that starts "In Dark:" is about Dark. It offers no automatic fix for text that follows a token, since a fix would write a plain colour over the token.
- **Theme colour on a fixed colour** is a warning for text that follows a token but sits on a plain colour. The theme changes one and not the other, so white text on a plain white card goes unreadable in Dark.

The Light pairs that fall short are:
- muted text on background 2.59:1
- muted text on surface 2.38:1
- muted text on muted surface 1.96:1
- primary on background 1.75:1
- link on background 3.60:1
- link on surface 3.30:1
- outline against background 2.59:1
- outline against surface 2.38:1
- focus ring on background 1.75:1
- focus ring on surface 1.61:1
- success on its surface 3.90:1
- error on its surface 3.13:1
- warning on its surface 2.67:1

## How the finished interactive picks a theme
In this order:
1. The page or a script chose one: \`player.setTheme('Dark')\`, \`ix.setTheme('Dark')\`, the **Set theme** action, or \`theme="Dark"\` on \`<interactives-player>\`. A message \`{ target: 'interactives', type: 'setTheme', theme: 'Dark' }\` to the single-file export does the same.
2. Otherwise, with **Follow the viewer's settings** on (the default): a **High contrast** theme for a viewer who asks for more contrast (\`prefers-contrast: more\`) or uses forced colours, a **Dark scheme** theme for \`prefers-color-scheme: dark\`, else the default theme. It changes live when the viewer's setting does.
3. \`"auto"\` or \`null\` in step 1 goes back to step 2.

\`player.getTheme()\` / \`ix.getTheme()\` give the name showing and \`ix.themes()\` the list. A \`themechange\` event (\`ix-theme\` on the element, with \`{ id, name }\`) says when it changed. The player's stage carries \`data-ix-theme\`.

**Preview** has a theme box (a theme, or follow the viewer), a **Viewer** box to pretend dark mode or more contrast is on, and, with the page option below, a **Host** box.

## Taking colours from the page
Tick **Map tokens from the page's CSS variables** and a token is read from a CSS variable on the page that holds the player, before the theme's own value.

The **Moodle** preset maps the starter names onto Bootstrap's: \`color/primary\` and \`color/button\` to \`--bs-primary\`, \`color/on-button\` to \`--bs-white\`, \`color/background\` to \`--bs-body-bg\`, \`color/text\` to \`--bs-body-color\`, \`color/muted\` to \`--bs-secondary-color\`, \`color/border\` to \`--bs-border-color\`, and so on. Type your own variable names (comma separated, tried in order) beside a token to map any other.

A missing or odd variable leaves the theme's colour, and only plain colours are accepted. A High contrast theme is never replaced by the page's colours. The player option \`hostVariables: false\` ignores all of this.

## A project that did not start from a pack
**Apply the UniSQ look…** (in the **Themes** tab, in **Project** settings, or in <kbd>Ctrl</kbd>+<kbd>K</kbd>) gives any other project the colourway and the frame: a theme, the brand tokens, a Content master with the logo and accent bar, and the pages set to use it. It does not lock anything. See [Themes and colour tokens](themes#apply-the-unisq-look).

## Branded projects
A project made from a [branded starter pack](branded-starters) carries a theme for each UniSQ colourway (Gold, Purple, Blue, Green, Orange, Red) and High contrast. Its **Project** settings have a **Colourway** row that picks the default theme, and an option to let learners switch. Its layers can only use the project's tokens, so edit a colourway's colours here rather than typing a hex.

## Not yet
Tokens are colours only. Fonts, radii and spacing are not tokens. Colours inside script and shader layers, captions settings, and images do not follow themes. A keyframe that animates a colour between two token colours snaps instead of blending.`,
  },
  {
    id: 'accessibility-checker',
    title: 'Accessibility checker',
    group: 'Reference',
    summary: 'Find contrast, keyboard, label, autoplay and flashing problems per page, fix the safe ones, and export a report for sign-off.',
    keywords: 'accessibility a11y wcag contrast check checker audit screen reader keyboard aria label alt text description captions autoplay reduced motion flashing seizure target size report sign off compliance',
    body: `![The Accessibility tab: findings listed under their page on the left, and on the right what was found, why it matters, what to do and a fix button.](help/accessibility-checker.png)

The **Accessibility** tab (bottom panel) runs a set of automatic checks over the whole project and lists what it found, page by page. It is there so you find out while you are designing, not from an audit at the end.

**It lists what the checks found. It does not say the project is accessible or that it complies with WCAG.** Some problems cannot be seen by a program, and some checks cannot be sure. Those come back as **to look at**, and a person decides. What the checks cannot see is listed under [What it cannot see](accessibility-checker#what-it-cannot-see), and in every exported report.

## Reading the list

Each finding has a coloured dot:

- **Problem** (red): a check found a problem, for example grey text on white at 2.8:1 when it needs 4.5:1.
- **Probable** (amber): probably a problem, and a person decides, for example a picture with no description (it might be decoration).
- **To look at** (blue): the checker could not tell, for example text over a photo that is only partly dark, a video (it cannot hear captions) or embedded HTML.

Click a finding to **select the layer** (and open its page). The right side says what was found, with the numbers, **why it matters** to the person using the page in plain words, **what to do**, and which WCAG 2.2 success criteria it speaks to. The dots at the top are filters: click one to hide that group.

## The checks

| Check | Looks for |
|---|---|
| **Text contrast** | Text colour against what is behind it (in every [theme](themes) when the project has colour tokens): layers drawn under the text, solid fills, gradients (every stop must pass), pictures (sampled from the file) and the layer's own opacity. Normal text needs 4.5:1, large text (24 px, or 18.66 px and bold) needs 3:1. Rich text is checked run by run. |
| **Small text** | Text under 12 px on the page, counting the scale of any group it is in. This is a rule of thumb, not a WCAG number. |
| **Needs a mouse or touch** | A layer that reacts to a click, hover or drag, is not a Button or link, and has no *When a key is pressed* interaction that does the same thing. |
| **No name for assistive technology** | Clickable layers, buttons, links and fields with no text and no ARIA label. A field named only by its placeholder is a probable problem. |
| **No description** | Pictures, videos and embedded pages with no ARIA label. Script and shader layers are listed to look at. |
| **Small click target** | Anything clicked or used that is under 24 by 24 px. |
| **Animation starts by itself** | Autoplay timelines when the project does not respect reduced motion. |
| **No way to pause moving content** | An autoplaying timeline that loops or runs over 5 seconds, with no *Play or stop an animation* node set to pause, stop or toggle it. |
| **Video starts by itself** | Autoplay video with sound or without controls. Also a timeline that plays sound on its own when the viewer buttons are hidden and nothing mutes or pauses it. |
| **Flashing** | A timeline that makes a large layer (a tenth of the page or more) go bright and dark more than three times in a second. |
| **Video and narration need captions** | Narration on a timeline with no captions is an issue, and captions that cover under half of it a warning (music and effects are left alone; see [Narration, captions and transcript](captions)). A video layer with imported captions passes; one without is listed to look at, since a program cannot tell if the file has them, and it points you at [Describe what you see](describe-what-you-see) for the pictures (WCAG 1.2.5). Descriptions that run while a caption is showing, so the voice would talk over the speech, are a warning. |
| **Page title** | The project has no title. |

### How contrast is worked out

The checker does not take a screenshot. It reads the layers: the page background, then everything drawn before the text, in drawing order, at a grid of points over the part of the box the words fill. Where a gradient or a picture is behind the text it takes the range of colours there. If every point passes, there is no finding. If every point fails, it is a problem. If some pass and some do not, or the colour behind cannot be known (a video, a shader, a script layer, a blend mode, a freeform shape), it says **to look at** instead of guessing. Pictures are sampled from the asset file at a coarse resolution once they have loaded.

A binding or timeline that changes a colour while the page runs is not followed: only the starting colour is checked, and the finding says so.

## Fixing

When a fix is safe, the finding has a **Fix** button, and a green **fix** tag in the list.

- **Text contrast**: moves the text colour toward black or white by the smallest amount that passes. Not offered when the colour comes from a style, a binding, or a faded parent.
- **Small text**: raises it to 12 px. Check the layout around it.
- **Names and descriptions**: type the label and press **Apply** (or Enter). A layer name that reads like a name ("Logo") is offered as the starting text; "Rectangle 4" is not.
- **Autoplay**: turns on *Respect reduced motion*, mutes a video, shows its controls.
- **Page title**: uses the project name.

Every fix is one undo step. **Apply quick fixes** does every fix that needs no typing in the current list at once. Nothing is fixed behind your back.

## Marking reviewed

For a finding you have looked at and accepted ("it is decoration", "the captions are in the player"), use **Mark reviewed**. It leaves the finding out of the counts, and the report lists it with the date. The marks are kept in this browser, per project, and do not travel with the file.

## Exporting a report

**Export report** downloads one printable HTML page: a summary per page, every finding with why it matters and what to do, which ones were reviewed, the checks that ran, what was not checked, and a box to sign. **CSV** downloads the findings as a spreadsheet.

## What it cannot see

- Whether text is right: reading order, headings, plain language, the page language.
- Anything a script or code node does, and embedded HTML or pages.
- Whether a video has captions or audio description in the file itself, or whether a description says what is really on screen. It only sees the captions and descriptions you added here.
- Colour as the only way to tell things apart, and text that is part of a picture.
- Flashing that does not come from a timeline.
- Tab order and focus rings. Layer order sets the Tab order.

Test with a keyboard, a screen reader and your own eyes as well.`,
  },
  // ---------------------------------------------------------------- data
  {
    id: 'data-sources',
    title: 'Data sources',
    group: 'Data',
    summary: 'JSON, CSV, TSV or text from an uploaded file or a URL, used by name.',
    keywords: 'drag field show on page text data json csv tsv text url fetch api spreadsheet refresh cors',
    body: `A **data source** is a file or web address of information that your project reads by name: a list of products, quiz questions, a table of results. Open the **Data** tab and add a source **From file** (upload) or **From URL** (fetched by the player).

- **Format**: JSON, CSV or TSV (first row is the column names), or plain text. CSV and TSV become a list of rows, with numbers and true/false converted.
- **URL**: fetched as soon as you press Enter or leave the field. **Reload** fetches it again.
- **Refresh** (URLs): fetch again every n seconds; 0 loads once.
- The right-hand side shows the file and lets you change it: see **Editing a data file** below. For any source it also lists the field names you can use.

Use a source by its **name** anywhere expressions go: \`{products.length} products\`, a binding \`products[0].price\`, or **Repeat → Repeat for each** **Data: products**. Scripts read \`ix.data.products\`.

**Load data** reloads a source (optionally from a different URL), and **When data has loaded** fires when it arrives. The host page can push data with \`player.setData('products', [...])\`.

**+ Shared responses** adds a different kind of source: answers the people playing add, counted for the class or kept for each person. See [Shared responses](shared-responses).

**+ Room** adds a live message list for the people in the same class: a chat or a question wall. See [Rooms](rooms).

## Show a field on the page
Under a loaded source the **item fields** (or **fields**, for one object) are listed with the same text-icon handle as a variable. Drag one onto the page to show its value, or press it to add it to the selected text layer. For a list the value is the first row's (\`products[0].name\`); put it inside a [repeater](repeaters) when each row should show its own. See [Live values in text](text#drag-a-value-onto-the-page).

## Editing a data file
A source **From: Uploaded file** can be edited right there, in up to four views: **Form**, **Table**, **Tree** and **Raw text**. Which ones you get depends on the file. They show the same text, so a change in one shows in the others.

### Form
**Form** is the view a JSON file opens in. It shows the file as labelled fields, for people who would rather not see braces and quotes.

- Every group is a card of fields. A key name is made into plain words: \`startLabel\` and \`start_label\` both read **Start label**. Hover a label to see the real key.
- Short text is a line. Long text (or text with line breaks) is a box that grows as you type.
- A number is a number box. It waits until what you typed is a number, and never turns into text.
- Yes or no is a switch.
- An empty value shows **empty** with **Fill in**. That makes it a number or yes/no when the same field is one in the other cards, and text otherwise.

A list of groups, such as \`dilemmas\`, \`choices\` or \`opening\`, is a stack of cards. Each is titled from the item's title, name, label, question or id (or its first short text) with its number, like **Dilemma 1: The old assignment**.

- Each card opens and closes. **Open all** and **Close all** do every card.
- Each card has **Up**, **Down**, **Copy** and **Delete**.
- **Add another** at the end of a list adds a card with the same fields as the ones already there, left empty and keeping their types (a number starts at 0, a yes/no at no).
- A list of plain values is a list of fields with the same buttons.
- A list of simple rows can be shown as **Cards** or as a **Table**. Many short rows open as a table.

The **outline** at the side (above the form when the panel is narrow) lists every list and card. Pick one to jump to it, open it and move to it.

The form can change what is in the file, and add, copy, move or delete items. To add a new field, rename a key or change what a field holds (text to number, say), use **Tree**. Every card and list has an **In Tree** button that opens Tree on that very spot.

A file with an error in it shows the raw text until it parses again, because the form needs a file that does.

### Table and Tree
**Table** is for CSV and TSV, and for JSON that is a list of flat objects. **Tree** is for any other JSON, and is where JSON's structure changes go. Change a cell or a value by typing in it.

- Buttons above add, copy, delete and move rows and columns. In a tree they add inside or next to a row, copy, delete, move, and open or close everything.
- **Cell holds** (or **Holds**) changes a value between text, number, yes/no, empty, list and group, so 12 and "12" are not the same thing.
- In a tree, a list of flat objects opens as a table (the **Table / List** switch turns that off). So \`opening\` or \`choices\` inside a bigger file are edited like a spreadsheet.

### Raw text
The file's own text, coloured for its format: JSON, and a colour for each column of a CSV or TSV.

- A mistake in JSON is marked on its line with the line and column and what is wrong. **Go to this spot** (the line and column link) jumps to it.
- **Tidy up** lays JSON out again with two-space indents.
- The **Code colours** buttons beside it (**Follow**, **Light**, **Dark**) set the colours of the text box. **Follow** goes light or dark with the editor's theme. It is your own setting, not saved in the project, and it is also in [Preferences](preferences).

### Saving
A change is saved a moment after you stop typing (or when you leave the box), as a new version of the file. **Undo** and **Redo** bring the old text back, other people editing see the change, and the canvas, bindings, repeaters and Preview use it at once.

JSON that doesn't parse is **not** saved. The interactive keeps using the last good version until it does. CSV and TSV never fail to parse, but a quote that never closes or a row with the wrong number of cells gets a warning.

### Things to know
- If more than one source reads the same file, a note says so before you edit: the edit changes all of them. **Give it its own copy** makes the file separate for this source.
- A source **From: URL** can be looked at but not changed here, because the file isn't yours. **Make a copy to edit** saves what the URL gave as an uploaded file and reads that instead (**Undo** goes back to the URL).
- Long tables show 100 rows at a time (use Next and Previous). The raw text has no limit.
- In a table, **Tab** goes into and out of the table, the arrow keys move between cells (Left and Right at the ends of the text), **Enter** goes down, and **Escape** puts the cell back.
- In a tree, Up and Down move, Right opens (or goes in), Left closes (or goes out), **Enter** or **F2** edits the row, **Delete** removes it, and **Alt+Up** and **Alt+Down** move it.
- In the form, **Tab** moves through the fields and buttons in order, each card's title is a heading with a button that opens and closes it, and every field has a real label. Nothing waits to be confirmed: each change is saved a moment after you stop typing.
- Each save leaves the earlier file on the server so Undo works. **Remove unused assets** in the Usage tab clears them.

## Shared tables
A sign-up sheet, a board, a register, a booking list: rows the people using the app add, change and take away, that everyone in the class sees. **+ Shared table** makes one. Give it its **Fields** (\`name, slot, note\`), then say:

- **Who may add**: anyone signed in, or staff only.
- **Who may change a row** and **Who may take a row away**: whoever added it (and staff), staff only, or for changing, anyone.
- **Rows each**: how many one person may have (1 for a sign-up sheet). **Slot field** and **Rows a slot**: so many per time or group.
- **At most**: the table's size, up to 2000 rows. Say on the page how many places are left; a table that quietly stops taking rows looks broken.
- **Show names**: each row carries who added it as \`row.by\`. Off, nobody's name is shown.

Its value is \`{ rows, count, max, mine }\`: repeat \`signups.rows\`, and each row says whether it's yours (\`item.mine\`). The **Add a row to a shared table**, **Change a row of a shared table** and **Take a row out of a shared table** nodes do the rest, with **Row** being \`item\` in a repeater. The server checks every rule and limit; a refusal goes on from **Not done** with \`event.problem\` (not-allowed, per-person, slot-full, full). Each class has its own rows. Share again after changing the settings. In Preview the table is kept in your browser, with you as its only person.

## The built-in context
The list always starts with **context**, a read-only source that is there without adding anything: the course and the learner (\`{context.firstName}\`, \`context.courseCode\`). Pick it to see its fields, set sample values to design with, and give different courses different starting values. See [Course and learner context](course-context).

## What may be loaded
Every data request, from a source, the **Load data** node or \`ix.loadData(name, url)\`, follows the same rules:

- Only \`http:\` and \`https:\` addresses load, plus \`blob:\` and \`data:\` addresses up to 1,000,000 characters. \`file:\`, \`javascript:\` and anything else is refused.
- Cookies and logins are sent only to the page's own site, never to another site.
- Relative addresses and the page's own site always work.
- **Allowed data hosts** (Project settings) is an optional list. Leave it empty to allow any http(s) host. Once it has entries, other sites must match one: \`api.example.com\`, \`*.example.com\` (its subdomains, not \`example.com\` itself), \`example.com:8080\` (an entry without a port matches any port), or a full origin like \`https://api.example.com\` (that scheme and port only). A redirect to a site off the list is refused too. Files uploaded to the project are not affected.

A refused request loads nothing and writes a warning to the console; in a script, \`ix.loadData\` throws.

> URLs must allow cross-origin requests (CORS) from wherever the interactive is published.`,
  },
  {
    id: 'shared-responses',
    title: 'Shared responses',
    group: 'Data',
    summary: 'Short answers people add, counted for a whole class (a word cloud, a poll) or kept for each person, switched by one setting.',
    keywords: 'shared responses class poll word cloud answers moderation blocklist blocked hide remove clear only me everyone anonymous counts course studydesk learner page add to shared responses take back',
    body: `A **Shared responses** data source holds short answers that the people playing add: the words in a word cloud, the votes in a poll, a list the whole class builds. The answers are **counted** and **anonymous**: a page gets how many people gave each answer, never who.

## Adding one
In the **Data** tab choose **+ Shared responses**. It is a data source like any other, in scope by its name (\`responses\`), so its answers can fill a list, a repeat, a chart or a [word cloud](expressions).

| In expressions | What it is |
|---|---|
| \`responses.answers\` | The counted answers, most given first: \`text\`, \`count\` and \`weight\` (the same number, so the list goes straight into \`cloud(...)\`) |
| \`responses.ready\` | True once there is somewhere that keeps the answers. Show the person's own words until then |
| \`responses.mine\` | What this person added, in order |
| \`responses.left\`, \`responses.limit\` | How many more this person may add, and the most they may |
| \`responses.people\`, \`responses.total\` | How many people have added something, and how many answers there are in all |
| \`responses.problem\` | \`blocked\` or \`full\` after an add that was refused, or empty |

Put answers in with the **Add to shared responses** node (the answer is an expression: text, or a list of texts), or \`await ix.shared.add('responses', 'sleep')\` in a script. **Take back shared responses** and \`ix.shared.withdraw(name, answer)\` take this person's own answers out again (the one named, or all of theirs); they never touch anyone else's. **Add to shared responses** continues from **Added** when something was kept and from **Not added** when nothing was (blocked, already there, over the limit, or nowhere to keep it).

## Who sees it
- **Everyone in this class**: everyone in the same course sees every answer, counted. A class is the project plus the StudyDesk course the person came from.
- **Only me**: each person only ever sees their own answers.

This is one setting on the data source, **Who sees it**. To let the same project run either way, set **Switch with** to a text variable (a choice variable named \`whoSees\` with the options *Only me* and *Everyone in this class*, say): it takes who sees from the variable's value, so one setting in the project, or a button the learner presses, flips the whole page. A variable that says Only me, alone or private keeps answers private; one that says everyone, class or shared shows them to the class. Answers kept for Only me are stored apart from the class's, so switching a project to the class later never shows anyone what they kept to themselves.

## Where it runs
The class lives on the server, and the server only knows who someone is on the **StudyDesk learner page** (**Share**, then **Link for StudyDesk**, see [Share link](export#share-link)). There each person's answers are kept under their signed-in account and course, and what the class sees **updates live**: when anyone in the course adds an answer, takes one back, or you hide, remove or clear one, the page is told and reads the new counts at once (within a second or so). The page is only ever told that something changed, never what, and it reads the answers the same way as always, so nothing new is shown to anyone. If the live link cannot be made (a busy server, a network that blocks it), or while the page is open in a background tab, it checks every **Look again** seconds instead, and carries on from there when the link comes back.

Anywhere else (an exported file, an ordinary share link, the page open on its own) there is no class. **Only me** still works, keeping the person's own answers in their browser. **Everyone in this class** answers \`ready: false\`, so the page can quietly show their own words. **Preview** pretends: the class is your sample answers plus whatever you add in the preview.

The rules are fixed when the project is shared. After you add or change a shared source, **Update to the latest version** in the Share dialog or the learner page will not know about it.

## The settings
- **Longest answer** and **Answers each**: how long an answer may be (up to 120 characters) and how many different answers one person may have in (up to 50). The same answer twice from one person counts once.
- **Show at**: an answer waits until this many people have given it, so one person's odd answer does not show on its own.
- **Blocked words**: words and phrases nobody may add. Whole words only, so blocking *ass* leaves *class* alone. Words already in stop showing as soon as they are blocked and you share again.
- **Look again**: how often the page checks for what the class has added while it is open (at least 2 seconds). On the StudyDesk learner page the live link does the work and this is only the backup, checked a sixth as often while the link is up. 0 reads once, and then the live link is not used either.
- **Poll options**: the answers a poll offers, one a line. Each is always in the list, in this order, with 0 until someone picks it, so a chart has a bar for every option from the start and keeps its shape as votes come in. Anything else people add comes after them.
- **Sample answers**: for you only. The canvas and Preview show them as a class, so a page can be laid out with nobody in it. Learners never see them.

## Moderating
Below the settings, **What the class has said** lists every answer by course, with how many people gave it and why one may not be showing (hidden by you, a blocked word, or still waiting for enough people). **Hide** keeps an answer but takes it away from the class, and **Show** brings it back. **Remove** takes it out of everyone's list (they can add it again). **Clear this course** empties the course. Only the project's **owner or a power user** sees this, since it is other people's answers; collaborators do not. It shows what the server holds, so it needs the project to be shared and to have had some answers.

## What is kept
One list of answers per person, per shared source, per project and per course, with the account that added them (never sent to anyone's page), kept until the project is deleted for good (the Bin's **Delete forever**, or after 30 days there). **Clear results** does not touch them; the moderation list does. Nothing about the person comes back in a count.

## Limits and safety
Answers are cut to the length, stripped of control and invisible characters, and a person who adds too fast is slowed (the page is told it is busy). Everything is held to what was declared when the project was shared, never to what a browser sends, and who someone is comes from their StudyDesk session.

See the **Word cloud** starter for the class cloud wired up: the same page for Only me and for the class. For a passport or badge case that several projects in a course share, one learner at a time, see [Course collections](course-collections).`,
  },
  {
    id: 'rooms',
    title: 'Rooms (a live chat for the class)',
    group: 'Data',
    summary: 'A live message list for everyone in the same class: a chat or a question wall, with who is here, made-up names and hiding by the owner.',
    keywords: 'room rooms chat message messages live class question wall discussion presence here seat name first name hide show moderate moderating blocked words send to room studydesk learner page ix.room websocket collaborators',
    body: `A **Room** data source is a live message list for the people playing the same project in the same StudyDesk course: a chat, a question wall, a place to say what they thought. A message that is sent shows on everyone's screen at once. Nobody has to refresh.

## Adding a room
In the **Data** tab choose **+ Room**. It is a data source like any other, in scope by its name (\`chat\`), so its messages can fill a [repeat](repeaters) and its count can sit in a text.

| In expressions | What it is |
|---|---|
| \`chat.messages\` | The latest messages, oldest first: \`text\`, \`seat\` (the name shown), \`at\` (the time, in milliseconds) and \`mine\` (true for the person's own) |
| \`chat.here\` | How many people are in the room right now |
| \`chat.me\` | What this person is called in the room |
| \`chat.count\` | How many messages are in the list |
| \`chat.ready\` | True once the room has answered. Show your own words until then |
| \`chat.up\` | True while the live link is up |
| \`chat.problem\` | \`blocked\`, \`empty\`, \`offline\`, \`signin\` or \`closed\` after something did not work, or empty |

Each new message, a message hidden by the owner and a change in who is here all set the value again, so a repeat over \`chat.messages\` and a text with \`{chat.here}\` in it stay up to date by themselves. **When data has loaded** fires each time too.

## Sending
- **+ When clicked… > Send a message to a room…** is the quickest way. Choose the room and the text variable the person types into (a text input bound to it, say). It writes a **Send to room** node and a second node that empties the box.
- Or add a **Send to room** node yourself. Its **Message** is an expression, usually the name of the text variable.
- Or \`await ix.room.send('chat', 'Hello')\` in a script. It resolves to true when the room took the message.

A message that is empty or has a blocked word is never sent. **Send to room** goes on from **Not sent**, and \`chat.problem\` says why. Anything over 2000 characters is cut. There is no limit on how many messages a person can send.

## Who sees what
Only people in the same project and the same course are in a room together. A person shows as a **made-up name** such as *Quiet Otter 41*, which is the same every time they are in that room and means nothing anywhere else, or as their **first name** if you choose that in **People show as**. Nobody ever sees a username, a surname or an email address.

Someone with no course (opened from outside a StudyDesk course) is not put in a room.

## Where it runs
The class lives on the server, and the server only knows who someone is on the **StudyDesk learner page** (**Share**, then **Link for StudyDesk**, see [Share link](export#share-link)). The page holds one live link for all the rooms in the project. If it drops, the page keeps trying and, once it is back, catches up on whatever it missed.

Anywhere else (an exported file, an ordinary share link, the page open on its own) there is no room: \`chat.ready\` stays false and a send says \`offline\`, so the page can quietly show something else.

**Preview** has a pretend room of its own: your sample messages, each from a different person, plus what you send, kept in this browser. Nothing leaves it.

The rules are fixed when the project is shared. After you add or change a room, **Update to the latest version** in the Share dialog or the learner page will not know about it.

## A class chat in a few steps
1. In the **Data** tab press **+ Room**. Leave the name as \`chat\`. Under **Sample messages** type a few lines, one a line, so the page has something in it while you lay it out.
2. On the page add an **Input field** (**Web** in the tool bar). In its **Variable** box press **Bind to a variable…** and make a new text variable called \`draft\`.
3. Add a button with the label **Send**. With it selected press **+ When clicked…**, choose **Send a message to a room…**, pick **chat** and **draft**, and press **Add**.
4. Add a group with one text layer in it. In the group's **Repeat (list)** section tick **Repeat the first child for each item**, set **Repeat for each** to **A formula (advanced)** with \`chat.messages\` in **Items**, and type \`{item.seat}: {item.text}\` in the text layer.
5. Add a text with \`{chat.here} here\` in it.
6. Press **Preview**. The sample messages are there, and what you send joins them.

## The settings
- **People show as**: a made-up name (the default) or their first name.
- **Messages in view**: how many of the latest messages the room holds at once, up to 300. Older ones are kept, they just leave the list.
- **Blocked words**: words and phrases nobody may send. Whole words only, so blocking *ass* leaves *class* alone. Share again for a change to reach learners.
- **Sample messages**: for you only. The canvas and Preview show them as a room full of people, so a page can be laid out with nobody in it. Learners never see them.

## Moderating a room
Below the settings, **What people have said** lists each course's latest 100 messages, newest first, with who sent each one. **Hide** takes a message out of the room for everybody, at once, and **Show** puts it back. It is kept either way.

The project's owner and anyone it is shared with as a collaborator can hide and show messages, and see who sent them. Learners only ever see the names above.

## What is kept
Every message is kept on the server, with the account that sent it (shown only to the people who can moderate), whether it is hidden or not. Deleting the project does not delete its messages.

## Limits and safety
Everything is held to what was declared when the project was shared, never to what a browser sends, and who somebody is comes from their StudyDesk session, never from the page. A message is cut to 2000 characters, stripped of control and invisible characters, and checked against the blocked words. A course can hold only so many live links at once (the same limits as live shared responses), and a page that cannot get one keeps its last messages and tries again later.`,
  },
  {
    id: 'course-collections',
    title: 'Course collections (passport stamps and badges)',
    group: 'Data',
    summary: 'Named stamps and counters that every interactive in the same StudyDesk course can read and add to, so a set of pieces can share one passport.',
    keywords: 'course collection passport stamp badge counter shared progress across projects pieces semester unlock earned add to course collection load check studydesk privacy ix.course',
    body: `A **course collection** is a passport or badge case with a name you choose. Each learner has their own copy in each course, and **every interactive that uses the same name** adds to it and reads it. A piece released in week 2 can stamp the passport, and a piece released in week 9 can see that stamp and unlock something. The pieces do not need to be in one project, or know about each other.

## Stamps and counters
- A **stamp** is a short text (up to 60 characters): \`Gold star\`, \`Week 2 done\`. A collection holds each stamp once, whatever the capitals or spacing, so adding it again changes nothing. A collection holds up to 200 stamps.
- A **counter** is a name with a number: \`quizzes\` at 3. A counter only ever goes **up**. Adding \`quizzes\` at 2 when it is already 3 leaves it at 3, and the larger number wins, not the latest. That way two pieces that both count the same thing, or one tab behind another, cannot take each other's progress back. A collection holds up to 100 counters, from 0 to a billion.
- Names (the collection's, and a counter's) ignore capitals and keep only letters, numbers, spaces, dashes and underscores. A person can keep up to 20 collections in a course.

## The nodes
- **Add a stamp to the course passport** (also called **Add to course collection**) puts a stamp in, or raises a counter. Type the **Collection** name, choose **A stamp** or **To a counter**, and type the **Name** as plain words (\`Gold star\`). Use a formula for a name that changes (\`"Level " + level\`) or for several stamps at once (a list of texts). It continues from **Added** when something was new and from **Nothing new** when it was already there, so you can say "you already have this one".
- **Load the course passport** (**Load course collection**) fetches the collection and can fill a **list variable** with the stamps and a **number variable** with how many there are. It continues from **Loaded** when there is anything in it, and from **Empty** when there is not.
- **Check the course passport** (**Check course collection**) branches on a stamp (**Has it** or **Not yet**), a counter at least a number, or both. It can write the counter's number into a variable. It uses what was fetched last, and fetches the collection first if it has not been yet.

In a script: \`await ix.course.stamp('passport', 'Gold star')\` (a text or a list of texts, resolves with how many were new), \`await ix.course.count('passport', 'quizzes', 3)\` (1 when the counter went up, otherwise 0) and \`const c = await ix.course.read('passport')\`, which gives \`{stamps, counts, course}\` (or \`null\` when nothing keeps collections here). Counter names come back in lower case.

## Where it is kept
On the **StudyDesk learner page** (**Share**, then **Link for StudyDesk**, see [Share link](export#share-link)) a collection is kept on the server under the signed-in person and the course they came from. The server works out who and which course from their session, never from anything the project sends, and a person can only ever reach their own collections. The course must be one the person is in: with no sign-in, or a sign-in that is not in a course, there is nowhere on the server to keep it.

**Preview, an export, or a link opened outside StudyDesk has no course.** There the collection is kept in **that browser only**, under its name, and shared by the projects you open in it. It works so you can build and try the passport, but a stamp earned in Preview is not in the real course, and the toolbar says **Course collections: this browser only** while a project that uses them is previewing. **Forget course collections** in Preview's toolbar empties them.

To use the same passport in several pieces, type the **same collection name** in each, and share each with its own **Link for StudyDesk**. The collection belongs to the learner and the course, not to a project, so deleting or unsharing a project does not clear it.

## Privacy
A course collection holds only the stamps and counters a project added, with the learner's StudyDesk username and course so it can be found again. It is never shown to other learners, and the project's owner does not see it in Results or Insights (it is not part of either). Do not put anything in a stamp or counter name that you would not want kept against a learner's account for the length of the course: use short, plain labels like \`Gold star\`, not what the learner typed. A learner's collections can be removed by the Toolbox's administrators on request.`,
  },
  {
    id: 'course-context',
    title: 'Course and learner context',
    group: 'Data',
    summary: 'The built-in context source (course label, first name, student or staff) and per-course variable values.',
    keywords: 'context course label code term year learner first name display name student staff studydesk per-course values offering rollover duplicate fetchactivity session greeting link value address program choices preview share',
    body: `Every project has a built-in, read-only data source called **context**. It holds the course the project is in and the person playing, so a project can greet someone by name, show the unit code, or change what it says for staff and students. You do not add it and you cannot edit it; it is always in the **Data** tab's list, first.

## What is in it
| Field | What it is |
|---|---|
| \`context.courseLabel\` | The StudyDesk course label, like \`MAT1000_26S1_ONC\` |
| \`context.courseCode\` | The label up to its first underscore, like \`MAT1000\` |
| \`context.courseName\` | The course's title |
| \`context.offering\` | The label after the code, like \`26S1_ONC\`: one run of the course |
| \`context.term\`, \`context.year\` | The study period (\`S1\`) and the year (\`2026\`) when the label has them, otherwise empty |
| \`context.lmsUrl\`, \`context.lmsName\` | The learning management system, as StudyDesk reports it |
| \`context.firstName\`, \`context.displayName\` | The learner's first name, and the name to greet them by |
| \`context.signedIn\` | Someone is signed in to StudyDesk |
| \`context.isStudent\`, \`context.isStaff\` | Signed in as a student, or signed in and not a student |

Term and year are worked out from the label as well as they can be, and are empty when the label does not say.

## Using it
Use it by name anywhere expressions go, the same as any [data source](data-sources):

- Text: \`Welcome, {context.firstName}\`. A learner with no name sees \`Welcome, \`, so word it to cope.
- [Bindings](bindings): show a layer only for staff with \`context.isStaff\`, or pick a message with \`context.courseCode == "MAT1000" ? "A" : "B"\`.
- The interaction graph: anywhere a node takes an expression, such as the **Check a condition** condition.
- Scripts: \`ix.context.firstName\`.

A variable or data source that you name \`context\` hides the built-in one, and the Data tab warns about it.

## Who is looking
An app can show more to the people who look after it, such as a results view, a moderation list or editing tools:

- \`context.isOwner\`: they own this project. \`context.isCollaborator\`: they help make it.
- \`context.canEdit\`: they may change what it shows: the owner, a collaborator, a power user, or staff with StudyDesk's editing mode on.
- \`context.isEditing\`: StudyDesk's editing mode is on for the page it's on, so editing tools can wait until someone is editing.
- \`context.groups\`: which of the suite's groups (as si-admin keeps them) they are in, out of the ones you list in **Groups it can check** in Project settings. \`context.groups.includes("tutors")\` is true for a tutor. The app never learns about any other group, and **Update** the share after changing the list.

These are worked out on the server from the person's own StudyDesk session, except \`isEditing\`, which comes from the page. They show what to show; they don't keep anything safe on their own. An admin viewing a course as a student counts as nobody special. Outside StudyDesk every one of them is false.

## Where the values come from
- **The Link for StudyDesk** fills it in from the signed in StudyDesk session. Use that link, not the plain share link, when you want it.
- **Preview and the canvas** use made-up **sample values**, which you edit in the Data tab under **context** (first name, course label and so on). The code, term and year follow the sample label. Clear a field to see the project with it blank. Sample values are for designing: they are never in an exported file or a share link.
- **Anywhere else**, such as a downloaded file or a share link opened outside StudyDesk, nobody is known: the text is empty and the flags are false.

## Per-course values
One project can serve several courses without being copied. In the **Data** tab, pick **context** and use **Per-course values**: add a row with a course label, then pick the variables that row changes and give each its value for that course.

- The label can use \`*\` for any run of characters and \`?\` for one character, and is not case sensitive: \`MAT1000_*\` is every run of MAT1000, and \`MAT1000_26S1_ONC\` is exactly one. Commas give several: \`MAT1000_*, MAT1001_*\`.
- Rows apply when the project starts on the Link for StudyDesk page, in order from the top. Every matching row applies, and a later row wins where two set the same variable. A course that matches no row gets each variable's own starting value.
- It changes the starting value only. **Start over** goes back to it. A learner's own remembered progress (variables ticked **Remember**) still wins over it, so leave **Remember** off for a variable you set per course. A value the embedding page sets itself (an input attribute) wins too.
- Preview uses the sample course, and each row says whether it matches, so you can try each course by changing the sample course label.

Results are already kept per course, so each course's learners start clean without anything here.

After changing per-course values, press **Update to the latest version** in [Share link](export#share-link) so the Link for StudyDesk plays the new version.

## Setups
One app, many setups. A card sort made once can run on a second set of cards without copying the project. Under **Setups** in the **Context** panel, **+ Add a setup** and give it:

- a **name** (\`setup.name\` in formulas),
- its own starting values for any variables (**Set a variable…**),
- its own contents for any data source: tick **Its own cards** and paste the JSON or CSV it uses instead of the file or address.

Each setup has its own link once the project is shared: the Link for StudyDesk with \`?setup=\` and the setup's id on it, which **Copy link** copies. Put that link on the course page. A setup's values win over a per-course row's, and responses say which setup they came from. Without \`?setup=\` the project plays as you made it.

## An editing mode
An app can be set up where it sits, by the people who look after it, without opening the editor. A tiles app shows pens and a plus sign to them and plain tiles to everyone else.

1. Tick **Part of the setup** (under a variable's **Options**) on what they set up: the tiles, the cards, a picture they picked with **Picture of a layer**.
2. Make a page for it and tick **Editing page** in its **Page** section. It opens instead of the start page for anyone who may edit the app (\`context.canEdit\`) while StudyDesk's editing mode is on, and nobody else can be sent to it.
3. Put a **Save** button on it that runs **Save setup**. It keeps those variables' values, for the setup the link plays, and everyone who opens it afterwards starts with them.

Only the owner, collaborators, power users and staff can save; anyone else goes on from **Not saved**. StudyDesk's editing mode decides when the editing page shows, never who may save. In Preview the saved setup is kept in your browser, to try it out.

## Values on the link
**link** sits beside context: it holds the values on the address the project was opened with, so one project can serve several programs or courses from different links. Add \`&program=GCSC\` to the end of the address in the embed code (or \`?program=GCSC\` to a link with nothing after it), and the project reads:

- Text and bindings: \`{link.program}\`, \`link.program == 'GCSC'\`.
- Scripts: \`ix.link.program\`, whether or not they run in the sandbox.

Every value is text, and a name that isn't there is empty, so give it a fallback: \`link.program || 'MSCN'\`. A name is letters, digits, \`.\`, \`_\` and \`-\` (up to 40), a value is up to 200 letters, and there are 20 at most. \`title\` and \`cdtID\` (the embed code's own), \`sessionID\`, \`ixm\` and \`lti\` are never handed on.

It works from the Link for StudyDesk and from a plain share link. To see the project with values on its address while you build it, open **Data**, pick **context**, and under **link** press **+ Add a link value**: give it a name (\`program\`) and a sample value (\`GCSC\`). The canvas and Preview then behave as if the project were opened with \`&program=GCSC\`. Sample values are for designing only: a share link, an embed or an export never carries them, and leaving a name out of the samples is how you check what the project does with no value. A project shared before 19 November 2026 needs **Update** in Share to get it.

### A variable from the link
A variable can start from a value on the link, so you don't need a script to read it. Open the variable's **Options** and type the link value's name in **Starts from the link** (\`program\`). When the link carries \`&program=GDSI\`, the variable starts as \`GDSI\`: over an embed attribute (\`input-program\`), a course row, a setup and its own starting value, and again on **Start over**. With nothing on the link, it starts as it always did.

A value saved for the learner (**Save as user data**, **Remember**) still comes back when the link names nothing, and the link wins when it does, so a link for one program always opens that program. A value that doesn't fit (a choice the variable hasn't got, text for a number) is ignored. The canvas uses the sample value from Data > context > link.

### Choices, and trying each one
Give a link value its **Choices** in the same table, with commas between them (\`MSCN, GDSI, GCSC\`). The sample then picks from them, and so do these two:

- **Preview's bar** has a field for every link value the project reads (from \`link.\` in text, bindings and formulas, and \`ix.link.\` in scripts), plus the ones in the table: a list when it has choices, otherwise a box to type in (Enter applies it). Changing one starts Preview again, opened with that value. It's for this run only: the sample in Data stays as it was, so a reviewer can try every program without changing the project.
- **Share** shows the same fields as **Open it with:** above the embed code and the share link. Pick a value and what you copy carries it (\`&program=GCSC\`). Leave it on **none** for the plain link.

Anyone can change what's on an address they open, so use a value to pick what to show, never to decide what someone may do or to set a score.

## Privacy
Only the course, the learner's first name and display name, and whether they are a student or staff go to the project. Never a username, email, student number or anything that could look a person up. Nothing from \`context\` is sent to analytics, results or diagnostics by the player or the Link for StudyDesk page. A project that records a name itself (a script saving \`ix.context.firstName\` with **Record**) is doing that on purpose, so don't.`,
  },
  {
    id: 'repeaters',
    title: 'Repeated lists',
    group: 'Data',
    summary: 'Copy a layer once per item in a list, with item and index in scope.',
    keywords: 'repeat repeater list loop for each item index grid table type my own items selection select pick one several isSelected checkbox radio selected',
    body: `A **repeater** copies one layout once for each item in a list: a row for every product, a card for every question. Add an item to the list and a new copy appears.

## Turn it on
Select a group or frame and, in its **Repeat (list)** section, tick **Repeat the first child for each item**. Its **first child** is then copied once per item in **Items**. **Repeat for each** is where the items come from. Pick one of:

- a **List** [variable](variables), so the items are the table in the Variables tab,
- a [data source](data-sources),
- **Type my own items**, which opens the same table right here, with a row for each copy and a column for each thing it holds. Nothing else needs to exist: the items live on this layer. Inside the copies use \`{item.text}\` for a column called *text*, or \`{item}\` for a plain list of words or numbers,
- **A formula (advanced)**, an expression that gives a list, like \`products.filter(p => p.inStock)\` or \`[1, 2, 3]\`. A list that is already a name or typed table is shown as one of the choices above.

![A repeater's Repeat (list) section: the first child ticked, Repeat for each set to A formula (advanced) with tips.cards in Items and currently 4 items under it, Layout Grid, Gap 16, Cols 2, Fill order Rows first and Selection None.](help/concept-repeaters-items.png)

The repeater redraws when the list changes, so a *Change a value or counter* node that adds to the list adds a row.

Inside the copies, \`item\` is the current item and \`index\` is its position, counting from 0: \`{index + 1}. {item.name} - {item.price}\`. In a text or button label inside the copies, **Insert value** lists the item's fields (read from the first item) so you can pick one instead of typing it.

## Layout
**Layout** places the copies: vertical, horizontal, grid (with columns), or none (when the frame uses [auto layout](auto-layout), which is usually best).

A grid has a **Fill** direction. *Rows first* goes across each row and then down (1 2 3 / 4 5 6 / 7). *Columns first* goes down each column and then across (1 4 7 / 2 5 / 3 6). **Cols** is still the number of columns.

## Text in the copies sizes itself
A text layer in the template set to *Auto height* or *Auto width* is measured in every copy, with the item's own words, the font and the width it has there. A long item gets a tall row and a short one a short row. Frames that hug their content (an [auto layout](auto-layout) repeater, or a card with its own layout) follow, on a page and inside a dialog, tooltip or other overlay alike. You don't need to guess a height from the number of characters.

A height or width you bind on the template layer still wins. Only copies whose text changed are measured again.

## Instances in a repeater
Instances in a repeater can take their [inputs](instances) from the item. Select the instance, open *Bindings*, add *Input <name>* and write an expression such as \`item.title\` or \`item.score * 10\`. Every copy then shows its own item's values, and follows the list when it changes.

## A list in a list
A repeater can go inside the copy of another one: groups that hold cards, a table's rows and their cells, a board's columns. Give the outer list items that have a list in them (\`{name: "Fruit", cards: ["apple", "pear"]}\`) and set the inner repeater's **Repeat for each** to \`item.cards\`. Each group then draws its own cards.

Inside the inner copies, \`item\` and \`index\` are the card and its place in its group, and \`outer.item\` and \`outer.index\` are the group. So a card can say \`{outer.item.name}: {item}\`. A click on a card gives its own place in its group as \`event.index\`.

## Dragging the copies
Tick **Reorder by dragging** and people can drag a copy to another place in the list: the others make room, and the list variable changes, so the new order is kept like any other value. From the keyboard, Space picks a copy up, the arrow keys move it and Space puts it down (Escape puts everything back).

To drag copies from one list into another, give the first a **Tag** (\`cards\`) and the second **Takes items from** \`cards\`. Two separate list variables trade items. For a card sort, keep one list of cards and show it twice: a pool repeating \`cards.filter(c => !c.group)\` and, inside a list of groups, \`cards.filter(c => c.group == outer.item.name)\`. Set **Items are in** to \`cards\` on both, **A drop writes field** \`group\`, and **To** \`outer.item.name\` on the groups (\`""\` on the pool). Dropping a card in a group writes the group's name into it, and both repeaters redraw from the one list.

**On list drop** runs after a move, with \`event.item\`, \`event.from\`, \`event.to\` and \`event.index\`.

## Long lists, and lists that load
**At a time** shows so many copies at once: as **Load more**, which adds the next lot below, or as **Pages** with Next and Previous. **Add Load more and a count** (or **Add Next, Previous and a count**) puts the buttons inside the list, already wired, with a line that says how many there are. Each button hides itself when it has nothing to do.

The layers round the copies can say where the list is at: \`{list.total}\`, \`{list.shown}\`, \`{list.from}\`, \`{list.to}\`, \`{list.page}\` and \`{list.pages}\`. Say how many there are: a list that is cut off without saying so looks finished.

**Add loading, empty and fault looks** puts three texts in the list: one shown while its data loads, one when it's empty, and one when its data couldn't be loaded. Change their words and their look as you like. A list knows its data is loading or failed when its **Repeat for each** names a data source; \`dataStatus.cards\` says the same in any formula.

## A tree that folds
Tick **Show as a tree** and the list is drawn as an outline. Each item names its parent in the **Parent field** (\`parent\`), by the parent's **Id field** (\`id\`); items with no parent are the top level. A branch opens and closes with a click, **Enter** or **Space**, and the arrow keys move round it the way the W3C tree view pattern has them: **Right** opens a branch or goes into it, **Left** closes it or goes up to its parent, **Up**, **Down**, **Home** and **End** move between the rows. A screen reader hears a tree, with each item's level and whether it's open.

In the copies, \`depth\`, \`hasChildren\` and \`isOpen\` say where each one is, for a chevron that turns (\`isOpen ? 90 : 0\`) or a line. **Open branches in** keeps the open ones in a list variable, to save or set. A course outline, a file list and a tree test are all one list with a parent field.

## Selection
Set **Selection** under the repeater to let people pick copies without any nodes:

- **One at a time** keeps one pick: choosing a copy un-chooses the others (a choose-one picker, tabs, the open section of an accordion). The variable it writes holds the copy's number from 0, or -1 for none. Tick **Click again to clear** and a second click on the picked copy picks nothing.
- **Several** switches each copy on and off (flip cards, a tick-list). The variable it writes is a *List* of the numbers picked.

![The Repeat (list) section with Selection set to Several and Remember the pick in set to flipped, and the line In the copies, isSelected is true for a picked one.](help/concept-repeaters-selection.png)

When you choose one, a box asks for a name for the variable (it suggests \`selectedIndex\` or \`selectedItems\`); you can pick another variable of the right kind later in **Remember the pick in**. It is an ordinary variable: read it in formulas and bindings, put it back to the start with *Put values back to the start*, or change it from a node.

Inside the copies, \`isSelected\` is true for a picked copy, so a binding on Fill colour can be \`isSelected ? "#ffffff" : "#1f3a68"\`. If the items are records, \`item.selected\` says the same. **By value** offers \`isSelected\` as something to base a table on, with a row for true and one for false. Outside the copies, \`index == selectedIndex\` or \`selectedItems.includes(index)\` do the same job.

A click, <kbd>Enter</kbd> or <kbd>Space</kbd> on a copy picks it, and the arrow keys, <kbd>Home</kbd> and <kbd>End</kbd> move between the copies. The copies are radio buttons (one) or checkboxes (several) and say whether they are checked to a screen reader, and the repeater is a radio group for one. If the layer you repeat already has its own **Role** or **Checked** setting, that is kept. The click is also an ordinary click, so a **When clicked or hovered** event on the same layer still runs, after the pick is written.

## Clicks and the keyboard
Clicks on a copy fire **When clicked or hovered** for the template layer with \`event.index\`, so \`products[event.index]\` is the item that was clicked. For keeping track of which were clicked, **Selection** above does it for you.

For lists a keyboard user moves through, tick **Keyboard navigation** under the repeater. One copy is the Tab stop and the arrow keys move between the rest (see [Accessibility](accessibility#keyboard-navigation)).`,
  },
  {
    id: 'checks',
    title: 'Checks',
    group: 'Data',
    summary: 'Rules the project is checked against as it runs, with the words for each one that fails.',
    keywords: 'checks check rules validate validation issues problems errors plan complete done passed failing warnings messages list',
    body: `**Checks** are rules a project is checked against while it runs: a study plan that mustn't go over 8 units a year, a form that needs an email, a build that needs every part. Each check is a formula that's true when all is well, and the words to show when it isn't. They're worked out again after every change, so the list of what's wrong is always current.

## Add one
Select nothing (or the page), open **Checks** in Properties and press its **+**.

- **Passes when**: \`sum('Year 1', 'units') <= 8\`. Give a text instead of false and the text is the message: \`sum('Year 1', 'units') <= 8 || 'Year 1 is over 8 units'\`.
- **Otherwise say**: the words when it fails, with \`{slots}\`: \`Year 1 has {sum('Year 1', 'units')} units, 8 at most.\`
- **For each** (optional): a formula giving a list, \`items('Year 1')\`. The check runs once per item, with \`item\` and \`index\`, and each failure names its item: \`Passes when\` \`item.offered.includes(item.zone)\`, **Otherwise say** \`{item.name} isn't offered in {item.zone}.\`

## Show what fails
- In any formula: \`checks.count\`, \`checks.passed\`, and \`checks.list\`, where each failure has \`check\` (its name), \`message\` and \`item\`. A repeater over \`checks.list\` with a text of \`{item.message}\` is the whole issues list.
- On a layer, the state **A check fails for it** is on while a check fails for an item of the layer's name: the red outline on a card that's in the wrong place, with no script.
- Under the checks, **Failures**, **How many** and **All pass** write them to variables too, for a **Save user data** or an **On variable change**.

Good to know: a check whose formula can't be worked out counts as failing, so a typo never makes a plan look finished. The canvas runs them on the starting values. See [Drag and drop](drag-and-drop#totals-in-any-formula) for \`count\`, \`sum\` and \`items\`.`,
  },
  {
    id: 'results',
    title: 'Results and progress',
    group: 'Getting started',
    summary: 'Report a score and completion, remember progress between visits, and see how learners did.',
    keywords: 'results score pass mark completion complete report progress remember resume start over attempts learners studydesk lms grade save load user data',
    body: `A project can report how a learner did and remember where they were, so closing the page does not lose their progress.

## Set it up
Open **Results and progress** in the Project section of the Inspector (click an empty part of the canvas).

| Setting | Meaning |
|---|---|
| Score from | **A score variable** (the default) or **Total of all questions**. The total adds up every question's points, out of the most they can score, so adding a question needs nothing else here (see [the whole quiz](question-kit#the-whole-quiz)). It shows only when the project has questions |
| Score variable | The number variable that holds the score |
| Top score | The score that counts as 100% (the default is 100). A score above it is reported as 100% |
| Pass mark | Tick it and give a percentage to report pass or fail as well as the score |
| Complete when | **Report result node only**, **Reaching a page**, **A variable turns on** (a true/false one), **Score meets the pass mark** or **A step-through page reaches its last step** (see [Steps](steps)). Completing reports the result once |
| Resume on the same page | A returning learner opens on the page they left |

Then tick **Remember** on each variable that should keep its value between visits (the Variables tab).

With **Total of all questions** there is no score variable or top score: the pass mark is a percentage of the questions' points, and Report result with its Score empty sends the total (the kit's own Report result nodes do that for you). A question marked on the server counts the mark the server keeps (its first go; with retakes the best or latest round, as set), so a practice go afterwards changes nothing.

## Report result and Start over
- **Report result** (action node) sends the result: *Complete* marks this attempt complete, *Score so far* reports the score without completing. Leave **Score** empty to use the score variable, or give an expression such as \`correct * 10\`. In scripts: \`ix.report({ completed: true, score: 7 })\`.
- **Start over** (action node, or \`ix.startOver()\`) puts every variable back to its starting value, clears remembered progress, counts a new attempt and shows the start page. Nothing after it in the same flow runs. Scripts keep their own state.
- \`ix.result\` reads the result as it stands, \`{completed, score, max, percent, passed}\`. Reading it reports nothing.

## Where it goes
The player works with no server: with nothing else around it, **Remember** keeps values in the browser and a reported result goes nowhere (the page around an iframe also receives it as a message).

Inside StudyDesk, give learners the **Link for StudyDesk** from [Share link](export#share-link) rather than the share link. It plays the same project and keeps one record per learner per course in the Toolbox's own database: completion, score, pass or fail, attempts and the remembered variables. Learners are identified by their StudyDesk session.

The same link tells the project which course it is in and the learner's first name, for [Course and learner context](course-context). It never passes a username or email, and none of it goes into results or Insights. It also counts what learners do, for [Insights](insights).

Someone opening it with no session plays as normal, and their progress stays in their own browser. Nothing is sent to the LMS gradebook yet.

A slow server is waited for: the project stays on its loading screen until the saved values arrive, however busy the StudyDesk page is. So is StudyDesk itself: the page waits to know who the learner is before it loads or saves anything, so their work is there on every load and not only the ones where StudyDesk was quick. That wait is the project's **Wait for user session before start** setting ([Project settings](project-settings)): ticked, it waits for as long as it takes; unticked, the project starts at once and a learner whose session arrives late starts from nothing that visit. If the server fails to give them back at all, the project starts from its starting values and saves nothing over what was kept, so the learner's work is there on their next visit. A save that doesn't get through is tried again.

Projects shared before 19 November 2026 gave up on a slow server after a second and a half, and could start a returning learner over with an empty plan. The Link for StudyDesk now fetches the saved values as soon as it opens, which makes that much rarer, but to fix it for good, open the project and press **Update** in [Share link](export#share-link) once.

## Save user data and Load user data
**Remember** keeps a variable's value all the time, on its own. When you'd rather choose the moment, use the two action nodes instead: **Save progress** keeps the variables you tick, as they are right then (say, when the learner presses *Submit*), and **Load saved progress** puts them back on a later visit. Put the load in **Before activity loads** so the values are in place before anything shows. *Load saved progress* goes on from **Loaded** when anything came back, and from **Nothing saved** on a first visit, so you can set up a fresh start there.

Most of the time you don't need the nodes. Tick **Save as user data** on a variable in the [Variables](variables) tab and it is loaded before the project starts and saved as it changes.

Both ways go to the same places as remembered progress. On the **Link for StudyDesk** it is one record per learner per course, kept by their StudyDesk session. With no session, or in an export, it is kept in the browser. Each save only changes the variables it names.

**Preview** keeps saved data and remembered progress too, for that project in this browser. Closing and reopening Preview is like a learner coming back. **Forget saved data** in Preview's bar starts you again as a new learner.

User data is kept apart from remembered progress and from results, so **Clear results** and **Start over** leave it alone. It goes when the project goes for good: 30 days after it's deleted, or straight away with **Delete forever**.

## See the results
**View results…** in this section, or **Results…** in Share link, shows learners, the percentage who completed and passed, the average best score and attempts, and a row per learner. The owner and people invited to collaborate can see it. **Export CSV** downloads every learner's record as a spreadsheet: username, name, course, completed, passed, attempts, best and last score and percentage, and when they were last active (the list in the dialog shows the latest 200). **Clear results** deletes every record for the project (handy after testing); only the owner can use it (collaborators see it greyed out), since it can't be undone.

## Collect responses, one row each
A score says how someone did. For what they actually did (a survey's answers, where each card went in a card sort, what they picked in a configurator) use the **Send a response** node. Its **Values** are named values, \`{ q1: answer1, mood: mood }\`, or a list of records such as \`cards.map(c => ({ card: c.name, group: c.group }))\`. **Kind of response** (\`card-sort\`, \`survey\`) keeps two kinds apart in one app.

Each response is a row in the **Responses** tab of **Results**, with when it came and the course. **Download** gives:

- **CSV**: a row per response, a column per value.
- **CSV, a row per item**: a row per record of the list in each response, the response's other values repeated on each. One row per card placed is the shape card sort analysis tools take.
- **JSON**: every response as it was sent.

Responses are kept without names to start with: each person's are under a code that is the same for them every time and says nothing about who they are, which is what a survey or a card sort usually wants. Tick **Responses with names** in Project settings, and **Update** the share, to keep names. A person can send up to 300 an hour. In Preview and a downloaded HTML file there is no server, so the browser keeps the last 200 instead.

## Good to know
- A result is what the learner's browser says. It is good for tracking progress, not for marks that must be tamper-proof, unless the questions are set to **Mark answers on the server**. Then the server marks them, keeps the tries and writes the result itself, and any result the browser reports is ignored for that project. See [Question kit](question-kit).
- The project's share link has to be on: results are only kept while it is.
- **Update to the latest version** in Share link after changing these settings, so the link plays the new version.`,
  },
  {
    id: 'insights',
    title: 'Insights: what learners did',
    group: 'Getting started',
    summary: 'See where learners go, click and struggle: pages reached, a click heat map, steps, answers to each question, what they did with every control, and your own records and events, as counts.',
    keywords: 'insights analytics records record learners activity funnel heat map heatmap clicks steps answers questions struggle csv export privacy consent studydesk send analytics event reportAnalytics beacon saved ids controls video drag drop accordion tabs dialog',
    body: `The **Insights** tab (bottom panel) answers "where do learners get stuck?" with counts. It shows nothing until learners have played the project from the **Link for StudyDesk** (see [Share link](export#share-link)) while signed in to StudyDesk.

## What you see
- **Learners, visits, clicks, answers checked.** A learner is one StudyDesk user however many times they came back. A visit is one time the page was opened.
- **Pages reached.** A bar per page, in the project's order, of how many different learners saw it, and what share of the people who reached the start page that is. A big drop between two bars is where people left, or where nothing led them on.
- **Steps reached** for each step-through page, so you can see which step people stopped at.
- **One card per question.** How many learners answered, how many checks were right, how many were right the first time, and a bar for how often each option was chosen (the right answer in green). An option nobody chose shows as zero. Typed and ordered answers are only counted as right or wrong.
- **Where learners clicked.** The buttons, links and clickable layers learners clicked most. Tick **Click heat on the canvas** to draw every click over the page you are editing: blue is a few, red is many. Clicks that land on nothing show up too, which is how you find the thing people expected to be clickable.
- **What else learners did.** Every other thing on a page that takes an action: a tick box, slider or dropdown changed (and what to), a text box changed, a layer dropped (where, and whether the zone took it), a video played, paused or watched to the end, and an accordion section, a tab or a dialog opened.
- **Your records**, from the *Record* node and \`ix.record\`.
- **Your analytics events**, from the *Send analytics* node, with how often each value came up.
- **Courses**, when the project is used in more than one.

Choose how far back to count (7 days to all time) and press **Refresh**. **Export CSV** downloads every count in a spreadsheet-friendly file.

## Your own records
Add a **Record** action node (Interactions tab) anywhere in a flow: give it a **Name** ("opened hint") and, if you like, a **Value** (an expression: a choice, a level, a score band). Insights counts how often each name happened, how many learners it happened to, and how often each value came up. In scripts: \`ix.record('chose route', 'B')\`. Names are cut at 60 characters and values at 120.

## Send analytics
The **Send analytics** node (Interactions tab, Results and data) sends a named event with a few values of your choosing: a **Name** ("finished level") and **Data**, a formula such as \`{level: level, time: seconds}\`. It goes to the same analytics as everything else, with the learner and the course on it, and Insights counts it by name.

- **Leave Saved and Not saved alone** and it joins the queue every Toolbox app reports through, which is sent every few seconds. The flow carries straight on.
- **Join something to Saved** (or **Not saved**) and it is sent at once and waited for instead. **Saved** runs once the row is kept, with \`event.ids\` and \`event.id\` to hold on to. **Not saved** runs with \`event.reason\`: nobody is signed in, it is a preview, there is no page to keep it, recording is off, or this visit has sent too many. The bottom port still continues straight away.

Use **Record** for a simple count. Use **Send analytics** when you want several values together, or need to know it arrived. In the editor's Preview nothing is sent: Saved runs with a pretend id so you can try what follows it.

## What is and is not recorded
- Automatic records: a page was shown, a click (where, and which button or link), a step was reached, a question was checked (right or wrong, which options were chosen), a control was changed, a layer was dropped, a video was played, paused or finished, and a section or dialog was opened.
- Nothing a learner types is recorded. A typed answer is only marked right or wrong, and a text box only says that it was changed.
- Insights shows counts and numbers of different learners. It never lists a learner. With only a handful of learners a count can be one person, so wait for more before drawing conclusions.
- The records go to the Toolbox's usual analytics as the learner's StudyDesk session (the same way every other toolbox item is counted), so the people who read those reports can see which user they came from. Tell learners what is counted, the way you would for any other usage statistics.
- A page load sends at most 500 records, 300 of them clicks.
- Switch recording off, or any kind of automatic record, in **Learner records** in the Project section (click an empty part of the canvas). Off means off: Record and Send analytics nodes send nothing either.
- The player on its own sends nothing anywhere. A standalone export, the editor's Preview and a plain share link keep no records. Only the Link for StudyDesk passes them on.

## Good to know
- Records are the learner's browser's word, so they are good for seeing patterns, not for proof.
- Records reach the suite analytics only when learners open the project from the **Link for StudyDesk** (see [Share link](export#share-link)), signed in to StudyDesk. Use **Record** nodes for anything of your own, and keep anything personal out of their names and values.
- A very busy project's counts cover only the most recent records. Choose a shorter period to cover all of it.
- Only the project's owner (and power users) can open Insights.
- **Update to the latest version** in Share link after changing record settings or adding Record nodes, so the link plays the new version.`,
  },
  {
    id: 'sensors',
    title: 'Microphone, camera and photos',
    group: 'Interactivity',
    summary: 'Record a voice, show the camera, take or choose a photo: declare it in Project settings, build the plain version, and know what learners are asked and what the page needs.',
    keywords: 'microphone mic camera listen live loudness meter level bands frequency bars sound lab noise micLevel micBands simulator slider webcam photo picture notebook bingo fieldwork report html download record recording voice audio video capture sensor consent permission privacy iframe allow download level speaking opt out do not use my microphone or camera accessibility alternative preview denied blocked device',
    body: `A project can listen through the learner's **microphone**, show their **camera**, or take or choose a **photo**. It never touches a device itself. The page it plays in does, behind one plain consent screen and a recording bar the project cannot hide, and tells the project only what it needs.

## Turn it on
In the Project section (click an empty part of the canvas) open **Microphone and camera** and tick what the project uses. Nothing undeclared works. Add one sentence for **What it is used for** ("record your answer to the speaking question"), and a **Longest recording** if the default (120 seconds of sound, 60 of video) is too long. The box under it shows exactly what learners are asked, made from your choices.

**Update to the latest version** in [Share link](export#share-link) after changing these: the page reads what you declared when the link was last updated, not what the project says now.

## What learners see
- **One consent screen** the first time something is used in a visit. It names what is used, what for, that recordings stay in the page on the device and are not saved on a server, and what they can do instead. Its buttons are **Continue**, **Not now** and **Do not use my microphone or camera**.
- **A recording bar** at the top centre of the page, over the project (leave a little room there), whenever a device is live, with the level, a timer and a **Stop** that always works. Recording starts only after a real tap, stops by itself at the length limit, and the device is let go the moment it ends.
- **Plain messages** when it cannot work: the browser said no, there is no device, another app is using it, or the course page does not allow it.
- **Do not use my microphone or camera** is remembered in the learner's browser. Every project then reads \`off\` and shows its plain version. Only the learner can turn it back on, from the button that stays at the bottom left. Browsers keep this per course site, so it holds for that site until they clear their data.

## Build the plain version first
Learners who cannot, or would rather not, use a microphone or camera must be able to finish. Read the state in a condition, a binding or a text layer:
- \`microphone\` and \`camera\` are \`unavailable\` (cannot, here), \`denied\` (they or their browser said no), \`ready\` or \`off\` (they chose not to use them).
- \`photos\` is the same for the photo picker.
- \`mediaMessage\` is the plain sentence to show when something is not ready.
- \`micLevel\` (0 to 1, how loud) and \`micBands\` (a list of 8 numbers, 0 to 1 each, from low to high sound) while the project is listening live, and \`listening\` (true while it is). \`recording\` is true while recording, and \`micLevel\` follows a recording too.
- \`recording\` \`recordingSeconds\`, and \`recordings.<name>.state\` (\`empty\`, \`recording\`, \`ready\`, \`playing\`), \`.seconds\` and \`.hasRecording\` for each recording, for meters, timers and buttons.

The **Accessibility** tab has a check for this. A project that uses a sensor needs a click, key or typed way to reach the same finish without it. The finish can be Report result, Go to a page, Steps, Check answer or the completion variable.

The check counts **Listen live** as a sensor node, and a node's **Could not start** output as a way on. It passes when a button or typed answer finishes without the sensor, including carrying on from **Could not start**.

If there truly cannot be an equal way (an assessment of speaking, say), say why in **No equal way to finish**. Learners are told, and the check becomes a note for you to review. The check finds that there is another way, not that it is a good one.

The **Sign practice with self-review** starter is an example: the learner can do the whole walk, and reach the summary, without ever turning the camera on.

## Listen live: the microphone as a number
Tick **Live listening** under Microphone (and **Only ever listen, never record** if that is all the project does: the page then refuses every Start recording, and the consent screen says so). A **Listen live** node turns it on and off. While it is on the microphone drives numbers you can bind anywhere: \`micLevel\` (how loud) and \`micBands\` (8 bands, log-spaced from about 80 Hz to 8 kHz: \`micBands[0]\` is a low hum, \`micBands[7]\` the highest whistle overtones), about 25 times a second. Bar heights, circle sizes, colours and shaders can read them like any variable. For example, a bar's height binding \`200 * micBands[3]\`.
- **Nothing is recorded.** The page measures the sound and throws it away; only those numbers reach the project, and a **Listening** bar says so at the top of the page, with a **Stop** that always works. Learners are asked first, on the same consent screen, and only after a tap.
- **It stops** when the learner presses Stop, the device goes away, a new page of the project opens (unless you untick **Stop when the learner leaves this page** on the node) or they leave. \`listening\` then reads false and the numbers go back to 0. **When the microphone or camera is used** with *Live listening started or stopped* fires each time (\`event.reason\` is \`started\`, \`stopped\`, \`device-lost\` or \`released\`).
- **It is a rough guide.** Phones and many laptops tidy the sound themselves (automatic gain, noise removal), so the numbers say louder or quieter and higher or lower, not decibels or exact pitch. The page asks the browser not to, and some ignore it. Do not use it for a safety measurement, and word anything about noise levels as a guide. There is no pitch tracking: the bands show where the sound is, not which note.
- **Give a way to play without it.** The loudness and frequency starters add a slider that makes the same numbers (\`simLevel\`, \`simPitch\`): show it when \`!listening\`, and bind the display to \`listening ? micLevel : simLevel\`. It also works in Preview, where a pretend microphone makes a swelling level and a moving bump of bands.
- Listening and recording share the one microphone: starting a recording ends live listening, and Listen live cannot start while a recording runs.

## Nodes
All are in the Interactions palette, and described there.
- **Listen live** (start or stop, stop when the learner leaves this page) continues from **Listening** or **Could not start**.
- **Start recording** (a name for the recording, sound or video, a longest time) continues from **Recording** or **Could not start**. A project can keep several recordings, each under its own name. Set **Do** to *Start or stop* and one button does both: pressed while that recording is going it stops it and continues from **Recorded**, otherwise it starts. **Quiet other sounds first** (on) stops Play sound sounds, recording playback and the voice before the microphone opens, so a model answer does not leak into the take.
- **Stop recording**, **Discard recording**, **Play recording** (sound plays through the project's own sound, so the viewer's sound button applies; video plays in the layer you choose) and **Download recording** (offers a file, after a tap: it is the only way a recording leaves memory).
- **Camera preview** shows the camera live in a layer's place. The page draws it over the project, so the project never sees the camera's pixels.
- **Take or choose a photo** puts a picture, scaled to at most 1600 px on the long side, into an image asset. Every image layer that uses the asset shows it. From the device's photo picker (with the front or back camera if the device offers it) or a still from the live preview. To fill a different asset for each item of a list, give **Or the asset from an expression** an asset's id or name (such as \`prompts[current].photo\`); it wins over the asset picked. Set **Do** to **Throw the photo away** to put the asset's own picture back and forget the photo.
- **Download a file** saves text you build, such as a report or a CSV, after a tap, or a picture or a PDF of a layer. It works in any project. See [Download a file](sensors#download-a-file) below.
- **Offer: do not use my microphone or camera** asks the learner, in the page's own screen, whether to stop using them for good. Put it on a "Use the keyboard instead" button. Only the learner decides.
- **When the microphone or camera is used** fires when a recording starts, a recording is ready (\`event.reason\` is \`stopped\`, \`limit\` or \`device-lost\`: the learner can press Stop on the bar too), something could not start (\`event.problem\` and \`event.message\`), the state changed, a video finished playing, a photo arrived, or live listening started or stopped.

## Download a file
**Download a file** needs no microphone or camera, so there is nothing to tick in **Microphone and camera**. The journal and workbook starters use it on a **Download as a file** button, so a learner keeps their work without an email link. A project shared before this needs **Update to the latest version**.

- With the type **Web page (.html)** it can carry pictures. Write \`[[image:id]]\` where one goes, with the id or name of an asset (a photo the learner took, or one of your own pictures).
- The learner's page swaps the mark for the picture itself, so the file is one page with its images inside and works offline. If a picture can't be found the mark is left empty, so give each image a good \`alt\`.
- Put \`html(text)\` around anything the learner typed so it can't break the page.
- A web page can be up to 16 MB, and other files up to 2 MB.
- Every web page is saved with a rule that stops it running script or loading anything when it is opened, so it is a report and nothing more.

The **Photo prompts notebook** starter builds its whole report this way, for upload to a Moodle assignment.

### A picture or a PDF of a layer
Pick **Picture of a layer (.png)** or **PDF of a layer (.pdf)** as the type and the node saves a layer as it is on screen now, or the whole page with no **Layer** chosen. A study plan's grid, a certificate, a finished drawing.

- **Footer, left** and **Footer, right** put a line at the foot, such as \`context.displayName\` and \`today("d mmmm yyyy")\`.
- A PDF is the size of the layer, or an **A4** page with the layer fitted in its margins.
- Tick **Not in downloads** (in a layer's **Layer** section) on anything that means nothing on paper, like an info button or the Download button itself, and it's left out.
- **File name** is a formula like any other: \`"Plan " + context.displayName + " " + today("dd-mm-yyyy")\`. Characters a file name can't hold, such as a colon or a slash, are replaced with a space.
- These are saved straight away, without the tap a text file asks for. Text in them is a picture, so it can't be selected or searched, and a video or an embedded page shows as an empty box.

**Picture of a layer** is the same picture as its own node. **Then** downloads it, or keeps it in a text variable: bind an image layer's picture to that variable to show it, and tick **Save as user data** on the variable to keep it for the person (pictures of up to about 1 MB).

## Try it
**Preview** has a pretend microphone and camera, because the real ones need the page the project is shared in. It makes a made-up level and short tone for a recording, a swelling level and moving bands for live listening, and a sample picture. The **Microphone and camera** menu above the preview makes it fail the ways a real one does (denied, no device, blocked by the course page, the learner chose not to use them), so you can build and check the plain version. A small "Simulated" note shows while it records. Try the real devices from the **Link for StudyDesk** on the page you will use.

## Where it works, and what it needs
- Play it from the **Link for StudyDesk** (\`/interactives/play/<token>\`). The plain share link (\`/s/<token>\`) cannot use a microphone or camera: its sandbox has no origin, and the browser refuses any device to such a page, so every node there goes down its **Could not start** output.
- The StudyDesk page that holds the link's iframe needs **allow="microphone; camera"** on that iframe, or the browser refuses the page too. Without it learners are told, in plain words, that the course page does not allow it. Tell whoever builds the page. Another learning system that launches the project over LTI 1.3 decides its own iframe attributes and may not allow it at all.
- It needs a secure page (https) and a recent Chrome, Edge, Firefox or Safari. The Moodle App and in-app browsers may not allow a microphone in an embedded page: test there before relying on it.
- Recordings and photos are kept in memory, in the page, so they are gone when the learner leaves or reloads. Say so ("download before you leave"), and offer **Download recording** or a downloaded report. Nothing is uploaded or stored on a server, and the Insights records never carry audio, video, photos or what was said. The project's own code can use a recording it plays, so do not put code you do not trust in a project that uses a microphone.
- For anything marked, use the Moodle assignment's own recording or upload: this does not submit a recording anywhere.`,
  },
  {
    id: 'public-interface',
    title: 'Public interface: inputs and outputs for developers',
    group: 'Import and export',
    summary: 'List the variables and messages a page that embeds the project may use, with descriptions; get a reference page, TypeScript definitions, player.describe() and web component options.',
    keywords: 'public interface inputs outputs host embed developer api attributes input- inputs lazy loading poster start click pause offscreen describe typescript d.ts reference page web component restrict messages ix-variable ix-message postMessage',
    body: `Someone who embeds your project should not have to read through it to find which variables and messages are meant for them. The **Public interface** tab (bottom panel) is that list.

## The list
- **Variables** are marked **Input** (the page sets it), **Output** (the page reads it) or **Both**, each with a description. They are held by the variable, not its name: rename a variable and the row says so, with **Use the new name** to accept it (the page then has to change too).
- **Messages** are the ones the project **receives** from the page (the ones *When a message arrives* nodes and \`ix.on\` handlers listen for) and the ones it **sends** (*Send message* nodes and \`ix.emit\`). Each can have a description and a payload shape: nothing, text, number, true or false, anything, or an object with named fields.
- **Add from what the project uses** finds every message in the project's flows and scripts, and the variables its flows and controls work with. A message found but not listed shows as a **+** button under the messages. Pick any other variable from **Add a variable…**.
- A row is flagged when a listed variable was renamed or deleted, or when no node or script sends or listens for a listed message.

## What you get
- **Reference page** (button in the tab, and **Export > Public interface reference**): inputs, outputs, messages, the element options and a worked embed example, as a page you can send to a developer. A \`${PACKAGE_EXTENSION}\` package of a project with a public interface also holds it as \`reference.html\`, with \`interface.d.ts\` beside it.
- **TypeScript definitions** (the **.d.ts** button, **Export > TypeScript definitions**): types for each input, output and message, and a player type whose \`setVariable\`, \`getVariable\`, \`send\` and \`on\` know your names.
- **player.describe()** returns the same list at run time: \`{ title, declared, restrictInputs, variables: [{ name, type, direction, description, initial, options }], messages: [{ name, direction, description, payload }], issues }\`.
- **Exporting asks first** when the list no longer matches the project (renamed or deleted variables, messages nothing handles), so an embed does not break without anyone knowing.

## Embedding with options
\`\`\`html
<script src="interactives-player.iife.js"></script>
<interactives-player src="quiz.ixp" style="width:800px;height:600px"
    loading="lazy" poster="quiz.jpg" pause-offscreen
    input-level="hard" input-learnername="Sam"></interactives-player>
<script>
  const el = document.querySelector('interactives-player');
  el.addEventListener('ix-variable', (e) => console.log(e.detail.name, e.detail.value)); // outputs
  el.addEventListener('ix-message', (e) => console.log(e.detail.name, e.detail.payload));
  el.addEventListener('ix-ready', () => el.player.send('addToCart', { sku: 'A1' }));
</script>
\`\`\`
- **\`input-<name>="value"\`** and a JSON **\`inputs='{"level": "hard"}'\`** attribute set variables before the first frame, and again whenever they change. Names are matched ignoring case (attribute names are lower case). Values are converted to the variable's type: a number must be a number, a choice must be one of its options, a list must be JSON. A value that does not fit is skipped with a console warning.
- **\`loading="lazy"\`**: the project is not fetched until the element is within 200 px of the viewport.
- **\`poster="image"\`**: an image shows until the project is ready (and while it waits to load).
- **\`start="click"\`**: the poster (or a plain box) with a play button, and nothing loads until it is used. \`el.start()\` does the same from script. The click also lets the browser play sound.
- **\`pause-offscreen\`**: timelines and sound pause while the element is not on screen, and carry on when it comes back.
- **\`label\`**: the play button's accessible name.
- Outputs arrive as **\`ix-variable\`** events (\`detail\` is \`{ name, value, previous }\`) and, from the single-file export inside an iframe, as \`{ source: 'interactives-variable', name, value }\` posted to the parent page. Only variables listed as outputs are announced.

## Only public inputs can be set from outside
Off by default, so embeds that already exist keep working. Turn it on and attributes on the element, and \`{ target: 'interactives', type: 'setVariable' | 'send' }\` messages from the page around an exported file, can only set the **Input** and **Both** variables and send the **Received** messages on the list. Anything else is refused with a console warning. Code that holds the player object (\`el.player.setVariable\`) is the page's own code and is not held to it.

## Good to know
- The list is documentation first. Nothing about how the project plays changes when you add to it, apart from this option.
- Message names found in scripts are only the ones written out as text (\`ix.emit('done')\`), not names built from other values. Add those by hand.
- **Update to the latest version** in Share link after changing the list, so the link plays the new version.`,
  },
  {
    id: 'project-settings',
    title: 'Project settings',
    group: 'Getting started',
    summary: 'Start page, fit, page title, fonts, live collaboration, sandbox, reduced motion and Optimise output.',
    keywords: 'settings stage shape 16:9 4:3 widescreen letterbox full screen phone sideways landscape portrait live collaboration start page fit scale page title background fonts sandbox reduced motion optimise output pictures size quality slider',
    body: `![The Project section of the Inspector, with Allowed data hosts filled in and the library and reduced motion boxes below it.](help/project-settings.png)

The **Project** section holds the settings for the whole project, not one page. Click an empty part of the canvas, or a page's name, and it shows in the Inspector, below the page's own settings.

| Setting | Meaning |
|---|---|
| Colourway | Branded starters only. The colour theme the project opens in, and whether learners can switch it. See [Branded starter packs](branded-starters#switching-colourway) |
| UniSQ look | Every other project. **Apply the UniSQ look…** adds a colourway and the branded page frame to the pages. See [Themes and colour tokens](themes#apply-the-unisq-look) |
| Name | The project's name, as on the projects page |
| Page title | The title of the browser tab for the exported page |
| Description | A note about the project, kept in the file |
| Stage shape | **Free** (each page sets its own size, the default), **16:9, widescreen** or **4:3**. With a shape, the stage keeps it the way a game does: letterboxed in any window, a StudyDesk frame of that shape, a full screen button at its top right when it's in a frame or on a phone, and a phone held upright asked to turn on its side (or **Play this way**). Pages of another shape are letterboxed inside it; 1280 x 720 is the usual size for 16:9 |
| Fit | How the page scales to the space it's given (with a **Stage shape**, always letterboxed): **Contain (letterbox)**, **Cover (crop)**, **Stretch**, **Fit width (page height follows)** or **Actual size** |
| Page background | The colour around the page in a share link, embed or downloaded page. See-through to start with, so an embed never shows a dark box while it loads and resizes |
| Hide sideways scrollbar | Off unless you tick it. When the project plays inside a frame (the Link for StudyDesk, an embedded share link or file), the page never shows a horizontal scrollbar. Opened in its own tab it scrolls as usual. Press **Update** in Share after changing it |
| Hide up-down scrollbar | On to begin with. The frame grows to fit the project, so a vertical scrollbar would only flicker on and off while it resizes. Left as it starts, it comes back if nothing sizes the frame (the project stays taller than the frame for a second), so nothing is out of reach. Ticked on purpose, it stays hidden; unticked, the page scrolls as usual. Opened in its own tab it always scrolls. Press **Update** in Share after changing it |
| Live collaboration | Off unless you turn it on. On, people who share the project see each other's cursors and changes as they happen; off, nothing extra is sent and the project is saved one person at a time. See [Live editing and saving](live-editing#live-collaboration) |
| Run scripts in the sandbox | See [Scripts](scripts) |
| Run embedded HTML in the page | Only shown while the sandbox box above is off. Lets Embed layers with HTML reach the page, for HTML you wrote and trust. See [Web elements](web-elements) |
| Allowed data hosts | Hosts that data may be loaded from, one per line (\`api.example.com\`, \`*.example.com\`). Empty allows any http(s) host. See [Data sources](data-sources#what-may-be-loaded) |
| This project is a library | Shares the pages you publish, with the project's styles and assets, as components for other projects. See [Libraries](libraries) |
| Wait for user session before start | For the Link for StudyDesk. On, the project stays on its loading screen until StudyDesk has said who the learner is, however long that takes, so their saved work is always there when it starts. Off, it starts at once with whatever is known, which suits a project that needs nothing from the learner's session. It starts ticked for a project that saves user data, remembers variables or reports a result, and unticked otherwise. Press **Update** in Share after changing it. A plain share link, an exported file and Preview have no session to wait for, so they start as usual. See [Results and progress](results) |
| Respect reduced motion | When the viewer asks for less motion, autoplaying timelines start at their end and transitions are instant |
| Depth range | How far, in pixels, a layer with a depth of 100% moves as the pointer goes from the middle of the window to its edge. It starts at 40 px. Each layer's own **Depth** is in its Inspector. See [Depth (parallax)](fill-stroke#depth-parallax) |
| Tilt moves depth layers | Off by default. On phones and tablets, layers with a depth also follow how the device is tilted. iPhones and iPads ask the viewer for permission to use the motion sensor on their first tap, never when the page loads. If they refuse, or there is no sensor, the layers follow the pointer only |
| Optimise output | On by default. Downloads and share links carry smaller copies of big pictures, and your originals stay at full size. The slider under it runs from **Smaller files** to **Better quality** (it starts at **Better quality**). **Optimise pictures now** makes the copies straight away and tells you what they save. See [Exporting](export#optimised-pictures) |
| Start page | Shown first in the player. Set it with **Make start page** on a page |

## More sections
Below those settings the Inspector has sections of their own for the project, each with its own help:
- **Captions and narration**: whether captions and descriptions start on, and whether the player shows its viewer buttons. See [Narration, captions and transcript](captions).
- **Read aloud**: **Offer read-aloud** gives every page a **Listen** button, with a **Language** and a **Button at** corner. See [Read it to me](read-aloud).
- **Results and progress**: the score, pass mark and when the project counts as complete. See [Results and progress](results).
- **Learner records**: which things the player counts for [Insights](insights).
- **Microphone and camera**: what the project may use. See [Microphone, camera and photos](sensors).
- **Credits**: whether learners get a **Credits** button, and whether exported and shared pages carry the attributions list. The entries are in the **Attributions** tab. See [Attributions and references](attributions).

## Fonts
The **Fonts** section lists the fonts the project loads. New projects start with Open Sans.

- **Add a Google font…** is a search box over every Google font. Type, then press <kbd>Enter</kbd> or click. The chips narrow it by Sans, Serif, Display, Handwriting or Mono.
- Or upload font files in the **Assets** panel.
- Choosing a font for a text layer adds it here by itself.

Fonts come from this server, which keeps a copy of each Google font the first time it is used. A lesson waits a moment for its fonts before it shows, so text never appears in one font and then changes.`,
  },

  {
    id: 'download-size',
    title: 'Download size and lite versions',
    group: 'Interactivity',
    summary: 'What each page asks a learner to download, how to show it to them, and how to offer a lesson as video, audio only and text only.',
    keywords: 'download size weight bandwidth lite low data saver metered mobile slow connection audio only text only version video size megabytes mb file size lazy loading transcript saveData lowBandwidth downloadSize fileSize',
    body: `Many learners study on mobile data or a shared connection. This page is about showing them what a lesson costs before they commit, and about offering a lighter way to take it.

## Seeing what an artboard weighs
Select a page and open **Download size** in the Inspector. The heading says what this page needs in total. Open it to see its heaviest files, and a bar for every page in the project so you can compare the versions of a lesson.

- Sizes are the ones the project already stores for each file. While [Optimise output](project-settings) is on and the lighter copy of a picture has been made, its size is used.
- A file counts once however many layers use it. A page shown inside another as an [instance](instances) counts what that page needs. A file that another page only links to with **Go to a page** belongs to that page.
- Fonts and data files load for every page, so they are listed apart and left out of each page's number.

## What the player loads, and when
The player draws one page at a time, and a page the learner has not opened asks for nothing: no pictures, no video, no sound. When they get to it, it loads everything it has. Every timeline's sound is fetched on arrival, started or not, so the first play does not wait.

- **Hidden layers still load.** A layer with Visible off is not drawn, but a video in it still starts loading (it may be carrying the sound for an audio version), and an instance layer still loads its page. To keep a version's files off the wire, put the version on its own page and go to it. Do not hide layers.
- Fonts and data sources are the project's, so they load at the start whichever page shows.
- **A single HTML file, a share link and the Link for StudyDesk carry every file inside the page.** All the versions arrive in the first download, so the choice saves memory and playing, not the download. Only a copy whose files are hosted separately loads only the chosen version. The lesson tells the learner which case they are in, with the \`assetsEmbedded\` name below.

## Showing a size to learners
These names work in any expression, text template or binding. A variable with the same name wins.
- **downloadSize("Video lesson")**: the bytes of the files that page needs. Give several names to add up what a version needs (each file once). With no name it means the page that is showing.
- **fileSize(bytes)**: a size as people say it, such as "340 KB" or "12 MB".
- **saveData**: true when the browser says the learner has turned on Data Saver.
- **connectionType**: \`4g\`, \`3g\`, \`2g\` or \`slow-2g\`, or empty. Only some browsers say; Safari and Firefox say nothing.
- **lowBandwidth**: true when Data Saver is on, or the connection is 3g or slower.
- **assetsEmbedded**: true when the files travel inside the page, as in a share link.

For example, a text layer can read \`{fileSize(downloadSize("Video lesson"))}\`. The hints are only hints: use them to mark a card, never to choose for the learner.

## The Lite lesson starter
Under **Listen, watch and capture** in the branded starter packs, **Lite lesson** is a lesson in three weights. The learner picks **Video**, **Audio only** or **Text only**, each card showing what that version weighs. The choice is a **user data** variable (\`version\`), so it comes back by itself and a returning learner goes straight to it, with **Change version** on every page to come back. On a slow connection or with Data Saver on, the lighter card is marked **Suggested for your connection**; nothing is chosen for them.

All three versions show one transcript, kept in the **transcript** variable, so they cannot drift apart, and all three finish on the same **Done** page, which is the project's completion point, so the result is recorded the same whichever version was used. Text only loads no video and no sound. Audio only loads no video: it is a Video layer holding the soundtrack, with a poster picture that shows the whole time and the captions as its transcript.

What the starter cannot do for you is make the three versions. The soundtrack must make sense with no picture: "as you can see here" fails for someone who is only listening. Keep the transcript and the key images in step with the video when you change it.

## Good to know
- Test the lighter versions on a throttled connection in your browser's developer tools before you tell anyone they are light.
- If you rename a version's page, change its name in the size line on the Choose page.`,
  },

  // ---------------------------------------------------------------- import/export
  {
    id: 'import',
    title: 'Importing Lottie, Rive (.riv and .rev), Photoshop, Illustrator, PDF, AutoCAD, VectorCraft, PhotoCraft, PowerPoint and SVG',
    group: 'Import and export',
    summary: 'Bring in Lottie JSON / dotLottie, Rive .riv and Rive editor .rev files, Photoshop .psd files, Illustrator .ai files, PDFs, AutoCAD DXF (and what to do with DWG), VectorCraft .vectorcraft and PhotoCraft .pcraft files, PowerPoint .pptx slides, SVG and project packages.',
    keywords: 'import powerpoint pptx slides deck presentation slide show vectorcraft drawcraft photocraft pcraft lottie dotlottie rive riv rev editor project backup svg after effects bodymovin convert photoshop psd layers illustrator ai pdf autocad cad dxf dwg drawing plan layers artboards vector link linked embed watch reimport re-import update new version source file changes reconnect',
    body: `| File | Becomes | Update from file |
|---|---|---|
| Lottie (\`.json\`, \`.lottie\`) | A page and a timeline | No |
| Rive (\`.riv\`) | A page for each Rive artboard, with timelines, state machines and bindings | No |
| Rive editor project (\`.rev\`) | The same, plus the layer names and the artboards a \`.riv\` export leaves out | No |
| Photoshop (\`.psd\`) | A page of layers, with editable text | Yes |
| Illustrator (\`.ai\`) and PDF | A page for each artboard or PDF page, as vector art | Yes |
| AutoCAD (\`.dxf\`) | A page with a group per CAD layer (\`.dwg\` must be saved as DXF first) | Yes |
| VectorCraft, PhotoCraft | Pages of layers | Yes |
| PowerPoint (\`.pptx\`) | A page for each slide, with editable text, pictures and shapes | Yes |
| SVG | A group of editable shapes | No |

**Update from file** is the last column: for those files you can bring in a newer version later without losing your edits. See [Updating a design file](import#updating-a-design-file).

New to this? [Tutorial 4](tutorial-import-design) walks through an import step by step.

## Ways to bring a file in
- **+ Import file as page** at the bottom of the **Layers** panel adds pages to the open project. It takes Lottie, Rive (\`.riv\` or \`.rev\`), Photoshop, Illustrator, PDF, AutoCAD (\`.dxf\`), VectorCraft, PhotoCraft and PowerPoint files.
- **Import** on the projects page makes a **new project** from the file.
- A \`.psd\`, \`.ai\`, \`.pdf\` or \`.dxf\` file dropped on the canvas also becomes new pages.
- An SVG file dropped on the canvas, pasted, or picked with the **Image** tool becomes a group of shapes (see [SVG](import#svg)).

After an import, a report lists anything that couldn't be carried over exactly (see [The import report](import#the-import-report)).

## Lottie (.json, .lottie)
Shape layers, groups, fills, strokes, gradients (with their exact start and end points, centre and radius, see [exact gradient points](fill-stroke#exact-gradient-points); they are written out the same way), transforms, trim paths and keyframes with easing become layers and a timeline. Text animators with range selectors become [text modifiers](text-modifiers). Expressions, layer masks, track mattes, layer effects, skew and time remapping are not carried over, and the import report lists what was dropped.

## Rive (.riv)
![A Rive file after import: each Rive artboard is a page, with its animations as timelines and its state machine as interactions.](help/rive-import-result.png)

Each Rive artboard becomes a page. In this section, "artboard" means Rive's own artboard.

What comes across: shapes, paths, fills, strokes, gradients, images, text, timelines, nested artboards (as [instances](instances)), layouts (as [auto layout](auto-layout)) and state machines (as interactions). Shape morphing (animated path points), holes, clipping shapes (a clip shape that follows another shape keeps following it) and the translation, rotation, scale, transform and follow path constraints (with factors, limits and local space) are carried over, and so are bones, skins (weights), image meshes, and IK and distance constraints (see [Bones and skinning](bones)); other constraints are not.

### Transitions and blending
A transition's blend time becomes a **Blend in** on the next state's *Play or stop an animation* or *Start a blend* (a percentage of the old animation is converted to milliseconds, disabled transitions are skipped), with its mix curve as the blend easing, the state left running on under it (or frozen, for *pause on exit*) and *early exit* as *Can be left early*; a state that is being mixed into cannot be left until the mix is done, unless that allows it (a trigger pressed meanwhile is lost, as in Rive).

An exit time becomes a **Wait for time in timeline**. Transitions out of one state that carry different random weights become one **Random** node (up to six; a weight of 0 is never picked). Transitions from the Any state are not held up by a mix in progress.

### Layout, strokes and text
Layout padding, margins and gaps given as percentages stay percentages (a share of the width of the layout around them, the way Rive does it, so they follow the layout when it is resized), and absolute insets given as percentages are worked out against the layout's size (and fixed at the file's size); a layout's border widths take room inside it like padding, auto margins push a layer to the end, and a gap between wrapped lines keeps its own value.

Rectangles and layouts with a different radius on each corner keep them, and dash lengths given as a share of the outline become pixels (fixed at the file's size). A fill and a stroke that Rive draws in a mixed order keep that [paint order](fill-stroke#paint-order).

A text box's vertical alignment, overflow (clip, ellipsis) and no-wrap come in; paragraph spacing comes in too (as the layer's *Paragraph spacing*); shrink-to-fit does not.

Rive centres a stroke on its outline, so a stroked rectangle or ellipse comes in a stroke-width bigger to keep the same outer edge.

### When state machine flows start
State machine layers that start an animation from any state with nothing to wait for (the looping animations of an icon) start when the artboard does. A transition that has an exit time at the end of the animation and also conditions is taken as soon as both hold, even when the conditions come true long after the animation finished (a splash that plays once and waits for a button); with no exit time and nothing to wait for it is taken the moment the state is entered.

An entry transition that has conditions leaves the layer idle until they hold.

### Actions, links and pointer handling
Actions on a state or a transition (set a view model property when it is entered, left, started or finished) become *Change a value or counter* nodes in the state's flow, next to the ones for Rive events. A layer's open-link event does not fire when the artboard starts, and one link is not opened twice within two seconds. Listeners on a nested artboard (the buttons of a layout built from several artboards) change the shared view model variables the main artboard's state machine reads.

In play, an imported Rive artboard lets the pointer through every layer except the ones its listeners name, so a hidden panel or a picture on top of a button does not stop its click, as in Rive.

### Listeners and keyboard
Rive **listeners** import as events: pointer enter, exit, press, release, click, move and drag as *When clicked or hovered*, **keyboard listeners** as *When a key is pressed* (the key, its modifiers, and the down, repeat and up phases; the key codes are the ones Rive uses, so letters, digits, arrows, function and numpad keys all map), and **focus** and **blur** listeners as *When a layer is focused*, with Rive's focus actions as *Focus layer* (focus traversal actions are not imported).

A keyboard listener on a layer imports with *Only while this layer has focus* set to it, so it hears the key only while that layer (or one inside it) has the focus, as in Rive; one on the artboard reacts wherever the focus is.

Rive has no scroll-wheel listener, so there is nothing to import there; gamepad, text input and semantic listeners are listed in the report.

### Nested artboards and 9-slice images
**Nested artboards** keep their starting inputs, and what Rive does to their inputs comes in too: a listener action that sets a nested number or bool or fires a nested trigger becomes *Give an embedded page a value* or *Trigger something in an embedded page* (a nested bool that Rive toggles flips what it is now: the instance's input is read back with \`instanceInput()\`).

Keys on a nested bool or trigger in an animation become [timeline markers](timelines) (named like *Badge: flag = true*) with a *When an animation reaches a marker* flow, and a nested number animated between keys becomes a track on the instance's input (*Input level*), so it tweens (see [instances](instances)).

A **9-slice image** (an image with slice axes) imports with its insets, and tile modes become **Fill edges**; Rive scales such an image to resize it, so the box is resized here and the corners keep their size (when the scale is animated the scale is kept instead). N-sliced groups, which resize a group's shapes, import as plain groups.

### How pointer listeners are tested
Rive pointer listeners are tested **by shape**, the way the Rive runtime does it: a listener's target is under the pointer where the shapes inside it cover (their fill, whatever its colour or opacity, not their stroke and not the box around them), and every target is tested on its own, so regions that overlap are all hovered. Targets entered at the same moment act from the front of the layers to the back, so the one lowest in the layers has the last word (that is what Rive answers at an overlap).

Layers that are not shown (a [solo](groups-frames) that has moved on) are not in the way. A state's animation that has played out keeps its last pose while the machine stays in that state, over the layers before it, as in Rive (it matters when a later layer holds a region view that an earlier layer's hover exit would otherwise put away). Re-import a Rive file made before this to get it.

### Events
Rive **events** become messages: a *Send message* node with the event's name, and its custom properties as the payload (an object, e.g. \`event.payload.power\`). An event keyed on an animation becomes a [timeline marker](timelines) with a *When an animation reaches a marker* node; events fired by listeners and by states or transitions (at their start or end) become *Send message* nodes in those flows, and Rive event listeners become *When a message arrives* nodes.

An **audio event** also plays its embedded sound (a *Play sound* node, with the audio stored as a project asset), and an **open URL event** also opens its link (an *Open a web address* node). Audio that is hosted on Rive's CDN instead of embedded is skipped, and the import report says so.

### Gradients and text boxes
Rive **gradients** keep their exact start and end points (a radial one its centre and radius), moved into the layer's box, so they land where Rive draws them and stay put when the layer is resized; keys on the points and on the stops' colours and positions become timeline tracks (see [exact gradient points](fill-stroke#exact-gradient-points)).

**Text** boxes can animate their height and origin: a fixed-size text box keeps its top left where Rive keeps it while its height or origin is keyed (lines that no longer fit are clipped or cut with an ellipsis as the box shrinks, and the vertical alignment follows the box), while the height of auto-width and auto-height text is worked out from its text, as in Rive, and its keys are ignored.

### View models and data binds
Rive **view models** become shared [variables](variables): numbers, true/false, text, colours, triggers (a count that goes up when it fires) and enums (a *Choice* with the enum's options), and a list property becomes a *List* of the first items' values. Transitions and listeners that read or write them keep working.

**Data binds on layers** (a view model value driving a layer's position, rotation, scale, opacity, text, fill or stroke colour, stroke width and so on) become [bindings](bindings), with the bind's converters (to text with decimals, rounding, boolean negate, range mapper, add, subtract, multiply, divide, to number, string pad and trim, formulas that are plain arithmetic) as converters. Two-way and to-source binds are brought in one way only (value to layer), and interpolating converters apply instantly.

### Joysticks
Rive **joysticks** become [joysticks](joysticks): a joystick that has a handle layer gets that layer and its rectangle as the **Handle** and **Area**, so the timelines follow where the handle sits (inverted axes are turned round, and a joystick without a handle keeps its set position). A *listener action that aligns a layer to the pointer* (what moves a joystick handle on drag) becomes *Change a layer's setting* nodes that set the layer's x and y from the pointer. Keys that move a joystick's own x and y are not imported.

### Masks, text modifiers, scrolling and lists
Rive **layer masks** become [masks](groups-frames#masks): the masked layer goes in a group with a masking copy of the source layer (a shape, a group of shapes, an image) in front of it, and the source itself is hidden unless the mask says it keeps drawing. Inverted, luminance and inverted luminance masks keep their mode (see *Mask mode* in [Groups and frames](groups-frames#masks)); custom bounds and the mask resolution are ignored, and the report lists those.

Rive **text modifiers** become [text modifiers](text-modifiers): each range of a group is one modifier, with the group's move, turn, scale and fade (the units are letters, words or lines, ranges by percent or by index, with the offset, strength and falloff) and keys on a range or group follow onto it. Falloffs import as the *Falloff* shape, which matches Rive letter for letter (it was measured against Rive's own runtime), and ranges that combine by subtracting, multiplying, min or max, ranges limited to one text run, text follow path and per-letter variable font axes are not imported; the report lists them.

Rive **scroll constraints** make the layout a scrollable [frame](groups-frames) in the direction they scroll, and the browser scrolls it. Elastic bounce and momentum, snapping, endless and virtualised lists, drag speed and a starting offset are not imported, and neither are scroll bars (the browser draws its own). A scroll constraint the viewer cannot drag is skipped.

Rive **artboard component lists** (lists that show an artboard for each item) become a frame that repeats an [instance](instances) of the item artboard once per item of the list [variable](variables), laid out along the parent's direction with its gap. Each item shows its own values: the properties of the item's view model that the item artboard reads become that instance's inputs, bound to the matching fields of the item (*Input title* bound to \`item.title\`; nested view models as \`item.style.color\`), and those variables are one per instance rather than shared. A list that shows different artboards for different kinds of items shows the first, and a list without a list property or an item artboard is skipped.


## Rive editor project (.rev)
A \`.rev\` is the file the Rive editor itself saves (the project or a backup of it), as opposed to the \`.riv\` it exports for playing. It opens through the same import as a \`.riv\`, so everything above applies, and an artboard comes out the same as the one from the \`.riv\` exported from that project. What the editor file adds:

- **Layer names.** An export strips the names of everything but artboards, animations and state machines; the editor file still has them, so layers keep names like *Hover* or *Shape 7* instead of *Group*.
- **Artboards the export leaves out.** Every artboard in the project comes in, in the order the file has them, with the project's default artboard first.
- Only fonts, images and sounds something uses come in; the editor also keeps the files it was given and never used.

The editor's own organisation (folders, the original SVG files that were imported, the position of states in the state machine graph, built-in enum tables) is skipped. Nothing about the format is published, so the reader was written from real files: if a \`.rev\` holds something it does not understand, the report says so and carries on with the rest, and a file it cannot read at all fails with a message. Export a \`.riv\` from the Rive editor and import that if it does.

## Photoshop (.psd)
![A Photoshop file after import: layers, a live text layer, and hidden layers kept hidden.](help/psd-import-result.png)

The document becomes a page of the same size. Every pixel layer becomes an image layer (stored as a PNG asset) at its position, folders become groups, and the layer name, visibility, opacity (including fill opacity) and blend modes carry over: normal, dissolve, multiply, screen, overlay, soft light, hard light, darken, lighten, color dodge, color burn, linear dodge (add), difference, exclusion, hue, saturation, color and luminosity.

Modes a browser can't draw come in as the nearest one there is, and the report lists them: linear burn as multiply, darker color as darken, lighter color as lighten, vivid, linear and pin light and hard mix as hard light, and divide as color dodge.

8 and 16 bit RGB and grayscale files import as layers. Indexed colour and CMYK files (and files with no layers) import as one flattened picture, and 32 bit, bitmap, Lab, duotone and multichannel files are not supported. Layers with nothing in them are skipped without comment.

**Text layers** become real, editable text layers: the text, font, size, colour, alignment, line height, letter spacing (tracking) and bold, italic, underline and strikethrough, with a style run for each stretch that differs (so a heading with one red word stays one layer). Photoshop stores a font as a PostScript name such as \`Montserrat-SemiBold\`; the importer turns it into a family and weight. Families that are Google fonts are added to the project's fonts so they load; any other font keeps its name and shows only where that font is installed, so check the font field in the inspector. Point text (a click on the canvas) becomes a box that does not wrap, paragraph text (a dragged box) keeps its width and height. Text with a layer mask stays real text, with the mask over it. Only text Photoshop warps, sets vertically or stores in a way the importer can't read stays a picture of its pixels. That layer is named after the text with **(text as picture)**, shows with the picture icon in the Layers panel (real text has the **T**), and the import report lists it by name with the reason, so you know which ones to retype.

**Clipping groups.** In Photoshop a layer set to *Create clipping mask* only shows inside the layer below it. Each such base and its clipped layers become a group named after the base with "(clipped)" added: the base, then a copy of the base used as a [mask](groups-frames#masks) (a picture masks by its transparency), then the clipped layers. The group carries the base's opacity and blend mode. Move or resize the base and its mask copy together, or delete the mask copy to stop the clipping.

**Masks.** A layer's pixel mask is baked into the layer's transparency. A folder's pixel mask becomes a mask picture placed over the folder, inside a wrapper group. A vector mask becomes a path layer used as a mask, in a group with the layer (edit the path to reshape the cut-out); the outline of a shape layer is not a mask and is left alone.

Not carried over, and listed in the report: layer styles and effects (shadows, strokes, glows), adjustment layers, smart-object filters, the subtract blend mode (it imports as normal), and layer comps. Each layer is stored at its full size, so a large document with many layers makes a big project.

## Illustrator (.ai) and PDF
Illustrator saves a PDF inside its files when **Create PDF Compatible File** is ticked in the save options (it is by default). The importer reads that PDF, so a \`.ai\` file saved without it can't be imported: you'll see "Save the file with 'Create PDF Compatible File' ticked", and re-saving from Illustrator fixes it. Ordinary \`.pdf\` files import the same way.

Every PDF page, and every Illustrator artboard, becomes a page of the same size (the trim box when the file has one), laid out side by side. A file with one gives a page named after the file. With several, each is named *file / Artboard 2* and so on.

What you get is editable vector art:

- **Paths** become path layers, with fills, strokes (width, caps, joins, dashes) and even-odd fills. The positions and any scaling or rotation are applied to the points, so every shape sits where it was.
- **Colours** in grayscale, RGB, CMYK, spot (separation) and indexed spaces; CMYK is converted with an approximation, so print colours can look a little different on screen.
- **Gradients**: linear and radial gradients (axial and radial shadings) become linear and radial fills. A radial gradient is centred on its shape.
- **Clipping** becomes a [mask](groups-frames#masks): a group holding a path used as a mask in front of the layers it clips. Clips that cover everything inside them are dropped.
- **Opacity** (fill and stroke) and these blend modes: multiply, screen, overlay, soft light, hard light, darken, lighten, color dodge, color burn, difference, exclusion, hue, saturation, color and luminosity.
- **Text** becomes text layers with the font name, size and colour. Pieces on one baseline join into one layer, and following lines in the same style become one multi-line layer. Fonts are matched by name, so install or [choose](text) the real font if it isn't available. Text that has no Unicode mapping in the file may show wrong characters.
- **Pictures** become image layers (PNG assets, or the original JPEG), with soft masks as transparency and stencil masks in the fill colour.
- **Layers**: Illustrator's layers become groups with the layer's name, and hidden layers stay hidden.

Not carried over, and listed in the report: pattern fills, gradient meshes, opacity masks, blend modes outside the list, live effects (the PDF holds what they produced, as paths or pictures), overprint, Type 3 fonts, JPEG 2000 and fax pictures, and encrypted files. Artboard names can't be read from the file, so they are numbered.

## AutoCAD (.dxf, and .dwg)
![An AutoCAD drawing after import: lines, a hatch and text as editable layers.](help/dxf-import-result.png)

A **DXF** file becomes one page of editable vector layers, named after the file. ASCII and binary DXF both work. Only the **model space** is imported; paper space layouts (sheets) are skipped and reported. If the file has nothing in the model space, its paper space is imported instead.

- **Fitting.** The drawing is scaled evenly, with the y axis flipped (CAD has y up), so its longest side is 1600 px, plus a 20 px margin. The report tells you the scale ("1 px = 5 mm") from the file's drawing units. Objects on layers that are off or frozen don't count when fitting. If a stray object far from the drawing would shrink it, the page shows the extents saved in the file instead and says so.
- **Layers.** Each DXF layer becomes a group with the layer's name, in the file's order. Layers that are off or frozen are imported hidden, so you can show them again. A layer with hundreds of plain lines has them merged into a few path layers (per colour, width and dash) to keep the project light.
- **Shapes.** Lines, polylines (with arc segments), circles, arcs, ellipses, splines (as cubic curves), points, solids, 3D faces (outline only) and leaders become path layers. Hatches become filled paths with their holes (even-odd), and gradient hatches become a two colour gradient.
- **Blocks.** Block inserts are expanded in place, including nested blocks, scale, rotation, mirroring and row / column arrays. Layer 0 and BYBLOCK properties follow the insert. Dimensions are drawn from the shapes AutoCAD saved with them. Attributes become text.
- **Text.** TEXT and MTEXT become text layers with their height, rotation and alignment. Formatting codes are removed and stacked fractions become *a/b*. CAD fonts aren't in the file as real fonts, so the text uses the default font and the box is an estimate: check long labels.
- **Colours.** AutoCAD colour numbers, BYLAYER, BYBLOCK and true colours all work. White (and AutoCAD's colour 7) is drawn **black**, because the page is white.
- **Line weights and linetypes.** CAD lines are thin, so lines without a weight are 1 px; a weight of 0.25 mm is 1 px, 0.5 mm is 2 px, 1 mm is 4 px (up to 14 px). Linetypes (dashed, dotted, ...) become dash patterns, scaled by the file's linetype scale.

Not carried over, and listed in the report: hatch pattern lines (a pattern hatch is a light tint of its colour), images, 3D solids and surfaces, multileaders, external references, infinite lines, mesh surfaces and proxy objects.

**DWG files** (the AutoCAD drawing format itself) can't be read directly: you'll see "DWG version AC1032 (AutoCAD 2018 and later): save it as DXF from your CAD program". In AutoCAD, BricsCAD, DraftSight, LibreCAD and similar, use **File > Save As > DXF** (any version; R2000 or later keeps the most) and import that file. Like Photoshop and Illustrator files, a DXF can be updated later with **Update from file…**.

## VectorCraft (.vectorcraft)
A VectorCraft file (and the older \`.drawcraft\` name) is read as editable vector art. Each artboard in the file becomes a page (one is named after the file, several are named *file - Artboard name*), holding the artwork that touches it.

- **Layers and groups** become groups with the same name; hidden stays hidden, and opacity and these blend modes are kept: multiply, screen, overlay, soft light, hard light, darken, lighten, color dodge, color burn, linear dodge, difference, exclusion, hue, saturation, color and luminosity. A clip group or clipped layer becomes a [mask](groups-frames#masks) in front of what it clips.
- **Paths and compound paths** become path layers. Solid, linear and radial gradient fills and strokes (width, caps, joins, dashes) are kept, and an object with several fills or strokes becomes a group with one path layer for each. CMYK, gray and Lab colours are converted to RGB with a simple formula, so print colours can look a little different.
- **Live objects**: shapes keep their outline, symbols are placed as copies, Repeat objects (radial, grid, mirror) become copies, and a Blend between two paths with the same points gets its steps. Envelope distortions are not applied: the art stays undistorted. Gradient meshes become flat patches.
- **Text** becomes text layers (font, size, colour, tracking, leading, alignment and style runs). Fonts are matched by name, so check the font field when a family is not one of the Google fonts.
- **Pictures** become image layers. A picture linked to a file on disk comes across only when VectorCraft saved its preview in the file.
- **Effects**: drop shadow and outer glow become the layer's shadow, and Gaussian blur its blur.

Not carried over, and listed in the report: opacity masks, pattern fills, brushes and variable-width strokes, arrowheads, inside and outside stroke alignment, type on a path, other live effects, placed documents, and blend modes outside the list.

## PhotoCraft (.pcraft)
A PhotoCraft file is read like a Photoshop file: pixel layers become image layers (PNG assets), folders become groups, and an artboard folder becomes a page.

- Opacity (times fill opacity), blend modes, visibility, **clipping layers** (as in Photoshop: a group with a copy of the base used as a mask), layer masks (baked into the pixels, or a mask picture for text, shapes and folders) and vector masks (a path used as a mask).
- **Text** becomes text layers: font, size, colour, tracking, leading, alignment and style runs. Warped, vertical and on-a-path text keeps its rendered pixels.
- **Shape layers** become path layers with fill, gradient and stroke; **fill layers** become a rectangle over the canvas. Smart objects use their rendered pixels.
- A drop shadow becomes the layer's shadow.

Not carried over, and listed in the report: adjustment layers, other layer styles, pattern fills, blend modes outside the list, and mask feather. A file that is a folder rather than a ZIP archive has to be zipped first. If nothing can be rebuilt, the flattened picture saved in the file is imported instead.

## PowerPoint (.pptx)
Each slide becomes a page, the size of the slide, named after the file and the slide number. Older \`.ppt\` files have to be saved as \`.pptx\` in PowerPoint first.

- **Text** becomes text layers: font, size, bold, italic, underline, strike, capitals, colour, letter spacing, alignment, line and paragraph spacing, vertical anchor and the box's padding. Placeholders (titles, body text) take their position and look from the slide's layout and master when the slide doesn't set them. Bullets and numbers are typed in as characters, and a layer has one alignment, so a text box with mixed alignment takes the first paragraph's.
- **Pictures** become image layers (assets of the project), with any crop kept as a clipped frame and the alt text as the layer's label. Pictures that are only linked, or saved as EMF, WMF or TIFF, are skipped.
- **Shapes**: rectangles, rounded rectangles, ellipses, triangles, diamonds, regular polygons, stars, lines and freeform paths, with solid, gradient or picture fill, outline (width, dash, cap) and drop shadow. A shape with text becomes a group of the shape and its text. Other preset shapes (arrows, callouts, ...) are drawn as rectangles.
- **Groups** keep their position, size, rotation and flip. **Backgrounds** (colour, gradient or picture) come from the slide, its layout or its master, and the logos and other decoration the layout and master draw come across as locked layers named *Master: ...* and *Layout: ...*.

Not carried over, and listed in the report with the slides they were on: charts, SmartArt, tables, embedded objects, audio and video (the poster picture is kept), animations, slide transitions, speaker notes, arrowheads, glow and other effects, and vertical text. The result is a starting point to design from rather than a copy of the deck: for the exact look of a slide, save the deck as PDF and import that instead.

## SVG
Drop an SVG file on the canvas, paste it, or pick it with the **Image** tool. It becomes a group of editable vector layers: shapes and paths (with their transforms applied), groups, solid and gradient fills, strokes and dashes, and simple text. Masks, filters, patterns and embedded images are listed as not carried over.

## Updating a design file
A Photoshop, Illustrator, PDF, AutoCAD (DXF), VectorCraft, PhotoCraft or PowerPoint file is copied into the project when you import it, and its pages remember which file they came from. When the designer saves a new version, bring it in with **Update from file…**:
- Select one of its pages: the Properties panel's **Source file** section says **From Poster.psd (Photoshop, updated 2 h ago)** and has **Update from file…**.
- Or open the **Assets** panel: **Design files** at the top lists each file with **Update…**.

Pick the new version (it can have a new name; the pages then say they came from that one). The editor can't notice a file changing on your computer by itself, since it runs in a web page, so updating is always this one step.

How a re-import merges (your edits are kept):
- Layers are matched by name (in the same folder, the nth layer of a repeated name), and a layer renamed in the file is recognised by its picture or text and position.
- A property (position, size, opacity, visibility, text, style, ...) the file changed is updated **unless you changed it too**: what you edited stays. Pictures that changed in the file are replaced; one you swapped for another picture stays.
- New layers in the file appear in their place in the layer order. Layers you added yourself, and all timelines, interactions and bindings, are left alone.
- A layer the file no longer has is removed. If you gave it keys, interactions or bindings it stays instead, hidden, and is renamed "(removed from file)", so nothing you built is lost. A layer you deleted here stays deleted.
- One undo step undoes a whole re-import. Pictures the file no longer uses are kept in the project (so undo can bring them back); they show as unused in the Usage tab, and **Remove unused assets** deletes them. A message says what happened ("Poster.psd updated: 3 layers changed, 1 added").

**Forget source file**, under the button, drops the connection: the layers stay as they are and **Update from file** goes away.

Pages that were *linked* to a file on disk before (an older way of doing this, in Chrome and Edge only) keep **Re-import now** and **Watch for changes** beside **Update from file…** in the browser that linked them.

## The import report
After an import, a report lists anything that couldn't be carried over exactly. It is the whole list: nothing is skipped without a note. Press the **×** to close it.

![An import report for a DXF file.](help/import-report-dxf.png)`,
  },
  {
    id: 'export',
    title: 'Exporting',
    group: 'Import and export',
    summary: 'Single HTML file, project package, JSON, Lottie, PNG, SVG, video, GIF and PNG frames.',
    keywords: 'embed code iframe staffdesk open site export download html single file package ixp json lottie png svg image publish video mp4 webm gif frames sequence zip animation record',
    body: `**Export** in the top bar:

| Export | Gives you |
|---|---|
| Single HTML file | One file with the player, the project and every asset. Upload or embed it anywhere. See [About the single HTML file](export#about-the-single-html-file) |
| Project package (${PACKAGE_EXTENSION}) | The whole project with assets at full size, to re-import or play with the player library |
| Project JSON | The document only, without asset files |
| Public interface reference…, TypeScript definitions (.d.ts) | What a page that embeds the project can set, read and hear, as a reference page and typed names. See [Public interface](public-interface). These three exports ask first when the list no longer matches the project |
| Lottie JSON (this artboard), dotLottie (this artboard) | The open page's shapes and timeline, for Lottie players (no interactivity). A report lists what couldn't be written |
| PNG image (this artboard), PNG image, 1× | The open page as a picture, at 2× or at actual size, at the timeline's playhead |
| SVG image (this artboard) | The open page as an SVG file that scales cleanly. It uses HTML inside the SVG for text and web elements, so it opens in browsers but not in every drawing program |
| Video, GIF or frames… | One timeline of the open page as an MP4 or WebM video, an animated GIF, or a ZIP of PNG pictures, one per frame (below) |

Sharing is on its own button, **Share**, next to Export (below). Export only makes files, so the first line of the Export menu, **Want a link instead of a file?**, opens **Share…**, which asks **Where will people use it?** and gives you the link or code to copy.

The files are named after the project (and the page, for pictures, Lottie and video).

## About the single HTML file
- Big pictures go in as their [optimised copies](export#optimised-pictures).
- Every file is inside it, so a lesson offered in lighter versions still sends all of them in the first download. See [Download size](download-size#what-the-player-loads-and-when).
- Google fonts load from this server, the same place as the editor, so the file stays small and opening it never calls Google. Opened with no network, text shows in a standard font instead.

## About the project package
A **Project package** (\`${PACKAGE_EXTENSION}\`) carries a copy of every Google font the project draws with, so it plays with no network. Importing a package links each font from this server again whenever the server has it, and leaves the copy out, so the project doesn't carry the font twice. A font the server can't give keeps its copy. If a font can't be fetched when you export, a message says so, and opened online it still loads from the server.

## Video, GIF and frames
**Export → Video, GIF or frames…** turns one timeline of the open page into moving pictures you can put in a slide deck, an email or a lecture recording. It plays the timeline once through, from the start, and draws every frame at its exact time: the result is smooth however slow or busy your computer is, and it is the same drawing as **PNG image**, so a frame looks like the canvas with the playhead there.

| Setting | What it does |
|---|---|
| Timeline | Which timeline of the open page to draw. It starts on the one you have open |
| Format | **MP4 video (H.264)** and **WebM video (VP9)** play almost everywhere and are small. **Animated GIF** plays anywhere, including in email, but is larger and limited to 256 colours a frame. **PNG frames (ZIP)** is one picture per frame (frame-0001.png and so on) for a video editor |
| Width | How wide the picture is in pixels; the height follows the page's shape. Videos always have even sides, so the width can come out a pixel smaller |
| Frames per second | Starts at the timeline's own rate (30 if it has none). GIF goes up to 50, the rest up to 60 |
| Repeat for ever | GIF only. Off, the GIF plays once and stops |

The dialog says how many frames that makes. A bar shows the progress, and **Cancel** stops it with nothing saved. Longer clips and bigger pictures take longer. The limit is 3600 frames.

Things to know:
- **No audio yet.** Sound on the timeline and narration are not mixed into the file.
- **Video and embed layers show as empty boxes**, the same as in a PNG, and a message says so when it happens. Script layers do too. Shader layers are drawn.
- **Video and GIF are drawn on white**, because neither keeps transparency the way you would want. PNG frames keep it.
- **The open theme is used**, the one in the theme box in the top bar.
- **Browsers without video encoding** (older ones, and some that block it) hide the MP4 and WebM options and say so. GIF and PNG frames always work. Which video formats appear can also depend on the size: a very large width may not be encodable.
- Interaction is not part of a clip: it shows the timeline only, with the variables at their starting values.

![The Export menu.](help/export-menu.png)

## Optimised pictures
A phone photo can be 5 MB or more, and an export or share link carries every picture inside it. With **Optimise output** on in the [Project settings](project-settings) (it is on by default), the **Single HTML file** and the **Share link** carry a smaller copy of each big picture instead, and your originals stay in the project at full size.

- The **slider** under the box goes from **Smaller files** to **Better quality**, in five steps. Each step sets how large a picture may stay (from 1280 px up to 3840 px on the long side) and how hard it is compressed. The default is **Better quality**, the fourth step. Pictures are never made bigger.
- Pictures without transparency become JPEG, and ones with transparency become WebP, so cut-outs keep their edges. Colour profiles are not carried over, and a photo that relied on one can shift very slightly.
- SVG, GIF, animated PNG and WebP, and pictures that are already small are left as they are. So is any picture that would not come out clearly smaller.
- The first export or share after a change works the copies out, which can take a few seconds for a project full of photos. They are kept on the server for each step of the slider, so the next export is quick. **Optimise pictures now** in the Project settings does that work ahead of time and says what it saves, and the [Assets panel](assets#looking-at-them) shows the saving for each picture in its Details view.
- The **Project package** and **Preview** always use the full-size pictures, and so do the PNG and SVG image exports. A share link made earlier keeps whatever it was made with until you update it.
- Turn the box off to put every picture in at full size again.

## Sharing
**Share** in the top bar (next to Export) has four ways to share a project:

| Share | Gives you |
|---|---|
| Share… | Opens with **Where will people use it?**: in a StudyDesk page (keeping learners' results or not), in the StudyDesk gradebook, anyone with a link, or as a file. It shows the one thing to copy for that, and the link settings are under **More ways to share** (below) |
| Invite to collaborate… | People who can open and edit the project with you, found by name, email or username, with an offer to turn on Live collaboration (see [Collaborating](live-editing#inviting-people)) |
| Save as template… | A copy other people (or you) start new projects from, with a checklist of what to change (see [Templates](templates#save-as-template)) |
| Share for review… | A link where reviewers look at the project and leave comments, without editing it (see [Review comments](comments)) |

![The Share menu.](help/share-menu.png)

Export gives you **files**; Share gives you **links and people**. Nothing under Share downloads anything.

## Where will people use it?
**Share → Share…** asks one question first, **Where will people use it?**, and shows the one thing to copy for the answer, with two lines on what to do with it. Your choice is remembered for the project.

| You choose | You copy | Notes |
|---|---|---|
| **In a StudyDesk page, and keep learners' results** | The [embed code](export#embed-code) (the Link for StudyDesk in an iframe) | Paste it in the page's **Source code** view. A project that uses the microphone, camera or photos needs this one, and the code already allows them |
| **In a StudyDesk page, no results needed** | The same iframe, around the plain share link | Nothing is kept for learners. Not offered for a project that uses the microphone, camera or photos, and it says so |
| **In the StudyDesk gradebook, with a mark** | The project's name, to pick in **Select content** | Needs questions set to **Mark answers on the server**, and says when none are |
| **Anyone with a link** | The share link | **Open** tries it in a new tab |
| **As a file to download** | Nothing to copy: buttons download the single HTML file or a project package | Does not keep results |

Until the link exists the dialog offers **Create the link**, and once it does, **Update to the latest version** sits under the thing to copy. Everything else the dialog used to show (both links, the embed code, **Results…**, **Allow remix**, **Revert to previous version**, **Turn off link**) is under **More ways to share, and the settings of the link**, described below. The links themselves have not changed.

At the top of the dialog a line says whether there is anything to look at first: see [Before you share](before-you-share).

## Share link
**Share → Share…**, under **More ways to share**, publishes the project as it is now to a link that plays it in the browser, like the single HTML file. Anyone with the link can view it (not edit it). Links are long and random so they can't be guessed. **Copy** copies the link and **Open** opens it in a new tab.

The page loads the project's Google fonts from this server, the same place as the editor, so viewers' browsers never call Google and the page stays small (the fonts used to be copied into it, which made a page several times bigger).

### Updating, reverting and turning off
The link is a snapshot of the project when you published it.

- Press **Update to the latest version** to publish later changes. **Publish**, beside **Share** in the top bar, does the same without opening the dialog. It asks first, since every link and embed (in every course, and any added later) changes to this version at once. A project that hasn't been shared yet is sent to **Share…** instead.
- The page it replaces is kept. If the update was a mistake, **Revert to previous version** puts it back for everyone at once, and pressing it again switches back.
- **Turn off link** stops it working. After you confirm, the link shows a "turned off" page.
- The **Link for StudyDesk** is the same link, so it stops too. If learners have results or progress in the project, the confirmation lists how many in each course and when each was last active, so you can tell a link a course is using this term from an old one.

![The Share dialog: Where will people use it? with the embed code to copy, and More ways to share folded underneath.](help/share-where.png)

A share link carries big pictures as their [optimised copies](export#optimised-pictures) while **Optimise output** is on in the Project settings.

### The Link for StudyDesk
The **Link for StudyDesk** plays the same project but keeps each signed-in learner's score, completion and progress. Use it in StudyDesk when you set a score or tick **Remember** on variables, and see [Results and progress](results). **Results…** shows how learners did.

That link opens the **learner page**: a small page around your project that knows who the learner is from their StudyDesk session. It gives the project the learner's saved progress, keeps their results, and, when **Learner records** is on, passes on the activity that [Insights](insights) counts. Put this link in your StudyDesk page, not the plain one. A learner who isn't signed in plays it as normal, and their progress stays in their own browser. **Allow remix**, under the link, adds a **Remix this** button for signed-in staff who open it, which copies the project into their own projects: see [Templates, examples and remix](templates#allow-remix-on-a-share-link).

A project that uses a microphone, camera or photos (see [Microphone, camera and photos](sensors)) only works through the **Link for StudyDesk**, and the iframe that holds that link on the StudyDesk page needs \`allow="microphone; camera"\`. The **Embed code** below writes that for you. Update the link after changing what the project declares.

**Values on the link.** Anything you add to the link's address, like \`&program=GCSC\` on the end of the embed code's, reaches the project as \`link.program\` (\`ix.link.program\` in a script). See [Values on the link](course-context#values-on-the-link).

### Embed code
Under the Link for StudyDesk, **Embed code** is the link already wrapped in the iframe the Toolbox writes for its own items, ready to paste. Press **Copy embed code**, then in StudyDesk, StaffDesk or the open site edit the page, open the editor's **Source code** view (the \`<>\` button), paste where it should go and save. The page treats it like any other Toolbox item.

It is one code for all three sites. Each of them has the same Toolbox script and the same host for the link, so nothing in it changes between them. The host comes from the address you are using the editor on, so code copied from the test editor points at the test host: copy it again from the editor on the site the page is for.

What the code carries:
- **A title** made from the project name (for example \`Interactive: Fractions lab\`), which is what a screen reader calls the frame.
- **The shape of the project**: the start page's width and height as an aspect ratio, so the frame is the right height before anything loads. The page then asks StudyDesk to set the real height, and keeps asking as the project resizes, the same way the Toolbox's own items do. A project with [responsive pages](responsive) changes shape with its width, and the frame follows.
- **\`allow="autoplay; fullscreen"\`**, so video, sound and the fullscreen button work. When the project declares the microphone or camera, \`microphone\` and \`camera\` are added; photos are a file picker and need nothing. The list follows what the project declared when the link was last updated, so press **Update to the latest version** first if you have just changed it, then copy the code again.
- **An id** (\`data-cdt-id\`) that StudyDesk uses to tell this item from the others on the page.

Updating or turning off the share link changes what the embed shows without touching the page it is in, since the code only holds the link.

For a walk-through, see [Tutorial 5](tutorial-publish).`,
  },
  {
    id: 'embedding',
    title: 'Embedding and the player API',
    group: 'Import and export',
    summary: 'Put an interactive on a page, size it, and talk to it from JavaScript.',
    keywords: 'embed iframe player api web component script host postmessage height resize toolbox',
    body: `This page is for anyone who puts a project on a page. The first section is for everyone. The rest is for developers.

## The simplest way
For StudyDesk, StaffDesk and the open site, use the **Embed code** in [Share link](export#embed-code): one iframe to paste into the page's Source code view, sized and labelled like any other Toolbox item.

Anywhere else, upload the **Single HTML file** and show it in an iframe.

Inside StudyDesk the project tells the page its height, so the iframe fits. On a page with **Fit height to content** that height follows what's on it as it plays (see [Pages](artboards)). (For developers: it uses the suite's \`setILARSize\`, or a \`{width: null, height, cacheID}\` message.)

## The web component
\`\`\`
<script src="interactives-player.iife.js"></script>
<interactives-player src="scene.ixp" fit="contain" style="width:800px;height:600px"></interactives-player>
\`\`\`
Messages the project sends arrive as \`ix-message\` events. Add \`accessibility="off"\` to play without layer roles and keyboard operation (see [Accessibility](accessibility)). Add \`theme="Dark"\` to show one of the project's [themes](themes); without it the viewer's colour scheme and contrast settings choose, and \`ix-theme\` events report a change.

## From JavaScript
\`\`\`
import { Player, loadProject } from 'interactives-player';
const player = new Player(document.getElementById('stage'), await loadProject('scene.ixp'));
player.on('message', ({ name, payload }) => console.log(name, payload));
player.send('addToCart', { sku: 'A1' });
player.setVariable('score', 10);
player.timeline('Intro').play();
player.goTo('Checkout', 'fade');
player.setTheme('Dark');   // or null to follow the viewer
player.setData('products', [...]);
\`\`\`

## Testing it as a prototype
A study page built for it can watch where people go and what they press, to see whether they find their way. Add \`?report=study\` to the share link (or the single HTML file's address), or post \`{ source: 'interactives-report', on: true }\` into the frame. The page around it then hears:
- \`{ source: 'interactives-page', from, to, name }\` each time the page on show changes, with the pages' ids and the name you gave the new one (\`from\` is null for the first).
- \`{ source: 'interactives-click', page, x, y, element }\` for every press, with \`x\` and \`y\` as shares (0 to 1) of the page's width and height, and \`element\` the id of the layer that does something when pressed, or null for a press on nothing that does anything.

Without the flag nothing is sent, so learners never send any of it, and neither carries what anyone typed or any variable's value. From JavaScript it's \`player.setReporting(true)\` with \`studypage\` and \`studyclick\` events. A share link published before 20 Nov 2026 needs **Publish** again first.`,
  },

  // ---------------------------------------------------------------- together
  {
    id: 'libraries',
    title: 'Libraries (shared components and styles)',
    group: 'Working together',
    summary: 'Publish components, colours, text styles and assets from one project and use them, with updates, in others.',
    keywords: 'library component share publish update detach style swatch version design system',
    body: `A **library** is an ordinary project that publishes some of its pages as **components**, along with its named colour and text styles and the assets they use. Other projects add the library, drag its components onto the canvas, and are told when a newer version is published. It is how you keep one button, header or colour palette in step across many projects. Everything lives in the **Libraries** tab of the left panel.

## Making a library
1. Turn on **This project is a library** (Inspector, **Project** section, or **Make this project a library** in the Libraries tab). The projects page marks it with a **Library** badge.
2. Select a page and tick **Publish to library**. Do this for each page you want to offer. A page that a published one uses as an [instance](instances) comes along automatically.
3. In the Libraries tab press **Publish**, with an optional note. Each publish with something new in it makes the next **version** (v1, v2 ...). Publishing with nothing changed does not.
4. **Share**: tick **Everyone can use it**, or type usernames, then **Save sharing**. Only you see the library until you do. **Stop publishing** withdraws it; projects that already use it keep their copies.

## Using a library
- Under **Available libraries** press **Add**. Its components and colours appear under **Libraries in this project**.
- **Drag a component onto the canvas**, or press **Place** to put it in the open page. The first time, the component's page is copied into your project as a **library page** (badged *library* in the layers list) and an [instance](instances) of it is placed. That copy is only there for the instance to use, so it is kept **off the canvas**: you see one thing placed, not two. The eye on its row in Layers shows it on the canvas (and hides it again), and picking the row shows it too. Placing it again reuses the same copy. **Add page** copies it onto the canvas as a page of its own, without placing anything.
- A library page is **read-only**: its layers, timelines and interactions come from the library. You can move it and rename it. Variables, fonts, data sources and assets it needs are added to your project (a variable or data source you already have with the same name is left alone).
- Libraries are copied, not linked live: the pages, assets and styles are in your project, so [exports](export) and the player are self-contained.

## Updates
When the library publishes a new version, its entry shows **Updates available**. Press it to **review**: each changed component lists what changed (layers added, removed or changed, size, timelines, interactions), and styles are listed too. Then **Update all**, or **Update this one** per component.

What is kept when you update: the instances you placed in your own pages, their **Inputs**, their position and size, your variables (and their values), your own pages and your own styles. A component the library has removed stays in your project as it is until you detach or delete it.

## Detach
**Detach to edit** (Inspector, or in the library's list) turns a library page into a normal page you can edit. It stops getting updates. **Stop using this library** detaches everything from it and makes its styles your own.

## Styles
**Styles** holds named colours and text styles.
- **+ Colour** and **+ Text** create one from the selected layer. A colour made from a layer's fill is also that layer's fill from then on, so changing the colour changes the layer; select other layers and press **Fill**, **Stroke** or **Text** on a style to make them follow it too. Double-click a name to rename it; the colour box edits a colour.
- **Fill**, **Stroke** and **Text** (colours), and **Apply** (text styles) set the selected layers from a style. A layer **follows** the style: edit the style, or update the library it came from, and the layer changes too. Changing that property on the layer yourself stops it following.
- A library's styles are added to your project when you add the library, kept in step on update, and cannot be edited here.

## Brand kits
A library can be published as a **brand kit**: the same thing, but what a project takes from it is locked so it stays on brand. See [Brand kits](brand-kits).

## Limits
- Components carry pages (with their timelines and interaction graphs), variables, fonts, data sources and assets. Project **scripts** are not carried; instances do not run scripts of their own anyway.
- An update replaces a copy's content by layer id. Inputs that name a variable the library renamed or removed are left as they were.
- Only the latest version is kept on the server, so you cannot go back to an older one (undo works right after an update, and the [revision history](live-editing#revision-history) goes further back).`,
  },
  {
    id: 'fill-in-starter',
    title: 'Fill in this starter',
    group: 'Working together',
    summary: 'Write the words, questions, lists and pictures of a starter in a plain form: type into fields, tick the right answer, add a row, pick a picture. Nothing to hunt for in Variables, layer names or the question panel.',
    keywords: 'fill in form fields starter template content questions answers words list rows picture asset toggle hint try again pills checklist variables without',
    body: `A project made from a starter has a **Fill in** tab next to the **Checklist** along the bottom. It is the starter's content as a form: the title and the line under it, each question and its answers, the words of a crossword, the cards of a flip set, the events of a timeline, the pictures, and the switches such as **Offer a Hint** or **Offer Try again**. You write there instead of hunting for the right variable, layer or step.

![The Fill in tab open along the bottom on the Multi-page quiz: the sections on the left, the answers of question 2 with the right one ticked, then its hints.](help/fill-in-starter.png)

## What you can do in it
- **Type** in a box. The change goes straight onto the page, and the canvas shows it as you type.
- **Lists** (questions, words, cards, events) are a row for each. Press **+ Add** for a new one, use the arrows to move a row, and the cross to remove it. A list whose rows are tied to things on the page (the points on a picture, the six pictures of a collage) has its rows fixed: you change what they say, and the page has the places.
- **Right answers** are a tick (one at a time for a single choice question) or a **Right answer** choice that says which of the answers is the right one.
- **Pictures, videos and sounds** are picked from the project's files, or **+ Add a new picture…** uploads one. A grey placeholder becomes your picture, and its "Replace with your picture" words go away.
- **Switches and numbers** such as the pass mark, how many tries, how long a right answer stays on screen.
- The small arrow beside a field takes the editor to the layer it is about.
- Some starters have a setting of their own, such as **Keep the learner's map for next time** on the **Mind map**. See [Starter settings](branded-starters#starter-settings).

## How it relates to the checklist
Most checklist items now point at a field: press **Fill in** beside the item to open the form at the right place. Items about looks and layout (move a spot onto its part of the diagram, restyle a card, set up the sound) stay on the checklist and are done on the page. The command palette can open **Fill in** too.

## It is the same data
Every field edits ordinary parts of the project, so **Undo** and **Redo** work, other people editing live see it, and nothing is hidden: the **Variables** tab shows the list you typed, **Layers** the text, the **Question** section the answers. Use whichever is easier. The form only knows where things are, so if you delete a layer or a variable a field was about, the field says so and the rest of the form carries on.

## Good to know
- The form is made for the starters, and it goes with the project, so **Save as template** carries it: a project made from your template has the same form.
- A starter that works something out for you (a crossword's grid, a word search's letters) asks you only for the words. The grid is laid out for you.
- Two layers that share a name (the three questions of a survey) are one field each, in the order they sit on the page.
- Press **Help** in the tab for this page.`
  },
  {
    id: 'templates',
    title: 'Templates, examples and remix',
    group: 'Working together',
    summary: 'Start a project from a template with a checklist of what to change, save your own, play and copy the examples, allow remix on a share link, and pull template updates in.',
    keywords: 'template starter checklist example remix copy duplicate update version save share quiz flip cards sorting branching story timeline intro review',
    body: `A **template** is a whole project saved so other people (or you) can start new projects from it. Nobody has to begin from a blank page, and a **checklist** walks whoever uses it through replacing the sample content, so a template's wording does not end up in front of learners. Everything is on the **Templates** tab of the projects page (next to **Projects**).

![The Templates tab on the projects page, with the Tutorials button at the top right: Mine, Shared, Built-in and Examples, the search box and type filters, the colourways, and a card for each built-in starter.](help/templates-tab.png)

## The Templates tab
- **Mine**: templates you saved. **Shared**: templates other people saved and let everyone use. **Built-in**: starters that come with Interactives. **Examples**: finished projects to play and copy (below).
- A card shows the picture, title, what it is for, its version, and how many things it asks you to change. **Use template** makes your own project from it, in the folder you pick.
- **New project** on the **Projects** tab opens **Start a new project**, which offers the same templates and examples as one of its choices (**Copy a project or template**, **Built-in template**, **Copy an example**) next to **Blank project**, without leaving the projects page. It makes the project the same way as **Use template** and **Make my copy** do, so a template still opens with its checklist.
- On your own templates, the pencil changes the title, description, checklist and who can use it; the bin deletes it (projects already made from it keep their content).

## Find and try a starter
The **Built-in** tab has a search box and a row of goal chips: **Everything**, **Quiz**, **Explain**, **Practise**, **Story** and **Media**, each with how many starters it holds. Type words and every one of them has to match the starter's name, description, tags or goal, so "quiz pictures" finds the picture quizzes. A chip narrows the list to what it is for (a starter can belong to more than one), and the numbers on the other chips follow your search. The tags on the cards are in plain words; the tool's own words ("question kit", "variables") are not shown but still searchable.

Every starter has a **Play** button, like the examples. It builds the starter right there and runs it the way a share link would. Nothing is saved and no project is made until you press **Use this template** in the Play window (or **Use template** on the card). Branded starters play in the colourway chosen above them.

## Use a template
1. **Templates** > pick a card > **Use template**. The window lists the checklist first, so you see what it expects of you.
2. Give the project a name and pick a folder, then **Create project**. It opens with the **Checklist** tab already open along the bottom, and, for a starter, a **Fill in** tab beside it: a plain form for the words, questions and pictures (see [Fill in this starter](fill-in-starter)).
3. Work down the list. **Click an item** and the editor selects the layer it is about and puts it in the middle of the canvas; change it, then **tick the item off**.
   Each item is one short action. A **Why and how** fold under it holds the detail (which panel, which variable, what to watch for): open it when you need it. Items in templates made before the fold have no detail.
4. A badge saying **Still the template's** means the layer an item points at has not been changed at all yet, even if you ticked it. **Layer deleted** means it was removed.
5. **Review** (top of the Checklist tab) before you share: it lists what is not ticked and what is ticked but untouched, each one a link to the layer. **Mark as reviewed** when you are happy. **Remove** takes the checklist away and leaves the project as it is.

![A project made from the Quiz starter, with the Checklist tab open along the bottom: one item ticked, the layer of the next one selected.](help/templates-checklist.png)

### A worked example
Pick **Quiz** under **Built-in**, then **Use template**. The checklist asks you to:
- change the title and the line under it: click the item, then double-click the text on the canvas and type;
- write your own question and answer options: click the item and look under **Question** in the Inspector;
- mark the right option and add a hint, reword the feedback, and set the points.
Tick each as you go. When all five are ticked, press **Review**. If you ticked "Change the quiz title" without actually changing it, the Review lists it under "ticked, but the layer is still exactly the template's".

## Save as template
Open a project and choose **Share > Save as template**.
- **Title** and **Description** are what the card shows. Say what the template is for.
- **Everyone can use this template** (off: only you see it). People who use it get their own copy; yours is never changed.
- **Checklist**: one line for each thing to change ("Replace the question text"). Select a layer first and press **Link** on an item to point it at that layer, or **Add for the selected layers** for one item per layer. Clicking an item later selects the layer. Reword the items for the person who will use it, not for you.
- The picture on the card is the project's own thumbnail, and the whole project (pages, pictures, fonts, variables, interactions and [notes](notes), which are the right place to explain each part) goes with it. Review comments and results do not.
- Saving again from the same project, choosing **The next version of ...**, makes **version 2**, **3** and so on. Saving with nothing changed only updates the title, description, checklist and visibility.

![The Save as template window: title, description, who can use it, and a checklist whose first item points at the selected layer.](help/templates-save.png)

Do not leave real names, private pictures or course content in a template that is shared with everyone: anyone can use it, and the pictures go with it.

## Update from template
Projects made from a saved template remember which version they came from, and what every page, layer, timeline, interaction node and variable was when they were copied. When the author saves a newer version, the Checklist tab shows **Update available**. Press it to see:
- parts the template changed that **you have not touched**: they are updated, in place, with your own layers inside them left alone;
- parts the template **added**: they are added where they sit in the template;
- parts you changed: **kept as they are**, listed so you know the template changed them too;
- things you deleted stay deleted, and things the author removed stay in your project.
![The Update from template window: a changed layer and a new layer offered, and the layer the person had edited kept as it is.](help/templates-update.png)

Untick anything you do not want, then **Update**. It is one undo step (Ctrl+Z). Built-in starters are generated by the editor, so they have no newer versions to pull.

## Pre-branded templates
A template made from a project that already has a [brand kit](brand-kits) added, with some of its items placed, is a **pre-branded template**. Its card says **Brand kit**, and projects made from it start with the kit's logos and headers in place and locked, so they stay on brand. Everything else in the project is the author's to change.

## Examples
**Examples** are finished projects that ship with Ixia: the tutorial projects (**First animation**, **First interaction**, **Lamp**), layout and drawing demos, web controls, an imported Rive animation, **Bones and IK**, and the **Matching question** and **Hotspot question**. Every example's pages and graphs are laid out neatly and carry a [note](notes#notes-in-starters-and-examples) or two saying what to look at. They are the same for everybody and **read only**: nobody can change one. **Play** runs it in a window without touching anything of yours; **Make my copy** puts your own editable copy in your projects (in the folder you choose), where you can change or break it freely.

## Allow remix on a share link
In **Share > Share link**, tick **Allow remix**. People who open the **Link for StudyDesk** while signed in to the editor get a **Remix this** button; pressing it copies the project into their own projects and opens it. The copy is theirs: it does not change your project, and it is not tied to it. A remix copies the project **as it is now** (not the version last published to the link), with every page, layer and picture, including parts the page does not show, so only allow it for projects you are happy to give away. Turn it off at any time; copies already made stay.

## Good to know
- Layer ids stay the same in a copy, so a checklist and updates can find things. Duplicating or pasting layers inside the copy makes new ids as usual.
- The server keeps a template as a snapshot with its own copy of the files, so deleting or editing the project it came from does not change it.
- Templates are one level: a copy of a template does not become a template of its own until you save it as one.
- The **Built-in** tab also has the UniSQ [branded starter packs](branded-starters): ready-made activities in a choice of colourways, with the brand locked. Every built-in starter opens with its pages laid out in order in a tidy grid (and you can do the same to any project with **Tidy up pages**, see [Pages](artboards)).`,
  },
  {
    id: 'branded-starters',
    title: 'Branded starter packs',
    group: 'Working together',
    summary: 'UniSQ-branded ready-made activities in six colourways: what is locked and why, how to switch colourway, and every starter by set.',
    keywords: 'branded brand starter pack unisq colourway colourways theme logo locked open sans chrome template quiz switch colour gold purple blue green orange red apply the look existing project',
    body: () => {
      const src = brandedHelp?.();
      const ways = src ? src.colourways.map((c) => `- **${c.name}**: ${c.description}`).join('\n') : 'Gold, Purple, Blue, Green, Orange and Red, from the UniSQ palette.';
      const list = src?.sets.length
        ? src.sets.map((set) => `### ${set.name}\n\n${set.starters.map((s) => `- **${s.name}**: ${s.description}`).join('\n')}`).join('\n\n')
        : 'The list of starters is in the editor (Templates, Built-in).';
      return `A **branded starter pack** is a ready-made activity in the UniSQ look: a gradient title page with the logo, white content pages with a footer line, and sections on deep purple. You write the content. The look is already done, and it stays done.

## Using one
Open **Templates** (on the projects page), then **Built-in**. The **Branded starter packs** section is at the top.

1. Pick a **colourway** (the swatches). Your choice is remembered in this browser, and the pictures show the first page in it.
2. Find the starter in its set. Press **Play** on its card to try it first: it runs the way a share link would, and nothing is saved.
3. Press **Use template**.

You get a checklist of everything to change, like any other [template](templates#use-a-template), and a **Fill in** tab beside it: a plain form for the words, questions and pictures ([Fill in this starter](fill-in-starter)). The pictures are grey placeholders, and the sample text is yours to replace.

## On every starter page
- Back and Next sit in a bar along the bottom of every page: Back on the left, Next on the right.
- The first page has a small **Credits** button in a corner (bottom right, level with the footer line, unless something of the starter's is in the way). It opens the project's list of credits, which you fill in under [Attributions](attributions); delete the button if you have nothing to credit. Each page of a phone version has its own.
- Checklist items are short, one job each, with **Why and how** folded underneath.
- Every starter's graphs and pages carry [notes](notes#notes-in-starters-and-examples) that say what each part does, why it is built that way and what to change.
- Every page is checked in every colourway, so a button never lands on text and nothing crowds the logo.

## Starter settings
These are in the **Fill in** tab, on the starter they belong to.
- **Keep the learner's map for next time** (**Mind map**, its **Build your own** page): on, the learner's map is saved for them as they build, on the StudyDesk learner page, and they get **Save**, **Start a new map** and **Open a saved map**. Off, the map lasts only until they leave. Either way they can download it as a text outline, as a picture, or as a copy to open later.
- **A soft chip behind each word** (the pills) and **Word colour** (**Plain** or **Colourway**) in the **Word cloud**.
- **Who sees the learners' cloud**, **Words not allowed** and **Show a word once it has been said** in the **Word cloud**. See below.
- **Offer a Hint** and **Offer Try again** in the question starters. See [The starters](branded-starters#the-starters).

## Notes on some starters
### Listening lab
It comes with short placeholder tones in the project's **Assets**, named "(replace)". Use the arrow beside each one to swap in your own clip, and the **Play sound** nodes follow it.

### Keep the beat
There is no metronome timer to drift. One steady 16 ms clock, held back until a drill is running, reads the real time against the start time, so every beat is exactly where it should be, and each tap is scored the moment it arrives. The drills, tempos and how close a tap has to be are in the **presets** variable (Variables tab).

### Sign practice with self-review
- The model clip is one Video layer on one page, **Model clips**, and every other page shows it. Its asset follows the sign in view: each sign in the **signs** variable names its clip, a placeholder tone in **Assets** to swap for the signer's video.
- The Watch and choose half needs no camera. The camera half records a short video take that stays on the learner's device.
- Each page has a phone version that stacks the model above the camera (see [Responsive pages](responsive)), with the same layer names, so a change to wording or layout on one is made on the other too.
- It says plainly that it supports practice and is not feedback from a Deaf teacher, so keep that in. You also need the signer's consent and the rights to each clip.

### Live sound lab
It uses the microphone as a number and records nothing: a loudness meter with a target band (steady volume, or a noise check worded as a rough guide) and eight frequency bars. The project is set to listen only. The learner is asked once and sees a Listening bar with Stop.

A slider on each scene makes the same numbers when there is no microphone (see [Microphone, camera and photos](sensors)). Try the real microphone from the Link for StudyDesk, not Preview. The target band, noise line and band names are variables.

### Photo prompts notebook
- A privacy pledge, then about six prompts. Each has a photo slot, a caption, a tag and a "why this one" box, with retake, delete and skip with a reason.
- A list or bingo board view (the **bingo** variable).
- A hand-in page that downloads one web page with the photos inside it. Photos are only held in the page, so it tells learners to download before leaving.
- The **prompts** variable holds the prompts. Each has a photo and an example field naming two image assets, and the example is the way through for a learner with no camera.

### Shadow the model (Speaking and practice)
A few phrase cards. Each plays a model clip (with a **Slow** switch that keeps the pitch), the learner records themselves, plays their take or the model then their take back to back, ticks your self-check and rates themselves.

- It declares the microphone, so open **Project > Microphone and camera** to see the purpose and the 30 second cap. Untick Microphone for a listen-and-repeat version.
- A learner who says no, has no microphone or chooses "Do not use my microphone or camera" gets the plain version (listen, say it aloud, self-check), so nobody is shut out.
- The recording stays in their browser, is dropped when they go to the next card and is gone on a reload, and the page says so.
- Each card is a row of the **cards** variable (phrase, note, sound, checks). The sound is the clip's asset, so replacing a placeholder with the arrow in **Assets** keeps the card pointing at it. For a new row, type the clip's name in **sound**.

### Difficult conversation and Timed talk
Both rehearsals ship with an optional recording step that is switched off. Tick Microphone in **Project > Microphone and camera**, then *Record my reply* or *Record this talk*, and the play-back buttons appear, only for learners whose microphone works.

### Word cloud (Explore and reveal)
A cloud from a list of words and weights, \`ourWords\` (a text, a weight, and a detail and link for the dialog a word opens), with the **cloud** formula helper. Sizes follow weights, nothing overlaps, and the same words always give the same picture.

- Words are buttons in one Tab stop, with the arrow keys moving through them biggest first. **View as list** is the text alternative, with the counts.
- Its second page lets a learner type words and watch a cloud grow, kept as user data, with a **blocked** list and a **minCount**.
- **Who sees the learners' cloud** chooses **Only me** or **Everyone in this class**. The class option uses a [Shared responses](shared-responses) source, so it only works from the StudyDesk learner page. Anywhere else the page shows the learner's own words.

### Dated timeline (Explore and reveal)
A timeline on a real scale. **events** and **eras** are lists with dates, and the **timelineLayout** helper places them for the years in view, lays the labels out in lanes so they never collide and picks the scale (decades, years, then months) as you zoom.

- Earlier, Later, Zoom and Fit all move the view. Next event and Previous event walk the events and the view follows.
- A click or Enter opens an event in a dialog. **View as list** is the text alternative.
- The page is the base of a responsive set with a portrait variant under 560 px wide (same layer names, so a change to wording or layout is made on both), and an ordering activity follows it.
- The simpler **Interactive timeline** is still in Drag, sort and timelines.

## Colourways
Every branded project carries all of these as [themes](themes), plus **High contrast**, which a viewer who asks for more contrast gets automatically. Every colour in the project is a theme colour, so switching colourway re-colours the whole thing at once.

${ways}

### Switching colourway
Select nothing (or a page) and open **Project** in the Inspector. The **Colourway** swatches change the theme the project opens in. It is one undo step, and the canvas and Preview show it straight away.

Tick **Let learners switch colourway** to add a small row of swatches to the top right of the start page. Each one is a button that runs the interaction graph's **Set theme** action, so learners can pick the colour they find easiest to read. The swatches are brand layers: they stay where they are, and unticking the box removes them.

### Contrast
Every starter, in every colourway and High contrast, meets WCAG 2.2 AA: 4.5:1 for text (3:1 for large text), and 3:1 for the edge of a button, the focus ring, a progress bar against its track and chart marks. A test holds every page of every starter to it, including the states that show feedback and open dialogs, so a colourway change can't slip under it.

What you may notice:
- The Orange and Red colourways carry a soft dark scrim over the gradient on the first and last pages, because white words reach only 3.6:1 on the bare gradient.
- A button's edge is an outline in its label colour (gold buttons in Purple have a dark one).
- Selected outlines, bars and chart marks use the **primary** colour (purple in Purple). The button colour is kept for fills with a label on them.

The keyboard focus outline is a 1 px line tight round the focused item, the way the toolbox draws its own: near black (grey 7) round a light item, the **color/focus** colour round a dark one. Round a dark item on a pale page the gold line is faint against the page itself (under 3:1), and the item's own dark edge is what marks it.

## What is locked, and why
Branded projects are held to the brand so every activity looks like it came from the same place, whoever writes it.

- **Brand layers** are the logo, the sweeps, the accent bars, the footer line and the web address on the end page. They are locked: clicking on the canvas goes straight through them to whatever is behind, the selection box and Select all skip them, and in the **Layers** panel they carry a padlock and can't be selected. They can't be edited, moved, deleted or detached either. You can still delete a whole page, and add your own layers to it.
- **Colours** have to be theme colours. The colour picker offers the project's **Tokens**; typing a hex colour or picking one from elsewhere is refused with a note that this is a branded project. A new layer you draw or paste gets the nearest theme colour instead of its plain one.
- **Fonts** are Open Sans.

The accessibility checks, the [themes](themes) panel and everything else work as they do in any project. Projects made before the lock existed are locked when they open.

A power user can turn the lock off for a session with F9 (the brand kit override), which also lifts the brand kit lock, to fix something in the pack itself. With it on, brand layers show in the Layers panel like any layer. Select one there, and press its padlock to unlock it for clicking on the canvas. Nothing is saved with it.

## The starters
Question starters share two switches and a look. **Hint** is a small pill at the top right of the question card, so the one full size button is the one that answers.

The two optional extras are one switch each, for every question. **Offer a Hint** shows or hides the Hint pill, and **Offer Try again** shows or hides Try again after a wrong answer. Change them once in the **Fill in** tab (they are the project variables \`offerHint\` and \`allowTryAgain\` if you prefer the **Variables** tab). The practice starters open with both on. The Spelling test and the multi-page quiz open with Try again off.

A button says what happens to the answer: **Submit answer** where it is final, **Check answer** where there are tries. A button that starts a sound is disabled and reads "Playing..." until the sound ends, so it can't be pressed over itself.

${list}
`;
    },
  },
  {
    id: 'brand-kits',
    title: 'Brand kits and pre-branded templates',
    group: 'Working together',
    summary: 'A library marked as a brand kit keeps its logos, headers, colours and fonts on brand: locked in the projects that use it, while everything else stays free.',
    keywords: 'brand kit branding logo header footer locked colours fonts palette off-brand compliance template pre-branded corporate style guide',
    body: `A **brand kit** is a [library](libraries) that the people who look after your brand have published and marked as one. It carries the brand's colours, text styles, fonts and components (logos, headers, footers). A project can use it like any library, with one difference: **what comes from the kit is locked**. The rest of the project is yours.

## Using a brand kit
1. In the **Libraries** tab, a kit is badged **Brand kit** under **Available libraries**. Press **Add with starter items** to add it and have its header, footer and logo placed in the page you have open (whatever the kit marks for new projects). **Add** adds the kit without placing anything; then drag its components onto the canvas or press **Place**, as with any library.
2. Colours and text styles from the kit show in **Styles** with the kit's name. Use **Fill**, **Stroke**, **Text** and **Apply** as usual.
3. When the kit publishes a new version, **Updates available** appears and you review it as for any library.

## What is locked
Only the items that come from the kit. Your own pages, layers, colours and fonts are never locked.
- **Its pages** (the copies in your project, badged *library* and kept off the canvas) can't be edited, **detached**, deleted or copied, and **Stop using this library** is switched off. You can move and rename the page.
- **Text the kit marks as editable** can be changed. Double-click it, or edit it in the Inspector, and the words are yours; its font, size, colour and position stay the kit's. Your words are kept when the kit updates.
- **Instances** of a kit item in your own pages are yours to move, rotate and fade. Their size keeps the item's **proportions**, and can go from half to double its own size; a resize outside that snaps back. Their **Inputs** are yours too.
- Colours and text styles from the kit can't be edited or deleted, as with any library. A layer of your own that follows one still stops following it if you change that property.

If something is refused, a message on screen says so. A brand kit is a guard rail, not a vault: it stops the obvious ways of ending up off brand, and it can't stop you copying a layer's look by eye.

## Off-brand check
A project that uses a kit has a **Brand check** section in the Libraries tab. **Check against the brand kit** lists the colours and fonts used in your own pages that the kit doesn't have, how many times, and on which pages. It is only a list: nothing is blocked or changed, and a colour that is a theme token counts as the colour it holds in the default theme. The kit's colours are its colour styles and the colours of its text styles; its fonts are its text styles' fonts and the fonts it lists.

## Making a brand kit
1. Make the library as usual: a project with **This project is a library** on, and the logo, header and footer pages marked **Publish to library**. Add the brand's **colour styles** and **text styles** in the Libraries tab (**Styles**), and the fonts they use to the project.
2. For text people should be able to change (a course title in a header), select the text layer and tick **Editable in brand kit projects**.
3. For items a new project should start with, select the page and set **Brand kit start** (top, bottom, a corner, or centre). **Add with starter items** places those.
4. **Publish**, share it (**Everyone can use it**), then tick **This is a brand kit**. The projects that already use the library pick up the lock the next time they open the Libraries tab.

**Who can do this:** only the people who look after brand kits can mark one, and publish a new version of or withdraw one that is marked. The server decides, as it does for the power-user view on the [projects page](projects#who-sees-what): power users, plus anyone in the group the administrators name for brand kits. Anyone else who owns the library project can still edit it, and sees that it is a brand kit, but can't turn that on or off, and the server refuses a new version from them.

## Pre-branded templates
Add a kit with **Add with starter items**, set up the rest of the project, then **Share > Save as template** ([Templates](templates)). The template remembers the kit: its card says **Brand kit**, and a project made from it has the kit added and its items locked from the start. Updates of the kit reach those projects like any other library update.

## For brand kit managers
Power users (and the brand group) can switch the lock off while they work, with **F9** (or Ctrl+F8) in the editor. A banner says it is off. They can then edit, copy, delete and detach kit items; the banner goes and the lock is back when they press F9 again or reload. Nothing about it is saved in the project.

## Good to know
- The lock lives in the editor, as library read-only does. It isn't a server-side check on every save, so treat it as policy support, not security.
- A kit marked after projects copied it locks those copies the next time they open the Libraries tab. A kit no longer marked unlocks them the same way.
- Colours and fonts the kit carries are the ones in its styles; theme tokens are not part of a library.`,
  },
  {
    id: 'live-editing',
    title: 'Live editing and saving',
    group: 'Working together',
    summary: 'Live collaboration (off until you turn it on), autosave, revisions and conflicts.',
    keywords: 'live collaboration turn on turn off setting data bandwidth multiplayer collaborate live share presence cursor save autosave conflict undo revision history version restore save failed too big retry offline',
    body: `Everything saves as you work, and <kbd>Ctrl</kbd>+<kbd>S</kbd> saves at once from anywhere in the editor. A project can be opened by its owner, by people the owner has invited to collaborate (below), and by staff with power-user access (see [Projects page](projects#who-sees-what)); to let anyone else play it, use a [share link](export#share-link). 

## Live collaboration
**Live collaboration** is a setting of each project, and it is **off** until someone turns it on. Turn it on in [Project settings](project-settings) (the **Live collaboration** box), or from the **Turn on live collaboration** button in **Share → Invite to collaborate…**, which is offered when you invite someone. Nothing turns it on for you.

- **Off** (the default): your editor works alone. It saves the whole project a moment after each change, and sends nothing else: no cursors, no stream of other people's changes. That keeps the data use of a project you work on by yourself as small as it can be. If someone else (or you, in another tab) saves the project meanwhile, you are told the next time you save, or when you come back to the tab (see *When two copies disagree* below).
- **On**: when more than one person opens the same project, the **Live** badge shows, their initials appear in the top bar and their cursors and selections show on the canvas. Changes appear for everyone as they happen.

Turning it on saves your project first and then joins the others; turning it off lets your last changes reach the server and goes back to plain saving. It is one undo step like any setting. Everyone who has the project open follows the setting. A copy of a project, or a project made from a template, starts with it off.

**An AI assistant** (the MCP server) edits through the same live room whatever the setting says, and its work is saved with the project like anyone's. If you have live collaboration off, you will not see it happen as it goes, but within about 15 seconds of it saving (or as soon as you come back to the tab) the editor loads the assistant's work by itself, as long as you have nothing unsaved. Undo starts again from there. If you start changing something first, the next save is refused with the red bar below, so the assistant's work is never written over by accident.

- **Undo** only undoes your own changes.
- If two people change the same setting at the same moment, the later change wins.
- If the connection drops, the badge says *Reconnecting*; your changes are kept and sent when it's back.
- If the server refuses a batch of changes for good (too large, not allowed), live editing stops with a message and the whole project is saved the normal way instead. A temporary server error is retried, waiting a little longer each time.
- The server writes the project to its database a second after the last change, and at least every 10 seconds while people keep working. If that write fails, everyone in the project sees **Save failed** with **Not saved yet** and the reason, and a message says so once. Your changes are kept on the server, which keeps trying by itself; when it gets there the label goes back to **Saved** and a message says **Saved again**. Keep the tab open until then.

## When a save fails
The label next to the project name says **Save failed**; hover it for the reason.
- **Could not reach the Ixia server**, or **The server could not save this project**: the network or the server had a problem. The editor tries again by itself, waiting a little longer each time (up to a minute), and straight away when your computer is back online. Keep the tab open; nothing you did is lost.
- **This project is too big to save**: the project is over 64 MB. Large pictures or data pasted straight into layers are the usual cause. Put pictures in the [Assets panel](assets) and point layers at them instead; then the next change saves.
- The red conflict bar: someone else saved first (below).

Very big projects are fine: the server splits anything too big for one database record into parts and puts them back together when the project opens.

## Revision history
The server keeps saved revisions of the project: a snapshot every few minutes while it changes (the newest 100 are kept), and one before every restore. Click the **Revision history** button (the clock) in the top bar. The list on the left shows each version with its date and how long ago it was; click one to see a picture of it and a count of its pages and variables. **Restore this version** asks **Restore version** in a dialog first. What is there now is saved in the history before the restore, so you can come back to it, and the page reloads with the restored project.

**Named versions.** **Save a named version…** keeps the project as it is right now under a name you choose ("Sent to the coordinator", "Before the redesign"), and pins it. **Name it** (or **Rename**) names any version in the list, and **Pin** keeps one. Pinned versions show a pin and their name in the list, and are never cleared out of the history however old they get; a project keeps up to 20. **Unpin** lets one be cleared like the others, once 100 newer ones have built up.

![The Revision history dialog.](help/revision-history.png)

## When two copies disagree
With live collaboration off, a second tab, a collaborator or an AI assistant can save the project while you have it open. The editor checks every 15 seconds while the tab is in view, and again when you come back to it. With nothing unsaved, it loads the newer copy by itself and says so (undo starts again from there). If it can't load it, a bar says **This project was changed somewhere else since you opened it** with a **Reload** button. If you do, saving shows the red bar. If the project was saved from another tab, or by someone else without live editing, a red bar says **This project was changed in another tab or by someone else since you opened it. Your edits are not saved.** **Reload theirs** loads what is saved. **Overwrite with mine** replaces it with your copy. Pick carefully: the other one is lost (the revision history may still have it).

## Inviting people
**Share → Invite to collaborate…** lets other people open and edit the project with you.

1. Open the project and choose **Share**, then **Invite to collaborate…**.
2. Start typing their name, email or username. A list of matching people appears: pick the right one and they are invited at once. If you already know their StudyDesk username (for example *u1234567*) you can type it and press **Invite**.
3. They are listed under the box. The bin beside a name takes them off again (you are asked first, and their changes stay).
4. The project now shows on their own projects page, marked *shared with you by* your name. If live collaboration is off, the window offers **Turn on live collaboration** (it stays off until you press it). With it on, when you both have the project open you see each other's cursors and changes live; with it off you each work on your own copy and the second to save is asked to reload.

![The Invite to collaborate window: a search box for a name, email or username, and the list of people already invited.](help/invite-dialog.png)

Only staff who have used the StudyDesk Toolbox before can be found by name, and students are never listed. Someone who isn't found can still be invited by typing their exact username. Collaborators can edit, comment, export and share it; only the owner can delete the project, clear its results or change who's invited (a collaborator can take themselves off the list).

To hand a project to someone else (you're leaving, or it belongs to another unit now), invite them first, then press **Make owner** beside their name. They become the owner and you stay on as a collaborator. The project keeps its id, so its share link, the **Link for StudyDesk** in every course page and a library published from it carry on working. A power user can do this for anyone's project, which is how a project is moved on when its owner has already left. To let someone look and comment without editing, use **Share for review** instead ([Review comments](comments)).`,
  },

  {
    id: 'notes',
    title: 'Notes',
    group: 'Working together',
    summary: 'Sticky notes for the people making a project: draw them on the canvas, attach them to a layer, and know that players, exports and share links never see them.',
    keywords: 'note notes sticky annotation annotate hand-off handoff todo reminder explain template hint hide show colour markdown',
    body: `A **note** is a small sticky note you leave on the canvas for whoever edits the project next, including you next week: "swap this photo before release", "this branch is for the hard version", "change the three red words". Templates use them to explain what each part is for.

The interaction graph has notes too: see **Notes on the graph** in [Interactions](interactions). They are the same notes, hide with the same eye button, and never reach players either.

Notes are not comments. [Review comments](comments) are threaded conversations with reviewers, kept on the server beside the project. A note is part of the project document, so it comes along when the project is copied, saved as a template or remixed, and everyone editing at the same moment sees it appear. It is **never** a layer: it is not in the Layers list, the interactions graph, auto layout or bindings.

## Players never see notes
A note is never drawn when the project is played, in **Preview**, in the **Single HTML file**, a **share link**, a **Link for StudyDesk**, an embed, the review page, or a **PNG**, **SVG**, **Lottie** or **GIF** picture of a page. The text is also taken out of the project data those pages carry, and the server takes it out again when a page is shared, so it is not in anything that plays. The **project package (.ixp)** and the **project JSON** are for editing, so they keep notes.

## Add a note
Pick the **Note** tool (<kbd>S</kbd>, in the tools bar next to **Comment**) and click, or drag out the size you want. A note drawn on a page belongs to that page and moves with it (it can hang outside the page's edge). A note drawn on empty canvas belongs to the canvas itself. Type straight away; <kbd>Esc</kbd> or a click elsewhere finishes, and a note left empty goes away.

- **Move** it by dragging it, **resize** it from its bottom right corner.
- **Double-click** it, or press <kbd>Enter</kbd> with it focused, to change the text.
- With a note picked, a small bar above it sets the **colour** (yellow, orange, green, blue, purple or pink), **attaches** it to the layer you have selected on the same page, and **deletes** it. <kbd>Delete</kbd> removes a picked note too.
- **Right-click** a note for its own menu: **Edit text**, **Add a title** (or **Rename**), **Colour**, following the selected layer, and **Delete note**. Right-clicking inside the text while you type still gives the browser's menu, for spelling and paste.
- **A title**: the bar across the top of a note says who wrote it until you give it a title. Double-click the bar (or use **Add a title** in the menu), type, and press <kbd>Enter</kbd>. <kbd>Esc</kbd> leaves it as it was, and emptying it goes back to the author's name. Graph notes take a title the same way.
- Notes are small on purpose. They grow with the zoom but never get tiny or huge, and a picked note has a gold outline.

Keyboard: <kbd>Tab</kbd> reaches every note on the canvas. With one focused, the arrow keys move it (<kbd>Shift</kbd> for 10), <kbd>Alt</kbd>+arrows resize it, <kbd>Enter</kbd> edits it, <kbd>Delete</kbd> removes it and <kbd>Esc</kbd> lets go. Every button on the bar has a label for a screen reader.

## Attach a note to a layer
Select a layer, pick a note on the same page and press **Attach to the selected layer**. The note now follows that layer when it moves, scales or rotates, and its header says which layer it is on. Dragging the note changes how far it sits from the layer. Delete the layer and the note stays where it was (its outline turns dashed). **Detach** lets go. Canvas notes cannot be attached.

## What a note can say
Plain text with a little markdown:

| Write | Shows |
|---|---|
| \`**bold**\`, \`*italic*\`, \`code\` | **bold**, *italic*, \`code\` |
| \`- an item\` | a bullet |
| \`[ ] a task\` and \`[x] a done task\` | a tick box you can click on the canvas, which rewrites the text. A \`[ ]\` partway through a line shows as a box too |

Code can sit inside **bold** too. Nothing in a note is ever treated as markup.

## Show and hide notes
The eye button beside the **Note** tool shows or hides every note on your canvas, and its badge counts them. It is your own preference (also under **Preferences > Show notes on the canvas**), so putting a template's explanations away changes nothing for anyone else. Notes are never drawn while you Preview.

## Notes in starters and examples
Every starter's pages and interaction graphs carry short notes. They say what each chain of nodes does, why it is built that way and what to change. The examples' bigger graphs and pages carry a note or two saying what to look at. Hide them with the eye button once you have read them. They come with your copy of the project like any other note.

## Notes and templates
A project made from a template starts with the template's notes, so the explanations arrive on the canvas next to the parts they are about. **Save as template** keeps your notes. **Update from template** leaves your notes alone. Hide them with the eye button once you have read them, or delete them.

## Working together and undo
Adding, typing in, moving, recolouring and deleting a note are ordinary edits: they undo with <kbd>Ctrl</kbd>+<kbd>Z</kbd>, save with the project, and appear live for the other people in the project (and for an AI agent, which can list, add, edit and remove notes).`,
  },

  {
    id: 'comments',
    title: 'Review comments',
    group: 'Working together',
    summary: 'Pin notes to a layer or a spot, reply, resolve and assign them, and collect comments from reviewers with a review link.',
    keywords: 'comment comments review reviewer feedback note pin thread reply resolve assign assignee mention notify notification guest share link subject expert',
    body: `Comments are notes pinned to the project. Subject experts and reviewers can say what they think right where it applies, and you can reply, hand a note to someone, and tick it off when it is dealt with, instead of collecting email and screenshots.

Comments are kept on the server apart from the project. They are never part of the project file, an **export**, a **.ixp package**, a **share link** or **Preview**, and a duplicate of the project starts with none. Deleting the project deletes its comments.

![The Comments tab with two open conversations, and the first one open on the canvas: its pin follows the Bulb layer, with Resolve, Assigned to and a reply box.](help/comments-panel.png)

## Leaving a comment
Pick the **Comment** tool (<kbd>C</kbd>) and click where you want to say something. If there is a layer under the click, the note is pinned to that layer at that spot, so the pin **follows the layer** when it moves, scales or rotates. If the layer is deleted the pin stays where it was, drawn with a dashed edge, and the **Comments** panel says the layer is gone. A click on empty page pins the note to that point of the page.

Type the note and press **Comment** (<kbd>Ctrl</kbd>+<kbd>Enter</kbd> sends too). Type **@** to mention someone from the list of people in the project. As the owner you can pick an **Assign to** person as you send it.

## Replies, resolve and assign
Click a pin to open its conversation next to it. Reply in the box under it; edit or delete your own messages (the owner and power users can delete any). **Resolve** marks a conversation as dealt with and **Reopen** brings it back. **Assigned to** hands it to a person from the list: the owner, and everyone who has commented. They are told (see below), and it shows under **Assigned to me** in their Comments panel.

Pins are numbered. A resolved pin turns grey with a tick, a pin handed to you has an amber ring, and the one that is open has a halo. **Escape** puts a conversation away.

## The Comments panel
The **Comments** tab beside Layers lists every conversation with its first words, where it is, who wrote it and how many replies it has. Click one to go to it: the page, the layer, the pin in the middle of the canvas and its conversation open.

Filter by **Open**, **Resolved** or **All**, by **Everyone**, **Mine** (conversations you took part in) or **Assigned to me**, and by **page**. The eye button hides the pins on the canvas (your choice is remembered in this browser); the panel still lists them. The number on the tab is how many are open. The projects page shows the same number on each project's card, ringed in amber when some are for you.

## The review link
In **Share**, **Can comment: review link** makes a second link, apart from the share link. Send it to reviewers. They see the project as it is now, one page at a time as a still with the pins on it, can open any page from the top, **Play** the real thing, and leave, reply to and resolve comments. They cannot change the project. Because the page always reads the project as it is, there is nothing to update when you change it.

- **Reviewers sign in.** Opening the link takes a StudyDesk sign in, and every comment carries the reviewer's own name. Inside StudyDesk they are signed in already. Opened in a tab of its own (from an email, say), the page shows **Sign in with StudyDesk**: that opens StaffDesk in a new tab, and once they are signed in there the tab closes and they are back on the review page, which then opens. A sign in lasts a week in that browser. Staff can sign in this way; someone who cannot (a student, say) can still review from inside StudyDesk. The Toolbox help has the same steps under *Sign in to an app opened outside StudyDesk*.
- Reviewers can resolve, reply to and mention people, and edit or delete their own comments. They are limited to a generous number of comments every few minutes, per person.
- **There is no guest option.** Review links used to be able to let anyone comment after typing a **display name**. That is gone: a link that had it switched on now asks for a sign in like any other, and the comments guests left earlier are kept and marked *(guest)*.
- **Turn off review link** ends the link at once, including for anyone who has it open. The comments are kept.

Anyone who has the review link can read the whole project, as with a share link. The link is long and random so it cannot be guessed; do not post it anywhere public.

## Notices
When a conversation is **assigned to you**, you are **mentioned**, or someone **replies** in a conversation you are in, you are told: a message appears while a project is open, and a bell on the projects page counts what is unread. Opening the project clears its notices. Turn this off with **Comment notices** in [Preferences](preferences). There is no email.

## Live
Comments arrive for everyone looking at the project as they are written, in the editor and on the review page, without reloading. If the connection drops, *offline* shows in the panel and anything missed is fetched when it is back.

## Limits
A note is up to 2000 characters, a conversation holds 200 messages, and a project 1000 comments. See [Keyboard shortcuts](shortcuts) and [Share links](export#share-link).`,
  },

  {
    id: 'ai-agents',
    title: 'AI agents (MCP)',
    group: 'Working together',
    summary: 'Let an AI agent join your editing session to build, change and debug alongside you.',
    keywords: 'ai agent claude mcp model context protocol assistant automation llm copilot url connect http',
    body: () => {
      // The address of this editor, read from the page, so the commands below are the ones to paste for this server.
      // Read outside a browser (the MCP server's read_reference), there is no page, so it shows placeholders
      const page = typeof location !== 'undefined' && /^https?:$/.test(location.protocol) ? location : null;
      const base = page ? `${page.origin}${page.pathname.replace(/\/(index\.html)?$/, '')}` : 'https://<your server>/interactives';
      const url = `${base}/mcp?agent=Claude`;
      let sid = '';
      try {
        const v = typeof sessionStorage !== 'undefined' ? sessionStorage.getItem('sessionID') : null;
        if (v && v !== 'null') sid = v;
      } catch {
        /* no storage */
      }
      const session = sid || '<your session id>';
      return `An AI agent can join a project like another person: it shows in the top bar as **<name> (AI)**, its edits appear for everyone as it makes them, and it can see what you have selected, so you can say "make the selected button pulse when hovered".

It connects to this editor's **MCP server** over the network. There is nothing to download or install: any MCP client that can use an HTTP server (Claude Code, Claude Desktop and others) only needs the address below.

## A first conversation
1. Open a project in the editor, so you can watch.
2. Add the MCP server to your agent (below).
3. Ask the agent: *List my projects, then join the one called Lamp.* A person called **<name> (AI)** appears in the top bar.
4. Select a layer yourself, then ask: *Make the selected button pulse when I hover over it.* The agent reads your selection and makes the change while you watch.
5. Ask it to run **validate** when it is done, to find broken references and expressions that don't parse.

## Setting it up
The MCP server for this editor is at:

\`\`\`
${url}
\`\`\`

In **Claude Code**, run:

\`\`\`
claude mcp add --transport http interactives "${url}" --header "X-Session-ID: ${session}"
\`\`\`

For a client set up with a JSON file (Claude Desktop and most others):

\`\`\`
{
  "mcpServers": {
    "interactives": {
      "type": "http",
      "url": "${url}",
      "headers": { "X-Session-ID": "${session}" }
    }
  }
}
\`\`\`

Use the **Copy** button on each box.

${
  sid
    ? `> The \`X-Session-ID\` above is **your** sign-in for this tab. The agent can open and change whatever you can, so treat it like a password and don't paste it anywhere shared. It stops working when your StudyDesk session ends: open this page again for a fresh one and update the setting.`
    : `> **<your session id>** is your StudyDesk sign-in. Open this page from the editor while signed in and it is filled in for you. Without one the agent sees what a signed-out visitor sees, which on most servers is nothing.`
}

| Part | Meaning |
|---|---|
| \`?agent=Claude\` | The name people see in the top bar, as **Claude (AI)**. Change it to anything (up to 40 letters) |
| \`X-Session-ID\` | Who the agent works as. It can only open the projects that session can open. \`Authorization: Bearer <session id>\` works too |

## What the agent can do
| Tool | Does |
|---|---|
| list_projects | Your projects |
| create_project, list_starters | Make a new project, blank (with the Light, Dark and High contrast themes) or from a built-in starter or a saved template, and join it. The branded starter packs are made in the editor; an agent gives a blank project their look with a colourway |
| join_session | Joins a project's live session; reports who is there and what they have selected |
| leave_session | Leaves the session |
| who_am_i | Who the agent is working for: the name of the person whose session it holds, whether they can change the project, and the page and layers they have open. Only the name and what they can do, never an email or an id number |
| get_selection | The layers each person has selected, in full, the person the agent is working for first |
| get_overview, get_layers, get_interactions, get_variables | Read pages, layer trees, timelines, variables, interactions, and the themes with every colour token |
| export_project | The whole project document, or one part of it (its settings, themes, styles...) |
| edit | Add, change, copy, move and delete layers (a whole tree at once); add pages, variables, timelines, interactions and scripts, and change interactions in place; add themes, colourways, colour tokens and text styles; add data sources; change project settings. All in one batch |
| upload_asset | Add a picture, sound or data file to the project |
| list_notes, add_note, add_graph_note, edit_note, remove_note | Read and leave sticky notes |
| validate | Find broken references, colours that follow a missing token, layers lost far off the page, unconnected events and expressions that don't parse |
| read_reference | These help pages, plus generated references for layer fields, interaction nodes, animatable properties, colour values and how some runtime behaviour works |

Layers an agent adds follow the project's starter colours, the same as yours, so they look right in Dark and High contrast. It can name things the way you do, a colour token as **color/primary** or a variable by its name, and the project stores them the way the editor does.

## Staying in control
- Everything the agent does goes through the same live editing as people, so you watch it happen.
- Your **Undo** only undoes your own changes. To roll back an agent's work, use the [revision history](live-editing#revision-history) (a snapshot is kept every few minutes while the project changes). A snapshot that has an agent's changes in it says so, for example **Autosave (edited with Claude (AI))**, so you can find the version from before it started. **Save a named version…** there first is the surest way back.
- The agent can only open projects its session can open.
- An agent that goes quiet for two hours is disconnected and leaves any project it was in. Its client reconnects by itself the next time it is used.
- The people who run the server can switch agent access off altogether. Then connecting says **AI agent access is turned off on this server**, and that is not something you can change from the editor.
- Every tool an agent runs is written to the project's audit log (who, which agent, which tool), which power users can read. An agent that sends a great many requests in a minute is asked to wait (**Too many requests**) and can carry on after that.`;
    },
  },

  // ---------------------------------------------------------------- reference
  {
    id: 'animatable-properties',
    title: 'Animatable properties',
    group: 'Reference',
    summary: 'Every property timelines, bindings and the property nodes can change.',
    keywords: 'property properties animatable list prop path',
    body: () =>
      `A property is something about a layer that you can change over time or with a rule: where it is, how big, how see-through, its colour. Any property below can get keyframes on a timeline (see [Timelines and keyframes](timelines)), be bound to an expression (see [Bindings](bindings)), and be changed with **Change a layer's setting** and **Animate a layer's setting**.\n\nThe first column is the technical name of the property. Scripts use it: \`ix.node('Box').set('fill.color', '#f00')\`.\n\n| Path | Property | Kind |\n|---|---|---|\n` +
      ANIMATABLE_PROPS.filter((p) => !(parked.frameling && p.label.startsWith('Frameling'))).map((p) => `| \`${p.prop}\` | ${p.label} | ${p.kind} |`).join('\n'),
  },
  {
    id: 'troubleshooting',
    title: 'Troubleshooting and common questions',
    group: 'Reference',
    summary: 'Quick answers: the box won\'t move, a layer can\'t be selected, text shows braces, imports and links, saving conflicts.',
    keywords: 'troubleshoot problem help faq not working stuck cannot cant why does nothing happens missing wont move select locked hidden record keyframe blank preview conflict save link reconnect dwg cors autoplay',
    body: `Short answers to the things new users ask most. Each links to the page with the full story.

## Animation
**My layer doesn't move when the timeline plays.**
A track needs **two or more** keyframes. With one key it holds that value. Add a second at another time. See [Tutorial 1](tutorial-first-animation).

**I'm in Record mode but nothing is keyed.**
- The **Timeline** tab must be open, with a timeline chosen. In **Design view (no timeline)** changes are ordinary edits.
- The property must be one that can animate (see [Animatable properties](animatable-properties)).
- A property driven by a [binding](bindings) can't be keyed. Remove the binding first.

**The timeline plays once and stops.**
Set **Play once** to **Loop** or **Ping-pong**, and tick **Autoplay** if it should start by itself. See [Timelines and keyframes](timelines).

**An edit I make shows up as a keyframe I didn't want.**
Record is still on. Press the red dot to switch it off.

## Selecting and seeing layers
**I can't click a layer on the canvas.**
It is probably **locked**, or **hidden** (shown as a faint ghost). Hover it for the badge that unlocks or shows it, or use the eye and padlock in the Layers panel. See [Layers, hidden and locked layers](layers-panel).

**A layer is in the editor but not in Preview.**
Check that it is **Visible**; that it isn't hidden by a **Solo** group's active child; that it sits inside the page (**Clip content to page** hides what is outside in Preview and in exports; on the canvas the part outside shows faintly); and that no mask above it is clipping it. See [Groups and frames](groups-frames).

**I change a field and it goes back.**
The property is probably bound: the binding sets it again straight away. Look in the layer's **Data bindings** section, and remove the binding there to edit it by hand. See [Bindings](bindings).

## Text, variables and expressions
**My text shows \`{score}\` instead of the number.**
The variable needs to exist with exactly that name (it's case sensitive). Make it in the **Variables** tab. To show a real brace, write \`{{\`. See [Variables](variables).

**It says "Formulas need a name with letters, digits and _ only".**
Formulas use a variable's **Name in formulas**, so that one can't contain spaces or dashes. Type your own words in the name field (**Quiz score**) and the editor offers \`quizScore\`; if you changed that box to something with a space or a dash, try \`high_score\`. Data source names must be plain like this too. A name that is empty or not valid is not saved: it stays in the field as a draft, with the message, and the project keeps the last good name until you fix it.

**The tops of some letters were cut off until I selected the text.**
That was Chrome leaving part of a line unpainted in a project fitted to a frame at a size like 1.05 (StudyDesk), after the page appeared or its frame was resized to fit. The player now paints every text layer as a group of its own, which Chrome always draws whole, so it doesn't happen any more. If you still see it, say where.

**A script does nothing.**
Open **Preview** and look at the **Events** list for an error message. Scripts in the sandbox can only use \`ix\`, timers and \`console\`. See [Scripts](scripts).

## Colours and themes
**I switch between Light, Dark and High contrast and nothing changes.**
Only a colour that follows a token changes with the theme. Press **Link colours to tokens** in the Themes tab to link the plain colours that match a token. See [When switching the theme changes nothing](themes#when-switching-the-theme-changes-nothing).

**A colour won't let me type a hex in a branded starter.**
Branded projects only take theme colours. Pick one from the **Tokens** tab of the colour picker. See [Branded starter packs](branded-starters#what-is-locked-and-why).

## Importing and updating design files
**The designer saved a new version of the Photoshop (or Illustrator, ...) file.**
Select one of its pages and press **Update from file…** in the inspector, or **Update…** beside it under **Design files** in the Assets panel, then pick the new file. Your own edits are kept. See [Updating a design file](import#updating-a-design-file).

**A bar asks me to Reconnect.**
That's a page linked to a file on disk the older way. Press **Reconnect** to let the browser read it again, or use **Update from file…**.

**"The linked file was moved, renamed or deleted."**
Use **Update from file…** and pick it where it is now.

**An Illustrator file says to save with "Create PDF Compatible File".**
Re-save it from Illustrator with that option ticked. **A DWG file** must be saved as DXF first. See [Importing](import).

## Beta tester questions
**Where is the version number?**
Hover the small **(i)** icon beside **Help** (on the help page and the projects page), or the one in the title bar of **Preferences**: it reads like \`Version 0.5.0 · build 1a2b3c4.5d6e7f8\`. Click it to copy it, and put it in any problem report. See [Getting started as a beta tester](welcome#getting-started-as-a-beta-tester).

**A tool I'm looking for isn't in the tool bar.**
Some groups start folded. Click **Media** (text, script layer, shader layer, video, image), **Web** (button, input, link, embed, Add question) or **Rig** (bones) to open them. See [The editor at a glance](interface).

**A faded layer won't take clicks in Preview.**
A layer that is partly see-through lets the pointer through. Tick **Clickable while see-through** in its **Interactions** section. See [Interactions](interactions).

**I invited someone and they can't see the project.**
They need to be signed in to StudyDesk, and to reload their projects page. Check you picked them from the list, or typed their username exactly. See [Live editing and saving](live-editing#inviting-people).

**The Link for StudyDesk shows no Results or Insights.**
Both only count learners who are signed in to StudyDesk and opened the **Link for StudyDesk** (not the plain share link) while it was on. After you change score or record settings, press **Update to the latest version**. See [Results and progress](results) and [Insights](insights).

## Saving and sharing
**The label says Save failed.**
Hover it for the reason. A network or server problem is retried by itself until it works, so keep the tab open. **This project is too big to save** means it is over 64 MB, usually because of a large picture pasted into a layer: move it into the Assets panel. See [When a save fails](live-editing#when-a-save-fails).

**A red bar says the project changed in another tab or by someone else.**
Another copy saved first. **Reload theirs** brings in what is saved, and **Overwrite with mine** keeps your version. Pick carefully: the other one is lost. See [Live editing and saving](live-editing).

**Undo doesn't undo someone else's change.**
Undo only undoes your own changes. Use the [revision history](live-editing#revision-history) to go back further.

**A video doesn't autoplay.**
Browsers only autoplay *muted* video. Tick **Muted**.

**Data from a web address doesn't load.**
The address must allow cross-origin requests (CORS) from where the interactive is shown, and, if the project lists **Allowed data hosts**, its host must be on the list. See [Data sources](data-sources).

**A formula with a pattern (\`/…/\`) says "Pattern not allowed", or its \`{…}\` shows as written in text.**
The pattern could freeze the page on some text, so it is refused. See *Patterns* in [Expressions](expressions#patterns-regular-expressions).

## The editor itself
**The page zooms when I scroll.**
That's the default. Set **Mouse wheel** to **Pan (Ctrl+wheel zooms)** in [Preferences](preferences).

**A shortcut doesn't work.**
Shortcuts are ignored while a text box is focused. Click the canvas first. See [Keyboard shortcuts](shortcuts).

**Export doesn't have my share link any more.**
Sharing moved to its own **Share** button next to Export. See [Exporting](export#sharing).

**Where's my project?**
Check the projects page for an active folder, tag or search (the **Clear filters** button resets them). You only see your own projects. See [Projects page](projects).`,
  },
  {
    id: 'help',
    title: 'Using this help',
    group: 'Reference',
    summary: 'Search, tooltips and help links.',
    keywords: 'help docs search tooltip question',
    body: `## Searching
- Press <kbd>F1</kbd> anywhere for quick search. Type a few words and press <kbd>Enter</kbd> to open the best match, or use <kbd>↑</kbd> <kbd>↓</kbd> to choose.
- <kbd>Ctrl</kbd>+<kbd>K</kbd> opens the [command palette](command-palette), which lists matching help pages under its commands.
- The drawer has its own **Search help** box.

## The Help button
The **Help** button in the top bar (or <kbd>Shift</kbd>+<kbd>F1</kbd>) opens the page for whatever is highlighted. It looks in this order:

1. The **field** you last clicked in the Properties panel (its section's page, or its own when it has one).
2. The **node** selected in Interactions, or the **key** selected in the Timeline, while that is the panel you are working in.
3. The **tool** you picked on the tool bar (not Select or Hand).
4. The **layer type** you selected (Chart, Text, Button, Rectangle...).
5. A selected **page** or **page master**.
6. The **panel** you last worked in.
7. The general help.

The button's tooltip names what it will open, and the drawer says "Help for Chart layer" at the top, with a **Back to general help** link. Only selection and focus count, not what the pointer is over. The tool bar has no Help button of its own: right-click it for **Help for the tools**. The **Help** link is also on the projects page.

## Tutorials, badges and progress
The **Tutorials** button on the projects page (next to **Help**) lists every tutorial as a card: the **Getting started** ones, the **Build it** ones by level and the **Concepts**. Each card has the finished project's picture, a line about it, how long it takes and where you are. **Start** (or **Carry on**) opens it in this help. **Open the finished example** plays the finished project, and **Make my copy** there gives you your own to pull apart. The search box at the top finds a tutorial by any word in its title or summary.

![The Tutorials window over the projects page: a search box, 0 of 38 tutorials finished with a badge for each set, then the Getting started cards, each with a picture of the finished project, how long it takes, Start or Carry on, and Open the finished example.](help/tutorials-window.png)

In a tutorial, each numbered step has a tick box beside its heading. Tick it when you have done the step. A short line says how many are left, and a strip under the title shows how many steps you have ticked. Tick the last one and you get a **badge card** in the corner of the screen with a quick burst of confetti. It clears itself after a few seconds, never stops you working, and **Esc** or its **x** puts it away at once. Did it without ticking along? **I have done all of this**, at the foot of the tutorial, counts the lot. **Start again** in the strip clears that one's ticks and badge. A concept has one button instead, **Mark as read**.

Every **Getting started** and **Build it** tutorial is **guided** while a project is open. A step that can be checked ticks itself the moment you have done it: draw a rectangle and step 2 of the first animation ticks, add a timeline and step 3 does, and so on. You get the same short line as when you tick by hand. It only looks at the project you have open, a moment after each change, so a step that is already true of the project when you open the tutorial ticks too. A step with nothing to check, such as one that is about reading, is yours to tick. Ticking by hand always works, and so does taking a tick off: if you untick a step that ticked itself, it stays unticked until you undo the thing and do it again. **Start again** does the same for everything already in the project. Preview counts too: a step that says to try it ticks once you have opened Preview (or pressed Play in the Timeline) with the tutorial showing. On the projects page, with no project open, nothing ticks itself, and the strip under the title says so.

A step that talks about a control has a **Show me** button at its right. Press it and the control gets a gold ring and its name for a few seconds: a tool in the tool bar, a tab of the bottom panel, **Preview**, **+ When clicked…** and so on. The ring never blocks anything, so you can click the control straight through it. It goes when you press <kbd>Esc</kbd> (that <kbd>Esc</kbd> does nothing else), when you click or press a key, when you close the tutorial, or by itself after a few seconds. If the control is not on screen, because its tool group is folded or its panel is closed, a note says where it is instead. With reduced motion on, the ring does not pulse. It works the same when you start a tutorial from the **Tutorials** window. Every **Getting started** and **Build it** tutorial has its steps checked and its **Show me** buttons. The **Concepts** are for reading, so you mark those as read. A few steps in a guided tutorial have nothing to check, such as one that only asks you to read, a file you make outside the editor, or something a project cannot show afterwards (what the Accessibility tab found, say). Those still have **Show me** when there is a control to point at, and you tick them by hand.

Finishing every tutorial in a set earns a **set badge**: Getting started, Questions, Show and explain, Games and stories, Learners, media and data, Polish and advanced, all of Build it, and the Concepts. The badges and your totals show at the top of the **Tutorials** window, and a tick appears beside each finished tutorial in this help's contents.

Your progress is kept with your [Preferences](preferences), so it follows you to any browser. If your system asks for less motion the badge card is still, with no confetti. Nothing makes a sound unless you turn on **Soft chime with the cheers**. To switch all of it off, or to clear your progress and start again, see **Tutorial badges and cheers** and **Reset tutorial progress** in [Preferences](preferences).

## Home, Back and Forward
The three buttons at the left of the drawer's top.

- **Home** is the welcome page.
- **Back** and **Forward** walk through the pages and sections you have visited. Links, search results and the Help button all count, and each page comes back scrolled to where you left it.
- <kbd>Alt</kbd>+<kbd>Left</kbd> and <kbd>Alt</kbd>+<kbd>Right</kbd> do the same while the drawer has the focus, and so do the mouse's back and forward buttons over it.
- The history is kept when you close the drawer, so Back from a new Help button press returns to what you were reading.
- The full help page (the **new tab** button) uses the browser's own Back and Forward, since each page has its own address.

## More about … links and ? links
Many sections in the Properties panel, and in the other side panels, have a short line saying what the section is for. At the end of it is a **More about …** link. It opens the help at the right place, where the longer detail is.

A **?** beside a section's title opens the same page. The panels' tabs don't have a **?**: use the **Help** button, or right-click the tab and choose **Help for this panel**.

## While Preview is open
Preview sits above the help drawer so it never covers its controls. Asking for help then (the Help button, <kbd>F1</kbd>, <kbd>Shift</kbd>+<kbd>F1</kbd>, a **?** link) opens the help in a new window instead. <kbd>Esc</kbd> closes Preview, not a drawer behind it, and <kbd>Tab</kbd> stays inside Preview until you close it.

## Finding your way around
- **Getting started**: the five tutorials start at [Tutorial 1](tutorial-first-animation). Stuck? See [Troubleshooting and common questions](troubleshooting).
- **Contents**: the list on the left groups every page. In the narrow drawer, the button at its top left shows and hides it. **Previous** and **next** links at the bottom of each page walk through them in order.
- **Pictures and clips**: click a picture to open it full size. Clips play on a loop without sound, and have controls if you want to pause.
- **Tooltips**: hover a button or a field's name for a short explanation. Turn them off in [Preferences](preferences).
- **Version**: the small **(i)** icon beside **Help** (and in the help drawer, the <kbd>F1</kbd> quick search and Preferences) shows the version you are running when you hover it, and copies it when you click it. Include it when you report a problem: see [Getting started as a beta tester](welcome#getting-started-as-a-beta-tester).`,
  },
];

// A parked feature keeps its topic in the code and out of the help (lib/parked.ts)
if (parked.frameling) TOPICS.splice(TOPICS.findIndex((t) => t.id === 'frameling-animations'), 1);

export function topicBody(t: HelpTopic): string {
  return typeof t.body === 'function' ? t.body() : t.body;
}

export function getTopic(id: string): HelpTopic | undefined {
  return TOPICS.find((t) => t.id === id);
}
