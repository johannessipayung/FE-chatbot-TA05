import { authValidation } from '@/lib/zod/auth.schema';

export function validateRegister(
    data: unknown
) {
    return authValidation.register.safeParse(
        data
    );
}

export function validateLogin(
    data: unknown
) {
    return authValidation.login.safeParse(
        data
    );
}