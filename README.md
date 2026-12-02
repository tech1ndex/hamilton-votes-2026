# Hamilton Votes 2026

A non-partisan guide to Hamilton, Ontario’s elected council and the 2026 municipal election. The homepage lists the mayor and all 15 ward councillors for the 2026–2030 term, with links to their official City profiles.

Live at **[hamontvotes.ca](https://hamontvotes.ca)** 🌎

The [2026 election archive](election-2026.html) preserves the original candidate profiles and mayoral issue comparison. The guide was compiled October 20, 2026, from CBC Hamilton’s coverage, campaign materials, and public statements. The archived positions describe what candidates said during the campaign.

Voting information: https://www.hamilton.ca/city-council/municipal-election

The site is static and has no build step. For a local preview, run `python3 -m http.server 8000 --bind 127.0.0.1` from the repository and open `http://127.0.0.1:8000/`.

## Council vote tracker

The [tracker](council-votes.html) covers selected policy votes and related motions by full council and its committees. Update `council-votes.json` after reviewing the [City’s agendas, minutes and recordings](https://www.hamilton.ca/city-council/council-committee/council-committee-meetings/meetings-agendas-video).

- Add each meeting once. Within an issue, add a separate motion for each vote, including a committee recommendation and any subsequent council decision. List the newest decisions first.
- Keep issue, motion, and member IDs stable so historical votes and links remain valid. Add new member IDs if representation changes.
- Cite the official minutes or recording for each motion where available. Label contemporaneous reporting until the official record is checked. An agenda provides meeting context. Include a member’s vote or absence only where a source identifies it, and omit the vote breakdown when no source provides one.
