export const env=globalThis.__TEST_ENV__;
export const waitUntil=(promise)=>{(globalThis.__TEST_WAIT__??=[]).push(promise);};
