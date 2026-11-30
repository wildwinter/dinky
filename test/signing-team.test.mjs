import { assert } from 'chai';
import { bundleOf, needsManualUpdate, parseTeamId, readSigningTeam } from '../electron/signing-team.js';

const SIGNED = [
    'Executable=/Applications/Dinky.app/Contents/MacOS/Dinky',
    'Identifier=net.wildwinter.dinky',
    'Authority=Developer ID Application: Someone (ABCDE12345)',
    'Authority=Developer ID Certification Authority',
    'TeamIdentifier=ABCDE12345',
    'Sealed Resources version=2 rules=13 files=412',
].join('\n');

describe('signing team', () => {
    it('reads the Team ID from codesign output', () => {
        assert.equal(parseTeamId(SIGNED), 'ABCDE12345');
    });

    it('gives null for an ad-hoc or unsigned build', () => {
        assert.isNull(parseTeamId('Signature=adhoc\nTeamIdentifier=not set\n'));
        assert.isNull(parseTeamId('code object is not signed at all'));
    });

    it('does not take the Team ID from the Authority line', () => {
        assert.isNull(parseTeamId('Authority=Developer ID Application: Someone (ABCDE12345)\n'));
    });

    it('finds the bundle an executable is inside', () => {
        assert.equal(bundleOf('/Applications/Dinky.app/Contents/MacOS/Dinky'), '/Applications/Dinky.app');
        assert.equal(bundleOf('/usr/local/bin/tool'), '/usr/local/bin/tool');
    });

    it('asks for a manual update only from a copy signed by a retired team', () => {
        assert.isTrue(needsManualUpdate('OLDTEAM123', ['OLDTEAM123']));
        assert.isFalse(needsManualUpdate('NEWTEAM123', ['OLDTEAM123']));
        assert.isFalse(needsManualUpdate(null, ['OLDTEAM123']));
    });

    it('never rejects: a path that is not code gives null', async () => {
        assert.isNull(await readSigningTeam('/nonexistent/Nothing.app/Contents/MacOS/Nothing'));
    });
});
