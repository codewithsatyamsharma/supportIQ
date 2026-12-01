
import Customer from "../models/Customer.js";
import Order from "../models/Order.js";

export const getCustomerOrders = async (userId: string) => {
  const customer = await Customer.findOne({ userId });

  if (!customer) {
    return [];
  }

  return Order.find({
    customerId: customer._id,
  })
    .sort({ createdAt: -1 })
    .select("-__v");
};

export const getCustomerOrderById = async (
  userId: string,
  orderId: string
) => {
  const customer = await Customer.findOne({ userId });

  if (!customer) {
    return null;
  }

  // Ownership is checked in the database query itself.
  return Order.findOne({
    _id: orderId,
    customerId: customer._id,
  }).select("-__v");
};
