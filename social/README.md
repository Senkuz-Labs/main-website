# Social media graphics

Edit the wording in `render.mjs`, then run from the project folder (PowerShell):

```sh
docker run --rm -v "${PWD}:/app" mcr.microsoft.com/playwright:v1.55.0-noble sh /app/social/run.sh
```

| File in `out/` | Use | Design size |
| --- | --- | --- |
| `profile-picture.png` | Facebook and X profile picture | 1080×1080 |
| `cover-facebook.png` | Facebook page cover | 1640×624 |
| `cover-x.png` | X header | 1500×500 |
| `post-vision.png`, `post-mission.png` | Feed posts | 1080×1350 |

All but the profile picture are exported at twice the design size so they stay sharp.
