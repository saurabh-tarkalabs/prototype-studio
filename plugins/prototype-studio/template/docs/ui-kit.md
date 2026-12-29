# UI kit

Every prototype uses the components of the team's Figma kit,
[tl-Shadcn Sept 2026](https://www.figma.com/design/LRgMP2HzP1o4uWL2346Vtw/tl-Shadcn-Sept-2026?node-id=17455-139010).
Their code is already in `src/components/ui/`. You don't need Figma access to use them.

## Rules

- Use a kit component wherever one fits. Build a custom one only when none does, from kit parts and the
  colour tokens, and tell the analyst why.
- Compose the parts each file exports. Don't imitate a component with styled `div`s.
- A customer's brand changes the tokens in `src/index.css`: colours, fonts and `--radius`. Don't restyle
  components one by one.
- Use Lucide icons (`lucide-react`) only.

## Default look

| | Value |
|---|---|
| Style | shadcn/ui Nova: compact, thin borders, almost no shadow |
| Colours | White background, near-black `primary`, neutral greys, red only for `destructive` |
| Font | Inter for headings and text. 14px for most text, 12px for captions |
| Corners | `--radius` is 10px. Small controls use less, cards use 14px |
| Charts | Greys `chart-1` to `chart-5` |

## Components

Names are file names in `src/components/ui/`.

### Page structure and navigation

| Component | Use for |
|---|---|
| `sidebar` | Main navigation of a work tool |
| `navigation-menu` | Top navigation of a website-like product |
| `menubar` | Desktop-style menus, such as File and Edit |
| `breadcrumb` | Where this page sits, two or more levels down |
| `tabs` | Switching views of the same record |
| `pagination` | Moving through a long list |
| `card` | Grouping one topic, a metric or a summary |
| `separator` | Dividing groups that need no card |
| `resizable` | Side-by-side panes, such as a list and its detail |
| `scroll-area` | A scrolling region inside a fixed layout |
| `aspect-ratio` | Images and video that keep their shape |
| `accordion` | Several sections, opened as needed |
| `collapsible` | One section to show or hide |
| `direction` | Right-to-left languages |

### Showing data

| Component | Use for |
|---|---|
| `table` | Rows to compare. For sorting, filters and selection see Data Table below |
| `chart` | Trends and comparisons |
| `item` | A row with an icon, title, description and action |
| `badge` | Status or category |
| `avatar` | A person or company |
| `progress` | How far along something is |
| `calendar` | Dates in a month |
| `carousel` | Browsing a few images or cards |
| `kbd` | Keyboard shortcuts |

### Forms and actions

| Component | Use for |
|---|---|
| `field` | Every form control: its label, help text and error |
| `label` | A label outside a `field` |
| `input` | Short text |
| `input-group` | An input with an icon, unit or button |
| `input-otp` | One-time codes |
| `textarea` | Long text |
| `select` | One choice from about 5 to 15 |
| `native-select` | The same, using the phone's own picker |
| `combobox` | Searching a long list, or choosing several |
| `radio-group` | One choice from a few, all visible |
| `checkbox` | Several choices, or agreeing to something |
| `switch` | A setting that applies at once |
| `slider` | An approximate value in a range |
| `toggle` | Turning one option on or off in a toolbar |
| `toggle-group` | Switching between a few options, such as list and board |
| `button` | Actions. One `default` button per area, `outline` or `ghost` for the rest |
| `button-group` | Related actions, or a button with a menu |
| `questionnaire` | Questions asked one at a time |

### Overlays

| Component | Use for |
|---|---|
| `dialog` | A short task that needs focus |
| `alert-dialog` | Confirming something that can't be undone |
| `sheet` | Details or a form beside the page |
| `drawer` | The same on a phone, from the bottom |
| `popover` | A small panel opened from a control |
| `hover-card` | A preview on hover. Never the only way to see something |
| `tooltip` | Naming an icon button |
| `dropdown-menu` | More actions, or a user menu |
| `context-menu` | Right-click actions that are also available elsewhere |
| `command` | Search and jump to anything |

### Feedback

| Component | Use for |
|---|---|
| `sonner` | Toast: confirming that an action worked |
| `alert` | A message that stays on the page |
| `empty` | Nothing here yet, and what to do next |
| `skeleton` | Content that is loading |
| `spinner` | An action in progress |

### Conversation and AI

| Component | Use for |
|---|---|
| `message` | One message in a conversation, with its sender |
| `bubble` | The message's text |
| `message-scroller` | The scrolling conversation |
| `marker` | A date or event between messages |
| `attachment` | A file on a message or form |

### Built from other components

| In the Figma kit | Build it from |
|---|---|
| Toast | `toast()` from `sonner`. The app already shows it |
| Date Picker | `popover` with `calendar` inside |
| Data Table | `table`. For sorting, filters and selection, reuse `data-table.tsx` from `dashboard-01` |
| Typography, Typeset | Tailwind text classes and the tokens above |

## Ready-made screens

Start from one of these when it suits a screen, then change its content to the brief.

| Need | Screen |
|---|---|
| Work tool home: metrics, chart and a table. **The default for daily work tools** | `dashboard-01` |
| Sidebar that shrinks to icons | `sidebar-07` |
| Sidebar with grouped links | `sidebar-01` |
| Sidebar with sub-menus that open and close | `sidebar-05` |
| Sidebar with a header across the top | `sidebar-16` |
| Sidebar for files or folders | `sidebar-11` |
| Sidebar with a calendar | `sidebar-12` |
| Settings in a dialog | `sidebar-13` |
| Sign in | `login-01`, or `login-02` with a cover image |
| Sign up | `signup-01`, or `signup-02` with a cover image |

The kit's other examples (Mail, Tasks, Forms, one-time code, calendars) have no ready-made code. Build
them from the components above.

### Adding one

1. Add screens **before** changing anything in `src/components/`, because this resets those files:
   `npx shadcn add dashboard-01 --yes --overwrite`
2. It adds the parts to `src/components/`, but not the page. Write the page in `src/pages/` using them.
   For `dashboard-01`: `SidebarProvider` around `AppSidebar` and `SidebarInset`, which holds `SiteHeader`,
   `SectionCards`, `ChartAreaInteractive` and `DataTable`.
3. Run `npm run build` and fix what it reports, such as an unused import.
4. Replace all sample names, numbers and links with the brief's. Move sample data to `src/data/`, and
   remove links that go nowhere.
