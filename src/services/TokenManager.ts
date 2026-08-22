let tokenExpired = false;

export function simulateTokenExpiration() {
  tokenExpired = true;
}

export function isTokenExpired() {
  return tokenExpired;
}

export function resetTokenExpiration() {
  tokenExpired = false;
}