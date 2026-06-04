# Typescript এ interface এবং types এর মধ্যে পার্থক্য

টাইপস্ক্রিপ্ট আমাদের টাইপ declare করার জন্য দুইটি অতান্ত গুরুত্বপূর্ণ পদ্ধতি দেয়: Interface এবং Type Alias (Type)। উপর উপর থেকে  দুইটাকে দেখতে একই রকম মনে হতে পারে। অনেক ক্ষেত্রে এদের একে অপরের পরিবর্তে ব্যবহার করা যায়। কিন্তু এদের মধ্যে বেশ কিছু পার্থক্য আছে।

তাহলে, প্রথমেই এদের syntax দেখে নেই:

## Interface

```typescript
interface User { 
	name: string; 
	age: number; 
} 

const user: User = { 
	name: "John", 
	age: 25 
};
```

## Type Alias এর syntax

```typescript
type User = {
  name: string;
  age: number;
};

//এটিও উপরের Interface-এর মতোই কাজ করবে।
const user: User = {
  name: "John",
  age: 25
};
```

তাহলে আমারা দেখতেই পাচ্ছি, এই দুটোরই syntax এবং কোডে ব্যবহার দেখতে প্রায় same।

# প্রধান পার্থক্যসমূহ

## ১. Declaration Merging

Interface-এর সবচেয়ে বড় সুবিধাগুলোর একটি হলো এটাতে Declaration Merging করা যায়। মানে একবার declare করার পর পরে আবার declare করলে, দুইটা same নামের interface merge হয়ে যাবে, যেটা Type Alias এর ক্ষেত্রে করা সম্ভব না।

### উদাহরণ:

### Interface

```typescript
interface User {
  name: string;
}

interface User {
  age: number;
}
```

TypeScript স্বয়ংক্রিয়ভাবে দুটি Interface একত্রিত করে:

```typescript
interface User {
  name: string;
  age: number;
}
```

### Type Alias

```typescript
type User = {
  name: string;
};

type User = {
  age: number;
};
```

এক্ষেত্রে TypeScript একটি Error দেখাবে:

```text
Duplicate identifier 'User'
```

### এটি কেন গুরুত্বপূর্ণ?

বিভিন্ন লাইব্রেরি তৈরির সময় ডেভেলপাররা বিদ্যমান Interfaceকে extend করার জন্য এইটা ব্যবহার করেন।

## ২. Union Type

Interface এ Union Type ব্যবহার করা যায় না।

### Interface

```typescript
interface Role = "admin" | "member";
```

কোডটি বৈধ নয়।

### Type Alias

```typescript
type Status = "admin" | "manager" | "member";
```

সুতরাং Union Type ব্যবহার করতে হলে Type Alias ব্যবহার করতে হবে।

## ৩. Primitive Type Alias

Type Alias ব্যবহার করে Primitive Type এর নতুন নাম দেওয়া যায়।

```typescript
type ID = string;
type Age = number;
```

কিন্তু Interface দিয়ে এটি সম্ভব নয়।

## ৪. Function Type

Interface এবং Type দুটাতেই Function Signature use করা যায়, কিন্তু syntax আলাদা।

### Interface

```typescript
interface Calculator {
  (a: number, b: number): number;
}
```

### Type

```typescript
type Calculator = (a: number, b: number) => number;
```

## কখন Interface ব্যবহার করবেন?

- অবজেক্টের গঠন নির্ধারণ করতে
- Declaration Merging প্রয়োজন হলে
- Library বা API তৈরি করতে

## কখন Type ব্যবহার করবেন?

- Union-Intersection Type তৈরি করতে
- Primitive Type-এর Alias তৈরি করতে
- Conditional Type বা Mapped Type ব্যবহার করতে

---

# TypeScript-এ Enum কী এবং কেন ব্যবহার করা হয়?

TypeScript-এ Enum (Enumeration) এমন একটি ফিচার যা নির্দিষ্ট কিছু constant মানকে একটি নামের অধীনে আনে। এটি কোডকে আরও পাঠযোগ্য, রক্ষণাবেক্ষণযোগ্য এবং কম ভুলপ্রবণ করে তোলে।

## Numeric Enum

Numeric Enum এ প্রতিটি সদস্যের একটি সংখ্যাগত মান থাকে। যদি মান নির্ধারণ না করা হয়, তাহলে TypeScript স্বয়ংক্রিয়ভাবে 0 থেকে শুরু করে ক্রমানুসারে সংখ্যা বরাদ্দ করে।

### ব্যবহার:

```typescript
enum Direction {
  North,
  East,
  South,
  West
}

let currentDirection: Direction = Direction.East;

console.log(currentDirection);
```

### আউটপুট:

```text
1
```

## Custom Numeric Enum

```typescript
enum StatusCode {
  Success = 200,
  NotFound = 404,
  ServerError = 500
}

console.log(StatusCode.Success);
```

### আউটপুট:

```text
200
```

## String Enum

String Enum এ প্রতিটি সদস্যের জন্য একটি স্ট্রিং মান নির্ধারণ করতে হয়।

### ব্যবহার:

```typescript
enum UserRole {
  Admin = "ADMIN",
  Editor = "EDITOR",
  User = "USER"
}

let role: UserRole = UserRole.Admin;

console.log(role);
```

### আউটপুট:

```text
ADMIN
```