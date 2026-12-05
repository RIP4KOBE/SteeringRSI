# SteeringRSI project website

English project page for *SteeringRSI: Self-Improving Steering for Persistent Deployment of Generalist Robot Policies*.

**Live site:** https://rip4kobe.github.io/SteeringRSI/

## Preview and deploy

Serve this directory with `python -m http.server 8000` and open `http://localhost:8000/`. The site is static HTML, CSS and JavaScript. GitHub Pages publishes the root of the `main` branch. After changing the content, commit and push to that branch.

## Update the content

- Edit `index.html` for the abstract, experiments, captions and citation. All relative URLs work with the project subpath.
- Replace `assets/SteeringRSI.pdf` with the public manuscript. Figures 1 and 2 are rendered from its embedded vector objects. Figure 3 is the embedded full-resolution image. The task stills and chart details are crops of this same Figure 3.
- The experiment index links to Q1–Q4. Q1 pairs Table I with the baseline comparisons and timing plot. Q2 pairs before-and-after rollouts with stage failures. Q3 pairs held-out success with three zero-shot comparisons. Q4 pairs Table II with initial and final frames from Fig. 3c. The simulation sections include nine side-by-side comparisons, their eighteen individual clips, and seven further rollouts. Keep media and matching JPEG posters in `assets/videos/` and `assets/posters/`. Each clip identifies its simulation condition. Per-question CSVs in `assets/data/` contain the plotted or tabulated outcomes.
- Table I reproduces the policy-specific suite rows and Table II gives successes out of ten. Q3 reports observed success with inherited skills, while Q4 compares against an empty library.
- `site.js` implements the theme, responsive navigation, video previews, accessible media dialog and BibTeX copy control.

## Credits

Layout and styles adapted from [RESET](https://zainzh.github.io/RESET/) under its [MIT license](licenses/RESET-MIT.txt). Inter and JetBrains Mono are bundled under their SIL Open Font Licenses in `licenses/`. Credit for the template and typography does not imply authorship of the SteeringRSI manuscript or experiments.

