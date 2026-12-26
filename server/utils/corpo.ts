import type { H3Event } from 'h3'

function eCorpo(valor: unknown): valor is Record<string, unknown> {
  return typeof valor === 'object' && valor !== null
}

export async function lerCorpo(event: H3Event): Promise<Record<string, unknown>> {
  const corpo: unknown = await readBody<unknown>(event)
  return eCorpo(corpo) ? corpo : {}
}
