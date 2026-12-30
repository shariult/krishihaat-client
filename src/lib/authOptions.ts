/* Request options with the JWT, and a JSON body if there is one */
function authOptions(
  token: string | undefined,
  method: string = "GET",
  body?: unknown,
): RequestInit {
  return {
    method,
    headers: {
      "Content-Type": "application/json",
      authorization: `Bearer ${token}`,
    },
    body: body ? JSON.stringify(body) : undefined,
  };
}

export default authOptions;
