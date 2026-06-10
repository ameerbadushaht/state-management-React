# React Context API

## 1. What is State Management?
State management is the process of handling, updating, and sharing data across components in an application.

**Types of State:**
- **Local State** → Inside a component (`useState`)
- **Global State** → Shared across multiple components
- **Server State** → Fetched from backend (API)
- **Derived State** → Computed from other state

**Problem:** When state needs to be shared across many components, it leads to **prop drilling**.

---

## 2. Problem: Prop Drilling
Passing props through every level of the component tree:

```jsx
<App>
  <Parent>
    <Child>
      <GrandChild />
    </Child>
  </Parent>
</App>
```

```jsx
<Parent user={user}>
  <Child user={user}>
    <GrandChild user={user} />
  </Child>
</Parent>
```

**Issues with Prop Drilling:**
- Unnecessary re-renders
- Hard to maintain
- Tight coupling

---

## 3. What is Context API?
React Context API allows you to share global data across components without passing props manually at every level.
Think of it as a **global data channel** inside your React tree.

---

## 4. Core Concept
Context has 3 main parts:
1. `createContext()` → Creates the context.
2. **Provider** → Supplies the data by wrapping components.
3. **Consumer / `useContext()`** → Accesses the data.

---

## 5. Creating Context
Creates a "container" for shared state.

```jsx
import { createContext } from "react";

export const UserContext = createContext();
```

---

## 6. Provider (Global State Holder)
```jsx
import { useState } from "react";
import { UserContext } from "./UserContext";

const UserProvider = ({ children }) => {
  const [user, setUser] = useState("Ameer");

  return (
    <UserContext.Provider value={{ user, setUser }}>
      {children}
    </UserContext.Provider>
  );
};

export default UserProvider;
```

**Key Points:**
- Wraps components.
- Holds global state.
- Passes data via the `value` prop.

---

## 7. Wrapping the Application
```jsx
import UserProvider from "./UserProvider";

function App() {
  return (
    <UserProvider>
      <Home />
    </UserProvider>
  );
}
```

---

## 8. Consuming Context
Using `useContext` (The modern way):

```jsx
import { useContext } from "react";
import { UserContext } from "./UserContext";

const Profile = () => {
  const { user } = useContext(UserContext);

  return <h1>{user}</h1>;
};
```

---

## 9. Updating Global State
```jsx
const { user, setUser } = useContext(UserContext);

<button onClick={() => setUser("New User")}>
  Change User
</button>
```
*Note: All components using this context will re-render when the state is updated.*

---

## 10. Context API as a State Management Tool
**Works well for:**
- Auth data (user, token)
- Theme (dark/light)
- Language (i18n)
- Small to medium apps

---

## 11. Limitations 
**Not ideal for:**
- Frequent updates (performance issues)
- Large-scale apps
- Complex state logic

**Why?**
Every update triggers a re-render for **all** consumers. This is a critical concept that students often miss!

---

## 12. Optimization Techniques

### 1. Split Contexts
Instead of one big context, break it into smaller ones:
- `UserContext`
- `ThemeContext`
- `CartContext`

### 2. Memoization
Use `useMemo` to prevent unnecessary renders:
```jsx
import { useMemo } from "react";

const value = useMemo(() => ({ user, setUser }), [user]);
```

### 3. `useReducer` with Context
Better for managing complex state logic:
```jsx
import { useReducer } from "react";

const reducer = (state, action) => {
  switch (action.type) {
    case "LOGIN":
      return { ...state, user: action.payload };
    default:
      return state;
  }
};
const [state, dispatch] = useReducer(reducer, { user: null });
```

---

## 13. Context + `useReducer` (Best Practice Pattern)
```jsx
const AuthContext = createContext();

const AuthProvider = ({ children }) => {
  const [state, dispatch] = useReducer(reducer, { user: null });

  return (
    <AuthContext.Provider value={{ state, dispatch }}>
      {children}
    </AuthContext.Provider>
  );
};
```

---

## 14. Example Structure
```text
src/
├── context/
│   ├── AuthContext.js
│   ├── ThemeContext.js
├── providers/
│   ├── AuthProvider.js
│   ├── ThemeProvider.js
```

---

## 15. Context API vs Redux

| Feature | Context API | Redux |
| :--- | :--- | :--- |
| **Setup** | Simple | Complex |
| **Performance** | Medium | Optimized |
| **Middleware** | No | Yes |
| **Debugging** | Limited | Powerful (DevTools) |
| **Use Case** | Small apps | Large apps |
