import { Schema, SchemaTypes, Document } from 'mongoose';
import { ENUM } from '../common/enum.ts'
export interface IUser extends Document {
  name: string;
  role: string,
  group: string
}

export const UserSchema = new Schema<IUser>(
  {
    name: { type: SchemaTypes.String},
    role: {type: SchemaTypes.String, enum: ENUM.USER_ROLE},
    group: {type: SchemaTypes.String, enum: ENUM.USER_GROUP}
  },
  {
    versionKey: false,
    timestamps: true,
    collection: "Users",
  }
);
