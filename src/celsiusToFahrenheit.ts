/** Converts degrees Celsius to degrees Fahrenheit, without rounding the result. */
export function celsiusToFahrenheit(celsius: number): number {
  return (celsius * 9) / 5 + 32;
}
