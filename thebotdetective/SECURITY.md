# Security Policy

## Overview

The Bot Detective is a classroom activity that runs in the browser from a single file, `index.html`, with its video introduction in video and caption files beside it. It has no user accounts, no logins, no cookies and no server of its own. The words a player types are scored inside the page and are never sent anywhere.

## What the page sends

When played at ammonsalter.org, the page uses GoatCounter, a privacy-focused analytics service, to count visits and four moments: a game started, a game finished, a casebook saved and the video introduction opened. These counts carry nothing a player types, no score and nothing personal. GoatCounter sets no cookies. The page respects the browser's Do Not Track and Global Privacy Control settings: with either switched on, the counter is not loaded at all. Copies of the page run anywhere else, from a download or another web host, load no counter and send nothing. If the page is opened without an internet connection, or the counter is blocked, the game runs as normal.

The casebook is made by the player's own browser, through its print or save-as-PDF window. It is not sent anywhere.

## For University IT and Data Protection Teams

The Bot Detective collects no personal data. There are no accounts, no logins and no cookies, and the words and scores a player gives stay in the page. The only data sent is the anonymous GoatCounter counts described above. The full source is public in this repository, so every claim here can be checked by inspection. Institutions that prefer no network activity at all can download `index.html` and run it locally without a connection.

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

- Faults in browsers, operating systems or third-party services (GoatCounter, GitHub Pages)
- Issues arising from changes others make to the source
- Gameplay faults (please open an issue for those)
