import { test, expect } from '@playwright/test';
import https = require('https');

test('Verify if get post API works correctly', async ({ request }) => {
    const startTime = Date.now();  //Time in milliseconds
    const response = await request.get('https://jsonplaceholder.typicode.com/posts/1');
    // I just want to see the response body
    const responseBody = await response.json();
    console.log('responseBody');
    expect(responseBody.userId).toBe(1);
    expect(response.status()).toBe(200);
    const endTime = Date.now();
    const totalTime = endTime - startTime;
    expect(totalTime).toBeLessThan(5);  // Expect total time to be less than 5 seconds
});

test('Verify if the create post api is working', async ({ request }) => {
    const startTime = Date.now();
    const response = await request.post('https://jsonplaceholder.typicode.com/posts', {
        data: {
            title: 'SDET Master Class',
            body: 'Playwright Testing',
            userId: 1
        },
        headers: {
            'Content-type': 'application/json; charset=UTF-8'
        }
    });
    const endTime = Date.now();
    const responseBody = await response.json();
    console.log('responseBody');
    expect(responseBody.title).toBe('SDET Master Class');
    expect(responseBody.body).toBe('Playwright Testing');
    expect(responseBody.userId).toBe(1);
    const totalTime = endTime - startTime;
    expect(response.status()).toBe(201);
    expect(totalTime).toBeLessThan(5000);  // Expect total time to be less than 5 seconds
});

test('Verify is the update post api is working', async ({ request }) => {
    const response = await request.put('https://jsonplaceholder.typicode.com/posts/1', {
        data: {
            title: 'SDET Master Class',
            body: 'Playwright Testing',
            userId: 1
        },
        headers: {
            'Content-type': 'application/json; charset=UTF-8'
        }
    });

    console.log(await response.json());
    console.log("status", response.status());
});


test('Verify if delete post api is working', async ({ request }) => {
    const response = await request.delete('https://jsonplaceholder.typicode.com/posts/1');

    console.log(await response.json());
    console.log("status", response.status());
});
