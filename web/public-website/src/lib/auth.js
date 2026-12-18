/*
 * Public stories are open to everyone; no login is required here.
 * Connect the mentor-owned authentication helper for protected routes only.
 * Do not implement a second token/session system in this file.
 */
export function isLoginRequiredForPublicStories() {
  return false;
}
