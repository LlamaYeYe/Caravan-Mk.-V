# Caravan for the Pip-Boy 3000 Mk V

**Version 1.0.1** | Fallout: New Vegas card game | Wand Company Pip-Boy 3000 Mk V

Play **Caravan**, the card game from Fallout: New Vegas, on your wrist. Build three caravans worth 21 to 26, beat one of fourteen Mojave opponents and take their bottle caps. The whole game was rebuilt from scratch for the Pip-Boy 3000 Mk V: a crisp two-colour **orange and green** screen laid out for the Mk V's rounded screen, new card art, and a small memory footprint so it runs match after match without running out of room. It plays and looks like the Pip-Boy 3000a version.

The Mk V has no Fallout 3 / Fallout: New Vegas modes of its own, so the main menu has a row, **Fallout Color Modes**, that switches the game between them. Press it and the screen recolours at once; the choice is kept. In **Fallout: New Vegas mode** all text and all cards are orange and everything else (frames, panels, bars, lines and the selection) is green. In **Fallout 3 mode** it is the other way round: text and cards are green and everything else is orange. The game starts in Fallout: New Vegas mode the first time.

## What you get

**The game**

- Player-vs-CPU Caravan with randomized 54-card decks
- Number cards, Aces, Jacks, Queens, Kings and Jokers
- Three caravans per player, ascending and descending, with same-suit overrides
- 21-26 selling range, proper tie handling, two-of-three win detection
- Disband Caravan, and the opening discard / redraw
- 14 Fallout: New Vegas Caravan opponents, picked at random
- Rematch, or Challenge New Opponent
- Built-in Tutorial and a Rules / Controls screen

**Bottle caps**

- You and your opponent each have your own bottle caps (500 to start)
- The ante can never be more than either side owns
- When a side runs out, Caravan offers a reset that puts both sides back to 500
- Animated win / loss Results screen

**Look and sound**

- Full-colour orange and green screen, with an automatic fall-back to the Pip-Boy's own screen
- **Fallout Color Modes** switch in the main menu (Fallout: New Vegas or Fallout 3 colours)
- Sound effects, background music and a Game Over Win sound
- Separate sound-effect and music volume, with a preview for every sound, kept between sessions

## Install

Copy the `APPINFO` and `USER` folders to the root of the Pip-Boy's SD card (merge them with the folders that are already there), then start **Caravan** from the apps list.

If an older Mk V Caravan is already on the card, this version replaces `USER/caravan.js`. The old `USER/CARAVAN/CARAVAN_*.js` and `CARAVAN_*.min.js` files are not used any more and can be deleted. The sound files are the same as before.

## Controls

| Control | Action |
| --- | --- |
| Left wheel, turn | Scroll menus, cards, caravans and targets |
| Left wheel, press | Open or confirm an action |
| Top wheel, turn | Scroll as well (the same as the left wheel) |
| Left wheel, hold for 2 seconds | Leave Caravan and go back to the apps list |
| Torch button | Change the screen brightness |

The ante is changed with the **Raise** row of the Bet screen (each press adds 10, and it starts again at 10 at the limit).

In a match, scroll LEFT past your first card to move onto your caravans (tracks). Press on a card for **Play Card / Discard Card / Cancel**, press on a caravan for **Disband Caravan / Cancel**. Face cards ask for a board (yours or the opponent's) and then for a target card.

## How to play

- **Jack** removes a targeted numbered card and its attached face cards.
- **Queen** reverses caravan direction and changes its effective suit.
- **King** doubles the value of the targeted numbered card.
- **Joker** removes matching ranks or suits depending on the targeted card.

A caravan must total **21-26** and beat the opposing caravan to count as **SOLD**. Equal totals remain tied. The game ends when one side controls two of the three caravans, when both players run out of cards, or when the turn limit is reached. The **Tutorial** in the main menu walks through all of it.

## Opponents

Cliff Briscoe, Dale Barton, Ambassador Dennis Crocker, Isaac, Private Jake Erwin, Johnson Nash, Jules, Keith, Lacey, Little Buster, Quartermaster Mayes, No-bark Noonan, Ringo and Jed Masterson.

**Rematch** keeps the current opponent. **Challenge New Opponent** picks a different one.

## The colour screen

The Pip-Boy's own screen shows one colour (the theme colour). Caravan shows orange and green by sending its picture to the screen with a very small native routine, `CNAT.BIN` (564 bytes). The first start copies it into the Pip-Boy's flash Storage (about 570 bytes); if that does not work, Caravan runs it from memory instead.

The game picture is 400x300 and sits in the Mk V's screen window. All text and frames stay inside the visible part of the screen, away from the edges and from the rounded corners, because the bezel hides the outer pixels.

The screen has four shades: the dark background, a dim orange (or dim green), orange and green. The dim shade is only the soft edge of the letters (the Pip-Boy's Monofonto fonts are smooth) and the track of the score bars. The selected row of a menu, the choice in a pop-up, a button and the selected card in your hand are a solid fill with black text.

If the colour screen cannot start, the game plays exactly the same on the Pip-Boy's own screen, and the main menu says why in a short line ("Color is off: ...").

| Message | Meaning |
| --- | --- |
| `no CNAT.BIN` | The file `USER/CARAVAN/CNAT.BIN` is missing. |
| `CNAT.TRY found (delete it)` | The first colour start did not finish (for example the Pip-Boy was switched off during it). Delete `USER/CARAVAN/CNAT.TRY` from the SD card to try again. |
| `the screen is not 400x300 at 2 bits` | The game picture is not the expected size. |

To change the colours, put a text file named `CUI.TXT` into `USER/CARAVAN/` with four lines of six hex digits: the background, the dim colour of the text, the colour of the text and cards, and the colour of the frames and the selection (for example `FF9410` for orange). It replaces the colours of both modes.

## Memory and Storage

The Pip-Boy has very little memory, so Caravan keeps only what is on screen in memory (the game picture itself lives outside the JavaScript memory):

- a small **core** (screen, colours, wheels, settings) stays loaded;
- the **menu**, **match**, **results**, **tutorial**, **volume** and **music-volume** screens are separate files that are read from the card when they open and thrown away when they close;
- the card pictures are tiny built-in bitmaps, so no picture bank has to be loaded during a match.

Each screen is loaded one at a time and the old one is removed first, so memory does not grow when you move between menu, match and results. A screen file may be cut into pieces (`GAME.JS`, `GAME.J1`, `GAME.J2` ... are one screen; keep them together) that are read from the card one after the other, so the whole text is never in memory twice.

Caravan needs about 3,300 free memory blocks at the start to run a match. If the Pip-Boy has fewer than 3,100 free when Caravan starts, it shows how much is free: press the **left wheel** to try anyway, or hold the **left wheel** to leave. When a match would not fit into the memory that is left, Caravan does not start it (the Pip-Boy would stop without a word when its memory runs out): the screen says how many blocks are free and how many are needed, and **Back** returns to the main menu. Restarting the Pip-Boy and opening Caravan first frees the most memory.

Files erased from the Pip-Boy's flash Storage keep taking room until the Storage is compacted. Caravan compacts it when you leave the game (a short "Cleaning up memory..." line) if anything erased is waiting. Nothing is compacted when the game starts.

## No log files

Caravan does not write log files. The only files it creates on the SD card are:

- `VOLUME_SOUND.CFG`: your sound settings;
- `COLOR.CFG`: your Fallout Color Modes choice (`1` Fallout: New Vegas, `0` Fallout 3);
- `CNAT.TRY`: a tiny marker that exists for a moment while the colour screen starts, and is removed right after;
- `CARAVAN_SFX_PLAY.WAV`: a short sound used by the preview in the Volume Adjustment screen.

## Audio

Settings are kept in `USER/CARAVAN/VOLUME_SOUND.CFG`. When you leave Caravan the Pip-Boy's volume is set back to its normal level. When the music volume is changed, Caravan re-writes the music file's volume once before the next match (about 5 seconds, with a "RE-ADJUSTING VOLUME" screen).

### Background Music

**Lazy Day - Tired** by Geoff Harvey from Pixabay

### Playing Card and Discard Sounds

**Alex from Pixabay**

### Bottle Cap Result Audio

**The Wand Company Pip-Boy 3000**

### Game Over Win Audio

**Sound Distributed From Wand Company MK V (TV Series) PIP-BOY**

## Credits

- The way the native screen routine is loaded and writes to the screen follows **PipStream** by Aidan Lee-Calamera (@AidansLab): https://github.com/AidansLab/PipStreamApp
