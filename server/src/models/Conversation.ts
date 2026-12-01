
import mongoose, { Schema, type Document } from "mongoose";

export type MessageRole = "user" | "assistant";

export interface IToolExecution {
  name: string;
  success: boolean;
  message?: string;
}

export interface IConversationMessage {
  role: MessageRole;
  content: string;
  toolExecutions: IToolExecution[];
  createdAt: Date;
}

export interface IConversation extends Document {
  userId: mongoose.Types.ObjectId;
  title: string;
  messages: IConversationMessage[];
  lastActivityAt: Date;
  createdAt: Date;
  updatedAt: Date;
}

const toolExecutionSchema = new Schema<IToolExecution>(
  {
    name: { type: String, required: true },
    success: { type: Boolean, required: true },
    message: { type: String },
  },
  { _id: false }
);

const messageSchema = new Schema<IConversationMessage>(
  {
    role: {
      type: String,
      enum: ["user", "assistant"],
      required: true,
    },
    content: {
      type: String,
      required: true,
      maxlength: 10000,
    },
    toolExecutions: {
      type: [toolExecutionSchema],
      default: [],
    },
  },
  { timestamps: { createdAt: true, updatedAt: false } }
);

const conversationSchema = new Schema<IConversation>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    title: {
      type: String,
      default: "New conversation",
      maxlength: 100,
    },
    messages: {
      type: [messageSchema],
      default: [],
    },
    lastActivityAt: {
      type: Date,
      default: Date.now,
      index: true,
    },
  },
  { timestamps: true }
);

conversationSchema.index({ userId: 1, lastActivityAt: -1 });

const Conversation = mongoose.model<IConversation>(
  "Conversation",
  conversationSchema
);

export default Conversation;
