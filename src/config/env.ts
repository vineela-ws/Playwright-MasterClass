type envInfo = 'qa' | 'uat' | 'dev';

const environments = {
  qa: {
    apiBaseURL: 'http://64.227.160.186:9000/',
    uiBaseURL: 'http://phoenix.techwithjatin.com/',
  },

  uat: {
    apiBaseURL: 'http://64.227.160.186:9000/',
    uiBaseURL: 'http://phoenix.techwithjatin.com/',
  },

  dev: {
    apiBaseURL: 'http://64.227.160.186:9000/',
    uiBaseURL: 'http://phoenix.techwithjatin.com/',
  }
};

// Reading the value from the terminal!!! [env value that the user will pass from the terminal]
// It should fallback to the qa environment! [qa will be default environment]
// ??

const envName = (process.env.ENV?.toLowerCase() ?? 'qa') as envInfo;

console.log(envName);

if (environments[envName] == undefined) {
  throw new Error('Invalid Environment Please Select QA, UAT , DEV');
}

export const ENV = environments[envName];

console.log(environments[envName]);