# Contributing to Stellar Music

Thank you for helping make **Stellar Music** better! Whether you are fixing a layout bug, improving accessibility, refining documentation, or suggesting a new feature, your contributions are welcome.

## Ways to Contribute

- **Report bugs:** Use the [Bug Report](.github/ISSUE_TEMPLATE/bug_report.yml) template with clear steps to reproduce, device/browser details, and screenshots.
- **Suggest features:** Pitch ideas on the live [Feature Board](https://get-stellar-music.vercel.app/#roadmap) or open a [Feature Request](.github/ISSUE_TEMPLATE/feature_request.yml).
- **Submit pull requests:** Improve HTML/CSS/JS, accessibility, performance, or documentation.

## Development Workflow

1. **Fork & clone** the repository:
   ```bash
   git clone https://github.com/<your-username>/stellar-web.git
   cd stellar-web
   ```

2. **Create a branch** for your change:
   ```bash
   git checkout -b fix/short-description
   ```

3. **Run locally** using any static server (no build step is needed):
   ```bash
   npx serve .
   ```

4. **Test your changes:**
   - Verify desktop (`1440px`) and mobile (`390px`) layouts have zero horizontal overflow.
   - Check browser DevTools Console for zero JavaScript errors or broken images/links.
   - If modifying `index.html`, `site.css`, `home.css`, or JS modules, preserve `prefers-reduced-motion` support and keyboard accessibility (`:focus-visible`, ARIA attributes).
   - Never commit `.env*`, API secrets, `service_role` keys, or large unrelated binary files.

5. **Open a Pull Request:**
   - Fill out the [Pull Request Template](.github/PULL_REQUEST_TEMPLATE.md).
   - Keep PRs focused on a single concern and include screenshots for any visual changes.

## License

By contributing to this repository, you agree that your contributions will be licensed under the **GNU General Public License v3.0** ([LICENSE](LICENSE)).
