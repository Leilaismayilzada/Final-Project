const Stripe = require("stripe");
const stripe = Stripe(process.env.STRIPE_SECRET_KEY);

const createPaymentSession = async (req, res) => {
  const { items, customer, discount, total, coupon, shippingMethod } = req.body;

  try {
    const discountAmount = discount ? parseFloat(discount) : 0;
    const subtotal = items.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0,
    );
    const discountRate = discountAmount > 0 ? discountAmount / subtotal : 0;
    const shippingCost = shippingMethod === "express" ? 9.99 : 4.99;

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      mode: "payment",
      currency: "azn",

      line_items: [
        ...items.map((item) => ({
          price_data: {
            currency: "azn",
            product_data: {
              name: item.name,
              description: `${item.color || ""} ${item.size || ""}`.trim(),
              // ⚠️ Problemli images sahəsi – artıq qorunur
              images:
                item.imageUrl &&
                item.imageUrl.startsWith("http") &&
                item.imageUrl.length < 2048
                  ? [item.imageUrl]
                  : [],
            },
            unit_amount: Math.round(item.price * (1 - discountRate) * 100),
          },
          quantity: item.quantity,
        })),
        {
          price_data: {
            currency: "azn",
            product_data: {
              name: `Shipping (${shippingMethod === "express" ? "Express" : "Standard"})`,
            },
            unit_amount: Math.round(shippingCost * 100),
          },
          quantity: 1,
        },
      ],

      customer_email: customer.email,

      metadata: {
        coupon: coupon || "none",
        shippingMethod: shippingMethod || "standard",
      },

      success_url:
        "http://localhost:3001/thank-you?session_id={CHECKOUT_SESSION_ID}",
      cancel_url: "http://localhost:3001/cart",
    });

    res.status(200).json({ url: session.url });
  } catch (error) {
    console.error("Stripe session creation error:", error);
    res.status(500).json({ error: "Failed to create Stripe session." });
  }
};

const getStripeSession = async (req, res) => {
  try {
    const session = await stripe.checkout.sessions.retrieve(req.params.id, {
      expand: ["payment_intent.payment_method"],
    });

    const paymentIntent = session.payment_intent;
    const card = paymentIntent?.payment_method?.card || {};

    res.status(200).json({
      session,
      cardInfo: {
        brand: card.brand || "",
        last4: card.last4 || "",
      },
    });
  } catch (err) {
    console.error("Failed to retrieve session:", err.message);
    res.status(500).json({ message: "Session not found", error: err.message });
  }
};

module.exports = {
  createPaymentSession,
  getStripeSession,
};
