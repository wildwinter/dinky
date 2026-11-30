// Which Apple team signed this copy of Dinky (macOS).
//
// The macOS updater installs a download only if it was signed by the same team
// as the running app. Dinky moved to a new Apple Developer account at the end
// of 2026, so every copy signed by the old team refuses every later release.
// The updater asks here which team signed the copy that is running, so an
// old-team copy can send its user to the download page instead of failing
// where nobody sees it.
//
// No Electron in this file: the caller passes the executable's path.
import { execFile } from 'node:child_process'

// The Team ID in `codesign -dv` output, or null when there is none (an ad-hoc
// or unsigned build prints "TeamIdentifier=not set").
export function parseTeamId(codesignOutput) {
    return /^TeamIdentifier=([A-Z0-9]{10})$/m.exec(codesignOutput)?.[1] ?? null
}

// The .app bundle an executable belongs to (`X.app/Contents/MacOS/X` gives
// `X.app`), or the path itself when it isn't inside one.
export function bundleOf(exePath) {
    const at = exePath.lastIndexOf('.app/Contents/MacOS/')
    return at < 0 ? exePath : exePath.slice(0, at + '.app'.length)
}

// The Team ID that signed the app at `exePath`, or null if it can't be read
// (not macOS, not signed by a team, or codesign failed). Never rejects.
export function readSigningTeam(exePath) {
    if (process.platform !== 'darwin') return Promise.resolve(null)
    return new Promise((resolve) => {
        // codesign writes the description to stderr. It only reads the signature,
        // it doesn't verify the bundle, so this is quick even for a large app.
        execFile('/usr/bin/codesign', ['-dv', '--verbose=2', bundleOf(exePath)], { timeout: 10000 }, (err, stdout, stderr) => {
            resolve(err ? null : parseTeamId(`${stdout}\n${stderr}`))
        })
    })
}

// True when a copy signed by `ownTeam` must be updated by hand.
export function needsManualUpdate(ownTeam, retiredTeams) {
    return ownTeam !== null && retiredTeams.includes(ownTeam)
}
