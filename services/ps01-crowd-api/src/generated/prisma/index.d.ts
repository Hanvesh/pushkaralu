
/**
 * Client
**/

import * as runtime from './runtime/library.js';
import $Types = runtime.Types // general types
import $Public = runtime.Types.Public
import $Utils = runtime.Types.Utils
import $Extensions = runtime.Types.Extensions
import $Result = runtime.Types.Result

export type PrismaPromise<T> = $Public.PrismaPromise<T>


/**
 * Model Zone
 * 
 */
export type Zone = $Result.DefaultSelection<Prisma.$ZonePayload>
/**
 * Model CrowdObservation
 * 
 */
export type CrowdObservation = $Result.DefaultSelection<Prisma.$CrowdObservationPayload>
/**
 * Model CrowdActionApproval
 * 
 */
export type CrowdActionApproval = $Result.DefaultSelection<Prisma.$CrowdActionApprovalPayload>
/**
 * Model OutboxEvent
 * 
 */
export type OutboxEvent = $Result.DefaultSelection<Prisma.$OutboxEventPayload>

/**
 * ##  Prisma Client ʲˢ
 *
 * Type-safe database client for TypeScript & Node.js
 * @example
 * ```
 * const prisma = new PrismaClient()
 * // Fetch zero or more Zones
 * const zones = await prisma.zone.findMany()
 * ```
 *
 *
 * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
 */
export class PrismaClient<
  ClientOptions extends Prisma.PrismaClientOptions = Prisma.PrismaClientOptions,
  const U = 'log' extends keyof ClientOptions ? ClientOptions['log'] extends Array<Prisma.LogLevel | Prisma.LogDefinition> ? Prisma.GetEvents<ClientOptions['log']> : never : never,
  ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs
> {
  [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['other'] }

    /**
   * ##  Prisma Client ʲˢ
   *
   * Type-safe database client for TypeScript & Node.js
   * @example
   * ```
   * const prisma = new PrismaClient()
   * // Fetch zero or more Zones
   * const zones = await prisma.zone.findMany()
   * ```
   *
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
   */

  constructor(optionsArg ?: Prisma.Subset<ClientOptions, Prisma.PrismaClientOptions>);
  $on<V extends U>(eventType: V, callback: (event: V extends 'query' ? Prisma.QueryEvent : Prisma.LogEvent) => void): PrismaClient;

  /**
   * Connect with the database
   */
  $connect(): $Utils.JsPromise<void>;

  /**
   * Disconnect from the database
   */
  $disconnect(): $Utils.JsPromise<void>;

/**
   * Executes a prepared raw query and returns the number of affected rows.
   * @example
   * ```
   * const result = await prisma.$executeRaw`UPDATE User SET cool = ${true} WHERE email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $executeRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Executes a raw query and returns the number of affected rows.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$executeRawUnsafe('UPDATE User SET cool = $1 WHERE email = $2 ;', true, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $executeRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Performs a prepared raw query and returns the `SELECT` data.
   * @example
   * ```
   * const result = await prisma.$queryRaw`SELECT * FROM User WHERE id = ${1} OR email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $queryRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<T>;

  /**
   * Performs a raw query and returns the `SELECT` data.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$queryRawUnsafe('SELECT * FROM User WHERE id = $1 OR email = $2;', 1, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $queryRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<T>;


  /**
   * Allows the running of a sequence of read/write operations that are guaranteed to either succeed or fail as a whole.
   * @example
   * ```
   * const [george, bob, alice] = await prisma.$transaction([
   *   prisma.user.create({ data: { name: 'George' } }),
   *   prisma.user.create({ data: { name: 'Bob' } }),
   *   prisma.user.create({ data: { name: 'Alice' } }),
   * ])
   * ```
   * 
   * Read more in our [docs](https://www.prisma.io/docs/concepts/components/prisma-client/transactions).
   */
  $transaction<P extends Prisma.PrismaPromise<any>[]>(arg: [...P], options?: { isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<runtime.Types.Utils.UnwrapTuple<P>>

  $transaction<R>(fn: (prisma: Omit<PrismaClient, runtime.ITXClientDenyList>) => $Utils.JsPromise<R>, options?: { maxWait?: number, timeout?: number, isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<R>


  $extends: $Extensions.ExtendsHook<"extends", Prisma.TypeMapCb<ClientOptions>, ExtArgs, $Utils.Call<Prisma.TypeMapCb<ClientOptions>, {
    extArgs: ExtArgs
  }>>

      /**
   * `prisma.zone`: Exposes CRUD operations for the **Zone** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Zones
    * const zones = await prisma.zone.findMany()
    * ```
    */
  get zone(): Prisma.ZoneDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.crowdObservation`: Exposes CRUD operations for the **CrowdObservation** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more CrowdObservations
    * const crowdObservations = await prisma.crowdObservation.findMany()
    * ```
    */
  get crowdObservation(): Prisma.CrowdObservationDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.crowdActionApproval`: Exposes CRUD operations for the **CrowdActionApproval** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more CrowdActionApprovals
    * const crowdActionApprovals = await prisma.crowdActionApproval.findMany()
    * ```
    */
  get crowdActionApproval(): Prisma.CrowdActionApprovalDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.outboxEvent`: Exposes CRUD operations for the **OutboxEvent** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more OutboxEvents
    * const outboxEvents = await prisma.outboxEvent.findMany()
    * ```
    */
  get outboxEvent(): Prisma.OutboxEventDelegate<ExtArgs, ClientOptions>;
}

export namespace Prisma {
  export import DMMF = runtime.DMMF

  export type PrismaPromise<T> = $Public.PrismaPromise<T>

  /**
   * Validator
   */
  export import validator = runtime.Public.validator

  /**
   * Prisma Errors
   */
  export import PrismaClientKnownRequestError = runtime.PrismaClientKnownRequestError
  export import PrismaClientUnknownRequestError = runtime.PrismaClientUnknownRequestError
  export import PrismaClientRustPanicError = runtime.PrismaClientRustPanicError
  export import PrismaClientInitializationError = runtime.PrismaClientInitializationError
  export import PrismaClientValidationError = runtime.PrismaClientValidationError

  /**
   * Re-export of sql-template-tag
   */
  export import sql = runtime.sqltag
  export import empty = runtime.empty
  export import join = runtime.join
  export import raw = runtime.raw
  export import Sql = runtime.Sql



  /**
   * Decimal.js
   */
  export import Decimal = runtime.Decimal

  export type DecimalJsLike = runtime.DecimalJsLike

  /**
   * Metrics
   */
  export type Metrics = runtime.Metrics
  export type Metric<T> = runtime.Metric<T>
  export type MetricHistogram = runtime.MetricHistogram
  export type MetricHistogramBucket = runtime.MetricHistogramBucket

  /**
  * Extensions
  */
  export import Extension = $Extensions.UserArgs
  export import getExtensionContext = runtime.Extensions.getExtensionContext
  export import Args = $Public.Args
  export import Payload = $Public.Payload
  export import Result = $Public.Result
  export import Exact = $Public.Exact

  /**
   * Prisma Client JS version: 6.19.3
   * Query Engine version: c2990dca591cba766e3b7ef5d9e8a84796e47ab7
   */
  export type PrismaVersion = {
    client: string
  }

  export const prismaVersion: PrismaVersion

  /**
   * Utility Types
   */


  export import Bytes = runtime.Bytes
  export import JsonObject = runtime.JsonObject
  export import JsonArray = runtime.JsonArray
  export import JsonValue = runtime.JsonValue
  export import InputJsonObject = runtime.InputJsonObject
  export import InputJsonArray = runtime.InputJsonArray
  export import InputJsonValue = runtime.InputJsonValue

  /**
   * Types of the values used to represent different kinds of `null` values when working with JSON fields.
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  namespace NullTypes {
    /**
    * Type of `Prisma.DbNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.DbNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class DbNull {
      private DbNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.JsonNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.JsonNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class JsonNull {
      private JsonNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.AnyNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.AnyNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class AnyNull {
      private AnyNull: never
      private constructor()
    }
  }

  /**
   * Helper for filtering JSON entries that have `null` on the database (empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const DbNull: NullTypes.DbNull

  /**
   * Helper for filtering JSON entries that have JSON `null` values (not empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const JsonNull: NullTypes.JsonNull

  /**
   * Helper for filtering JSON entries that are `Prisma.DbNull` or `Prisma.JsonNull`
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const AnyNull: NullTypes.AnyNull

  type SelectAndInclude = {
    select: any
    include: any
  }

  type SelectAndOmit = {
    select: any
    omit: any
  }

  /**
   * Get the type of the value, that the Promise holds.
   */
  export type PromiseType<T extends PromiseLike<any>> = T extends PromiseLike<infer U> ? U : T;

  /**
   * Get the return type of a function which returns a Promise.
   */
  export type PromiseReturnType<T extends (...args: any) => $Utils.JsPromise<any>> = PromiseType<ReturnType<T>>

  /**
   * From T, pick a set of properties whose keys are in the union K
   */
  type Prisma__Pick<T, K extends keyof T> = {
      [P in K]: T[P];
  };


  export type Enumerable<T> = T | Array<T>;

  export type RequiredKeys<T> = {
    [K in keyof T]-?: {} extends Prisma__Pick<T, K> ? never : K
  }[keyof T]

  export type TruthyKeys<T> = keyof {
    [K in keyof T as T[K] extends false | undefined | null ? never : K]: K
  }

  export type TrueKeys<T> = TruthyKeys<Prisma__Pick<T, RequiredKeys<T>>>

  /**
   * Subset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection
   */
  export type Subset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never;
  };

  /**
   * SelectSubset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection.
   * Additionally, it validates, if both select and include are present. If the case, it errors.
   */
  export type SelectSubset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    (T extends SelectAndInclude
      ? 'Please either choose `select` or `include`.'
      : T extends SelectAndOmit
        ? 'Please either choose `select` or `omit`.'
        : {})

  /**
   * Subset + Intersection
   * @desc From `T` pick properties that exist in `U` and intersect `K`
   */
  export type SubsetIntersection<T, U, K> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    K

  type Without<T, U> = { [P in Exclude<keyof T, keyof U>]?: never };

  /**
   * XOR is needed to have a real mutually exclusive union type
   * https://stackoverflow.com/questions/42123407/does-typescript-support-mutually-exclusive-types
   */
  type XOR<T, U> =
    T extends object ?
    U extends object ?
      (Without<T, U> & U) | (Without<U, T> & T)
    : U : T


  /**
   * Is T a Record?
   */
  type IsObject<T extends any> = T extends Array<any>
  ? False
  : T extends Date
  ? False
  : T extends Uint8Array
  ? False
  : T extends BigInt
  ? False
  : T extends object
  ? True
  : False


  /**
   * If it's T[], return T
   */
  export type UnEnumerate<T extends unknown> = T extends Array<infer U> ? U : T

  /**
   * From ts-toolbelt
   */

  type __Either<O extends object, K extends Key> = Omit<O, K> &
    {
      // Merge all but K
      [P in K]: Prisma__Pick<O, P & keyof O> // With K possibilities
    }[K]

  type EitherStrict<O extends object, K extends Key> = Strict<__Either<O, K>>

  type EitherLoose<O extends object, K extends Key> = ComputeRaw<__Either<O, K>>

  type _Either<
    O extends object,
    K extends Key,
    strict extends Boolean
  > = {
    1: EitherStrict<O, K>
    0: EitherLoose<O, K>
  }[strict]

  type Either<
    O extends object,
    K extends Key,
    strict extends Boolean = 1
  > = O extends unknown ? _Either<O, K, strict> : never

  export type Union = any

  type PatchUndefined<O extends object, O1 extends object> = {
    [K in keyof O]: O[K] extends undefined ? At<O1, K> : O[K]
  } & {}

  /** Helper Types for "Merge" **/
  export type IntersectOf<U extends Union> = (
    U extends unknown ? (k: U) => void : never
  ) extends (k: infer I) => void
    ? I
    : never

  export type Overwrite<O extends object, O1 extends object> = {
      [K in keyof O]: K extends keyof O1 ? O1[K] : O[K];
  } & {};

  type _Merge<U extends object> = IntersectOf<Overwrite<U, {
      [K in keyof U]-?: At<U, K>;
  }>>;

  type Key = string | number | symbol;
  type AtBasic<O extends object, K extends Key> = K extends keyof O ? O[K] : never;
  type AtStrict<O extends object, K extends Key> = O[K & keyof O];
  type AtLoose<O extends object, K extends Key> = O extends unknown ? AtStrict<O, K> : never;
  export type At<O extends object, K extends Key, strict extends Boolean = 1> = {
      1: AtStrict<O, K>;
      0: AtLoose<O, K>;
  }[strict];

  export type ComputeRaw<A extends any> = A extends Function ? A : {
    [K in keyof A]: A[K];
  } & {};

  export type OptionalFlat<O> = {
    [K in keyof O]?: O[K];
  } & {};

  type _Record<K extends keyof any, T> = {
    [P in K]: T;
  };

  // cause typescript not to expand types and preserve names
  type NoExpand<T> = T extends unknown ? T : never;

  // this type assumes the passed object is entirely optional
  type AtLeast<O extends object, K extends string> = NoExpand<
    O extends unknown
    ? | (K extends keyof O ? { [P in K]: O[P] } & O : O)
      | {[P in keyof O as P extends K ? P : never]-?: O[P]} & O
    : never>;

  type _Strict<U, _U = U> = U extends unknown ? U & OptionalFlat<_Record<Exclude<Keys<_U>, keyof U>, never>> : never;

  export type Strict<U extends object> = ComputeRaw<_Strict<U>>;
  /** End Helper Types for "Merge" **/

  export type Merge<U extends object> = ComputeRaw<_Merge<Strict<U>>>;

  /**
  A [[Boolean]]
  */
  export type Boolean = True | False

  // /**
  // 1
  // */
  export type True = 1

  /**
  0
  */
  export type False = 0

  export type Not<B extends Boolean> = {
    0: 1
    1: 0
  }[B]

  export type Extends<A1 extends any, A2 extends any> = [A1] extends [never]
    ? 0 // anything `never` is false
    : A1 extends A2
    ? 1
    : 0

  export type Has<U extends Union, U1 extends Union> = Not<
    Extends<Exclude<U1, U>, U1>
  >

  export type Or<B1 extends Boolean, B2 extends Boolean> = {
    0: {
      0: 0
      1: 1
    }
    1: {
      0: 1
      1: 1
    }
  }[B1][B2]

  export type Keys<U extends Union> = U extends unknown ? keyof U : never

  type Cast<A, B> = A extends B ? A : B;

  export const type: unique symbol;



  /**
   * Used by group by
   */

  export type GetScalarType<T, O> = O extends object ? {
    [P in keyof T]: P extends keyof O
      ? O[P]
      : never
  } : never

  type FieldPaths<
    T,
    U = Omit<T, '_avg' | '_sum' | '_count' | '_min' | '_max'>
  > = IsObject<T> extends True ? U : T

  type GetHavingFields<T> = {
    [K in keyof T]: Or<
      Or<Extends<'OR', K>, Extends<'AND', K>>,
      Extends<'NOT', K>
    > extends True
      ? // infer is only needed to not hit TS limit
        // based on the brilliant idea of Pierre-Antoine Mills
        // https://github.com/microsoft/TypeScript/issues/30188#issuecomment-478938437
        T[K] extends infer TK
        ? GetHavingFields<UnEnumerate<TK> extends object ? Merge<UnEnumerate<TK>> : never>
        : never
      : {} extends FieldPaths<T[K]>
      ? never
      : K
  }[keyof T]

  /**
   * Convert tuple to union
   */
  type _TupleToUnion<T> = T extends (infer E)[] ? E : never
  type TupleToUnion<K extends readonly any[]> = _TupleToUnion<K>
  type MaybeTupleToUnion<T> = T extends any[] ? TupleToUnion<T> : T

  /**
   * Like `Pick`, but additionally can also accept an array of keys
   */
  type PickEnumerable<T, K extends Enumerable<keyof T> | keyof T> = Prisma__Pick<T, MaybeTupleToUnion<K>>

  /**
   * Exclude all keys with underscores
   */
  type ExcludeUnderscoreKeys<T extends string> = T extends `_${string}` ? never : T


  export type FieldRef<Model, FieldType> = runtime.FieldRef<Model, FieldType>

  type FieldRefInputType<Model, FieldType> = Model extends never ? never : FieldRef<Model, FieldType>


  export const ModelName: {
    Zone: 'Zone',
    CrowdObservation: 'CrowdObservation',
    CrowdActionApproval: 'CrowdActionApproval',
    OutboxEvent: 'OutboxEvent'
  };

  export type ModelName = (typeof ModelName)[keyof typeof ModelName]


  export type Datasources = {
    db?: Datasource
  }

  interface TypeMapCb<ClientOptions = {}> extends $Utils.Fn<{extArgs: $Extensions.InternalArgs }, $Utils.Record<string, any>> {
    returns: Prisma.TypeMap<this['params']['extArgs'], ClientOptions extends { omit: infer OmitOptions } ? OmitOptions : {}>
  }

  export type TypeMap<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> = {
    globalOmitOptions: {
      omit: GlobalOmitOptions
    }
    meta: {
      modelProps: "zone" | "crowdObservation" | "crowdActionApproval" | "outboxEvent"
      txIsolationLevel: Prisma.TransactionIsolationLevel
    }
    model: {
      Zone: {
        payload: Prisma.$ZonePayload<ExtArgs>
        fields: Prisma.ZoneFieldRefs
        operations: {
          findUnique: {
            args: Prisma.ZoneFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ZonePayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.ZoneFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ZonePayload>
          }
          findFirst: {
            args: Prisma.ZoneFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ZonePayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.ZoneFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ZonePayload>
          }
          findMany: {
            args: Prisma.ZoneFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ZonePayload>[]
          }
          create: {
            args: Prisma.ZoneCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ZonePayload>
          }
          createMany: {
            args: Prisma.ZoneCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.ZoneCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ZonePayload>[]
          }
          delete: {
            args: Prisma.ZoneDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ZonePayload>
          }
          update: {
            args: Prisma.ZoneUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ZonePayload>
          }
          deleteMany: {
            args: Prisma.ZoneDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.ZoneUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.ZoneUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ZonePayload>[]
          }
          upsert: {
            args: Prisma.ZoneUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ZonePayload>
          }
          aggregate: {
            args: Prisma.ZoneAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateZone>
          }
          groupBy: {
            args: Prisma.ZoneGroupByArgs<ExtArgs>
            result: $Utils.Optional<ZoneGroupByOutputType>[]
          }
          count: {
            args: Prisma.ZoneCountArgs<ExtArgs>
            result: $Utils.Optional<ZoneCountAggregateOutputType> | number
          }
        }
      }
      CrowdObservation: {
        payload: Prisma.$CrowdObservationPayload<ExtArgs>
        fields: Prisma.CrowdObservationFieldRefs
        operations: {
          findUnique: {
            args: Prisma.CrowdObservationFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CrowdObservationPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.CrowdObservationFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CrowdObservationPayload>
          }
          findFirst: {
            args: Prisma.CrowdObservationFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CrowdObservationPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.CrowdObservationFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CrowdObservationPayload>
          }
          findMany: {
            args: Prisma.CrowdObservationFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CrowdObservationPayload>[]
          }
          create: {
            args: Prisma.CrowdObservationCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CrowdObservationPayload>
          }
          createMany: {
            args: Prisma.CrowdObservationCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.CrowdObservationCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CrowdObservationPayload>[]
          }
          delete: {
            args: Prisma.CrowdObservationDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CrowdObservationPayload>
          }
          update: {
            args: Prisma.CrowdObservationUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CrowdObservationPayload>
          }
          deleteMany: {
            args: Prisma.CrowdObservationDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.CrowdObservationUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.CrowdObservationUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CrowdObservationPayload>[]
          }
          upsert: {
            args: Prisma.CrowdObservationUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CrowdObservationPayload>
          }
          aggregate: {
            args: Prisma.CrowdObservationAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateCrowdObservation>
          }
          groupBy: {
            args: Prisma.CrowdObservationGroupByArgs<ExtArgs>
            result: $Utils.Optional<CrowdObservationGroupByOutputType>[]
          }
          count: {
            args: Prisma.CrowdObservationCountArgs<ExtArgs>
            result: $Utils.Optional<CrowdObservationCountAggregateOutputType> | number
          }
        }
      }
      CrowdActionApproval: {
        payload: Prisma.$CrowdActionApprovalPayload<ExtArgs>
        fields: Prisma.CrowdActionApprovalFieldRefs
        operations: {
          findUnique: {
            args: Prisma.CrowdActionApprovalFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CrowdActionApprovalPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.CrowdActionApprovalFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CrowdActionApprovalPayload>
          }
          findFirst: {
            args: Prisma.CrowdActionApprovalFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CrowdActionApprovalPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.CrowdActionApprovalFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CrowdActionApprovalPayload>
          }
          findMany: {
            args: Prisma.CrowdActionApprovalFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CrowdActionApprovalPayload>[]
          }
          create: {
            args: Prisma.CrowdActionApprovalCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CrowdActionApprovalPayload>
          }
          createMany: {
            args: Prisma.CrowdActionApprovalCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.CrowdActionApprovalCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CrowdActionApprovalPayload>[]
          }
          delete: {
            args: Prisma.CrowdActionApprovalDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CrowdActionApprovalPayload>
          }
          update: {
            args: Prisma.CrowdActionApprovalUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CrowdActionApprovalPayload>
          }
          deleteMany: {
            args: Prisma.CrowdActionApprovalDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.CrowdActionApprovalUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.CrowdActionApprovalUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CrowdActionApprovalPayload>[]
          }
          upsert: {
            args: Prisma.CrowdActionApprovalUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CrowdActionApprovalPayload>
          }
          aggregate: {
            args: Prisma.CrowdActionApprovalAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateCrowdActionApproval>
          }
          groupBy: {
            args: Prisma.CrowdActionApprovalGroupByArgs<ExtArgs>
            result: $Utils.Optional<CrowdActionApprovalGroupByOutputType>[]
          }
          count: {
            args: Prisma.CrowdActionApprovalCountArgs<ExtArgs>
            result: $Utils.Optional<CrowdActionApprovalCountAggregateOutputType> | number
          }
        }
      }
      OutboxEvent: {
        payload: Prisma.$OutboxEventPayload<ExtArgs>
        fields: Prisma.OutboxEventFieldRefs
        operations: {
          findUnique: {
            args: Prisma.OutboxEventFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OutboxEventPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.OutboxEventFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OutboxEventPayload>
          }
          findFirst: {
            args: Prisma.OutboxEventFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OutboxEventPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.OutboxEventFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OutboxEventPayload>
          }
          findMany: {
            args: Prisma.OutboxEventFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OutboxEventPayload>[]
          }
          create: {
            args: Prisma.OutboxEventCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OutboxEventPayload>
          }
          createMany: {
            args: Prisma.OutboxEventCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.OutboxEventCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OutboxEventPayload>[]
          }
          delete: {
            args: Prisma.OutboxEventDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OutboxEventPayload>
          }
          update: {
            args: Prisma.OutboxEventUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OutboxEventPayload>
          }
          deleteMany: {
            args: Prisma.OutboxEventDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.OutboxEventUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.OutboxEventUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OutboxEventPayload>[]
          }
          upsert: {
            args: Prisma.OutboxEventUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OutboxEventPayload>
          }
          aggregate: {
            args: Prisma.OutboxEventAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateOutboxEvent>
          }
          groupBy: {
            args: Prisma.OutboxEventGroupByArgs<ExtArgs>
            result: $Utils.Optional<OutboxEventGroupByOutputType>[]
          }
          count: {
            args: Prisma.OutboxEventCountArgs<ExtArgs>
            result: $Utils.Optional<OutboxEventCountAggregateOutputType> | number
          }
        }
      }
    }
  } & {
    other: {
      payload: any
      operations: {
        $executeRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $executeRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
        $queryRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $queryRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
      }
    }
  }
  export const defineExtension: $Extensions.ExtendsHook<"define", Prisma.TypeMapCb, $Extensions.DefaultArgs>
  export type DefaultPrismaClient = PrismaClient
  export type ErrorFormat = 'pretty' | 'colorless' | 'minimal'
  export interface PrismaClientOptions {
    /**
     * Overwrites the datasource url from your schema.prisma file
     */
    datasources?: Datasources
    /**
     * Overwrites the datasource url from your schema.prisma file
     */
    datasourceUrl?: string
    /**
     * @default "colorless"
     */
    errorFormat?: ErrorFormat
    /**
     * @example
     * ```
     * // Shorthand for `emit: 'stdout'`
     * log: ['query', 'info', 'warn', 'error']
     * 
     * // Emit as events only
     * log: [
     *   { emit: 'event', level: 'query' },
     *   { emit: 'event', level: 'info' },
     *   { emit: 'event', level: 'warn' }
     *   { emit: 'event', level: 'error' }
     * ]
     * 
     * / Emit as events and log to stdout
     * og: [
     *  { emit: 'stdout', level: 'query' },
     *  { emit: 'stdout', level: 'info' },
     *  { emit: 'stdout', level: 'warn' }
     *  { emit: 'stdout', level: 'error' }
     * 
     * ```
     * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/logging#the-log-option).
     */
    log?: (LogLevel | LogDefinition)[]
    /**
     * The default values for transactionOptions
     * maxWait ?= 2000
     * timeout ?= 5000
     */
    transactionOptions?: {
      maxWait?: number
      timeout?: number
      isolationLevel?: Prisma.TransactionIsolationLevel
    }
    /**
     * Instance of a Driver Adapter, e.g., like one provided by `@prisma/adapter-planetscale`
     */
    adapter?: runtime.SqlDriverAdapterFactory | null
    /**
     * Global configuration for omitting model fields by default.
     * 
     * @example
     * ```
     * const prisma = new PrismaClient({
     *   omit: {
     *     user: {
     *       password: true
     *     }
     *   }
     * })
     * ```
     */
    omit?: Prisma.GlobalOmitConfig
  }
  export type GlobalOmitConfig = {
    zone?: ZoneOmit
    crowdObservation?: CrowdObservationOmit
    crowdActionApproval?: CrowdActionApprovalOmit
    outboxEvent?: OutboxEventOmit
  }

  /* Types for Logging */
  export type LogLevel = 'info' | 'query' | 'warn' | 'error'
  export type LogDefinition = {
    level: LogLevel
    emit: 'stdout' | 'event'
  }

  export type CheckIsLogLevel<T> = T extends LogLevel ? T : never;

  export type GetLogType<T> = CheckIsLogLevel<
    T extends LogDefinition ? T['level'] : T
  >;

  export type GetEvents<T extends any[]> = T extends Array<LogLevel | LogDefinition>
    ? GetLogType<T[number]>
    : never;

  export type QueryEvent = {
    timestamp: Date
    query: string
    params: string
    duration: number
    target: string
  }

  export type LogEvent = {
    timestamp: Date
    message: string
    target: string
  }
  /* End Types for Logging */


  export type PrismaAction =
    | 'findUnique'
    | 'findUniqueOrThrow'
    | 'findMany'
    | 'findFirst'
    | 'findFirstOrThrow'
    | 'create'
    | 'createMany'
    | 'createManyAndReturn'
    | 'update'
    | 'updateMany'
    | 'updateManyAndReturn'
    | 'upsert'
    | 'delete'
    | 'deleteMany'
    | 'executeRaw'
    | 'queryRaw'
    | 'aggregate'
    | 'count'
    | 'runCommandRaw'
    | 'findRaw'
    | 'groupBy'

  // tested in getLogLevel.test.ts
  export function getLogLevel(log: Array<LogLevel | LogDefinition>): LogLevel | undefined;

  /**
   * `PrismaClient` proxy available in interactive transactions.
   */
  export type TransactionClient = Omit<Prisma.DefaultPrismaClient, runtime.ITXClientDenyList>

  export type Datasource = {
    url?: string
  }

  /**
   * Count Types
   */


  /**
   * Count Type ZoneCountOutputType
   */

  export type ZoneCountOutputType = {
    observations: number
    approvals: number
  }

  export type ZoneCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    observations?: boolean | ZoneCountOutputTypeCountObservationsArgs
    approvals?: boolean | ZoneCountOutputTypeCountApprovalsArgs
  }

  // Custom InputTypes
  /**
   * ZoneCountOutputType without action
   */
  export type ZoneCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ZoneCountOutputType
     */
    select?: ZoneCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * ZoneCountOutputType without action
   */
  export type ZoneCountOutputTypeCountObservationsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: CrowdObservationWhereInput
  }

  /**
   * ZoneCountOutputType without action
   */
  export type ZoneCountOutputTypeCountApprovalsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: CrowdActionApprovalWhereInput
  }


  /**
   * Models
   */

  /**
   * Model Zone
   */

  export type AggregateZone = {
    _count: ZoneCountAggregateOutputType | null
    _avg: ZoneAvgAggregateOutputType | null
    _sum: ZoneSumAggregateOutputType | null
    _min: ZoneMinAggregateOutputType | null
    _max: ZoneMaxAggregateOutputType | null
  }

  export type ZoneAvgAggregateOutputType = {
    usableAreaSqm: number | null
    version: number | null
  }

  export type ZoneSumAggregateOutputType = {
    usableAreaSqm: number | null
    version: number | null
  }

  export type ZoneMinAggregateOutputType = {
    id: string | null
    placeId: string | null
    nameTe: string | null
    nameEn: string | null
    usableAreaSqm: number | null
    jurisdictionCode: string | null
    version: number | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type ZoneMaxAggregateOutputType = {
    id: string | null
    placeId: string | null
    nameTe: string | null
    nameEn: string | null
    usableAreaSqm: number | null
    jurisdictionCode: string | null
    version: number | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type ZoneCountAggregateOutputType = {
    id: number
    placeId: number
    nameTe: number
    nameEn: number
    usableAreaSqm: number
    jurisdictionCode: number
    version: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type ZoneAvgAggregateInputType = {
    usableAreaSqm?: true
    version?: true
  }

  export type ZoneSumAggregateInputType = {
    usableAreaSqm?: true
    version?: true
  }

  export type ZoneMinAggregateInputType = {
    id?: true
    placeId?: true
    nameTe?: true
    nameEn?: true
    usableAreaSqm?: true
    jurisdictionCode?: true
    version?: true
    createdAt?: true
    updatedAt?: true
  }

  export type ZoneMaxAggregateInputType = {
    id?: true
    placeId?: true
    nameTe?: true
    nameEn?: true
    usableAreaSqm?: true
    jurisdictionCode?: true
    version?: true
    createdAt?: true
    updatedAt?: true
  }

  export type ZoneCountAggregateInputType = {
    id?: true
    placeId?: true
    nameTe?: true
    nameEn?: true
    usableAreaSqm?: true
    jurisdictionCode?: true
    version?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type ZoneAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Zone to aggregate.
     */
    where?: ZoneWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Zones to fetch.
     */
    orderBy?: ZoneOrderByWithRelationInput | ZoneOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: ZoneWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Zones from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Zones.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Zones
    **/
    _count?: true | ZoneCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: ZoneAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: ZoneSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ZoneMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ZoneMaxAggregateInputType
  }

  export type GetZoneAggregateType<T extends ZoneAggregateArgs> = {
        [P in keyof T & keyof AggregateZone]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateZone[P]>
      : GetScalarType<T[P], AggregateZone[P]>
  }




  export type ZoneGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ZoneWhereInput
    orderBy?: ZoneOrderByWithAggregationInput | ZoneOrderByWithAggregationInput[]
    by: ZoneScalarFieldEnum[] | ZoneScalarFieldEnum
    having?: ZoneScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ZoneCountAggregateInputType | true
    _avg?: ZoneAvgAggregateInputType
    _sum?: ZoneSumAggregateInputType
    _min?: ZoneMinAggregateInputType
    _max?: ZoneMaxAggregateInputType
  }

  export type ZoneGroupByOutputType = {
    id: string
    placeId: string
    nameTe: string
    nameEn: string
    usableAreaSqm: number
    jurisdictionCode: string
    version: number
    createdAt: Date
    updatedAt: Date
    _count: ZoneCountAggregateOutputType | null
    _avg: ZoneAvgAggregateOutputType | null
    _sum: ZoneSumAggregateOutputType | null
    _min: ZoneMinAggregateOutputType | null
    _max: ZoneMaxAggregateOutputType | null
  }

  type GetZoneGroupByPayload<T extends ZoneGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ZoneGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ZoneGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ZoneGroupByOutputType[P]>
            : GetScalarType<T[P], ZoneGroupByOutputType[P]>
        }
      >
    >


  export type ZoneSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    placeId?: boolean
    nameTe?: boolean
    nameEn?: boolean
    usableAreaSqm?: boolean
    jurisdictionCode?: boolean
    version?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    observations?: boolean | Zone$observationsArgs<ExtArgs>
    approvals?: boolean | Zone$approvalsArgs<ExtArgs>
    _count?: boolean | ZoneCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["zone"]>

  export type ZoneSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    placeId?: boolean
    nameTe?: boolean
    nameEn?: boolean
    usableAreaSqm?: boolean
    jurisdictionCode?: boolean
    version?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["zone"]>

  export type ZoneSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    placeId?: boolean
    nameTe?: boolean
    nameEn?: boolean
    usableAreaSqm?: boolean
    jurisdictionCode?: boolean
    version?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["zone"]>

  export type ZoneSelectScalar = {
    id?: boolean
    placeId?: boolean
    nameTe?: boolean
    nameEn?: boolean
    usableAreaSqm?: boolean
    jurisdictionCode?: boolean
    version?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type ZoneOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "placeId" | "nameTe" | "nameEn" | "usableAreaSqm" | "jurisdictionCode" | "version" | "createdAt" | "updatedAt", ExtArgs["result"]["zone"]>
  export type ZoneInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    observations?: boolean | Zone$observationsArgs<ExtArgs>
    approvals?: boolean | Zone$approvalsArgs<ExtArgs>
    _count?: boolean | ZoneCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type ZoneIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type ZoneIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $ZonePayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Zone"
    objects: {
      observations: Prisma.$CrowdObservationPayload<ExtArgs>[]
      approvals: Prisma.$CrowdActionApprovalPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      placeId: string
      nameTe: string
      nameEn: string
      usableAreaSqm: number
      jurisdictionCode: string
      version: number
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["zone"]>
    composites: {}
  }

  type ZoneGetPayload<S extends boolean | null | undefined | ZoneDefaultArgs> = $Result.GetResult<Prisma.$ZonePayload, S>

  type ZoneCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<ZoneFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: ZoneCountAggregateInputType | true
    }

  export interface ZoneDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Zone'], meta: { name: 'Zone' } }
    /**
     * Find zero or one Zone that matches the filter.
     * @param {ZoneFindUniqueArgs} args - Arguments to find a Zone
     * @example
     * // Get one Zone
     * const zone = await prisma.zone.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ZoneFindUniqueArgs>(args: SelectSubset<T, ZoneFindUniqueArgs<ExtArgs>>): Prisma__ZoneClient<$Result.GetResult<Prisma.$ZonePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Zone that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {ZoneFindUniqueOrThrowArgs} args - Arguments to find a Zone
     * @example
     * // Get one Zone
     * const zone = await prisma.zone.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ZoneFindUniqueOrThrowArgs>(args: SelectSubset<T, ZoneFindUniqueOrThrowArgs<ExtArgs>>): Prisma__ZoneClient<$Result.GetResult<Prisma.$ZonePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Zone that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ZoneFindFirstArgs} args - Arguments to find a Zone
     * @example
     * // Get one Zone
     * const zone = await prisma.zone.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ZoneFindFirstArgs>(args?: SelectSubset<T, ZoneFindFirstArgs<ExtArgs>>): Prisma__ZoneClient<$Result.GetResult<Prisma.$ZonePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Zone that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ZoneFindFirstOrThrowArgs} args - Arguments to find a Zone
     * @example
     * // Get one Zone
     * const zone = await prisma.zone.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ZoneFindFirstOrThrowArgs>(args?: SelectSubset<T, ZoneFindFirstOrThrowArgs<ExtArgs>>): Prisma__ZoneClient<$Result.GetResult<Prisma.$ZonePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Zones that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ZoneFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Zones
     * const zones = await prisma.zone.findMany()
     * 
     * // Get first 10 Zones
     * const zones = await prisma.zone.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const zoneWithIdOnly = await prisma.zone.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends ZoneFindManyArgs>(args?: SelectSubset<T, ZoneFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ZonePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Zone.
     * @param {ZoneCreateArgs} args - Arguments to create a Zone.
     * @example
     * // Create one Zone
     * const Zone = await prisma.zone.create({
     *   data: {
     *     // ... data to create a Zone
     *   }
     * })
     * 
     */
    create<T extends ZoneCreateArgs>(args: SelectSubset<T, ZoneCreateArgs<ExtArgs>>): Prisma__ZoneClient<$Result.GetResult<Prisma.$ZonePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Zones.
     * @param {ZoneCreateManyArgs} args - Arguments to create many Zones.
     * @example
     * // Create many Zones
     * const zone = await prisma.zone.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends ZoneCreateManyArgs>(args?: SelectSubset<T, ZoneCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Zones and returns the data saved in the database.
     * @param {ZoneCreateManyAndReturnArgs} args - Arguments to create many Zones.
     * @example
     * // Create many Zones
     * const zone = await prisma.zone.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Zones and only return the `id`
     * const zoneWithIdOnly = await prisma.zone.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends ZoneCreateManyAndReturnArgs>(args?: SelectSubset<T, ZoneCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ZonePayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Zone.
     * @param {ZoneDeleteArgs} args - Arguments to delete one Zone.
     * @example
     * // Delete one Zone
     * const Zone = await prisma.zone.delete({
     *   where: {
     *     // ... filter to delete one Zone
     *   }
     * })
     * 
     */
    delete<T extends ZoneDeleteArgs>(args: SelectSubset<T, ZoneDeleteArgs<ExtArgs>>): Prisma__ZoneClient<$Result.GetResult<Prisma.$ZonePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Zone.
     * @param {ZoneUpdateArgs} args - Arguments to update one Zone.
     * @example
     * // Update one Zone
     * const zone = await prisma.zone.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends ZoneUpdateArgs>(args: SelectSubset<T, ZoneUpdateArgs<ExtArgs>>): Prisma__ZoneClient<$Result.GetResult<Prisma.$ZonePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Zones.
     * @param {ZoneDeleteManyArgs} args - Arguments to filter Zones to delete.
     * @example
     * // Delete a few Zones
     * const { count } = await prisma.zone.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends ZoneDeleteManyArgs>(args?: SelectSubset<T, ZoneDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Zones.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ZoneUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Zones
     * const zone = await prisma.zone.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends ZoneUpdateManyArgs>(args: SelectSubset<T, ZoneUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Zones and returns the data updated in the database.
     * @param {ZoneUpdateManyAndReturnArgs} args - Arguments to update many Zones.
     * @example
     * // Update many Zones
     * const zone = await prisma.zone.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Zones and only return the `id`
     * const zoneWithIdOnly = await prisma.zone.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends ZoneUpdateManyAndReturnArgs>(args: SelectSubset<T, ZoneUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ZonePayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Zone.
     * @param {ZoneUpsertArgs} args - Arguments to update or create a Zone.
     * @example
     * // Update or create a Zone
     * const zone = await prisma.zone.upsert({
     *   create: {
     *     // ... data to create a Zone
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Zone we want to update
     *   }
     * })
     */
    upsert<T extends ZoneUpsertArgs>(args: SelectSubset<T, ZoneUpsertArgs<ExtArgs>>): Prisma__ZoneClient<$Result.GetResult<Prisma.$ZonePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Zones.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ZoneCountArgs} args - Arguments to filter Zones to count.
     * @example
     * // Count the number of Zones
     * const count = await prisma.zone.count({
     *   where: {
     *     // ... the filter for the Zones we want to count
     *   }
     * })
    **/
    count<T extends ZoneCountArgs>(
      args?: Subset<T, ZoneCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ZoneCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Zone.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ZoneAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends ZoneAggregateArgs>(args: Subset<T, ZoneAggregateArgs>): Prisma.PrismaPromise<GetZoneAggregateType<T>>

    /**
     * Group by Zone.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ZoneGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends ZoneGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: ZoneGroupByArgs['orderBy'] }
        : { orderBy?: ZoneGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, ZoneGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetZoneGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Zone model
   */
  readonly fields: ZoneFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Zone.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__ZoneClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    observations<T extends Zone$observationsArgs<ExtArgs> = {}>(args?: Subset<T, Zone$observationsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CrowdObservationPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    approvals<T extends Zone$approvalsArgs<ExtArgs> = {}>(args?: Subset<T, Zone$approvalsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CrowdActionApprovalPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Zone model
   */
  interface ZoneFieldRefs {
    readonly id: FieldRef<"Zone", 'String'>
    readonly placeId: FieldRef<"Zone", 'String'>
    readonly nameTe: FieldRef<"Zone", 'String'>
    readonly nameEn: FieldRef<"Zone", 'String'>
    readonly usableAreaSqm: FieldRef<"Zone", 'Float'>
    readonly jurisdictionCode: FieldRef<"Zone", 'String'>
    readonly version: FieldRef<"Zone", 'Int'>
    readonly createdAt: FieldRef<"Zone", 'DateTime'>
    readonly updatedAt: FieldRef<"Zone", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Zone findUnique
   */
  export type ZoneFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Zone
     */
    select?: ZoneSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Zone
     */
    omit?: ZoneOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ZoneInclude<ExtArgs> | null
    /**
     * Filter, which Zone to fetch.
     */
    where: ZoneWhereUniqueInput
  }

  /**
   * Zone findUniqueOrThrow
   */
  export type ZoneFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Zone
     */
    select?: ZoneSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Zone
     */
    omit?: ZoneOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ZoneInclude<ExtArgs> | null
    /**
     * Filter, which Zone to fetch.
     */
    where: ZoneWhereUniqueInput
  }

  /**
   * Zone findFirst
   */
  export type ZoneFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Zone
     */
    select?: ZoneSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Zone
     */
    omit?: ZoneOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ZoneInclude<ExtArgs> | null
    /**
     * Filter, which Zone to fetch.
     */
    where?: ZoneWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Zones to fetch.
     */
    orderBy?: ZoneOrderByWithRelationInput | ZoneOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Zones.
     */
    cursor?: ZoneWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Zones from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Zones.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Zones.
     */
    distinct?: ZoneScalarFieldEnum | ZoneScalarFieldEnum[]
  }

  /**
   * Zone findFirstOrThrow
   */
  export type ZoneFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Zone
     */
    select?: ZoneSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Zone
     */
    omit?: ZoneOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ZoneInclude<ExtArgs> | null
    /**
     * Filter, which Zone to fetch.
     */
    where?: ZoneWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Zones to fetch.
     */
    orderBy?: ZoneOrderByWithRelationInput | ZoneOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Zones.
     */
    cursor?: ZoneWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Zones from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Zones.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Zones.
     */
    distinct?: ZoneScalarFieldEnum | ZoneScalarFieldEnum[]
  }

  /**
   * Zone findMany
   */
  export type ZoneFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Zone
     */
    select?: ZoneSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Zone
     */
    omit?: ZoneOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ZoneInclude<ExtArgs> | null
    /**
     * Filter, which Zones to fetch.
     */
    where?: ZoneWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Zones to fetch.
     */
    orderBy?: ZoneOrderByWithRelationInput | ZoneOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Zones.
     */
    cursor?: ZoneWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Zones from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Zones.
     */
    skip?: number
    distinct?: ZoneScalarFieldEnum | ZoneScalarFieldEnum[]
  }

  /**
   * Zone create
   */
  export type ZoneCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Zone
     */
    select?: ZoneSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Zone
     */
    omit?: ZoneOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ZoneInclude<ExtArgs> | null
    /**
     * The data needed to create a Zone.
     */
    data: XOR<ZoneCreateInput, ZoneUncheckedCreateInput>
  }

  /**
   * Zone createMany
   */
  export type ZoneCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Zones.
     */
    data: ZoneCreateManyInput | ZoneCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Zone createManyAndReturn
   */
  export type ZoneCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Zone
     */
    select?: ZoneSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Zone
     */
    omit?: ZoneOmit<ExtArgs> | null
    /**
     * The data used to create many Zones.
     */
    data: ZoneCreateManyInput | ZoneCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Zone update
   */
  export type ZoneUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Zone
     */
    select?: ZoneSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Zone
     */
    omit?: ZoneOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ZoneInclude<ExtArgs> | null
    /**
     * The data needed to update a Zone.
     */
    data: XOR<ZoneUpdateInput, ZoneUncheckedUpdateInput>
    /**
     * Choose, which Zone to update.
     */
    where: ZoneWhereUniqueInput
  }

  /**
   * Zone updateMany
   */
  export type ZoneUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Zones.
     */
    data: XOR<ZoneUpdateManyMutationInput, ZoneUncheckedUpdateManyInput>
    /**
     * Filter which Zones to update
     */
    where?: ZoneWhereInput
    /**
     * Limit how many Zones to update.
     */
    limit?: number
  }

  /**
   * Zone updateManyAndReturn
   */
  export type ZoneUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Zone
     */
    select?: ZoneSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Zone
     */
    omit?: ZoneOmit<ExtArgs> | null
    /**
     * The data used to update Zones.
     */
    data: XOR<ZoneUpdateManyMutationInput, ZoneUncheckedUpdateManyInput>
    /**
     * Filter which Zones to update
     */
    where?: ZoneWhereInput
    /**
     * Limit how many Zones to update.
     */
    limit?: number
  }

  /**
   * Zone upsert
   */
  export type ZoneUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Zone
     */
    select?: ZoneSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Zone
     */
    omit?: ZoneOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ZoneInclude<ExtArgs> | null
    /**
     * The filter to search for the Zone to update in case it exists.
     */
    where: ZoneWhereUniqueInput
    /**
     * In case the Zone found by the `where` argument doesn't exist, create a new Zone with this data.
     */
    create: XOR<ZoneCreateInput, ZoneUncheckedCreateInput>
    /**
     * In case the Zone was found with the provided `where` argument, update it with this data.
     */
    update: XOR<ZoneUpdateInput, ZoneUncheckedUpdateInput>
  }

  /**
   * Zone delete
   */
  export type ZoneDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Zone
     */
    select?: ZoneSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Zone
     */
    omit?: ZoneOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ZoneInclude<ExtArgs> | null
    /**
     * Filter which Zone to delete.
     */
    where: ZoneWhereUniqueInput
  }

  /**
   * Zone deleteMany
   */
  export type ZoneDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Zones to delete
     */
    where?: ZoneWhereInput
    /**
     * Limit how many Zones to delete.
     */
    limit?: number
  }

  /**
   * Zone.observations
   */
  export type Zone$observationsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CrowdObservation
     */
    select?: CrowdObservationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CrowdObservation
     */
    omit?: CrowdObservationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CrowdObservationInclude<ExtArgs> | null
    where?: CrowdObservationWhereInput
    orderBy?: CrowdObservationOrderByWithRelationInput | CrowdObservationOrderByWithRelationInput[]
    cursor?: CrowdObservationWhereUniqueInput
    take?: number
    skip?: number
    distinct?: CrowdObservationScalarFieldEnum | CrowdObservationScalarFieldEnum[]
  }

  /**
   * Zone.approvals
   */
  export type Zone$approvalsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CrowdActionApproval
     */
    select?: CrowdActionApprovalSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CrowdActionApproval
     */
    omit?: CrowdActionApprovalOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CrowdActionApprovalInclude<ExtArgs> | null
    where?: CrowdActionApprovalWhereInput
    orderBy?: CrowdActionApprovalOrderByWithRelationInput | CrowdActionApprovalOrderByWithRelationInput[]
    cursor?: CrowdActionApprovalWhereUniqueInput
    take?: number
    skip?: number
    distinct?: CrowdActionApprovalScalarFieldEnum | CrowdActionApprovalScalarFieldEnum[]
  }

  /**
   * Zone without action
   */
  export type ZoneDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Zone
     */
    select?: ZoneSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Zone
     */
    omit?: ZoneOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ZoneInclude<ExtArgs> | null
  }


  /**
   * Model CrowdObservation
   */

  export type AggregateCrowdObservation = {
    _count: CrowdObservationCountAggregateOutputType | null
    _avg: CrowdObservationAvgAggregateOutputType | null
    _sum: CrowdObservationSumAggregateOutputType | null
    _min: CrowdObservationMinAggregateOutputType | null
    _max: CrowdObservationMaxAggregateOutputType | null
  }

  export type CrowdObservationAvgAggregateOutputType = {
    densityPerSqm: number | null
    inflowPerMinute: number | null
    outflowPerMinute: number | null
    confidence: number | null
    freshnessSeconds: number | null
  }

  export type CrowdObservationSumAggregateOutputType = {
    densityPerSqm: number | null
    inflowPerMinute: number | null
    outflowPerMinute: number | null
    confidence: number | null
    freshnessSeconds: number | null
  }

  export type CrowdObservationMinAggregateOutputType = {
    id: string | null
    zoneId: string | null
    densityPerSqm: number | null
    inflowPerMinute: number | null
    outflowPerMinute: number | null
    confidence: number | null
    freshnessSeconds: number | null
    observedAt: Date | null
    sourceDeviceId: string | null
    createdAt: Date | null
  }

  export type CrowdObservationMaxAggregateOutputType = {
    id: string | null
    zoneId: string | null
    densityPerSqm: number | null
    inflowPerMinute: number | null
    outflowPerMinute: number | null
    confidence: number | null
    freshnessSeconds: number | null
    observedAt: Date | null
    sourceDeviceId: string | null
    createdAt: Date | null
  }

  export type CrowdObservationCountAggregateOutputType = {
    id: number
    zoneId: number
    densityPerSqm: number
    inflowPerMinute: number
    outflowPerMinute: number
    confidence: number
    freshnessSeconds: number
    observedAt: number
    sourceDeviceId: number
    createdAt: number
    _all: number
  }


  export type CrowdObservationAvgAggregateInputType = {
    densityPerSqm?: true
    inflowPerMinute?: true
    outflowPerMinute?: true
    confidence?: true
    freshnessSeconds?: true
  }

  export type CrowdObservationSumAggregateInputType = {
    densityPerSqm?: true
    inflowPerMinute?: true
    outflowPerMinute?: true
    confidence?: true
    freshnessSeconds?: true
  }

  export type CrowdObservationMinAggregateInputType = {
    id?: true
    zoneId?: true
    densityPerSqm?: true
    inflowPerMinute?: true
    outflowPerMinute?: true
    confidence?: true
    freshnessSeconds?: true
    observedAt?: true
    sourceDeviceId?: true
    createdAt?: true
  }

  export type CrowdObservationMaxAggregateInputType = {
    id?: true
    zoneId?: true
    densityPerSqm?: true
    inflowPerMinute?: true
    outflowPerMinute?: true
    confidence?: true
    freshnessSeconds?: true
    observedAt?: true
    sourceDeviceId?: true
    createdAt?: true
  }

  export type CrowdObservationCountAggregateInputType = {
    id?: true
    zoneId?: true
    densityPerSqm?: true
    inflowPerMinute?: true
    outflowPerMinute?: true
    confidence?: true
    freshnessSeconds?: true
    observedAt?: true
    sourceDeviceId?: true
    createdAt?: true
    _all?: true
  }

  export type CrowdObservationAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which CrowdObservation to aggregate.
     */
    where?: CrowdObservationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of CrowdObservations to fetch.
     */
    orderBy?: CrowdObservationOrderByWithRelationInput | CrowdObservationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: CrowdObservationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` CrowdObservations from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` CrowdObservations.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned CrowdObservations
    **/
    _count?: true | CrowdObservationCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: CrowdObservationAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: CrowdObservationSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: CrowdObservationMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: CrowdObservationMaxAggregateInputType
  }

  export type GetCrowdObservationAggregateType<T extends CrowdObservationAggregateArgs> = {
        [P in keyof T & keyof AggregateCrowdObservation]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateCrowdObservation[P]>
      : GetScalarType<T[P], AggregateCrowdObservation[P]>
  }




  export type CrowdObservationGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: CrowdObservationWhereInput
    orderBy?: CrowdObservationOrderByWithAggregationInput | CrowdObservationOrderByWithAggregationInput[]
    by: CrowdObservationScalarFieldEnum[] | CrowdObservationScalarFieldEnum
    having?: CrowdObservationScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: CrowdObservationCountAggregateInputType | true
    _avg?: CrowdObservationAvgAggregateInputType
    _sum?: CrowdObservationSumAggregateInputType
    _min?: CrowdObservationMinAggregateInputType
    _max?: CrowdObservationMaxAggregateInputType
  }

  export type CrowdObservationGroupByOutputType = {
    id: string
    zoneId: string
    densityPerSqm: number
    inflowPerMinute: number
    outflowPerMinute: number
    confidence: number
    freshnessSeconds: number
    observedAt: Date
    sourceDeviceId: string
    createdAt: Date
    _count: CrowdObservationCountAggregateOutputType | null
    _avg: CrowdObservationAvgAggregateOutputType | null
    _sum: CrowdObservationSumAggregateOutputType | null
    _min: CrowdObservationMinAggregateOutputType | null
    _max: CrowdObservationMaxAggregateOutputType | null
  }

  type GetCrowdObservationGroupByPayload<T extends CrowdObservationGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<CrowdObservationGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof CrowdObservationGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], CrowdObservationGroupByOutputType[P]>
            : GetScalarType<T[P], CrowdObservationGroupByOutputType[P]>
        }
      >
    >


  export type CrowdObservationSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    zoneId?: boolean
    densityPerSqm?: boolean
    inflowPerMinute?: boolean
    outflowPerMinute?: boolean
    confidence?: boolean
    freshnessSeconds?: boolean
    observedAt?: boolean
    sourceDeviceId?: boolean
    createdAt?: boolean
    zone?: boolean | ZoneDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["crowdObservation"]>

  export type CrowdObservationSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    zoneId?: boolean
    densityPerSqm?: boolean
    inflowPerMinute?: boolean
    outflowPerMinute?: boolean
    confidence?: boolean
    freshnessSeconds?: boolean
    observedAt?: boolean
    sourceDeviceId?: boolean
    createdAt?: boolean
    zone?: boolean | ZoneDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["crowdObservation"]>

  export type CrowdObservationSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    zoneId?: boolean
    densityPerSqm?: boolean
    inflowPerMinute?: boolean
    outflowPerMinute?: boolean
    confidence?: boolean
    freshnessSeconds?: boolean
    observedAt?: boolean
    sourceDeviceId?: boolean
    createdAt?: boolean
    zone?: boolean | ZoneDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["crowdObservation"]>

  export type CrowdObservationSelectScalar = {
    id?: boolean
    zoneId?: boolean
    densityPerSqm?: boolean
    inflowPerMinute?: boolean
    outflowPerMinute?: boolean
    confidence?: boolean
    freshnessSeconds?: boolean
    observedAt?: boolean
    sourceDeviceId?: boolean
    createdAt?: boolean
  }

  export type CrowdObservationOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "zoneId" | "densityPerSqm" | "inflowPerMinute" | "outflowPerMinute" | "confidence" | "freshnessSeconds" | "observedAt" | "sourceDeviceId" | "createdAt", ExtArgs["result"]["crowdObservation"]>
  export type CrowdObservationInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    zone?: boolean | ZoneDefaultArgs<ExtArgs>
  }
  export type CrowdObservationIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    zone?: boolean | ZoneDefaultArgs<ExtArgs>
  }
  export type CrowdObservationIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    zone?: boolean | ZoneDefaultArgs<ExtArgs>
  }

  export type $CrowdObservationPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "CrowdObservation"
    objects: {
      zone: Prisma.$ZonePayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      zoneId: string
      densityPerSqm: number
      inflowPerMinute: number
      outflowPerMinute: number
      confidence: number
      freshnessSeconds: number
      observedAt: Date
      sourceDeviceId: string
      createdAt: Date
    }, ExtArgs["result"]["crowdObservation"]>
    composites: {}
  }

  type CrowdObservationGetPayload<S extends boolean | null | undefined | CrowdObservationDefaultArgs> = $Result.GetResult<Prisma.$CrowdObservationPayload, S>

  type CrowdObservationCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<CrowdObservationFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: CrowdObservationCountAggregateInputType | true
    }

  export interface CrowdObservationDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['CrowdObservation'], meta: { name: 'CrowdObservation' } }
    /**
     * Find zero or one CrowdObservation that matches the filter.
     * @param {CrowdObservationFindUniqueArgs} args - Arguments to find a CrowdObservation
     * @example
     * // Get one CrowdObservation
     * const crowdObservation = await prisma.crowdObservation.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends CrowdObservationFindUniqueArgs>(args: SelectSubset<T, CrowdObservationFindUniqueArgs<ExtArgs>>): Prisma__CrowdObservationClient<$Result.GetResult<Prisma.$CrowdObservationPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one CrowdObservation that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {CrowdObservationFindUniqueOrThrowArgs} args - Arguments to find a CrowdObservation
     * @example
     * // Get one CrowdObservation
     * const crowdObservation = await prisma.crowdObservation.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends CrowdObservationFindUniqueOrThrowArgs>(args: SelectSubset<T, CrowdObservationFindUniqueOrThrowArgs<ExtArgs>>): Prisma__CrowdObservationClient<$Result.GetResult<Prisma.$CrowdObservationPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first CrowdObservation that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CrowdObservationFindFirstArgs} args - Arguments to find a CrowdObservation
     * @example
     * // Get one CrowdObservation
     * const crowdObservation = await prisma.crowdObservation.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends CrowdObservationFindFirstArgs>(args?: SelectSubset<T, CrowdObservationFindFirstArgs<ExtArgs>>): Prisma__CrowdObservationClient<$Result.GetResult<Prisma.$CrowdObservationPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first CrowdObservation that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CrowdObservationFindFirstOrThrowArgs} args - Arguments to find a CrowdObservation
     * @example
     * // Get one CrowdObservation
     * const crowdObservation = await prisma.crowdObservation.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends CrowdObservationFindFirstOrThrowArgs>(args?: SelectSubset<T, CrowdObservationFindFirstOrThrowArgs<ExtArgs>>): Prisma__CrowdObservationClient<$Result.GetResult<Prisma.$CrowdObservationPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more CrowdObservations that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CrowdObservationFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all CrowdObservations
     * const crowdObservations = await prisma.crowdObservation.findMany()
     * 
     * // Get first 10 CrowdObservations
     * const crowdObservations = await prisma.crowdObservation.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const crowdObservationWithIdOnly = await prisma.crowdObservation.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends CrowdObservationFindManyArgs>(args?: SelectSubset<T, CrowdObservationFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CrowdObservationPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a CrowdObservation.
     * @param {CrowdObservationCreateArgs} args - Arguments to create a CrowdObservation.
     * @example
     * // Create one CrowdObservation
     * const CrowdObservation = await prisma.crowdObservation.create({
     *   data: {
     *     // ... data to create a CrowdObservation
     *   }
     * })
     * 
     */
    create<T extends CrowdObservationCreateArgs>(args: SelectSubset<T, CrowdObservationCreateArgs<ExtArgs>>): Prisma__CrowdObservationClient<$Result.GetResult<Prisma.$CrowdObservationPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many CrowdObservations.
     * @param {CrowdObservationCreateManyArgs} args - Arguments to create many CrowdObservations.
     * @example
     * // Create many CrowdObservations
     * const crowdObservation = await prisma.crowdObservation.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends CrowdObservationCreateManyArgs>(args?: SelectSubset<T, CrowdObservationCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many CrowdObservations and returns the data saved in the database.
     * @param {CrowdObservationCreateManyAndReturnArgs} args - Arguments to create many CrowdObservations.
     * @example
     * // Create many CrowdObservations
     * const crowdObservation = await prisma.crowdObservation.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many CrowdObservations and only return the `id`
     * const crowdObservationWithIdOnly = await prisma.crowdObservation.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends CrowdObservationCreateManyAndReturnArgs>(args?: SelectSubset<T, CrowdObservationCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CrowdObservationPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a CrowdObservation.
     * @param {CrowdObservationDeleteArgs} args - Arguments to delete one CrowdObservation.
     * @example
     * // Delete one CrowdObservation
     * const CrowdObservation = await prisma.crowdObservation.delete({
     *   where: {
     *     // ... filter to delete one CrowdObservation
     *   }
     * })
     * 
     */
    delete<T extends CrowdObservationDeleteArgs>(args: SelectSubset<T, CrowdObservationDeleteArgs<ExtArgs>>): Prisma__CrowdObservationClient<$Result.GetResult<Prisma.$CrowdObservationPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one CrowdObservation.
     * @param {CrowdObservationUpdateArgs} args - Arguments to update one CrowdObservation.
     * @example
     * // Update one CrowdObservation
     * const crowdObservation = await prisma.crowdObservation.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends CrowdObservationUpdateArgs>(args: SelectSubset<T, CrowdObservationUpdateArgs<ExtArgs>>): Prisma__CrowdObservationClient<$Result.GetResult<Prisma.$CrowdObservationPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more CrowdObservations.
     * @param {CrowdObservationDeleteManyArgs} args - Arguments to filter CrowdObservations to delete.
     * @example
     * // Delete a few CrowdObservations
     * const { count } = await prisma.crowdObservation.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends CrowdObservationDeleteManyArgs>(args?: SelectSubset<T, CrowdObservationDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more CrowdObservations.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CrowdObservationUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many CrowdObservations
     * const crowdObservation = await prisma.crowdObservation.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends CrowdObservationUpdateManyArgs>(args: SelectSubset<T, CrowdObservationUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more CrowdObservations and returns the data updated in the database.
     * @param {CrowdObservationUpdateManyAndReturnArgs} args - Arguments to update many CrowdObservations.
     * @example
     * // Update many CrowdObservations
     * const crowdObservation = await prisma.crowdObservation.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more CrowdObservations and only return the `id`
     * const crowdObservationWithIdOnly = await prisma.crowdObservation.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends CrowdObservationUpdateManyAndReturnArgs>(args: SelectSubset<T, CrowdObservationUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CrowdObservationPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one CrowdObservation.
     * @param {CrowdObservationUpsertArgs} args - Arguments to update or create a CrowdObservation.
     * @example
     * // Update or create a CrowdObservation
     * const crowdObservation = await prisma.crowdObservation.upsert({
     *   create: {
     *     // ... data to create a CrowdObservation
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the CrowdObservation we want to update
     *   }
     * })
     */
    upsert<T extends CrowdObservationUpsertArgs>(args: SelectSubset<T, CrowdObservationUpsertArgs<ExtArgs>>): Prisma__CrowdObservationClient<$Result.GetResult<Prisma.$CrowdObservationPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of CrowdObservations.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CrowdObservationCountArgs} args - Arguments to filter CrowdObservations to count.
     * @example
     * // Count the number of CrowdObservations
     * const count = await prisma.crowdObservation.count({
     *   where: {
     *     // ... the filter for the CrowdObservations we want to count
     *   }
     * })
    **/
    count<T extends CrowdObservationCountArgs>(
      args?: Subset<T, CrowdObservationCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], CrowdObservationCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a CrowdObservation.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CrowdObservationAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends CrowdObservationAggregateArgs>(args: Subset<T, CrowdObservationAggregateArgs>): Prisma.PrismaPromise<GetCrowdObservationAggregateType<T>>

    /**
     * Group by CrowdObservation.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CrowdObservationGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends CrowdObservationGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: CrowdObservationGroupByArgs['orderBy'] }
        : { orderBy?: CrowdObservationGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, CrowdObservationGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetCrowdObservationGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the CrowdObservation model
   */
  readonly fields: CrowdObservationFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for CrowdObservation.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__CrowdObservationClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    zone<T extends ZoneDefaultArgs<ExtArgs> = {}>(args?: Subset<T, ZoneDefaultArgs<ExtArgs>>): Prisma__ZoneClient<$Result.GetResult<Prisma.$ZonePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the CrowdObservation model
   */
  interface CrowdObservationFieldRefs {
    readonly id: FieldRef<"CrowdObservation", 'String'>
    readonly zoneId: FieldRef<"CrowdObservation", 'String'>
    readonly densityPerSqm: FieldRef<"CrowdObservation", 'Float'>
    readonly inflowPerMinute: FieldRef<"CrowdObservation", 'Int'>
    readonly outflowPerMinute: FieldRef<"CrowdObservation", 'Int'>
    readonly confidence: FieldRef<"CrowdObservation", 'Float'>
    readonly freshnessSeconds: FieldRef<"CrowdObservation", 'Int'>
    readonly observedAt: FieldRef<"CrowdObservation", 'DateTime'>
    readonly sourceDeviceId: FieldRef<"CrowdObservation", 'String'>
    readonly createdAt: FieldRef<"CrowdObservation", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * CrowdObservation findUnique
   */
  export type CrowdObservationFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CrowdObservation
     */
    select?: CrowdObservationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CrowdObservation
     */
    omit?: CrowdObservationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CrowdObservationInclude<ExtArgs> | null
    /**
     * Filter, which CrowdObservation to fetch.
     */
    where: CrowdObservationWhereUniqueInput
  }

  /**
   * CrowdObservation findUniqueOrThrow
   */
  export type CrowdObservationFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CrowdObservation
     */
    select?: CrowdObservationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CrowdObservation
     */
    omit?: CrowdObservationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CrowdObservationInclude<ExtArgs> | null
    /**
     * Filter, which CrowdObservation to fetch.
     */
    where: CrowdObservationWhereUniqueInput
  }

  /**
   * CrowdObservation findFirst
   */
  export type CrowdObservationFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CrowdObservation
     */
    select?: CrowdObservationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CrowdObservation
     */
    omit?: CrowdObservationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CrowdObservationInclude<ExtArgs> | null
    /**
     * Filter, which CrowdObservation to fetch.
     */
    where?: CrowdObservationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of CrowdObservations to fetch.
     */
    orderBy?: CrowdObservationOrderByWithRelationInput | CrowdObservationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for CrowdObservations.
     */
    cursor?: CrowdObservationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` CrowdObservations from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` CrowdObservations.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of CrowdObservations.
     */
    distinct?: CrowdObservationScalarFieldEnum | CrowdObservationScalarFieldEnum[]
  }

  /**
   * CrowdObservation findFirstOrThrow
   */
  export type CrowdObservationFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CrowdObservation
     */
    select?: CrowdObservationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CrowdObservation
     */
    omit?: CrowdObservationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CrowdObservationInclude<ExtArgs> | null
    /**
     * Filter, which CrowdObservation to fetch.
     */
    where?: CrowdObservationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of CrowdObservations to fetch.
     */
    orderBy?: CrowdObservationOrderByWithRelationInput | CrowdObservationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for CrowdObservations.
     */
    cursor?: CrowdObservationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` CrowdObservations from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` CrowdObservations.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of CrowdObservations.
     */
    distinct?: CrowdObservationScalarFieldEnum | CrowdObservationScalarFieldEnum[]
  }

  /**
   * CrowdObservation findMany
   */
  export type CrowdObservationFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CrowdObservation
     */
    select?: CrowdObservationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CrowdObservation
     */
    omit?: CrowdObservationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CrowdObservationInclude<ExtArgs> | null
    /**
     * Filter, which CrowdObservations to fetch.
     */
    where?: CrowdObservationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of CrowdObservations to fetch.
     */
    orderBy?: CrowdObservationOrderByWithRelationInput | CrowdObservationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing CrowdObservations.
     */
    cursor?: CrowdObservationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` CrowdObservations from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` CrowdObservations.
     */
    skip?: number
    distinct?: CrowdObservationScalarFieldEnum | CrowdObservationScalarFieldEnum[]
  }

  /**
   * CrowdObservation create
   */
  export type CrowdObservationCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CrowdObservation
     */
    select?: CrowdObservationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CrowdObservation
     */
    omit?: CrowdObservationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CrowdObservationInclude<ExtArgs> | null
    /**
     * The data needed to create a CrowdObservation.
     */
    data: XOR<CrowdObservationCreateInput, CrowdObservationUncheckedCreateInput>
  }

  /**
   * CrowdObservation createMany
   */
  export type CrowdObservationCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many CrowdObservations.
     */
    data: CrowdObservationCreateManyInput | CrowdObservationCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * CrowdObservation createManyAndReturn
   */
  export type CrowdObservationCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CrowdObservation
     */
    select?: CrowdObservationSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the CrowdObservation
     */
    omit?: CrowdObservationOmit<ExtArgs> | null
    /**
     * The data used to create many CrowdObservations.
     */
    data: CrowdObservationCreateManyInput | CrowdObservationCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CrowdObservationIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * CrowdObservation update
   */
  export type CrowdObservationUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CrowdObservation
     */
    select?: CrowdObservationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CrowdObservation
     */
    omit?: CrowdObservationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CrowdObservationInclude<ExtArgs> | null
    /**
     * The data needed to update a CrowdObservation.
     */
    data: XOR<CrowdObservationUpdateInput, CrowdObservationUncheckedUpdateInput>
    /**
     * Choose, which CrowdObservation to update.
     */
    where: CrowdObservationWhereUniqueInput
  }

  /**
   * CrowdObservation updateMany
   */
  export type CrowdObservationUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update CrowdObservations.
     */
    data: XOR<CrowdObservationUpdateManyMutationInput, CrowdObservationUncheckedUpdateManyInput>
    /**
     * Filter which CrowdObservations to update
     */
    where?: CrowdObservationWhereInput
    /**
     * Limit how many CrowdObservations to update.
     */
    limit?: number
  }

  /**
   * CrowdObservation updateManyAndReturn
   */
  export type CrowdObservationUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CrowdObservation
     */
    select?: CrowdObservationSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the CrowdObservation
     */
    omit?: CrowdObservationOmit<ExtArgs> | null
    /**
     * The data used to update CrowdObservations.
     */
    data: XOR<CrowdObservationUpdateManyMutationInput, CrowdObservationUncheckedUpdateManyInput>
    /**
     * Filter which CrowdObservations to update
     */
    where?: CrowdObservationWhereInput
    /**
     * Limit how many CrowdObservations to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CrowdObservationIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * CrowdObservation upsert
   */
  export type CrowdObservationUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CrowdObservation
     */
    select?: CrowdObservationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CrowdObservation
     */
    omit?: CrowdObservationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CrowdObservationInclude<ExtArgs> | null
    /**
     * The filter to search for the CrowdObservation to update in case it exists.
     */
    where: CrowdObservationWhereUniqueInput
    /**
     * In case the CrowdObservation found by the `where` argument doesn't exist, create a new CrowdObservation with this data.
     */
    create: XOR<CrowdObservationCreateInput, CrowdObservationUncheckedCreateInput>
    /**
     * In case the CrowdObservation was found with the provided `where` argument, update it with this data.
     */
    update: XOR<CrowdObservationUpdateInput, CrowdObservationUncheckedUpdateInput>
  }

  /**
   * CrowdObservation delete
   */
  export type CrowdObservationDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CrowdObservation
     */
    select?: CrowdObservationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CrowdObservation
     */
    omit?: CrowdObservationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CrowdObservationInclude<ExtArgs> | null
    /**
     * Filter which CrowdObservation to delete.
     */
    where: CrowdObservationWhereUniqueInput
  }

  /**
   * CrowdObservation deleteMany
   */
  export type CrowdObservationDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which CrowdObservations to delete
     */
    where?: CrowdObservationWhereInput
    /**
     * Limit how many CrowdObservations to delete.
     */
    limit?: number
  }

  /**
   * CrowdObservation without action
   */
  export type CrowdObservationDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CrowdObservation
     */
    select?: CrowdObservationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CrowdObservation
     */
    omit?: CrowdObservationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CrowdObservationInclude<ExtArgs> | null
  }


  /**
   * Model CrowdActionApproval
   */

  export type AggregateCrowdActionApproval = {
    _count: CrowdActionApprovalCountAggregateOutputType | null
    _avg: CrowdActionApprovalAvgAggregateOutputType | null
    _sum: CrowdActionApprovalSumAggregateOutputType | null
    _min: CrowdActionApprovalMinAggregateOutputType | null
    _max: CrowdActionApprovalMaxAggregateOutputType | null
  }

  export type CrowdActionApprovalAvgAggregateOutputType = {
    expectedVersion: number | null
  }

  export type CrowdActionApprovalSumAggregateOutputType = {
    expectedVersion: number | null
  }

  export type CrowdActionApprovalMinAggregateOutputType = {
    id: string | null
    zoneId: string | null
    action: string | null
    reason: string | null
    actorSubject: string | null
    expectedVersion: number | null
    approvedAt: Date | null
    previousHash: string | null
    eventHash: string | null
  }

  export type CrowdActionApprovalMaxAggregateOutputType = {
    id: string | null
    zoneId: string | null
    action: string | null
    reason: string | null
    actorSubject: string | null
    expectedVersion: number | null
    approvedAt: Date | null
    previousHash: string | null
    eventHash: string | null
  }

  export type CrowdActionApprovalCountAggregateOutputType = {
    id: number
    zoneId: number
    action: number
    reason: number
    actorSubject: number
    actorRoles: number
    expectedVersion: number
    approvedAt: number
    previousHash: number
    eventHash: number
    _all: number
  }


  export type CrowdActionApprovalAvgAggregateInputType = {
    expectedVersion?: true
  }

  export type CrowdActionApprovalSumAggregateInputType = {
    expectedVersion?: true
  }

  export type CrowdActionApprovalMinAggregateInputType = {
    id?: true
    zoneId?: true
    action?: true
    reason?: true
    actorSubject?: true
    expectedVersion?: true
    approvedAt?: true
    previousHash?: true
    eventHash?: true
  }

  export type CrowdActionApprovalMaxAggregateInputType = {
    id?: true
    zoneId?: true
    action?: true
    reason?: true
    actorSubject?: true
    expectedVersion?: true
    approvedAt?: true
    previousHash?: true
    eventHash?: true
  }

  export type CrowdActionApprovalCountAggregateInputType = {
    id?: true
    zoneId?: true
    action?: true
    reason?: true
    actorSubject?: true
    actorRoles?: true
    expectedVersion?: true
    approvedAt?: true
    previousHash?: true
    eventHash?: true
    _all?: true
  }

  export type CrowdActionApprovalAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which CrowdActionApproval to aggregate.
     */
    where?: CrowdActionApprovalWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of CrowdActionApprovals to fetch.
     */
    orderBy?: CrowdActionApprovalOrderByWithRelationInput | CrowdActionApprovalOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: CrowdActionApprovalWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` CrowdActionApprovals from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` CrowdActionApprovals.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned CrowdActionApprovals
    **/
    _count?: true | CrowdActionApprovalCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: CrowdActionApprovalAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: CrowdActionApprovalSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: CrowdActionApprovalMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: CrowdActionApprovalMaxAggregateInputType
  }

  export type GetCrowdActionApprovalAggregateType<T extends CrowdActionApprovalAggregateArgs> = {
        [P in keyof T & keyof AggregateCrowdActionApproval]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateCrowdActionApproval[P]>
      : GetScalarType<T[P], AggregateCrowdActionApproval[P]>
  }




  export type CrowdActionApprovalGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: CrowdActionApprovalWhereInput
    orderBy?: CrowdActionApprovalOrderByWithAggregationInput | CrowdActionApprovalOrderByWithAggregationInput[]
    by: CrowdActionApprovalScalarFieldEnum[] | CrowdActionApprovalScalarFieldEnum
    having?: CrowdActionApprovalScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: CrowdActionApprovalCountAggregateInputType | true
    _avg?: CrowdActionApprovalAvgAggregateInputType
    _sum?: CrowdActionApprovalSumAggregateInputType
    _min?: CrowdActionApprovalMinAggregateInputType
    _max?: CrowdActionApprovalMaxAggregateInputType
  }

  export type CrowdActionApprovalGroupByOutputType = {
    id: string
    zoneId: string
    action: string
    reason: string
    actorSubject: string
    actorRoles: string[]
    expectedVersion: number
    approvedAt: Date
    previousHash: string | null
    eventHash: string
    _count: CrowdActionApprovalCountAggregateOutputType | null
    _avg: CrowdActionApprovalAvgAggregateOutputType | null
    _sum: CrowdActionApprovalSumAggregateOutputType | null
    _min: CrowdActionApprovalMinAggregateOutputType | null
    _max: CrowdActionApprovalMaxAggregateOutputType | null
  }

  type GetCrowdActionApprovalGroupByPayload<T extends CrowdActionApprovalGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<CrowdActionApprovalGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof CrowdActionApprovalGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], CrowdActionApprovalGroupByOutputType[P]>
            : GetScalarType<T[P], CrowdActionApprovalGroupByOutputType[P]>
        }
      >
    >


  export type CrowdActionApprovalSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    zoneId?: boolean
    action?: boolean
    reason?: boolean
    actorSubject?: boolean
    actorRoles?: boolean
    expectedVersion?: boolean
    approvedAt?: boolean
    previousHash?: boolean
    eventHash?: boolean
    zone?: boolean | ZoneDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["crowdActionApproval"]>

  export type CrowdActionApprovalSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    zoneId?: boolean
    action?: boolean
    reason?: boolean
    actorSubject?: boolean
    actorRoles?: boolean
    expectedVersion?: boolean
    approvedAt?: boolean
    previousHash?: boolean
    eventHash?: boolean
    zone?: boolean | ZoneDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["crowdActionApproval"]>

  export type CrowdActionApprovalSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    zoneId?: boolean
    action?: boolean
    reason?: boolean
    actorSubject?: boolean
    actorRoles?: boolean
    expectedVersion?: boolean
    approvedAt?: boolean
    previousHash?: boolean
    eventHash?: boolean
    zone?: boolean | ZoneDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["crowdActionApproval"]>

  export type CrowdActionApprovalSelectScalar = {
    id?: boolean
    zoneId?: boolean
    action?: boolean
    reason?: boolean
    actorSubject?: boolean
    actorRoles?: boolean
    expectedVersion?: boolean
    approvedAt?: boolean
    previousHash?: boolean
    eventHash?: boolean
  }

  export type CrowdActionApprovalOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "zoneId" | "action" | "reason" | "actorSubject" | "actorRoles" | "expectedVersion" | "approvedAt" | "previousHash" | "eventHash", ExtArgs["result"]["crowdActionApproval"]>
  export type CrowdActionApprovalInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    zone?: boolean | ZoneDefaultArgs<ExtArgs>
  }
  export type CrowdActionApprovalIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    zone?: boolean | ZoneDefaultArgs<ExtArgs>
  }
  export type CrowdActionApprovalIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    zone?: boolean | ZoneDefaultArgs<ExtArgs>
  }

  export type $CrowdActionApprovalPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "CrowdActionApproval"
    objects: {
      zone: Prisma.$ZonePayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      zoneId: string
      action: string
      reason: string
      actorSubject: string
      actorRoles: string[]
      expectedVersion: number
      approvedAt: Date
      previousHash: string | null
      eventHash: string
    }, ExtArgs["result"]["crowdActionApproval"]>
    composites: {}
  }

  type CrowdActionApprovalGetPayload<S extends boolean | null | undefined | CrowdActionApprovalDefaultArgs> = $Result.GetResult<Prisma.$CrowdActionApprovalPayload, S>

  type CrowdActionApprovalCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<CrowdActionApprovalFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: CrowdActionApprovalCountAggregateInputType | true
    }

  export interface CrowdActionApprovalDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['CrowdActionApproval'], meta: { name: 'CrowdActionApproval' } }
    /**
     * Find zero or one CrowdActionApproval that matches the filter.
     * @param {CrowdActionApprovalFindUniqueArgs} args - Arguments to find a CrowdActionApproval
     * @example
     * // Get one CrowdActionApproval
     * const crowdActionApproval = await prisma.crowdActionApproval.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends CrowdActionApprovalFindUniqueArgs>(args: SelectSubset<T, CrowdActionApprovalFindUniqueArgs<ExtArgs>>): Prisma__CrowdActionApprovalClient<$Result.GetResult<Prisma.$CrowdActionApprovalPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one CrowdActionApproval that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {CrowdActionApprovalFindUniqueOrThrowArgs} args - Arguments to find a CrowdActionApproval
     * @example
     * // Get one CrowdActionApproval
     * const crowdActionApproval = await prisma.crowdActionApproval.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends CrowdActionApprovalFindUniqueOrThrowArgs>(args: SelectSubset<T, CrowdActionApprovalFindUniqueOrThrowArgs<ExtArgs>>): Prisma__CrowdActionApprovalClient<$Result.GetResult<Prisma.$CrowdActionApprovalPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first CrowdActionApproval that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CrowdActionApprovalFindFirstArgs} args - Arguments to find a CrowdActionApproval
     * @example
     * // Get one CrowdActionApproval
     * const crowdActionApproval = await prisma.crowdActionApproval.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends CrowdActionApprovalFindFirstArgs>(args?: SelectSubset<T, CrowdActionApprovalFindFirstArgs<ExtArgs>>): Prisma__CrowdActionApprovalClient<$Result.GetResult<Prisma.$CrowdActionApprovalPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first CrowdActionApproval that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CrowdActionApprovalFindFirstOrThrowArgs} args - Arguments to find a CrowdActionApproval
     * @example
     * // Get one CrowdActionApproval
     * const crowdActionApproval = await prisma.crowdActionApproval.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends CrowdActionApprovalFindFirstOrThrowArgs>(args?: SelectSubset<T, CrowdActionApprovalFindFirstOrThrowArgs<ExtArgs>>): Prisma__CrowdActionApprovalClient<$Result.GetResult<Prisma.$CrowdActionApprovalPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more CrowdActionApprovals that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CrowdActionApprovalFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all CrowdActionApprovals
     * const crowdActionApprovals = await prisma.crowdActionApproval.findMany()
     * 
     * // Get first 10 CrowdActionApprovals
     * const crowdActionApprovals = await prisma.crowdActionApproval.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const crowdActionApprovalWithIdOnly = await prisma.crowdActionApproval.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends CrowdActionApprovalFindManyArgs>(args?: SelectSubset<T, CrowdActionApprovalFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CrowdActionApprovalPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a CrowdActionApproval.
     * @param {CrowdActionApprovalCreateArgs} args - Arguments to create a CrowdActionApproval.
     * @example
     * // Create one CrowdActionApproval
     * const CrowdActionApproval = await prisma.crowdActionApproval.create({
     *   data: {
     *     // ... data to create a CrowdActionApproval
     *   }
     * })
     * 
     */
    create<T extends CrowdActionApprovalCreateArgs>(args: SelectSubset<T, CrowdActionApprovalCreateArgs<ExtArgs>>): Prisma__CrowdActionApprovalClient<$Result.GetResult<Prisma.$CrowdActionApprovalPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many CrowdActionApprovals.
     * @param {CrowdActionApprovalCreateManyArgs} args - Arguments to create many CrowdActionApprovals.
     * @example
     * // Create many CrowdActionApprovals
     * const crowdActionApproval = await prisma.crowdActionApproval.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends CrowdActionApprovalCreateManyArgs>(args?: SelectSubset<T, CrowdActionApprovalCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many CrowdActionApprovals and returns the data saved in the database.
     * @param {CrowdActionApprovalCreateManyAndReturnArgs} args - Arguments to create many CrowdActionApprovals.
     * @example
     * // Create many CrowdActionApprovals
     * const crowdActionApproval = await prisma.crowdActionApproval.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many CrowdActionApprovals and only return the `id`
     * const crowdActionApprovalWithIdOnly = await prisma.crowdActionApproval.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends CrowdActionApprovalCreateManyAndReturnArgs>(args?: SelectSubset<T, CrowdActionApprovalCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CrowdActionApprovalPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a CrowdActionApproval.
     * @param {CrowdActionApprovalDeleteArgs} args - Arguments to delete one CrowdActionApproval.
     * @example
     * // Delete one CrowdActionApproval
     * const CrowdActionApproval = await prisma.crowdActionApproval.delete({
     *   where: {
     *     // ... filter to delete one CrowdActionApproval
     *   }
     * })
     * 
     */
    delete<T extends CrowdActionApprovalDeleteArgs>(args: SelectSubset<T, CrowdActionApprovalDeleteArgs<ExtArgs>>): Prisma__CrowdActionApprovalClient<$Result.GetResult<Prisma.$CrowdActionApprovalPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one CrowdActionApproval.
     * @param {CrowdActionApprovalUpdateArgs} args - Arguments to update one CrowdActionApproval.
     * @example
     * // Update one CrowdActionApproval
     * const crowdActionApproval = await prisma.crowdActionApproval.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends CrowdActionApprovalUpdateArgs>(args: SelectSubset<T, CrowdActionApprovalUpdateArgs<ExtArgs>>): Prisma__CrowdActionApprovalClient<$Result.GetResult<Prisma.$CrowdActionApprovalPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more CrowdActionApprovals.
     * @param {CrowdActionApprovalDeleteManyArgs} args - Arguments to filter CrowdActionApprovals to delete.
     * @example
     * // Delete a few CrowdActionApprovals
     * const { count } = await prisma.crowdActionApproval.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends CrowdActionApprovalDeleteManyArgs>(args?: SelectSubset<T, CrowdActionApprovalDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more CrowdActionApprovals.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CrowdActionApprovalUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many CrowdActionApprovals
     * const crowdActionApproval = await prisma.crowdActionApproval.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends CrowdActionApprovalUpdateManyArgs>(args: SelectSubset<T, CrowdActionApprovalUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more CrowdActionApprovals and returns the data updated in the database.
     * @param {CrowdActionApprovalUpdateManyAndReturnArgs} args - Arguments to update many CrowdActionApprovals.
     * @example
     * // Update many CrowdActionApprovals
     * const crowdActionApproval = await prisma.crowdActionApproval.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more CrowdActionApprovals and only return the `id`
     * const crowdActionApprovalWithIdOnly = await prisma.crowdActionApproval.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends CrowdActionApprovalUpdateManyAndReturnArgs>(args: SelectSubset<T, CrowdActionApprovalUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CrowdActionApprovalPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one CrowdActionApproval.
     * @param {CrowdActionApprovalUpsertArgs} args - Arguments to update or create a CrowdActionApproval.
     * @example
     * // Update or create a CrowdActionApproval
     * const crowdActionApproval = await prisma.crowdActionApproval.upsert({
     *   create: {
     *     // ... data to create a CrowdActionApproval
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the CrowdActionApproval we want to update
     *   }
     * })
     */
    upsert<T extends CrowdActionApprovalUpsertArgs>(args: SelectSubset<T, CrowdActionApprovalUpsertArgs<ExtArgs>>): Prisma__CrowdActionApprovalClient<$Result.GetResult<Prisma.$CrowdActionApprovalPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of CrowdActionApprovals.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CrowdActionApprovalCountArgs} args - Arguments to filter CrowdActionApprovals to count.
     * @example
     * // Count the number of CrowdActionApprovals
     * const count = await prisma.crowdActionApproval.count({
     *   where: {
     *     // ... the filter for the CrowdActionApprovals we want to count
     *   }
     * })
    **/
    count<T extends CrowdActionApprovalCountArgs>(
      args?: Subset<T, CrowdActionApprovalCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], CrowdActionApprovalCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a CrowdActionApproval.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CrowdActionApprovalAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends CrowdActionApprovalAggregateArgs>(args: Subset<T, CrowdActionApprovalAggregateArgs>): Prisma.PrismaPromise<GetCrowdActionApprovalAggregateType<T>>

    /**
     * Group by CrowdActionApproval.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CrowdActionApprovalGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends CrowdActionApprovalGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: CrowdActionApprovalGroupByArgs['orderBy'] }
        : { orderBy?: CrowdActionApprovalGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, CrowdActionApprovalGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetCrowdActionApprovalGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the CrowdActionApproval model
   */
  readonly fields: CrowdActionApprovalFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for CrowdActionApproval.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__CrowdActionApprovalClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    zone<T extends ZoneDefaultArgs<ExtArgs> = {}>(args?: Subset<T, ZoneDefaultArgs<ExtArgs>>): Prisma__ZoneClient<$Result.GetResult<Prisma.$ZonePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the CrowdActionApproval model
   */
  interface CrowdActionApprovalFieldRefs {
    readonly id: FieldRef<"CrowdActionApproval", 'String'>
    readonly zoneId: FieldRef<"CrowdActionApproval", 'String'>
    readonly action: FieldRef<"CrowdActionApproval", 'String'>
    readonly reason: FieldRef<"CrowdActionApproval", 'String'>
    readonly actorSubject: FieldRef<"CrowdActionApproval", 'String'>
    readonly actorRoles: FieldRef<"CrowdActionApproval", 'String[]'>
    readonly expectedVersion: FieldRef<"CrowdActionApproval", 'Int'>
    readonly approvedAt: FieldRef<"CrowdActionApproval", 'DateTime'>
    readonly previousHash: FieldRef<"CrowdActionApproval", 'String'>
    readonly eventHash: FieldRef<"CrowdActionApproval", 'String'>
  }
    

  // Custom InputTypes
  /**
   * CrowdActionApproval findUnique
   */
  export type CrowdActionApprovalFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CrowdActionApproval
     */
    select?: CrowdActionApprovalSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CrowdActionApproval
     */
    omit?: CrowdActionApprovalOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CrowdActionApprovalInclude<ExtArgs> | null
    /**
     * Filter, which CrowdActionApproval to fetch.
     */
    where: CrowdActionApprovalWhereUniqueInput
  }

  /**
   * CrowdActionApproval findUniqueOrThrow
   */
  export type CrowdActionApprovalFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CrowdActionApproval
     */
    select?: CrowdActionApprovalSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CrowdActionApproval
     */
    omit?: CrowdActionApprovalOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CrowdActionApprovalInclude<ExtArgs> | null
    /**
     * Filter, which CrowdActionApproval to fetch.
     */
    where: CrowdActionApprovalWhereUniqueInput
  }

  /**
   * CrowdActionApproval findFirst
   */
  export type CrowdActionApprovalFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CrowdActionApproval
     */
    select?: CrowdActionApprovalSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CrowdActionApproval
     */
    omit?: CrowdActionApprovalOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CrowdActionApprovalInclude<ExtArgs> | null
    /**
     * Filter, which CrowdActionApproval to fetch.
     */
    where?: CrowdActionApprovalWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of CrowdActionApprovals to fetch.
     */
    orderBy?: CrowdActionApprovalOrderByWithRelationInput | CrowdActionApprovalOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for CrowdActionApprovals.
     */
    cursor?: CrowdActionApprovalWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` CrowdActionApprovals from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` CrowdActionApprovals.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of CrowdActionApprovals.
     */
    distinct?: CrowdActionApprovalScalarFieldEnum | CrowdActionApprovalScalarFieldEnum[]
  }

  /**
   * CrowdActionApproval findFirstOrThrow
   */
  export type CrowdActionApprovalFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CrowdActionApproval
     */
    select?: CrowdActionApprovalSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CrowdActionApproval
     */
    omit?: CrowdActionApprovalOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CrowdActionApprovalInclude<ExtArgs> | null
    /**
     * Filter, which CrowdActionApproval to fetch.
     */
    where?: CrowdActionApprovalWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of CrowdActionApprovals to fetch.
     */
    orderBy?: CrowdActionApprovalOrderByWithRelationInput | CrowdActionApprovalOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for CrowdActionApprovals.
     */
    cursor?: CrowdActionApprovalWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` CrowdActionApprovals from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` CrowdActionApprovals.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of CrowdActionApprovals.
     */
    distinct?: CrowdActionApprovalScalarFieldEnum | CrowdActionApprovalScalarFieldEnum[]
  }

  /**
   * CrowdActionApproval findMany
   */
  export type CrowdActionApprovalFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CrowdActionApproval
     */
    select?: CrowdActionApprovalSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CrowdActionApproval
     */
    omit?: CrowdActionApprovalOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CrowdActionApprovalInclude<ExtArgs> | null
    /**
     * Filter, which CrowdActionApprovals to fetch.
     */
    where?: CrowdActionApprovalWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of CrowdActionApprovals to fetch.
     */
    orderBy?: CrowdActionApprovalOrderByWithRelationInput | CrowdActionApprovalOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing CrowdActionApprovals.
     */
    cursor?: CrowdActionApprovalWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` CrowdActionApprovals from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` CrowdActionApprovals.
     */
    skip?: number
    distinct?: CrowdActionApprovalScalarFieldEnum | CrowdActionApprovalScalarFieldEnum[]
  }

  /**
   * CrowdActionApproval create
   */
  export type CrowdActionApprovalCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CrowdActionApproval
     */
    select?: CrowdActionApprovalSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CrowdActionApproval
     */
    omit?: CrowdActionApprovalOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CrowdActionApprovalInclude<ExtArgs> | null
    /**
     * The data needed to create a CrowdActionApproval.
     */
    data: XOR<CrowdActionApprovalCreateInput, CrowdActionApprovalUncheckedCreateInput>
  }

  /**
   * CrowdActionApproval createMany
   */
  export type CrowdActionApprovalCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many CrowdActionApprovals.
     */
    data: CrowdActionApprovalCreateManyInput | CrowdActionApprovalCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * CrowdActionApproval createManyAndReturn
   */
  export type CrowdActionApprovalCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CrowdActionApproval
     */
    select?: CrowdActionApprovalSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the CrowdActionApproval
     */
    omit?: CrowdActionApprovalOmit<ExtArgs> | null
    /**
     * The data used to create many CrowdActionApprovals.
     */
    data: CrowdActionApprovalCreateManyInput | CrowdActionApprovalCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CrowdActionApprovalIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * CrowdActionApproval update
   */
  export type CrowdActionApprovalUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CrowdActionApproval
     */
    select?: CrowdActionApprovalSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CrowdActionApproval
     */
    omit?: CrowdActionApprovalOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CrowdActionApprovalInclude<ExtArgs> | null
    /**
     * The data needed to update a CrowdActionApproval.
     */
    data: XOR<CrowdActionApprovalUpdateInput, CrowdActionApprovalUncheckedUpdateInput>
    /**
     * Choose, which CrowdActionApproval to update.
     */
    where: CrowdActionApprovalWhereUniqueInput
  }

  /**
   * CrowdActionApproval updateMany
   */
  export type CrowdActionApprovalUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update CrowdActionApprovals.
     */
    data: XOR<CrowdActionApprovalUpdateManyMutationInput, CrowdActionApprovalUncheckedUpdateManyInput>
    /**
     * Filter which CrowdActionApprovals to update
     */
    where?: CrowdActionApprovalWhereInput
    /**
     * Limit how many CrowdActionApprovals to update.
     */
    limit?: number
  }

  /**
   * CrowdActionApproval updateManyAndReturn
   */
  export type CrowdActionApprovalUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CrowdActionApproval
     */
    select?: CrowdActionApprovalSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the CrowdActionApproval
     */
    omit?: CrowdActionApprovalOmit<ExtArgs> | null
    /**
     * The data used to update CrowdActionApprovals.
     */
    data: XOR<CrowdActionApprovalUpdateManyMutationInput, CrowdActionApprovalUncheckedUpdateManyInput>
    /**
     * Filter which CrowdActionApprovals to update
     */
    where?: CrowdActionApprovalWhereInput
    /**
     * Limit how many CrowdActionApprovals to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CrowdActionApprovalIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * CrowdActionApproval upsert
   */
  export type CrowdActionApprovalUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CrowdActionApproval
     */
    select?: CrowdActionApprovalSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CrowdActionApproval
     */
    omit?: CrowdActionApprovalOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CrowdActionApprovalInclude<ExtArgs> | null
    /**
     * The filter to search for the CrowdActionApproval to update in case it exists.
     */
    where: CrowdActionApprovalWhereUniqueInput
    /**
     * In case the CrowdActionApproval found by the `where` argument doesn't exist, create a new CrowdActionApproval with this data.
     */
    create: XOR<CrowdActionApprovalCreateInput, CrowdActionApprovalUncheckedCreateInput>
    /**
     * In case the CrowdActionApproval was found with the provided `where` argument, update it with this data.
     */
    update: XOR<CrowdActionApprovalUpdateInput, CrowdActionApprovalUncheckedUpdateInput>
  }

  /**
   * CrowdActionApproval delete
   */
  export type CrowdActionApprovalDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CrowdActionApproval
     */
    select?: CrowdActionApprovalSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CrowdActionApproval
     */
    omit?: CrowdActionApprovalOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CrowdActionApprovalInclude<ExtArgs> | null
    /**
     * Filter which CrowdActionApproval to delete.
     */
    where: CrowdActionApprovalWhereUniqueInput
  }

  /**
   * CrowdActionApproval deleteMany
   */
  export type CrowdActionApprovalDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which CrowdActionApprovals to delete
     */
    where?: CrowdActionApprovalWhereInput
    /**
     * Limit how many CrowdActionApprovals to delete.
     */
    limit?: number
  }

  /**
   * CrowdActionApproval without action
   */
  export type CrowdActionApprovalDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CrowdActionApproval
     */
    select?: CrowdActionApprovalSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CrowdActionApproval
     */
    omit?: CrowdActionApprovalOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CrowdActionApprovalInclude<ExtArgs> | null
  }


  /**
   * Model OutboxEvent
   */

  export type AggregateOutboxEvent = {
    _count: OutboxEventCountAggregateOutputType | null
    _avg: OutboxEventAvgAggregateOutputType | null
    _sum: OutboxEventSumAggregateOutputType | null
    _min: OutboxEventMinAggregateOutputType | null
    _max: OutboxEventMaxAggregateOutputType | null
  }

  export type OutboxEventAvgAggregateOutputType = {
    attempts: number | null
  }

  export type OutboxEventSumAggregateOutputType = {
    attempts: number | null
  }

  export type OutboxEventMinAggregateOutputType = {
    id: string | null
    aggregateType: string | null
    aggregateId: string | null
    eventType: string | null
    occurredAt: Date | null
    publishedAt: Date | null
    attempts: number | null
  }

  export type OutboxEventMaxAggregateOutputType = {
    id: string | null
    aggregateType: string | null
    aggregateId: string | null
    eventType: string | null
    occurredAt: Date | null
    publishedAt: Date | null
    attempts: number | null
  }

  export type OutboxEventCountAggregateOutputType = {
    id: number
    aggregateType: number
    aggregateId: number
    eventType: number
    payload: number
    occurredAt: number
    publishedAt: number
    attempts: number
    _all: number
  }


  export type OutboxEventAvgAggregateInputType = {
    attempts?: true
  }

  export type OutboxEventSumAggregateInputType = {
    attempts?: true
  }

  export type OutboxEventMinAggregateInputType = {
    id?: true
    aggregateType?: true
    aggregateId?: true
    eventType?: true
    occurredAt?: true
    publishedAt?: true
    attempts?: true
  }

  export type OutboxEventMaxAggregateInputType = {
    id?: true
    aggregateType?: true
    aggregateId?: true
    eventType?: true
    occurredAt?: true
    publishedAt?: true
    attempts?: true
  }

  export type OutboxEventCountAggregateInputType = {
    id?: true
    aggregateType?: true
    aggregateId?: true
    eventType?: true
    payload?: true
    occurredAt?: true
    publishedAt?: true
    attempts?: true
    _all?: true
  }

  export type OutboxEventAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which OutboxEvent to aggregate.
     */
    where?: OutboxEventWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of OutboxEvents to fetch.
     */
    orderBy?: OutboxEventOrderByWithRelationInput | OutboxEventOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: OutboxEventWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` OutboxEvents from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` OutboxEvents.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned OutboxEvents
    **/
    _count?: true | OutboxEventCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: OutboxEventAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: OutboxEventSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: OutboxEventMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: OutboxEventMaxAggregateInputType
  }

  export type GetOutboxEventAggregateType<T extends OutboxEventAggregateArgs> = {
        [P in keyof T & keyof AggregateOutboxEvent]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateOutboxEvent[P]>
      : GetScalarType<T[P], AggregateOutboxEvent[P]>
  }




  export type OutboxEventGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: OutboxEventWhereInput
    orderBy?: OutboxEventOrderByWithAggregationInput | OutboxEventOrderByWithAggregationInput[]
    by: OutboxEventScalarFieldEnum[] | OutboxEventScalarFieldEnum
    having?: OutboxEventScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: OutboxEventCountAggregateInputType | true
    _avg?: OutboxEventAvgAggregateInputType
    _sum?: OutboxEventSumAggregateInputType
    _min?: OutboxEventMinAggregateInputType
    _max?: OutboxEventMaxAggregateInputType
  }

  export type OutboxEventGroupByOutputType = {
    id: string
    aggregateType: string
    aggregateId: string
    eventType: string
    payload: JsonValue
    occurredAt: Date
    publishedAt: Date | null
    attempts: number
    _count: OutboxEventCountAggregateOutputType | null
    _avg: OutboxEventAvgAggregateOutputType | null
    _sum: OutboxEventSumAggregateOutputType | null
    _min: OutboxEventMinAggregateOutputType | null
    _max: OutboxEventMaxAggregateOutputType | null
  }

  type GetOutboxEventGroupByPayload<T extends OutboxEventGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<OutboxEventGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof OutboxEventGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], OutboxEventGroupByOutputType[P]>
            : GetScalarType<T[P], OutboxEventGroupByOutputType[P]>
        }
      >
    >


  export type OutboxEventSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    aggregateType?: boolean
    aggregateId?: boolean
    eventType?: boolean
    payload?: boolean
    occurredAt?: boolean
    publishedAt?: boolean
    attempts?: boolean
  }, ExtArgs["result"]["outboxEvent"]>

  export type OutboxEventSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    aggregateType?: boolean
    aggregateId?: boolean
    eventType?: boolean
    payload?: boolean
    occurredAt?: boolean
    publishedAt?: boolean
    attempts?: boolean
  }, ExtArgs["result"]["outboxEvent"]>

  export type OutboxEventSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    aggregateType?: boolean
    aggregateId?: boolean
    eventType?: boolean
    payload?: boolean
    occurredAt?: boolean
    publishedAt?: boolean
    attempts?: boolean
  }, ExtArgs["result"]["outboxEvent"]>

  export type OutboxEventSelectScalar = {
    id?: boolean
    aggregateType?: boolean
    aggregateId?: boolean
    eventType?: boolean
    payload?: boolean
    occurredAt?: boolean
    publishedAt?: boolean
    attempts?: boolean
  }

  export type OutboxEventOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "aggregateType" | "aggregateId" | "eventType" | "payload" | "occurredAt" | "publishedAt" | "attempts", ExtArgs["result"]["outboxEvent"]>

  export type $OutboxEventPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "OutboxEvent"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      id: string
      aggregateType: string
      aggregateId: string
      eventType: string
      payload: Prisma.JsonValue
      occurredAt: Date
      publishedAt: Date | null
      attempts: number
    }, ExtArgs["result"]["outboxEvent"]>
    composites: {}
  }

  type OutboxEventGetPayload<S extends boolean | null | undefined | OutboxEventDefaultArgs> = $Result.GetResult<Prisma.$OutboxEventPayload, S>

  type OutboxEventCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<OutboxEventFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: OutboxEventCountAggregateInputType | true
    }

  export interface OutboxEventDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['OutboxEvent'], meta: { name: 'OutboxEvent' } }
    /**
     * Find zero or one OutboxEvent that matches the filter.
     * @param {OutboxEventFindUniqueArgs} args - Arguments to find a OutboxEvent
     * @example
     * // Get one OutboxEvent
     * const outboxEvent = await prisma.outboxEvent.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends OutboxEventFindUniqueArgs>(args: SelectSubset<T, OutboxEventFindUniqueArgs<ExtArgs>>): Prisma__OutboxEventClient<$Result.GetResult<Prisma.$OutboxEventPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one OutboxEvent that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {OutboxEventFindUniqueOrThrowArgs} args - Arguments to find a OutboxEvent
     * @example
     * // Get one OutboxEvent
     * const outboxEvent = await prisma.outboxEvent.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends OutboxEventFindUniqueOrThrowArgs>(args: SelectSubset<T, OutboxEventFindUniqueOrThrowArgs<ExtArgs>>): Prisma__OutboxEventClient<$Result.GetResult<Prisma.$OutboxEventPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first OutboxEvent that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OutboxEventFindFirstArgs} args - Arguments to find a OutboxEvent
     * @example
     * // Get one OutboxEvent
     * const outboxEvent = await prisma.outboxEvent.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends OutboxEventFindFirstArgs>(args?: SelectSubset<T, OutboxEventFindFirstArgs<ExtArgs>>): Prisma__OutboxEventClient<$Result.GetResult<Prisma.$OutboxEventPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first OutboxEvent that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OutboxEventFindFirstOrThrowArgs} args - Arguments to find a OutboxEvent
     * @example
     * // Get one OutboxEvent
     * const outboxEvent = await prisma.outboxEvent.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends OutboxEventFindFirstOrThrowArgs>(args?: SelectSubset<T, OutboxEventFindFirstOrThrowArgs<ExtArgs>>): Prisma__OutboxEventClient<$Result.GetResult<Prisma.$OutboxEventPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more OutboxEvents that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OutboxEventFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all OutboxEvents
     * const outboxEvents = await prisma.outboxEvent.findMany()
     * 
     * // Get first 10 OutboxEvents
     * const outboxEvents = await prisma.outboxEvent.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const outboxEventWithIdOnly = await prisma.outboxEvent.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends OutboxEventFindManyArgs>(args?: SelectSubset<T, OutboxEventFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$OutboxEventPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a OutboxEvent.
     * @param {OutboxEventCreateArgs} args - Arguments to create a OutboxEvent.
     * @example
     * // Create one OutboxEvent
     * const OutboxEvent = await prisma.outboxEvent.create({
     *   data: {
     *     // ... data to create a OutboxEvent
     *   }
     * })
     * 
     */
    create<T extends OutboxEventCreateArgs>(args: SelectSubset<T, OutboxEventCreateArgs<ExtArgs>>): Prisma__OutboxEventClient<$Result.GetResult<Prisma.$OutboxEventPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many OutboxEvents.
     * @param {OutboxEventCreateManyArgs} args - Arguments to create many OutboxEvents.
     * @example
     * // Create many OutboxEvents
     * const outboxEvent = await prisma.outboxEvent.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends OutboxEventCreateManyArgs>(args?: SelectSubset<T, OutboxEventCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many OutboxEvents and returns the data saved in the database.
     * @param {OutboxEventCreateManyAndReturnArgs} args - Arguments to create many OutboxEvents.
     * @example
     * // Create many OutboxEvents
     * const outboxEvent = await prisma.outboxEvent.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many OutboxEvents and only return the `id`
     * const outboxEventWithIdOnly = await prisma.outboxEvent.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends OutboxEventCreateManyAndReturnArgs>(args?: SelectSubset<T, OutboxEventCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$OutboxEventPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a OutboxEvent.
     * @param {OutboxEventDeleteArgs} args - Arguments to delete one OutboxEvent.
     * @example
     * // Delete one OutboxEvent
     * const OutboxEvent = await prisma.outboxEvent.delete({
     *   where: {
     *     // ... filter to delete one OutboxEvent
     *   }
     * })
     * 
     */
    delete<T extends OutboxEventDeleteArgs>(args: SelectSubset<T, OutboxEventDeleteArgs<ExtArgs>>): Prisma__OutboxEventClient<$Result.GetResult<Prisma.$OutboxEventPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one OutboxEvent.
     * @param {OutboxEventUpdateArgs} args - Arguments to update one OutboxEvent.
     * @example
     * // Update one OutboxEvent
     * const outboxEvent = await prisma.outboxEvent.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends OutboxEventUpdateArgs>(args: SelectSubset<T, OutboxEventUpdateArgs<ExtArgs>>): Prisma__OutboxEventClient<$Result.GetResult<Prisma.$OutboxEventPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more OutboxEvents.
     * @param {OutboxEventDeleteManyArgs} args - Arguments to filter OutboxEvents to delete.
     * @example
     * // Delete a few OutboxEvents
     * const { count } = await prisma.outboxEvent.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends OutboxEventDeleteManyArgs>(args?: SelectSubset<T, OutboxEventDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more OutboxEvents.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OutboxEventUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many OutboxEvents
     * const outboxEvent = await prisma.outboxEvent.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends OutboxEventUpdateManyArgs>(args: SelectSubset<T, OutboxEventUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more OutboxEvents and returns the data updated in the database.
     * @param {OutboxEventUpdateManyAndReturnArgs} args - Arguments to update many OutboxEvents.
     * @example
     * // Update many OutboxEvents
     * const outboxEvent = await prisma.outboxEvent.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more OutboxEvents and only return the `id`
     * const outboxEventWithIdOnly = await prisma.outboxEvent.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends OutboxEventUpdateManyAndReturnArgs>(args: SelectSubset<T, OutboxEventUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$OutboxEventPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one OutboxEvent.
     * @param {OutboxEventUpsertArgs} args - Arguments to update or create a OutboxEvent.
     * @example
     * // Update or create a OutboxEvent
     * const outboxEvent = await prisma.outboxEvent.upsert({
     *   create: {
     *     // ... data to create a OutboxEvent
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the OutboxEvent we want to update
     *   }
     * })
     */
    upsert<T extends OutboxEventUpsertArgs>(args: SelectSubset<T, OutboxEventUpsertArgs<ExtArgs>>): Prisma__OutboxEventClient<$Result.GetResult<Prisma.$OutboxEventPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of OutboxEvents.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OutboxEventCountArgs} args - Arguments to filter OutboxEvents to count.
     * @example
     * // Count the number of OutboxEvents
     * const count = await prisma.outboxEvent.count({
     *   where: {
     *     // ... the filter for the OutboxEvents we want to count
     *   }
     * })
    **/
    count<T extends OutboxEventCountArgs>(
      args?: Subset<T, OutboxEventCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], OutboxEventCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a OutboxEvent.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OutboxEventAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends OutboxEventAggregateArgs>(args: Subset<T, OutboxEventAggregateArgs>): Prisma.PrismaPromise<GetOutboxEventAggregateType<T>>

    /**
     * Group by OutboxEvent.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OutboxEventGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends OutboxEventGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: OutboxEventGroupByArgs['orderBy'] }
        : { orderBy?: OutboxEventGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, OutboxEventGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetOutboxEventGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the OutboxEvent model
   */
  readonly fields: OutboxEventFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for OutboxEvent.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__OutboxEventClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the OutboxEvent model
   */
  interface OutboxEventFieldRefs {
    readonly id: FieldRef<"OutboxEvent", 'String'>
    readonly aggregateType: FieldRef<"OutboxEvent", 'String'>
    readonly aggregateId: FieldRef<"OutboxEvent", 'String'>
    readonly eventType: FieldRef<"OutboxEvent", 'String'>
    readonly payload: FieldRef<"OutboxEvent", 'Json'>
    readonly occurredAt: FieldRef<"OutboxEvent", 'DateTime'>
    readonly publishedAt: FieldRef<"OutboxEvent", 'DateTime'>
    readonly attempts: FieldRef<"OutboxEvent", 'Int'>
  }
    

  // Custom InputTypes
  /**
   * OutboxEvent findUnique
   */
  export type OutboxEventFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OutboxEvent
     */
    select?: OutboxEventSelect<ExtArgs> | null
    /**
     * Omit specific fields from the OutboxEvent
     */
    omit?: OutboxEventOmit<ExtArgs> | null
    /**
     * Filter, which OutboxEvent to fetch.
     */
    where: OutboxEventWhereUniqueInput
  }

  /**
   * OutboxEvent findUniqueOrThrow
   */
  export type OutboxEventFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OutboxEvent
     */
    select?: OutboxEventSelect<ExtArgs> | null
    /**
     * Omit specific fields from the OutboxEvent
     */
    omit?: OutboxEventOmit<ExtArgs> | null
    /**
     * Filter, which OutboxEvent to fetch.
     */
    where: OutboxEventWhereUniqueInput
  }

  /**
   * OutboxEvent findFirst
   */
  export type OutboxEventFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OutboxEvent
     */
    select?: OutboxEventSelect<ExtArgs> | null
    /**
     * Omit specific fields from the OutboxEvent
     */
    omit?: OutboxEventOmit<ExtArgs> | null
    /**
     * Filter, which OutboxEvent to fetch.
     */
    where?: OutboxEventWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of OutboxEvents to fetch.
     */
    orderBy?: OutboxEventOrderByWithRelationInput | OutboxEventOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for OutboxEvents.
     */
    cursor?: OutboxEventWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` OutboxEvents from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` OutboxEvents.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of OutboxEvents.
     */
    distinct?: OutboxEventScalarFieldEnum | OutboxEventScalarFieldEnum[]
  }

  /**
   * OutboxEvent findFirstOrThrow
   */
  export type OutboxEventFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OutboxEvent
     */
    select?: OutboxEventSelect<ExtArgs> | null
    /**
     * Omit specific fields from the OutboxEvent
     */
    omit?: OutboxEventOmit<ExtArgs> | null
    /**
     * Filter, which OutboxEvent to fetch.
     */
    where?: OutboxEventWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of OutboxEvents to fetch.
     */
    orderBy?: OutboxEventOrderByWithRelationInput | OutboxEventOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for OutboxEvents.
     */
    cursor?: OutboxEventWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` OutboxEvents from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` OutboxEvents.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of OutboxEvents.
     */
    distinct?: OutboxEventScalarFieldEnum | OutboxEventScalarFieldEnum[]
  }

  /**
   * OutboxEvent findMany
   */
  export type OutboxEventFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OutboxEvent
     */
    select?: OutboxEventSelect<ExtArgs> | null
    /**
     * Omit specific fields from the OutboxEvent
     */
    omit?: OutboxEventOmit<ExtArgs> | null
    /**
     * Filter, which OutboxEvents to fetch.
     */
    where?: OutboxEventWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of OutboxEvents to fetch.
     */
    orderBy?: OutboxEventOrderByWithRelationInput | OutboxEventOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing OutboxEvents.
     */
    cursor?: OutboxEventWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` OutboxEvents from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` OutboxEvents.
     */
    skip?: number
    distinct?: OutboxEventScalarFieldEnum | OutboxEventScalarFieldEnum[]
  }

  /**
   * OutboxEvent create
   */
  export type OutboxEventCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OutboxEvent
     */
    select?: OutboxEventSelect<ExtArgs> | null
    /**
     * Omit specific fields from the OutboxEvent
     */
    omit?: OutboxEventOmit<ExtArgs> | null
    /**
     * The data needed to create a OutboxEvent.
     */
    data: XOR<OutboxEventCreateInput, OutboxEventUncheckedCreateInput>
  }

  /**
   * OutboxEvent createMany
   */
  export type OutboxEventCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many OutboxEvents.
     */
    data: OutboxEventCreateManyInput | OutboxEventCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * OutboxEvent createManyAndReturn
   */
  export type OutboxEventCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OutboxEvent
     */
    select?: OutboxEventSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the OutboxEvent
     */
    omit?: OutboxEventOmit<ExtArgs> | null
    /**
     * The data used to create many OutboxEvents.
     */
    data: OutboxEventCreateManyInput | OutboxEventCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * OutboxEvent update
   */
  export type OutboxEventUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OutboxEvent
     */
    select?: OutboxEventSelect<ExtArgs> | null
    /**
     * Omit specific fields from the OutboxEvent
     */
    omit?: OutboxEventOmit<ExtArgs> | null
    /**
     * The data needed to update a OutboxEvent.
     */
    data: XOR<OutboxEventUpdateInput, OutboxEventUncheckedUpdateInput>
    /**
     * Choose, which OutboxEvent to update.
     */
    where: OutboxEventWhereUniqueInput
  }

  /**
   * OutboxEvent updateMany
   */
  export type OutboxEventUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update OutboxEvents.
     */
    data: XOR<OutboxEventUpdateManyMutationInput, OutboxEventUncheckedUpdateManyInput>
    /**
     * Filter which OutboxEvents to update
     */
    where?: OutboxEventWhereInput
    /**
     * Limit how many OutboxEvents to update.
     */
    limit?: number
  }

  /**
   * OutboxEvent updateManyAndReturn
   */
  export type OutboxEventUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OutboxEvent
     */
    select?: OutboxEventSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the OutboxEvent
     */
    omit?: OutboxEventOmit<ExtArgs> | null
    /**
     * The data used to update OutboxEvents.
     */
    data: XOR<OutboxEventUpdateManyMutationInput, OutboxEventUncheckedUpdateManyInput>
    /**
     * Filter which OutboxEvents to update
     */
    where?: OutboxEventWhereInput
    /**
     * Limit how many OutboxEvents to update.
     */
    limit?: number
  }

  /**
   * OutboxEvent upsert
   */
  export type OutboxEventUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OutboxEvent
     */
    select?: OutboxEventSelect<ExtArgs> | null
    /**
     * Omit specific fields from the OutboxEvent
     */
    omit?: OutboxEventOmit<ExtArgs> | null
    /**
     * The filter to search for the OutboxEvent to update in case it exists.
     */
    where: OutboxEventWhereUniqueInput
    /**
     * In case the OutboxEvent found by the `where` argument doesn't exist, create a new OutboxEvent with this data.
     */
    create: XOR<OutboxEventCreateInput, OutboxEventUncheckedCreateInput>
    /**
     * In case the OutboxEvent was found with the provided `where` argument, update it with this data.
     */
    update: XOR<OutboxEventUpdateInput, OutboxEventUncheckedUpdateInput>
  }

  /**
   * OutboxEvent delete
   */
  export type OutboxEventDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OutboxEvent
     */
    select?: OutboxEventSelect<ExtArgs> | null
    /**
     * Omit specific fields from the OutboxEvent
     */
    omit?: OutboxEventOmit<ExtArgs> | null
    /**
     * Filter which OutboxEvent to delete.
     */
    where: OutboxEventWhereUniqueInput
  }

  /**
   * OutboxEvent deleteMany
   */
  export type OutboxEventDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which OutboxEvents to delete
     */
    where?: OutboxEventWhereInput
    /**
     * Limit how many OutboxEvents to delete.
     */
    limit?: number
  }

  /**
   * OutboxEvent without action
   */
  export type OutboxEventDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OutboxEvent
     */
    select?: OutboxEventSelect<ExtArgs> | null
    /**
     * Omit specific fields from the OutboxEvent
     */
    omit?: OutboxEventOmit<ExtArgs> | null
  }


  /**
   * Enums
   */

  export const TransactionIsolationLevel: {
    ReadUncommitted: 'ReadUncommitted',
    ReadCommitted: 'ReadCommitted',
    RepeatableRead: 'RepeatableRead',
    Serializable: 'Serializable'
  };

  export type TransactionIsolationLevel = (typeof TransactionIsolationLevel)[keyof typeof TransactionIsolationLevel]


  export const ZoneScalarFieldEnum: {
    id: 'id',
    placeId: 'placeId',
    nameTe: 'nameTe',
    nameEn: 'nameEn',
    usableAreaSqm: 'usableAreaSqm',
    jurisdictionCode: 'jurisdictionCode',
    version: 'version',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type ZoneScalarFieldEnum = (typeof ZoneScalarFieldEnum)[keyof typeof ZoneScalarFieldEnum]


  export const CrowdObservationScalarFieldEnum: {
    id: 'id',
    zoneId: 'zoneId',
    densityPerSqm: 'densityPerSqm',
    inflowPerMinute: 'inflowPerMinute',
    outflowPerMinute: 'outflowPerMinute',
    confidence: 'confidence',
    freshnessSeconds: 'freshnessSeconds',
    observedAt: 'observedAt',
    sourceDeviceId: 'sourceDeviceId',
    createdAt: 'createdAt'
  };

  export type CrowdObservationScalarFieldEnum = (typeof CrowdObservationScalarFieldEnum)[keyof typeof CrowdObservationScalarFieldEnum]


  export const CrowdActionApprovalScalarFieldEnum: {
    id: 'id',
    zoneId: 'zoneId',
    action: 'action',
    reason: 'reason',
    actorSubject: 'actorSubject',
    actorRoles: 'actorRoles',
    expectedVersion: 'expectedVersion',
    approvedAt: 'approvedAt',
    previousHash: 'previousHash',
    eventHash: 'eventHash'
  };

  export type CrowdActionApprovalScalarFieldEnum = (typeof CrowdActionApprovalScalarFieldEnum)[keyof typeof CrowdActionApprovalScalarFieldEnum]


  export const OutboxEventScalarFieldEnum: {
    id: 'id',
    aggregateType: 'aggregateType',
    aggregateId: 'aggregateId',
    eventType: 'eventType',
    payload: 'payload',
    occurredAt: 'occurredAt',
    publishedAt: 'publishedAt',
    attempts: 'attempts'
  };

  export type OutboxEventScalarFieldEnum = (typeof OutboxEventScalarFieldEnum)[keyof typeof OutboxEventScalarFieldEnum]


  export const SortOrder: {
    asc: 'asc',
    desc: 'desc'
  };

  export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder]


  export const JsonNullValueInput: {
    JsonNull: typeof JsonNull
  };

  export type JsonNullValueInput = (typeof JsonNullValueInput)[keyof typeof JsonNullValueInput]


  export const QueryMode: {
    default: 'default',
    insensitive: 'insensitive'
  };

  export type QueryMode = (typeof QueryMode)[keyof typeof QueryMode]


  export const NullsOrder: {
    first: 'first',
    last: 'last'
  };

  export type NullsOrder = (typeof NullsOrder)[keyof typeof NullsOrder]


  export const JsonNullValueFilter: {
    DbNull: typeof DbNull,
    JsonNull: typeof JsonNull,
    AnyNull: typeof AnyNull
  };

  export type JsonNullValueFilter = (typeof JsonNullValueFilter)[keyof typeof JsonNullValueFilter]


  /**
   * Field references
   */


  /**
   * Reference to a field of type 'String'
   */
  export type StringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String'>
    


  /**
   * Reference to a field of type 'String[]'
   */
  export type ListStringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String[]'>
    


  /**
   * Reference to a field of type 'Float'
   */
  export type FloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float'>
    


  /**
   * Reference to a field of type 'Float[]'
   */
  export type ListFloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float[]'>
    


  /**
   * Reference to a field of type 'Int'
   */
  export type IntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int'>
    


  /**
   * Reference to a field of type 'Int[]'
   */
  export type ListIntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int[]'>
    


  /**
   * Reference to a field of type 'DateTime'
   */
  export type DateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime'>
    


  /**
   * Reference to a field of type 'DateTime[]'
   */
  export type ListDateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime[]'>
    


  /**
   * Reference to a field of type 'Json'
   */
  export type JsonFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Json'>
    


  /**
   * Reference to a field of type 'QueryMode'
   */
  export type EnumQueryModeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'QueryMode'>
    
  /**
   * Deep Input Types
   */


  export type ZoneWhereInput = {
    AND?: ZoneWhereInput | ZoneWhereInput[]
    OR?: ZoneWhereInput[]
    NOT?: ZoneWhereInput | ZoneWhereInput[]
    id?: StringFilter<"Zone"> | string
    placeId?: StringFilter<"Zone"> | string
    nameTe?: StringFilter<"Zone"> | string
    nameEn?: StringFilter<"Zone"> | string
    usableAreaSqm?: FloatFilter<"Zone"> | number
    jurisdictionCode?: StringFilter<"Zone"> | string
    version?: IntFilter<"Zone"> | number
    createdAt?: DateTimeFilter<"Zone"> | Date | string
    updatedAt?: DateTimeFilter<"Zone"> | Date | string
    observations?: CrowdObservationListRelationFilter
    approvals?: CrowdActionApprovalListRelationFilter
  }

  export type ZoneOrderByWithRelationInput = {
    id?: SortOrder
    placeId?: SortOrder
    nameTe?: SortOrder
    nameEn?: SortOrder
    usableAreaSqm?: SortOrder
    jurisdictionCode?: SortOrder
    version?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    observations?: CrowdObservationOrderByRelationAggregateInput
    approvals?: CrowdActionApprovalOrderByRelationAggregateInput
  }

  export type ZoneWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    placeId?: string
    AND?: ZoneWhereInput | ZoneWhereInput[]
    OR?: ZoneWhereInput[]
    NOT?: ZoneWhereInput | ZoneWhereInput[]
    nameTe?: StringFilter<"Zone"> | string
    nameEn?: StringFilter<"Zone"> | string
    usableAreaSqm?: FloatFilter<"Zone"> | number
    jurisdictionCode?: StringFilter<"Zone"> | string
    version?: IntFilter<"Zone"> | number
    createdAt?: DateTimeFilter<"Zone"> | Date | string
    updatedAt?: DateTimeFilter<"Zone"> | Date | string
    observations?: CrowdObservationListRelationFilter
    approvals?: CrowdActionApprovalListRelationFilter
  }, "id" | "placeId">

  export type ZoneOrderByWithAggregationInput = {
    id?: SortOrder
    placeId?: SortOrder
    nameTe?: SortOrder
    nameEn?: SortOrder
    usableAreaSqm?: SortOrder
    jurisdictionCode?: SortOrder
    version?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: ZoneCountOrderByAggregateInput
    _avg?: ZoneAvgOrderByAggregateInput
    _max?: ZoneMaxOrderByAggregateInput
    _min?: ZoneMinOrderByAggregateInput
    _sum?: ZoneSumOrderByAggregateInput
  }

  export type ZoneScalarWhereWithAggregatesInput = {
    AND?: ZoneScalarWhereWithAggregatesInput | ZoneScalarWhereWithAggregatesInput[]
    OR?: ZoneScalarWhereWithAggregatesInput[]
    NOT?: ZoneScalarWhereWithAggregatesInput | ZoneScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Zone"> | string
    placeId?: StringWithAggregatesFilter<"Zone"> | string
    nameTe?: StringWithAggregatesFilter<"Zone"> | string
    nameEn?: StringWithAggregatesFilter<"Zone"> | string
    usableAreaSqm?: FloatWithAggregatesFilter<"Zone"> | number
    jurisdictionCode?: StringWithAggregatesFilter<"Zone"> | string
    version?: IntWithAggregatesFilter<"Zone"> | number
    createdAt?: DateTimeWithAggregatesFilter<"Zone"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"Zone"> | Date | string
  }

  export type CrowdObservationWhereInput = {
    AND?: CrowdObservationWhereInput | CrowdObservationWhereInput[]
    OR?: CrowdObservationWhereInput[]
    NOT?: CrowdObservationWhereInput | CrowdObservationWhereInput[]
    id?: StringFilter<"CrowdObservation"> | string
    zoneId?: StringFilter<"CrowdObservation"> | string
    densityPerSqm?: FloatFilter<"CrowdObservation"> | number
    inflowPerMinute?: IntFilter<"CrowdObservation"> | number
    outflowPerMinute?: IntFilter<"CrowdObservation"> | number
    confidence?: FloatFilter<"CrowdObservation"> | number
    freshnessSeconds?: IntFilter<"CrowdObservation"> | number
    observedAt?: DateTimeFilter<"CrowdObservation"> | Date | string
    sourceDeviceId?: StringFilter<"CrowdObservation"> | string
    createdAt?: DateTimeFilter<"CrowdObservation"> | Date | string
    zone?: XOR<ZoneScalarRelationFilter, ZoneWhereInput>
  }

  export type CrowdObservationOrderByWithRelationInput = {
    id?: SortOrder
    zoneId?: SortOrder
    densityPerSqm?: SortOrder
    inflowPerMinute?: SortOrder
    outflowPerMinute?: SortOrder
    confidence?: SortOrder
    freshnessSeconds?: SortOrder
    observedAt?: SortOrder
    sourceDeviceId?: SortOrder
    createdAt?: SortOrder
    zone?: ZoneOrderByWithRelationInput
  }

  export type CrowdObservationWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: CrowdObservationWhereInput | CrowdObservationWhereInput[]
    OR?: CrowdObservationWhereInput[]
    NOT?: CrowdObservationWhereInput | CrowdObservationWhereInput[]
    zoneId?: StringFilter<"CrowdObservation"> | string
    densityPerSqm?: FloatFilter<"CrowdObservation"> | number
    inflowPerMinute?: IntFilter<"CrowdObservation"> | number
    outflowPerMinute?: IntFilter<"CrowdObservation"> | number
    confidence?: FloatFilter<"CrowdObservation"> | number
    freshnessSeconds?: IntFilter<"CrowdObservation"> | number
    observedAt?: DateTimeFilter<"CrowdObservation"> | Date | string
    sourceDeviceId?: StringFilter<"CrowdObservation"> | string
    createdAt?: DateTimeFilter<"CrowdObservation"> | Date | string
    zone?: XOR<ZoneScalarRelationFilter, ZoneWhereInput>
  }, "id">

  export type CrowdObservationOrderByWithAggregationInput = {
    id?: SortOrder
    zoneId?: SortOrder
    densityPerSqm?: SortOrder
    inflowPerMinute?: SortOrder
    outflowPerMinute?: SortOrder
    confidence?: SortOrder
    freshnessSeconds?: SortOrder
    observedAt?: SortOrder
    sourceDeviceId?: SortOrder
    createdAt?: SortOrder
    _count?: CrowdObservationCountOrderByAggregateInput
    _avg?: CrowdObservationAvgOrderByAggregateInput
    _max?: CrowdObservationMaxOrderByAggregateInput
    _min?: CrowdObservationMinOrderByAggregateInput
    _sum?: CrowdObservationSumOrderByAggregateInput
  }

  export type CrowdObservationScalarWhereWithAggregatesInput = {
    AND?: CrowdObservationScalarWhereWithAggregatesInput | CrowdObservationScalarWhereWithAggregatesInput[]
    OR?: CrowdObservationScalarWhereWithAggregatesInput[]
    NOT?: CrowdObservationScalarWhereWithAggregatesInput | CrowdObservationScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"CrowdObservation"> | string
    zoneId?: StringWithAggregatesFilter<"CrowdObservation"> | string
    densityPerSqm?: FloatWithAggregatesFilter<"CrowdObservation"> | number
    inflowPerMinute?: IntWithAggregatesFilter<"CrowdObservation"> | number
    outflowPerMinute?: IntWithAggregatesFilter<"CrowdObservation"> | number
    confidence?: FloatWithAggregatesFilter<"CrowdObservation"> | number
    freshnessSeconds?: IntWithAggregatesFilter<"CrowdObservation"> | number
    observedAt?: DateTimeWithAggregatesFilter<"CrowdObservation"> | Date | string
    sourceDeviceId?: StringWithAggregatesFilter<"CrowdObservation"> | string
    createdAt?: DateTimeWithAggregatesFilter<"CrowdObservation"> | Date | string
  }

  export type CrowdActionApprovalWhereInput = {
    AND?: CrowdActionApprovalWhereInput | CrowdActionApprovalWhereInput[]
    OR?: CrowdActionApprovalWhereInput[]
    NOT?: CrowdActionApprovalWhereInput | CrowdActionApprovalWhereInput[]
    id?: StringFilter<"CrowdActionApproval"> | string
    zoneId?: StringFilter<"CrowdActionApproval"> | string
    action?: StringFilter<"CrowdActionApproval"> | string
    reason?: StringFilter<"CrowdActionApproval"> | string
    actorSubject?: StringFilter<"CrowdActionApproval"> | string
    actorRoles?: StringNullableListFilter<"CrowdActionApproval">
    expectedVersion?: IntFilter<"CrowdActionApproval"> | number
    approvedAt?: DateTimeFilter<"CrowdActionApproval"> | Date | string
    previousHash?: StringNullableFilter<"CrowdActionApproval"> | string | null
    eventHash?: StringFilter<"CrowdActionApproval"> | string
    zone?: XOR<ZoneScalarRelationFilter, ZoneWhereInput>
  }

  export type CrowdActionApprovalOrderByWithRelationInput = {
    id?: SortOrder
    zoneId?: SortOrder
    action?: SortOrder
    reason?: SortOrder
    actorSubject?: SortOrder
    actorRoles?: SortOrder
    expectedVersion?: SortOrder
    approvedAt?: SortOrder
    previousHash?: SortOrderInput | SortOrder
    eventHash?: SortOrder
    zone?: ZoneOrderByWithRelationInput
  }

  export type CrowdActionApprovalWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: CrowdActionApprovalWhereInput | CrowdActionApprovalWhereInput[]
    OR?: CrowdActionApprovalWhereInput[]
    NOT?: CrowdActionApprovalWhereInput | CrowdActionApprovalWhereInput[]
    zoneId?: StringFilter<"CrowdActionApproval"> | string
    action?: StringFilter<"CrowdActionApproval"> | string
    reason?: StringFilter<"CrowdActionApproval"> | string
    actorSubject?: StringFilter<"CrowdActionApproval"> | string
    actorRoles?: StringNullableListFilter<"CrowdActionApproval">
    expectedVersion?: IntFilter<"CrowdActionApproval"> | number
    approvedAt?: DateTimeFilter<"CrowdActionApproval"> | Date | string
    previousHash?: StringNullableFilter<"CrowdActionApproval"> | string | null
    eventHash?: StringFilter<"CrowdActionApproval"> | string
    zone?: XOR<ZoneScalarRelationFilter, ZoneWhereInput>
  }, "id">

  export type CrowdActionApprovalOrderByWithAggregationInput = {
    id?: SortOrder
    zoneId?: SortOrder
    action?: SortOrder
    reason?: SortOrder
    actorSubject?: SortOrder
    actorRoles?: SortOrder
    expectedVersion?: SortOrder
    approvedAt?: SortOrder
    previousHash?: SortOrderInput | SortOrder
    eventHash?: SortOrder
    _count?: CrowdActionApprovalCountOrderByAggregateInput
    _avg?: CrowdActionApprovalAvgOrderByAggregateInput
    _max?: CrowdActionApprovalMaxOrderByAggregateInput
    _min?: CrowdActionApprovalMinOrderByAggregateInput
    _sum?: CrowdActionApprovalSumOrderByAggregateInput
  }

  export type CrowdActionApprovalScalarWhereWithAggregatesInput = {
    AND?: CrowdActionApprovalScalarWhereWithAggregatesInput | CrowdActionApprovalScalarWhereWithAggregatesInput[]
    OR?: CrowdActionApprovalScalarWhereWithAggregatesInput[]
    NOT?: CrowdActionApprovalScalarWhereWithAggregatesInput | CrowdActionApprovalScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"CrowdActionApproval"> | string
    zoneId?: StringWithAggregatesFilter<"CrowdActionApproval"> | string
    action?: StringWithAggregatesFilter<"CrowdActionApproval"> | string
    reason?: StringWithAggregatesFilter<"CrowdActionApproval"> | string
    actorSubject?: StringWithAggregatesFilter<"CrowdActionApproval"> | string
    actorRoles?: StringNullableListFilter<"CrowdActionApproval">
    expectedVersion?: IntWithAggregatesFilter<"CrowdActionApproval"> | number
    approvedAt?: DateTimeWithAggregatesFilter<"CrowdActionApproval"> | Date | string
    previousHash?: StringNullableWithAggregatesFilter<"CrowdActionApproval"> | string | null
    eventHash?: StringWithAggregatesFilter<"CrowdActionApproval"> | string
  }

  export type OutboxEventWhereInput = {
    AND?: OutboxEventWhereInput | OutboxEventWhereInput[]
    OR?: OutboxEventWhereInput[]
    NOT?: OutboxEventWhereInput | OutboxEventWhereInput[]
    id?: StringFilter<"OutboxEvent"> | string
    aggregateType?: StringFilter<"OutboxEvent"> | string
    aggregateId?: StringFilter<"OutboxEvent"> | string
    eventType?: StringFilter<"OutboxEvent"> | string
    payload?: JsonFilter<"OutboxEvent">
    occurredAt?: DateTimeFilter<"OutboxEvent"> | Date | string
    publishedAt?: DateTimeNullableFilter<"OutboxEvent"> | Date | string | null
    attempts?: IntFilter<"OutboxEvent"> | number
  }

  export type OutboxEventOrderByWithRelationInput = {
    id?: SortOrder
    aggregateType?: SortOrder
    aggregateId?: SortOrder
    eventType?: SortOrder
    payload?: SortOrder
    occurredAt?: SortOrder
    publishedAt?: SortOrderInput | SortOrder
    attempts?: SortOrder
  }

  export type OutboxEventWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: OutboxEventWhereInput | OutboxEventWhereInput[]
    OR?: OutboxEventWhereInput[]
    NOT?: OutboxEventWhereInput | OutboxEventWhereInput[]
    aggregateType?: StringFilter<"OutboxEvent"> | string
    aggregateId?: StringFilter<"OutboxEvent"> | string
    eventType?: StringFilter<"OutboxEvent"> | string
    payload?: JsonFilter<"OutboxEvent">
    occurredAt?: DateTimeFilter<"OutboxEvent"> | Date | string
    publishedAt?: DateTimeNullableFilter<"OutboxEvent"> | Date | string | null
    attempts?: IntFilter<"OutboxEvent"> | number
  }, "id">

  export type OutboxEventOrderByWithAggregationInput = {
    id?: SortOrder
    aggregateType?: SortOrder
    aggregateId?: SortOrder
    eventType?: SortOrder
    payload?: SortOrder
    occurredAt?: SortOrder
    publishedAt?: SortOrderInput | SortOrder
    attempts?: SortOrder
    _count?: OutboxEventCountOrderByAggregateInput
    _avg?: OutboxEventAvgOrderByAggregateInput
    _max?: OutboxEventMaxOrderByAggregateInput
    _min?: OutboxEventMinOrderByAggregateInput
    _sum?: OutboxEventSumOrderByAggregateInput
  }

  export type OutboxEventScalarWhereWithAggregatesInput = {
    AND?: OutboxEventScalarWhereWithAggregatesInput | OutboxEventScalarWhereWithAggregatesInput[]
    OR?: OutboxEventScalarWhereWithAggregatesInput[]
    NOT?: OutboxEventScalarWhereWithAggregatesInput | OutboxEventScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"OutboxEvent"> | string
    aggregateType?: StringWithAggregatesFilter<"OutboxEvent"> | string
    aggregateId?: StringWithAggregatesFilter<"OutboxEvent"> | string
    eventType?: StringWithAggregatesFilter<"OutboxEvent"> | string
    payload?: JsonWithAggregatesFilter<"OutboxEvent">
    occurredAt?: DateTimeWithAggregatesFilter<"OutboxEvent"> | Date | string
    publishedAt?: DateTimeNullableWithAggregatesFilter<"OutboxEvent"> | Date | string | null
    attempts?: IntWithAggregatesFilter<"OutboxEvent"> | number
  }

  export type ZoneCreateInput = {
    id: string
    placeId: string
    nameTe: string
    nameEn: string
    usableAreaSqm: number
    jurisdictionCode: string
    version?: number
    createdAt?: Date | string
    updatedAt?: Date | string
    observations?: CrowdObservationCreateNestedManyWithoutZoneInput
    approvals?: CrowdActionApprovalCreateNestedManyWithoutZoneInput
  }

  export type ZoneUncheckedCreateInput = {
    id: string
    placeId: string
    nameTe: string
    nameEn: string
    usableAreaSqm: number
    jurisdictionCode: string
    version?: number
    createdAt?: Date | string
    updatedAt?: Date | string
    observations?: CrowdObservationUncheckedCreateNestedManyWithoutZoneInput
    approvals?: CrowdActionApprovalUncheckedCreateNestedManyWithoutZoneInput
  }

  export type ZoneUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    placeId?: StringFieldUpdateOperationsInput | string
    nameTe?: StringFieldUpdateOperationsInput | string
    nameEn?: StringFieldUpdateOperationsInput | string
    usableAreaSqm?: FloatFieldUpdateOperationsInput | number
    jurisdictionCode?: StringFieldUpdateOperationsInput | string
    version?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    observations?: CrowdObservationUpdateManyWithoutZoneNestedInput
    approvals?: CrowdActionApprovalUpdateManyWithoutZoneNestedInput
  }

  export type ZoneUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    placeId?: StringFieldUpdateOperationsInput | string
    nameTe?: StringFieldUpdateOperationsInput | string
    nameEn?: StringFieldUpdateOperationsInput | string
    usableAreaSqm?: FloatFieldUpdateOperationsInput | number
    jurisdictionCode?: StringFieldUpdateOperationsInput | string
    version?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    observations?: CrowdObservationUncheckedUpdateManyWithoutZoneNestedInput
    approvals?: CrowdActionApprovalUncheckedUpdateManyWithoutZoneNestedInput
  }

  export type ZoneCreateManyInput = {
    id: string
    placeId: string
    nameTe: string
    nameEn: string
    usableAreaSqm: number
    jurisdictionCode: string
    version?: number
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type ZoneUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    placeId?: StringFieldUpdateOperationsInput | string
    nameTe?: StringFieldUpdateOperationsInput | string
    nameEn?: StringFieldUpdateOperationsInput | string
    usableAreaSqm?: FloatFieldUpdateOperationsInput | number
    jurisdictionCode?: StringFieldUpdateOperationsInput | string
    version?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ZoneUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    placeId?: StringFieldUpdateOperationsInput | string
    nameTe?: StringFieldUpdateOperationsInput | string
    nameEn?: StringFieldUpdateOperationsInput | string
    usableAreaSqm?: FloatFieldUpdateOperationsInput | number
    jurisdictionCode?: StringFieldUpdateOperationsInput | string
    version?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type CrowdObservationCreateInput = {
    id?: string
    densityPerSqm: number
    inflowPerMinute: number
    outflowPerMinute: number
    confidence: number
    freshnessSeconds: number
    observedAt: Date | string
    sourceDeviceId: string
    createdAt?: Date | string
    zone: ZoneCreateNestedOneWithoutObservationsInput
  }

  export type CrowdObservationUncheckedCreateInput = {
    id?: string
    zoneId: string
    densityPerSqm: number
    inflowPerMinute: number
    outflowPerMinute: number
    confidence: number
    freshnessSeconds: number
    observedAt: Date | string
    sourceDeviceId: string
    createdAt?: Date | string
  }

  export type CrowdObservationUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    densityPerSqm?: FloatFieldUpdateOperationsInput | number
    inflowPerMinute?: IntFieldUpdateOperationsInput | number
    outflowPerMinute?: IntFieldUpdateOperationsInput | number
    confidence?: FloatFieldUpdateOperationsInput | number
    freshnessSeconds?: IntFieldUpdateOperationsInput | number
    observedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    sourceDeviceId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    zone?: ZoneUpdateOneRequiredWithoutObservationsNestedInput
  }

  export type CrowdObservationUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    zoneId?: StringFieldUpdateOperationsInput | string
    densityPerSqm?: FloatFieldUpdateOperationsInput | number
    inflowPerMinute?: IntFieldUpdateOperationsInput | number
    outflowPerMinute?: IntFieldUpdateOperationsInput | number
    confidence?: FloatFieldUpdateOperationsInput | number
    freshnessSeconds?: IntFieldUpdateOperationsInput | number
    observedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    sourceDeviceId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type CrowdObservationCreateManyInput = {
    id?: string
    zoneId: string
    densityPerSqm: number
    inflowPerMinute: number
    outflowPerMinute: number
    confidence: number
    freshnessSeconds: number
    observedAt: Date | string
    sourceDeviceId: string
    createdAt?: Date | string
  }

  export type CrowdObservationUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    densityPerSqm?: FloatFieldUpdateOperationsInput | number
    inflowPerMinute?: IntFieldUpdateOperationsInput | number
    outflowPerMinute?: IntFieldUpdateOperationsInput | number
    confidence?: FloatFieldUpdateOperationsInput | number
    freshnessSeconds?: IntFieldUpdateOperationsInput | number
    observedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    sourceDeviceId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type CrowdObservationUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    zoneId?: StringFieldUpdateOperationsInput | string
    densityPerSqm?: FloatFieldUpdateOperationsInput | number
    inflowPerMinute?: IntFieldUpdateOperationsInput | number
    outflowPerMinute?: IntFieldUpdateOperationsInput | number
    confidence?: FloatFieldUpdateOperationsInput | number
    freshnessSeconds?: IntFieldUpdateOperationsInput | number
    observedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    sourceDeviceId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type CrowdActionApprovalCreateInput = {
    id?: string
    action: string
    reason: string
    actorSubject: string
    actorRoles?: CrowdActionApprovalCreateactorRolesInput | string[]
    expectedVersion: number
    approvedAt?: Date | string
    previousHash?: string | null
    eventHash: string
    zone: ZoneCreateNestedOneWithoutApprovalsInput
  }

  export type CrowdActionApprovalUncheckedCreateInput = {
    id?: string
    zoneId: string
    action: string
    reason: string
    actorSubject: string
    actorRoles?: CrowdActionApprovalCreateactorRolesInput | string[]
    expectedVersion: number
    approvedAt?: Date | string
    previousHash?: string | null
    eventHash: string
  }

  export type CrowdActionApprovalUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    action?: StringFieldUpdateOperationsInput | string
    reason?: StringFieldUpdateOperationsInput | string
    actorSubject?: StringFieldUpdateOperationsInput | string
    actorRoles?: CrowdActionApprovalUpdateactorRolesInput | string[]
    expectedVersion?: IntFieldUpdateOperationsInput | number
    approvedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    previousHash?: NullableStringFieldUpdateOperationsInput | string | null
    eventHash?: StringFieldUpdateOperationsInput | string
    zone?: ZoneUpdateOneRequiredWithoutApprovalsNestedInput
  }

  export type CrowdActionApprovalUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    zoneId?: StringFieldUpdateOperationsInput | string
    action?: StringFieldUpdateOperationsInput | string
    reason?: StringFieldUpdateOperationsInput | string
    actorSubject?: StringFieldUpdateOperationsInput | string
    actorRoles?: CrowdActionApprovalUpdateactorRolesInput | string[]
    expectedVersion?: IntFieldUpdateOperationsInput | number
    approvedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    previousHash?: NullableStringFieldUpdateOperationsInput | string | null
    eventHash?: StringFieldUpdateOperationsInput | string
  }

  export type CrowdActionApprovalCreateManyInput = {
    id?: string
    zoneId: string
    action: string
    reason: string
    actorSubject: string
    actorRoles?: CrowdActionApprovalCreateactorRolesInput | string[]
    expectedVersion: number
    approvedAt?: Date | string
    previousHash?: string | null
    eventHash: string
  }

  export type CrowdActionApprovalUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    action?: StringFieldUpdateOperationsInput | string
    reason?: StringFieldUpdateOperationsInput | string
    actorSubject?: StringFieldUpdateOperationsInput | string
    actorRoles?: CrowdActionApprovalUpdateactorRolesInput | string[]
    expectedVersion?: IntFieldUpdateOperationsInput | number
    approvedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    previousHash?: NullableStringFieldUpdateOperationsInput | string | null
    eventHash?: StringFieldUpdateOperationsInput | string
  }

  export type CrowdActionApprovalUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    zoneId?: StringFieldUpdateOperationsInput | string
    action?: StringFieldUpdateOperationsInput | string
    reason?: StringFieldUpdateOperationsInput | string
    actorSubject?: StringFieldUpdateOperationsInput | string
    actorRoles?: CrowdActionApprovalUpdateactorRolesInput | string[]
    expectedVersion?: IntFieldUpdateOperationsInput | number
    approvedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    previousHash?: NullableStringFieldUpdateOperationsInput | string | null
    eventHash?: StringFieldUpdateOperationsInput | string
  }

  export type OutboxEventCreateInput = {
    id?: string
    aggregateType: string
    aggregateId: string
    eventType: string
    payload: JsonNullValueInput | InputJsonValue
    occurredAt?: Date | string
    publishedAt?: Date | string | null
    attempts?: number
  }

  export type OutboxEventUncheckedCreateInput = {
    id?: string
    aggregateType: string
    aggregateId: string
    eventType: string
    payload: JsonNullValueInput | InputJsonValue
    occurredAt?: Date | string
    publishedAt?: Date | string | null
    attempts?: number
  }

  export type OutboxEventUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    aggregateType?: StringFieldUpdateOperationsInput | string
    aggregateId?: StringFieldUpdateOperationsInput | string
    eventType?: StringFieldUpdateOperationsInput | string
    payload?: JsonNullValueInput | InputJsonValue
    occurredAt?: DateTimeFieldUpdateOperationsInput | Date | string
    publishedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    attempts?: IntFieldUpdateOperationsInput | number
  }

  export type OutboxEventUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    aggregateType?: StringFieldUpdateOperationsInput | string
    aggregateId?: StringFieldUpdateOperationsInput | string
    eventType?: StringFieldUpdateOperationsInput | string
    payload?: JsonNullValueInput | InputJsonValue
    occurredAt?: DateTimeFieldUpdateOperationsInput | Date | string
    publishedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    attempts?: IntFieldUpdateOperationsInput | number
  }

  export type OutboxEventCreateManyInput = {
    id?: string
    aggregateType: string
    aggregateId: string
    eventType: string
    payload: JsonNullValueInput | InputJsonValue
    occurredAt?: Date | string
    publishedAt?: Date | string | null
    attempts?: number
  }

  export type OutboxEventUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    aggregateType?: StringFieldUpdateOperationsInput | string
    aggregateId?: StringFieldUpdateOperationsInput | string
    eventType?: StringFieldUpdateOperationsInput | string
    payload?: JsonNullValueInput | InputJsonValue
    occurredAt?: DateTimeFieldUpdateOperationsInput | Date | string
    publishedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    attempts?: IntFieldUpdateOperationsInput | number
  }

  export type OutboxEventUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    aggregateType?: StringFieldUpdateOperationsInput | string
    aggregateId?: StringFieldUpdateOperationsInput | string
    eventType?: StringFieldUpdateOperationsInput | string
    payload?: JsonNullValueInput | InputJsonValue
    occurredAt?: DateTimeFieldUpdateOperationsInput | Date | string
    publishedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    attempts?: IntFieldUpdateOperationsInput | number
  }

  export type StringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type FloatFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[] | ListFloatFieldRefInput<$PrismaModel>
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel>
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatFilter<$PrismaModel> | number
  }

  export type IntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type DateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type CrowdObservationListRelationFilter = {
    every?: CrowdObservationWhereInput
    some?: CrowdObservationWhereInput
    none?: CrowdObservationWhereInput
  }

  export type CrowdActionApprovalListRelationFilter = {
    every?: CrowdActionApprovalWhereInput
    some?: CrowdActionApprovalWhereInput
    none?: CrowdActionApprovalWhereInput
  }

  export type CrowdObservationOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type CrowdActionApprovalOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type ZoneCountOrderByAggregateInput = {
    id?: SortOrder
    placeId?: SortOrder
    nameTe?: SortOrder
    nameEn?: SortOrder
    usableAreaSqm?: SortOrder
    jurisdictionCode?: SortOrder
    version?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type ZoneAvgOrderByAggregateInput = {
    usableAreaSqm?: SortOrder
    version?: SortOrder
  }

  export type ZoneMaxOrderByAggregateInput = {
    id?: SortOrder
    placeId?: SortOrder
    nameTe?: SortOrder
    nameEn?: SortOrder
    usableAreaSqm?: SortOrder
    jurisdictionCode?: SortOrder
    version?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type ZoneMinOrderByAggregateInput = {
    id?: SortOrder
    placeId?: SortOrder
    nameTe?: SortOrder
    nameEn?: SortOrder
    usableAreaSqm?: SortOrder
    jurisdictionCode?: SortOrder
    version?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type ZoneSumOrderByAggregateInput = {
    usableAreaSqm?: SortOrder
    version?: SortOrder
  }

  export type StringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type FloatWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[] | ListFloatFieldRefInput<$PrismaModel>
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel>
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedFloatFilter<$PrismaModel>
    _min?: NestedFloatFilter<$PrismaModel>
    _max?: NestedFloatFilter<$PrismaModel>
  }

  export type IntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type DateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type ZoneScalarRelationFilter = {
    is?: ZoneWhereInput
    isNot?: ZoneWhereInput
  }

  export type CrowdObservationCountOrderByAggregateInput = {
    id?: SortOrder
    zoneId?: SortOrder
    densityPerSqm?: SortOrder
    inflowPerMinute?: SortOrder
    outflowPerMinute?: SortOrder
    confidence?: SortOrder
    freshnessSeconds?: SortOrder
    observedAt?: SortOrder
    sourceDeviceId?: SortOrder
    createdAt?: SortOrder
  }

  export type CrowdObservationAvgOrderByAggregateInput = {
    densityPerSqm?: SortOrder
    inflowPerMinute?: SortOrder
    outflowPerMinute?: SortOrder
    confidence?: SortOrder
    freshnessSeconds?: SortOrder
  }

  export type CrowdObservationMaxOrderByAggregateInput = {
    id?: SortOrder
    zoneId?: SortOrder
    densityPerSqm?: SortOrder
    inflowPerMinute?: SortOrder
    outflowPerMinute?: SortOrder
    confidence?: SortOrder
    freshnessSeconds?: SortOrder
    observedAt?: SortOrder
    sourceDeviceId?: SortOrder
    createdAt?: SortOrder
  }

  export type CrowdObservationMinOrderByAggregateInput = {
    id?: SortOrder
    zoneId?: SortOrder
    densityPerSqm?: SortOrder
    inflowPerMinute?: SortOrder
    outflowPerMinute?: SortOrder
    confidence?: SortOrder
    freshnessSeconds?: SortOrder
    observedAt?: SortOrder
    sourceDeviceId?: SortOrder
    createdAt?: SortOrder
  }

  export type CrowdObservationSumOrderByAggregateInput = {
    densityPerSqm?: SortOrder
    inflowPerMinute?: SortOrder
    outflowPerMinute?: SortOrder
    confidence?: SortOrder
    freshnessSeconds?: SortOrder
  }

  export type StringNullableListFilter<$PrismaModel = never> = {
    equals?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    has?: string | StringFieldRefInput<$PrismaModel> | null
    hasEvery?: string[] | ListStringFieldRefInput<$PrismaModel>
    hasSome?: string[] | ListStringFieldRefInput<$PrismaModel>
    isEmpty?: boolean
  }

  export type StringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type SortOrderInput = {
    sort: SortOrder
    nulls?: NullsOrder
  }

  export type CrowdActionApprovalCountOrderByAggregateInput = {
    id?: SortOrder
    zoneId?: SortOrder
    action?: SortOrder
    reason?: SortOrder
    actorSubject?: SortOrder
    actorRoles?: SortOrder
    expectedVersion?: SortOrder
    approvedAt?: SortOrder
    previousHash?: SortOrder
    eventHash?: SortOrder
  }

  export type CrowdActionApprovalAvgOrderByAggregateInput = {
    expectedVersion?: SortOrder
  }

  export type CrowdActionApprovalMaxOrderByAggregateInput = {
    id?: SortOrder
    zoneId?: SortOrder
    action?: SortOrder
    reason?: SortOrder
    actorSubject?: SortOrder
    expectedVersion?: SortOrder
    approvedAt?: SortOrder
    previousHash?: SortOrder
    eventHash?: SortOrder
  }

  export type CrowdActionApprovalMinOrderByAggregateInput = {
    id?: SortOrder
    zoneId?: SortOrder
    action?: SortOrder
    reason?: SortOrder
    actorSubject?: SortOrder
    expectedVersion?: SortOrder
    approvedAt?: SortOrder
    previousHash?: SortOrder
    eventHash?: SortOrder
  }

  export type CrowdActionApprovalSumOrderByAggregateInput = {
    expectedVersion?: SortOrder
  }

  export type StringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }
  export type JsonFilter<$PrismaModel = never> =
    | PatchUndefined<
        Either<Required<JsonFilterBase<$PrismaModel>>, Exclude<keyof Required<JsonFilterBase<$PrismaModel>>, 'path'>>,
        Required<JsonFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<JsonFilterBase<$PrismaModel>>, 'path'>>

  export type JsonFilterBase<$PrismaModel = never> = {
    equals?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    path?: string[]
    mode?: QueryMode | EnumQueryModeFieldRefInput<$PrismaModel>
    string_contains?: string | StringFieldRefInput<$PrismaModel>
    string_starts_with?: string | StringFieldRefInput<$PrismaModel>
    string_ends_with?: string | StringFieldRefInput<$PrismaModel>
    array_starts_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_ends_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_contains?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    lt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    lte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    not?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
  }

  export type DateTimeNullableFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableFilter<$PrismaModel> | Date | string | null
  }

  export type OutboxEventCountOrderByAggregateInput = {
    id?: SortOrder
    aggregateType?: SortOrder
    aggregateId?: SortOrder
    eventType?: SortOrder
    payload?: SortOrder
    occurredAt?: SortOrder
    publishedAt?: SortOrder
    attempts?: SortOrder
  }

  export type OutboxEventAvgOrderByAggregateInput = {
    attempts?: SortOrder
  }

  export type OutboxEventMaxOrderByAggregateInput = {
    id?: SortOrder
    aggregateType?: SortOrder
    aggregateId?: SortOrder
    eventType?: SortOrder
    occurredAt?: SortOrder
    publishedAt?: SortOrder
    attempts?: SortOrder
  }

  export type OutboxEventMinOrderByAggregateInput = {
    id?: SortOrder
    aggregateType?: SortOrder
    aggregateId?: SortOrder
    eventType?: SortOrder
    occurredAt?: SortOrder
    publishedAt?: SortOrder
    attempts?: SortOrder
  }

  export type OutboxEventSumOrderByAggregateInput = {
    attempts?: SortOrder
  }
  export type JsonWithAggregatesFilter<$PrismaModel = never> =
    | PatchUndefined<
        Either<Required<JsonWithAggregatesFilterBase<$PrismaModel>>, Exclude<keyof Required<JsonWithAggregatesFilterBase<$PrismaModel>>, 'path'>>,
        Required<JsonWithAggregatesFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<JsonWithAggregatesFilterBase<$PrismaModel>>, 'path'>>

  export type JsonWithAggregatesFilterBase<$PrismaModel = never> = {
    equals?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    path?: string[]
    mode?: QueryMode | EnumQueryModeFieldRefInput<$PrismaModel>
    string_contains?: string | StringFieldRefInput<$PrismaModel>
    string_starts_with?: string | StringFieldRefInput<$PrismaModel>
    string_ends_with?: string | StringFieldRefInput<$PrismaModel>
    array_starts_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_ends_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_contains?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    lt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    lte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    not?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedJsonFilter<$PrismaModel>
    _max?: NestedJsonFilter<$PrismaModel>
  }

  export type DateTimeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableWithAggregatesFilter<$PrismaModel> | Date | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedDateTimeNullableFilter<$PrismaModel>
    _max?: NestedDateTimeNullableFilter<$PrismaModel>
  }

  export type CrowdObservationCreateNestedManyWithoutZoneInput = {
    create?: XOR<CrowdObservationCreateWithoutZoneInput, CrowdObservationUncheckedCreateWithoutZoneInput> | CrowdObservationCreateWithoutZoneInput[] | CrowdObservationUncheckedCreateWithoutZoneInput[]
    connectOrCreate?: CrowdObservationCreateOrConnectWithoutZoneInput | CrowdObservationCreateOrConnectWithoutZoneInput[]
    createMany?: CrowdObservationCreateManyZoneInputEnvelope
    connect?: CrowdObservationWhereUniqueInput | CrowdObservationWhereUniqueInput[]
  }

  export type CrowdActionApprovalCreateNestedManyWithoutZoneInput = {
    create?: XOR<CrowdActionApprovalCreateWithoutZoneInput, CrowdActionApprovalUncheckedCreateWithoutZoneInput> | CrowdActionApprovalCreateWithoutZoneInput[] | CrowdActionApprovalUncheckedCreateWithoutZoneInput[]
    connectOrCreate?: CrowdActionApprovalCreateOrConnectWithoutZoneInput | CrowdActionApprovalCreateOrConnectWithoutZoneInput[]
    createMany?: CrowdActionApprovalCreateManyZoneInputEnvelope
    connect?: CrowdActionApprovalWhereUniqueInput | CrowdActionApprovalWhereUniqueInput[]
  }

  export type CrowdObservationUncheckedCreateNestedManyWithoutZoneInput = {
    create?: XOR<CrowdObservationCreateWithoutZoneInput, CrowdObservationUncheckedCreateWithoutZoneInput> | CrowdObservationCreateWithoutZoneInput[] | CrowdObservationUncheckedCreateWithoutZoneInput[]
    connectOrCreate?: CrowdObservationCreateOrConnectWithoutZoneInput | CrowdObservationCreateOrConnectWithoutZoneInput[]
    createMany?: CrowdObservationCreateManyZoneInputEnvelope
    connect?: CrowdObservationWhereUniqueInput | CrowdObservationWhereUniqueInput[]
  }

  export type CrowdActionApprovalUncheckedCreateNestedManyWithoutZoneInput = {
    create?: XOR<CrowdActionApprovalCreateWithoutZoneInput, CrowdActionApprovalUncheckedCreateWithoutZoneInput> | CrowdActionApprovalCreateWithoutZoneInput[] | CrowdActionApprovalUncheckedCreateWithoutZoneInput[]
    connectOrCreate?: CrowdActionApprovalCreateOrConnectWithoutZoneInput | CrowdActionApprovalCreateOrConnectWithoutZoneInput[]
    createMany?: CrowdActionApprovalCreateManyZoneInputEnvelope
    connect?: CrowdActionApprovalWhereUniqueInput | CrowdActionApprovalWhereUniqueInput[]
  }

  export type StringFieldUpdateOperationsInput = {
    set?: string
  }

  export type FloatFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type IntFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type DateTimeFieldUpdateOperationsInput = {
    set?: Date | string
  }

  export type CrowdObservationUpdateManyWithoutZoneNestedInput = {
    create?: XOR<CrowdObservationCreateWithoutZoneInput, CrowdObservationUncheckedCreateWithoutZoneInput> | CrowdObservationCreateWithoutZoneInput[] | CrowdObservationUncheckedCreateWithoutZoneInput[]
    connectOrCreate?: CrowdObservationCreateOrConnectWithoutZoneInput | CrowdObservationCreateOrConnectWithoutZoneInput[]
    upsert?: CrowdObservationUpsertWithWhereUniqueWithoutZoneInput | CrowdObservationUpsertWithWhereUniqueWithoutZoneInput[]
    createMany?: CrowdObservationCreateManyZoneInputEnvelope
    set?: CrowdObservationWhereUniqueInput | CrowdObservationWhereUniqueInput[]
    disconnect?: CrowdObservationWhereUniqueInput | CrowdObservationWhereUniqueInput[]
    delete?: CrowdObservationWhereUniqueInput | CrowdObservationWhereUniqueInput[]
    connect?: CrowdObservationWhereUniqueInput | CrowdObservationWhereUniqueInput[]
    update?: CrowdObservationUpdateWithWhereUniqueWithoutZoneInput | CrowdObservationUpdateWithWhereUniqueWithoutZoneInput[]
    updateMany?: CrowdObservationUpdateManyWithWhereWithoutZoneInput | CrowdObservationUpdateManyWithWhereWithoutZoneInput[]
    deleteMany?: CrowdObservationScalarWhereInput | CrowdObservationScalarWhereInput[]
  }

  export type CrowdActionApprovalUpdateManyWithoutZoneNestedInput = {
    create?: XOR<CrowdActionApprovalCreateWithoutZoneInput, CrowdActionApprovalUncheckedCreateWithoutZoneInput> | CrowdActionApprovalCreateWithoutZoneInput[] | CrowdActionApprovalUncheckedCreateWithoutZoneInput[]
    connectOrCreate?: CrowdActionApprovalCreateOrConnectWithoutZoneInput | CrowdActionApprovalCreateOrConnectWithoutZoneInput[]
    upsert?: CrowdActionApprovalUpsertWithWhereUniqueWithoutZoneInput | CrowdActionApprovalUpsertWithWhereUniqueWithoutZoneInput[]
    createMany?: CrowdActionApprovalCreateManyZoneInputEnvelope
    set?: CrowdActionApprovalWhereUniqueInput | CrowdActionApprovalWhereUniqueInput[]
    disconnect?: CrowdActionApprovalWhereUniqueInput | CrowdActionApprovalWhereUniqueInput[]
    delete?: CrowdActionApprovalWhereUniqueInput | CrowdActionApprovalWhereUniqueInput[]
    connect?: CrowdActionApprovalWhereUniqueInput | CrowdActionApprovalWhereUniqueInput[]
    update?: CrowdActionApprovalUpdateWithWhereUniqueWithoutZoneInput | CrowdActionApprovalUpdateWithWhereUniqueWithoutZoneInput[]
    updateMany?: CrowdActionApprovalUpdateManyWithWhereWithoutZoneInput | CrowdActionApprovalUpdateManyWithWhereWithoutZoneInput[]
    deleteMany?: CrowdActionApprovalScalarWhereInput | CrowdActionApprovalScalarWhereInput[]
  }

  export type CrowdObservationUncheckedUpdateManyWithoutZoneNestedInput = {
    create?: XOR<CrowdObservationCreateWithoutZoneInput, CrowdObservationUncheckedCreateWithoutZoneInput> | CrowdObservationCreateWithoutZoneInput[] | CrowdObservationUncheckedCreateWithoutZoneInput[]
    connectOrCreate?: CrowdObservationCreateOrConnectWithoutZoneInput | CrowdObservationCreateOrConnectWithoutZoneInput[]
    upsert?: CrowdObservationUpsertWithWhereUniqueWithoutZoneInput | CrowdObservationUpsertWithWhereUniqueWithoutZoneInput[]
    createMany?: CrowdObservationCreateManyZoneInputEnvelope
    set?: CrowdObservationWhereUniqueInput | CrowdObservationWhereUniqueInput[]
    disconnect?: CrowdObservationWhereUniqueInput | CrowdObservationWhereUniqueInput[]
    delete?: CrowdObservationWhereUniqueInput | CrowdObservationWhereUniqueInput[]
    connect?: CrowdObservationWhereUniqueInput | CrowdObservationWhereUniqueInput[]
    update?: CrowdObservationUpdateWithWhereUniqueWithoutZoneInput | CrowdObservationUpdateWithWhereUniqueWithoutZoneInput[]
    updateMany?: CrowdObservationUpdateManyWithWhereWithoutZoneInput | CrowdObservationUpdateManyWithWhereWithoutZoneInput[]
    deleteMany?: CrowdObservationScalarWhereInput | CrowdObservationScalarWhereInput[]
  }

  export type CrowdActionApprovalUncheckedUpdateManyWithoutZoneNestedInput = {
    create?: XOR<CrowdActionApprovalCreateWithoutZoneInput, CrowdActionApprovalUncheckedCreateWithoutZoneInput> | CrowdActionApprovalCreateWithoutZoneInput[] | CrowdActionApprovalUncheckedCreateWithoutZoneInput[]
    connectOrCreate?: CrowdActionApprovalCreateOrConnectWithoutZoneInput | CrowdActionApprovalCreateOrConnectWithoutZoneInput[]
    upsert?: CrowdActionApprovalUpsertWithWhereUniqueWithoutZoneInput | CrowdActionApprovalUpsertWithWhereUniqueWithoutZoneInput[]
    createMany?: CrowdActionApprovalCreateManyZoneInputEnvelope
    set?: CrowdActionApprovalWhereUniqueInput | CrowdActionApprovalWhereUniqueInput[]
    disconnect?: CrowdActionApprovalWhereUniqueInput | CrowdActionApprovalWhereUniqueInput[]
    delete?: CrowdActionApprovalWhereUniqueInput | CrowdActionApprovalWhereUniqueInput[]
    connect?: CrowdActionApprovalWhereUniqueInput | CrowdActionApprovalWhereUniqueInput[]
    update?: CrowdActionApprovalUpdateWithWhereUniqueWithoutZoneInput | CrowdActionApprovalUpdateWithWhereUniqueWithoutZoneInput[]
    updateMany?: CrowdActionApprovalUpdateManyWithWhereWithoutZoneInput | CrowdActionApprovalUpdateManyWithWhereWithoutZoneInput[]
    deleteMany?: CrowdActionApprovalScalarWhereInput | CrowdActionApprovalScalarWhereInput[]
  }

  export type ZoneCreateNestedOneWithoutObservationsInput = {
    create?: XOR<ZoneCreateWithoutObservationsInput, ZoneUncheckedCreateWithoutObservationsInput>
    connectOrCreate?: ZoneCreateOrConnectWithoutObservationsInput
    connect?: ZoneWhereUniqueInput
  }

  export type ZoneUpdateOneRequiredWithoutObservationsNestedInput = {
    create?: XOR<ZoneCreateWithoutObservationsInput, ZoneUncheckedCreateWithoutObservationsInput>
    connectOrCreate?: ZoneCreateOrConnectWithoutObservationsInput
    upsert?: ZoneUpsertWithoutObservationsInput
    connect?: ZoneWhereUniqueInput
    update?: XOR<XOR<ZoneUpdateToOneWithWhereWithoutObservationsInput, ZoneUpdateWithoutObservationsInput>, ZoneUncheckedUpdateWithoutObservationsInput>
  }

  export type CrowdActionApprovalCreateactorRolesInput = {
    set: string[]
  }

  export type ZoneCreateNestedOneWithoutApprovalsInput = {
    create?: XOR<ZoneCreateWithoutApprovalsInput, ZoneUncheckedCreateWithoutApprovalsInput>
    connectOrCreate?: ZoneCreateOrConnectWithoutApprovalsInput
    connect?: ZoneWhereUniqueInput
  }

  export type CrowdActionApprovalUpdateactorRolesInput = {
    set?: string[]
    push?: string | string[]
  }

  export type NullableStringFieldUpdateOperationsInput = {
    set?: string | null
  }

  export type ZoneUpdateOneRequiredWithoutApprovalsNestedInput = {
    create?: XOR<ZoneCreateWithoutApprovalsInput, ZoneUncheckedCreateWithoutApprovalsInput>
    connectOrCreate?: ZoneCreateOrConnectWithoutApprovalsInput
    upsert?: ZoneUpsertWithoutApprovalsInput
    connect?: ZoneWhereUniqueInput
    update?: XOR<XOR<ZoneUpdateToOneWithWhereWithoutApprovalsInput, ZoneUpdateWithoutApprovalsInput>, ZoneUncheckedUpdateWithoutApprovalsInput>
  }

  export type NullableDateTimeFieldUpdateOperationsInput = {
    set?: Date | string | null
  }

  export type NestedStringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type NestedFloatFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[] | ListFloatFieldRefInput<$PrismaModel>
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel>
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatFilter<$PrismaModel> | number
  }

  export type NestedIntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type NestedDateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type NestedStringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type NestedFloatWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[] | ListFloatFieldRefInput<$PrismaModel>
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel>
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedFloatFilter<$PrismaModel>
    _min?: NestedFloatFilter<$PrismaModel>
    _max?: NestedFloatFilter<$PrismaModel>
  }

  export type NestedIntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type NestedDateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type NestedStringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type NestedStringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type NestedIntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
  }

  export type NestedDateTimeNullableFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableFilter<$PrismaModel> | Date | string | null
  }
  export type NestedJsonFilter<$PrismaModel = never> =
    | PatchUndefined<
        Either<Required<NestedJsonFilterBase<$PrismaModel>>, Exclude<keyof Required<NestedJsonFilterBase<$PrismaModel>>, 'path'>>,
        Required<NestedJsonFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<NestedJsonFilterBase<$PrismaModel>>, 'path'>>

  export type NestedJsonFilterBase<$PrismaModel = never> = {
    equals?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    path?: string[]
    mode?: QueryMode | EnumQueryModeFieldRefInput<$PrismaModel>
    string_contains?: string | StringFieldRefInput<$PrismaModel>
    string_starts_with?: string | StringFieldRefInput<$PrismaModel>
    string_ends_with?: string | StringFieldRefInput<$PrismaModel>
    array_starts_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_ends_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_contains?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    lt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    lte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    not?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
  }

  export type NestedDateTimeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableWithAggregatesFilter<$PrismaModel> | Date | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedDateTimeNullableFilter<$PrismaModel>
    _max?: NestedDateTimeNullableFilter<$PrismaModel>
  }

  export type CrowdObservationCreateWithoutZoneInput = {
    id?: string
    densityPerSqm: number
    inflowPerMinute: number
    outflowPerMinute: number
    confidence: number
    freshnessSeconds: number
    observedAt: Date | string
    sourceDeviceId: string
    createdAt?: Date | string
  }

  export type CrowdObservationUncheckedCreateWithoutZoneInput = {
    id?: string
    densityPerSqm: number
    inflowPerMinute: number
    outflowPerMinute: number
    confidence: number
    freshnessSeconds: number
    observedAt: Date | string
    sourceDeviceId: string
    createdAt?: Date | string
  }

  export type CrowdObservationCreateOrConnectWithoutZoneInput = {
    where: CrowdObservationWhereUniqueInput
    create: XOR<CrowdObservationCreateWithoutZoneInput, CrowdObservationUncheckedCreateWithoutZoneInput>
  }

  export type CrowdObservationCreateManyZoneInputEnvelope = {
    data: CrowdObservationCreateManyZoneInput | CrowdObservationCreateManyZoneInput[]
    skipDuplicates?: boolean
  }

  export type CrowdActionApprovalCreateWithoutZoneInput = {
    id?: string
    action: string
    reason: string
    actorSubject: string
    actorRoles?: CrowdActionApprovalCreateactorRolesInput | string[]
    expectedVersion: number
    approvedAt?: Date | string
    previousHash?: string | null
    eventHash: string
  }

  export type CrowdActionApprovalUncheckedCreateWithoutZoneInput = {
    id?: string
    action: string
    reason: string
    actorSubject: string
    actorRoles?: CrowdActionApprovalCreateactorRolesInput | string[]
    expectedVersion: number
    approvedAt?: Date | string
    previousHash?: string | null
    eventHash: string
  }

  export type CrowdActionApprovalCreateOrConnectWithoutZoneInput = {
    where: CrowdActionApprovalWhereUniqueInput
    create: XOR<CrowdActionApprovalCreateWithoutZoneInput, CrowdActionApprovalUncheckedCreateWithoutZoneInput>
  }

  export type CrowdActionApprovalCreateManyZoneInputEnvelope = {
    data: CrowdActionApprovalCreateManyZoneInput | CrowdActionApprovalCreateManyZoneInput[]
    skipDuplicates?: boolean
  }

  export type CrowdObservationUpsertWithWhereUniqueWithoutZoneInput = {
    where: CrowdObservationWhereUniqueInput
    update: XOR<CrowdObservationUpdateWithoutZoneInput, CrowdObservationUncheckedUpdateWithoutZoneInput>
    create: XOR<CrowdObservationCreateWithoutZoneInput, CrowdObservationUncheckedCreateWithoutZoneInput>
  }

  export type CrowdObservationUpdateWithWhereUniqueWithoutZoneInput = {
    where: CrowdObservationWhereUniqueInput
    data: XOR<CrowdObservationUpdateWithoutZoneInput, CrowdObservationUncheckedUpdateWithoutZoneInput>
  }

  export type CrowdObservationUpdateManyWithWhereWithoutZoneInput = {
    where: CrowdObservationScalarWhereInput
    data: XOR<CrowdObservationUpdateManyMutationInput, CrowdObservationUncheckedUpdateManyWithoutZoneInput>
  }

  export type CrowdObservationScalarWhereInput = {
    AND?: CrowdObservationScalarWhereInput | CrowdObservationScalarWhereInput[]
    OR?: CrowdObservationScalarWhereInput[]
    NOT?: CrowdObservationScalarWhereInput | CrowdObservationScalarWhereInput[]
    id?: StringFilter<"CrowdObservation"> | string
    zoneId?: StringFilter<"CrowdObservation"> | string
    densityPerSqm?: FloatFilter<"CrowdObservation"> | number
    inflowPerMinute?: IntFilter<"CrowdObservation"> | number
    outflowPerMinute?: IntFilter<"CrowdObservation"> | number
    confidence?: FloatFilter<"CrowdObservation"> | number
    freshnessSeconds?: IntFilter<"CrowdObservation"> | number
    observedAt?: DateTimeFilter<"CrowdObservation"> | Date | string
    sourceDeviceId?: StringFilter<"CrowdObservation"> | string
    createdAt?: DateTimeFilter<"CrowdObservation"> | Date | string
  }

  export type CrowdActionApprovalUpsertWithWhereUniqueWithoutZoneInput = {
    where: CrowdActionApprovalWhereUniqueInput
    update: XOR<CrowdActionApprovalUpdateWithoutZoneInput, CrowdActionApprovalUncheckedUpdateWithoutZoneInput>
    create: XOR<CrowdActionApprovalCreateWithoutZoneInput, CrowdActionApprovalUncheckedCreateWithoutZoneInput>
  }

  export type CrowdActionApprovalUpdateWithWhereUniqueWithoutZoneInput = {
    where: CrowdActionApprovalWhereUniqueInput
    data: XOR<CrowdActionApprovalUpdateWithoutZoneInput, CrowdActionApprovalUncheckedUpdateWithoutZoneInput>
  }

  export type CrowdActionApprovalUpdateManyWithWhereWithoutZoneInput = {
    where: CrowdActionApprovalScalarWhereInput
    data: XOR<CrowdActionApprovalUpdateManyMutationInput, CrowdActionApprovalUncheckedUpdateManyWithoutZoneInput>
  }

  export type CrowdActionApprovalScalarWhereInput = {
    AND?: CrowdActionApprovalScalarWhereInput | CrowdActionApprovalScalarWhereInput[]
    OR?: CrowdActionApprovalScalarWhereInput[]
    NOT?: CrowdActionApprovalScalarWhereInput | CrowdActionApprovalScalarWhereInput[]
    id?: StringFilter<"CrowdActionApproval"> | string
    zoneId?: StringFilter<"CrowdActionApproval"> | string
    action?: StringFilter<"CrowdActionApproval"> | string
    reason?: StringFilter<"CrowdActionApproval"> | string
    actorSubject?: StringFilter<"CrowdActionApproval"> | string
    actorRoles?: StringNullableListFilter<"CrowdActionApproval">
    expectedVersion?: IntFilter<"CrowdActionApproval"> | number
    approvedAt?: DateTimeFilter<"CrowdActionApproval"> | Date | string
    previousHash?: StringNullableFilter<"CrowdActionApproval"> | string | null
    eventHash?: StringFilter<"CrowdActionApproval"> | string
  }

  export type ZoneCreateWithoutObservationsInput = {
    id: string
    placeId: string
    nameTe: string
    nameEn: string
    usableAreaSqm: number
    jurisdictionCode: string
    version?: number
    createdAt?: Date | string
    updatedAt?: Date | string
    approvals?: CrowdActionApprovalCreateNestedManyWithoutZoneInput
  }

  export type ZoneUncheckedCreateWithoutObservationsInput = {
    id: string
    placeId: string
    nameTe: string
    nameEn: string
    usableAreaSqm: number
    jurisdictionCode: string
    version?: number
    createdAt?: Date | string
    updatedAt?: Date | string
    approvals?: CrowdActionApprovalUncheckedCreateNestedManyWithoutZoneInput
  }

  export type ZoneCreateOrConnectWithoutObservationsInput = {
    where: ZoneWhereUniqueInput
    create: XOR<ZoneCreateWithoutObservationsInput, ZoneUncheckedCreateWithoutObservationsInput>
  }

  export type ZoneUpsertWithoutObservationsInput = {
    update: XOR<ZoneUpdateWithoutObservationsInput, ZoneUncheckedUpdateWithoutObservationsInput>
    create: XOR<ZoneCreateWithoutObservationsInput, ZoneUncheckedCreateWithoutObservationsInput>
    where?: ZoneWhereInput
  }

  export type ZoneUpdateToOneWithWhereWithoutObservationsInput = {
    where?: ZoneWhereInput
    data: XOR<ZoneUpdateWithoutObservationsInput, ZoneUncheckedUpdateWithoutObservationsInput>
  }

  export type ZoneUpdateWithoutObservationsInput = {
    id?: StringFieldUpdateOperationsInput | string
    placeId?: StringFieldUpdateOperationsInput | string
    nameTe?: StringFieldUpdateOperationsInput | string
    nameEn?: StringFieldUpdateOperationsInput | string
    usableAreaSqm?: FloatFieldUpdateOperationsInput | number
    jurisdictionCode?: StringFieldUpdateOperationsInput | string
    version?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    approvals?: CrowdActionApprovalUpdateManyWithoutZoneNestedInput
  }

  export type ZoneUncheckedUpdateWithoutObservationsInput = {
    id?: StringFieldUpdateOperationsInput | string
    placeId?: StringFieldUpdateOperationsInput | string
    nameTe?: StringFieldUpdateOperationsInput | string
    nameEn?: StringFieldUpdateOperationsInput | string
    usableAreaSqm?: FloatFieldUpdateOperationsInput | number
    jurisdictionCode?: StringFieldUpdateOperationsInput | string
    version?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    approvals?: CrowdActionApprovalUncheckedUpdateManyWithoutZoneNestedInput
  }

  export type ZoneCreateWithoutApprovalsInput = {
    id: string
    placeId: string
    nameTe: string
    nameEn: string
    usableAreaSqm: number
    jurisdictionCode: string
    version?: number
    createdAt?: Date | string
    updatedAt?: Date | string
    observations?: CrowdObservationCreateNestedManyWithoutZoneInput
  }

  export type ZoneUncheckedCreateWithoutApprovalsInput = {
    id: string
    placeId: string
    nameTe: string
    nameEn: string
    usableAreaSqm: number
    jurisdictionCode: string
    version?: number
    createdAt?: Date | string
    updatedAt?: Date | string
    observations?: CrowdObservationUncheckedCreateNestedManyWithoutZoneInput
  }

  export type ZoneCreateOrConnectWithoutApprovalsInput = {
    where: ZoneWhereUniqueInput
    create: XOR<ZoneCreateWithoutApprovalsInput, ZoneUncheckedCreateWithoutApprovalsInput>
  }

  export type ZoneUpsertWithoutApprovalsInput = {
    update: XOR<ZoneUpdateWithoutApprovalsInput, ZoneUncheckedUpdateWithoutApprovalsInput>
    create: XOR<ZoneCreateWithoutApprovalsInput, ZoneUncheckedCreateWithoutApprovalsInput>
    where?: ZoneWhereInput
  }

  export type ZoneUpdateToOneWithWhereWithoutApprovalsInput = {
    where?: ZoneWhereInput
    data: XOR<ZoneUpdateWithoutApprovalsInput, ZoneUncheckedUpdateWithoutApprovalsInput>
  }

  export type ZoneUpdateWithoutApprovalsInput = {
    id?: StringFieldUpdateOperationsInput | string
    placeId?: StringFieldUpdateOperationsInput | string
    nameTe?: StringFieldUpdateOperationsInput | string
    nameEn?: StringFieldUpdateOperationsInput | string
    usableAreaSqm?: FloatFieldUpdateOperationsInput | number
    jurisdictionCode?: StringFieldUpdateOperationsInput | string
    version?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    observations?: CrowdObservationUpdateManyWithoutZoneNestedInput
  }

  export type ZoneUncheckedUpdateWithoutApprovalsInput = {
    id?: StringFieldUpdateOperationsInput | string
    placeId?: StringFieldUpdateOperationsInput | string
    nameTe?: StringFieldUpdateOperationsInput | string
    nameEn?: StringFieldUpdateOperationsInput | string
    usableAreaSqm?: FloatFieldUpdateOperationsInput | number
    jurisdictionCode?: StringFieldUpdateOperationsInput | string
    version?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    observations?: CrowdObservationUncheckedUpdateManyWithoutZoneNestedInput
  }

  export type CrowdObservationCreateManyZoneInput = {
    id?: string
    densityPerSqm: number
    inflowPerMinute: number
    outflowPerMinute: number
    confidence: number
    freshnessSeconds: number
    observedAt: Date | string
    sourceDeviceId: string
    createdAt?: Date | string
  }

  export type CrowdActionApprovalCreateManyZoneInput = {
    id?: string
    action: string
    reason: string
    actorSubject: string
    actorRoles?: CrowdActionApprovalCreateactorRolesInput | string[]
    expectedVersion: number
    approvedAt?: Date | string
    previousHash?: string | null
    eventHash: string
  }

  export type CrowdObservationUpdateWithoutZoneInput = {
    id?: StringFieldUpdateOperationsInput | string
    densityPerSqm?: FloatFieldUpdateOperationsInput | number
    inflowPerMinute?: IntFieldUpdateOperationsInput | number
    outflowPerMinute?: IntFieldUpdateOperationsInput | number
    confidence?: FloatFieldUpdateOperationsInput | number
    freshnessSeconds?: IntFieldUpdateOperationsInput | number
    observedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    sourceDeviceId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type CrowdObservationUncheckedUpdateWithoutZoneInput = {
    id?: StringFieldUpdateOperationsInput | string
    densityPerSqm?: FloatFieldUpdateOperationsInput | number
    inflowPerMinute?: IntFieldUpdateOperationsInput | number
    outflowPerMinute?: IntFieldUpdateOperationsInput | number
    confidence?: FloatFieldUpdateOperationsInput | number
    freshnessSeconds?: IntFieldUpdateOperationsInput | number
    observedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    sourceDeviceId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type CrowdObservationUncheckedUpdateManyWithoutZoneInput = {
    id?: StringFieldUpdateOperationsInput | string
    densityPerSqm?: FloatFieldUpdateOperationsInput | number
    inflowPerMinute?: IntFieldUpdateOperationsInput | number
    outflowPerMinute?: IntFieldUpdateOperationsInput | number
    confidence?: FloatFieldUpdateOperationsInput | number
    freshnessSeconds?: IntFieldUpdateOperationsInput | number
    observedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    sourceDeviceId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type CrowdActionApprovalUpdateWithoutZoneInput = {
    id?: StringFieldUpdateOperationsInput | string
    action?: StringFieldUpdateOperationsInput | string
    reason?: StringFieldUpdateOperationsInput | string
    actorSubject?: StringFieldUpdateOperationsInput | string
    actorRoles?: CrowdActionApprovalUpdateactorRolesInput | string[]
    expectedVersion?: IntFieldUpdateOperationsInput | number
    approvedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    previousHash?: NullableStringFieldUpdateOperationsInput | string | null
    eventHash?: StringFieldUpdateOperationsInput | string
  }

  export type CrowdActionApprovalUncheckedUpdateWithoutZoneInput = {
    id?: StringFieldUpdateOperationsInput | string
    action?: StringFieldUpdateOperationsInput | string
    reason?: StringFieldUpdateOperationsInput | string
    actorSubject?: StringFieldUpdateOperationsInput | string
    actorRoles?: CrowdActionApprovalUpdateactorRolesInput | string[]
    expectedVersion?: IntFieldUpdateOperationsInput | number
    approvedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    previousHash?: NullableStringFieldUpdateOperationsInput | string | null
    eventHash?: StringFieldUpdateOperationsInput | string
  }

  export type CrowdActionApprovalUncheckedUpdateManyWithoutZoneInput = {
    id?: StringFieldUpdateOperationsInput | string
    action?: StringFieldUpdateOperationsInput | string
    reason?: StringFieldUpdateOperationsInput | string
    actorSubject?: StringFieldUpdateOperationsInput | string
    actorRoles?: CrowdActionApprovalUpdateactorRolesInput | string[]
    expectedVersion?: IntFieldUpdateOperationsInput | number
    approvedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    previousHash?: NullableStringFieldUpdateOperationsInput | string | null
    eventHash?: StringFieldUpdateOperationsInput | string
  }



  /**
   * Batch Payload for updateMany & deleteMany & createMany
   */

  export type BatchPayload = {
    count: number
  }

  /**
   * DMMF
   */
  export const dmmf: runtime.BaseDMMF
}