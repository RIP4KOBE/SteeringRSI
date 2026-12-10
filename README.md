# SteeringRSI project website

English project page for *SteeringRSI: Self-Improving Steering for Persistent Deployment of Generalist Robot Policies*.

**Live site:** https://rip4kobe.github.io/SteeringRSI/

## Preview and deploy

Serve this directory with `python -m http.server 8000` and open `http://localhost:8000/`. The site is static HTML, CSS and JavaScript. GitHub Pages publishes the root of the `main` branch. After changing the content, commit and push to that branch.

## Update the content

- Edit `index.html` for the abstract, experiments, captions and citation. All relative URLs work with the project subpath.
- The paper download, byline, abstract, Figures 1–3 and quantitative results correspond to [arXiv:2612.08756v1](https://arxiv.org/abs/2612.08756v1). Figures 1 and 2 are rendered from the figure objects in the public PDF, including its shared skill library diagram. The supplementary video labels and control-step counts come from the experiment archive.
- The experiment index links to Q1–Q4. Q1 pairs Table I with the baseline comparisons and timing plot. Q2 pairs before-and-after rollouts with stage failures. Q3 pairs held-out success with three zero-shot comparisons. Q4 pairs Table II with initial and final frames from Fig. 3c. The simulation sections include nine side-by-side comparisons, their eighteen individual clips, and seven further rollouts. Keep media and matching JPEG posters in `assets/videos/` and `assets/posters/`. Each clip identifies its simulation condition. Per-question CSVs in `assets/data/` contain the plotted or tabulated outcomes.
- Table I averages suites or tasks with equal weight. In `simulation-time.csv`, `table_i_suite_mean_pct` gives that average and `success_rate_pct` preserves the rate from the timing export. Q3 reports full-system zero-shot performance with inherited skills. Table II compares library conditions on each physical robot and task, with ten trials per condition.
- `site.js` implements the theme, responsive navigation, video previews, accessible media dialog and BibTeX copy control.

## Credits

Layout and styles adapted from [RESET](https://zainzh.github.io/RESET/) under its [MIT license](licenses/RESET-MIT.txt). Inter and JetBrains Mono are bundled under their SIL Open Font Licenses in `licenses/`. Credit for the template and typography does not imply authorship of the SteeringRSI manuscript or experiments.

