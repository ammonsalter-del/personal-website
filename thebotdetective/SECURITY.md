# Security Policy

## Overview

The Bot Detective is a classroom activity in two cases that runs in the browser, with its video introduction in video and caption files beside it. It has no user accounts, no logins and no cookies. What a player types is scored inside the page. It is sent to the game only if the player chooses to contribute their game, as described below.

## What the page sends

**Contributions, by the player's choice.** After choosing a case, each player is asked whether to contribute their game or keep it for themselves, and must choose one to go on. For a player who keeps it for themselves, nothing they type or choose is sent to the game. For a player who contributes, the page sends one record at the end of the case to the game's database, hosted on Supabase:

- in Case 1, which ten word lists were shown and the HUMAN or BOT stamp given to each;
- in Case 2, the idea the player wrote, which five ideas were shown, the novelty and feasibility scores and the HUMAN or BOT stamp given to each, and, if the player used the judging panel, the panel's scores for their idea.

A record carries no name, email address, account or cookie. Each Case 2 record carries a random number made for that one game, so that the panel's scores can be joined to it; it identifies the game, not the player. A contributed idea remains its author's; by contributing, the player gives permission for it to be used in the game. Players are asked not to put confidential information in their idea. Contributed ideas are reviewed for AI-generated text, offensive content and personal details before any of them enters the game. The page holds only the database's public key, which can add a record and cannot read, change or delete one. Supabase's own service logs may note each request for a short time.

**What the page fetches.** Case 2 asks the game's database for the five ideas of each game, for who wrote an idea once the player has stamped it, and for the text of the three ideas closest to the player's own. Both cases ask it for the spread of scores shown at the end. These requests carry nothing the player typed. If the database cannot be reached, Case 2 plays from sets of ideas carried in the page and the spread of scores is not shown.

**What the database accepts.** Records can be added and nothing else. The database takes plain text only, within length limits, refuses markup and web links, checks that a record has the shape of a real game, and limits how many records can be added in an hour and in a day.

**The judging panel in Case 2.** The panel runs in Claude, Anthropic's AI assistant, on the player's own Claude account, in a separate tab. The player pastes their idea into it and copies the scores back. The Bot Detective never sees the player's account or chats. What Anthropic does with the idea is governed by the player's own Claude settings, and the game explains this before the player goes.

**What stays in the browser.** The page saves a game in progress, and the player's contribute choice, in the browser's own storage on that device, so that a reload does not lose their work. It is not sent anywhere.

**Counts.**

When played at ammonsalter.org, the front page and Case 1 use GoatCounter, a privacy-focused analytics service, to count visits and four moments: a case started, a case finished, a casebook saved and the video introduction opened. These counts carry nothing a player types, no score and nothing personal. GoatCounter sets no cookies. The page respects the browser's Do Not Track and Global Privacy Control settings: with either switched on, the counter is not loaded at all. Copies of the page run anywhere else, from a download or another web host, load no counter and send nothing. If the page is opened without an internet connection, or the counter is blocked, the game runs as normal.

The casebook is made by the player's own browser, through its print or save-as-PDF window. It is not sent anywhere.

## For University IT and Data Protection Teams

The Bot Detective collects no personal data. There are no accounts, no logins and no cookies. The words, ideas and scores a player gives stay in the page unless the player chooses to contribute their game, and a contributed record is anonymous. The only other data sent is the anonymous GoatCounter counts described above. The full source is public in this repository, so every claim here can be checked by inspection. Institutions that prefer no network activity at all can download the files and run Case 1 locally without a connection; Case 2 needs one.

## Reporting a Vulnerability

If you find a security issue, for example a cross-site scripting (XSS) fault in the page or a problem with how external content is loaded, please report it.

**Email**: ammon.salter@wbs.ac.uk

Please include:
- a description of the issue
- the steps to reproduce it
- its likely impact
- any suggested fix (optional)

Receipt will be acknowledged within 7 days, and confirmed issues will be addressed promptly.

## What This Policy Does Not Cover

- Faults in browsers, operating systems or third-party services (GoatCounter, GitHub Pages, Supabase, Claude)
- Issues arising from changes others make to the source
- Gameplay faults (please open an issue for those)
