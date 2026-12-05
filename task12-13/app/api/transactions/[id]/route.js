import { getContainer } from '@/lib/container';
import { handle } from '@/lib/http';

const controller = async () => (await getContainer()).transactionController;

export const GET = handle(async (request, context) => (await controller()).getOne(request, context));
export const PUT = handle(async (request, context) => (await controller()).update(request, context));
export const DELETE = handle(async (request, context) => (await controller()).remove(request, context));
