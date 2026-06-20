import { z } from "zod";

export const userRoleSchema = z.enum(["agent", "supplier", "admin"]);
export type SignupRole = z.infer<typeof userRoleSchema>;

export const loginSchema = z.object({
  email: z.string().email("Enter a valid email address"),
  password: z.string().min(8, "Password must be at least 8 characters"),
});

export const registerSchema = z
  .object({
    fullName: z.string().min(2, "Name is required"),
    role: z.enum(["agent", "supplier"], {
      message: "Select a valid account type",
    }),
    agencyName: z.string().optional(),
    email: z.string().email("Enter a valid email address"),
    password: z.string().min(8, "Password must be at least 8 characters"),
    confirmPassword: z.string(),
  })
  .superRefine((data, ctx) => {
    if (data.password !== data.confirmPassword) {
      ctx.addIssue({
        code: "custom",
        message: "Passwords do not match",
        path: ["confirmPassword"],
      });
    }

    if (data.role === "agent" && !data.agencyName?.trim()) {
      ctx.addIssue({
        code: "custom",
        message: "Agency name is required for travel agents",
        path: ["agencyName"],
      });
    }
  });

export type LoginInput = z.infer<typeof loginSchema>;
export type RegisterInput = z.infer<typeof registerSchema>;
