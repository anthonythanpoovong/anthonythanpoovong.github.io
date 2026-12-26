import experience from "../content/experience";

function Experience() {
  return (
    <ol className="experience">
      {experience.map((job) => (
        <li key={job.id}>
          <img src={job.logo} alt="" />
          <div>
            <h2>{job.title}</h2>
            <p>
              {job.company}, {job.location}
            </p>
            <p className="period">{job.period}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

export default Experience;
