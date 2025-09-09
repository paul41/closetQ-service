export interface User {
  id: number;
  name: string;
  email: string;
}

let users: User[] = [
  { id: 1, name: "Alice", email: ""}
];
export const UserModel = {
  getAll: (): User[] => users,
  getById: (id: number): User | undefined => users.find(u => u.id === id),
  create: (user: Omit<User, "id">): User => {
    const newUser: User = { id: Date.now(), ...user };
    users.push(newUser);
    return newUser;
  },
  // update: (id: number, updates: Partial<User>): User | null => {
  //   const index = users.findIndex(u => u.id === id);
  //   if (index === -1) return null;
  //   users[index] = { ...users[index], ...updates };
  //   return users[index];
  // },
  delete: (id: number): boolean => {
    const initialLength = users.length;
    users = users.filter(u => u.id !== id);
    return users.length < initialLength;
  },
};