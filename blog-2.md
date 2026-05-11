# How `Pick` and `Omit` Keep Your Code DRY in TypeScript

When building large applications, we often use one main interface or type. But sometimes we only need a few properties from it. Instead of creating new types again and again, TypeScript gives us utility types like `Pick` and `Omit`. These help keeping the code DRY (Don't Repeat Yourself).

`Main Product Type:`
```typescript
type Product = {
    id: number,
    name: string,
    price: number,
    stock: number,
    color?: string
}
```
This is our main product type.

## Using `Pick`

Pick is used when we only want some properties.

`Example:`
```typescript
type ProductSummary = Pick<Product, "id" | "name" | "price">
```
Now ProductSummary only contains:
```typescript
{
    id: number,
    name: string,
    price: number
}
```
This is useful for things like:
* product cards
* checkout summary
* small API responses
* Using Omit

## `Omit` is the **opposite**.

It removes properties we do not need.

`Example:`
```typescript
type ProductWithoutStock = Omit<Product, "stock" | "color">
```
Now the new type becomes:
```typescript
{
    id: number,
    name: string,
    price: number
}
```
### Why This is Useful

Without `Pick` and `Omit`, we would write the same types again and again.

That creates:
- duplicate code
- bigger files
- harder maintenance

Using utility types makes the code:

- cleaner
- shorter
- easier to manage
- DRY Principle

*DRY means:*

> Don't Repeat Yourself

Pick and Omit help follow this rule because we reuse the main type instead of rewriting it.

### Conclusion

`Pick` helps select only the fields we need.

`Omit` helps remove fields we do not need.

Both utility types make TypeScript code cleaner, reusable, and easier to maintain.