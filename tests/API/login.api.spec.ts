import { test, expect } from '@playwright/test';
import loginResponseSchema from '../../src/schema/login-response.schema.json';
import {validateJsonSchema} from '../../src/utils/validate_jsonSchema';

    test(`Verify if Login API works properly`, async ({ request }) => {
        const startTime = Date.now();
        const response = await request.post('v1/login', {
            data: {
            username: "Iamfd",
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

    //JSON Schema Validation
    const validationResult = validateJsonSchema(responseBody, loginResponseSchema);
    expect(validationResult.result, validationResult.errors).toBe(true);
});

