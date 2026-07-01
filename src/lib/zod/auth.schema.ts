import { z } from 'zod';

export const authSchema = z.object({
  name: z.string()
    .trim()
    .min(3, 'Name minimal 3 karakter')
    .max(100, 'Name terlalu panjang'),

  email: z.string()
    .trim()
    .email('Email tidak valid'),

  password: z.string()
    .trim()
    .min(8, 'Password minimal 8 karakter')
    .max(50, 'Password terlalu panjang'),

  role: z.string().default('user')
});

export type AuthSchema =
  z.infer<typeof authSchema>;

export const authValidation = {
  register: authSchema,

  login: z.object({
    email: authSchema.shape.email,
    password: authSchema.shape.password
  })
};