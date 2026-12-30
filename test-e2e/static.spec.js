import http from 'node:http';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {
    mkdtemp,
    writeFile,
    rm,
} from 'node:fs/promises';
import {test, expect} from '@playwright/test';

const getStatus = (baseURL, path) => new Promise((resolve, reject) => {
    const {hostname, port} = new URL(baseURL);
    
    http
        .get({
            hostname,
            port,
            path,
        }, (res) => {
            res.resume();
            resolve(res.statusCode);
        })
        .on('error', reject);
});

test('CNS-07: static: a file of the package is served', async ({baseURL}) => {
    const status = await getStatus(baseURL, '/console/package.json');
    
    expect(status).toBe(200);
});

test('CNS-08: static: a file outside of the package is forbidden', async ({baseURL}) => {
    const dir = await mkdtemp(join(tmpdir(), 'console-io-'));
    const secret = join(dir, 'secret.txt');
    
    await writeFile(secret, 'secret');
    
    const status = await getStatus(baseURL, `/console${'/..'.repeat(20)}${secret}`);
    
    await rm(dir, {
        recursive: true,
    });
    
    expect(status).toBe(403);
});
