import { MongoClient } from "mongodb";
import { betterAuth } from "better-auth";
import { mongodbAdapter } from "better-auth/adapters/mongodb";
import { username, jwt } from "better-auth/plugins";
import { districts } from "@/data/appData";

const client = new MongoClient(process.env.MONGODB_URI as string);
const db = client.db();

const auth = betterAuth({
  database: mongodbAdapter(db),
  emailAndPassword: {
    enabled: true,
  },
  user: {
    additionalFields: {
      role: {
        type: ["admin", "operator", "user"],
        input: true,
        defaultValue: "user",
      },
      phone: {
        type: "string",
        input: true,
      },
      farmName: {
        type: "string",
        required: false,
        input: true,
      },
      district: {
        type: districts,
        input: true,
      },
    },
  },
  socialProviders: {
    google: {
      clientId: process.env.GOOGLE_CLIENT_ID as string,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET as string,
    },
  },
  plugins: [username(), jwt()],
});

export default auth;
