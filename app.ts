interface Customer {
  category: "customer";
  fullName: string;
  years: number;
  profession: string;
}

interface Manager {
  category: "manager";
  fullName: string;
  years: number;
  department: string;
}

type Individual = Customer | Manager;

const records: Individual[] = [
  {
    category: "customer",
    fullName: "Daniel Peters",
    years: 28,
    profession: "Graphic Designer",
  },
  {
    category: "manager",
    fullName: "Sophia James",
    years: 35,
    department: "Human Resources",
  },
  {
    category: "customer",
    fullName: "Michael Stone",
    years: 23,
    profession: "Software Developer",
  },
  {
    category: "manager",
    fullName: "Linda White",
    years: 41,
    department: "Finance",
  },
  {
    category: "customer",
    fullName: "Chris Adams",
    years: 23,
    profession: "Photographer",
  },
  {
    category: "manager",
    fullName: "Robert King",
    years: 23,
    department: "Operations",
  },
];

function displayPerson(person: Individual): void {
  const extraInfo =
    person.category === "manager"
      ? person.department
      : person.profession;

  console.log(`- ${person.fullName}, ${person.years}, ${extraInfo}`);
}

function searchPeople(
  list: Individual[],
  categoryType: "customer" | "manager",
  condition: Partial<Individual>
): Individual[] {
  return list
    .filter((item) => item.category === categoryType)
    .filter((item) => {
      const keys = Object.keys(condition) as (keyof Individual)[];

      return keys.every((key) => item[key] === condition[key]);
    });
}

const customersAge23 = searchPeople(records, "customer", { years: 23 });
const managersAge23 = searchPeople(records, "manager", { years: 23 });

console.log("Customers aged 23:");
customersAge23.forEach(displayPerson);

console.log("");

console.log("Managers aged 23:");
managersAge23.forEach(displayPerson);