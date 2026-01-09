let accessToken = "";

export const tokenStore = {
  getAccessToken() {
    return accessToken;
  },
  setAccessToken(token) {
    accessToken = token || "";
  },
  clear() {
    accessToken = "";
  },
};
