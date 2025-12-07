import { fetchProductById } from "../../../lib/contentfulDelivery";
import { verifyToken } from "../../../lib/auth";
import { getManagementEnvironment } from "../../../lib/contentfulManagement";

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

    if (method === "PUT") {
      const user = verifyToken(req);

      // Auth check
      if (!user) {
        return res.status(401).json({ error: "Unauthorized" });
      }
      //update logic here (placeholder)
      const managementEnvironment = await getManagementEnvironment();
      const entry = await managementEnvironment.getEntry(id);
      const authorEmail = entry.fields?.author?.["en-US"] || null;
      const isAdmin = user.role === "admin";
      const isAuthor = authorEmail && user.email && authorEmail.toLowerCase() === user.email.toLowerCase();

      if (!isAuthor && !isAdmin) {
        return res
          .status(403)
          .json({
            error:
              "Forbidden: You do not have permission to update this product",
          });
      }
      const newName = req.body.name;

      if (newName) {
        entry.fields.name["en-US"] = newName;
      }

      const newPrice = req.body.price;

      if (newPrice) {
        entry.fields.price["en-US"] = newPrice;
      }

      const newDescription = req.body.description;
      if (newDescription) {
        entry.fields.description["en-US"] = newDescription;
      }

      const newLongDescription = req.body.longDescription;
      if (newLongDescription) {
        entry.fields.longDescription["en-US"] = newLongDescription;
      }

      const newCategory = req.body.category;
      if (newCategory) {
        entry.fields.category["en-US"] = newCategory;
      }

      const newStock = req.body.stock;
      if (newStock) {
        entry.fields.stock["en-US"] = newStock;
      }

      // update returns a new entry object with an incremented version;
      // use that instance to publish to avoid version conflicts
      const updatedEntry = await entry.update();
      await updatedEntry.publish();

      return res.status(200).json({ message: "Product updated" });
    }

    if (method === "DELETE") {
      const user = verifyToken(req);

      // Auth check
      if (!user) {
        return res.status(401).json({ error: "Unauthorized" });
      }
      const managementEnvironment = await getManagementEnvironment();
      const entry = await managementEnvironment.getEntry(id);
      const authorEmail = entry.fields?.author?.["en-US"] || null;
      const isAdmin = user.role === "admin";
      const isAuthor = authorEmail && user.email && authorEmail.toLowerCase() === user.email.toLowerCase();

      if (!isAuthor && !isAdmin) {
        return res
          .status(403)
          .json({
            error:
              "Forbidden: You do not have permission to delete this product",
          });
      }
      try{
        await entry.unpublish();
      }
      catch (e){
        console.warn("Entry was not published, skipping unpublish step.");
      }
      finally{
        await entry.delete();
      }
      

      return res.status(200).json({ message: "Product deleted" });
    }

    res.setHeader("Allow", ["GET", "PUT", "DELETE"]);
    return res.status(405).json({ error: "Method Not Allowed" });
  } catch (error) {
    console.error("Error handling request:", error);
    return res.status(500).json({ error: "Internal Server Error" });
  }
}
