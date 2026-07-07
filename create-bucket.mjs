import { createClient } from '@insforge/sdk';

const BASE_URL = 'https://hu5nggx6.us-east.insforge.app';
const API_KEY = 'ik_05172d217d6ec1b32aedc47901293d21';

const insforge = createClient({
  baseUrl: BASE_URL,
  anonKey: API_KEY, // Use API key for admin privileges
  isServerMode: true,
});

async function main() {
  console.log("Creating 'lemon' bucket...");
  const { data, error: createError } = await insforge.storage.createBucket('lemon', { public: true });
  if (createError) {
    console.error("Error creating bucket:", createError);
  } else {
    console.log("Created 'lemon' bucket successfully:", data);
  }
}

main();
