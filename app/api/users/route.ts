// app/api/users/route.ts

import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const search = searchParams.get("search") || "";

    const whereCondition: any = {
      role: {
        not: "superadmin",
      },
    };

    if (search.trim()) {
      whereCondition.OR = [
        {
          email: {
            contains: search.trim(),
            mode: "insensitive",
          },
        },
        {
          username: {
            contains: search.trim(),
            mode: "insensitive",
          },
        },
        {
          profiles: {
            fullname: {
              contains: search.trim(),
              mode: "insensitive",
            },
          },
        },
      ];
    }

    // AMBIL SEMUA PENGGUNA TANPA LIMIT
    const users = await prisma.users.findMany({
      where: whereCondition,
      select: {
        id: true,
        email: true,
        username: true,
        role: true,
        is_active: true,
        profiles: {
          select: {
            fullname: true,
          },
        },
      },
      orderBy: [
        { role: "asc" },
        { created_at: "desc" },
      ],
    });

    // FORMAT DATA PENGGUNA
    const formattedUsers = users.map((user) => ({
      id: user.id,
      email: user.email,
      username: user.username,
      fullname: user.profiles?.fullname || "-",
      role: user.role,
      isActive: user.is_active,
    }));

    return NextResponse.json(
      {
        success: true,
        data: formattedUsers,
        total: formattedUsers.length,
      },
      { status: 200 }
    );
  } catch (error: any) {
    console.error("API GET USERS ERROR:", error);

    return NextResponse.json(
      {
        success: false,
        message: error.message || "Terjadi kesalahan pada server",
      },
      { status: 500 }
    );
  }
}