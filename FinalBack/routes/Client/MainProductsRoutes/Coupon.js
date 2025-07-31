const router = require("express").Router();

const validCoupons = {
  DISCOUNT10: 10,
  SUMMER20: 20,
  PARVIN30: 30,
};

router.post("/validate", (req, res) => {
  const { code } = req.body;

  if (validCoupons[code]) {
    return res.json({
      success: true,
      discountPercent: validCoupons[code],
    });
  }

  return res.status(400).json({
    success: false,
    message: "Invalid coupon code",
  });
});

module.exports = router;
