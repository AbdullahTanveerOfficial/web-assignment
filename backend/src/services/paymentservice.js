const stripe = require("stripe")(process.env.STRIPE_SECRET_KEY);

const createPayment = async (amount) => {

  return await stripe.paymentIntents.create({
    amount,
    currency: "usd"
  });

};

module.exports = { createPayment };