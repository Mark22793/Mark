function Experience({ years, job, location }) {
  return (
    <section className="card">
      <h2>Work Experience</h2>
      <p>{years} years as {job}</p>
      <p>Location: {location}</p>
    </section>
  );
}
export default Experience;