
import mongoose, { Schema, type Document } from "mongoose";

export type LoyaltyTier = "standard" | "silver" | "gold";

export interface ICustomer extends Document {
  userId: mongoose.Types.ObjectId;
  phone: string;
  address: {
    street: string;
    city: string;
    state: string;
    postalCode: string;
    country: string;
  };
  loyaltyTier: LoyaltyTier;
  createdAt: Date;
  updatedAt: Date;
}

const customerSchema = new Schema<ICustomer>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true,
      index: true,
    },
    phone: {
      type: String,
      trim: true,
      default: "",
    },
    address: {
      street: { type: String, default: "" },
      city: { type: String, default: "" },
      state: { type: String, default: "" },
      postalCode: { type: String, default: "" },
      country: { type: String, default: "India" },
    },
    loyaltyTier: {
      type: String,
      enum: ["standard", "silver", "gold"],
      default: "standard",
    },
  },
  { timestamps: true }
);

const Customer = mongoose.model<ICustomer>(
  "Customer",
  customerSchema
);

export default Customer;
