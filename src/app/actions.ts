"use server";

import { prisma } from "@/lib/prisma";

interface RegisterResult {
  success: boolean;
  error?: string;
}

export async function registerUser(formData: FormData): Promise<RegisterResult> {
  const name = formData.get("name") as string;
  const phone = formData.get("phone") as string;

  if (!name || name.trim().length < 2) {
    return { success: false, error: "Нэрээ зөв оруулна уу" };
  }

  if (!phone || !/^\d{8}$/.test(phone)) {
    return { success: false, error: "Утасны дугаар 8 оронтой байх ёстой" };
  }

  try {
    await prisma.registration.create({
      data: {
        name: name.trim(),
        phone: phone.trim(),
      },
    });

    return { success: true };
  } catch (error: unknown) {
    if (
      error instanceof Error &&
      error.message.includes("Unique constraint")
    ) {
      return { success: false, error: "Энэ дугаар бүртгэгдсэн байна" };
    }
    return { success: false, error: "Алдаа гарлаа. Дахин оролдоно уу" };
  }
}
