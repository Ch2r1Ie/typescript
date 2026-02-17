const add = (a: number, b: number) => a + b;

const greet = (name: string, age?: number) =>
  age ? `Hi ${name}, ${age}` : `Hi ${name}`;

const isEven = (n: number) => n % 2 === 0;

const isOdd = (n: number) => n % 2 === 1;

const sum = (arr: number[]) => arr.reduce((a, b) => a + b, 0);

const first = <T>(arr: T[]) => arr[0];

const getById = (id: number | string) => `ID-${id}`;

const delay = (ms: number) => new Promise((res) => setTimeout(res, ms));

// Enum type (must be defined outside the interface)
enum Status {
  Active = "ACTIVE",
  Inactive = "INACTIVE",
  Pending = "PENDING"
}

interface AllTypes {
  // Number
  age: number;
  count: number;

  // String
  name: string;
  email: string;

  // Boolean
  isActive: boolean;
  hasAccess: boolean;

  // Array
  tags: string[];
  scores: number[];
  items: Array<string>;

  // Tuple (fixed-length array with specific types)
  coordinate: [number, number];
  person: [string, number, boolean];

  // Enum
  status: Status;

  // Any (can be anything - avoid when possible)
  data: any;
  metadata: any;

  // Void (typically for function returns)
  callback: () => void;

  // Null and Undefined
  optionalValue: string | null;
  maybeNumber: number | undefined;
  nullableData: string | null | undefined;
}
