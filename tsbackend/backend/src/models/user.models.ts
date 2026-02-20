
import mongoose, { Schema, Document } from "mongoose";

export interface IUser extends Document {
  name: string;
  number: string;
  email: string;
  password: string;
  role: string;
}

const userSchema = new Schema<IUser>({
  name: { type: String, required: true },
  number: { type: String, required: true,unique: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, default: "member" }
});

const User = mongoose.model<IUser>("User", userSchema);
export default User;
