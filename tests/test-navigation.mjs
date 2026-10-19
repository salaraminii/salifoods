export function redirect(path){throw new Error('REDIRECT: '+path);}
export function notFound(){throw new Error('NOT_FOUND');}
export function usePathname(){return globalThis.__TEST_PATHNAME__??'/en';}
