export function mediaUrl(path: string) {
  return `media:///${encodeURI(path)}`;
}
