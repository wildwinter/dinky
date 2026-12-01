# How to rename an Ink file

Rename Ink files from inside Dinky, not in Windows Explorer, Finder or your
version-control client. Then run **Edit > Refresh Out-of-Date IDs** so the
line IDs and audio files follow the new name.

## Why it matters

Every line's ID starts with the name of the file the line was written in. A
line in `intro.ink`, in the knot `tavern`, gets an ID like
`intro_tavern_AB12`, and its audio file is named after that ID
(`intro_tavern_AB12.wav`). Translations are keyed to the same ID.

Renaming the file doesn't change those IDs by itself. They carry on working,
but they still say `intro_` when the file is now called something else.

## The steps

1. Save your work.
2. Select the file in the sidebar.
3. Click the **Rename Include** button (the page-and-pencil icon above the file
   list) and type the new name. For the main Ink file, use the **Rename Ink
   Root** button beside its name.
4. Open the renamed file and choose **Edit > Refresh Out-of-Date IDs**. Dinky
   lists every ID it will change and asks before doing anything.

Step 3 renames the file through your version-control system, so Git, Perforce
or Subversion sees a move, and updates the `INCLUDE` line in the main Ink
file. The IDs stay as they were, so audio and translations are still attached.

Step 4 gives each line a new ID that starts with the new file name, saves the
file, renames the lines' audio files in every audio-status folder (subfolders
included) and moves their re-record flags across.

Step 4 is optional. If you would sooner keep the old IDs, stop after step 3:
everything keeps working, and the IDs simply show the old file name.

## What to watch for

- **Translations don't carry over in step 4.** Translations already made for
  those lines use the old IDs. If the file has been translated, either skip
  step 4 or plan to move the translations to the new IDs.
- **One file at a time.** Refresh Out-of-Date IDs works on the file you have
  open. If you rename several files, run it in each.
- **Includes listed in another include.** Rename Include only updates an
  `INCLUDE` line in the main Ink file. If the line is in a different file,
  change it there by hand.
- **Only letters, digits and hyphens from the file name go into IDs.** A file
  called `intro 2.ink` gives IDs starting `intro2_`.

## Don't rename in the operating system

If you rename an Ink file in Windows Explorer or Finder:

- The `INCLUDE` line still points at the old name, so the project won't
  compile until you fix it.
- Your version-control system may see a deleted file and a new one, not a
  move.
- If Dinky is open at the time, it can end up holding the file under both
  names for a while. It then treats the lines as copies and quietly gives the
  ones under the new name fresh IDs. Nothing renames the audio when that
  happens, so your WAV files keep their old names and the lines show as
  having no audio. Refresh Out-of-Date IDs can't repair this afterwards,
  because the IDs already match the new file name.

Whether that last one happens depends on timing, so the result isn't
predictable: sometimes the old IDs survive, sometimes they are replaced.

## If it has already happened

If a file was renamed outside Dinky and its lines have lost their audio:

- If you can, undo the change in version control (restore the file with its
  old IDs), then rename it again using the steps above.
- Otherwise, rename each audio file by hand to match its line's new ID. Turn
  on **View > Show IDs**, or hover over the ID chip beside a line, to read the new ID.
  Any re-record flags in `rerecord.json` need the same change.
