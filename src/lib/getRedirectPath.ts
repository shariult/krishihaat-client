/* Only allows paths inside this site, so nobody can be sent to another one */
function getRedirectPath(value: string | null) {
  const isLocal =
    value?.startsWith("/") && !value.startsWith("//") && !value.includes("\\");
  return isLocal ? (value as string) : "/dashboard";
}

export default getRedirectPath;
