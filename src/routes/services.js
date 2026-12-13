import { Router } from "express";
import { services, getNextServiceId } from "../data.js";

const router = Router();

// GET /api/services - return all services.
router.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    count: services.length,
    data: services
  });
});

// GET /api/services/:id - return one service.
router.get("/:id", (req, res) => {
  const id = Number(req.params.id);

  if (!Number.isInteger(id) || id < 1) {
    return res.status(400).json({
      success: false,
      message: "Service ID must be a positive integer."
    });
  }

  const service = services.find((item) => item.id === id);

  if (!service) {
    return res.status(404).json({
      success: false,
      message: `Service with ID ${id} was not found.`
    });
  }

  return res.status(200).json({ success: true, data: service });
});

// POST /api/services - create a service.
router.post("/", (req, res) => {
  const { title, description = "", price, category = "General" } = req.body;

  if (typeof title !== "string" || title.trim().length < 3) {
    return res.status(400).json({
      success: false,
      message: "Title is required and must contain at least 3 characters."
    });
  }

  if (price === undefined || typeof price !== "number" || price < 0) {
    return res.status(400).json({
      success: false,
      message: "Price is required and must be a number greater than or equal to 0."
    });
  }

  const newService = {
    id: getNextServiceId(),
    title: title.trim(),
    description: String(description).trim(),
    price,
    category: String(category).trim() || "General"
  };

  services.push(newService);

  return res.status(201).json({
    success: true,
    message: "Service created successfully.",
    data: newService
  });
});

// PATCH /api/services/:id - update selected fields.
router.patch("/:id", (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id < 1) {
    return res.status(400).json({
      success: false,
      message: "Service ID must be a positive integer."
    });
  }

  const service = services.find((item) => item.id === id);
  if (!service) {
    return res.status(404).json({
      success: false,
      message: `Service with ID ${id} was not found.`
    });
  }

  const { title, description, price, category } = req.body;

  if (title !== undefined && (typeof title !== "string" || title.trim().length < 3)) {
    return res.status(400).json({
      success: false,
      message: "If provided, title must contain at least 3 characters."
    });
  }

  if (price !== undefined && (typeof price !== "number" || price < 0)) {
    return res.status(400).json({
      success: false,
      message: "If provided, price must be a number greater than or equal to 0."
    });
  }

  if (title !== undefined) service.title = title.trim();
  if (description !== undefined) service.description = String(description).trim();
  if (price !== undefined) service.price = price;
  if (category !== undefined) service.category = String(category).trim();

  return res.status(200).json({
    success: true,
    message: "Service updated successfully.",
    data: service
  });
});

// DELETE /api/services/:id - delete a service.
router.delete("/:id", (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id < 1) {
    return res.status(400).json({
      success: false,
      message: "Service ID must be a positive integer."
    });
  }

  const index = services.findIndex((item) => item.id === id);
  if (index === -1) {
    return res.status(404).json({
      success: false,
      message: `Service with ID ${id} was not found.`
    });
  }

  const [deletedService] = services.splice(index, 1);

  return res.status(200).json({
    success: true,
    message: "Service deleted successfully.",
    data: deletedService
  });
});

export default router;
