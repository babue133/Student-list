const StudentCard = ({ student }) => {
  return (
    <div className="card">
      <h2>{student.name}</h2>
      <p>Age: {student.age}</p>
      <p>Course: {student.course}</p>
      <p className={student.status === "Completed" ? "done" : "ongoing"}>
        {student.status}
      </p>
    </div>
  );
};

export default StudentCard;