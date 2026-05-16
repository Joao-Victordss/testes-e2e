import { Inject, Injectable } from "@nestjs/common";
import { PrismaService } from "./prisma.service";

type LoginResult =
  | {
      success: true;
      user: {
        id: number;
        name: string;
        email: string;
      };
    }
  | {
      success: false;
      error: "missing-fields" | "invalid-credentials";
    };

@Injectable()
export class AuthService {
  constructor(@Inject(PrismaService) private readonly prisma: PrismaService) {}

  async login(email?: string, password?: string): Promise<LoginResult> {
    if (!email?.trim() || !password?.trim()) {
      return { success: false, error: "missing-fields" };
    }

    const user = await this.prisma.user.findUnique({
      where: { email: email.trim().toLowerCase() }
    });

    if (!user || user.password !== password) {
      return { success: false, error: "invalid-credentials" };
    }

    return {
      success: true,
      user: {
        id: user.id,
        name: user.name,
        email: user.email
      }
    };
  }
}
