import {
  BadRequestException,
  Body,
  Controller,
  HttpCode,
  Inject,
  Post,
  UnauthorizedException
} from "@nestjs/common";
import { AuthService } from "./auth.service";

type LoginBody = {
  email?: string;
  password?: string;
};

@Controller()
export class AuthController {
  constructor(@Inject(AuthService) private readonly authService: AuthService) {}

  @Post("login")
  @HttpCode(200)
  async login(@Body() body: LoginBody) {
    const result = await this.authService.login(body.email, body.password);

    if (!result.success && result.error === "missing-fields") {
      throw new BadRequestException("E-mail e senha são obrigatórios");
    }

    if (!result.success) {
      throw new UnauthorizedException("Credenciais inválidas");
    }

    return {
      message: "Login efetuado com sucesso!",
      user: result.user
    };
  }
}
