/**
 * The demo site is published straight from web/, so every script and stylesheet
 * in it must be used by the page, and every local file the page asks for must exist.
 */

import {describe, expect, test} from "@jest/globals";
import fs from "fs";
import path from "path";

const web = path.join(__dirname, '../../web');
const page = fs.readFileSync(path.join(web, 'index.html'), 'utf8');

// Built by webpack (ignored by git) or loaded at run time through window.catalunyaMapConfig.
const BUILT = 'js/catalunya-map.min.js';

const referenced = [...page.matchAll(/(?:src|href)="((?:js|css|images)\/[^"]+|favicon\.png)"|'(js\/[^']+\.json)'/g)]
    .map((match) => match[1] ?? match[2]);

describe('demo page assets', () => {
    test('every local file the page asks for exists', () => {
        const missing = referenced.filter((file) => file !== BUILT && !fs.existsSync(path.join(web, file)));
        expect(missing).toEqual([]);
    });

    test('no script or stylesheet is left unused', () => {
        const unused = ['js', 'css']
            .flatMap((dir) => fs.readdirSync(path.join(web, dir)).map((name) => `${dir}/${name}`))
            .filter((file) => !file.startsWith(BUILT) && !referenced.includes(file));
        expect(unused).toEqual([]);
    });
});
