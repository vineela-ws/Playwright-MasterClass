import { faker } from '@faker-js/faker';
import createJobPayload from "../data/createjobpayload.json";

export function generateFakeCreateJobPayload() {

    const fakeIMEI = faker.string.numeric(15);

    const fakeCreateJobPayload = {
        ...createJobPayload,
        "customer_product": {
            "dop": "2025-04-06T18:30:00.000Z",
            "serial_number": fakeIMEI,
            "imei1": fakeIMEI,
            "imei2": fakeIMEI,
            "popurl": "2025-04-06T18:30:00.000Z",
            "product_id": 1,
            "mst_model_id": 1
        },

        "customer": {
            "first_name": faker.person.firstName(),
            "last_name": faker.person.lastName(),
            "mobile_number": faker.phone.number(),
            "mobile_number_alt": "",
            "email_id": faker.internet.email(),
            "email_id_alt": ""
        }
    };
    return fakeCreateJobPayload;
}