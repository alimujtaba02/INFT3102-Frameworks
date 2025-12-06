import { createClient } from "contentful-management";

const managementClient = createClient({
  accessToken: process.env.CONTENTFUL_MANAGEMENT_TOKEN,
});

export async function getManagementEnvironment() {
  const space = await managementClient.getSpace(process.env.CONTENTFUL_SPACE_ID);
  const environment = await space.getEnvironment(process.env.CONTENTFUL_ENVIRONMENT_ID || "master");
  return environment;
}