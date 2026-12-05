import { getContainer } from '@/lib/container';
import { handle } from '@/lib/http';

export const dynamic = 'force-dynamic';

const controller = async () => (await getContainer()).categoryController;

export const GET = handle(async (request, context) => (await controller()).getAll(request, context));
export const POST = handle(async (request, context) => (await controller()).create(request, context));
