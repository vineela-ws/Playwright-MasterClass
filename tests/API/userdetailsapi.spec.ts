import { test, expect } from '@playwright/test';
import userDetailsSchema from '../../src/schema/userDetails-response.schema.json';
import { validateJsonSchema } from '../../src/utils/validate_jsonSchema';
import { attachTestInfo } from '../../src/utils/testInfo_util';


test(`Verify if userDetails API working for FD`, async ({ request }) => {
    //Step1: To make the login API call and get the token
    const loginResponse = await request.post('v1/login', {
        data: {
            username: "Iamfd",
            password: "password"
        },
    });

    //Extract the token from the login response
    const responseBody = await loginResponse.json();
    const token = responseBody.data.token;

    //Step2: to make the userDetails API call using th etoken
    const startTime = Date.now();
    const userDetailsFDResponse = await request.get('v1/userDetails', {
        headers: {
            Authorization: token
        }

    });

    const endTime = Date.now();
    const responseTime = endTime - startTime;
    console.log(`Response Time: ${responseTime} ms`);
    const userDetailsFDResponseData = await userDetailsFDResponse.json();

    //Check If the response status is 200
    console.log("API Status:", userDetailsFDResponse.status());
    console.log("API Response:", await userDetailsFDResponse.text());
    expect(userDetailsFDResponse.status()).toBe(200);
    expect(responseTime).toBeLessThan(500);  // Expect total time to be less than 5 seconds

    //Key checks for the userDetails API response
    expect(userDetailsFDResponseData.message).toEqual('Success');
    expect(userDetailsFDResponseData).toHaveProperty('message', 'Success');
    expect(userDetailsFDResponseData).toHaveProperty('data.id', 4);
    expect(userDetailsFDResponseData.data.id).toEqual(4);

    //JSON Schema Validation
    const result = await validateJsonSchema(userDetailsFDResponseData, userDetailsSchema);
    expect(result.result, result.errors).toBe(true);

    const apiInfoData = {
        requestUrl: await userDetailsFDResponse.url(),
        httpVerb: 'GET',

        headers: {
            'Authorization': token
        },

        responseTime: responseTime,
        responseBody: JSON.stringify(userDetailsFDResponseData, null, 2)
    };

    await attachTestInfo('UserDetail API Information', apiInfoData);
});
