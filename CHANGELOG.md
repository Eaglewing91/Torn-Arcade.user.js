# 📝 Torn Arcade changelog

Every Torn Arcade update since 2.2.0, newest first. Dates are in TCT (Torn City Time).

- **Install or update:** [Torn-Arcade.user.js](https://github.com/Eaglewing91/Torn-Arcade.user.js/raw/main/Torn-Arcade.user.js), or Settings → Check for updates on the phone.
- **Art Packs** (Tornies Art, Character Art) are separate optional scripts; their updates are noted with the Torn Arcade version that first asked for them.
- **Server** changes (online play, leaderboards, trades) are noted with the version they shipped with.

---

## 2.69.4 — 2026-12-28
### Fixed
- **Tornies could stay on "Loading map…" for ever**, mostly on iPhones after switching to another app. If the saved map pictures don't answer, the map is now drawn again instead.
- **Chess on a phone held sideways:** the bottom of the board was off the screen. The whole board now fits, with the moves beside it.
- **Rotfall's sound** comes back after another app has used the speaker on iPhones.
- **Saves kept in the browser's larger storage** are tried again if a phone cut that storage off in the background.

## 2.69.3 — 2026-12-28
### Fixed
- **Rotfall showed an empty grey screen in Torn PDA on iPhone.** PDA cancels pages that are built into a script, so Rotfall never loaded. It now loads without needing one.
- **Rotfall's screen size in Torn PDA:** its styling was ignored there, which would have left the game in a small box. It now fills the screen.

## 2.69.2 — 2026-12-27
### Fixed
- **Lost saves when storage is full.** Torn PDA gives all scripts one small shared storage, and drops new saves without an error once it's full. Torn Arcade now checks every save and keeps any that didn't fit in the browser's larger storage, on the same device. If neither has room, you're told.
- **Tornies welcome gift:** it goes into your save straight away, so closing the game during the nickname question no longer loses it.

## 2.69.1 — 2026-12-16
### Fixed
- **Angry Bogies level 16 stayed locked** for players who had already finished level 15. It now opens as soon as the game loads.

## 2.69.0 — 2026-12-16
### Added
- **Ten new Angry Bogies levels (16 to 25):** Eastside Blocks, Rail Yard, Frostbite Lodge, City Hall Steps, The Chop Shop, Cemetery Gates, Pharma Labs, Container Port, Golden Jackpot and The Penthouse. They carry on the same difficulty curve as levels 1 to 15: each hideout is a little wider and tougher than the last, with more thugs and one or two Bogies to spare. Bosses wait on levels 20, 24 and 25.
- **Level pages:** the level screen shows fifteen levels at a time, with arrows (or ← →) to turn the page.

### Changed
- Finishing level 15 now opens level 16. Stars and best scores for levels 1 to 15 are kept, and the Total score leaderboard counts all 25 levels.

## 2.68.0 — 2026-12-04 (server)
### Added
- **Two new Rotfall leaderboards:** Total Kills and Total Boss Kills. They add up every checked online run (Online play and a verified Torn ID), so they start from zero today. Boss kills in a run are capped to what that run's time allows.

## 2.67.1 — 2026-12-04
### Changed
- **Rotfall: permanent Double Coins is gone from the serum shop.** It made coins too easy. Anyone who bought it gets their 40 serum back, with a note the next time Rotfall opens. The one-run Double Coins boost (8 serum) is unchanged.

## 2.67.0 — 2026-12-04
### Added
- **Rotfall long-term awards:** six award tracks with Bronze, Silver, Gold and Platinum medals, paying 5, 10, 15 and 25 serum:
  - Body Count (50k, 150k, 500k, 1M kills)
  - Survivor (5, 20, 50, 100 hours survived)
  - Boss Hunter (50, 150, 400, 1,000 bosses)
  - Daily Grinder (15, 50, 150, 365 Daily Challenges)
  - Long Haul (Endless runs of 20, 30, 45, 60 minutes)
  - Veteran (100, 300, 750, 2,000 runs)
- **Seven new challenge awards, 10 serum each:** Armory (evolve every weapon), Nightmare City (all 6 stages on Nightmare), Every Face (a Hard clear with every character), Untouchable (clear a stage without a hit), Pacifist Start (last 3:00 with only your starting weapon), Loyal (finish the loyalty calendar 3 times) and Podium (top 3 in a Daily Challenge, online).
- The Awards page shows each track on one line with the medal you've reached, a progress bar and the next reward.
- Kills, bosses, Daily Challenges, Endless times and runs you've already played count straight away. Total time survived starts counting from this update.

## 2.66.4 — 2026-12-04
### Changed
- **Tornies saves more often:** on every new map, after every battle (win, catch or run away), and every 30 seconds while you walk around, as well as when you leave the game, close the page or switch away.

## 2.66.3 — 2026-12-04
### Fixed
- **Saves could be lost with Torn open in more than one tab** (including Torn PDA tabs left open in the background). Each tab kept its own copy of everything Torn Arcade stores and wrote the whole copy back on any change, so an older tab could write over a Tornies save made in another. Game saves now have their own storage, and every change re-reads what's stored and updates only that one thing.
- **Tornies keeps a second copy of your save** in the browser and uses it if the main save is ever missing.
- Saved data stored as text (as some userscript apps do) is read correctly.

## 2.66.2 — 2026-12-03
### Changed
- **Better loyalty calendars** in Tornie Triad (Daily reward) and Rotfall: a "Day 7 of 30" header with a progress bar and the next big reward, a large Claim button at the top showing what you get, today's day glowing, ticks on the days you've claimed, and the card and serum days picked out in their own colours.

## 2.66.1 — 2026-12-03 (server)
### Changed
- **Tornie Triad ranks need 5 times the XP:** Pickpocket 75, Hustler 200, Dealer 400, Enforcer 700, Fixer 1,100, Lieutenant 1,600, Underboss 2,250, Kingpin 3,100, Legend 4,250. Your XP is kept; your rank is worked out again from it.

## 2.66.0 — 2026-12-03
### Added
- **Tornie Triad main menu:** a title screen with your rank and XP, tokens, cards collected and daily reward, and big buttons for Play the computer, Play online, Card Log, Daily reward, Leaderboards, How to play and Ranks. The hand picker has a Menu button back to it.
- **Main menu** button after every Tornie Triad match.

## 2.65.0 — 2026-12-03
### Added
- **Play everything with the D-pad.** In Chess, Tornie Triad, Territories, Leaderboards and the Art Pack pages a green box moves to the nearest thing you can press, and A presses it, like a tap. Chess moves, Triad cards and Territories builds all work from the buttons.
- **Game controllers:** plug in an Xbox, PlayStation or other controller and it works the Torn Deck: sticks and D-pad, A, B, X, Y, the bumpers, Menu for the Quick Menu and View for Home. The right stick scrolls.
- **Right stick and trackpads** on the Deck scroll long pages (Settings, the Card Log, Leaderboards).
- **Home screen badges:** with Online play on, game tiles show how many invites, turns and trades are waiting.
### Changed
- Leaderboards and the Art Pack pages use the whole Deck screen.
- Settings on a phone held sideways: tabs along the top and one column.
- Wording in Settings now says Torn Arcade instead of the phone (Torn chat on top, notifications, Online play).
- The Territories start screen is centred in two even columns on the Deck.
### Fixed
- Pressing a key in Chess could cause a script error.

## 2.64.1 — 2026-12-03
### Changed
- **Redeem code** moved from the Tornies section to General in Settings.
- Torn Deck Settings fill the screen: categories down the left like a console, with bigger rows and icons on the right.

## 2.64.0 — 2026-12-03
### Added
- **Quick Menu** on the Torn Deck's Menu button: Resume, Home, All settings and Lock, plus Sound, Volume, Full screen and Torn Deck switches. The open game pauses while it shows; B closes it.
- **Settings on the Torn Deck** use the whole screen: tabs along the top (General, Notifications, Online, Games, Tornies, Data, About) with the options in two columns.
- **Gamepad control for Settings and the Quick Menu:** the D-pad moves a highlight, A presses or switches, left and right move the volume slider, L and R change tabs, B goes back.

## 2.63.3 — 2026-12-03
### Changed
- Tornie Triad on the Torn Deck: bigger cards on the hand picker, in the Card Log and on the end-of-game screen. They now grow with the screen.

## 2.63.2 — 2026-12-03
### Changed
- **New Torn Deck home screen**, laid out like a console: the game you last played (or the one you pick) shown big with Play and Leaderboards, your nine games in a row below, and the Art Packs underneath. Arrow keys or the D-pad move along the row, A or Enter plays. Leaderboards, Settings, the clock and Lock are along the top. The phone keeps its own home screen.

## 2.63.1 — 2026-12-03
### Changed
- The sidebar link is now called **Torn Deck** (was Mobile Phone), and so is the floating button on pages without the sidebar.

## 2.63.0 — 2026-12-03
### Added
- **Torn Deck**, a handheld games console that replaces the phone on PCs. The screen is widescreen and much bigger (about 1400 × 880 on a 1080p monitor), and games scale up to fill it. Rotfall plays widescreen across the whole screen, Chess gets a big board with the move list beside it, and Tornie Triad uses the classic table: your opponent's hand on the left, the board in the middle, yours on the right. Leaderboards, Settings and the Art Pack pages sit in a taller column in the middle.
- **Working controls:** D-pad and left stick = arrow keys, A = Space, B = Back, X = Enter, Y = the game's extra key (Upgrade in Faction Defence, End turn in Territories, Retry elsewhere), L = Shift, R = Pause. Home, Menu (Settings) and Lock buttons on top. Each press is one key in the open game; nothing is sent to Torn.
- **Full screen:** the corner button on the Deck hides the console and fills the window (and the screen, where the browser allows). Esc or the button again to leave.
- **Phones and Torn PDA:** held sideways, the Deck fills the screen with touch controls either side (Tornies' own touch pad steps aside, and game side panels are slimmer); held upright, it's the full-screen phone as before.
- **Settings → Torn Deck** switches back to the phone.
- A one-time **Meet the Torn Deck** note the first time it opens, with a button to keep using the phone.

## 2.62.1 — 2026-12-03
### Fixed
- Rotfall's buttons did nothing on Torn: Torn's page security blocked the game's code inside its frame. The code now runs from Torn Arcade itself, and the frame only shows the game.

## 2.62.0 — 2026-12-03 (server 1.12.0, Character Art 1.9.0)
### Added
- **Rotfall**, a new app on the home screen: a zombie horde survivor in a fallen Torn City. Six stages (Westgate, Torn City Hospital, Midtown Subway, City Centre Mall, The Docks, TornTech Lab) on Normal, Hard and Nightmare, plus Endless and a Daily Challenge. Ten weapons with evolutions, seven survivors, gear, upgrades and mastery.
- **No shop for real money.** Coins are earned in runs. **Serum** comes from the 30-day loyalty calendar, the Daily Challenge leaderboard, or a coin swap (2,500 coins each, up to 10 a day).
- **Rotfall leaderboards** (Online play, verified): Daily Challenge, Endless, Most Kills and Nightmare Clears. Runs are checked with a ticket from the server; the Daily Challenge top 10 win serum or coins.
- **Character Art 1.9.0** adds Rotfall's illustrated zombies, bosses and survivors. Without it the game draws its own.
### Changed
- Terms of Service (Online play): the server also keeps your Rotfall leaderboard scores and Daily Challenge prizes.

## 2.61.0 — 2026-12-03
### Removed
- **Legend of Aethra** and the Legends folder are gone from the phone, with its Soundtrack app, touch pad button and the page events that linked it. If you installed the Legend of Aethra scripts, you can remove them in Tampermonkey; Torn Arcade no longer uses them.

## 2.60.1 — 2026-12-03
### Changed
- Tornie Triad: better choices when a game ends. Against the computer: **Rematch** (same hand and kind of game), switch between **Real Game** and **Practice Game**, **Random hand**, **Card Log** and **Change hand**. If a Real Game cost you a card from your hand, you're asked to pick a new one. Against another player: **Rematch** (sends them a Practice Game invite), **Online games** and **Change hand**.
- Tornie Triad: play tokens are only for games against the computer. Real Games against other players are free (still 1 a day with the same player). Needs server 1.11.1.

## 2.60.0 — 2026-12-03 (server 1.11.0)
### Added
- **Tornie Triad card codes.** The Dev app can make a signed code for up to 10 Tornie Triad cards (any cards, Mythicals too), for one Torn ID, with an optional end date and message. Players redeem it in Settings → Redeem code or in Tornie Triad's Card Log (Online play needed). The server checks the signature, that the code is theirs and that it hasn't been used, then adds the cards.

## 2.59.1 — 2026-12-03
### Changed
- Tornie Triad has an illustrated app icon, matching the other games.

## 2.59.0 — 2026-12-03 (server 1.10.0)
### Added
- **Tornie Triad online** (with Online play on and your Torn ID verified). The server keeps your card collection and runs every online game, so cards, tokens and XP can't be faked.
  - **Your collection:** 10 starter cards plus a bonus card. More come from Real Games, the 30-day **loyalty calendar** (tokens every day, a card every 5th day) and **Trade up** in the **Card Log** (5 spare cards of a tier for one of the next tier). Completing a whole tier gives bonus tokens.
  - **Real Game:** 1 play token (10 free every Torn day; bonus tokens stack to 30). The winner picks one of the loser's 5 cards, face down. A draw moves nothing, and a player with only 5 cards keeps them. Win: 3 + the opponent's rank in XP; draw 2; loss 1. Each rank-up gives 3 tokens.
  - **Practice Game:** free, 1 XP for a win, no cards change hands.
  - **Against other players:** invite by Torn ID or Quick match, as a Real Game (1 a day with the same player) or a Practice Game. 45 seconds a turn; run out of time and a card is played for you, up to 3 times. Invites and your turn show as notifications on the phone.
  - **Send Card:** up to 3 cards a day to another player who has played. Mythicals too. You always keep at least 5.
  - **12 leaderboards** in the Leaderboards app: Most Wins, Top Duelists (rating from Real Games between players), This Week, Win Streak, Card Log, Most Cards, Mythicals, Ultra Rares, Top Rank, Perfect Games, Combo Kings and Most Loyal.
- Offline, Tornie Triad stays as it was: Practice Games with every Tornie as a card, on your device.
### Changed
- Terms of Service (Online play): the server now also keeps your Tornie Triad collection, tokens, XP and cards sent or received; opponents see your name, Torn ID, rank and the cards you play.

## 2.58.0 — 2026-12-03
### Added
- **Tornie Triad**, a new app on the home screen: a card game with your Tornies on a 3×3 board. Every Tornie (1–179, and 180–257 with Ravenport) is a card with four numbers and a tier: Tier 1–5, Ultra Rare and Mythical. Place your five cards in turn and flip your opponent's by beating the touching number.
- Rules you can switch on or off: Open, Same, Same Wall, Plus, Combo, Sudden Death (up to 5 replays) and Random.
- Practice Games against computer players who get tougher as your rank goes up, from Rookie to Legend. Your rank, rules and hand are kept on your device; no cards are won or lost yet.
- Pick your hand with search and sorting, or Random 5. Cards use the Tornies Art Pack pictures, or the drawn Tornies without it.

## 2.57.2 — 2026-11-17
### Fixed
- Sound in the phone's games no longer goes silent after playing Legend of Aethra on an iPhone or iPad. When Aethra took the speaker, iOS left the phone's sound "interrupted", and the phone only knew how to wake it from "suspended". It now wakes from any stopped state, on the next sound or the next tap or key in the phone.

## 2.57.1 — 2026-11-15
### Changed
- New illustrated app icons for Legend of Aethra (four Crystals around a sword) and the Aethra Soundtrack (a crystal harp), on the home screen's Legends folder too.

## 2.57.0 — 2026-11-14
### Added
- **Legend of Aethra** in the Legends folder: a 16-bit style role-playing game with turn-based battles, five acts, a world map with vehicles, the Arcana card game and more. It's a separate, optional script (about 2.2 MB) with an optional Soundtrack script (an original 45-track score, about 16 MB), and it sits in the folder next to its Soundtrack, like Varrowmere. It plays inside the phone and talks to it only through page events; it makes no requests and needs no API key.
- **A size warning** on Aethra's pages in the folder and in the README: the game and Soundtrack are large scripts, and some mobile browsers and userscript managers may not be able to install or run them. The game still plays without the Soundtrack.
### Changed
- The phone's **speaker button, volume slider and 🎮 touch pad** now control Legend of Aethra.
### Removed (for now)
- **Legend of Varrowmere is taken out of the Legends folder for the time being.** Torn Arcade no longer links to it: no Varrowmere icons, Soundtrack page, Settings → Preload Legend, 2.54 notice or Varrowmere leaderboards, and the phone sends it no page events. Your Varrowmere saves are kept by the game itself, on your device.

## 2.56.2 — 2026-11-12
### Changed
- **Every game in Torn Arcade is free, Legend of Varrowmere included.** The badge and notes on the Legends folder, the game's page, the 2.54 notice and the README now say so.

## 2.56.1 — 2026-11-12
### Back
- **Torn Arcade is back**, exactly as it was in 2.55.2 before the pause: every game, Tornies, the phone apps, online play and trades. Your saved progress was kept on your device the whole time, so everything carries on where you left it.

## 2.56.0 — 2026-11-03
### Paused
- **Torn Arcade is temporarily down while Torn staff review it**, to make sure it fully complies with Torn's scripting rules and advertising rules. This version only adds the Mobile Phone link, which shows a notice that Torn Arcade is paused. It runs no games, makes no requests of any kind and stores nothing. Your saved progress is kept on your device and will be there when Torn Arcade returns.

## 2.55.2 — 2026-11-01
### Fixed
- **Anton The Bunnster no longer brings final evolutions to an early fight.** His Tornies now always start from the first stage of their family and only evolve as far as their level allows (a Lv 10 Anton brings a Gutterat, not a Rodfather). Families you only meet later in the game, like Lidlurk or Aceprowler, only join his team once yours is near the level they turn up in the wild.

## 2.55.1 — 2026-11-01
### Changed
- Legend of Varrowmere's help text shows its new keys: **F** to talk, lift and open, **Space** (or X) to use your item.

## 2.55.0 — 2026-11-01
### Added
- **Tornies Field Guide.** A full guide to all 257 Tornies, Ravenport included: a walkthrough of every place with the Tornies you can find there (level, day and night odds, fishing rods), the starters, gifts and Legendaries and how to unlock them, and a page for every Tornie with its stats, evolutions, weaknesses, resistances and moves. Open it from the phone's **Settings → Tornies → Tornies Field Guide**, or in Tornies from **OPTIONS → Field Guide**. It opens as a PDF on GitHub in a new tab.

## 2.54.9 — 2026-10-31
### Fixed
- The volume slider (Settings) now sets Legend of Varrowmere's volume too. Needs Legend of Varrowmere 1.0.7 (the app shows ↻ until you update).

## 2.54.8 — 2026-10-31
### Fixed
- The phone's speaker (mute) button now mutes Legend of Varrowmere too, including while it's playing. Needs Legend of Varrowmere 1.0.5 (the folder shows an update badge until you have it).

## 2.54.7 — 2026-10-31
### New
- Legend of Varrowmere: a **touch pad** like Tornies' (D-pad, Sword, Item and Talk buttons, plus Dash, Map and Menu). Turn it on or off with **🎮** in the top bar while the game is open; it's on by default on touch screens. **Space** now talks and opens, and a **mouse click** swings the sword. Needs Legend of Varrowmere 1.0.4 (the folder shows an update badge until you have it).

## 2.54.6 — 2026-10-31
### Changed
- Legend of Varrowmere and its Soundtrack now show an **update badge (↻)**, like the Art Packs, when your copy is older than the version this phone needs. The Legends folder shows the badge too. An out-of-date game can't be played until you update it: its page shows an Update button instead of Play. Your saves are kept.

## 2.54.5 — 2026-10-31
### Changed
- If your copy of Legend of Varrowmere is too old to play inside the phone (before 1.0.2), tapping it now shows an **Update** button instead of opening the game in a window over the page. You can still tap Play there to use the old window.

## 2.54.4 — 2026-10-31
### Fixed
- The Soundtrack app could show Part 2 as not installed after you installed it, while your copy of Legend of Varrowmere was still an older version. Each part is now detected directly, and the app tells you when the game needs updating (with an Update button) to play both parts.

## 2.54.3 — 2026-10-31
### Fixed
- Legend of Varrowmere's music was distorted and crackly: it had been squeezed too hard to fit in one script. The Soundtrack is now **two scripts** (Part 1 and Part 2, about 1.8 MB each) at much higher quality. The Soundtrack app in the Legends folder shows both parts with an Install button for each. Needs Legend of Varrowmere 1.0.3.

## 2.54.2 — 2026-10-31
### Changed
- **Legend of Varrowmere now plays inside the phone**, turned sideways like Tornies, instead of in its own window over the page. Tap Home (or press Esc) to go back; the game saves. Needs Legend of Varrowmere 1.0.2 (older versions still open in their own window).

## 2.54.1 — 2026-10-31
### Changed
- Settings: **Prepare all maps** is now **Preload Tornies**, so it's clear it only covers Tornies.

### New
- Settings → Legends: **Preload Legend** (off by default). When it's on, Legend of Varrowmere gets itself ready in the background whenever you open the phone, so it starts straight away. Nothing is downloaded or saved; it only uses some extra memory on that page. Needs Legend of Varrowmere 1.0.1.

## 2.54.0 — 2026-10-31
### New
- **Legend of Varrowmere**, a new top-down action-adventure in the style of the 16-bit classics, in a new **Legends** folder on the home screen. Explore the kingdom of Varrowmere and fight through 19 dungeons with keys, switches, puzzles and unique bosses.
- It comes as two separate optional scripts, so each stays under 2 MB: the **game** (1.5 MB) and its **Soundtrack** (1.3 MB). Tap either app in the folder to install it. Once the game is installed, tapping it locks the phone and opens the game; closing the game brings the phone back.
- A one-time "What's new" notice explains all of this the first time you open the phone after updating.
- **Legend of Varrowmere leaderboards**: Total playtime, Completion and Monsters defeated, in Leaderboards (My scores and 🌐 Global). Each board takes the best of your three save files. The game hands its numbers to the phone when you close it; the game itself never sends anything, and the global boards still need Online play.
  - **Completion** counts chests opened (50%), dungeon bosses beaten (30%) and gear owned (20%).

### Server
- Server 1.9.0: the three Legend of Varrowmere boards.

## 2.53.0 — 2026-10-31
### Removed
- Torn Invasion and Deal or No Deal have been retired from the phone, along with their leaderboard tabs. The phone now has seven game apps.
- The optional **Torn Arcade - Invasion** script is no longer offered. If you have it installed, you can remove it from Tampermonkey; it does nothing without the Invasion app.

## 2.52.1 — 2026-10-31
### Fixed
- Tornies: the Record Board in the Battle Tower showed a line of code instead of your streaks and Battle Points.

## 2.52.0 — 2026-10-30
### Changed
- Faction Defence: the Sniper has been toned down. It now has a shorter range, fires more slowly and costs $300 (was $250). It's still the best answer to armour and bosses, but a wall of Snipers no longer holds every map on its own.

### New
- Faction Defence: **Smoke runners**. These raiders hide in a cloud of smoke, so Snipers can't see them until they're close. Gunners, Cannons, Molotovs and Tasers hit them normally. They join the raids part-way through each map.
- Faction Defence: **Swarm waves**. On waves 15 and 25 a tight pack of Bikers comes in behind the usual raid. Splash damage and slows are your friends.
- Faction Defence: **Overtime**. After you win a map you can choose to keep going: endless waves that keep getting harder, with a Juggernaut every fifth wave, until your HQ falls. Every Overtime wave you clear adds to that game's score, and your progress is saved as you go.
- Faction Defence: **new global leaderboards**, **Total score** and **Highest wave**.
  - **Total score** adds up your best game on each of the six maps. Every game now ends with a score: 1,000 per wave cleared, up to 10,000 for HQ health left, 5 per raider defeated, a speed bonus for winning in under 30 minutes of game time (fast-forward doesn't count, calling waves early does), 1 per $10 left over, minus 500 per Air strike used, and 2,000 per Overtime wave. The total is then multiplied by the map's difficulty, from x1.0 on Westgate to x1.5 on Racket HQ.
  - **Highest wave** is the furthest you've got on any map, Overtime included.

### Server
- Server 1.8.2: the Faction Defence Total score and Highest wave boards.

## 2.51.0 — 2026-10-29
### Removed
- Dirty Bombs has been retired from the phone, along with its leaderboard tab. The phone now has nine game apps.

## 2.50.1 — 2026-10-29
### Changed
- Torn Territories: games against the computer now count towards your global Territories rating (Classic, Flight Paths 12 and Flight Paths 16), as long as you're signed in online and only one person is playing. Wins and losses both count, at half the step of an online game, and harder computer players are worth more. Your new rating shows in the game log when the game ends.

### Fixed
- Deal or No Deal now has its own illustrated app icon (added in 2.50.0).

### Server
- Server 1.8.1: rated results for Territories games against the computer.

## 2.50.0 — 2026-10-28
### New
- **Deal or No Deal** (the **DoND** app), a new game on the phone, played like the UK TV show. 22 sealed boxes hide amounts from 1 cent to $250,000, and one of them is yours. Open 5 boxes, then 3 at a time over 6 rounds; after each round the Banker phones with an offer for your box: **DEAL** or **NO DEAL**? Now and then he offers a swap instead. Turn him down every time and you win whatever is in your box. Pretend money only, nothing to do with your Torn cash.
- Global leaderboard for Deal or No Deal: the biggest win.

### Server
- Server 1.8.0: the Deal or No Deal leaderboard.

## 2.49.8 — 2026-10-27
### Fixed
- The phone could still close on Torn's maintenance page. It now also survives the page rebuilding its whole layout, and after a reload it opens again straight away.

## 2.49.7 — 2026-10-27
### Fixed
- The phone closed by itself after a couple of seconds while Torn was down for maintenance. It now stays open, and if the maintenance page reloads, the phone opens again.

## 2.49.6 — 2026-10-27
### Changed
- Tornies: smoother text and battles on slower phones and computers. The game draws new areas in the background during quiet moments; on slower devices it now waits while text is being typed out or a battle is animating, and works in smaller pieces. Most noticeable on a first visit to Ravenport.

## 2.49.5 — 2026-10-25
### Fixed
- Tornies: walking into a building in Ravenport could freeze the game on a black screen with no sound. Every Ravenport door now works, and a save stuck that way loads just inside the building.

## 2.49.4 — 2026-10-25
### Fixed
- Tornies: the screen stayed black during the SS Bogie voyage and a few other Ravenport scenes. The text now shows on the black screen as it should.

## 2.49.3 — 2026-10-25
### Fixed
- Tornies: after beating the Champion, the Hall of Fame and credits were hidden behind a black screen. They show properly now.

## 2.49.2 — 2026-10-25
### Changed
- Developer gift codes can now include Ravenport Tornies, the new Training Discs and teleports to Ravenport's towns and Arenas. Redeeming one without the Ravenport add-on explains what's needed instead of failing.

## 2.49.1 — 2026-10-25
### Fixed
- Tornies: players who had already been to the Private Island before 2.47.6 can now find the jungle secret too. Ask the castaway.

## 2.49.0 — 2026-10-25
### New
- **Tornies: the Ravenport expansion.** A new optional add-on script, **Torn Arcade - Ravenport** ([install](https://github.com/Eaglewing91/Torn-Arcade.user.js/raw/main/Torn-Arcade-Ravenport.user.js)), opens a whole new region across the sea for Champions. Sail there on the SS Bogie from the Docks.
  - The neon city of Ravenport, Routes 26–40, Skyridge, Saltmarsh, Wyrmhold, and a few places best found for yourself.
  - 78 new Tornies in a new **Ravenport Log** (switch sections with START in the Tornie Log), two new types, **Dragon** and **Fairy**, and new moves you can only learn there.
  - Three new Arenas with medals of their own, a gang that runs the city, and a story with some very old secrets.
  - Once the story is done, the Ravenport line runs trains between Ravenport and Midtown.
  - A new **Ravenport** app sits next to the Art Packs on the phone's bottom row, with an install link and a gallery of the Tornies you've caught there.
- Tornies: the Federal Capsule is no longer one of a kind. Once you're Champion, Tornie Supplies get one in now and then ($50,000). Every shop shares the same supplier, so after someone buys it, the next one takes a while to arrive.
### Changed
- Tornies: Arena puzzles can now have conveyor belts.
- Tornies: a save that has been to Ravenport asks for the add-on if it's missing, rather than loading without it.

## 2.48.0 — 2026-10-25
### New
- Tornies: held items. Give a Tornie an item from the new HELD ITEMS pocket; take it back from TEAM → ITEM. A small icon shows who's holding something.
  - **Radiant Orb:** its holder earns 50% more battle experience.
  - **Twin Shard:** its holder gets half the battle experience even without fighting.
  - **Lucky Penny:** doubles prize money from a trainer battle the holder took part in.
  - **Box of Chocolate Bars, Sports Sneakers, Flak Jacket, Paperweight, Smoke Bomb**, and type boosters **Brass Knuckles, Lighter, Taser, Water Pistol**.
- Tornies: a black-market dealer in the back of Lucky's Pawn sells held items. Some are gifts for story milestones instead; if you're already past one, it arrives by phone as you play.
- Tornies: new in Tornie Supplies as you collect medals: Energy Gummy, Power Chew and Snack Pack (restore move uses, in or out of battle), Lawyer's Business Card (gets you out of any cave or building) and Night Capsule (much better at night).
### Changed
- Tornies: a Tornie sent in an online trade leaves its held item behind in your bag.

## 2.47.7 — 2026-10-25
### Changed
- Tornies: battle balance. Boss teams now have one strong Tornie with the rest a few levels lower, like the classic games, and the jump in difficulty from the Racket HQ to Dr. Graves is smoother. Arena Leaders and other bosses occasionally make a less-than-perfect move.
- Tornies: trainer Tornies' hidden stats grow more gently with your medals; only the final challenges are at full strength.
- Tornies: a few stronger wild Tornies around Route 13 and the Old Hospital District for training.
- Tornies: prize money now follows the classic games (base pay × level of the last Tornie, without the old bonuses), and repeat Champion purses are $10,000.

## 2.47.6 — 2026-10-25
### Changed
- Tornies: the Trainer Card shows each medal's name under it.
- Tornies: some secrets run a little deeper now.

## 2.47.5 — 2026-10-24
### New
- Developer codes can now include a teleport to any town or Arena entrance in Tornies (for helping players who are stuck). Like gift codes, they're signed, work for one player only and can be used once.

## 2.47.4 — 2026-10-24
### Fixed
- Tornies: the Northridge Arena ice puzzle has a fairer layout (about five slides, several ways through).
- Tornies: Defibrillators can now be used in battle on a fainted Tornie.
### Changed
- Tornies: Tornies now "faint" instead of being "hospitalised", and you "black out" when your whole team faints, like the classic games.

## 2.47.3 — 2026-10-23
### Fixed
- Tornies: coming back up the ladder from the Warehouse Cold Store no longer traps you behind the crates. Crates and gates are only set up when you walk in through a room's way in; arriving any other way (up a ladder, or loading a save made inside) finds the way already clear.

## 2.47.2 — 2026-10-23
### Changed
- Tornies: a certain someone gets out a bit more these days. Keep your wits about you on the road.

## 2.47.1 — 2026-10-23
### Fixed
- Tornies: Racket Thug Rocco in the Racket HQ now repeats the password when you talk to him after the battle, so it's easy to find again if you missed it.
- Tornies: after the daily reset, saying "Not now" to a trainer's rematch gives their usual line instead of a generic one, so hints aren't lost.
### Changed
- Tornies: the Factory Generator Room thug who shared Rocco's name is now called Bruno.

## 2.47.0 — 2026-10-23
### New
- Tornies: every Arena except Westgate has its own layout and a puzzle, after the classic games' Gyms:
  - **Midtown (Volt):** find the live fuse boxes to switch off the electric barriers. Some boxes are duds.
  - **Docks (Reef):** valves raise one bridge and sink another; work out the right order.
  - **Park Greenhouse (Ivy):** a hedge maze with trainers hiding in the dead ends.
  - **Industrial (Forge):** push crates on trolleys to clear the way.
  - **Casino (Ace):** quiz machines open the gates. A wrong answer means a battle first.
  - **Hospital (Graves):** a dark ward of teleport pads. Not every pad leads forward.
  - **Northridge (Rhea):** slide across the ice and use the rocks to stop.
- Tornies: the Docks Warehouse has a second floor. Push crates in the Loading Bay to reach the ladder, then cross the icy Cold Store to Slick and Captain Reef.
- Tornies: the Old TornTech Factory has a Generator Room. Switch on both generators, each guarded by a Racket Thug, to power the security door to Knuckles.
- New trainers in several Arenas and both buildings.
### Changed
- Crates and switches reset when you leave a room, so a puzzle can never leave you stuck.
- Leaders, teams, medals, rewards and the story are unchanged. Medals you've already won are kept, and you can walk in and explore.
### Fixed
- If a save was made somewhere that's now solid in a redrawn room, the game starts you at that room's entrance.

## 2.46.9 — 2026-10-23
### Fixed
- Tornies: you can get into the Old TornTech Factory again. Racket Thug Rio was standing on the doorstep and never moved; the two thugs now stand either side of the door and battle you as you go in.
### Changed
- Tornies: like the classic games, if a second trainer can also see you, they challenge you straight after the first battle.

## 2.46.8 — 2026-10-23
### Fixed
- Tornies: the Gauntlet Pass guards can no longer be walked round without all eight medals (plants now stand either side of the stairs).
- Tornies: the Outer Ring officers on Route 20 now stand in the gap itself, so the Ring stays closed until you're Champion.
- Tornies: Ranger May in the Ice Cave now stands beside the narrow gap instead of in it, so the hidden Whiteout Disc and Energy Bar behind her can be reached. She still battles you as you pass.
- Tornies: your rival can no longer be walked past on Routes 3, 13 and 19; the ambush now covers the whole path.

## 2.46.7 — 2026-10-23
### Changed
- Tornies: the Golden Torn Casino is more like a classic Game Corner. The dealer and the gambler now just chat instead of battling.
- Two Racket Thugs, Nicky and Sal, now work the casino floor (the Racket takes a cut of the slots). They leave once Don Varro is beaten. High Roller Montgomery in the VIP Lounge still battles.
### Fixed
- Tornies: you can no longer slip past the bouncer in Lucky's Pawn and down the ladder without Knuckles's card key. Shelves now stand either side of the ladder.

## 2.46.6 — 2026-10-23
### Fixed
- Tornies: palm trees no longer appear around people standing inside the Golden Torn Casino. Indoor maps loaded from the copy saved on your device were redrawing their front layer with outdoor objects (this could also put stray signs, lamps or crates in other buildings).

## 2.46.5 — 2026-10-23
### Changed
- Tornies now has its own game clock with morning, day and night, like the classic handheld games. One full cycle is 30 minutes of play: Morning 4 minutes, Day 10 minutes, Night 16 minutes.
- The clock only runs while you're playing Tornies, so everyone sees every time of day. It's saved with your game, and a new game starts at dawn.
- The start menu shows the time of day and how long until it changes (for example "Morning · 3 min to Day").
- Morning has a soft warm light outdoors. Night-only Tornies, legendaries and events follow the game clock; morning counts as day.
- Weather is unchanged and still shared by everyone on Torn City Time.

## 2.46.4 — 2026-10-23
### Changed
- Tornies: when you use a Training Disc or Field Disc, the team list shows ABLE, NOT ABLE or LEARNED beside each Tornie, so you can see who can learn the move before picking. Old Betty's Whiteout lesson shows the same.

## 2.46.3 — 2026-10-23
### New
- Tornies: daily trainer rematches. After each Torn City Time midnight, trainers you've beaten are ready to battle again. They won't ambush you; talk to them and they'll offer a rematch.
- After you become Champion, rematch teams are much stronger: at least 12 levels higher, with their best Tornie at level 60 or more, evolved to match.
### Changed
- Training Discs from trainers are still given only for the first win; rematches pay normal prize money and count towards trainer merits.

## 2.46.2 — 2026-10-23
### Fixed
- Tornies: when your whole team faints, you now wake up at the last Tornie Clinic you walked into, not back at home. You no longer need to talk to the nurse for a Clinic to count.

## 2.46.1 — 2026-10-23
### Changed
- Leaderboards are now live: Tornies sends your numbers as they change (playtime at most every 5 minutes, and straight away when you leave Tornies).
- An open Global board refreshes itself about every 30 seconds, so new scores appear without reopening it.

## 2.46.0 — 2026-10-23
### New
- Four new Tornies global boards: Total playtime, Merit points, Golden Tornies and Fish caught.
- Server: accepts the four new boards, with sensible limits.

## 2.45.3 — 2026-10-23
### Fixed
- Mirabit now faces its opponent in Tornies battles.

## 2.45.2 — 2026-10-22
### Changed
- Timed reminders are a single on/off switch, always with 2 minutes' warning.

## 2.45.1 — 2026-10-22
### Fixed
- The Key 1 / Key 2 table text is readable on Torn's page (it was showing black).
- The timed reminders row no longer repeats what the key table already says.

## 2.45.0 — 2026-10-22
### New
- Settings: "Torn chat over the phone" (on by default) keeps Torn's chat bar and chat windows above the phone while it's open. This is a display change only; nothing is clicked or sent.
- Torn Territories: a coin toss decides who places and rolls first.
### Changed
- Online Chess: a game only changes ratings once both players have made a move, and only between two different accounts.
- The Torn page behind the phone is no longer blurred, which makes taps on the phone snappier.

## 2.44.2 — 2026-10-22
### Changed
- Settings compares Key 1 and Key 2 side by side in a table.

## 2.44.1 — 2026-10-22
### Changed
- Classic Torn Territories: the deck now has 5 Councillor's Favour cards (was 7). Computer rivals were winning too often by buying them. Games already started keep their deck.

## 2.44.0 — 2026-10-21
### New
- Timed reminders: a 2-minute warning before you land, leave hospital or jail, your drug/booster/medical cooldowns end, energy or nerve is full, your faction chain times out, an Organized Crime is ready, and about unused refills before the new day.
- Two Custom API key options, clearly shown in Settings:
  - Key 1 (user > basic, events) for event notifications and online play.
  - Key 2 adds travel, cooldowns, bars, refills and organizedcrime for the timed reminders.
- Reminders make one api.torn.com request a minute while the phone is open; nothing is stored.

## 2.43.2 — 2026-10-21
### Changed
- Torn Territories online: 45 seconds per action, and every move you make (placing a road, building, trading) resets your timer. A whole turn is capped at 4 minutes.
- Chess texts updated to 45 seconds a move.

## 2.43.1 — 2026-10-21
### Fixed
- Online Chess and Territories moves no longer wait (up to 20 seconds) behind the live-game connection on some browsers and userscript managers.
### Changed
- Server: online Chess move clock raised to 45 seconds.

## 2.43.0 — 2026-10-21
### New
- Tornie trade anti-cheat: the server remembers every traded Tornie and its owner. Only the owner can offer it, it can't be in two trades at once, and its stats can't change, so a Tornie copied from an old save can't be traded.
- Refused attempts are flagged for the developer; trade bans and revoked Tornies are possible.
### Changed
- Older versions are asked to update before trading.
- Terms updated to cover anti-cheat records (see the README).
- Server 1.7.0.

## 2.42.1 — 2026-10-21
### Changed
- Tornie trades are online only. The old send-it-yourself trade codes are gone; TRADE at the Clinic Tornie Locker goes straight to safe online trades.
- The Trader merit now counts a completed online trade.
- Settings: "Cheat code" renamed to "Redeem code".

## 2.42.0 — 2026-10-21
### New
- Chess: classic Staunton pieces, three computer levels, online play with a move clock and a Chess rating leaderboard.
- Public games and Quick match for Chess and Torn Territories (invites still work).
- Torn Territories police raid artwork (Character Art 1.8.0).
- Server 1.6.0.

## 2.41.0 — 2026-10-21
### New
- Torn Territories: Flight Paths expansion. Torn City plus four islands named after Torn destinations, flight routes, moving flights, Overseas Connections, Smuggler's Dens and the Air Marshal. First to 12 or 16 Respect, playable online with its own rating board.
- A Custom API key option with a Generate button.
- Character Art 1.7.0: sky, Smuggler's Den and Air Marshal artwork.
### Changed
- Classic Territories uses the large map only, first to 14 Respect (games already started keep their rules).
- Phones and Torn PDA: single-column new game screen; the board opens zoomed and scrollable; redesigned build list.
- Server 1.5.0.

## 2.40.0 — 2026-10-21
### New
- Fresh start: every game except Tornies resets once on each device so everyone starts the global leaderboards level. Your Tornies save, codes, settings and API key are untouched.
- A one-time notice for existing players explains online play and the fresh start.
### Changed
- Faction Defence: 30 waves. From wave 21 Racket crews are tougher and bigger, with the Juggernaut finale at wave 30. Milestones at waves 10 and 20, and the Armoury opens after wave 20.
- Torn Invasion 3.1.0: resets once and starts season 2 scores.
- Server 1.4.0: scores need Torn Arcade 2.40.0 or later.
### Fixed
- The Lock button can no longer be covered by the big clock.

## 2.39.0 — 2026-10-21
### New
- Cloud saves for verified online players (off until you turn them on): Tornies, Faction Defence, Egg Dash, Angry Bogies, best scores and a Territories game in progress sync between devices.
- If two devices both changed a game, the phone shows both and asks which to keep.
- Sync now and Delete my cloud saves buttons. Deleting your online account deletes them too.
- Server 1.3.0.

## 2.38.1 — 2026-10-21
### Changed
- Settings, the script header and the README say which API key each feature needs. No game needs a key.

## 2.38.0 — 2026-10-21
### New
- Torn Territories online (optional): invite up to 3 players by Torn ID. The server runs the game with the same rules as the phone, with hidden hands, trades between players and online ratings. If a player runs out of time, the computer makes that move.
- Tornies: safe online trades at the Clinic Tornie Locker, with the server as middleman.
- Phone notifications for invites, your move and trades.
### Changed
- Leaderboards Global tab shows a Rank / Name / ID / Score table.
- Flappy Torn: Hard only, with one leaderboard.
- Server 1.2.0 and 1.2.1.

## 2.37.0 — 2026-10-20
### New
- Scores becomes the Leaderboards app with two tabs: My scores (this device, works offline) and Global (every game, top 50 and your rank).
- Server 1.1.0: best-score boards for every game.

## 2.36.1 — 2026-10-20
### Fixed
- On short screens the home screen shrinks to fit, so the Leaderboards and Settings icons are never cut off.

## 2.36.0 — 2026-10-20
### New
- Optional online play (off by default): verify your Torn ID with your key, play as a guest, sign out or delete your online account. The key is checked once and never stored.
- Global leaderboard for Torn Territories.
- Server 1.0.0.

## 2.35.5 — 2026-10-20
### Changed
- Esc acts as B in Tornies and goes back to the home screen in other apps; it no longer closes the phone.
- The home screen lock is now a labelled Lock button.
### Fixed
- Pawl gives the whole Mirabit clue again on a second visit.

## 2.35.4 — 2026-10-20
### Changed
- Torn Territories follows the board-game bank rules: 19 of each card (24 on the large map), and if the bank runs short, only a single faction owed gets what's left.
- Build buttons show pieces left; bank trades show the bank's stock.
### Fixed
- A win is checked straight after rolling.

## 2.35.3 — 2026-10-20
### Changed
- Torn Territories counter-offers spell out the whole deal, with an Accept counter button. A line under your hand shows what your last trade gave and got.

## 2.35.2 — 2026-10-20
### Changed
- Smarter computer rivals in Torn Territories: they won't hand you the last card you need when it matters, they make counter-offers, and they trade with each other.

## 2.35.1 — 2026-10-20
### New
- Torn Territories music (with an on/off switch) and sound effects.

## 2.35.0 — 2026-10-20
### New
- Torn Territories: a district-building board game. Build roads, safehouses and HQs, trade with rival factions and the harbours, dodge police raids and reach 10 Respect. Computer rivals (Easy/Normal/Hard), pass-and-play, faction colours, zoom, full screen and saved games.
- Character Art 1.6.0 adds the illustrated districts.

## 2.34.0 — 2026-10-20
### New
- Tornies: Move Coach in every Tornie Clinic ($500) teaches a Tornie any move from its own list that it's high enough level for.

## 2.33.0 — 2026-10-20
### New
- Tornies: 58 new moves (181 in all). Every type has weak, medium and strong attacks plus status moves, and Tornies of the same type can learn different moves.
- Eight new Training Discs in four shops.
### Changed
- Second types add four moves instead of the whole pool; Headbutt and Body Slam are no longer on every Tornie.
- Trainers only heal when hurt.

## 2.32.3 — 2026-10-20
### Changed
- Egg Dash: washing lines are lower and narrower, so a held jump clears them. Air-con units and chimneys are solid to land and run on.

## 2.32.2 — 2026-10-20
### Fixed
- Egg Dash Carrot Burst: you can jump during it, you land on lower roofs properly, you get a second of safety as it ends, and small step-ups no longer drop you through the roof.

## 2.32.1 — 2026-10-20
### Changed
- New Egg Dash app icon.

## 2.32.0 — 2026-10-20
### New
- Anton's Egg Dash: an endless rooftop runner.
- Character Art 1.5.0 adds the Egg Dash artwork; without it the game draws its own.

## 2.31.0 — 2026-10-20
### Changed
- Much faster page loads: only the Mobile Phone link is set up on each page, and the phone loads the first time you open it.

## 2.30.3 — 2026-10-20
### Fixed
- On Torn's mobile layout (phones, tablets, Torn PDA) the Mobile Phone link matches the other sidebar icons.

## 2.30.2 — 2026-10-20
### Changed
- If Torn Arcade - Invasion is out of date, the Invasion app shows an Update page instead of the game.

## 2.30.1 — 2026-10-20
### New
- Download and update badges on the Invasion icon, like the Art Pack apps. Invasion 3.0.2 adds an Update button on its title screen.

## 2.30.0 — 2026-10-20
### New
- Torn Invasion 3D: a new optional script, Torn Arcade - Invasion 3.0.0. A 3D alien shooter with the Downtown level, four animated alien types, pistol, shotgun and plasma rifle, achievements and more.
- The Invasion app links to it and hands over your old Invasion progress once.
- Invasion 3.0.1: jumping, tougher and faster aliens, Brute fireballs and charges, and one standard difficulty.

## 2.29.0 — 2026-10-20
### Changed
- Torn Invasion is under maintenance while it moves into its own script and is rebuilt in 3D. Your progress stays saved.

## 2.28.4 — 2026-10-20
### New
- Settings > About: Check for updates button.
### Changed
- Settings and the welcome note show the full version number.

## 2.28.3 — 2026-10-20
### Changed
- Tougher Tornies merits: higher catch, Golden, trainer, Super Rod and step goals. Battle Tower wins count toward trainer merits; new rewards for several merits.

## 2.28.1 – 2.28.2 — 2026-10-18
### Fixed
- The Brawler and Bot Bogies now face the targets.

## 2.28.0 — 2026-10-18
### New
- Angry Bogies: four new illustrated, animated Bogies (Slime, Fuzz, Brawler and Bot) and a new app icon.

## 2.27.0 – 2.27.7 — 2026-10-18
### New
- Faction Defence: 40 waves with bosses every ten waves (Enforcer, the new Riot Captain and the new Juggernaut).
- War Chest milestone payouts at waves 10, 20 and 30, with an Armoury visit after wave 30.
- Checkpoints: the game saves after waves 10, 20 and 30, with Continue and Restart on the map cards.
- Westgate Early Wave Bonus (+$7 for each of waves 1-9).
### Changed
- Faction Defence progress was reset once for the longer game (other games untouched).
- Boss waves must be cleared before the next wave starts.
- Starting a wave early never loses you a bonus: each wave's bonus is paid once its whole group has left the road.
### Fixed
- The War Chest can no longer show a negative payout.

## 2.26.0 – 2.26.1 — 2026-10-18
### New
- Phone themes: Classic, Neon Night, Crimson Syndicate, Casino Royale, Emerald Jungle and the light Riviera. Theme wallpapers come with Character Art 1.4.0.
### Changed
- Harder Angry Bogies levels 8-15 and about 12% tougher Faction Defence raiders.

## 2.25.0 – 2.25.3 — 2026-10-18
### New
- Faction Defence: six redrawn maps (Westgate, The Docks, Midtown, Casino Strip, Industrial Zone, Racket HQ). Your progress carries over. Character Art 1.3.x.
### Changed
- Build spots spread evenly along every road; The Docks has a single entrance.
- Clearer Faction Defence text and a redrawn Armoury.

## 2.24.0 – 2.24.1 — 2026-10-18
### New
- Faction Defence: a tower defence game with 4 maps (Character Art 1.2.0).
### Fixed
- Games wake up again after switching tabs (Faction Defence comes back paused).

## 2.23.0 – 2.23.2 — 2026-10-18
### New
- Angry Bogies: five new levels (11-15).
- Tornies gift codes switched on.
### Changed
- Angry Bogies levels 6-10 rebalanced, with fairer star scores.

## 2.22.0 – 2.22.2 — 2026-10-17
### New
- Signed one-time gift codes, and a developer-only Dev app for making them.

## 2.21.0 – 2.21.1 — 2026-10-17
### New
- Tornies: illustrated interiors and caves.
- Out of beta: a welcome note and a one-per-player Welcome Gift.

## 2.20.0 – 2.20.4 — 2026-10-17
### New
- Tornies: Running Shoes.
- New illustrated game icons.
- Character Art 1.1.0: Pawl remodel.
### Changed
- Maps are drawn only in quiet moments, fixing stutter.
- Torn-only licence across all scripts.

## 2.19.0 – 2.19.1 — 2026-10-17
### New
- Artwork moved into two optional Art Pack scripts (Tornies Art and Character Art), with Art Pack apps on the phone.
### Changed
- Maps always pre-load (the setting was removed).

## 2.18.0 – 2.18.2 — 2026-10-17
### New
- Tornies maps are saved on your device, with a Prepare all maps button.
### Changed
- Faster map loading, with no loading screen between maps.
- Removed Snake, Whack-a-Mole, Card Match and Shooting Range.
### Fixed
- Prepare all maps no longer gets stuck at 0%.

## 2.17.0 – 2.17.1 — 2026-10-17
### New
- Tornies: illustrated outdoor maps, made specifically for Torn Arcade.
### Changed
- Smoother maps.

## 2.16.0 — 2026-10-17
### New
- Tornies: move descriptions.

## 2.15.1 – 2.15.2 — 2026-10-17
### New
- Published on GitHub with a README and licence.
- Automatic updates from GitHub.

## 2.15.0 — 2026-10-17
### Changed
- Tornies: there's a new beta tester gift, a Lv 5 Mossfawn and 3 Energy Bars. You can claim it from the start menu even if you already claimed the Binkit.

## 2.14.1 — 2026-10-17
### Fixed
- Tornies: the small Tornie icons in the Team, Locker and Tornie Log lists are now cropped and centred. Tall, wide, small and big Tornies all line up neatly.

## 2.14.0 — 2026-10-17
### Changed
- Tornies: the early game is better balanced before Brick's Arena:
  - Leafhop (Plant) can now be found on Route 1 and Route 2.
  - Puddlefin (Water) can now be found on Route 2.
  - Dustdillo learns Sand Blast at level 10 instead of 15.
  - Wild Tornies on Route 1 and Route 2 give 1.5x EXP, so a new team can be trained up without a long grind.

## 2.13.0 — 2026-10-17
### New
- Tornies: a new animated title screen with custom illustrated artwork made specifically for Torn Arcade. It shows moonlit Torn City rooftops with twinkling stars, flickering windows, a glowing moon and the odd shooting star.
- Tornies: the three starters bob on the rooftops, and a light shimmer sweeps across the TORNIES logo.

## 2.12.0 — 2026-10-17
### New
- Tornies: tall grass now reacts to footsteps. The blades part and spring back, and a few leaves fly up as you walk through.
- Tornies: tall grass now covers the lower legs of anyone standing or walking in it, including other characters.

## 2.11.0 — 2026-10-17
### New
- Tornies: 77 character portraits, in custom illustrated artwork made specifically for Torn Arcade. They appear in trainer battle intros, on the Trainer Card, in the intro and in the outfit picker.
### Changed
- Tornies: walking sprites have been touched up to match the new portraits.
- Tornies: every character is now an adult:
  - The "Kid" trainer class is now "Rookie", and "Schoolgirl" is now "Scholar".
  - Dialogue across the game has been updated to match.

## 2.10.0 — 2026-10-17
### New
- Tornies: all 179 Tornies have new custom illustrated artwork made specifically for Torn Arcade. It replaces the old drawn sprites.
- Tornies: Golden Tornies show the new artwork in their own special colours.

## 2.9.2 — 2026-10-17
### New
- Tornies: there's a new secret merit. Its description stays hidden until you earn it.

## 2.9.1 — 2026-10-17
### Changed
- Tornies: the clues for Pawl's locked Project Genesis password have been reworked, so the puzzle is harder to guess outright.

## 2.9.0 — 2026-10-17
### New
- Tornies: two new Tornies bring the Tornie Log to 179.
- Synthex is the first APEX Tornie, stronger than any Legendary. It waits in the Origin Core, a new area deep below the Origin Depths, and has its own battle music.
- Mirabit is a mythical Tornie that can learn every Disc. To get it, help Pawl crack a password puzzle. Clues are hidden around Torn City.
### Changed
- Tornies: event-only Tornies don't count towards completing the Tornie Log, the Completionist merit or the Legendary merits.
- Tornies: event-only Tornies can't be traded.

## 2.8.3 — 2026-10-17
### Fixed
- Tornies: in the sewer, the chain-link fence can now be reached and cut.

## 2.8.2 — 2026-10-17
### New
- There's a Volume slider in Settings. It controls every sound and all music on the phone and changes smoothly as you drag it.

## 2.8.1 — 2026-10-16
### Changed
- Added a copyright and licence notice to the script and to Settings.

## 2.8.0 — 2026-10-16
### Changed
- Tornies: the whole soundtrack has been rebuilt in a Game Boy style, with melody, harmony, arpeggios, bass and drums.
- Tornies: there are now around 34 themes:
  - your home town, the lab, the city, early and later routes, the forest, the park, the docks, the islands, the sea and surfing
  - snow, caves, ice caves, the Origin Depths, spooky places, the casino, the factory, Racket hideouts
  - Clinics, shops, Arenas, the Council, the Battle Tower and the Day Care
- Tornies: battles have their own themes for wild Tornies, trainers, the Racket, Arena Leaders, your rival, the Council, Legendaries and Anton.
- Tornies: music no longer clicks or crackles.

## 2.7.6 — 2026-10-16
### Changed
- Tornies: Mud Fling now lowers accuracy 30% of the time, down from every time.

## 2.7.5 — 2026-10-16
### New
- Tornies: a thank-you gift for beta testers, a Lv 10 Binkit. Claim it once per save from the start menu.

## 2.7.4 — 2026-10-16
### Changed
- Angry Bogies: levels 6 to 10 have been rebuilt:
  - The forts are bigger, with taller towers and wider halls.
  - Blocks and thugs get tougher with each level.
  - Each level gives you more Bogies to throw.
  - The camera pulls further back so you can see the whole fort.
- Tornies: the early game has been rebalanced:
  - Starters learn their first type move at level 8.
  - Prof. Quinn now also gives you 3 Small First Aid Kits.
  - Brick's second Tornie is one level lower.
  - Wild Tornies on Route 2 are slightly higher level.
- Tornies: until you beat Brick, ordinary trainers often pick a random move.
- Tornies: trainers' Tornies get stronger as you win more medals.
- The Angry Bogies menu now says ten levels.
### Fixed
- Angry Bogies: tall stacks no longer take damage just from standing still.

## 2.7.3 — 2026-10-16
### New
- Angry Bogies: five new levels:
  - Torn City Park
  - Hospital District
  - Northridge
  - Council Plaza
  - Don Varro's Vault
- Angry Bogies: each new level has its own background. The new levels also add steel blocks, the toughest material yet.
### Changed
- Angry Bogies: bigger levels zoom the camera out.
- Angry Bogies: the level select screen now shows all ten levels in two rows. Number keys 1 to 9 and 0 pick a level.

## 2.7.2 — 2026-10-16
### Changed
- Tornies: Ranked Tornies are now called Golden Tornies, and the Ranked Charm is now the Golden Charm.
- Tornies: boosters work differently now:
  - You use them from the bag outside battle.
  - Each dose permanently raises one of a Tornie's stats, up to 10 doses per stat.
  - Xanax now fully restores one Tornie.
  - The Team screen shows how many doses each Tornie has taken.
- Tornies: booster prices and the Battle Tower prizes have been rebalanced.
- Tornies: gifts from townsfolk and finds at the dump are now mostly first aid kits, capsules and other useful items rather than boosters.
- Tornies: Anton The Bunnster turns up more often, about once every 5,000 steps. His drops are now mostly healing items and capsules.
- Tornies: trade codes now carry a Tornie's booster doses.

## 2.7.1 — 2026-10-16
### Changed
- Tornies: Training Discs are now used up once a Tornie learns the move. Field Discs can still be used again and again.
- Tornies: you can now buy the same Disc at the Battle Tower Prize Counter more than once.

## 2.7.0 — 2026-10-16
### New
- Tornies: six new Tornies, bringing the total to 177:
  - Lurelet and Gloomangler, deep-water anglers
  - Clampip and Pearlord, sea clams
  - Cadetling and Gladiatron, which only hatch from Battle Tower Eggs
- Tornies: there are two new fishing rods, the Good Rod and the Super Rod.
  - Find the fishing brothers in the Park and in Northridge to get them.
  - The new rods reach deeper water, where the fish are stronger and some kinds bite only on these rods.
- Tornies: there's a Tornie Day Care on Route 5:
  - Leave up to two Tornies there and they gain EXP with every step you take.
  - Two Tornies that get along may leave an Egg, which hatches as you walk.
  - Keep Eggs in the new Egg Case.
- Tornies: the Battle Tower in Council Plaza is a challenge for after the main story:
  - Bring three Tornies, all set to level 50, and win battle after battle in a row.
  - Wins earn Battle Points to spend at the Prize Counter.
  - Duke, the Tower Tycoon, guards the Silver Print and the Gold Print.
- Tornies: there are now merits on the Trainer Card, with progress bars, rewards, ranks and a pop-up each time you earn one.
### Changed
- Tornies: each Tornie now appears once per area in the Tornie Log's habitat list, with day and night sightings combined.

## 2.6.2 — 2026-10-16
### New
- Tornies: every move now has an attack animation themed on its type, like flames, splashes, lightning, ice shards, rockfalls and ghostly orbs.
- Tornies: healing, stat-boosting and status moves now have their own effects too.
### Changed
- Tornies: Tornie sprites are drawn at three times the detail, with cleaner outlines, softer shading and more detailed eyes.
- This build doesn't include the new music from 2.6.0 or the volume control from 2.6.1. They return in 2.8.0 and 2.8.2.
### Fixed
- Brings back features that were missing from 2.6.0 and 2.6.1:
  - Tornie trade codes
  - automatic repair of damaged Tornies saves
  - sliding your thumb across the D-pad to change direction
  - seeing into the next area at the edge of a map

## 2.6.1 — 2026-10-16
### New
- The speaker button now opens a volume control with a slider and a mute button.
- There's a Volume slider in Settings. It controls all sound in every game.

## 2.6.0 — 2026-10-16
### New
- Tornies: around 20 new music themes:
  - each town and each stretch of routes
  - night time and surfing
  - Clinics, shops, Arenas and the Racket
  - rival battles, the Council and Champion, Anton, and a dream theme
### Changed
- Tornies: the music now has drums and arpeggios.

## 2.5.10 — 2026-10-16
### Changed
- Tornies: on the touchscreen D-pad you can now slide your thumb from one direction to another without lifting it, and you turn straight away.

## 2.5.9 — 2026-10-16
### Changed
- Tornies: at the edge of an outdoor map you can now see into the area next door, as if looking down the road, instead of a plain border.
### Fixed
- Tornies: roads that ran off the edge of Torn City Park, the Casino Strip and Northridge with nothing on the other side are now closed off, so they no longer look like a way through.

## 2.5.8 — 2026-10-16
### New
- Tornies: you can now trade Tornies with other players. Choose TRADE at any Clinic Tornie Locker and send a Tornie from your team or your Locker to another player's Torn ID. This makes a trade code that you copy and send to them in a Torn message.
- Each trade code only works for the player it was made for, can only be used once and stops working if anything in it is changed. The Tornie leaves your save as soon as the code is made.
- A SENT CODES list lets you see and copy your codes again.

## 2.5.7 — 2026-10-16
### New
- A new secret code in Settings gives you 50 Energy Bars in Tornies.
### Fixed
- Tornies: damaged save data (missing moves or numbers) is now repaired automatically when the game loads, so it can no longer crash healing or battles.
- Tornies: if nobody in your team can fight when you load a game, they are patched up.
- Tornies: trainers no longer challenge you while your whole team has fainted. A battle with no healthy Tornie now sends you straight to be patched up.
- Tornies: being hospitalised now always heals your whole team.

## 2.5.6 — 2026-10-15
### Changed
- Tornies: the Private Island story with -Clansdancer has a new, longer goodbye and a twist ending. You wake up on the Coral Isles beach wondering whether it was all a dream, but you keep the rewards.
- Tornies: Old Pete has new things to say about the island once you've been.

## 2.5.5 — 2026-10-15
### New
- Tornies: a secret Private Island off the Coral Isles. Old Pete will row you out for $2,016. -Clansdancer is waiting inside with a story to tell and rewards to give, including a Ranked Sleetpup.
- Tornies: the Torn City Dump, reached through a service hatch in the fenced yard on Route 12. Search the junk heaps up to 5 times a day for cash, items and boosters.

## 2.5.4 — 2026-10-15
### New
- Tornies: 14 new character looks, including mohawks, afros, ponytails, pigtails, hoods, top hats, hard hats, beards, headbands, ties, aprons and jackets. Many trainers now dress for their job, and some townsfolk have new outfits too.
### Changed
- Tornies: every person in the game has been redrawn. They are slimmer, smoother and more detailed, and now have shading.

## 2.5.3 — 2026-10-15
### New
- Tornies: about 1 in 8 everyday characters now has a spare booster to give you, once each. A few of them are early in the game, when money is tightest.
### Changed
- Tornies: trainers now pay 25% more prize money, and Arena battles pay 50% more.

## 2.5.2 — 2026-10-15
### New
- Tornies: there are now 10 battle boosters based on Torn's drugs: Cannabis, Ecstasy, Ketamine, LSD, Opium, PCP, Shrooms, Speed, Vicodin and Xanax. Each has its own mix of stat changes, healing or move recharges.
- Like in Torn, every booster except Opium can overdose, which makes your Tornie pass out and fall asleep.
- A shady pharmacist on the Casino Strip sells the more risky boosters. The Old Hospital District counter stocks the painkillers.

## 2.5.1 — 2026-10-15
### New
- Tornies: there are now five field moves, taught by Field Discs that Arena Leaders give out with their medals:
  - Wave Rider lets you ride across water, and you can meet water Tornies on the way.
  - Sky Lift flies you to any town you've visited.
  - Floodlight lights up dark places.
  - Heavy Lift pushes boulders.
  - Rock Smash breaks boulders, which sometimes hide items or wild Tornies.
- A FIELD MOVES option has been added to the menu.
- Tornies: important trainers (your rival, Racket bosses and others) now give you a Training Disc the first time you beat them. Brick also hands over a Rubble Trap disc.
- Tornies: the first battle boosters have arrived. Xanax and Vicodin are sold by a pharmacist in the Old Hospital District and Casino Strip shops.
- Tornies: Anton The Bunnster sometimes drops a booster or disc as he runs away.
### Changed
- Tornies: Training Discs are now reusable and are earned rather than bought, so shops no longer sell them.
- Tornies: Pawl now gives you a Swarm Strike disc.
- Tornies: older saves automatically get the Field Discs for any medals already won.

## 2.5.0 — 2026-10-15
### New
- Tornies: outdoor areas now have weather (rain, snow and fog), which changes every 3 hours of Torn City Time. Everyone sees the same weather at the same time.
- Weather changes battles. Rain powers up Water moves and weakens Fire moves, snow powers up Ice moves, and fog powers up Spirit and Shadow moves.
- Tornies that like the current weather turn up twice as often.
- Tornies: background music, with original chiptune tracks for towns, routes, caves, indoors, the Casino Strip, snowy areas, spooky places, wild battles, trainer battles and big boss fights.
- A Music on/off option has been added to the Tornies options menu.
### Changed
- Tornies: when the weather isn't clear, it is shown next to the area name as you arrive.

## 2.4.9 — 2026-10-15
### Changed
- Tornies: Anton The Bunnster is now much rarer. He appears about once every 10,000 steps and never twice within 1,000 steps.

## 2.4.8 — 2026-10-15
### Changed
- Tornies: losing a battle now costs 10% of your money for the hospital bill instead of half. If Anton The Bunnster beats you, he mugs you for 10% first.

## 2.4.7 — 2026-10-15
### Changed
- Tornies: losing to Anton The Bunnster now gets you mugged rather than just hospitalised.
### Fixed
- Tornies: at the end of a battle, the winning Tornie now slides away before its trainer steps forward, so the two no longer overlap.

## 2.4.6 — 2026-10-15
### New
- Tornies: Anton The Bunnster, a trickster in a pink bunny hood, can now pop up almost anywhere and try to mug you. His team is built on the spot to match yours.

## 2.4.5 — 2026-10-15
### New
- Tornies: Pawl now turns up again as the story goes on:
  - At the Old Power Station he gives you a Disc.
  - At the Strip Hotel he challenges you to a battle, with 3 Armoured Capsules as the prize.
  - In the post-game Dev Room he wants a rematch, with 3 Energy Bars as the prize.

## 2.4.4 — 2026-10-15
### New
- Tornies: meet Pawl, a coder still working in the Old TornTech Offices. He'll give you a Bytemite.
- Tornies: characters can now wear glasses.

## 2.4.3 — 2026-10-15
### New
- New game: Angry Bogies, a slingshot physics game. Fling Bogies at the Racket's hideouts and knock out every thug across 5 levels (Westgate, The Docks, Casino Strip, Industrial Zone and Racket Hideout). Each level has 3 stars to earn.
- Angry Bogies has special Bogies: the Triple Bogie splits into three, the Ban Hammer Bogie slams down and the Mod Bomb Bogie explodes. Tap or press Space mid-air to use their power.
- Angry Bogies stars are shown on the Scores screen.

## 2.4.2 — 2026-10-15
### New
- Tornies: your Bag is now split into pockets (Medicine, Capsules, Discs, Key Items and Other). Switch between them with left and right.
### Changed
- Tornies: about 6 in 10 regular trainers now use one of the new Tornies that suits where they stand. Older Tornies on their teams also grow into their new final forms. Arena Leaders and story bosses keep their teams.

## 2.4.1 — 2026-10-15
### New
- Tornies: each Tornie Log entry now has a Habitat page (press A) showing where to find it, including fishing spots, night-only and rare encounters, and what it evolves from.

## 2.4.0 — 2026-10-15
### New
- Tornies: 50 new Tornies, taking the Tornie Log from 121 to 171:
  - New families and baby forms.
  - Very rare finds: Goldgnaw, Clovebun, Fogfox, Pearlurk and Piggibank.
  - Three new legendaries: Neonarch, Mimesite and Astrafox.
- Tornies: several older Tornies now evolve further. For example, Stagrapple evolves into Stagtitan and Wreckasaur into Demolith.
### Changed
- Tornies: almost every original Tornie has a new name. For example, Budling is now Pawsprout, Lootling is now Pickpockit and Unolith is now Genesite. Dialogue across the game has been updated to match.

## 2.3.7 — 2026-10-15
### New
- Two new secret codes in Settings: one gives you 25 Energy Bars, and one turns on Double XP for the next hour of Tornies play. While Double XP is on, the time left is shown on screen.

## 2.3.6 — 2026-10-15
### New
- Optional Torn event notifications. Add an API key with events access (user > events) in Settings, and your new Torn events will appear as notifications on the phone while it's open. Tap a notification to open your Events page.
- The key is only ever sent to the official Torn API, and nothing is checked while the phone is closed. Notifications can be switched off in Settings.

## 2.3.5 — 2026-10-15
### New
- Tornies: flats, offices, hotels and shops now have their own interiors, and many have several floors joined by stairs. Rooftops have hidden items and new people to talk to.
- Tornies: new upper floors in the story buildings: Bank Offices, Police Cells, Printing Room and a VIP Lounge. The VIP Lounge has a new trainer, High Roller Montgomery.

## 2.3.4 — 2026-10-15
### New
- Settings now lists every game with a short description.
- A beta notice now appears on the home screen. Dismiss it and it stays away until the next version.

## 2.3.3 — 2026-10-15
### New
- Tornies: hidden items now give off a faint twinkle every few seconds, so sharp-eyed players can spot them.
### Changed
- The TornPhone is now called the Mobile Phone throughout.

## 2.3.2 — 2026-10-15
### Changed
- Tidied up the About section in Settings.

## 2.3.1 — 2026-10-15
### Changed
- The secret code for 5 Energy Bars has changed.

## 2.3.0 — 2026-10-15
### Changed
- Tornies: every outdoor town and route has been rebuilt at a much bigger, classic handheld-RPG size. The changes include winding paths, one-way ledges, tall grass, ponds and trees.
- Tornies: neighbouring routes and towns now join up so you can walk straight between them.
- Tornies: towns have many new houses, flats and shops to visit, with new people to talk to. One of them is a Torn Academy with handy battle tips.
- Tornies: existing saves are moved safely onto the new maps.
### Fixed
- Tornies: the Coral Isles ferry now drops you in the right place.
- Tornies: building doors are drawn on more building types.

## 2.2.0 — 2026-10-15
### New
- New game: Torn Invasion, a Doom-style alien shooter:
  - Fight through 8 levels: Downtown Breach, Hospital Wing, The Hive, City Sewers, Torn City Casino, The Docks, Mothership Hangar and The Queen's Chamber.
  - Weapons are the Pistol, Shotgun and Plasma Rifle. You face Grunts, Spitters, Brutes, Crawlers, Drones and the Alien Queen, and exploding barrels add extra chaos.
  - Choose Easy, Normal or Hard difficulty. Clear a level to unlock the next one.
  - Includes a level automap, plus tiered achievements tracked across all your runs.
  - Play with mouse and keyboard or with touch controls. Options include mouse sensitivity, invert Y and a graphics quality setting.
  - Your Torn Invasion progress is shown on the Scores screen. A new Settings option deletes it.
- Tornies: a Town Map has been added to the menu. It shows Torn City's cities, towns, landmarks and routes, with a marker for where you are.
### Changed
- Pressing Escape in a game now closes any open in-game panel first, before leaving the game.
