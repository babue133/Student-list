import StudentCard from "./StudentCard";

const StudentList = ({ students }) => {
  return (
    <div className="card-container">
      {students.map((s, index) => (
        <StudentCard key={index} student={s} />
      ))}
    </div>
  );
};

export default StudentList;