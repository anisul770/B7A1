# Why `unknown` is Safer than `any` in TypeScript

When we start learning TypeScript, many beginners use any because it feels easy.
But in real projects, any can create many problems.

That is why people call any a type safety hole.

# What is any?

The any type disables _TypeScript_ checking.

It means:

You can do anything with the variable
TypeScript will not stop you
Errors may appear only at runtime

`Example:`
```typescript
let data: any = "hello";

data.push(1);
```

Here data is actually a string. But `push()` is an array method. Still, TypeScript shows no error because the type is any. The error will happen only when the code runs. That is dangerous.

# What is unknown?

`unknown` is also used for unpredictable data.

But unlike any, *TypeScript* forces you to check the type first.

`Example:`
```typescript
let data: unknown = "hello";

data.toUpperCase();
```
This gives an error. Even though `toUpperCase()` is correct for strings, TypeScript does not know if data is really a string.

So first we must check the type and here comes the concept `Type Narrowing`

Type narrowing means going from a broad type to a specific type.

`Example:`
```typescript
const value: unknown = "Anisul";

if (typeof value === "string") {
    console.log(value.toUpperCase());
}
```
Here:

First the type is unknown
Then we check `typeof value === "string"`
Inside the if block, TypeScript now knows it is a string

>This process is called `type narrowing`.

### Why unknown is Better

unknown is safer because:

- It forces type checking
- It prevents many runtime errors
- It makes code more secure
- It helps developers write cleaner code

#### Conclusion 

`any` removes TypeScript safety.

`unknown` keeps the safety and forces proper checking before using data.

So in most cases, unknown is the better and safer choice.