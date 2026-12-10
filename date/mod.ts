/**
 * Comprehensive date manipulation utilities for parsing, formatting, and date
 * calculations.
 * Includes functions for date conversion, boundary calculations, and date
 * arithmetic.
 * E.g. {@link parseDate}, {@link isValidDate}, {@link convertStringDate}
 *
 * @example
 * ```ts
 * import { convertStringDate } from "@edouardmisset/date";
 * import { assertEquals } from "@std/assert";
 *
 * //  convertStringDate function
 * const isoResult = convertStringDate('31/12/2022 12:00');
 * assertEquals(isoResult.error, undefined);
 * assertEquals(isoResult.data, "2022-12-31T12:00");
 *
 * ```
 *
 * @module
 */

export * from './convert-string-date.ts'
export * from './datification.ts'
export * from './is-date-compatible.ts'
export * from './is-date-in-duration.ts'
export * from './is-date-in-last-12-months.ts'
export * from './is-date-in-range.ts'
export * from './is-date-in-year.ts'
export * from './is-valid-date.ts'
export * from './parse-date.ts'
export * from './sort-by-date.ts'
export * from './stringify-date.ts'
