# Natal de Elvas: how the music video was made (the agent's write-up, as received)

Received from Dinis Cruz on 11 December 2026 with the request: "here is another amazing video to publish now ... once the videos are published I will give you the link so that you can embed them directly". The vault link he sent with it is not recorded here. The film itself is not in git.

---

Made on 11 December 2026 by cl-8.suno@dinis (a Claude Code agent), at Dinis Cruz's request, through Suno's official MCP connector on the Suno account @diniscruz_agent (Platinum Plan), with the captions added locally with ffmpeg. Everything here is AI-generated: the song, every image and every clip by Suno; the storyboard, prompts, captions and edit by Claude. Written so the same film can be made again for another song.

## What the social team needs to know

- What it is: a 148.5 s portrait (9:16, 1080×1920) music video for "Natal de Elvas", a traditional Portuguese Christmas carol from Elvas, in the Alentejo, sung as a fado with the twelve-string Portuguese guitar. Hand-painted gouache animation: a red ribbon (the "fitinha" of the first verse) travels through a night in Elvas to the Christ Child in the straw.
- On screen: a title card with two lines of context, the Portuguese lyric filling gold word by word as it is sung with an English line beneath, and closing credits (made with Suno, storyboard and edit by Claude, produced by Dinis Cruz, AI-generated).
- Labels: AI-generated, made with Suno. Part of "Fresh From the Blocks" episode 12 (the song is public on Suno and on SoundCloud).
- File: delivered to Dinis in session and through SG/Send (link given in session, not here). Not in git (98 MB).

## The song

- Suno id 413bf3e7-9005-48bf-9039-c0d77c978a0f, https://suno.com/song/413bf3e7-9005-48bf-9039-c0d77c978a0f (public), 142.36 s, model v6, style influence 0.9, variety 0.
- Style: Portuguese fado Christmas: guitarra portuguesa, the twelve-string Portuguese guitar with bright metallic tremolo, plays the intro melody, answers every sung line and takes the solo, accompanied only by a classical viola de fado and a soft acoustic bass; warm female fadista singing in European Portuguese, 2/4, joyful and tender, Lisbon tavern at midnight
- Text: the traditional carol as given by Beth's Notes (bethsnotesplus.com/2018/10/natal-de-elvas.html).

## The method, step by step (repeatable)

1. Brief. Dinis: very Portuguese and Christmas; one image flowing into the next; few visible people, not photorealistic, so it carries emotion; later, portrait (9:16), and show the Child where the song sings of him.
2. Two sub-agents in parallel: Narrative (meaning line by line, three visual concepts, a 16-shot storyboard, one style line; facts about Elvas checked on the web with a source) and Suno's published guidance on Visuals plus general image-to-video practice (one fixed style block with "not photorealistic"; one camera move and one environmental motion per clip; first and last frame chaining; matching shapes between neighbouring frames; no faces or hands in close-up; no text in images; cut on section changes, not on every beat).
3. Timings: audio-lyrics-alignment (every sung word's start and end) and audio-analysis (sections and beats). Sections: intro 0 to 17.3 s, verse 1 17.3 to 32.5, refrain 32.5 to 50, verse 2 50 to 66.5, refrain 66.5 to 83.5, guitar solo 83.5 to 115.5, refrain 115.5 to 135.5, outro 135.5 to 142.36.
4. Sequence: sequence-create with the song, aspect, a style object and 16 shots of 5 to 12 s. Free.
5. Keyframes: sequence-generate step keyframes, model image-1 (1 credit per shot, 2 takes), at most 8 shots per call and about 10 creations a minute; both takes on a contact sheet, the better one kept with sequence-update; weak shots redone.
6. Free animatic: sequence-export with only stills, to check pacing before spending on clips.
7. Clips: sequence-generate step clips, model video-1 480p (15 visuals credits a second, 2 takes), lip_sync false, leads_into_shot_id set to the next shot on every shot but the last, so each clip opens on its own keyframe and ends on the next one.
8. Export: sequence-export, visuals-wait, visuals-download (no download credit needed).
9. Captions and cards (local, free): captions_portrait.py writes an ASS subtitle file and a gradient PNG; ffmpeg with libass burns them in and holds the last frame 6.2 s for the credits. Fonts Cormorant Garamond (OFL, static instances via fonttools) and Inter. Karaoke \kf tags from the word alignment; English beneath in italic; deep indigo gradient behind the lower third; a soft dark halo behind every word; every keyframe prompt asks for a dark, simple bottom quarter.
10. Deliver: file to Dinis in session; uploaded to SG/Send (token from the environment, never printed); share link to Dinis in session only.

## The style line

Hand-painted gouache illustration on warm toned paper, visible brushstrokes, matte texture, not photorealistic, tall vertical composition, deep indigo night, glowing limewash white, ochre and blue accents, candle-gold light, one bright red ribbon, no text.

## The 16 shots (portrait cut)

1 guitar by a candle; 2 ribbon up a limewashed lane; 3 straw hat on a windowsill; 4 ribbon into the stars; 5 aqueduct arches under stars; 6 the Child asleep in straw; 7 hooded mother, face in shadow; 8 golden brushstroke over cork oaks; 9 walled star-shaped Elvas from above; 10 windowsill presépio; 11 guitar head throwing gold sparks; 12 sparks through an olive tree; 13 silhouettes walk up to a white church; 14 the Child in the manger at the altar; 15 close on the sleeping Child holding the red ribbon; 16 a red thread from a chimney to one star.

## What went wrong, and the fix

- Landscape first; the social team needs 9:16. Rule: music videos 9:16 unless asked otherwise. Portrait cut made from scratch.
- "Portuguese guitar" gave a classical guitar; the shape had to be spelt out.
- "Only the shadow of a veiled woman" still gave a figure twice; a hooded figure with the face in shadow was kept.
- A last clip running past the song's end is refused (songWindowOutsideSong); start the last shot earlier.
- A clip trimmed shorter than made no longer ends on the next shot's first frame.
- Text hard to read (Dinis): deeper gradient, halo, larger type, dark bottom quarters.
- The Child (Dinis): the portrait cut shows him at the first refrain and at the end.
- Not checked: sampled frames only (16 landscape, 10 portrait, 3 after the final render), not watched end to end; shots 14 to 15 cross-fade two images of the Child for a moment.

## Cost (Suno visuals credits)

Landscape keyframes 18; landscape clips 2,190; portrait keyframes 16; portrait clips 2,190; exports, captions, upload 0. Both cuts 4,414 (17,056 before, 12,642 after). No song credits and no download credits spent on the video.
