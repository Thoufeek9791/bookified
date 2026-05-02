// ============================================
// CENTRALIZED TYPE DEFINITIONS
// ============================================

// Book related types
export interface Book {
  id: string;
  title: string;
  author: string;
  slug: string;
  coverURL: string;
  coverColor: string;
}

// Component Props
export interface BookCardProps {
  title: string;
  author: string;
  coverImage: string;
}

// You can add more types here as your app grows
// Example:
// export interface User {
//   id: string;
//   name: string;
//   email: string;
// }
