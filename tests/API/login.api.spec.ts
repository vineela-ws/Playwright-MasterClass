import { test, expect } from '@playwright/test';
import loginResponseSchema from '../../src/schema/login-response.schema.json';
import { validateJsonSchema } from '../../src/utils/validate_jsonSchema';
import { attachTestInfo } from '../../src/utils/testInfo_util';

test('Verify if Login API works properly', async ({ request }, testInfo) => {

    const payload = {
        username: "Iamfd",
        password: "password"
    };

    const headers = {
        'Content-Type': 'application/json'
    };

    // Send Login API Request
    const startTime = Date.now();

    const response = await request.post('v1/login', {
        data: payload,
        headers: headers
    });

    const endTime = Date.now();
    const responseTime = endTime - startTime;

    // Get Response Body
    const responseBody = await response.json();

    console.log('responseBody', responseBody);
    console.log('responseTime', responseTime);

    // Status Code Validation
    expect(response.status()).toBe(200);

    // Response Time Validation
    expect(responseTime).toBeLessThan(5000);

    // JSON Schema Validation
    const validationResult = validateJsonSchema(responseBody, loginResponseSchema);
    expect(validationResult.result, validationResult.errors).toBe(true);

    const apiInfoData = {
        requestUrl: response.url(),
        httpVerb: 'POST',
        requestPayload: {
            username: 'iamfd'
        },
        headers: {
            'Content-Type': 'application/json'
        },
        responseTime: responseTime,
        responseStatus: response.status(),
        responseBody: responseBody
    };

    await attachTestInfo('Login API Information',(apiInfoData))
});