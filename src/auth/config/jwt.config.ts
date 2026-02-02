import { registerAs } from '@nestjs/config';
import { JwtModuleOptions } from '@nestjs/jwt';

export default registerAs(
  'jwt',
  (): JwtModuleOptions => ({
    secret: process.env.JWT_SECRET,
    // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
    signOptions: { expiresIn: (process.env.JWT_EXPIRE_IN || '1d') as any },
  }),
);
