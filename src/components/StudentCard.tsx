interface StudentCardProps {
  name: string;
  age: number;
  department: string;
  isActive: boolean;
}

function StudentCard({ name, age, department, isActive }: StudentCardProps) {
  return (
    <div>
      <h2>{name}</h2>
      <p>Age: {age}</p>
      <p>Department: {department}</p>
      <p>Status: {isActive ? "Active" : "Inactive"}</p>
    </div>
  );
}

export default StudentCard;