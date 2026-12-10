import type {
  AnyPublicSignature,
  AssertNever,
} from '../_internal-tools/type-contracts.ts'
type NoAnyPublicTypes = AssertNever<
  AnyPublicSignature<typeof import('./mod.ts')>
>
void (0 as unknown as NoAnyPublicTypes)
