import { Prop, Schema,SchemaFactory } from "@nestjs/mongoose";
import { Document } from "mongoose";

@Schema()
export class User extends Document {
    static password(password: string, password1: any) {
        throw new Error("Method not implemented.");
    } 
    @Prop({unique: true})
    email!:string

    @Prop()
    password!:string
    static _id: any;
    static email: any;
}

export const UserSchema = SchemaFactory.createForClass(User)
