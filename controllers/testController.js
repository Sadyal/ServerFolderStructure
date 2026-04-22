export const getTest = (req, res) => {
  res.json({
    message: "Test API working",
    success: true
  });
};

export const postTest = (req, res) => {
  const data = req.body;

  res.status(201).json({
    message: "Data received",
    data
  });
};