function Education({ elementary, jhs, shs, college }) {
  return (
    <section className="card">
      <h2>Educational Background</h2>
      <ul>
        <li>Elementary: {elementary}</li>
        <li>Junior High: {jhs}</li>
        <li>Senior High: {shs}</li>
        <li>College: {college}</li>
      </ul>
    </section>
  );
}
export default Education;