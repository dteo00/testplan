/** Encode a UID as one URL segment. */
const encodeSegment = (uid: string) =>
  encodeURI(uid).replace(/[/?#]/g, encodeURIComponent);

const generateSelectionPath = (url: string, uids: string[]) =>
  [url, ...uids.map(encodeSegment)].join("/");

export { generateSelectionPath };
