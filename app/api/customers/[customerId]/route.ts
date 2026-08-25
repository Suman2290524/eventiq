import { NextResponse } from 'next/server';
import { customerCatalog } from '@/src/data/customers';

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ customerId: string }> },
) {
  const { customerId } = await params;
  const customer = customerCatalog[customerId.toUpperCase()];
  if (!customer) return NextResponse.json({ message: 'Customer ID was not found.' }, { status: 404 });
  return NextResponse.json(customer);
}
