import { test, expect } from '@playwright/test';
import { validateJsonSchema } from '../../src/utils/validate_jsonSchema';
import dashboardCount from '../../src/schema/dashboardcount.schema.json';


test('verify if the dashboard count api working properly for the FD user', async ({ request }) => {

    //Make the login api call to get the token

    const loginResponse = await request.post('v1/login', {
        data: {
            username: "Iamfd",
            password: "password"
        },
    });

    //Extract the token from the login response
    const responseBody = await loginResponse.json();
    const token = responseBody.data.token;

    //Step2: to make the dashboard count API call using the token
    const startTime = Date.now();
    const dashboardCountResponse = await request.get('v1/dashboard/count', {
        headers: {
            Authorization: token
        }

    });

    const endTime = Date.now();
    const responseTime = endTime - startTime;

    const dashboardCountResponseData = await dashboardCountResponse.json();
    expect(dashboardCountResponse.status()).toBe(200);
    expect(dashboardCountResponseData.message).toBe("Success");
    expect(Array.isArray(dashboardCountResponseData.data)).toBeTruthy();
    expect(responseTime).toBeLessThanOrEqual(500); // Assert that the response time is less than or equal to 500 milliseconds (0.5 seconds)

    //JSON Schema Validation
    const result = await validateJsonSchema(dashboardCountResponseData, dashboardCount);
    expect(result.result, result.errors).toBe(true);

    for (const items of dashboardCountResponseData.data) {
        expect(items).toHaveProperty('label');
        expect(items).toHaveProperty('key');
        expect(items).toHaveProperty('count');
    }

    const expectedLabelArray = [
        'Pending for delivery',
        'Created today',
        'Pending for FST assignment'
    ];

    const expectedKeyArray = [
        'pending_for_delivery',
        'created_today',
        'pending_fst_assignment'
    ];

    for (let i = 0; i < dashboardCountResponseData.data; i++) {
        expect(dashboardCountResponseData.data[i].label).toBe(expectedLabelArray[i]);
        expect(dashboardCountResponseData.data[i].key).toBe(expectedKeyArray[i]);
        expect(dashboardCountResponseData.data[i].count).toBeGreaterThanOrEqual(0);
    }

});

