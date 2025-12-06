import { fetchProductById } from "../../../lib/contentful";
import { verifyToken } from "../../../lib/auth";


export default async function handler(req, res) {
  const { id } = req.query;
  const method = req.method;

  try {
    
    if (method === "GET") {
      const product = await fetchProductById(id);

      if (!product) {
        return res.status(404).json({ error: "Product Not Found" });
      }

      return res.status(200).json({ product });
    }

    // ------------------- PUT -------------------
    if (method === "PUT") {
      const user = verifyToken(req);

      // Auth check
      if (!user) {
        return res.status(401).json({ error: "Unauthorized" });
      }
      //update logic here (placeholder)
      return res.status(200).json({ message: "Product updated (placeholder)" });
    }

    // ------------------- DELETE -------------------
    if (method === "DELETE") {
      const user = verifyToken(req);

      // Auth check
      if (!user) {
        return res.status(401).json({ error: "Unauthorized" });
      }
      //delete logic here (placeholder)

      return res.status(200).json({ message: "Product deleted (placeholder)" });
    }

    // ------------------- METHOD NOT ALLOWED -------------------
    res.setHeader("Allow", ["GET", "PUT", "DELETE"]);
    return res.status(405).json({ error: "Method Not Allowed" });

  } catch (error) {
    console.error("Error handling request:", error);
    return res.status(500).json({ error: "Internal Server Error" });
  }
}