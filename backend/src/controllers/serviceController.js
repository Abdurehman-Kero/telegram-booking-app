import {
  getAllServices,
  createService,
  updateService,
  deleteService,
} from "../models/serviceModel.js";

// GET SERVICES

export async function getServices(req, res) {
  try {
    const services = await getAllServices();

    res.json(services);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
}

// CREATE

export async function addService(req, res) {
  try {
    const id = await createService(req.body);

    res.json({
      message: "Service created",

      id,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
}

// UPDATE

export async function editService(req, res) {
  try {
    await updateService(
      req.params.id,

      req.body,
    );

    res.json({
      message: "Service updated",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
}

// DELETE

export async function removeService(req, res) {
  try {
    await deleteService(req.params.id);

    res.json({
      message: "Service deleted",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
}
