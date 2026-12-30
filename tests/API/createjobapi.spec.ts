import { test, expect } from '@playwright/test';

import creatApiResponseSchema from '../../src/schema/createapi-response.schema.json';
import createJobPayload from '../../src/data/createJobPayload.json';
import { validateJsonSchema } from '../../src/utils/validate_jsonSchema';
import { fakerEN_IN as faker} from '@faker-js/faker';

import { generateFakeCreateJobPayload } from '../../src/utils/faker_createjob_util';


test('Verify if the Create Job api is working properly', async ({ request }) => {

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
    const fakeIMEI = faker.string.numeric(15);

    //Step2: to make the create job API call using the token
    const startTime = Date.now();
    const createJobResponse = await request.post('v1/job/create', {

        data: {
            ...generateFakeCreateJobPayload()
        },
        headers: {
            'content-type': 'application/json',
            Authorization: token
        },
    });

    const createJobResponseBody = await createJobResponse.json();
    console.log(createJobResponseBody);
    console.log(createJobPayload);
})