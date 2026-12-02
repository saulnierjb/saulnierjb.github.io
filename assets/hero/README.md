# Header movies

Web copies (480 px wide, H.264, no audio) of movies from JB's talks. The sources are untouched; to redo a copy, re-encode from the source below. Paths are relative to `~/repo_data/postdoc_2025/presentations/`.

| File | Source | Encoding |
|---|---|---|
| `collective-experiment.mp4` | `powerpoint/2025_12_15_rennes/medias/media4.avi` (rippling to swarming transition, 100 µm bar) | 400 px, light denoise `hqdn3d=2:1:3:3`, CRF 33 |
| `collective-simulation.mp4` | `powerpoint/2026_09_21_PEM/film_transition/transition_simu_tbf=600s_fps=8_paper_colors.avi` | 400 px, CRF 32 |
| `polarity-phase-contrast.mp4` | `meetings/lab_meetings/2026_12_lab_meeting/movies/m_xanthus_single_cell_reversal_labelled.mp4` | CRF 28 |
| `polarity-sgmx.mp4` | `meetings/lab_meetings/2026_12_lab_meeting/movies/m_xanthus_sgmx_track172_from228_to374.mp4` | CRF 28 |
| `polarity-model.mp4` | `myxo_cell_vertical_x0p25.mp4` beside `myxo_plane_x0p25.mp4` (axes swapped: x = Δn MglB, y = Δn RomR), both rendered by `powerpoint/2026_10_26_JMC_toulouse/images/phase_planes/myxo_plane_wide.py` in the presentations repo from the same run as the talk, frame for frame; renders kept in `~/repo_data/saulnierjb.github.io/previews/plane_wide/` | plane cropped to 1288 x 1084 at (220, 46), both scaled to 400 px high, side by side, CRF 28 |

Each `.jpg` is the first frame of its movie, shown until the movie starts. Binary files here must stay mode 644 (see the repo's `CLAUDE.md`: an executable bit blocks the GitHub Pages deploy).
