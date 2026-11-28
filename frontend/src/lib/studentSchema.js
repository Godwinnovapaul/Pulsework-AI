import { z } from "zod";

export const studentSchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters").transform((v) => v.toUpperCase()),
  email: z.string().trim().toLowerCase().pipe(z.email("Invalid email address")),
  age: z.coerce.number().int().min(1).max(120).optional(),
  score: z.coerce.number().min(0).max(100).optional(),
  department: z.string().trim().optional(),
  course: z.string().trim().optional(),
});

export default studentSchema;
