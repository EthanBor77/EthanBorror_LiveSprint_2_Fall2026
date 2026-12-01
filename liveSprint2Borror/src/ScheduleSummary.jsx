function ScheduleSummary({ selectedCourses, onRemoveCourse }) {
  const totalCredits = selectedCourses.reduce(
    (total, course) => total + course.credits,
    0,
  );

  return (
    <div>
      {selectedCourses.length === 0 ? (
        <p>No courses selected yet.</p>
      ) : (
        <div>
          <h2>Current Schedule</h2>
          <ul>
            {selectedCourses.map((course) => (
              <li key={course.id}>
                {course.code} - {course.title} ({course.credits} cr)
                <button onClick={() => onRemoveCourse(course.id)}>
                  Remove
                </button>
              </li>
            ))}
          </ul>
          <p>Total Credits: {totalCredits}</p>
          {/* If total credits exceed 16 then yell at the user */}
          {totalCredits > 16 && (
            <p>Warning: Credit overload (exceeds 16 credits).</p>
          )}
        </div>
      )}
    </div>
  );
}

export default ScheduleSummary;
