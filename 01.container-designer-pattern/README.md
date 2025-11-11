# Container/Presenter Pattern

### 🏷️ Also Known As

- **Smart and Dumb Components Pattern**
- **Stateful and Stateless Components Pattern**

---

## 🎯 Learning Goal

By the end of this section, you should be able to:

1. Explain **why** splitting UI and logic improves code quality.
2. **Identify** when a component is "doing too much."
3. **Implement** the Container/Presenter pattern in React.
4. Understand **trade-offs** — when this pattern helps and when it's overkill.
5. Recognize **modern alternatives** like custom hooks.

---

## 🧠 Concept Overview

Imagine you're building a **User Profile** component that fetches data, manages loading state, and renders UI.

At first, it might look fine — but soon it turns into a "**Messy Component**" that's hard to read, test, or reuse.

The **Container/Presenter Pattern** solves this by **separating concerns**:

| Component Type        | Focus        | Responsibility                                        |
| --------------------- | ------------ | ----------------------------------------------------- |
| **Container (Smart)** | Logic & Data | Fetches data, manages state, and handles side effects |
| **Presenter (Dumb)**  | UI & Layout  | Displays the data; no knowledge of where it came from |

### 📊 Data Flow Diagram

```
┌─────────────────────────────────┐
│   Container (Smart)             │
│                                 │
│  • Fetches data from API        │
│  • Manages state (useState)     │
│  • Handles side effects         │
│  • Defines event handlers       │
│                                 │
└────────────┬────────────────────┘
             │
             │ Passes props:
             │  - data
             │  - callbacks
             │  - loading state
             ▼
┌─────────────────────────────────┐
│   Presenter (Dumb)              │
│                                 │
│  • Receives data via props      │
│  • Renders UI                   │
│  • Calls callbacks on events    │
│  • No direct API calls          │
│  • No state management          │
│                                 │
└─────────────────────────────────┘

```

---

## 📜 Historical Context

> Note: This pattern became popular around 2015 with the rise of Redux, where "Container" components were often connected to the Redux store. While it remains a valuable pattern for understanding separation of concerns, modern React (2020+) often uses custom hooks to extract logic with less boilerplate. Think of this as a foundational pattern that teaches important principles, even if you'll eventually use alternatives.

---

## 🧩 Prerequisites

Before diving in, make sure you understand:

- **JSX:** Writing HTML-like syntax inside JavaScript.
- **Components:** Independent UI blocks.
- **useState:** Managing local state.
- **useEffect:** Handling side effects (like API calls).
- **Props:** Passing data between components.

---

## 🔍 Why Do We Need This Pattern?

When a single component handles **both logic and presentation**, problems arise:

| Code Smell           | Description                              | How This Pattern Helps                              |
| -------------------- | ---------------------------------------- | --------------------------------------------------- |
| **SRP Violation**    | Component handles fetching + rendering   | Separates logic (Container) and view (Presenter)    |
| **Low Reusability**  | UI tied to a specific data source        | Presenter becomes a reusable, "pure" UI component   |
| **Poor Testability** | Must mock APIs and UI together           | Presenter and Container can be tested independently |
| **Hard to Read**     | 200+ line components with mixed concerns | Each component stays focused and small              |

In short — this pattern improves **clarity, reusability, and testability**.

---

## 💡 The Core Idea: Split the "Messy Component"

Let's refactor one large component into **two smaller, focused parts.**

### 1. **Presenter (Dumb) Component**

Focus: _How things look._

- Receives data and callbacks **via props**
- Contains minimal logic (only presentation)
- Easy to reuse and test

```jsx
// UserCard.jsx
// 🧱 Presenter Component
const UserCard = ({ user, onDeleteUser, onEditUser, isLoading, error }) => {
  if (isLoading) {
    return <div className="card">Loading...</div>;
  }

  if (error) {
    return <div className="card error">{error}</div>;
  }

  if (!user) {
    return <div className="card">No user found</div>;
  }

  return (
    <div className="card">
      <h3>{user.name}</h3>
      <p>Email: {user.email}</p>
      <button onClick={() => onDeleteUser(user.id)}>Delete</button>
      <button onClick={() => onEditUser(user)}>Edit</button>
    </div>
  );
};

export default UserCard;
```

### 2. **Container (Smart) Component**

Focus: _How things work._

- Manages state and side effects
- Defines event handlers
- Passes data + callbacks to Presenter

```jsx
// UserCardContainer.jsx
// ⚙️ Container Component
import { useState, useEffect } from "react";
import UserCard from "./UserCard";

const UserCardContainer = ({ userId }) => {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        setIsLoading(true);
        const response = await fetch(`https://api.example.com/users/${userId}`);

        if (!response.ok) {
          throw new Error("Failed to fetch user");
        }

        const data = await response.json();
        setUser(data);
        setError(null);
      } catch (err) {
        setError(err.message);
        setUser(null);
      } finally {
        setIsLoading(false);
      }
    };

    fetchUser();
  }, [userId]);

  const handleDelete = async (id) => {
    try {
      await fetch(`https://api.example.com/users/${id}`, { method: "DELETE" });
      console.log(`Deleted user ${id}`);
      // Could trigger a refresh or navigation here
    } catch (err) {
      console.error("Delete failed:", err);
    }
  };

  const handleEdit = (userData) => {
    console.log("Editing:", userData.name);
    // Could open a modal or navigate to edit page
  };

  return (
    <UserCard
      user={user}
      isLoading={isLoading}
      error={error}
      onDeleteUser={handleDelete}
      onEditUser={handleEdit}
    />
  );
};

export default UserCardContainer;
```

---

## 🗂️ Folder Structure

Here's a recommended way to organize these files:

```
src/
├── components/
│   ├── UserCard/
│   │   ├── UserCard.jsx          # Presenter
│   │   ├── UserCardContainer.jsx # Container
│   │   ├── UserCard.test.jsx     # Tests for Presenter
│   │   └── index.js              # Exports Container as default
│   └── ...

```

Or alternatively (flat structure):

```
src/
├── components/
│   ├── UserCard.jsx              # Presenter
│   └── UserCard.test.jsx
├── containers/
│   ├── UserCardContainer.jsx     # Container
│   └── UserCardContainer.test.jsx

```

---

## 🌍 Real-World Example

You can extend this pattern to entire UI flows:

| Component           | Type      | Role                                                    |
| ------------------- | --------- | ------------------------------------------------------- |
| `UserListContainer` | Container | Fetches users, manages loading/error states, pagination |
| `UserList`          | Presenter | Displays a list of users, handles layout                |
| `UserListItem`      | Presenter | Displays one user, receives callbacks (edit/delete)     |

💬 This mirrors **real-world collaboration** between "data handlers" and "UI designers":

The developer writing the Container focuses on _logic_, while the UI designer (or another dev) focuses on _layout_.

---

## 🧪 Benefits Summary

✅ **Clarity:** Each component has one clear job.

✅ **Reusability:** Presenters can be used with different data sources (API, mock data, local state).

✅ **Testability:** Easy to test UI separately from logic.

✅ **Maintainability:** Smaller components → easier to refactor.

✅ **Collaboration:** Designers can work on Presenters while developers handle Containers.

---

## 🧪 Testing Example

One of the biggest advantages is **easier testing**:

### Testing the Presenter (Simple!)

```jsx
// UserCard.test.jsx
import { render, screen, fireEvent } from "@testing-library/react";
import UserCard from "./UserCard";

test("displays user name and email", () => {
  const mockUser = { id: 1, name: "Alice", email: "alice@example.com" };
  const mockDelete = jest.fn();
  const mockEdit = jest.fn();

  render(
    <UserCard
      user={mockUser}
      onDeleteUser={mockDelete}
      onEditUser={mockEdit}
      isLoading={false}
      error={null}
    />
  );

  expect(screen.getByText("Alice")).toBeInTheDocument();
  expect(screen.getByText("Email: alice@example.com")).toBeInTheDocument();
});

test("calls onDeleteUser when delete button is clicked", () => {
  const mockUser = { id: 1, name: "Alice", email: "alice@example.com" };
  const mockDelete = jest.fn();

  render(
    <UserCard
      user={mockUser}
      onDeleteUser={mockDelete}
      onEditUser={() => {}}
      isLoading={false}
      error={null}
    />
  );

  fireEvent.click(screen.getByText("Delete"));
  expect(mockDelete).toHaveBeenCalledWith(1);
});

test("displays loading state", () => {
  render(
    <UserCard
      user={null}
      onDeleteUser={() => {}}
      onEditUser={() => {}}
      isLoading={true}
      error={null}
    />
  );

  expect(screen.getByText("Loading...")).toBeInTheDocument();
});
```

### Testing the Container (Requires Mocking)

```jsx
// UserCardContainer.test.jsx
import { render, screen, waitFor } from "@testing-library/react";
import UserCardContainer from "./UserCardContainer";

// Mock the fetch API
global.fetch = jest.fn();

test("fetches and displays user data", async () => {
  const mockUser = { id: 1, name: "Alice", email: "alice@example.com" };

  fetch.mockResolvedValueOnce({
    ok: true,
    json: async () => mockUser,
  });

  render(<UserCardContainer userId={1} />);

  // Initially shows loading
  expect(screen.getByText("Loading...")).toBeInTheDocument();

  // Wait for data to load
  await waitFor(() => {
    expect(screen.getByText("Alice")).toBeInTheDocument();
  });
});
```

---

## ⚖️ Modern Alternatives

While the Container/Presenter pattern is still valid, modern React offers alternatives:

| Approach                  | When to Use                                    | Pros                                 | Cons                                   |
| ------------------------- | ---------------------------------------------- | ------------------------------------ | -------------------------------------- |
| **Container/Presenter**   | Complex components with lots of UI logic       | Clear separation, easy to understand | Extra files, boilerplate               |
| **Custom Hooks**          | Logic can be reused across multiple components | Less boilerplate, more flexible      | Logic still mixed with UI in component |
| **Component Composition** | Building flexible, reusable UI blocks          | Very flexible, promotes reuse        | Can be complex to understand at first  |
| **Context API**           | Avoiding prop drilling                         | Reduces props passing                | Can cause unnecessary re-renders       |

### Example: Custom Hook Alternative

Instead of a Container component, you could extract logic into a hook:

```jsx
// useUser.js - Custom Hook
const useUser = (userId) => {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        setIsLoading(true);
        const response = await fetch(`https://api.example.com/users/${userId}`);
        const data = await response.json();
        setUser(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    };
    fetchUser();
  }, [userId]);

  const deleteUser = async (id) => {
    await fetch(`https://api.example.com/users/${id}`, { method: "DELETE" });
  };

  return { user, isLoading, error, deleteUser };
};

// UserCard.jsx - Uses the hook directly
const UserCard = ({ userId }) => {
  const { user, isLoading, error, deleteUser } = useUser(userId);

  if (isLoading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div className="card">
      <h3>{user.name}</h3>
      <button onClick={() => deleteUser(user.id)}>Delete</button>
    </div>
  );
};
```

**When to use Custom Hooks vs Container/Presenter:**

- Use **Custom Hooks** when logic needs to be shared across multiple components
- Use **Container/Presenter** when you want a pure UI component that can receive data from anywhere (great for Storybook, design systems)

---

## ⚠️ When _Not_ to Use

| Pitfall               | Description                                     | Solution                                                     |
| --------------------- | ----------------------------------------------- | ------------------------------------------------------------ |
| **Over-engineering**  | Splitting every tiny component adds boilerplate | Only apply when a component mixes significant logic + UI     |
| **Prop Drilling**     | Passing too many props down multiple levels     | Use **Context API** or **state management** (Redux, Zustand) |
| **Simple Components** | A button that manages its own hover state       | Keep it simple! No need to split                             |
| **One-time Use**      | A component that will never be reused           | Consider if the separation is worth it                       |

**Rule of Thumb:** If your component is under 50 lines and does one thing well, don't split it.

---

## 🧭 Quick Checklist for Learners

Before you say, "I understand this pattern," check if you can:

- [ ] Identify a "messy" component that mixes logic and presentation
- [ ] Split it into a Container and Presenter
- [ ] Explain what goes in each component
- [ ] Write unit tests for the Presenter without mocking APIs
- [ ] Describe one drawback of the pattern
- [ ] Explain when a custom hook might be a better choice
- [ ] Implement error and loading states properly

---

## 🎓 Practice Exercise

**Challenge:** Refactor this messy component into Container/Presenter:

```jsx
const ProductPage = ({ productId }) => {
  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`/api/products/${productId}`)
      .then((res) => res.json())
      .then((data) => {
        setProduct(data);
        setLoading(false);
      });
  }, [productId]);

  const addToCart = () => {
    fetch("/api/cart", {
      method: "POST",
      body: JSON.stringify({ productId, quantity }),
    });
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div>
      <h1>{product.name}</h1>
      <p>${product.price}</p>
      <input
        type="number"
        value={quantity}
        onChange={(e) => setQuantity(e.target.value)}
      />
      <button onClick={addToCart}>Add to Cart</button>
    </div>
  );
};
```

**Your Task:**

1. Create a `ProductDisplay` Presenter component
2. Create a `ProductPageContainer` Container component
3. Write tests for the Presenter

---

## 🔗 Related Concepts

- **Separation of Concerns (SoC)** - Organizing code by responsibility
- **Single Responsibility Principle (SRP)** - Each module should do one thing
- **Custom Hooks** - Modern way to extract and reuse logic
- **Higher-Order Components (HOCs)** - Alternative pattern for logic reuse
- **Render Props** - Another pattern for component composition
- **Compound Components** - Advanced pattern for related components

---

## 📚 Further Reading

- [React Docs: Thinking in React](https://react.dev/learn/thinking-in-react)
- [Custom Hooks Guide](https://react.dev/learn/reusing-logic-with-custom-hooks)
- [Testing Library: Testing Presentational Components](https://testing-library.com/docs/react-testing-library/intro/)

---

## 💭 Key Takeaway

The Container/Presenter pattern teaches you to **separate concerns** — a principle that applies far beyond React. Even if you eventually use custom hooks or other patterns, understanding this separation makes you a better developer. Think of it as learning scales before improvising music. 🎵
