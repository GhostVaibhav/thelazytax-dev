// Add a screenshot: put it in img/ via tools/optimise.sh, then add one line here.
const STORY = [
  ['Lock it. Do it. Prove it.', 'Home dashboard with an active stake, as shown first in the store listing.', ['home', 'stakes']],
  ['Choose your difficulty', 'A slider sets the stake difficulty and its XP.', ['new stake', 'difficulty']],
  ['Pick who checks', 'Self-attested, photo proof, a friend or the community verifies the stake.', ['new stake', 'witness']],
  ['Break it down', 'Milestones split a stake into steps, shown as 1/3.', ['stake details', 'milestones']],
  ['Show the proof', 'Submit proof with an optional note and mark it done.', ['proof']],
  ['Earn XP and level up', 'Your Progress page with level, XP and weekly chart.', ['progress', 'xp']],
];
const TABLET_STORY = [
  ['Lock in a goal: beat the deadline', 'Active stakes on the home screen with a stake card in focus.', ['home', 'stakes']],
  ['Set the stakes: pick how hard it is', 'New stake form with the difficulty slider.', ['new stake', 'difficulty']],
  ['Pick who checks', 'Self, a friend or the community verifies the stake.', ['new stake', 'witness']],
  ['Break it down: tick off milestones', 'Stake details with a milestone checklist.', ['stake details', 'milestones']],
  ['Prove it: submit proof before time runs out', 'Proof screen with an "I did it" action.', ['proof']],
  ['Build momentum: earn XP and level up', 'Your Progress with level and weekly XP chart.', ['progress', 'xp']],
];
const store = (platform, prefix, ext, story = STORY) => story.map(([t, d, tags], i) => ({
  id: `${prefix}-${i + 1}`, title: t, desc: d, tags: [...tags, platform], alt: `${platform} store screenshot: ${t}`, ar: ext,
}));

const GROUPS = [
  { id: 'screens', label: 'App screens', note: 'Straight from the app, modern dark theme. No store framing.', items: [
    ['app-1', 'Home', 'Active stakes dashboard with streak, XP, bottom navigation.', ['home', 'stakes', 'nav']],
    ['app-2', 'New stake: milestones & difficulty', 'Optional milestones and a difficulty slider.', ['new stake', 'milestones', 'slider']],
    ['app-3', 'New stake: who verifies', 'Choose self-attested, friend or community witness with the XP multiplier.', ['new stake', 'witness']],
    ['app-4', 'Stake details', 'Bottom sheet with a milestone checklist and submit proof.', ['stake', 'milestones', 'sheet']],
    ['app-5', 'Submit proof', 'Self-attested proof: note, "I did it" or "I didn\'t complete it".', ['proof', 'form']],
    ['app-6', 'Your Progress', 'Level, XP to next level, last-7-days chart and reviews.', ['progress', 'chart', 'xp']],
    ['app-8', 'All Goals', 'Every stake grouped by status with counts for active, waiting, done and failed.', ['goals', 'stakes', 'nav']],
    ['app-9', 'Pending Reviews', 'Empty state for witness requests, with the sleeping sloth.', ['reviews', 'empty state', 'nav']],
    ['app-7', 'Day Planner', 'A 24-hour wheel for planning the day, with saved wheels.', ['planner', 'wheel']],
  ].map(([id, title, desc, tags]) => ({ id, title, desc, tags, alt: `${title}: ${desc}`, ar: 'phone' })) },
  { id: "states-setup", label: "Sign-up & set-up", note: "First-run screens, before the Home tab.", items: [
    {id:"guest-intro",title:"Guest intro",desc:"Welcome and how it works, before creating an account.",tags:["onboarding"],alt:"Welcome screen: make a promise you will keep, with three how-it-works steps",ar:'phone'},
    {id:"demo",title:"Product demo",desc:"Sample momentum chart and stake, with nothing saved.",tags:["onboarding"],alt:"Sample weekly XP chart and a sample run stake",ar:'phone'},
    {id:"signup",title:"Create account",desc:"Apple, Google or email sign-up.",tags:["onboarding"],alt:"Create account screen with Apple, Google and email options",ar:'phone'},
    {id:"signin",title:"Sign in",desc:"Email and password, Apple or Google.",tags:["onboarding"],alt:"Sign in screen with email, password, Apple and Google options",ar:'phone'},
    {id:"forgot",title:"Reset password",desc:"Enter your email to get a reset link.",tags:["onboarding"],alt:"Reset password screen with an email field",ar:'phone'},
    {id:"verify",title:"Verify your email",desc:"Asks the new user to confirm the address with a link.",tags:["onboarding"],alt:"Verify your email screen with verify, resend, delete account and sign out actions",ar:'phone'},
    {id:"setup-username",title:"Choose a username",desc:"The first set-up step after an account is created.",tags:["onboarding"],alt:"Welcome screen asking the user to choose a username",ar:'phone'},
    {id:"setup-done",title:"Setting up your experience",desc:"Shown once set-up finishes, before Home.",tags:["onboarding"],alt:"Setting up your experience screen with a progress bar",ar:'phone'},
    {id:"setup-country",title:"Choose your country",desc:"Set-up step after the username; feeds the country leaderboard.",tags:["onboarding"],alt:"Country picker during set-up",ar:'phone'},
  ] },
  { id: "states-onboarding", label: "Onboarding", note: "The guided tour: build a first stake, lock it in and settle it.", items: [
    {id:"tour-welcome",title:"Tour: welcome",desc:"The guided tour opens with the promise.",tags:["onboarding"],alt:"Tour welcome screen: promises you actually keep",ar:'phone'},
    {id:"tour-1",title:"Tour: the goal",desc:"Step 1: every stake starts with a goal.",tags:["onboarding"],alt:"Tour step 1: the goal",ar:'phone'},
    {id:"tour-2",title:"Tour: milestones",desc:"Step 2: break the goal into optional checkpoints.",tags:["onboarding"],alt:"Tour step 2: milestones, with a checklist preview",ar:'phone'},
    {id:"tour-3",title:"Tour: deadline",desc:"Step 3: pick a preset or any date.",tags:["onboarding"],alt:"Tour step 3: deadline presets",ar:'phone'},
    {id:"tour-4",title:"Tour: difficulty",desc:"Step 4: harder stakes earn more XP and Leaves.",tags:["onboarding"],alt:"Tour step 4: difficulty slider set to Easy",ar:'phone'},
    {id:"tour-5",title:"Tour: proof",desc:"Step 5: start with self-attested.",tags:["onboarding"],alt:"Tour step 5: proof method, self-attested selected",ar:'phone'},
    {id:"setup-lockin",title:"Tour: lock in the first stake",desc:"A guided first stake, locked in with a swipe.",tags:["onboarding"],alt:"New stake sheet with the lock-in slider",ar:'phone'},
    {id:"setup-home",title:"Home with a first stake",desc:"A coach bubble points at the new stake.",tags:["onboarding"],alt:"Home with a coach bubble and the first active stake",ar:'phone'},
    {id:"setup-hold",title:"Tour: hold the stake",desc:"Press and hold the stake card.",tags:["onboarding"],alt:"Home during the hold-the-stake tutorial step",ar:'phone'},
    {id:"setup-menu",title:"Tour: stake menu",desc:"The long-press menu on a stake.",tags:["onboarding"],alt:"Long-press menu on a stake card",ar:'phone'},
    {id:"setup-tick",title:"Tour: tick the steps",desc:"Check off steps on the stake.",tags:["onboarding"],alt:"Stake details with steps being ticked",ar:'phone'},
    {id:"setup-prove",title:"Tour: submit proof",desc:"Prove the stake is done.",tags:["onboarding"],alt:"Submit proof screen",ar:'phone'},
    {id:"setup-markdone",title:"Tour: mark it done",desc:"Self-attested stakes are marked done.",tags:["onboarding"],alt:"Mark it done confirmation",ar:'phone'},
    {id:"setup-settled",title:"First stake settled",desc:"Dialog after the first win.",tags:["onboarding"],alt:"Stake settled dialog over a dimmed Home",ar:'phone'},
    {id:"setup-streak",title:"First streak",desc:"Day-one streak celebration.",tags:["onboarding"],alt:"One day streak with a flame",ar:'phone'},
    {id:"setup-firstwin",title:"Your first win",desc:"XP, leaves and streak, then the same loop for every stake.",tags:["onboarding"],alt:"First win summary with the Promise, Steps, Prove, Earn loop",ar:'phone'},
  ] },
  { id: "states-progress", label: "Progress, badges & shop", note: "Every state of the progression screens.", items: [
    {id:"badges-1",title:"Badge Cabinet",desc:"Unlocked badges up top, locked ones below with their requirements.",tags:["badges", "cabinet"],alt:"Badge Cabinet: Unlocked badges up top, locked ones below with their requirements.",ar:'phone'},
    {id:"badge-detail",title:"Badge: unlocked",desc:"Tap a badge for a 3D medal, unlock date and a Share button.",tags:["badges", "detail"],alt:"Badge: unlocked: Tap a badge for a 3D medal, unlock date and a Share button.",ar:'phone'},
    {id:"shop-1",title:"Leaf Shop",desc:"Leaf balance, streak freezes and the entry to profile flairs.",tags:["shop", "leaves"],alt:"Leaf Shop: Leaf balance, streak freezes and the entry to profile flairs.",ar:'phone'},
    {id:"flairs-1",title:"Profile flairs",desc:"Flairs by rarity tab, each with an Equip button.",tags:["flairs", "common"],alt:"Profile flairs: Flairs by rarity tab, each with an Equip button.",ar:'phone'},
    {id:"insights-1",title:"Insights: completion",desc:"Completion rate, best time and strongest level.",tags:["insights", "chart"],alt:"Insights: completion: Completion rate, best time and strongest level.",ar:'phone'},
    {id:"insights-2",title:"Insights: breakdowns",desc:"Success by difficulty and by verification mode.",tags:["insights", "chart"],alt:"Insights: breakdowns: Success by difficulty and by verification mode.",ar:'phone'},
    {id:"profile-menu",title:"Profile sheet",desc:"Level, insights, planner, subscription, badges and shop.",tags:["profile", "sheet"],alt:"Profile sheet: Level, insights, planner, subscription, badges and shop.",ar:'phone'},
  ] },
  { id: "states-planner", label: "Day Planner", note: "The wheel in each of its modes.", items: [
    {id:"planner-1",title:"Planner: new block",desc:"A new block being placed on the 24-hour wheel.",tags:["planner", "wheel"],alt:"Planner: new block: A new block being placed on the 24-hour wheel.",ar:'phone'},
    {id:"planner-edit",title:"Planner: edit mode",desc:"A fully planned wheel (18h), with edit hint and Add block.",tags:["planner", "edit"],alt:"Planner: edit mode: A fully planned wheel (18h), with edit hint and Add block.",ar:'phone'},
    {id:"planner-load",title:"Planner: saved wheels",desc:"The Load sheet with saved wheels.",tags:["planner", "saved"],alt:"Planner: saved wheels: The Load sheet with saved wheels.",ar:'phone'},
  ] },
  { id: "states-newstake", label: "New stake flow", note: "Every step of creating a stake.", items: [
    {id:"newstake-empty",title:"New stake: empty",desc:"The blank sheet with the prompt field.",tags:["new stake", "empty"],alt:"New stake: empty: The blank sheet with the prompt field.",ar:'phone'},
    {id:"newstake-ideas",title:"New stake: ideas",desc:"Start from an idea or let the sloth suggest one.",tags:["new stake", "ideas"],alt:"New stake: ideas: Start from an idea or let the sloth suggest one.",ar:'phone'},
    {id:"newstake-prefilled-2",title:"New stake: typing",desc:"Keyboard up while writing the goal.",tags:["new stake", "keyboard"],alt:"New stake: typing: Keyboard up while writing the goal.",ar:'phone'},
    {id:"newstake-deadline",title:"New stake: deadline picker",desc:"Date and time picker for the deadline.",tags:["new stake", "deadline"],alt:"New stake: deadline picker: Date and time picker for the deadline.",ar:'phone'},
    {id:"newstake-lockin",title:"New stake: lock in",desc:"Swipe to lock in the stake.",tags:["new stake", "swipe"],alt:"New stake: lock in: Swipe to lock in the stake.",ar:'phone'},
    {id:"newstake-toast",title:"New stake: validation",desc:"A toast asks for a difficulty before the stake can be locked in.",tags:["new stake", "error"],alt:"New stake: validation: A toast asks for a difficulty before the stake can be locked in.",ar:'phone'},
    {id:"newstake-friend-warn",title:"New stake: friend not on the app",desc:"A typed friend email shows an amber notice; the deadline presets and Lock it in follow.",tags:["new stake", "witness"],alt:"New stake: friend not on the app: A typed friend email shows an amber notice; the deadline presets and Lock it in follow.",ar:'phone'},
  ] },
  { id: "states-proof", label: "Stake details, proof & completion", note: "Submit proof differs by who verifies it.", items: [
    {id:"detail-2",title:"Stake details: status",desc:"Difficulty, status, locked-in time and deadline rows.",tags:["stake", "sheet"],alt:"Stake details: status: Difficulty, status, locked-in time and deadline rows.",ar:'phone'},
    {id:"proof-friend",title:"Submit proof: friend witness",desc:"Photo pager (up to 5) and the friend's email shown under the title.",tags:["proof", "witness"],alt:"Submit proof: friend witness: Photo pager (up to 5) and the friend's email shown under the title.",ar:'phone'},
    {id:"settled",title:"Stake settled",desc:"Dialog after a self-attested stake is marked done, with a link to Activity.",tags:["proof", "celebration"],alt:"Stake settled: Dialog after a self-attested stake is marked done, with a link to Activity.",ar:'phone'},
  ] },
  { id: "states-home", label: "Home & community", note: "Home with its optional cards, and the leaderboard.", items: [
    {id:"board",title:"Leaderboard",desc:"Weekly leaderboard with Worldwide and Your country tabs.",tags:["leaderboard", "empty state"],alt:"Leaderboard: Weekly leaderboard with Worldwide and Your country tabs.",ar:'phone'},
    {id:"home-plan",title:"Home: Today's plan",desc:"Planner card with the wheel, current and next block, above active stakes.",tags:["home", "planner"],alt:"Home: Today's plan: Planner card with the wheel, current and next block, above active stakes.",ar:'phone'},
    {id:"home-pulse",title:"Home: Your Pulse",desc:"Pulse carousel of updates above Today's plan.",tags:["home", "pulse"],alt:"Home: Your Pulse: Pulse carousel of updates above Today's plan.",ar:'phone'},
  ] },
  { id: "states-theme", label: "Settings & Vintage theme", note: "Settings, and the whole app re-skinned as Vintage.", items: [
    {id:"settings-classic",title:"Settings: Classic",desc:"Theme picker with Classic selected, plus home-screen toggles.",tags:["settings", "theme"],alt:"Settings: Classic: Theme picker with Classic selected, plus home-screen toggles.",ar:'phone'},
    {id:"settings-vintage",title:"Settings: Vintage",desc:"The same screen in the Vintage skin.",tags:["settings", "vintage"],alt:"Settings: Vintage: The same screen in the Vintage skin.",ar:'phone'},
    {id:"home-vintage",title:"Home: Vintage",desc:"Legal-pad home with leather header.",tags:["home", "vintage"],alt:"Home: Vintage: Legal-pad home with leather header.",ar:'phone'},
    {id:"goals-vintage",title:"Goals: Vintage",desc:"All Goals as a ruled notepad.",tags:["goals", "vintage"],alt:"Goals: Vintage: All Goals as a ruled notepad.",ar:'phone'},
    {id:"board-vintage",title:"Leaderboard: Vintage",desc:"Green felt leaderboard.",tags:["leaderboard", "vintage"],alt:"Leaderboard: Vintage: Green felt leaderboard.",ar:'phone'},
    {id:"badges-vintage",title:"Badge Cabinet: Vintage",desc:"Badges as a grouped list.",tags:["badges", "vintage"],alt:"Badge Cabinet: Vintage: Badges as a grouped list.",ar:'phone'},
    {id:"shop-vintage",title:"Leaf Shop: Vintage",desc:"Leaf Shop in the Vintage skin.",tags:["shop", "vintage"],alt:"Leaf Shop: Vintage: Leaf Shop in the Vintage skin.",ar:'phone'},
  ] },
  { id: 'ios', label: 'iPhone store art', note: 'App Store listing, iPhone 6.9".', items: store('iPhone', 'ios', 'phone') },
  { id: 'ipad', label: 'iPad store art', note: 'App Store listing, iPad 13".', items: store('iPad', 'ipad', 'ipad', TABLET_STORY) },
  { id: 'android', label: 'Android phone store art', note: 'Google Play listing, phone.', items: store('Android phone', 'and', 'phone') },
  { id: 'tab10', label: 'Android 10" tablet store art', note: 'Google Play listing, 10-inch tablet.', items: store('Android 10" tablet', 'tab10', 'tablet', TABLET_STORY) },
  { id: 'tab7', label: 'Android 7" tablet store art', note: 'Google Play listing, 7-inch tablet.', items: store('Android 7" tablet', 'tab7', 'tablet', TABLET_STORY) },
  { id: 'brand', label: 'Brand art', note: 'Store feature graphics and the App Store creative.', items: [
    { id: 'appstore-header', title: 'App Store header', desc: 'Pattern banner with the app name, used on the App Store page.', tags: ['brand', 'banner'], alt: 'The Lazy Tax App Store header banner', ar: 'wide' },
    { id: 'appstore-search', title: 'App Store search result', desc: 'Search-results creative: "Put your goals on the line".', tags: ['brand', 'banner'], alt: 'App Store search results creative', ar: 'wide' },
    { id: 'feature', title: 'Play feature graphic', desc: 'Banner at the top of the Google Play listing.', tags: ['brand', 'banner'], alt: 'Google Play feature graphic', ar: 'wide' },
  ] },
];

// Motion clips live in clips/<id>.mp4 (+ -poster.webp). Empty until recorded.
const CLIPS = [
  { id: 'new-stake', title: 'New stake sheet', desc: 'The sheet rises, scrolls through milestones, difficulty and who verifies.', alt: 'Screen recording of the New Stake sheet being scrolled' },
  { id: 'lock-in', title: 'Lock it in', desc: 'Swipe the thumb across to commit; the sheet closes and the stake lands on Home.', alt: 'Screen recording of swiping Lock it in on a new stake' },
  { id: 'stake-settled', title: 'Stake settled', desc: 'Marking a stake done fires confetti and a "Stake settled" dialog.', alt: 'Screen recording of the stake-settled celebration with confetti' },
  { id: 'badge-medal', title: 'Badge medal', desc: 'The unlocked badge is a 3D medal you can drag to spin and flip.', alt: 'Screen recording of dragging the First Steps badge medal around' },
  { id: 'theme-switch', title: 'Theme switch', desc: 'Switching to Vintage re-skins the whole app live; switching back wipes in a circle.', alt: 'Screen recording of switching between the Classic and Vintage themes' },
  { id: 'streak-extended', title: 'Streak extended', desc: 'The flame ticks from 5 to 6 days when a stake is settled on a new day.', alt: 'Screen recording of the streak celebration, the flame counting up a day' },
  { id: 'level-up', title: 'Level up', desc: 'Crossing an XP threshold bursts a sunray badge with the new level.', alt: 'Screen recording of the level-up celebration, the badge changing from 3 to 4' },
];

// Flow nodes: [id, label, route, column, row]. Edges come from lib/config/router.dart and the screens' push/go calls.
const FLOW_COLS = ['Start', 'Sign in', 'Set-up', 'Main tabs', 'Stake', 'More'];
const FLOW_NODES = [
  ['splash', 'Splash', '/', 0, 1],
  ['guest', 'Guest intro', '/guest', 0, 2],
  ['demo', 'Product demo', '/demo', 0, 3],
  ['accounts', 'Saved accounts', '/accounts', 1, 0],
  ['signin', 'Sign in', '/signin', 1, 1],
  ['signup', 'Sign up', '/signup', 1, 2],
  ['forgot', 'Forgot password', '/forgot-password', 1, 3],
  ['verify', 'Verify email', '/verify-email', 2, 1],
  ['country', 'Pick country', '/country', 2, 2],
  ['onboard', 'Onboarding', '/onboarding', 2, 3],
  ['firstwin', 'First win', '/first-win', 2, 4],
  ['vault', 'Home', '/vault', 3, 1],
  ['history', 'Goals', '/history', 3, 2],
  ['board', 'Leaderboard', '/leaderboard', 3, 3],
  ['activity', 'Activity', '/activity', 3, 4],
  ['reviews', 'Reviews', '/reviews', 3, 5],
  ['new', 'New stake', '/vault/new', 4, 0],
  ['detail', 'Stake details', '/vault/stake/:id', 4, 1],
  ['proof', 'Submit proof', '/proof/:id', 4, 2],
  ['review', 'Review proof', '/reviews/:id', 4, 5],
  ['profile', 'Profile', '/profile', 5, 0],
  ['progress', 'Your Progress', '/progress', 5, 1],
  ['planner', 'Day Planner', '/day-planner', 5, 2],
  ['market', 'Marketplace', '/marketplace', 5, 3],
  ['pro', 'Pro upgrade', '/pro', 5, 4],
  ['settings', 'Settings', '/settings', 5, 5],
  ['vintage', 'Vintage theme', '/settings (theme)', 5, 6],
];
const FLOW_EDGES = [
  ['splash', 'guest'], ['splash', 'signin'], ['splash', 'vault'], ['splash', 'accounts'],
  ['guest', 'demo'], ['demo', 'signup'], ['accounts', 'signin'], ['signin', 'forgot'], ['signin', 'signup'],
  ['signin', 'vault'], ['signup', 'verify'], ['verify', 'country'], ['country', 'onboard'], ['onboard', 'firstwin'], ['firstwin', 'vault'],
  ['vault', 'history'], ['vault', 'board'], ['vault', 'activity'], ['vault', 'reviews'],
  ['vault', 'new'], ['vault', 'detail'], ['detail', 'proof'], ['reviews', 'review'], ['new', 'vault'],
  ['vault', 'profile'], ['profile', 'progress'], ['profile', 'planner'], ['profile', 'market'], ['profile', 'pro'], ['profile', 'settings'], ['settings', 'vintage'],
];

// Happy path: [label, caption, screenshot id or null]
const JOURNEY = [
  ['Sign up', 'Create an account and verify your email.', 'signup'],
  ['Set up', 'Pick a username and country, finish onboarding, win your first stake.', 'setup-username'],
  ['Home', 'Your stakes, streak and XP in one place.', 'home-plan'],
  ['New stake', 'Say what you will do and by when.', 'newstake-empty'],
  ['Choose a witness', 'Self, friend or community verifies you.', 'newstake-lockin'],
  ['Do it', 'Track the stake until the deadline.', 'detail-2'],
  ['Prove it', 'Submit proof for your witness to review.', 'proof-friend'],
  ['Settled', 'Win and earn XP, or pay the lazy tax.', 'settled'],
];

// Which flow node each screenshot belongs to (store art and brand shots have none).
const FLOW_OF = {
  'splash-1':'splash','splash-2':'splash','splash-3':'splash','splash-4':'splash',
  'accounts':'accounts','activity':'activity','pro-active':'pro','review-proof':'review','review-proof-2':'review','pro-upgrade':'pro',
  'app-1':'vault','app-2':'new','app-3':'new','app-4':'detail','app-5':'proof','app-6':'progress','app-8':'history','app-9':'reviews','app-7':'planner',
  'guest-intro':'guest','demo':'demo','signup':'signup','signin':'signin','forgot':'forgot','verify':'verify',
  'setup-username':'country','setup-country':'country','setup-done':'verify','tour-welcome':'onboard','tour-1':'onboard','tour-2':'onboard','tour-3':'onboard','tour-4':'onboard','tour-5':'onboard',
  'setup-lockin':'onboard','setup-home':'onboard','setup-hold':'onboard','setup-menu':'onboard','setup-tick':'onboard','setup-prove':'onboard','setup-markdone':'onboard','setup-settled':'onboard','setup-streak':'firstwin','setup-firstwin':'firstwin',
  'badges-1':'profile','badge-detail':'profile','profile-menu':'profile','shop-1':'market','flairs-1':'market','insights-1':'progress','insights-2':'progress',
  'planner-1':'planner','planner-edit':'planner','planner-load':'planner',
  'newstake-empty':'new','newstake-ideas':'new','newstake-prefilled-2':'new','newstake-deadline':'new','newstake-lockin':'new','newstake-toast':'new','newstake-friend-warn':'new',
  'detail-2':'detail','proof-friend':'proof','settled':'proof','board':'board','home-plan':'vault','home-pulse':'vault',
  'settings-classic':'settings','settings-vintage':'vintage','home-vintage':'vintage','goals-vintage':'vintage','board-vintage':'vintage','badges-vintage':'vintage','shop-vintage':'vintage',
};
const FLOW_SHORT = { accounts:'Accounts', forgot:'Forgot pw', progress:'Progress', detail:'Details', leaderboard:'Board' };

// Present everything in the order a user meets it, with screens of the same flow node side by side.
const EXTRA = [
  { id: 'splash-1', title: 'Splash: logo fades in', desc: 'The sloth logo fades in on launch.', tags: ['onboarding', 'splash'], alt: 'Splash screen with the sloth logo fading in', ar: 'phone' },
  { id: 'splash-2', title: 'Splash: ripples', desc: 'Soft rings ripple out from the logo.', tags: ['onboarding', 'splash'], alt: 'Splash screen with rings rippling around the sloth logo', ar: 'phone' },
  { id: 'splash-3', title: 'Splash: tick ring', desc: 'A ring of ticks lights up around the logo.', tags: ['onboarding', 'splash'], alt: 'Splash screen with a ring of ticks around the sloth logo', ar: 'phone' },
  { id: 'splash-4', title: 'Splash: progress arc', desc: 'A blue arc sweeps around the logo as the app loads.', tags: ['onboarding', 'splash'], alt: 'Splash screen with a progress arc around the sloth logo', ar: 'phone' },
  { id: 'accounts', title: 'Saved accounts', desc: 'Returning users pick a saved account to continue. Emails blurred.', tags: ['onboarding', 'accounts'], alt: 'Welcome back screen listing saved accounts with blurred emails', ar: 'phone' },
  { id: 'activity', title: 'Activity', desc: 'Timeline of recent stake events: created, approved and rejected. Emails blurred.', tags: ['activity', 'nav'], alt: 'Activity timeline with created, approved and rejected stake events', ar: 'phone' },
  { id: 'review-proof', title: 'Review proof', desc: 'A witness sees the stake, its context and status before deciding.', tags: ['witness', 'reviews'], alt: 'Review proof sheet showing the stake, description and stake context', ar: 'phone' },
  { id: 'review-proof-2', title: 'Review proof: submitted photo', desc: 'The submitted proof photo, with Reject and Approve buttons pinned at the bottom.', tags: ['witness', 'reviews'], alt: 'Review proof sheet scrolled to the submitted photo with Reject and Approve buttons', ar: 'phone' },
  { id: 'pro-upgrade', title: 'Pro upgrade: choose a plan', desc: 'Without Pro, the upgrade screen lists the perks and offers Monthly or Yearly plans.', tags: ['pro', 'profile'], alt: 'Pro upgrade screen with Monthly and Yearly plan cards and a Select a plan button', ar: 'phone' },
  { id: 'pro-active', title: 'Pro upgrade: already subscribed', desc: 'When Pro is active, the upgrade screen lists the perks and swaps the buy button for Manage Subscription.', tags: ['pro', 'profile'], alt: 'Pro upgrade screen showing You are already subscribed and a Manage Subscription button', ar: 'phone' },
];
const ALL = Object.fromEntries([...GROUPS.flatMap(g => g.items), ...EXTRA].map(i => [i.id, i]));
const group = (id, label, note, ids) => ({ id, label, note, items: ids.map(x => ALL[x]) });
const byId = Object.fromEntries(GROUPS.map(g => [g.id, g]));
const ORDER = {
  'states-setup': ['splash-1', 'splash-2', 'splash-3', 'splash-4', 'guest-intro', 'demo', 'signup', 'accounts', 'signin', 'forgot', 'verify', 'setup-done', 'setup-username', 'setup-country'],
  'states-onboarding': ['tour-welcome', 'tour-1', 'tour-2', 'tour-3', 'tour-4', 'tour-5', 'setup-lockin', 'setup-home', 'setup-hold', 'setup-menu', 'setup-tick', 'setup-prove', 'setup-markdone', 'setup-settled', 'setup-streak', 'setup-firstwin'],
};
Object.entries(ORDER).forEach(([id, ids]) => { byId[id].items = ids.map(x => ALL[x]); });
GROUPS.splice(0, GROUPS.findIndex(g => g.id === 'ios'), // everything before the store art is rebuilt below
  byId['states-setup'], byId['states-onboarding'],
  group('states-home', 'Home', 'The main dashboard and its optional cards.', ['app-1', 'home-plan', 'home-pulse']),
  group('states-tabs', 'Goals, leaderboard, activity & reviews', 'The other bottom-nav tabs.', ['app-8', 'board', 'activity', 'app-9', 'review-proof', 'review-proof-2']),
  group('states-newstake', 'New stake flow', 'Every step of creating a stake.', ['newstake-empty', 'newstake-ideas', 'newstake-prefilled-2', 'app-2', 'app-3', 'newstake-friend-warn', 'newstake-deadline', 'newstake-toast', 'newstake-lockin']),
  group('states-proof', 'Stake details, proof & completion', 'Submit proof differs by who verifies it.', ['app-4', 'detail-2', 'app-5', 'proof-friend', 'settled']),
  group('states-progress', 'Profile, badges & progress', 'The profile sheet and the progression screens.', ['profile-menu', 'badges-1', 'badge-detail', 'app-6', 'insights-1', 'insights-2', 'pro-upgrade', 'pro-active']),
  group('states-planner', 'Day Planner', 'The wheel in each of its modes.', ['app-7', 'planner-1', 'planner-edit', 'planner-load']),
  group('states-shop', 'Leaf Shop & flairs', 'Spend Leaves on streak freezes and profile flairs.', ['shop-1', 'flairs-1']),
  group('states-theme', 'Vintage theme', 'Pick the theme in Settings, then the whole app re-skinned as Vintage.', ['settings-classic', 'settings-vintage', 'home-vintage', 'goals-vintage', 'board-vintage', 'badges-vintage', 'shop-vintage']),
);
