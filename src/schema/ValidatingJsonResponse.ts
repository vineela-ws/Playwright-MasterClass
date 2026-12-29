// Demo code on how to validate JSON SCHEMA Response using AJV

import Ajv2020 from 'ajv/dist/2020';
import loginResponseSchema from './login-response.schema.json';

const ajv = new Ajv2020();

// AJV class

const dummyResponse = {
    message: 'Success',
    data: {
        token: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MywiZmlyc3RfbmFtZSI6InFjIiwibGFzdF9uYW1lIjoicWMiLCJsb2dpbl9pZCI6ImlhbXFjIiwibW9iaWxlX251bWJlciI6Ijg4OTk3NzY2NTUiLCJlbWFpbF9pZCI6Im1hcmtAZ21haWwuY29tIiwicGFzc3dvcmQiOiI1ZjRkY2MzYjVhYTc2NWQ2MWQ4MzI3ZGViODgyY2Y5OSIsInJlc2V0X3Bhc3N3b3JkX2RhdGUiOm51bGwsImxvY2tfc3RhdHVzIjowLCJpc19hY3RpdmUiOjEsIm1zdF9yb2xlX2lkIjo0LCJtc3Rfc2VydmljZV9sb2NhdGlvbl9pZCI6MSwiY3JlYXRlZF9hdCI6IjIwMjEtMTEtMDNUMDg6MDY6MjMuMDAwWiIsIm1vZGlmaWtlZF9hdCI6IjIwMjEtMTEtMDNUMDg6MDY6MjMuMDAwWiIsInJvbGVfbmFtZSI6IlVzZXIiLCJzZXJ2aWNlX2xvY2F0aW9uIjoiU2VydmljZSBDZW50ZXIgQSIsImlhdCI6MTc5ODM1ODE0Mn0.7aSEyFppC1qdSz_Rx9ZZ2B4ZLo1A1QzbPDUUf3sW3I0'
    }
};

const validate = ajv.compile(loginResponseSchema);

const result = validate(dummyResponse);

console.log("Schema validation result:", result);

if (!result) {
    console.log("Validation errors:", validate.errors);
}