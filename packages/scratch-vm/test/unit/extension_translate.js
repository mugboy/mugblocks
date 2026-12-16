const test = require('tap').test;
const Translate = require('../../src/extensions/scratch3_translate/index.js');

test('translating without a server set makes no request and reports the original text', t => {
    const originalFetch = global.fetch;
    let requested = false;
    global.fetch = () => {
        requested = true;
        return Promise.reject(new Error('unexpected request'));
    };
    t.teardown(() => {
        global.fetch = originalFetch;
    });
    const ext = new Translate();
    return ext.getTranslate({WORDS: 'hello', LANGUAGE: 'es'}).then(result => {
        t.equal(result, 'hello');
        t.equal(requested, false);
    });
});
