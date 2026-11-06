const data = { profile: { address: null } };
const city = data.profile?.address?.city ?? "Unknown";

console.log(city);
