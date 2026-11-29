# Claude VOL.04 video

60-second, 1920×1080, 30 fps caption-led video in four steps — 이점 → 설치 → 폴더 연결 → 기초 예시 — following one story (the ‘논문 초안’ in the ‘논문’ folder). A persistent step tracker in the top right marks the current step; scene kickers number sub-steps (2-1, 3-2, …). Burned-in captions and the original quiet instrumental bed from `video/shared/create-background.py`; no narration.

- Content source: `src/content/issues/claude/04-local-folder.mdx`.
- Install step uses illustrations only (labelled “설명용 그림”), never post-install app screens. Download facts: `https://claude.com/download`; macOS and Windows (x64 / arm64) Download buttons; requirements macOS 13+ / Windows 10+ (support.claude.com article 10065433).
- Connect step is the only one with real screens: `assets/screens/desktop.png` (copy of `public/images/claude/04-local-folder/desktop.png`) and the shared macOS picker `folder.png` (copy of `public/images/04-local-folder/folder.png`). Highlight boxes reuse the issue's `ClickTarget` bounds; refresh the copies when the issue screenshots change.
- The example shows how to supply context, verify the cited source, and request a new memo file. HWPX instructions remain on the issue page.

## Render

From this directory:

```sh
python3 ../../shared/create-background.py assets/audio/background.wav
npx hyperframes@0.8.200 check
npx hyperframes@0.8.200 render -q standard -o renders/claude-04-local-folder.mp4
ffmpeg -i renders/claude-04-local-folder.mp4 -c:v copy -c:a aac -b:a 128k -movflags +faststart ../../../public/videos/claude/04-local-folder/guide.mp4
ffmpeg -ss 3 -i ../../../public/videos/claude/04-local-folder/guide.mp4 -frames:v 1 -q:v 3 ../../../public/videos/claude/04-local-folder/poster.jpg
```

## Timeline

| Seconds | Content |
| --- | --- |
| 0–8 | 1 이점: use your files as context and save the result as a new file |
| 8–14 | 1 이점: what context engineering means and how to specify material, scope, and evidence |
| 14–19 | 2-1 Official download page `claude.com/download` (illustration, no app screens) |
| 19–24 | 2-2 Choose the OS: macOS and Windows (x64 / arm64) Download buttons |
| 24–30 | 2-3 Open the installer → launch → sign in with the school Claude Team account |
| 30–37 | 3-1 Open 프로젝트 또는 폴더 (desktop screen, zoom) |
| 37–45 | 3-2 Pick the 논문 folder; privacy note |
| 45–53 | 4-1 Context engineering example: compare one cited claim in the draft introduction with a source in the 선행연구 subfolder |
| 53–60 | 4-2 Check the cited source and request a new memo |
