# Literature Learning Studio

Work and Claude start from the latest `main` of `rokkieakkie/literature-learning-studio-`. This repository owns the standalone Literature Learning Studio. S/T Lab has its own repository.

## Publishing changes

Implement each site edit on a GitHub branch. Run the relevant checks, open a pull request targeting `main`, and merge it when authorized. When the owner asks Claude to add or edit Literature Studio material or to fix the site, that request authorizes Claude to test the requested changes, merge its PR into `main`, and follow the automatic release through publication. Proceed without a second request to publish. For a draft, preview, review-only task, or an explicit request to hold, leave the PR unmerged. The GitHub merge triggers the existing Sites publishing automation for Literature Learning Studio, regardless of author. Verify the resulting production deployment before reporting it as published. Fixes and reversions follow the same PR workflow. Keep code edits in GitHub and use the hosted repository only as the deployment target.

Build the current merged code. When several merges arrive together, publish the newest main that includes them and check again before publishing. If the same code is already live, record that fact. Keep the previous publication available if a build fails.

## Private deployment values

Use the existing Sites project, hosting manifest, access settings, storage bindings and runtime secrets. The GitHub build uses an empty manifest, blank chapter source URLs and sample memo fixtures. At release, retain the production values from the current deployment. For `app/lemonade-chapters.json`, take every chapter and teaching field from GitHub and restore only its private `sourceUrl` for matching chapter numbers. Preserve the hosted memo seed in `app/seventh-grade-memo-data.ts` and the corresponding private test fixture. Keep private information out of GitHub, PRs and logs. Never import a live database or overwrite saved classroom records as part of a code release.
