import type { TopicContent } from "../types"

export const javaOop: Partial<TopicContent> = {
  heading: "Java Objects & Classes — modeling the real world",
  intro: [
    "Java was built around classes. Every program you write lives inside one, and the classes you define become blueprints for the objects your code creates and passes around.",
    "A class describes the data an object holds (fields) and the things it can do (methods). An object is a single instance of that blueprint — the actual house built from the architectural drawing.",
    "Get this lesson right and the next 80% of Java — collections, streams, frameworks, Spring — clicks into place. Get it shaky and everything later feels like memorizing.",
  ],
  bullets: [
    "Define a class with fields (state) and methods (behavior)",
    "Construct objects with `new ClassName(args)`",
    "Use `private` for fields, `public` for the API",
    "Initialize state in a constructor",
    "Use `this` inside a class to mean 'the object I'm running on'",
  ],
  prerequisites: ["Java syntax basics", "Methods, parameters, return values"],
  xpReward: 80,
  code: {
    filename: "User.java",
    language: "java",
    code: `public class User {
    private final String name;
    private int xp;

    public User(String name) {
        this.name = name;
        this.xp = 0;
    }

    public String getName() {
        return name;
    }

    public int getXp() {
        return xp;
    }

    public void addXp(int amount) {
        if (amount < 0) return;
        this.xp += amount;
    }

    @Override
    public String toString() {
        return name + " (" + xp + " XP)";
    }
}`,
  },
  examples: [
    {
      filename: "Main.java",
      language: "java",
      code: `public class Main {
    public static void main(String[] args) {
        User alex = new User("Alex");
        alex.addXp(50);
        alex.addXp(20);
        System.out.println(alex); // Alex (70 XP)
    }
}`,
    },
    {
      filename: "Rectangle.java",
      language: "java",
      code: `public class Rectangle {
    private final double width;
    private final double height;

    public Rectangle(double width, double height) {
        this.width = width;
        this.height = height;
    }

    public double area()    { return width * height; }
    public double perimeter() { return 2 * (width + height); }
}`,
    },
  ],
  notes: [
    {
      kind: "tip",
      text: "Default to `private` for fields and `final` whenever you can. Restricting access early is far easier than tightening it later.",
    },
    {
      kind: "warn",
      text: "Constructors don't have a return type, not even `void`. Adding one accidentally turns it into a regular method that's never called by `new`.",
    },
  ],
  commonMistakes: [
    {
      title: "Missing `this.` in a constructor",
      body: "If a parameter has the same name as a field, `name = name` assigns the parameter to itself and the field stays null.",
      fix: "Use `this.name = name;` to disambiguate.",
    },
    {
      title: "Public mutable fields",
      body: "Marking a field `public` means anyone can change it from anywhere. Class invariants (e.g. 'XP can never go down') silently break.",
      fix: "Make fields `private` and expose only the operations you actually want.",
    },
    {
      title: "Forgetting to override `equals`/`hashCode`",
      body: "Two `User` objects with the same name compare as different unless you override `equals`. Sets and maps will store duplicates.",
      fix: "Generate `equals`/`hashCode` from the fields that define identity, or use `record` for immutable data classes.",
    },
  ],
  debuggingTips: [
    "If a field looks empty, set a breakpoint in the constructor and confirm the parameter actually arrives with the value you expect.",
    "When `NullPointerException` points inside a method, the receiver was null — the variable you called the method on. Print it before the call.",
    "`System.out.println(user)` calls `toString()`. Override it to print something readable while you're learning.",
  ],
  bestPractices: [
    "One class per file, named after the class.",
    "Keep classes small — under ~150 lines is a good north star.",
    "Pass dependencies through the constructor; avoid 'magic' setters that re-wire state later.",
    "Prefer immutability: `final` fields and no setters whenever you can.",
  ],
  practiceProblems: [
    {
      question: "Add a `removeXp(int amount)` method that never lets `xp` go below zero.",
      difficulty: "Easy",
      hint: "`Math.max(0, xp - amount)`",
      solution: `public void removeXp(int amount) {
    if (amount < 0) return;
    this.xp = Math.max(0, this.xp - amount);
}`,
    },
    {
      question: "Create a `BankAccount` class with `deposit`, `withdraw`, and `getBalance`. Reject withdrawals that exceed the balance.",
      difficulty: "Medium",
      hint: "Throw `IllegalStateException` on overdraft.",
      solution: `public class BankAccount {
    private double balance;

    public void deposit(double amount) {
        if (amount <= 0) throw new IllegalArgumentException("amount must be > 0");
        balance += amount;
    }

    public void withdraw(double amount) {
        if (amount <= 0) throw new IllegalArgumentException("amount must be > 0");
        if (amount > balance) throw new IllegalStateException("insufficient funds");
        balance -= amount;
    }

    public double getBalance() {
        return balance;
    }
}`,
    },
    {
      question: "Override `equals` and `hashCode` for `User` so two users with the same name are equal.",
      difficulty: "Medium",
      solution: `@Override
public boolean equals(Object o) {
    if (this == o) return true;
    if (!(o instanceof User other)) return false;
    return name.equals(other.name);
}

@Override
public int hashCode() {
    return name.hashCode();
}`,
    },
  ],
  miniProject: {
    title: "Library checkout",
    brief:
      "Model a `Book` (title, author, copiesAvailable) and a `Library` that owns a list of books. Add `checkout(title)` and `returnBook(title)` operations. Print the catalog before and after a few checkouts.",
    checklist: [
      "A `Book` class with private fields and a constructor",
      "A `Library` class with a `List<Book>` and the two operations",
      "Defensive checks (book exists, copies available)",
      "A `main` that exercises the full flow",
    ],
    starter: {
      filename: "Library.java",
      language: "java",
      code: `import java.util.ArrayList;
import java.util.List;

public class Library {
    private final List<Book> books = new ArrayList<>();

    public void add(Book b) { books.add(b); }

    public void checkout(String title) {
        // find the book, decrement copies, or print "not available"
    }

    public void returnBook(String title) {
        // increment copies if the title exists
    }

    public void printCatalog() {
        for (Book b : books) System.out.println(b);
    }
}`,
    },
  },
  interviewQuestions: [
    {
      q: "What's the difference between a class and an object?",
      a: "A class is the blueprint — it describes the shape. An object is a concrete instance built from that blueprint with `new`. Classes are written once; objects are created many times.",
    },
    {
      q: "What does `this` refer to inside a method?",
      a: "The current instance — the specific object the method was called on. It's how you reference your own fields and methods unambiguously.",
    },
    {
      q: "Why mark fields `private`?",
      a: "Encapsulation. Hiding fields lets you change the internal representation later without breaking every caller, and it lets you enforce invariants in the methods that mutate state.",
    },
    {
      q: "When should you use a `record` instead of a class?",
      a: "When the type is a transparent carrier of immutable data — e.g. coordinates, DTOs, value objects. Records auto-generate `equals`, `hashCode`, `toString`, and accessors.",
    },
  ],
  exercises: [
    "Add a `level` field to `User` that increases every 100 XP. Update `addXp` accordingly.",
    "Write a `toString()` that includes both the name and the level.",
    "Print the same user before and after gaining 250 XP.",
  ],
  recap: [
    "A class describes data + behavior; an object is one instance of it.",
    "Constructors set up state; `this` resolves field-vs-parameter conflicts.",
    "Fields default to `private`, methods to whatever access the outside world genuinely needs.",
    "Override `toString`, `equals`, `hashCode` whenever the class represents data.",
    "Records are the modern shortcut for immutable data classes.",
  ],
  proTip:
    "Before you write a class, write the calling code you wish existed. If `library.checkout(\"Dune\")` reads naturally, your design is on track. If it requires four steps to do something simple, the class is the wrong shape.",
}
