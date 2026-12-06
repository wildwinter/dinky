# Changelog

All notable changes to Dinky will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

Entries before 0.2.2 are not documented here - see the [git history](https://github.com/wildwinter/dinky/commits/main) for details.

## [Unreleased]

## [0.5.10] - 2026-12-06

### Added
- Documentation: [How to rename an Ink file](doc/renaming-files.md). Rename from inside Dinky and then run Edit > Refresh Out-of-Date IDs; a rename made in Explorer or Finder can leave audio files out of step with their lines.

### Fixed
- Audio now works with View > Show IDs on. The toolbar shows a line's audio status and lets you play it and set its Re-record flag, the gutter shows each line's ID chip and play button, and scratch recording works. Before, Dinky found no audio for any line while IDs were shown.

## [0.5.9] - 2026-11-30

### Changed
- **macOS: the next update needs downloading by hand, just this once.** Dinky's Apple Developer ID is changing, and macOS won't let a copy signed with the old one install a release signed with the new one. From this version, a Mac copy that finds a newer release tells you so and opens the download page, rather than failing quietly. Once you've replaced your copy, updates install themselves again. Windows is unaffected.

### Fixed
- The start screen no longer offers "Select Dink Compiler Path...". The Dink compiler has been bundled with Dinky for some time, and the button no longer did anything, but it made it look as though the compiler was missing.

## [0.5.8] - 2026-11-27

### Changed
- The bundled Dink compiler and viewer move to 0.3.7. A build now fails, naming every file and line, if one line ID is used on more than one line, rather than silently dropping all but one of those lines. Knot and stitch tags that follow a `//` comment line are no longer lost, and a stray tag line now gives a warning. A false "two chunks of text" error between included files is fixed.
- Version-control support moves to simple-vc-lib 0.6.0. Under Perforce, saving a file someone else has exclusively checked out now reports it as locked, rather than appearing to succeed.
- Project > Open Recording Script, Open Localization Spreadsheet and Open Statistics now save and compile first, and open the file only if the build succeeds. Before, they opened whatever the last build had left in the output folder, which could be out of date if you hadn't compiled since your last edit, or if the last compile had failed. If the build fails, the Compile window stays open showing what went wrong.

### Added
- Edit > Refresh Out-of-Date IDs. A line moved from another knot, stitch or file keeps its old ID, so its audio stays attached, but the ID no longer says where the line is. This gives every such line in the current file a new ID that matches where it now sits, saves the file, and then renames the lines' audio files in every audio-status folder (subfolders included) and moves their re-record flags to the new IDs. It asks first, and lists the changes. Translations already made for these lines use the old IDs and won't carry over.

### Fixed
- Saving no longer overwrites changes made to your Ink files outside Dinky. Dinky used to write every open file on each save (and before every compile), from its own copy, so a version-control update (a pull, a sync) or an edit in another editor made while Dinky was open was silently undone. Now Dinky only writes files you have changed in it. A file changed on disk that you haven't touched in Dinky is left alone and Dinky picks up the new version. If you have changed a file in Dinky and it has also changed on disk, Dinky asks whether to keep your version, use the version on disk, or cancel.
- A line ID can no longer end up on two lines. When a line was copied with its ID (with Show IDs on, in another editor, or by copying a file), both lines shared one ID, and the compiler kept only one of them: the other line vanished from the recording script, the localisation sheet and the game's strings, and the survivor appeared at the other line's place in the script. Dinky now gives the copy a fresh ID. The original keeps its own, so its audio and translations stay attached. Duplicates already in a project are cleared across every file the next time you save, and in the open file as you edit.
- Pasting text that carries `#id:` tags no longer leaves them visible in the editor. A pasted line keeps its ID when it has been moved, and gets a fresh one when the ID is still in use elsewhere.

## [0.5.7] - 2026-11-11

### Changed
- The bundled Dink compiler and viewer move to 0.3.6. Changing a character's TTS voice now regenerates that character's Google TTS lines on the next build, rather than needing `replaceExisting`, which remakes every line. Clips made before the upgrade, and scratch recordings, are left alone until their text changes.

### Fixed
- Line IDs no longer stick to lines with nothing to localise. Pressing Enter just after the `-` of a line such as `- FIXER: Hello.` used to leave the ID on the bare `-` while the text below got a new one; the ID now moves down with the text, so its audio and translations stay attached. IDs already stranded on a bare `-`, `*` or `+`, or on a case label like `- FixStage1:` in a multi-line conditional, disappear when the file is opened and are removed from the file on the next save.
- "Show IDs" now stays on through saves, compiles, test runs and switching files. It used to switch itself off whenever anything saved. The cursor and scroll position are also kept when IDs are shown or hidden.

## [0.5.6] - 2026-11-03

### Changed
- Ink is now compiled with "count all visits" switched on, the same as `inklecate -c`, both in the test window and in the bundled Dink compiler, which moves to 0.3.5. Visit counts are recorded for every knot and stitch rather than only those the script itself reads, so game code can ask for the visit count of any of them.

## [0.5.5] - 2026-10-16

### Fixed
- PDF export no longer fails with "'Rectangle' must not be null here" on larger scripts. The bundled Dink compiler and viewer move to 0.3.4, where the separator that could not be formatted on a page boundary is fixed. Whether a script exported previously depended on where its pages happened to break.

## [0.5.4] - 2026-10-15

### Fixed
- Inline conditionals that carry dialogue, such as `{specialism==Geopolitics:Some text.}`, count as localisable again. Dinky treated them as structural, so it stripped the ID the compiler had assigned and, in older builds, appended IDs after the closing brace. A tag there is not part of the conditional's content, so Ink-Localiser could not find it and minted a fresh ID on every compile, which is how affected lines accumulated dozens of duplicate tags. IDs are now injected inside the brace, where the compiler puts them.

## [0.5.3] - 2026-10-10

- Plastic SCM fix: `cm status` output is now parsed in the format `cm` actually prints. This comes from simple-vc-lib 0.5.2, updated both in Dinky itself and in the bundled Dink compiler, which moves to 0.3.3.

## [0.5.2] - 2026-10-10

- Plastic SCM fix: a file that is already checked out now saves again without needing a second checkout. This comes from simple-vc-lib 0.5.1, updated both in Dinky itself and in the bundled Dink compiler, which moves to 0.3.2.

## [0.5.1] - 2026-10-06

- Updated the bundled Dink compiler to 0.3.1, which brings two changes. Snippets with identical text in the same block no longer share a `SnippetID`: four identical `*crying*` barks in one shuffle used to collide, which merged unrelated snippets. Projects whose structure file already contains duplicates are healed on the next compile. The compiler also gained command-line overrides for its Google TTS settings, including `--noTts` to turn generation off for a single run.

## [0.5.0] - 2026-08-21

- Updated to catch new behaviour from Dink - Structured scene JSON (`-dink-structure.json`) now includes a `Characters` list on each scene: the distinct speaking CharacterIDs across the knot and all its stitches, in order of first appearance. The minimal runtime file is unchanged.

## [0.4.5] - 2026-08-03

### Added
- **Word Wrap** toggle in the Edit menu (`Alt+Z`), on by default for the editor. The choice is remembered between sessions.
- **Show IDs** toggle in the View menu: reveals the normally-hidden `#id:` tags inline so they can be inspected and hand-fixed. Session-only (not remembered), off by default; saving or switching files folds the IDs back to hidden.

### Fixed
- Line-ID badges no longer double up on a line (previously an ID's whole-line marker could grow to span two lines after splitting a tagged line, showing two IDs on one line).
- Structural Ink lines can no longer keep a stray `#id:` tag. Pure diverts/threads (`-> knot`, `<- thread`), inline conditionals (`{testVar: -> knot1}`) and closing `}` lines are now recognised as ineligible, so an ID that drifts onto one while typing is stripped instead of being written to the file.
- Once editing settles, ID badges are swept to heal these quirks live rather than only on the next save.
- The per-line play badge now resolves the audio file live when clicked (the same lookup the toolbar uses), so replacing a line's audio on disk (e.g. dropping a new wav over an old TTS take) no longer plays the stale take from the badge.

## [0.4.4] - 2026-07-29

### Fixed
- An update download that stalls is now noticed, killed, and retried instead of sitting
  "downloading in the background" forever (up to 3 attempts per check; a hung download previously
  emitted neither progress nor an error, so only restarting Dinky would clear it). Ported from
  Patterpad, where a Windows user hit exactly this (patterkit/patter#33). Also: updates are now
  re-checked every 6 hours while the app stays open (previously only at launch), the fragile
  differential download is disabled in favour of one full stream, updater activity is logged to
  `updater.log` in the app's data folder, and Check for Updates shows how far along a running
  download is.
- The auto-tagger no longer adds IDs to lines it shouldn't. A line split into multiple text chunks
  by inline logic (for example `Test {value} Again`) can't be given a single localisation ID, so
  Dinky now skips it during ID generation, matching the localiser's one-chunk-per-line rule. Lines
  that merely end with (or start with) an inline `{variable}` still get tagged, since their single
  text chunk is localisable.

## [0.4.3] - 2026-07-28

### Added
- **Strict Localisation** toggle in Project Settings (Localisation tab), on by default. A line split into multiple pieces by inline logic (for example `Test {value} Again`) can't be given a single localisation ID, and previously failed the whole compile. With Strict Localisation turned off, such lines are warned about and skipped instead: they stay in the Ink and the project still compiles, but they aren't localised. Useful while a script is still in development. The setting is stored as `strict` in the `.dinkproj` and read by the compiler; the Dink CLI has matching `--lenient` / `--strict` flags. (Requires the matching `dink` compiler update, which in turn needs a new `wildwinter.LocaliserLib` package.)

## [0.4.2] - 2026-07-19

### Changed
- **Grammatical Gender** on characters is now a free-text field instead of a fixed dropdown, so teams working in languages with genders beyond masculine/feminine/neuter (common, animate/inanimate, and so on) can use their own values. **Male**, **Female** and **Neuter** are offered as autocomplete suggestions, and a typed value matching one of them is snapped to that casing (`male` becomes `Male`), so a team using the common values stays consistent rather than drifting between spellings.
- The compiler now passes any grammatical gender through to the localisation outputs instead of discarding unrecognised ones. The three suggested values still abbreviate to `M`/`F`/`N` in the localisation spreadsheet; anything else is exported as written, in both the spreadsheet column and the POT/PO `#. Grammatical gender:` comment. Blank (and the legacy "Non-specified" label) still mean "no gender set". The spreadsheet column keeps its narrow default but widens to fit longer values. (Requires the matching `dink` compiler update.)

## [0.4.1] - 2026-07-16

### Fixed
- `--goto` now works against an already-running instance (was failing on Windows). Two causes: (1) the target was forwarded to the running Dinky via the second-instance `commandLine`, which Windows/Chromium can strip or reorder, so args are now passed through `requestSingleInstanceLock`'s `additionalData` channel; and (2) passing the `.dinkproj` alongside `--goto` reloaded the already-open project, which reset the editor to the root file and raced with the jump (this also produced a "Model is disposed" error). Dinky now skips the reload when the requested project is already open and jumps in place. Cold-start `--goto` was unaffected.

## [0.4.0] - 2026-07-13

### Added
- **Re-record flags.** A recorded line can be flagged to be re-recorded in the next session via a **Re-record** checkbox in the audio toolbar (enabled only when the current line's audio status counts as recorded). Flags are stored in `rerecord.json` next to the `.dinkproj` - a plain, hand-editable list of line IDs, written through the version-control library. The dink compiler reads it and marks those lines `Re-record` in the recording script and stats: a new **Re-record** column in the per-actor Cast Summary, and a Re-record column in the per-line and per-scene stats sheets. Re-record lines are excluded from the Recorded / Ready / Draft tallies. Requires the matching `dink` compiler update. See [doc/rerecord.md](doc/rerecord.md).

### Fixed
- Grammatical Gender and Notes are now editable in the **Characters tab of Project Settings**. When these fields were added in 0.3.0 they were only wired into a standalone Characters window (see Removed below); the Project Settings tab - the character editor you can actually reach - hadn't been updated. Values were saved either way, just not shown there.

### Removed
- The standalone Characters window. It had no way to be opened - no menu item, button, or shortcut ever triggered it - so it was unreachable dead code, and duplicated the Characters tab in Project Settings. Character editing now lives solely in **Project Settings → Characters**. (Deleted `characters.html`, `src/characters-renderer.js`, and the window code in `electron/characters-editor.js`, now trimmed to IPC handlers and renamed `characters-ipc.js`.)

### Changed
- The bundled Dink compiler/viewer binaries are no longer stored in git. They are synced from `../dink` at build time (as they always were) and bundled by electron-builder, but each is ~80MB and was bloating the repository by ~320MB per Dink release. Packaging now verifies the binaries are present (`scripts/check-compiler-binaries.mjs`) and fails with a clear message if `../dink` hasn't been built, rather than shipping an app with no compiler. No effect on end users; only the build/release workflow.

## [0.3.0] - 2026-07-10

### Added
- **Grammatical Gender** and **Notes** fields on characters, editable in the Characters window and stored in `characters.json` / `characters.jsonc` alongside `Actor`. Grammatical Gender is a fixed choice of Male / Female / Neuter / Non-specified, so translators know which grammatical forms to use for each speaker. It reaches localisers two ways: a narrow `M` / `F` / `N` column in the localisation spreadsheet, and a `#. Grammatical gender: Female` extracted comment in POT/PO files. Both are blank/omitted when Non-specified. Notes are free text, for your own reference, and are not exported. (Both exports require the matching `dink` compiler update.)
- Command-line `--goto <target>` argument. Launch Dinky pointing at a specific line: `dinky MyProject.dinkproj --goto TheTavern_Line_AbCd`. The target may be a line ID or a knot/stitch path (`theTavern`, `theTavern.greeting`) - Dinky resolves which. Works with no project path (applies to the most recent project) and against an already-running instance (focuses and jumps in place). Unresolvable targets raise a warning dialog rather than failing silently. See [doc/command-line.md](doc/command-line.md).
- Editor line-ID chips and the audio status banners now refresh after a successful compile, so TTS generated by the compile shows up without navigating away and back.

### Fixed
- `characters.jsonc` is now parsed with a real JSONC parser instead of a regex comment-strip. The old approach also removed `//` and `/*` occurring *inside string values*, so a character note containing a URL (`see http://wiki/bob`) would corrupt the file into unparseable JSON - and, since Dinky refuses to overwrite a file it can't parse, lock you out of the Characters editor. The "comments will be lost on save" prompt no longer false-positives on such values either.

### Changed
- Release process now promotes the `[Unreleased]` changelog section to a dated version heading automatically, via an npm `version` lifecycle hook.
- `.env.local` now takes precedence over ambient environment variables when publishing (`dotenv -o`), so a stale `GH_TOKEN` in the shell can't silently shadow the real one.

## [0.2.9] - 2026-07-06

### Fixed
- Windows: Start menu shortcut and taskbar-pin association now reliably re-created on auto-update. The default electron-builder NSIS install can skip shortcut creation during silent auto-updates, leaving the new exe in place but with no Start menu entry. A `customInstall` macro now explicitly re-creates the shortcut on every install.
- Fixed project settings failing to save

### Changed
- Windows: NSIS installer now sets `shortcutName` and `uninstallDisplayName` explicitly, and the package now has a non-empty `description` - both improve how Windows Search and Add/Remove Programs identify the app.

## [0.2.6] - 2026-06-12

### Fixed
- Dirty-marker asterisk now clears correctly after save. The post-save originalContent tracking compared a clean (no inline IDs) editor value against the ID-rich version written to disk, so the asterisk got stuck after every save - which also produced spurious "unsaved changes" warnings on quit. Saves to disk were correct throughout; only the UI state was wrong.

### Changed
- Updated bundled Dink compiler binaries.

## [0.2.5] - 2026-06-12

### Fixed
- IDs no longer get stuck on lines that have become LIST continuations. If you typed an item on the wrong line, the auto-tagger added an `#id:` thinking it was dialogue; fixing the missing comma later left an invisible, illegal ID on the list item. The save-time ID reconstruction now detects multi-line declaration continuations and strips IDs from them automatically.
- Localisation runtime-strings JSON now properly escapes quotes in source text. The lowest-level writer was building JSON via string interpolation, leaving any `"` in a line unescaped. Switched to `JsonSerializer` for correct escaping. (Fix lives in the `dink` repo.)

## [0.2.4] - 2026-06-10

### Fixed
- Follow-up fixes to project-settings handling for adhoc Ink files.

## [0.2.3] - 2026-06-10

### Changed
- Bumped `@wildwinter/simple-vc-lib` to pick up Perforce-handling fixes.

## [0.2.2] - 2026-06-02

The big audit & hardening pass. Several silent data-loss bugs in the same shape - an error path producing a fallback "default" value that then got written to disk - were closed, plus a series of save-flow and state-sync improvements.

### Fixed (data-loss bugs)
- `loadRootInk` no longer inserts `// Error reading file: ENOENT…` placeholder content for unreadable files. The placeholder could be silently written to disk on the next save, replacing the user's real file content.
- `save-files` IPC refuses to write content that looks like the legacy error placeholder, and refuses to overwrite a non-empty file with empty content.
- `loadSettings` refuses to overwrite the config file when it failed to parse - corrupt config no longer wipes recent projects, window state, and per-project preferences.
- `add-project-character`, `add-to-project-dictionary`, `save-characters`, and the character-file loaders now refuse to overwrite when the on-disk source can't be parsed or read.
- New `safeReadJSON` / `safeReadText` helpers distinguish "file absent" (defaulting OK) from "file broken" (don't overwrite).

### Fixed (save flow)
- `saveAllFiles` now has a re-entrancy guard - concurrent save triggers no longer interleave and corrupt state.
- Mid-save typing is no longer silently dropped; the editor's current value is preserved separately from the tagger-merged snapshot we write to disk.
- `save-files` returns per-file outcome; refused/errored files stay marked dirty instead of being treated as saved.
- Find/Replace on the current file preserves existing IDs; an empty query is rejected rather than matching every position.

### Fixed (state sync)
- Sidebar now updates when files are deleted from disk (via window-focus refresh) or when `INCLUDE` lines are removed from the root file (via post-save refresh).
- New revision counter on structural changes - stale "refresh" events that arrive after a rename can no longer delete the renamed file from the sidebar.
- Spell-check decorations no longer drift after multi-line edits - the marker cache is invalidated whenever line counts change.
- Project Settings window writes are now pinned to the project they were opened for. Switching the main window to a different project no longer causes Settings saves to land on the wrong project.

### Fixed (other)
- `autoUpdater.quitAndInstall` ("Restart Now" from update prompt) now goes through an unsaved-edits dialog with Save / Discard / Cancel - no longer silently loses unsaved work.
- `compileStory` distinguishes warnings from real errors and throws on errors; the Test window no longer runs a story the compiler flagged.
- `audio-lookup` distinguishes ENOENT ("user hasn't recorded yet" - silent) from real IO errors (logged once per session).
- Numerous smaller error-surfacing improvements (`set-setting`, `parseInk`, `scratchRecorder`, updater background errors).

### Added
- Ad-hoc mode: opening an `.ink` file directly (no `.dinkproj`) and invoking any project-scoped feature (Project Settings, Export, Recording Script, Localization, Statistics) now offers to create a `.dinkproj` next to the Ink file with a suggested name.
- `jsonc-parser` dependency - `.dinkproj` writes now surgically update individual keys, preserving user comments and formatting.
- `characters.jsonc` save warns before stripping comments.
- "Check for Updates…" menu entry (Mac app menu / Win-Linux Help menu).
- Draggable sidebar resizer with persisted width.

### Changed
- `createNewProject` / `createNewInclude` refuse to overwrite existing files (now consistent with the other create helpers).
- Auto-updater background errors surfaced in the next manual "Check for Updates" dialog.
