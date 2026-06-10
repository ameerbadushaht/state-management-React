# Redux

## 1. Why Learn Redux?
We can share data using the Context API, so why do we need Redux?

### Context API Example
Suppose we built an E-Commerce application using Context API:
```jsx
<AuthProvider>
  <CartProvider>
    <ProductProvider>
      <WishlistProvider>
        <OrderProvider>
          <App />
        </OrderProvider>
      </WishlistProvider>
    </ProductProvider>
  </CartProvider>
</AuthProvider>
```
As the application grows:
- More Contexts
- More Providers
- More State Logic
- Harder Debugging

The code becomes difficult to manage.

---

## 2. Problems with Context API in Large Applications

### Problem 1: Too Many Providers
Wrapping the entire app in numerous providers becomes messy:
```jsx
<AuthProvider>
  <ThemeProvider>
    <CartProvider>
      <WishlistProvider>
        <OrderProvider>
          <App />
        </OrderProvider>
      </WishlistProvider>
    </CartProvider>
  </ThemeProvider>
</AuthProvider>
```

### Problem 2: State Logic Everywhere
```jsx
const [cart, setCart] = useState([]);
const [wishlist, setWishlist] = useState([]);
const [orders, setOrders] = useState([]);
```
Every provider contains its own logic, spreading state everywhere.

### Problem 3: Difficult Debugging
- Who changed the cart?
- When was it changed?
- Which component changed it?

Context API doesn't provide good debugging tools to answer these questions.

---

## 3. Redux Solution
Redux gives us a **Single Store**:
```javascript
{
  user: {},
  cart: [],
  products: [],
  wishlist: [],
  orders: []
}
```
Everything is managed from one central place.

### Predictable State Updates
State can only change through specific actions.
```javascript
dispatch(addToCart(product));
```

### Better Debugging
Redux DevTools allows us to see every action (`ADD_TO_CART`, `REMOVE_FROM_CART`, `LOGIN`, `LOGOUT`), along with the previous and current state.

---

## 4. What is Redux?
Redux is a predictable state management library that stores application state in a centralized store.

Think of Redux as an **Application Database**:
```text
Application Database
         ↓
     Redux Store
```
- All components read data from the store.
- All updates go through Redux.
- Redux provides a central store where all application data is stored and managed.

### Example (The College Office)
Imagine a college office:
- **Students** = Components
- **Office Database** = Redux Store
- **Request Form** = Action
- **Clerk** = Reducer

Whenever a student needs information:
1. Student submits a request (**Action**)
2. Clerk processes it (**Reducer**)
3. Office Database updates (**Store**)
4. Everyone sees the updated information

---

## 5. Redux Core Concepts
There are four important concepts:

### Store
The central place where application data is stored.
```javascript
{
  count: 0,
  user: null,
  cart: []
}
```

### Action
An action describes *what* happened.
```javascript
{ type: "INCREMENT" }
// or
{ type: "ADD_TO_CART", payload: product }
```

### Reducer
A reducer decides *how* state changes.
```javascript
function reducer(state, action) {
  switch(action.type) {
    case "INCREMENT":
      return { ...state, count: state.count + 1 };
    default:
      return state;
  }
}
```

### Dispatch
Dispatch sends actions to the store.
```javascript
dispatch({ type: "INCREMENT" });
```

---

## 6. Redux Flow
Students must memorize this flow:
```text
Component
   ↓
Dispatch Action
   ↓
Reducer
   ↓
Store Updated
   ↓
UI Re-renders
```

**Example:**
```text
Button Click
   ↓
dispatch()
   ↓
Reducer
   ↓
Store Updated
   ↓
Counter Updated
```

---

## 7. Redux Toolkit (RTK)
Modern Redux applications use **Redux Toolkit (RTK)**.

**Benefits:**
- Less Code
- Easier Setup
- Built-in Best Practices
- Official Redux Recommendation

**Install:**
```bash
npm install @reduxjs/toolkit react-redux
```

---

## 8. Redux Toolkit Architecture
```text
src/
├── app/
│   └── store.js
├── features/
│   └── counter/
│       ├── counterSlice.js
│       └── Counter.jsx
└── main.jsx
```

---

## 9. What is a Slice?
A Slice combines **State**, **Reducers**, and **Actions** into one file.

**Example:**
```javascript
const counterSlice = createSlice({
  name: "counter",
  initialState: { value: 0 },
  reducers: {
    increment: (state) => {
      state.value++;
    },
    decrement: (state) => {
      state.value--;
    }
  }
});
```

---

## 10. Redux Hooks

### `useSelector()`
Used to read data from the store.
```javascript
const count = useSelector(state => state.counter.value);
```

### `useDispatch()`
Used to update data.
```javascript
dispatch(increment());
```

---

## 11. Context API vs Redux

| Feature | Context API | Redux |
| :--- | :--- | :--- |
| **Easy to Learn** | ✅ | ❌ |
| **Small Apps** | ✅ | ✅ |
| **Large Apps** | ⚠️ | ✅ |
| **DevTools** | ❌ | ✅ |
| **Middleware** | ❌ | ✅ |
| **Predictable Updates** | ⚠️ | ✅ |
| **Team Scalability** | ⚠️ | ✅ |

---

## 12. When Should We Use Context API?
Use Context API for:
- Theme (Dark Mode)
- Language (i18n)
- Authentication
- Small Applications

**Examples:** `ThemeContext`, `AuthContext`, `LanguageContext`

---

## 13. When Should We Use Redux?
Use Redux for:
- E-Commerce Cart
- Product Management
- Dashboard Applications
- CRM / ERP Systems
- Large Enterprise Applications

**Examples:** `Cart`, `Orders`, `Products`, `Users`, `Notifications`, `Reports`
