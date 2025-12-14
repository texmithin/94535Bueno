import { Router } from "express";

const router = Router();

// GET all adoptions
router.get("/", (req, res) => {
  res.status(200).json({
    status: "success",
    payload: []
  });
});

// GET adoption by ID
router.get("/:aid", (req, res) => {
  const { aid } = req.params;

  if (aid !== "123") {
    return res.status(404).json({
      status: "error",
      message: "Adoption not found"
    });
  }

  res.status(200).json({
    status: "success",
    payload: {
      id: aid,
      user: "UserTest",
      pet: "PetTest",
      status: "approved"
    }
  });
});

// CREATE adoption
router.post("/", (req, res) => {
  const { user, pet } = req.body;

  if (!user || !pet) {
    return res.status(400).json({
      status: "error",
      message: "Missing data"
    });
  }

  res.status(201).json({
    status: "success",
    payload: {
      id: "123",
      user,
      pet,
      status: "pending"
    }
  });
});

// UPDATE adoption
router.put("/:aid", (req, res) => {
  const { aid } = req.params;

  if (aid !== "123") {
    return res.status(404).json({
      status: "error",
      message: "Adoption not found"
    });
  }

  res.status(200).json({
    status: "success",
    message: "Adoption updated"
  });
});

// DELETE adoption
router.delete("/:aid", (req, res) => {
  const { aid } = req.params;

  if (aid !== "123") {
    return res.status(404).json({
      status: "error",
      message: "Adoption not found"
    });
  }

  res.status(200).json({
    status: "success",
    message: "Adoption deleted"
  });
});

export default router;