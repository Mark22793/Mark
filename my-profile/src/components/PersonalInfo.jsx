function PersonalInfo({ age, course }) {
  return (
    <section className="card">
      <h2>Personal Details</h2>
      <p>Name: Mark Dave Cardenas</p>
      <p>Age: {age}</p>
      <p>Course: {course}</p>
    </section>
  );
}
export default PersonalInfo;