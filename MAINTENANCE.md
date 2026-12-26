# Content studio

Open the person icon on the main site, or visit `?edit=home#home`. Use a confirmed editor account. Page edits stay private until you choose **Review & publish**, review both languages, then choose **Publish now**. Close returns to the site while you stay signed in. On shared equipment use **Sign out** before leaving.

- **Home page** covers the introduction, calls to action, captions, stations, visit guide, navigation and footer. Cards 01–04 share their titles and descriptions with the corresponding station. Card 05 has a separate short introduction.
- **Stations** contains each station's overview and lesson, selected illustration text, and film descriptions where applicable. Game mechanics and embedded art remain in code.
- **Videos** accepts MP4 up to 25 MiB per replacement. Check subtitle timing before publishing. Custom videos retain existing captions and omit the original chapter links. Use original restores the bundled film. This does not delete older uploads.
- **Lumi quizzes** edits the question banks for Robotics, Catheter navigation and Biopsy. Supply both languages and select the correct answer.
- **Team access** is for managers only. Invitations expire after seven days. Send the link yourself. Access changes take effect immediately.
- Switch English and Deutsch to edit manually. Use Translate for pending edits in browsers with built-in translation. Verify terminology before publishing.
- Draft text is kept in session storage per user and tab. Reload and sign in again in the same tab to restore a draft at the same revision. Video files and undo history are in memory. Closing the tab or signing out can lose drafts. When revisions conflict, save your edits before reloading. The editor will not overwrite a newer publication.
- Supabase is still required for authentication and publication. If the project is unavailable, check the project status. Public pages fall back to a previously loaded public version on that browser or bundled content. This cannot recover cloud-only videos.

## One-time activation by the project owner

1. Create or select a university-controlled Supabase project. In Auth enable Email/password and disable public sign-ups.
2. Run maintenance/station-auth.sql once in the project's SQL editor. This installs read access to published content and restricts writes to explicitly authorized users.
3. Create and confirm an account in Auth → Users. Add its UUID in the station_editors table using the dashboard. Remove this row to revoke editing rights.
4. Put the HTTPS project URL (without a trailing slash) and its **publishable** key in station-auth.js and deploy. Never include a secret or service_role key. Publishable keys are meant to be public; authorization comes from row-level security.
5. Test an unauthenticated read, a denied write, an authorized edit, video upload and sign-out with the university's test account. Passwords should be set privately. For email-based password recovery configure the project's email delivery.
