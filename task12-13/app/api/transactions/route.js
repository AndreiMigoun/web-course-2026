import { getContainer } from '@/lib/container';
import { handle } from '@/lib/http';

const controller = async () => (await getContainer()).transactionController;

export const GET = handle(async (request, context) => (await controller()).getAll(request, context));
export const POST = handle(async (request, context) => (await controller()).create(request, context));
