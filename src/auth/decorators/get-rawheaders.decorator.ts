import { createParamDecorator, ExecutionContext, InternalServerErrorException } from "@nestjs/common";

export const GetRawHeaders = createParamDecorator(
    (data: string, ctx: ExecutionContext) => {

        const req = ctx.switchToHttp().getRequest();
        const rawHeaders = req.rawHeaders;

        if (!rawHeaders)
            throw new InternalServerErrorException('Raw headers not found (request)');

        return (!data) ? rawHeaders : rawHeaders[data];
    }
)