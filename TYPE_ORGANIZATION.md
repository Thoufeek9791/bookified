# Type Organization Guide

## Centralized Types Location
All TypeScript interfaces and types are now centralized in:
```
lib/types.d.ts
```

## Current Types

### Book Interface
```typescript
interface Book {
  id: string;
  title: string;
  author: string;
  slug: string;
  coverURL: string;
  coverColor: string;
}
```
Used for: Book data structure in constants and throughout the app

### BookCardProps Interface
```typescript
interface BookCardProps {
  title: string;
  author: string;
  coverImage: string;
}
```
Used for: BookCard component props

## How to Use Types

### Importing Types
```typescript
// Import a single type
import type { Book } from "@/lib/types";

// Import multiple types
import type { Book, BookCardProps } from "@/lib/types";
```

### Using in Components
```typescript
import type { BookCardProps } from "@/lib/types";

export default function BookCard({ title, author, coverImage }: BookCardProps) {
  // component code
}
```

### Using in Constants/Data
```typescript
import type { Book } from "@/lib/types";

export const sampleBooks: Book[] = [
  // book data
];
```

## Benefits of Centralization

✅ **Single Source of Truth** - All types in one place  
✅ **Easy Maintenance** - Update types in one location  
✅ **Better IntelliSense** - IDE autocomplete works better  
✅ **Avoid Duplication** - No duplicate type definitions  
✅ **Type Safety** - Consistent types across the app  
✅ **Scalability** - Easy to add new types as app grows  

## Adding New Types

When you need to add a new type:

1. Open `lib/types.d.ts`
2. Add your interface/type with a descriptive comment
3. Export it
4. Import it where needed using `import type { YourType } from "@/lib/types"`

Example:
```typescript
// In lib/types.d.ts
export interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'user';
}

// In your component
import type { User } from "@/lib/types";
```

## Files Updated

- ✅ `lib/types.d.ts` - Created with all centralized types
- ✅ `lib/constants.ts` - Removed Book interface
- ✅ `components/BookCard.tsx` - Now imports BookCardProps from types.d.ts
- ✅ All files compile without errors
