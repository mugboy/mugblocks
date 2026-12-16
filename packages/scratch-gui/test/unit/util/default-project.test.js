import crypto from 'crypto';
import fs from 'fs';
import path from 'path';

import bundledAssetUrls from '../../../src/lib/libraries/bundled-asset-urls';
import costumeLibrary from '../../../src/lib/libraries/costumes.json';
import spriteLibrary from '../../../src/lib/libraries/sprites.json';
import defaultProjectGenerator from '../../../src/lib/default-project/index';

describe('defaultProject', () => {
    // This test ensures that the assets referenced in the default project JSON
    // do not get out of sync with the raw assets that are included alongside.
    // see https://github.com/LLK/scratch-gui/issues/4844
    test('assets referenced by the project are included', () => {
        const translatorFn = () => '';
        const defaultProject = defaultProjectGenerator(translatorFn);
        const includedAssetIds = defaultProject.map(obj => obj.id);
        const projectData = JSON.parse(defaultProject[0].data);
        projectData.targets.forEach(target => {
            target.costumes.forEach(costume => {
                expect(includedAssetIds.includes(costume.assetId)).toBe(true);
            });
            target.sounds.forEach(sound => {
                expect(includedAssetIds.includes(sound.assetId)).toBe(true);
            });
        });
    });

    test('bundled library assets are in the libraries and cached with the default project', () => {
        const includedAssetIds = defaultProjectGenerator(() => '').map(obj => obj.id);
        Object.keys(bundledAssetUrls).forEach(assetId => {
            expect(includedAssetIds).toContain(assetId);
            expect(costumeLibrary.some(costume => costume.assetId === assetId)).toBe(true);
            expect(spriteLibrary.some(sprite => sprite.costumes.some(c => c.assetId === assetId))).toBe(true);

            const file = path.resolve(__dirname, `../../../src/lib/default-project/${assetId}.svg`);
            expect(crypto.createHash('md5').update(fs.readFileSync(file))
                .digest('hex')).toBe(assetId);
        });
    });
});
