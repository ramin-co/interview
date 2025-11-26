const categories = [
  {
    id: "cat-001",
    title: "Electrical Systems",
    subCategories: [
      {
        id: "sub-001",
        title: "Wiring Components",
        childCategories: [
          { id: "child-001", title: "Copper Cables" },
          { id: "child-002", title: "Flexible Wires" },
          { id: "child-003", title: "Shielded Cables" },
        ],
      },
      {
        id: "sub-002",
        title: "Power Distribution",
        childCategories: [
          { id: "child-004", title: "Circuit Breakers" },
          { id: "child-005", title: "Distribution Panels" },
          { id: "child-006", title: "Fuse Holders" },
        ],
      },
    ],
  },
  {
    id: "cat-002",
    title: "HVAC & Cooling",
    subCategories: [
      {
        id: "sub-003",
        title: "Climate Control Units",
        childCategories: [
          { id: "child-007", title: "Split AC Units" },
          { id: "child-008", title: "Chillers" },
          { id: "child-009", title: "Rooftop HVAC Systems" },
        ],
      },
      {
        id: "sub-004",
        title: "Ventilation Components",
        childCategories: [
          { id: "child-010", title: "Air Diffusers" },
          { id: "child-011", title: "Ventilation Ducts" },
          { id: "child-012", title: "Exhaust Fans" },
        ],
      },
    ],
  },
  {
    id: "cat-003",
    title: "Communication & Networking",
    subCategories: [
      {
        id: "sub-005",
        title: "Structured Cabling",
        childCategories: [
          { id: "child-013", title: "Ethernet Cables" },
          { id: "child-014", title: "Fiber Optic Cables" },
          { id: "child-015", title: "Patch Panels" },
        ],
      },
      {
        id: "sub-006",
        title: "Network Hardware",
        childCategories: [
          { id: "child-016", title: "Routers" },
          { id: "child-017", title: "Network Switches" },
          { id: "child-018", title: "Access Points" },
        ],
      },
    ],
  },
];

/*Assume you are working with a three-level category structure in a construction-equipment marketplace:

Category
Subcategory
ChildCategory

You are given a title. Your task is to:

Determine whether this title belongs to a Category, Subcategory, or ChildCategory.
Identify its full hierarchical path (for example: Category → Subcategory → ChildCategory).
Title to analyze: "Patch Panels"
Based on the category structure provided earlier:
Is this title a Category, Subcategory, or ChildCategory?
If it is a Subcategory or ChildCategory, specify which Category it belongs to.
If it is a ChildCategory, identify its parent Subcategory as well. */



function findCategory(categories, title) {
  title = title.toLowerCase()
  for (const category of categories) {
    // Level 1: Category
    if (category.title.toLowerCase().includes(title)) {
      return {
        level: "Category",
        category,
        subCategory: null,
        childCategory: null,
        path: [category.title],
      };
    }

    // Level 2: Subcategories
    for (const sub of category.subCategories) {
      if (sub.title.toLowerCase().includes(title)) {
        return {
          level: "Subcategory",
          category,
          subCategory: sub,
          childCategory: null,
          path: [category.title, sub.title],
        };
      }

      // Level 3: Child categories
      for (const child of sub.childCategories) {
        if (child.title.toLowerCase().includes(title)) {
          return {
            level: "ChildCategory",
            category,
            subCategory: sub,
            childCategory: child,
            path: [category.title, sub.title, child.title],
          };
        }
      }
    }
  }

  return null; 
}

console.log(findCategory(categories, "Routers"))
console.log(findCategory(categories, "Copper"))
console.log(findCategory(categories, "HVAC"))
console.log(findCategory(categories, "Structured Cabling"))