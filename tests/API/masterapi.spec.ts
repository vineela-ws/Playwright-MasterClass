import { test, expect } from '@playwright/test';
import { validateJsonSchema } from '../../src/utils/validate_jsonSchema';
import masterapischema from '../../src/schema/masterapi-response.schema.json';

test('Verify if the master API is working properly', async ({ request }) => {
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

    //Step2: to make the master API call using the token
    const startTime = Date.now();
    const masterAPIResponse = await request.post('v1/master', {
        headers: {
            Authorization: token
        }
    })

    const masterAPIResponseBody = await masterAPIResponse.json();
    console.log("Master API Response:", masterAPIResponseBody);
    console.log(JSON.stringify(masterAPIResponseBody, null, 2));

    expect(masterAPIResponse.status()).toBe(200);
    expect(masterAPIResponseBody.message).toEqual('Success');
    expect(masterAPIResponseBody.data).toBeTruthy();
    expect(masterAPIResponseBody.data.mst_oem.length).toBe(2);
    expect(masterAPIResponseBody.data.mst_model.length).toBe(3);

    for(let item of masterAPIResponseBody.data.mst_model) {
        expect(item).toHaveProperty('id');
        expect(item).toHaveProperty('name');
    }

    const result = await validateJsonSchema(masterAPIResponseBody, masterapischema);
    expect(result.result, result.errors).toBe(true);
})