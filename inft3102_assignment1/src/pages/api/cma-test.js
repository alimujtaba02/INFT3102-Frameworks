import { getManagementEnvironment } from "../../lib/contentfulManagement";

export default async function handler(req, res) {
  try {
    const env = await getManagementEnvironment();
    const entry = await env.getEntry("7HS3Rxr6NxjXJHjXqeJGjV");
    return res.status(200).json({ success: true, entry });
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
}