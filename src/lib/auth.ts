import { MongoClient } from "mongodb";
import { betterAuth } from "better-auth";
import { APIError, createAuthMiddleware } from "better-auth/api";
import { mongodbAdapter } from "better-auth/adapters/mongodb";
import { username, jwt } from "better-auth/plugins";
import { districts } from "@/data/appData";
import { isValidPassword } from "@/lib/utils";

const client = new MongoClient(process.env.MONGODB_URI as string);
const db = client.db();

const auth = betterAuth({
  database: mongodbAdapter(db),
  trustedOrigins: process.env.WEB_ORIGINS?.split(",") ?? [],
  // the seed script signs up 8 accounts in a row, which the default limit
  // (3 signups in 10 seconds, on production only) would block
  rateLimit: {
    customRules: { "/sign-up/email": false },
  },
  emailAndPassword: {
    enabled: true,
    minPasswordLength: 6,
  },
  user: {
    additionalFields: {
      role: {
        type: ["admin", "operator", "user"],
        required: false,
        input: true,
        defaultValue: "user",
      },
      phone: {
        type: "string",
        required: false,
        input: true,
      },
      district: {
        type: districts,
        required: false,
        input: true,
      },
      address: {
        type: "string",
        required: false,
        input: true,
      },
      farmName: {
        type: "string",
        required: false,
        input: true,
      },
      // only the Admin can change this, through the Express API
      isVerified: {
        type: "boolean",
        required: false,
        input: false,
        defaultValue: false,
      },
    },
  },
  hooks: {
    // same password rules as the signup form
    before: createAuthMiddleware(async (ctx) => {
      if (ctx.path !== "/sign-up/email") return;

      if (!isValidPassword(ctx.body?.password ?? "")) {
        throw new APIError("BAD_REQUEST", {
          message:
            "Password needs 6+ characters with an uppercase and a lowercase letter",
        });
      }
    }),
  },
  databaseHooks: {
    user: {
      create: {
        // nobody can register as admin
        before: async (user) => {
          const role = user.role === "operator" ? "operator" : "user";

          if (role === "operator" && !String(user.farmName ?? "").trim()) {
            throw new APIError("BAD_REQUEST", {
              message: "Farm / group name is required",
            });
          }

          return { data: { ...user, role } };
        },
      },
      update: {
        before: async (user) => {
          // nobody can change their own role after registering
          if (user.role !== undefined) {
            throw new APIError("FORBIDDEN", {
              message: "Role cannot be changed",
            });
          }

          // checks for the profile form; fields that were not sent are skipped
          const isEmpty = (value: unknown) =>
            value !== undefined && !String(value).trim();

          if (isEmpty(user.name) || isEmpty(user.farmName)) {
            throw new APIError("BAD_REQUEST", {
              message: "Name and farm name cannot be empty",
            });
          }
          if (user.district && !districts.includes(String(user.district))) {
            throw new APIError("BAD_REQUEST", { message: "Invalid district" });
          }
        },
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
