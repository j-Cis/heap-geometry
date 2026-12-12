// ./drafts/d3/log_list.ts

type Inspect = (value: unknown, options: unknown) => string;

/** Zwykła tablica z dodatkową metodą `log()`. */
export class LogList<T> extends Array<T> {
  /** Wypisuje listę tak jak `console.log(tablica)` i zwraca ją dalej. */
  log(): this {
    console.log(this);
    return this;
  }

  /** `console.log` w Deno pokazuje ją jak zwykłą tablicę, bez nazwy `LogList`. */
  [Symbol.for("Deno.customInspect")](
    inspect: Inspect,
    options: unknown,
  ): string {
    return inspect([...this], options);
  }
}
