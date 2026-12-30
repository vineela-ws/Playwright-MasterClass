import { test, expect } from '@playwright/test';
import users from '../../src/data/users.json';


for (const user of users) {
    test(`Verify if Login API works for ${user.role}`, async ({ request }) => {
        const startTime = Date.now();
        const response = await request.post('v1/login', {
            data: {
                username: user.username,
                password: "password"
            },
            headers: {
                'Content-Type': 'application/json'
            }
        });

        const endTime = Date.now();
        const responseTime = endTime - startTime;
        const responseBody = await response.json();

        console.log('responseBody', responseBody);
        console.log('responseTime', responseTime);
        expect(response.status()).toBe(200);
        expect(responseTime).toBeLessThan(5000);  // Expect total time to be less than 5 seconds
    });
}
